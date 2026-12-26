import 'dart:math' as math;
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:typed_data' show Uint16List;
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';
import 'ngmy_avatar_glb.dart' show GlbAvatar;
import 'ngmy_screen_cache.dart' show ngmyMakingScreenPicture;

// ═════════════════════════════════════════════════════════════════════════════
// A small 3D engine: solid shapes with real lighting that you can turn, zoom and tap.
// Everything is drawn from flat shaded polygons, so it needs no plugin and works everywhere.
// ═════════════════════════════════════════════════════════════════════════════

class V3 {
  const V3(this.x, this.y, this.z);
  final double x, y, z;
  static const zero = V3(0, 0, 0);

  V3 operator +(V3 o) => V3(x + o.x, y + o.y, z + o.z);
  V3 operator -(V3 o) => V3(x - o.x, y - o.y, z - o.z);
  V3 operator *(double k) => V3(x * k, y * k, z * k);
  double dot(V3 o) => x * o.x + y * o.y + z * o.z;
  V3 cross(V3 o) => V3(y * o.z - z * o.y, z * o.x - x * o.z, x * o.y - y * o.x);
  double get len => math.sqrt(x * x + y * y + z * z);
  V3 get unit {
    final l = len;
    return l < 1e-9 ? this : V3(x / l, y / l, z / l);
  }

  static V3 lerp(V3 a, V3 b, double t) => V3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);
}

V3 rotY(V3 p, double a) {
  final c = math.cos(a), s = math.sin(a);
  return V3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
}

/// One flat face. [id] says which object it belongs to (0 means it cannot be tapped).
class Poly {
  const Poly(this.pts, this.n, this.color, this.id, {this.shine = 0, this.alpha = 1, this.twoSided = false, this.layer = 0, this.bias = 0, this.order = 2, this.group = 0, this.biasDir, this.glow = false});

  /// A light (a lamp, a headlight, a traffic light): drawn in its own colour, not shaded and not dimmed by the light of
  /// the place, so it shines at night.
  final bool glow;

  /// The side of the big face that a small part with a [bias] sits on (outwards). When set, the part is drawn nearer only while that side
  /// faces you; from the other side it is sorted by its real distance, so the big face hides it (no screws or slots seen through a device).
  final V3? biasDir;
  final List<V3> pts;
  final V3 n;
  final Color color;
  final int id;
  final double shine;
  final double alpha;
  final bool twoSided;
  final int layer;

  /// Draws this face as if it were a little nearer. Small parts that sit on a big face (screws, slots, plates) use it so the big face never covers them.
  final double bias;

  /// The tier it is drawn in: 0 the shell of a room (floor, walls) first, 1 things fixed to it, 2 everything else, 3 see-through things last.
  /// Inside a tier the faces are sorted far to near.
  final int order;

  /// Faces of one convex part (a limb, a ball, a box) share a group: the whole part is sorted as one, so its own faces can never
  /// end up in front of a neighbour part they should be behind. 0 means each face is sorted by itself.
  final int group;
}

/// What an object is called and what it does, and where the camera goes when it is tapped.
class ObjInfo {
  const ObjInfo(this.name, this.about, this.focus, this.dist);
  final String name;
  final String about;
  final V3 focus;
  final double dist;
}

class Label3D {
  const Label3D(this.at, this.text, this.color, {this.id = 0});
  final V3 at;
  final String text;
  final Color color;

  /// Not 0: tapping the label reports this id, so a label can take you to the thing it is about.
  final int id;
}

class Scene3D {
  const Scene3D(this.polys, {this.info = const {}, this.labels = const [], this.screens = const [], this.shell, this.farMin = 0, this.closedShell = false});
  final List<Poly> polys;
  final Map<int, ObjInfo> info;
  final List<Label3D> labels;

  /// Real pictures on screens (a TV playing an ad), drawn flat on a four cornered patch of the scene.
  final List<ScreenQuad> screens;

  /// The room box (x from, x to, z from, z to) whose walls are tier 0. When the camera is outside it, those walls are drawn last, so they hide the room.
  final (double, double, double, double)? shell;

  /// A room with all four walls (no open front): the camera is also outside when it is past the last wall in z.
  final bool closedShell;

  /// Nothing nearer than this is left out because it is far away (a whole town is seen from the air, so nothing may switch off).
  final double farMin;
}

/// A screen in the scene: where its four corners are (top left, top right, bottom right, bottom left, seen from the front)
/// and how to paint what it shows, at [width] by [height], at a moment [t].
class ScreenQuad {
  const ScreenQuad(this.corners, this.id, this.paint, {this.width = 320, this.height = 180, this.bias = 0.6, this.order = 1, this.group = 0, this.twoSided = false, this.still = false});
  final List<V3> corners;
  final int id;
  final void Function(Canvas canvas, Size size, double t) paint;
  final double width, height;

  /// How much nearer than the middle of the patch it counts as when the scene is sorted, so the wall behind never covers it.
  final double bias;

  /// The drawing tier (see [Poly.order]).
  final int order;

  /// The group (see [Poly.group]) of the frame this screen sits in, so the frame and the picture are sorted as one piece and the frame can never cover the picture.
  final int group;

  /// Also drawn when seen from behind (the picture then shows mirrored), so a TV never goes blank when you walk round it.
  final bool twoSided;

  /// The drawing never changes with time (a sign, a poster): it is recorded every 2 seconds, not a few times a second.
  final bool still;
}

