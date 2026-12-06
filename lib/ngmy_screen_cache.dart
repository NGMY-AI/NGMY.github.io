import 'dart:ui' as ui;

import 'package:flutter/painting.dart';
import 'package:flutter/scheduler.dart';

// Little screens on the lab board (a TV, a phone, a watch) show the whole real ad. Drawing a whole ad every frame for
// every little screen would make the board slow, so the picture is made a set number of times a second, kept, and
// shown again in between. Screens that show the same thing at the same moment share one picture.

class _Shot {
  _Shot(this.bucket, this.picture);
  final int bucket;
  final ui.Picture picture;
}

// The drawing is recorded (a short list of drawing steps) and played back, never turned into pixels here: making pixels
// on the spot made the phone wait for the graphics chip each time, which showed as the screens stuttering.
final Map<Object, _Shot> _shots = <Object, _Shot>{};
const int _kMaxShots = 24;

/// Recordings no longer shown: the frame on its way to the screen may still use them, so they are let go after it.
final List<ui.Picture> _retired = [];
bool _releaseQueued = false;

void _retire(ui.Picture p) {
  _retired.add(p);
  if (_releaseQueued) return;
  final SchedulerBinding binding;
  try {
    binding = SchedulerBinding.instance;
  } catch (_) {
    // No frames at all (a plain test): nothing can still be showing them.
    for (final d in _retired) {
      d.dispose();
    }
    _retired.clear();
    return;
  }
  _releaseQueued = true;
  binding.addPostFrameCallback((_) {
    // One more frame, then let them go.
    binding.addPostFrameCallback((_) {
      _releaseQueued = false;
      final done = List.of(_retired);
      _retired.clear();
      for (final d in done) {
        d.dispose();
      }
    });
  });
}

/// True while a 3D room is making its own kept picture of a screen: the ad is then drawn straight into that picture
/// (making a second picture of it first, and copying it in, doubled the work and made the phone stop again and again).
bool ngmyMakingScreenPicture = false;

/// Draws [draw] into the [size] box at the top left of [c], from a picture made [fps] times a second at [time] and
/// kept under [key]. Recorded drawings stay sharp at any zoom, so [sharp] is no longer needed (kept so callers need not change).
void ngmyDrawCachedScreen(Canvas c, Object key, Size size, double time, void Function(Canvas c) draw, {double fps = 15, double sharp = 4}) {
  if (size.width <= 0 || size.height <= 0) return;
  if (ngmyMakingScreenPicture) {
    c.save();
    c.clipRect(Offset.zero & size);
    draw(c);
    c.restore();
    return;
  }
  final bucket = (time * fps).floor();
  var shot = _shots.remove(key);
  if (shot == null || shot.bucket != bucket) {
    final rec = ui.PictureRecorder();
    final pc = Canvas(rec)..clipRect(Offset.zero & size);
    draw(pc);
    final old = shot?.picture;
    if (old != null) _retire(old);
    shot = _Shot(bucket, rec.endRecording());
  }
  _shots[key] = shot;
  while (_shots.length > _kMaxShots) {
    _retire(_shots.remove(_shots.keys.first)!.picture);
  }
  c.save();
  c.clipRect(Offset.zero & size);
  c.drawPicture(shot.picture);
  c.restore();
}
