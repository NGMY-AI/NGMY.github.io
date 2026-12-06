import 'dart:math' as math;
import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart' show visibleForTesting;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:image_picker/image_picker.dart';
import 'package:url_launcher/url_launcher.dart';

import 'ngmy_circle_cropper.dart';
import 'ngmy_edge_invoke.dart';
import 'ngmy_house_care_card.dart';
import 'ngmy_house_insurance.dart';
import 'ngmy_phone_format.dart';
import 'ngmy_ui_lang.dart';
import 'ngmy_state_picker.dart';
import 'ngmy_stripe_payments.dart';
import 'ngmy_upload_shrink.dart';
import 'ngmy_visible.dart';

// The House Care membership, the post-work sheet, the live job board and the admin list.
part 'ngmy_house_care_sheets.dart';

/// House & Insurance workers: people who fix houses. Users see the approved
/// workers of their state, send them work, and rate them when it is done.
/// Phone numbers are only shared after a worker accepts a job.
class NgmyHouseWorkersApi {
  static Future<Map<String, dynamic>> _call(String action, [Map<String, dynamic> extra = const {}]) async {
    try {
      final res = await ngmyEdgeInvoke({'action': action, ...extra}, timeout: const Duration(seconds: 30));
      if (res == null) return {'ok': false, 'error': 'No connection. Try again.'};
      return res;
    } catch (e) {
      return {'ok': false, 'error': 'No connection. Try again.'};
    }
  }

  static Future<Map<String, dynamic>> list(String state) => _call('hwList', {'state': state});
  static Future<Map<String, dynamic>> me() => _call('hwMe');
  static Future<Map<String, dynamic>> apply(Map<String, dynamic> form) => _call('hwApply', form);
  static Future<Map<String, dynamic>> request(Map<String, dynamic> form) => _call('hwRequest', form);
  static Future<Map<String, dynamic>> busy(String workerId, DateTime day) => _call('hwBusy', {'workerId': workerId, 'date': _isoDay(day)});
  static Future<Map<String, dynamic>> respond(String id, bool accept) =>
      _call('hwRespond', {'requestId': id, 'decision': accept ? 'accept' : 'decline'});
  static Future<Map<String, dynamic>> done(String id, {double? materialsCost, double? laborCost}) => _call('hwDone', {
        'requestId': id,
        if (materialsCost != null) 'materialsCost': materialsCost,
        if (laborCost != null) 'laborCost': laborCost,
      });
  static Future<Map<String, dynamic>> care() => _call('hwCare');
  static Future<Map<String, dynamic>> careSign(Map<String, dynamic> form) => _call('hwCareSign', form);
  static Future<Map<String, dynamic>> adminCare() => _call('hwAdminCare');
  static Future<Map<String, dynamic>> adminPayList() => _call('hwAdminPayList');
  static Future<Map<String, dynamic>> adminPay(String requestId, double amount) => _call('hwAdminPay', {'requestId': requestId, 'amount': amount});
  static Future<Map<String, dynamic>> rate(String id, int rating, String review) =>
      _call('hwRate', {'requestId': id, 'rating': rating, 'review': review});
  static Future<Map<String, dynamic>> cancel(String id) => _call('hwCancel', {'requestId': id});
  static Future<Map<String, dynamic>> postJob(Map<String, dynamic> form) => _call('hwPostJob', form);
  static Future<Map<String, dynamic>> jobs() => _call('hwJobs');
  static Future<Map<String, dynamic>> pickJob(String id) => _call('hwPickJob', {'requestId': id});
  static Future<Map<String, dynamic>> planCashApp(String plan, {bool term = false, String? code, String? proofBase64, String? proofMime}) =>
      _call('hwPlanCashApp', {'plan': plan, if (term) 'term': true, if (code != null) 'code': code, if (proofBase64 != null) 'proofBase64': proofBase64, if (proofMime != null) 'proofMime': proofMime});
  static Future<Map<String, dynamic>> adminCarePayments() => _call('hwAdminCarePayments');
  // Cash App payments for the advisors' live browser ($5.99 = 2 hours): the admin checks the money and approves.
  static Future<Map<String, dynamic>> adminBrowserPayments() => _call('bwAdminPayments');
  static Future<Map<String, dynamic>> adminBrowserPaymentDecide(String id, bool approve) =>
      _call('bwAdminPaymentDecide', {'paymentId': id, 'decision': approve ? 'approve' : 'reject'});
  static Future<Map<String, dynamic>> adminCarePaymentDecide(String id, bool approve) =>
      _call('hwAdminCarePaymentDecide', {'paymentId': id, 'decision': approve ? 'approve' : 'reject'});
  static Future<Map<String, dynamic>> adminWorkerStats(String email) => _call('hwAdminWorkerStats', {'workerEmail': email});
  static Future<Map<String, dynamic>> adminCareRevoke(String email) => _call('hwAdminCareRevoke', {'memberEmail': email});
  static Future<Map<String, dynamic>> adminCareRestore(String email) => _call('hwAdminCareRestore', {'memberEmail': email});
  static Future<Map<String, dynamic>> adminList() => _call('hwAdminList');
  static Future<Map<String, dynamic>> adminDecide(String email, String decision) =>
      // Not 'email': that key is stripped from every signed-in request.
      _call('hwAdminDecide', {'workerEmail': email, 'decision': decision});
}

const Color _kHwAccent = Color(0xFF0EA5E9);
const Color _kHwGreen = Color(0xFF10B981);

/// Work slots a client can book (24-hour, one per hour).
const List<String> _kHwSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

String _isoDay(DateTime d) =>
    '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

String _prettyDay(DateTime d) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return '${days[d.weekday - 1]}, ${months[d.month - 1]} ${d.day}, ${d.year}';
}

/// "09:00" → "9:00 AM".
String _slotLabel(String slot) {
  final h = int.parse(slot.substring(0, 2));
  final hour12 = h % 12 == 0 ? 12 : h % 12;
  return '$hour12:${slot.substring(3)} ${h < 12 ? 'AM' : 'PM'}';
}

List<Map<String, dynamic>> _maps(dynamic raw) =>
    raw is List ? raw.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList() : <Map<String, dynamic>>[];

String _shortDate(dynamic raw) {
  final d = DateTime.tryParse((raw ?? '').toString())?.toLocal();
  if (d == null) return '';
  return '${d.month}/${d.day}/${d.year}';
}

String _waDigits(String phone) {
  var digits = phone.replaceAll(RegExp(r'\D'), '');
  if (digits.length == 10) digits = '1$digits';
  return digits;
}

Future<void> ngmyOpenWhatsApp(BuildContext context, String phone, String text) async {
  final digits = _waDigits(phone);
  if (digits.isEmpty) {
    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('No WhatsApp number on file.')));
    return;
  }
  final uri = Uri.parse('https://wa.me/$digits?text=${Uri.encodeComponent(text)}');
  await launchUrl(uri, mode: LaunchMode.externalApplication);
}

Future<void> _openUrl(String url) async {
  final uri = Uri.tryParse(url);
  if (uri == null || url.trim().isEmpty) return;
  await launchUrl(uri, mode: LaunchMode.externalApplication);
}

void _snack(BuildContext context, String text, {bool error = false}) {
  ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text(text), backgroundColor: error ? Colors.red.shade700 : null),
  );
}

class _HwColors {
  _HwColors(BuildContext context) : isDark = Theme.of(context).brightness == Brightness.dark;
  final bool isDark;
  Color get sheet => isDark ? const Color(0xFF151A24) : Colors.white;
  Color get tile => isDark ? const Color(0xFF1F2633) : const Color(0xFFF6F8FB);
  Color get line => isDark ? const Color(0xFF2B3444) : const Color(0xFFE2E8F0);
  Color get ink => isDark ? Colors.white : const Color(0xFF0F172A);
  Color get muted => isDark ? Colors.white60 : const Color(0xFF64748B);
}

/// Round profile photo with a colored ring turning around it.
class NgmyRingAvatar extends StatelessWidget {
  const NgmyRingAvatar({super.key, required this.url, required this.size, this.spin, this.name = ''});

  final String url;
  final double size;
  final Animation<double>? spin;
  final String name;

