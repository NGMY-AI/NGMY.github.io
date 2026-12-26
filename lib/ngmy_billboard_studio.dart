import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart' show rootBundle;
import 'package:image_picker/image_picker.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'ngmy_3d.dart';
import 'ngmy_billboard_decor.dart';
import 'ngmy_billboard_props.dart';
import 'ngmy_billboard_street.dart';
import 'ngmy_city_ads.dart';
import 'ngmy_construction_homescene.dart';
import 'ngmy_frame_loop.dart';

// ═════════════════════════════════════════════════════════════════════════════
// BILLBOARD STUDIO: one big billboard on its own (with one, two, three or four signs on it), a 30 second drone shot round it,
// and a way to put your own logo, picture and words on each sign. By default every sign plays the NGMY logo, words and ads.
// Anything you change is kept on this device.
// ═════════════════════════════════════════════════════════════════════════════

/// How long the drone shot lasts, in seconds.
const double kBillboardShotSecs = 30;

/// The space between two signs on the same billboard.
const double kBbGap = 16;

/// The most signs one billboard layout can hold.
const int kBbMaxSigns = 6;

/// Where one separate board stands: sideways (x), forwards (z), and which way its picture faces (yaw: 0 faces the front, pi the back, +-pi/2 the sides).
/// [lift] raises it on taller poles and [scale] makes the whole board bigger (or smaller), so boards in one layout can be different heights and sizes.
class BbPlace {
  const BbPlace(this.x, this.z, this.yaw, {this.lift = 0, this.scale = 1});
  final double x, z, yaw, lift, scale;
}

/// A kind of billboard: how big each sign is, and where the boards stand. No board is ever joined to another: every sign is a board of its own,
/// standing at its own [places]. A layout with no places is one single board. [poleH] is how high the bottom edge of a board is above the ground.
class BbTemplate {
  const BbTemplate(this.id, this.emoji, this.name, this.blurb, this.w, this.h, this.poleH, {this.places = const [], this.reach = 0, this.shot = 1});
  final String id, emoji, name, blurb;

  /// The size of one sign and how high the bottom edge of the board is above the ground.
  final double w, h, poleH;

  /// For a layout of several boards: where each one stands. Empty means one single board.
  final List<BbPlace> places;

  /// How far the drone must stay from the middle at least (for a board with a big building round it), and how wide the drone's circles are as a share of the layout.
  final double reach, shot;

  int get signs => places.isEmpty ? 1 : places.length;

  /// The edges of everything the boards stand on, as left, right, back, front.
  (double, double, double, double) get _bounds {
    if (places.isEmpty) return (-w / 2, w / 2, -12, 0);
    var x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (final p in places) {
      for (final sx in [-w * p.scale / 2, w * p.scale / 2]) {
        for (final sz in [-12.0, 0.0]) {
          final q = rotY(V3(sx, 0, sz), p.yaw);
          x0 = math.min(x0, q.x + p.x);
          x1 = math.max(x1, q.x + p.x);
          z0 = math.min(z0, q.z + p.z);
          z1 = math.max(z1, q.z + p.z);
        }
      }
    }
    return (x0, x1, z0, z1);
  }

  /// The size of the whole layout, and its middle.
  double get tw => _bounds.$2 - _bounds.$1;
  double get th => places.isEmpty ? h : places.map((p) => p.lift + h * p.scale).reduce(math.max);
  double get depth => _bounds.$4 - _bounds.$3;
  double get cx => places.isEmpty ? 0 : (_bounds.$1 + _bounds.$2) / 2;
  double get cz => places.isEmpty ? 0 : (_bounds.$3 + _bounds.$4) / 2;

  /// How far the drone stays from the middle: it grows with the biggest side.
  double get span => math.max(math.max(tw, depth), math.max(th * 1.3, reach)) * shot;
}

const List<BbTemplate> kBbTemplates = [
  BbTemplate('highway', '🛣️', 'Highway board', 'Huge and wide, on two thick poles, with a walkway under it', 420, 170, 150),
  BbTemplate('tower', '🗼', 'Tall tower sign', 'A big sign high up on one very thick pole', 400, 210, 270),
  BbTemplate('neon', '🌃', 'Neon board', 'A big black board with a glowing neon edge', 380, 190, 120),
  BbTemplate('roof', '🏠', 'Rooftop board', 'A tall house with two big TVs, the NGMY carpet on its back, and a huge board on its roof', 460, 180, 308, reach: 800),
  BbTemplate('screen', '📺', 'Big screen', 'A giant TV screen on a stand', 440, 250, 60),
  BbTemplate('gate', '🚪', 'Town gate', 'A huge arch with the board across it', 600, 200, 200),
  BbTemplate('duo', '🪧', 'Two far apart', 'Two separate boards: a near one and a taller one far behind it', 320, 160, 140,
      places: [BbPlace(-420, 140, 0.35), BbPlace(460, -420, -0.3, lift: 160, scale: 1.35)], shot: 0.7),
  BbTemplate('line3', '↔️', 'Three in a row', 'Three separate boards standing in one straight line', 300, 150, 150, places: [BbPlace(-460, 0, 0), BbPlace(0, 0, 0), BbPlace(460, 0, 0)], shot: 0.6),
  BbTemplate('far3', '🛰️', 'Three scattered far', 'Three separate boards far from each other, one of them tall and far behind', 320, 160, 140,
      places: [BbPlace(-950, 250, 0.5), BbPlace(150, -700, -0.2, lift: 220, scale: 1.55), BbPlace(1000, 60, -0.55, scale: 0.9)], shot: 0.6),
  BbTemplate('skyline', '🌆', 'Skyline', 'Four separate boards, the taller ones standing behind the shorter ones', 300, 150, 130,
      places: [BbPlace(-360, 300, 0.15), BbPlace(360, 300, -0.15), BbPlace(0, -120, 0, lift: 100, scale: 1.25), BbPlace(-160, -640, 0.1, lift: 260, scale: 1.6)], shot: 0.6),
  BbTemplate('lines6', '🛤️', 'Two lines of three', 'Six separate boards: a straight line of three facing front, and a taller line of three behind it facing back', 280, 140, 140,
      places: [BbPlace(-440, 160, 0), BbPlace(0, 160, 0), BbPlace(440, 160, 0), BbPlace(-440, -420, math.pi, lift: 130, scale: 1.2), BbPlace(0, -420, math.pi, lift: 130, scale: 1.2), BbPlace(440, -420, math.pi, lift: 130, scale: 1.2)], shot: 0.6),
  BbTemplate('scatter', '🌐', 'Billboard park', 'Four separate boards: one at the front, one at the back and one on each side, all facing out', 320, 160, 150,
      places: [BbPlace(0, 300, 0), BbPlace(0, -300, math.pi), BbPlace(-560, 0, -math.pi / 2), BbPlace(560, 0, math.pi / 2)], shot: 0.6),
];

/// The colours a custom sign can have: the two background colours and the colour of the words.
class BbScheme {
  const BbScheme(this.name, this.a, this.b, this.text, this.accent);
  final String name;
  final Color a, b, text, accent;
}

const List<BbScheme> kBbSchemes = [
  BbScheme('NGMY navy', Color(0xFF0B1F4B), Color(0xFF1E4FA3), Colors.white, Color(0xFFF5C14B)),
  BbScheme('Purple', Color(0xFF5B21B6), Color(0xFFDB2777), Colors.white, Color(0xFFFDE68A)),
  BbScheme('Green', Color(0xFF065F46), Color(0xFF14B8A6), Colors.white, Color(0xFFFEF08A)),
  BbScheme('Sunset', Color(0xFFB91C1C), Color(0xFFF59E0B), Colors.white, Color(0xFFFFF7ED)),
  BbScheme('Night', Color(0xFF0F172A), Color(0xFF334155), Color(0xFF67E8F9), Color(0xFFF472B6)),
  BbScheme('Light', Color(0xFFFFFFFF), Color(0xFFDBEAFE), Color(0xFF0B1F4B), Color(0xFFD97706)),
];

/// What one sign says. Until something is changed it is the NGMY default: the NGMY logo, words and ads.
class BbSign {
  static const String defHeadline = 'NEW GLOBAL MOVEMENT FOR YOUTH';
  static const String defSubtitle = 'Videos, slides, blogs and books.';
  static const String defFooter = 'ngmy.org';

  /// True while the sign plays the NGMY default (the logo, the words and the NGMY ads one after another).
  bool useDefault = true;
  String headline = defHeadline, subtitle = defSubtitle, footer = defFooter;
  int scheme = 0;
  Uint8List? logoBytes, picBytes;
  ui.Image? logo, pic;

  void resetToNgmy() {
    useDefault = true;
    headline = defHeadline;
    subtitle = defSubtitle;
    footer = defFooter;
    scheme = 0;
    logoBytes = null;
    picBytes = null;
    logo = null;
    pic = null;
  }

  Map<String, dynamic> toJson() => {
        'custom': !useDefault,
        'headline': headline,
        'subtitle': subtitle,
        'footer': footer,
        'scheme': scheme,
        if (logoBytes != null) 'logo': base64Encode(logoBytes!),
        if (picBytes != null) 'pic': base64Encode(picBytes!),
      };

  void fromJson(Map<String, dynamic> j) {
    useDefault = j['custom'] != true;
    headline = (j['headline'] as String?) ?? defHeadline;
    subtitle = (j['subtitle'] as String?) ?? defSubtitle;
    footer = (j['footer'] as String?) ?? defFooter;
    scheme = ((j['scheme'] as num?)?.toInt() ?? 0).clamp(0, kBbSchemes.length - 1);
    logoBytes = j['logo'] is String ? base64Decode(j['logo'] as String) : null;
    picBytes = j['pic'] is String ? base64Decode(j['pic'] as String) : null;
  }
}

/// The whole billboard: which kind it is and what each of its signs says.
class BbContent {
  BbContent();

  String template = 'highway';
  final List<BbSign> signs = List.generate(kBbMaxSigns, (_) => BbSign());

  void resetAll() {
    for (final s in signs) {
      s.resetToNgmy();
    }
  }

  Map<String, dynamic> toJson() => {'template': template, 'signs': [for (final s in signs) s.toJson()]};

  void fromJson(Map<String, dynamic> j) {
    template = kBbTemplates.any((t) => t.id == j['template']) ? j['template'] as String : 'highway';
    final list = j['signs'];
    if (list is List) {
      for (var i = 0; i < kBbMaxSigns && i < list.length; i++) {
        if (list[i] is Map) signs[i].fromJson(Map<String, dynamic>.from(list[i] as Map));
      }
    } else {
      // The first version saved one sign.
      signs[0].fromJson(j);
    }
  }
}

Future<ui.Image?> _decode(Uint8List? bytes) async {
  if (bytes == null) return null;
  try {
    final codec = await ui.instantiateImageCodec(bytes);
    return (await codec.getNextFrame()).image;
  } catch (_) {
    return null;
  }
}

/// Paints what is on sign number [index] at moment [t]: the NGMY default ads, or the person's own logo, picture and words.
void paintBillboard(Canvas c, Size s, double t, BbSign b, [int index = 0]) {
  if (b.useDefault) {
    if (index == 0) {
      // The NGMY poster first (the logo and the words), then the NGMY ads, one after another.
      final k = (t / 8).floor();
      paintCityAd(c, s, t, k % 2 == 0 ? 0 : 1 + (k ~/ 2));
    } else {
      // The other signs show other NGMY ads, so no two next to each other are the same.
      paintCityAd(c, s, t, index + 1 + (t / 8).floor());
    }
    return;
  }
  final sc = kBbSchemes[b.scheme];
  final r = Offset.zero & s;
  c.drawRect(r, Paint()..shader = LinearGradient(begin: Alignment.centerLeft, end: Alignment.centerRight, colors: [sc.a, sc.b]).createShader(r));
  c.drawRect(
      r.deflate(s.height * 0.04),
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = s.height * 0.025
        ..color = sc.accent);
  final pad = s.height * 0.1;
  var textLeft = pad;
  final pic = b.pic;
  if (pic != null) {
    // The picture fills the left part, cut to fit (like a photo on a poster).
    final box = Rect.fromLTWH(pad, pad, s.width * 0.4, s.height - pad * 2);
    final k = math.max(box.width / pic.width, box.height / pic.height);
    final src = Rect.fromCenter(center: Offset(pic.width / 2, pic.height / 2), width: box.width / k, height: box.height / k);
    c.save();
    c.clipRRect(RRect.fromRectAndRadius(box, Radius.circular(s.height * 0.05)));
    c.drawImageRect(pic, src, box, Paint()..filterQuality = FilterQuality.medium);
    c.restore();
    textLeft = box.right + pad * 0.8;
  }
  // The logo: the person's own, or the NGMY logo.
  final logo = b.logo ?? NgmyLogo.image;
  final logoBox = Rect.fromLTWH(textLeft, pad, s.height * 0.3, s.height * 0.3);
  c.drawCircle(logoBox.center, logoBox.width / 2, Paint()..color = const Color(0xFFFDFCF7));
  if (logo != null) {
    final k = math.min(logoBox.width * 0.8 / logo.width, logoBox.height * 0.8 / logo.height);
    c.drawImageRect(logo, Rect.fromLTWH(0, 0, logo.width.toDouble(), logo.height.toDouble()), Rect.fromCenter(center: logoBox.center, width: logo.width * k, height: logo.height * k), Paint()..filterQuality = FilterQuality.medium);
  }
  TextPainter tp(String text, double size, Color col, double maxW, {int lines = 2, FontWeight w = FontWeight.w900}) => TextPainter(
        text: TextSpan(text: text, style: TextStyle(color: col, fontSize: size, fontWeight: w, height: 1.1)),
        textDirection: TextDirection.ltr,
        maxLines: lines,
        ellipsis: '…',
      )..layout(maxWidth: maxW);
  final maxW = s.width - textLeft - pad;
  final head = tp(b.headline, s.height * 0.17, sc.text, maxW);
  head.paint(c, Offset(textLeft, logoBox.bottom + s.height * 0.04));
  final sub = tp(b.subtitle, s.height * 0.09, sc.accent, maxW, w: FontWeight.w700);
  sub.paint(c, Offset(textLeft, logoBox.bottom + s.height * 0.06 + head.height));
  final foot = tp(b.footer, s.height * 0.08, sc.text.withValues(alpha: 0.85), maxW, lines: 1, w: FontWeight.w800);
  foot.paint(c, Offset(s.width - pad - foot.width, s.height - pad - foot.height));
  // A shine that sweeps across.
  final x = ((t * 0.35) % 1.6 - 0.3) * s.width;
  c.save();
  c.clipRect(r);
  c.drawRect(Rect.fromLTWH(x, 0, s.width * 0.1, s.height), Paint()..color = Colors.white.withValues(alpha: 0.1));
  c.restore();
}

/// Where sign [i] is on its own board: its left and right edges and its top and bottom edges. Every sign fills a board of its own.
(double x0, double x1, double yTop, double yBot) billboardSignRect(BbTemplate tp, int i) {
  if (tp.places.isEmpty) return (-tp.w / 2, tp.w / 2, tp.poleH + tp.h, tp.poleH);
  final p = tp.places[i];
  final ww = tp.w * p.scale, hh = tp.h * p.scale, y0 = tp.poleH + p.lift;
  return (-ww / 2, ww / 2, y0 + hh, y0);
}

