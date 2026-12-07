// Measuring page for the home screen and its menus (not part of the app). Build: flutter build web -t tool/perf_home_bench.dart
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';
import 'package:ngmy/main.dart' as app;
import 'package:ngmy/ngmy_3d.dart';
import 'package:ngmy/ngmy_billboard_studio.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  final user = app.UserData(email: 'bench@example.test', username: 'Bench');
  final cfg = app.AppConfig();
  if (Uri.base.queryParameters['bb'] == '1') {
    // The Billboard studio playing its 30 second drone shot over and over.
    final key = GlobalKey<NgmyBillboardStudioState>();
    Timer.periodic(const Duration(seconds: 33), (_) => key.currentState?.startShot());
    final move = Uri.base.queryParameters['move'];
    // ?cam=yaw,pitch,dist,x,y,z&tpl=id: a still view for a picture (no shot).
    final camQ = Uri.base.queryParameters['cam'];
    if (camQ != null) {
      final v = camQ.split(',').map(double.parse).toList();
      Timer(const Duration(seconds: 2), () {
        final st = key.currentState!;
        final tplQ = Uri.base.queryParameters['tpl'];
        if (tplQ != null) st.setTemplateForTest(tplQ);
        Timer(const Duration(milliseconds: 500), () => st.cam.setView(target: V3(v[3], v[4], v[5]), dist: v[2], yaw: v[0], pitch: v[1]));
      });
      runApp(MaterialApp(debugShowCheckedModeBanner: false, home: NgmyBillboardStudioPage(key: key)));
      return;
    }
    Timer(const Duration(seconds: 3), () {
      if (move != null) key.currentState?.setCameraMove(move);
      key.currentState?.startShot();
    });
    runApp(MaterialApp(debugShowCheckedModeBanner: false, home: Stack(children: [NgmyBillboardStudioPage(key: key), const Positioned(left: 0, right: 0, top: 0, child: IgnorePointer(child: _Stats()))])));
    return;
  }
  runApp(MaterialApp(
    debugShowCheckedModeBanner: false,
    home: Stack(children: [
      app.MainScreen(
        user: user,
        allTransactions: const [],
        allUsers: [user],
        globalPlans: const [],
        allMedia: const [],
        allAnnouncements: const [],
        config: cfg,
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
      const Positioned(left: 0, right: 0, top: 0, child: IgnorePointer(child: _Stats())),
    ]),
  ));
}

class _Stats extends StatefulWidget {
  const _Stats();
  @override
  State<_Stats> createState() => _StatsState();
}

class _StatsState extends State<_Stats> {
  final List<FrameTiming> _frames = [];
  String _text = '';
  Timer? _t;

  @override
  void initState() {
    super.initState();
    SchedulerBinding.instance.addTimingsCallback(_frames.addAll);
    _t = Timer.periodic(const Duration(seconds: 2), (_) {
      if (_frames.isEmpty) return;
      var worstB = 0.0, worstR = 0.0, sumB = 0.0, sumR = 0.0, jank = 0;
      for (final f in _frames) {
        final b = f.buildDuration.inMicroseconds / 1000, r = f.rasterDuration.inMicroseconds / 1000;
        sumB += b;
        sumR += r;
        if (b > worstB) worstB = b;
        if (r > worstR) worstR = r;
        if (b + r > 16.7) jank++;
      }
      final line = 'PERF frames=${_frames.length} avgBuild=${(sumB / _frames.length).toStringAsFixed(1)} avgRaster=${(sumR / _frames.length).toStringAsFixed(1)} worstBuild=${worstB.toStringAsFixed(1)} worstRaster=${worstR.toStringAsFixed(1)} jank=$jank';
      // ignore: avoid_print
      print(line);
      _frames.clear();
      setState(() => _text = line);
    });
  }

  @override
  void dispose() {
    _t?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Container(color: Colors.black54, padding: const EdgeInsets.all(4), child: Text(_text, style: const TextStyle(color: Colors.white, fontSize: 10)));
}
