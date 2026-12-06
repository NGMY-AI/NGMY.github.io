import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';

/// How far below the clock iPhone Safari softly blurs the page (its own "scroll edge" effect, drawn by the phone over
/// whatever sits under the status bar). Measured from the owner's iPhone screenshots: the smear reaches about 93 points
/// from the top with a status bar of about 59 points, so about 34 points below the clock.
const double kNgmySafariTopBlurDepth = 34;

/// Tests only: when set, decides whether the clearance is used, instead of asking which phone this is.
@visibleForTesting
bool? ngmyTopClearForce;

/// True on an iPhone or iPad in the browser (or as a saved web app), where Safari blurs the top band.
bool get ngmyNeedsTopClear => ngmyTopClearForce ?? (kIsWeb && defaultTargetPlatform == TargetPlatform.iOS);

/// Keeps the page titles and top buttons out of the band iPhone Safari blurs: the pages below this are told the top
/// of the screen is [kNgmySafariTopBlurDepth] lower than the clock, so they start their header there, and their own
/// background fills the band above. This works around an iPhone effect; it changes no size of the page itself (the
/// page sizing in web/index.html is untouched) and does nothing on other phones or computers.
class NgmyTopClear extends StatelessWidget {
  const NgmyTopClear({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    if (!ngmyNeedsTopClear) return child;
    final mq = MediaQuery.of(context);
    if (mq.padding.top <= 0) return child;
    return MediaQuery(
      data: mq.copyWith(
        padding: mq.padding.copyWith(top: mq.padding.top + kNgmySafariTopBlurDepth),
        viewPadding: mq.viewPadding.copyWith(top: mq.viewPadding.top + kNgmySafariTopBlurDepth),
      ),
      child: child,
    );
  }
}
