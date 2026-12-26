# NGMY performance rules

The app has been made fast several times and slowly became laggy again each time, because new features brought
back patterns that were already known to cause lag. These rules stop that. Most of them are checked by
`test/ngmy_perf_guard_test.dart`, which runs in the **Guard the app speed** step of
`.github/workflows/deploy-pages.yml`. If a check fails, the deploy stops and the last fast version stays live.

Read this before adding a screen, a game, a timer or an animation. Change a limit in the guard test only when the
owner asks for that exact change.

## Drawing

1. **Never call `toImageSync` (or `toImage`) while a frame is being drawn.** It makes the phone wait for the graphics
   chip, which shows as a stutter: the screen pauses for a moment, then carries on. Record the drawing with
   `PictureRecorder` and play it back with `canvas.drawPicture`. This is what `ngmy_3d.dart` and
   `ngmy_screen_cache.dart` do. *(checked)*
2. **Dispose a recorded `ui.Picture` one or two frames after it was last shown, not in the same frame.** Use a
   post-frame callback or the retired list in `ngmy_3d.dart`, never a `Future.delayed` timer (timers break the tests).
3. **The 3D engine re-records at most 2 screens per frame, plus up to 8 that have never been drawn.** It keeps at most
   400 recordings. *(checked)*
4. **Do not create new objects for every face or person on every frame.** The engine reuses its face objects
   (`_plainFace`). The city keeps one built body per person. Near people are posed at most 20 times a second, far
   walkers 10, and far people standing still 5. *(checked)*
5. **When the last 3D view closes, release what the game kept** (`ngmy3dReleaseKept`). On a phone, a page that holds
   too much memory is closed by the browser and reloads to the home screen. *(checked)*
6. **No `BackdropFilter` blur except in `ngmy_platform_graphics.dart`**, which turns it off on the web. *(checked)*

7b. **A still screen must stay sharp.** Screens that sit still draw no frames, which is what makes them fast. On the
   web, `ngmyKeepCrispOnWeb()` (`lib/ngmy_crisp_frames.dart`, started in `main()`) asks for a few fresh frames
   whenever the page is resized, shown again, turned, or changes screen scale. Without it, the browser kept a
   stretched, soft picture and the top of every screen looked blurred on iPhone. Do not remove it; it changes no
   size. *(checked)*

## Rebuilding

7. **Never call `setState` on a whole page from a per-frame callback** (`FrameLoop`, a ticker, an animation
   listener). Move only the thing that changes: a `Cam3` camera redraws the 3D view by itself, and a `ValueNotifier`
   with a `ValueListenableBuilder` can update one small label. The billboard drone shot is checked: the page may
   rebuild at most twice in one second of flying. A camera shot runs on the time of each frame (`FrameLoop.stamp`),
   not on a stopwatch read when the code happens to run, so every frame moves it by an even step; the camera math
   of one frame must stay under 0.2 ms. *(checked)*
8. **Home and the bottom tabs sit still when nobody touches them.** An endless `AnimationController..repeat()` whose
   value the look does not use is forbidden; stop it (see `NgmyHomeBrandBadge`, which is now still in light mode).
   While idle, home may rebuild at most 2,000 widgets a second; home and the bottom bar move for a few seconds when
   they appear and then rest, in light and dark mode *(checked)*. Each other bottom tab may rebuild at most 300 widgets a second, and Communicate at most 5,000,
   because its background and advisor glow move on purpose. Checked by `test/ngmy_perf_home_guard_test.dart`, with
   empty saved settings, the way a new phone starts. *(checked)*
9. **Give a non-stop animation its own `RepaintBoundary`**, so it does not repaint the whole screen around it. To move
   many small things, move them while painting (`Flow`, `CustomPainter` with `repaint:`) instead of rebuilding them
   (see `_LoveWorldBackground`).
10. **Keep long lists lazy** (`ListView.builder` / `SliverList`). Do not build hundreds of children in a `Column`.
11. **Do heavy work outside `build` and `initState`.** Parse JSON, sort big lists and decode files after the first
   frame, and keep the result.

## Timers and polling

12. **Every file that starts a `Timer.periodic` must also cancel it** (in `dispose`, or when its screen is hidden).
    The only exceptions are the two intended app-wide ones: `ngmy_signal_alerts.dart` (once a minute) and
    `ngmy_net_trace.dart`. *(checked)*