/// A big TV for the walls of the house: the NGMY logo on blue, or an NGMY ad.
void _paintTv(Canvas c, Size s, double t, int k) {
  final r = Offset.zero & s;
  c.drawRect(r, Paint()..color = const Color(0xFF05070D));
  final inner = r.deflate(s.shortestSide * 0.06);
  c.save();
  c.clipRect(inner);
  c.translate(inner.left, inner.top);
  final sz = inner.size;
  if (k.isEven) {
    c.drawRect(Offset.zero & sz, Paint()..shader = const LinearGradient(colors: [Color(0xFF0B1F4B), Color(0xFF1E4FA3)]).createShader(Offset.zero & sz));
    final m = sz.height * 0.82;
    c.save();
    c.translate((sz.width - m) / 2, (sz.height - m) / 2);
    paintNgmyMedallion(c, Size(m, m), t);
    c.restore();
  } else {
    paintCityAd(c, sz, t, k);
  }
  c.restore();
}

void _paintDoor(Canvas c, Size s, double t) {
  final r = Offset.zero & s;
  c.drawRect(r, Paint()..color = const Color(0xFF7C4A2D));
  final panel = Paint()..color = const Color(0xFF5E3920);
  c.drawRect(Rect.fromLTWH(s.width * 0.12, s.height * 0.07, s.width * 0.76, s.height * 0.38), panel);
  c.drawRect(Rect.fromLTWH(s.width * 0.12, s.height * 0.52, s.width * 0.76, s.height * 0.4), panel);
  c.drawCircle(Offset(s.width * 0.82, s.height * 0.5), s.width * 0.05, Paint()..color = const Color(0xFFF5C14B));
}

/// A place the billboards can stand in. [file] names its pictures in assets/images/billboard_places/: a 360 degree
/// photo of the place and the lower half of it (both drawn all round, as far away as the sky), a top-down picture of its
/// ground (laid on the ground of the scene, so the boards stand still on the real ground of the place, melting into the
/// photo far away with no edge) and a small picture for the list.
/// [light] is laid over the boards (dim and blue at night, warm at sunset).
///
/// The photos are from Poly Haven (polyhaven.com), CC0, free for any use: Shanghai Bund, Derelict Overpass, Goegap,
/// Kiara 1 Dawn, Moonless Golf, Noon Grass and Potsdamer Platz by Greg Zaal; The Sky Is On Fire by Greg Zaal and Rico
/// Cilliers; Canary Wharf, Spiaggia di Mondello and Snowy Field by Andreas Mischok; Wide Street 01 by Sergej Majboroda.
class BbSetting {
  const BbSetting(this.id, this.emoji, this.name, this.blurb, {this.file, this.light = const Color(0xFFFFFFFF), this.road = true, this.lamps = true, this.trees = false, this.groundTile = 144, this.extras = const {}});
  final String id, emoji, name, blurb;
  final String? file;
  final Color light;

  /// What stands round the boards in this place until it is set up otherwise in the Place sheet (see [BbExtra]).
  final Set<BbExtra> extras;
  final bool road, lamps, trees;

  /// How big the picture of the ground is (scene units square; about 24 to a metre).
  final double groundTile;
  bool get photo => file != null;
  String get groundAsset => 'assets/images/billboard_places/${file}_ground.jpg';
  String get skyAsset => 'assets/images/billboard_places/$file.jpg';
  String get floorAsset => 'assets/images/billboard_places/${file}_floor.jpg';
  String get thumbAsset => 'assets/images/billboard_places/${file}_thumb.jpg';
}

const List<BbSetting> kBbSettings = [
  BbSetting('field', '🌳', 'Green field', 'Fresh green grass and big trees under a blue sky', file: 'noon_grass', extras: {BbExtra.road, BbExtra.traffic, BbExtra.flowers, BbExtra.benches}),
  BbSetting('citynight', '🌃', 'City lights', 'A big city at night by the river, with its towers all lit up', file: 'shanghai_bund', light: Color(0xFFB8B4C8), extras: _kCity),
  BbSetting('towers', '🏙️', 'Skyscrapers', 'Tall glass towers in the middle of a big city', file: 'canary_wharf', light: Color(0xFFEEF0F4), extras: _kCity),
  BbSetting('street', '🚦', 'City street', 'A wide sunny street with trees and flats', file: 'wide_street_01', extras: _kCity),
  BbSetting('crossroads', '🚥', 'City crossroads', 'A busy crossroads in Berlin with tall glass towers', file: 'potsdamer_platz', light: Color(0xFFEEF0F4), groundTile: 48, extras: _kCity),
  BbSetting('hills', '⛰️', 'Country road', 'A road through green hills under a blue sky', file: 'derelict_overpass', extras: _kCountry),
  BbSetting('beach', '🏖️', 'Beach', 'Soft sand, the blue sea and mountains', file: 'spiaggia_di_mondello', extras: {BbExtra.people, BbExtra.flowers, BbExtra.benches}),
  BbSetting('sunset', '🌅', 'Sunset by the sea', 'A fiery orange sky over the waves', file: 'the_sky_is_on_fire', light: Color(0xFFF2C6B6), groundTile: 120, extras: {BbExtra.people, BbExtra.flowers, BbExtra.benches}),
  BbSetting('desert', '🏜️', 'Desert', 'Red sand and rocky hills under a hot sun', file: 'goegap', light: Color(0xFFFFF6EA), extras: _kCountry),
  BbSetting('mountains', '🏔️', 'Mountains', 'A mountain valley in the pink light of dawn', file: 'kiara_1_dawn', light: Color(0xFFD6C8DE), groundTile: 82, extras: {BbExtra.flowers}),
  BbSetting('snow', '❄️', 'Snow', 'A snowy park on a bright winter day', file: 'snowy_field', extras: {BbExtra.people, BbExtra.flowers, BbExtra.benches}),
  BbSetting('stars', '✨', 'Starry night', 'The Milky Way over a quiet field at night', file: 'moonless_golf', light: Color(0xFF8088A8), extras: _kCountry),
];

/// A city: the road with its traffic, traffic lights, people, street lamps, a bus stop, and flower beds and benches under
/// the boards.
const Set<BbExtra> _kCity = {BbExtra.road, BbExtra.traffic, BbExtra.lights, BbExtra.people, BbExtra.lamps, BbExtra.busStop, BbExtra.flowers, BbExtra.benches};

/// The country: a road with its traffic, and flower beds under the boards.
const Set<BbExtra> _kCountry = {BbExtra.road, BbExtra.traffic, BbExtra.flowers};

/// How far the fixed ground under the boards reaches from the middle of the layout: past every board, so no board ever
/// stands on the far ground that turns with the camera (it would look as if the board drives over the ground).
/// The ground is fully there out to 60 percent of the radius, and fades away from there.
double bbGroundPatchRadius(BbTemplate tp) {
  final boards = tp.places.isEmpty ? [(0.0, 0.0, tp.w / 2)] : [for (final p in tp.places) (p.x, p.z, tp.w * p.scale / 2)];
  var far = 0.0;
  for (final (x, z, half) in boards) {
    far = math.max(far, math.sqrt((x - tp.cx) * (x - tp.cx) + (z - tp.cz) * (z - tp.cz)) + half + 260);
  }
  return math.max(1100.0, far / 0.6);
}

BbSetting bbSettingById(String id) => kBbSettings.firstWhere((s) => s.id == id, orElse: () => kBbSettings.first);

/// Opens a picture of the app.
Future<ui.Image> bbOpenAssetImage(String asset) async {
  final data = await rootBundle.load(asset);
  final codec = await ui.instantiateImageCodec(data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes));
  try {
    return (await codec.getNextFrame()).image;
  } finally {
    codec.dispose();
  }
}

/// Opens a place's photo and ground picture (null for a place without a photo).
Future<NgmyPanorama?> loadBillboardPlace(BbSetting s) async {
  if (!s.photo) return null;
  final pics = await Future.wait([bbOpenAssetImage(s.skyAsset), bbOpenAssetImage(s.floorAsset), bbOpenAssetImage(s.groundAsset)]);
  return NgmyPanorama(image: pics[0], floor: pics[1], ground: pics[2], groundTile: s.groundTile, tint: await bbGroundTint(pics[1], pics[2]), light: s.light);
}

/// How the ground picture must be coloured in each direction (64 of them) to match the photo's own ground there: the
/// photo's colour 13 to 17 degrees below the horizon (where its clean ground begins, made from the same picture) over
/// the picture's own average colour, smoothed sideways.
Future<Float32List> bbGroundTint(ui.Image floor, ui.Image ground) async {
  const n = 64;
  final data = await floor.toByteData(format: ui.ImageByteFormat.rawRgba);
  final gd = await ground.toByteData(format: ui.ImageByteFormat.rawRgba);
  if (data == null || gd == null) return Float32List(0);
  var mr = 0.0, mg = 0.0, mb = 0.0;
  final gn = ground.width * ground.height;
  for (var i = 0; i < gn * 4; i += 4) {
    mr += gd.getUint8(i);
    mg += gd.getUint8(i + 1);
    mb += gd.getUint8(i + 2);
  }
  mr /= gn;
  mg /= gn;
  mb /= gn;
  final w = floor.width, h = floor.height;
  final y0 = (13.0 / 90 * h).round(), y1 = (17.0 / 90 * h).round();
  final raw = List<List<double>>.generate(n, (_) => [0, 0, 0]);
  for (var g = 0; g < n; g++) {
    final x0 = g * w ~/ n, x1 = (g + 1) * w ~/ n;
    var r = 0.0, gr = 0.0, b = 0.0, cnt = 0;
    for (var y = y0; y <= y1; y += 2) {
      for (var x = x0; x < x1; x += 2) {
        final i = (y * w + x) * 4;
        r += data.getUint8(i);
        gr += data.getUint8(i + 1);
        b += data.getUint8(i + 2);
        cnt++;
      }
    }
    raw[g] = [r / cnt, gr / cnt, b / cnt];
  }
  final out = Float32List(n * 3);
  for (var g = 0; g < n; g++) {
    // Smoothed over about 50 degrees each side, so a shadow or a patch of grass in one direction is no stripe.
    var r = 0.0, gr = 0.0, b = 0.0, wsum = 0.0;
    for (var k = -9; k <= 9; k++) {
      final c = raw[(g + k + n) % n];
      final wk = 1 - k.abs() / 10;
      r += c[0] * wk;
      gr += c[1] * wk;
      b += c[2] * wk;
      wsum += wk;
    }
    // At most twice as bright, at least half.
    double f(double v, double mean) => (v / wsum / math.max(1, mean)).clamp(0.5, 2.0).toDouble();
    out[g * 3] = f(r, mr);
    out[g * 3 + 1] = f(gr, mg);
    out[g * 3 + 2] = f(b, mb);
  }
  return out;
}

