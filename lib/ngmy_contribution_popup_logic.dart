import 'dart:convert';

import 'main.dart';
import 'ngmy_civic_registry_cloud.dart';
import 'ngmy_civic_registry_members.dart';
import 'ngmy_civic_registry_stats.dart';

// Who should get the contribution pop-up when the app opens: a member of a state that has a help (contribution) campaign going, inside the
// campaign's circle (everyone, a city or a room), who has not contributed to THIS campaign yet.

/// Every Civic Registry record that belongs to this app account, found every way the registry links them: the same email, the
/// registry number on the account, the "linked app email" set when the ID card was granted, or a granted ID card with the same phone.
/// (The pop-up used to know only the first two, so a member whose registry record has a different email than their login looked like
/// they had never given, while the registrar's list showed them as contributed.)
List<Map<String, dynamic>> ngmyRegistryRecordsForAccount(AppConfig config, UserData u) {
  final out = <Map<String, dynamic>>[];
  final seen = <String>{};
  void add(Map<String, dynamic>? m) {
    if (m == null) return;
    final id = '${NgmyCivicRegistryMembers.emailKey((m['email'] ?? '').toString())}0001${(m['registryId'] ?? '').toString().trim().toUpperCase()}';
    if (seen.add(id)) out.add(m);
  }
  final me = NgmyCivicRegistryMembers.emailKey(u.email);
  add(NgmyCivicRegistryMembers.findByEmail(config, u.email));
  if ((u.registryId ?? '').trim().isNotEmpty) add(NgmyCivicRegistryMembers.findByRegistryId(config, u.registryId!));
  try {
    add(NgmyCivicRegistryMembers.passportForAppUser(config, email: u.email, phone: u.phone));
  } catch (_) {}
  if (me.isNotEmpty) {
    for (final m in NgmyCivicRegistryMembers.listFrom(config)) {
      if (NgmyCivicRegistryMembers.emailKey((m['linkedAppEmail'] ?? '').toString()) == me) add(Map<String, dynamic>.from(m));
    }
  }
  return out;
}

/// What the registrar wrote on the member's own record when recording a contribution: campaign id -> total given.
/// It travels with the member list to every phone, so the member's phone knows even before the money records arrive.
double ngmyRecordStampedContribution(Map<String, dynamic> record, String campaignId) {
  final raw = record['contribCampaigns'];
  if (raw is! Map || campaignId.trim().isEmpty) return 0;
  final v = raw[campaignId.trim()];
  return v is num ? v.toDouble() : (double.tryParse('${v ?? ''}') ?? 0);
}

/// Writes "this member gave [total] to [campaignId]" onto the member's registry record (the registrar's phone does this when it
/// records a contribution; the list is then saved to the cloud as usual).
void ngmyStampMemberContribution(AppConfig config, {required String email, required String registryId, required String campaignId, required double total}) {
  if (campaignId.trim().isEmpty || total <= 0) return;
  final rec = NgmyCivicRegistryMembers.findByEmail(config, email) ?? (registryId.trim().isNotEmpty ? NgmyCivicRegistryMembers.findByRegistryId(config, registryId) : null);
  if (rec == null) return;
  final stamps = <String, dynamic>{...(rec['contribCampaigns'] is Map ? Map<String, dynamic>.from(rec['contribCampaigns'] as Map) : const <String, dynamic>{})};
  stamps[campaignId.trim()] = total;
  NgmyCivicRegistryMembers.upsert(config, {...rec, 'contribCampaigns': stamps});
}

/// The state a member belongs to: the Civic Registry state when they are enrolled, else the state of the account.
String ngmyMemberStateForContribution(AppConfig config, UserData u) {
  final recs = ngmyRegistryRecordsForAccount(config, u);
  final registry = recs.isEmpty ? null : recs.first;
  final s = (registry?['state'] ?? '').toString().trim();
  return s.isNotEmpty ? s : u.state.trim();
}

/// Is [u] inside the circle the campaign of [state] asks (all members, one city, or one room)?
bool ngmyMemberInHelpScope(AppConfig config, UserData u, String state) {
  if (!config.helpActiveFor(state)) return false;
  final type = config.helpScopeTypeFor(state);
  final value = config.helpScopeValueFor(state).trim();
  if (type != 'city' && type != 'room') return true;
  if (value.isEmpty) return false;
  final recs = ngmyRegistryRecordsForAccount(config, u);
  final registry = recs.isEmpty ? null : recs.first;
  final city = ((registry?['city'] ?? u.city) ?? '').toString().trim();
  final room = ((registry?['room'] ?? u.room) ?? '').toString().trim();
  return (type == 'city' ? city : room).toLowerCase() == value.toLowerCase();
}

String _campaignIdFor(AppConfig config, String state) {
  final stored = config.helpCampaignIdFor(state).trim();
  if (stored.isNotEmpty) return stored;
  return '${config.helpPurposeFor(state)}|${config.helpScopeTypeFor(state)}|${config.helpScopeValueFor(state)}|$state';
}

/// The number of the contribution campaign going now in [state] (the same one the registrar writes on each contribution).
String ngmyContributionCampaignKey(AppConfig config, String state) => _campaignIdFor(config, state);

