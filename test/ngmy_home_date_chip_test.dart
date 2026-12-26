import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_home_glass_cards.dart';
import 'package:ngmy/ngmy_house_care_card.dart';

// The small date chip in the top-right corner of the front home card (on the House Care card it sits right above
// PAYMENT DUE) shows the whole date. It used to end in "..." ("Saturday, 26 Decem...").

bool _fontsLoaded = false;
Future<void> _loadRealFonts() async {
  if (_fontsLoaded) return;
  _fontsLoaded = true;
  final l = FontLoader('Roboto');
  for (final f in ['assets/fonts/Roboto-Regular.ttf', 'assets/fonts/Roboto-Medium.ttf', 'assets/fonts/Roboto-Bold.ttf']) {
    final bytes = File(f).readAsBytesSync();
    l.addFont(Future.value(ByteData.view(bytes.buffer)));
  }
  await l.load();
}

String _houseCare(String status) => ngmyHouseCareSnapshot({
      'status': status,
      'nextDue': DateTime(2026, 12, 24).toIso8601String(),
      'termYears': 1,
      'price': 125,
    }, 'Asende Mkombi');

Future<void> _pumpHomeHouseCareCard(WidgetTester tester, {required double width, required DateTime today, double textScale = 1}) async {
  await tester.binding.setSurfaceSize(Size(width + 32, 420));
  addTearDown(() => tester.binding.setSurfaceSize(null));
  await tester.pumpWidget(MaterialApp(
    debugShowCheckedModeBanner: false,
    theme: ThemeData(useMaterial3: true, fontFamily: 'Roboto', brightness: Brightness.dark),
    builder: (context, child) => MediaQuery(
      data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(textScale)),
      child: child!,
    ),
    home: Scaffold(
      backgroundColor: const Color(0xFF0B1220),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(children: [
          SizedBox(
            height: ngmyHomeCardHeightFor(width),
            // The House Care card as the home screen shows it in front: welcome frame on the left, the date chip and the
            // buttons on the right.
            child: NgmyFrostedCard(
              dateLabel: ngmyHomeDateTabLabel(DateTime(2026, 12, 23)),
              accent: const [Color(0xFF0C4A6E), Color(0xFF0F766E)],
              isFront: true,
              showDateTab: true,
              welcomeName: 'asende',
              today: today,
              onDelete: () {},
              onAdd: () {},
              onManageCloud: () {},
              fillBleed: true,
              child: NgmyHomeCardCanvas(child: NgmyHouseCareCardFace(json: _houseCare('lapsed'))),
            ),
          ),
        ]),
      ),
    ),
  ));
  await tester.pump();
}

void main() {
  test('the chip date keeps the whole day and month; only the weekday is shortened when the full date does not fit', () {
    final sat = DateTime(2026, 12, 26);
    expect(ngmyHomeDateChipLabel(sat, fits: (_) => true), 'Saturday, 26 December');
    expect(ngmyHomeDateChipLabel(sat, fits: (_) => false), 'Sat, 26 December');
    expect(ngmyHomeDateChipLabel(DateTime(2026, 9, 30), fits: (_) => false), 'Wed, 30 September');
    expect(ngmyHomeDateChipLabel(DateTime(2027, 5, 7), fits: (t) => t.length <= 16), 'Friday, 7 May', reason: 'a short date stays as it was');
  });

  for (final width in [343.0, 358.0, 398.0]) {
    for (final today in [DateTime(2026, 12, 26), DateTime(2026, 9, 30), DateTime(2027, 5, 7)]) {
      testWidgets('home House Care card $width wide on ${ngmyHomeDateTabLabel(today)}: the date chip shows the whole date', (tester) async {
        await _loadRealFonts();
        await _pumpHomeHouseCareCard(tester, width: width, today: today);
        expect(tester.takeException(), isNull);
        expect(find.text('PAYMENT DUE'), findsOneWidget);

        final chip = find.byKey(const Key('home-card-date-chip'));
        expect(chip, findsOneWidget);
        final textFinder = find.descendant(of: chip, matching: find.byType(RichText));
        final paragraph = tester.renderObject<RenderParagraph>(textFinder);
        final label = paragraph.text.toPlainText();
        // The day and the whole month are there ...
        expect(label, endsWith('${today.day} ${const ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][today.month - 1]}'));
        // ... and nothing is cut off: no "...", and every letter is painted inside the chip.
        expect(paragraph.didExceedMaxLines, isFalse, reason: '"$label" must not end in ...');
        final chipRect = tester.getRect(chip);
        final textRect = tester.getRect(textFinder);
        expect(textRect.left, greaterThanOrEqualTo(chipRect.left - 0.5));
        expect(textRect.right, lessThanOrEqualTo(chipRect.right + 0.5));
        // At normal text size the date is not shrunk to fit: it is short enough at its own size.
        expect(textRect.width / paragraph.size.width, closeTo(1, 0.01), reason: '"$label" is shown at its normal size');
        // The chip stays one line high, so it does not cover the PAYMENT DUE badge below it.
        expect(chipRect.height, lessThan(24));
        expect(chipRect.bottom, lessThanOrEqualTo(tester.getRect(find.text('PAYMENT DUE')).top + 0.5));
        // The chip keeps its place in the top-right corner of the card.
        final card = tester.getRect(find.byType(NgmyFrostedCard));
        expect(card.right - chipRect.right, closeTo(8, 1));
        expect(chipRect.width, lessThanOrEqualTo(108.5));
      });
    }
  }

  testWidgets('with very big text the date shrinks a little instead of being cut', (tester) async {
    await _loadRealFonts();
    await _pumpHomeHouseCareCard(tester, width: 343, today: DateTime(2026, 9, 30), textScale: 1.6);
    final chip = find.byKey(const Key('home-card-date-chip'));
    final textFinder = find.descendant(of: chip, matching: find.byType(RichText));
    final paragraph = tester.renderObject<RenderParagraph>(textFinder);
    expect(paragraph.text.toPlainText(), 'Wed, 30 September');
    expect(paragraph.didExceedMaxLines, isFalse);
    final chipRect = tester.getRect(chip), textRect = tester.getRect(textFinder);
    expect(textRect.left, greaterThanOrEqualTo(chipRect.left - 0.5));
    expect(textRect.right, lessThanOrEqualTo(chipRect.right + 0.5));
  });
}
