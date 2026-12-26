import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'ngmy_3d.dart';

// Realistic things round the billboards: shrub planters and ground floodlights at the foot of a board, trees with a trunk,
// branches and layered leaves, and cars with a proper body, glass, wheels with rims and lights. All are built once, when
// the scene is made (no work per frame), and they use few faces so the 3D view stays smooth.

/// Builds a part from faces and makes every face look outward from the part's middle (so the far side is never drawn).
class _Part {
  _Part(this.d, this.toWorld, this.mid, {int? group}) : group = group ?? MeshBuilder.newGroup();
  final MeshBuilder d;
  final V3 Function(V3) toWorld;
  final V3 mid; // the middle of the part, in its own space
  final int group;

  void face(List<V3> local, Color c, {double shine = 0.2, double bias = 0, double alpha = 1, int? order}) {
    var pts = [for (final p in local) toWorld(p)];
    final m = toWorld(mid);
    var centre = V3.zero;
    for (final p in pts) {
      centre = centre + p;
    }
    centre = centre * (1 / pts.length);
    var n = (pts[1] - pts[0]).cross(pts[2] - pts[0]).unit;
    if (n.dot(centre - m) < 0) {
      n = n * -1;
      pts = pts.reversed.toList();
    }
    d.polys.add(Poly(pts, n, c, d.id, shine: shine, alpha: alpha, layer: d.layer, bias: bias, order: order ?? d.order, group: group));
  }

  /// A solid from a side outline [prof] (x along, y up), from z0 to z1 across. [strip] can give a strip of the outline
  /// its own colour (glass), by the index of its first point.
  void prism(List<(double, double)> prof, double z0, double z1, Color c, {double shine = 0.2, Color? Function(int i)? strip, Color? sides}) {
    final n = prof.length;
    face([for (final (x, y) in prof) V3(x, y, z1)], sides ?? c, shine: shine);
    face([for (final (x, y) in prof.reversed) V3(x, y, z0)], sides ?? c, shine: shine);
    for (var i = 0; i < n; i++) {
      final (ax, ay) = prof[i];
      final (bx, by) = prof[(i + 1) % n];
      final col = strip?.call(i) ?? c;
      face([V3(ax, ay, z0), V3(bx, by, z0), V3(bx, by, z1), V3(ax, ay, z1)], col, shine: col == c ? shine : 0.9);
    }
  }

  /// A plain block, its centre at [c] and its size [s], in the part's own space.
  void block(V3 c, V3 s, Color col, {double shine = 0.2, double bias = 0}) {
    final h = s * 0.5;
    V3 p(double x, double y, double z) => c + V3(x * h.x, y * h.y, z * h.z);
    face([p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1)], col, shine: shine, bias: bias);
    face([p(1, -1, -1), p(-1, -1, -1), p(-1, 1, -1), p(1, 1, -1)], col, shine: shine, bias: bias);
    face([p(1, -1, 1), p(1, -1, -1), p(1, 1, -1), p(1, 1, 1)], col, shine: shine, bias: bias);
    face([p(-1, -1, -1), p(-1, -1, 1), p(-1, 1, 1), p(-1, 1, -1)], col, shine: shine, bias: bias);
    face([p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1), p(-1, 1, -1)], col, shine: shine, bias: bias);
  }
}

/// A soft round shadow on the ground (a see-through dark disc). It is sorted with the things it belongs to: it lies
/// lower, so it is farther from the camera and drawn before them.
/// [toWorld] places a point of the thing's own space (default: [centre] is already in the scene).
void bbGroundShadow(MeshBuilder d, V3 centre, double rx, double rz, {double strength = 0.28, V3 Function(V3)? toWorld}) {
  const sides = 10;
  final pts = <V3>[];
  for (var i = 0; i < sides; i++) {
    final a = i * 2 * math.pi / sides;
    final p = centre + V3(math.cos(a) * rx, 0, math.sin(a) * rz);
    final q = toWorld == null ? p : toWorld(p);
    pts.add(V3(q.x, 0.9, q.z));
  }
  d.polys.add(Poly(pts.reversed.toList(), const V3(0, 1, 0), const Color(0xFF0B1A0E), d.id, alpha: strength, order: 2));
}

