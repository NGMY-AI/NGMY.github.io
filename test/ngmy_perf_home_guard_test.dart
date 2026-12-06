import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:ngmy/main.dart' as app;
import 'package:ngmy/ngmy_bottom_nav_frame.dart';
import 'package:ngmy/ngmy_home_glass_cards.dart';
import 'package:ngmy/ngmy_cashier_reminder_service.dart';
import 'package:ngmy/ngmy_civic_gives.dart';
import 'package:ngmy/ngmy_helper_alarm_watcher.dart';
import 'package:ngmy/ngmy_item_reminder_service.dart';
import 'package:ngmy/ngmy_medicine_reminder_service.dart';
import 'package:ngmy/ngmy_net_trace.dart';
import 'package:ngmy/ngmy_network_resilience.dart';
import 'package:ngmy/ngmy_top_clear.dart';

// Speed guard for the home screen and the bottom tabs (see PERFORMANCE_RULES.md). Opens the real app shell with an
// empty account, taps every bottom tab, and counts what keeps rebuilding while nobody touches the phone. A screen that
// is rebuilt again and again while it just sits there makes every menu feel slow and drains the battery: the NGMY badge
// on home did that 60 times a second, and the Communicate background about 6,400 widgets a second.

Future<void> _openShell(WidgetTester tester, {bool keepSize = false}) async {
  if (!keepSize) {
    tester.view.physicalSize = const Size(1170, 2532);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
  }
  final user = app.UserData(email: 'perf-guard@example.test', username: 'Guard');
  await tester.pumpWidget(
    MaterialApp(
      home: app.MainScreen(
        user: user,
        allTransactions: const [],
        allUsers: [user],
        globalPlans: const [],
        allMedia: const [],
        allAnnouncements: const [],
        config: app.AppConfig(),
        onThemeChanged: (_) {},
        currentThemeMode: ThemeMode.light,
        onLogout: () {},
        onDataChanged: () {},
        onAddTransaction: (_) {},
        onProcessTransaction: (_, __) async {},
        onAddPlan: (_) {},
        onPostMedia: (_) {},
        onAddAnnouncement: (_) {},
        onDeleteAnnouncement: (_) {},
        onClearAllAnnouncements: () {},
      ),
    ),
  );
  for (var i = 0; i < 10; i++) {
    await tester.pump(const Duration(milliseconds: 500));
  }
}

Future<void> _closeShell(WidgetTester tester) async {
  await tester.pumpWidget(const SizedBox());
  // The app-wide reminder checks run for the whole visit; a test has to stop them itself.
  ngmyStopItemReminderWatcher();
  ngmyStopHelperAlarmWatcher();
  ngmyStopMedicineReminderWatcher();
  ngmyStopCashierReminderWatcher();
  ngmyCivicGivesStopWatcher();
  ngmyNetTraceStop();
  for (var i = 0; i < 40; i++) {
    await tester.pump(const Duration(seconds: 15));
  }
}

/// Widgets rebuilt during one second of nobody touching the screen, and how many of the 60 frames asked for another.
Future<(int, int)> _idleSecond(WidgetTester tester) async {
  // Let real work that is still on its way (reading saved data, a refused network call) finish first, so a slow
  // computer does not count it: only what keeps going on and on is measured.
  for (var i = 0; i < 3; i++) {
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 200)));
    await tester.pump(const Duration(milliseconds: 500));
  }
  var rebuilds = 0, frames = 0;
  debugOnRebuildDirtyWidget = (_, __) => rebuilds++;
  try {
    for (var i = 0; i < 60; i++) {
      await tester.pump(const Duration(milliseconds: 16));
      if (tester.binding.hasScheduledFrame) frames++;
    }
  } finally {
    debugOnRebuildDirtyWidget = null;
  }
  return (rebuilds, frames);
}

/// Every blur, frosted glass or filter layer whose top edge is in the top 240 points of the screen (status bar and
/// page title), with the widgets that made it.
List<String> _blursOverTop(WidgetTester tester, String where) {
  final hits = <String>[];
  void visit(RenderObject r) {
    final t = r.runtimeType.toString();
    if (r is RenderBox && r.hasSize && r.size.height > 1 && (t.contains('BackdropFilter') || t.contains('ImageFilter'))) {
      final y = r.localToGlobal(Offset.zero).dy;
      if (y < 240) {
        final c = r.debugCreator;
        hits.add('$where: $t at ${y.toStringAsFixed(0)} <= ${c is DebugCreator ? c.element.debugGetCreatorChain(6) : ''}');
      }
    }
    r.visitChildren(visit);
  }
  for (final v in tester.binding.renderViews) {
    visit(v);
  }
  return hits;
}