final Float64List _kIdentity4 = Float64List.fromList(const [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

/// A thing that moves as one piece (a car, a person walking): its faces are built once round its own middle and only
/// moved each frame ([x], [y], [z]), so nothing new is made for it while it moves. [back] turns it half way round (a car
/// driving the other way). [polys] may be swapped for a new pose now and then (a person's steps).
class Mover3 {
  Mover3(this.polys);
  List<Poly> polys;
  double x = 0, y = 0, z = 0;
  bool back = false;
  bool hidden = false;
}

// ─── Building shapes ─────────────────────────────────────────────────────────

class MeshBuilder {
  final List<Poly> polys = [];

  /// The object the next shapes belong to, the layer they sit on and how see-through they are.
  int id = 0;
  int layer = 0;
  double alpha = 1;
  double bias = 0;

  /// The tier the next shapes are drawn in (see [Poly.order]), and whether each shape is one sorted group.
  int order = 2;
  bool grouped = false;

  /// The next shapes are lights (see [Poly.glow]).
  bool glow = false;
  static int _groups = 0;

  /// A fresh group number, for faces made somewhere else that must be sorted together as one part.
  static int newGroup() => ++_groups;
  int _g = 0;
  int _sticky = 0;

  /// Everything built between [startGroup] and [endGroup] is sorted as one piece, in the order it was built. Use it for a wall and
  /// the windows and doors drawn on it, so the wall is always drawn first and the details are never hidden behind it.
  int startGroup() => _sticky = ++_groups;

  /// Goes on building in a group that was started earlier (a wall, then later its skirting board).
  void joinGroup(int g) => _sticky = g;
  void endGroup() => _sticky = 0;

  void _begin() {
    _g = _sticky != 0 ? _sticky : (grouped ? ++_groups : 0);
  }

  void quad(V3 a, V3 b, V3 c, V3 d, Color col, {V3? normal, double shine = 0, bool twoSided = false}) {
    final n = (normal ?? (b - a).cross(d - a)).unit;
    polys.add(Poly([a, b, c, d], n, col, id, shine: shine, alpha: alpha, twoSided: twoSided, layer: layer, bias: bias, order: order, group: _g, glow: glow));
  }

  void tri(V3 a, V3 b, V3 c, Color col, {V3? normal, double shine = 0, bool twoSided = true}) {
    final n = (normal ?? (b - a).cross(c - a)).unit;
    polys.add(Poly([a, b, c], n, col, id, shine: shine, alpha: alpha, twoSided: twoSided, layer: layer, bias: bias, order: order, group: _g, glow: glow));
  }

  /// A block centred on [c] with size [s]. Big faces can be cut into [split] x [split] tiles so they sort properly.
  /// With [ends] false the top and bottom faces are left out (for studs whose ends nobody sees).
  void box(V3 c, V3 s, Color col, {double shine = 0, int split = 1, double yaw = 0, bool ends = true, int skip = 0}) {
    _begin();
    final hx = s.x / 2, hy = s.y / 2, hz = s.z / 2;
    V3 r(V3 p) => (yaw == 0 ? p : rotY(p, yaw)) + c;
    V3 rn(V3 p) => yaw == 0 ? p : rotY(p, yaw);
    void face(V3 n, V3 o, V3 u, V3 v) {
      for (var i = 0; i < split; i++) {
        for (var j = 0; j < split; j++) {
          final a = o + u * (i / split) + v * (j / split);
          final b = a + u * (1 / split);
          final cc = b + v * (1 / split);
          final d = a + v * (1 / split);
          polys.add(Poly([r(a), r(b), r(cc), r(d)], rn(n), col, id, shine: shine, alpha: alpha, layer: layer, bias: bias, order: order, group: _g, glow: glow));
        }
      }
    }
    if (skip & 1 == 0) face(V3(0, 0, 1), V3(-hx, -hy, hz), V3(2 * hx, 0, 0), V3(0, 2 * hy, 0));
    if (skip & 2 == 0) face(V3(0, 0, -1), V3(hx, -hy, -hz), V3(-2 * hx, 0, 0), V3(0, 2 * hy, 0));
    if (skip & 4 == 0) face(V3(1, 0, 0), V3(hx, -hy, hz), V3(0, 0, -2 * hz), V3(0, 2 * hy, 0));
    if (skip & 8 == 0) face(V3(-1, 0, 0), V3(-hx, -hy, -hz), V3(0, 0, 2 * hz), V3(0, 2 * hy, 0));
    if (ends) {
      face(V3(0, 1, 0), V3(-hx, hy, hz), V3(2 * hx, 0, 0), V3(0, 0, -2 * hz));
      face(V3(0, -1, 0), V3(-hx, -hy, -hz), V3(2 * hx, 0, 0), V3(0, 0, 2 * hz));
    }
  }

  /// A round bar from [p0] to [p1].
  void cyl(V3 p0, V3 p1, double r, Color col, {double shine = 0, int sides = 14, bool caps = true, bool inner = false, double r1 = -1}) {
    _begin();
    final axis = (p1 - p0).unit;
    final helper = axis.y.abs() < 0.9 ? const V3(0, 1, 0) : const V3(1, 0, 0);
    final u = axis.cross(helper).unit;
    final v = axis.cross(u).unit;
    final rEnd = r1 < 0 ? r : r1;
    V3 dir(int i) => u * math.cos(i * 2 * math.pi / sides) + v * math.sin(i * 2 * math.pi / sides);
    for (var i = 0; i < sides; i++) {
      final d0 = dir(i), d1 = dir(i + 1);
      final n = (d0 + d1).unit;
      polys.add(Poly([p0 + d0 * r, p0 + d1 * r, p1 + d1 * rEnd, p1 + d0 * rEnd], n, col, id, shine: shine, alpha: alpha, twoSided: inner, layer: layer, bias: bias, order: order, group: _g, glow: glow));
      if (caps) {
        polys.add(Poly([p0, p0 + d1 * r, p0 + d0 * r], axis * -1, col, id, shine: shine, alpha: alpha, layer: layer, bias: bias, order: order, group: _g, glow: glow));
        polys.add(Poly([p1, p1 + d0 * rEnd, p1 + d1 * rEnd], axis, col, id, shine: shine, alpha: alpha, layer: layer, bias: bias, order: order, group: _g, glow: glow));
      }
    }
  }

  /// A ball (low detail) centred on [c].
  void ball(V3 c, double r, Color col, {double shine = 0.4, int lat = 6, int lon = 10}) {
    _begin();
    V3 pt(int i, int j) {
      final th = math.pi * i / lat;
      final ph = 2 * math.pi * j / lon;
      return V3(math.sin(th) * math.cos(ph), math.cos(th), math.sin(th) * math.sin(ph));
    }
    for (var i = 0; i < lat; i++) {
      for (var j = 0; j < lon; j++) {
        final a = pt(i, j), b = pt(i, j + 1), cc = pt(i + 1, j + 1), d = pt(i + 1, j);
        polys.add(Poly([c + a * r, c + b * r, c + cc * r, c + d * r], (a + b + cc + d).unit, col, id, shine: shine, alpha: alpha, layer: layer, bias: bias, order: order, group: _g, glow: glow));
      }
    }
  }

  /// A bendy tube (a wire, a pipe, a hose) through [pts].
  void tube(List<V3> pts, double r, Color col, {double shine = 0.25, int sides = 10, bool joints = true, bool endCaps = true, bool inner = false}) {
    _begin();
    for (var i = 0; i + 1 < pts.length; i++) {
      if ((pts[i + 1] - pts[i]).len < 1e-6) continue;
      cyl(pts[i], pts[i + 1], r, col, shine: shine, sides: sides, caps: endCaps && (i == 0 || i == pts.length - 2), inner: inner);
    }
    if (joints) {
      for (var i = 1; i + 1 < pts.length; i++) {
        ball(pts[i], r * 0.98, col, shine: shine, lat: 4, lon: sides);
      }
    }
  }

  /// A flat ring (a washer, a nut face) around the axis from [p0] to [p1].
  void ring(V3 p0, V3 p1, double rOut, double rIn, Color col, {double shine = 0.4, int sides = 16}) {
    _begin();
    cyl(p0, p1, rOut, col, shine: shine, sides: sides, caps: false);
    final axis = (p1 - p0).unit;
    final helper = axis.y.abs() < 0.9 ? const V3(0, 1, 0) : const V3(1, 0, 0);
    final u = axis.cross(helper).unit;
    final v = axis.cross(u).unit;
    V3 dir(int i) => u * math.cos(i * 2 * math.pi / sides) + v * math.sin(i * 2 * math.pi / sides);
    for (final (pp, nn) in [(p0, axis * -1), (p1, axis)]) {
      for (var i = 0; i < sides; i++) {
        polys.add(Poly([pp + dir(i) * rIn, pp + dir(i) * rOut, pp + dir(i + 1) * rOut, pp + dir(i + 1) * rIn], nn, col, id, shine: shine, alpha: alpha, layer: layer, bias: bias, order: order, group: _g, glow: glow));
      }
    }
  }
}

/// Moves and turns a group of faces: turn about the x axis by [rx], then about the y axis by [ry], then slide by [t].
List<Poly> transformPolys(List<Poly> ps, {double rx = 0, double ry = 0, V3 t = V3.zero}) {
  final cx = math.cos(rx), sx = math.sin(rx);
  V3 rotX(V3 p) => V3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
  V3 fix(V3 p) => ry == 0 ? p : rotY(p, ry);
  V3 pt(V3 p) => fix(rx == 0 ? p : rotX(p)) + t;
  V3 dir(V3 p) => fix(rx == 0 ? p : rotX(p));
  return [for (final p in ps) Poly([for (final v in p.pts) pt(v)], dir(p.n), p.color, p.id, shine: p.shine, alpha: p.alpha, twoSided: p.twoSided, layer: p.layer, bias: p.bias, order: p.order, group: p.group, biasDir: p.biasDir == null ? null : dir(p.biasDir!), glow: p.glow)];
}

/// Turns sharp corners of a path into smooth bends of about [radius].
List<V3> roundedPath(List<V3> pts, double radius, {int steps = 6}) {
  if (pts.length < 3) return pts;
  final out = <V3>[pts.first];
  for (var i = 1; i + 1 < pts.length; i++) {
    final a = pts[i - 1], b = pts[i], c = pts[i + 1];
    final d1 = (b - a), d2 = (c - b);
    final r1 = math.min(radius, d1.len * 0.5), r2 = math.min(radius, d2.len * 0.5);
    final p0 = b - d1.unit * r1, p2 = b + d2.unit * r2;
    for (var k = 0; k <= steps; k++) {
      final t = k / steps;
      final q = V3.lerp(V3.lerp(p0, b, t), V3.lerp(b, p2, t), t);
      out.add(q);
    }
  }
  out.add(pts.last);
  return out;
}

/// A smooth curve through [pts] (Catmull-Rom).
List<V3> smoothPath(List<V3> pts, {int per = 6}) {
  if (pts.length < 3) return pts;
  final out = <V3>[];
  for (var i = 0; i + 1 < pts.length; i++) {
    final p0 = i == 0 ? pts[i] : pts[i - 1], p1 = pts[i], p2 = pts[i + 1], p3 = i + 2 < pts.length ? pts[i + 2] : pts[i + 1];
    for (var k = 0; k < per; k++) {
      final t = k / per, t2 = t * t, t3 = t2 * t;
      double ax(double a, double b, double c, double d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.add(V3(ax(p0.x, p1.x, p2.x, p3.x), ax(p0.y, p1.y, p2.y, p3.y), ax(p0.z, p1.z, p2.z, p3.z)));
    }
  }
  out.add(pts.last);
  return out;
}

// ─── Camera ──────────────────────────────────────────────────────────────────

class Cam3 extends ChangeNotifier {
  /// Which way a swipe turns the view. The two small buttons next to the zoom buttons flip them, and the choice is remembered.
  static bool invertX = false, invertY = true;
  static bool _prefsRead = false;

  static void loadPrefs() {
    if (_prefsRead) return;
    _prefsRead = true;
    SharedPreferences.getInstance().then((p) {
      invertX = p.getBool('ngmy_swipe_x3') ?? false;
      invertY = p.getBool('ngmy_swipe_y3') ?? true;
    }).catchError((_) {});
  }

  static void savePrefs() {
    SharedPreferences.getInstance().then((p) {
      p.setBool('ngmy_swipe_x3', invertX);
      p.setBool('ngmy_swipe_y3', invertY);
    }).catchError((_) {});
  }

  Cam3({this.yaw = 0.5, this.pitch = 0.3, this.dist = 40, this.target = V3.zero});
  double yaw, pitch, dist;
  V3 target;
  double minDist = 6, maxDist = 160;

  /// When set (x min, x max, z min, z max, highest y), the camera itself never leaves this box: zooming out or turning stops at the walls and the ceiling, so you stay in the room.
  (double, double, double, double, double)? keepIn;
  double _want = 0, _lastSet = -1;

  /// 1 is the normal view; a smaller number is a wider one (more of the room fits). Only a room view with [keepIn] uses it.
  double lens = 1.0;

  /// Whether zooming out past the walls widens the view ([lens]); a building interior only stops the camera at the walls.
  bool widen = true;
  double minLens = 0.5;

  void _fit({bool sync = true}) {
    if (sync && dist != _lastSet) _want = dist;
    final w = _want.clamp(minDist, maxDist).toDouble();
    var d = w;
    lens = 1.0;
    final k = keepIn;
    if (k != null) {
      const m = 5.0, low = 4.0;
      final cp = math.cos(pitch);
      final dx = -cp * math.sin(yaw), dy = math.sin(pitch), dz = cp * math.cos(yaw);
      double lim(double c, double t, double lo, double hi) => c > 1e-6 ? (hi - t) / c : (c < -1e-6 ? (lo - t) / c : double.infinity);
      final room = math.min(math.min(lim(dx, target.x, k.$1 + m, k.$2 - m), lim(dz, target.z, k.$3 + m, k.$4 - m)), lim(dy, target.y, low, k.$5 - m));
      d = math.min(d, math.max(minDist, room));
      // The camera cannot go back any further (the wall is behind it): zooming out then widens the view instead, like standing back in a small room.
      if (widen && w > d) lens = math.sqrt(d / w).clamp(minLens, 1.0).toDouble();
      // The camera itself always stays inside the walls. When the point it turns round is on a wall (you zoomed in on an
      // outlet) or close to one, turning would swing it out through the wall and you would see the room from outside;
      // instead it stops at the wall and turns where it stands, so you see the other side of the room.
      final ex = target.x + dx * d, ey = target.y + dy * d, ez = target.z + dz * d;
      double inside(double v, double lo, double hi) => lo > hi ? (lo + hi) / 2 : v.clamp(lo, hi).toDouble();
      final cx = inside(ex, k.$1 + m, k.$2 - m), cy = inside(ey, low, k.$5 - m), cz = inside(ez, k.$3 + m, k.$4 - m);
      if (cx != ex || cy != ey || cz != ez) target = V3(cx - dx * d, cy - dy * d, cz - dz * d);
    }
    dist = d;
    _lastSet = d;
  }

  /// When above zero nothing nearer than this is left out because it is far away (the drone flies over the whole town).
  double farExtra = 0;

  /// How far the camera may look up and down. A room view keeps [minPitch] above the floor, so you can never go under it.
  double minPitch = -1.25, maxPitch = 1.35;

  /// Turning is kept to the front of the scene unless [free] is on (the "look behind the wall" button), so a swipe never throws you round the back by accident.
  double yawCenter = 0, yawRange = 1.25;
  bool free = false;

  void setFree(bool v) {
    free = v;
    if (!v) yaw = yaw.clamp(yawCenter - yawRange, yawCenter + yawRange);
    notifyListeners();
  }

  // A glide to a new view.
  V3? _toTarget;
  V3 _aim = V3.zero, _placed = V3.zero;
  double? _toDist;
  double? _toYaw, _toPitch;

  void glideTo({V3? target, double? dist, double? yaw, double? pitch}) {
    // The glide moves where the camera wants to be (the spot and the distance) and the walls are applied after. Gliding
    // the wall-stopped view itself made it fight the wall every frame, so the picture shook and never came to rest.
    if (this.dist != _lastSet) _want = this.dist;
    _aim = this.target;
    _toTarget = target;
    _toDist = dist;
    _toYaw = yaw;
    _toPitch = pitch;
    notifyListeners();
  }

  /// The camera sticks to [t] (a person who walks): no chasing, so the person never wobbles against the picture.
  void follow(V3 t) {
    _toTarget = null;
    target = t;
    _fit();
    notifyListeners();
  }

  /// Sets the view straight away (a drone flight moves it a little every frame).
  void setView({required V3 target, required double dist, required double yaw, required double pitch}) {
    _toTarget = null;
    _toDist = null;
    _toYaw = null;
    _toPitch = null;
    this.target = target;
    this.dist = dist;
    this.yaw = yaw;
    this.pitch = pitch;
    _fit();
    notifyListeners();
  }

  bool get gliding => _toTarget != null || _toDist != null || _toYaw != null || _toPitch != null;

  void tick(double dt) {
    if (!gliding) return;
    final k = 1 - math.exp(-dt * 7);
    // Something else moved the view (a drag, a zoom): carry on from where it is now.
    if (dist != _lastSet) _want = dist;
    if (target != _placed) _aim = target;
    if (_toTarget != null) {
      _aim = V3.lerp(_aim, _toTarget!, k);
      if ((_aim - _toTarget!).len < 0.02) {
        _aim = _toTarget!;
        _toTarget = null;
      }
      target = _aim;
    }
    if (_toDist != null) {
      _want += (_toDist! - _want) * k;
      if ((_want - _toDist!).abs() < 0.05) {
        _want = _toDist!;
        _toDist = null;
      }
    }
    if (_toYaw != null) {
      yaw += (_toYaw! - yaw) * k;
      if ((yaw - _toYaw!).abs() < 0.0005) {
        yaw = _toYaw!;
        _toYaw = null;
      }
    }
    if (_toPitch != null) {
      pitch += (_toPitch! - pitch) * k;
      if ((pitch - _toPitch!).abs() < 0.0005) {
        pitch = _toPitch!;
        _toPitch = null;
      }
    }
    _fit(sync: false);
    _placed = target;
    notifyListeners();
  }

  void orbit(double dYaw, double dPitch) {
    _toYaw = null;
    _toPitch = null;
    yaw += dYaw;
    if (!free) yaw = yaw.clamp(yawCenter - yawRange, yawCenter + yawRange);
    pitch = (pitch + dPitch).clamp(minPitch, maxPitch);
    _fit();
    notifyListeners();
  }


  /// The spot of the plane at height [y] (the floor, by default) that is under the point [p] of a view of size [size], or null
  /// when that point of the screen looks at the sky. This is what makes "double tap where you want to go" possible.
  /// Where the finger on [p] touches the vertical plane z = [z] (a wall), or null when it points away from it.
  V3? wallPoint(Offset p, Size size, {double z = 0}) {
    final f = math.min(size.width, size.height) * 1.15 * lens;
    final dx = (p.dx - size.width / 2) / f, dy = -(p.dy - size.height / 2) / f;
    final cy = math.cos(yaw), sy = math.sin(yaw), cp = math.cos(pitch), sp = math.sin(pitch);
    V3 unrot(V3 r) {
      final t = -r.z;
      final qy = r.y * cp + t * sp;
      final z1 = t * cp - r.y * sp;
      return V3(r.x * cy - z1 * sy, qy, r.x * sy + z1 * cy);
    }

    V3 at(double t) => target + unrot(V3(dx * t, dy * t, t - dist));
    final a = at(0), b = at(1);
    final dzw = b.z - a.z;
    if (dzw.abs() < 1e-9) return null;
    final t = (z - a.z) / dzw;
    if (t <= 0) return null;
    return at(t);
  }

  /// The first spot of the box [x0..x1] x [y0..y1] x [z0..z1] (a room: its floor, its four walls and its ceiling) that the finger on [p] touches,
  /// looking from inside; null when the ray never meets it. The view may look up or down: the ray still hits a wall, the ceiling or the floor.
  V3? roomPoint(Offset p, Size size, double x0, double x1, double y0, double y1, double z0, double z1) {
    final f = math.min(size.width, size.height) * 1.15 * lens;
    final dx = (p.dx - size.width / 2) / f, dy = -(p.dy - size.height / 2) / f;
    final cy = math.cos(yaw), sy = math.sin(yaw), cp = math.cos(pitch), sp = math.sin(pitch);
    V3 unrot(V3 r) {
      final t = -r.z;
      final qy = r.y * cp + t * sp;
      final z1v = t * cp - r.y * sp;
      return V3(r.x * cy - z1v * sy, qy, r.x * sy + z1v * cy);
    }

    V3 at(double t) => target + unrot(V3(dx * t, dy * t, t - dist));
    final a = at(0), b = at(1);
    final d = b - a;
    // The farthest exit of the ray out of the box is where it meets the room: for each axis the ray leaves through the lo or hi side.
    double exit(double s, double v, double lo, double hi) {
      if (v.abs() < 1e-9) return double.infinity;
      return ((v > 0 ? hi : lo) - s) / v;
    }

    final t = [exit(a.x, d.x, x0, x1), exit(a.y, d.y, y0, y1), exit(a.z, d.z, z0, z1)].reduce(math.min);
    if (!t.isFinite || t <= 0) return null;
    return a + d * t;
  }

  V3? floorPoint(Offset p, Size size, {double y = 0}) {
    final f = math.min(size.width, size.height) * 1.15 * lens;
    final dx = (p.dx - size.width / 2) / f, dy = -(p.dy - size.height / 2) / f;
    final cy = math.cos(yaw), sy = math.sin(yaw), cp = math.cos(pitch), sp = math.sin(pitch);
    // Camera-space offset (without the distance) back to a world offset.
    V3 unrot(V3 r) {
      final t = -r.z;
      final qy = r.y * cp + t * sp;
      final z1 = t * cp - r.y * sp;
      return V3(r.x * cy - z1 * sy, qy, r.x * sy + z1 * cy);
    }

    V3 at(double t) => target + unrot(V3(dx * t, dy * t, t - dist));
    final a = at(0), b = at(1);
    final dyw = b.y - a.y;
    if (dyw.abs() < 1e-9) return null;
    final t = (y - a.y) / dyw;
    if (t <= 0) return null;
    return at(t);
  }

  void zoomBy(double factor) {
    _toDist = null;
    // In a room the + and - go toward and away from what the middle of the screen looks at (the outlet, the switch, the wall), not toward the middle of the room.
    final k = keepIn;
    if (k != null && factor != 1.0) {
      final cp = math.cos(pitch);
      final v = V3(-cp * math.sin(yaw), math.sin(pitch), cp * math.cos(yaw));
      final cam = target + v * dist;
      final fwd = v * -1.0;
      double exit(double s, double d, double lo, double hi) => d.abs() < 1e-9 ? double.infinity : ((d > 0 ? hi : lo) - s) / d;
      final t = [exit(cam.x, fwd.x, k.$1 - 7, k.$2 + 7), exit(cam.y, fwd.y, 0, k.$5 + 4), exit(cam.z, fwd.z, k.$3 - 7, k.$4 + 7)].reduce(math.min);
      if (t.isFinite && t > minDist + 1) {
        final hit = cam + fwd * t;
        final len = (t * factor).clamp(minDist, maxDist).toDouble();
        _toTarget = null;
        target = hit;
        dist = len;
        _want = len;
        _lastSet = -1;
        _fit(sync: false);
        notifyListeners();
        return;
      }
    }
    if (dist != _lastSet) _want = dist;
    _want = (math.max(_want, dist) * factor).clamp(minDist, maxDist);
    _fit(sync: false);
    notifyListeners();
  }
}

// ─── Drawing ─────────────────────────────────────────────────────────────────

class HitCache {
  // The engine keeps every face's corners of the last picture as plain numbers ([_xy]); the shapes in [list] are made
  // only when something asks for them (a tap). Before, a shape object was made for every face in every frame.
  Float32List _xy = Float32List(8192);
  int _used = 0;
  final List<int> _ids = [];
  final List<int> _starts = [];
  final List<int> _counts = [];
  final List<Path?> _paths = [];
  List<(Path, int)>? _list;

  /// What can be tapped in the last picture, nearest last.
  List<(Path, int)> get list => _list ??= [
        for (var i = 0; i < _ids.length; i++) (_paths[i] ?? _pathOf(_starts[i], _counts[i]), _ids[i]),
      ];

  Path _pathOf(int start, int count) {
    final path = Path()..moveTo(_xy[start], _xy[start + 1]);
    for (var i = 1; i < count; i++) {
      path.lineTo(_xy[start + i * 2], _xy[start + i * 2 + 1]);
    }
    return path..close();
  }

  void _beginFrame() {
    _used = 0;
    _ids.clear();
    _starts.clear();
    _counts.clear();
    _paths.clear();
    _list = null;
  }

  /// Room for [count] corners; returns where they start in [_xy].
  int _reserve(int count) {
    final need = _used + count * 2;
    if (need > _xy.length) {
      final bigger = Float32List(math.max(need, _xy.length * 2));
      bigger.setRange(0, _used, _xy);
      _xy = bigger;
    }
    final at = _used;
    _used = need;
    return at;
  }

  void _addFace(int start, int count, int id) {
    _ids.add(id);
    _starts.add(start);
    _counts.add(count);
    _paths.add(null);
  }

  void _addPath(Path path, int id) {
    _ids.add(id);
    _starts.add(0);
    _counts.add(0);
    _paths.add(path);
  }

  /// The object under [p], nearest first.
  int pick(Offset p) {
    final list = this.list;
    var exact = 0;
    Rect? exactBounds;
    for (var i = list.length - 1; i >= 0; i--) {
      if (list[i].$1.contains(p)) {
        exact = list[i].$2;
        exactBounds = list[i].$1.getBounds();
        break;
      }
    }
    if (exact != 0 && exactBounds!.shortestSide < 16) return exact;
    // Thin things (a wire, a screw, a pole) are hard to hit with a finger: a tap close to one picks it, unless the tap landed on another thin thing.
    const slop = 18.0;
    var best = 0;
    var bestD = double.infinity;
    for (final e in list) {
      final b = e.$1.getBounds();
      if (b.shortestSide > 22 || b.longestSide > 150) continue;
      final dx = math.max(math.max(b.left - p.dx, p.dx - b.right), 0.0), dy = math.max(math.max(b.top - p.dy, p.dy - b.bottom), 0.0);
      final d = math.sqrt(dx * dx + dy * dy);
      if (d <= slop && d < bestD) {
        bestD = d;
        best = e.$2;
      }
    }
    return best != 0 ? best : exact;
  }
}

class Scene3DPainter extends CustomPainter {
  Scene3DPainter({required this.scene, required this.cam, required this.hits, this.highlight = 0, this.layerOn, this.clock, this.dynamicPolys, this.dynamicScreens, Listenable? repaint, this.background = const Color(0xFF0E1218), this.sky = false, this.panorama, this.movers}) : super(repaint: repaint);

  /// Things that move as one piece (see [Mover3]), for each moment.
  final List<Mover3> Function(double t)? movers;

  /// A real place round the scene (a 360 degree photo and its ground), drawn instead of [sky] or [background].
  final NgmyPanorama? panorama;
  final Scene3D scene;
  final Cam3 cam;
  final HitCache hits;
  final int highlight;
  final bool Function(int layer)? layerOn;
  final ValueListenable<double>? clock;

  /// Shapes that move (water, sparks), made fresh for each moment.
  final List<Poly> Function(double t)? dynamicPolys;

  /// Moving screens (a billboard on a bus), made fresh for each moment.
  final List<ScreenQuad> Function(double t)? dynamicScreens;
  final Color background;

  /// Draw space behind the scene (stars, a galaxy, the Earth) instead of a plain dark colour.
  final bool sky;

  double get time => clock?.value ?? 0;

  static const _toLight = V3(-0.28, 0.55, -0.8);

  /// How many faces the last picture drew (for tests and tuning).
  static int lastDrawn = 0;

  /// How many screens (ads, billboards, TVs) had no picture to show in the last frame and were drawn as a dark panel.
  static int lastBlankScreens = 0;
  static int _blank = 0;

  void _paintSky(Canvas canvas, Size size) {
    final w = size.width, h = size.height;
    final rect = Offset.zero & size;
    canvas.drawRect(rect, Paint()..shader = const LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0xFF02030A), Color(0xFF0A0F2E), Color(0xFF241552)]).createShader(rect));
    final drift = cam.yaw * 90;
    // The galaxy: a soft slanted band of light.
    canvas.save();
    canvas.translate(w * 0.45 - drift, h * 0.3);
    canvas.rotate(-0.45);
    for (var i = 0; i < 3; i++) {
      final bw = w * (1.9 - i * 0.4), bh = h * (0.2 - i * 0.05);
      final r = Rect.fromCenter(center: Offset.zero, width: bw, height: bh);
      final col = [const Color(0xFF6D4AFF), const Color(0xFF38BDF8), const Color(0xFFF0ABFC)][i];
      canvas.drawOval(r, Paint()..shader = RadialGradient(colors: [col.withValues(alpha: 0.30 - i * 0.07), col.withValues(alpha: 0)]).createShader(r));
    }
    canvas.restore();
    // The stars, always in the same places, some twinkling.
    final rnd = math.Random(11);
    final star = Paint();
    for (var i = 0; i < 170; i++) {
      final x = ((rnd.nextDouble() * w * 1.5 - drift * (0.4 + rnd.nextDouble() * 0.6)) % w + w) % w;
      final y = rnd.nextDouble() * h * 0.85;
      final big = rnd.nextDouble();
      final tw = 0.55 + 0.45 * math.sin(time * (1 + big * 2) + i);
      star.color = Colors.white.withValues(alpha: (0.35 + 0.65 * big) * tw);
      canvas.drawCircle(Offset(x, y), 0.5 + big * 1.4, star);
    }
    // The Earth, with its blue seas, green land, clouds and a shadow on one side.
    final c = Offset(w * 0.8 - drift * 0.3, h * 0.17);
    final rad = math.min(w, h) * 0.12;
    canvas.drawCircle(c, rad * 1.5, Paint()..shader = RadialGradient(colors: [const Color(0xFF38BDF8).withValues(alpha: 0.28), const Color(0x0038BDF8)]).createShader(Rect.fromCircle(center: c, radius: rad * 1.5)));
    canvas.save();
    canvas.clipPath(Path()..addOval(Rect.fromCircle(center: c, radius: rad)));
    canvas.drawCircle(c, rad, Paint()..shader = const RadialGradient(center: Alignment(-0.4, -0.4), colors: [Color(0xFF4FB3F6), Color(0xFF1D5FC4), Color(0xFF0B2A6B)]).createShader(Rect.fromCircle(center: c, radius: rad)));
    final land = Paint()..color = const Color(0xFF3FA55B);
    for (final (dx, dy, rx, ry) in const [(-0.35, -0.2, 0.42, 0.3), (0.3, 0.25, 0.32, 0.38), (0.05, -0.55, 0.22, 0.14), (-0.5, 0.45, 0.2, 0.16)]) {
      canvas.drawOval(Rect.fromCenter(center: c + Offset(dx * rad + math.sin(time * 0.05) * rad * 0.08, dy * rad), width: rx * rad * 2, height: ry * rad * 2), land);
    }
    final cloud = Paint()..color = Colors.white.withValues(alpha: 0.55);
    for (final (dx, dy, rx) in const [(-0.1, 0.0, 0.5), (0.35, -0.4, 0.3), (-0.4, 0.55, 0.35)]) {
      canvas.drawOval(Rect.fromCenter(center: c + Offset(dx * rad, dy * rad), width: rx * rad * 2, height: rad * 0.16), cloud);
    }
    canvas.drawCircle(c + Offset(rad * 0.45, rad * 0.35), rad, Paint()..color = Colors.black.withValues(alpha: 0.38));
    canvas.restore();
    // A small moon.
    final m = Offset(w * 0.18 - drift * 0.2, h * 0.12);
    canvas.drawCircle(m, rad * 0.28, Paint()..color = const Color(0xFFD7D9E0));
    canvas.drawCircle(m + Offset(rad * 0.08, rad * 0.05), rad * 0.07, Paint()..color = const Color(0xFFAEB1BC));
    canvas.drawCircle(m + Offset(-rad * 0.1, -rad * 0.09), rad * 0.05, Paint()..color = const Color(0xFFAEB1BC));
  }

  // The grids the place is drawn with (kept and used again every frame).
  static const int _skyCols = 16, _skyRows = 12, _floorCols = 24, _floorRowsMax = 64;
  static final Float32List _skyPos = Float32List((_skyCols + 1) * (_skyRows + 1) * 2), _skyTex = Float32List((_skyCols + 1) * (_skyRows + 1) * 2);
  static final Uint16List _skyIdx = _gridIndices(_skyCols, _skyRows);
  static final Float32List _farPos = Float32List((_skyCols + 1) * (_skyRows + 1) * 2), _farTex = Float32List((_skyCols + 1) * (_skyRows + 1) * 2);
  static final Paint _skyPaint = Paint(), _platePaint = Paint();
  // The corners of the grid of the ground: where each is on the screen and on the ground, and its colour and strength.
  static final Float32List _gPos = Float32List((_floorCols + 1) * (_floorRowsMax + 1) * 2), _gTex = Float32List((_floorCols + 1) * (_floorRowsMax + 1) * 2);
  static final Int32List _gCol = Int32List((_floorCols + 1) * (_floorRowsMax + 1)), _gCol2 = Int32List((_floorCols + 1) * (_floorRowsMax + 1));
  static final Int32List _gAdd = Int32List((_floorCols + 1) * (_floorRowsMax + 1)), _gAdd2 = Int32List((_floorCols + 1) * (_floorRowsMax + 1));
  static final Paint _plateAddPaint = Paint()..blendMode = BlendMode.plus;
  static final Uint16List _gIdx = _gridIndices(_floorCols, _floorRowsMax);

  static Uint16List _gridIndices(int cols, int rows) {
    final out = Uint16List(cols * rows * 6);
    var k = 0;
    for (var j = 0; j < rows; j++) {
      for (var i = 0; i < cols; i++) {
        final a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1, d = c + 1;
        out[k++] = a;
        out[k++] = b;
        out[k++] = c;
        out[k++] = b;
        out[k++] = d;
        out[k++] = c;
      }
    }
    return out;
  }

  /// The 360 degree photo of the place, as far away as the sky. A grid is laid over the screen; each of its corners
  /// looks up where its ray meets the photo (the way it points round, and how far up or down), and the picture is
  /// stretched between them, so the photo turns and tilts with the camera like the real world round you.
  void _paintPanorama(Canvas canvas, Size size, NgmyPanorama pl) {
    final w = size.width, h = size.height;
    final f = math.min(w, h) * 1.15 * cam.lens;
    final cx = w / 2, cy = h / 2;
    final cyw = math.cos(cam.yaw), syw = math.sin(cam.yaw), cp = math.cos(cam.pitch), sp = math.sin(cam.pitch);
    final iw = pl.image.width.toDouble(), ih = pl.image.height.toDouble();
    final span = pl.topEl - pl.bottomEl;
    final az0 = math.atan2(cp * syw, cp * cyw);
    final pos = _skyPos, tex = _skyTex;
    var k = 0;
    for (var j = 0; j <= _skyRows; j++) {
      final sy = -2 + (h + 4) * j / _skyRows;
      final yv = -(sy - cy) / f;
      for (var i = 0; i <= _skyCols; i++) {
        final sx = -2 + (w + 4) * i / _skyCols;
        final xv = (sx - cx) / f;
        // The ray through this point of the screen, turned from the camera into the world.
        final b = yv * cp - sp;
        final z1 = -yv * sp - cp;
        final a = xv * cyw - z1 * syw;
        final c = xv * syw + z1 * cyw;
        var d = math.atan2(a, -c) - az0;
        while (d > math.pi) {
          d -= 2 * math.pi;
        }
        while (d < -math.pi) {
          d += 2 * math.pi;
        }
        final el = math.atan2(b, math.sqrt(a * a + c * c));
        pos[k] = sx;
        pos[k + 1] = sy;
        tex[k] = (0.5 + (az0 + d) / (2 * math.pi)) * iw;
        tex[k + 1] = ((pl.topEl - el) / span * ih).clamp(-ih, ih * 2).toDouble();
        k += 2;
      }
    }
    final v = ui.Vertices.raw(ui.VertexMode.triangles, pos, textureCoordinates: tex, indices: _skyIdx);
    canvas.drawVertices(v, BlendMode.srcOver, _skyPaint..shader = pl.sky);
    v.dispose();
    final far = pl.floorShader, farImg = pl.floor;
    if (far == null || farImg == null) return;
    // Below the horizon: the photo's own ground, all the way down, as far away as the sky. Where it looks steeply down
    // (near where the photo was taken) the picture has the clean ground of the place, with no post or railing in it.
    final horizon = cy - f * math.tan(cam.pitch.clamp(-1.5, 1.5));
    final top = math.max(-2.0, horizon);
    if (top >= h + 2) return;
    final fw = farImg.width.toDouble(), fh = farImg.height.toDouble();
    k = 0;
    final fpos = _farPos, ftex = _farTex;
    for (var j = 0; j <= _skyRows; j++) {
      final sy = top + (h + 2 - top) * j / _skyRows;
      final yv = -(sy - cy) / f;
      for (var i = 0; i <= _skyCols; i++) {
        final sx = -2 + (w + 4) * i / _skyCols;
        final xv = (sx - cx) / f;
        final b = yv * cp - sp;
        final z1 = -yv * sp - cp;
        final a = xv * cyw - z1 * syw;
        final c = xv * syw + z1 * cyw;
        var d = math.atan2(a, -c) - az0;
        while (d > math.pi) {
          d -= 2 * math.pi;
        }
        while (d < -math.pi) {
          d += 2 * math.pi;
        }
        final el = math.min(0.0, math.atan2(b, math.sqrt(a * a + c * c)));
        fpos[k] = sx;
        fpos[k + 1] = sy;
        ftex[k] = (0.5 + (az0 + d) / (2 * math.pi)) * fw;
        ftex[k + 1] = (-el / (math.pi / 2)) * fh;
        k += 2;
      }
    }
    final v2 = ui.Vertices.raw(ui.VertexMode.triangles, fpos, textureCoordinates: ftex, indices: _skyIdx);
    canvas.drawVertices(v2, BlendMode.srcOver, _skyPaint..shader = far);
    v2.dispose();
  }

  /// The ground the scene stands on: the real grain of the place's ground (a picture cut from its photo, repeated twice
  /// over at two sizes and turned, so no pattern shows), in the colour the photo's ground has in each direction. It lies
  /// under the boards (a wide round patch), along the road (a strip on each side of it, out to the horizon) and wherever
  /// the camera looks steeply down (more of it the higher the camera flies), and it stays where it is when the camera
  /// flies, so the boards and the road stand still. Round its edges it melts into the
  /// photo's own ground (drawn with the sky), which has the same grain and colour there, so no edge is seen.
  /// The screen below the horizon is cut into rows that each lie at one distance from the camera (closer together far
  /// away) and into columns, and each corner works out its point of the ground.
  void _paintPanoramaGround(Canvas canvas, Size size, NgmyPanorama pl) {
    final plate = pl.plateShader, plateOver = pl.plateOverShader;
    if (plate == null) return;
    final w = size.width, h = size.height;
    final f = math.min(w, h) * 1.15 * cam.lens;
    final cx = w / 2, cy = h / 2;
    final cyw = math.cos(cam.yaw), syw = math.sin(cam.yaw), cp = math.cos(cam.pitch), sp = math.sin(cam.pitch);
    final ex = cam.target.x - cam.dist * cp * syw, ey = cam.target.y + cam.dist * sp, ez = cam.target.z + cam.dist * cp * cyw;
    if (ey <= 0.5) return;
    double ramp(double v, double a, double b) {
      final t = ((v - a) / (b - a)).clamp(0.0, 1.0);
      return t * t * (3 - 2 * t);
    }

    // How near (one over the distance) the ground is at a row of the screen; 0 or less is the sky.
    double invZ(double sy) => ((sy - cy) * cp + f * sp) / (f * ey);
    final nearInv = invZ(h + 4);
    if (nearInv <= 0) return;
    final zNear = math.max(1.0, 1 / nearInv);
    final topInv = invZ(-4);
    // Out to where the ground is seen half a degree below the horizon (the strip along the road goes that far).
    final zFar = math.min(topInv > 0 ? 1 / topInv : double.infinity, ey / math.tan(0.5 * math.pi / 180) * 1.2);
    if (zFar <= zNear) return;
    final rows = (math.log(zFar / zNear) / math.log(1.12)).ceil().clamp(2, _floorRowsMax);
    final q = math.pow(zFar / zNear, 1 / rows).toDouble();
    final cpRow = math.max(cp, 0.02);
    final tint = pl.tint;
    final r0 = pl.plateRadius * 0.6, r1 = pl.plateRadius * 1.2;
    // From high up the photo's own ground (taken at a person's height) would look far too big, so the higher the
    // camera, the more of the ground below it is the real ground too: from near the ground only straight below, from
    // high up everything but the last few degrees before the horizon.
    final steep = 40 - 34 * ramp(ey, 120, 900);
    final hasStrip = pl.stripZ1 > pl.stripZ0;
    const cols = _floorCols;
    final pos = _gPos, tex = _gTex, col = _gCol, col2 = _gCol2, add = _gAdd, add2 = _gAdd2;
    var brighter = false;
    var k = 0, n = 0;
    for (var j = 0; j <= rows; j++) {
      final z = zNear * math.pow(q, j);
      // The row of the screen where the ground is this far away.
      final rowY = cy + (f * ey / z - f * sp) / cpRow;
      final yc = -(rowY - cy) / f * z;
      for (var i = 0; i <= cols; i++) {
        final sx = -4 + (w + 8) * i / cols;
        final xc = (sx - cx) / f * z;
        final z1 = -yc * sp - z * cp;
        final wx = ex + xc * cyw - z1 * syw, wz = ez + xc * syw + z1 * cyw;
        final dx = wx - pl.plateX, dz = wz - pl.plateZ;
        // Under the boards, along the road, and wherever the camera looks steeply down.
        final down = math.atan2(ey, math.sqrt((wx - ex) * (wx - ex) + (wz - ez) * (wz - ez))) * 180 / math.pi;
        var a = math.max(1 - ramp(math.sqrt(dx * dx + dz * dz), r0, r1), ramp(down, steep * 0.7, steep));
        if (hasStrip) {
          final out = wz < pl.stripZ0 ? pl.stripZ0 - wz : (wz > pl.stripZ1 ? wz - pl.stripZ1 : 0.0);
          a = math.max(a, 1 - ramp(out, 120, 420));
        }
        // How much brighter or darker the photo's ground is in this direction (as seen from where the photo was taken)
        // than the picture: up to 1 by darkening the picture, above 1 by adding more of it on top.
        var fr = 1.0, fg = 1.0, fb = 1.0;
        // Under the boards the ground keeps its own colour; towards the edges of the patch it takes the photo's.
        final dc = math.sqrt(dx * dx + dz * dz);
        final tw = ramp(dc, r0 * 0.5, r0 * 1.4);
        if (tint != null && tint.length >= 3 && tw > 0) {
          final m = tint.length ~/ 3;
          final u = (math.atan2(dx, -dz) / (2 * math.pi) + 0.5) * m;
          final i0 = u.floor() % m, i1 = (i0 + 1) % m;
          final t = u - u.floorToDouble();
          fr = tint[i0 * 3] + (tint[i1 * 3] - tint[i0 * 3]) * t;
          fg = tint[i0 * 3 + 1] + (tint[i1 * 3 + 1] - tint[i0 * 3 + 1]) * t;
          fb = tint[i0 * 3 + 2] + (tint[i1 * 3 + 2] - tint[i0 * 3 + 2]) * t;
          fr = 1 + (fr - 1) * tw;
          fg = 1 + (fg - 1) * tw;
          fb = 1 + (fb - 1) * tw;
        }
        int rgbOf(double r, double g, double b) => ((r.clamp(0.0, 1.0) * 255).round() << 16) | ((g.clamp(0.0, 1.0) * 255).round() << 8) | (b.clamp(0.0, 1.0) * 255).round();
        final rgb = rgbOf(fr, fg, fb), more = rgbOf(fr - 1, fg - 1, fb - 1);
        if (more != 0) brighter = true;
        pos[k] = sx;
        pos[k + 1] = rowY;
        tex[k] = wx;
        tex[k + 1] = wz;
        col[n] = ((a * 255).round() << 24) | rgb;
        col2[n] = ((a * 120).round() << 24) | rgb;
        add[n] = ((a * 255).round() << 24) | more;
        add2[n] = ((a * 120).round() << 24) | more;
        k += 2;
        n++;
      }
    }
    final idx = Uint16List.sublistView(_gIdx, 0, rows * cols * 6);
    final p = Float32List.sublistView(pos, 0, k), t = Float32List.sublistView(tex, 0, k);
    void layer(ui.Shader sh, Int32List c, Int32List extra) {
      final v = ui.Vertices.raw(ui.VertexMode.triangles, p, textureCoordinates: t, colors: Int32List.sublistView(c, 0, n), indices: idx);
      canvas.drawVertices(v, BlendMode.modulate, _platePaint..shader = sh);
      v.dispose();
      if (!brighter) return;
      // Where the photo's ground is brighter than the picture: more of the picture added on top.
      final v2 = ui.Vertices.raw(ui.VertexMode.triangles, p, textureCoordinates: t, colors: Int32List.sublistView(extra, 0, n), indices: idx);
      canvas.drawVertices(v2, BlendMode.modulate, _plateAddPaint..shader = sh);
      v2.dispose();
    }

    layer(plate, col, add);
    if (plateOver != null) layer(plateOver, col2, add2);
  }

  @override
  void paint(Canvas canvas, Size size) {
    hits._beginFrame();
    _blank = 0;
    _releaseRetiredPics();
    final place = panorama != null && !panorama!._disposed ? panorama : null;
    if (place != null) {
      _paintPanorama(canvas, size, place);
      _paintPanoramaGround(canvas, size, place);
    } else if (sky) {
      _paintSky(canvas, size);
    } else {
      canvas.drawRect(Offset.zero & size, Paint()..shader = LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color.lerp(background, Colors.white, 0.06)!, background]).createShader(Offset.zero & size));
    }
    final w = size.width, h = size.height;
    final f = math.min(w, h) * 1.15 * cam.lens;
    final cx = w / 2, cy = h / 2;
    final cyw = math.cos(cam.yaw), syw = math.sin(cam.yaw), cp = math.cos(cam.pitch), sp = math.sin(cam.pitch);
    V3 rotN(V3 q) {
      final x1 = q.x * cyw + q.z * syw;
      final z1 = -q.x * syw + q.z * cyw;
      // The camera looks down the minus z axis: things with a bigger z are closer, so depth runs the other way.
      return V3(x1, q.y * cp - z1 * sp, -(q.y * sp + z1 * cp));
    }

    V3 toCam(V3 p) {
      final r = rotN(p - cam.target);
      return V3(r.x, r.y, r.z + cam.dist);
    }

    var outside = false;
    var roomDepth = 0.0;
    final sh = scene.shell;
    if (sh != null) {
      final ex = cam.target.x - cam.dist * cp * syw, ez = cam.target.z + cam.dist * cp * cyw;
      outside = ex < sh.$1 - 1 || ex > sh.$2 + 1 || ez < sh.$3 - 1 || (scene.closedShell && ez > sh.$4 + 1);
      // Seen from outside, the walls nearer to you than the middle of the room are left out (a doll's house), so nothing inside is ever hidden.
      if (outside) roomDepth = toCam(V3((sh.$1 + sh.$2) / 2, 40, (sh.$3 + sh.$4) / 2)).z;
    }
    final wallSum = <int, double>{}, wallN = <int, int>{};
    if (outside) {
      for (final p in scene.polys) {
        if (p.order != 0 || p.group == 0) continue;
        var z = 0.0;
        for (final v in p.pts) {
          z += toCam(v).z;
        }
        wallSum[p.group] = (wallSum[p.group] ?? 0) + z / p.pts.length;
        wallN[p.group] = (wallN[p.group] ?? 0) + 1;
      }
    }
    final reach = scene.farMin <= 0 ? 0.0 : 1800 + (scene.farMin - 1800) * ((cam.dist - 200) / 600).clamp(0.0, 1.0);
    final far = math.max(math.max(cam.dist * 2.4 + 450, reach), cam.farExtra);
    // What is off the screen is not drawn, but it still counts for the sorting of the piece it belongs to.
    final offZ = <int, double>{}, offN = <int, int>{};
    final toLight = _toLight.unit;
    final half = (toLight + const V3(0, 0, -1)).unit;
    // The list and the faces in it are kept and used again each frame (thousands of new objects 20 times a second
    // kept the phone busy clearing memory, which showed as the game pausing now and then).
    final drawn = _drawnFaces..clear();
    _facesUsed = 0;
    final dyn = dynamicPolys == null ? const <Poly>[] : dynamicPolys!(time);
    // The camera turned into plain numbers once, so the thousands of faces below cost no objects to work out.
    final tgx = cam.target.x, tgy = cam.target.y, tgz = cam.target.z, camDist = cam.dist;
    final lx = toLight.x, ly = toLight.y, lz = toLight.z, hx = half.x, hy = half.y, hz = half.z;
    // The light of the place the scene stands in (white when there is none).
    final lr = place == null ? 1.0 : place.light.r, lg = place == null ? 1.0 : place.light.g, lb = place == null ? 1.0 : place.light.b;
    var cxs = Float64List(24), cys = Float64List(24), czs = Float64List(24), sxs = Float64List(24), sys = Float64List(24);
    void facePoly(Poly p, int seqNo, [Mover3? mv]) {
      if (layerOn != null && !layerOn!(p.layer)) return;
      final pts = p.pts;
      // A moving piece: its faces are moved (and turned round) here, so they are never built again.
      final flip = mv != null && mv.back;
      final mx = mv?.x ?? 0.0, my = mv?.y ?? 0.0, mz = mv?.z ?? 0.0;
      var cnt = pts.length;
      if (cnt > cxs.length) {
        cxs = Float64List(cnt * 2);
        cys = Float64List(cnt * 2);
        czs = Float64List(cnt * 2);
        sxs = Float64List(cnt * 2);
        sys = Float64List(cnt * 2);
      }
      var allNear = true;
      for (var i = 0; i < cnt; i++) {
        final q = pts[i];
        final dx = (flip ? -q.x : q.x) + mx - tgx, dy = q.y + my - tgy, dz = (flip ? -q.z : q.z) + mz - tgz;
        final x1 = dx * cyw + dz * syw;
        final z1 = -dx * syw + dz * cyw;
        cxs[i] = x1;
        cys[i] = dy * cp - z1 * sp;
        final zc = -(dy * sp + z1 * cp) + camDist;
        czs[i] = zc;
        if (zc < 0.5) allNear = false;
      }
      // A face that looks away is dropped before anything else is worked out (it is about half of them).
      final pn = p.n;
      final pnx = flip ? -pn.x : pn.x, pnz = flip ? -pn.z : pn.z;
      final nz1 = -pnx * syw + pnz * cyw;
      var nX = pnx * cyw + pnz * syw, nY = pn.y * cp - nz1 * sp, nZ = -(pn.y * sp + nz1 * cp);
      final away = nX * cxs[0] + nY * cys[0] + nZ * czs[0] > 0;
      if (away && !p.twoSided) return;
      if (away) {
        nX = -nX;
        nY = -nY;
        nZ = -nZ;
      }
      if (!allNear) {
        final cp3 = _clipNear([for (var i = 0; i < cnt; i++) V3(cxs[i], cys[i], czs[i])]);
        if (cp3.length < 3) return;
        cnt = cp3.length;
        if (cnt > cxs.length) {
          cxs = Float64List(cnt * 2);
          cys = Float64List(cnt * 2);
          czs = Float64List(cnt * 2);
          sxs = Float64List(cnt * 2);
          sys = Float64List(cnt * 2);
        }
        for (var i = 0; i < cnt; i++) {
          cxs[i] = cp3[i].x;
          cys[i] = cp3[i].y;
          czs[i] = cp3[i].z;
        }
      } else if (cnt < 3) {
        return;
      }
      var zsum = 0.0, nearest = double.infinity;
      var pxMin = double.infinity, pxMax = -double.infinity, pyMin = double.infinity, pyMax = -double.infinity;
      for (var i = 0; i < cnt; i++) {
        final z = czs[i];
        zsum += z;
        if (z < nearest) nearest = z;
        final x = cx + cxs[i] * f / z, y = cy - cys[i] * f / z;
        sxs[i] = x;
        sys[i] = y;
        if (x < pxMin) pxMin = x;
        if (x > pxMax) pxMax = x;
        if (y < pyMin) pyMin = y;
        if (y > pyMax) pyMax = y;
      }
      final zMid = zsum / cnt;
      // A small part is drawn nearer only from the side it is mounted on (see [Poly.biasDir]).
      var bias = p.bias;
      final bd = p.biasDir;
      if (bias != 0 && bd != null) {
        final bdx = flip ? -bd.x : bd.x, bdz = flip ? -bd.z : bd.z;
        final bz1 = -bdx * syw + bdz * cyw;
        final bX = bdx * cyw + bdz * syw, bY = bd.y * cp - bz1 * sp, bZ = -(bd.y * sp + bz1 * cp);
        // The mounting side faces you when it points back towards the camera from the part.
        if (bX * cxs[0] + bY * cys[0] + bZ * czs[0] >= 0) bias = 0;
      }
      if (outside && p.order == 0 && (p.group != 0 ? wallSum[p.group]! / wallN[p.group]! : zMid) < roomDepth) return;
      if (nearest > far) return;
      // A face smaller than a pixel cannot be seen: it costs nothing to leave it out.
      final bw = pxMax - pxMin, bh = pyMax - pyMin;
      if (bw < 0.6 && bh < 0.6) return;
      if (pxMax < -8 || pxMin > w + 8 || pyMax < -8 || pyMin > h + 8) {
        if (p.group != 0) {
          offZ[p.group] = (offZ[p.group] ?? 0) + zMid - bias;
          offN[p.group] = (offN[p.group] ?? 0) + 1;
        }
        return;
      }
      final lam = math.max(0.0, nX * lx + nY * ly + nZ * lz);
      var shade = 0.56 + 0.58 * lam;
      var spec = 0.0;
      if (p.shine > 0) spec = math.pow(math.max(0.0, nX * hx + nY * hy + nZ * hz), 28) * p.shine;
      var col = p.color;
      if (highlight != 0 && p.id == highlight) {
        col = Color.lerp(col, const Color(0xFF67E8F9), 0.28 + 0.14 * math.sin(time * 6))!;
        shade += 0.12;
      }
      final lit = p.glow;
      final r = lit ? (col.r * 255).round() : ((col.r * 255 * shade + 255 * spec * 0.55) * lr).clamp(0.0, 255.0).round();
      final g = lit ? (col.g * 255).round() : ((col.g * 255 * shade + 255 * spec * 0.55) * lg).clamp(0.0, 255.0).round();
      final b = lit ? (col.b * 255).round() : ((col.b * 255 * shade + 255 * spec * 0.55) * lb).clamp(0.0, 255.0).round();
      // The corners go into one shared list of numbers (no shape object per face).
      final start = hits._reserve(cnt);
      final xy = hits._xy;
      for (var i = 0; i < cnt; i++) {
        xy[start + i * 2] = sxs[i];
        xy[start + i * 2 + 1] = sys[i];
      }
      final face = _plainFace(((p.alpha * 255).round().clamp(0, 255) << 24) | (r << 16) | (g << 8) | b, zMid - bias, p.id, p.alpha < 0.99, p.id == highlight && highlight != 0, p.order, p.group);
      face.start = start;
      face.count = cnt;
      // A face only a couple of pixels wide needs no outline to close the seams round it.
      face.tiny = bw < 2.0 && bh < 2.0;
      drawn.add(face);
      face.seq = seqNo;
    }

    // The still part of the scene is cut into little blocks once; a block that is wholly behind you, too far, or off the side of the screen costs one test instead of one test per face.
    final still = scene.polys;
    final blocks = still.length > 1500 ? _blocksOf(scene) : null;
    if (blocks == null) {
      for (var i = 0; i < still.length; i++) {
        facePoly(still[i], i);
      }
    } else {
      for (final blk in blocks.blocks) {
        if (!blk.always) {
          var anyNear = false, allBeyond = true, anyBehind = false;
          var sxLo = double.infinity, sxHi = -double.infinity, syLo = double.infinity, syHi = -double.infinity;
          for (var k = 0; k < 8; k++) {
            final dx = (k & 1 == 0 ? blk.x0 : blk.x1) - tgx, dy = (k & 2 == 0 ? blk.y0 : blk.y1) - tgy, dz = (k & 4 == 0 ? blk.z0 : blk.z1) - tgz;
            final x1 = dx * cyw + dz * syw;
            final z1 = -dx * syw + dz * cyw;
            final yc = dy * cp - z1 * sp;
            final zc = -(dy * sp + z1 * cp) + camDist;
            if (zc <= far) allBeyond = false;
            if (zc < 1.0) {
              anyBehind = true;
              continue;
            }
            anyNear = true;
            final sx = cx + x1 * f / zc, sy = cy - yc * f / zc;
            if (sx < sxLo) sxLo = sx;
            if (sx > sxHi) sxHi = sx;
            if (sy < syLo) syLo = sy;
            if (sy > syHi) syHi = sy;
          }
          if (allBeyond) continue;
          if (!anyNear) continue;
          if (!anyBehind && (sxHi < -40 || sxLo > w + 40 || syHi < -40 || syLo > h + 40)) continue;
        }
        for (var k = 0; k < blk.polys.length; k++) {
          facePoly(blk.polys[k], blk.index[k]);
        }
      }
    }
    for (var i = 0; i < dyn.length; i++) {
      facePoly(dyn[i], still.length + i);
    }
    if (movers != null) {
      var seq = still.length + dyn.length;
      for (final m in movers!(time)) {
        if (m.hidden) continue;
        for (final p in m.polys) {
          facePoly(p, seq++, m);
        }
      }
    }
    final allScreens = dynamicScreens == null ? scene.screens : [...scene.screens, ...dynamicScreens!(time)];
    // Painting a picture (an ad) is the dearest thing in a frame, so only the biggest few are painted in full and the small, far ones are a flat colour.
    final areas = <double>[];
    final fullAt = <double>[0.0];
    // How many ad pictures may be made fresh in this frame (the rest show the one made a moment ago).
    // At most two screens are recorded again in one frame (more made some frames stutter); the rest show the last one.
    final budget = <int>[2, 0, _kFirstPicsPerFrame];
    final nStatic = scene.screens.length;
    for (var si = 0; si < allScreens.length; si++) {
      final sq = allScreens[si];
      final isStatic = si < nStatic;
      final q = [for (final v in sq.corners) toCam(v)];
      final mid = (q[0] + q[1] + q[2] + q[3]) * 0.25;
      final n = rotN((sq.corners[3] - sq.corners[0]).cross(sq.corners[1] - sq.corners[0]));
      if (n.dot(mid) > 0 && !sq.twoSided) continue;
      if (mid.z > far) continue;
      if (q.every((v) => v.z >= 1)) {
        final pts = [for (final v in q) Offset(cx + v.x * f / v.z, cy - v.y * f / v.z)];
        var qx0 = double.infinity, qx1 = -double.infinity, qy0 = double.infinity, qy1 = -double.infinity;
        for (final o in pts) {
          if (o.dx < qx0) qx0 = o.dx;
          if (o.dx > qx1) qx1 = o.dx;
          if (o.dy < qy0) qy0 = o.dy;
          if (o.dy > qy1) qy1 = o.dy;
        }
        if (qx1 < -8 || qx0 > w + 8 || qy1 < -8 || qy0 > h + 8) {
          if (sq.group != 0) {
            offZ[sq.group] = (offZ[sq.group] ?? 0) + mid.z - sq.bias;
            offN[sq.group] = (offN[sq.group] ?? 0) + 1;
          }
          continue;
        }
        final path = Path()..addPolygon(pts, true);
        final qb = path.getBounds();
        final area = qb.width * qb.height;
        areas.add(area);
        drawn.add(_Face(path, 0, mid.z - sq.bias, sq.id, false, false, (c) {
          // Every screen shows a picture of its ad that is made again a few times a second (often for the big near
          // ones, less for the small far ones) and reused in between, so a room full of TVs stays smooth.
          final big = area >= fullAt[0];
          final key = isStatic ? sq : 'moving:${si - nStatic}:${sq.width}x${sq.height}';
          // The screen's drawing is recorded a few times a second and played straight onto the screen's four corners.
          // (It used to be turned into a picture of pixels first, which cost about 50 ms in each frame of the city.)
          final pic = _screenPicture(key, sq, time, fps: big ? 10 : (isStatic ? 4 : 8), budget: budget);
          if (pic != null) {
            _drawPictureQuad(c, pic, sq, pts);
          } else {
            _blank++;
            c.drawPath(path, Paint()..color = const Color(0xFF1F2937));
          }
        }, sq.order, sq.group));
        continue;
      }
      // A corner is behind the camera (a big screen seen from close by): cut the screen into little patches and draw the ones in front, so it never switches off.
      const nx = 8, ny = 6;
      V3 at(double u, double v) => V3.lerp(V3.lerp(q[0], q[1], u), V3.lerp(q[3], q[2], u), v);
      final cells = <(int, int, List<Offset>)>[];
      final path = Path();
      for (var j = 0; j < ny; j++) {
        for (var i = 0; i < nx; i++) {
          final cs = [at(i / nx, j / ny), at((i + 1) / nx, j / ny), at((i + 1) / nx, (j + 1) / ny), at(i / nx, (j + 1) / ny)];
          if (cs.any((v) => v.z < 1)) continue;
          final pts = [for (final v in cs) Offset(cx + v.x * f / v.z, cy - v.y * f / v.z)];
          cells.add((i, j, pts));
          path.addPolygon(pts, true);
        }
      }
      if (cells.isEmpty) continue;
      final cellKey = isStatic ? sq : 'moving:${si - nStatic}:${sq.width}x${sq.height}';
      drawn.add(_Face(path, 0, mid.z - sq.bias, sq.id, false, false, (c) {
        // Up close the screen is cut into patches; they all show parts of one picture of the ad (not the ad drawn again for each patch).
        // The same recorded drawing as from further away, played into each patch. It used to be turned into a picture
        // of up to a million pixels 12 times a second, and the phone waited for each one: the board stuttered up close.
        final pic = _screenPicture(cellKey, sq, time, fps: 10, budget: budget);
        if (pic != null) {
          _drawPictureCells(c, pic, sq, cells, nx, ny);
        } else {
          _blank++;
        }
      }, sq.order, sq.group));
    }
    areas.sort((a, b) => b.compareTo(a));
    fullAt[0] = areas.length > 6 ? areas[5] : 0.0;
    // Far to near inside each tier. A grouped part is sorted as one piece by the middle of the whole part.
    final gz = Map<int, double>.of(offZ), gn = Map<int, int>.of(offN);
    for (final f in drawn) {
      if (f.group != 0) {
        gz[f.group] = (gz[f.group] ?? 0) + f.z;
        gn[f.group] = (gn[f.group] ?? 0) + 1;
      }
    }
    // A picture (an ad, a TV) comes after the faces of the scene, so inside its frame it is drawn on top of the board behind it.
    var nextSeq = still.length + dyn.length;
    for (var i = 0; i < drawn.length; i++) {
      final d = drawn[i];
      if (d.draw != null) d.seq = nextSeq++;
      d.key = d.group != 0 ? gz[d.group]! / gn[d.group]! : d.z;
    }
    drawn.sort((a, b) {
      final c = a.order.compareTo(b.order);
      if (c != 0) return c;
      final k = b.key.compareTo(a.key);
      return k != 0 ? k : a.seq.compareTo(b.seq);
    });
    lastDrawn = drawn.length;
    final fill = Paint()..style = PaintingStyle.fill;
    final edge = Paint()..style = PaintingStyle.stroke..strokeWidth = 0.8;
    final xy = hits._xy;
    Path facePath(_Face d) => d.path ?? hits._pathOf(d.start, d.count);
    // The faces are drawn in big batches of triangles (one call for hundreds of faces) instead of two drawing calls
    // per face. On a sharp phone screen that is many times faster. A computer screen (fewer pixels per point) with a
    // small scene keeps the old way, a face at a time with soft edges, where the steps along an edge would show.
    final classic = _devicePixelRatio() < 1.75 && drawn.length <= 900;
    final batch = _batch;
    batch.n = 0;
    void flush() {
      if (batch.n == 0) return;
      final v = ui.Vertices.raw(ui.VertexMode.triangles, Float32List.sublistView(batch.pos, 0, batch.n * 2), colors: Int32List.sublistView(batch.col, 0, batch.n));
      canvas.drawVertices(v, BlendMode.dst, _vertexPaint);
      v.dispose();
      batch.n = 0;
    }

    for (final d in drawn) {
      if (d.draw != null) {
        flush();
        d.draw!(canvas);
        if (d.id != 0) hits._addPath(d.path!, d.id);
        continue;
      }
      if (classic || d.see) {
        // See-through faces (glass, water) are drawn one by one so they blend over what is behind them.
        flush();
        final path = facePath(d);
        fill.color = Color(d.color);
        canvas.drawPath(path, fill);
        if (classic && !d.see && !d.tiny) {
          edge.color = Color(d.color);
          canvas.drawPath(path, edge);
        }
      } else {
        // A face of n corners is n - 2 triangles sharing its first corner.
        final cnt = d.count, s = d.start;
        final argb = d.color;
        batch.ensure((cnt - 2) * 3);
        final pos = batch.pos, col = batch.col;
        var k = batch.n;
        for (var i = 1; i + 1 < cnt; i++) {
          pos[k * 2] = xy[s];
          pos[k * 2 + 1] = xy[s + 1];
          col[k++] = argb;
          pos[k * 2] = xy[s + i * 2];
          pos[k * 2 + 1] = xy[s + i * 2 + 1];
          col[k++] = argb;
          pos[k * 2] = xy[s + i * 2 + 2];
          pos[k * 2 + 1] = xy[s + i * 2 + 3];
          col[k++] = argb;
        }
        batch.n = k;
      }
      if (d.id != 0) hits._addFace(d.start, d.count, d.id);
    }
    flush();
    lastBlankScreens = _blank;
    // A bright outline around the object that is selected.
    if (highlight != 0) {
      final o = Paint()..style = PaintingStyle.stroke..strokeWidth = 1.4..color = Colors.white.withValues(alpha: 0.35 + 0.25 * math.sin(time * 6));
      for (final d in drawn) {
        if (d.glow) canvas.drawPath(facePath(d), o);
      }
    }
    for (final l in scene.labels) {
      final v = toCam(l.at);
      if (v.z < 1) continue;
      final p = Offset(cx + v.x * f / v.z, cy - v.y * f / v.z);
      final tp = TextPainter(text: TextSpan(text: l.text, style: TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.w900)), textDirection: TextDirection.ltr)..layout();
      final r = RRect.fromRectAndRadius(Rect.fromCenter(center: p, width: tp.width + 14, height: tp.height + 8), const Radius.circular(10));
      canvas.drawRRect(r, Paint()..color = l.color.withValues(alpha: 0.92));
      canvas.drawRRect(r, Paint()..style = PaintingStyle.stroke..strokeWidth = 1..color = Colors.white70);
      tp.paint(canvas, p - Offset(tp.width / 2, tp.height / 2));
      if (l.id != 0) hits._addPath(Path()..addRRect(r), l.id);
    }
  }

  @override
  bool shouldRepaint(covariant Scene3DPainter old) => true;
}