  @override
  Widget build(BuildContext context) {
    final ring = Container(
      width: size,
      height: size,
      decoration: const BoxDecoration(
        shape: BoxShape.circle,
        gradient: SweepGradient(
          colors: [Color(0xFF0EA5E9), Color(0xFF10B981), Color(0xFFF59E0B), Color(0xFFEC4899), Color(0xFF0EA5E9)],
        ),
      ),
    );
    final initials = name.trim().isEmpty
        ? '?'
        : name.trim().split(RegExp(r'\s+')).take(2).map((p) => p[0].toUpperCase()).join();
    final inner = Container(
      width: size - 6,
      height: size - 6,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        border: Border.all(color: Theme.of(context).brightness == Brightness.dark ? const Color(0xFF151A24) : Colors.white, width: 2.5),
        color: const Color(0xFF334155),
      ),
      clipBehavior: Clip.antiAlias,
      child: url.trim().isEmpty
          ? Center(
              child: Text(initials, style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: size * 0.28)),
            )
          : Image.network(
              url,
              width: size - 6,
              height: size - 6,
              fit: BoxFit.cover,
              errorBuilder: (_, __, ___) => Center(
                child: Text(initials, style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: size * 0.28)),
              ),
            ),
    );
    return SizedBox(
      width: size,
      height: size,
      child: Stack(
        alignment: Alignment.center,
        children: [
          if (spin != null) RotationTransition(turns: spin!, child: ring) else ring,
          inner,
        ],
      ),
    );
  }
}

class NgmyStars extends StatelessWidget {
  const NgmyStars({super.key, required this.rating, this.size = 14});
  final double rating;
  final double size;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: List.generate(5, (i) {
        final v = rating - i;
        final icon = v >= 0.75 ? Icons.star_rounded : (v >= 0.25 ? Icons.star_half_rounded : Icons.star_border_rounded);
        return Icon(icon, size: size, color: const Color(0xFFF59E0B));
      }),
    );
  }
}

/// The workers strip shown inside House & Insurance.
class NgmyHouseWorkersSection extends StatefulWidget {
  const NgmyHouseWorkersSection({
    super.key,
    required this.state,
    required this.clientName,
    required this.clientEmail,
    required this.clientPhone,
    required this.isAdmin,
    required this.reportUrl,
    this.cashAppUrl = '',
    this.cashAppTag = '',
  });

  final String state;
  final String clientName;
  final String clientEmail;
  final String clientPhone;
  final bool isAdmin;

  /// Admin WhatsApp link with [text] already filled in (for reports).
  final String Function(String text) reportUrl;

  /// Cash App link and tag for the $50 / $65 monthly plans (job board, coming next).
  final String cashAppUrl;
  final String cashAppTag;

  @override
  State<NgmyHouseWorkersSection> createState() => _NgmyHouseWorkersSectionState();
}

