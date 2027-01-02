import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

import 'ngmy_civic_registrar_application.dart';
import 'ngmy_edge_invoke.dart';
import 'ngmy_civic_registry_members.dart';

const Duration _kCivicCloudTimeout = Duration(seconds: 20);

String ngmyCurrentAuthEmail() {
  try {
    return Supabase.instance.client.auth.currentUser?.email?.toLowerCase().trim() ?? '';
  } catch (_) {
    return '';
  }
}

/// Shared Edge invoke for Civic Registry (role-filtered server APIs).
Future<Map<String, dynamic>?> ngmyCivicInvoke(
  Map<String, dynamic> body, {
  bool preferDirect = false,
  bool fallbackOnTimeout = false,
  Duration? timeout,
}) async {
  return ngmyEdgeInvoke(
    body,
    timeout: timeout ?? _kCivicCloudTimeout,
    preferDirect: preferDirect,
    fallbackOnTimeout: fallbackOnTimeout,
  );
}

/// Tests only: answers the self-enrollment page's calls (catalog, enroll, self-update) without a server.
@visibleForTesting
Future<Map<String, dynamic>?> Function(Map<String, dynamic> body)? ngmyCivicInvokeAnonForTest;

/// Anonymous guest enroll (no JWT required).
Future<Map<String, dynamic>?> ngmyCivicInvokeAnon(Map<String, dynamic> body) async {
  final fake = ngmyCivicInvokeAnonForTest;
  if (fake != null) return fake(body);
  return ngmyEdgeInvoke(body, anonymous: true, timeout: _kCivicCloudTimeout);
}

String _civicCloudError(Map<String, dynamic>? data, String fallback) {
  if (data == null) return fallback;
  final err = (data['error'] ?? data['message'] ?? '').toString().trim();
  if (err.isNotEmpty) return err;
  return fallback;
}

Map<String, dynamic> _slimMemberForCloud(Map<String, dynamic> member) {
  final out = Map<String, dynamic>.from(member);
  out.remove('idPhoto');
  out.remove('idPhotoData');
  out.remove('idPhotoBase64');
  // Keep path only — never inline blobs.
  return out;
}

Future<({bool ok, String? pinSig, String? error})> ngmyCivicVerifyStatePin({
  required String email,
  required String state,
  required String pin,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicVerifyStatePin',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
    'pin': pin.trim(),
  });
  if (data == null) {
    return (ok: false, pinSig: null, error: 'Could not reach server. Check your connection and try again.');
  }
  if (data['ok'] == true) {
    return (ok: true, pinSig: (data['pinSig'] ?? '').toString(), error: null);
  }
  return (
    ok: false,
    pinSig: null,
    error: _civicCloudError(data, 'Incorrect PIN'),
  );
}

Future<({bool allowed, String? error, String? blocked})> ngmyCivicCheckAccess({
  required String email,
  String state = '',
  String memberEmail = '',
  String registryId = '',
  String fullName = '',
  String pinSig = '',
  String unlockAt = '',
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicCheckAccess',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
    if (memberEmail.trim().isNotEmpty) 'memberEmail': memberEmail.trim().toLowerCase(),
    if (registryId.trim().isNotEmpty) 'registryId': registryId.trim(),
    if (fullName.trim().isNotEmpty) 'fullName': fullName.trim(),
    if (pinSig.trim().isNotEmpty) 'pinSig': pinSig.trim(),
    if (unlockAt.trim().isNotEmpty) 'unlockAt': unlockAt.trim(),
  });
  if (data == null) return (allowed: true, error: null, blocked: null);
  if (data['ok'] == true && data['allowed'] == false) {
    return (
      allowed: false,
      error: _civicCloudError(data, 'You are blocked from Civic Registry.'),
      blocked: (data['blocked'] ?? '').toString(),
    );
  }
  return (allowed: true, error: null, blocked: null);
}