/// Cuts a face against the near plane so that close-up views of big walls still draw.
List<V3> _clipNear(List<V3> pts, {double near = 0.5}) {
  var allIn = true;
  var allOut = true;
  for (final v in pts) {
    if (v.z >= near) {
      allOut = false;
    } else {
      allIn = false;
    }
  }
  if (allIn) return pts;
  if (allOut) return const [];
  final out = <V3>[];
  for (var i = 0; i < pts.length; i++) {
    final a = pts[i], b = pts[(i + 1) % pts.length];
    final ain = a.z >= near, bin = b.z >= near;
    if (ain) out.add(a);
    if (ain != bin) out.add(V3.lerp(a, b, (near - a.z) / (b.z - a.z)));
  }
  return out;
}


/// Paints [sq] flat onto the four screen points [p] (top left, top right, bottom right, bottom left).
/// The matrix that lays a picture of [w] by [h] on the four screen points [p] (top left, top right, bottom right, bottom left).
Matrix4? _quadMatrix(List<Offset> p, double w, double h) {
  final x0 = p[0].dx, y0 = p[0].dy, x1 = p[1].dx, y1 = p[1].dy, x2 = p[2].dx, y2 = p[2].dy, x3 = p[3].dx, y3 = p[3].dy;
  final dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  final dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  double a, b, d, e, g = 0, hh = 0;
  if (dx3.abs() < 1e-9 && dy3.abs() < 1e-9) {
    a = x1 - x0;
    b = x3 - x0;
    d = y1 - y0;
    e = y3 - y0;
  } else {
    final den = dx1 * dy2 - dx2 * dy1;
    if (den.abs() < 1e-9) return null;
    g = (dx3 * dy2 - dx2 * dy3) / den;
    hh = (dx1 * dy3 - dx3 * dy1) / den;
    a = x1 - x0 + g * x1;
    b = x3 - x0 + hh * x3;
    d = y1 - y0 + g * y1;
    e = y3 - y0 + hh * y3;
  }
  return Matrix4(a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, x0, y0, 0, 1);
}