class _NgmyHouseWorkersSectionState extends State<NgmyHouseWorkersSection> with SingleTickerProviderStateMixin {
  late final AnimationController _spin = AnimationController(vsync: this, duration: const Duration(seconds: 4))..repeat();
  List<Map<String, dynamic>> _workers = [];
  Map<String, dynamic>? _me;
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void didUpdateWidget(covariant NgmyHouseWorkersSection oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.state != widget.state) _load();
  }

  @override
  void dispose() {
    _spin.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    setState(() {
      _loading = true;
      _error = null;
    });
    final results = await Future.wait([NgmyHouseWorkersApi.list(widget.state), NgmyHouseWorkersApi.me()]);
    if (!mounted) return;
    setState(() {
      _loading = false;
      if (results[0]['ok'] == true) {
        _workers = _maps(results[0]['workers']);
        _needsRegistry = results[0]['needsRegistry'] == true;
      } else {
        _error = (results[0]['error'] ?? 'Could not load workers.').toString();
      }
      if (results[1]['ok'] == true) _me = Map<String, dynamic>.from(results[1]);
    });
  }

  /// True when the server says this account is not in Civic Registry: no workers shown, no work sent.
  bool _needsRegistry = false;

  /// The state on the person's Civic Registry record. Workers and work are always for this state.
  /// A worker report for the NGMY WhatsApp: the details written for the user, plus who is reporting.
  String _report(String text) {
    final buf = StringBuffer(text.trimRight())
      ..writeln()
      ..writeln()
      ..writeln('Reported by: $_displayName');
    if (widget.clientPhone.trim().isNotEmpty) buf.writeln('Phone: ${widget.clientPhone.trim()}');
    if (widget.clientEmail.trim().isNotEmpty) buf.writeln('Email: ${widget.clientEmail.trim()}');
    return widget.reportUrl(buf.toString().trimRight());
  }

  /// The name on the user's Civic Registry membership; the app username only if there is none.
  String get _displayName {
    final r = (_me?['registryName'] ?? '').toString().trim();
    return r.isNotEmpty ? r : widget.clientName;
  }

  String get _registryState {
    final s = (_me?['registryState'] ?? '').toString().trim();
    return s.isEmpty ? widget.state.trim() : s;
  }

  Map<String, dynamic> get _care =>
      _me?['care'] is Map ? Map<String, dynamic>.from(_me!['care'] as Map) : const <String, dynamic>{};

  Map<String, dynamic> get _eligibility =>
      _me?['eligibility'] is Map ? Map<String, dynamic>.from(_me!['eligibility'] as Map) : const <String, dynamic>{};

  Future<void> _openPostWork() async {
    final posted = await showNgmyPostWorkSheet(
      context,
      state: _registryState,
      clientName: _displayName,
      clientPhone: widget.clientPhone,
      care: widget.isAdmin ? {..._care, 'subscribed': true} : _care,
      hasRegistryId: _eligibility['hasRegistryId'] == true || widget.isAdmin,
      onJoinCare: _openCare,
    );
    if (posted) _load();
  }

  Future<void> _openCare() async {
    await showNgmyHouseCareSheet(
      context,
      care: _care,
      hasRegistryId: _eligibility['hasRegistryId'] == true || widget.isAdmin,
      state: _registryState,
      clientName: _displayName,
      clientEmail: widget.clientEmail,
      cashAppUrl: widget.cashAppUrl,
      cashAppTag: widget.cashAppTag,
    );
    _load();
  }

  Future<void> _openAdminPay() async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => const _AdminPaySheet(),
    );
  }

  Future<void> _openAdminCare() async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => const _AdminCareSheet(),
    );
  }

  Map<String, dynamic>? get _myWorker =>
      _me?['worker'] is Map ? Map<String, dynamic>.from(_me!['worker'] as Map) : null;

  int get _openRequests => _maps(_me?['requests'])
      .where((r) => r['status'] == 'pending' || r['status'] == 'accepted' || (r['status'] == 'done' && r['rating'] == null))
      .length;

  int get _newJobs => _maps(_me?['inbox']).where((r) => r['status'] == 'pending').length;

  void _openWorker(Map<String, dynamic> w) {
    // An admin who taps a worker's picture sees that worker's whole record.
    final adminEmail = (w['email'] ?? '').toString();
    if (widget.isAdmin && adminEmail.isNotEmpty) {
      showNgmyAdminWorkerStats(context, email: adminEmail, name: (w['name'] ?? '').toString(), photoUrl: (w['photoUrl'] ?? '').toString());
      return;
    }
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => _WorkerProfileSheet(
        worker: w,
        spin: _spin,
        onSubmitWork: () async {
          Navigator.pop(context);
          final sent = await showNgmySubmitWorkSheet(
            context,
            worker: w,
            clientName: _displayName,
            clientPhone: widget.clientPhone,
          );
          if (sent) _load();
        },
        onReport: () => _openUrl(_report(
          'WORKER REPORT\nWorker: ${w['name']}\nPhone: ${(w['phone'] ?? '').toString().isEmpty ? 'not shown' : w['phone']}\nLocation: ${w['city']}, ${w['state']}\nIssue: ',
        )),
      ),
    );
  }

  Future<void> _openMyRequests() async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => _MyRequestsSheet(reportUrl: _report),
    );
    _load();
  }

  Future<void> _openInbox() async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => _WorkInboxSheet(workerName: (_myWorker?['name'] ?? '').toString()),
    );
    _load();
  }

  Future<void> _openAdmin() async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => _AdminWorkersSheet(spin: _spin),
    );
    _load();
  }

  /// An action tile: a colored icon square, the label, and a count when something is waiting.
  /// The main action ([primary]) is filled with the color.
  /// A fixed-height action tile. With a [label] it shows icon + words; without one it is just the icon.
  Widget _tile(IconData icon, Color color, VoidCallback onTap, {String? label, String? tip, String? caption, int badge = 0, bool primary = false, bool dot = false}) {
    final c = _HwColors(context);
    final ink = primary ? Colors.white : c.ink;
    final iconWidget = Stack(
      clipBehavior: Clip.none,
      children: [
        Icon(icon, size: 21, color: primary ? Colors.white : color),
        if (dot)
          Positioned(right: -3, top: -3, child: Container(width: 9, height: 9, decoration: BoxDecoration(color: _kHwGreen, shape: BoxShape.circle, border: Border.all(color: c.tile, width: 1.5)))),
        if (badge > 0 && label == null)
          Positioned(
            right: -9,
            top: -7,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
              decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(999)),
              child: Text('$badge', style: const TextStyle(color: Colors.white, fontSize: 9.5, fontWeight: FontWeight.w900)),
            ),
          ),
      ],
    );
    final tile = Material(
      color: Colors.transparent,
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: onTap,
        child: Ink(
          height: caption == null ? 46 : 58,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(14),
            gradient: primary
                ? LinearGradient(colors: [color, Color.lerp(color, Colors.black, 0.25)!])
                : LinearGradient(colors: [color.withOpacity(c.isDark ? 0.22 : 0.14), color.withOpacity(c.isDark ? 0.07 : 0.05)]),
            border: Border.all(color: primary ? Colors.transparent : color.withOpacity(0.45)),
            boxShadow: primary ? [BoxShadow(color: color.withOpacity(0.35), blurRadius: 12, offset: const Offset(0, 4))] : null,
          ),
          child: Center(
            child: label == null && caption != null
                ? Column(mainAxisSize: MainAxisSize.min, children: [iconWidget, const SizedBox(height: 4), Text(caption, maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: c.ink))])
                : label == null
                ? iconWidget
                : Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      iconWidget,
                      const SizedBox(width: 7),
                      Flexible(child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w800, color: ink))),
                      if (badge > 0) ...[
                        const SizedBox(width: 6),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1.5),
                          decoration: BoxDecoration(color: primary ? Colors.white : color, borderRadius: BorderRadius.circular(999)),
                          child: Text('$badge', style: TextStyle(color: primary ? color : Colors.white, fontSize: 10, fontWeight: FontWeight.w900)),
                        ),
                      ],
                    ],
                  ),
          ),
        ),
      ),
    );
    return tip == null ? tile : Tooltip(message: tip, child: tile);
  }

  Widget _pill(String label, IconData icon, Color color, VoidCallback onTap, {int badge = 0, bool primary = false}) {
    final c = _HwColors(context);
    final ink = primary ? Colors.white : c.ink;
    return Material(
      color: Colors.transparent,
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: onTap,
        child: Ink(
          padding: const EdgeInsets.fromLTRB(6, 6, 12, 6),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(14),
            gradient: primary
                ? LinearGradient(colors: [color, Color.lerp(color, Colors.black, 0.25)!])
                : LinearGradient(colors: [color.withOpacity(c.isDark ? 0.22 : 0.14), color.withOpacity(c.isDark ? 0.07 : 0.05)]),
            border: Border.all(color: primary ? Colors.transparent : color.withOpacity(0.45)),
            boxShadow: primary ? [BoxShadow(color: color.withOpacity(0.35), blurRadius: 12, offset: const Offset(0, 4))] : null,
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                width: 30,
                height: 30,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(10),
                  color: primary ? Colors.white.withOpacity(0.2) : color.withOpacity(0.2),
                ),
                child: Icon(icon, size: 17, color: primary ? Colors.white : color),
              ),
              const SizedBox(width: 8),
              Text(label, style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w800, color: ink)),
              if (badge > 0) ...[
                const SizedBox(width: 7),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                  decoration: BoxDecoration(color: primary ? Colors.white : color, borderRadius: BorderRadius.circular(999)),
                  child: Text('$badge', style: TextStyle(color: primary ? color : Colors.white, fontSize: 10.5, fontWeight: FontWeight.w900)),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final c = _HwColors(context);
    final myWorker = _myWorker;
    final workerApproved = myWorker?['status'] == 'approved';
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 10),
      decoration: BoxDecoration(
        color: c.tile,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _kHwAccent.withOpacity(0.3)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              const Icon(Icons.engineering_rounded, color: _kHwAccent, size: 20),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  _needsRegistry
                      ? 'House workers'
                      : (_registryState.isEmpty ? 'House workers' : 'Workers in $_registryState'),
                  style: TextStyle(fontWeight: FontWeight.w900, fontSize: 14.5, color: c.ink),
                ),
              ),
              IconButton(
                tooltip: 'Refresh',
                visualDensity: VisualDensity.compact,
                onPressed: _load,
                icon: Icon(Icons.refresh_rounded, size: 18, color: c.muted),
              ),
            ],
          ),
          // An approved worker never has to open anything: work rolls in here live and is accepted
          // with one tap, and the month's record sits right under it.
          if (workerApproved) ...[
            const SizedBox(height: 6),
            _LiveWorkFeed(workerName: (myWorker?['name'] ?? '').toString(), onChanged: _load),
            if (_me?['stats'] is Map) ...[
              const SizedBox(height: 8),
              _WorkRecordCard(stats: Map<String, dynamic>.from(_me!['stats'] as Map)),
            ],
            const SizedBox(height: 10),
          ],
          const SizedBox(height: 6),
          SizedBox(
            height: 112,
            child: _loading
                ? const Center(child: SizedBox(width: 22, height: 22, child: CircularProgressIndicator(strokeWidth: 2)))
                : (_workers.isEmpty
                    ? Center(
                        child: Text(
                          _needsRegistry
                              ? 'Register in Civic Registry to see the workers in your state and to send work. Your account email must be connected to your registry record.'
                              : (_error ?? 'No workers in ${_registryState.isEmpty ? 'your state' : _registryState} yet.'),
                          textAlign: TextAlign.center,
                          style: TextStyle(color: c.muted, fontSize: 12),
                        ),
                      )
                    : ListView.separated(
                        scrollDirection: Axis.horizontal,
                        itemCount: _workers.length,
                        separatorBuilder: (_, __) => const SizedBox(width: 12),
                        itemBuilder: (_, i) {
                          final w = _workers[i];
                          final rating = (w['rating'] as num?)?.toDouble() ?? 0;
                          return InkWell(
                            borderRadius: BorderRadius.circular(12),
                            onTap: () => _openWorker(w),
                            child: SizedBox(
                              width: 78,
                              child: Column(
                                children: [
                                  NgmyRingAvatar(
                                    url: (w['photoUrl'] ?? '').toString(),
                                    name: (w['name'] ?? '').toString(),
                                    size: 66,
                                    spin: _spin,
                                  ),
                                  const SizedBox(height: 5),
                                  Text(
                                    (w['name'] ?? '').toString(),
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w800, color: c.ink),
                                  ),
                                  const SizedBox(height: 2),
                                  rating > 0
                                      ? NgmyStars(rating: rating, size: 11)
                                      : Text('New', style: TextStyle(fontSize: 10, color: c.muted, fontWeight: FontWeight.w700)),
                                ],
                              ),
                            ),
                          );
                        },
                      )),
          ),
          const SizedBox(height: 6),
          // One line: Post work and My requests have words, House Care is an icon so all three fit.
          Row(
            children: [
              Expanded(flex: 5, child: _tile(Icons.add_task_rounded, const Color(0xFFF97316), _openPostWork, label: 'Post work', primary: true)),
              const SizedBox(width: 8),
              SizedBox(
                width: 54,
                child: _tile(
                  Icons.verified_user_rounded,
                  const Color(0xFF14B8A6),
                  _openCare,
                  tip: _care['active'] == true ? 'House Care: member' : (_care['signed'] == true ? 'House Care: pay to start' : 'Join House Care'),
                  dot: _care['active'] == true,
                ),
              ),
              const SizedBox(width: 8),
              Expanded(flex: 5, child: _tile(Icons.assignment_rounded, _kHwAccent, _openMyRequests, label: 'My requests', badge: _openRequests)),
            ],
          ),
          if (workerApproved || widget.isAdmin) ...[
            const SizedBox(height: 8),
            Row(
              children: [
                if (workerApproved) ...[
                  Expanded(child: _tile(Icons.inbox_rounded, _kHwGreen, _openInbox, tip: 'Work inbox', caption: 'Inbox', badge: _newJobs)),
                  const SizedBox(width: 8),
                ],
                if (widget.isAdmin) ...[
                  Expanded(child: _tile(Icons.fact_check_rounded, const Color(0xFF14B8A6), _openAdminCare, tip: 'House Care members', caption: 'Members')),
                  const SizedBox(width: 8),
                  Expanded(child: _tile(Icons.payments_rounded, const Color(0xFFF59E0B), _openAdminPay, tip: 'Pay workers', caption: 'Pay')),
                  const SizedBox(width: 8),
                  Expanded(child: _tile(Icons.admin_panel_settings_rounded, const Color(0xFF8B5CF6), _openAdmin, tip: 'Worker applications', caption: 'Workers')),
                ],
              ],
            ),
          ],
          if (myWorker != null && !workerApproved) ...[
            const SizedBox(height: 8),
            _pill(
              myWorker['status'] == 'pending'
                  ? 'Worker application: waiting'
                  : (myWorker['status'] == 'deactivated' ? 'Worker: paused' : 'Worker application: ${myWorker['status']}'),
              Icons.hourglass_top_rounded,
              const Color(0xFFF59E0B),
              () => showNgmyWorkerApplySheet(context, state: _registryState, clientName: _displayName, clientPhone: widget.clientPhone).then((_) => _load()),
            ),
          ],
        ],
      ),
    );
  }
}