Future<({bool ok, String? memberEmail, String? registryId, String? error})> ngmyCivicGateMatchName({
  required String email,
  required String state,
  required String pinSig,
  required String fullName,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicGateMatchName',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
    'pinSig': pinSig,
    'fullName': fullName.trim(),
  });
  if (data == null) {
    return (
      ok: false,
      memberEmail: null,
      registryId: null,
      error: 'Could not reach server. Check your connection and try again.',
    );
  }
  if (data['ok'] == true) {
    return (
      ok: true,
      memberEmail: (data['memberEmail'] ?? '').toString(),
      registryId: (data['registryIdHint'] ?? data['registryId'] ?? '').toString(),
      error: null,
    );
  }
  return (ok: false, memberEmail: null, registryId: null, error: _civicCloudError(data, 'Name not found'));
}

Future<({bool ok, String? error, String? registryId})> ngmyCivicGateVerifyIdentity({
  required String email,
  required String state,
  required String pinSig,
  required String memberEmail,
  String dob = '',
  String registryId = '',
  String step = 'dob',
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicGateVerifyIdentity',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
    'pinSig': pinSig,
    'memberEmail': memberEmail.trim().toLowerCase(),
    'dob': dob,
    'registryId': registryId,
    'step': step,
  });
  if (data == null) {
    return (ok: false, error: 'Could not reach server. Check your connection and try again.', registryId: null);
  }
  if (data['ok'] == true) {
    return (
      ok: true,
      error: null,
      registryId: (data['registryId'] ?? registryId).toString(),
    );
  }
  return (ok: false, error: _civicCloudError(data, 'Verification failed'), registryId: null);
}

Future<Map<String, dynamic>?> ngmyCivicFetchRoster({
  required String email,
  String state = '',
  String pinSig = '',
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicFetchRoster',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
    if (pinSig.isNotEmpty) 'pinSig': pinSig,
  });
  if (data == null || data['ok'] != true) return null;
  if (data['networkEmpty'] == true || data['needsUnlock'] == true) return null;
  return data;
}

/// Live helps/missed for one state — same payload for registrar and members.
Future<({bool ok, List<Map<String, dynamic>> members, String? error})> ngmyCivicFetchRankings({
  required String email,
  required String state,
  String pinSig = '',
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicFetchRankings',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
    if (pinSig.trim().isNotEmpty) 'pinSig': pinSig.trim(),
  });
  if (data == null) {
    return (ok: false, members: const <Map<String, dynamic>>[], error: 'Could not reach live rankings.');
  }
  if (data['ok'] == true) {
    final raw = data['members'];
    final members = raw is List
        ? raw.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList()
        : <Map<String, dynamic>>[];
    return (ok: true, members: members, error: null);
  }
  return (
    ok: false,
    members: const <Map<String, dynamic>>[],
    error: _civicCloudError(data, 'Could not load live rankings.'),
  );
}

/// Privacy-safe nationwide counters computed once from the authoritative
/// server ledger. Every signed-in user receives the same numbers.
Future<Map<String, dynamic>?> ngmyCivicFetchNationwideStats() async {
  final data = await ngmyCivicInvoke({'action': 'civicNationwideStats'});
  if (data == null || data['ok'] != true) return null;
  return data;
}

/// Guest self-enrollment — cities/rooms and enrollment flag (no auth).
/// Pass [state] so Network only receives that state's cities (not the full US map).
Future<Map<String, dynamic>?> ngmyCivicFetchPublicCatalog({
  String state = '',
  String linkToken = '',
  int linkVersion = 0,
}) async {
  return ngmyCivicInvokeAnon({
    'action': 'civicPublicCatalog',
    if (state.trim().isNotEmpty) 'state': state.trim(),
    if (linkToken.trim().isNotEmpty) 'linkToken': linkToken.trim(),
    if (linkVersion > 0) 'k': linkVersion,
  });
}

Future<({bool ok, String url, String linkToken, int linkVersion, String? error})> ngmyCivicFetchEnrollmentLink({
  required String email,
  required String state,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicFetchEnrollmentLink',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
    'registrarToken': NgmyCivicRegistryMembers.registrarLinkToken(email),
  });
  if (data == null) {
    return (ok: false, url: '', linkToken: '', linkVersion: 0, error: 'Could not reach server.');
  }
  if (data['ok'] == true) {
    final version = int.tryParse('${data['linkVersion'] ?? data['version'] ?? ''}') ?? 1;
    return (
      ok: true,
      url: (data['url'] ?? '').toString(),
      linkToken: (data['linkToken'] ?? '').toString(),
      linkVersion: version,
      error: null,
    );
  }
  return (
    ok: false,
    url: '',
    linkToken: '',
    linkVersion: 0,
    error: _civicCloudError(data, 'Could not load enrollment link'),
  );
}