/// The scene: the ground, a road, trees and lamps, and the billboard layout of the chosen kind, with the signs on both sides of every board.
/// The poles and braces always stop below or behind the board, so nothing ever pokes through a sign. In a real [place]
/// the ground is the place's own (drawn under the scene by the 3D view), and what stands round the boards is [extras] (the
/// place's own unless set up otherwise): a real street (see [bbStreetScene], painted with [look]), lamps, a bus stop
/// (its advert painted by [adPaint]), flower beds and trees.
Scene3D buildBillboardScene(BbTemplate tp, BbContent content, {BbSetting place = const BbSetting('plain', '', '', '', trees: true), Set<BbExtra>? extras, BbStreetLook? look, void Function(Canvas, Size, double)? adPaint}) {
  final real = place.photo;
  final ex = extras ?? place.extras;
  final b = MeshBuilder();
  const grass = Color(0xFF55A055), road = Color(0xFF3F4450), line = Color(0xFFF3C94A), steel = Color(0xFF4B5563), dark = Color(0xFF111827);
  const up = V3(0, 1, 0);
  b.order = 0;
  if (!place.photo) b.quad(const V3(-3000, 0, -3000), const V3(3000, 0, -3000), const V3(3000, 0, 3000), const V3(-3000, 0, 3000), grass, normal: up);
  // A road in front of the billboards, and a dashed line down it.
  b.order = 1;
  if (!real && place.road) {
    b.quad(const V3(-2200, 0.4, 560), const V3(2200, 0.4, 560), const V3(2200, 0.4, 720), const V3(-2200, 0.4, 720), road, normal: up);
    for (var x = -2100.0; x < 2100; x += 90) {
      b.quad(V3(x, 0.8, 637), V3(x + 45, 0.8, 637), V3(x + 45, 0.8, 643), V3(x, 0.8, 643), line, normal: up);
    }
  }
  b.order = 2;
  final w = tp.w, h = tp.h, y0 = tp.poleH;
  final sep = tp.places.isNotEmpty;
  Color frame = const Color(0xFFF5C14B);
  var thick = 12.0;
  switch (tp.id) {
    case 'tower':
      frame = const Color(0xFFF8FAFC);
    case 'neon':
      frame = const Color(0xFF22D3EE);
    case 'screen':
      frame = dark;
      thick = 6;
    case 'roof':
      frame = const Color(0xFFEF4444);
    case 'gate':
      frame = const Color(0xFF1E3A8A);
    case 'duo':
      frame = const Color(0xFF22D3EE);
    case 'line3':
      frame = const Color(0xFF4ADE80);
    case 'far3':
      frame = const Color(0xFFF59E0B);
    case 'skyline':
      frame = const Color(0xFFA78BFA);
    case 'lines6':
      frame = const Color(0xFFF8FAFC);
    case 'scatter':
      frame = const Color(0xFF22D3EE);
  }
  // The rooftop board is drawn in a later tier than the house, so the house can never cover its frame, logo or screens at any angle.
  final bo = tp.id == 'roof' ? 3 : 2;
  final pw = sep ? 720.0 : 900.0, ph = pw * h / w;
  final screens = <ScreenQuad>[];
  final boards = sep ? tp.places.length : 1;
  for (var bi = 0; bi < boards; bi++) {
    final pl = sep ? tp.places[bi] : const BbPlace(0, 0, 0);
    // This board's own size and height (boards in a layout can be different).
    final sc = pl.scale;
    final bw = w * sc, bh = h * sc, yb0 = y0 + pl.lift;
    final tw = bw, th = bh;
    V3 place(V3 p) => rotY(p, pl.yaw) + V3(pl.x, 0, pl.z);
    final body = MeshBuilder()..order = bo;
    final fb = MeshBuilder()..order = bo;
    final (x0, x1, yt, yb) = billboardSignRect(tp, bi);
    final cx = (x0 + x1) / 2, cy = (yt + yb) / 2;
    body.box(place(V3(cx, cy, -thick / 2 - 0.2)), V3(bw + 16, bh + 16, thick), tp.id == 'neon' || tp.id == 'screen' ? dark : const Color(0xFF1F2937), shine: 0.2, yaw: pl.yaw);
    final ft = 7.0 * math.max(1.0, sc * 0.8);
    fb.box(place(V3(cx, yt + 3, 3)), V3(bw + 14, ft, 8), frame, shine: 0.4, yaw: pl.yaw);
    fb.box(place(V3(cx, yb - 3, 3)), V3(bw + 14, ft, 8), frame, shine: 0.4, yaw: pl.yaw);
    fb.box(place(V3(x0 - 3, cy, 3)), V3(ft, bh + 14, 8), frame, shine: 0.4, yaw: pl.yaw);
    fb.box(place(V3(x1 + 3, cy, 3)), V3(ft, bh + 14, 8), frame, shine: 0.4, yaw: pl.yaw);
    b.polys.addAll(body.polys);
    b.polys.addAll(fb.polys);
    // The supports. Every pole ends at the bottom of the board and sits in line with its back, so none can come out through a sign.
    final sb = MeshBuilder()..order = 2;
    final poleR = math.max(6.0, tw * 0.018);
    final zp = -thick / 2;
    // A flat picture on a wall of the house, facing [yaw].
    void wall(V3 c, double yaw, double ww, double hh, void Function(Canvas, Size, double) paint, {double px = 260}) {
      V3 q(double x, double y) => rotY(V3(x, y, 0), yaw) + c;
      screens.add(ScreenQuad([q(-ww / 2, hh / 2), q(ww / 2, hh / 2), q(ww / 2, -hh / 2), q(-ww / 2, -hh / 2)], 0, paint, width: px, height: px * hh / ww, bias: 30, order: bo));
    }

    switch (sep ? 'sep' : tp.id) {
      case 'tower':
        sb.cyl(V3(0, 0, zp), V3(0, y0 - 7, zp), poleR * 1.9, steel, sides: 12);
        sb.cyl(V3(0, 0, zp), V3(0, 14, zp), poleR * 2.8, dark, sides: 12);
      case 'screen':
        sb.box(V3(0, 7, -10), V3(tw * 0.6, 14, 70), dark);
        sb.box(V3(0, (14 + y0 - 7) / 2, zp), V3(60, y0 - 21, 14), steel);
      case 'roof':
        // A tall house: the board stands on its flat roof. The front has one big TV on each side of the door, the right side and the low wing
        // keep their TVs and NGMY logos, and the back wall has the NGMY hall carpet. All are flat pictures drawn after the house, so none vanish.
        const wall0 = Color(0xFFE7D8BE), trim = Color(0xFF9CA3AF);
        const hz = -150.0, hd = 270.0, hh = 300.0;
        const fz = hz + hd / 2, bz = hz - hd / 2;
        sb.box(const V3(0, hh / 2, hz), const V3(620, hh, hd), wall0, shine: 0.1, split: 4);
        sb.box(const V3(0, hh + 4, hz), const V3(640, 8, hd + 20), trim, shine: 0.15, split: 4);
        sb.box(const V3(0, 210, hz), const V3(632, 10, hd + 12), trim, split: 4);
        sb.box(const V3(-390, 70, hz + 30), const V3(200, 140, 200), const Color(0xFFD9C5A3), shine: 0.1, split: 2);
        sb.box(const V3(-390, 144, hz + 30), const V3(216, 8, 216), trim, split: 2);
        sb.box(const V3(230, hh + 30, hz - 60), const V3(40, 60, 40), const Color(0xFF8B5E3C));
        sb.box(const V3(0, 130, fz + 12), const V3(110, 8, 34), const Color(0xFFB91C1C));
        // The front: one big TV on each side of the door.
        wall(const V3(-190, 160, fz + 0.8), 0, 210, 126, (c, s, t) => _paintTv(c, s, t, 0), px: 360);
        wall(const V3(190, 160, fz + 0.8), 0, 210, 126, (c, s, t) => _paintTv(c, s, t, 3), px: 360);
        wall(const V3(0, 58, fz + 0.8), 0, 72, 116, _paintDoor, px: 140);
        wall(const V3(-400, 80, hz + 130 + 0.8), 0, 130, 80, (c, s, t) => _paintTv(c, s, t, 8), px: 300);
        // The right side: three TVs and three NGMY logos.
        for (var j = 0; j < 3; j++) {
          final z = hz + 90 - j * 90;
          wall(V3(310.8, 140, z), math.pi / 2, 80, 64, (c, s, t) => _paintTv(c, s, t, 9 + j), px: 240);
          wall(V3(310.8, 55, z), math.pi / 2, 60, 60, paintNgmyMedallion, px: 200);
        }
        // The left side, on the low wing.
        for (var j = 0; j < 2; j++) {
          final z = hz + 30 + 55 - j * 110;
          wall(V3(-490.8, 95, z), -math.pi / 2, 90, 60, (c, s, t) => _paintTv(c, s, t, 12 + j), px: 240);
          wall(V3(-490.8, 40, z), -math.pi / 2, 50, 50, paintNgmyMedallion, px: 180);
        }
        // The back: the NGMY hall carpet.
        wall(V3(0, 100, bz - 0.8), math.pi, 580, 170, paintNgmyCarpet, px: 900);
      case 'gate':
        for (final x in const [-1.0, 1.0]) {
          sb.cyl(V3(x * (tw / 2 + 25), 0, zp), V3(x * (tw / 2 + 25), y0 + th + 26, zp), poleR * 1.6, steel, sides: 12);
        }
        sb.box(V3(0, y0 + th + 17, zp), V3(tw + 80, 18, 22), steel, shine: 0.2);
      default:
        for (final x in const [-1.0, 1.0]) {
          sb.cyl(place(V3(x * tw * 0.3, 0, zp)), place(V3(x * tw * 0.3, yb0 - 7, zp)), poleR, steel, sides: 10);
        }
        if (tp.id == 'highway') {
          sb.box(V3(0, y0 - 16, 14), V3(tw + 14, 3, 24), steel);
        }
    }
    b.polys.addAll(sb.polys);
    if (tp.id != 'roof') billboardDecor(b, tp.id, place, yaw: pl.yaw, bw: bw, bh: bh, yBottom: yb, yTop: yt, thick: thick, frame: frame, extras: !real, flowers: real && ex.contains(BbExtra.flowers), benches: real && ex.contains(BbExtra.benches));
    // The sign, on both sides.
    final signFront = content.signs[bi];
    screens.add(ScreenQuad([place(V3(x0, yt, 0.8)), place(V3(x1, yt, 0.8)), place(V3(x1, yb, 0.8)), place(V3(x0, yb, 0.8))], 0, (c, size, t) => paintBillboard(c, size, t, signFront, bi), width: pw, height: ph, bias: 60, order: bo));
    screens.add(ScreenQuad([place(V3(x1, yt, -thick - 0.8)), place(V3(x0, yt, -thick - 0.8)), place(V3(x0, yb, -thick - 0.8)), place(V3(x1, yb, -thick - 0.8))], 0, (c, size, t) => paintBillboard(c, size, t, signFront, bi), width: pw, height: ph, bias: 60, order: bo));
  }
  // A few trees and lamp posts, so there is something to fly past.
  const spots = [(-700.0, 330.0), (700.0, 380.0), (-1100.0, -420.0), (1100.0, -480.0), (-1300.0, 100.0), (1350.0, 30.0), (0.0, -900.0), (-1500.0, -300.0), (1550.0, -200.0)];
  final tb = MeshBuilder()..order = 2;
  final trees = real ? ex.contains(BbExtra.trees) : place.trees;
  for (var i = 0; i < spots.length && trees; i++) {
    final (x, z) = spots[i];
    if (tp.id == 'roof' && z > 200) continue;
    bbTree(tb, V3(x, 0, z), i);
  }
  for (final x in !real && place.lamps ? const [-400.0, 400.0, -900.0, 900.0, -1400.0, 1400.0] : const <double>[]) {
    tb.cyl(V3(x, 0, 580), V3(x, 90, 580), 3, steel, sides: 5);
    tb.ball(V3(x, 95, 580), 8, const Color(0xFFFFF1A8), lat: 3, lon: 6);
  }
  b.polys.addAll(tb.polys);
  if (real) bbStreetScene(b, screens, ex, look ?? BbStreetLook(), crossX: BbStreet.crossingX(tp.cx + tp.tw / 2), adPaint: adPaint);
  return Scene3D(b.polys, screens: screens, farMin: 6000);
}

/// A point of a drone shot round one board: the angle round the board (0 is straight in front), how far away, how high above the middle of the board,
/// how far it has slid sideways, and what it looks at (sideways and up, as a share of the board).
class _Key {
  const _Key(this.t, this.a, this.r, this.h, {this.ex = 0, this.lx = 0, this.ly = 0});
  final double t, a, r, h, ex, lx, ly;
}

/// Four different 30 second shots for a single board. Each move starts slowly, whips across and settles.
const List<List<_Key>> _keySets = [
  // 0 · Dive and orbit: a high bird-eye shot dives to a low hero angle, slides low across the face, whips round, swoops up, dives behind, cranes up, pulls away.
  [
    _Key(0, 0.7, 2.2, 2.0),
    _Key(3, 0.1, 0.95, -0.42, ex: -0.3, lx: -0.2, ly: 0.05),
    _Key(6.5, 0.0, 0.9, -0.38, ex: 0.3, lx: 0.2, ly: 0.05),
    _Key(9.5, -0.9, 1.15, 0.1),
    _Key(12.5, -1.7, 1.45, 1.6),
    _Key(15.5, -2.8, 1.0, -0.35),
    _Key(18.5, -3.6, 0.9, 0.05),
    _Key(21.5, -4.6, 1.5, 1.5),
    _Key(24.5, -5.4, 0.9, -0.4),
    _Key(27.5, -6.28, 0.75, 0.05),
    _Key(30, -6.0, 2.4, 1.7),
  ],
  // 1 · Spiral up: starts low behind the board and spirals round and up, then swoops down to the front and slides across it.
  [
    _Key(0, -3.14, 1.2, -0.3),
    _Key(4, -2.2, 1.1, 0.0),
    _Key(8, -1.2, 1.0, 0.4),
    _Key(12, -0.4, 1.0, 0.9),
    _Key(15, 0.1, 0.85, 1.7),
    _Key(18, 0.3, 0.8, 0.0),
    _Key(21, 0.0, 0.9, -0.2, ex: 0.35, lx: 0.25),
    _Key(24, 0.6, 1.4, 0.1, ex: -0.2),
    _Key(27, 1.4, 1.2, 0.8),
    _Key(30, 2.4, 2.3, 1.5),
  ],
  // 2 · Push and pull: a wide front shot, a fast push in, a slow drift, then pull back and whip round the left, behind, and the right to a wide front shot.
  [
    _Key(0, 0.3, 2.6, 0.5),
    _Key(3, 0.1, 1.0, 0.0),
    _Key(6, 0.0, 0.95, 0.05, ex: 0.2, lx: 0.15),
    _Key(9, -0.8, 1.6, 0.3),
    _Key(12, -1.57, 1.0, -0.2),
    _Key(15, -2.4, 1.5, 0.9),
    _Key(18, -3.14, 1.0, 0.1),
    _Key(21, -3.9, 1.5, 0.6),
    _Key(24, -4.71, 1.0, -0.3),
    _Key(27, -5.5, 1.3, 0.5),
    _Key(30, -6.28, 2.6, 0.9),
  ],
  // 3 · Top reveal: straight down from above, a fast drop to the front, then a slide round the right, a high whip behind, a low dive, and a pull away.
  [
    _Key(0, 0.0, 0.5, 3.5),
    _Key(4, 0.2, 1.0, -0.3),
    _Key(8, 1.0, 1.0, 0.0),
    _Key(12, 1.57, 1.2, 0.3),
    _Key(16, 3.14, 1.4, 1.2),
    _Key(20, 3.5, 0.9, -0.35),
    _Key(24, 4.7, 1.1, 0.0),
    _Key(28, 6.0, 1.0, 0.3),
    _Key(30, 6.3, 2.2, 1.4),
  ],
];

/// Which shot each single board gets, and whether it goes round the other way.
const Map<String, (int, bool)> _shotFor = {
  'highway': (0, false),
  'tower': (1, false),
  'neon': (3, false),
  'roof': (2, true),
  'screen': (1, true),
  'gate': (3, true),
};

/// Slow start, fast middle, soft stop: what makes a camera move look planned.
double _ease(double u) => u * u * (3 - 2 * u);

