import 'dart:typed_data';

import 'package:flutter/material.dart';

import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_elevenlabs_tts.dart';
import 'package:ngmy/ngmy_speak_button.dart';

// The Message translator voice: half a second of quiet goes in front of the sound, so the phone speaker is awake
// before the first word ("How was your day" was played as "was your day").

Uint8List _wav(List<int> samples, int rate) {
  final data = Uint8List(samples.length * 2);
  final dv = ByteData.sublistView(data);
  for (var i = 0; i < samples.length; i++) {
    dv.setInt16(i * 2, samples[i], Endian.little);
  }
  final out = Uint8List(44 + data.length);
  final v = ByteData.sublistView(out);
  void tag(int o, String s) => out.setRange(o, o + 4, s.codeUnits);
  tag(0, 'RIFF');
  v.setUint32(4, 36 + data.length, Endian.little);
  tag(8, 'WAVE');
  tag(12, 'fmt ');
  v.setUint32(16, 16, Endian.little);
  v.setUint16(20, 1, Endian.little);
  v.setUint16(22, 1, Endian.little);
  v.setUint32(24, rate, Endian.little);
  v.setUint32(28, rate * 2, Endian.little);
  v.setUint16(32, 2, Endian.little);
  v.setUint16(34, 16, Endian.little);
  tag(36, 'data');
  v.setUint32(40, data.length, Endian.little);
  out.setRange(44, out.length, data);
  return out;
}

void main() {
  test('half a second of silence goes in front of the voice, and the first word is kept whole', () {
    final wav = _wav([1000, -1000, 2000, 3000], 24000);
    final out = NgmyElevenLabsTts.padWavStart(wav);
    const pad = 24000 ~/ 2 * 2; // half a second, two bytes a sample
    expect(out.length, wav.length + pad);
    final v = ByteData.sublistView(out);
    expect(v.getUint32(4, Endian.little), out.length - 8);
    expect(v.getUint32(40, Endian.little), pad + 8);
    expect(out.sublist(44, 44 + pad).every((b) => b == 0), isTrue, reason: 'quiet first');
    expect(out.sublist(44 + pad), wav.sublist(44), reason: 'then the whole voice, from its first sound');
  });

  test('anything that is not a plain WAV is played as it was', () {
    final mp3 = Uint8List.fromList([0x49, 0x44, 0x33, 1, 2, 3]);
    expect(NgmyElevenLabsTts.padWavStart(mp3), same(mp3));
  });

  test('a long AI summary is read in parts, cut at the end of sentences, and no word is lost', () {
    final sentence = 'The tenant pays the rent on the first day of every month. ';
    final text = List.filled(40, sentence).join();
    final parts = NgmyElevenLabsTts.chunks(text);
    expect(parts.length, greaterThan(2));
    for (final p in parts) {
      expect(p.length, lessThanOrEqualTo(650));
      expect(p.endsWith('.'), isTrue, reason: 'each part ends at the end of a sentence');
    }
    expect(parts.join(' ').replaceAll(' ', ''), text.replaceAll(' ', ''), reason: 'every word is read');
    expect(NgmyElevenLabsTts.chunks('How was your day today'), ['How was your day today']);
  });

  testWidgets('the speaker button shows the spinner, then a stop button, and resets when the voice ends', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: Scaffold(body: Center(child: NgmySpeakButton(text: 'Hello there', speakKey: 'k1', label: 'Listen')))));
    expect(find.byIcon(Icons.volume_up_rounded), findsOneWidget);
    expect(find.text('Listen'), findsOneWidget);
    NgmyElevenLabsTts.active.value = 'k1';
    await tester.pump();
    expect(find.byIcon(Icons.stop_circle_outlined), findsOneWidget);
    expect(find.text('Stop'), findsOneWidget);
    NgmyElevenLabsTts.active.value = null;
    await tester.pump();
    expect(find.byIcon(Icons.volume_up_rounded), findsOneWidget);
  });

  test('the AI marks are taken off: no ### at the start of a scan, no ** around words', () {
    expect(ngmyPlainAiText('### Lease agreement\n**Rent:** 500 dollars\n- Paid monthly\n---\nSee [the law](https://x.y).'),
        'Lease agreement\nRent: 500 dollars\n• Paid monthly\n\nSee the law.');
    expect(NgmyElevenLabsTts.speechText('## Summary\nThe *tenant* pays.'), 'Summary\nThe tenant pays.');
  });

  test('the first part read aloud is short, so the voice starts quickly', () {
    final text = List.filled(30, 'The tenant pays the rent on the first day of every month. ').join();
    final parts = NgmyElevenLabsTts.chunks(text);
    expect(parts.first.length, lessThanOrEqualTo(200));
    for (final p in parts.skip(1)) {
      expect(p.length, lessThanOrEqualTo(450));
    }
  });
}