/// What the server knows about the signed-in member's own contributions: the money records the registrar wrote for them
/// (each one turned into a record under the member's own login, since the server already checked it is theirs) and the
/// registrar's marks on their registry record (campaign number -> amount).
///
/// The member's phone cannot read these by itself: the database lets a member read only money records written under
/// their own login, and the registrar's member list (where the mark is written) is never sent to a member's phone.
/// That is why a member the registrar marked as contributed kept getting the "please contribute" pop-up.
class NgmyMyContributions {
  const NgmyMyContributions({this.records = const [], this.marks = const {}});
  final List<AppTransaction> records;
  final Map<String, double> marks;
}

/// Reads the server's answer (civicHelperGifts, op "mine"). Null when it is not an answer to that question (no
/// connection, or a server that does not know it yet): then the phone goes on with what it can see itself.
NgmyMyContributions? ngmyMyContributionsFromServer(Map<String, dynamic>? data, String loginEmail) {
  if (data == null || data['ok'] != true || data['items'] is! List) return null;
  final login = NgmyCivicRegistryMembers.emailKey(loginEmail);
  if (login.isEmpty) return null;
  final records = <AppTransaction>[];
  for (final raw in data['items'] as List) {
    if (raw is! Map) continue;
    final id = (raw['id'] ?? '').toString().trim();
    final amount = raw['amount'] is num ? (raw['amount'] as num).toDouble() : (double.tryParse('${raw['amount'] ?? ''}') ?? 0);
    if (id.isEmpty || amount <= 0) continue;
    final campaignId = (raw['campaignId'] ?? '').toString().trim();
    final state = (raw['state'] ?? '').toString().trim();
    records.add(AppTransaction(
      id: id,
      userEmail: login,
      amount: amount,
      type: TransactionType.contribution,
      method: PaymentMethod.system,
      status: TransactionStatus.approved,
      // No readable date: only the campaign number can tie it to the campaign going now.
      timestamp: DateTime.tryParse((raw['timestamp'] ?? '').toString()) ?? DateTime.fromMillisecondsSinceEpoch(0),
      sourceDetails: jsonEncode({
        if (campaignId.isNotEmpty) 'campaignId': campaignId,
        if (state.isNotEmpty) 'state': state,
      }),
    ));
  }
  final marks = <String, double>{};
  final rawMarks = data['marks'];
  if (rawMarks is Map) {
    rawMarks.forEach((k, v) {
      final key = k.toString().trim();
      final amount = v is num ? v.toDouble() : (double.tryParse('$v') ?? 0);
      if (key.isNotEmpty && amount > 0) marks[key] = amount;
    });
  }
  return NgmyMyContributions(records: records, marks: marks);
}

/// Asks the server for the signed-in member's own contributions (see [NgmyMyContributions]).
Future<NgmyMyContributions?> ngmyFetchMyContributions(String loginEmail) async {
  try {
    final data = await ngmyCivicInvoke({'action': 'civicHelperGifts', 'op': 'mine'});
    return ngmyMyContributionsFromServer(data, loginEmail);
  } catch (_) {
    return null;
  }
}

/// What a member gets when the app opens while a contribution is going.
enum NgmyContributionPopup {
  /// Nothing: they have contributed and already had their thank-you for this campaign.
  none,

  /// The "please contribute" pop-up.
  ask,

  /// The one thank-you ("Hongera!") for this campaign.
  thanks,
}

/// The thank-you for this campaign was already shown on this phone. ([saved] is the campaign number; older versions saved
/// "campaign number + half day", from when the thank-you came twice a day.)
bool ngmyContributionThanksAlreadyShown(String saved, String campaignKey) {
  final s = saved.trim(), key = campaignKey.trim();
  if (s.isEmpty || key.isEmpty) return false;
  return s == key || s.startsWith('$key\u0001');
}

/// Decides the pop-up. A member has contributed to the campaign going now when any of these says so: a money record the
/// registrar wrote for them ([all], including what the server found in [fromServer]), the registrar's mark on their
/// registry record (on this phone's copy, or from the server), or this phone already knew it ([rememberedDone] is
/// "campaign number + amount"). Then they get ONE thank-you for this campaign and after that no contribution pop-up at
/// all ([rememberedThanks]). Somebody who has not contributed gets the ask.
({NgmyContributionPopup popup, double total, String campaignKey}) ngmyDecideContributionPopup(
  AppConfig config,
  UserData u,
  Iterable<AppTransaction> all,
  String state, {
  NgmyMyContributions? fromServer,
  String rememberedDone = '',
  String rememberedThanks = '',
}) {
  final campaignKey = ngmyContributionCampaignKey(config, state).trim();
  final records = <AppTransaction>[...all, ...?fromServer?.records];
  var total = ngmyMemberCampaignTotal(config, u, records, state);
  var contributed = total > 0 || ngmyMemberContributedToCampaign(config, u, records, state);
  void mark(double amount) {
    if (amount <= 0) return;
    contributed = true;
    if (amount > total) total = amount;
  }

  for (final rec in ngmyRegistryRecordsForAccount(config, u)) {
    mark(ngmyRecordStampedContribution(rec, campaignKey));
  }
  mark(fromServer?.marks[campaignKey] ?? 0);
  final remembered = rememberedDone.split('\u0001');
  if (remembered.length >= 2 && campaignKey.isNotEmpty && remembered[0] == campaignKey) {
    contributed = true;
    final before = double.tryParse(remembered[1]) ?? 0;
    if (before > total) total = before;
  }
  if (!contributed) return (popup: NgmyContributionPopup.ask, total: 0, campaignKey: campaignKey);
  if (ngmyContributionThanksAlreadyShown(rememberedThanks, campaignKey)) {
    return (popup: NgmyContributionPopup.none, total: total, campaignKey: campaignKey);
  }
  return (popup: NgmyContributionPopup.thanks, total: total, campaignKey: campaignKey);
}

