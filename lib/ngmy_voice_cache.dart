import 'dart:async';
import 'dart:collection';
import 'dart:convert';
import 'dart:typed_data';

import 'package:crypto/crypto.dart';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'ngmy_voice_cache_io.dart' if (dart.library.html) 'ngmy_voice_cache_web.dart' as platform;

/// Every voice the AI made for reading aloud is kept on the phone (IndexedDB on the web, app files in the phone apps).
/// Reading the same words again (a family book, a slideshow, a summary) plays the saved voice and never asks the AI
/// again, so a book or a slideshow uses the AI only the first time it is played. The voices used longest ago make room
/// when the store passes [maxBytes].
class NgmyVoiceCache {
  NgmyVoiceCache._();

  static const _indexKey = 'ngmy_voice_cache_index_v1';

  /// About an hour and ten minutes of speech (the AI voice is 24 000 samples a second, two bytes each).
  static int maxBytes = 200 << 20;

  /// Tests only: an in-memory store in place of the phone's storage.
  @visibleForTesting
  static Map<String, Uint8List>? debugMemoryStore;

  /// Tests only: the time now, in seconds.
  @visibleForTesting
  static int Function()? debugClock;

  /// The last few voices, so a part played again in the same visit does not even read the storage.
  static final LinkedHashMap<String, Uint8List> _ram = LinkedHashMap<String, Uint8List>();
  static const _ramMax = 8;

  static Future<void> _chain = Future<void>.value();

  /// The name a voice is saved under: the words and the voice that read them (a change of a single letter is a new
  /// voice; the same words in the same voice always find the saved one).
  static String idFor(String text, {String voice = 'Kore'}) =>
      sha256.convert(utf8.encode('ngmy-voice-v1|$voice|${text.trim()}')).toString().substring(0, 40);

  /// What kind of sound file [bytes] is: the AI voice is WAV, the back-up voice MP3.
  static String mimeOf(Uint8List bytes) =>
      bytes.length >= 4 && bytes[0] == 0x52 && bytes[1] == 0x49 && bytes[2] == 0x46 && bytes[3] == 0x46 ? 'audio/wav' : 'audio/mpeg';

  /// The saved voice of [text], or null when it was never read aloud on this phone (or made room for newer voices).
  static Future<Uint8List?> get(String text, {String voice = 'Kore'}) async {
    if (text.trim().isEmpty) return null;
    final id = idFor(text, voice: voice);
    final inRam = _ram.remove(id);
    if (inRam != null) {
      _ram[id] = inRam;
      unawaited(_touch(id, inRam.length));
      return inRam;
    }
    final bytes = await _read(id);
    if (bytes == null || bytes.isEmpty) return null;
    _keepInRam(id, bytes);
    unawaited(_touch(id, bytes.length));
    return bytes;
  }

  /// Saves the voice of [text]. The voices used longest ago are removed when the store grows past [maxBytes].
  static Future<void> put(String text, Uint8List bytes, {String voice = 'Kore'}) async {
    if (text.trim().isEmpty || bytes.isEmpty || bytes.length > maxBytes ~/ 4) return;
    final id = idFor(text, voice: voice);
    _keepInRam(id, bytes);
    if (!await _write(id, bytes)) return;
    await _locked(() async {
      final index = await _loadIndex();
      index[id] = [bytes.length, _nowSec()];
      var total = index.values.fold<int>(0, (s, v) => s + v[0]);
      if (total > maxBytes) {
        // Used longest ago first; saved in the same second: the one saved first goes first.
        final order = index.keys.toList();
        final oldest = index.entries.where((e) => e.key != id).toList()
          ..sort((a, b) {
            final byTime = a.value[1].compareTo(b.value[1]);
            return byTime != 0 ? byTime : order.indexOf(a.key).compareTo(order.indexOf(b.key));
          });
        for (final e in oldest) {
          if (total <= maxBytes) break;
          total -= e.value[0];
          index.remove(e.key);
          _ram.remove(e.key);
          await _delete(e.key);
        }
      }
      await _saveIndex(index);
    });
  }

  /// How many voices are saved and how big they are together (bytes).
  static Future<({int count, int bytes})> usage() async {
    final index = await _loadIndex();
    return (count: index.length, bytes: index.values.fold<int>(0, (s, v) => s + v[0]));
  }

  /// Tests only: forgets everything (the RAM copies and the list of saved voices).
  @visibleForTesting
  static Future<void> debugReset() async {
    _ram.clear();
    debugMemoryStore?.clear();
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_indexKey);
  }

  static void _keepInRam(String id, Uint8List bytes) {
    _ram.remove(id);
    _ram[id] = bytes;
    while (_ram.length > _ramMax) {
      _ram.remove(_ram.keys.first);
    }
  }

  /// Marks a voice as just used (at most once an hour, so playing a book does not write to the phone for every part).
  static Future<void> _touch(String id, int size) => _locked(() async {
        final index = await _loadIndex();
        final now = _nowSec();
        final had = index[id];
        if (had != null && now - had[1] < 3600) return;
        index[id] = [had?[0] ?? size, now];
        await _saveIndex(index);
      });

  static int _nowSec() => debugClock?.call() ?? DateTime.now().millisecondsSinceEpoch ~/ 1000;

  /// One change to the list of saved voices at a time (the next part is saved while the last one is still being noted).
  static Future<T> _locked<T>(Future<T> Function() body) {
    final run = _chain.then((_) => body());
    _chain = run.then((_) {}, onError: (_) {});
    return run;
  }

  static Future<Map<String, List<int>>> _loadIndex() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString(_indexKey);
      if (raw == null || raw.isEmpty) return {};
      final data = jsonDecode(raw);
      if (data is! Map) return {};
      final out = <String, List<int>>{};
      data.forEach((k, v) {
        if (v is List && v.length >= 2 && v[0] is num && v[1] is num) out[k.toString()] = [(v[0] as num).toInt(), (v[1] as num).toInt()];
      });
      return out;
    } catch (e) {
      debugPrint('[voice cache] index: $e');
      return {};
    }
  }

  static Future<void> _saveIndex(Map<String, List<int>> index) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString(_indexKey, jsonEncode(index));
    } catch (e) {
      debugPrint('[voice cache] index save: $e');
    }
  }

  static Future<Uint8List?> _read(String id) async {
    final mem = debugMemoryStore;
    if (mem != null) return mem[id];
    return platform.ngmyVoiceGetImpl(id);
  }

  static Future<bool> _write(String id, Uint8List bytes) async {
    final mem = debugMemoryStore;
    if (mem != null) {
      mem[id] = bytes;
      return true;
    }
    return platform.ngmyVoicePutImpl(id, bytes);
  }

  static Future<void> _delete(String id) async {
    final mem = debugMemoryStore;
    if (mem != null) {
      mem.remove(id);
      return;
    }
    await platform.ngmyVoiceDeleteImpl(id);
  }
}
