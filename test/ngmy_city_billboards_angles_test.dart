import 'dart:math' as math;
import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_3d.dart';
import 'package:ngmy/ngmy_construction_home.dart';
import 'package:ngmy/ngmy_construction_homescene.dart';

void main() {
  test('the billboards of the city show their ads from every angle: none stays a black panel', () {
    final city = HomeProject(seed: 7).rooms[11];
    final s = buildHomeRoom(city);
    final hits = HitCache();
    var t = 0.0;
    int frame(Cam3 cam) {
      final rec = ui.PictureRecorder();
      Scene3DPainter(scene: s, cam: cam, hits: hits, clock: ValueNotifier(t), sky: true).paint(Canvas(rec), const Size(900, 420));
      rec.endRecording().dispose();
      t += 1 / 60;
      return Scene3DPainter.lastBlankScreens;
    }

    // The views that used to leave many screens black for good (37 at the third one): after a moment every screen has its picture.
    for (final v in [(0.0, 0.5, 1200.0, 0.0), (math.pi / 2, 0.3, 900.0, 300.0), (math.pi, 0.4, 1500.0, -200.0), (2.4, 0.2, 700.0, 500.0)]) {
      final cam = Cam3(yaw: v.$1, pitch: v.$2, dist: v.$3, target: V3(v.$4, 30, 300))..maxDist = 4000;
      var last = 0;
      for (var f = 0; f < 40; f++) {
        last = frame(cam);
      }
      expect(last, 0, reason: 'view $v: $last screens still black');
    }
    // Turning all the way round: the screens already seen keep their pictures, so nothing goes black on the way.
    final cam = Cam3(yaw: 0, pitch: 0.4, dist: 1300, target: const V3(0, 30, 300))..maxDist = 4000;
    cam.free = true;
    var worst = 0;
    for (var f = 0; f < 240; f++) {
      cam.yaw = f / 240 * 2 * math.pi;
      final b = frame(cam);
      if (f >= 120) worst = math.max(worst, b);
    }
    expect(worst, 0, reason: 'on the second half of the turn every screen was seen before');
  });
}