double _devicePixelRatio() {
  try {
    final views = ui.PlatformDispatcher.instance.views;
    return views.isEmpty ? 2.0 : views.first.devicePixelRatio;
  } catch (_) {
    return 2.0;
  }
}

class _AdPic {
  _AdPic(this.bucket, this.picture);
  final int bucket;
  final ui.Picture picture;
}

/// The latest recorded drawings of the screens, the most recently used last.
final Map<Object, _AdPic> _adPics = <Object, _AdPic>{};
// Enough for every screen of the city (about 200) and the moving ones. With room for only 48, a view that showed more of
// them kept throwing out the pictures it was about to use, and with two made a frame most of those screens stayed black.
// A recorded drawing is a short list of drawing steps, not pixels, so keeping them all costs little memory.
const int _kMaxAdPics = 400;

/// How many screens that have never had a picture may get their first one in a frame, besides the two made fresh.
const int _kFirstPicsPerFrame = 8;

/// The recorded drawing of [sq] for this moment: recorded again when it is time ([fps] times a second) and the frame
/// still has recordings left in [budget], otherwise the one recorded a moment ago.
ui.Picture? _screenPicture(Object key, ScreenQuad sq, double time, {required double fps, required List<int> budget}) {
  // A still one is recorded again only every 2 seconds (so a logo that finishes loading still appears).
  final bucket = sq.still ? (time / 2).floor() : (time * fps).floor();
  final have = _adPics.remove(key);
  if (have != null) _adPics[key] = have;
  // A screen with no picture at all may use the frame's allowance for first pictures, so it is never left black for long.
  final first = have == null && budget[0] <= 0 && budget.length > 2 && budget[2] > 0;
  if ((have == null || have.bucket != bucket) && (budget[0] > 0 || first)) {
    if (first) {
      budget[2]--;
    } else {
      budget[0]--;
    }
    final rec = ui.PictureRecorder();
    final c = Canvas(rec);
    c.clipRect(Rect.fromLTWH(0, 0, sq.width, sq.height));
    ngmyMakingScreenPicture = true;
    try {
      sq.paint(c, Size(sq.width, sq.height), time);
    } finally {
      ngmyMakingScreenPicture = false;
    }
    final pic = rec.endRecording();
    // The old recording may still be in a frame on its way to the screen: let it go a moment later.
    final old = have?.picture;
    if (old != null) _retiredPics.add(old);
    _adPics[key] = _AdPic(bucket, pic);
    while (_adPics.length > _kMaxAdPics) {
      _retiredPics.add(_adPics.remove(_adPics.keys.first)!.picture);
    }
    return pic;
  }
  return have?.picture;
}