V3 _cr(V3 p0, V3 p1, V3 p2, V3 p3, double u) {
  double f(double a, double b, double c, double d) => 0.5 * ((2 * b) + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  return V3(f(p0.x, p1.x, p2.x, p3.x), f(p0.y, p1.y, p2.y, p3.y), f(p0.z, p1.z, p2.z, p3.z));
}

/// The Billboard park shot, planned by hand: every two seconds the drone is at one of these places looking at one of these points,
/// and it dives low to each board, then swoops up high.
const List<(V3, V3)> _parkKeys = [
  (V3(1000, 900, 1500), V3(0, 200, 0)),
  (V3(300, 70, 1000), V3(0, 250, 300)),
  (V3(-200, 90, 780), V3(0, 240, 300)),
  (V3(-420, 520, 1000), V3(0, 230, 300)),
  (V3(700, 330, 900), V3(300, 230, 200)),
  (V3(1100, 80, 300), V3(560, 250, 0)),
  (V3(1080, 100, -250), V3(560, 240, -100)),
  (V3(1000, 700, -700), V3(200, 230, -300)),
  (V3(200, 90, -860), V3(0, 250, -300)),
  (V3(-300, 110, -820), V3(0, 240, -300)),
  (V3(-900, 600, -600), V3(-300, 230, -100)),
  (V3(-1100, 90, -200), V3(-560, 250, 0)),
  (V3(-1100, 120, 250), V3(-560, 240, 0)),
  (V3(-700, 520, 1000), V3(-100, 230, 100)),
  (V3(200, 170, 1300), V3(0, 230, 150)),
  (V3(1000, 900, 1500), V3(0, 200, 0)),
];

/// Where a drone is and what it looks at, [secs] into a shot made of keys spread evenly over the 30 seconds.
(V3 eye, V3 look) _keyShot(List<(V3, V3)> keys, double secs, [List<double>? times]) {
  final s = secs.clamp(0.0, kBillboardShotSecs);
  // Evenly spaced keys, or keys at the given times (longer flights get more time).
  final ts = times ?? [for (var n = 0; n < keys.length; n++) kBillboardShotSecs * n / (keys.length - 1)];
  var i = 0;
  while (i + 2 < keys.length && ts[i + 1] <= s) {
    i++;
  }
  final u = _ease(((s - ts[i]) / (ts[i + 1] - ts[i])).clamp(0.0, 1.0));
  (V3, V3) k(int n) => keys[n.clamp(0, keys.length - 1)];
  final eye = _cr(k(i - 1).$1, k(i).$1, k(i + 1).$1, k(i + 2).$1, u);
  final look = _cr(k(i - 1).$2, k(i).$2, k(i + 1).$2, k(i + 2).$2, u);
  // A slow float, like a real drone in the air.
  final sway = V3(math.sin(s * 1.3) * 3, math.sin(s * 1.9) * 2.5, math.cos(s * 1.1) * 3);
  return (V3(eye.x + sway.x, math.max(eye.y + sway.y, 18), eye.z + sway.z), look);
}

/// The order the drone visits the boards of a layout, and which kind of move it starts with. Each layout is different.
const Map<String, (List<int>, int)> _tourPlan = {
  'duo': ([0, 1], 0),
  'line3': ([0, 1, 2], 1),
  'far3': ([2, 0, 1], 2),
  'skyline': ([0, 1, 2, 3], 0),
  'lines6': ([0, 1, 2, 5, 4, 3], 1),
};

final Map<String, List<(V3, V3)>> _tours = {};
final Map<String, List<double>> _tourTimeCache = {};

/// When the drone reaches each key of a tour: a long flight gets more time than a short one, so no flight is a blur.
List<double> _tourTimes(BbTemplate tp) => _tourTimeCache.putIfAbsent(tp.id, () {
      final keys = _tourKeys(tp);
      final w = [for (var i = 0; i < keys.length - 1; i++) math.pow(math.max((keys[i + 1].$1 - keys[i].$1).len, 250), 0.75).toDouble()];
      final total = w.reduce((a, b) => a + b);
      final out = <double>[0];
      for (final x in w) {
        out.add(out.last + kBillboardShotSecs * x / total);
      }
      return out;
    });

/// A planned tour of a layout: a high wide shot, then to every board in turn (a dive to a low angle, a whip past it, or a rise up beside it, a different
/// one for each board), flying up and over when the next board faces the other way, and a last high wide shot from behind.
List<(V3, V3)> _tourKeys(BbTemplate tp) => _tours.putIfAbsent(tp.id, () {
      final plan = _tourPlan[tp.id] ?? ([for (var i = 0; i < tp.signs; i++) i], 0);
      final big = math.max(math.max(tp.tw, tp.depth), tp.th * 1.3);
      final centre = V3(tp.cx, tp.poleH + tp.th / 2, tp.cz);
      final top = tp.poleH + tp.th;
      final keys = <(V3, V3)>[(V3(tp.cx + big * 0.55, top + big * 0.5, tp.cz + big * 1.15), centre)];
      V3? lastFacing;
      for (var j = 0; j < plan.$1.length; j++) {
        final p = tp.places[plan.$1[j]];
        final bw = tp.w * p.scale, bh = tp.h * p.scale;
        final c = V3(p.x, tp.poleH + p.lift + bh / 2, p.z);
        final f = V3(math.sin(p.yaw), 0, math.cos(p.yaw)), r = V3(math.cos(p.yaw), 0, -math.sin(p.yaw));
        final d = bw * 1.5;
        V3 at(double ff, double rr, double up) => c + f * (d * ff) + r * (bw * rr) + V3(0, bh * up, 0);
        final style = (plan.$2 + j) % 3;
        final moves = switch (style) {
          0 => [at(1.8, 0, 1.1), at(1.0, -0.22, -0.35), at(0.9, 0.3, -0.2)],
          1 => [at(0.9, 1.5, -0.25), at(1.05, 0, 0.05), at(0.85, -1.3, 0.15)],
          _ => [at(1.3, 0.2, -0.45), at(1.1, 0, 0.45), at(1.7, -0.3, 1.3)],
        };
        if (lastFacing != null && lastFacing.x * f.x + lastFacing.z * f.z < 0.3) {
          // The next board faces another way: fly up and round over the top, so the drone never cuts through a board.
          final mid = (keys.last.$1 + moves.first) * 0.5;
          keys.add((V3(mid.x + lastFacing.z * big * 0.5, top + big * 0.55, mid.z - lastFacing.x * big * 0.5), centre));
        }
        for (final m in moves) {
          keys.add((m, c));
        }
        lastFacing = f;
      }
      final end = V3(tp.cx - big * 0.7, top + big * 0.6, tp.cz - big * 1.0);
      if (lastFacing != null) {
        final mid = (keys.last.$1 + end) * 0.5;
        keys.add((V3(mid.x + lastFacing.z * big * 0.5, top + big * 0.55, mid.z - lastFacing.x * big * 0.5), centre));
      }
      keys.add((end, centre));
      return keys;
    });

/// Where the drone is (the eye) and what it looks at, [secs] into the shot, for the board or boards of [tp].
(V3 eye, V3 look) billboardShot(BbTemplate tp, double secs) {
  if (tp.id == 'scatter') return _keyShot(_parkKeys, secs);
  if (tp.places.isNotEmpty) return _keyShot(_tourKeys(tp), secs, _tourTimes(tp));
  final (setIx, mirror) = _shotFor[tp.id] ?? (0, false);
  final keys = _keySets[setIx];
  final m = mirror ? -1.0 : 1.0;
  final centre = V3(tp.cx, tp.poleH + tp.th / 2, tp.cz);
  V3 at(_Key k) => centre + V3(math.sin(m * k.a) * k.r * tp.span + m * k.ex * tp.tw, k.h * tp.th, math.cos(m * k.a) * k.r * tp.span);
  V3 gaze(_Key k) => centre + V3(m * k.lx * tp.tw, k.ly * tp.th, 0);
  final s = secs.clamp(0.0, kBillboardShotSecs);
  var i = 0;
  while (i + 2 < keys.length && keys[i + 1].t <= s) {
    i++;
  }
  final u = _ease(((s - keys[i].t) / (keys[i + 1].t - keys[i].t)).clamp(0.0, 1.0));
  _Key kk(int k) => keys[k.clamp(0, keys.length - 1)];
  final eye = _cr(at(kk(i - 1)), at(kk(i)), at(kk(i + 1)), at(kk(i + 2)), u);
  final look = _cr(gaze(kk(i - 1)), gaze(kk(i)), gaze(kk(i + 1)), gaze(kk(i + 2)), u);
  // Never lower than a person's height off the ground.
  return (V3(eye.x, math.max(eye.y, 18), eye.z), look);
}

String billboardShotName(double secs) {
  if (secs < 4) return 'Crane shot';
  if (secs < 7.5) return 'Push in';
  if (secs < 11.5) return 'Slide along the face';
  if (secs < 17) return 'Left side';
  if (secs < 22) return 'Behind the board';
  if (secs < 27) return 'Right side';
  return 'Pull back and up';
}

/// The ways the camera can move during the 30 second shot, chosen with the Camera button: (id, emoji, name, what it does).
/// Every move follows the same 30 second clock, so changing the move in the middle of a show carries on from the same second.
const List<(String, String, String, String)> kBillboardCameraMoves = [
  ('drone', '🚁', 'Drone tour', 'Flies round every board: dives, whips past and rises up.'),
  ('crane', '🏗️', 'Crane rise', 'Starts low at the ground and rises high like a film crane, tilting down.'),
  ('vertigo', '🌀', 'Dolly zoom', 'The vertigo shot: the camera moves in while the lens zooms out.'),
  ('whip', '💨', 'Whip pan', 'Holds on a board, then whips round so fast it blurs into the next one.'),
  ('fpv', '🛸', 'FPV dive', 'A racing drone: dives from the sky, skims the boards and pulls up.'),
  ('helix', '🧬', 'Spiral rise', 'Circles round and round while climbing higher and wider.'),
  ('hero', '🦸', 'Low hero sweep', 'Low to the ground looking up, sweeping across the front.'),
  ('truck', '🎞️', 'Parallax truck', 'Slides sideways on a straight track: near and far boards slide past.'),
  ('rack', '🔍', 'Rack focus', 'The eye moves from one board to another with a soft lens breath.'),
  ('birdseye', '🦅', 'Bird eye drop', 'Starts straight down from high above, then drops to eye level.'),
  ('rampfly', '⚡', 'Speed-ramp fly-through', 'Flies through the boards, slow then fast then slow.'),
  ('swing', '🎡', '360 swing', 'Swings all the way round one way, then back the other way.'),
  ('tiltup', '⬆️', 'Tilt-up reveal', 'Looks at the ground, tilts up to reveal the board, then pulls back.'),
  ('pushthrough', '🚪', 'Push-through', 'Pushes forward past each board to the next one.'),
  ('zoomcut', '🔎', 'Zoom cut', 'Zooms hard into a board, cuts, and lands zoomed out on the next.'),
  ('flash', '✨', 'Flash cut', 'A bright flash of light hides the jump to the next board.'),
  ('wipe', '↔️', 'Arc swoop', 'Swoops along a smooth curve from board to board, no cut at all.'),
  ('fade', '🌗', 'Fade between boards', 'A slow push on each board, with a soft fade through black.'),
  ('spin', '🌪️', 'Spin zoom', 'Spins fast round the board and comes out of the spin on the next one.'),
  ('skyhop', '🪂', 'Sky hop', 'Jumps up into the sky, flies over and lands on the next board.'),
  ('punch', '🥊', 'Punch through', 'Rushes right into the board in a burst of light and out at the next.'),
  ('glitch', '📺', 'Glitch cut', 'A quick digital glitch flicker that jumps to the next board.'),
  ('orbit', '🔄', 'Steady orbit', 'One even circle all the way round, at the same speed.'),
  ('still', '📷', 'Still shot', 'The camera does not move: a clean fixed view.'),
];

/// The moves that change view on purpose in an instant (a cut) or very fast (a whip, a wipe).
const Set<String> kBillboardCutMoves = {'zoomcut', 'flash', 'fade', 'whip', 'wipe', 'spin', 'skyhop', 'punch', 'glitch'};

/// The saved choice of camera move on this phone.
const String _kCameraMovePrefs = 'ngmy_billboard_camera_move_v1';
const String _kPlacePrefs = 'ngmy_billboard_place_v1';
const String _kPlaceSetupPrefs = 'ngmy_billboard_place_setup_v1';

/// The pinned camera moves (the top three) on this phone, in the order they were pinned.
const String _kCameraPinsPrefs = 'ngmy_billboard_camera_pins_v1';

/// How many camera moves can be pinned.
const int kBillboardMaxPins = 3;

/// One moment of a camera move: where the camera is, what it looks at, the zoom of the lens (1 is normal), and how
/// much of a dark (fade) or light (flash) cover lies over the picture, 0 to 1.
class BbCamFrame {
  const BbCamFrame(this.eye, this.look, {this.lens = 1, this.dark = 0, this.light = 0});
  final V3 eye, look;
  final double lens, dark, light;

  BbCamFrame blend(BbCamFrame to, double k) => BbCamFrame(
        eye + (to.eye - eye) * k,
        look + (to.look - look) * k,
        lens: lens + (to.lens - lens) * k,
        dark: dark + (to.dark - dark) * k,
        light: light + (to.light - light) * k,
      );
}

double _smooth(double x) {
  final t = x.clamp(0.0, 1.0);
  return t * t * (3 - 2 * t);
}

/// Snappy ease: slow away, very fast in the middle, hard soft stop. This is what makes a move feel like a film shot.
double _snap(double x) {
  final t = x.clamp(0.0, 1.0);
  return t < 0.5 ? 4 * t * t * t : 1 - math.pow(-2 * t + 2, 3) / 2;
}

/// 0 up to 1 and back to 0 every [period] seconds, with a snappy ease (a stop at each end, fast in between).
double _swing(double s, double period) {
  final x = s / period;
  return _snap(1 - (2 * (x - x.floorToDouble()) - 1).abs());
}

/// 0 up to 1 and back down to 0, smooth at both ends ([x] from 0 to 1).
double _pingPong(double x) => _smooth(1 - (2 * (x - x.floorToDouble()) - 1).abs());

/// The eye that looks at [look] from [dist] away, turned [yaw] round and [pitch] down (the same angles as the camera).
V3 _eyeFor(V3 look, double dist, double yaw, double pitch) =>
    look - V3(math.sin(yaw) * math.cos(pitch), -math.sin(pitch), -math.cos(yaw) * math.cos(pitch)) * dist;

/// A board of the layout: its middle, the way it faces (as a camera turn), its width and height.
typedef _Board = (V3 c, double yaw, double w, double h);

List<_Board> _boardsOf(BbTemplate tp) {
  if (tp.places.isEmpty) return [(V3(tp.cx, tp.poleH + tp.th / 2, tp.cz), 0.0, tp.w, tp.h)];
  return [
    for (final p in tp.places) (V3(p.x, tp.poleH + p.lift + tp.h * p.scale / 2, p.z), -p.yaw, tp.w * p.scale, tp.h * p.scale),
  ];
}

/// The fixed views used by the cuts, whips and wipes: each board from the front, or four angles of a single board.
List<(V3, V3)> _boardViews(BbTemplate tp) {
  final centre = V3(tp.cx, tp.poleH + tp.th / 2, tp.cz);
  if (tp.places.isEmpty) {
    final d = tp.span * 1.9;
    return [
      (_eyeFor(centre, d, 0.45, 0.22), centre),
      (_eyeFor(centre, d * 0.75, -0.5, 0.12), centre),
      (_eyeFor(centre, d * 0.6, 0.1, 0.08), centre),
      (_eyeFor(centre, d * 1.1, 0.9, 0.3), centre),
    ];
  }
  return [for (final b in _boardsOf(tp)) (_eyeFor(b.$1, b.$3 * 1.6, b.$2, 0.12), b.$1)];
}

/// A smooth path through [pts] (a Catmull-Rom curve) at [u] from 0 to 1.
V3 _along(List<V3> pts, double u) {
  final n = pts.length - 1;
  final x = (u.clamp(0.0, 1.0) * n);
  final i = math.min(n - 1, x.floor());
  V3 p(int k) => pts[k.clamp(0, n)];
  return _cr(p(i - 1), p(i), p(i + 1), p(i + 2), x - i);
}

/// A smooth closed loop through [pts] (it comes back to the first point and goes round again) at [u]; 1 is a full lap.
V3 _loop(List<V3> pts, double u) {
  final n = pts.length;
  final x = (u - u.floorToDouble()) * n;
  final i = x.floor();
  V3 p(int k) => pts[((k % n) + n) % n];
  return _cr(p(i - 1), p(i), p(i + 1), p(i + 2), x - i);
}

/// The camera [secs] into the shot for [move] on the layout [tp].
BbCamFrame billboardMoveShot(String move, BbTemplate tp, double secs) {
  final s = secs.clamp(0.0, kBillboardShotSecs);
  final u = s / kBillboardShotSecs;
  final centre = V3(tp.cx, tp.poleH + tp.th / 2, tp.cz);
  final d = tp.span * 1.9;
  final top = tp.poleH + tp.th;
  final f = _frameFor(move, tp, s, u, centre, d, top);
  // Never lower than a person's height off the ground.
  return BbCamFrame(V3(f.eye.x, math.max(f.eye.y, 18), f.eye.z), f.look, lens: f.lens, dark: f.dark, light: f.light);
}

// Every move works in quick beats (several passes in the 30 seconds), not one slow move stretched over the whole show.
BbCamFrame _frameFor(String move, BbTemplate tp, double s, double u, V3 centre, double d, double top) {
  switch (move) {
    case 'crane':
      // Three crane moves: rises high tilting down while swinging round, then swoops back down to the ground.
      final k = _swing(s, 10);
      return BbCamFrame(_eyeFor(centre, d * (0.6 + 0.55 * k), 0.25 + 2.4 * u, -0.06 + 0.95 * k), centre);
    case 'vertigo':
      // Three dolly zooms there and back: the board keeps its size while the world behind it stretches.
      final k = _swing(s, 10);
      final dist = d * (1.35 - 0.8 * k);
      return BbCamFrame(_eyeFor(centre, dist, 0.45 + 0.5 * math.sin(math.pi * 2 * u), 0.1), centre, lens: (dist / (d * 0.9)).clamp(0.6, 1.6));
    case 'helix':
      // Two and a half turns, with surges of speed, climbing and dropping three times.
      final k = _swing(s, 10);
      return BbCamFrame(_eyeFor(centre, d * (0.5 + 0.6 * k), 0.45 + math.pi * 5 * u + 0.5 * math.sin(math.pi * 6 * u), 0.04 + 0.7 * k), centre);
    case 'hero':
      // Low to the ground looking up, sweeping fast from side to side three times.
      final yaw = -1.0 + 2.0 * _swing(s, 10);
      final eye = centre + V3(-math.sin(yaw), 0, math.cos(yaw)) * (d * 0.6);
      return BbCamFrame(V3(eye.x, 20, eye.z), centre + V3(0, tp.th * 0.25, 0));
    case 'truck':
      // Three fast slides along the front, back and forth.
      final x = (-0.95 + 1.9 * _swing(s, 10)) * math.max(tp.tw, tp.w) * 0.8;
      final eye = V3(tp.cx + x, centre.y * 0.85, tp.cz + math.max(tp.depth, 12) / 2 + d * 0.45);
      return BbCamFrame(eye, eye + V3(0, -d * 0.04, -d * 0.45));
    case 'rack':
      final boards = _boardsOf(tp);
      final eye = _eyeFor(centre, d * (1.05 - 0.15 * u), 0.5 + 0.4 * math.sin(math.pi * 2 * u), 0.14);
      // Ten looks of three seconds: the eye snaps from one board to the next, and the lens breathes in and out.
      final seg = s / 3;
      final i = seg.floor();
      final k = _snap((seg - i - 0.6) / 0.4);
      V3 target(int n) => boards.length == 1 ? centre + V3((n.isEven ? -1 : 1) * tp.w * 0.28, 0, 0) : boards[n % boards.length].$1;
      final look = target(i) + (target(i + 1) - target(i)) * k;
      return BbCamFrame(eye, look, lens: 1.12 + 0.12 * math.sin(math.pi * k));
    case 'birdseye':
      // Four drops from different sides: straight down from high above, a fast dive to eye level, a low sweep round
      // the board, then a fast climb back up for the next drop.
      final n = (s / 7.5).floor();
      final ph = s / 7.5 - n;
      final h = ph < 0.3 ? 1 - _snap(ph / 0.3) : (ph < 0.8 ? 0.0 : _snap((ph - 0.8) / 0.2));
      final yaw = 0.45 + 1.57 * (n + _smooth(ph));
      final landing = math.max(0.0, 1 - (ph - 0.32).abs() / 0.12);
      return BbCamFrame(_eyeFor(centre, d * (0.78 + 0.92 * h), yaw, 0.1 + 1.32 * h), centre, lens: 1 + 0.15 * _smooth(landing));
    case 'fpv':
      // A racing drone: two laps of diving from the sky, skimming the boards and pulling up.
      final boards = _boardsOf(tp);
      final pts = <V3>[centre + V3(d * 0.4, d * 1.3, d * 1.6), centre + V3(d * 0.1, d * 0.4, d * 0.9)];
      for (final b in boards) {
        pts.add(_eyeFor(b.$1, b.$3 * 1.0, b.$2 + 0.5, -0.05) + V3(0, -b.$4 * 0.3, 0));
        pts.add(_eyeFor(b.$1, b.$3 * 0.9, b.$2 - 0.5, 0.05));
      }
      pts.add(centre + V3(-d * 0.5, d * 0.9, -d * 0.4));
      // Two laps round one to three boards; one lap round a big layout (it is already a long, fast flight).
      final laps = boards.length <= 3 ? 2 : 1;
      final r = laps * u + 0.05 * math.sin(math.pi * 4 * u);
      final eye = _loop(pts, r);
      final ahead = _loop(pts, r + 0.04);
      final look = ahead + (centre - ahead) * 0.5;
      return BbCamFrame(eye, look);
    case 'rampfly':
      // Three fly-throughs, back and forth: slow, then a burst of speed, then slow.
      final pts = <V3>[
        centre + V3(-d * 1.2, d * 0.35, d * 1.1),
        centre + V3(-tp.tw * 0.3, -tp.th * 0.15, math.max(tp.depth, 20) * 0.6 + tp.w * 0.4),
        centre + V3(tp.tw * 0.35, 0, -math.max(tp.depth, 20) * 0.6 - tp.w * 0.4),
        centre + V3(d * 1.1, d * 0.5, -d * 1.2),
      ];
      final r = _swing(s, 20);
      return BbCamFrame(_along(pts, r), centre + (_along(pts, r) - centre) * 0.3);
    case 'swing':
      return BbCamFrame(_eyeFor(centre, d * 0.95, 0.45 + math.pi * math.sin(math.pi * 2 * s / 7.5), 0.18 + 0.1 * math.sin(math.pi * 2 * s / 3.75)), centre);
    case 'tiltup':
      // Three reveals: looks at the ground, tilts up fast to the board, pulls back, then goes back in for the next one.
      final ph = (s % 10) / 10;
      final k1 = ph < 0.35 ? _snap(ph / 0.35) : (ph < 0.8 ? 1.0 : 1 - _snap((ph - 0.8) / 0.2));
      final k2 = ph < 0.35 ? 0.0 : (ph < 0.75 ? _snap((ph - 0.35) / 0.4) : 1 - _snap((ph - 0.75) / 0.25));
      final ground = V3(centre.x, 0, centre.z + d * 0.2);
      final look = ground + (centre - ground) * k1;
      final eye = _eyeFor(centre, d * (0.55 + 0.6 * k2), 0.35 + 0.6 * u, 0.02 + 0.3 * k2);
      return BbCamFrame(eye, look);
    case 'pushthrough':
      final pts = <V3>[];
      for (final b in _boardsOf(tp)) {
        pts.add(_eyeFor(b.$1, b.$3 * 2.0, b.$2, 0.1));
        pts.add(_eyeFor(b.$1, b.$3 * 0.75, b.$2 + 0.9, 0.05));
      }
      if (pts.length < 3) pts.add(centre + V3(0, top * 0.6, -d * 0.7));
      // Two laps round a few boards (one round a big layout), each one pushing hard past every board.
      final laps = pts.length <= 6 ? 2 : 1;
      final eye = _loop(pts, laps * u);
      final ahead = _loop(pts, laps * u + 0.06);
      return BbCamFrame(eye, ahead + (centre - ahead) * 0.5);
    case 'zoomcut':
    case 'flash':
    case 'fade':
    case 'whip':
    case 'wipe':
    case 'spin':
    case 'skyhop':
    case 'punch':
    case 'glitch':
      return _segmentShot(move, tp, s);
    case 'orbit':
      // Two even circles.
      return BbCamFrame(_eyeFor(centre, d * 1.05, 0.45 + math.pi * 4 * u, 0.24), centre);
    case 'still':
      return BbCamFrame(_eyeFor(centre, d, 0.45, 0.22), centre);
    default:
      final (eye, look) = billboardShot(tp, s);
      return BbCamFrame(eye, look);
  }
}

/// The moves that go from board to board: each board is held for a share of the 30 seconds, and the change is a cut,
/// a flash, a fade, a whip or a slide.
/// How many times each board (or angle) is shown in the 30 seconds, so a view is held about 4 seconds at most.
int billboardViewRounds(BbTemplate tp) {
  final n = tp.places.isEmpty ? 4 : tp.places.length;
  return math.max(1, (kBillboardShotSecs / n / 4).ceil());
}

/// [v] turned [a] round the up axis.
V3 _turn(V3 v, double a) => V3(v.x * math.cos(a) - v.z * math.sin(a), v.y, v.x * math.sin(a) + v.z * math.cos(a));

/// Fast start, soft stop (0 to 1).
double _easeOut(double x) {
  final t = x.clamp(0.0, 1.0);
  return 1 - math.pow(1 - t, 3).toDouble();
}

/// Slow start, fast end (0 to 1): a move that speeds up into the cut.
double _easeIn(double x, [double p = 3]) => math.pow(x.clamp(0.0, 1.0), p).toDouble();

/// A steady made-up number from 0 to 1 for [n] (the same every time), for the glitch.
double _noise(int n) {
  final v = math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - v.floorToDouble();
}

BbCamFrame _segmentShot(String move, BbTemplate tp, double s) {
  final one = _boardViews(tp);
  // The boards go there and back (1, 2, 3, 2, 1, 2...), so every change is to a board standing next to this one and
  // never a long jump from the last board back to the first.
  final count = one.length * billboardViewRounds(tp);
  int bounce(int k) {
    if (one.length == 1) return 0;
    final m = k % (2 * one.length - 2);
    return m < one.length ? m : 2 * one.length - 2 - m;
  }

  final views = [for (var k = 0; k < count; k++) one[bounce(k)]];
  final each = kBillboardShotSecs / views.length;
  final i = math.min(views.length - 1, (s / each).floor());
  final t = s - i * each; // seconds into this board
  final last = i == views.length - 1;
  // The held view of board [j] at [tt] seconds into it: a gentle push in with a slow drift round, so nothing ever sits
  // dead still and every hold feels like a real camera.
  (V3, V3) held(int j, double tt) {
    final (e, l) = views[math.min(views.length - 1, j)];
    final p = (tt / each).clamp(0.0, 1.0);
    final push = 1 - 0.14 * (0.5 * p + 0.5 * _smooth(p));
    final drift = 0.16 * (p - 0.5) * (j.isEven ? 1 : -1);
    return (l + _turn(e - l, drift) * push, l);
  }

  final (e, l) = held(i, t);
  final toEnd = last ? 1e9 : each - t; // seconds left before the change to the next board
  final fromStart = i == 0 ? 1e9 : t; // seconds since the change from the board before
  final side = i.isEven ? 1.0 : -1.0; // the way this board leaves
  final cameIn = -side; // the way the board before left
  // How long a fly from this board to the next takes: [base] seconds, longer when the boards stand far apart (so the
  // camera never streaks too fast), and never more than most of the hold. [stretch] is how much longer the path is
  // than the straight line.
  double flySpan(double base, double stretch) {
    if (last) return base;
    final far = (views[i + 1].$1 - views[i].$1).len * stretch + (views[i + 1].$2 - views[i].$2).len;
    final need = far * 2.2 / (60 * (0.1 * tp.span + 3));
    return math.min(math.max(base, need), each * 0.85);
  }

  switch (move) {
    case 'zoomcut':
      // The lens speeds up into a hard zoom, cuts, and the next board lands wide and settles.
      final zin = toEnd < 0.6 ? _easeIn(1 - toEnd / 0.6) : 0.0;
      final zout = fromStart < 0.7 ? 1 - _easeOut(fromStart / 0.7) : 0.0;
      final light = toEnd < 0.08 ? 0.35 * (1 - toEnd / 0.08) : (fromStart < 0.25 ? 0.35 * (1 - fromStart / 0.25) : 0.0);
      return BbCamFrame(l + (e - l) * (1 - 0.25 * zin), l, lens: 1 + 1.2 * zin - 0.35 * zout, light: light);
    case 'flash':
      // The light grows just before the change, is full at the cut, then fades out smoothly over the new board.
      final light = toEnd < 0.15
          ? math.pow(1 - toEnd / 0.15, 2).toDouble()
          : (fromStart < 0.6 ? math.pow(1 - fromStart / 0.6, 2).toDouble() : 0.0);
      return BbCamFrame(e, l, lens: 1 + 0.08 * light, light: light * 0.95);
    case 'fade':
      final edge = math.min(toEnd, fromStart);
      return BbCamFrame(e, l, dark: _smooth(1 - edge / 0.55));
    case 'whip':
      // The camera turns faster and faster until it blurs, cuts in the middle of the turn, and the next board comes
      // in still turning the same way, slowing to a stop.
      var a = 0.0;
      if (toEnd < 0.32) a = side * 1.1 * _easeIn(1 - toEnd / 0.32);
      if (fromStart < 0.4) a = -cameIn * 1.1 * (1 - _easeOut(fromStart / 0.4));
      final blur = a.abs() / 1.1;
      return BbCamFrame(e, e + _turn(l - e, a), lens: 1 + 0.06 * blur, light: 0.18 * blur * blur);
    case 'wipe':
      // A smooth swoop on a curve from this board to the next one, without any cut.
      final span = flySpan(1.1, 1.15);
      if (toEnd < span) {
        final k = _snap(1 - toEnd / span);
        final (e0, l0) = held(i, each - span);
        final (e1, l1) = held(i + 1, 0);
        final lift = math.sin(math.pi * k) * (e0 - l0).len * 0.18;
        return BbCamFrame(e0 + (e1 - e0) * k + V3(0, lift, 0), l0 + (l1 - l0) * k, lens: 1 - 0.08 * math.sin(math.pi * k));
      }
      return BbCamFrame(e, l);
    case 'skyhop':
      // Up into the sky on a high curve, over the top, and down onto the next board.
      final span = flySpan(1.8, 1.9);
      if (toEnd < span) {
        final k = _snap(1 - toEnd / span);
        final (e0, l0) = held(i, each - span);
        final (e1, l1) = held(i + 1, 0);
        final peak = (e0 + e1) * 0.5 + V3(0, ((e0 - l0).len + (e1 - l1).len) * 0.75, 0);
        final eye = e0 * ((1 - k) * (1 - k)) + peak * (2 * k * (1 - k)) + e1 * (k * k);
        return BbCamFrame(eye, l0 + (l1 - l0) * k, lens: 1 - 0.18 * math.sin(math.pi * k));
      }
      return BbCamFrame(e, l);
    case 'spin':
      // Spins faster and faster round the board while closing in, cuts, and comes out of the spin on the next board.
      if (toEnd < 0.7) {
        final k = _easeIn(1 - toEnd / 0.7, 2.2);
        return BbCamFrame(l + _turn(e - l, side * 2.2 * k) * (1 - 0.45 * k), l, lens: 1 + 0.4 * k, light: 0.2 * k * k);
      }
      if (fromStart < 0.6) {
        final k = 1 - _easeOut(fromStart / 0.6);
        return BbCamFrame(l + _turn(e - l, -cameIn * 1.4 * k) * (1 - 0.35 * k), l, lens: 1 + 0.3 * k, light: 0.2 * k * k);
      }
      return BbCamFrame(e, l);
    case 'punch':
      // Rushes right into the board while the light burns white, and comes out of the light at the next board.
      if (toEnd < 0.55) {
        final k = _easeIn(1 - toEnd / 0.55, 2);
        final v = e - l;
        final keep = math.max(1 - 0.85 * k, 6 / math.max(v.len, 1));
        return BbCamFrame(l + v * keep, l, lens: 1 + 0.25 * k, light: 0.95 * k * k);
      }
      if (fromStart < 0.6) {
        final k = 1 - _easeOut(fromStart / 0.6);
        return BbCamFrame(l + (e - l) * (1 - 0.6 * k), l, lens: 1 + 0.2 * k, light: 0.95 * math.pow(k, 1.5).toDouble());
      }
      return BbCamFrame(e, l);
    case 'glitch':
      // A short digital glitch round the change: the picture shakes, flickers dark and light, and the lens jumps.
      if (toEnd < 0.45 || fromStart < 0.3) {
        final n = (s * 22).floor();
        final dist = (e - l).len;
        final jit = V3((_noise(n) - 0.5) * dist * 0.05, (_noise(n + 7) - 0.5) * dist * 0.03, (_noise(n + 13) - 0.5) * dist * 0.05);
        final h = _noise(n + 29);
        return BbCamFrame(e + jit, l, lens: 1 + 0.3 * (_noise(n + 41) - 0.3), dark: h < 0.3 ? 0.75 : 0.0, light: h > 0.75 ? 0.55 : 0.0);
      }
      return BbCamFrame(e, l);
  }
  return BbCamFrame(e, l);
}

const String _kPrefs = 'ngmy_billboard_studio_v1';

class NgmyBillboardStudioPage extends StatefulWidget {
  const NgmyBillboardStudioPage({super.key});

  @override
  State<NgmyBillboardStudioPage> createState() => NgmyBillboardStudioState();
}

class NgmyBillboardStudioState extends State<NgmyBillboardStudioPage> with SingleTickerProviderStateMixin {
  final BbContent content = BbContent();
  late final Cam3 cam = Cam3(yaw: 0.5, pitch: 0.25, dist: 420, target: const V3(0, 120, 0))
    ..minDist = 30
    ..maxDist = 5000
    ..minPitch = 0.02
    ..maxPitch = 1.4
    ..setFree(true);
  late Scene3D scene;
  late final FrameLoop _loop = FrameLoop(_tick);
  final Stopwatch _clock = Stopwatch();

  /// How far into the drone shot we are, or -1 when it is not flying.
  double shotSecs = -1;

  /// How the camera moves during the shot (see [kBillboardCameraMoves]); kept on this phone.
  String cameraMove = 'drone';

  /// The dark (fade) or light (flash) cover over the picture right now: only this cover is redrawn, not the page.
  final ValueNotifier<Color> _cover = ValueNotifier(const Color(0x00000000));

  /// Whole seconds into the show, for the little clock (it changes once a second, not every frame).
  final ValueNotifier<int> _sec = ValueNotifier(0);

  /// When the move is changed in the middle of a show: where the camera was and when, so it glides into the start of
  /// the new move instead of jumping (the show starts again from 0:00 with the new move).
  BbCamFrame? _blendFrom;
  double _blendAt = 0;
  static const double _blendSecs = 0.9;
  bool get flying => shotSecs >= 0;

  /// Record mode: the 30 second shot waits for a big 3, 2, 1 on the screen before it starts (time to start the phone
  /// screen recording and put the phone down).
  bool recordMode = false;

  /// The 3, 2, 1 before a shot in record mode (three seconds); only the countdown is redrawn while it runs.
  late final AnimationController _count;

  /// True while the 3, 2, 1 is on the screen.
  bool countingDown = false;

  /// True while everything on the screen but the billboard is hidden (tap the screen to bring the buttons back).
  bool hideUi = false;
  String note = '';

  BbTemplate get tpl => kBbTemplates.firstWhere((t) => t.id == content.template);

  /// Where the boards stand (see [kBbSettings]): the place picked, kept on this phone.
  String placeId = 'field';

  /// What stands round the boards in each place that was set up in the Place sheet, kept on this phone.
  final Map<String, Set<BbExtra>> _setups = {};

  /// What stands round the boards in the place [id].
  Set<BbExtra> extrasFor(String id) => _setups[id] ?? bbSettingById(id).extras;

  /// The asphalt and paving the street is painted with, and what moves on it.
  final BbStreetLook _look = BbStreetLook();
  BbStreetLife? _life;
  bool _lookLoading = false;

  /// What moves in the street now (null when nothing does), for tests.
  @visibleForTesting
  BbStreetLife? get streetForTest => _life;

  /// Builds the scene of the place on the screen, with what stands round the boards, and the life of its street.
  Scene3D _buildScene() {
    final ex = extrasFor(_shown.id);
    _look.light = _shown.light;
    // The patch of ground under the boards (round the whole layout), and the strip along the road.
    _pano
      ?..plateX = tpl.cx
      ..plateZ = tpl.cz
      ..plateRadius = bbGroundPatchRadius(tpl)
      ..stripZ0 = ex.contains(BbExtra.road) ? BbStreet.near - BbStreet.walk : 0
      ..stripZ1 = ex.contains(BbExtra.road) ? BbStreet.far + BbStreet.walk : 0;
    final real = _shown.photo;
    final crossX = BbStreet.crossingX(tpl.cx + tpl.tw / 2);
    _life = real && (ex.contains(BbExtra.traffic) || ex.contains(BbExtra.lights) || ex.contains(BbExtra.people)) ? BbStreetLife(ex, crossX: crossX, night: _look.night) : null;
    // The road reaches to the horizon, so nothing near it may be left out for being far away.
    cam.farExtra = real && ex.contains(BbExtra.road) ? 32000 : 0;
    if (real && ex.contains(BbExtra.road)) unawaited(_loadStreetLook());
    return buildBillboardScene(tpl, content, place: _shown, extras: ex, look: _look, adPaint: _paintBusAd);
  }

  /// Opens the asphalt and paving pictures the first time a road is shown, then paints the road with them.
  Future<void> _loadStreetLook() async {
    if (_look.asphalt != null || _lookLoading) return;
    _lookLoading = true;
    try {
      final pics = await Future.wait([bbOpenAssetImage('assets/images/billboard_places/wide_street_01_ground.jpg'), bbOpenAssetImage('assets/images/billboard_places/canary_wharf_ground.jpg')]);
      if (!mounted) {
        for (final p in pics) {
          p.dispose();
        }
        return;
      }
      _look.setImages(pics[0], pics[1]);
      // Fresh road pictures, painted with the photos (the traffic carries on where it was).
      final life = _life;
      setState(() {
        scene = _buildScene();
        if (life != null && _life != null) _life = life;
      });
    } catch (_) {
      // Without the pictures the road is painted in plain grey.
    } finally {
      _lookLoading = false;
    }
  }

  /// The advert in the light box of the bus stop: the NGMY medallion and the web address.
  void _paintBusAd(Canvas c, Size s, double t) {
    final r = Offset.zero & s;
    c.drawRect(r, Paint()..shader = const LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0xFF0B1E4A), Color(0xFF1E3A8A)]).createShader(r));
    final m = s.width * 0.78;
    c.save();
    c.translate((s.width - m) / 2, s.height * 0.1);
    paintNgmyMedallion(c, Size(m, m), t);
    c.restore();
    final tp = TextPainter(
      text: const TextSpan(text: 'NGMY\nngmy.org', style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w900, height: 1.25)),
      textAlign: TextAlign.center,
      textDirection: TextDirection.ltr,
    )..layout(maxWidth: s.width);
    tp.paint(c, Offset((s.width - tp.width) / 2, s.height * 0.1 + m + 12));
  }

  /// Turns [e] on or off round the boards of the place picked, and keeps it on this phone.
  void toggleExtra(BbExtra e) {
    final next = bbToggleExtra(extrasFor(placeId), e);
    _setups[placeId] = next;
    final json = jsonEncode({for (final en in _setups.entries) en.key: [for (final x in en.value) x.name]});
    unawaited(SharedPreferences.getInstance().then((p) => p.setString(_kPlaceSetupPrefs, json)).catchError((_) => false));
    setState(() {
      if (placeId == _shown.id) scene = _buildScene();
    });
  }

  /// The place on the screen now. A newly picked place shows when its photo has opened, together with its own
  /// ground, road and trees, so the picture never shows one place's scene in another place's photo.
  /// Until the first place's photo has opened, a plain field with grass under a blue sky.
  BbSetting _shown = const BbSetting('plain', '', '', '', trees: true);
  NgmyPanorama? _pano;
  bool loadingPlace = false;
  int _placeTicket = 0;

  /// The photo of the place on the screen now (null for the green field), for tests.
  @visibleForTesting
  NgmyPanorama? get panoramaForTest => _pano;

  /// Picks where the boards stand. Its photo opens in the background; the old place stays until it is ready.
  Future<void> setPlace(String id, {bool keep = true}) async {
    final next = bbSettingById(id);
    final ticket = ++_placeTicket;
    setState(() {
      placeId = next.id;
      loadingPlace = next.photo;
    });
    if (keep) unawaited(SharedPreferences.getInstance().then((p) => p.setString(_kPlacePrefs, next.id)).catchError((_) => false));
    NgmyPanorama? pano;
    try {
      pano = await loadBillboardPlace(next);
    } catch (_) {
      if (mounted && ticket == _placeTicket) {
        setState(() {
          loadingPlace = false;
          note = 'That place could not be opened. Please try again.';
        });
      }
      return;
    }
    if (!mounted || ticket != _placeTicket) {
      pano?.dispose();
      return;
    }
    final old = _pano;
    setState(() {
      _shown = next;
      _pano = pano;
      loadingPlace = false;
      scene = _buildScene();
    });
    // The old photo is let go after the next frame, when nothing draws it any more.
    if (old != null) WidgetsBinding.instance.addPostFrameCallback((_) => old.dispose());
  }

  @override
  void initState() {
    super.initState();
    _count = AnimationController(vsync: this, duration: const Duration(seconds: 3))
      ..addStatusListener((st) {
        if (st == AnimationStatus.completed && mounted) {
          // Hide everything set during the countdown stays on for the shot.
          final hidden = hideUi;
          setState(() => countingDown = false);
          startShot();
          if (hidden) setState(() => hideUi = true);
        }
      });
    scene = _buildScene();
    _frameBoard();
    unawaited(_loadMove());
    NgmyLogo.load().then((_) {
      if (mounted) setState(() {});
    });
    _load();
  }

  @override
  void dispose() {
    _loop.stop();
    _count.dispose();
    cam.dispose();
    _cover.dispose();
    _sec.dispose();
    _placeTicket++;
    _look.dispose();
    _pano?.dispose();
    _pano = null;
    super.dispose();
  }

  void _frameBoard() {
    final t = tpl;
    cam.setView(target: V3(t.cx, t.poleH + t.th / 2, t.cz), dist: t.span * 1.9, yaw: 0.45, pitch: 0.22);
  }

  Future<void> _load() async {
    try {
      final p = await SharedPreferences.getInstance();
      final s = p.getString(_kPrefs);
      if (s == null) return;
      content.fromJson(jsonDecode(s) as Map<String, dynamic>);
      for (final sg in content.signs) {
        sg.logo = await _decode(sg.logoBytes);
        sg.pic = await _decode(sg.picBytes);
      }
      if (!mounted) return;
      setState(() {
        scene = _buildScene();
        _frameBoard();
      });
    } catch (_) {}
  }

  Future<void> _save() async {
    try {
      final p = await SharedPreferences.getInstance();
      await p.setString(_kPrefs, jsonEncode(content.toJson()));
    } catch (_) {}
  }

  /// The time of the first drawn frame of the shot. The shot runs on the time of each frame (when it will be shown),
  /// not on the moment this code happens to run, so every frame moves the camera by an even step and nothing judders.
  Duration? _shotStart;

  double _shotNow() {
    final stamp = _loop.stamp;
    if (stamp == null) return _clock.elapsedMicroseconds / 1e6; // under the test framework
    final start = _shotStart ??= stamp;
    return math.max(0, (stamp - start).inMicroseconds / 1e6);
  }

  void _tick() {
    if (!flying || !mounted) return;
    final s = _shotNow();
    if (s >= kBillboardShotSecs) {
      _stopShot(done: true);
      return;
    }
    var frame = billboardMoveShot(cameraMove, tpl, s);
    final from = _blendFrom;
    if (from != null) {
      final k = (s - _blendAt) / _blendSecs;
      if (k >= 1) {
        _blendFrom = null;
      } else {
        frame = from.blend(frame, k <= 0 ? 0 : k * k * (3 - 2 * k));
      }
    }
    _showCover(frame);
    if (_sec.value != s.floor()) _sec.value = s.floor();
    final eye = frame.eye, look = frame.look;
    final v = look - eye;
    final d = math.max(8.0, v.len);
    cam.setView(target: look, dist: d, yaw: math.atan2(v.x, -v.z), pitch: math.asin((-v.y / d).clamp(-1.0, 1.0)));
    // After setView, which puts the lens back to normal: the zoom of the move (the view is drawn later in this frame).
    cam.lens = frame.lens;
    // Only the camera moves (it redraws the 3D view by itself); rebuilding the whole page every frame made the shot stutter.
    shotSecs = s;
  }

  void _showCover(BbCamFrame frame) {
    final c = frame.light > 0
        ? Color.fromRGBO(255, 248, 225, frame.light.clamp(0.0, 1.0))
        : Color.fromRGBO(0, 0, 0, frame.dark.clamp(0.0, 1.0));
    if (_cover.value != c) _cover.value = c;
  }

  /// The 30 second shot button: in record mode first a 3, 2, 1 on the screen, otherwise the shot starts at once.
  void tapShot() {
    if (flying || countingDown) return;
    if (!recordMode) {
      startShot();
      return;
    }
    setState(() {
      countingDown = true;
      note = '';
    });
    _count.forward(from: 0);
  }

  void _cancelCountdown() {
    _count.stop();
    setState(() {
      countingDown = false;
      hideUi = false;
    });
  }

  /// The shot is playing or its 3, 2, 1 is on the screen: the same buttons show for both.
  bool get _live => flying || countingDown;

  void toggleRecordMode() {
    if (countingDown) _cancelCountdown();
    setState(() => recordMode = !recordMode);
  }

  void startShot() {
    cam.minPitch = -1.4;
    _blendFrom = null;
    _sec.value = 0;
    _shotStart = null;
    _clock
      ..reset()
      ..start();
    setState(() {
      shotSecs = 0;
      hideUi = false;
      note = '';
    });
    _loop.start();
  }

  void _stopShot({bool done = false}) {
    _loop.stop();
    _cover.value = const Color(0x00000000);
    _blendFrom = null;
    _clock.stop();
    cam.minPitch = 0.02;
    cam.lens = 1;
    setState(() {
      shotSecs = -1;
      hideUi = false;
      note = done ? 'That was the 30 second drone shot. Press it again any time, or change the board and film it again.' : '';
    });
    _frameBoard();
  }

  @visibleForTesting
  void setTemplateForTest(String id) => _setTemplate(id);

  Future<void> _loadMove() async {
    try {
      final p = await SharedPreferences.getInstance();
      final setup = p.getString(_kPlaceSetupPrefs);
      if (setup != null) {
        final m = jsonDecode(setup);
        if (m is Map) {
          for (final en in m.entries) {
            if (en.value is List) _setups['${en.key}'] = bbExtrasFromNames([for (final x in en.value as List) '$x']);
          }
        }
      }
      final place = p.getString(_kPlacePrefs);
      // The first place now has a photo too, so it opens like the others.
      if (mounted) unawaited(setPlace(place != null && kBbSettings.any((s) => s.id == place) ? place : 'field', keep: false));
      final saved = p.getString(_kCameraMovePrefs);
      if (saved != null && kBillboardCameraMoves.any((m) => m.$1 == saved) && mounted) setState(() => cameraMove = saved);
      final savedPins = p.getStringList(_kCameraPinsPrefs) ?? const <String>[];
      final good = [for (final id in savedPins) if (kBillboardCameraMoves.any((m) => m.$1 == id)) id];
      if (mounted && good.isNotEmpty) setState(() => pins = good.take(kBillboardMaxPins).toList());
    } catch (_) {}
  }

  /// The pinned camera moves (at most three), in the order they were pinned. Kept on this phone.
  List<String> pins = [];

  /// Pins [id], or takes its pin off when it is already pinned. False when three are pinned already (one must be taken
  /// off first), true when the pin changed.
  bool togglePin(String id) {
    if (!kBillboardCameraMoves.any((m) => m.$1 == id)) return false;
    final next = List<String>.of(pins);
    if (!next.remove(id)) {
      if (next.length >= kBillboardMaxPins) return false;
      next.add(id);
    }
    setState(() => pins = next);
    unawaited(SharedPreferences.getInstance().then((p) => p.setStringList(_kCameraPinsPrefs, next)).catchError((_) => false));
    return true;
  }

  (String, String, String, String) _moveById(String id) => kBillboardCameraMoves.firstWhere((m) => m.$1 == id, orElse: () => kBillboardCameraMoves.first);

  /// The pinned moves on the main screen: one tap uses one, also in the middle of a show.
  Widget _quickPins() => Row(
        key: const ValueKey('bb-quick-pins'),
        children: [
          for (final id in pins)
            Expanded(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 3),
                child: GestureDetector(
                  key: ValueKey('bb-quick-$id'),
                  onTap: () => setCameraMove(id),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 8),
                    decoration: BoxDecoration(
                      color: cameraMove == id ? const Color(0xFF581C87).withValues(alpha: 0.85) : Colors.black.withValues(alpha: 0.6),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: cameraMove == id ? const Color(0xFFF5C14B) : const Color(0xFFC084FC), width: cameraMove == id ? 2 : 1),
                    ),
                    child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                      Text(_moveById(id).$2, style: const TextStyle(fontSize: 15)),
                      const SizedBox(width: 4),
                      Flexible(child: Text(_moveById(id).$3, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 11.5))),
                    ]),
                  ),
                ),
              ),
            ),
        ],
      );

  /// Picks how the camera moves. It is used at once (also in the middle of a shot) and kept on this phone.
  void setCameraMove(String id) {
    if (!kBillboardCameraMoves.any((m) => m.$1 == id)) return;
    if (countingDown && id != cameraMove) {
      // During the 3, 2, 1 the countdown starts over, and then the new move plays.
      _count.forward(from: 0);
    }
    if (flying && id != cameraMove) {
      // The shot starts again from 0:00 with the new move (the full 30 seconds), with a short glide from where the
      // camera is into the start of the new move.
      _blendFrom = BbCamFrame(cam.target - _viewDir() * cam.dist, cam.target, lens: cam.lens);
      _blendAt = 0;
      _sec.value = 0;
      _shotStart = null;
      _clock
        ..reset()
        ..start();
      shotSecs = 0;
    }
    setState(() => cameraMove = id);
    unawaited(SharedPreferences.getInstance().then((p) => p.setString(_kCameraMovePrefs, id)).catchError((_) => false));
  }

  void _cameraSheet() {
    var full = false; // three are pinned and one more was tried
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: const Color(0xFF111827),
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(22))),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, redraw) {
          void pick(String id) {
            Navigator.pop(ctx);
            setCameraMove(id);
          }

          void pin(String id) {
            final ok = togglePin(id);
            redraw(() => full = !ok);
          }

          return SafeArea(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(14, 16, 14, 10),
              child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Text('How the camera moves', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w900)),
                const SizedBox(height: 4),
                const Text('Used straight away, also in the middle of a show. Tap the pin on a move to put it in your top three. Kept on this phone.', style: TextStyle(color: Colors.white60, fontSize: 12.5)),
                const SizedBox(height: 10),
                // Your top three: three in a row, always first.
                const Text('📌 Your top three', style: TextStyle(color: Color(0xFFF5C14B), fontWeight: FontWeight.w900, fontSize: 13.5)),
                if (full) const Padding(padding: EdgeInsets.only(top: 2), child: Text('Three are pinned. Tap the pin of one up here to take it off first.', key: ValueKey('bb-pins-full'), style: TextStyle(color: Color(0xFFFCA5A5), fontWeight: FontWeight.w800, fontSize: 11.5))),
                const SizedBox(height: 6),
                Row(children: [
                  for (var n = 0; n < kBillboardMaxPins; n++)
                    Expanded(
                      child: Padding(
                        padding: EdgeInsets.only(left: n == 0 ? 0 : 4, right: n == kBillboardMaxPins - 1 ? 0 : 4),
                        child: n < pins.length ? _topCell(pins[n], () => pick(pins[n]), () => pin(pins[n])) : _emptyTopCell(),
                      ),
                    ),
                ]),
                const SizedBox(height: 12),
                ConstrainedBox(
                  constraints: BoxConstraints(maxHeight: MediaQuery.of(ctx).size.height * 0.6),
                  // Two moves in every row.
                  child: GridView.count(
                    shrinkWrap: true,
                    crossAxisCount: 2,
                    mainAxisSpacing: 10,
                    crossAxisSpacing: 10,
                    childAspectRatio: 1.45,
                    children: [
                      for (final m in kBillboardCameraMoves)
                        GestureDetector(
                          key: ValueKey('bb-cam-${m.$1}'),
                          onTap: () => pick(m.$1),
                          child: Container(
                            padding: const EdgeInsets.fromLTRB(10, 9, 6, 8),
                            decoration: BoxDecoration(
                              color: cameraMove == m.$1 ? const Color(0xFF1E3A8A) : const Color(0xFF1F2937),
                              borderRadius: BorderRadius.circular(16),
                              border: Border.all(color: cameraMove == m.$1 ? const Color(0xFFF5C14B) : Colors.white12, width: cameraMove == m.$1 ? 2 : 1),
                            ),
                            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                              Row(children: [
                                Text(m.$2, style: const TextStyle(fontSize: 22)),
                                const Spacer(),
                                if (kBillboardCutMoves.contains(m.$1))
                                  Flexible(child: Container(
                                    padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                                    decoration: BoxDecoration(color: const Color(0xFF3B0764), borderRadius: BorderRadius.circular(9)),
                                    child: const Text('transition', maxLines: 1, overflow: TextOverflow.clip, style: TextStyle(color: Color(0xFFE9D5FF), fontWeight: FontWeight.w800, fontSize: 9.5)),
                                  )),
                                if (cameraMove == m.$1) const Padding(padding: EdgeInsets.only(left: 4), child: Icon(Icons.check_circle_rounded, color: Color(0xFFF5C14B), size: 18)),
                                GestureDetector(
                                  key: ValueKey('bb-pin-${m.$1}'),
                                  behavior: HitTestBehavior.opaque,
                                  onTap: () => pin(m.$1),
                                  child: Padding(
                                    padding: const EdgeInsets.fromLTRB(3, 2, 0, 2),
                                    child: Icon(pins.contains(m.$1) ? Icons.push_pin_rounded : Icons.push_pin_outlined, color: pins.contains(m.$1) ? const Color(0xFFF5C14B) : Colors.white38, size: 18),
                                  ),
                                ),
                              ]),
                              const SizedBox(height: 5),
                              Text(m.$3, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 13.5)),
                              const SizedBox(height: 2),
                              Expanded(child: Text(m.$4, overflow: TextOverflow.fade, style: const TextStyle(color: Colors.white60, fontSize: 11, height: 1.25))),
                            ]),
                          ),
                        ),
                    ],
                  ),
                ),
              ]),
            ),
          );
        },
      ),
    );
  }

  /// One of the top three in the camera sheet: tap it to use it, tap its pin to take it out of the top three.
  Widget _topCell(String id, VoidCallback onPick, VoidCallback onUnpin) {
    final m = _moveById(id);
    final on = cameraMove == id;
    return GestureDetector(
      key: ValueKey('bb-top-$id'),
      onTap: onPick,
      child: Container(
        height: 64,
        padding: const EdgeInsets.fromLTRB(8, 6, 4, 6),
        decoration: BoxDecoration(
          gradient: const LinearGradient(colors: [Color(0xFF3B0764), Color(0xFF1E3A8A)]),
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: on ? const Color(0xFFF5C14B) : const Color(0xFFC084FC), width: on ? 2 : 1),
        ),
        child: Row(children: [
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisAlignment: MainAxisAlignment.center, children: [
              Text(m.$2, style: const TextStyle(fontSize: 18)),
              Text(m.$3, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 11.5)),
            ]),
          ),
          GestureDetector(
            key: ValueKey('bb-unpin-$id'),
            behavior: HitTestBehavior.opaque,
            onTap: onUnpin,
            child: const Padding(padding: EdgeInsets.all(3), child: Icon(Icons.push_pin_rounded, color: Color(0xFFF5C14B), size: 18)),
          ),
        ]),
      ),
    );
  }

  Widget _emptyTopCell() => Container(
        height: 64,
        alignment: Alignment.center,
        decoration: BoxDecoration(borderRadius: BorderRadius.circular(14), border: Border.all(color: Colors.white24)),
        child: const Text('Empty pin', style: TextStyle(color: Colors.white38, fontWeight: FontWeight.w700, fontSize: 11.5)),
      );

  /// The way the camera looks right now (from its eye towards its target), one unit long.
  V3 _viewDir() => V3(math.sin(cam.yaw) * math.cos(cam.pitch), -math.sin(cam.pitch), -math.cos(cam.yaw) * math.cos(cam.pitch));

  String get _cameraMoveName => kBillboardCameraMoves.firstWhere((m) => m.$1 == cameraMove, orElse: () => kBillboardCameraMoves.first).$3;

  void _setTemplate(String id) {
    content.template = id;
    setState(() => scene = _buildScene());
    _frameBoard();
    _save();
  }

  void _changed(int sign) {
    content.signs[sign].useDefault = false;
    setState(() {});
    _save();
  }

  Future<void> _pickImage(int sign, {required bool logo}) async {
    try {
      final f = await ImagePicker().pickImage(source: ImageSource.gallery, maxWidth: logo ? 400 : 900, imageQuality: 85);
      if (f == null) return;
      final bytes = await f.readAsBytes();
      final img = await _decode(bytes);
      if (img == null) return;
      final s = content.signs[sign];
      if (logo) {
        s.logoBytes = bytes;
        s.logo = img;
      } else {
        s.picBytes = bytes;
        s.pic = img;
      }
      _changed(sign);
    } catch (_) {
      if (mounted) setState(() => note = 'That picture could not be opened.');
    }
  }

  /// The list of places the boards can stand in, each with a picture of the place.
  void _placeSheet() {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: const Color(0xFF111827),
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(22))),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, redraw) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 16, 14, 10),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
            // At the top: what stands round the boards in the place picked (each place keeps its own).
            Text('Set up ${bbSettingById(placeId).name}', style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w900)),
            const SizedBox(height: 4),
            const Text('Tap to put things round the boards or take them away.', style: TextStyle(color: Colors.white60, fontSize: 12)),
            const SizedBox(height: 8),
            Wrap(
              key: const ValueKey('bb-setup'),
              spacing: 6,
              runSpacing: 6,
              children: [
                for (final e in BbExtra.values)
                  GestureDetector(
                    key: ValueKey('bb-extra-${e.name}'),
                    onTap: () {
                      toggleExtra(e);
                      redraw(() {});
                    },
                    child: Builder(builder: (_) {
                      final on = extrasFor(placeId).contains(e);
                      final info = kBbExtras[e]!;
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 6),
                        decoration: BoxDecoration(
                          color: on ? const Color(0xFF134E4A) : const Color(0xFF1F2937),
                          borderRadius: BorderRadius.circular(18),
                          border: Border.all(color: on ? const Color(0xFF2DD4BF) : Colors.white24, width: on ? 2 : 1),
                        ),
                        child: Row(mainAxisSize: MainAxisSize.min, children: [
                          Text(info.emoji, style: const TextStyle(fontSize: 13)),
                          const SizedBox(width: 4),
                          Text(info.name, style: TextStyle(color: on ? Colors.white : Colors.white70, fontWeight: FontWeight.w800, fontSize: 12)),
                        ]),
                      );
                    }),
                  ),
              ],
            ),
            const SizedBox(height: 14),
            const Text('Where the billboards stand', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w900)),
            const SizedBox(height: 2),
            const Text('Real places from 360 degree photos. Kept on this phone.', style: TextStyle(color: Colors.white60, fontSize: 12)),
            const SizedBox(height: 10),
            // The places take the rest of the height, so the sheet always fits the screen.
            Flexible(
              child: GridView.count(
                key: const ValueKey('bb-places'),
                shrinkWrap: true,
                crossAxisCount: 2,
                mainAxisSpacing: 10,
                crossAxisSpacing: 10,
                childAspectRatio: 1.12,
                children: [
                  for (final s in kBbSettings)
                    GestureDetector(
                      key: ValueKey('bb-place-${s.id}'),
                      onTap: () {
                        Navigator.pop(ctx);
                        if (s.id != placeId) unawaited(setPlace(s.id));
                      },
                      child: Container(
                        clipBehavior: Clip.antiAlias,
                        decoration: BoxDecoration(
                          color: const Color(0xFF1F2937),
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(color: placeId == s.id ? const Color(0xFF2DD4BF) : Colors.white12, width: placeId == s.id ? 2.5 : 1),
                        ),
                        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                          Expanded(
                            child: Stack(fit: StackFit.expand, children: [
                              if (s.photo)
                                Image.asset(s.thumbAsset, fit: BoxFit.cover, cacheWidth: 360, errorBuilder: (_, _, _) => const ColoredBox(color: Color(0xFF334155)))
                              else
                                const DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0xFF0A0F2E), Color(0xFF241552), Color(0xFF3F8F3F)], stops: [0, 0.62, 0.63]))),
                              Positioned(left: 8, top: 6, child: Text(s.emoji, style: const TextStyle(fontSize: 22, shadows: [Shadow(blurRadius: 6)]))),
                              if (placeId == s.id) const Positioned(right: 6, top: 6, child: Icon(Icons.check_circle_rounded, color: Color(0xFF2DD4BF), size: 22)),
                            ]),
                          ),
                          Padding(
                            padding: const EdgeInsets.fromLTRB(9, 6, 9, 7),
                            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                              Text(s.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 13.5)),
                              const SizedBox(height: 2),
                              Text(s.blurb, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Colors.white60, fontSize: 11, height: 1.2)),
                            ]),
                          ),
                        ]),
                      ),
                    ),
                ],
              ),
            ),
          ]),
        ),
      ),
      ),
    );
  }

  void _templateSheet() {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: const Color(0xFF111827),
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(22))),
      builder: (ctx) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 16, 14, 10),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Text('Choose a billboard', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w900)),
            const SizedBox(height: 4),
            const Text('One board on its own, or several boards standing apart.', style: TextStyle(color: Colors.white60, fontSize: 12.5)),
            const SizedBox(height: 12),
            ConstrainedBox(
              constraints: BoxConstraints(maxHeight: MediaQuery.of(ctx).size.height * 0.66),
              // Two boards in every row.
              child: GridView.count(
                shrinkWrap: true,
                crossAxisCount: 2,
                mainAxisSpacing: 10,
                crossAxisSpacing: 10,
                childAspectRatio: 1.05,
                children: [
                  for (final t in kBbTemplates)
                    GestureDetector(
                      onTap: () {
                        Navigator.pop(ctx);
                        _setTemplate(t.id);
                      },
                      child: Container(
                        padding: const EdgeInsets.fromLTRB(10, 10, 10, 8),
                        decoration: BoxDecoration(
                          color: content.template == t.id ? const Color(0xFF1E3A8A) : const Color(0xFF1F2937),
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(color: content.template == t.id ? const Color(0xFFF5C14B) : Colors.white12, width: content.template == t.id ? 2 : 1),
                        ),
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Row(children: [
                            Text(t.emoji, style: const TextStyle(fontSize: 26)),
                            const Spacer(),
                            if (t.signs > 1)
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                decoration: BoxDecoration(color: const Color(0xFF14532D), borderRadius: BorderRadius.circular(10)),
                                child: Text('${t.signs} boards', style: const TextStyle(color: Color(0xFF4ADE80), fontWeight: FontWeight.w800, fontSize: 11)),
                              ),
                            if (content.template == t.id) const Padding(padding: EdgeInsets.only(left: 4), child: Icon(Icons.check_circle_rounded, color: Color(0xFFF5C14B), size: 20)),
                          ]),
                          const SizedBox(height: 6),
                          Text(t.name, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 14)),
                          const SizedBox(height: 3),
                          Expanded(child: Text(t.blurb, overflow: TextOverflow.fade, style: const TextStyle(color: Colors.white60, fontSize: 11.5, height: 1.25))),
                        ]),
                      ),
                    ),
                ],
              ),
            ),
          ]),
        ),
      ),
    );
  }

  void _editSheet() {
    var cur = 0;
    final head = TextEditingController(text: content.signs[0].headline);
    final sub = TextEditingController(text: content.signs[0].subtitle);
    final foot = TextEditingController(text: content.signs[0].footer);
    void fill() {
      final s = content.signs[cur];
      head.text = s.headline;
      sub.text = s.subtitle;
      foot.text = s.footer;
    }

    showModalBottomSheet<void>(
      context: context,
      backgroundColor: const Color(0xFF111827),
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(22))),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setS) {
          final sg = content.signs[cur];
          Widget field(String label, TextEditingController c, void Function(String) on) => Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: TextField(
                  controller: c,
                  style: const TextStyle(color: Colors.white),
                  onChanged: (v) {
                    on(v);
                    _changed(cur);
                  },
                  decoration: InputDecoration(
                    labelText: label,
                    labelStyle: const TextStyle(color: Colors.white60),
                    filled: true,
                    fillColor: const Color(0xFF1F2937),
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide.none),
                  ),
                ),
              );
          Widget imgButton(String label, bool has, VoidCallback pick, VoidCallback clear) => Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Row(children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () async {
                        pick();
                        await Future<void>.delayed(const Duration(milliseconds: 400));
                        setS(() {});
                      },
                      icon: Icon(has ? Icons.check_circle_rounded : Icons.add_photo_alternate_rounded, color: has ? const Color(0xFF4ADE80) : Colors.white70),
                      label: Text(label, style: const TextStyle(color: Colors.white)),
                    ),
                  ),
                  if (has)
                    IconButton(
                        onPressed: () {
                          clear();
                          setS(() {});
                        },
                        icon: const Icon(Icons.close_rounded, color: Colors.white54)),
                ]),
              );
          return Padding(
            padding: EdgeInsets.only(left: 16, right: 16, top: 16, bottom: MediaQuery.of(ctx).viewInsets.bottom + 16),
            child: SingleChildScrollView(
              child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Text('Edit your billboard', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w900)),
                const SizedBox(height: 4),
                Text(sg.useDefault ? 'Now it shows the NGMY logo, words and ads. Change anything and it becomes yours.' : 'This sign is your own.', style: const TextStyle(color: Colors.white60, fontSize: 12.5)),
                if (tpl.signs > 1) ...[
                  const SizedBox(height: 10),
                  const Text('Which sign?', style: TextStyle(color: Colors.white70, fontWeight: FontWeight.w700)),
                  const SizedBox(height: 6),
                  Wrap(spacing: 8, runSpacing: 8, children: [
                    for (var i = 0; i < tpl.signs; i++)
                      GestureDetector(
                        onTap: () {
                          cur = i;
                          fill();
                          setS(() {});
                        },
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                          decoration: BoxDecoration(
                            color: cur == i ? const Color(0xFF1E3A8A) : const Color(0xFF1F2937),
                            borderRadius: BorderRadius.circular(18),
                            border: Border.all(color: cur == i ? const Color(0xFFF5C14B) : Colors.white24, width: 2),
                          ),
                          child: Text('Sign ${i + 1}', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 13)),
                        ),
                      ),
                  ]),
                ],
                const SizedBox(height: 12),
                field('Big words', head, (v) => sg.headline = v),
                field('Smaller words', sub, (v) => sg.subtitle = v),
                field('Bottom line (web address)', foot, (v) => sg.footer = v),
                imgButton(sg.logoBytes != null ? 'Your logo is on (change)' : 'Put your own logo (default: NGMY logo)', sg.logoBytes != null, () => _pickImage(cur, logo: true), () {
                  sg.logoBytes = null;
                  sg.logo = null;
                  _changed(cur);
                }),
                imgButton(sg.picBytes != null ? 'Your picture is on (change)' : 'Put your own picture', sg.picBytes != null, () => _pickImage(cur, logo: false), () {
                  sg.picBytes = null;
                  sg.pic = null;
                  _changed(cur);
                }),
                const SizedBox(height: 4),
                const Text('Colours', style: TextStyle(color: Colors.white70, fontWeight: FontWeight.w700)),
                const SizedBox(height: 6),
                Wrap(spacing: 8, runSpacing: 8, children: [
                  for (var i = 0; i < kBbSchemes.length; i++)
                    GestureDetector(
                      onTap: () {
                        sg.scheme = i;
                        _changed(cur);
                        setS(() {});
                      },
                      child: Container(
                        width: 74,
                        padding: const EdgeInsets.symmetric(vertical: 8),
                        decoration: BoxDecoration(
                          gradient: LinearGradient(colors: [kBbSchemes[i].a, kBbSchemes[i].b]),
                          borderRadius: BorderRadius.circular(10),
                          border: Border.all(color: sg.scheme == i && !sg.useDefault ? const Color(0xFFF5C14B) : Colors.white24, width: 2),
                        ),
                        child: Center(child: Text(kBbSchemes[i].name, style: TextStyle(color: kBbSchemes[i].text, fontSize: 11, fontWeight: FontWeight.w800))),
                      ),
                    ),
                ]),
                const SizedBox(height: 14),
                Row(children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () {
                        if (tpl.signs > 1) {
                          content.resetAll();
                        } else {
                          sg.resetToNgmy();
                        }
                        fill();
                        setState(() {});
                        _save();
                        setS(() {});
                      },
                      icon: const Icon(Icons.restart_alt_rounded, color: Color(0xFFF5C14B)),
                      label: Text(tpl.signs > 1 ? 'All signs back to the NGMY default' : 'Back to the NGMY default', style: const TextStyle(color: Color(0xFFF5C14B))),
                    ),
                  ),
                  const SizedBox(width: 10),
                  FilledButton(onPressed: () => Navigator.pop(ctx), child: const Text('Done')),
                ]),
              ]),
            ),
          );
        },
      ),
    );
  }

  Widget _pill(String label, VoidCallback onTap, {Color color = const Color(0xFF38BDF8), bool on = false}) => GestureDetector(
        onTap: onTap,
        child: Container(
          height: 42,
          alignment: Alignment.center,
          padding: const EdgeInsets.symmetric(horizontal: 8),
          decoration: BoxDecoration(color: on ? color.withValues(alpha: 0.3) : Colors.black.withValues(alpha: 0.6), borderRadius: BorderRadius.circular(21), border: Border.all(color: color)),
          child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, textAlign: TextAlign.center, style: TextStyle(color: color, fontWeight: FontWeight.w800, fontSize: 13)),
        ),
      );

  /// One line of the buttons at the bottom: the buttons share the width evenly, so the two lines line up.
  Widget _line(List<Widget> buttons) => Row(children: [
        for (var i = 0; i < buttons.length; i++) ...[
          if (i > 0) const SizedBox(width: 8),
          buttons[i],
        ],
      ]);

  /// The record mode switch next to Edit: a grey dot when off, a glowing red dot and REC when on.
  Widget _recordButton() {
    const red = Color(0xFFF87171);
    return Semantics(
      button: true,
      toggled: recordMode,
      label: 'Record mode',
      child: GestureDetector(
        key: const ValueKey('bb-record-mode'),
        onTap: toggleRecordMode,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
          decoration: BoxDecoration(
            color: recordMode ? red.withValues(alpha: 0.3) : Colors.black.withValues(alpha: 0.6),
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: recordMode ? red : Colors.white38),
          ),
          child: Row(mainAxisSize: MainAxisSize.min, children: [
            Container(
              width: 14,
              height: 14,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: recordMode ? const Color(0xFFEF4444) : Colors.transparent,
                border: Border.all(color: recordMode ? Colors.white : red, width: 2),
                boxShadow: recordMode ? const [BoxShadow(color: Color(0xAAEF4444), blurRadius: 8)] : null,
              ),
            ),
            if (recordMode) ...[
              const SizedBox(width: 6),
              const Text('REC', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 13, letterSpacing: 1)),
            ],
          ]),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final pad = MediaQuery.of(context).padding;
    return Scaffold(
      backgroundColor: Colors.black,
      body: Stack(children: [
        Positioned.fill(child: Scene3DView(scene: scene, cam: cam, background: const Color(0xFF8DB2D8), panorama: _pano, movers: _life?.movers)),
        // The fade or flash between boards: only this cover changes during the shot.
        Positioned.fill(
          child: IgnorePointer(
            child: ValueListenableBuilder<Color>(
              valueListenable: _cover,
              builder: (context, c, _) => c.a <= 0 ? const SizedBox.shrink() : ColoredBox(color: c),
            ),
          ),
        ),
        // A little clock while the show plays, so it is plain it carries on (it changes once a second).
        if (flying && !hideUi)
          Positioned(
            top: pad.top + 10,
            right: 12,
            child: IgnorePointer(
              child: ValueListenableBuilder<int>(
                valueListenable: _sec,
                builder: (context, v, _) => Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(color: Colors.black.withValues(alpha: 0.55), borderRadius: BorderRadius.circular(12)),
                  child: Text('0:${v.toString().padLeft(2, '0')} / 0:30', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 12)),
                ),
              ),
            ),
          ),
        if (!_live)
          Positioned(
            top: pad.top + 8,
            left: 8,
            right: 8,
            child: Row(children: [
              GestureDetector(
                onTap: () => Navigator.of(context).maybePop(),
                child: Container(width: 40, height: 40, decoration: BoxDecoration(color: Colors.black.withValues(alpha: 0.55), shape: BoxShape.circle, border: Border.all(color: Colors.white38)), child: const Icon(Icons.arrow_back_ios_new_rounded, color: Colors.white, size: 18)),
              ),
              const SizedBox(width: 10),
              Expanded(child: Text('Billboard studio · ${tpl.name}', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 16, shadows: [Shadow(blurRadius: 6)]))),
            ]),
          ),
        // Record mode: the big 3, 2, 1 before the shot starts.
        if (countingDown)
          Positioned.fill(
            child: IgnorePointer(
              child: RepaintBoundary(child: Center(child: _BbCountdown(progress: _count))),
            ),
          ),
        // While the drone flies (or counts down) and everything is hidden, a tap anywhere brings the buttons back.
        if (_live && hideUi)
          Positioned.fill(
            child: GestureDetector(behavior: HitTestBehavior.opaque, onTap: () => setState(() => hideUi = false)),
          ),
        if (!(_live && hideUi))
          Positioned(
            left: 10,
            right: 10,
            bottom: pad.bottom + 12,
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              if (note.isNotEmpty && !_live)
                Container(
                  margin: const EdgeInsets.only(bottom: 8),
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(color: const Color(0xFF14532D).withValues(alpha: 0.95), borderRadius: BorderRadius.circular(12), border: Border.all(color: const Color(0xFF4ADE80))),
                  child: Text(note, style: const TextStyle(color: Colors.white, fontSize: 12.5, fontWeight: FontWeight.w700)),
                ),
              // The pinned top three, one tap away (also while the show plays).
              if (pins.isNotEmpty) Padding(padding: const EdgeInsets.only(bottom: 8), child: _quickPins()),
              // Always two lines of buttons, each sharing its width evenly.
              if (!_live) ...[
                _line([
                  Expanded(flex: 5, child: _pill('🪧 Billboard', _templateSheet, color: const Color(0xFFF5C14B))),
                  Expanded(flex: 4, child: _pill('✏️ Edit', _editSheet, color: const Color(0xFF4ADE80))),
                  _recordButton(),
                  Expanded(flex: 6, child: _pill('🎬 Drone shot', tapShot, on: true)),
                ]),
                const SizedBox(height: 8),
                _line([
                  Expanded(child: _pill(loadingPlace ? '📍 Opening…' : '📍 ${bbSettingById(placeId).name}', _placeSheet, color: const Color(0xFF2DD4BF))),
                  Expanded(child: _pill('🎥 $_cameraMoveName', _cameraSheet, color: const Color(0xFFC084FC))),
                ]),
              ] else ...[
                _line([
                  Expanded(child: _pill('⏹ Stop the drone', countingDown ? _cancelCountdown : _stopShot, color: const Color(0xFFF87171), on: true)),
                  Expanded(child: _pill('👁 Hide everything', () => setState(() => hideUi = true), color: const Color(0xFFE2E8F0))),
                ]),
                const SizedBox(height: 8),
                _line([Expanded(child: _pill('🎥 Camera: $_cameraMoveName', _cameraSheet, color: const Color(0xFFC084FC)))]),
              ],
            ]),
          ),
      ]),
    );
  }
}

