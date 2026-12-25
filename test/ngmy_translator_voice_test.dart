import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_elevenlabs_tts.dart';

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
}