/// How many 3D views are open. When the last one closes, what the game kept to draw fast is let go (see [ngmy3dReleaseKept]).
int _openViews = 0;

/// Lets go of the screen recordings and the kept poses of the people once no 3D view is open, so the memory the game used
/// goes back to the rest of the app (on a phone a page that keeps too much is closed by the browser and starts again).
void ngmy3dReleaseKept() {
  for (final a in _adPics.values) {
    _retiredPics.add(a.picture);
  }
  _adPics.clear();
  GlbAvatar.releaseAllKept();
  // The last frame may still show them: they go after the next frame.
  SchedulerBinding.instance.addPostFrameCallback((_) {
    if (_openViews > 0) return;
    _releaseRetiredPics();
    _releaseRetiredPics();
  });
}

/// Recordings no longer used: a frame on its way to the screen may still show them, so they are let go two frames later.
List<ui.Picture> _retiredPics = [];
List<ui.Picture> _retiredPrev = [];

void _releaseRetiredPics() {
  for (final p in _retiredPrev) {
    p.dispose();
  }
  _retiredPrev = _retiredPics;
  _retiredPics = [];
}

/// A recorded drawing laid on the four corners [p] of a screen.
void _drawPictureQuad(Canvas canvas, ui.Picture pic, ScreenQuad sq, List<Offset> p) {
  final m = _quadMatrix(p, sq.width, sq.height);
  if (m == null) return;
  canvas.save();
  canvas.transform(m.storage);
  canvas.clipRect(Rect.fromLTWH(0, 0, sq.width, sq.height));
  canvas.drawPicture(pic);
  canvas.restore();
}


