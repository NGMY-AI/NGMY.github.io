import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';

// Core Protocol is part of the app itself (not its own download), so it opens at once after the app is closed and
// opened again, with no loading page.
import 'ngmy_core_protocol_sims.dart' deferred as sims;
import 'ngmy_deferred.dart';
import 'ngmy_hud_tech_shell.dart';
import 'ngmy_platform_graphics.dart';
import 'ngmy_vault_arcade.dart' deferred as vault;
import 'ngmy_cone_canyon.dart' deferred as cone;
import 'ngmy_signal_grid_agent.dart' deferred as sg_agent;
import 'main.dart' show ngmyEmailIsAdmin;
import 'ngmy_civic_registry_cloud.dart' show ngmyCurrentAuthEmail;
import 'ngmy_signal_alerts.dart';

/// Opens Signal Grid (admins: the trading agent; members: the Trading Academy). With `system` 'options' or
/// 'scalper' (admins), that fast system opens on top of the agent, so back returns to Signal Grid. Used by
/// tapped notifications.
Future<String?> ngmyOpenSignalGridPlace(BuildContext context, {String? system}) async {
  final admin = ngmyEmailIsAdmin(ngmyCurrentAuthEmail());
  final nav = Navigator.of(context);
  unawaited(nav.push(
    MaterialPageRoute<void>(
      builder: (_) => NgmyDeferred(
        load: sg_agent.loadLibrary,
        build: () => admin ? sg_agent.NgmySignalGridAgentScreen() : sg_agent.NgmySignalGridLearnScreen(),
      ),
    ),
  ));
  if (!admin || (system != 'options' && system != 'scalper')) return 'Opened Signal Grid.';
  try {
    await sg_agent.loadLibrary();
  } catch (_) {
    return 'Opened Signal Grid.';
  }
  unawaited(nav.push(MaterialPageRoute<void>(builder: (_) => sg_agent.NgmyFastSystemScreen(system: system!))));
  return system == 'options' ? 'Opened Options.' : 'Opened Scalper.';
}

/// Home “tech deck” under the spending cards — robotic HUD frames with motion.
/// Tapping a frame opens a full-screen pulse / scan animation.
/// Vault Channel opens the offline Vault Arcade (ads + tech games + local progress).

class NgmyHomeTechFramesPanel extends StatefulWidget {
  const NgmyHomeTechFramesPanel({super.key});

  @override
  State<NgmyHomeTechFramesPanel> createState() => _NgmyHomeTechFramesPanelState();
}

class _NgmyHomeTechFramesPanelState extends State<NgmyHomeTechFramesPanel> {

  @override
  void initState() {
    super.initState();
    // Signal Grid alerts (admins, and members who finished the Trading Academy). Runs once per app run.
    // Web only: that is where its notifications are shown (and tests never get a stray timer).
    if (kIsWeb) {
      NgmySignalAlerts.start();
      // Fetch the Signal Grid screens' code quietly a little after the home screen is up, so the first tap
      // opens it at once instead of waiting for the download.
      Future<void>.delayed(const Duration(seconds: 8), () => sg_agent.loadLibrary().catchError((_) {}));
    }
  }

