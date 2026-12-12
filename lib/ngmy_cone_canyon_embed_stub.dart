import 'package:flutter/widgets.dart';
import 'package:webview_flutter/webview_flutter.dart';

/// The Cone Canyon game page in a web view (JavaScript on; WebGL comes with the web view).
Widget ngmyConeCanyonEmbed(String url) {
  final controller = WebViewController()
    ..setJavaScriptMode(JavaScriptMode.unrestricted)
    ..loadRequest(Uri.parse(url));
  return WebViewWidget(controller: controller);
}