/// The body styles and paints of the cars.
enum BbCarStyle { sedan, suv, pickup }

const List<Color> kBbCarPaints = [
  Color(0xFFB8BEC6), // silver
  Color(0xFF1E3A5F), // deep blue
  Color(0xFFEDEFF2), // white
  Color(0xFF1C1F24), // black
  Color(0xFF7A1C1C), // dark red
  Color(0xFF4B5A4A), // olive grey
];

/// A car. [w] places a point of the car's own space in the scene: the car's middle is at 0 on the ground, its front
/// points along +x, and it is about 110 long. Built once, from about 200 faces.
void bbCar(MeshBuilder d, V3 Function(V3) w, BbCarStyle style, Color paint) {
  final len = style == BbCarStyle.sedan ? 112.0 : (style == BbCarStyle.suv ? 118.0 : 130.0);
  final wid = style == BbCarStyle.sedan ? 46.0 : 50.0;
  final hl = len / 2, hw = wid / 2;
  final wr = style == BbCarStyle.sedan ? 9.0 : 10.5; // wheel radius
  final belt = style == BbCarStyle.sedan ? 22.0 : 27.0; // top of the doors
  final roof = style == BbCarStyle.sedan ? 36.0 : 44.0;
  const glass = Color(0xFF1B2A38), trim = Color(0xFF15181C), rim = Color(0xFFC9CED6), tyre = Color(0xFF111214);
  const head = Color(0xFFF4F6F0), tail = Color(0xFFB3141B), plate = Color(0xFFE5E7EB);

  bbGroundShadow(d, V3.zero, hl * 1.08, hw * 1.25, strength: 0.34, toWorld: w);

  // The body, its bumpers, lights, load bed, cabin and windows are one piece, drawn in the order they are built (the
  // body first, the cabin and glass on top of it), so the cabin is never hidden behind its own body.
  final car = MeshBuilder.newGroup();
  // The lower body: bumpers, a sloping hood and a short sloping trunk.
  final body = _Part(d, w, V3(0, belt / 2, 0), group: car);
  final base = wr * 0.55;
  body.prism([
    (-hl, base),
    (hl, base),
    (hl, belt - 6),
    (hl - 6, belt - 1),
    (style == BbCarStyle.pickup ? -hl : -hl + 5, belt),
    (-hl, belt - 4),
  ], -hw, hw, paint, shine: 0.55);

  // A pickup has an open load bed behind the cabin.
  if (style == BbCarStyle.pickup) {
    final bed = _Part(d, w, V3(-hl * 0.55, belt, 0), group: car);
    bed.block(V3(-hl * 0.55, belt - 1, 0), V3(hl * 0.86, 2, wid * 0.86), trim, shine: 0.1, bias: 1);
    // The bed walls are sorted by distance each, so the near wall is always drawn over the far one.
    for (final (c, s) in [
      (V3(-hl * 0.55, belt + 4, -hw + 1.5), V3(hl * 0.88, 8, 3)),
      (V3(-hl * 0.55, belt + 4, hw - 1.5), V3(hl * 0.88, 8, 3)),
      (V3(-hl + 1.5, belt + 4, 0), V3(3, 8, wid)),
    ]) {
      _Part(d, w, c).block(c, s, paint, shine: 0.5);
    }
  }

  // Bumpers, the grille, the lights and the number plates.
  final front = _Part(d, w, V3(hl, belt / 2, 0), group: car);
  front.block(V3(hl + 0.5, base + 3, 0), V3(3, 6, wid * 0.98), trim, shine: 0.3);
  front.block(V3(hl + 0.4, belt - 8, 0), V3(1.5, 6, wid * 0.42), trim, shine: 0.4, bias: 1);
  for (final z in [-hw + 6, hw - 6]) {
    front.block(V3(hl + 0.4, belt - 7.5, z), V3(1.5, 4.5, 9), head, shine: 1, bias: 1);
  }
  front.block(V3(hl + 0.6, base + 3, 0), V3(1, 4, 12), plate, shine: 0.3, bias: 1.5);
  final back = _Part(d, w, V3(-hl, belt / 2, 0), group: car);
  back.block(V3(-hl - 0.5, base + 3, 0), V3(3, 6, wid * 0.98), trim, shine: 0.3);
  for (final z in [-hw + 5, hw - 5]) {
    back.block(V3(-hl - 0.4, belt - 7, z), V3(1.5, 5, 8), tail, shine: 0.8, bias: 1);
  }
  back.block(V3(-hl - 0.6, base + 3, 0), V3(1, 4, 12), plate, shine: 0.3, bias: 1.5);

  // The cabin: pillars in the paint colour, the windscreen and rear window in glass, the roof on top.
  final cab = _Part(d, w, V3(0, (belt + roof) / 2, 0), group: car);
  final (xr, xf, xrt, xft) = switch (style) {
    BbCarStyle.sedan => (-hl * 0.52, hl * 0.28, -hl * 0.32, hl * 0.02),
    BbCarStyle.suv => (-hl * 0.88, hl * 0.30, -hl * 0.86, hl * 0.02),
    BbCarStyle.pickup => (-hl * 0.10, hl * 0.30, -hl * 0.08, hl * 0.06),
  };
  final cw = hw * 0.9, ct = hw * 0.78;
  final cabPts = [V3(xr, belt, -cw), V3(xf, belt, -cw), V3(xf, belt, cw), V3(xr, belt, cw)];
  final topPts = [V3(xrt, roof, -ct), V3(xft, roof, -ct), V3(xft, roof, ct), V3(xrt, roof, ct)];
  cab.face([topPts[0], topPts[1], topPts[2], topPts[3]], paint, shine: 0.6); // roof
  cab.face([cabPts[1], cabPts[2], topPts[2], topPts[1]], glass, shine: 0.95); // windscreen
  cab.face([cabPts[3], cabPts[0], topPts[0], topPts[3]], glass, shine: 0.95); // rear window
  cab.face([cabPts[0], cabPts[1], topPts[1], topPts[0]], paint, shine: 0.55); // left side
  cab.face([cabPts[2], cabPts[3], topPts[3], topPts[2]], paint, shine: 0.55); // right side
  // Side windows sit on the cabin sides (slightly nearer, so they are always seen on them), with a pillar in the middle.
  for (final side in const [-1.0, 1.0]) {
    V3 on(double x, double y) {
      final k = (y - belt) / (roof - belt);
      final z = side * (cw + (ct - cw) * k + 0.4);
      return V3(x, y, z);
    }
    final y0 = belt + 2, y1 = roof - 2.5;
    double front(double y) => xf + (xft - xf) * ((y - belt) / (roof - belt)) - 3;
    double rear(double y) => xr + (xrt - xr) * ((y - belt) / (roof - belt)) + 3;
    final mid = (front(y0) + rear(y0)) / 2;
    final win = _Part(d, w, V3(mid, (y0 + y1) / 2, 0), group: car);
    win.face([on(rear(y0), y0), on(mid - 1.5, y0), on(mid - 1.5, y1), on(rear(y1), y1)], glass, shine: 0.95, bias: 1.5);
    win.face([on(mid + 1.5, y0), on(front(y0), y0), on(front(y1), y1), on(mid + 1.5, y1)], glass, shine: 0.95, bias: 1.5);
    // A soft reflection of the sky across the front window.
    win.face([on(mid + 3, y1 - 1), on(mid + 8, y1 - 1), on(front(y0) - 6, y0 + 1), on(front(y0) - 11, y0 + 1)], const Color(0xFF9FB4C8), shine: 0.9, bias: 2, alpha: 0.45);
  }
  // A reflection streak on the windscreen.
  final shineW = _Part(d, w, V3(xf, (belt + roof) / 2, 0), group: car);
  {
    V3 ws(double t, double s) => cabPts[1] + (topPts[1] - cabPts[1]) * t + V3(0, 0, -cw + 2 * cw * s) + V3(0.6, 0, 0);
    shineW.face([ws(0.15, 0.18), ws(0.15, 0.34), ws(0.85, 0.48), ws(0.85, 0.32)], const Color(0xFFB9CADB), shine: 0.9, bias: 2, alpha: 0.4);
  }
  // Door mirrors.
  for (final side in const [-1.0, 1.0]) {
    final m = _Part(d, w, V3(xf - 2, belt + 2, side * (hw + 2)));
    m.block(V3(xf - 2, belt + 2, side * (hw + 2)), const V3(4, 3.5, 4), paint, shine: 0.5);
  }

  // Wheels: a tyre with a silver rim on the outside.
  final ax = hl * 0.66;
  for (final x in [-ax, ax]) {
    for (final side in const [-1.0, 1.0]) {
      final z0 = side * (hw - 6), z1 = side * (hw + 0.8);
      d.cyl(w(V3(x, wr, z0)), w(V3(x, wr, z1)), wr, tyre, sides: 10, shine: 0.15, caps: false);
      // The outside of the wheel: the tyre wall, the silver rim and the dark hub, each one flat face.
      final wheel = _Part(d, w, V3(x, wr, z0));
      List<V3> disc(double rad, double z, int n) => [for (var i = 0; i < n; i++) V3(x + math.cos(i * 2 * math.pi / n) * rad, wr + math.sin(i * 2 * math.pi / n) * rad, z)];
      wheel.face(disc(wr, z1, 10), tyre, shine: 0.15);
      wheel.face(disc(wr * 0.62, z1 + side * 0.2, 10), rim, shine: 0.9, bias: 1);
      wheel.face(disc(wr * 0.2, z1 + side * 0.3, 6), trim, shine: 0.5, bias: 2);
    }
  }
}

