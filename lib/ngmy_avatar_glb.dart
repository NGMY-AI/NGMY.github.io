import 'dart:convert';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:image/image.dart' as pic;

import 'ngmy_3d.dart';

// ═════════════════════════════════════════════════════════════════════════════
// The real characters (X Bot, Dancer, Soldier): the .glb files themselves, read here and drawn in the game's own 3D.
// The skeleton and the animations (idle, walk, samba dance...) are the ones in the files. The picture on the skin is
// painted onto the faces of the body. The body is thinned out to a few thousand faces so the game stays quick.
// ═════════════════════════════════════════════════════════════════════════════

const Map<String, String> kGlbFiles = {
  'xbot': 'assets/avatars/Xbot.glb',
  'michelle': 'assets/avatars/Michelle.glb',
  'soldier': 'assets/avatars/Soldier.glb',
};

/// How many game units one metre of the model is. A person in the house is about 66 units tall.
const double kAvatarUnitsPerMetre = 36.0;

/// How many faces the body keeps: the one on the tour (close up) and the people who live in the house.
const int kAvatarFacesGuide = 5000;
const int kAvatarFacesResident = 1800;

class _Chan {
  _Chan(this.node, this.path, this.times, this.values, this.step);
  final int node;

  /// 0 move, 1 turn, 2 scale.
  final int path;
  final Float64List times, values;
  final bool step;
}

class _Clip {
  _Clip(this.name, this.duration, this.chans);
  final String name;
  final double duration;
  final List<_Chan> chans;
}

class _Img {
  _Img(this.w, this.h, this.rgba);
  final int w, h;
  final Uint8List rgba;
}

/// One thinned-out body: the points with the bones that move them, and the faces with their colours.
class _Lod {
  _Lod(this.rest, this.jidx, this.wgt, this.vskin, this.tris, this.colors);
  final Float64List rest;
  final Uint16List jidx;
  final Float64List wgt;
  final Uint8List vskin;
  final Int32List tris;
  final Int32List colors;

  /// Which part of the body each point belongs to (head, arms, legs, trunk): every part is sorted as one piece.
  late Uint8List region;
  int get vertices => rest.length ~/ 3;
  int get faces => tris.length ~/ 3;
}

class GlbAvatar {
  GlbAvatar._(this.key);
  final String key;

  static final Map<String, GlbAvatar> _ready = {};
  static final Map<String, Future<GlbAvatar?>> _loading = {};
  static final Set<String> _failed = {};

  /// True when reading the character file was tried and did not work (no internet and never kept on the phone).
  static bool failed(String key) => _failed.contains(key);

  static final Map<String, DateTime> _triedAt = {};

  /// A character that could not be read is tried again now and then (every 20 seconds), so it takes the place of the plain figure as soon as it can be had.
  static void retryLater(String key) {
    final last = _triedAt[key];
    if (last != null && DateTime.now().difference(last).inSeconds < 20) return;
    _triedAt[key] = DateTime.now();
    load(key);
  }

  /// Set to false to keep the plain figures (some tests do).
  static bool enabled = true;

  /// The character, if it has been read already.
  static GlbAvatar? ready(String key) => enabled ? _ready[key] : null;

  /// Reads the character in the background. Safe to call again and again.
  static Future<GlbAvatar?> load(String key) {
    final done = _ready[key];
    if (done != null) return Future.value(done);
    final path = kGlbFiles[key];
    if (path == null) return Future.value(null);
    return _loading[key] ??= () async {
      try {
        // The character made ready beforehand (a small file of plain numbers) is read in a moment. Working it out from
        // the .glb file (unpacking the skin pictures, thinning the body) stops the phone for a second or more each
        // time, which made the first seconds of a lesson or a job jerky, so that is only done when the ready file is missing.
        GlbAvatar? a;
        if (useBaked) {
          try {
            final baked = await rootBundle.load(kBakedFile(key));
            final b = GlbAvatar._(key);
            if (b._readBaked(baked)) a = b;
          } catch (_) {
            a = null;
          }
        }
        if (a == null) {
          final data = await rootBundle.load(path);
          a = GlbAvatar._(key);
          await a._read(data);
        }
        _ready[key] = a;
        _failed.remove(key);
        return a;
      } catch (e) {
        debugPrint('Could not read the character $key: $e');
        _failed.add(key);
        return null;
      } finally {
        _loading.remove(key);
      }
    }();
  }

  /// Set to false to always work the character out from its .glb file (the tests that check the ready files do).
  static bool useBaked = true;

  /// Where the ready made character [key] is kept.
  static String kBakedFile(String key) => kGlbFiles[key]!.replaceAll('.glb', '.ngmyav');

  /// Works the character out from its .glb file only (not the ready file). For making the ready files and checking them.
  static Future<GlbAvatar> readGlb(String key) async {
    final a = GlbAvatar._(key);
    await a._read(await rootBundle.load(kGlbFiles[key]!));
    return a;
  }

  // ── The ready made file: everything the game uses, as plain numbers ──

  static const int _bakeMagic = 0x5641474E; // NGAV
  static const int _bakeVersion = 2;

  /// The character as a ready file (read back with the loader above).
  Uint8List bake() {
    final w = _BakeOut();
    w.u32(_bakeMagic);
    w.u32(_bakeVersion);
    w.u32(kAvatarFacesGuide);
    w.u32(kAvatarFacesResident);
    w.ints(_parent);
    w.u32(_names.length);
    for (final s in _names) {
      w.str(s);
    }
    w.u32(_hips + 1);
    w.u32(_children.length);
    for (final c in _children) {
      w.ints(c);
    }
    w.ints(_roots);
    w.f64s(_restT);
    w.f64s(_restR);
    w.f64s(_restS);
    w.u32(clips.length);
    for (final c in clips.values) {
      w.str(c.name);
      w.f64(c.duration);
      w.u32(c.chans.length);
      for (final ch in c.chans) {
        w.u32(ch.node);
        w.u32(ch.path);
        w.u32(ch.step ? 1 : 0);
        w.nums(ch.times);
        w.nums(ch.values);
      }
    }
    w.u32(_skinJoints.length);
    for (var s = 0; s < _skinJoints.length; s++) {
      w.ints(_skinJoints[s]);
      w.nums(_skinIbm[s]);
    }
    w.u32(_rigid.length);
    for (final r in _rigid) {
      w.u32(r.$1);
      w.u32(r.$2);
      w.u32(r.$3);
    }
    for (final lod in [_guide, _resident]) {
      w.f64s(lod.rest);
      w.bytes(lod.jidx.buffer.asUint8List(lod.jidx.offsetInBytes, lod.jidx.lengthInBytes), lod.jidx.length);
      w.f64s(lod.wgt);
      w.bytes(lod.vskin, lod.vskin.length);
      w.bytes(lod.tris.buffer.asUint8List(lod.tris.offsetInBytes, lod.tris.lengthInBytes), lod.tris.length);
      w.bytes(lod.colors.buffer.asUint8List(lod.colors.offsetInBytes, lod.colors.lengthInBytes), lod.colors.length);
      w.bytes(lod.region, lod.region.length);
    }
    w.f64(_floor);
    return w.done();
  }

