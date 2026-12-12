import 'package:flutter/material.dart';

import 'ngmy_cone_canyon_embed_stub.dart' if (dart.library.html) 'ngmy_cone_canyon_embed_web.dart';

/// The owner's Cone Canyon game embed. The key in it identifies the owner's embed: keep it exactly as it is.
const String kNgmyConeCanyonUrl = 'https://cone-canyon-ogcwd8.freebuff.site/?key=cc_hpx5vjduw9qa45u9sgbe72&embed=1';

/// Neural Link: the Cone Canyon 3D car game, full screen, with a back button above it.
class NgmyConeCanyonScreen extends StatelessWidget {
  const NgmyConeCanyonScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF020617),
      body: SafeArea(
        child: Column(
          children: [
            SizedBox(
              height: 48,
              child: Row(
                children: [
                  IconButton(
                    tooltip: 'Back',
                    icon: const Icon(Icons.arrow_back_rounded, color: Colors.white),
                    onPressed: () => Navigator.of(context).maybePop(),
                  ),
                  const Text(
                    'NEURAL LINK · CONE CANYON',
                    style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 14, letterSpacing: 1.2),
                  ),
                ],
              ),
            ),
            Expanded(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(8, 0, 8, 8),
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(16),
                  child: ngmyConeCanyonEmbed(kNgmyConeCanyonUrl),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