/// Top of the House & Insurance card.
///
/// - No Civic Registry ID: nothing about workers (they can still send work).
/// - Registry ID but not every requirement met: a short note of what is needed.
/// - Every requirement met (or already a worker): the Apply / profile button.
class NgmyApplyWorkerButton extends StatefulWidget {
  const NgmyApplyWorkerButton({
    super.key,
    required this.state,
    required this.clientName,
    required this.clientPhone,
  });

  final String state;
  final String clientName;
  final String clientPhone;

  @override
  State<NgmyApplyWorkerButton> createState() => _NgmyApplyWorkerButtonState();
}

class _NgmyApplyWorkerButtonState extends State<NgmyApplyWorkerButton> {
  Map<String, dynamic>? _me;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final res = await NgmyHouseWorkersApi.me();
    if (!mounted) return;
    setState(() => _me = res['ok'] == true ? res : <String, dynamic>{});
  }

  Widget _summaryLabel(BuildContext context) {
    final c = _HwColors(context);
    return Row(
      children: [
        const Icon(Icons.receipt_long_rounded, color: _kHwAccent, size: 20),
        const SizedBox(width: 8),
        Text(
          'REQUEST SUMMARY',
          style: TextStyle(fontSize: 10, letterSpacing: 1.6, fontWeight: FontWeight.w900, color: c.muted),
        ),
      ],
    );
  }

  Widget _note(BuildContext context, String text, {Color color = const Color(0xFFF59E0B)}) {
    final c = _HwColors(context);
    return Container(
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
      decoration: BoxDecoration(
        color: color.withOpacity(c.isDark ? 0.14 : 0.08),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: color.withOpacity(0.4)),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(Icons.construction_rounded, size: 16, color: color),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              text,
              maxLines: 3,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(fontSize: 11.5, height: 1.3, fontWeight: FontWeight.w600, color: c.ink),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final me = _me;
    if (me == null || me.isEmpty) return _summaryLabel(context);
    final isAdmin = me['isAdmin'] == true;
    final worker = me['worker'] is Map ? Map<String, dynamic>.from(me['worker'] as Map) : null;
    final elig = me['eligibility'] is Map ? Map<String, dynamic>.from(me['eligibility'] as Map) : const <String, dynamic>{};
    final hasId = elig['hasRegistryId'] == true;
    if (!hasId && !isAdmin && worker == null) return _summaryLabel(context);

    if (worker?['status'] == 'deactivated') {
      return _note(
        context,
        'Your worker account is paused: more than 5 missed or more than 3 claims in Civic Registry.',
        color: const Color(0xFFEF4444),
      );
    }
    final eligible = elig['eligible'] == true;
    if (!eligible && !isAdmin && worker == null) {
      final missing = <String>[
        if (elig['hasBio'] != true) 'a bio page',
        if (elig['deactivated'] == true) 'no more than 5 missed / 3 claims',
      ];
      return _note(
        context,
        'Want to work fixing houses? You need a Civic Registry ID, at least one bio page in Menu Studio, '
        'no more than 5 missed and no more than 3 claims.'
        '${missing.isEmpty ? '' : ' Still needed: ${missing.join(', ')}.'}',
      );
    }

    return Material(
      color: Colors.transparent,
      child: InkWell(
        borderRadius: BorderRadius.circular(12),
        onTap: () => showNgmyWorkerApplySheet(
          context,
          state: ((me['registryState'] ?? '').toString().trim().isEmpty ? widget.state : me['registryState'].toString()),
          clientName: widget.clientName,
          clientPhone: widget.clientPhone,
        ).then((_) => _load()),
        child: Ink(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(12),
            gradient: const LinearGradient(colors: [Color(0xFF0284C7), Color(0xFF10B981)]),
          ),
          child: Row(
            children: [
              const Icon(Icons.construction_rounded, color: Colors.white, size: 18),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  worker == null ? 'Apply to be a worker' : 'My worker profile',
                  style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 13.5),
                ),
              ),
              const Icon(Icons.arrow_forward_rounded, color: Colors.white, size: 18),
            ],
          ),
        ),
      ),
    );
  }
}

Widget _sheetFrame(BuildContext context, {required String title, required IconData icon, required Widget child}) {
  final c = _HwColors(context);
  return Padding(
    padding: EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
    child: Container(
      constraints: BoxConstraints(maxHeight: MediaQuery.of(context).size.height * 0.9, maxWidth: 560),
      margin: const EdgeInsets.fromLTRB(10, 10, 10, 12),
      decoration: BoxDecoration(
        color: c.sheet,
        borderRadius: BorderRadius.circular(22),
        border: Border.all(color: c.line),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 8, 4),
            child: Row(
              children: [
                Icon(icon, color: _kHwAccent),
                const SizedBox(width: 8),
                Expanded(child: Text(title, style: TextStyle(fontWeight: FontWeight.w900, fontSize: 16, color: c.ink))),
                IconButton(onPressed: () => Navigator.pop(context), icon: Icon(Icons.close_rounded, color: c.muted)),
              ],
            ),
          ),
          Flexible(child: child),
        ],
      ),
    ),
  );
}

InputDecoration _field(BuildContext context, String label, {String? hint, IconData? icon}) {
  final c = _HwColors(context);
  return InputDecoration(
    labelText: label,
    hintText: hint,
    prefixIcon: icon == null ? null : Icon(icon, size: 19, color: _kHwAccent),
    filled: true,
    fillColor: c.tile,
    isDense: true,
    border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide(color: c.line)),
    enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide(color: c.line)),
    focusedBorder: const OutlineInputBorder(
      borderRadius: BorderRadius.all(Radius.circular(12)),
      borderSide: BorderSide(color: _kHwAccent, width: 1.6),
    ),
  );
}

Widget _primaryButton(String label, IconData icon, VoidCallback? onPressed, {Color color = _kHwAccent, bool busy = false}) {
  return SizedBox(
    height: 46,
    child: ElevatedButton.icon(
      onPressed: busy ? null : onPressed,
      icon: busy
          ? const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
          : Icon(icon, size: 18),
      label: Text(label, style: const TextStyle(fontWeight: FontWeight.w800)),
      style: ElevatedButton.styleFrom(
        backgroundColor: color,
        foregroundColor: Colors.white,
        elevation: 0,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(13)),
      ),
    ),
  );
}

class _WorkerProfileSheet extends StatelessWidget {
  const _WorkerProfileSheet({required this.worker, required this.spin, required this.onSubmitWork, required this.onReport});

  final Map<String, dynamic> worker;
  final Animation<double> spin;
  final VoidCallback onSubmitWork;
  final VoidCallback onReport;

  @override
  Widget build(BuildContext context) {
    final c = _HwColors(context);
    final rating = (worker['rating'] as num?)?.toDouble() ?? 0;
    final count = (worker['ratingCount'] as num?)?.toInt() ?? 0;
    final jobs = (worker['jobsDone'] as num?)?.toInt() ?? 0;
    final skills = (worker['skills'] as List?)?.map((e) => e.toString()).toList() ?? const <String>[];
    final bio = (worker['bio'] ?? '').toString().trim();
    return _sheetFrame(
      context,
      title: 'Worker profile',
      icon: Icons.engineering_rounded,
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Center(
              child: NgmyRingAvatar(
                url: (worker['photoUrl'] ?? '').toString(),
                name: (worker['name'] ?? '').toString(),
                size: 108,
                spin: spin,
              ),
            ),
            const SizedBox(height: 10),
            Text(
              (worker['name'] ?? '').toString(),
              textAlign: TextAlign.center,
              style: TextStyle(fontWeight: FontWeight.w900, fontSize: 19, color: c.ink),
            ),
            Text(
              [worker['city'], worker['state']].where((e) => (e ?? '').toString().trim().isNotEmpty).join(', '),
              textAlign: TextAlign.center,
              style: TextStyle(color: c.muted, fontSize: 12.5),
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Expanded(
                  child: _statBox(
                    context,
                    count > 0 ? NgmyStars(rating: rating, size: 15) : Text('New', style: TextStyle(fontWeight: FontWeight.w900, color: c.ink)),
                    count > 0 ? '${rating.toStringAsFixed(1)} · $count rating${count == 1 ? '' : 's'}' : 'No ratings yet',
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: _statBox(
                    context,
                    Text('$jobs', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 16, color: c.ink)),
                    jobs == 1 ? 'job done' : 'jobs done',
                  ),
                ),
              ],
            ),
            if (skills.isNotEmpty) ...[
              const SizedBox(height: 12),
              Wrap(
                spacing: 6,
                runSpacing: 6,
                children: skills
                    .map((s) => Container(
                          padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
                          decoration: BoxDecoration(
                            color: _kHwAccent.withOpacity(c.isDark ? 0.18 : 0.1),
                            borderRadius: BorderRadius.circular(999),
                          ),
                          child: Text(s, style: const TextStyle(fontSize: 11.5, fontWeight: FontWeight.w700, color: _kHwAccent)),
                        ))
                    .toList(),
              ),
            ],
            if (bio.isNotEmpty) ...[
              const SizedBox(height: 12),
              Text(bio, style: TextStyle(fontSize: 13, height: 1.35, color: c.ink.withOpacity(0.85))),
            ],
            const SizedBox(height: 16),
            _primaryButton('Submit work', Icons.send_rounded, onSubmitWork),
            const SizedBox(height: 8),
            TextButton.icon(
              onPressed: onReport,
              icon: const Icon(Icons.flag_rounded, size: 17),
              label: const Text('Report this worker', style: TextStyle(fontWeight: FontWeight.w800)),
              style: TextButton.styleFrom(foregroundColor: Colors.red.shade400),
            ),
          ],
        ),
      ),
    );
  }

  Widget _statBox(BuildContext context, Widget top, String label) {
    final c = _HwColors(context);
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 9),
      decoration: BoxDecoration(color: c.tile, borderRadius: BorderRadius.circular(12), border: Border.all(color: c.line)),
      child: Column(
        children: [
          top,
          const SizedBox(height: 3),
          Text(label, style: TextStyle(fontSize: 11, color: c.muted, fontWeight: FontWeight.w600)),
        ],
      ),
    );
  }
}

