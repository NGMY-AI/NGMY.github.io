// ignore: avoid_web_libraries_in_flutter
import 'dart:html' as html;
import 'dart:ui_web' as ui_web;

import 'package:flutter/widgets.dart';

const String _viewType = 'ngmy-cone-canyon';
bool _registered = false;

/// The Cone Canyon game page, in a frame that fills the space it is given.
Widget ngmyConeCanyonEmbed(String url) {
  if (!_registered) {
    _registered = true;
    ui_web.platformViewRegistry.registerViewFactory(_viewType, (int _) {
      return html.IFrameElement()
        ..src = url
        ..title = 'Cone Canyon 3D car game'
        ..allow = 'fullscreen'
        ..allowFullscreen = true
        ..style.border = '0'
        ..style.width = '100%'
        ..style.height = '100%'
        ..style.display = 'block';
    });
  }
  return const HtmlElementView(viewType: _viewType);
}