  Future<void> _openExperience(_TechFrameSpec spec) async {
    // Signal Grid: admins get the Alpaca paper-trading agent; members get the Trading Academy
    // (lessons, live signals and the tutor).
    if (spec.kind == _TechKind.signal) {
      final admin = ngmyEmailIsAdmin(ngmyCurrentAuthEmail());
      await Navigator.of(context).push(
        MaterialPageRoute<void>(
          builder: (_) => NgmyDeferred(
            load: sg_agent.loadLibrary,
            build: () => admin ? sg_agent.NgmySignalGridAgentScreen() : sg_agent.NgmySignalGridLearnScreen(),
          ),
        ),
      );
      return;
    }
    if (spec.kind == _TechKind.vault) {
      await Navigator.of(context).push(
        PageRouteBuilder(
          opaque: true,
          transitionDuration: const Duration(milliseconds: 420),
          reverseTransitionDuration: const Duration(milliseconds: 320),
          pageBuilder: (_, anim, secondary) => FadeTransition(
            opacity: CurvedAnimation(parent: anim, curve: Curves.easeOutCubic),
            child: NgmyDeferred(load: vault.loadLibrary, build: () => vault.NgmyVaultArcadeScreen()),
          ),
        ),
      );
      return;
    }
    // Neural Link opens the Cone Canyon 3D car game.
    if (spec.kind == _TechKind.neural) {
      await Navigator.of(context).push(
        MaterialPageRoute<void>(
          builder: (_) => NgmyDeferred(load: cone.loadLibrary, build: () => cone.NgmyConeCanyonScreen()),
        ),
      );
      return;
    }
    if (spec.kind == _TechKind.core) {
      await Navigator.of(context).push(
        PageRouteBuilder(
          opaque: true,
          transitionDuration: const Duration(milliseconds: 420),
          reverseTransitionDuration: const Duration(milliseconds: 320),
          pageBuilder: (_, anim, secondary) => FadeTransition(
            opacity: CurvedAnimation(parent: anim, curve: Curves.easeOutCubic),
            child: NgmyDeferred(load: sims.loadLibrary, build: () => sims.NgmyCoreProtocolSimsScreen()),
          ),
        ),
      );
      return;
    }
    await Navigator.of(context).push(
      PageRouteBuilder(
        opaque: false,
        barrierColor: Colors.black.withValues(alpha: 0.55),
        transitionDuration: const Duration(milliseconds: 420),
        reverseTransitionDuration: const Duration(milliseconds: 320),
        pageBuilder: (_, anim, secondary) => FadeTransition(
          opacity: CurvedAnimation(parent: anim, curve: Curves.easeOutCubic),
          child: _TechPulseExperience(spec: spec),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    // Light mode is calm: the clocks stop and the cards stay still. The shared HUD clock moves the cards ~11 times a
    // second without asking the phone to redraw the whole home page 60 times a second (it did before, in dark mode).
    return NgmyHudMotion(
      builder: (context, pulse, scan, orbit) {
        // Twice the previous shrink (300→270 was −30; now −60 more → 210).
        const gap = 10.0;
        const topH = 210.0;
        const barH = 96.0;
        return Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            SizedBox(
              height: topH,
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Expanded(
                    child: _TechFrameCard(
                      spec: _TechFrameSpec.neural,
                      pulse: pulse,
                      scan: scan,
                      orbit: orbit,
                      onTap: () => _openExperience(_TechFrameSpec.neural),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: _TechFrameCard(
                      spec: _TechFrameSpec.signal,
                      pulse: pulse,
                      scan: (scan + 0.35) % 1.0,
                      orbit: (orbit + 0.22) % 1.0,
                      onTap: () => _openExperience(_TechFrameSpec.signal),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: gap),
            SizedBox(
              height: barH,
              child: _TechFrameCard(
                spec: _TechFrameSpec.core,
                pulse: pulse,
                scan: (scan + 0.62) % 1.0,
                orbit: (orbit + 0.48) % 1.0,
                wide: true,
                onTap: () => _openExperience(_TechFrameSpec.core),
              ),
            ),
            const SizedBox(height: gap),
            SizedBox(
              height: barH,
              child: _TechFrameCard(
                spec: _TechFrameSpec.vault,
                pulse: pulse,
                scan: (scan + 0.18) % 1.0,
                orbit: (orbit + 0.71) % 1.0,
                wide: true,
                onTap: () => _openExperience(_TechFrameSpec.vault),
              ),
            ),
          ],
        );
      },
    );
  }
}

enum _TechKind { neural, signal, core, vault }

class _TechFrameSpec {
  const _TechFrameSpec({
    required this.kind,
    required this.title,
    required this.subtitle,
    required this.badge,
    required this.colors,
    required this.icon,
  });

  final _TechKind kind;
  final String title;
  final String subtitle;
  final String badge;
  final List<Color> colors;
  final IconData icon;

  static const neural = _TechFrameSpec(
    kind: _TechKind.neural,
    title: 'NEURAL LINK',
    subtitle: 'Cone Canyon · 3D car game',
    badge: 'NODE A',
    colors: [Color(0xFF22D3EE), Color(0xFF6366F1)],
    icon: Icons.hub_rounded,
  );

  static const signal = _TechFrameSpec(
    kind: _TechKind.signal,
    title: 'SIGNAL GRID',
    subtitle: 'Freq sweep · online',
    badge: 'NODE B',
    colors: [Color(0xFFA78BFA), Color(0xFFEC4899)],
    icon: Icons.radar_rounded,
  );

  static const core = _TechFrameSpec(
    kind: _TechKind.core,
    title: 'CORE PROTOCOL',
    subtitle: 'Piano · drums · labs · games',
    badge: 'MAINFRAME',
    colors: [Color(0xFF34D399), Color(0xFF06B6D4), Color(0xFF818CF8)],
    icon: Icons.memory_rounded,
  );

  static const vault = _TechFrameSpec(
    kind: _TechKind.vault,
    title: 'VAULT CHANNEL',
    subtitle: 'Word Match · Neon Serpent · coins',
    badge: 'SECURE',
    colors: [Color(0xFFFBBF24), Color(0xFFF97316), Color(0xFFEF4444)],
    icon: Icons.shield_rounded,
  );
}

class _TechFrameCard extends StatelessWidget {
  const _TechFrameCard({
    required this.spec,
    required this.pulse,
    required this.scan,
    required this.orbit,
    required this.onTap,
    this.wide = false,
  });

  final _TechFrameSpec spec;
  final double pulse;
  final double scan;
  final double orbit;
  final VoidCallback onTap;
  final bool wide;

  @override
  Widget build(BuildContext context) {
    if (NgmyHudInk.calm(context)) return _calmCard(context);
    final glow = 0.35 + pulse * 0.35;
    final isLight = Theme.of(context).brightness == Brightness.light;
    final ink = isLight ? const Color(0xFF0F172A) : Colors.white;
    final muted = isLight ? const Color(0xFF64748B) : Colors.white.withValues(alpha: 0.58);
    return Material(
      color: Colors.transparent,
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: onTap,
        child: CustomPaint(
          painter: _HudFramePainter(
            colors: spec.colors,
            pulse: pulse,
            scan: scan,
            orbit: orbit,
            glow: glow,
            lightMode: isLight,
          ),
          child: ClipRRect(
            borderRadius: BorderRadius.circular(24),
            child: ngmyClipBackdrop(
              borderRadius: BorderRadius.circular(24),
              sigma: isLight ? 6 : 18,
              child: Container(
                width: double.infinity,
                height: double.infinity,
                padding: EdgeInsets.fromLTRB(wide ? 16 : 16, wide ? 12 : 16, wide ? 16 : 16, wide ? 12 : 16),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(24),
                  gradient: LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: isLight
                        ? [
                            Colors.white,
                            Color.lerp(Colors.white, spec.colors.first, 0.14)!,
                            Color.lerp(const Color(0xFFF1F5F9), spec.colors.last, 0.10)!,
                            const Color(0xFFF1F5F9),
                          ]
                        : [
                            const Color(0xFF0B1220),
                            Color.lerp(const Color(0xFF0B1220), spec.colors.first, 0.22)!,
                            Color.lerp(const Color(0xFF020617), spec.colors.last, 0.16)!,
                            const Color(0xFF020617),
                          ],
                  ),
                  border: isLight
                      ? Border.all(color: spec.colors.first.withValues(alpha: 0.4 + pulse * 0.15))
                      : null,
                ),
                child: wide ? _wideBody(ink: ink, muted: muted, isLight: isLight) : _tallBody(ink: ink, muted: muted, isLight: isLight),
              ),
            ),
          ),
        ),
      ),
    );
  }

  /// Light mode: each home frame filled with its own colour (a rich gradient), a white icon tile and white words.
  /// Nothing glows or moves.
  Widget _calmCard(BuildContext context) {
    // Two colours only: Core Protocol wears Neural Link's colour, Vault Channel wears Signal Grid's (the owner's choice).
    final accent = switch (spec.kind) {
      _TechKind.neural || _TechKind.core => _TechFrameSpec.neural.colors.first,
      _TechKind.signal || _TechKind.vault => _TechFrameSpec.signal.colors.first,
    };
    final iconInk = NgmyCalmLight.accentInk(accent);
    final badge = Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.22),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        spec.badge,
        style: const TextStyle(color: Colors.white, fontSize: 9.5, fontWeight: FontWeight.w800, letterSpacing: 1.0),
      ),
    );
    final title = Text(
      spec.title,
      maxLines: 1,
      overflow: TextOverflow.ellipsis,
      style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 14, letterSpacing: 0.6),
    );
    final sub = Text(
      spec.subtitle,
      maxLines: 1,
      overflow: TextOverflow.ellipsis,
      style: TextStyle(color: Colors.white.withValues(alpha: 0.88), fontSize: 11.5, fontWeight: FontWeight.w500),
    );
    Widget tile(double size) => Container(
          key: const Key('ngmy-calm-icon'),
          width: size,
          height: size,
          decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(size * 0.28)),
          alignment: Alignment.center,
          child: Icon(spec.icon, color: iconInk, size: size * 0.5),
        );
    final body = wide
        ? Row(
            children: [
              tile(52),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Align(alignment: Alignment.centerLeft, child: badge),
                    const SizedBox(height: 5),
                    title,
                    const SizedBox(height: 2),
                    sub,
                  ],
                ),
              ),
              const Icon(Icons.chevron_right_rounded, color: Colors.white, size: 26),
            ],
          )
        : Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              badge,
              const Spacer(),
              Center(child: tile(66)),
              const Spacer(),
              title,
              const SizedBox(height: 3),
              sub,
            ],
          );
    return SizedBox.expand(
      child: NgmyCalmColourFrame(
        key: Key('home-tech-calm-${spec.kind.name}'),
        accent: accent,
        strong: true,
        radius: 26,
        rim: 6,
        padding: EdgeInsets.fromLTRB(12, wide ? 6 : 10, wide ? 6 : 12, wide ? 6 : 10),
        onTap: onTap,
        child: body,
      ),
    );
  }

  Widget _tallBody({required Color ink, required Color muted, required bool isLight}) {
    return LayoutBuilder(
      builder: (context, constraints) {
        // Big center orb — screenshot proportions.
        final orb = (math.min(constraints.maxHeight * 0.58, constraints.maxWidth * 0.72)).clamp(88.0, 140.0);
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                _badge(isLight: isLight),
                const Spacer(),
                Icon(spec.icon, size: 22, color: ink.withValues(alpha: 0.9)),
              ],
            ),
            Expanded(
              child: Center(
                child: SizedBox(
                  width: orb,
                  height: orb,
                  child: CustomPaint(
                    painter: _OrbPainter(
                      colors: spec.colors,
                      pulse: pulse,
                      orbit: orbit,
                      kind: spec.kind,
                      compact: false,
                    ),
                  ),
                ),
              ),
            ),
            Text(
              spec.title,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                color: ink.withValues(alpha: 0.96),
                fontWeight: FontWeight.w900,
                fontSize: 13.5,
                letterSpacing: 1.05,
                height: 1.15,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              spec.subtitle,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                color: muted,
                fontSize: 11,
                fontWeight: FontWeight.w600,
                height: 1.1,
              ),
            ),
          ],
        );
      },
    );
  }

  Widget _wideBody({required Color ink, required Color muted, required bool isLight}) {
    return Row(
      children: [
        SizedBox(
          width: 64,
          height: 64,
          child: CustomPaint(
            painter: _OrbPainter(colors: spec.colors, pulse: pulse, orbit: orbit, kind: spec.kind, compact: true),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              _badge(isLight: isLight),
              const SizedBox(height: 5),
              Text(
                spec.title,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(color: ink, fontWeight: FontWeight.w900, fontSize: 14, letterSpacing: 1.1),
              ),
              const SizedBox(height: 2),
              Text(
                spec.subtitle,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(color: muted, fontSize: 11.5, fontWeight: FontWeight.w600),
              ),
            ],
          ),
        ),
        Icon(Icons.play_arrow_rounded, color: ink.withValues(alpha: 0.75 + pulse * 0.25), size: 26),
      ],
    );
  }

  Widget _badge({required bool isLight}) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: spec.colors.first.withValues(alpha: 0.55)),
        color: isLight ? spec.colors.first.withValues(alpha: 0.12) : Colors.black.withValues(alpha: 0.25),
      ),
      child: Text(
        spec.badge,
        style: TextStyle(
          color: isLight ? const Color(0xFF0F172A) : spec.colors.first.withValues(alpha: 0.95),
          fontSize: 9.5,
          fontWeight: FontWeight.w900,
          letterSpacing: 1.0,
        ),
      ),
    );
  }
}