/// The big 3, 2, 1 of record mode: each number grows in and fades while a red ring fills round it, one a second.
class _BbCountdown extends StatelessWidget {
  const _BbCountdown({required this.progress});

  /// 0 to 1 over the three seconds.
  final Animation<double> progress;

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: progress,
      builder: (context, _) {
        final t = progress.value * 3;
        final n = (3 - t.floor()).clamp(1, 3);
        final p = (t - t.floor()).clamp(0.0, 1.0);
        final grow = Curves.easeOutBack.transform(math.min(1.0, p / 0.35));
        final fade = p < 0.8 ? 1.0 : (1 - p) / 0.2;
        return SizedBox(
          width: 190,
          height: 190,
          child: CustomPaint(
            painter: _BbRingPainter(p),
            child: Center(
              child: Opacity(
                opacity: fade.clamp(0.0, 1.0),
                child: Transform.scale(
                  scale: 0.6 + 0.4 * grow,
                  child: Text(
                    '$n',
                    key: const ValueKey('bb-countdown'),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 104,
                      fontWeight: FontWeight.w900,
                      height: 1,
                      shadows: [Shadow(color: Color(0xCCEF4444), blurRadius: 24), Shadow(blurRadius: 8)],
                    ),
                  ),
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}

class _BbRingPainter extends CustomPainter {
  _BbRingPainter(this.p);
  final double p;

  @override
  void paint(Canvas canvas, Size size) {
    final c = size.center(Offset.zero);
    final r = size.shortestSide / 2 - 6;
    canvas.drawCircle(c, r, Paint()..color = const Color(0x99000000));
    canvas.drawCircle(c, r, Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 6
      ..color = const Color(0x33FFFFFF));
    canvas.drawArc(
      Rect.fromCircle(center: c, radius: r),
      -math.pi / 2,
      math.pi * 2 * p,
      false,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 6
        ..strokeCap = StrokeCap.round
        ..color = const Color(0xFFEF4444),
    );
  }

  @override
  bool shouldRepaint(_BbRingPainter old) => old.p != p;
}