  /// Reads a ready file. False when it is not one, or was made for a different game (then the .glb file is read instead).
  bool _readBaked(ByteData data) {
    final r = _BakeIn(Uint8List.fromList(data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes)));
    if (r.u32() != _bakeMagic || r.u32() != _bakeVersion || r.u32() != kAvatarFacesGuide || r.u32() != kAvatarFacesResident) return false;
    _parent = r.ints();
    _names = [for (var i = r.u32(); i > 0; i--) r.str()];
    _hips = r.u32() - 1;
    _children = [for (var i = r.u32(); i > 0; i--) r.ints()];
    _roots = r.ints();
    _restT = r.f64s();
    _restR = r.f64s();
    _restS = r.f64s();
    for (var i = r.u32(); i > 0; i--) {
      final name = r.str();
      final dur = r.f64();
      final chans = <_Chan>[];
      for (var k = r.u32(); k > 0; k--) {
        final node = r.u32(), path = r.u32(), step = r.u32() == 1;
        chans.add(_Chan(node, path, r.nums(), r.nums(), step));
      }
      clips[name] = _Clip(name, dur, chans);
    }
    _skinJoints = [];
    _skinIbm = [];
    for (var i = r.u32(); i > 0; i--) {
      _skinJoints.add(r.ints());
      _skinIbm.add(r.nums());
    }
    for (var i = r.u32(); i > 0; i--) {
      _rigid.add((r.u32(), r.u32(), r.u32()));
    }
    _Lod lod() {
      final rest = r.f64s();
      final jidx = r.raw((b, o, n) => b.asUint16List(o, n), 2);
      final wgt = r.f64s();
      final vskin = r.raw((b, o, n) => b.asUint8List(o, n), 1);
      final tris = r.raw((b, o, n) => b.asInt32List(o, n), 4);
      final colors = r.raw((b, o, n) => b.asInt32List(o, n), 4);
      final l = _Lod(rest, jidx, wgt, vskin, tris, colors);
      l.region = r.raw((b, o, n) => b.asUint8List(o, n), 1);
      return l;
    }