Future<({bool ok, String url, String linkToken, int linkVersion, String? error})> ngmyCivicRegenerateEnrollmentLink({
  required String email,
  required String state,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicRegenerateEnrollmentLink',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
  });
  if (data == null) {
    return (ok: false, url: '', linkToken: '', linkVersion: 0, error: 'Could not reach server.');
  }
  if (data['ok'] == true) {
    final version = int.tryParse('${data['linkVersion'] ?? data['version'] ?? ''}') ?? 1;
    return (
      ok: true,
      url: (data['url'] ?? '').toString(),
      linkToken: (data['linkToken'] ?? '').toString(),
      linkVersion: version,
      error: null,
    );
  }
  return (
    ok: false,
    url: '',
    linkToken: '',
    linkVersion: 0,
    error: _civicCloudError(data, 'Could not regenerate enrollment link'),
  );
}

/// Family details from the last [ngmyCivicUpsertMember]: the server's cleaned
/// relatives list (with ids of split-off households) and the new households it made.
List<Map<String, dynamic>> ngmyCivicLastUpsertRelatives = const [];
List<Map<String, dynamic>> ngmyCivicLastUpsertSpawned = const [];

/// Set when the server refused the family (e.g. a child already under two parents).
/// Callers must not fall back to a bulk roster save in that case.
String? ngmyCivicLastUpsertFamilyError;

/// Immediate single-member save to database (registrar / admin enroll).
Future<({bool ok, String? registryId, String? error})> ngmyCivicUpsertMember({
  required String email,
  required Map<String, dynamic> member,
  String state = '',
  /// Re-sending a member the server lost: the server skips deleted ones.
  bool heal = false,
}) async {
  final slim = _slimMemberForCloud(member);
  ngmyCivicLastUpsertRelatives = const [];
  ngmyCivicLastUpsertSpawned = const [];
  ngmyCivicLastUpsertFamilyError = null;
  Future<({bool ok, String? registryId, String? error})> once() async {
    final data = await ngmyCivicInvoke({
      'action': 'civicUpsertMember',
      'email': email.trim().toLowerCase(),
      'state': state.trim().isNotEmpty ? state.trim() : (slim['state'] ?? '').toString(),
      'member': slim,
      if (heal) 'heal': true,
    });
    if (data == null) {
      return (ok: false, registryId: null, error: 'Could not reach server.');
    }
    List<Map<String, dynamic>> maps(dynamic v) =>
        v is List ? v.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList() : <Map<String, dynamic>>[];
    if (data['ok'] == true) {
      ngmyCivicLastUpsertRelatives = maps(data['relatives']);
      ngmyCivicLastUpsertSpawned = maps(data['spawned']);
      return (
        ok: true,
        registryId: (data['registryId'] ?? slim['registryId'] ?? '').toString(),
        error: null,
      );
    }
    final err = _civicCloudError(data, 'Cloud save failed');
    if (err.contains('two families') || err.contains('two parents')) ngmyCivicLastUpsertFamilyError = err;
    return (ok: false, registryId: null, error: err);
  }

  var result = await once();
  if (!result.ok && ngmyCivicLastUpsertFamilyError == null) {
    // One retry after forced session refresh.
    try {
      await Supabase.instance.client.auth.refreshSession();
    } catch (_) {}
    result = await once();
  }
  return result;
}

Future<({bool ok, String? error})> ngmyCivicPersistRoster({
  required String email,
  required Map<String, dynamic> payload,
  String state = '',
  List<Map<String, dynamic>> rankingSnapshot = const [],
}) async {
  final membersRaw = payload['members'];
  final members = membersRaw is List
      ? membersRaw
          .whereType<Map>()
          .map((e) => _slimMemberForCloud(Map<String, dynamic>.from(e)))
          .toList()
      : <Map<String, dynamic>>[];
  final data = await ngmyCivicInvoke({
    'action': 'civicPersistRoster',
    'email': email.trim().toLowerCase(),
    'state': state.trim(),
    'members': members,
    'removed': payload['removed'] ?? const [],
    'deceased': payload['deceased'] ?? const [],
    if (rankingSnapshot.isNotEmpty) 'rankingSnapshot': rankingSnapshot,
  });
  if (data == null) {
    return (ok: false, error: 'Could not reach server.');
  }
  if (data['ok'] == true) return (ok: true, error: null);
  return (ok: false, error: _civicCloudError(data, 'Cloud save failed'));
}

