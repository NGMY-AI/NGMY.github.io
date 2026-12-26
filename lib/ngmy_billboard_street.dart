import 'dart:math' as math;
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/material.dart';

import 'ngmy_3d.dart';
import 'ngmy_avatar_glb.dart';
import 'ngmy_billboard_props.dart';

// ═════════════════════════════════════════════════════════════════════════════
// THE STREET OF A BILLBOARD PLACE: a long real road in front of the boards (asphalt from a photo, lane lines, a zebra
// crossing, kerbs and pavements), and what can stand and move round it: traffic that drives, stops at a red light and
// blinks, traffic lights, street lamps, a bus stop, flower beds, trees, and real people who walk along the pavements and
// cross on the green man. What a place has is picked at the top of the Place sheet and kept for each place.
// Scene units are about 24 to a metre (a car is about 112 long, a lane 84 wide).
// ═════════════════════════════════════════════════════════════════════════════

/// What can stand round the boards.
enum BbExtra { road, traffic, lights, people, busStop, flowers, benches, lamps, trees }

class BbExtraInfo {
  const BbExtraInfo(this.emoji, this.name, {this.needsRoad = false});
  final String emoji, name;

  /// Lives on the road or its pavements, so it turns the road on too.
  final bool needsRoad;
}

const Map<BbExtra, BbExtraInfo> kBbExtras = {
  BbExtra.road: BbExtraInfo('🛣️', 'Road'),
  BbExtra.traffic: BbExtraInfo('🚗', 'Moving cars', needsRoad: true),
  BbExtra.lights: BbExtraInfo('🚦', 'Traffic lights', needsRoad: true),
  BbExtra.people: BbExtraInfo('🚶', 'People'),
  BbExtra.busStop: BbExtraInfo('🚏', 'Bus stop', needsRoad: true),
  BbExtra.lamps: BbExtraInfo('💡', 'Street lamps', needsRoad: true),
  BbExtra.flowers: BbExtraInfo('🌷', 'Flower beds'),
  BbExtra.benches: BbExtraInfo('🪑', 'Benches'),
  BbExtra.trees: BbExtraInfo('🌳', 'Trees'),
};

Set<BbExtra> bbExtrasFromNames(Iterable<String> names) => {
      for (final n in names)
        for (final e in BbExtra.values)
          if (e.name == n) e,
    };

/// Turns [e] on or off in [set]; turning on something that lives on the road turns the road on, and turning the road
/// off turns off everything that lives on it.
Set<BbExtra> bbToggleExtra(Set<BbExtra> set, BbExtra e) {
  final out = Set<BbExtra>.of(set);
  if (out.remove(e)) {
    if (e == BbExtra.road) out.removeWhere((x) => kBbExtras[x]!.needsRoad);
  } else {
    out.add(e);
    if (kBbExtras[e]!.needsRoad) out.add(BbExtra.road);
  }
  return out;
}

/// A town street (with pavements and kerbs): when there are lamps, traffic lights, a bus stop or people on it.
bool bbIsTownStreet(Set<BbExtra> ex) => ex.contains(BbExtra.lamps) || ex.contains(BbExtra.lights) || ex.contains(BbExtra.busStop) || ex.contains(BbExtra.people);

/// Where the street lies (scene units).
class BbStreet {
  /// The edge of the road nearest the boards, and its far edge.
  static const double near = 560, lane = 84;
  static const int lanes = 4;
  static const double width = lane * lanes, far = near + width;

  /// A pavement on each side, raised by the kerb.
  static const double walk = 112, kerb = 5;

  /// The road runs this far both ways (to the horizon).
  static const double reach = 30000;

  /// The middle of lane [i]: lanes 0 and 1 (by the boards) drive towards minus x, 2 and 3 towards plus x.
  static double laneZ(int i) => near + lane * (i + 0.5);

  /// Where the zebra crossing is: beside the boards, not in front of them.
  static double crossingX(double boardsRight) => boardsRight + 260;
}

/// The pictures the street is painted with (asphalt and paving from the photos of the places) and the light of the place.
class BbStreetLook {
  ui.Image? _asphalt, _paving;
  ui.ImageShader? asphalt, paving;

  /// The light of the place (white by day): the road and pavements are dimmed with it at night.
  Color light = const Color(0xFFFFFFFF);
  bool get night => light.computeLuminance() < 0.32;

  /// The asphalt and paving pictures each show [tile] scene units (6 metres).
  static const double tile = 144;