    _guide = lod();
    _resident = lod();
    _floor = r.f64();
    return r.atEnd;
  }

  /// Reads all three, the one that is needed first at the front.
  static Future<void> preload([String first = 'xbot']) async {
    await load(first);
    for (final k in kGlbFiles.keys) {
      await load(k);
    }
  }

  // ── What is in the file ──

  late List<int> _parent;
  late List<String> _names;
  int _hips = -1;
  final Map<String, (double, double)> _hipsStart = {};
  late List<List<int>> _children;
  late List<int> _roots;
  late Float64List _restT, _restR, _restS;
  final Map<String, _Clip> clips = {};
  late List<List<int>> _skinJoints;
  late List<Float64List> _skinIbm;
  late _Lod _guide, _resident;
  double _floor = 0;

  int get nodeCount => _parent.length;

  Future<void> _read(ByteData data) async {
    if (data.getUint32(0, Endian.little) != 0x46546C67) throw 'not a glb file';
    var off = 12;
    Map<String, dynamic>? json;
    Uint8List? bin;
    while (off + 8 <= data.lengthInBytes) {
      final len = data.getUint32(off, Endian.little), type = data.getUint32(off + 4, Endian.little);
      final chunk = data.buffer.asUint8List(data.offsetInBytes + off + 8, len);
      if (type == 0x4E4F534A) json = jsonDecode(utf8.decode(chunk)) as Map<String, dynamic>;
      if (type == 0x004E4942) bin = chunk;
      off += 8 + len;
    }
    if (json == null || bin == null) throw 'empty glb';
    final g = _Glb(json, bin);

    // The skeleton: where every bone sits when nobody is moving it.
    final nodes = (json['nodes'] as List).cast<Map<String, dynamic>>();
    final n = nodes.length;
    _parent = List.filled(n, -1);
    _names = [for (final nd in nodes) ((nd['name'] as String?) ?? '').toLowerCase()];
    _hips = _names.indexWhere((e) => e.contains('hips'));
    _children = [for (final nd in nodes) [for (final c in (nd['children'] as List? ?? const [])) (c as num).toInt()]];
    for (var i = 0; i < n; i++) {
      for (final c in _children[i]) {
        _parent[c] = i;
      }
    }
    _roots = [for (final r in ((json['scenes'] as List)[(json['scene'] as num?)?.toInt() ?? 0]['nodes'] as List)) (r as num).toInt()];
    _restT = Float64List(n * 3);
    _restR = Float64List(n * 4);
    _restS = Float64List(n * 3);
    for (var i = 0; i < n; i++) {
      final nd = nodes[i];
      final t = (nd['translation'] as List?)?.cast<num>() ?? const [0, 0, 0];
      final r = (nd['rotation'] as List?)?.cast<num>() ?? const [0, 0, 0, 1];
      final s = (nd['scale'] as List?)?.cast<num>() ?? const [1, 1, 1];
      for (var k = 0; k < 3; k++) {
        _restT[i * 3 + k] = t[k].toDouble();
        _restS[i * 3 + k] = s[k].toDouble();
      }
      for (var k = 0; k < 4; k++) {
        _restR[i * 4 + k] = r[k].toDouble();
      }
    }

    // The skins: which bones move the body, and the matrices that undo the bind pose.
    _skinJoints = [];
    _skinIbm = [];
    for (final s in (json['skins'] as List? ?? const [])) {
      final joints = [for (final j in (s['joints'] as List)) (j as num).toInt()];
      _skinJoints.add(joints);
      final ibm = s['inverseBindMatrices'] != null ? g.accessor((s['inverseBindMatrices'] as num).toInt()).$1 : null;
      _skinIbm.add(ibm ?? _identities(joints.length));
    }

    // The animations.
    for (final a in (json['animations'] as List? ?? const [])) {
      final chans = <_Chan>[];
      var dur = 0.0;
      final samplers = a['samplers'] as List;
      for (final c in (a['channels'] as List)) {
        final target = c['target'] as Map;
        final node = (target['node'] as num?)?.toInt();
        final path = switch (target['path']) { 'translation' => 0, 'rotation' => 1, 'scale' => 2, _ => -1 };
        if (node == null || path < 0) continue;
        final s = samplers[(c['sampler'] as num).toInt()] as Map;
        final times = g.accessor((s['input'] as num).toInt()).$1;
        var values = g.accessor((s['output'] as num).toInt()).$1;
        final mode = s['interpolation'] ?? 'LINEAR';
        final comps = path == 1 ? 4 : 3;
        if (mode == 'CUBICSPLINE') {
          // Three values per key (in tangent, value, out tangent): the value is the middle one.
          final v = Float64List(times.length * comps);
          for (var i = 0; i < times.length; i++) {
            for (var k = 0; k < comps; k++) {
              v[i * comps + k] = values[(i * 3 + 1) * comps + k];
            }
          }
          values = v;
        }
        if (times.isNotEmpty) dur = math.max(dur, times.last);
        chans.add(_Chan(node, path, times, values, mode == 'STEP'));
      }
      final name = (a['name'] as String?) ?? 'clip${clips.length}';
      clips[name] = _Clip(name, dur, chans);
    }

    // The pictures on the skin.
    final images = <int, _Img>{};
    for (var i = 0; i < ((json['images'] as List?)?.length ?? 0); i++) {
      final bytes = g.imageBytes(i);
      if (bytes == null) continue;
      try {
        final decoded = pic.decodeImage(bytes);
        if (decoded != null) {
          final rgba = decoded.convert(format: pic.Format.uint8, numChannels: 4);
          images[i] = _Img(rgba.width, rgba.height, Uint8List.fromList(rgba.getBytes(order: pic.ChannelOrder.rgba)));
        }
      } catch (e) {
        debugPrint('Could not read a picture of $key: $e');
      }
      await Future<void>.delayed(Duration.zero);
    }

    // The body.
    final mesh = _gatherMesh(json, g, nodes, images);
    await Future<void>.delayed(Duration.zero);
    _guide = _thin(mesh, kAvatarFacesGuide);
    await Future<void>.delayed(Duration.zero);
    _resident = _thin(mesh, kAvatarFacesResident);
    _guide.region = _regionsOf(_guide);
    _resident.region = _regionsOf(_resident);

    // Feet on the floor: the lowest point of the standing pose is y = 0.
    final rest = _poseMatrices(null, 0);
    final pts = _skin(_guide, rest);
    var low = double.infinity;
    for (var i = 1; i < pts.length; i += 3) {
      low = math.min(low, pts[i]);
    }
    _floor = low.isFinite ? low : 0;
  }

  /// 0 head, 1 left arm, 2 right arm, 3 left leg, 4 right leg, 5 trunk: found by following the bone up to the first named part.
  int _regionOfNode(int node) {
    var i = node;
    while (i >= 0) {
      final n = _names[i];
      if (n.contains('head') || n.contains('neck')) return 0;
      if (n.contains('leftshoulder') || n.contains('leftarm')) return 1;
      if (n.contains('rightshoulder') || n.contains('rightarm')) return 2;
      if (n.contains('leftupleg') || n.contains('leftleg') || n.contains('leftfoot')) return 3;
      if (n.contains('rightupleg') || n.contains('rightleg') || n.contains('rightfoot')) return 4;
      i = _parent[i];
    }
    return 5;
  }

  Uint8List _regionsOf(_Lod lod) {
    final out = Uint8List(lod.vertices);
    for (var v = 0; v < lod.vertices; v++) {
      final sk = lod.vskin[v];
      if (sk == 255 || sk >= _skinJoints.length) {
        out[v] = 5;
        continue;
      }
      var best = 0;
      for (var k = 1; k < 4; k++) {
        if (lod.wgt[v * 4 + k] > lod.wgt[v * 4 + best]) best = k;
      }
      final j = lod.jidx[v * 4 + best];
      final joints = _skinJoints[sk];
      out[v] = j < joints.length ? _regionOfNode(joints[j]) : 5;
    }
    return out;
  }

  static Float64List _identities(int n) {
    final m = Float64List(n * 16);
    for (var i = 0; i < n; i++) {
      m[i * 16] = m[i * 16 + 5] = m[i * 16 + 10] = m[i * 16 + 15] = 1;
    }
    return m;
  }

  // ── Putting the body together ──

  _Mesh _gatherMesh(Map<String, dynamic> json, _Glb g, List<Map<String, dynamic>> nodes, Map<int, _Img> images) {
    final materials = (json['materials'] as List? ?? const []).cast<Map<String, dynamic>>();
    final textures = (json['textures'] as List? ?? const []).cast<Map<String, dynamic>>();
    final meshes = (json['meshes'] as List).cast<Map<String, dynamic>>();
    final pos = <double>[], jidx = <int>[], wgt = <double>[], vskin = <int>[];
    final tris = <int>[], triColor = <int>[];
    for (var ni = 0; ni < nodes.length; ni++) {
      final nd = nodes[ni];
      final mi = (nd['mesh'] as num?)?.toInt();
      if (mi == null) continue;
      final skin = (nd['skin'] as num?)?.toInt();
      for (final prim in (meshes[mi]['primitives'] as List).cast<Map<String, dynamic>>()) {
        final attrs = (prim['attributes'] as Map).cast<String, dynamic>();
        if (attrs['POSITION'] == null || prim['indices'] == null) continue;
        final p = g.accessor((attrs['POSITION'] as num).toInt()).$1;
        final nv = p.length ~/ 3;
        final j = attrs['JOINTS_0'] != null ? g.accessor((attrs['JOINTS_0'] as num).toInt()).$1 : null;
        final w = attrs['WEIGHTS_0'] != null ? g.accessor((attrs['WEIGHTS_0'] as num).toInt()).$1 : null;
        final mat = (prim['material'] as num?)?.toInt();
        final m = mat != null ? materials[mat] : const <String, dynamic>{};
        final pbr = (m['pbrMetallicRoughness'] as Map?)?.cast<String, dynamic>() ?? const {};
        final factor = (pbr['baseColorFactor'] as List?)?.cast<num>() ?? const [1, 1, 1, 1];
        final texInfo = (pbr['baseColorTexture'] as Map?)?.cast<String, dynamic>();
        final texSet = (texInfo?['texCoord'] as num?)?.toInt() ?? 0;
        final uvAcc = attrs['TEXCOORD_$texSet'];
        final uv = uvAcc != null ? g.accessor((uvAcc as num).toInt()).$1 : null;
        _Img? img;
        if (texInfo != null) {
          final src = (textures[(texInfo['index'] as num).toInt()]['source'] as num?)?.toInt();
          if (src != null) img = images[src];
        }
        final base = pos.length ~/ 3;
        // A bone-less part is held by its own node: a single bone that is never turned.
        pos.addAll(p);
        for (var v = 0; v < nv; v++) {
          vskin.add(skin ?? 255);
          for (var k = 0; k < 4; k++) {
            jidx.add(j != null ? j[v * 4 + k].toInt() : 0);
            wgt.add(w != null ? w[v * 4 + k] : (k == 0 ? 1.0 : 0.0));
          }
        }
        final idx = g.accessor((prim['indices'] as num).toInt()).$1;
        for (var t = 0; t + 2 < idx.length; t += 3) {
          final a = idx[t].toInt(), b = idx[t + 1].toInt(), c = idx[t + 2].toInt();
          tris
            ..add(base + a)
            ..add(base + b)
            ..add(base + c);
          triColor.add(_faceColor(img, uv, a, b, c, factor));
        }
        // A part that hangs on a plain node (no skin) moves with that node: remember which one.
        if (skin == null) _rigid.add((base, nv, ni));
      }
    }
    return _Mesh(Float64List.fromList(pos), Uint16List.fromList(jidx), Float64List.fromList(wgt), Uint8List.fromList(vskin), Int32List.fromList(tris), Int32List.fromList(triColor));
  }

  final List<(int, int, int)> _rigid = [];

  int _faceColor(_Img? img, Float64List? uv, int a, int b, int c, List<num> f) {
    var r = f[0].toDouble(), gg = f[1].toDouble(), bl = f[2].toDouble();
    if (img != null && uv != null) {
      final cu = (uv[a * 2] + uv[b * 2] + uv[c * 2]) / 3, cv = (uv[a * 2 + 1] + uv[b * 2 + 1] + uv[c * 2 + 1]) / 3;
      var sr = 0.0, sg = 0.0, sb = 0.0;
      void sample(double u, double v) {
        u -= u.floorToDouble();
        v -= v.floorToDouble();
        final x = math.min(img.w - 1, (u * img.w).floor()), y = math.min(img.h - 1, (v * img.h).floor());
        final o = (y * img.w + x) * 4;
        sr += img.rgba[o];
        sg += img.rgba[o + 1];
        sb += img.rgba[o + 2];
      }

      sample(cu, cv);
      for (final q in [a, b, c]) {
        sample((cu + uv[q * 2]) / 2, (cv + uv[q * 2 + 1]) / 2);
      }
      r *= sr / 4 / 255;
      gg *= sg / 4 / 255;
      bl *= sb / 4 / 255;
    }
    int ch(double x) => (x.clamp(0.0, 1.0) * 255).round();
    return 0xFF000000 | (ch(r) << 16) | (ch(gg) << 8) | ch(bl);
  }

  /// Thins the body out: points that fall in the same little cell become one point, and faces that fall flat are dropped.
  _Lod _thin(_Mesh m, int target) {
    final nv = m.pos.length ~/ 3;
    var lox = double.infinity, loy = double.infinity, loz = double.infinity, hix = -double.infinity, hiy = -double.infinity, hiz = -double.infinity;
    for (var i = 0; i < nv; i++) {
      final x = m.pos[i * 3], y = m.pos[i * 3 + 1], z = m.pos[i * 3 + 2];
      lox = math.min(lox, x);
      hix = math.max(hix, x);
      loy = math.min(loy, y);
      hiy = math.max(hiy, y);
      loz = math.min(loz, z);
      hiz = math.max(hiz, z);
    }
    final size = math.max(hix - lox, math.max(hiy - loy, hiz - loz));
    Int32List cluster(double cell, List<int> count) {
      final ids = <int, int>{};
      final out = Int32List(nv);
      for (var i = 0; i < nv; i++) {
        // The head (face) and the hands (fingers) are cut into smaller cells, so they keep their shape while the rest of the body is thinned out.
        final px = m.pos[i * 3], py = m.pos[i * 3 + 1];
        final fine = py > loy + 0.86 * (hiy - loy) || (px - (lox + hix) / 2).abs() > 0.3 * (hix - lox);
        final cs = fine ? cell * 0.4 : cell;
        final ix = ((px - lox) / cs).floor(), iy = ((py - loy) / cs).floor(), iz = ((m.pos[i * 3 + 2] - loz) / cs).floor();
        out[i] = ids.putIfAbsent(((ix * 1024 + iy) * 1024 + iz) * 2 + (fine ? 1 : 0), () => ids.length);
      }
      count[0] = ids.length;
      return out;
    }

    int faces(Int32List cl) {
      final seen = <int>{};
      for (var t = 0; t < m.tris.length; t += 3) {
        final a = cl[m.tris[t]], b = cl[m.tris[t + 1]], c = cl[m.tris[t + 2]];
        if (a == b || b == c || a == c) continue;
        seen.add(_key3(a, b, c));
      }
      return seen.length;
    }

    // The biggest faces count that still fits is the one with the smallest cell.
    var lo = size / 400, hi = size / 8;
    final count = [0];
    var best = cluster(hi, count);
    for (var i = 0; i < 9; i++) {
      final mid = (lo + hi) / 2;
      final cl = cluster(mid, count);
      if (faces(cl) > target) {
        lo = mid;
      } else {
        hi = mid;
        best = cl;
      }
    }
    final cl = best;
    var nc = 0;
    for (final c in cl) {
      nc = math.max(nc, c + 1);
    }
    // For every little cell, the point nearest to the middle of the points in it stands for all of them.
    final sx = Float64List(nc), sy = Float64List(nc), sz = Float64List(nc);
    final cnt = Int32List(nc);
    for (var i = 0; i < nv; i++) {
      final c = cl[i];
      sx[c] += m.pos[i * 3];
      sy[c] += m.pos[i * 3 + 1];
      sz[c] += m.pos[i * 3 + 2];
      cnt[c]++;
    }
    final rep = Int32List(nc)..fillRange(0, nc, -1);
    final repD = Float64List(nc)..fillRange(0, nc, double.infinity);
    for (var i = 0; i < nv; i++) {
      final c = cl[i];
      final dx = m.pos[i * 3] - sx[c] / cnt[c], dy = m.pos[i * 3 + 1] - sy[c] / cnt[c], dz = m.pos[i * 3 + 2] - sz[c] / cnt[c];
      final d = dx * dx + dy * dy + dz * dz;
      if (d < repD[c]) {
        repD[c] = d;
        rep[c] = i;
      }
    }
    final outTris = <int>[];
    final sums = <int, List<double>>{};
    final order = <int, int>{};
    for (var t = 0; t < m.tris.length; t += 3) {
      final a = cl[m.tris[t]], b = cl[m.tris[t + 1]], c = cl[m.tris[t + 2]];
      if (a == b || b == c || a == c) continue;
      final k = _key3(a, b, c);
      final col = m.colors[t ~/ 3];
      final s = sums[k];
      if (s == null) {
        sums[k] = [((col >> 16) & 255).toDouble(), ((col >> 8) & 255).toDouble(), (col & 255).toDouble(), 1];
        order[k] = outTris.length ~/ 3;
        outTris
          ..add(a)
          ..add(b)
          ..add(c);
      } else {
        s[0] += (col >> 16) & 255;
        s[1] += (col >> 8) & 255;
        s[2] += col & 255;
        s[3] += 1;
      }
    }
    final colors = Int32List(outTris.length ~/ 3);
    sums.forEach((k, s) {
      colors[order[k]!] = 0xFF000000 | ((s[0] / s[3]).round() << 16) | ((s[1] / s[3]).round() << 8) | (s[2] / s[3]).round();
    });
    final rest = Float64List(nc * 3);
    final jidx = Uint16List(nc * 4);
    final wgt = Float64List(nc * 4);
    final vskin = Uint8List(nc);
    for (var c = 0; c < nc; c++) {
      final v = rep[c];
      for (var k = 0; k < 3; k++) {
        rest[c * 3 + k] = m.pos[v * 3 + k];
      }
      for (var k = 0; k < 4; k++) {
        jidx[c * 4 + k] = m.jidx[v * 4 + k];
        wgt[c * 4 + k] = m.wgt[v * 4 + k];
      }
      vskin[c] = m.vskin[v];
    }
    return _Lod(rest, jidx, wgt, vskin, Int32List.fromList(outTris), colors);
  }

  static int _key3(int a, int b, int c) {
    var x = a, y = b, z = c;
    int t;
    if (x > y) {
      t = x;
      x = y;
      y = t;
    }
    if (y > z) {
      t = y;
      y = z;
      z = t;
    }
    if (x > y) {
      t = x;
      x = y;
      y = t;
    }
    return (x * 65536 + y) * 65536 + z;
  }

  // ── Moving the body ──

  final Map<String, Float64List> _scratch = {};

  /// The world matrix of every bone for [clip] at [time] (all bones at rest when [clip] is null), then the matrix of
  /// every joint of every skin, packed one after the other.
  Float64List _poseMatrices(String? clip, double time) {
    final n = nodeCount;
    final tr = Float64List.fromList(_restT), ro = Float64List.fromList(_restR), sc = Float64List.fromList(_restS);
    final c = clip == null ? null : clips[clip];
    if (c != null && c.duration > 0) {
      final tt = time - (time / c.duration).floorToDouble() * c.duration;
      for (final ch in c.chans) {
        _sample(ch, tt, ch.path == 0 ? tr : (ch.path == 1 ? ro : sc));
      }
    }
    final world = _scratch.putIfAbsent('world', () => Float64List(n * 16));
    final local = Float64List(16);
    void walk(int i) {
      _compose(tr, ro, sc, i, local);
      final p = _parent[i];
      if (p < 0) {
        world.setRange(i * 16, i * 16 + 16, local);
      } else {
        _mul(world, p * 16, local, 0, world, i * 16);
      }
      for (final k in _children[i]) {
        walk(k);
      }
    }

    for (final r in _roots) {
      walk(r);
    }
    var total = 0;
    for (final j in _skinJoints) {
      total += j.length;
    }
    final out = Float64List((total + _rigid.length) * 16);
    var o = 0;
    for (var s = 0; s < _skinJoints.length; s++) {
      final joints = _skinJoints[s];
      for (var j = 0; j < joints.length; j++) {
        _mul(world, joints[j] * 16, _skinIbm[s], j * 16, out, o);
        o += 16;
      }
    }
    for (final r in _rigid) {
      out.setRange(o, o + 16, world, r.$3 * 16);
      o += 16;
    }
    return out;
  }

  static void _sample(_Chan ch, double t, Float64List dst) {
    final times = ch.times;
    final comps = ch.path == 1 ? 4 : 3;
    final n = times.length;
    if (n == 0) return;
    final o = ch.node * comps;
    if (t <= times[0] || n == 1) {
      for (var k = 0; k < comps; k++) {
        dst[o + k] = ch.values[k];
      }
      return;
    }
    if (t >= times[n - 1]) {
      for (var k = 0; k < comps; k++) {
        dst[o + k] = ch.values[(n - 1) * comps + k];
      }
      return;
    }
    var lo = 0, hi = n - 1;
    while (hi - lo > 1) {
      final mid = (lo + hi) >> 1;
      if (times[mid] <= t) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    final f = ch.step ? 0.0 : (t - times[lo]) / (times[hi] - times[lo]);
    final v = ch.values;
    if (ch.path != 1) {
      for (var k = 0; k < 3; k++) {
        dst[o + k] = v[lo * 3 + k] + (v[hi * 3 + k] - v[lo * 3 + k]) * f;
      }
      return;
    }
    var dot = 0.0;
    for (var k = 0; k < 4; k++) {
      dot += v[lo * 4 + k] * v[hi * 4 + k];
    }
    final sign = dot < 0 ? -1.0 : 1.0;
    var len = 0.0;
    for (var k = 0; k < 4; k++) {
      final q = v[lo * 4 + k] + (sign * v[hi * 4 + k] - v[lo * 4 + k]) * f;
      dst[o + k] = q;
      len += q * q;
    }
    len = math.sqrt(len);
    if (len > 1e-9) {
      for (var k = 0; k < 4; k++) {
        dst[o + k] /= len;
      }
    }
  }

  static void _compose(Float64List t, Float64List r, Float64List s, int i, Float64List m) {
    final x = r[i * 4], y = r[i * 4 + 1], z = r[i * 4 + 2], w = r[i * 4 + 3];
    final sx = s[i * 3], sy = s[i * 3 + 1], sz = s[i * 3 + 2];
    m[0] = (1 - 2 * (y * y + z * z)) * sx;
    m[1] = (2 * (x * y + z * w)) * sx;
    m[2] = (2 * (x * z - y * w)) * sx;
    m[3] = 0;
    m[4] = (2 * (x * y - z * w)) * sy;
    m[5] = (1 - 2 * (x * x + z * z)) * sy;
    m[6] = (2 * (y * z + x * w)) * sy;
    m[7] = 0;
    m[8] = (2 * (x * z + y * w)) * sz;
    m[9] = (2 * (y * z - x * w)) * sz;
    m[10] = (1 - 2 * (x * x + y * y)) * sz;
    m[11] = 0;
    m[12] = t[i * 3];
    m[13] = t[i * 3 + 1];
    m[14] = t[i * 3 + 2];
    m[15] = 1;
  }

  /// out = a * b (column major), where out may be the same list as a or b as long as it is a different place in it.
  static void _mul(Float64List a, int ao, Float64List b, int bo, Float64List out, int oo) {
    for (var c = 0; c < 4; c++) {
      for (var r = 0; r < 4; r++) {
        out[oo + c * 4 + r] = a[ao + r] * b[bo + c * 4] + a[ao + 4 + r] * b[bo + c * 4 + 1] + a[ao + 8 + r] * b[bo + c * 4 + 2] + a[ao + 12 + r] * b[bo + c * 4 + 3];
      }
    }
  }

  /// Every point of [lod] moved by its bones.
  Float64List _skin(_Lod lod, Float64List mats) {
    final out = Float64List(lod.vertices * 3);
    final base = <int>[];
    var o = 0;
    for (final j in _skinJoints) {
      base.add(o);
      o += j.length * 16;
    }
    final rigidBase = o;
    for (var v = 0; v < lod.vertices; v++) {
      final px = lod.rest[v * 3], py = lod.rest[v * 3 + 1], pz = lod.rest[v * 3 + 2];
      var x = 0.0, y = 0.0, z = 0.0;
      final sk = lod.vskin[v];
      if (sk == 255) {
        // Not skinned: stays where its own bone is (the first rigid part found for this point is good enough for the few of them).
        x = px;
        y = py;
        z = pz;
        if (_rigid.isNotEmpty) {
          final m = rigidBase;
          x = mats[m] * px + mats[m + 4] * py + mats[m + 8] * pz + mats[m + 12];
          y = mats[m + 1] * px + mats[m + 5] * py + mats[m + 9] * pz + mats[m + 13];
          z = mats[m + 2] * px + mats[m + 6] * py + mats[m + 10] * pz + mats[m + 14];
        }
      } else {
        for (var k = 0; k < 4; k++) {
          final w = lod.wgt[v * 4 + k];
          if (w == 0) continue;
          final m = base[sk] + lod.jidx[v * 4 + k] * 16;
          x += w * (mats[m] * px + mats[m + 4] * py + mats[m + 8] * pz + mats[m + 12]);
          y += w * (mats[m + 1] * px + mats[m + 5] * py + mats[m + 9] * pz + mats[m + 13]);
          z += w * (mats[m + 2] * px + mats[m + 6] * py + mats[m + 10] * pz + mats[m + 14]);
        }
      }
      out[v * 3] = x;
      out[v * 3 + 1] = y;
      out[v * 3 + 2] = z;
    }
    return out;
  }

  /// The name of the clip that suits what the person is doing.
  String clipFor({bool walking = false, bool running = false}) {
    String? find(String part) {
      for (final k in clips.keys) {
        if (k.toLowerCase().contains(part)) return k;
      }
      return null;
    }

    final want = running ? (find('run') ?? find('walk')) : (walking ? find('walk') : (find('idle') ?? find('samba')));
    if (want != null) return want;
    return find('samba') ?? clips.keys.firstWhere((k) => !k.toLowerCase().contains('pose'), orElse: () => clips.keys.first);
  }

  double clipLength(String clip) => clips[clip]?.duration ?? 1;

  /// The way each character faces in its file, and how fast its clips should play.
  static const Map<String, double> _faceFix = {'soldier': math.pi};
  static const Map<String, double> _speed = {'michelle': 0.55};

  /// The character as faces of the game: feet on y = 0, facing +z (turned by [yaw]), standing at [x], [z].
  /// [walkedUnits] is how far the person has walked (it keeps the feet in step with the ground); null means just use [time].
  /// [scale] makes the person smaller or bigger (a scene drawn at another size than the house, like the billboards).
  List<Poly> polys({required double time, required double x, required double z, required double yaw, bool walking = false, bool running = false, double lift = 0, double? walkedUnits, int id = 0, bool close = true, Color? tint, Color? skin, Color? pants, double scale = 1}) {
    final lod = close ? _guide : _resident;
    final clip = clipFor(walking: walking, running: running);
    final len = clipLength(clip);
    final rawTime = walking && walkedUnits != null && clip.toLowerCase().contains('walk') ? walkedUnits / 50 * len : time * (_speed[key] ?? 1.0) * (running ? 1.0 : 1.0);
    // The moves are worked out a few times a second (see rate) and kept: everybody doing the
    // same thing at the same moment shares one pose, and the same moment of the next loop of the clip is not worked out
    // again. Before, every person was posed again for every picture (60 times a second each), which made the city crawl.
    // Near people 20 times a second, far walkers 10, far people standing (only breathing and shifting) 5: each new pose
    // means building the whole body again, and building them too often filled the phone's memory and made the game pause.
    final rate = close ? 20.0 : (walking || running ? 10.0 : 5.0);
    final dur = len > 0 ? len : 1.0;
    final inLoop = rawTime - (rawTime / dur).floorToDouble() * dur;
    final step = (inLoop * rate).floor();
    final clipTime = step / rate;
    final poseKey = '${close ? 1 : 0}|$clip|$step';
    var pose = _poseCache[poseKey];
    if (pose == null) {
      // Where the hips are at the start of the clip: the dancer is kept on her spot and is not carried around by the dance.
      var start = _hipsStart[clip];
      if (start == null) {
        _poseMatrices(clip, 0);
        start = _hips >= 0 ? (_scratch['world']![_hips * 16 + 12], _scratch['world']![_hips * 16 + 14]) : (0.0, 0.0);
        _hipsStart[clip] = start;
      }
      final mats = _poseMatrices(clip, clipTime);
      var hx = 0.0, hz = 0.0;
      if (_hips >= 0) {
        hx = _scratch['world']![_hips * 16 + 12] - start.$1;
        hz = _scratch['world']![_hips * 16 + 14] - start.$2;
      }
      if (_poseCache.length >= 96) _poseCache.clear();
      pose = _poseCache[poseKey] = _PoseData(_skin(lod, mats), hx, hz);
    }
    // The same person in the same pose at the same spot is not built again (a person standing still between two moves).
    // Only the last body of each person is kept (one per person, so the memory used stays small however long the game runs).
    final who = '${close ? 1 : 0}|$id|${tint?.toARGB32()}|${skin?.toARGB32()}|${pants?.toARGB32()}';
    final polyKey = '$poseKey|$x|$z|$yaw|$lift|$scale';
    final built = _polyCache[who];
    if (built != null && built.$1 == polyKey) return built.$2;
    final p = pose.p, ox = pose.ox, oz = pose.oz;
    final s = kAvatarUnitsPerMetre;
    final a = yaw + (_faceFix[key] ?? 0);
    final c = math.cos(a), sn = math.sin(a);
    final pts = List<V3>.generate(lod.vertices, (i) {
      final px = (p[i * 3] - ox) * s * scale, py = (p[i * 3 + 1] - _floor) * s * scale + lift, pz = (p[i * 3 + 2] - oz) * s * scale;
      return V3(px * c + pz * sn + x, py, -px * sn + pz * c + z);
    });
    // What does not depend on where the person stands or faces is worked out once per pose and shared: the way each
    // triangle faces (before turning) and its height.
    final tris = lod.tris;
    final nTri = tris.length ~/ 3;
    var ns = pose.n, cys = pose.cy;
    if (ns == null || cys == null) {
      ns = Float64List(nTri * 3);
      cys = Float64List(nTri);
      for (var k = 0; k < nTri; k++) {
        final i0 = tris[k * 3] * 3, i1 = tris[k * 3 + 1] * 3, i2 = tris[k * 3 + 2] * 3;
        final ax = (p[i0] - ox) * s, ay = (p[i0 + 1] - _floor) * s, az = (p[i0 + 2] - oz) * s;
        final bx = (p[i1] - ox) * s - ax, by = (p[i1 + 1] - _floor) * s - ay, bz = (p[i1 + 2] - oz) * s - az;
        final dx = (p[i2] - ox) * s - ax, dy = (p[i2 + 1] - _floor) * s - ay, dz = (p[i2 + 2] - oz) * s - az;
        var nx = by * dz - bz * dy, ny = bz * dx - bx * dz, nz = bx * dy - by * dx;
        final l = math.sqrt(nx * nx + ny * ny + nz * nz);
        if (l >= 1e-9) {
          nx /= l;
          ny /= l;
          nz /= l;
        }
        ns[k * 3] = nx;
        ns[k * 3 + 1] = ny;
        ns[k * 3 + 2] = nz;
        cys[k] = (3 * ay + by + dy) / 3;
      }
      pose.n = ns;
      pose.cy = cys;
    }
    // The colours of the triangles for these clothes in this pose, also kept.
    final colorKey = '$poseKey|$lift';
    final hadColors = _colorCache[who];
    var colors = hadColors != null && hadColors.$1 == colorKey ? hadColors.$2 : null;
    if (colors == null) {
      colors = List<Color>.generate(nTri, (k) {
        final region = lod.region[tris[k * 3]];
        // A person of the city is dressed: shirt on the body, trousers on the legs, and the head and arms in their own skin.
        final cy = cys![k] + lift;
        Color? tone = tint;
        if (tint != null && skin != null && pants != null) {
          // Head and hands in skin, short sleeves from the shoulder to the elbow, shirt down to the hips, trousers below.
          if (region == 0 || ((region == 1 || region == 2) && cy < 40)) {
            tone = skin;
          } else if (region == 3 || region == 4 || (region == 5 && cy < 33)) {
            tone = pants;
          }
        }
        return tone == null ? _plain(lod.colors[k]) : _tinted(lod.colors[k], tone);
      }, growable: false);
      if (_colorCache.length >= 160) _colorCache.clear();
      _colorCache[who] = (colorKey, colors);
    }
    final groups = [for (var i = 0; i < 6; i++) MeshBuilder.newGroup()];
    final out = List<Poly>.generate(nTri, (k) {
      final nx = ns![k * 3], ny = ns[k * 3 + 1], nz = ns[k * 3 + 2];
      return Poly([pts[tris[k * 3]], pts[tris[k * 3 + 1]], pts[tris[k * 3 + 2]]], V3(nx * c + nz * sn, ny, -nx * sn + nz * c), colors![k], id, shine: 0.08, group: groups[lod.region[tris[k * 3]]]);
    }, growable: true);
    if (skin != null && tint != null && key != 'michelle') out.addAll(_facePolys(lod, pts, a, skin, id, groups[0]));
    if (_polyCache.length >= 160) _polyCache.clear();
    _polyCache[who] = (polyKey, out);
    return out;
  }

  /// Poses already worked out (see [polys]), and people already built from them.
  final Map<String, _PoseData> _poseCache = {};
  final Map<String, (String, List<Color>)> _colorCache = {};
  final Map<String, (String, List<Poly>)> _polyCache = {};

  /// Lets go of the kept poses and bodies (called when the 3D game is closed, so the rest of the app has the memory back).
  void releaseKept() {
    _poseCache.clear();
    _colorCache.clear();
    _polyCache.clear();
  }

  /// [releaseKept] for every character read so far.
  static void releaseAllKept() {
    for (final a in _ready.values) {
      a.releaseKept();
    }
    _tintMemo.clear();
    _plainMemo.clear();
  }

  /// A face for the characters that have none (the X Bot is a smooth head, the Soldier wears a hood): eyes with a dark middle, brows,
  /// a nose and a mouth, put on the front of the head wherever the head is in this moment of the animation.
  List<Poly> _facePolys(_Lod lod, List<V3> pts, double a, Color skin, int id, int group) {
    var maxY = -1e9, minY = 1e9;
    for (var i = 0; i < lod.vertices; i++) {
      if (lod.region[i] != 0) continue;
      final y = pts[i].y;
      if (y > maxY) maxY = y;
      if (y < minY) minY = y;
    }
    if (maxY < minY) return const [];
    final c = math.cos(a), sn = math.sin(a);
    final fwd = V3(sn, 0, c), right = V3(c, 0, -sn);
    // The head is the top of the region (the rest is the neck).
    final top = maxY, bottom = math.max(minY, maxY - (maxY - minY) * 0.75);
    var cx = 0.0, cz = 0.0, n = 0, wMax = 0.0;
    for (var i = 0; i < lod.vertices; i++) {
      if (lod.region[i] != 0 || pts[i].y < bottom) continue;
      cx += pts[i].x;
      cz += pts[i].z;
      n++;
    }
    if (n == 0) return const [];
    final ctr = V3(cx / n, (top + bottom) / 2, cz / n);
    var front = 0.0;
    for (var i = 0; i < lod.vertices; i++) {
      if (lod.region[i] != 0 || pts[i].y < bottom) continue;
      final d = V3(pts[i].x - ctr.x, 0, pts[i].z - ctr.z);
      front = math.max(front, d.dot(fwd));
      wMax = math.max(wMax, d.dot(right).abs());
    }
    final r = wMax <= 0 ? (top - bottom) / 2 : wMax;
    final u = V3(0, 1, 0);
    V3 at(double sx, double sy, [double out = 1.0]) => ctr + fwd * (front * out + 0.25) + right * (sx * r) + u * (sy * r);
    final dark = Color.lerp(skin, const Color(0xFF15100C), 0.88)!;
    final shade = Color.lerp(skin, Colors.black, 0.25)!;
    final lip = Color.lerp(skin, const Color(0xFF8A2F3A), 0.6)!;
    final polys = <Poly>[];
    void quad(V3 p0, V3 p1, V3 p2, V3 p3, Color col, double bias) => polys.add(Poly([p0, p1, p2, p3], fwd, col, id, group: group, bias: bias));
    // A little shape round a centre: a diamond [w] wide and [h] high.
    void gem(double sx, double sy, double w, double h, Color col, double bias) => quad(at(sx - w, sy), at(sx, sy - h), at(sx + w, sy), at(sx, sy + h), col, bias);
    for (final s in const [-1.0, 1.0]) {
      gem(s * 0.34, 0.08, 0.2, 0.11, Colors.white, 1.2);
      gem(s * 0.34, 0.08, 0.085, 0.085, dark, 1.6);
      quad(at(s * 0.34 - 0.22, 0.33), at(s * 0.34 + 0.22, 0.31 + 0.04 * s), at(s * 0.34 + 0.22, 0.25 + 0.04 * s), at(s * 0.34 - 0.22, 0.27), dark, 1.2);
    }
    polys.add(Poly([at(0, 0.12), at(-0.1, -0.22), at(0.1, -0.22)], fwd, shade, id, group: group, bias: 1.2));
    quad(at(-0.2, -0.46), at(0.2, -0.46), at(0.17, -0.53), at(-0.17, -0.53), lip, 1.2);
    quad(at(-0.2, -0.46), at(0.2, -0.46), at(0.2, -0.485), at(-0.2, -0.485), dark, 1.5);
    return polys;
  }
}

