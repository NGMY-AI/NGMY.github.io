// Signal Grid alerts: a notification for each STRONG signal given (Signals v2: all five confirmations agreed).
//
// Who gets them: NGMY admins always; members once they have finished every Trading Academy lesson
// (the server decides, from the saved lesson progress).
// How: like the app's other notifications, this watcher runs inside the app (open or in the background)
// and checks once a minute for newly given STRONG signals (at most 5 a day, given at the 30-minute checks).
// Each one says it is built for a 15 to 30 minute expiry, never for 1 to 5 minute trades.
//
// Admins also get a notification for every trade any system makes (Signal Grid, Options, Scalper):
// each new buy and each new sell, once.

import 'dart:async';

import 'package:shared_preferences/shared_preferences.dart';

import 'ngmy_edge_invoke.dart';
import 'ngmy_push_notifications.dart';
import 'ngmy_visible.dart';

class NgmySignalAlerts {
  NgmySignalAlerts._();

  static Timer? _timer;
  static DateTime _nextEligibilityCheck = DateTime.fromMillisecondsSinceEpoch(0);
  static bool _allowed = false;
  static bool _busy = false;
  static final Map<String, DateTime> _sent = {};

  /// Starts once per app run; calling it again does nothing.
  static void start() {
    if (_timer != null) return;
    // Only while the app is on screen: a phone in a pocket does not ask the server every minute.
    _timer = Timer.periodic(const Duration(seconds: 60), (_) {
      if (ngmyScreenVisible()) unawaited(_tick());
    });
    Future<void>.delayed(const Duration(seconds: 20), () => unawaited(_tick()));
  }

  /// Ask again now (for example right after the last lesson is finished).
  static void recheck() {
    _nextEligibilityCheck = DateTime.fromMillisecondsSinceEpoch(0);
    unawaited(_tick());
  }

  static Future<void> _tick() async {
    if (_busy) return;
    // Not allowed yet: only ask the server every 10 minutes.
    if (!_allowed && DateTime.now().isBefore(_nextEligibilityCheck)) return;
    _busy = true;
    try {
      // 'alerts': the small answer (each market's enter-now and the newest trades only: no forex, no charts).
      final res = await ngmyEdgeInvoke({'action': 'paSignals', 'light': true, 'alerts': true}, timeout: const Duration(seconds: 40));
      if (res == null || res['ok'] != true) {
        _nextEligibilityCheck = DateTime.now().add(const Duration(minutes: 10));
        return;
      }
      _allowed = res['alertsAllowed'] == true;
      if (!_allowed) {
        _nextEligibilityCheck = DateTime.now().add(const Duration(minutes: 10));
        return;
      }
      if (!await ngmyPushHasPermission()) return;
      await _tradeAlerts(res['tradeFeed']);
      // Signals v2: an alert only for a STRONG signal actually given at a 30-minute check (all five confirmations
      // agreed), once per signal. Never for weaker readings.
      var shown = 0;
      for (final s in ((res['signalFeed'] as List?) ?? const []).whereType<Map>()) {
        final key = '${s['key'] ?? ''}';
        if (key.isEmpty || _sent.containsKey(key)) continue;
        _sent[key] = DateTime.now();
        final buy = s['direction'] == 'BUY';
        await ngmyPushShow(
          title: '${buy ? '▲ STRONG BUY' : '▼ STRONG SELL'} ${s['market'] ?? ''}',
          body: 'All 5 confirmations agree · enter within 5 minutes, at the start of a minute · trade for 30 min. '
              '${res['expiryText'] ?? 'Built for a 15–30 minute expiry. Do NOT use this for 1–5 minute trades.'} '
              'Open Signal Grid for the live countdown. Signals are opinions from price patterns, not guarantees. Even strong signals lose.',
          tag: 'signal_$key',
        );
        if (++shown >= 3) break;
      }
      _sent.removeWhere((_, t) => DateTime.now().difference(t) > const Duration(hours: 3));
    } catch (_) {
      // Never break the app over an alert.
    } finally {
      _busy = false;
    }
  }

  static const _seenKey = 'ngmy_signal_grid_trades_seen';

  /// One notification per new trade (buy or sell) of any system. The first time, the trades already
  /// there are only remembered, never announced; trades older than an hour are never announced.
  static Future<void> _tradeAlerts(dynamic feed) async {
    if (feed is! List) return; // not an admin
    try {
      final prefs = await SharedPreferences.getInstance();
      final stored = prefs.getStringList(_seenKey);
      final seen = (stored ?? const <String>[]).toSet();
      final trades = feed.whereType<Map>().toList();
      if (stored != null) {
        var shown = 0;
        for (final t in trades.reversed) {
          final key = '${t['key'] ?? ''}';
          if (key.isEmpty || seen.contains(key)) continue;
          final at = DateTime.tryParse('${t['at'] ?? ''}');
          if (at != null && DateTime.now().toUtc().difference(at.toUtc()) > const Duration(hours: 1)) continue;
          final buy = t['decision'] == 'would buy';
          final opt = t['option'];
          final what = opt is Map ? '${opt['underlying'] ?? t['asset'] ?? 'SPY'} ${opt['strike']} ${opt['right'] ?? 'call'}' : '${t['asset'] ?? ''}';
          final pnl = t['pnl'] is num ? (t['pnl'] as num).toDouble() : null;
          final money = pnl == null ? '' : ' ${pnl >= 0 ? '+' : '-'}\$${pnl.abs().toStringAsFixed(2)}';
          final lossText = (t['lossText'] ?? '').toString();
          await ngmyPushShow(
            title: '${t['system']}: ${buy ? 'bought' : 'sold'} $what${buy ? '' : money}',
            body: lossText.isNotEmpty ? lossText : (t['reason'] ?? '').toString(),
            tag: 'sg_trade_$key',
          );
          if (++shown >= 4) break;
        }
      }
      // Remember exactly the trades in the feed (the newest of each system): an older one only leaves the feed
      // when newer ones arrive, so nothing is ever announced twice.
      final keys = <String>{for (final t in trades) '${t['key'] ?? ''}'}..remove('');
      await prefs.setStringList(_seenKey, keys.toList());
    } catch (_) {
      // Never break the app over an alert.
    }
  }
}
