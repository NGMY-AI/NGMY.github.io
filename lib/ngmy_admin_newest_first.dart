/// Admin Dashboard lists: the newest person at the very top, the second newest
/// next, and so on down to the oldest at the bottom.
///
/// People with no date go to the bottom. Among themselves (and when two dates
/// are the same) they keep a stable order: by [tieKey] when one is given, and
/// otherwise in the order they came in. Dart's own `List.sort` is not stable,
/// so the list could shuffle on every refresh without this.
List<T> ngmyNewestFirst<T>(
  Iterable<T> items,
  DateTime? Function(T item) dateOf, {
  String Function(T item)? tieKey,
}) {
  final rows = <({int index, T item, DateTime? at, String tie})>[];
  var i = 0;
  for (final item in items) {
    rows.add((index: i++, item: item, at: dateOf(item), tie: tieKey == null ? '' : tieKey(item)));
  }
  rows.sort((a, b) {
    final x = a.at, y = b.at;
    if (x != null && y != null) {
      final c = y.compareTo(x);
      if (c != 0) return c;
    } else if (x != null) {
      return -1;
    } else if (y != null) {
      return 1;
    }
    final t = a.tie.compareTo(b.tie);
    if (t != 0) return t;
    return a.index.compareTo(b.index);
  });
  return [for (final r in rows) r.item];
}

/// When a Civic Registry member joined: the enrollment time saved on their
/// registry record (`enrolledAt`; `createdAt` on any record written without it).
/// The last-edit time (`updatedAt`) is not a join date, so it is never used.
DateTime? ngmyCivicMemberJoinedAt(Map<String, dynamic> member) {
  for (final key in const ['enrolledAt', 'createdAt']) {
    final raw = (member[key] ?? '').toString().trim();
    if (raw.isEmpty) continue;
    final at = DateTime.tryParse(raw);
    if (at != null) return at;
  }
  return null;
}

/// Civic Registry records, newest member first. Records with no join date go
/// to the bottom, by name and then Registry ID, so their order never shuffles.
List<Map<String, dynamic>> ngmyCivicMembersNewestFirst(Iterable<Map<String, dynamic>> members) {
  return ngmyNewestFirst<Map<String, dynamic>>(
    members,
    ngmyCivicMemberJoinedAt,
    tieKey: (m) => '${(m['fullName'] ?? '').toString().trim().toLowerCase()}'
        '\u0000${(m['registryId'] ?? '').toString().trim().toUpperCase()}',
  );
}