/// A character's colours turned towards [tint], keeping the light and dark of the original, so each person in the city looks different.
Color _tinted(int base, Color tint) {
  // A character has only a few colours, so each mix is worked out once and kept.
  final byTint = _tintMemo.putIfAbsent(tint.toARGB32(), () => <int, Color>{});
  return byTint[base] ??= _tintedNow(base, tint);
}

final Map<int, Map<int, Color>> _tintMemo = {};

/// A character's own colour, one shared Color for each (a body has thousands of triangles but only a few colours).
Color _plain(int base) => _plainMemo[base] ??= Color(base);
final Map<int, Color> _plainMemo = {};

Color _tintedNow(int base, Color tint) {
  final r = (base >> 16) & 255, g = (base >> 8) & 255, b = base & 255;
  final l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  final k = 0.35 + l * 1.0;
  int mix(int from, double to) => (from + (to.clamp(0.0, 255.0) - from) * 0.8).round();
  return Color.fromARGB(255, mix(r, tint.r * 255 * k), mix(g, tint.g * 255 * k), mix(b, tint.b * 255 * k));
}

/// One moment of a clip: every point moved by its bones, how far the hips went, and (worked out when first needed)
/// the way each triangle faces and its height.
class _PoseData {
  _PoseData(this.p, this.ox, this.oz);
  final Float64List p;
  final double ox, oz;
  Float64List? n;
  Float64List? cy;
}