/// Client sends a job to a worker. Text only: what is wrong, where, when.
Future<bool> showNgmySubmitWorkSheet(
  BuildContext context, {
  required Map<String, dynamic> worker,
  required String clientName,
  required String clientPhone,
}) async {
  final nameC = TextEditingController(text: clientName);
  final phoneC = TextEditingController(text: clientPhone);
  final addressC = TextEditingController();
  final cityC = TextEditingController(text: (worker['city'] ?? '').toString());
  final detailsC = TextEditingController();
  final timeC = TextEditingController();
  String category = '';
  DateTime? bookingDay;
  String bookingSlot = '';
  var busyTimes = <String>[];
  var busy = false;
  final sent = await showModalBottomSheet<bool>(
    context: context,
    isScrollControlled: true,
    backgroundColor: Colors.transparent,
    builder: (ctx) => StatefulBuilder(
      builder: (ctx, setSheet) {
        final c = _HwColors(ctx);
        Future<void> submit() async {
          if (bookingDay == null || bookingSlot.isEmpty) {
            _snack(ctx, 'Choose the day and the time for the work.', error: true);
            return;
          }
          setSheet(() => busy = true);
          final res = await NgmyHouseWorkersApi.request({
            'workerId': worker['id'],
            'bookingDate': _isoDay(bookingDay!),
            'bookingTime': bookingSlot,
            'clientName': nameC.text.trim(),
            'clientPhone': phoneC.text.trim(),
            'address': addressC.text.trim(),
            'city': cityC.text.trim(),
            'category': category,
            'details': detailsC.text.trim(),
            'bestTime': timeC.text.trim(),
          });
          if (!ctx.mounted) return;
          setSheet(() => busy = false);
          if (res['ok'] == true) {
            Navigator.pop(ctx, true);
          } else {
            _snack(ctx, (res['error'] ?? 'Could not send. Try again.').toString(), error: true);
          }
        }

        return _sheetFrame(
          ctx,
          title: 'Submit work to ${worker['name']}',
          icon: Icons.send_rounded,
          child: SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  'Tell the worker what is wrong. Once they accept, you will both get each other\'s WhatsApp to talk.',
                  style: TextStyle(fontSize: 12, color: c.muted, height: 1.35),
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: [
                    for (final cat in NgmyHouseInsurance.coveredCategories)
                      ChoiceChip(
                        label: Text(cat.title, style: const TextStyle(fontSize: 11.5)),
                        selected: category == cat.title,
                        onSelected: (_) => setSheet(() => category = category == cat.title ? '' : cat.title),
                        selectedColor: _kHwAccent.withOpacity(0.25),
                        visualDensity: VisualDensity.compact,
                      ),
                  ],
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: detailsC,
                  maxLines: 4,
                  decoration: _field(ctx, 'What is wrong? *', hint: 'Describe the problem: what is broken, leaking, or not working…'),
                ),
                const SizedBox(height: 10),
                TextField(controller: addressC, decoration: _field(ctx, 'Address of the work', icon: Icons.home_rounded)),
                const SizedBox(height: 10),
                TextField(controller: cityC, decoration: _field(ctx, 'City', icon: Icons.location_city_rounded)),
                const SizedBox(height: 10),
                Text('Day and time', style: TextStyle(fontWeight: FontWeight.w800, color: c.ink)),
                const SizedBox(height: 6),
                InkWell(
                  borderRadius: BorderRadius.circular(14),
                  onTap: () async {
                    final now = DateTime.now();
                    final picked = await showDatePicker(
                      context: ctx,
                      initialDate: bookingDay ?? now,
                      firstDate: DateTime(now.year, now.month, now.day),
                      lastDate: now.add(const Duration(days: 120)),
                    );
                    if (picked == null) return;
                    setSheet(() {
                      bookingDay = picked;
                      bookingSlot = '';
                      busyTimes = [];
                    });
                    final res = await NgmyHouseWorkersApi.busy((worker['id'] ?? '').toString(), picked);
                    if (!ctx.mounted) return;
                    setSheet(() => busyTimes = [for (final t in (res['busyTimes'] as List? ?? const [])) t.toString()]);
                  },
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: _kHwAccent.withOpacity(0.5)),
                    ),
                    child: Row(
                      children: [
                        const Icon(Icons.event_rounded, color: _kHwAccent, size: 20),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            bookingDay == null ? 'Choose a day' : _prettyDay(bookingDay!),
                            style: TextStyle(fontWeight: FontWeight.w700, color: c.ink),
                          ),
                        ),
                        Icon(Icons.chevron_right_rounded, color: c.muted),
                      ],
                    ),
                  ),
                ),
                if (bookingDay != null) ...[
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 6,
                    runSpacing: 6,
                    children: [
                      for (final slot in _kHwSlots)
                        ChoiceChip(
                          label: Text(
                            busyTimes.contains(slot) ? '${_slotLabel(slot)} · Busy' : _slotLabel(slot),
                            style: TextStyle(
                              fontSize: 11.5,
                              decoration: busyTimes.contains(slot) ? TextDecoration.lineThrough : null,
                            ),
                          ),
                          selected: bookingSlot == slot,
                          onSelected: busyTimes.contains(slot) ? null : (_) => setSheet(() => bookingSlot = slot),
                          selectedColor: _kHwAccent.withOpacity(0.25),
                          visualDensity: VisualDensity.compact,
                        ),
                    ],
                  ),
                  if (busyTimes.isNotEmpty) ...[
                    const SizedBox(height: 6),
                    Text(
                      '${worker['name']} is already booked at the times marked Busy. Pick another time.',
                      style: TextStyle(fontSize: 11.5, color: c.muted, height: 1.3),
                    ),
                  ],
                ],
                const SizedBox(height: 10),
                                TextField(controller: timeC, decoration: _field(ctx, 'Best time (optional)', hint: 'e.g. Saturday morning', icon: Icons.schedule_rounded)),
                const SizedBox(height: 10),
                TextField(controller: nameC, decoration: _field(ctx, 'Your name *', icon: Icons.person_rounded)),
                const SizedBox(height: 10),
                TextField(
                  controller: phoneC,
                  keyboardType: TextInputType.phone,
                  decoration: _field(ctx, 'Your WhatsApp number *', icon: Icons.phone_rounded),
                ),
                const SizedBox(height: 16),
                _primaryButton('Send to ${worker['name']}', Icons.send_rounded, submit, busy: busy),
              ],
            ),
          ),
        );
      },
    ),
  );
  if (sent == true && context.mounted) {
    _snack(context, 'Sent to ${worker['name']}. Their WhatsApp shows in My requests once they accept.');
  }
  return sent == true;
}

