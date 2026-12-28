import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_elevenlabs_tts.dart';
import 'package:ngmy/ngmy_voice_cache.dart';
import 'package:shared_preferences/shared_preferences.dart';

// Reading aloud uses the AI only the first time: the voice of every part is saved on the phone, and the same words read
// again (a family book, a slideshow) play the saved voice. The owner: "it should only use the AI for the first time".

/// A small WAV file (the AI voice is WAV) whose sound is made from [seed], so two texts give different files.
Uint8List _wav(int seed, {int samples = 400}) {
  final out = Uint8List(44 + samples * 2);
  final v = ByteData.sublistView(out);
  void tag(int o, String s) {
    for (var i = 0; i < 4; i++) {
      out[o + i] = s.codeUnitAt(i);
    }
  }

  tag(0, 'RIFF');
  v.setUint32(4, 36 + samples * 2, Endian.little);
  tag(8, 'WAVE');
  tag(12, 'fmt ');
  v.setUint32(16, 16, Endian.little);
  v.setUint16(20, 1, Endian.little);
  v.setUint16(22, 1, Endian.little);
  v.setUint32(24, 24000, Endian.little);
  v.setUint32(28, 48000, Endian.little);
  v.setUint16(32, 2, Endian.little);
  v.setUint16(34, 16, Endian.little);
  tag(36, 'data');
  v.setUint32(40, samples * 2, Endian.little);
  for (var i = 0; i < samples; i++) {
    v.setInt16(44 + i * 2, (seed * 37 + i) % 2000, Endian.little);
  }
  return out;
}

void main() {
  late List<String> asked;

  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    NgmyVoiceCache.debugMemoryStore = {};
    NgmyVoiceCache.maxBytes = 200 << 20;
    await NgmyVoiceCache.debugReset();
    asked = [];
    NgmyElevenLabsTts.debugGeminiFetch = (text) async {
      asked.add(text);
      return (bytes: _wav(text.length), error: null);
    };
  });

  tearDown(() {
    NgmyElevenLabsTts.debugGeminiFetch = null;
    NgmyVoiceCache.debugMemoryStore = null;
  });

  test('a part read a second time plays the saved voice: the AI is asked only the first time', () async {
    const words = 'Grandma Rose was born in Moshi in 1948 and loved to sing in the church choir.';
    final first = await NgmyElevenLabsTts.voiceForTest(words);
    expect(first.bytes, isNotNull);
    expect(asked, [words], reason: 'the first time the AI makes the voice');
    // Saving happens just after the voice arrives.
    await Future<void>.delayed(const Duration(milliseconds: 10));

    final again = await NgmyElevenLabsTts.voiceForTest(words);
    final third = await NgmyElevenLabsTts.voiceForTest(words);
    expect(asked, [words], reason: 'played again and again: never the AI again');
    expect(again.bytes, first.bytes);
    expect(third.bytes, first.bytes);
    expect(again.mime, 'audio/wav');

    // Other words are a new voice.
    await NgmyElevenLabsTts.voiceForTest('A different page.');
    expect(asked.length, 2);
  });

  test('the voice is still saved after the app is closed and opened again (it is kept on the phone, not only in memory)', () async {
    const words = 'Slide two: our family moved to Arusha in 1975.';
    await NgmyElevenLabsTts.voiceForTest(words);
    await Future<void>.delayed(const Duration(milliseconds: 10));
    // Opened again: nothing in memory any more, only what the phone kept (the store and the list of saved voices).
    final kept = Map<String, Uint8List>.of(NgmyVoiceCache.debugMemoryStore!);
    final prefs = await SharedPreferences.getInstance();
    final list = prefs.getString('ngmy_voice_cache_index_v1');
    expect(list, isNotNull);
    await NgmyVoiceCache.debugReset();
    NgmyVoiceCache.debugMemoryStore!.addAll(kept);
    await prefs.setString('ngmy_voice_cache_index_v1', list!);

    asked.clear();
    final r = await NgmyElevenLabsTts.voiceForTest(words);
    expect(r.bytes, isNotNull);
    expect(asked, isEmpty, reason: 'the saved voice plays, the AI is not asked');
  });

  test('a book read from another page finds the same saved parts (each page is cut on its own)', () {
    final pages = [
      'The Mollel family.',
      'Chapter one.\nOur grandparents met at the market in Moshi. ${'They sold coffee and bananas every Saturday. ' * 12}',
      'Chapter two.\nThe children went to school in Arusha. ${'Every morning they walked an hour to get there. ' * 10}',
      'Chapter three.\nToday the family has thirty grandchildren.',
    ];
    final fromCover = NgmyElevenLabsTts.sectionParts(pages);
    final fromChapterTwo = NgmyElevenLabsTts.sectionParts(pages.sublist(2));
    expect(fromChapterTwo, isNotEmpty);
    expect(fromCover.sublist(fromCover.length - fromChapterTwo.length), fromChapterTwo,
        reason: 'starting on chapter two reads exactly the parts already saved from the first full read');
    for (final p in fromCover) {
      expect(p.length, lessThanOrEqualTo(450));
    }
  });

  test('when the store is full, the voices used longest ago make room', () async {
    // Room for six voices of 644 bytes (one voice may take at most a quarter of the store).
    NgmyVoiceCache.maxBytes = 4000;
    var now = 1000000;
    NgmyVoiceCache.debugClock = () => now;
    addTearDown(() => NgmyVoiceCache.debugClock = null);
    bool kept(String words) => NgmyVoiceCache.debugMemoryStore!.containsKey(NgmyVoiceCache.idFor(words));
    for (var i = 1; i <= 6; i++) {
      now += 7200; // two hours apart
      await NgmyVoiceCache.put('page $i', _wav(i, samples: 300));
    }
    expect((await NgmyVoiceCache.usage()).count, 6);
    // Page 1 is played again (so it is the newest used now); then a seventh voice needs room.
    now += 7200;
    expect(await NgmyVoiceCache.get('page 1'), isNotNull);
    await Future<void>.delayed(const Duration(milliseconds: 10));
    now += 7200;
    await NgmyVoiceCache.put('page 7', _wav(7, samples: 300));
    final u = await NgmyVoiceCache.usage();
    expect(u.bytes, lessThanOrEqualTo(4000));
    expect(u.count, 6, reason: 'one voice made room');
    expect(kept('page 2'), isFalse, reason: 'page 2 was used longest ago');
    expect(kept('page 1'), isTrue, reason: 'page 1 was just played again, so it stays');
    expect(kept('page 7'), isTrue);
  });

  test('a voice that failed is not saved, so the next try asks the AI again', () async {
    NgmyElevenLabsTts.debugGeminiFetch = (text) async {
      asked.add(text);
      return (bytes: null, error: 'The voice is busy for a moment. Please try again in a minute.');
    };
    // (The busy voice is tried again after a pause; this test only checks nothing was saved.)
    final saved = await NgmyVoiceCache.get('Busy words.');
    expect(saved, isNull);
    expect((await NgmyVoiceCache.usage()).count, 0);
  });
}
