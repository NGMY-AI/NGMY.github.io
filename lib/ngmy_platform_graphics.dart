import 'dart:ui' show ImageFilter;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

import 'ngmy_bottom_overlap_stub.dart' if (dart.library.html) 'ngmy_bottom_overlap_web.dart';

/// Solid UI panels only. [BackdropFilter] blurs/smears entire screens on web & iOS PWA.
bool get ngmyPreferLightGraphics => true;

/// Opaque surfaces — avoids washed-out, blurry glass stacking on web PWA.
bool get ngmyCrispUi => ngmyPreferLightGraphics;

/// Tests only: behave as the web app does (the band below is for the web app on iPhone).
@visibleForTesting
bool ngmyDebugPretendWeb = false;

/// On iPhone and iPad (iOS 26) the phone itself softly blurs whatever an app draws just under its clock, from the clock
/// down to about 17 points below it (measured on an iPhone screenshot: the app draws no blur there itself). A row that
/// must stay sharp keeps this much further down there, and nothing should scroll up into this band. 0 everywhere else.
double ngmyIphoneClockBlurBand() =>
    (kIsWeb || ngmyDebugPretendWeb) && defaultTargetPlatform == TargetPlatform.iOS ? 18 : 0;

Color ngmyCrispSurfaceColor(BuildContext context, {bool elevated = false}) {
  final isDark = Theme.of(context).brightness == Brightness.dark;
  if (!ngmyCrispUi) {
    return (isDark ? const Color(0xFF111827) : Colors.white).withValues(alpha: elevated ? 0.72 : 0.70);
  }
  if (isDark) return elevated ? const Color(0xFF1F2937) : const Color(0xFF1A1F2E);
  return Colors.white; // Light mode: pure white panels.
}

Color ngmyCrispBorderColor(BuildContext context) {
  final isDark = Theme.of(context).brightness == Brightness.dark;
  return isDark ? Colors.white.withValues(alpha: 0.14) : const Color(0xFFDDE1E7); // Light: a clearly visible grey edge.
}

/// Call once from [main] — keeps CanvasKit/image scaling sharp on web PWA.
void ngmyInitCrispRendering() {
  if (!kIsWeb) return;
  PaintingBinding.instance.imageCache
    // Kept modest: iPhone Safari closes the page when the app holds too much picture memory.
    ..maximumSizeBytes = 64 << 20
    ..maximumSize = 300;
}

/// Locks OS text scaling so labels stay pixel-crisp (especially web/iOS PWA).
Widget ngmyCrispAppWrapper(BuildContext context, Widget child) {
  final mq = MediaQuery.of(context);
  return MediaQuery(
    data: mq.copyWith(
      textScaler: mq.textScaler.clamp(minScaleFactor: 1.0, maxScaleFactor: 1.0),
      boldText: false,
      // No page keeps a strip free at the bottom (the phone's home-bar area): screens run to the very edge, so no dark bar shows there and the menu sits low.
      // In a Safari tab on iPhone the app runs on under Safari's floating bottom bar (like ordinary sites); only that part is kept free, so the
      // menu and buttons stay above the bar while the backgrounds go on underneath it. Everywhere else this is 0.
      padding: mq.padding.copyWith(bottom: ngmyBrowserBottomOverlap()),
    ),
    child: _StaleKeyboardGuard(child: child),
  );
}

/// iPhone web sometimes keeps reporting a keyboard after it closed, which shrinks every page and
/// leaves a black band at the bottom. With no text box focused there is no keyboard, so the
/// reported keyboard height is ignored.
class _StaleKeyboardGuard extends StatefulWidget {
  const _StaleKeyboardGuard({required this.child});
  final Widget child;

  @override
  State<_StaleKeyboardGuard> createState() => _StaleKeyboardGuardState();
}

class _StaleKeyboardGuardState extends State<_StaleKeyboardGuard> {
  bool _typing = false;

  @override
  void initState() {
    super.initState();
    FocusManager.instance.addListener(_onFocus);
  }

  @override
  void dispose() {
    FocusManager.instance.removeListener(_onFocus);
    super.dispose();
  }

  void _onFocus() {
    final ctx = FocusManager.instance.primaryFocus?.context;
    final typing = ctx != null && (ctx.widget is EditableText || ctx.findAncestorWidgetOfExactType<EditableText>() != null);
    if (typing != _typing && mounted) setState(() => _typing = typing);
  }

  @override
  Widget build(BuildContext context) {
    if (_typing) return widget.child;
    final mq = MediaQuery.of(context);
    if (mq.viewInsets.bottom == 0) return widget.child;
    return MediaQuery(data: mq.copyWith(viewInsets: mq.viewInsets.copyWith(bottom: 0)), child: widget.child);
  }
}

/// Drop-in [MaterialApp.builder] so standalone guest links receive the same
/// sharp text metrics as the signed-in app.
Widget ngmyCrispMaterialAppBuilder(BuildContext context, Widget? child) {
  return ngmyCrispAppWrapper(
    context,
    child ?? const SizedBox.shrink(),
  );
}

/// Frosted clip without GPU backdrop blur when [ngmyPreferLightGraphics] is true.
Widget ngmyClipBackdrop({
  required BorderRadius borderRadius,
  required Widget child,
  double sigma = 14,
  /// For bars that float over scrolling content (page headers): blur is off on phones, so a
  /// see-through glass bar let the text scrolling underneath show through and the page looked
  /// hazy / blurry. Solid puts the page's own background under the glass so it reads clean.
  bool solid = false,
}) {
  if (ngmyPreferLightGraphics) {
    if (!solid) return ClipRRect(borderRadius: borderRadius, child: child);
    return ClipRRect(
      borderRadius: borderRadius,
      child: Builder(
        builder: (context) => ColoredBox(
          color: Theme.of(context).brightness == Brightness.dark ? const Color(0xFF15171C) : const Color(0xFFF8FAFC),
          child: child,
        ),
      ),
    );
  }
  return ClipRRect(
    borderRadius: borderRadius,
    child: BackdropFilter(
      filter: ImageFilter.blur(sigmaX: sigma, sigmaY: sigma),
      child: child,
    ),
  );
}

/// Stand-in for [BackdropFilter] on cards that animate or sit in long scrolling pages: draws
/// the child only. A live backdrop blur re-renders every frame on iPhone web — it made the
/// Civic Registry stutter while scrolling and, left running, crash.
class NgmyNoBackdrop extends StatelessWidget {
  const NgmyNoBackdrop({super.key, this.filter, required this.child});
  final ImageFilter? filter;
  final Widget child;

  @override
  Widget build(BuildContext context) => child;
}