/// Apply to be a worker (or edit your worker profile).
Future<void> showNgmyWorkerApplySheet(
  BuildContext context, {
  required String state,
  required String clientName,
  required String clientPhone,
}) async {
  final mine = await NgmyHouseWorkersApi.me();
  if (!context.mounted) return;
  final existing = mine['worker'] is Map ? Map<String, dynamic>.from(mine['worker'] as Map) : null;
  final nameC = TextEditingController(text: (existing?['name'] ?? clientName).toString());
  final phoneC = TextEditingController(text: (existing?['phone'] ?? clientPhone).toString());
  final cityC = TextEditingController(text: (existing?['city'] ?? '').toString());
  final bioC = TextEditingController(text: (existing?['bio'] ?? '').toString());
  var pickedState = (existing?['state'] ?? state).toString().trim();
  if (!kNgmyUsStates.contains(pickedState)) pickedState = kNgmyUsStates.first;
  final skills = <String>{...((existing?['skills'] as List?)?.map((e) => e.toString()) ?? const <String>[])};
  final photoUrl = (existing?['photoUrl'] ?? '').toString();
  Uint8ListHolder? photo;
  var busy = false;

  final saved = await showModalBottomSheet<bool>(
    context: context,
    isScrollControlled: true,
    backgroundColor: Colors.transparent,
    builder: (ctx) => StatefulBuilder(
      builder: (ctx, setSheet) {
        final c = _HwColors(ctx);
        Future<void> pickPhoto() async {
          final file = await ImagePicker().pickImage(source: ImageSource.gallery, maxWidth: 1600, imageQuality: 90);
          if (file == null) return;
          final raw = await file.readAsBytes();
          if (!ctx.mounted) return;
          // Let them move and zoom the photo so it fills the circle.
          final cropped = await showNgmyCircleCropper(ctx, raw);
          if (cropped == null) return;
          final shrunk = ngmyShrinkImageForUpload(cropped, mime: 'image/jpeg', maxSide: 600, quality: 82);
          setSheet(() => photo = Uint8ListHolder(shrunk.bytes, shrunk.mime));
        }

        Future<void> submit() async {
          setSheet(() => busy = true);
          final res = await NgmyHouseWorkersApi.apply({
            'name': nameC.text.trim(),
            'phone': phoneC.text.trim(),
            'state': pickedState,
            'city': cityC.text.trim(),
            'bio': bioC.text.trim(),
            'skills': skills.toList(),
            if (photo != null) 'photoBase64': base64Encode(photo!.bytes),
            if (photo != null) 'photoMime': photo!.mime,
          });
          if (!ctx.mounted) return;
          setSheet(() => busy = false);
          if (res['ok'] == true) {
            Navigator.pop(ctx, true);
          } else {
            _snack(ctx, (res['error'] ?? 'Could not send. Try again.').toString(), error: true);
          }
        }

        final status = (existing?['status'] ?? '').toString();
        return _sheetFrame(
          ctx,
          title: existing == null ? 'Apply to be a worker' : 'Your worker profile',
          icon: Icons.construction_rounded,
          child: SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                if (status.isNotEmpty)
                  Container(
                    margin: const EdgeInsets.only(bottom: 10),
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: (status == 'approved' ? _kHwGreen : const Color(0xFFF59E0B)).withOpacity(0.12),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text(
                      status == 'approved'
                          ? 'You are an approved worker. Users in $pickedState can see you and send you work.'
                          : status == 'pending'
                              ? 'Your application is waiting for NGMY to approve it.'
                              : 'Your application was $status. You can update it and send it again.',
                      style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: c.ink),
                    ),
                  )
                else
                  Text(
                    'Fix houses for people in your state. NGMY reviews every worker. After each job, clients rate your work.',
                    style: TextStyle(fontSize: 12, color: c.muted, height: 1.35),
                  ),
                const SizedBox(height: 12),
                Center(
                  child: GestureDetector(
                    onTap: pickPhoto,
                    child: Stack(
                      clipBehavior: Clip.none,
                      children: [
                        Container(
                          width: 96,
                          height: 96,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            color: c.tile,
                            border: Border.all(color: _kHwAccent, width: 2),
                          ),
                          clipBehavior: Clip.antiAlias,
                          child: photo != null
                              ? Image.memory(photo!.bytes, width: 96, height: 96, fit: BoxFit.cover)
                              : (photoUrl.isNotEmpty
                                  ? Image.network(photoUrl, width: 96, height: 96, fit: BoxFit.cover)
                                  : Icon(Icons.person_rounded, size: 46, color: c.muted)),
                        ),
                        const Positioned(
                          right: -2,
                          bottom: -2,
                          child: CircleAvatar(
                            radius: 15,
                            backgroundColor: _kHwAccent,
                            child: Icon(Icons.camera_alt_rounded, size: 16, color: Colors.white),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 4),
                Center(child: Text('Profile photo *', style: TextStyle(fontSize: 11, color: c.muted))),
                const SizedBox(height: 12),
                TextField(controller: nameC, decoration: _field(ctx, 'Full name *', icon: Icons.person_rounded)),
                const SizedBox(height: 10),
                TextField(
                  controller: phoneC,
                  keyboardType: TextInputType.phone,
                  decoration: _field(ctx, 'WhatsApp number *', icon: Icons.phone_rounded),
                ),
                const SizedBox(height: 10),
                DropdownButtonFormField<String>(
                  value: pickedState,
                  isExpanded: true,
                  decoration: _field(ctx, 'State *', icon: Icons.map_rounded),
                  items: kNgmyUsStates.map((s) => DropdownMenuItem(value: s, child: Text(s))).toList(),
                  onChanged: (v) => setSheet(() => pickedState = v ?? pickedState),
                ),
                const SizedBox(height: 10),
                TextField(controller: cityC, decoration: _field(ctx, 'City', icon: Icons.location_city_rounded)),
                const SizedBox(height: 12),
                Text('What can you fix? *', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w800, color: c.ink)),
                const SizedBox(height: 6),
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: [
                    for (final cat in [
                      ...NgmyHouseInsurance.coveredCategories.map((e) => e.title),
                      'Painting',
                      'Plumbing',
                      'Electrical',
                      'Roofing',
                      'Flooring',
                      'Yard work',
                    ])
                      FilterChip(
                        label: Text(cat, style: const TextStyle(fontSize: 11.5)),
                        selected: skills.contains(cat),
                        onSelected: (on) => setSheet(() => on ? skills.add(cat) : skills.remove(cat)),
                        selectedColor: _kHwAccent.withOpacity(0.25),
                        visualDensity: VisualDensity.compact,
                      ),
                  ],
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: bioC,
                  maxLines: 3,
                  decoration: _field(ctx, 'About you (optional)', hint: 'Experience, tools you have, when you can work…'),
                ),
                const SizedBox(height: 16),
                _primaryButton(
                  existing == null ? 'Send application' : 'Save profile',
                  Icons.check_circle_rounded,
                  submit,
                  color: _kHwGreen,
                  busy: busy,
                ),
              ],
            ),
          ),
        );
      },
    ),
  );
  if (saved == true && context.mounted) {
    _snack(
      context,
      existing?['status'] == 'approved'
          ? 'Your worker profile was saved.'
          : 'Application sent. NGMY will review it, then users in $pickedState can find you.',
    );
  }
}

class Uint8ListHolder {
  Uint8ListHolder(this.bytes, this.mime);
  final Uint8List bytes;
  final String mime;
}

Color _statusColor(String status) {
  switch (status) {
    case 'accepted':
      return _kHwAccent;
    case 'done':
      return _kHwGreen;
    case 'declined':
    case 'cancelled':
      return const Color(0xFF94A3B8);
    default:
      return const Color(0xFFF59E0B);
  }
}

String _statusLabel(String status) {
  switch (status) {
    case 'accepted':
      return 'Accepted';
    case 'done':
      return 'Done';
    case 'declined':
      return 'Declined';
    case 'cancelled':
      return 'Cancelled';
    default:
      return 'Waiting';
  }
}

Widget _statusPill(String status) {
  final color = _statusColor(status);
  return Container(
    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
    decoration: BoxDecoration(color: color.withOpacity(0.15), borderRadius: BorderRadius.circular(999)),
    child: Text(_statusLabel(status), style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w900, color: color)),
  );
}

class _MyRequestsSheet extends StatefulWidget {
  const _MyRequestsSheet({required this.reportUrl});
  final String Function(String text) reportUrl;

  @override
  State<_MyRequestsSheet> createState() => _MyRequestsSheetState();
}