/// A tree: a tapered trunk with two branches, and leaves in layered clumps (darker underneath, lighter on top), with
/// a soft shadow. [seed] gives each tree its own size, lean, shape and green.
void bbTree(MeshBuilder d, V3 at, int seed) {
  final r = math.Random(seed * 7919 + 13);
  double v(double a, double b) => a + (b - a) * r.nextDouble();
  final k = v(0.8, 1.25); // size
  final h = 150 * k; // height of the whole tree
  final lean = V3(v(-6, 6), 0, v(-6, 6));
  const bark = [Color(0xFF5A4030), Color(0xFF4A3628), Color(0xFF6B4F3A)];
  final trunkC = bark[seed % bark.length];
  // Greens of the tree: deep, mid and sunlit, each tree a little different (some olive, some blue-green).
  final hue = v(-1, 1);
  Color g(int base, double lift) {
    final c = Color(base);
    double ch(double x) => (x + lift).clamp(0.0, 1.0);
    return Color.from(alpha: 1, red: ch(c.r + hue * 0.03), green: ch(c.g), blue: ch(c.b - hue * 0.03));
  }
  final deep = g(0xFF24502E, 0), mid = g(0xFF336B39, 0), sun = g(0xFF4C8A45, 0.02);

  bbGroundShadow(d, at + V3(14 * k, 0, 10 * k), 52 * k, 44 * k, strength: 0.26);

  // Every third tree is a conifer: a straight trunk and three tiers of needles, darker at the bottom.
  if (seed % 3 == 2) {
    final ch = h * 1.15;
    d.cyl(at, at + V3(0, ch * 0.3, 0), 6 * k, trunkC, sides: 6, r1: 4.5 * k, caps: false, shine: 0.05);
    final pine = [g(0xFF1E4A30, 0), g(0xFF245636, 0), g(0xFF2E6640, 0.01)];
    for (var t = 0; t < 3; t++) {
      final y0 = ch * (0.18 + t * 0.24), y1 = y0 + ch * (0.42 - t * 0.04);
      final rad = (46 - t * 11) * k;
      d.cyl(at + V3(v(-2, 2), y0, v(-2, 2)), at + V3(0, y1, 0), rad, pine[t], sides: 9, r1: 0, shine: 0.03);
    }
    return;
  }
  final top = at + lean + V3(0, h * 0.55, 0);
  d.cyl(at, top, 8.5 * k, trunkC, sides: 7, r1: 5 * k, caps: false, shine: 0.05);
  // Two branches reaching up into the crown.
  for (var i = 0; i < 2; i++) {
    final a = v(0, math.pi * 2);
    final from = at + lean * 0.6 + V3(0, h * v(0.38, 0.48), 0);
    final to = from + V3(math.cos(a) * 26 * k, h * 0.22, math.sin(a) * 26 * k);
    d.cyl(from, to, 3.6 * k, trunkC, sides: 5, r1: 2 * k, caps: false, shine: 0.05);
  }
  // The crown: a big middle clump and smaller ones round it, shaded from the bottom up.
  final crown = at + lean + V3(0, h * 0.68, 0);
  d.ball(crown + V3(0, -4 * k, 0), 40 * k, mid, shine: 0.04, lat: 4, lon: 8);
  // Clumps round it: low ones in shade, high ones in the sun, each a little different in size and place.
  for (var i = 0; i < 5; i++) {
    final a = i * 1.26 + v(-0.35, 0.35);
    final up = const [-14.0, 2.0, -6.0, 14.0, 6.0][i];
    final c = crown + V3(math.cos(a) * v(26, 34) * k, (up + v(-4, 4)) * k, math.sin(a) * v(26, 34) * k);
    d.ball(c, v(20, 27) * k, up < -5 ? deep : (up > 5 ? sun : mid), shine: 0.04, lat: 3, lon: 7);
  }
  d.ball(crown + V3(v(-6, 6), 30 * k, v(-6, 6)), 24 * k, sun, shine: 0.05, lat: 3, lon: 7);
}

