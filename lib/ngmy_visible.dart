import 'package:flutter/widgets.dart';

/// True when the app is on screen (not in the background, not locked) and, when [context] is given, that screen is
/// the one being shown (not covered by another page or a hidden tab).
///
/// Every repeating check that asks the server calls this first and skips its turn when nobody can see the result:
/// work for screens that are not open made the app lag and, with many users, loads the server for nothing.
/// See PERFORMANCE_RULES.md.
bool ngmyScreenVisible([BuildContext? context]) {
  final state = WidgetsBinding.instance.lifecycleState;
  if (state == AppLifecycleState.hidden || state == AppLifecycleState.paused || state == AppLifecycleState.detached) {
    return false;
  }
  if (context != null) {
    if (context is Element && !context.mounted) return false;
    // A page covered by another page, or a tab that is not shown, has its tickers switched off.
    if (!TickerMode.valuesOf(context).enabled) return false;
  }
  return true;
}