/// Every text or icon whose top is inside the top [band] points (it would sit in the blurred band).
List<String> _textInBand(WidgetTester tester, String where, double band) {
  final hits = <String>[];
  void visit(RenderObject r) {
    if (r is RenderParagraph && r.hasSize && r.size.height > 1) {
      final y = r.localToGlobal(Offset.zero).dy;
      if (y < band && y + r.size.height > 0) hits.add('$where: "${r.text.toPlainText().trim()}" at ${y.toStringAsFixed(0)}');
    }
    r.visitChildren(visit);
  }
  for (final v in tester.binding.renderViews) {
    visit(v);
  }
  return hits;
}

void main() {
  // Saved settings start empty, as on a new phone (no plugin is there in a test).
  setUp(() => SharedPreferences.setMockInitialValues({}));

  testWidgets('home and the bottom tabs sit still when nobody touches them', (tester) async {
    // The test font is much wider than the real one, so some cards overflow here only: that is not what this test
    // checks, so those layout messages are let through. Every other error still fails the test.
    final onError = FlutterError.onError;
    FlutterError.onError = (d) {
      if (d.exceptionAsString().contains('overflowed')) return;
      onError?.call(d);
    };
    try {
      await _homeAndTabs(tester);
    } finally {
      FlutterError.onError = onError;
    }
  });

  testWidgets('nothing blurs the top of home or the bottom tabs (the title and the round buttons stay sharp)', (tester) async {
    final onError = FlutterError.onError;
    FlutterError.onError = (d) {
      if (d.exceptionAsString().contains('overflowed')) return;
      onError?.call(d);
    };
    try {
      // An iPhone 15 Pro Max: 430 by 932 points, three pixels a point, with the clock and the home bar.
      tester.view.physicalSize = const Size(1290, 2796);
      tester.view.devicePixelRatio = 3;
      tester.view.padding = const FakeViewPadding(top: 177, bottom: 102);
      addTearDown(tester.view.reset);
      await _openShell(tester, keepSize: true);
      final bad = <String>[..._blursOverTop(tester, 'home')];
      final bar = tester.getRect(find.byType(NgmySculptedBottomNavFrame).first);
      for (var k = 1; k < 7; k++) {
        await tester.tapAt(Offset(bar.left + bar.width * (k + 0.5) / 7, bar.center.dy));
        for (var i = 0; i < 6; i++) {
          await tester.pump(const Duration(milliseconds: 500));
        }
        bad.addAll(_blursOverTop(tester, 'bottom tab $k'));
      }
      expect(bad, isEmpty, reason: 'a blur or frosted layer over the top band makes the title and buttons look soft');
      await _closeShell(tester);
    } finally {
      FlutterError.onError = onError;
    }
  });

  testWidgets('on iPhone Safari the titles and top buttons start below the band the phone blurs', (tester) async {
    // iPhone Safari softly blurs the page under the clock and a little below it (its own effect, not the app's). The
    // headers of home and every bottom tab must start below that band: the status bar plus kNgmySafariTopBlurDepth.
    final onError = FlutterError.onError;
    FlutterError.onError = (d) {
      if (d.exceptionAsString().contains('overflowed')) return;
      onError?.call(d);
    };
    ngmyTopClearForce = true;
    try {
      tester.view.physicalSize = const Size(1290, 2796);
      tester.view.devicePixelRatio = 3;
      tester.view.padding = const FakeViewPadding(top: 177, bottom: 102);
      addTearDown(tester.view.reset);
      const band = 59 + kNgmySafariTopBlurDepth; // 93 points on this phone, as measured on the owner's screenshots
      await _openShell(tester, keepSize: true);
      final bad = <String>[..._textInBand(tester, 'home', band)];
      final bar = tester.getRect(find.byType(NgmySculptedBottomNavFrame).first);
      for (var k = 1; k < 7; k++) {
        await tester.tapAt(Offset(bar.left + bar.width * (k + 0.5) / 7, bar.center.dy));
        for (var i = 0; i < 6; i++) {
          await tester.pump(const Duration(milliseconds: 500));
        }
        bad.addAll(_textInBand(tester, 'bottom tab $k', band));
      }
      expect(bad, isEmpty, reason: 'a title or icon inside the band iPhone Safari blurs looks soft');
      await _closeShell(tester);
    } finally {
      ngmyTopClearForce = null;
      FlutterError.onError = onError;
    }
  });

  test('the app shell keeps its pages below the band iPhone Safari blurs', () {
    final main = File('lib/main.dart').readAsStringSync();
    expect(main, contains('child: NgmyTopClear(child: _idx == 0'));
    expect(kNgmySafariTopBlurDepth, greaterThanOrEqualTo(34));
  });

  testWidgets('menus only ask the server for what is open, and nothing while idle', (tester) async {
    // The app is told it is online; in a test every request gets an instant refusal, so nothing reaches the server.
    // Each request is counted where it leaves the app (lib/ngmy_net_trace.dart).
    final onError = FlutterError.onError;
    FlutterError.onError = (d) {
      if (d.exceptionAsString().contains('overflowed')) return;
      onError?.call(d);
    };
    ngmyTestCloudReachable = true;
    try {
      await _serverCalls(tester);
    } finally {
      ngmyTestCloudReachable = null;
      FlutterError.onError = onError;
    }
  });
}

