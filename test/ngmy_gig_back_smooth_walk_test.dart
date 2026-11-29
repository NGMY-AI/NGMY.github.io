import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_construction_community.dart';
import 'package:ngmy/ngmy_construction_home.dart';
import 'package:ngmy/ngmy_construction_homescene.dart';
import 'package:ngmy/ngmy_construction_project.dart';
import 'package:ngmy/ngmy_construction_projectpage.dart';

void main() {
  testWidgets('the work tray starts with a Back button, before Devices: from any step it goes back to the real room, and the work is kept', (t) async {
    t.view.physicalSize = const Size(1800, 800);
    t.view.devicePixelRatio = 2.0;
    addTearDown(t.view.reset);
    final p = RoomProject(seed: 3, kind: 0)..fastForward();
    // The city room with its red and green frames is the page under the job.
    await t.pumpWidget(MaterialApp(
      home: Builder(
        builder: (ctx) => Scaffold(body: Center(child: TextButton(onPressed: () => Navigator.of(ctx).push(MaterialPageRoute<void>(builder: (_) => NgmyRoomProjectPage(project: p, paysStars: false))), child: const Text('The room with the frames')))),
      ),
    ));
    for (var round = 0; round < 2; round++) {
      await t.tap(find.text('The room with the frames'));
      await t.pump(const Duration(milliseconds: 400));
      await t.pump(const Duration(milliseconds: 400));
      final back = find.byKey(const Key('tray-back'));
      expect(back, findsOneWidget);
      expect(t.getTopLeft(back).dx, lessThan(t.getTopLeft(find.byKey(const Key('phase-chip'))).dx), reason: 'Back comes before Devices');
      if (round == 0) {
        // Deep in the work: a box picked, its tray filtered.
        final st = t.state(find.byType(NgmyRoomProjectPage)) as dynamic;
        st.pickBoxForTest(p.orders.first.slot);
        await t.pump(const Duration(milliseconds: 300));
        expect(find.byKey(const Key('tray-show-all')), findsOneWidget);
      }
      final mounted = Map.of(p.devs);
      await t.tap(back);
      for (var i = 0; i < 6; i++) {
        await t.pump(const Duration(milliseconds: 200));
      }
      // One tap, straight back to the room: the job page is gone, nothing undone.
      expect(find.byType(NgmyRoomProjectPage), findsNothing);
      expect(find.text('The room with the frames'), findsOneWidget);
      expect(p.drywallDone, isTrue);
      expect(p.devs.keys, mounted.keys);
    }
  });

  test('when the people of the city move only their labels change: the city is not built again', () {
    final home = HomeProject(seed: 4);
    final city = home.rooms[11];
    final c = Community(houseSeed: 4);
    final a = c.figuresIn(home, 11);
    final s = buildHomeRoom(city, residents: a);
    c.calls.add(HelpCall(99, 0, 'power', 'No power', 3));
    final b = c.figuresIn(home, 11);
    final sw = Stopwatch()..start();
    final moved = relabelResidents(s, city, b)!;
    final relabelUs = sw.elapsedMicroseconds;
    sw.reset();
    final full = buildHomeRoom(city, residents: b);
    final rebuildUs = sw.elapsedMicroseconds;
    // ignore: avoid_print
    print('relabel ${relabelUs}us, full rebuild ${rebuildUs}us, ${full.polys.length} faces');
    expect(identical(moved.polys, s.polys), isTrue, reason: 'the same faces');
    expect(identical(moved.screens, s.screens), isTrue, reason: 'the same signs and screens, so their pictures are kept');
    expect([for (final l in moved.labels) l.text], [for (final l in full.labels) l.text], reason: 'the same labels as a full rebuild');
    expect(moved.labels.any((l) => l.text.contains('Help')), isTrue);
    // Moving them again works from the new scene too.
    expect([for (final l in relabelResidents(moved, city, a)!.labels) l.text], [for (final l in s.labels) l.text]);
    // A room of the house is not a city scene.
    expect(relabelResidents(buildHomeRoom(home.rooms[0]), home.rooms[0], b), isNull);
  });
}