/// A concrete planter with low shrubs (box-shaped and rounded, in a few greens), centred at [c] in the board's own space.
void bbPlanter(MeshBuilder d, V3 Function(V3) place, double yaw, V3 c, double width, int seed) {
  final r = math.Random(seed * 131 + 7);
  const stone = Color(0xFFB9B4AA), rim = Color(0xFFA19B90), soil = Color(0xFF3B2A1E);
  const depth = 30.0, height = 15.0;
  void box(V3 p, V3 s, Color col, {double shine = 0.05}) => d.box(place(p), s, col, shine: shine, yaw: yaw);
  box(c + const V3(0, height / 2, 0), V3(width, height, depth), stone);
  box(c + const V3(0, height + 1.2, 0), V3(width + 3, 2.4, depth + 3), rim, shine: 0.1);
  d.quad(place(c + V3(-width / 2 + 2, height + 2.5, depth / 2 - 2)), place(c + V3(width / 2 - 2, height + 2.5, depth / 2 - 2)),
      place(c + V3(width / 2 - 2, height + 2.5, -depth / 2 + 2)), place(c + V3(-width / 2 + 2, height + 2.5, -depth / 2 + 2)), soil, normal: const V3(0, 1, 0));
  const greens = [Color(0xFF2C5E34), Color(0xFF3A7340), Color(0xFF4A8249), Color(0xFF2F6A45)];
  // Rounded shrubs close together, so they read as one low, full planting.
  final n = math.max(3, (width / 20).round());
  for (var i = 0; i < n; i++) {
    final x = -width / 2 + 6 + (i + 0.5) * (width - 12) / n;
    final rr = 11 + r.nextDouble() * 3;
    _dome(d, place(c + V3(x, height + 2, r.nextDouble() * 5 - 2.5)), rr, rr * (0.8 + r.nextDouble() * 0.25), greens[(i * 3 + seed) % greens.length]);
  }
}