/// A screen cut into [nx] by [ny] patches (up close, when part of it is behind the camera): each patch plays its own part
/// of the one recorded drawing.
void _drawPictureCells(Canvas canvas, ui.Picture pic, ScreenQuad sq, List<(int, int, List<Offset>)> cells, int nx, int ny) {
  final cw = sq.width / nx, ch = sq.height / ny;
  for (final (i, j, pts) in cells) {
    final m = _quadMatrix(pts, cw, ch);
    if (m == null) continue;
    canvas.save();
    canvas.transform(m.storage);
    canvas.clipRect(Rect.fromLTWH(0, 0, cw, ch));
    canvas.translate(-i * cw, -j * ch);
    canvas.drawPicture(pic);
    canvas.restore();
  }
}

/// The triangles waiting to be drawn in one call: two numbers (x, y) and one colour per corner. Kept between frames.
class _TriBatch {
  Float32List pos = Float32List(6 * 4096);
  Int32List col = Int32List(3 * 4096);
  int n = 0;

  void ensure(int more) {
    final need = n + more;
    if (need <= col.length) return;
    final size = math.max(need, col.length * 2);
    pos = Float32List(size * 2)..setRange(0, n * 2, pos);
    col = Int32List(size)..setRange(0, n, col);
  }
}

final _TriBatch _batch = _TriBatch();
final Paint _vertexPaint = Paint();