class _MyRequestsSheetState extends State<_MyRequestsSheet> {
  List<Map<String, dynamic>> _rows = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final res = await NgmyHouseWorkersApi.me();
    if (!mounted) return;
    setState(() {
      _loading = false;
      _rows = _maps(res['requests']);
    });
  }

  Future<void> _act(Future<Map<String, dynamic>> call, String okText) async {
    final res = await call;
    if (!mounted) return;
    if (res['ok'] == true) {
      _snack(context, okText);
    } else {
      _snack(context, (res['error'] ?? 'Try again.').toString(), error: true);
    }
    _load();
  }

  Future<void> _rate(Map<String, dynamic> r) async {
    final w = Map<String, dynamic>.from((r['worker'] as Map?) ?? const {});
    final out = await showNgmyRateWorkerDialog(context, workerName: (w['name'] ?? 'the worker').toString(), photoUrl: (w['photoUrl'] ?? '').toString());
    if (out != null) await _act(NgmyHouseWorkersApi.rate(r['id'].toString(), out.stars, out.review), 'Thanks for rating.');
  }

  @override
  Widget build(BuildContext context) {
    final c = _HwColors(context);
    return _sheetFrame(
      context,
      title: 'My requests',
      icon: Icons.assignment_rounded,
      child: _loading
          ? const Padding(padding: EdgeInsets.all(40), child: Center(child: CircularProgressIndicator()))
          : (_rows.isEmpty
              ? Padding(
                  padding: const EdgeInsets.all(30),
                  child: Text('You have not sent work to a worker yet.', textAlign: TextAlign.center, style: TextStyle(color: c.muted)),
                )
              : ListView(
                  shrinkWrap: true,
                  padding: const EdgeInsets.fromLTRB(14, 4, 14, 16),
                  children: _rows.map((r) {
                    final w = Map<String, dynamic>.from((r['worker'] as Map?) ?? const {});
                    final status = (r['status'] ?? '').toString();
                    final phone = (w['phone'] ?? '').toString();
                    return Container(
                      margin: const EdgeInsets.only(bottom: 10),
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(color: c.tile, borderRadius: BorderRadius.circular(14), border: Border.all(color: c.line)),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          Row(
                            children: [
                              NgmyRingAvatar(url: (w['photoUrl'] ?? '').toString(), name: (w['name'] ?? '').toString(), size: 40),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text((w['name'] ?? 'Worker').toString(), style: TextStyle(fontWeight: FontWeight.w900, color: c.ink)),
                                    Text(
                                      [r['category'], _shortDate(r['createdAt'])].where((e) => (e ?? '').toString().isNotEmpty).join(' · '),
                                      style: TextStyle(fontSize: 11, color: c.muted),
                                    ),
                                  ],
                                ),
                              ),
                              _statusPill(status),
                            ],
                          ),
                          const SizedBox(height: 8),
                          Text((r['details'] ?? '').toString(), style: TextStyle(fontSize: 12.5, color: c.ink.withOpacity(0.85))),
                          if (r['rating'] != null) ...[
                            const SizedBox(height: 6),
                            NgmyStars(rating: (r['rating'] as num).toDouble()),
                          ],
                          const SizedBox(height: 8),
                          Wrap(
                            spacing: 6,
                            runSpacing: 6,
                            children: [
                              if (status == 'accepted' && phone.isNotEmpty)
                                FilledButton.icon(
                                  onPressed: () => ngmyOpenWhatsApp(
                                    context,
                                    phone,
                                    'Hi ${w['name']}, this is about the NGMY House & Insurance work you accepted: ${r['details']}',
                                  ),
                                  icon: const Icon(Icons.chat_rounded, size: 16),
                                  label: const Text('WhatsApp'),
                                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFF25D366), visualDensity: VisualDensity.compact),
                                ),
                              if (status == 'accepted')
                                OutlinedButton(
                                  onPressed: () => _act(NgmyHouseWorkersApi.done(r['id'].toString()), 'Marked as done. Please rate the work.'),
                                  style: OutlinedButton.styleFrom(visualDensity: VisualDensity.compact),
                                  child: const Text('Work is done'),
                                ),
                              if (status == 'done' && r['rating'] == null)
                                FilledButton.icon(
                                  onPressed: () => _rate(r),
                                  icon: const Icon(Icons.star_rounded, size: 16),
                                  label: const Text('Rate'),
                                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFFF59E0B), visualDensity: VisualDensity.compact),
                                ),
                              if (status == 'pending')
                                OutlinedButton(
                                  onPressed: () => _act(NgmyHouseWorkersApi.cancel(r['id'].toString()), 'Request cancelled.'),
                                  style: OutlinedButton.styleFrom(visualDensity: VisualDensity.compact),
                                  child: const Text('Cancel'),
                                ),
                              TextButton.icon(
                                onPressed: () => _openUrl(widget.reportUrl(
                                  'WORKER REPORT\nWorker: ${w['name']}\nPhone: ${phone.isEmpty ? 'not shown' : phone}\nLocation: ${[w['city'], w['state']].where((e) => (e ?? '').toString().isNotEmpty).join(', ')}\nIssue with this work: ${r['details']}\nStatus: $status',
                                )),
                                icon: const Icon(Icons.flag_rounded, size: 15),
                                label: const Text('Report'),
                                style: TextButton.styleFrom(foregroundColor: Colors.red.shade400, visualDensity: VisualDensity.compact),
                              ),
                            ],
                          ),
                        ],
                      ),
                    );
                  }).toList(),
                )),
    );
  }
}

class _WorkInboxSheet extends StatefulWidget {
  const _WorkInboxSheet({required this.workerName});
  final String workerName;

  @override
  State<_WorkInboxSheet> createState() => _WorkInboxSheetState();
}

class _WorkInboxSheetState extends State<_WorkInboxSheet> {
  List<Map<String, dynamic>> _rows = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final res = await NgmyHouseWorkersApi.me();
    if (!mounted) return;
    setState(() {
      _loading = false;
      _rows = _maps(res['inbox']);
    });
  }

  Future<void> _act(Future<Map<String, dynamic>> call, String okText) async {
    final res = await call;
    if (!mounted) return;
    if (res['ok'] == true) {
      _snack(context, okText);
    } else {
      _snack(context, (res['error'] ?? 'Try again.').toString(), error: true);
    }
    _load();
  }

  @override
  Widget build(BuildContext context) {
    final c = _HwColors(context);
    return _sheetFrame(
      context,
      title: 'Work inbox',
      icon: Icons.inbox_rounded,
      child: _loading
          ? const Padding(padding: EdgeInsets.all(40), child: Center(child: CircularProgressIndicator()))
          : (_rows.isEmpty
              ? Padding(
                  padding: const EdgeInsets.all(30),
                  child: Text('No work requests yet.', textAlign: TextAlign.center, style: TextStyle(color: c.muted)),
                )
              : ListView(
                  shrinkWrap: true,
                  padding: const EdgeInsets.fromLTRB(14, 4, 14, 16),
                  children: _rows.map((r) {
                    final status = (r['status'] ?? '').toString();
                    final phone = (r['clientPhone'] ?? '').toString();
                    return Container(
                      margin: const EdgeInsets.only(bottom: 10),
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(color: c.tile, borderRadius: BorderRadius.circular(14), border: Border.all(color: c.line)),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          Row(
                            children: [
                              Expanded(
                                child: Text(
                                  (r['clientName'] ?? 'Client').toString(),
                                  style: TextStyle(fontWeight: FontWeight.w900, color: c.ink),
                                ),
                              ),
                              _statusPill(status),
                            ],
                          ),
                          Text(
                            [r['category'], r['city'], _shortDate(r['createdAt'])].where((e) => (e ?? '').toString().isNotEmpty).join(' · '),
                            style: TextStyle(fontSize: 11, color: c.muted),
                          ),
                          const SizedBox(height: 6),
                          _laborBadge(r['laborFree'] == true),
                          const SizedBox(height: 6),
                          Text((r['details'] ?? '').toString(), style: TextStyle(fontSize: 12.5, color: c.ink.withOpacity(0.85))),
                          if (r['materialsCost'] != null || r['laborCost'] != null) ...[
                            const SizedBox(height: 4),
                            Text(
                              'Materials \$${((r['materialsCost'] as num?) ?? 0).toStringAsFixed(2)} · Labor \$${((r['laborCost'] as num?) ?? 0).toStringAsFixed(2)}',
                              style: TextStyle(fontSize: 11.5, color: c.muted, fontWeight: FontWeight.w700),
                            ),
                          ],
                          if ((r['address'] ?? '').toString().isNotEmpty || (r['bestTime'] ?? '').toString().isNotEmpty) ...[
                            const SizedBox(height: 6),
                            Text(
                              [
                                if ((r['address'] ?? '').toString().isNotEmpty) 'Address: ${r['address']}',
                                if ((r['bestTime'] ?? '').toString().isNotEmpty) 'Best time: ${r['bestTime']}',
                              ].join('\n'),
                              style: TextStyle(fontSize: 11.5, color: c.muted),
                            ),
                          ],
                          if (r['rating'] != null) ...[
                            const SizedBox(height: 6),
                            NgmyStars(rating: (r['rating'] as num).toDouble()),
                            if ((r['review'] ?? '').toString().isNotEmpty)
                              Text('"${r['review']}"', style: TextStyle(fontSize: 11.5, fontStyle: FontStyle.italic, color: c.muted)),
                          ],
                          const SizedBox(height: 8),
                          Wrap(
                            spacing: 6,
                            runSpacing: 6,
                            children: [
                              if (status == 'pending') ...[
                                FilledButton.icon(
                                  onPressed: () => _act(NgmyHouseWorkersApi.respond(r['id'].toString(), true), 'Accepted. You can now WhatsApp the client.'),
                                  icon: const Icon(Icons.check_rounded, size: 16),
                                  label: const Text('Accept'),
                                  style: FilledButton.styleFrom(backgroundColor: _kHwGreen, visualDensity: VisualDensity.compact),
                                ),
                                OutlinedButton(
                                  onPressed: () => _act(NgmyHouseWorkersApi.respond(r['id'].toString(), false), 'Declined.'),
                                  style: OutlinedButton.styleFrom(visualDensity: VisualDensity.compact),
                                  child: const Text('Decline'),
                                ),
                              ],
                              if (status == 'accepted' && phone.isNotEmpty)
                                FilledButton.icon(
                                  onPressed: () => ngmyOpenWhatsApp(
                                    context,
                                    phone,
                                    'Hi ${r['clientName']}, this is ${widget.workerName} from NGMY House & Insurance. '
                                    'I accepted your work: ${r['details']}',
                                  ),
                                  icon: const Icon(Icons.chat_rounded, size: 16),
                                  label: const Text('WhatsApp client'),
                                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFF25D366), visualDensity: VisualDensity.compact),
                                ),
                              if (status == 'accepted')
                                OutlinedButton(
                                  onPressed: () async {
                                    final costs = await _askWorkCosts(context, laborFree: r['laborFree'] == true);
                                    if (costs == null) return;
                                    _act(
                                      NgmyHouseWorkersApi.done(r['id'].toString(), materialsCost: costs.materials, laborCost: costs.labor),
                                      'Marked as done. The client can now rate you.',
                                    );
                                  },
                                  style: OutlinedButton.styleFrom(visualDensity: VisualDensity.compact),
                                  child: const Text('Mark done'),
                                ),
                            ],
                          ),
                        ],
                      ),
                    );
                  }).toList(),
                )),
    );
  }
}