/// A flower bed at the foot of a board: a low granite edge, dark soil, a clipped hedge along the back and rows of flowers
/// in front (red, pink, yellow, white and purple, in little clusters with leaves), centred at [c] in the board's own space.
void bbFlowerBed(MeshBuilder d, V3 Function(V3) place, double yaw, V3 c, double width, int seed) {
  final r = math.Random(seed * 977 + 31);
  const granite = Color(0xFFC9C6BF), soil = Color(0xFF2E241B), hedge = Color(0xFF2F5A33), hedgeTop = Color(0xFF3C6B3E), leaf = Color(0xFF2F6B3A);
  const depth = 46.0, edge = 6.0;
  void box(V3 p, V3 s, Color col, {double shine = 0.05}) => d.box(place(p), s, col, shine: shine, yaw: yaw);
  // The granite edge on all four sides, and the soil inside it.
  box(c + V3(0, edge / 2, -depth / 2), V3(width, edge, 4), granite, shine: 0.15);
  box(c + V3(0, edge / 2, depth / 2), V3(width, edge, 4), granite, shine: 0.15);
  box(c + V3(-width / 2, edge / 2, 0), V3(4, edge, depth), granite, shine: 0.15);
  box(c + V3(width / 2, edge / 2, 0), V3(4, edge, depth), granite, shine: 0.15);
  d.quad(place(c + V3(-width / 2 + 2, edge - 1, depth / 2 - 2)), place(c + V3(width / 2 - 2, edge - 1, depth / 2 - 2)),
      place(c + V3(width / 2 - 2, edge - 1, -depth / 2 + 2)), place(c + V3(-width / 2 + 2, edge - 1, -depth / 2 + 2)), soil, normal: const V3(0, 1, 0));
  // A clipped hedge along the back.
  box(c + V3(0, edge + 8, -depth / 2 + 9), V3(width - 10, 16, 12), hedge, shine: 0.04);
  box(c + V3(0, edge + 16.5, -depth / 2 + 9), V3(width - 12, 1.5, 10), hedgeTop, shine: 0.04);
  // Two rows of flowers in front of it.
  const flowers = [Color(0xFFD7263D), Color(0xFFF46FA8), Color(0xFFF7C948), Color(0xFFF4F1EA), Color(0xFF8E5CC4), Color(0xFFE8572A)];
  final n = math.max(4, (width / 16).round());
  for (final row in const [0, 1]) {
    for (var i = 0; i < n; i++) {
      final x = -width / 2 + 9 + (i + 0.5 + row * 0.5) * (width - 18) / (n + 0.5);
      final z = -depth / 2 + 22 + row * 11 + r.nextDouble() * 3;
      final col = flowers[(i + row * 2 + seed) % flowers.length];
      d.ball(place(c + V3(x, edge + 3, z)), 4.2, leaf, shine: 0.03, lat: 2, lon: 4);
      d.ball(place(c + V3(x + r.nextDouble() * 2 - 1, edge + 7 + r.nextDouble() * 2, z)), 3.1, col, shine: 0.1, lat: 2, lon: 4);
    }
  }
}