13. **No repeating timer faster than 100 ms outside games and live video.** Use `FrameLoop` or an
    `AnimationController` instead, because they pause when nothing is drawn. *(checked)*
14. **App-wide checks run no more often than every 2 seconds** (the alarm and reminder watchers). *(checked)*
15. **Ask the server only while something is waiting.** Help & Services checks every 5 seconds only while a card
    payment is pending, using a one-shot timer that is cancelled in `dispose`. *(checked)*

## Server calls (the app must stay fast with a million users)

Every request below is multiplied by the number of users, so one extra read per phone per minute is about 17,000
reads a second at a million users. `test/ngmy_perf_home_guard_test.dart` counts the real requests the app makes, with
the app told it is online and every request refused, so nothing reaches the server.

A. **Load only what is open.** What menus need from the server (their prices, switches, the Civic Registry lists) goes
   through `NgmyMenuOpened.whenOpened`, never into the app start; all accounts load only in the Admin Dashboard.
   Opening the app asks only for home (at most 6 requests). Opening a bottom tab asks
   at most 3, and only for that tab. *(checked)*
B. **Nothing while idle.** Sitting on home, or on any menu, for 2½ minutes makes no request at all. *(checked)*
C. **Keep what was loaded, for a short while.** Re-opening a menu shows what it already has. It asks again only
   when the last answer is old: home cards after 90 seconds, the vote-ad campaign and the app-studio switch after
   2 minutes. Opening a tab again straight away makes no request. Saving from this phone forgets the kept copy.
   *(checked)*
D. **Opening a menu never writes to the server.** Communicate used to run the admin's full settings save on every
   open, from every phone. Now only the admin saves the tidied advisor list. The referral entry is sent only when
   it changed, or once a day. *(checked)*
E. **A repeating check skips its turn when nobody can see it.** Call `ngmyScreenVisible(context)` from
   `lib/ngmy_visible.dart` first: the app must be on screen and that page not covered. Any file that polls the
   server every 2 minutes or more often must do this. The only exception is the file-transfer heartbeat during a
   transfer. *(checked)*
F. **Check things when the app comes back, not on a clock.** The phone-number check runs when the app opens and when
   you return to it (at most once every 2 minutes), not every 2 minutes while idle. *(checked)*
G. **Live updates (realtime) only where needed.** Realtime is admin-only today and pauses when the app is hidden.
   Keep it that way.
H. **Lists that grow with users are paged**, and queries filter on indexed columns (email, id, key). Never download
   a whole table to the phone.

## Loading

16. **Big screens are deferred imports** (`deferred as`), opened through `NgmyDeferred`. **Nothing of a menu
    runs before it is tapped** (the owner's rule, 2026-12-20): `ngmyAppWarmList()` stays empty. The service worker stores
    every menu's file on the phone without running it, so menus open quickly and offline. *(checked)* The number of deferred
    imports in `main.dart` may only go up, and the arcade games stay deferred. *(checked)* The startup file
    `main.dart.js` may not go over 9.6 MB; it was 9.23 MB on 2026-12-06. The deploy workflow checks this after the
    build. *(checked)*
16b. **An update downloads gently.** Almost every update changes the whole app (13 to 17 MB). The service worker waits
    10 seconds after the app opens, then takes one file at a time at low priority with a short rest after each, so the
    app's own downloads go first. Four files at once while the app started made the labs and the billboards slow after
    a long break (2026-12-25). *(checked)*
17. **Do not touch the 6-second warm delay in `main.dart`** or any of the app sizing / black-bar code (see the layout
    guard).
18. **Shrink pictures when they are read:** `pickImage(maxWidth: ...)`, and `cacheWidth` / `cacheHeight` on
    `Image.memory` / `Image.network` for thumbnails. A full phone photo decodes to about 12 megapixels. *(checked for
    the billboard studio)*

## Before you push a big feature

- Run `flutter test test/ngmy_perf_guard_test.dart test/ngmy_perf_home_guard_test.dart`.
- For the 3D city, build `tool/perf_home_bench.dart` (`?bb=1` for the billboard) with
  `flutter build web --release -t tool/perf_home_bench.dart -o build/perf`, serve it, and watch the `PERF` lines.
  Aim for no frame over 16 ms of build time while nothing is happening.
