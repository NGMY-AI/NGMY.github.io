import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_billboard_studio.dart';
import 'package:shared_preferences/shared_preferences.dart';

// The Camera button of the Billboard studio: how the camera moves during the 30 second shot.

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('every camera move gives a sensible view for every billboard, all through the shot', () {
    for (final tp in kBbTemplates) {
      for (final m in kBillboardCameraMoves) {
        for (var s = 0.0; s <= kBillboardShotSecs; s += 0.25) {
          final (eye, look, fade) = billboardMoveShot(m.$1, tp, s);
          for (final v in [eye.x, eye.y, eye.z, look.x, look.y, look.z]) {
            expect(v.isFinite, isTrue, reason: '${m.$1} on ${tp.id} at $s');
          }
          expect(eye.y, greaterThanOrEqualTo(18), reason: 'never below a person height: ${m.$1} on ${tp.id}');
          expect((eye - look).len, greaterThan(5), reason: 'the camera is not inside what it looks at');
          expect(fade, inInclusiveRange(0, 1));
          if (m.$1 != 'fade') expect(fade, 0);
        }
      }
    }
  });

  test('the smooth moves never jump from one frame to the next', () {
    for (final tp in kBbTemplates) {
      for (final id in ['glide', 'orbit', 'push', 'still', 'pan']) {
        var (lastEye, lastLook, _) = billboardMoveShot(id, tp, 0);
        for (var s = 1 / 60; s <= kBillboardShotSecs; s += 1 / 60) {
          final (eye, look, _) = billboardMoveShot(id, tp, s);
          final step = (eye - lastEye).len + (look - lastLook).len;
          expect(step, lessThan(tp.span * 0.05 + 2), reason: '$id on ${tp.id} jumped at $s');
          lastEye = eye;
          lastLook = look;
        }
      }
      // The still shot really is still.
      final (a, _, _) = billboardMoveShot('still', tp, 1);
      final (b, _, _) = billboardMoveShot('still', tp, 20);
      expect((a - b).len, lessThan(1e-6));
    }
  });

  test('the fade goes dark at each change of board and is clear in between', () {
    final tp = kBbTemplates.firstWhere((t) => t.signs > 1, orElse: () => kBbTemplates.first);
    final views = tp.places.isEmpty ? 4 : tp.places.length;
    final each = kBillboardShotSecs / views;
    final (_, _, atChange) = billboardMoveShot('fade', tp, each);
    final (_, _, between) = billboardMoveShot('fade', tp, each * 1.5);
    expect(atChange, greaterThan(0.9));
    expect(between, 0);
  });

  testWidgets('the choice is used at once, kept on the phone, and the shot still does not rebuild the page', (tester) async {
    tester.view.physicalSize = const Size(1170, 2532);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    final key = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key)));
    await tester.pump(const Duration(milliseconds: 50));
    expect(find.textContaining('Camera: Drone tour'), findsOneWidget);

    await tester.tap(find.textContaining('Camera:'));
    for (var i = 0; i < 12; i++) {
      await tester.pump(const Duration(milliseconds: 60));
    }
    // All the moves are offered.
    for (final m in kBillboardCameraMoves.take(5)) {
      expect(find.text(m.$3), findsOneWidget);
    }
    await tester.tap(find.text('Slow glide'));
    for (var i = 0; i < 12; i++) {
      await tester.pump(const Duration(milliseconds: 60));
    }
    expect(key.currentState!.cameraMove, 'glide');
    expect(find.textContaining('Camera: Slow glide'), findsOneWidget);
    key.currentState!.setCameraMove('fade');
    await tester.pump(const Duration(milliseconds: 60));
    expect(find.textContaining('Camera: Fade between boards'), findsOneWidget);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getString('ngmy_billboard_camera_move_v1'), 'fade');

    key.currentState!.startShot();
    await tester.pump();
    final element = key.currentContext! as Element;
    var builds = 0;
    debugOnRebuildDirtyWidget = (e, _) {
      if (identical(e, element)) builds++;
    };
    try {
      for (var i = 0; i < 30; i++) {
        await tester.pump(const Duration(milliseconds: 33));
      }
    } finally {
      debugOnRebuildDirtyWidget = null;
    }
    expect(builds, lessThanOrEqualTo(2));
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));

    // Opened again: the saved choice comes back.
    final key2 = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key2)));
    await tester.pump(const Duration(milliseconds: 100));
    expect(key2.currentState!.cameraMove, 'fade');
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });
}