/// A park bench at [c] (in the board's own space), facing +z: wooden slats on two cast iron frames.
void bbBench(MeshBuilder d, V3 Function(V3) place, double yaw, V3 c) {
  const wood = Color(0xFF8B5E3C), woodDark = Color(0xFF6E4A2F), iron = Color(0xFF26292E);
  void box(V3 p, V3 s, Color col, {double shine = 0.1}) => d.box(place(c + p), s, col, shine: shine, yaw: yaw);
  // The two iron frames: a leg at the front and one at the back, joined under the seat, the back one going up.
  for (final x in const [-30.0, 30.0]) {
    box(V3(x, 5.5, 4), const V3(2.4, 11, 2.4), iron, shine: 0.3);
    box(V3(x, 5.5, -5), const V3(2.4, 11, 2.4), iron, shine: 0.3);
    box(V3(x, 10.5, 0), const V3(2.4, 1.6, 12), iron, shine: 0.3);
    box(V3(x, 16.5, -6.2), const V3(2.4, 12, 1.6), iron, shine: 0.3);
  }
  // The seat (three slats) and the back (two slats).
  for (var i = 0; i < 3; i++) {
    box(V3(0, 11.8, 4.0 - i * 3.9), const V3(74, 1.4, 3.2), i.isEven ? wood : woodDark, shine: 0.15);
  }
  for (var i = 0; i < 2; i++) {
    box(V3(0, 15.5 + i * 4.6, -6.8), const V3(74, 3.4, 1.2), i.isEven ? woodDark : wood, shine: 0.15);
  }
}

