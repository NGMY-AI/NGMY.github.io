import 'dart:async';
// ignore: avoid_web_libraries_in_flutter, deprecated_member_use
import 'dart:html' as html;

import 'package:flutter/scheduler.dart';

bool _started = false;
Timer? _later;

/// Draws a fresh frame now and twice more while the browser settles (its bars and sizes move for about a second).
void _redraw() {
  SchedulerBinding.instance.scheduleForcedFrame();
  _later?.cancel();
  var left = 2;
  _later = Timer.periodic(const Duration(milliseconds: 400), (t) {
    SchedulerBinding.instance.scheduleForcedFrame();
    if (--left <= 0) t.cancel();
  });
}

void ngmyKeepCrispOnWebImpl() {
  if (_started) return;
  _started = true;
  html.window.addEventListener('resize', (_) => _redraw());
  html.window.addEventListener('pageshow', (_) => _redraw());
  html.window.addEventListener('orientationchange', (_) => _redraw());
  html.document.addEventListener('visibilitychange', (_) {
    if (html.document.visibilityState == 'visible') _redraw();
  });
  html.window.visualViewport?.addEventListener('resize', (_) => _redraw());
  // The screen scale (devicePixelRatio) can change without any event: checked once a second, a number compare only.
  var ratio = html.window.devicePixelRatio;
  Timer.periodic(const Duration(seconds: 1), (_) {
    final now = html.window.devicePixelRatio;
    if ((now - ratio).abs() > 0.001) {
      ratio = now;
      _redraw();
    }
  });
}
