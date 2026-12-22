import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_billboard_studio.dart';
import 'package:shared_preferences/shared_preferences.dart';

// The Camera button of the Billboard studio: how the camera moves during the 30 second shot.

double _jump(BbCamFrame a, BbCamFrame b) => (a.eye - b.eye).len + (a.look - b.look).len;

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('about twenty-four moves, each with a name, an icon and a few words', () {
    expect(kBillboardCameraMoves.length, inInclusiveRange(22, 28));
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
      final boards = (tp.places.isEmpty ? 4 : tp.places.length) * billboardViewRounds(tp);
      final each = kBillboardShotSecs / boards;
      // The swoop and the sky hop fly for longer than a cut; they have their own test below.
      for (final id in kBillboardCutMoves.difference({'wipe', 'skyhop'})) {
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
    final each = kBillboardShotSecs / ((tp.places.isEmpty ? 4 : tp.places.length) * billboardViewRounds(tp));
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

  testWidgets('the grid shows the moves two in a row, the choice is kept, and a change starts the shot again', (tester) async {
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

    // Start the show, let some real time pass, then change the move: the shot starts again from 0:00 with the new move.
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
    expect(key.currentState!.shotSecs, lessThan(0.5), reason: 'changing the move starts the full 30 seconds again');
    expect(key.currentState!.shotSecs, lessThan(before));
    expect(key.currentState!.cameraMove, 'helix');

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

  testWidgets('the zoom of a move reaches the camera while the shot plays', (tester) async {
    tester.view.physicalSize = const Size(1170, 2532);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    final key = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key)));
    await tester.pump(const Duration(milliseconds: 50));
    key.currentState!.setCameraMove('vertigo');
    key.currentState!.startShot();
    for (var i = 0; i < 10; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
      await tester.pump(const Duration(milliseconds: 33));
    }
    final want = billboardMoveShot('vertigo', kBbTemplates.first, key.currentState!.shotSecs).lens;
    expect(want, isNot(closeTo(1, 0.02)));
    expect(key.currentState!.cam.lens, closeTo(want, 0.05), reason: 'setView must not put the lens back to normal');
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });

  testWidgets('record mode: a switch next to Edit, and a 3, 2, 1 before the shot starts', (tester) async {
    tester.view.physicalSize = const Size(1170, 2532);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    final key = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key)));
    await tester.pump(const Duration(milliseconds: 50));

    // Right next to Edit, on the same row.
    final edit = tester.getRect(find.textContaining('Edit'));
    final rec = tester.getRect(find.byKey(const ValueKey('bb-record-mode')));
    expect((rec.center.dy - edit.center.dy).abs(), lessThan(4));
    expect(rec.left - edit.right, inInclusiveRange(0, 30));
    expect(find.text('REC'), findsNothing);

    // Off: the shot starts at once, as before.
    await tester.tap(find.textContaining('30 second drone shot'));
    await tester.pump(const Duration(milliseconds: 50));
    expect(key.currentState!.flying, isTrue);
    expect(find.byKey(const ValueKey('bb-countdown')), findsNothing);
    await tester.tap(find.textContaining('Stop the drone'));
    await tester.pump(const Duration(milliseconds: 50));

    // On: it shows clearly, and the shot waits for 3, 2, 1.
    await tester.tap(find.byKey(const ValueKey('bb-record-mode')));
    await tester.pump(const Duration(milliseconds: 50));
    expect(key.currentState!.recordMode, isTrue);
    expect(find.text('REC'), findsOneWidget);
    await tester.tap(find.textContaining('30 second drone shot'));
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('3'), findsOneWidget);
    expect(key.currentState!.flying, isFalse);
    // The same buttons as during the shot, and no Cancel.
    expect(find.textContaining('Cancel'), findsNothing);
    expect(find.textContaining('Stop the drone'), findsOneWidget);
    expect(find.textContaining('Hide everything'), findsOneWidget);
    expect(find.textContaining('Camera:'), findsOneWidget);
    // Changing the camera during the countdown starts it over, with the new move.
    await tester.pump(const Duration(milliseconds: 1200));
    expect(find.text('2'), findsOneWidget);
    key.currentState!.setCameraMove('tiltup');
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('3'), findsOneWidget);
    expect(find.textContaining('Camera: Tilt-up'), findsOneWidget);
    // Hide everything works during the countdown, the 3, 2, 1 stays, and the shot keeps everything hidden.
    await tester.tap(find.textContaining('Hide everything'));
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.textContaining('Stop the drone'), findsNothing);
    expect(find.byKey(const ValueKey('bb-countdown')), findsOneWidget);
    await tester.pump(const Duration(milliseconds: 900));
    expect(find.text('2'), findsOneWidget);
    expect(key.currentState!.flying, isFalse);
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('1'), findsOneWidget);
    expect(key.currentState!.flying, isFalse);
    await tester.pump(const Duration(milliseconds: 950));
    await tester.pump(const Duration(milliseconds: 150));
    expect(key.currentState!.flying, isTrue, reason: 'the shot starts after the 1');
    expect(find.byKey(const ValueKey('bb-countdown')), findsNothing);
    expect(key.currentState!.hideUi, isTrue, reason: 'hidden during the countdown stays hidden for the shot');
    expect(key.currentState!.cameraMove, 'tiltup');
    await tester.tapAt(const Offset(200, 400));
    await tester.pump(const Duration(milliseconds: 50));

    // The page itself is not rebuilt for every frame of the countdown.
    key.currentState!.setCameraMove('drone');
    await tester.tap(find.textContaining('Stop the drone'));
    await tester.pump(const Duration(milliseconds: 50));
    final element = key.currentContext! as Element;
    var builds = 0;
    debugOnRebuildDirtyWidget = (e, _) {
      if (identical(e, element)) builds++;
    };
    try {
      await tester.tap(find.textContaining('30 second drone shot'));
      for (var i = 0; i < 60; i++) {
        await tester.pump(const Duration(milliseconds: 40));
      }
    } finally {
      debugOnRebuildDirtyWidget = null;
    }
    expect(builds, lessThanOrEqualTo(3));
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });

  test('the swoop and the sky hop fly smoothly from board to board without any cut', () {
    for (final tp in kBbTemplates) {
      for (final id in ['wipe', 'skyhop']) {
        var last = billboardMoveShot(id, tp, 0);
        for (var s = 1 / 60; s <= kBillboardShotSecs; s += 1 / 60) {
          final f = billboardMoveShot(id, tp, s);
          // A fast whoosh between boards far apart is fine, a cut (the whole way in one frame) is not.
          expect(_jump(f, last), lessThan((tp.span * 0.12 + 4) * 1.8), reason: '$id on ${tp.id} jumped at $s');
          expect((f.lens - last.lens).abs(), lessThan(0.05), reason: '$id lens jumped at $s');
          last = f;
        }
      }
    }
  });

  test('the new transitions really do something round each change', () {
    final tp = kBbTemplates.first;
    final each = kBillboardShotSecs / ((tp.places.isEmpty ? 4 : tp.places.length) * billboardViewRounds(tp));
    expect(billboardMoveShot('punch', tp, each - 0.01).light, greaterThan(0.8), reason: 'white burst at the change');
    expect(billboardMoveShot('punch', tp, each * 1.5).light, 0);
    expect(billboardMoveShot('spin', tp, each - 0.02).lens, greaterThan(1.3), reason: 'closing in on the spin');
    expect(billboardMoveShot('zoomcut', tp, each - 0.01).lens, greaterThan(2), reason: 'hard zoom into the cut');
    final hold = billboardMoveShot('glitch', tp, each * 1.5);
    expect(hold.dark + hold.light, 0, reason: 'no glitch in the middle of a board');
    var flicker = 0;
    for (var s = each - 0.4; s < each + 0.25; s += 1 / 60) {
      final f = billboardMoveShot('glitch', tp, s);
      if (f.dark > 0 || f.light > 0) flicker++;
    }
    expect(flicker, greaterThan(3), reason: 'it flickers round the change');
    final top = billboardMoveShot('skyhop', tp, each - 0.9);
    expect(top.eye.y, greaterThan(billboardMoveShot('skyhop', tp, each * 1.5).eye.y + tp.span * 0.5), reason: 'high in the sky between boards');
  });

  testWidgets('pin a top three: three in a row at the top of the sheet and on the screen, kept on this phone', (tester) async {
    tester.view.physicalSize = const Size(1170, 2532);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    final key = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key)));
    await tester.pump(const Duration(milliseconds: 50));
    expect(find.byKey(const ValueKey('bb-quick-pins')), findsNothing, reason: 'nothing pinned yet');

    Future<void> openSheet() async {
      await tester.tap(find.textContaining('Camera:'));
      for (var i = 0; i < 12; i++) {
        await tester.pump(const Duration(milliseconds: 60));
      }
    }

    await openSheet();
    expect(find.text('Empty pin'), findsNWidgets(3));
    for (final id in ['birdseye', 'spin', 'punch']) {
      await tester.scrollUntilVisible(find.byKey(ValueKey('bb-pin-$id')), 120, scrollable: find.byType(Scrollable).last);
      await Scrollable.ensureVisible(tester.element(find.byKey(ValueKey('bb-pin-$id'))), alignment: 0.5);
      await tester.pump(const Duration(milliseconds: 50));
      await tester.tap(find.byKey(ValueKey('bb-pin-$id')));
      await tester.pump(const Duration(milliseconds: 50));
    }
    expect(key.currentState!.pins, ['birdseye', 'spin', 'punch']);
    expect(key.currentState!.cameraMove, 'drone', reason: 'pinning does not change the move');
    expect(find.text('Empty pin'), findsNothing);
    // Three in a row.
    final r = [for (final id in ['birdseye', 'spin', 'punch']) tester.getRect(find.byKey(ValueKey('bb-top-$id')))];
    expect((r[0].top - r[1].top).abs(), lessThan(1));
    expect((r[1].top - r[2].top).abs(), lessThan(1));
    expect(r[1].left, greaterThan(r[0].right));
    expect(r[2].left, greaterThan(r[1].right));
    // A fourth is not taken.
    await tester.scrollUntilVisible(find.byKey(const ValueKey('bb-pin-crane')), -120, scrollable: find.byType(Scrollable).last);
    await Scrollable.ensureVisible(tester.element(find.byKey(const ValueKey('bb-pin-crane'))), alignment: 0.5);
    await tester.pump(const Duration(milliseconds: 50));
    await tester.tap(find.byKey(const ValueKey('bb-pin-crane')));
    await tester.pump(const Duration(milliseconds: 50));
    expect(key.currentState!.pins, ['birdseye', 'spin', 'punch']);
    expect(find.byKey(const ValueKey('bb-pins-full')), findsOneWidget);
    // Unpin one, pin the other.
    await tester.tap(find.byKey(const ValueKey('bb-unpin-spin')));
    await tester.pump(const Duration(milliseconds: 50));
    await tester.scrollUntilVisible(find.byKey(const ValueKey('bb-pin-crane')), -120, scrollable: find.byType(Scrollable).last);
    await Scrollable.ensureVisible(tester.element(find.byKey(const ValueKey('bb-pin-crane'))), alignment: 0.5);
    await tester.pump(const Duration(milliseconds: 50));
    await tester.tap(find.byKey(const ValueKey('bb-pin-crane')));
    await tester.pump(const Duration(milliseconds: 50));
    expect(key.currentState!.pins, ['birdseye', 'punch', 'crane']);
    expect(find.byKey(const ValueKey('bb-pins-full')), findsNothing);
    // Tapping a top cell uses it.
    await tester.tap(find.byKey(const ValueKey('bb-top-punch')));
    for (var i = 0; i < 12; i++) {
      await tester.pump(const Duration(milliseconds: 60));
    }
    expect(key.currentState!.cameraMove, 'punch');
    expect((await SharedPreferences.getInstance()).getStringList('ngmy_billboard_camera_pins_v1'), ['birdseye', 'punch', 'crane']);

    // On the screen: three in a row, one tap to change the move, also during the show.
    final q = [for (final id in ['birdseye', 'punch', 'crane']) tester.getRect(find.byKey(ValueKey('bb-quick-$id')))];
    expect((q[0].top - q[2].top).abs(), lessThan(1));
    expect(q[2].left, greaterThan(q[0].right));
    key.currentState!.startShot();
    await tester.pump(const Duration(milliseconds: 50));
    await tester.tap(find.byKey(const ValueKey('bb-quick-birdseye')));
    await tester.pump(const Duration(milliseconds: 50));
    expect(key.currentState!.cameraMove, 'birdseye');
    expect(key.currentState!.flying, isTrue);
    await tester.tap(find.textContaining('Stop the drone'));
    await tester.pump(const Duration(milliseconds: 50));
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));

    // Opened again: the pins come back.
    final key2 = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key2)));
    await tester.pump(const Duration(milliseconds: 100));
    expect(key2.currentState!.pins, ['birdseye', 'punch', 'crane']);
    expect(find.byKey(const ValueKey('bb-quick-crane')), findsOneWidget);
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });
}
