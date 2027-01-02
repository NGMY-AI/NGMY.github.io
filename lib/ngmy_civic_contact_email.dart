/// The optional email a person gives on the Civic Registry self-enrollment page.
///
/// It is saved on their registry record as [kNgmyCivicContactEmailKey] and synced with the rest of the record.
/// The record's own `email` stays as it was: for self-enrolled people it is an internal
/// `civic.<phone>@guest.ngmy` address the registry uses as the record's key, so typing an email never links
/// the record to an app account or merges it with one. Records saved before this field existed have no
/// [kNgmyCivicContactEmailKey] and keep working exactly as before.
library;

const String kNgmyCivicContactEmailKey = 'contactEmail';

/// Self-enrollment page: the label of the field (between Phone number and Gender) and the note shown when what
/// was typed is not an email. The field may be left empty.
const String kNgmyCivicEnrollEmailLabel = 'Barua pepe / Email (si lazima / optional)';
const String kNgmyCivicEnrollEmailInvalidMessage =
    'Barua pepe si sahihi, mfano jina@mfano.com, au iache wazi.\n'
    'The email does not look right (for example name@example.com). You can also leave it empty.';

final RegExp _kEmailShape = RegExp(r'^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$');

/// True when [raw] looks like an email address: something before one @, and a dot in the part after it
/// (name@example.com).
bool ngmyCivicEmailLooksValid(String raw) {
  final s = raw.trim();
  if (s.isEmpty || s.length > 254) return false;
  return _kEmailShape.hasMatch(s);
}

/// What to send with the form: '' when the field was left empty (the email is optional), the email in lower
/// case when it looks right, or null when something was typed that is not an email.
String? ngmyCivicContactEmailFromInput(String raw) {
  final s = raw.trim();
  if (s.isEmpty) return '';
  if (!ngmyCivicEmailLooksValid(s)) return null;
  return s.toLowerCase();
}

/// The email the member gave on their registry record, or '' when there is none.
String ngmyCivicContactEmailOf(Map<String, dynamic>? member) {
  if (member == null) return '';
  final s = (member[kNgmyCivicContactEmailKey] ?? '').toString().trim().toLowerCase();
  return ngmyCivicEmailLooksValid(s) ? s : '';
}

/// The internal address the registry gives a self-enrolled person as the key of their record.
bool ngmyCivicIsGuestRecordEmail(String email) => email.trim().toLowerCase().endsWith('@guest.ngmy');

/// The email rows a registrar or admin sees for a registry record, as (label, value). The email the member
/// gave comes first. Without one, the record's own email shows exactly as before ('N/A' when empty). When the
/// record's own email is a real app account address that differs, it shows on a second line.
List<(String, String)> ngmyCivicEmailRowsForRecord(Map<String, dynamic>? member, String recordEmail) {
  final contact = ngmyCivicContactEmailOf(member);
  final own = recordEmail.trim();
  if (contact.isEmpty) return [('Email Address', own.isEmpty ? 'N/A' : own)];
  return [
    ('Email Address', contact),
    if (own.isNotEmpty && own != 'N/A' && !ngmyCivicIsGuestRecordEmail(own) && own.toLowerCase() != contact)
      ('App Account Email', own),
  ];
}