class _HudFramePainter extends CustomPainter {
  _HudFramePainter({
    required this.colors,
    required this.pulse,
    required this.scan,
    required this.orbit,
    required this.glow,
    this.lightMode = false,
  });

  final List<Color> colors;
  final double pulse;
  final double scan;
  final double orbit;
  final double glow;
  final bool lightMode;

  @override
  void paint(Canvas canvas, Size size) {
    final r = RRect.fromRectAndRadius(Offset.zero & size, const Radius.circular(24));
    final border = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = lightMode ? 1.8 : 1.4
      ..shader = LinearGradient(
        colors: [
          colors.first.withValues(alpha: 0.35 + glow * 0.45),
          lightMode ? colors.first.withValues(alpha: 0.55) : Colors.white.withValues(alpha: 0.35),
          colors.last.withValues(alpha: 0.45 + glow * 0.35),
        ],
      ).createShader(Offset.zero & size);
    canvas.drawRRect(r, border);

    // Scan line
    final sy = size.height * scan;
    final scanPaint = Paint()
      ..shader = LinearGradient(
        begin: Alignment.topCenter,
        end: Alignment.bottomCenter,
        colors: [
          colors.first.withValues(alpha: 0.0),
          colors.first.withValues(alpha: lightMode ? 0.16 : 0.22),
          colors.first.withValues(alpha: 0.0),
        ],
      ).createShader(Rect.fromLTWH(0, sy - 18, size.width, 36));
    canvas.drawRect(Rect.fromLTWH(6, sy - 18, size.width - 12, 36), scanPaint);

    // Tiny orbit ticks
    final cx = size.width - 22;
    final cy = 22.0;
    final tick = Paint()..color = colors.last.withValues(alpha: lightMode ? 0.85 : 0.7)..strokeWidth = 1.5;
    for (var i = 0; i < 6; i++) {
      final a = orbit * math.pi * 2 + i * (math.pi / 3);
      canvas.drawCircle(Offset(cx + math.cos(a) * 8, cy + math.sin(a) * 8), 1.2, tick);
    }
  }

