import 'dart:convert';
import 'dart:math' as math;

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'ngmy_ai_client.dart';
import 'ngmy_edge_invoke.dart';

/// ElevenLabs text-to-speech for translated chat messages (English / Swahili).
class NgmyElevenLabsTts {
  NgmyElevenLabsTts._();

  static const _prefsKey = 'ngmy_elevenlabs_api_key_v1';
  static const _voiceId = '21m00Tcm4TlvDq8ikWAM'; // Rachel — multilingual
  static const _models = ['eleven_turbo_v2_5', 'eleven_flash_v2_5', 'eleven_multilingual_v2'];

  static final AudioPlayer _player = AudioPlayer();
  static String? _activeKey;
  static bool _webUnlocked = false;

  static String sanitizeKey(String raw) => raw.trim().replaceAll(RegExp(r'[\r\n\t]'), '');

  static String voiceForLang(String langCode) => _voiceId;

  static Future<void> persistLocalKey(String key) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final cleaned = sanitizeKey(key);
      if (cleaned.isEmpty) {
        await prefs.remove(_prefsKey);
      } else {
        await prefs.setString(_prefsKey, cleaned);
      }
    } catch (e) {
      debugPrint('[elevenlabs] local key save: $e');
    }
  }

  static Future<String> resolveApiKey({dynamic config}) async {
    final fromConfig = config != null ? sanitizeKey((config as dynamic).elevenLabsApiKey?.toString() ?? '') : '';
    if (fromConfig.isNotEmpty) return fromConfig;
    try {
      final prefs = await SharedPreferences.getInstance();
      return sanitizeKey(prefs.getString(_prefsKey) ?? '');
    } catch (_) {
      return '';
    }
  }

  static bool isSpeaking(String key) => _activeKey == key && _player.state == PlayerState.playing;

  static Future<void> stop() async {
    _activeKey = null;
    await _player.stop();
  }

  static Future<({bool ok, String? error})> speak({
    required String apiKey,
    required String text,
    required String langCode,
    required String key,
  }) async {
    final trimmed = text.trim();
    if (trimmed.isEmpty) return (ok: false, error: 'Nothing to read aloud.');

    final cleanedKey = sanitizeKey(apiKey);

    if (isSpeaking(key)) {
      await stop();
      return (ok: true, error: null);
    }

    await stop();

    if (kIsWeb && !_webUnlocked) {
      _webUnlocked = true;
    }

    // The Gemini voice first: it uses the Gemini key kept on the NGMY server (no voice key on the phone).
    var mime = 'audio/wav';
    var fetched = await _fetchGeminiSpeech(text: trimmed);
    final geminiError = fetched.error;
    if (fetched.bytes == null || fetched.bytes!.isEmpty) {
      // ElevenLabs stays as a back-up voice.
      mime = 'audio/mpeg';
      fetched = await _fetchSpeechBytes(apiKey: cleanedKey, text: trimmed, langCode: langCode);
    }
    if (fetched.bytes == null || fetched.bytes!.isEmpty) {
      return (ok: false, error: geminiError ?? fetched.error ?? 'Could not load the voice. Please try again.');
    }

    try {
      _activeKey = key;
      // Phones wake their speaker up only when the sound starts, which swallowed the first word ("How was your
      // day" played as "was your day"). Half a second of quiet in front of the voice gives the speaker time.
      final audio = mime == 'audio/wav' ? padWavStart(fetched.bytes!) : fetched.bytes!;
      await _player.play(BytesSource(audio, mimeType: mime));
      _player.onPlayerComplete.first.then((_) {
        if (_activeKey == key) _activeKey = null;
      });
      return (ok: true, error: null);
    } catch (e) {
      _activeKey = null;
      debugPrint('[elevenlabs] play failed: $e');
      return (ok: false, error: 'Could not play audio on this device.');
    }
  }

  static Future<({Uint8List? bytes, String? error})> _fetchSpeechBytes({
    required String apiKey,
    required String text,
    required String langCode,
  }) async {
    String? lastError;

    if (!kIsWeb) {
      for (final model in _models) {
        final direct = await _fetchDirect(apiKey: apiKey, text: text, modelId: model);
        if (direct.bytes != null) return direct;
        lastError = direct.error ?? lastError;
      }
    }

    for (final model in _models) {
      final viaAiChat = await _fetchViaSupabaseFunction(
        apiKey: apiKey,
        text: text,
        langCode: langCode,
        modelId: model,
      );
      if (viaAiChat.bytes != null) return viaAiChat;
      lastError = viaAiChat.error ?? lastError;
    }

    if (kIsWeb && (lastError == null || lastError.contains('404'))) {
      lastError =
          'Voice proxy needs updating. Admin: redeploy Supabase function $kNgmySupabaseAiFunction (see supabase/functions/ngmy-ai-chat).';
    }

    return (bytes: null, error: _friendlyError(lastError));
  }

  static String? _friendlyError(String? raw) {
    if (raw == null || raw.trim().isEmpty) return null;
    final lower = raw.toLowerCase();
    if (lower.contains('invalid_api_key') || lower.contains('invalid api key')) {
      return 'ElevenLabs rejected this API key. Copy it again from elevenlabs.io → Profile → API Keys, then Save AI Settings.';
    }
    if (lower.contains('quota_exceeded') || lower.contains('insufficient')) {
      return 'ElevenLabs character quota used up. Add credits in your ElevenLabs account.';
    }
    if (lower.contains('prompt are required') || lower.contains('voice proxy not deployed')) {
      return 'Voice server needs updating. Supabase Dashboard → Edge Functions → redeploy $kNgmySupabaseAiFunction, then try again.';
    }
    if (lower.contains('401')) {
      return 'ElevenLabs auth failed (401). Check the API key and that Text-to-Speech is enabled for that key.';
    }
    if (raw.length > 180) return '${raw.substring(0, 177)}…';
    return raw;
  }

  static String? _parseElevenLabsError(String body, int status) {
    try {
      final data = jsonDecode(body);
      if (data is Map) {
        final detail = data['detail'];
        if (detail is Map) {
          final msg = detail['message']?.toString();
          final statusCode = detail['status']?.toString();
          if (msg != null && msg.isNotEmpty) {
            return statusCode != null ? '$statusCode: $msg' : msg;
          }
        }
        final err = data['error']?.toString();
        if (err != null && err.isNotEmpty) return err;
      }
    } catch (_) {}
    if (body.trim().isNotEmpty) return 'HTTP $status: ${body.length > 120 ? body.substring(0, 120) : body}';
    return 'HTTP $status';
  }

  static Future<({Uint8List? bytes, String? error})> _fetchDirect({
    required String apiKey,
    required String text,
    required String modelId,
  }) async {
    // The voice key lives on the NGMY server only; the browser never calls ElevenLabs.
    return (bytes: null, error: 'Voice runs on the NGMY server only.');
  }

  static Future<({Uint8List? bytes, String? error})> _fetchViaSupabaseFunction({
    required String apiKey,
    required String text,
    required String langCode,
    required String modelId,
  }) async {
    try {
      final body = {
        'action': 'elevenlabsTts',
        'text': text,
        'langCode': langCode,
        'voiceId': voiceForLang(langCode),
        'modelId': modelId,
      };
      final data = await ngmyEdgeInvoke(body, timeout: const Duration(seconds: 45));
      if (data != null) {
        final parsed = _parseProxyResponse(data['ok'] != false ? 200 : 400, data);
        if (parsed.bytes != null) return parsed;
        if (parsed.error != null && !parsed.error!.contains('404')) return parsed;
      }
      return (bytes: null, error: 'Voice proxy unavailable.');
    } catch (e) {
      debugPrint('[elevenlabs] fetch: $e');
      return (bytes: null, error: e.toString());
    }
  }

  /// The WAV file [wav] with [ms] milliseconds of silence put in front of the sound. Anything that is not a plain
  /// PCM WAV comes back as it was.
  @visibleForTesting
  static Uint8List padWavStart(Uint8List wav, {int ms = 500}) {
    String tag(int o) => o + 4 <= wav.length ? String.fromCharCodes(wav.sublist(o, o + 4)) : '';
    if (wav.length < 44 || tag(0) != 'RIFF' || tag(8) != 'WAVE') return wav;
    final v = ByteData.sublistView(wav);
    var rate = 0, align = 0, o = 12;
    while (o + 8 <= wav.length) {
      final id = tag(o);
      final size = v.getUint32(o + 4, Endian.little);
      if (id == 'fmt ' && o + 24 <= wav.length) {
        if (v.getUint16(o + 8, Endian.little) != 1) return wav; // not plain PCM
        rate = v.getUint32(o + 12, Endian.little);
        align = v.getUint16(o + 20, Endian.little);
      } else if (id == 'data') {
        if (rate <= 0 || align <= 0) return wav;
        final pad = (rate * ms ~/ 1000) * align;
        final dataStart = o + 8;
        final dataLen = math.min(size, wav.length - dataStart);
        final out = Uint8List(dataStart + pad + dataLen);
        out.setRange(0, dataStart, wav);
        // The silence (zeros) sits between the header and the sound.
        out.setRange(dataStart + pad, out.length, wav, dataStart);
        final ov = ByteData.sublistView(out);
        ov.setUint32(4, out.length - 8, Endian.little);
        ov.setUint32(o + 4, pad + dataLen, Endian.little);
        return out;
      }
      o += 8 + size + (size.isOdd ? 1 : 0);
    }
    return wav;
  }

  /// The Gemini voice of the server: a WAV file of [text] read aloud.
  static Future<({Uint8List? bytes, String? error})> _fetchGeminiSpeech({required String text}) async {
    try {
      final data = await ngmyEdgeInvoke({'action': 'geminiTts', 'text': text, 'voice': 'Kore'}, timeout: const Duration(seconds: 50));
      if (data == null) return (bytes: null, error: null);
      final parsed = _parseProxyResponse(200, data);
      // A message from an older server ("Unknown action") is not shown: the back-up voice is tried instead.
      if (parsed.bytes == null && (parsed.error ?? '').toLowerCase().contains('unknown')) return (bytes: null, error: null);
      return parsed;
    } catch (e) {
      debugPrint('[gemini voice] fetch: $e');
      return (bytes: null, error: null);
    }
  }

  static ({Uint8List? bytes, String? error}) _parseProxyResponse(int status, dynamic data) {
    if (status == 200 && data is Map) {
      final b64 = data['audioBase64']?.toString();
      if (b64 != null && b64.isNotEmpty) {
        try {
          return (bytes: base64Decode(b64), error: null);
        } catch (e) {
          return (bytes: null, error: 'Bad audio from voice proxy: $e');
        }
      }
      final err = data['error']?.toString();
      if (err != null && err.isNotEmpty) return (bytes: null, error: err);
    }
    if (status == 404) return (bytes: null, error: 'Voice proxy not deployed (404).');
    return (bytes: null, error: status > 0 ? 'Voice proxy HTTP $status' : null);
  }

  static ({Uint8List? bytes, String? error}) _parseProxyHttp(int status, String body) {
    if (status == 200) {
      try {
        final data = jsonDecode(body);
        return _parseProxyResponse(status, data);
      } catch (e) {
        return (bytes: null, error: 'Voice proxy bad JSON: $e');
      }
    }
    if (status == 404) return (bytes: null, error: 'Voice proxy not deployed (404).');
    try {
      final data = jsonDecode(body);
      if (data is Map && data['error'] != null) {
        return (bytes: null, error: data['error'].toString());
      }
    } catch (_) {}
    return (bytes: null, error: 'Voice proxy HTTP $status');
  }
}