/// Has [u] an approved contribution to the campaign that is going now in [state] (a contribution to an earlier campaign does not count)?
bool ngmyMemberContributedToCampaign(AppConfig config, UserData u, Iterable<AppTransaction> all, String state) =>
    ngmyMemberCampaignContributions(config, u, all, state).isNotEmpty;

/// How much [u] has given to the campaign that is going now in [state] (0 when nothing).
double ngmyMemberCampaignTotal(AppConfig config, UserData u, Iterable<AppTransaction> all, String state) =>
    ngmyMemberCampaignContributions(config, u, all, state).fold<double>(0, (a, t) => a + (t.amount > 0 ? t.amount : 0));

/// The approved contributions of [u] to the campaign going now in [state], each record once. The member is recognised the same way the registrar's
/// own report does it: by the email of the record, the member email written inside it, or the registry number.
List<AppTransaction> ngmyMemberCampaignContributions(AppConfig config, UserData u, Iterable<AppTransaction> all, String state) {
  final found = <String, AppTransaction>{};
  final campaignId = _campaignIdFor(config, state).trim();
  final startedAt = DateTime.tryParse(config.helpCampaignStartedAtFor(state).trim());
  final emailKey = NgmyCivicRegistryMembers.emailKey(u.email);
  final recs = ngmyRegistryRecordsForAccount(config, u);
  final rids = <String>{
    (u.registryId ?? '').trim().toUpperCase(),
    for (final r in recs) (r['registryId'] ?? '').toString().trim().toUpperCase(),
  }..remove('');
  final emails = <String>{
    if (emailKey.isNotEmpty) emailKey,
    for (final r in recs) NgmyCivicRegistryMembers.emailKey((r['email'] ?? '').toString()),
    for (final r in recs) NgmyCivicRegistryMembers.emailKey((r['linkedAppEmail'] ?? '').toString()),
  }..remove('');
  final deleted = config.civicDeletedContributionIds.map((e) => e.trim()).where((e) => e.isNotEmpty).toSet();
  for (final t in all) {
    if (t.type != TransactionType.contribution || t.status != TransactionStatus.approved) continue;
    if (deleted.contains(t.id)) continue;
    Map<String, dynamic> meta = const {};
    final raw = t.sourceDetails?.trim() ?? '';
    if (raw.isNotEmpty) {
      try {
        final d = jsonDecode(raw);
        if (d is Map) meta = Map<String, dynamic>.from(d);
      } catch (_) {}
    }
    final metaEmail = NgmyCivicRegistryMembers.emailKey((meta['memberEmail'] ?? '').toString());
    final metaAppEmail = NgmyCivicRegistryMembers.emailKey((meta['appEmail'] ?? '').toString());
    final mine = emails.contains(NgmyCivicRegistryMembers.emailKey(t.userEmail)) ||
        (metaEmail.isNotEmpty && emails.contains(metaEmail)) ||
        // The registrar wrote this member's app login into the record.
        (metaAppEmail.isNotEmpty && metaAppEmail == emailKey) ||
        rids.contains((meta['registryId'] ?? '').toString().trim().toUpperCase()) ||
        rids.any((rid) => t.id.toUpperCase().contains(rid)) ||
        emails.any((e) => t.id.toLowerCase().startsWith('contrib_${e}_'));
    if (!mine) continue;
    final cid = (meta['campaignId'] ?? '').toString().trim();
    final receiptState = (meta['state'] ?? '').toString().trim();
    if (receiptState.isNotEmpty && !NgmyCivicRegistryStats.statesMatch(receiptState, state)) continue;
    // The same rule the registrar's list uses: the campaign number is the one going now, or the gift was recorded after this campaign began
    // (a registrar phone that had not yet received the newest campaign number must not make the member look like a non-giver).
    if (campaignId.isNotEmpty && cid == campaignId) {
      found[t.id] = t;
    } else if (startedAt != null && !t.timestamp.isBefore(startedAt)) {
      found[t.id] = t;
    }
  }
  return found.values.toList();
}

/// Today as a key, for "once a day".
String ngmyTodayKey([DateTime? now]) {
  final d = (now ?? DateTime.now()).toLocal();
  return '${d.year}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';
}
