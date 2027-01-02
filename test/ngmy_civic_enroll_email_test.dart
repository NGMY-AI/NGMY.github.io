// Civic Registry self-enrollment: the optional Email field between Phone number and Gender.
// Empty is fine; when typed it must look like an email; it is sent with the record (contactEmail) and shown
// to the registrar and admin. Records without an email keep working.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/ngmy_civic_contact_email.dart';
import 'package:ngmy/ngmy_civic_enroll_guest.dart';
import 'package:ngmy/ngmy_civic_registry_cloud.dart';
import 'package:ngmy/ngmy_civic_registry_members.dart';
import 'package:shared_preferences/shared_preferences.dart';

Finder _field(String label) => find.widgetWithText(TextField, label);

void main() {
  group('the email check', () {
    test('optional: empty is fine, a typed one must look like an email, and it is kept in lower case', () {
      expect(ngmyCivicContactEmailFromInput(''), '');
      expect(ngmyCivicContactEmailFromInput('   '), '');
      expect(ngmyCivicContactEmailFromInput(' Jane.Doe@Example.COM '), 'jane.doe@example.com');
      expect(ngmyCivicContactEmailFromInput('a.b+c@mail.example.co.tz'), 'a.b+c@mail.example.co.tz');
      for (final bad in [
        'jane',
        'jane@',
        '@example.com',
        'jane@example',
        'jane doe@example.com',
        'jane@@example.com',
        'jane@example..com',
        'jane@.com',
        'jane@example.com.',
      ]) {
        expect(ngmyCivicContactEmailFromInput(bad), isNull, reason: bad);
      }
    });

    test('what the registrar and admin see as the email', () {
      // A record from before (no email given): the record email shows exactly as before.
      expect(ngmyCivicEmailRowsForRecord({'email': 'app@example.com'}, 'app@example.com'), [('Email Address', 'app@example.com')]);
      expect(ngmyCivicEmailRowsForRecord(null, ''), [('Email Address', 'N/A')]);
      // Self-enrolled with an email: the typed email, not the internal guest address.
      expect(
        ngmyCivicEmailRowsForRecord(
          {'email': 'civic.4045551234@guest.ngmy', 'contactEmail': 'jane@example.com'},
          'civic.4045551234@guest.ngmy',
        ),
        [('Email Address', 'jane@example.com')],
      );
      // A different, real app account email shows on a second line.
      expect(
        ngmyCivicEmailRowsForRecord({'contactEmail': 'home@example.com'}, 'app@example.com'),
        [('Email Address', 'home@example.com'), ('App Account Email', 'app@example.com')],
      );
    });

    test('the email stays on the record when the registry merges or edits it', () {
      final config = _Config();
      NgmyCivicRegistryMembers.upsert(config, {
        'email': 'civic.4045551234@guest.ngmy',
        'fullName': 'Jane Doe',
        'registryId': 'GA123456',
        'state': 'Georgia',
        'phone': '4045551234',
        kNgmyCivicContactEmailKey: 'jane@example.com',
      });
      // A registrar edit that does not mention the email keeps it.
      NgmyCivicRegistryMembers.upsert(config, {
        'email': 'civic.4045551234@guest.ngmy',
        'registryId': 'GA123456',
        'homeAddress': '12 New Street',
        'state': 'Georgia',
      });
      final row = NgmyCivicRegistryMembers.findByRegistryId(config, 'GA123456')!;
      expect(row['homeAddress'], '12 New Street');
      expect(ngmyCivicContactEmailOf(row), 'jane@example.com');
      // Old records have no email and still read fine.
      expect(ngmyCivicContactEmailOf({'email': 'x@example.com'}), '');
    });
  });

  group('self-enrollment page', () {
    late List<Map<String, dynamic>> calls;

    setUp(() {
      SharedPreferences.setMockInitialValues({});
      calls = [];
      ngmyCivicInvokeAnonForTest = (body) async {
        calls.add(Map<String, dynamic>.from(body));
        switch (body['action']) {
          case 'civicPublicCatalog':
            return {'ok': true, 'civicSelfEnrollmentEnabled': true};
          case 'civicGuestEnroll':
            return {'ok': true, 'registryId': 'GA123456', 'email': 'civic.4045551234@guest.ngmy'};
        }
        return {'ok': false, 'error': 'unexpected ${body['action']}'};
      };
    });
    tearDown(() => ngmyCivicInvokeAnonForTest = null);

    Future<void> openPage(WidgetTester tester) async {
      tester.view.physicalSize = const Size(900, 2600);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.reset);
      await tester.pumpWidget(const MaterialApp(home: NgmyGuestCivicEnrollScreen()));
      await tester.pump(const Duration(milliseconds: 200));
      await tester.pump(const Duration(milliseconds: 200));
    }

    Future<void> fillRequired(WidgetTester tester) async {
      await tester.enterText(_field('Jina kamili'), 'Jane Doe');
      await tester.enterText(_field('Anwani ya nyumbani'), '12 Main Street');
      await tester.enterText(_field('Nambari ya simu'), '4045551234');
      await tester.enterText(_field('Jumla (idadi) *'), '1');
      await tester.enterText(_field('Wanaume (M) *'), '0');
      await tester.enterText(_field('Wanawake (F) *'), '1');
      await tester.pump();
    }

    Future<void> submit(WidgetTester tester) async {
      final button = find.text('Kamilisha usajili');
      await tester.ensureVisible(button);
      await tester.pump();
      await tester.tap(button);
      for (var i = 0; i < 6; i++) {
        await tester.pump(const Duration(milliseconds: 250));
      }
    }

    Future<void> closePage(WidgetTester tester) async {
      await tester.pumpWidget(const SizedBox());
      await tester.pump(const Duration(seconds: 1));
    }

    List<Map<String, dynamic>> enrollCalls() => [for (final c in calls) if (c['action'] == 'civicGuestEnroll') c];

    testWidgets('the Email field sits between Phone number and Gender', (tester) async {
      await openPage(tester);
      final email = find.byKey(const ValueKey('civic_enroll_email'));
      expect(email, findsOneWidget);
      expect(find.text(kNgmyCivicEnrollEmailLabel), findsOneWidget);
      final phoneY = tester.getTopLeft(_field('Nambari ya simu')).dy;
      final emailY = tester.getTopLeft(email).dy;
      final genderY = tester.getTopLeft(find.text('Jinsia yako / Your gender')).dy;
      expect(phoneY < emailY, isTrue, reason: 'Email comes after Phone number');
      expect(emailY < genderY, isTrue, reason: 'Email comes before Gender');
      await closePage(tester);
    });

    testWidgets('the form sends fine with the Email left empty, and sends no email', (tester) async {
      await openPage(tester);
      await fillRequired(tester);
      await submit(tester);
      expect(enrollCalls(), hasLength(1));
      expect(enrollCalls().single.containsKey(kNgmyCivicContactEmailKey), isFalse);
      expect(find.text('Umesajiliwa'), findsOneWidget);
      await closePage(tester);
    });

    testWidgets('a typed email that is not an email stops the form; a good one is sent with the record',
        (tester) async {
      await openPage(tester);
      await fillRequired(tester);
      await tester.enterText(find.byKey(const ValueKey('civic_enroll_email')), 'jane.doe@example');
      await submit(tester);
      expect(enrollCalls(), isEmpty, reason: 'nothing is sent with a bad email');
      expect(find.text(kNgmyCivicEnrollEmailInvalidMessage), findsOneWidget);
      await tester.tap(find.text('Sawa'));
      for (var i = 0; i < 4; i++) {
        await tester.pump(const Duration(milliseconds: 250));
      }
      expect(find.text(kNgmyCivicEnrollEmailInvalidMessage), findsNothing, reason: 'the notice closes');

      await tester.enterText(find.byKey(const ValueKey('civic_enroll_email')), ' Jane.Doe@Example.com ');
      await submit(tester);
      expect(enrollCalls(), hasLength(1));
      final sent = enrollCalls().single;
      expect(sent[kNgmyCivicContactEmailKey], 'jane.doe@example.com');
      expect(sent['phone'], '4045551234');
      expect(find.text('Umesajiliwa'), findsOneWidget);
      await closePage(tester);
    });
  });
}

/// The two config fields the registry member list reads and writes.
class _Config {
  List<Map<String, dynamic>> civicRegistryMembers = [];
  List<Map<String, dynamic>> civicRegistryRemoved = [];
  List<Map<String, dynamic>> civicRegistryDeceased = [];
}