/// A litter bin: a dark green steel drum on a short post, with a domed lid.
void bbBin(MeshBuilder d, V3 Function(V3) place, V3 c) {
  const green = Color(0xFF1F3B2E), steel = Color(0xFF3A3F45);
  d.cyl(place(c), place(c + const V3(0, 6, 0)), 1.6, steel, sides: 6, shine: 0.3);
  d.cyl(place(c + const V3(0, 6, 0)), place(c + const V3(0, 21, 0)), 6.2, green, sides: 10, shine: 0.25);
  d.cyl(place(c + const V3(0, 21, 0)), place(c + const V3(0, 23.5, 0)), 6.6, steel, sides: 10, r1: 5.2, shine: 0.35);
}

/// A steel bollard with a reflective band near the top.
void bbBollard(MeshBuilder d, V3 Function(V3) place, V3 c) {
  const steel = Color(0xFF4B5058);
  d.cyl(place(c), place(c + const V3(0, 15, 0)), 2.4, steel, sides: 8, shine: 0.45);
  d.cyl(place(c + const V3(0, 15, 0)), place(c + const V3(0, 17, 0)), 2.4, const Color(0xFFE5E7EB), sides: 8, r1: 1.6, shine: 0.6);
  d.cyl(place(c + const V3(0, 11, 0)), place(c + const V3(0, 13, 0)), 2.5, const Color(0xFFF2C230), sides: 8, shine: 0.6);
}

/// A ground floodlight in front of a board: a dark housing on a short stand, tilted up at the face, with a faint beam.
void bbFloodlight(MeshBuilder d, V3 Function(V3) place, double yaw, V3 c, V3 aim) {
  const housing = Color(0xFF2A2F36), lamp = Color(0xFFFFF4C2);
  d.box(place(c + const V3(0, 2, 0)), const V3(14, 4, 14), housing, shine: 0.2, yaw: yaw);
  final dir = (aim - c).unit;
  final p0 = c + const V3(0, 7, 0), p1 = p0 + dir * 12;
  d.cyl(place(c + const V3(0, 3, 0)), place(p0), 1.6, housing, sides: 5, caps: false);
  d.cyl(place(p0), place(p1), 6.5, housing, sides: 8, shine: 0.3, r1: 7.5);
  d.cyl(place(p1), place(p1 + dir * 0.8), 6.2, lamp, sides: 8, shine: 1);
  // The beam: a long, very faint cone of light up the board.
  final a = d.alpha, o = d.order;
  d.alpha = 0.07;
  d.order = 3;
  d.cyl(place(p1), place(aim), 6, lamp, sides: 8, caps: false, r1: (aim - c).len * 0.18);
  d.alpha = a;
  d.order = o;
}

/// A low rounded shrub: the top half of a ball, [rh] tall, standing on [base] (its underside is never seen).
void _dome(MeshBuilder d, V3 base, double r, double rh, Color c) {
  const lat = 3, lon = 7;
  final g = MeshBuilder.newGroup();
  V3 pt(int i, int j) {
    final th = math.pi / 2 * i / lat;
    final ph = 2 * math.pi * j / lon;
    return V3(math.sin(th) * math.cos(ph), math.cos(th), math.sin(th) * math.sin(ph));
  }
  V3 at(V3 p) => base + V3(p.x * r, p.y * rh, p.z * r);
  for (var i = 0; i < lat; i++) {
    for (var j = 0; j < lon; j++) {
      final a = pt(i, j), b = pt(i, j + 1), cc = pt(i + 1, j + 1), dd = pt(i + 1, j);
      final pts = i == 0 ? [at(a), at(cc), at(dd)] : [at(a), at(b), at(cc), at(dd)];
      d.polys.add(Poly(pts, (a + b + cc + dd).unit, c, d.id, shine: 0.05, alpha: d.alpha, layer: d.layer, order: d.order, group: g));
    }
  }
}
