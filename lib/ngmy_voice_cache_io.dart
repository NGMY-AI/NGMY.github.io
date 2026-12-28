import 'dart:io';
import 'dart:typed_data';

import 'package:flutter/foundation.dart';
import 'package:path_provider/path_provider.dart';

// The saved read-aloud voices in the phone apps: one file a voice in the app's own folder.
Future<Directory> _dir() async {
  final root = await getApplicationSupportDirectory();
  final dir = Directory('${root.path}/ngmy_voice_cache');
  if (!await dir.exists()) await dir.create(recursive: true);
  return dir;
}

Future<File> _fileFor(String id) async {
  final safe = id.replaceAll(RegExp(r'[^\w\-]+'), '_');
  return File('${(await _dir()).path}/$safe.voice');
}

Future<bool> ngmyVoicePutImpl(String id, Uint8List bytes) async {
  try {
    await (await _fileFor(id)).writeAsBytes(bytes, flush: true);
    return true;
  } catch (e) {
    debugPrint('[voice cache io put] $e');
    return false;
  }
}

Future<Uint8List?> ngmyVoiceGetImpl(String id) async {
  try {
    final f = await _fileFor(id);
    if (!await f.exists()) return null;
    return await f.readAsBytes();
  } catch (e) {
    debugPrint('[voice cache io get] $e');
    return null;
  }
}

Future<void> ngmyVoiceDeleteImpl(String id) async {
  try {
    final f = await _fileFor(id);
    if (await f.exists()) await f.delete();
  } catch (e) {
    debugPrint('[voice cache io delete] $e');
  }
}