/// Lets [seconds] of app time pass, letting real background work (refused requests) finish as it goes.
Future<void> _wait(WidgetTester tester, int seconds) async {
  for (var i = 0; i < seconds; i++) {
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 30)));
    await tester.pump(const Duration(seconds: 1));
  }
}

Future<void> _serverCalls(WidgetTester tester) async {
  ngmyNetTraceLog.clear();
  await _openShell(tester);
  await _wait(tester, 20);
  final startup = List.of(ngmyNetTraceLog);
  // ignore: avoid_print
  print('startup: ${startup.length} requests');
  expect(startup.length, lessThanOrEqualTo(6), reason: 'opening the app asks only for home: $startup');

  ngmyNetTraceLog.clear();
  await _wait(tester, 150);
  expect(ngmyNetTraceLog, isEmpty, reason: 'nothing may be asked while the app sits on home (a phone in a pocket)');

  final bar = tester.getRect(find.byType(NgmySculptedBottomNavFrame).first);
  Future<List<String>> open(int k) async {
    ngmyNetTraceLog.clear();
    await tester.tapAt(Offset(bar.left + bar.width * (k + 0.5) / 7, bar.center.dy));
    await _wait(tester, 6);
    return List.of(ngmyNetTraceLog);
  }

  for (var k = 1; k < 7; k++) {
    final calls = await open(k);
    // ignore: avoid_print
    print('bottom tab $k: ${calls.length} requests');
    expect(calls.length, lessThanOrEqualTo(3), reason: 'opening bottom tab $k loads only what it shows: $calls');
    // Opening a menu never saves anything to the server (the referral entry is the one exception: it is sent until it
    // has once arrived, then once a day; here every request is refused, so it is tried each time).
    final writes = calls.where((c) => c.contains(' op=up') || c.contains(' op=i') || c.contains(' op=d')).where((c) => !c.contains('key=d16'));
    expect(writes, isEmpty, reason: 'opening bottom tab $k wrote to the server: $writes');
  }
  // Opened again straight away, a menu uses what it already has.
  await open(2);
  expect(await open(3), isEmpty, reason: 'bottom tab 3 opened again within a minute asked the server again');

  ngmyNetTraceLog.clear();
  await _wait(tester, 150);
  expect(ngmyNetTraceLog, isEmpty, reason: 'nothing may be asked while the app sits on a menu');
  await _closeShell(tester);
}

Future<void> _homeAndTabs(WidgetTester tester) async {
  await _openShell(tester);
  final (homeRebuilds, homeFrames) = await _idleSecond(tester);
  // ignore: avoid_print
  print('home idle: $homeRebuilds rebuilds, $homeFrames of 60 frames wanted another');
  // The NGMY badge is still in light mode (it used to rebuild 60 times a second for nothing).
  expect(find.descendant(of: find.byType(NgmyHomeBrandBadge), matching: find.byType(AnimatedBuilder)), findsNothing);
  // The "save NGMY like an app" card breathes and shines on purpose (about 1,800 rebuilds a second, on its own
  // repaint layer). Anything more that keeps moving on home goes over this.
  expect(homeRebuilds, lessThanOrEqualTo(2000), reason: 'home rebuilt $homeRebuilds widgets in one idle second');

  final bar = tester.getRect(find.byType(NgmySculptedBottomNavFrame).first);
  // Tab 0 is home again (its install card moves on purpose). Tab 4 is Communicate: its background moves on purpose and
  // its advisor cards glow (about 11 times a second).
  const budget = {0: 2500, 4: 5000};
  for (var k = 0; k < 7; k++) {
    await tester.tapAt(Offset(bar.left + bar.width * (k + 0.5) / 7, bar.center.dy));
    for (var i = 0; i < 8; i++) {
      await tester.pump(const Duration(milliseconds: 500));
    }
    final (rebuilds, frames) = await _idleSecond(tester);
    // ignore: avoid_print
    print('bottom tab $k idle: $rebuilds rebuilds, $frames of 60 frames wanted another');
    expect(rebuilds, lessThanOrEqualTo(budget[k] ?? 300), reason: 'bottom tab $k rebuilds $rebuilds widgets a second while idle');
  }
  await _closeShell(tester);
}
