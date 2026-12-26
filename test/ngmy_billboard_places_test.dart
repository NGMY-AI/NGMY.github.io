import 'dart:io';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_3d.dart';
import 'package:ngmy/ngmy_billboard_studio.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Draws [scene] in [place] from one camera and gives back the picture's pixels (RGBA).
Future<(ByteData, int, int)> _draw(Scene3D scene, NgmyPanorama? place, Cam3 cam, {Size size = const Size(320, 200)}) async {
  final rec = ui.PictureRecorder();
  Scene3DPainter(scene: scene, cam: cam, hits: HitCache(), sky: place == null, panorama: place).paint(Canvas(rec), size);
  final pic = rec.endRecording();
  final img = await pic.toImage(size.width.toInt(), size.height.toInt());
  pic.dispose();
  final data = (await img.toByteData())!;
  final out = (data, img.width, img.height);
  img.dispose();
  return out;
}

Color _px((ByteData, int, int) im, double fx, double fy) {
  final x = (fx * (im.$2 - 1)).round(), y = (fy * (im.$3 - 1)).round();
  final i = (y * im.$2 + x) * 4;
  return Color.fromARGB(im.$1.getUint8(i + 3), im.$1.getUint8(i), im.$1.getUint8(i + 1), im.$1.getUint8(i + 2));
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('every real place has its photo, its ground and its small picture in the app', () {
    expect(File('pubspec.yaml').readAsStringSync(), contains('- assets/images/billboard_places/'));
    final ids = <String>{};
    for (final s in kBbSettings) {
      expect(ids.add(s.id), isTrue, reason: 'two places are called ${s.id}');
      if (!s.photo) continue;
      for (final a in [s.skyAsset, s.groundAsset, s.thumbAsset]) {
        final f = File(a);
        expect(f.existsSync(), isTrue, reason: 'missing $a');
        // Kept small: a phone downloads a place only when it is picked.
        expect(f.lengthSync(), lessThan(900 * 1024), reason: '$a is too big');
      }
    }
    expect(kBbSettings.where((s) => s.photo).length, greaterThanOrEqualTo(10));
    expect(kBbSettings.first.photo, isFalse, reason: 'the green field with the stars stays the first place');
  });

  test('in a real place the scene has no green grass (the place has its own ground), and keeps its boards', () {
    final tp = kBbTemplates.first;
    final field = buildBillboardScene(tp, BbContent());
    expect(field.polys.any((p) => p.color == const Color(0xFF55A055)), isTrue);
    for (final s in kBbSettings.where((s) => s.photo)) {
      final sc = buildBillboardScene(tp, BbContent(), place: s);
      expect(sc.polys.any((p) => p.color == const Color(0xFF55A055)), isFalse, reason: '${s.id} still has the green grass');
      expect(sc.screens.length, field.screens.length, reason: '${s.id} lost a sign');
    }
  });

  testWidgets('every place opens and draws all round: low, high, looking up and down, turned all the way round', (tester) async {
    final tp = kBbTemplates.firstWhere((t) => t.id == 'highway');
    final target = V3(tp.cx, tp.poleH + tp.th / 2, tp.cz);
    for (final s in kBbSettings.where((s) => s.photo)) {
      final pano = (await tester.runAsync(() => loadBillboardPlace(s)))!;
      expect(pano.image.width, 4096);
      expect(pano.ground!.width, 512);
      final scene = buildBillboardScene(tp, BbContent(), place: s);
      for (final (dist, yaw, pitch) in const [(800.0, 0.45, 0.22), (300.0, -0.4, -0.3), (2600.0, 2.8, 1.2), (5000.0, -3.0, 0.9), (60.0, 1.6, 0.05)]) {
        final cam = Cam3(target: target)
          ..minDist = 1
          ..maxDist = 100000
          ..minPitch = -1.5
          ..maxPitch = 1.5;
        cam.setView(target: target, dist: dist, yaw: yaw, pitch: pitch);
        final im = (await tester.runAsync(() => _draw(scene, pano, cam)))!;
        // Every corner of the picture is filled: the photo all round, or the ground under it.
        for (final (fx, fy) in const [(0.0, 0.0), (1.0, 0.0), (0.0, 1.0), (1.0, 1.0), (0.5, 0.5)]) {
          expect(_px(im, fx, fy).a, closeTo(1.0, 0.001), reason: '${s.id} has a hole at $fx,$fy (view $dist $yaw $pitch)');
        }
      }
      pano.dispose();
    }
  });

  testWidgets('a real place shows its photo instead of the starry sky', (tester) async {
    final tp = kBbTemplates.firstWhere((t) => t.id == 'highway');
    final beach = bbSettingById('beach');
    final pano = (await tester.runAsync(() => loadBillboardPlace(beach)))!;
    final cam = Cam3(target: V3(tp.cx, tp.poleH + tp.th / 2, tp.cz))..maxDist = 100000;
    cam.setView(target: V3(tp.cx, 250, tp.cz), dist: 900, yaw: 0, pitch: -0.15);
    final scene = buildBillboardScene(tp, BbContent(), place: beach);
    final sky = (await tester.runAsync(() => _draw(scene, pano, cam)))!;
    final night = (await tester.runAsync(() => _draw(buildBillboardScene(tp, BbContent()), null, cam)))!;
    final a = _px(sky, 0.5, 0.03), b = _px(night, 0.5, 0.03);
    // The beach sky is a bright blue; the field's sky is almost black.
    expect(a.b, greaterThan(0.45));
    expect(a.b, greaterThan(a.r));
    expect(b.b + b.g + b.r, lessThan(0.6));
    pano.dispose();
  });

  testWidgets('the Place button lists every place, picks one, opens it, and keeps it on this phone', (tester) async {
    SharedPreferences.setMockInitialValues({});
    await tester.binding.setSurfaceSize(const Size(430, 932));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final key = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key)));
    await tester.pump(const Duration(milliseconds: 50));
    expect(find.textContaining('📍 Place: Green field'), findsOneWidget);
    await tester.tap(find.textContaining('📍 Place'));
    // The 3D view never stops moving, so the sheet is given time to open instead of waiting for stillness.
    await tester.pump(const Duration(milliseconds: 700));
    for (final s in kBbSettings) {
      await tester.scrollUntilVisible(find.byKey(ValueKey('bb-place-${s.id}')), 120, scrollable: find.descendant(of: find.byKey(const ValueKey('bb-places')), matching: find.byType(Scrollable)));
      expect(find.text(s.name), findsOneWidget);
    }
    // Opening a place loads its photo; until then the old place stays on the screen.
    final st = key.currentState!;
    await tester.runAsync(() => st.setPlace('desert'));
    await tester.pump();
    expect(st.placeId, 'desert');
    expect(st.loadingPlace, isFalse);
    expect(st.panoramaForTest, isNotNull);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getString('ngmy_billboard_place_v1'), 'desert');
    // Back to the field: no photo.
    await tester.runAsync(() => st.setPlace('field'));
    await tester.pump();
    expect(st.panoramaForTest, isNull);
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });
}