/// The faces of the frame being drawn, kept from frame to frame (see [_plainFace]).
final List<_Face> _drawnFaces = [];
final List<_Face> _facePool = [];
int _facesUsed = 0;

/// A plain face (no picture) for this frame: one made in an earlier frame is filled in again when there is one.
/// A frame's faces are used only while it is drawn (what can be tapped is copied out), so they are free again next frame.
_Face _plainFace(int color, double z, int id, bool see, bool glow, int order, int group) {
  if (_facesUsed < _facePool.length) {
    final f = _facePool[_facesUsed++];
    f
      ..color = color
      ..z = z
      ..id = id
      ..see = see
      ..glow = glow
      ..order = order
      ..group = group
      ..seq = 0
      ..key = 0
      ..tiny = false
      ..start = 0
      ..count = 0;
    return f;
  }
  final f = _Face(null, color, z, id, see, glow, null, order, group);
  _facePool.add(f);
  _facesUsed++;
  return f;
}

class _Face {
  _Face(this.path, this.color, this.z, this.id, this.see, this.glow, [this.draw, this.order = 2, this.group = 0]);
  int order;
  int group;
  int seq = 0;
  double key = 0;
  bool tiny = false;
  final void Function(Canvas canvas)? draw;

  /// Only screens (pictures) carry a shape; a plain face keeps its corners in the frame's list of numbers.
  final Path? path;
  int start = 0;
  int count = 0;
  /// The colour as one number (alpha, red, green, blue).
  int color;
  double z;
  int id;
  bool see;
  bool glow;
}

// ─── The view: turn with a finger, pinch or scroll to zoom, tap to pick ───────

class Scene3DView extends StatefulWidget {
  const Scene3DView({super.key, required this.scene, required this.cam, this.highlight = 0, this.onPick, this.layerOn, this.dynamicPolys, this.dynamicScreens, this.background = const Color(0xFF0E1218), this.overlay, this.onDoubleTap, this.sky = false, this.panorama, this.movers});
  final Scene3D scene;
  final Cam3 cam;
  final int highlight;
  final void Function(int id)? onPick;
  final bool Function(int layer)? layerOn;
  final List<Poly> Function(double t)? dynamicPolys;
  final List<ScreenQuad> Function(double t)? dynamicScreens;
  final Color background;
  final Widget? overlay;
  final bool sky;

  /// A real place round the scene (see [NgmyPanorama]).
  final NgmyPanorama? panorama;

  /// Things that move as one piece (see [Mover3]).
  final List<Mover3> Function(double t)? movers;

  /// A double tap: where on the view (and how big the view is), for "go to where I tapped".
  final void Function(Offset local, Size size)? onDoubleTap;

  @override
  State<Scene3DView> createState() => _Scene3DViewState();
}

class _Scene3DViewState extends State<Scene3DView> with SingleTickerProviderStateMixin {
  late final Ticker _ticker;
  final HitCache _hits = HitCache();
  final ValueNotifier<double> _time = ValueNotifier(0);
  Duration _last = Duration.zero;
  double _lastScale = 1;
  int _lastFingers = 0;
  Offset _lastDouble = Offset.zero;

  // A tap is read from the raw touches, not from the gesture recognisers: a recogniser that also waits for a double tap holds every single tap back (and
  // often drops it), so a box had to be tapped two or three times. This answers on the finger lifting.
  Offset? _downAt;
  Duration _downTime = Duration.zero;
  bool _moved = false;
  int _pointers = 0;

  @override
  void initState() {
    super.initState();
    _openViews++;
    Cam3.loadPrefs();
    _ticker = createTicker((d) {
      final dt = (d - _last).inMicroseconds / 1e6;
      _last = d;
      // After a slow frame the camera carries on gently from where it was (a big step would look like a jolt).
      widget.cam.tick(dt.clamp(0.0, 1 / 30));
      _time.value = d.inMicroseconds / 1e6;
    })..start();
  }

