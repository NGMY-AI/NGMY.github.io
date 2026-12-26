import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:ngmy/ngmy_billboard_studio.dart';

// Speed guards. The app got slow again more than once, weeks after it had been made fast, because a new feature brought
// back something that was already known to make it lag. These checks run before every deploy (see the GitHub workflow):
// a change that brings one of those things back stops the deploy and the last good version stays live.
// The rules behind them are written out in PERFORMANCE_RULES.md. Change a limit here only when the owner asked for it.

String _read(String path) => File(path).readAsStringSync().replaceAll('\r\n', '\n');

List<File> _libFiles() => Directory('lib').listSync(recursive: true).whereType<File>().where((f) => f.path.endsWith('.dart')).toList();

String _rel(File f) => f.path.replaceAll('\\', '/');

/// The text of the function called [name] in [src] (from its name to its closing brace).
String _body(String src, String signature) {
  final at = src.indexOf(signature);
  if (at < 0) return '';
  final open = src.indexOf('{', at);
  var depth = 0;
  for (var i = open; i < src.length; i++) {
    if (src[i] == '{') depth++;
    if (src[i] == '}') {
      depth--;
      if (depth == 0) return src.substring(open, i + 1);
    }
  }
  return src.substring(open);
}

void main() {
  // Saved settings start empty, as on a new phone (no plugin is there in a test).
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('iPhone Safari colours the top edge instead of blurring it, and nothing on the page moves', () {
    // Safari 26 and later colour the strip under the clock from an opaque, full-width fixed element at the top
    // edge; without one they blur what is under the clock. The strip is fixed (outside the page flow), lets taps
    // through, and shows only 5px.
    final html = _read('web/index.html');
    final i = html.indexOf('#ngmy-top-edge {\n        display: block;');
    expect(i, greaterThan(0), reason: 'the top edge strip is in web/index.html, for iPhone only');
    final rule = html.substring(i, html.indexOf('}', i));
    for (final p in ['position: fixed;', 'top: -7px;', 'width: 100%;', 'height: 12px;', 'pointer-events: none;']) {
      expect(rule, contains(p));
    }
    expect(rule, isNot(contains('opacity')), reason: 'Safari ignores a see-through strip');
    expect(rule, isNot(contains('backdrop-filter')), reason: 'Safari ignores a strip with a blur');
    expect(html, contains('html.ngmy-app-light #ngmy-top-edge { background-color: #ffffff; }'));
    expect(html, contains("strip.replaceWith(strip.cloneNode(true))"), reason: 'a fresh strip when light/dark changes, or Safari keeps the old colour');
    expect(html.indexOf('<div id="ngmy-top-edge"'), greaterThan(html.indexOf('function drawnHeight()')), reason: 'kept apart from the page sizing');
  });

  group('nothing of a menu runs until it is opened (the owner asked for this on 2026-12-20)', () {
    // Running the code of every menu after the start (277 files) and reading every menu's settings from the server
    // kept the phone busy for the whole first half minute.
    test('no menu code is run in the background after the start', () {
      final main = _read('lib/main.dart');
      expect(main, contains('List<Future<void> Function()> ngmyAppWarmList() => const [];'));
      expect(RegExp(r'ngmyWarmDeferred\(').allMatches(main).length, 1, reason: 'only the (empty) list is warmed');
      expect(_read('lib/ngmy_home_tech_frames.dart'), isNot(contains('sg_agent.loadLibrary().catchError')));
    });

    test('the menus settings wait for the first menu, and the whole member list for the Admin Dashboard', () {
      final main = _read('lib/main.dart');
      final start = _body(main, 'Future<void> _deferredLocalConfigHydrates() async');
      expect(start, contains('NgmyMenuOpened.whenOpened(_hydrateMenuSettings)'));
      expect(start, isNot(contains('ngmyHydrateFeatureSettingsTogether')));
      expect(start, isNot(contains('ngmyHydrateCivic')));
      expect(_body(main, 'Future<void> _catchUpCloudDataAfterConnect() async'), contains('NgmyFeatureSyncSession.adminDashboardActive'));
    });

    test('the home screen and the bottom bar come to rest: no endless motion', () {
      for (final f in ['lib/ngmy_bottom_nav_frame.dart', 'lib/ngmy_home_install_guide_card.dart']) {
        for (final m in RegExp(r'\.repeat\(([^)]*)\)').allMatches(_read(f))) {
          expect(m.group(1), contains('count:'), reason: '$f moves for ever, which redraws the phone 60 times a second');
        }
      }
      expect(_read('lib/ngmy_home_tech_frames.dart'), contains('restAfter: const Duration(seconds: 5)'));
    });

    test('an update is stored quietly and never makes the phone download the whole app again', () {
      final sw = _read('web/ngmy_service_worker.js');
      // The page holds the version number, so it is never copied from an older version (that made every update wipe
      // the phone's copy and download about 19 MB again on the next open).
      expect(sw, contains("rev + '-__NGMY_DEPLOY_ID__'"));
      expect(sw, contains('if (!self.registration.active) await self.skipWaiting();'), reason: 'never swapped under an open app');
      expect(sw, contains('criticalPartUrls()'), reason: 'every menu is stored for offline use');
      // An update is 13 to 17 MB. Downloaded four files at a time while the app was starting, it made the labs and the
      // billboards slow after a long break. It waits until the app has settled and then takes one file at a time.
      expect(sw, contains('if (updating) await rest(UPDATE_START_DELAY_MS);'), reason: 'an update waits for the app to settle');
      expect(sw, contains('await eachGently(criticalPartUrls(), (url) => precacheUrl(cache, url));'), reason: 'an update downloads one file at a time');
      expect(sw, contains("priority: 'low'"), reason: 'downloads for later never push ahead of the app');
      final html = _read('web/index.html');
      expect(html, contains("postMessage({ type: 'SWITCH_NOW' })"));
      expect(html, isNot(contains('adoptNewServiceWorker')), reason: 'the start does not wait for a download');
    });
  });

  group('pictures are never turned into pixels while a frame is drawn', () {
    test('no toImageSync anywhere in the app', () {
      // toImageSync makes the phone wait for the graphics chip in the middle of a frame. It was the cause of the
      // billboard and TV screens stuttering ("pauses in one place for a second and then goes again").
      final bad = [
        for (final f in _libFiles())
          if (_read(f.path).contains('toImageSync(')) _rel(f),
      ];
      expect(bad, isEmpty, reason: 'record the drawing (PictureRecorder) and play it with drawPicture instead');
    });
  });

  group('the 3D engine stays light', () {
    final src = _read('lib/ngmy_3d.dart');
    int constant(String name) => int.parse(RegExp('const int $name = (\\d+);').firstMatch(src)!.group(1)!);

    test('only a few screens are recorded again in one frame', () {
      expect(RegExp(r'final budget = <int>\[(\d+),').firstMatch(src)!.group(1), '2', reason: 'two fresh screen recordings a frame');
      expect(constant('_kFirstPicsPerFrame'), lessThanOrEqualTo(8));
    });

    test('the kept screen recordings are capped', () {
      expect(constant('_kMaxAdPics'), lessThanOrEqualTo(400));
    });

    test('faces are reused from frame to frame, not made new each time', () {
      expect(src.contains('_plainFace('), isTrue, reason: 'thousands of new objects a frame made the phone pause to clear memory');
      expect(src.contains('final drawn = _drawnFaces..clear();'), isTrue);
    });

    test('what the game keeps is let go when the last 3D view closes', () {
      expect(_body(src, 'void dispose()'), contains('ngmy3dReleaseKept()'));
    });
  });

  group('people in the city are not rebuilt too often', () {
    final src = _read('lib/ngmy_avatar_glb.dart');

    test('one kept body per person, not one per pose', () {
      expect(src.contains("final built = _polyCache[who];"), isTrue);
      final rate = RegExp(r'final rate = close \? ([\d.]+) :').firstMatch(src);
      expect(rate, isNotNull);
      expect(double.parse(rate!.group(1)!), lessThanOrEqualTo(20), reason: 'near people posed at most 20 times a second');
    });
  });

  group('nothing rebuilds a whole page every frame', () {
    test('the billboard drone shot only moves the camera', () {
      final tick = _body(_read('lib/ngmy_billboard_studio.dart'), 'void _tick()');
      expect(tick, isNotEmpty);
      expect(tick.contains('setState('), isFalse, reason: 'setState in a per-frame tick rebuilds the whole page 60 times a second');
    });

    test('the billboard scenes keep their number of faces (the 3D view draws every face, every frame)', () {
      // Measured on 2026-12-06 with the realistic trees, cars, planters and floodlights. Each layout may grow by at most
      // 5% before this fails; more detail must be paid for by fewer faces elsewhere.
      const caps = {
        'highway': 3552, 'tower': 3569, 'neon': 3356, 'roof': 1593, 'screen': 3480, 'gate': 3432,
        'duo': 4792, 'line3': 6184, 'far3': 6376, 'skyline': 8074, 'lines6': 10945, 'scatter': 7723,
      };
      for (final tp in kBbTemplates) {
        final n = buildBillboardScene(tp, BbContent()).polys.length;
        expect(n, lessThanOrEqualTo((caps[tp.id] ?? 3600) * 1.05), reason: '${tp.id} has $n faces');
      }
      // The props are built once with the scene (no drawing work of their own per frame).
      final props = _read('lib/ngmy_billboard_props.dart');
      for (final bad in ['Timer', 'Ticker', 'AnimationController', 'toImage']) {
        expect(props.contains(bad), isFalse, reason: 'billboard props must not animate or make pictures: $bad');
      }
    });

    test('billboard playback runs on the frame time and its camera math stays tiny', () {
      final src = _read('lib/ngmy_billboard_studio.dart');
      final tick = _body(src, 'void _tick()');
      expect(tick, contains('_shotNow()'), reason: 'the shot must move by the time of each frame, or the camera steps unevenly (judder)');
      expect(tick.contains('elapsedMilliseconds'), isFalse);
      expect(_body(src, 'double _shotNow()'), contains('_loop.stamp'));
      // One frame of every camera move on every billboard: far below a frame (16 ms), measured over a whole 30 second shot.
      final sw = Stopwatch()..start();
      var frames = 0;
      for (final tp in kBbTemplates) {
        for (final m in kBillboardCameraMoves) {
          for (var s = 0.0; s < kBillboardShotSecs; s += 1 / 60) {
            billboardMoveShot(m.$1, tp, s);
            frames++;
          }
        }
      }
      final perFrameMs = sw.elapsedMicroseconds / 1000 / frames;
      expect(perFrameMs, lessThan(0.2), reason: 'the camera of one frame took $perFrameMs ms');
    });
  });

  group('timers', () {
    test('every file that starts a repeating timer also stops it', () {
      // App-wide ones that live for the whole visit on purpose (a once-a-minute check, the network log summary).
      const lifelong = {'lib/ngmy_signal_alerts.dart', 'lib/ngmy_net_trace.dart'};
      final bad = [
        for (final f in _libFiles())
          if (!lifelong.contains(_rel(f)) && _read(f.path).contains('Timer.periodic(') && !_read(f.path).contains('.cancel()')) _rel(f),
      ];
      expect(bad, isEmpty, reason: 'a timer that is never cancelled keeps running after its screen is closed');
    });

    test('very fast timers (under 100 ms) only in games and live video, which stop them when closed', () {
      const allowed = {
        'lib/main.dart',
        'lib/ngmy_construction_lab.dart',
        'lib/ngmy_family_fireside.dart',
        'lib/ngmy_family_games_scenes.dart',
        'lib/ngmy_live_capture_engine_web.dart',
        'lib/ngmy_vault_drive_games.dart',
        'lib/ngmy_vault_games_pack2.dart',
        'lib/ngmy_vault_games_pack3.dart',
        'lib/ngmy_vault_premium_games.dart',
      };
      final fast = RegExp(r'Timer\.periodic\((const )?Duration\(milliseconds: (\d+)\)');
      final bad = <String>[];
      for (final f in _libFiles()) {
        for (final m in fast.allMatches(_read(f.path))) {
          if (int.parse(m.group(2)!) < 100 && !allowed.contains(_rel(f))) bad.add('${_rel(f)} (${m.group(2)} ms)');
        }
      }
      expect(bad, isEmpty, reason: 'use FrameLoop or an AnimationController (they stop when the screen is not shown)');
    });

    test('the app-wide reminder checks do not run more often than every 2 seconds', () {
      for (final path in ['lib/ngmy_helper_alarm_watcher.dart', 'lib/ngmy_item_reminder_service.dart']) {
        expect(_read(path).contains('Timer.periodic(const Duration(seconds: 2)'), isTrue, reason: path);
      }
    });

    test('a repeating check that asks the server skips its turn when nobody can see the screen', () {
      // Work for screens that are not open (the app in a pocket, a page covered by another) made the app lag, and with
      // a million users every such check is a million requests for nothing. Use ngmyScreenVisible (lib/ngmy_visible.dart).
      // The file transfer keeps its short heartbeat while a transfer is running, on purpose.
      const allowed = {'lib/ngmy_transfer_rendezvous.dart'};
      final net = RegExp(r'ngmyDbRelay|ngmyEdgeInvoke|Supabase\.instance|supabase\.from|ngmyFetchSettings|ngmyUpsertSettings|http\.(get|post)\(');
      final every = RegExp(r'Timer\.periodic\(\s*(const )?Duration\((seconds|minutes|milliseconds): (\d+)\)');
      final checks = RegExp(r'ngmyScreenVisible|ngmyAppInBackground|lifecycleState|AppLifecycleState');
      final bad = <String>[];
      for (final f in _libFiles()) {
        final src = _read(f.path);
        if (allowed.contains(_rel(f)) || !net.hasMatch(src) || checks.hasMatch(src)) continue;
        final often = every.allMatches(src).where((m) {
          final n = int.parse(m.group(3)!);
          final secs = switch (m.group(2)) { 'minutes' => n * 60.0, 'seconds' => n * 1.0, _ => n / 1000 };
          return secs <= 120;
        });
        if (often.isNotEmpty) bad.add(_rel(f));
      }
      expect(bad, isEmpty);
    });

    test('the phone number is checked when the app opens or comes back, not on a timer', () {
      final src = _read('lib/ngmy_phone_required_gate.dart');
      expect(src.contains('Timer.periodic('), isFalse, reason: 'one server read per phone every 2 minutes while idle');
      expect(src.contains('didChangeAppLifecycleState'), isTrue);
    });

    test('opening Communicate never saves the shared app settings from a normal user phone', () {
      final src = _read('lib/ngmy_communicate.dart');
      expect(src.contains('if (_isAdmin) unawaited(widget.onPersistConfig?.call()'), isTrue);
    });

    test('Help and Services only asks the server while a payment is waiting', () {
      final src = _read('lib/ngmy_help_services.dart');
      expect(src.contains('Timer.periodic('), isFalse, reason: 'its check is a one-shot timer started only while a payment is waiting');
      expect(_body(src, 'void dispose()'), contains('_poll?.cancel()'));
    });
  });

  group('screens load only when they are opened', () {
    test('the big menus stay their own download', () {
      final main = _read('lib/main.dart');
      for (final name in ['markethub', 'slides', 'docscan', 'bizcardstudio', 'helpcenter', 'menustudio', 'bizess', 'walletui', 'commui']) {
        expect(RegExp(" deferred as $name;").hasMatch(main), isTrue, reason: '$name must stay a deferred import');
      }
      expect(' deferred as '.allMatches(main).length, greaterThanOrEqualTo(16), reason: 'no screen that was lazy may become eager again (16 since Growth Income, one of them, was removed on 2026-12-21)');
    });

    test('the arcade games stay their own download', () {
      expect(_read('lib/ngmy_arcade_host.dart'), contains('deferred as arcadegames'));
    });
  });

  group('a still screen stays sharp', () {
    test('after the page is resized or shown again, the web app draws a fresh frame', () {
      // A still screen draws nothing (that is what made it fast). The browser can then keep a stretched, soft picture
      // after it comes back from the background or its bars move: the top of every screen looked blurred on iPhone.
      expect(_read('lib/main.dart'), contains('ngmyKeepCrispOnWeb();'));
      final web = _read('lib/ngmy_crisp_frames_web.dart');
      for (final event in ["'resize'", "'pageshow'", "'visibilitychange'", "'orientationchange'"]) {
        expect(web, contains(event));
      }
      expect(web, contains('scheduleForcedFrame()'));
    });
  });

  group('no blur over the app', () {
    test('BackdropFilter only in the one helper that turns it off on the web', () {
      final bad = [
        for (final f in _libFiles())
          if (_read(f.path).contains('BackdropFilter(') && _rel(f) != 'lib/ngmy_platform_graphics.dart') _rel(f),
      ];
      expect(bad, isEmpty, reason: 'a blur over a screen is redrawn every frame and is very slow on phones');
    });
  });

  group('pictures from the phone are made small before they are shown', () {
    test('picked pictures are shrunk when they are read', () {
      // The billboard studio is an example: a full-size photo from the phone would be decoded at 12 megapixels.
      final src = _read('lib/ngmy_billboard_studio.dart');
      expect(RegExp(r'pickImage\([^)]*maxWidth:').hasMatch(src), isTrue);
    });
  });

  testWidgets('the billboard drone shot does not rebuild the page, and stops everything when closed', (tester) async {
    final key = GlobalKey<NgmyBillboardStudioState>();
    await tester.pumpWidget(MaterialApp(home: NgmyBillboardStudioPage(key: key)));
    await tester.pump(const Duration(milliseconds: 50));
    key.currentState!.startShot();
    await tester.pump();
    // Count rebuilds of the page while the drone flies for about a second.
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
    expect(key.currentState!.flying, isTrue);
    expect(key.currentState!.shotSecs, greaterThan(0), reason: 'the shot moves on (its clock is real time, so only a little here)');
    expect(builds, lessThanOrEqualTo(2), reason: 'the page must not be rebuilt every frame of the shot');
    // Closing the page must stop its frame loop: the test framework fails if any timer is still running afterwards.
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });
}
