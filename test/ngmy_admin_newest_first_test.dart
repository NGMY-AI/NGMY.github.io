// Admin Dashboard → Users: the Accounts list and the Civic Registry list show the newest person at the very top,
// the second newest next, down to the oldest at the bottom. People with no date go to the bottom in a stable
// order, and the search keeps the order.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ngmy/main.dart';
import 'package:ngmy/ngmy_admin_newest_first.dart';
import 'package:ngmy/ngmy_civic_helper_gift_admin_popup.dart';
import 'package:ngmy/ngmy_cloud_policy.dart';
import 'package:shared_preferences/shared_preferences.dart';

UserData _account(String name, {DateTime? signedUp}) =>
    UserData(email: '${name.toLowerCase().replaceAll(' ', '.')}@example.com', username: name, createdAt: signedUp);

Map<String, dynamic> _member(String name, String registryId, {String? enrolledAt, String? updatedAt}) => {
      'email': '${name.toLowerCase().replaceAll(' ', '.')}@example.com',
      'fullName': name,
      'registryId': registryId,
      'state': 'Georgia',
      'enrolledAt': ?enrolledAt,
      'updatedAt': ?updatedAt,
    };

List<String> _names(Iterable<UserData> users) => [for (final u in users) u.username];

void main() {
  group('the newest-first order', () {
    test('newest at the top, oldest at the bottom, no date below everyone in a stable order', () {
      final items = [
        ('c', DateTime.utc(2026, 3, 1)),
        ('x', null),
        ('a', DateTime.utc(2026, 12, 30)),
        ('w', null),
        ('b', DateTime.utc(2026, 7, 4)),
      ];
      final sorted = ngmyNewestFirst(items, (e) => e.$2);
      expect([for (final e in sorted) e.$1], ['a', 'b', 'c', 'x', 'w'], reason: 'undated keep the order they came in');
      final byTie = ngmyNewestFirst(items, (e) => e.$2, tieKey: (e) => e.$1);
      expect([for (final e in byTie) e.$1], ['a', 'b', 'c', 'w', 'x'], reason: 'undated by the tie key when given');
    });

    test('the same date, or no date, keeps the order people came in (Dart sort alone is not stable)', () {
      final items = [for (var i = 0; i < 200; i++) (i, i.isEven ? null : DateTime.utc(2026, 1, 1 + (i % 7)))];
      final sorted = ngmyNewestFirst(items, (e) => e.$2);
      for (var k = 0; k + 1 < sorted.length; k++) {
        final a = sorted[k].$2, b = sorted[k + 1].$2;
        if (a == null) {
          expect(b, isNull, reason: 'no date only at the bottom');
        } else if (b != null) {
          expect(a.isBefore(b), isFalse, reason: 'newest first');
          if (a == b) expect(sorted[k].$1 < sorted[k + 1].$1, isTrue, reason: 'same date: order kept');
        }
      }
      final undated = [for (final e in sorted) if (e.$2 == null) e.$1];
      expect(undated, [for (var i = 0; i < 200; i += 2) i]);
    });

    test('a member joined date is the enrollment time, never the last edit time', () {
      expect(ngmyCivicMemberJoinedAt({'enrolledAt': '2026-05-01T10:00:00Z', 'updatedAt': '2026-12-31T10:00:00Z'}),
          DateTime.utc(2026, 5, 1, 10));
      expect(ngmyCivicMemberJoinedAt({'createdAt': '2026-04-01T00:00:00Z'}), DateTime.utc(2026, 4, 1));
      expect(ngmyCivicMemberJoinedAt({'updatedAt': '2026-12-31T10:00:00Z'}), isNull);
      expect(ngmyCivicMemberJoinedAt({'enrolledAt': 'not a date'}), isNull);
    });
  });

  group('Admin Dashboard lists', () {
    test('Accounts: newest sign-up first; accounts with no sign-up time at the bottom by name', () {
      final users = [
        _account('Old', signedUp: DateTime.utc(2025, 1, 5)),
        _account('Zed'),
        _account('Newest', signedUp: DateTime.utc(2027, 1, 1, 9)),
        _account('Amy'),
        _account('Middle', signedUp: DateTime.utc(2026, 6, 15)),
      ];
      expect(_names(ngmyAdminAccountsNewestFirst(users)), ['Newest', 'Middle', 'Old', 'Amy', 'Zed']);
    });

    test('Civic Registry: by when the member joined the registry, not by the account sign-up', () {
      final config = AppConfig()
        ..civicRegistryMembers = [
          _member('Early Member', 'GA100001', enrolledAt: '2025-02-01T00:00:00Z', updatedAt: '2027-01-01T00:00:00Z'),
          _member('No Date Zoe', 'GA100009'),
          _member('Latest Member', 'GA100003', enrolledAt: '2026-12-31T18:00:00Z'),
          _member('No Date Abe', 'GA100008'),
          _member('Second Member', 'GA100002', enrolledAt: '2026-08-10T00:00:00Z'),
        ];
      // The earliest registry member has the newest account: the registry list must not use the account time.
      final accounts = [_account('Early Member', signedUp: DateTime.utc(2027, 1, 2))];
      final list = ngmyAdminCivicMembersNewestFirst(config, accounts);
      expect([for (final u in list) u.fullName],
          ['Latest Member', 'Second Member', 'Early Member', 'No Date Abe', 'No Date Zoe']);
    });

    test('an account row from the admin list (named columns only) reads fully, sign-up time included', () {
      // The columns the server and the relay read for the admin list: no civicRegistryStateSwitchesUsed and
      // no clockInMissCount. Reading such a row used to throw, and the account fell back to a bare copy with
      // no sign-up time, so the Accounts list could never be newest first.
      final row = <String, dynamic>{
        'email': 'new@example.com',
        'username': 'New',
        'phone': '4045550000',
        'isAdmin': false,
        'status': 'verified',
        'forceLogout': false,
        'accountBalance': 12.5,
        'totalProfit': 0,
        'canSellOnStore': null,
        'freeTrialActive': false,
        'freeTrialDailyAmount': 0,
        'profilePicturePath': null,
        'referredByCode': null,
        'referralCount': 0,
        'points': 0,
        'mediaBio': null,
        'isEnrolledInRegistry': false,
        'fullName': null,
        'state': 'Georgia',
        'isAuthorizedRegistrar': false,
        'isApprovedWorker': false,
        'isApprovedHelper': false,
        'created_at': '2027-01-01T12:00:00+00:00',
      };
      final u = UserData.fromJson(ngmyAdminListUserRowForRead(row));
      expect(u.createdAt?.toUtc(), DateTime.utc(2027, 1, 1, 12));
      expect(u.status, 'verified');
      expect(u.accountBalance, 12.5);
      expect(u.civicRegistryStateSwitchesUsed, 0);
      expect(u.clockInMissCount, 0);
      // Values the row does carry are kept.
      final full = UserData.fromJson(ngmyAdminListUserRowForRead({...row, 'civicRegistryStateSwitchesUsed': 2, 'clockInMissCount': 3}));
      expect(full.civicRegistryStateSwitchesUsed, 2);
      expect(full.clockInMissCount, 3);
      expect(UserData.fromJson(ngmyAdminListUserRowForRead({...row, 'civicRegistryStateSwitchesUsed': null})).civicRegistryStateSwitchesUsed, 0);
    });

    test('the sign-up time is kept on the phone but never sent up (the cloud column is created_at)', () {
      final u = _account('Kept', signedUp: DateTime.utc(2026, 11, 20, 8, 30));
      final copy = UserData.fromJson(u.toJson());
      expect(copy.createdAt?.toUtc(), DateTime.utc(2026, 11, 20, 8, 30), reason: 'the saved user list keeps it');
      expect(UserData.fromJson(ngmyAdminListUserRowForRead({'email': 'a@b.co', 'created_at': '2026-10-01T00:00:00Z'}))
          .createdAt
          ?.toUtc(), DateTime.utc(2026, 10, 1));
      final row = ngmyStripLocalOnlyUserKeys(Map<String, dynamic>.from(u.toJson()));
      expect(row.containsKey('createdAt'), isFalse);
      expect(row.containsKey('created_at'), isFalse);
      expect(NgmyCloudPolicy.filterUserRowForCloud(u.toJson()).containsKey('createdAt'), isFalse);
    });
  });

  group('Admin Dashboard screen', () {
    setUp(() {
      SharedPreferences.setMockInitialValues({});
      NgmyHelperGiftAdminPopupSession.markDismissedForAppSession();
    });
    tearDown(() => NgmyAdminLiveRefresh.readAllUsers = null);

    testWidgets('Users shows the newest at the top in both lists, reads the live list, and search keeps the order',
        (tester) async {
      tester.view.physicalSize = const Size(800, 1600);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.reset);

      final admin = UserData(email: 'admin@example.com', username: 'Boss', isAdmin: true);
      // What the dashboard was opened with (the Home screen slice) ...
      final openedWith = <UserData>[
        admin,
        _account('Ann Old', signedUp: DateTime.utc(2025, 3, 1)),
        _account('Ben Mid', signedUp: DateTime.utc(2026, 6, 1)),
      ];
      // ... and the app's full, current list: someone signed up after it opened, one account has no date.
      final live = <UserData>[
        ...openedWith,
        _account('Cara New', signedUp: DateTime.utc(2027, 1, 2, 7)),
        _account('Dan Nodate'),
      ];
      NgmyAdminLiveRefresh.readAllUsers = () => live;
      admin.createdAt = DateTime.utc(2024, 1, 1);

      final config = AppConfig()
        ..civicRegistryMembers = [
          _member('Reg Early', 'GA200001', enrolledAt: '2025-05-05T00:00:00Z'),
          _member('Reg Latest', 'GA200003', enrolledAt: '2026-12-30T00:00:00Z'),
          _member('Reg Middle', 'GA200002', enrolledAt: '2026-02-02T00:00:00Z'),
        ];

      await tester.pumpWidget(MaterialApp(
        home: AdminDashboard(
          user: admin,
          allTransactions: const [],
          onProcess: (_, _) async {},
          allUsers: openedWith,
          globalPlans: const [],
          onAddPlan: (_) {},
          onAddTransaction: (_) {},
          onDataChanged: () {},
          config: config,
          allMedia: const [],
          allAnnouncements: const [],
          onAddAnnouncement: (_) {},
          onDeleteAnnouncement: (_) {},
          onClearAllAnnouncements: () {},
        ),
      ));
      await tester.pump(const Duration(milliseconds: 300));

      await tester.tap(find.text('Users').first);
      await tester.pump(const Duration(milliseconds: 300));

      double top(String text) => tester.getTopLeft(find.text(text).first).dy;
      void expectTopDown(List<String> texts) {
        for (var i = 0; i + 1 < texts.length; i++) {
          expect(top(texts[i]) < top(texts[i + 1]), isTrue, reason: '${texts[i]} should be above ${texts[i + 1]}');
        }
      }

      // Accounts: newest sign-up first, including the one only the live list has; no date at the bottom.
      expectTopDown(['Cara New', 'Ben Mid', 'Ann Old', 'Boss', 'Dan Nodate']);

      // The search only filters: what is left keeps the newest-first order.
      await tester.enterText(find.byType(TextField).first, 'example.com');
      await tester.pump(const Duration(milliseconds: 100));
      expectTopDown(['Cara New', 'Ben Mid', 'Ann Old', 'Boss', 'Dan Nodate']);
      await tester.enterText(find.byType(TextField).first, 'an');
      await tester.pump(const Duration(milliseconds: 100));
      expect(find.text('Cara New'), findsNothing);
      expect(find.text('Boss'), findsNothing);
      expectTopDown(['Ann Old', 'Dan Nodate']);
      await tester.enterText(find.byType(TextField).first, '');
      await tester.pump(const Duration(milliseconds: 100));

      // Civic Registry: newest member (by the time they joined) first.
      await tester.tap(find.text('Civic Registry').first);
      await tester.pump(const Duration(milliseconds: 300));
      expectTopDown(['Reg Latest', 'Reg Middle', 'Reg Early']);

      await tester.pumpWidget(const SizedBox());
      await tester.pump(const Duration(seconds: 1));
    });
  });
}