class _Mesh {
  _Mesh(this.pos, this.jidx, this.wgt, this.vskin, this.tris, this.colors);
  final Float64List pos;
  final Uint16List jidx;
  final Float64List wgt;
  final Uint8List vskin;
  final Int32List tris;
  final Int32List colors;
}

/// The two parts of a .glb file and how to read the numbers out of it.
class _Glb {
  _Glb(this.json, this.bin);
  final Map<String, dynamic> json;
  final Uint8List bin;

  Uint8List? imageBytes(int i) {
    final im = (json['images'] as List)[i] as Map;
    final bv = (im['bufferView'] as num?)?.toInt();
    if (bv == null) return null;
    final v = (json['bufferViews'] as List)[bv] as Map;
    final off = (v['byteOffset'] as num?)?.toInt() ?? 0, len = (v['byteLength'] as num).toInt();
    return Uint8List.sublistView(bin, off, off + len);
  }

  /// All the numbers of accessor [i] as doubles (whole numbers stay whole, "normalized" ones become 0..1), and how many numbers make one element.
  (Float64List, int) accessor(int i) {
    final a = (json['accessors'] as List)[i] as Map;
    final count = (a['count'] as num).toInt();
    final comps = switch (a['type']) { 'SCALAR' => 1, 'VEC2' => 2, 'VEC3' => 3, 'VEC4' => 4, 'MAT2' => 4, 'MAT3' => 9, 'MAT4' => 16, _ => 1 };
    final ct = (a['componentType'] as num).toInt();
    final size = switch (ct) { 5120 || 5121 => 1, 5122 || 5123 => 2, _ => 4 };
    final norm = a['normalized'] == true;
    final out = Float64List(count * comps);
    final bvi = (a['bufferView'] as num?)?.toInt();
    if (bvi == null) return (out, comps);
    final v = (json['bufferViews'] as List)[bvi] as Map;
    final base = ((v['byteOffset'] as num?)?.toInt() ?? 0) + ((a['byteOffset'] as num?)?.toInt() ?? 0);
    final stride = (v['byteStride'] as num?)?.toInt() ?? comps * size;
    final bd = ByteData.sublistView(bin);
    for (var e = 0; e < count; e++) {
      for (var k = 0; k < comps; k++) {
        final o = base + e * stride + k * size;
        double x;
        switch (ct) {
          case 5120:
            x = bd.getInt8(o).toDouble();
            if (norm) x = math.max(x / 127, -1);
          case 5121:
            x = bd.getUint8(o).toDouble();
            if (norm) x /= 255;
          case 5122:
            x = bd.getInt16(o, Endian.little).toDouble();
            if (norm) x = math.max(x / 32767, -1);
          case 5123:
            x = bd.getUint16(o, Endian.little).toDouble();
            if (norm) x /= 65535;
          case 5125:
            x = bd.getUint32(o, Endian.little).toDouble();
          default:
            x = bd.getFloat32(o, Endian.little);
        }
        out[e * comps + k] = x;
      }
    }
    return (out, comps);
  }
}

