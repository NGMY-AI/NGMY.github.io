import 'package:flutter/material.dart';

import 'ngmy_elevenlabs_tts.dart';

/// A speaker button that reads [text] aloud with the Gemini voice. Tap again (the stop button) to stop.
/// While the voice is being made it shows a small spinner.
class NgmySpeakButton extends StatefulWidget {
  const NgmySpeakButton({
    super.key,
    required this.text,
    required this.speakKey,
    this.langCode = 'en',
    this.color = Colors.white,
    this.size = 22,
    this.label,
    this.padding = const EdgeInsets.symmetric(horizontal: 6, vertical: 4),
  });

  /// What is read aloud.
  final String text;

  /// A name for this text, so only its own button shows the stop button while it reads.
  final String speakKey;
  final String langCode;
  final Color color;
  final double size;

  /// A short word next to the icon (for example "Listen"); none when null.
  final String? label;

  /// Room round the icon.
  final EdgeInsets padding;

  @override
  State<NgmySpeakButton> createState() => _NgmySpeakButtonState();
}

class _NgmySpeakButtonState extends State<NgmySpeakButton> {
  bool _busy = false;

  Future<void> _tap() async {
    if (_busy) return;
    if (NgmyElevenLabsTts.isSpeaking(widget.speakKey)) {
      await NgmyElevenLabsTts.stop();
      return;
    }
    setState(() => _busy = true);
    final r = await NgmyElevenLabsTts.speak(text: widget.text, langCode: widget.langCode, key: widget.speakKey);
    if (!mounted) return;
    setState(() => _busy = false);
    if (r.error != null) {
      ScaffoldMessenger.maybeOf(context)?.showSnackBar(
        SnackBar(content: Text(r.error!), backgroundColor: const Color(0xFFDC2626)),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<String?>(
      valueListenable: NgmyElevenLabsTts.active,
      builder: (context, active, _) {
        final playing = active == widget.speakKey && !_busy;
        final Widget icon = _busy
            ? SizedBox(width: widget.size, height: widget.size, child: Padding(padding: const EdgeInsets.all(3), child: CircularProgressIndicator(strokeWidth: 2, color: widget.color)))
            : Icon(playing ? Icons.stop_circle_outlined : Icons.volume_up_rounded, color: widget.color, size: widget.size);
        return Semantics(
          button: true,
          label: playing ? 'Stop reading' : 'Read aloud',
          child: InkWell(
            borderRadius: BorderRadius.circular(20),
            onTap: widget.text.trim().isEmpty ? null : _tap,
            child: Padding(
              padding: widget.padding,
              child: Row(mainAxisSize: MainAxisSize.min, children: [
                icon,
                if (widget.label != null) ...[
                  const SizedBox(width: 4),
                  Text(playing ? 'Stop' : widget.label!, style: TextStyle(color: widget.color, fontWeight: FontWeight.w800, fontSize: 12)),
                ],
              ]),
            ),
          ),
        );
      },
    );
  }
}
