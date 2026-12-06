import 'package:flutter/material.dart';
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

// Speed guard for the home screen and the bottom tabs (see PERFORMANCE_RULES.md). Opens the real app shell with an
// empty account, taps every bottom tab, and counts what keeps rebuilding while nobody touches the phone. A screen that
// is rebuilt again and again while it just sits there makes every menu feel slow and drains the battery: the NGMY badge
// on home did that 60 times a second, and the Communicate background about 6,400 widgets a second.

Future<void> _openShell(WidgetTester tester) async {
  tester.view.physicalSize = const Size(1170, 2532);
  tester.view.devicePixelRatio = 3;
  addTearDown(tester.view.reset);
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
