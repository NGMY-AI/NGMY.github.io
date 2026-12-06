import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_billboard_studio.dart';
import 'package:shared_preferences/shared_preferences.dart';

// The Camera button of the Billboard studio: how the camera moves during the 30 second shot.

double _jump(BbCamFrame a, BbCamFrame b) => (a.eye - b.eye).len + (a.look - b.look).len;

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('about twenty moves, each with a name, an icon and a few words', () {
    expect(kBillboardCameraMoves.length, inInclusiveRange(18, 22));
    expect({for (final m in kBillboardCameraMoves) m.$1}.length, kBillboardCameraMoves.length, reason: 'no id twice');
    for (final m in kBillboardCameraMoves) {
      expect(m.$2, isNotEmpty);
      expect(m.$3, isNotEmpty);
      expect(m.$4, isNotEmpty);
    }
    expect(kBillboardCameraMoves.first.$1, 'drone', reason: 'the drone tour stays the first choice');
  });

  test('every camera move gives a sensible view for every billboard, all through the shot', () {
    for (final tp in kBbTemplates) {
      for (final m in kBillboardCameraMoves) {
        for (var s = 0.0; s <= kBillboardShotSecs; s += 0.25) {
          final f = billboardMoveShot(m.$1, tp, s);
          for (final v in [f.eye.x, f.eye.y, f.eye.z, f.look.x, f.look.y, f.look.z, f.lens]) {
            expect(v.isFinite, isTrue, reason: '${m.$1} on ${tp.id} at $s');
          }
          expect(f.eye.y, greaterThanOrEqualTo(18), reason: 'never below a person height: ${m.$1} on ${tp.id}');
          expect((f.eye - f.look).len, greaterThan(4), reason: 'the camera is not inside what it looks at: ${m.$1} on ${tp.id} at $s');
          expect(f.lens, inInclusiveRange(0.5, 2.5));
          expect(f.dark, inInclusiveRange(0, 1));
          expect(f.light, inInclusiveRange(0, 1));
        }
      }
    }
  });

  test('the flowing moves never jump from one frame to the next', () {
    for (final tp in kBbTemplates) {
      for (final m in kBillboardCameraMoves.where((m) => !kBillboardCutMoves.contains(m.$1) && m.$1 != 'drone')) {
        var last = billboardMoveShot(m.$1, tp, 0);
        for (var s = 1 / 60; s <= kBillboardShotSecs; s += 1 / 60) {
          final f = billboardMoveShot(m.$1, tp, s);
          expect(_jump(f, last), lessThan(tp.span * 0.12 + 4), reason: '${m.$1} on ${tp.id} jumped at $s');
          expect((f.lens - last.lens).abs(), lessThan(0.05), reason: '${m.$1} lens jumped at $s');
          last = f;
        }
      }
      final a = billboardMoveShot('still', tp, 1), b = billboardMoveShot('still', tp, 20);
      expect(_jump(a, b), lessThan(1e-6), reason: 'the still shot really is still');
    }
  });

  test('the transitions only change board where a board ends', () {
    for (final tp in kBbTemplates) {
      final boards = tp.places.isEmpty ? 4 : tp.places.length;
      final each = kBillboardShotSecs / boards;
      for (final id in kBillboardCutMoves) {
        var last = billboardMoveShot(id, tp, 0);
        for (var s = 1 / 60; s <= kBillboardShotSecs; s += 1 / 60) {
          final f = billboardMoveShot(id, tp, s);
          final nearChange = ((s / each) - (s / each).round()).abs() * each < 0.9;
          if (!nearChange) expect(_jump(f, last), lessThan(tp.span * 0.12 + 4), reason: '$id on ${tp.id} jumped mid-board at $s');
          last = f;
        }
      }
    }
    final tp = kBbTemplates.first;
    final each = kBillboardShotSecs / (tp.places.isEmpty ? 4 : tp.places.length);
    expect(billboardMoveShot('fade', tp, each).dark, greaterThan(0.9), reason: 'dark right at the change');
    expect(billboardMoveShot('fade', tp, each * 1.5).dark, 0);
    expect(billboardMoveShot('flash', tp, each + 0.02).light, greaterThan(0.5), reason: 'a flash right after the change');
    expect(billboardMoveShot('flash', tp, each * 1.5).light, 0);
  });

  test('the dolly zoom zooms the lens out while the camera moves in', () {
    final tp = kBbTemplates.first;
    final far = billboardMoveShot('vertigo', tp, 0), near = billboardMoveShot('vertigo', tp, kBillboardShotSecs / 4);
    expect((near.eye - near.look).len, lessThan((far.eye - far.look).len));
    expect(near.lens, lessThan(far.lens));
  });

  testWidgets('the grid shows the moves two in a row, the choice is kept, and a change keeps the show going', (tester) async {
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
    // Two tiles side by side in the first row.
    final a = tester.getRect(find.byKey(const ValueKey('bb-cam-drone')));
    final b = tester.getRect(find.byKey(const ValueKey('bb-cam-crane')));
    expect((a.top - b.top).abs(), lessThan(1));
    expect(b.left, greaterThan(a.right));
    await tester.tap(find.byKey(const ValueKey('bb-cam-crane')));
    for (var i = 0; i < 12; i++) {
      await tester.pump(const Duration(milliseconds: 60));
    }
    expect(key.currentState!.cameraMove, 'crane');
    expect(find.textContaining('Camera: Crane rise'), findsOneWidget);
    expect((await SharedPreferences.getInstance()).getString('ngmy_billboard_camera_move_v1'), 'crane');

    // Start the show, let some real time pass, then change the move: the show carries on from the same second.
    key.currentState!.startShot();
    for (var i = 0; i < 15; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
      await tester.pump(const Duration(milliseconds: 33));
    }
    final before = key.currentState!.shotSecs;
    expect(before, greaterThan(1));
    key.currentState!.setCameraMove('helix');
    await tester.pump(const Duration(milliseconds: 33));
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 50)));
    await tester.pump(const Duration(milliseconds: 33));
    expect(key.currentState!.flying, isTrue);
    expect(key.currentState!.shotSecs, greaterThanOrEqualTo(before), reason: 'changing the move must not start the show again');

    // Still no rebuild of the page while the show plays.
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
    expect(key2.currentState!.cameraMove, 'helix');
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });
}