/// Writes the ready made character file: numbers and lists one after the other, each list starting on a multiple of 8
/// so it can be read back as it is (no copying number by number).
class _BakeOut {
  final BytesBuilder _b = BytesBuilder(copy: false);
  int _len = 0;
  final ByteData _tmp = ByteData(8);

  void _add(List<int> bytes) {
    _b.add(Uint8List.fromList(bytes));
    _len += bytes.length;
  }

  void _pad() {
    final n = (8 - _len % 8) % 8;
    if (n > 0) _add(List<int>.filled(n, 0));
  }

  void u32(int v) {
    _tmp.setUint32(0, v, Endian.little);
    _add(_tmp.buffer.asUint8List(0, 4));
  }

  void f64(double v) {
    _pad();
    _tmp.setFloat64(0, v, Endian.little);
    _add(_tmp.buffer.asUint8List(0, 8));
  }

  void str(String s) {
    final b = utf8.encode(s);
    u32(b.length);
    _add(b);
  }

  void bytes(Uint8List raw, int count) {
    u32(count);
    _pad();
    _add(raw);
  }

  void ints(List<int> v) {
    final l = Int32List.fromList(v);
    bytes(l.buffer.asUint8List(), l.length);
  }

  void f64s(Float64List v) => bytes(v.buffer.asUint8List(v.offsetInBytes, v.lengthInBytes), v.length);