  @override
  bool shouldRepaint(covariant _HudFramePainter old) =>
      old.pulse != pulse || old.scan != scan || old.orbit != orbit || old.glow != glow || old.lightMode != lightMode;
}

class _OrbPainter extends CustomPainter {
  _OrbPainter({
    required this.colors,
    required this.pulse,
    required this.orbit,
    required this.kind,
    this.compact = false,
  });

  final List<Color> colors;
  final double pulse;
  final double orbit;
  final _TechKind kind;
  final bool compact;

  @override
  void paint(Canvas canvas, Size size) {
    final c = Offset(size.width / 2, size.height / 2);
    // Compact keeps rings inside the box so they don't collide with titles.
    final radius = size.shortestSide * (compact ? 0.30 : 0.34);
    final haloStep = compact ? 3.5 : 7.0;
    final haloPulse = compact ? 1.5 : 4.0;
    final accentR = compact ? radius + 6 : radius + 12;

    for (var i = (compact ? 2 : 3); i >= 1; i--) {
      canvas.drawCircle(
        c,
        radius + i * haloStep + pulse * haloPulse,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1
          ..color = colors.first.withValues(alpha: 0.12 * i),
      );
    }

    final fill = Paint()
      ..shader = RadialGradient(
        colors: [
          Colors.white.withValues(alpha: 0.55),
          colors.first.withValues(alpha: 0.85),
          colors.last.withValues(alpha: 0.55),
        ],
      ).createShader(Rect.fromCircle(center: c, radius: radius));
    canvas.drawCircle(c, radius, fill);

    final ring = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2
      ..color = Colors.white.withValues(alpha: 0.55 + pulse * 0.35);
    canvas.drawCircle(c, radius + 2, ring);

    if (kind == _TechKind.signal) {
      final sweep = Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.2
        ..color = colors.last.withValues(alpha: 0.85);
      canvas.drawArc(Rect.fromCircle(center: c, radius: accentR), orbit * math.pi * 2, 1.2, false, sweep);
    } else if (kind == _TechKind.neural) {
      for (var i = 0; i < 4; i++) {
        final a = orbit * math.pi * 2 + i * (math.pi / 2);
        final p = Offset(c.dx + math.cos(a) * accentR, c.dy + math.sin(a) * accentR);
        canvas.drawCircle(p, compact ? 1.8 : 2.4, Paint()..color = colors[i % colors.length]);
        canvas.drawLine(c, p, Paint()..color = colors.first.withValues(alpha: 0.35)..strokeWidth = 1);
      }
    } else if (kind == _TechKind.vault) {
      canvas.drawArc(
        Rect.fromCircle(center: c, radius: accentR),
        -math.pi / 2 + orbit * math.pi * 2,
        math.pi * 1.35,
        false,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2.4
          ..color = colors.first.withValues(alpha: 0.9),
      );
      for (var i = 0; i < 3; i++) {
        final a = orbit * math.pi * 2 + i * (math.pi * 2 / 3);
        final p = Offset(c.dx + math.cos(a) * (accentR + 2), c.dy + math.sin(a) * (accentR + 2));
        canvas.drawCircle(p, compact ? 1.6 : 2.2, Paint()..color = colors[i % colors.length]);
      }
    } else {
      for (var i = 0; i < 6; i++) {
        final a = orbit * math.pi * 2 + i * (math.pi / 3);
        final inner = Offset(c.dx + math.cos(a) * (radius - 6), c.dy + math.sin(a) * (radius - 6));
        final outer = Offset(c.dx + math.cos(a) * accentR, c.dy + math.sin(a) * accentR);
        canvas.drawLine(inner, outer, Paint()..color = Colors.white.withValues(alpha: 0.55)..strokeWidth = 1.6);
      }
    }
  }