  @override
  void dispose() {
    _ticker.dispose();
    _time.dispose();
    if (--_openViews == 0) ngmy3dReleaseKept();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Listener(
      onPointerSignal: (e) {
        if (e is PointerScrollEvent) widget.cam.zoomBy(1 + e.scrollDelta.dy * 0.0012);
      },
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onScaleStart: (d) {
          _lastScale = 1;
          _lastFingers = d.pointerCount;
        },
        onScaleUpdate: (d) {
          // The pinch is measured from the last step, not from where the gesture began, so putting a finger down or lifting one never throws the zoom back.
          if (d.pointerCount != _lastFingers) {
            _lastFingers = d.pointerCount;
            _lastScale = d.scale;
          }
          if (d.pointerCount >= 2) {
            final f = _lastScale / d.scale;
            _lastScale = d.scale;
            if (f.isFinite && f > 0) widget.cam.zoomBy(f);
          } else {
            widget.cam.orbit(d.focalPointDelta.dx * 0.009 * (Cam3.invertX ? -1 : 1), -d.focalPointDelta.dy * 0.009 * (Cam3.invertY ? -1 : 1));
          }
        },
        onDoubleTapDown: widget.onDoubleTap == null ? null : (d) => _lastDouble = d.localPosition,
        onDoubleTap: widget.onDoubleTap == null ? null : () => widget.onDoubleTap!(_lastDouble, context.size ?? Size.zero),
        child: Stack(fit: StackFit.expand, children: [
          ClipRect(
            child: Listener(
              onPointerDown: (e) {
                _pointers++;
                if (_pointers == 1) {
                  _downAt = e.localPosition;
                  _downTime = e.timeStamp;
                  _moved = false;
                } else {
                  _moved = true;
                }
              },
              onPointerMove: (e) {
                final a = _downAt;
                if (a != null && (e.localPosition - a).distance > 14) _moved = true;
              },
              onPointerCancel: (e) {
                _pointers = math.max(0, _pointers - 1);
                _moved = true;
              },
              onPointerUp: (e) {
                final alone = _pointers == 1;
                _pointers = math.max(0, _pointers - 1);
                final a = _downAt;
                if (alone && !_moved && a != null && (e.timeStamp - _downTime).inMilliseconds < 450) widget.onPick?.call(_hits.pick(e.localPosition));
                if (_pointers == 0) _downAt = null;
              },
              child: RepaintBoundary(
              child: CustomPaint(
                painter: Scene3DPainter(scene: widget.scene, cam: widget.cam, hits: _hits, highlight: widget.highlight, layerOn: widget.layerOn, clock: _time, dynamicPolys: widget.dynamicPolys, dynamicScreens: widget.dynamicScreens, repaint: Listenable.merge([widget.cam, _time]), background: widget.background, sky: widget.sky, panorama: widget.panorama, movers: widget.movers),
                size: Size.infinite,
              ),
            ),
            ),
          ),
          if (widget.overlay != null) widget.overlay!,
        ]),
      ),
    );
  }
}

/// A little block of the still scene: its faces (and where each stood in the scene's list, so the order of equal depths never changes) and the box round them.
class _Block {
  _Block(this.always);
  final bool always;
  final List<Poly> polys = [];
  final List<int> index = [];
  double x0 = double.infinity, x1 = -double.infinity, y0 = double.infinity, y1 = -double.infinity, z0 = double.infinity, z1 = -double.infinity;

  void add(Poly p, int i) {
    polys.add(p);
    index.add(i);
    for (final v in p.pts) {
      if (v.x < x0) x0 = v.x;
      if (v.x > x1) x1 = v.x;
      if (v.y < y0) y0 = v.y;
      if (v.y > y1) y1 = v.y;
      if (v.z < z0) z0 = v.z;
      if (v.z > z1) z1 = v.z;
    }
  }
}

class _Blocks {
  _Blocks(this.blocks);
  final List<_Block> blocks;
}

// Kept by the list of faces, not the scene: a scene that only gets new labels (the people walking about the city) keeps its faces and its blocks.
final Expando<_Blocks> _blockCache = Expando<_Blocks>();

/// Cuts the still faces of a scene into blocks about 60 units wide. Faces of one part (a group) always stay in one block, and a face bigger than a block
/// (the lawn, a wall) goes in a block that is never skipped.
_Blocks _blocksOf(Scene3D scene) {
  final cached = _blockCache[scene.polys];
  if (cached != null) return cached;
  const cell = 60.0;
  final always = _Block(true);
  final cells = <int, _Block>{};
  final groupCell = <int, _Block>{};
  final polys = scene.polys;
  for (var i = 0; i < polys.length; i++) {
    final p = polys[i];
    if (p.group != 0 && groupCell[p.group] != null) {
      groupCell[p.group]!.add(p, i);
      continue;
    }
    var lox = double.infinity, hix = -double.infinity, loy = double.infinity, hiy = -double.infinity, loz = double.infinity, hiz = -double.infinity;
    for (final v in p.pts) {
      if (v.x < lox) lox = v.x;
      if (v.x > hix) hix = v.x;
      if (v.y < loy) loy = v.y;
      if (v.y > hiy) hiy = v.y;
      if (v.z < loz) loz = v.z;
      if (v.z > hiz) hiz = v.z;
    }
    final big = hix - lox > cell * 1.5 || hiy - loy > cell * 1.5 || hiz - loz > cell * 1.5;
    if (big) {
      always.add(p, i);
      continue;
    }
    final key = ((((lox / cell).floor() + 4096) * 8192 + ((loy / cell).floor() + 4096)) * 8192) + ((loz / cell).floor() + 4096);
    final blk = cells.putIfAbsent(key, () => _Block(false));
    blk.add(p, i);
    if (p.group != 0) groupCell[p.group] = blk;
  }
  final out = _Blocks([always, ...cells.values]);
  _blockCache[scene.polys] = out;
  return out;
}

/// A real sink in a counter, so it reads as a sink and not as a table with a plate on it: the counter has a hole, the basin goes DOWN into it (four walls
/// and a floor, with a drain), and the faucet stands behind it. The counter spans [cw] by [cd] and is [t] thick with its top at [top]; the basin is
/// [bw] by [bd] and [depth] deep, nearer the front of the counter (+z) so there is room behind it for the faucet. [wt] is the thickness of the basin walls.
extension SinkBuilder on MeshBuilder {
  void sink({required double x, required double z, required double top, required double cw, required double cd, required double bw, required double bd, required double depth, required Color counter, required Color bowl, bool faucet = true, double t = 2.0, double wt = 0.6, int split = 1, Color chrome = const Color(0xFFC9CED6)}) {
    final sideW = (cw - bw) / 2;
    final frontD = math.max(wt * 2, (cd - bd) * 0.3), backD = cd - bd - frontD;
    final cy = top - t / 2;
    // The counter, with a hole in it.
    // The pieces leave out the faces that touch each other, so nothing dark shows between them from any side.
    box(V3(x - (cw / 2 - sideW / 2), cy, z), V3(sideW, t, cd), counter, shine: 0.5, split: split, skip: 4);
    box(V3(x + (cw / 2 - sideW / 2), cy, z), V3(sideW, t, cd), counter, shine: 0.5, split: split, skip: 8);
    box(V3(x, cy, z - cd / 2 + backD / 2), V3(bw, t, backD), counter, shine: 0.5, split: split, skip: 4 + 8 + 1);
    box(V3(x, cy, z + cd / 2 - frontD / 2), V3(bw, t, frontD), counter, shine: 0.5, split: split, skip: 4 + 8 + 2);
    // The basin: the hole's walls going down (not the front one: from the front you look over the counter edge into the basin, and a wall there would only show through it), and its floor.
    final hz = z - cd / 2 + backD + bd / 2;
    final wy = top - depth / 2;
    box(V3(x - bw / 2 + wt / 2, wy, hz), V3(wt, depth, bd), bowl, shine: 0.7);
    box(V3(x + bw / 2 - wt / 2, wy, hz), V3(wt, depth, bd), bowl, shine: 0.7);
    box(V3(x, wy, hz - bd / 2 + wt / 2), V3(bw, depth, wt), bowl, shine: 0.7);
    box(V3(x, top - depth + wt / 2, hz), V3(bw, wt, bd), Color.lerp(bowl, const Color(0xFF9CA3AF), 0.18)!, shine: 0.6);
    box(V3(x, wy, hz + bd / 2 - wt / 2), V3(bw, depth, wt), bowl, shine: 0.7);
    bias = 0.5;
    // The drain, dark, in the middle of the floor.
    cyl(V3(x, top - depth + wt, hz), V3(x, top - depth + wt + 0.05, hz), math.min(bw, bd) * 0.09, const Color(0xFF2B2D33), sides: 14);
    if (!faucet) {
      bias = 0;
      return;
    }
    // The faucet behind the basin: a base, a neck that rises and arches over the basin, and two small handles.
    final fz = hz - bd / 2 - backD * 0.38;
    final k = math.min(bw, bd);
    box(V3(x, top + k * 0.04, fz), V3(k * 0.65, k * 0.08, k * 0.2), chrome, shine: 0.9);
    tube(roundedPath([V3(x, top + k * 0.08, fz), V3(x, top + k * 0.5, fz), V3(x, top + k * 0.62, fz + k * 0.12), V3(x, top + k * 0.62, fz + k * 0.38), V3(x, top + k * 0.5, fz + k * 0.42)], k * 0.1), k * 0.045, chrome, shine: 0.9, sides: 8, joints: true);
    for (final sx in const [-1.0, 1.0]) {
      cyl(V3(x + sx * k * 0.3, top, fz), V3(x + sx * k * 0.3, top + k * 0.2, fz), k * 0.035, chrome, shine: 0.9, sides: 8);
      cyl(V3(x + sx * k * 0.3, top + k * 0.2, fz), V3(x + sx * k * 0.3, top + k * 0.24, fz), k * 0.075, chrome, shine: 0.9, sides: 10);
    }
    bias = 0;
  }
}

/// A real place round a scene. [image] is a 360 degree photo of it, cut from [topEl] above the horizon to [bottomEl]
/// below it (radians), with its middle looking down the minus z axis, and [floor] is the lower half of the same photo
/// (from the horizon straight down, turned the same way, with clean ground where it looks steeply down). Both are drawn
/// as far away as the sky, like the land and the sky far away. [ground] is a top-down picture of the place's ground,
/// [groundTile] scene units square: it is laid on the ground under the boards (a round patch of [plateRadius] round
/// [plateX], [plateZ]) and along the road ([stripZ0] to [stripZ1] across), and it stays where it is when the camera
/// flies, so the boards and the road stand still. [tint] are the colours it takes in each direction round the patch (so
/// it matches the photo's own ground round it, which has the same grain): its edge is not seen.
class NgmyPanorama {
  NgmyPanorama({required this.image, this.floor, this.ground, this.groundTile = 144, this.tint, this.plateX = 0, this.plateZ = 0, this.plateRadius = 900, this.stripZ0 = 0, this.stripZ1 = 0, this.light = const Color(0xFFFFFFFF), this.topEl = 75 * math.pi / 180, this.bottomEl = -10 * math.pi / 180})
      : sky = ui.ImageShader(image, TileMode.repeated, TileMode.clamp, _kIdentity4, filterQuality: FilterQuality.medium),
        floorShader = floor == null ? null : ui.ImageShader(floor, TileMode.repeated, TileMode.clamp, _kIdentity4, filterQuality: FilterQuality.medium),
        plateShader = ground == null ? null : ui.ImageShader(ground, TileMode.repeated, TileMode.repeated, _plateMatrix(groundTile / ground.width, 0), filterQuality: FilterQuality.medium),
        // The same grain again, bigger and turned, at half strength: the two never line up, so no pattern repeats.
        plateOverShader = ground == null ? null : ui.ImageShader(ground, TileMode.repeated, TileMode.repeated, _plateMatrix(groundTile * 2.7 / ground.width, 0.7), filterQuality: FilterQuality.medium);

  static Float64List _plateMatrix(double s, double turn) {
    final c = math.cos(turn) * s, n = math.sin(turn) * s;
    return Float64List.fromList([c, n, 0, 0, -n, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  }

  final ui.Image image;
  final ui.Image? floor;
  final ui.Image? ground;
  final double groundTile;
  /// For each of a number of directions round the patch: how much brighter (above 1) or darker the picture must be, in
  /// red, green and blue, one after the other.
  final Float32List? tint;

  /// The patch under the boards and the strip along the road; set again when the boards or the road change.
  double plateX, plateZ, plateRadius, stripZ0, stripZ1;

  /// The light of the place, laid over every shape of the scene: white by day, dim and blue at night, warm at sunset.
  final Color light;
  final double topEl, bottomEl;
  final ui.ImageShader sky;
  final ui.ImageShader? floorShader, plateShader, plateOverShader;
  bool _disposed = false;

  void dispose() {
    if (_disposed) return;
    _disposed = true;
    sky.dispose();
    floorShader?.dispose();
    plateShader?.dispose();
    plateOverShader?.dispose();
    image.dispose();
    floor?.dispose();
    ground?.dispose();
  }
}