  void setImages(ui.Image? asphaltImage, ui.Image? pavingImage) {
    dispose();
    _asphalt = asphaltImage;
    _paving = pavingImage;
    if (asphaltImage != null) asphalt = ui.ImageShader(asphaltImage, TileMode.repeated, TileMode.repeated, _scale(tile / asphaltImage.width), filterQuality: FilterQuality.medium);
    if (pavingImage != null) paving = ui.ImageShader(pavingImage, TileMode.repeated, TileMode.repeated, _scale(tile * 0.5 / pavingImage.width), filterQuality: FilterQuality.medium);
  }

  static Float64List _scale(double s) => Float64List.fromList([s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

  ColorFilter? get _dim => light == const Color(0xFFFFFFFF) ? null : ColorFilter.mode(light, BlendMode.modulate);

  Color _lit(Color c) => Color.from(alpha: c.a, red: c.r * light.r, green: c.g * light.g, blue: c.b * light.b);

  void dispose() {
    asphalt?.dispose();
    paving?.dispose();
    _asphalt?.dispose();
    _paving?.dispose();
    asphalt = paving = null;
    _asphalt = _paving = null;
  }
}

// The road is cut into pieces along its length, short near the boards and longer far away, so every piece is drawn true
// to its size and a piece is never mostly behind the camera.
const List<double> _kCuts = [0, 500, 1000, 1600, 2400, 3400, 4800, 7000, 10000, 15000, 22000, BbStreet.reach];

List<(double, double)> _pieces() {
  final out = <(double, double)>[];
  for (var i = 0; i + 1 < _kCuts.length; i++) {
    out.add((_kCuts[i], _kCuts[i + 1]));
    out.add((-_kCuts[i + 1], -_kCuts[i]));
  }
  return out;
}

/// Paints one piece of road, from [x0] to [x1], in scene units (the picture is scaled to them).
void _paintRoad(Canvas c, Size size, BbStreetLook look, double x0, double x1, double crossX) {
  const near = BbStreet.near, far = BbStreet.far, lane = BbStreet.lane;
  c.save();
  c.scale(size.width / (x1 - x0), size.height / (far - near));
  c.translate(-x0, -near);
  final all = Rect.fromLTRB(x0, near, x1, far);
  final base = Paint()..colorFilter = look._dim;
  final sh = look.asphalt;
  if (sh != null) {
    base.shader = sh;
  } else {
    base.color = const Color(0xFF55575A);
  }
  c.drawRect(all, base);
  // Darker bands where the tyres run, in the middle of each lane.
  final tyre = Paint()..color = look._lit(const Color(0x1A000000));
  for (var i = 0; i < BbStreet.lanes; i++) {
    final z = BbStreet.laneZ(i);
    c.drawRect(Rect.fromLTRB(x0, z - 30, x1, z - 14), tyre);
    c.drawRect(Rect.fromLTRB(x0, z + 14, x1, z + 30), tyre);
  }
  final white = Paint()..color = look._lit(const Color(0xFFE9E9E4));
  final yellow = Paint()..color = look._lit(const Color(0xFFE3B53A));
  // Solid lines along both edges, a double yellow line in the middle, dashed lines between the lanes.
  c.drawRect(Rect.fromLTRB(x0, near + 8, x1, near + 13), white);
  c.drawRect(Rect.fromLTRB(x0, far - 13, x1, far - 8), white);
  final mid = near + lane * 2;
  c.drawRect(Rect.fromLTRB(x0, mid - 8, x1, mid - 4), yellow);
  c.drawRect(Rect.fromLTRB(x0, mid + 4, x1, mid + 8), yellow);
  const dash = 72.0, gap = 168.0;
  final start = (x0 / (dash + gap)).floorToDouble() * (dash + gap);
  for (final z in [near + lane, near + lane * 3]) {
    for (var x = start; x < x1; x += dash + gap) {
      if (x + dash < x0) continue;
      // No lane lines across the crossing.
      if (x + dash > crossX - 70 && x < crossX + 70) continue;
      c.drawRect(Rect.fromLTRB(math.max(x, x0), z - 2.5, math.min(x + dash, x1), z + 2.5), white);
    }
  }
  // The zebra crossing and the stop lines before it.
  if (crossX + 140 > x0 && crossX - 140 < x1) {
    for (var z = near + 16; z + 14 < far - 14; z += 28) {
      c.drawRect(Rect.fromLTRB(crossX - 48, z, crossX + 48, z + 14), white);
    }
    c.drawRect(Rect.fromLTRB(crossX + 96, near + 14, crossX + 106, mid - 10), white);
    c.drawRect(Rect.fromLTRB(crossX - 106, mid + 10, crossX - 96, far - 14), white);
  }
  c.restore();
}

/// Paints a piece of pavement from [z0] to [z1] (scene units across), [x0] to [x1] along.
void _paintPavement(Canvas c, Size size, BbStreetLook look, double x0, double x1, double z0, double z1) {
  c.save();
  c.scale(size.width / (x1 - x0), size.height / (z1 - z0));
  c.translate(-x0, -z0);
  final p = Paint()..colorFilter = look._dim;
  final sh = look.paving;
  if (sh != null) {
    p.shader = sh;
  } else {
    p.color = const Color(0xFF9A9A96);
  }
  c.drawRect(Rect.fromLTRB(x0, z0, x1, z1), p);
  c.restore();
}

/// The still part of the street: the road, the pavements and kerbs, lamps, traffic light posts, the bus stop and trees.
/// [adPaint] paints the advert in the bus stop's light box.
void bbStreetScene(MeshBuilder b, List<ScreenQuad> screens, Set<BbExtra> ex, BbStreetLook look, {required double crossX, void Function(Canvas, Size, double)? adPaint}) {
  if (ex.contains(BbExtra.road)) {
    const near = BbStreet.near, far = BbStreet.far, walk = BbStreet.walk, kerb = BbStreet.kerb;
    // A town street has pavements with kerbs; a country road (nothing on it but cars) runs through the land as it is.
    final town = bbIsTownStreet(ex);
    for (final (x0, x1) in _pieces()) {
      final len = x1 - x0;
      final pw = (len * 0.7).clamp(240.0, 1400.0);
      screens.add(ScreenQuad([V3(x0, 0.6, near), V3(x1, 0.6, near), V3(x1, 0.6, far), V3(x0, 0.6, far)], 0, (c, s, t) => _paintRoad(c, s, look, x0, x1, crossX), width: pw, height: 240, bias: 0.2, order: 1, still: true));
      for (final (z0, z1, y) in town ? [(near - walk, near, kerb), (far, far + walk, kerb)] : const <(double, double, double)>[]) {
        screens.add(ScreenQuad([V3(x0, y, z0), V3(x1, y, z0), V3(x1, y, z1), V3(x0, y, z1)], 0, (c, s, t) => _paintPavement(c, s, look, x0, x1, z0, z1), width: pw, height: 90, bias: 0.2, order: 1, still: true));
      }
      // The kerbs: a low concrete face along each edge of the road.
      if (!town) continue;
      b.order = 1;
      const kerbC = Color(0xFFB9B8B1);
      b.quad(V3(x0, 0, near), V3(x1, 0, near), V3(x1, kerb, near), V3(x0, kerb, near), kerbC, normal: const V3(0, 0, 1));
      b.quad(V3(x1, 0, far), V3(x0, 0, far), V3(x0, kerb, far), V3(x1, kerb, far), kerbC, normal: const V3(0, 0, -1));
      b.order = 2;
    }
  }
  const steel = Color(0xFF3B4048), dark = Color(0xFF16191D);
  if (ex.contains(BbExtra.lamps)) {
    for (var x = -3600.0; x <= 3600; x += 900) {
      for (final nearSide in const [true, false]) {
        // The lamps on the two sides do not stand in pairs: the far ones are half a gap along.
        final lx = nearSide ? x : x + 450;
        final z = nearSide ? BbStreet.near - 16 : BbStreet.far + 16;
        final out = nearSide ? 1.0 : -1.0; // towards the road
        b.cyl(V3(lx, 0, z), V3(lx, 210, z), 3.4, steel, sides: 6, r1: 2.6, shine: 0.3);
        b.cyl(V3(lx, 205, z), V3(lx, 214, z + out * 46), 2, steel, sides: 5, shine: 0.3);
        b.box(V3(lx, 214, z + out * 58), const V3(16, 5, 30), dark, shine: 0.4);
        b.glow = true;
        b.quad(V3(lx - 6, 211.4, z + out * 46), V3(lx + 6, 211.4, z + out * 46), V3(lx + 6, 211.4, z + out * 70), V3(lx - 6, 211.4, z + out * 70), look.night ? const Color(0xFFFFE7A8) : const Color(0xFFD9D6CC), normal: const V3(0, -1, 0), twoSided: true);
        b.glow = false;
        if (look.night) {
          // A warm pool of light on the road under the lamp.
          b.alpha = 0.16;
          b.order = 1;
          final cz = z + out * 75;
          b.quad(V3(lx - 120, 1.2, cz - 100), V3(lx + 120, 1.2, cz - 100), V3(lx + 120, 1.2, cz + 100), V3(lx - 120, 1.2, cz + 100), const Color(0xFFFFD27A), normal: const V3(0, 1, 0));
          b.alpha = 1;
          b.order = 2;
        }
      }
    }
  }
  if (ex.contains(BbExtra.lights)) {
    for (final h in bbSignalHeads(crossX)) {
      // A post, and for the heads over the road a mast arm.
      if (h.arm) {
        b.cyl(V3(h.postX, 0, h.postZ), V3(h.postX, 190, h.postZ), 4.2, steel, sides: 7, shine: 0.3);
        b.cyl(V3(h.postX, 186, h.postZ), V3(h.at.x, 186, h.at.z), 2.6, steel, sides: 5, shine: 0.3);
      } else if (h.post) {
        b.cyl(V3(h.postX, 0, h.postZ), V3(h.postX, h.at.y + 24, h.postZ), 3.2, steel, sides: 6, shine: 0.3);
      }
      final d = h.facing;
      final side = V3(-d.z, 0, d.x);
      final c = h.at;
      final hh = h.walk ? 26.0 : 40.0;
      b.box(c - d * 5, V3(d.x.abs() > 0.5 ? 10 : 13, hh, d.z.abs() > 0.5 ? 10 : 13), dark, shine: 0.3);
      // The unlit lamps (dark red, amber and green); the lit one is drawn over them as it changes.
      for (var k = 0; k < (h.walk ? 2 : 3); k++) {
        final ly = c.y + (h.walk ? 6 - k * 12 : 12 - k * 12);
        final col = h.walk ? (k == 0 ? const Color(0xFF3A1212) : const Color(0xFF103A20)) : const [Color(0xFF3A1212), Color(0xFF3A2C0E), Color(0xFF103A20)][k];
        final m = V3(c.x, ly, c.z) + d * 0.6;
        b.quad(m - side * 4.5 - const V3(0, 4.5, 0), m + side * 4.5 - const V3(0, 4.5, 0), m + side * 4.5 + const V3(0, 4.5, 0), m - side * 4.5 + const V3(0, 4.5, 0), col, normal: d);
      }
    }
  }
  if (ex.contains(BbExtra.busStop)) _busStop(b, screens, crossX + 520, adPaint);
}

/// One head of the traffic lights: where it is, which way it looks, and whether it is for the cars of the lanes going
/// towards minus x ([forMinusX]), or a walk signal for people.
class BbSignalHead {
  const BbSignalHead(this.at, this.facing, {this.forMinusX = false, this.walk = false, this.post = true, this.arm = false, required this.postX, required this.postZ});
  final V3 at, facing;
  final bool forMinusX, walk, post, arm;
  final double postX, postZ;
}

/// The heads of the traffic lights at the crossing at [crossX]: on the pavement before each direction's stop line, one
/// over the lanes on a mast arm, and a walk signal for people at each end of the crossing.
List<BbSignalHead> bbSignalHeads(double crossX) {
  const near = BbStreet.near, far = BbStreet.far;
  const toPlus = V3(1, 0, 0), toMinus = V3(-1, 0, 0);
  return [
    // For the lanes going towards minus x (they come from plus x): on the near pavement past the crossing.
    BbSignalHead(V3(crossX + 130, 150, near - 26), toPlus, forMinusX: true, postX: crossX + 130, postZ: near - 26),
    BbSignalHead(V3(crossX + 130, 186, near + 100), toPlus, forMinusX: true, post: false, arm: true, postX: crossX + 130, postZ: near - 26),
    // For the lanes going towards plus x: on the far pavement before the crossing.
    BbSignalHead(V3(crossX - 130, 150, far + 26), toMinus, postX: crossX - 130, postZ: far + 26),
    BbSignalHead(V3(crossX - 130, 186, far - 100), toMinus, post: false, arm: true, postX: crossX - 130, postZ: far + 26),
    // Walk signals, looking across the road at the people on the other side.
    BbSignalHead(V3(crossX - 58, 110, near - 22), const V3(0, 0, 1), walk: true, postX: crossX - 58, postZ: near - 22),
    BbSignalHead(V3(crossX + 58, 110, far + 22), const V3(0, 0, -1), walk: true, postX: crossX + 58, postZ: far + 22),
  ];
}

/// A bus shelter on the near pavement: a steel frame, a glass back and side, a roof, a bench, a light box with an advert
/// and the bus stop sign at the kerb.
void _busStop(MeshBuilder b, List<ScreenQuad> screens, double x, void Function(Canvas, Size, double)? adPaint) {
  const steel = Color(0xFF2F343B), glassC = Color(0xFFBFD7E6);
  final z0 = BbStreet.near - BbStreet.walk + 14, z1 = z0 + 44; // back and front of the shelter
  const y0 = BbStreet.kerb, top = BbStreet.kerb + 64;
  const half = 52.0;
  for (final px in [x - half, x + half]) {
    for (final pz in [z0, z1]) {
      b.box(V3(px, (y0 + top) / 2, pz), const V3(3, top - y0, 3), steel, shine: 0.4);
    }
  }
  b.box(V3(x, top + 2, (z0 + z1) / 2 + 2), const V3(half * 2 + 12, 4, 54), steel, shine: 0.35);
  // Glass: the back wall and one side.
  b.alpha = 0.32;
  b.quad(V3(x - half, y0 + 4, z0), V3(x + half, y0 + 4, z0), V3(x + half, top - 2, z0), V3(x - half, top - 2, z0), glassC, normal: const V3(0, 0, 1), twoSided: true, shine: 0.9);
  b.quad(V3(x - half, y0 + 4, z1), V3(x - half, y0 + 4, z0), V3(x - half, top - 2, z0), V3(x - half, top - 2, z1), glassC, normal: const V3(-1, 0, 0), twoSided: true, shine: 0.9);
  b.alpha = 1;
  // The bench.
  b.box(V3(x, y0 + 17, z0 + 12), const V3(78, 3, 14), const Color(0xFF8A6A48), shine: 0.2);
  for (final bx in [x - 30, x + 30]) {
    b.box(V3(bx, y0 + 8, z0 + 12), const V3(3, 16, 10), steel);
  }
  // The light box with an advert on the open side.
  b.box(V3(x + half, (y0 + top) / 2 + 2, (z0 + z1) / 2), V3(4, top - y0 - 12, z1 - z0 + 2), steel, shine: 0.4);
  if (adPaint != null) {
    final ax = x + half + 2.2;
    screens.add(ScreenQuad([V3(ax, top - 10, z0 + 3), V3(ax, top - 10, z1 - 3), V3(ax, y0 + 10, z1 - 3), V3(ax, y0 + 10, z0 + 3)], 0, adPaint, width: 160, height: 220, bias: 2, order: 2));
  }
  // The bus stop sign at the kerb.
  final sx = x - half - 30, sz = BbStreet.near - 10;
  b.cyl(V3(sx, 0, sz), V3(sx, 98, sz), 1.8, const Color(0xFF9CA3AF), sides: 6, shine: 0.5);
  b.box(V3(sx, 104, sz), const V3(2, 16, 16), const Color(0xFF1D4ED8), shine: 0.4);
  b.glow = true;
  b.quad(V3(sx + 1.2, 98, sz - 5), V3(sx + 1.2, 98, sz + 5), V3(sx + 1.2, 110, sz + 5), V3(sx + 1.2, 110, sz - 5), const Color(0xFFF8FAFC), normal: const V3(1, 0, 0), twoSided: true);
  b.glow = false;
}

// ─── What moves: cars, the lit lamps of the traffic lights, and people ─────────

/// How long one turn of the traffic lights lasts, and its parts (seconds): green, amber, then red for the cars; the
/// people may cross a little after the cars have stopped until a little before they go again.
const double kBbSignalCycle = 22, kBbGreenUntil = 10, kBbAmberUntil = 12.5, kBbWalkFrom = 13.5, kBbWalkUntil = 20.5;

enum BbSignal { green, amber, red }

BbSignal bbSignalAt(double t) {
  final p = t % kBbSignalCycle;
  return p < kBbGreenUntil ? BbSignal.green : (p < kBbAmberUntil ? BbSignal.amber : BbSignal.red);
}

bool bbWalkAt(double t) {
  final p = t % kBbSignalCycle;
  return p >= kBbWalkFrom && p < kBbWalkUntil;
}

class _Car {
  _Car(this.lane, this.x, this.vmax, this.body, this.brake, this.blink, this.blinkEvery, this.blinkAt);
  final int lane;
  double x, v = 0;
  final double vmax;
  final Mover3 body, brake, blink;
  final double blinkEvery, blinkAt;
  bool get toMinus => lane < 2;
  double get dir => toMinus ? -1 : 1;
}

class _Walker {
  _Walker(this.key, this.mover, this.id, {this.tint, this.skin, this.pants});
  final String key;
  final Mover3 mover;
  final int id;
  final Color? tint, skin, pants;
  double x = 0, z = 0, yaw = 0, walked = 0;
  bool walking = true;
}

/// The life of the street, made once for a place and asked each frame for what moves ([movers]).
class BbStreetLife {
  BbStreetLife(this.ex, {required this.crossX, required this.night, int seed = 1}) {
    final r = math.Random(seed);
    if (ex.contains(BbExtra.traffic)) {
      const styles = [BbCarStyle.sedan, BbCarStyle.suv, BbCarStyle.sedan, BbCarStyle.sedan, BbCarStyle.suv, BbCarStyle.sedan, BbCarStyle.suv, BbCarStyle.sedan, BbCarStyle.sedan, BbCarStyle.suv, BbCarStyle.sedan, BbCarStyle.sedan];
      const paints = [
        Color(0xFFB8BEC6), Color(0xFF1C1F24), Color(0xFFEDEFF2), Color(0xFF1E3A5F), Color(0xFF6B7280), Color(0xFF7A1C1C),
        Color(0xFFEDEFF2), Color(0xFF2B2F36), Color(0xFF9AA3AE), Color(0xFF14365A), Color(0xFFD9DCE0), Color(0xFF4A4F57),
      ];
      // Twelve cars, three in each lane, spread out along the stretch of road they drive round (see [_span]).
      const lanes = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3];
      for (var i = 0; i < lanes.length; i++) {
        final lane = lanes[i];
        final x = -_span / 2 + (i ~/ 4 + (lane.isEven ? 0.15 : 0.6)) * _span / 3 + r.nextDouble() * 900;
        final body = Mover3(_carModel(styles[i], paints[i]));
        final brake = Mover3(_brakeModel(styles[i]))..hidden = true;
        final blink = Mover3(_blinkModel(styles[i], r.nextBool()))..hidden = true;
        _cars.add(_Car(lane, x, 300 + r.nextDouble() * 70, body, brake, blink, 11 + r.nextDouble() * 9, r.nextDouble() * 10));
        _movers.addAll([body, brake, blink]);
      }
      for (final c in _cars) {
        c.v = c.vmax;
      }
    }
    if (ex.contains(BbExtra.lights)) {
      for (final h in bbSignalHeads(crossX)) {
        final d = h.facing, side = V3(-d.z, 0, d.x);
        for (var k = 0; k < (h.walk ? 2 : 3); k++) {
          final ly = h.at.y + (h.walk ? 6 - k * 12 : 12 - k * 12);
          final m = V3(h.at.x, ly, h.at.z) + d * 1.2;
          final col = h.walk ? (k == 0 ? const Color(0xFFFF3B30) : const Color(0xFF34D399)) : const [Color(0xFFFF3B30), Color(0xFFFFB020), Color(0xFF34D399)][k];
          final lamp = Mover3([
            Poly([m - side * 4.2 - const V3(0, 4.2, 0), m + side * 4.2 - const V3(0, 4.2, 0), m + side * 4.2 + const V3(0, 4.2, 0), m - side * 4.2 + const V3(0, 4.2, 0)], d, col, 0, bias: 1.5, glow: true),
          ])..hidden = true;
          _lamps.add((h, k, lamp));
          _movers.add(lamp);
        }
      }
    }
    if (ex.contains(BbExtra.people)) {
      for (final k in const ['michelle', 'soldier']) {
        GlbAvatar.load(k);
      }
      final road = ex.contains(BbExtra.road);
      // People walking along: on the pavements when there is a road, otherwise on the ground in front of the boards.
      // Two along the pavements of a street (one each side), three on open ground (a beach, a park in the snow).
      final lines = road
          ? [(BbStreet.near - BbStreet.walk * 0.55, 1.0, -700.0), (BbStreet.far + BbStreet.walk * 0.45, -1.0, 300.0)]
          : [(330.0, 1.0, -600.0), (420.0, -1.0, 700.0), (520.0, 1.0, 1400.0)];
      // Different clothes for each (the woman wears her own).
      const clothes = [(null, null, null), (Color(0xFF3B5B7A), Color(0xFF8D5A3C), Color(0xFF2B2B33)), (Color(0xFFE8E2D6), Color(0xFF5A3A28), Color(0xFF1F2A44))];
      for (var i = 0; i < lines.length; i++) {
        final (tint, skin, pants) = clothes[i];
        final w = _Walker(i == 0 ? 'michelle' : 'soldier', Mover3(const []), 9101 + i, tint: tint, skin: skin, pants: pants);
        w.z = lines[i].$1;
        w.yaw = lines[i].$2 > 0 ? math.pi / 2 : -math.pi / 2;
        w.x = lines[i].$3;
        _walkers.add(w);
        _movers.add(w.mover);
      }
      if (road && ex.contains(BbExtra.lights)) {
        // Somebody who waits at the crossing and crosses on the green man.
        final w = _Walker('soldier', Mover3(const []), 9110, tint: const Color(0xFF9B3B3B), skin: const Color(0xFFC68E6A), pants: const Color(0xFF3A3328));
        w.x = crossX - 20;
        w.z = BbStreet.near - 30;
        w.walking = false;
        _crosser = w;
        _walkers.add(w);
        _movers.add(w.mover);
      }
    }
  }

  final Set<BbExtra> ex;
  final double crossX;
  final bool night;
  final List<_Car> _cars = [];
  final List<(BbSignalHead, int, Mover3)> _lamps = [];
  final List<_Walker> _walkers = [];
  _Walker? _crosser;
  bool _crosserGoingFar = true;
  final List<Mover3> _movers = [];
  double? _last;

  /// The size of the people (the house of the game is drawn at 36 units to a metre, the billboards at about 24).
  static const double peopleScale = 0.66;

  /// The cars drive round this stretch of road: one that drives off one end comes back at the other, so far away that it
  /// is only a few dots (the road itself goes on to the horizon).
  static const double _span = 16000;

  /// Everything that moves, placed for the moment [t] (the same objects every frame, only moved).
  List<Mover3> movers(double t) {
    final last = _last;
    final dt = last == null ? 0.0 : (t - last).clamp(0.0, 0.1);
    _last = t;
    _drive(t, dt);
    _signals(t);
    _walk(t, dt);
    return _movers;
  }

  void _drive(double t, double dt) {
    if (_cars.isEmpty) return;
    final sig = bbSignalAt(t);
    final lights = ex.contains(BbExtra.lights);
    const span = _span, half = span / 2;
    for (final c in _cars) {
      // How far ahead the car may go: the car in front, and the stop line when the light is not green.
      var room = double.infinity;
      for (final o in _cars) {
        if (identical(o, c) || o.lane != c.lane) continue;
        var ahead = (o.x - c.x) * c.dir;
        if (ahead < 0) ahead += span;
        room = math.min(room, ahead - 150);
      }
      if (lights && sig != BbSignal.green) {
        final stop = c.toMinus ? crossX + 112 : crossX - 112;
        final toLine = (stop - c.x) * c.dir - 60;
        // On amber a car that is too close to stop goes on.
        final tooClose = sig == BbSignal.amber && toLine < c.v * 0.9;
        if (toLine > -20 && !tooClose) room = math.min(room, toLine);
      }
      const accel = 90.0, decel = 160.0;
      final want = room <= 4 ? 0.0 : math.min(c.vmax, math.sqrt(2 * decel * math.max(0.0, room - 4)));
      final braking = want < c.v - 2;
      c.v = c.v < want ? math.min(want, c.v + accel * dt) : math.max(want, c.v - decel * 2.5 * dt);
      c.x += c.dir * c.v * dt;
      if (c.x > half) c.x -= span;
      if (c.x < -half) c.x += span;
      final z = BbStreet.laneZ(c.lane);
      for (final m in [c.body, c.brake, c.blink]) {
        m.x = c.x;
        m.z = z;
        m.back = c.toMinus;
      }
      c.brake.hidden = !(braking || c.v < 5);
      // Now and then a car blinks for a few seconds, as if it is about to turn.
      final p = (t + c.blinkAt) % c.blinkEvery;
      c.blink.hidden = !(p < 3.2 && (t * 1.6).floor().isEven);
    }
  }

  void _signals(double t) {
    if (_lamps.isEmpty) return;
    final sig = bbSignalAt(t), walk = bbWalkAt(t);
    for (final (h, k, m) in _lamps) {
      if (h.walk) {
        m.hidden = walk ? k != 1 : k != 0;
      } else {
        m.hidden = k != (sig == BbSignal.red ? 0 : (sig == BbSignal.amber ? 1 : 2));
      }
    }
  }

  void _walk(double t, double dt) {
    for (final w in _walkers) {
      final av = GlbAvatar.ready(w.key);
      if (av == null) {
        w.mover.hidden = true;
        continue;
      }
      if (identical(w, _crosser)) {
        _cross(w, t, dt);
      } else {
        const speed = 34.0, end = 2600.0;
        final d = math.sin(w.yaw) > 0 ? 1.0 : -1.0;
        w.x += d * speed * dt;
        w.walked += speed * dt;
        // At the end of the walk the person starts again at the other end, out of sight.
        if (w.x > end) w.x -= end * 2;
        if (w.x < -end) w.x += end * 2;
      }
      w.mover
        ..hidden = false
        ..x = w.x
        ..z = w.z
        ..polys = av.polys(time: t, x: 0, z: 0, yaw: w.yaw, walking: w.walking, walkedUnits: w.walking ? w.walked : null, id: w.id, close: false, tint: w.tint, skin: w.skin, pants: w.pants, scale: peopleScale);
    }
  }

  void _cross(_Walker w, double t, double dt) {
    final zFrom = _crosserGoingFar ? BbStreet.near - 30 : BbStreet.far + 30;
    final zTo = _crosserGoingFar ? BbStreet.far + 30 : BbStreet.near - 30;
    final dir = _crosserGoingFar ? 1.0 : -1.0;
    if (bbWalkAt(t) && (w.z - zTo) * dir < 0) {
      w.walking = true;
      w.yaw = _crosserGoingFar ? 0 : math.pi;
      w.z += dir * 44 * dt;
      w.walked += 44 * dt;
      if ((w.z - zTo) * dir >= 0) {
        w.z = zTo;
        w.walking = false;
      }
    } else {
      // Waiting on the pavement, looking across the road.
      w.walking = false;
      w.yaw = _crosserGoingFar ? 0 : math.pi;
      if (!bbWalkAt(t) && (w.z - zTo).abs() < 1) {
        // Across: next time back the other way.
        _crosserGoingFar = !_crosserGoingFar;
      }
      if ((w.z - zFrom).abs() > 1 && (w.z - zTo).abs() > 1) w.z = zFrom;
    }
  }

  /// A car round its own middle (front towards plus x), its head and tail lights lit; at night a pool of light ahead.
  List<Poly> _carModel(BbCarStyle style, Color paint) {
    final d = MeshBuilder();
    bbCar(d, (p) => p, style, paint);
    final out = [
      for (final p in d.polys)
        if (p.color == const Color(0xFFF4F6F0) || p.color == const Color(0xFFB3141B))
          Poly(p.pts, p.n, p.color == const Color(0xFFB3141B) ? const Color(0xFFD81E28) : const Color(0xFFFFFBEA), p.id, shine: p.shine, alpha: p.alpha, twoSided: p.twoSided, bias: p.bias, order: p.order, group: p.group, glow: true)
        else
          p,
    ];
    if (night) {
      out.add(const Poly([V3(70, 1.4, -60), V3(330, 1.4, -95), V3(330, 1.4, 95), V3(70, 1.4, 60)], V3(0, 1, 0), Color(0xFFFFE9B0), 0, alpha: 0.18, order: 1));
    }
    return out;
  }

  /// The size of a car of [style] (as [bbCar] builds it): half its length, half its width and the top of its doors.
  static (double, double, double) _size(BbCarStyle style) => switch (style) {
        BbCarStyle.sedan => (56.0, 23.0, 22.0),
        BbCarStyle.suv => (59.0, 25.0, 27.0),
        BbCarStyle.pickup => (65.0, 25.0, 27.0),
      };

  /// Bright brake lights over the tail lights (shown while the car slows or stands).
  List<Poly> _brakeModel(BbCarStyle style) {
    final (hl, hw, belt) = _size(style);
    return [
      for (final z in [-hw + 5, hw - 5])
        Poly([V3(-hl - 1.4, belt - 9.8, z - 4.5), V3(-hl - 1.4, belt - 9.8, z + 4.5), V3(-hl - 1.4, belt - 4.2, z + 4.5), V3(-hl - 1.4, belt - 4.2, z - 4.5)], const V3(-1, 0, 0), const Color(0xFFFF2A2A), 0, bias: 3, glow: true, twoSided: true),
    ];
  }

  /// The amber blinkers on one side, front and back.
  List<Poly> _blinkModel(BbCarStyle style, bool left) {
    final (hl, hw, belt) = _size(style);
    final z = left ? -hw - 0.6 : hw + 0.6;
    const amber = Color(0xFFFFB020);
    return [
      for (final x in [hl - 5, -hl + 3])
        Poly([V3(x - 4, belt - 10, z), V3(x + 4, belt - 10, z), V3(x + 4, belt - 5, z), V3(x - 4, belt - 5, z)], V3(0, 0, left ? -1 : 1), amber, 0, bias: 3, glow: true, twoSided: true),
    ];
  }
}
