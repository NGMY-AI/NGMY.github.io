import 'ngmy_crisp_frames_stub.dart' if (dart.library.html) 'ngmy_crisp_frames_web.dart' as impl;

/// Keeps the picture sharp on the web while the app sits still.
///
/// The browser can leave the app's picture stretched or out of date when the page comes back from the background,
/// when Safari's bars move, or when the screen scale changes. Text and icons then look soft (on iPhone mostly at the
/// top: the NGMY title, the round buttons, page titles). A fresh frame redraws it at the right size and sharpness.
/// While something on home was animating non-stop, that fresh frame came 60 times a second anyway; now that a still
/// screen draws nothing (much faster), the fresh frames are asked for here, only when one of those things happens.
/// This does not change any size: the page sizing (web/index.html) is untouched.
void ngmyKeepCrispOnWeb() => impl.ngmyKeepCrispOnWebImpl();
