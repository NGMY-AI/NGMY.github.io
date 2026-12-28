import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'ngmy_ai_client.dart';
import 'ngmy_edge_invoke.dart';
import 'ngmy_voice_cache.dart';

/// ElevenLabs text-to-speech for translated chat messages (English / Swahili).
/// AI text without its markdown marks, for showing and for reading aloud: "### Summary" becomes "Summary",
/// "**rent**" becomes "rent", "- item" bullets lose the dash, links keep their words.
String ngmyPlainAiText(String text) {
  var s = text.replaceAll('\r\n', '\n');
  s = s.replaceAll(RegExp(r'^[ \t]*#{1,6}[ \t]*', multiLine: true), '');
  s = s.replaceAll(RegExp(r'^[ \t]*([-*+•])[ \t]+', multiLine: true), '• ');
  s = s.replaceAll(RegExp(r'^[ \t]*(-{3,}|\*{3,}|_{3,})[ \t]*$', multiLine: true), '');
  s = s.replaceAllMapped(RegExp(r'\[([^\]]+)\]\([^)]+\)'), (m) => m[1]!);
  s = s.replaceAll(RegExp(r'\*\*|__|`'), '');
  s = s.replaceAllMapped(RegExp(r'(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)', multiLine: true), (m) => '${m[1]}${m[2]}');
  s = s.replaceAll(RegExp(r'\n{3,}'), '\n\n');
  return s.trim();
}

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

  /// The key of what is being read aloud right now (null when quiet). Speaker buttons listen to it.
  static final ValueNotifier<String?> active = ValueNotifier<String?>(null);

  static void _setActive(String? key) {
    _activeKey = key;
    active.value = key;
  }

  /// True from the tap until the last word was read (also in the short gaps between parts of a long text).
  static bool isSpeaking(String key) => _activeKey == key;

  static Future<void> stop() async {
    _setActive(null);
    await _player.stop();
  }

  /// [text] cut into parts of at most [max] letters, at the end of a sentence where possible, so a long summary
  /// starts quickly and every part is made in time.
  @visibleForTesting
  static List<String> chunks(String text, {int first = 200, int max = 450}) {
    final out = <String>[];
    var rest = text.trim();
    // The first part is short, so the voice starts after a few seconds; the next parts are made while it plays.
    while (rest.length > (out.isEmpty ? first : max)) {
      final lim = out.isEmpty ? first : max;
      var cut = -1;
      for (final mark in ['\n', '. ', '! ', '? ', '; ', ', ', ' ']) {
        final at = rest.lastIndexOf(mark, lim);
        if (at > lim ~/ 3) {
          cut = at + mark.length;
          break;
        }
      }
      if (cut <= 0) cut = lim;
      out.add(rest.substring(0, cut).trim());
      rest = rest.substring(cut).trim();
    }
    if (rest.isNotEmpty) out.add(rest);
    return out.where((c) => c.isNotEmpty).toList();
  }

  /// Tests only: stands in for the server's Gemini voice.
  @visibleForTesting
  static Future<({Uint8List? bytes, String? error})> Function(String text)? debugGeminiFetch;

  /// Tests only: one part, exactly as [speak] gets it (saved voice or a new one from the AI).
  @visibleForTesting
  static Future<({Uint8List? bytes, String mime, String? error})> voiceForTest(String text) => _voice(text, '', 'en');

  /// One part read aloud. Read before on this phone: the saved voice, and the AI is not asked again. Otherwise the
  /// Gemini voice (the Gemini key kept on the NGMY server, no key on the phone), ElevenLabs as a back-up, and the new
  /// voice is saved for the next time.
  static Future<({Uint8List? bytes, String mime, String? error})> _voice(String text, String apiKey, String langCode) async {
    final saved = await NgmyVoiceCache.get(text);
    if (saved != null) return (bytes: saved, mime: NgmyVoiceCache.mimeOf(saved), error: null);
    final made = await _voiceFromAi(text, apiKey, langCode);
    if (made.bytes != null && made.bytes!.isNotEmpty) unawaited(NgmyVoiceCache.put(text, made.bytes!));
    return made;
  }

  static Future<({Uint8List? bytes, String mime, String? error})> _voiceFromAi(String text, String apiKey, String langCode) async {
    var g = await _fetchGeminiSpeech(text: text);
    // Busy or too fast (a slideshow asks for the voice slide after slide): wait a moment and try again, twice.
    for (final wait in const [5, 12]) {
      final busy = g.bytes == null && RegExp(r'busy|too fast|wait a little|try again in a minute', caseSensitive: false).hasMatch(g.error ?? '');
      if (!busy) break;
      await Future<void>.delayed(Duration(seconds: wait));
      g = await _fetchGeminiSpeech(text: text);
    }
    if (g.bytes != null && g.bytes!.isNotEmpty) return (bytes: g.bytes, mime: 'audio/wav', error: null);
    // The Gemini voice answered with a clear reason (busy, limit used up): say it, do not wait for the back-up too.
    if (g.error != null) return (bytes: null, mime: '', error: g.error);
    final e = await _fetchSpeechBytes(apiKey: apiKey, text: text, langCode: langCode);
    if (e.bytes != null && e.bytes!.isNotEmpty) return (bytes: e.bytes, mime: 'audio/mpeg', error: null);
    return (bytes: null, mime: '', error: g.error ?? e.error ?? 'Could not load the voice. Please try again.');
  }

  /// The parts to read for [sections] (the pages of a book): each section is cut on its own, so a page always gives
  /// the same parts, wherever the reading started, and its saved voice is found again.
  @visibleForTesting
  static List<String> sectionParts(List<String> sections) => [
        for (final s in sections) ...chunks(speechText(s)),
      ];

  /// Reads [text] aloud (or [sections], one after another: the pages of a book). Returns as soon as the voice starts
  /// (or fails); the rest of a long text keeps playing, part after part, until the end or until [stop]. Tapping the
  /// same [key] again while it reads stops it. A part read before on this phone plays its saved voice (no AI).
  static Future<({bool ok, String? error})> speak({
    String apiKey = '',
    String text = '',
    List<String>? sections,
    required String langCode,
    required String key,
  }) async {
    // Read the words only, never the marks of the AI text (### titles, ** bold, bullets).
    final parts = sections != null ? sectionParts(sections) : chunks(speechText(text));
    if (parts.isEmpty) return (ok: false, error: 'Nothing to read aloud.');
    if (isSpeaking(key)) {
      await stop();
      return (ok: true, error: null);
    }
    await stop();
    if (kIsWeb && !_webUnlocked) _webUnlocked = true;
    _setActive(key);

    final cleanedKey = sanitizeKey(apiKey);
    final started = Completer<({bool ok, String? error})>();
    unawaited(() async {
      var next = _voice(parts.first, cleanedKey, langCode);
      for (var i = 0; i < parts.length; i++) {
        final got = await next;
        if (_activeKey != key) break; // stopped, or another text started
        if (got.bytes == null) {
          if (!started.isCompleted) started.complete((ok: false, error: got.error));
          break;
        }
        // The next part is made while this one plays.
        if (i + 1 < parts.length) next = _voice(parts[i + 1], cleanedKey, langCode);
        try {
          // Phones wake their speaker up only when the sound starts, which swallowed the first word ("How was your
          // day" played as "was your day"). Quiet in front of the voice gives the speaker time.
          final audio = got.mime == 'audio/wav' ? padWavStart(got.bytes!, ms: i == 0 ? 500 : 120) : got.bytes!;
          final done = _player.onPlayerStateChanged.firstWhere((s) => s == PlayerState.completed || s == PlayerState.stopped);
          await _player.play(BytesSource(audio, mimeType: got.mime));
          if (!started.isCompleted) started.complete((ok: true, error: null));
          await done;
        } catch (e) {
          debugPrint('[voice] play failed: $e');
          if (!started.isCompleted) started.complete((ok: false, error: 'Could not play audio on this device.'));
          break;
        }
      }
      if (_activeKey == key) _setActive(null);
      if (!started.isCompleted) started.complete((ok: true, error: null));
    }());
    // Never a spinner for ever: after a minute and a half without any sound, stop and say so.
    return started.future.timeout(const Duration(seconds: 90), onTimeout: () {
      if (_activeKey == key) unawaited(stop());
      return (ok: false, error: 'The voice took too long. Please try again.');
    });
  }

  /// [text] as words to read: no markdown marks (### titles, ** bold, bullets, links), one space between words.
  static String speechText(String text) => ngmyPlainAiText(text).replaceAll(RegExp(r'[ \t]+'), ' ').trim();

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
    final fake = debugGeminiFetch;
    if (fake != null) return fake(text);
    try {
      final data = await ngmyEdgeInvoke({'action': 'geminiTts', 'text': text, 'voice': 'Kore'}, timeout: const Duration(seconds: 75));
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