Future<({bool ok, String? registryId, String? error, Map<String, dynamic>? duplicate})>
    ngmyCivicGuestEnroll(Map<String, dynamic> fields) async {
  Future<({bool ok, String? registryId, String? error, Map<String, dynamic>? duplicate})> once() async {
    final data = await ngmyCivicInvokeAnon({
      'action': 'civicGuestEnroll',
      ...fields,
    });
    if (data == null) {
      return (ok: false, registryId: null, error: 'Could not reach server', duplicate: null);
    }
    if (data['ok'] == true) {
      final rid = (data['registryId'] ?? '').toString().trim();
      if (rid.isEmpty) {
        return (
          ok: false,
          registryId: null,
          error: 'Enrollment did not return a Registry ID. Please try again.',
          duplicate: null,
        );
      }
      return (
        ok: true,
        registryId: rid,
        error: null,
        duplicate: null,
      );
    }
    Map<String, dynamic>? dup;
    final raw = data['duplicate'];
    if (raw is Map) dup = Map<String, dynamic>.from(raw);
    return (
      ok: false,
      registryId: null,
      error: _civicCloudError(data, 'Enrollment failed'),
      duplicate: dup,
    );
  }

  var result = await once();
  if (!result.ok && result.duplicate == null) {
    await Future<void>.delayed(const Duration(milliseconds: 600));
    result = await once();
  }
  return result;
}

/// Existing member self-update (family size by match, or profile fields via Registry ID).
/// Never creates a new Civic Registry enrollment.
Future<({bool ok, String? registryId, String? error, bool limitReached})> ngmyCivicGuestSelfUpdate(
  Map<String, dynamic> fields,
) async {
  final data = await ngmyCivicInvokeAnon({
    'action': 'civicGuestSelfUpdate',
    ...fields,
  });
  if (data == null) {
    return (ok: false, registryId: null, error: 'Could not reach server', limitReached: false);
  }
  if (data['ok'] == true) {
    return (
      ok: true,
      registryId: (data['registryId'] ?? '').toString().trim(),
      error: null,
      limitReached: false,
    );
  }
  return (
    ok: false,
    registryId: null,
    error: _civicCloudError(data, 'Update failed'),
    limitReached: data['limitReached'] == true,
  );
}

Future<({String global, Map<String, String> byState})> ngmyCivicFetchRegistryPins({
  required String email,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicFetchRegistryPins',
    'email': email.trim().toLowerCase(),
  });
  if (data == null || data['ok'] != true) {
    return (global: '', byState: <String, String>{});
  }
  final byState = <String, String>{};
  final raw = data['byState'];
  if (raw is Map) {
    raw.forEach((k, v) {
      final pin = v.toString().trim();
      if (k.toString().trim().isNotEmpty && pin.isNotEmpty) {
        byState[k.toString().trim()] = pin;
      }
    });
  }
  return (global: (data['global'] ?? '').toString().trim(), byState: byState);
}

Future<bool> ngmyCivicSaveRegistryPins({
  required String email,
  String state = '',
  String pin = '',
  String? globalPin,
  Map<String, String>? byState,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicSaveRegistryPins',
    'email': email.trim().toLowerCase(),
    if (state.trim().isNotEmpty) 'state': state.trim(),
    if (pin.trim().isNotEmpty) 'pin': pin.trim(),
    if (globalPin != null) 'globalPin': globalPin.trim(),
    if (byState != null && byState.isNotEmpty) 'byState': byState,
  });
  return data != null && data['ok'] == true;
}

class NgmyCivicRegistrarApplicationsFetch {
  const NgmyCivicRegistrarApplicationsFetch({
    this.applications = const [],
    this.isRegistrar = false,
    this.isAdmin = false,
    this.registrarState = '',
    this.authoritative = false,
    this.ok = false,
  });