  Uint8List done() => _b.takeBytes();

  /// A list of numbers, kept at half the size when every number in it fits exactly (the numbers of the .glb file do).
  void nums(Float64List v) {
    final small = Float32List.fromList(v);
    var exact = true;
    for (var i = 0; i < v.length; i++) {
      if (small[i] != v[i]) {
        exact = false;
        break;
      }
    }
    u32(exact ? 1 : 2);
    if (exact) {
      bytes(small.buffer.asUint8List(), small.length);
    } else {
      f64s(v);
    }
  }
}

/// Reads the ready made character file written by [_BakeOut].
class _BakeIn {
  _BakeIn(this._u) : _d = ByteData.sublistView(_u);
  final Uint8List _u;
  final ByteData _d;
  int _o = 0;

  bool get atEnd => _o == _u.length;

  void _pad() => _o += (8 - _o % 8) % 8;

  int u32() {
    final v = _d.getUint32(_o, Endian.little);
    _o += 4;
    return v;
  }

  double f64() {
    _pad();
    final v = _d.getFloat64(_o, Endian.little);
    _o += 8;
    return v;
  }

  String str() {
    final n = u32();
    final s = utf8.decode(_u.sublist(_o, _o + n));
    _o += n;
    return s;
  }

  T raw<T>(T Function(ByteBuffer b, int offset, int count) view, int size) {
    final n = u32();
    _pad();
    final v = view(_u.buffer, _u.offsetInBytes + _o, n);
    _o += n * size;
    return v;
  }

  List<int> ints() => List<int>.of(raw((b, o, n) => b.asInt32List(o, n), 4));

  Float64List f64s() => raw((b, o, n) => b.asFloat64List(o, n), 8);

  Float64List nums() => u32() == 1 ? Float64List.fromList(raw((b, o, n) => b.asFloat32List(o, n), 4)) : f64s();
}