  @override
  bool shouldRepaint(covariant _OrbPainter old) =>
      old.pulse != pulse || old.orbit != orbit || old.compact != compact;
}

// ── Full-screen tap experience ──────────────────────────────────────────────

class _TechPulseExperience extends StatefulWidget {
  const _TechPulseExperience({required this.spec});

  final _TechFrameSpec spec;

  @override
  State<_TechPulseExperience> createState() => _TechPulseExperienceState();
}

class _TechPulseExperienceState extends State<_TechPulseExperience> with TickerProviderStateMixin {
  late final AnimationController _boot;
  late final AnimationController _spin;
  late final AnimationController _wave;

  @override
  void initState() {
    super.initState();
    _boot = AnimationController(vsync: this, duration: const Duration(milliseconds: 1600))..forward();
    _spin = AnimationController(vsync: this, duration: const Duration(milliseconds: 4800))..repeat();
    _wave = AnimationController(vsync: this, duration: const Duration(milliseconds: 2600))..repeat();
  }

  @override
  void dispose() {
    _boot.dispose();
    _spin.dispose();
    _wave.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final spec = widget.spec;
    return Scaffold(
      backgroundColor: Colors.transparent,
      body: GestureDetector(
        onTap: () => Navigator.pop(context),
        child: AnimatedBuilder(
          animation: Listenable.merge([_boot, _spin, _wave]),
          builder: (context, _) {
            final boot = Curves.easeOutCubic.transform(_boot.value.clamp(0.0, 1.0));
            return Stack(
              fit: StackFit.expand,
              children: [
                Container(color: const Color(0xFF030712).withValues(alpha: 0.88 * boot)),
                CustomPaint(
                  painter: _ExperienceBackdropPainter(
                    colors: spec.colors,
                    spin: _spin.value,
                    wave: _wave.value,
                    boot: boot,
                  ),
                ),
                SafeArea(
                  child: Padding(
                    padding: const EdgeInsets.fromLTRB(24, 18, 24, 28),
                    child: Column(
                      children: [
                        Row(
                          children: [
                            Text(
                              'SYSTEM · ${spec.badge}',
                              style: TextStyle(
                                color: spec.colors.first.withValues(alpha: 0.9),
                                fontWeight: FontWeight.w900,
                                letterSpacing: 1.4,
                                fontSize: 11,
                              ),
                            ),
                            const Spacer(),
                            Icon(Icons.close_rounded, color: Colors.white.withValues(alpha: 0.7)),
                          ],
                        ),
                        const Spacer(),
                        Transform.scale(
                          scale: 0.7 + boot * 0.35,
                          child: SizedBox(
                            width: 220,
                            height: 220,
                            child: CustomPaint(
                              painter: _OrbPainter(
                                colors: spec.colors,
                                pulse: 0.4 + math.sin(_wave.value * math.pi * 2) * 0.5,
                                orbit: _spin.value,
                                kind: spec.kind,
                              ),
                            ),
                          ),
                        ),
                        const SizedBox(height: 28),
                        Opacity(
                          opacity: boot,
                          child: Column(
                            children: [
                              Text(
                                spec.title,
                                textAlign: TextAlign.center,
                                style: const TextStyle(
                                  color: Colors.white,
                                  fontSize: 28,
                                  fontWeight: FontWeight.w900,
                                  letterSpacing: 2.2,
                                ),
                              ),
                              const SizedBox(height: 10),
                              Text(
                                _statusLine(spec.kind, _wave.value),
                                textAlign: TextAlign.center,
                                style: TextStyle(
                                  color: Colors.white.withValues(alpha: 0.65),
                                  fontSize: 13,
                                  fontWeight: FontWeight.w600,
                                  letterSpacing: 0.4,
                                ),
                              ),
                              const SizedBox(height: 22),
                              _meterBar(spec.colors, _wave.value),
                            ],
                          ),
                        ),
                        const Spacer(),
                        Text(
                          'TAP ANYWHERE TO CLOSE',
                          style: TextStyle(
                            color: Colors.white.withValues(alpha: 0.35),
                            fontSize: 11,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 1.6,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            );
          },
        ),
      ),
    );
  }

  String _statusLine(_TechKind kind, double t) {
    final step = (t * 4).floor() % 4;
    switch (kind) {
      case _TechKind.neural:
        return const ['Mapping neural pathways…', 'Calibrating link latency…', 'Handshake complete.', 'Ready for input.'][step];
      case _TechKind.signal:
        return const ['Sweeping spectrum…', 'Locking carrier wave…', 'Grid synchronized.', 'Broadcast online.'][step];
      case _TechKind.core:
        return const ['Booting core modules…', 'Loading protocol stack…', 'Integrity check OK.', 'Mainframe online.'][step];
      case _TechKind.vault:
        return const ['Sealing vault channel…', 'Encrypting payload…', 'Key exchange verified.', 'Secure lane open.'][step];
    }
  }

  Widget _meterBar(List<Color> colors, double t) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(999),
      child: SizedBox(
        height: 6,
        width: 180,
        child: Stack(
          fit: StackFit.expand,
          children: [
            ColoredBox(color: Colors.white.withValues(alpha: 0.12)),
            FractionallySizedBox(
              alignment: Alignment.centerLeft,
              widthFactor: 0.35 + (math.sin(t * math.pi * 2).abs() * 0.55),
              child: DecoratedBox(
                decoration: BoxDecoration(
                  gradient: LinearGradient(colors: colors),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ExperienceBackdropPainter extends CustomPainter {
  _ExperienceBackdropPainter({
    required this.colors,
    required this.spin,
    required this.wave,
    required this.boot,
  });

  final List<Color> colors;
  final double spin;
  final double wave;
  final double boot;

  @override
  void paint(Canvas canvas, Size size) {
    final c = Offset(size.width / 2, size.height * 0.42);
    for (var i = 1; i <= 5; i++) {
      canvas.drawCircle(
        c,
        40.0 * i + wave * 20,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1
          ..color = colors.first.withValues(alpha: (0.12 / i) * boot),
      );
    }

    // Soft grid
    final grid = Paint()..color = Colors.white.withValues(alpha: 0.04 * boot)..strokeWidth = 1;
    for (var x = 0.0; x < size.width; x += 28) {
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), grid);
    }
    for (var y = 0.0; y < size.height; y += 28) {
      canvas.drawLine(Offset(0, y), Offset(size.width, y), grid);
    }

    // Rotating arc
    canvas.drawArc(
      Rect.fromCircle(center: c, radius: 150),
      spin * math.pi * 2,
      1.4,
      false,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2
        ..color = colors.last.withValues(alpha: 0.45 * boot),
    );
  }

  @override
  bool shouldRepaint(covariant _ExperienceBackdropPainter old) =>
      old.spin != spin || old.wave != wave || old.boot != boot;
}

/// The menus of these home frames made ready in the background, for ngmyWarmDeferred: the Vault Arcade (its own
/// download) and the Construction Lab inside the Core Protocol (the Core Protocol itself is part of the app).
List<Future<void> Function()> ngmyHomeTechFramesWarm() => [
      vault.loadLibrary,
      sims.loadLibrary,
      _ngmyWarmCoreProtocolInside,
    ];

/// The Core Protocol is its own download; once it is in, the Construction Lab inside it is made ready too.
Future<void> _ngmyWarmCoreProtocolInside() async {
  await sims.loadLibrary();
  await sims.ngmyCoreProtocolSimsWarm();
}
