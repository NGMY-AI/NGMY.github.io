import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/main.dart' as app;
import 'package:ngmy/ngmy_bottom_nav_frame.dart';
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
  await tester.pumpWidget(MaterialApp(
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
  ));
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
  testWidgets('home and the bottom tabs sit still when nobody touches them', (tester) async {
    await _openShell(tester);
    final (homeRebuilds, homeFrames) = await _idleSecond(tester);
    expect(homeFrames, 0, reason: 'home in light mode must not ask for frames while idle (an endless animation on home)');
    expect(homeRebuilds, 0);

    final bar = tester.getRect(find.byType(NgmySculptedBottomNavFrame).first);
    // Tab 4 is Communicate: its background moves on purpose and its advisor cards glow (about 11 times a second).
    const budget = {4: 5000};
    for (var k = 0; k < 7; k++) {
      await tester.tapAt(Offset(bar.left + bar.width * (k + 0.5) / 7, bar.center.dy));
      for (var i = 0; i < 8; i++) {
        await tester.pump(const Duration(milliseconds: 500));
      }
      final (rebuilds, _) = await _idleSecond(tester);
      expect(rebuilds, lessThanOrEqualTo(budget[k] ?? 300), reason: 'bottom tab $k rebuilds $rebuilds widgets a second while idle');
    }
    await _closeShell(tester);
  });
}
