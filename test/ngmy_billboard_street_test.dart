import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_3d.dart';
import 'package:ngmy/ngmy_billboard_street.dart';
import 'package:ngmy/ngmy_billboard_studio.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  test('what stands round the boards: things of the road turn the road on, no road takes them away', () {
    var s = <BbExtra>{};
    s = bbToggleExtra(s, BbExtra.traffic);
    expect(s, containsAll([BbExtra.traffic, BbExtra.road]));
    s = bbToggleExtra(s, BbExtra.people);
    s = bbToggleExtra(s, BbExtra.lights);
    s = bbToggleExtra(s, BbExtra.road);
    expect(s, {BbExtra.people}, reason: 'people can walk without a road (a beach); cars and lights cannot');
    expect(bbExtrasFromNames(['road', 'nonsense', 'trees']), {BbExtra.road, BbExtra.trees});
    // A country road has no pavements; a town street has them.
    expect(bbIsTownStreet({BbExtra.road, BbExtra.traffic}), isFalse);
    expect(bbIsTownStreet({BbExtra.road, BbExtra.lamps}), isTrue);
  });

  test('the cars stop at the line on red, go on green, and never drive into each other', () {
    const crossX = 870.0;
    final life = BbStreetLife({BbExtra.road, BbExtra.traffic, BbExtra.lights}, crossX: crossX, night: false);
    final cars = life.movers(0).where((m) => m.polys.length > 20).toList();
    expect(cars.length, greaterThanOrEqualTo(10));
    final x0 = [for (final c in cars) c.x];
    var stoppedAtRed = 0, crossedOnRed = 0;
    final last = [for (final c in cars) c.x];
    for (var t = 0.0; t <= 60; t += 1 / 30) {
      life.movers(t);
      final red = bbSignalAt(t) == BbSignal.red;
      for (var i = 0; i < cars.length; i++) {
        final c = cars[i];
        // The stop line of this car's direction.
        final stop = c.back ? crossX + 112 : crossX - 112;
        final before = c.back ? last[i] > stop : last[i] < stop;
        final after = c.back ? c.x <= stop : c.x >= stop;
        // Wrapping round the end of the stretch is not crossing the line.
        if (red && before && after && (c.x - last[i]).abs() < 500) crossedOnRed++;
        if (red && (c.x - last[i]).abs() < 0.01 && ((c.x - stop).abs() < 260)) stoppedAtRed++;
        last[i] = c.x;
      }
      // Two cars of one lane are never closer than a car and a gap.
      for (var i = 0; i < cars.length; i++) {
        for (var j = i + 1; j < cars.length; j++) {
          if (cars[i].z != cars[j].z) continue;
          expect((cars[i].x - cars[j].x).abs(), greaterThan(115), reason: 'two cars ran into each other at $t s');
        }
      }
    }
    expect(crossedOnRed, 0, reason: 'nobody drives through a red light');
    expect(stoppedAtRed, greaterThan(0), reason: 'cars wait at the red light');
    var moved = 0;
    for (var i = 0; i < cars.length; i++) {
      if ((cars[i].x - x0[i]).abs() > 1) moved++;
    }
    expect(moved, greaterThan(cars.length ~/ 2), reason: 'the traffic keeps moving');
  });

  test('every traffic light shows one lamp, and the walk signal is green only while the cars have red', () {
    final life = BbStreetLife({BbExtra.road, BbExtra.lights}, crossX: 500, night: false);
    for (final t in [2.0, 11.0, 15.0, 21.0]) {
      final lamps = life.movers(t).where((m) => m.polys.length == 1 && m.polys.first.glow).toList();
      final lit = lamps.where((m) => !m.hidden).toList();
      final heads = bbSignalHeads(500);
      expect(lit.length, heads.length, reason: 'one lamp lit on every head at $t s');
      final green = lit.where((m) => m.polys.first.color == const Color(0xFF34D399)).length;
      final carHeads = heads.where((h) => !h.walk).length, walkHeads = heads.length - carHeads;
      final sig = bbSignalAt(t);
      final walk = bbWalkAt(t);
      expect(green, (sig == BbSignal.green ? carHeads : 0) + (walk ? walkHeads : 0), reason: 'at $t s');
      if (walk) expect(sig, BbSignal.red, reason: 'people cross only while the cars have red');
    }
  });

  test('the road reaches the horizon, with its pavements in a town and without them in the country', () {
    final tp = kBbTemplates.first;
    final town = buildBillboardScene(tp, BbContent(), place: bbSettingById('street'), extras: {BbExtra.road, BbExtra.lamps}, look: BbStreetLook());
    final country = buildBillboardScene(tp, BbContent(), place: bbSettingById('hills'), extras: {BbExtra.road}, look: BbStreetLook());
    double reach(Scene3D s) => s.screens.map((q) => q.corners.map((c) => c.x.abs()).reduce((a, b) => a > b ? a : b)).reduce((a, b) => a > b ? a : b);
    expect(reach(town), BbStreet.reach);
    expect(reach(country), BbStreet.reach);
    final road = country.screens.where((q) => q.corners.first.y < 1).length;
    expect(town.screens.length, greaterThan(country.screens.length), reason: 'the town has pavements too');
    expect(road, greaterThan(10));
    // The old hut, cones and planters are gone from a real place; the green grass is the place's own.
    final plain = buildBillboardScene(tp, BbContent());
    expect(town.polys.length, lessThan(plain.polys.length + 1200));
  });

  testWidgets('the buttons at the bottom are always two lines that line up', (tester) async {
    SharedPreferences.setMockInitialValues({});
    tester.view.physicalSize = const Size(1170, 2532);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    final key = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key)));
    await tester.pump(const Duration(milliseconds: 50));
    Set<double> rows(List<String> labels) => {for (final l in labels) (tester.getCenter(find.textContaining(l)).dy).roundToDouble()};
    final idle = ['🪧 Billboard', '✏️ Edit', '🎬 Drone shot', '📍', '🎥'];
    for (final l in idle) {
      expect(find.textContaining(l), findsOneWidget, reason: l);
    }
    expect(rows(idle).length, 2, reason: 'two lines of buttons');
    final r = tester.getCenter(find.byKey(const ValueKey('bb-record-mode'))).dy.roundToDouble();
    expect(rows(['🪧 Billboard']).first, r, reason: 'the record switch is on the first line');
    // Both lines are as wide as each other.
    final first = tester.getRect(find.ancestor(of: find.textContaining('🪧 Billboard'), matching: find.byType(Container)).first);
    final second = tester.getRect(find.ancestor(of: find.textContaining('📍'), matching: find.byType(Container)).first);
    expect((first.left - second.left).abs(), lessThan(1));
    // During the show: still two lines.
    key.currentState!.startShot();
    await tester.pump(const Duration(milliseconds: 50));
    expect(rows(['Stop the drone', 'Hide everything', 'Camera:']).length, 2);
    await tester.tap(find.textContaining('Stop the drone'));
    await tester.pump(const Duration(milliseconds: 50));
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });
}
