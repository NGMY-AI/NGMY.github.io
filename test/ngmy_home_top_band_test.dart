import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:ngmy/main.dart' as app;
import 'package:ngmy/ngmy_cashier_reminder_service.dart';
import 'package:ngmy/ngmy_civic_gives.dart';
import 'package:ngmy/ngmy_helper_alarm_watcher.dart';
import 'package:ngmy/ngmy_item_reminder_service.dart';
import 'package:ngmy/ngmy_medicine_reminder_service.dart';
import 'package:ngmy/ngmy_net_trace.dart';
import 'package:ngmy/ngmy_platform_graphics.dart';

// On an iPhone (iOS 26) the phone itself blurs whatever an app draws just under its clock, about 17 points down. The
// home top row (Loan, NGMY, Help) sat right there and looked blurry. On an iPhone it now starts below that band, and the
// home list is cut at its top edge, so nothing scrolls up into the band.

Future<void> _openShell(WidgetTester tester) async {
  tester.view.physicalSize = const Size(1170, 2532); // the same phone size as the home speed guard
  tester.view.devicePixelRatio = 3;
  addTearDown(tester.view.reset);
  final user = app.UserData(email: 'top-band@example.test', username: 'Band');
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

/// Where the home list is cut at the top (in screen points), and the top of the home top row.
(double cut, Rect row) _measure(WidgetTester tester) {
  final clip = find.byKey(const ValueKey('ngmy-home-top-edge'));
  expect(clip, findsOneWidget, reason: 'the home list is cut at its top edge');
  final box = tester.renderObject<RenderBox>(clip);
  final clipper = tester.widget<ClipRect>(clip).clipper!;
  final cut = box.localToGlobal(Offset.zero).dy + clipper.getClip(box.size).top;
  final row = tester.getRect(find.byKey(const ValueKey('ngmy-home-top-row')));
  expect(find.descendant(of: clip, matching: find.byKey(const ValueKey('ngmy-home-top-row'))), findsOneWidget);
  return (cut, row);
}

/// The test font is much wider than the real one, so some cards overflow here only (as in the home speed guard): those
/// layout messages are let through. Every other error still fails the test.
Future<void> _withoutFontOverflow(Future<void> Function() body) async {
  final onError = FlutterError.onError;
  FlutterError.onError = (d) {
    if (d.exceptionAsString().contains('overflowed')) return;
    onError?.call(d);
  };
  try {
    await body();
  } finally {
    FlutterError.onError = onError;
  }
}

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  testWidgets('on an iPhone the home top row starts below the clock band and nothing scrolls up into it', (tester) async {
    ngmyDebugPretendWeb = true;
    debugDefaultTargetPlatformOverride = TargetPlatform.iOS;
    try {
     await _withoutFontOverflow(() async {
      expect(ngmyIphoneClockBlurBand(), greaterThanOrEqualTo(17), reason: 'the band the phone blurs is about 17 points');
      await _openShell(tester);
      final band = ngmyIphoneClockBlurBand();
      final (cut, row) = _measure(tester);
      // Home starts at the top of the screen here (a test has no clock), so the band is the top [band] points.
      expect(cut, greaterThanOrEqualTo(band), reason: 'the cut edge is below the clock band');
      expect(row.top, greaterThanOrEqualTo(band + 4), reason: 'the top row is clear of the band, with room for the badge glow');

      // Scrolled up: the row slides away under the cut edge, never into the band.
      final scroll = find.descendant(of: find.byKey(const ValueKey('ngmy-home-top-edge')), matching: find.byType(Scrollable)).first;
      tester.state<ScrollableState>(scroll).position.jumpTo(40);
      await tester.pump();
      final (cut2, row2) = _measure(tester);
      expect(cut2, cut, reason: 'the cut edge stays put while the list scrolls');
      expect(row2.top, lessThan(cut2), reason: 'the row did scroll up past the edge (and is cut there)');
      await _closeShell(tester);
     });
    } finally {
      ngmyDebugPretendWeb = false;
      debugDefaultTargetPlatformOverride = null;
    }
  });

  testWidgets('on other phones and computers the home top row stays where it was', (tester) async {
    await _withoutFontOverflow(() async {
      expect(ngmyIphoneClockBlurBand(), 0);
      await _openShell(tester);
      final (cut, row) = _measure(tester);
      expect(row.top, closeTo(2, 0.5), reason: 'the top row keeps its place');
      expect(cut, closeTo(2, 0.5));
      await _closeShell(tester);
    });
  });
}