  final List<Map<String, dynamic>> applications;
  final bool isRegistrar;
  final bool isAdmin;
  final String registrarState;
  /// True when edge returned admin/registrar full list — replace local, don't union.
  final bool authoritative;
  final bool ok;
}

/// Last civicFetchRegistrarApplications role for the signed-in email.
/// Lets every device skip Verify your membership without waiting on
/// masked application rows or a local registrar backup.
class NgmyCivicRegistrarSession {
  static String _email = '';
  static bool isRegistrar = false;
  static String registrarState = '';

  static void apply(String email, NgmyCivicRegistrarApplicationsFetch fetch) {
    _email = email.toLowerCase().trim();
    isRegistrar = fetch.isRegistrar || fetch.isAdmin;
    registrarState = fetch.registrarState.trim();
  }

  static bool isKnownRegistrar(String email) {
    final key = email.toLowerCase().trim();
    return key.isNotEmpty && key == _email && isRegistrar;
  }

  static void clear() {
    _email = '';
    isRegistrar = false;
    registrarState = '';
  }
}

Future<NgmyCivicRegistrarApplicationsFetch> ngmyCivicFetchRegistrarApplications({
  required String email,
}) async {
  final key = email.trim().toLowerCase();
  final data = await ngmyCivicInvoke({
    'action': 'civicFetchRegistrarApplications',
    'email': key,
  });
  if (data == null || data['ok'] != true || data['networkEmpty'] == true) {
    return const NgmyCivicRegistrarApplicationsFetch();
  }
  final view = (data['view'] ?? '').toString().toLowerCase().trim();
  final authoritative = view == 'admin' || view == 'registrar';
  final combined = NgmyCivicRegistrarApplication.combineNetworkAndOwn(
    network: data['applications'] is List ? data['applications'] as List : const [],
    own: data['myApplications'] is List ? data['myApplications'] as List : const [],
  );
  final fetch = NgmyCivicRegistrarApplicationsFetch(
    applications: combined,
    isRegistrar: data['isRegistrar'] == true,
    isAdmin: data['isAdmin'] == true,
    registrarState: (data['registrarState'] ?? '').toString(),
    authoritative: authoritative,
    ok: true,
  );
  if (key.isNotEmpty) NgmyCivicRegistrarSession.apply(key, fetch);
  return fetch;
}

Future<bool> ngmyCivicPersistRegistrarApplications({
  required String email,
  required List<Map<String, dynamic>> applications,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicPersistRegistrarApplications',
    'email': email.trim().toLowerCase(),
    'applications': applications,
  });
  return data != null && data['ok'] == true;
}

Future<bool> ngmyCivicDeleteRegistrarApplication({
  String? userEmail,
  String? id,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicDeleteRegistrarApplication',
    if ((userEmail ?? '').trim().isNotEmpty) 'userEmail': userEmail!.trim().toLowerCase(),
    if ((id ?? '').trim().isNotEmpty) 'id': id!.trim(),
  });
  return data != null && data['ok'] == true;
}

/// Approve / reject / revoke by application id so a masked reviewer copy
/// cannot grant the wrong person (or nobody).
Future<({bool ok, Map<String, dynamic>? application, String? error, bool capped, bool pendingRevoke})>
    ngmyCivicDecideRegistrarApplication({
  required String id,
  required String status,
}) async {
  final data = await ngmyCivicInvoke({
    'action': 'civicDecideRegistrarApplication',
    'id': id.trim(),
    'status': status.trim().toLowerCase(),
  });
  if (data == null) {
    return (ok: false, application: null, error: 'Could not reach server.', capped: false, pendingRevoke: false);
  }
  if (data['ok'] == true) {
    final raw = data['application'];
    return (
      ok: true,
      application: raw is Map ? Map<String, dynamic>.from(raw) : null,
      error: null,
      capped: false,
      pendingRevoke: data['pendingRevoke'] == true,
    );
  }
  final err = (data['error'] ?? data['message'] ?? '').toString().trim();
  return (
    ok: false,
    application: null,
    error: err.isEmpty ? 'Could not update this application.' : err,
    capped: data['capped'] == true,
    pendingRevoke: false,
  );
}