class _AdminWorkersSheet extends StatefulWidget {
  const _AdminWorkersSheet({required this.spin});
  final Animation<double> spin;

  @override
  State<_AdminWorkersSheet> createState() => _AdminWorkersSheetState();
}

class _AdminWorkersSheetState extends State<_AdminWorkersSheet> {
  List<Map<String, dynamic>> _rows = [];
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final res = await NgmyHouseWorkersApi.adminList();
    if (!mounted) return;
    setState(() {
      _loading = false;
      _error = res['ok'] == true ? null : (res['error'] ?? 'Could not load.').toString();
      _rows = _maps(res['workers']);
    });
  }

  Future<void> _decide(String email, String decision) async {
    final res = await NgmyHouseWorkersApi.adminDecide(email, decision);
    if (!mounted) return;
    if (res['ok'] != true) _snack(context, (res['error'] ?? 'Try again.').toString(), error: true);
    _load();
  }

  @override
  Widget build(BuildContext context) {
    final c = _HwColors(context);
    return _sheetFrame(
      context,
      title: 'Worker applications',
      icon: Icons.admin_panel_settings_rounded,
      child: _loading
          ? const Padding(padding: EdgeInsets.all(40), child: Center(child: CircularProgressIndicator()))
          : (_rows.isEmpty
              ? Padding(
                  padding: const EdgeInsets.all(30),
                  child: Text(_error ?? 'No worker applications yet.', textAlign: TextAlign.center, style: TextStyle(color: c.muted)),
                )
              : ListView(
                  shrinkWrap: true,
                  padding: const EdgeInsets.fromLTRB(14, 4, 14, 16),
                  children: _rows.map((w) {
                    final status = (w['status'] ?? '').toString();
                    final rating = (w['rating'] as num?)?.toDouble() ?? 0;
                    return Container(
                      margin: const EdgeInsets.only(bottom: 10),
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(color: c.tile, borderRadius: BorderRadius.circular(14), border: Border.all(color: c.line)),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          Row(
                            children: [
                              GestureDetector(
                                onTap: () => showNgmyAdminWorkerStats(context, email: (w['email'] ?? '').toString(), name: (w['name'] ?? '').toString(), photoUrl: (w['photoUrl'] ?? '').toString()),
                                child: NgmyRingAvatar(url: (w['photoUrl'] ?? '').toString(), name: (w['name'] ?? '').toString(), size: 46, spin: widget.spin),
                              ),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text((w['name'] ?? '').toString(), style: TextStyle(fontWeight: FontWeight.w900, color: c.ink)),
                                    Text(
                                      '${w['city'] ?? ''}${(w['city'] ?? '').toString().isEmpty ? '' : ', '}${w['state'] ?? ''} · ${w['phone'] ?? ''}',
                                      style: TextStyle(fontSize: 11, color: c.muted),
                                    ),
                                    Text((w['email'] ?? '').toString(), style: TextStyle(fontSize: 11, color: c.muted)),
                                  ],
                                ),
                              ),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                decoration: BoxDecoration(
                                  color: (status == 'approved' ? _kHwGreen : (status == 'pending' ? const Color(0xFFF59E0B) : const Color(0xFF94A3B8))).withOpacity(0.15),
                                  borderRadius: BorderRadius.circular(999),
                                ),
                                child: Text(
                                  status,
                                  style: TextStyle(
                                    fontSize: 10.5,
                                    fontWeight: FontWeight.w900,
                                    color: status == 'approved' ? _kHwGreen : (status == 'pending' ? const Color(0xFFF59E0B) : const Color(0xFF94A3B8)),
                                  ),
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 6),
                          Text(
                            ((w['skills'] as List?) ?? const []).join(', '),
                            style: TextStyle(fontSize: 11.5, color: c.ink.withOpacity(0.8)),
                          ),
                          const SizedBox(height: 4),
                          // Civic standing: what makes someone allowed to work.
                          Text(
                            '${w['hasRegistryId'] == true ? '✓' : '✗'} Registry ID · '
                            '${w['hasBio'] == true ? '✓' : '✗'} Bio page · '
                            'Missed ${w['missed'] ?? 0}/5 · Claims ${w['claims'] ?? 0}/3',
                            style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: c.muted),
                          ),
                          if (w['deactivated'] == true)
                            Padding(
                              padding: const EdgeInsets.only(top: 4),
                              child: Text(
                                'Paused: hidden from clients until their Civic Registry standing is good.',
                                style: TextStyle(fontSize: 11, fontWeight: FontWeight.w800, color: Colors.red.shade400),
                              ),
                            ),
                          if (rating > 0) ...[
                            const SizedBox(height: 4),
                            Row(children: [
                              NgmyStars(rating: rating, size: 13),
                              const SizedBox(width: 4),
                              Text('${w['ratingCount']} · ${w['jobsDone']} jobs', style: TextStyle(fontSize: 11, color: c.muted)),
                            ]),
                          ],
                          const SizedBox(height: 8),
                          Wrap(
                            spacing: 6,
                            runSpacing: 6,
                            children: [
                              if (status != 'approved')
                                FilledButton(
                                  onPressed: () => _decide(w['email'].toString(), 'approve'),
                                  style: FilledButton.styleFrom(backgroundColor: _kHwGreen, visualDensity: VisualDensity.compact),
                                  child: const Text('Approve'),
                                ),
                              if (status == 'pending')
                                OutlinedButton(
                                  onPressed: () => _decide(w['email'].toString(), 'reject'),
                                  style: OutlinedButton.styleFrom(visualDensity: VisualDensity.compact),
                                  child: const Text('Reject'),
                                ),
                              if (status == 'approved')
                                OutlinedButton(
                                  onPressed: () => _decide(w['email'].toString(), 'remove'),
                                  style: OutlinedButton.styleFrom(foregroundColor: Colors.red.shade400, visualDensity: VisualDensity.compact),
                                  child: const Text('Remove'),
                                ),
                              TextButton.icon(
                                onPressed: () => ngmyOpenWhatsApp(context, (w['phone'] ?? '').toString(), 'Hi ${w['name']}, this is NGMY about your worker application.'),
                                icon: const Icon(Icons.chat_rounded, size: 15),
                                label: const Text('WhatsApp'),
                                style: TextButton.styleFrom(foregroundColor: const Color(0xFF25D366), visualDensity: VisualDensity.compact),
                              ),
                            ],
                          ),
                        ],
                      ),
                    );
                  }).toList(),
                )),
    );
  }
}

