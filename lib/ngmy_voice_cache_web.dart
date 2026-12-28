import 'dart:html' as html;
import 'dart:indexed_db' as idb;
import 'dart:typed_data';

import 'package:flutter/foundation.dart';

// The saved read-aloud voices in the browser (IndexedDB): room for far more than the small settings store.
const _dbName = 'ngmy_voice_cache_v1';
const _store = 'voices';

Future<idb.Database>? _dbOpen;

Future<idb.Database> _openDb() {
  _dbOpen ??= _openDbOnce();
  return _dbOpen!;
}

Future<idb.Database> _openDbOnce() async {
  final factory = html.window.indexedDB;
  if (factory == null) throw StateError('IndexedDB not available');
  try {
    return await factory.open(
      _dbName,
      version: 1,
      onUpgradeNeeded: (idb.VersionChangeEvent event) {
        final db = event.target.result as idb.Database;
        final names = db.objectStoreNames;
        if (names == null || !names.contains(_store)) db.createObjectStore(_store);
      },
    );
  } catch (e) {
    _dbOpen = null; // try again next time
    rethrow;
  }
}

Uint8List? _asBytes(Object? result) {
  if (result == null) return null;
  if (result is Uint8List) return result;
  if (result is ByteBuffer) return Uint8List.view(result);
  if (result is TypedData) return Uint8List.sublistView(result);
  if (result is List<int>) return Uint8List.fromList(result);
  return null;
}

Future<bool> ngmyVoicePutImpl(String id, Uint8List bytes) async {
  try {
    final db = await _openDb();
    final txn = db.transaction(_store, 'readwrite');
    txn.objectStore(_store).put(Uint8List.fromList(bytes), id);
    await txn.completed;
    return true;
  } catch (e) {
    debugPrint('[voice cache idb put] $e');
    return false;
  }
}

Future<Uint8List?> ngmyVoiceGetImpl(String id) async {
  try {
    final db = await _openDb();
    final txn = db.transaction(_store, 'readonly');
    final result = await txn.objectStore(_store).getObject(id);
    await txn.completed;
    return _asBytes(result);
  } catch (e) {
    debugPrint('[voice cache idb get] $e');
    return null;
  }
}

Future<void> ngmyVoiceDeleteImpl(String id) async {
  try {
    final db = await _openDb();
    final txn = db.transaction(_store, 'readwrite');
    txn.objectStore(_store).delete(id);
    await txn.completed;
  } catch (e) {
    debugPrint('[voice cache idb delete] $e');
  }
}
