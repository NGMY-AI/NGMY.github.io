import 'dart:async';
import 'dart:convert';
import 'dart:ui';

import 'package:flutter/material.dart';

import 'ngmy_elevenlabs_tts.dart';
import 'ngmy_platform_graphics.dart';
import 'package:flutter/services.dart';
import 'package:share_plus/share_plus.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'ngmy_hati_document_transfer.dart';
import 'ngmy_hud_tech_shell.dart' show NgmyCalmLight, NgmyCalmIconTile;
import 'ngmy_hati_kiapo_uongozi.dart';
import 'ngmy_state_picker.dart';
import 'ngmy_hati_kuhowa_templates.dart';
import 'ngmy_hati_couple_ai.dart';
import 'ngmy_news_paper.dart' show ngmyLoadNewsFonts;
import 'ngmy_hati_photo_art.dart';
import 'ngmy_hati_pins.dart';
import 'ngmy_marriage_agreement_templates.dart';
import 'ngmy_book_studio.dart';
import 'ngmy_slides_finale.dart';
import 'ngmy_slides_ai_history.dart';
import 'ngmy_slides_icon_picker.dart';
import 'ngmy_quote_maker.dart';
import 'ngmy_quote_templates.dart' show kNgmyQuoteLogoFile;
import 'ngmy_paper_crafts.dart' show ngmyIsCraftLines, ngmyIsPaperCraftDeck, showNgmyPaperCraftPicker;
import 'ngmy_paper_craft_ai.dart' show NgmyPaperCraftAiBubble, ngmyApplyPaperCraftEdit, showNgmyPaperCraftAiChat;
import 'ngmy_paper_craft_frames.dart' show NgmyCraftAddressFrameButton, ngmyApplyCraftAddressFrame, ngmyDeckHasAddressFrames, showNgmyCraftAddressFramePanel;
import 'ngmy_paper_craft_stamps.dart' show NgmyCraftStampButton, ngmyApplyCraftStamp, ngmyDeckHasStampBox, showNgmyCraftStampPanel;
import 'ngmy_paper_craft_watermark.dart'
    show NgmyCraftWatermarkButton, ngmyApplyCraftWatermarkSettings, ngmyIsCraftWatermark, showNgmyCraftWatermarkPanel;
import 'ngmy_slides_video_export.dart';
import 'ngmy_slides_ai_maker.dart';
import 'ngmy_slides_class_templates.dart';
import 'ngmy_slides_designs.dart';
import 'ngmy_slides_document_tools.dart';
import 'ngmy_slides_models.dart';
import 'ngmy_slides_marriage_agreement.dart';
import 'ngmy_slides_payments.dart';
import 'ngmy_slides_pdf_ios.dart';
import 'ngmy_slides_render.dart';
import 'ngmy_fullscreen_stub.dart' if (dart.library.html) 'ngmy_fullscreen_web.dart';
import 'ngmy_slides_motion.dart';
import 'ngmy_slides_toolkit.dart';
import 'ngmy_bio_models.dart';
import 'ngmy_bio_storage.dart';
import 'ngmy_slides_bio_phone.dart';
import 'ngmy_slides_transfer.dart';
import 'ngmy_stripe_payments.dart';
import 'ngmy_transfer_payments.dart';
import 'ngmy_worksheet_helpers.dart';

/// PowerPoint-style presentation studio for students — slides, text, shapes,
/// themes, transitions, speaker notes, and slideshow mode.
class NgmySlidesStudioScreen extends StatefulWidget {
  const NgmySlidesStudioScreen({
    super.key,
    required this.userEmail,
    this.isAdmin = false,
    this.bottomScrollPadding = 96,
    this.isCivicEnrolled = false,
    this.isAuthorizedRegistrar = false,
    this.isCivicRegistryKing = false,
    this.isCivicRegistryAdmin = false,
    this.memberState = '',
    this.registrarServingState = '',
  });

  final String userEmail;
  final bool isAdmin;
  final double bottomScrollPadding;

  /// Enrolled Civic Registry passport member (or registrar/admin with access).
  final bool isCivicEnrolled;
  final bool isAuthorizedRegistrar;
  final bool isCivicRegistryKing;
  final bool isCivicRegistryAdmin;
  final String memberState;
  final String registrarServingState;

  @override
  State<NgmySlidesStudioScreen> createState() => _NgmySlidesStudioScreenState();
}

/// What NGMY Slides showed last time, per account, so opening the tab again shows it at once (no spinner while
/// the presentations are read and the oath paper is checked online); it then refreshes quietly.
final Map<String, List<NgmySlideDeck>> _ngmySlidesShownCache = {};

/// Reads the saved documents from the phone as soon as the app opens (before the Slides tab is tapped), so Slides shows
/// them at once. The Slides screen still checks again when it opens.
Future<void> ngmySlidesPreload(String email) async {
  if (email.trim().isEmpty || _ngmySlidesShownCache.containsKey(email)) return;
  try {
    final decks = await NgmySlidesStorage.loadDecks(email);
    // The state oath paper is added by the Slides screen itself (it depends on who is signed in).
    decks.removeWhere((d) => ngmyIsHatiKiapoUongoziDeck(d.deckKind));
    _ngmySlidesShownCache.putIfAbsent(email, () => decks);
  } catch (_) {}
}

class _NgmySlidesStudioScreenState extends State<NgmySlidesStudioScreen>
    with SingleTickerProviderStateMixin, WidgetsBindingObserver {
  List<NgmySlideDeck> _decks = [];
  NgmySlideDeck? _activeDeck;
  int _slideIndex = 0;
  String? _selectedElementId;
  /// Only set while the user is actively typing — keeps format chrome off the keyboard.
  String? _editingTextId;
  bool _loading = true;
  bool _showNotes = false;
  String _ribbonTab = 'Home';
  bool _colorApplyAllSlides = false;
  /// Desktop side format panel; phones use a sheet opened on demand.
  bool _showDesktopFormat = true;
  Timer? _autosaveTimer;

  final List<_UndoSnapshot> _undo = [];
  final List<_UndoSnapshot> _redo = [];
  final Map<String, TextEditingController> _textControllers = {};
  final Map<String, FocusNode> _textFocusNodes = {};
  final Map<String, TextEditingController> _notesControllers = {};
  String? _notesSlideId;
  bool _isDraft = false;
  int _loadGen = 0;
  Set<String> _hiddenKiapoStates = {};

  /// Triple-quick-tap counter for showing/hiding Hati "AKUNA DENI" + tick box.
  int _akunaDeniQuickTaps = 0;
  DateTime? _akunaDeniQuickTapAt;

  late final AnimationController _framePulse;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    // The AI's recent versions (for "undo" / "bring it back") are kept on this device.
    unawaited(ngmySlidesAiLoadHistory());
    // The Hati picture papers and the pinned papers, ready before a document is made or moved to its partner.
    unawaited(ngmyHatiPhotoArtLoad());
    unawaited(ngmyHatiPinsLoad());
    // The serif letters of the Hati papers made from the owner's own designs.
    unawaited(ngmyLoadNewsFonts());
    // The AI can put your Bio link on a slide — your published Bio first.
    ngmySlidesLoadBio = () async {
      final bios = await loadNgmyBios(userEmail: widget.userEmail);
      if (bios.isEmpty) return null;
      return bios.firstWhere((b) => b.isPublished, orElse: () => bios.first);
    };
    _framePulse = AnimationController(vsync: this, duration: const Duration(milliseconds: 2800))..repeat(reverse: true);
    // The documents are on the screen in the very first frame: what was shown last time, or else the copy kept on the
    // phone, read at once. They are then checked once more (and the state oath paper added).
    final shown = _ngmySlidesShownCache[widget.userEmail];
    if (shown != null) {
      _decks = List.of(shown);
      _loading = false;
    } else {
      // The light copy (without big photos) is only shown: until the full documents are read a moment later, the list
      // cannot be opened or changed, so the light copy is never saved over them.
      final light = NgmySlidesStorage.loadDecksNow(widget.userEmail);
      if (light != null) {
        _decks = light;
        if (!_hasCivicRegistryAccess) _decks.removeWhere((d) => ngmyIsHatiKiapoUongoziDeck(d.deckKind));
      }
    }
    unawaited(_loadDecks());
  }

  @override
  void didUpdateWidget(NgmySlidesStudioScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    final stateChanged = oldWidget.memberState.trim().toLowerCase() != widget.memberState.trim().toLowerCase() ||
        oldWidget.registrarServingState.trim().toLowerCase() != widget.registrarServingState.trim().toLowerCase();
    if (stateChanged || oldWidget.userEmail != widget.userEmail) {
      unawaited(_flushPersistedDecks(email: oldWidget.userEmail));
      if (oldWidget.userEmail != widget.userEmail) {
        _activeDeck = null;
        _isDraft = false;
        _selectedElementId = null;
        _editingTextId = null;
        // Another account: its own documents (the light copy shown at once, the full ones read in a moment).
        _decks = NgmySlidesStorage.loadDecksNow(widget.userEmail) ?? [];
        _loading = true;
      }
      // When only the state changed, the documents stay on the screen while they are checked again.
      unawaited(_loadDecks());
    }
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.inactive ||
        state == AppLifecycleState.paused ||
        state == AppLifecycleState.hidden ||
        state == AppLifecycleState.detached) {
      unawaited(_flushPersistedDecks());
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    if (!_loading) _ngmySlidesShownCache[widget.userEmail] = List.of(_decks);
    _autosaveTimer?.cancel();
    unawaited(_flushPersistedDecks());
    _framePulse.dispose();
    for (final c in _textControllers.values) {
      c.dispose();
    }
    for (final n in _textFocusNodes.values) {
      n.dispose();
    }
    for (final c in _notesControllers.values) {
      c.dispose();
    }
    super.dispose();
  }

  bool get _hasCivicRegistryAccess =>
      widget.isCivicEnrolled ||
      widget.isAuthorizedRegistrar ||
      widget.isCivicRegistryKing ||
      widget.isCivicRegistryAdmin ||
      widget.isAdmin;

  String get _kiapoStateForUser {
    // Admin / King / Civic Admin follow the Civic Registry viewing state so
    // switching states shows that state's oath in NGMY Slides.
    if (widget.isAdmin || widget.isCivicRegistryKing || widget.isCivicRegistryAdmin) {
      final switched = widget.memberState.trim();
      if (switched.isNotEmpty) return switched;
    }
    if (widget.isAuthorizedRegistrar && widget.registrarServingState.trim().isNotEmpty) {
      return widget.registrarServingState.trim();
    }
    return widget.memberState.trim();
  }

  bool _isKiapoHiddenFromPresentations(String state) =>
      _hiddenKiapoStates.contains(state.trim().toLowerCase());

  bool _isTransferredReadOnly([NgmySlideDeck? deck]) {
    final d = deck ?? _activeDeck;
    if (d?.transferReceived != true) return false;
    // Admin-shared marriage documents stay editable for the paid-session window.
    if (d!.adminShareEditOpen) return false;
    return true;
  }

  void _toastTransferredReadOnly() {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('This transferred document is view only. You can print or download it.')),
    );
  }

  bool _guardTransferredEdit() {
    if (!_isTransferredReadOnly()) return false;
    _toastTransferredReadOnly();
    return true;
  }

  bool _canEditKiapoDeck([NgmySlideDeck? deck]) {
    if (_isTransferredReadOnly(deck)) return false;
    final d = deck ?? _activeDeck;
    if (!ngmyIsHatiKiapoUongoziDeck(d?.deckKind)) return true;
    // App admin may edit any state's oath at any time, including after the
    // 5-hour post-sign lock.
    if (widget.isAdmin) return true;
    if (d != null && !ngmyKiapoEditWindowOpen(d)) return false;
    if (widget.isCivicRegistryKing || widget.isCivicRegistryAdmin) return true;
    if (!widget.isAuthorizedRegistrar) return false;
    final docState = (d?.marriageState ?? '').trim().toLowerCase();
    final mine = widget.registrarServingState.trim().toLowerCase();
    return docState.isNotEmpty && mine.isNotEmpty && docState == mine;
  }

  Future<void> _loadDecks() async {
    // First what is kept on this phone (shown at once, no loading circle after the app restarts), then once more with
    // the state oath paper checked online.
    final gen = await _loadDecksFromPhone();
    if (gen == null || !mounted || gen != _loadGen) return;
    if (!_hasCivicRegistryAccess) return;
    final state = _kiapoStateForUser;
    if (state.isEmpty) return;
    final kiapo = await NgmyHatiKiapoStore.loadForState(state);
    if (!mounted || gen != _loadGen || kiapo == null) return;
    // The oath paper is open right now: leave it as it is (it is checked again next time).
    if (_activeDeck != null && ngmyIsHatiKiapoUongoziDeck(_activeDeck!.deckKind)) return;
    setState(() {
      _decks.removeWhere((d) => ngmyIsHatiKiapoUongoziDeck(d.deckKind));
      if (!_isKiapoHiddenFromPresentations(state)) _decks.insert(0, kiapo);
    });
    _ngmySlidesShownCache[widget.userEmail] = List.of(_decks);
  }

  /// Returns the load number, or null when a newer load took over.
  Future<int?> _loadDecksFromPhone() async {
    final gen = ++_loadGen;
    final email = widget.userEmail;
    final loaded = await NgmySlidesStorage.loadDecks(email);
    _hiddenKiapoStates = await NgmyHatiKiapoHiddenPresentations.load(email);
    if (!mounted || gen != _loadGen) return null;
    var decks = NgmySlidesStorage.mergeDecks(loaded, _localLockedDecksToKeep());
    if (_hasCivicRegistryAccess) {
      final state = _kiapoStateForUser;
      if (state.isNotEmpty) {
        final kiapo = await NgmyHatiKiapoStore.loadForState(state, cloud: false);
        if (!mounted || gen != _loadGen) return null;
        if (kiapo != null) {
          decks.removeWhere((d) => ngmyIsHatiKiapoUongoziDeck(d.deckKind));
          if (!_isKiapoHiddenFromPresentations(state)) {
            decks.insert(0, kiapo);
          }
        }
      }
    } else {
      decks.removeWhere((d) => ngmyIsHatiKiapoUongoziDeck(d.deckKind));
    }
    var assignedCodes = false;
    for (final deck in decks) {
      if (!ngmySlidesDeckUsesMarriageClaimCode(deck)) continue;
      if (ngmySlidesNormalizeMarriageClaimCode(deck.transferClaimCode ?? '') != null) continue;
      ngmySlidesAssignMarriageClaimCode(deck, existing: decks);
      assignedCodes = true;
    }
    setState(() {
      _decks = decks;
      _loading = false;
    });
    _ngmySlidesShownCache[email] = List.of(decks);
    // A paper still saved by its short name gets its picture as soon as the pictures are read.
    unawaited(ngmyHatiPhotoArtLoad().then((_) {
      if (!mounted) return;
      final open = _activeDeck;
      if (NgmySlidesStorage.fillPaperNames([..._decks, if (open != null) open])) setState(() {});
      // While nothing else is going on, the template cards are made ready, so the paper list scrolls smoothly at once.
      Future<void>.delayed(const Duration(seconds: 2), () {
        if (mounted) unawaited(ngmyHatiWarmTemplatePreviews(context, kNgmyHatiKuhowaTemplates));
      });
    }));
    if (assignedCodes || decks.length > loaded.length) unawaited(_persistDecks());
    return gen;
  }

  List<NgmySlideDeck> _localLockedDecksToKeep() {
    final keep = <NgmySlideDeck>[];
    for (final d in _decks) {
      if (d.isLockedTemplateDoc && !ngmyIsHatiKiapoUongoziDeck(d.deckKind)) keep.add(d);
    }
    final active = _activeDeck;
    if (!_isDraft &&
        active != null &&
        active.isLockedTemplateDoc &&
        !ngmyIsHatiKiapoUongoziDeck(active.deckKind)) {
      keep.add(active);
    }
    return keep;
  }

  void _rememberLockedDoc(NgmySlideDeck deck) {
    if (!deck.isLockedTemplateDoc || ngmyIsHatiKiapoUongoziDeck(deck.deckKind)) return;
    _ensureDeckClaimCode(deck);
    final i = _decks.indexWhere((d) => d.id == deck.id);
    if (i >= 0) {
      _decks[i] = deck.copy();
      _decks[i].updatedAt = DateTime.now();
    } else {
      _decks.insert(0, deck.copy());
    }
    _isDraft = false;
  }

  List<NgmySlideDeck> _personalDecksSnapshot() {
    final active = _activeDeck;
    if (!_isDraft &&
        active != null &&
        active.isLockedTemplateDoc &&
        !ngmyIsHatiKiapoUongoziDeck(active.deckKind)) {
      _rememberLockedDoc(active);
    }
    return _decks.where((d) => !ngmyIsHatiKiapoUongoziDeck(d.deckKind)).map((d) => d.copy()).toList();
  }

  Future<void> _persistDecks() => _flushPersistedDecks();

  Future<void> _flushPersistedDecks({String? email}) async {
    // Still loading: the list on screen isn't the real one yet — saving it now is what made
    // presentations disappear (the app going to the background right after opening Slides).
    if (_loading && email == null) return;
    final personal = _personalDecksSnapshot();
    await NgmySlidesStorage.saveDecks(email ?? widget.userEmail, personal);
    final active = _activeDeck;
    if (active != null && ngmyIsHatiKiapoUongoziDeck(active.deckKind) && _canEditKiapoDeck(active)) {
      await NgmyHatiKiapoStore.save(active);
      final state = (active.marriageState ?? _kiapoStateForUser).trim();
      if (_isKiapoHiddenFromPresentations(state)) return;
      final i = _decks.indexWhere((d) => ngmyIsHatiKiapoUongoziDeck(d.deckKind));
      if (i >= 0) {
        _decks[i] = active.copy();
      } else {
        _decks.insert(0, active.copy());
      }
    }
  }

  void _scheduleAutosave() {
    _autosaveTimer?.cancel();
    final delay = _activeDeck?.isLockedTemplateDoc == true
        ? const Duration(milliseconds: 160)
        : const Duration(milliseconds: 600);
    _autosaveTimer = Timer(delay, () {
      unawaited(_persistDecks());
    });
  }

  void _pushUndo() {
    if (_activeDeck == null) return;
    _undo.add(_UndoSnapshot(_activeDeck!.copy(), _slideIndex, _selectedElementId));
    if (_undo.length > 40) _undo.removeAt(0);
    _redo.clear();
  }

  void _undoAction() {
    if (_undo.isEmpty || _activeDeck == null) return;
    _redo.add(_UndoSnapshot(_activeDeck!.copy(), _slideIndex, _selectedElementId));
    final snap = _undo.removeLast();
    setState(() {
      _activeDeck = snap.deck;
      _slideIndex = snap.slideIndex.clamp(0, _activeDeck!.slides.length - 1);
      _selectedElementId = snap.selectedId;
      _syncDeckIntoList();
      _syncTextControllersForCurrentSlide();
    });
    _scheduleAutosave();
  }

  void _redoAction() {
    if (_redo.isEmpty || _activeDeck == null) return;
    _undo.add(_UndoSnapshot(_activeDeck!.copy(), _slideIndex, _selectedElementId));
    final snap = _redo.removeLast();
    setState(() {
      _activeDeck = snap.deck;
      _slideIndex = snap.slideIndex.clamp(0, _activeDeck!.slides.length - 1);
      _selectedElementId = snap.selectedId;
      _syncDeckIntoList();
      _syncTextControllersForCurrentSlide();
    });
    _scheduleAutosave();
  }

  void _syncDeckIntoList() {
    if (_activeDeck == null) return;
    final i = _decks.indexWhere((d) => d.id == _activeDeck!.id);
    if (i >= 0) {
      _decks[i] = _activeDeck!.copy();
      _decks[i].updatedAt = DateTime.now();
    }
    _activeDeck!.updatedAt = DateTime.now();
  }

  NgmySlideElement? _findElement(String id) {
    final slide = _currentSlide;
    if (slide == null) return null;
    for (final e in slide.elements) {
      if (e.id == id) return e;
    }
    return null;
  }

  void _clearTextControllers() {
    for (final c in _textControllers.values) {
      c.dispose();
    }
    _textControllers.clear();
    for (final n in _textFocusNodes.values) {
      n.dispose();
    }
    _textFocusNodes.clear();
  }

  void _syncTextControllersForCurrentSlide() {
    final slide = _currentSlide;
    if (slide == null) return;
    final ids = slide.elements.where((e) => e.type == NgmySlideElementType.text).map((e) => e.id).toSet();
    for (final id in _textControllers.keys.toList()) {
      if (!ids.contains(id)) {
        _textControllers.remove(id)?.dispose();
        _textFocusNodes.remove(id)?.dispose();
      }
    }
    for (final e in slide.elements) {
      if (e.type != NgmySlideElementType.text) continue;
      final c = _textControllers.putIfAbsent(e.id, () => TextEditingController(text: e.text));
      _textFocusNodes.putIfAbsent(e.id, () => FocusNode());
      if (c.text != e.text) c.text = e.text;
    }
  }

  void _commitDraftIfNeeded() {
    if (!_isDraft || _activeDeck == null) return;
    _isDraft = false;
    final already = _decks.any((d) => d.id == _activeDeck!.id);
    if (!already) {
      final isKiapo = ngmyIsHatiKiapoUongoziDeck(_activeDeck!.deckKind);
      final hidden = isKiapo &&
          _isKiapoHiddenFromPresentations(_activeDeck!.marriageState ?? _kiapoStateForUser);
      if (!hidden) {
        _decks.insert(0, _activeDeck!.copy());
      }
    }
    _syncDeckIntoList();
    _scheduleAutosave();
  }

  void _updateElementText(String elementId, String value) {
    if (_isTransferredReadOnly()) return;
    final el = _findElement(elementId);
    if (el == null || el.text == value) return;
    el.text = value;
    var needsRebuild = false;
    if (_activeDeck?.isLockedTemplateDoc == true) {
      ngmyMarriageAutoFitField(el, value);
      // Row-packing slides every element sharing this row's y-coordinate
      // left to right — correct for Marriage Agreement's flowing inline
      // sentences, but wrong for a fixed-column table (like Hati ya
      // Kuhowa's two-column witness table): two unrelated columns can sit
      // at the same y, and packing would drag one column's fields across
      // into the other, off the page. Only run it where it was designed
      // for: Marriage Agreement's own deck kind.
      if (_activeDeck?.isMarriageAgreement == true) {
        final slide = _currentSlide;
        if (slide != null) ngmyMarriagePackRow(slide, el.y + el.h * 0.5);
      }
      needsRebuild = true;
    }
    _commitDraftIfNeeded();
    _syncDeckIntoList();
    _scheduleAutosave();
    // Avoid rebuilding while typing — keeps the phone keyboard stable.
    if (needsRebuild && mounted) setState(() {});
  }

  void _updateSlideNotes(String slideId, String value) {
    final slide = _currentSlide;
    if (slide == null || slide.id != slideId || slide.notes == value) return;
    slide.notes = value;
    _commitDraftIfNeeded();
    _syncDeckIntoList();
    _scheduleAutosave();
  }

  NgmySlide? get _currentSlide {
    final deck = _activeDeck;
    if (deck == null || deck.slides.isEmpty) return null;
    return deck.slides[_slideIndex.clamp(0, deck.slides.length - 1)];
  }

  NgmySlidesTheme get _theme {
    final themeId = _activeDeck?.themeId ?? 'office_blue';
    final classTheme = ngmyClassThemeByThemeId(themeId);
    if (classTheme != null) return classTheme;
    // Fall back to colors from the current (or first) slide when theme id is custom.
    final ref = _currentSlide ??
        (_activeDeck != null && _activeDeck!.slides.isNotEmpty ? _activeDeck!.slides.first : null);
    if (ref != null && themeId.startsWith('class_')) {
      return NgmySlidesTheme(
        id: themeId,
        label: 'Class template',
        accent: Color(ref.backgroundEnd ?? ref.background),
        titleColor: _inferTitleColor(ref),
        bodyColor: _inferBodyColor(ref),
        slideBg: Color(ref.background),
        slideBgEnd: ref.backgroundEnd == null ? null : Color(ref.backgroundEnd!),
      );
    }
    return NgmySlidesTemplates.themeById(themeId);
  }

  Color _inferTitleColor(NgmySlide slide) {
    for (final e in slide.elements) {
      if (e.type == NgmySlideElementType.text &&
          (e.fontSize >= 28 || e.fontWeight.index >= FontWeight.w800.index)) {
        return Color(e.color);
      }
    }
    return const Color(0xFF0F172A);
  }

  Color _inferBodyColor(NgmySlide slide) {
    for (final e in slide.elements) {
      if (e.type == NgmySlideElementType.text && e.fontSize < 28) {
        return Color(e.color);
      }
    }
    return const Color(0xFF334155);
  }

  void _openDeck(NgmySlideDeck deck) {
    if (ngmyIsHatiKiapoUongoziDeck(deck.deckKind)) {
      if (!_hasCivicRegistryAccess) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Sign in to Civic Registry to view this document.')),
        );
        return;
      }
      _ensureDeckClaimCode(deck);
      unawaited(_openMarriageDraftAsync(ngmyEnsureHatiKiapoLayout(deck)));
      return;
    }
    if (NgmyStripePayments.marriageDocDeckKind(deck.deckKind)) {
      _ensureDeckClaimCode(deck);
      unawaited(_openMarriageDraftAsync(deck));
      return;
    }
    setState(() {
      _activeDeck = deck.copy();
      _slideIndex = 0;
      _selectedElementId = null;
      _isDraft = false;
      _undo.clear();
      _redo.clear();
      _clearTextControllers();
      _syncTextControllersForCurrentSlide();
    });
  }

  void _closeEditor() {
    _stopTextEditing(unfocus: true);
    if (_isDraft) {
      final draft = _activeDeck;
      final kind = draft?.deckKind;
      final state = (draft?.marriageState ?? '').trim();
      final switchTemplate = draft != null &&
          draft.isLockedTemplateDoc &&
          !ngmyIsHatiKiapoUongoziDeck(kind) &&
          state.isNotEmpty;
      setState(() {
        _activeDeck = null;
        _isDraft = false;
        _selectedElementId = null;
        _editingTextId = null;
        _clearTextControllers();
      });
      if (switchTemplate && mounted) {
        unawaited(_reopenLockedTemplatePicker(kind!, state));
      }
      return;
    }
    unawaited(_persistDecks());
    setState(() {
      _activeDeck = null;
      _selectedElementId = null;
      _editingTextId = null;
      _clearTextControllers();
    });
  }

  static const _kMarriageHintSeenKey = 'ngmy_marriage_hint_seen';

  void _openMarriageDraft(NgmySlideDeck deck) {
    _ensureDeckClaimCode(deck);
    unawaited(_openMarriageDraftAsync(deck, restoreKiapoToPresentations: true));
  }

  void _ensureDeckClaimCode(NgmySlideDeck deck) {
    if (!ngmySlidesDeckUsesMarriageClaimCode(deck)) return;
    ngmySlidesAssignMarriageClaimCode(deck, existing: _decks);
  }

  Future<void> _openMarriageDraftAsync(
    NgmySlideDeck deck, {
    bool restoreKiapoToPresentations = false,
  }) async {
    var openDeck = deck;
    if (ngmyIsHatiKiapoUongoziDeck(openDeck.deckKind)) {
      openDeck = ngmyEnsureHatiKiapoLayout(openDeck);
      if (restoreKiapoToPresentations) {
        final state = (openDeck.marriageState ?? _kiapoStateForUser).trim();
        _hiddenKiapoStates.remove(state.toLowerCase());
        unawaited(NgmyHatiKiapoHiddenPresentations.unhide(widget.userEmail, state));
      }
    }
    if (NgmyStripePayments.marriageDocDeckKind(openDeck.deckKind)) {
      final ok = await _ensureMarriageDocPaid(openDeck);
      if (!ok || !mounted) return;
    }
    final alreadySaved = _decks.any((d) => d.id == openDeck.id);
    final working = openDeck.copy();
    // The owner's own designs: their picture is read first, and put back if an earlier version swapped it out.
    if (working.isLockedTemplateDoc) await ngmyHatiPhotoArtLoad();
    if (!mounted) return;
    final pictureBack = working.isLockedTemplateDoc && ngmyHatiRestorePicturePaper(working);
    final paperUpdated =
        (working.isLockedTemplateDoc && ngmyRefreshMarriageDeckPaperBackground(working)) || pictureBack;
    // The paper picture (with the faces the AI painted) is made ready before the document shows. Before, the page
    // showed for a moment without it (the plain look of an older document) and then the picture popped in.
    final firstPage = working.slides.isEmpty ? null : working.slides.first;
    if (firstPage != null) {
      final pageWidth = MediaQuery.sizeOf(context).width;
      try {
        await ngmySlideWarmPage(context, firstPage, pageWidth).timeout(const Duration(milliseconds: 2500));
      } catch (_) {}
      if (!mounted) return;
    }
    setState(() {
      _activeDeck = working;
      _slideIndex = 0;
      _selectedElementId = null;
      _isDraft = !alreadySaved;
      _undo.clear();
      _redo.clear();
      _clearTextControllers();
      _syncTextControllersForCurrentSlide();
      _ribbonTab = 'Home';
    });
    if (paperUpdated) {
      final i = _decks.indexWhere((d) => d.id == working.id);
      if (i >= 0) {
        _decks[i] = working.copy();
        unawaited(_persistDecks());
      }
    }
    // A new document on a paper with people on it: the family is asked for their photos straight away (they can say not
    // now and do it later from the three dots).
    final askForFaces = !alreadySaved && !_isTransferredReadOnly(openDeck) && ngmyHatiHasCouplePicture(working);
    if (askForFaces) {
      await _maybeShowMarriageHint();
      final page = _currentSlide;
      if (mounted && page != null && identical(_activeDeck, working)) {
        await ngmyHatiOpenCouplePicture(context, working, page, (change) => _mutate(change), firstTime: true);
      }
    } else if (!_isTransferredReadOnly(openDeck)) {
      unawaited(_maybeShowMarriageHint());
    }
    if (mounted &&
        !_isTransferredReadOnly(openDeck) &&
        ngmyIsHatiKiapoUongoziDeck(openDeck.deckKind) &&
        !_canEditKiapoDeck(openDeck) &&
        ngmyKiapoHasPresidentSignature(openDeck)) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('This oath is locked for editing (5 hours after the president signed). You can still view and play the video.'),
          duration: Duration(seconds: 4),
        ),
      );
    }
  }

  Future<bool> _ensureMarriageDocPaid([NgmySlideDeck? deck]) async {
    if (widget.isAdmin) return true;
    if ((deck ?? _activeDeck)?.transferReceived == true) return true;
    if (await NgmyStripePayments.hasMarriageSession(widget.userEmail)) return true;
    return NgmyStripePayments.ensurePaid(
      context: context,
      product: NgmyStripeProduct.marriageDocument,
      email: widget.userEmail,
      isAdmin: widget.isAdmin,
    );
  }

  Future<bool> _ensureSlidesPro() async {
    // Marriage / Hati decks use their own one-time paywall — never ask for Slides Pro.
    if (NgmyStripePayments.marriageDocDeckKind(_activeDeck?.deckKind)) return true;
    // Civic Registry presidential oath — free for enrolled members / registrars.
    if (ngmyIsHatiKiapoUongoziDeck(_activeDeck?.deckKind)) return true;
    return NgmySlidesPayments.ensureProAccess(
      context: context,
      email: widget.userEmail,
      isAdmin: widget.isAdmin,
    );
  }

  Future<void> _onMarriageSessionExpired() async {
    if (!mounted) return;
    await showDialog<void>(
      context: context,
      barrierDismissible: false,
      builder: (ctx) => AlertDialog(
        title: const Text('Session ended'),
        content: const Text(
          'Your 4-hour marriage document session has ended. Pay again to keep editing.',
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('OK')),
        ],
      ),
    );
    if (!mounted) return;
    _closeEditor();
  }

  Future<void> _onAdminShareEditExpired() async {
    if (!mounted) return;
    await showDialog<void>(
      context: context,
      barrierDismissible: false,
      builder: (ctx) => AlertDialog(
        title: const Text('Edit window ended'),
        content: const Text(
          'Your 4-hour window to edit this admin-shared document has ended. You can still view, print, or download it.',
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('OK')),
        ],
      ),
    );
    if (!mounted) return;
    setState(() {});
    _closeEditor();
  }

  // Was showing every single time a locked-template document (Marriage
  // Agreement, Hati ya Kuhowa/Kuhoweya) was opened — a one-time "how this
  // works" hint doesn't need to repeat on every open. Now shown at most
  // once ever per device.
  Future<void> _maybeShowMarriageHint() async {
    final prefs = await SharedPreferences.getInstance();
    if (prefs.getBool(_kMarriageHintSeenKey) == true) return;
    await prefs.setBool(_kMarriageHintSeenKey, true);
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Tap fields to edit names. Tap signature boxes to sign or re-sign. Print from the View tab.'),
        duration: Duration(seconds: 4),
      ),
    );
  }

  Future<void> _reopenLockedTemplatePicker(String kind, String state) async {
    if (!mounted) return;
    switch (kind) {
      case kNgmyHatiKuhowaDeckKind:
        await launchNgmyHatiKuhowa(
          context: context,
          savedDecks: _decks,
          openDraftEditor: _openMarriageDraft,
          openSavedDeck: _openDeck,
          reuseState: state,
          pickTemplateOnly: true,
        );
      case kNgmyHatiKuhoweshaDeckKind:
        await launchNgmyHatiKuhowesha(
          context: context,
          savedDecks: _decks,
          openDraftEditor: _openMarriageDraft,
          openSavedDeck: _openDeck,
          reuseState: state,
          pickTemplateOnly: true,
        );
      case kNgmyHatiMalipoAwamuDeckKind:
        await launchNgmyHatiMalipoAwamu(
          context: context,
          savedDecks: _decks,
          openDraftEditor: _openMarriageDraft,
          openSavedDeck: _openDeck,
          reuseState: state,
          pickTemplateOnly: true,
        );
      case 'marriage_agreement':
        await launchNgmyMarriageAgreement(
          context: context,
          savedDecks: _decks,
          openDraftEditor: _openMarriageDraft,
          openSavedDeck: _openDeck,
          reuseState: state,
          pickTemplateOnly: true,
        );
    }
  }

  void _launchMarriageAgreement() {
    launchNgmyMarriageAgreement(
      context: context,
      savedDecks: _decks,
      openDraftEditor: _openMarriageDraft,
      openSavedDeck: _openDeck,
    );
  }

  void _launchHatiKuhowa() {
    launchNgmyHatiKuhowa(
      context: context,
      savedDecks: _decks,
      openDraftEditor: _openMarriageDraft,
      openSavedDeck: _openDeck,
    );
  }

  void _launchHatiKuhowesha() {
    launchNgmyHatiKuhowesha(
      context: context,
      savedDecks: _decks,
      openDraftEditor: _openMarriageDraft,
      openSavedDeck: _openDeck,
    );
  }

  void _launchHatiMalipoAwamu() {
    launchNgmyHatiMalipoAwamu(
      context: context,
      savedDecks: _decks,
      openDraftEditor: _openMarriageDraft,
      openSavedDeck: _openDeck,
    );
  }

  Future<void> _launchHatiKiapoUongozi() async {
    if (!_hasCivicRegistryAccess) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Sign in to Civic Registry to view Hati ya Kiapo cha Uongozi.')),
      );
      return;
    }
    var state = _kiapoStateForUser;
    // The app admin grants one paper per state: first choose which state, then open, edit or create that state's paper.
    if (widget.isAdmin) {
      final picked = await showNgmyStatePickerSheet(
        context,
        states: kNgmyUsStates,
        selected: state,
        title: 'Hati ya Kiapo: which state?',
      );
      if (picked == null || picked.trim().isEmpty || !mounted) return;
      state = picked.trim();
    }
    var canEdit = widget.isAdmin ||
        widget.isCivicRegistryKing ||
        widget.isCivicRegistryAdmin ||
        (widget.isAuthorizedRegistrar &&
            widget.registrarServingState.trim().isNotEmpty &&
            widget.registrarServingState.trim().toLowerCase() == state.toLowerCase());
    launchNgmyHatiKiapoUongozi(
      context: context,
      state: state,
      canEdit: canEdit,
      bypassEditWindow: widget.isAdmin,
      isAppAdmin: widget.isAdmin,
      openDraftEditor: (d) => _openMarriageDraft(ngmyEnsureHatiKiapoLayout(d)),
      openSavedDeck: (d) => _openDeck(ngmyEnsureHatiKiapoLayout(d)),
    );
  }

  Future<void> _openDocumentCategoryPicker() async {
    final category = await showModalBottomSheet<String>(
      context: context,
      backgroundColor: const Color(0xFF1C1917),
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(24))),
      builder: (ctx) => SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Center(
                child: Container(
                  width: 44,
                  height: 4,
                  decoration: BoxDecoration(color: Colors.white24, borderRadius: BorderRadius.circular(2)),
                ),
              ),
              const SizedBox(height: 18),
              const Text('Hati (Documents)', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 20)),
              const SizedBox(height: 4),
              Text('Chagua aina ya hati', style: TextStyle(color: Colors.white.withValues(alpha: 0.55), fontSize: 13)),
              const SizedBox(height: 18),
              _DocumentCategoryTile(
                icon: Icons.description_rounded,
                colors: const [Color(0xFF2E4270), Color(0xFF12213D), Color(0xFF0A1526)],
                title: 'HATI YA KUHOWA',
                subtitle: 'Hati ya mahari',
                onTap: () => Navigator.pop(ctx, 'hati_kuhowa'),
              ),
              const SizedBox(height: 10),
              _DocumentCategoryTile(
                icon: Icons.receipt_long_rounded,
                colors: const [Color(0xFF3E7A4F), Color(0xFF14532D), Color(0xFF0A2E17)],
                title: 'HATI YA KUHOWESHA',
                subtitle: 'Hati ya kupokea',
                onTap: () => Navigator.pop(ctx, 'hati_kuhoweya'),
              ),
              const SizedBox(height: 10),
              _DocumentCategoryTile(
                icon: Icons.favorite_rounded,
                colors: const [Color(0xFFC9A227), Color(0xFF12213D), Color(0xFF0A1526)],
                title: 'HATI YA NDOA',
                subtitle: 'Makubaliano · pete · picha za wanandoa',
                onTap: () => Navigator.pop(ctx, 'marriage_agreement'),
              ),
              const SizedBox(height: 10),
              _DocumentCategoryTile(
                icon: Icons.payments_rounded,
                colors: const [Color(0xFFB8860B), Color(0xFF6B4A12), Color(0xFF3A2708)],
                title: 'MALIPO YA AWAMU YA MAHARI',
                subtitle: 'Makubaliano ya mahari iliyosalia',
                onTap: () => Navigator.pop(ctx, 'hati_malipo_awamu'),
              ),
              if (_hasCivicRegistryAccess) ...[
                const SizedBox(height: 10),
                _DocumentCategoryTile(
                  icon: Icons.workspace_premium_rounded,
                  colors: const [Color(0xFFB8860B), Color(0xFF12213D), Color(0xFF0A1526)],
                  title: 'HATI YA KIAPO CHA UONGOZI',
                  subtitle: 'Kiapo cha Rais · Civic Registry',
                  onTap: () => Navigator.pop(ctx, 'hati_kiapo_uongozi'),
                ),
              ],
            ],
          ),
        ),
      ),
    );

    if (category == 'marriage_agreement') {
      _launchMarriageAgreement();
    } else if (category == 'hati_kuhowa') {
      _launchHatiKuhowa();
    } else if (category == 'hati_kuhoweya') {
      _launchHatiKuhowesha();
    } else if (category == 'hati_malipo_awamu') {
      _launchHatiMalipoAwamu();
    } else if (category == 'hati_kiapo_uongozi') {
      _launchHatiKiapoUongozi();
    }
  }

  void _openDraftEditor({String? name, bool sample = false}) {
    _pushUndoIfEditing();
    final deck = sample
        ? NgmySlidesTemplates.sampleDeck(name ?? 'Class Presentation')
        : NgmySlideDeck(id: NgmySlidesTemplates.newId(), name: name ?? 'Untitled Presentation');
    setState(() {
      _activeDeck = deck.copy();
      _slideIndex = 0;
      _selectedElementId = null;
      _isDraft = true;
      _undo.clear();
      _redo.clear();
      _clearTextControllers();
    });
  }

  /// Mic next to View: describe the presentation, the AI writes styled slides.
  /// An empty presentation is filled; one with content gets the new slides
  /// after the current slide (nothing the user made is replaced). Undo works.
  Future<void> _createWithAi() async {
    if (_activeDeck == null || _guardTransferredEdit()) return;
    final made = await showNgmySlidesAiMaker(context);
    if (made == null || !mounted || _activeDeck == null) return;
    final deck = _activeDeck!;
    final empty = deck.slides.every((s) => s.elements.isEmpty);
    _mutate(() {
      if (empty) {
        deck.slides
          ..clear()
          ..addAll(made.slides);
        final n = deck.name.trim().toLowerCase();
        if (n.isEmpty || n.startsWith('untitled')) deck.name = made.name;
        _slideIndex = 0;
      } else {
        deck.slides.insertAll(_slideIndex + 1, made.slides);
        _slideIndex++;
      }
      deck
        ..aiOutlineJson = made.aiOutlineJson
        ..aiSlideIds = made.aiSlideIds
        ..aiExtras = made.aiExtras
        ..cinematic = deck.cinematic || made.cinematic
        ..loop = deck.loop || made.loop;
      if ((made.finaleStyle ?? '').isNotEmpty) {
        deck
          ..finaleStyle = made.finaleStyle
          ..finaleTitle = made.finaleTitle
          ..finaleSubtitle = made.finaleSubtitle
          ..finaleLogo = made.finaleLogo;
      }
      _selectedElementId = null;
    });
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(empty
            ? 'Your ${made.slides.length}-slide presentation is ready. The mic is green now — tap it to tell the AI what to change.'
            : 'Added ${made.slides.length} AI slides after this one. Tap the green mic to change them.'),
      ),
    );
  }

  Widget _ribbonIconButton(IconData icon, String tip, VoidCallback onTap, bool isDark) => Tooltip(
        message: tip,
        child: GestureDetector(
          onTap: onTap,
          child: Container(
            width: 34,
            height: 34,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: isDark ? Colors.white10 : const Color(0xFFF1F5F9),
              border: Border.all(color: isDark ? Colors.white24 : const Color(0xFFCBD5E1)),
            ),
            child: Icon(icon, size: 18, color: isDark ? Colors.white : const Color(0xFF334155)),
          ),
        ),
      );

  /// The logo (or the picture you tapped) on this slide: its shape and its ring, shown as
  /// pictures to tap. The upload button puts a different logo into the same place.
  Future<void> _openLogoLookSheet() async {
    final deck = _activeDeck;
    if (deck == null || _guardTransferredEdit()) return;
    final sel = _selectedElement();
    final onSlide = deck.slides.isEmpty || _slideIndex >= deck.slides.length
        ? <NgmySlideElement>[]
        : deck.slides[_slideIndex].elements.where((e) => e.type == NgmySlideElementType.image).toList();
    final targets = sel != null && sel.type == NgmySlideElementType.image ? [sel] : onSlide;
    if (targets.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Tap the logo or a picture on this slide first.')));
      return;
    }
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) {
        var frame = targets.first.frame;
        var ring = targets.first.ring;
        return StatefulBuilder(
          builder: (ctx, setSheet) {
            void choose({String? f, String? r}) {
              setSheet(() {
                if (f != null) frame = f;
                if (r != null) ring = r;
              });
              _mutate(() {
                for (final t in targets) {
                  if (f != null) t.frame = f;
                  if (r != null) t.ring = r;
                }
              });
            }

            final isDark = Theme.of(ctx).brightness == Brightness.dark;
            final ink = isDark ? Colors.white : const Color(0xFF0F172A);
            final muted = isDark ? Colors.white60 : const Color(0xFF64748B);
            final tileBg = isDark ? const Color(0xFF1E293B) : const Color(0xFFF1F5F9);
            return SafeArea(
              child: Container(
                margin: const EdgeInsets.fromLTRB(10, 10, 10, 12),
                padding: const EdgeInsets.fromLTRB(18, 16, 14, 18),
                decoration: BoxDecoration(
                  color: isDark ? const Color(0xFF0F172A) : Colors.white,
                  borderRadius: BorderRadius.circular(28),
                  border: Border.all(color: isDark ? Colors.white12 : const Color(0xFFE2E8F0)),
                ),
                child: SingleChildScrollView(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Logo and pictures', style: TextStyle(color: ink, fontWeight: FontWeight.w900, fontSize: 20)),
                              const SizedBox(height: 2),
                              Text('Tap a shape or a ring to change it.', style: TextStyle(color: muted, fontSize: 12.5)),
                            ],
                          ),
                        ),
                        IconButton(onPressed: () => Navigator.pop(ctx), icon: Icon(Icons.close_rounded, color: muted)),
                      ]),
                      const SizedBox(height: 16),
                      Text('SHAPE', style: TextStyle(color: muted, fontSize: 11, fontWeight: FontWeight.w900, letterSpacing: 1)),
                      const SizedBox(height: 10),
                      Wrap(
                        spacing: 10,
                        runSpacing: 10,
                        children: [
                          for (final (id, label) in kNgmySlideFrames)
                            _LogoShapeTile(
                              id: id,
                              label: label,
                              selected: frame == id,
                              background: tileBg,
                              ink: ink,
                              onTap: () => choose(f: id),
                            ),
                        ],
                      ),
                      const SizedBox(height: 18),
                      Text('RING', style: TextStyle(color: muted, fontSize: 11, fontWeight: FontWeight.w900, letterSpacing: 1)),
                      const SizedBox(height: 10),
                      Wrap(
                        spacing: 12,
                        runSpacing: 12,
                        children: [
                          for (final (id, label) in kNgmySlideRings)
                            _LogoRingTile(
                              id: id,
                              label: label,
                              selected: ring == id,
                              ink: ink,
                              muted: muted,
                              onTap: () => choose(r: id),
                            ),
                        ],
                      ),
                      const SizedBox(height: 18),
                      SizedBox(
                        width: double.infinity,
                        height: 48,
                        child: OutlinedButton.icon(
                          style: OutlinedButton.styleFrom(
                            foregroundColor: const Color(0xFF7C3AED),
                            side: const BorderSide(color: Color(0xFF7C3AED), width: 1.4),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                          ),
                          onPressed: () async {
                            final ref = await ngmyPickImageBase64();
                            if (ref == null) return;
                            _mutate(() {
                              for (final t in targets) {
                                t.imageRef = ref;
                              }
                            });
                          },
                          icon: const Icon(Icons.upload_rounded),
                          label: const Text('Upload a different logo', style: TextStyle(fontWeight: FontWeight.w800)),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            );
          },
        );
      },
    );
  }

  /// Look and feel: change the style and Luxury FX of the presentation the AI wrote.
  /// The new look replaces the AI slides in the same place; Undo brings the old one back.
  Future<void> _openLookAndFeel() async {
    final deck = _activeDeck;
    if (deck == null || !deck.aiMade || _guardTransferredEdit()) return;
    final made = await showNgmyLookAndFeelSheet(context, deck: deck, currentSlide: _slideIndex + 1);
    if (made == null || !mounted || _activeDeck != deck) return;
    final ids = (deck.aiSlideIds ?? const <String>[]).toSet();
    var at = deck.slides.indexWhere((s) => ids.contains(s.id));
    _mutate(() {
      if (at < 0) at = deck.slides.length;
      deck.slides.removeWhere((s) => ids.contains(s.id));
      at = at.clamp(0, deck.slides.length);
      deck.slides.insertAll(at, made.slides);
      deck
        ..aiOutlineJson = made.aiOutlineJson
        ..aiSlideIds = made.aiSlideIds
        ..aiExtras = made.aiExtras
        ..cinematic = made.cinematic;
      _slideIndex = _slideIndex.clamp(0, deck.slides.length - 1);
      _selectedElementId = null;
      _clearTextControllers();
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Done — the look is changed. Undo brings back the old one.')),
    );
  }

  /// Edit the words on the slide you are on: every text box on it is a field here.
  /// Each change is saved as you type (autosave), so you see it on the slide straight away.
  Future<void> _openSlideTextSheet() async {
    final deck = _activeDeck;
    if (deck == null || _guardTransferredEdit() || !_canEditKiapoDeck()) return;
    final slide = _currentSlide;
    if (slide == null) return;
    final texts = slide.elements.where((e) => e.type == NgmySlideElementType.text).toList();
    if (texts.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('This slide has no text boxes.')));
      return;
    }
    // The biggest words on the slide are its title.
    final biggest = texts.map((e) => e.fontSize).reduce((a, b) => a > b ? a : b);
    final controllers = {for (final e in texts) e.id: TextEditingController(text: e.text)};
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) {
        final isDark = Theme.of(ctx).brightness == Brightness.dark;
        final ink = isDark ? Colors.white : const Color(0xFF0F172A);
        final muted = isDark ? Colors.white60 : const Color(0xFF64748B);
        final fill = isDark ? const Color(0xFF1E293B) : const Color(0xFFF8FAFC);
        return SafeArea(
          child: Container(
            margin: const EdgeInsets.fromLTRB(10, 10, 10, 12),
            padding: const EdgeInsets.fromLTRB(18, 16, 12, 16),
            decoration: BoxDecoration(
              color: isDark ? const Color(0xFF0F172A) : Colors.white,
              borderRadius: BorderRadius.circular(28),
              border: Border.all(color: isDark ? Colors.white12 : const Color(0xFFE2E8F0)),
            ),
            constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(ctx).height * 0.8),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(children: [
                  Container(
                    width: 38,
                    height: 38,
                    decoration: const BoxDecoration(shape: BoxShape.circle, gradient: LinearGradient(colors: [Color(0xFF2563EB), Color(0xFF7C3AED)])),
                    child: const Icon(Icons.edit_note_rounded, color: Colors.white, size: 22),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Edit this slide', style: TextStyle(color: ink, fontWeight: FontWeight.w900, fontSize: 19)),
                        Text('Slide ${_slideIndex + 1} · changes save as you type', style: TextStyle(color: muted, fontSize: 12)),
                      ],
                    ),
                  ),
                  IconButton(onPressed: () => Navigator.pop(ctx), icon: Icon(Icons.close_rounded, color: muted)),
                ]),
                const SizedBox(height: 14),
                Flexible(
                  child: ListView.separated(
                    shrinkWrap: true,
                    padding: const EdgeInsets.only(right: 6),
                    itemCount: texts.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 12),
                    itemBuilder: (_, i) {
                      final e = texts[i];
                      final isTitle = e.fontSize == biggest;
                      return Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Padding(
                            padding: const EdgeInsets.only(left: 4, bottom: 6),
                            child: Text(
                              isTitle ? 'TITLE' : 'TEXT ${i + 1}',
                              style: TextStyle(color: isTitle ? const Color(0xFF7C3AED) : muted, fontSize: 10.5, fontWeight: FontWeight.w900, letterSpacing: 1),
                            ),
                          ),
                          TextField(
                            controller: controllers[e.id],
                            maxLines: null,
                            minLines: isTitle ? 1 : 2,
                            style: TextStyle(color: ink, fontWeight: isTitle ? FontWeight.w800 : FontWeight.w500, fontSize: 15),
                            decoration: InputDecoration(
                              filled: true,
                              fillColor: fill,
                              contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                              suffixIcon: IconButton(
                                tooltip: 'Add an icon',
                                icon: const Icon(Icons.emoji_emotions_rounded, color: Color(0xFF7C3AED)),
                                onPressed: () async {
                                  final picked = await showNgmySlideIconPicker(context);
                                  if (picked == null || !mounted) return;
                                  final c = controllers[e.id]!;
                                  final sel = c.selection;
                                  final start = sel.isValid ? sel.start : c.text.length;
                                  final end = sel.isValid ? sel.end : c.text.length;
                                  final next = c.text.replaceRange(start, end, picked);
                                  c.value = TextEditingValue(text: next, selection: TextSelection.collapsed(offset: start + picked.length));
                                  _updateElementText(e.id, next);
                                  _scheduleAutosave();
                                },
                              ),
                              border: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide.none),
                              focusedBorder: OutlineInputBorder(
                                borderRadius: BorderRadius.circular(16),
                                borderSide: const BorderSide(color: Color(0xFF7C3AED), width: 1.5),
                              ),
                            ),
                            onChanged: (v) {
                              _updateElementText(e.id, v);
                              _scheduleAutosave();
                            },
                          ),
                        ],
                      );
                    },
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
    for (final c in controllers.values) {
      c.dispose();
    }
    if (mounted) setState(() {});
  }

  /// The ending celebration after the last slide (same choice as ⋯ → Ending celebration).
  Future<void> _openEndingPicker() async {
    final d = _activeDeck;
    if (d == null || _guardTransferredEdit()) return;
    final picked = await showNgmyFinaleGallery(
      context,
      NgmyFinaleChoice(style: d.finaleStyle ?? '', title: d.finaleTitle ?? 'NGMY', subtitle: d.finaleSubtitle ?? '', logo: d.finaleLogo ?? ''),
    );
    if (picked == null || !mounted) return;
    _mutate(() {
      d.finaleStyle = picked.none ? null : picked.style;
      d.finaleTitle = picked.title;
      d.finaleSubtitle = picked.subtitle;
      d.finaleLogo = picked.logo.isEmpty ? null : picked.logo;
    });
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
        content: Text(picked.none ? 'No ending celebration.' : '${ngmyFinaleStyle(picked.style)?.name} will play after your last slide.')));
  }

  /// Green mic: the AI changes the slides it wrote (add, rewrite, translate…).
  /// Its slides are swapped for the new set in the same place. Undo works.
  Future<void> _editWithAi() async {
    final deck = _activeDeck;
    if (deck == null || !deck.aiMade || _guardTransferredEdit()) return;
    final made = await showNgmySlidesAiEditor(context, deck: deck, currentSlide: _slideIndex + 1);
    final restored = ngmySlidesAiTakeRestoreFlag();
    if (made == null || !mounted || _activeDeck != deck) return;
    // A text-size request changed the deck in place: keep it, and make it undoable.
    if (identical(made, deck)) {
      _mutate(() {});
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Done — only the text size was changed. Undo brings back the old size.')),
      );
      return;
    }
    // Only the words changed (e.g. "translate to Swahili")? Keep the design — just swap the words.
    // A brought-back version always swaps in whole, so the earlier look comes back too.
    if (!restored && ngmySlidesApplyTextOnlyEdit(deck, made.aiOutlineJson ?? '', apply: false)) {
      _mutate(() {
        ngmySlidesApplyTextOnlyEdit(deck, made.aiOutlineJson ?? '');
        _selectedElementId = null;
        _clearTextControllers();
      });
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Done — the words are changed and the design is kept. Undo brings back the old version.')),
      );
      return;
    }
    final ids = (deck.aiSlideIds ?? const <String>[]).toSet();
    var at = deck.slides.indexWhere((s) => ids.contains(s.id));
    final oldCount = deck.slides.length;
    _mutate(() {
      if (at < 0) at = deck.slides.length;
      deck.slides.removeWhere((s) => ids.contains(s.id));
      at = at.clamp(0, deck.slides.length);
      deck.slides.insertAll(at, made.slides);
      deck
        ..aiOutlineJson = made.aiOutlineJson
        ..aiSlideIds = made.aiSlideIds;
      _slideIndex = _slideIndex.clamp(0, deck.slides.length - 1);
      _selectedElementId = null;
      _clearTextControllers();
    });
    final diff = deck.slides.length - oldCount;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(diff > 0
            ? 'Done — added $diff slide${diff == 1 ? '' : 's'}. Undo brings back the old version.'
            : 'Done — your slides are updated. Undo brings back the old version.'),
      ),
    );
  }

  void _createDeck({String? name, bool sample = false}) {
    if (sample) {
      unawaited(_pickClassTemplate());
      return;
    }
    _openDraftEditor(name: name, sample: false);
  }

  Future<void> _pickClassTemplate() async {
    final picked = await showModalBottomSheet<String>(
      context: context,
      isScrollControlled: true,
      backgroundColor: const Color(0xFF121212),
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => DraggableScrollableSheet(
        expand: false,
        initialChildSize: 0.82,
        minChildSize: 0.45,
        maxChildSize: 0.95,
        builder: (_, scrollCtrl) => Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Choose a class template', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 20)),
                  const SizedBox(height: 6),
                  Text(
                    'Top 4 templates are free · lock icon means Slides Pro',
                    style: TextStyle(color: Colors.white.withValues(alpha: 0.5), fontSize: 13),
                  ),
                ],
              ),
            ),
            Expanded(
              child: GridView.builder(
                controller: scrollCtrl,
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, mainAxisSpacing: 10, crossAxisSpacing: 10, childAspectRatio: 1.15),
                itemCount: ngmyClassPresentationTemplates.length,
                itemBuilder: (_, i) {
                  final t = ngmyClassPresentationTemplates[i];
                  final isPro = NgmySlidesPayments.isPaidClassTemplate(t);
                  return Material(
                    color: Colors.transparent,
                    child: InkWell(
                      onTap: () async {
                        if (isPro) {
                          final ok = await NgmySlidesPayments.ensureProAccess(
                            context: ctx,
                            email: widget.userEmail,
                            isAdmin: widget.isAdmin,
                          );
                          if (!ok || !ctx.mounted) return;
                        }
                        if (ctx.mounted) Navigator.pop(ctx, t.id);
                      },
                      borderRadius: BorderRadius.circular(16),
                      child: Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(16),
                          gradient: LinearGradient(colors: [t.bg, t.bgEnd]),
                          border: Border.all(color: t.accent.withValues(alpha: 0.45)),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                  decoration: BoxDecoration(color: t.accent.withValues(alpha: 0.2), borderRadius: BorderRadius.circular(8)),
                                  child: Text(t.category, style: TextStyle(color: t.accent, fontWeight: FontWeight.w800, fontSize: 9)),
                                ),
                                if (isPro) ...[
                                  const SizedBox(width: 6),
                                  Container(
                                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                    decoration: BoxDecoration(
                                      color: const Color(0xFF1D4ED8).withValues(alpha: 0.85),
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                    child: const Row(
                                      mainAxisSize: MainAxisSize.min,
                                      children: [
                                        Icon(Icons.lock_rounded, size: 10, color: Colors.white),
                                        SizedBox(width: 3),
                                        Text('Pro', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 9)),
                                      ],
                                    ),
                                  ),
                                ],
                              ],
                            ),
                            const Spacer(),
                            Text(t.name, style: TextStyle(color: t.titleColor, fontWeight: FontWeight.w900, fontSize: 14)),
                            Text('5 slides', style: TextStyle(color: t.bodyColor.withValues(alpha: 0.8), fontSize: 11)),
                          ],
                        ),
                      ),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
    if (picked == null || !mounted) return;
    final deck = ngmyClassTemplateById(picked).build();
    setState(() {
      _activeDeck = deck.copy();
      _slideIndex = 0;
      _selectedElementId = null;
      _isDraft = true;
      _undo.clear();
      _redo.clear();
      _clearTextControllers();
    });
  }

  void _pushUndoIfEditing() {
    if (_activeDeck != null) _pushUndo();
  }

  void _mutate(VoidCallback fn) {
    if (_guardTransferredEdit()) return;
    _commitDraftIfNeeded();
    _pushUndo();
    setState(fn);
    _syncTextControllersForCurrentSlide();
    _syncDeckIntoList();
    _scheduleAutosave();
  }

  void _addSlide({NgmySlideLayout layout = NgmySlideLayout.titleContent}) {
    _mutate(() {
      final theme = _theme;
      final slide = NgmySlide(id: NgmySlidesTemplates.newId());
      NgmySlidesTemplates.applyLayout(slide, layout, theme);
      // Prefer the open slide's exact colors so class templates stay consistent.
      final ref = _currentSlide;
      if (ref != null && layout != NgmySlideLayout.section) {
        slide.background = ref.background;
        slide.backgroundEnd = ref.backgroundEnd;
      }
      _activeDeck!.slides.insert(_slideIndex + 1, slide);
      _slideIndex++;
      _selectedElementId = null;
    });
  }

  void _duplicateSlide() {
    final slide = _currentSlide;
    if (slide == null) return;
    _mutate(() {
      final json = slide.toJson();
      json['id'] = NgmySlidesTemplates.newId();
      final elements = json['elements'] as List?;
      if (elements != null) {
        for (final el in elements) {
          if (el is Map) el['id'] = NgmySlidesTemplates.newId();
        }
      }
      _activeDeck!.slides.insert(_slideIndex + 1, NgmySlide.fromJson(json));
      _slideIndex++;
    });
  }

  void _deleteSlide() {
    if (_activeDeck == null || _activeDeck!.slides.length <= 1) return;
    _mutate(() {
      _activeDeck!.slides.removeAt(_slideIndex);
      _slideIndex = _slideIndex.clamp(0, _activeDeck!.slides.length - 1);
      _selectedElementId = null;
    });
  }

  void _reorderSlide(int from, int to) {
    if (_activeDeck == null || from == to) return;
    _mutate(() {
      final item = _activeDeck!.slides.removeAt(from);
      _activeDeck!.slides.insert(to, item);
      if (_slideIndex == from) _slideIndex = to;
      else if (from < _slideIndex && to >= _slideIndex) _slideIndex--;
      else if (from > _slideIndex && to <= _slideIndex) _slideIndex++;
    });
  }

  Future<void> _deleteDeck(NgmySlideDeck deck) async {
    if (ngmyIsHatiKiapoUongoziDeck(deck.deckKind)) {
      // Only the app admin deletes the leadership oath paper, and it is then gone for everyone, everywhere, until the admin makes a new one.
      if (!widget.isAdmin) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Only the admin can delete Hati ya Kiapo cha Uongozi.')));
        }
        return;
      }
      final state = (deck.marriageState ?? _kiapoStateForUser).trim();
      final synced = await NgmyHatiKiapoStore.delete(state);
      // A new paper made later must show again here: never keep it hidden on this phone.
      _hiddenKiapoStates.remove(state.toLowerCase());
      unawaited(NgmyHatiKiapoHiddenPresentations.unhide(widget.userEmail, state));
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content: Text(synced
              ? 'Hati ya Kiapo cha Uongozi of $state is deleted for everyone. Tap "Create Hati ya Kiapo" to make a new one.'
              : 'Deleted on this phone. It will be deleted for everyone as soon as the app is online.'),
        ));
      }
    }
    unawaited(NgmySlidesTransferQrStash.releaseBundle(deck.id));
    // Saving never drops a presentation by itself — only this does.
    await NgmySlidesStorage.markDeleted(widget.userEmail, deck.id);
    if (!mounted) return;
    setState(() {
      _decks.removeWhere((d) => d.id == deck.id);
      if (_activeDeck?.id == deck.id) {
        _activeDeck = null;
        _isDraft = false;
      }
    });
    await _persistDecks();
  }

  void _renameDeck(NgmySlideDeck deck, String name) {
    if (deck.transferReceived) {
      _toastTransferredReadOnly();
      return;
    }
    setState(() {
      deck.name = name.trim().isEmpty ? 'Untitled Presentation' : name.trim();
      deck.updatedAt = DateTime.now();
      if (_activeDeck?.id == deck.id) _activeDeck!.name = deck.name;
    });
    _scheduleAutosave();
  }

  NgmySlideElement? _selectedElement() {
    final slide = _currentSlide;
    if (slide == null || _selectedElementId == null) return null;
    for (final e in slide.elements) {
      if (e.id == _selectedElementId) return e;
    }
    return null;
  }

  TextEditingController _controllerFor(NgmySlideElement el) {
    return _textControllers.putIfAbsent(el.id, () => TextEditingController(text: el.text));
  }

  FocusNode _focusNodeFor(NgmySlideElement el) {
    return _textFocusNodes.putIfAbsent(el.id, () => FocusNode());
  }

  bool get _isEditingText => _editingTextId != null;

  void _stopTextEditing({bool unfocus = true}) {
    if (_editingTextId == null && !unfocus) return;
    final id = _editingTextId;
    if (id != null) {
      final el = _findElement(id);
      final c = _textControllers[id];
      if (el != null && c != null && c.text != el.text) el.text = c.text;
    }
    _editingTextId = null;
    if (unfocus) FocusManager.instance.primaryFocus?.unfocus();
  }

  void _startTextEditing(String id) {
    if (_guardTransferredEdit()) return;
    if (!_canEditKiapoDeck()) return;
    final el = _findElement(id);
    if (el == null || el.type != NgmySlideElementType.text) return;
    final placeholder = el.text.trim().toLowerCase();
    if (placeholder == 'click to edit text' || placeholder == 'tap to edit text' || placeholder == 'double-tap to edit') {
      el.text = '';
      _controllerFor(el).text = '';
    }
    setState(() {
      _selectedElementId = id;
      _editingTextId = id;
      _showNotes = false;
    });
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || _editingTextId != id) return;
      final node = _focusNodeFor(el);
      node.requestFocus();
      final c = _controllerFor(el);
      c.selection = TextSelection.collapsed(offset: c.text.length);
    });
  }

  /// One tap on a text box starts editing it right away (type over the AI's words);
  /// a tap on a picture or logo selects it.
  void _tapElement(NgmySlideElement e) {
    if (e.type == NgmySlideElementType.text && !_isTransferredReadOnly() && _canEditKiapoDeck()) {
      _startTextEditing(e.id);
      return;
    }
    _selectElement(e.id);
  }

  void _selectElement(String? id) {
    if (_isTransferredReadOnly()) return;
    final prevId = _selectedElementId;
    if (prevId != null && prevId != id) {
      final prev = _findElement(prevId);
      if (prev != null && prev.type == NgmySlideElementType.text) {
        final c = _textControllers[prevId];
        if (c != null && c.text != prev.text) prev.text = c.text;
      }
    }
    final leavingEdit = _editingTextId != null && _editingTextId != id;
    setState(() {
      if (leavingEdit) _editingTextId = null;
      _selectedElementId = id;
      if (id != null) {
        _showDesktopFormat = true;
        final el = _findElement(id);
        if (el != null && el.type == NgmySlideElementType.text) {
          _controllerFor(el).text = el.text;
        }
      } else {
        _editingTextId = null;
      }
    });
    if (leavingEdit || id == null) {
      FocusManager.instance.primaryFocus?.unfocus();
    }
  }

  void _addTextBox() {
    _mutate(() {
      final el = NgmySlideElement(
        id: NgmySlidesTemplates.newId(),
        type: NgmySlideElementType.text,
        x: 0.15,
        y: 0.2,
        w: 0.7,
        h: 0.22,
        text: 'Tap to edit text',
        fontSize: 24,
        color: _theme.bodyColor.value,
      );
      _currentSlide!.elements.add(el);
      _selectedElementId = el.id;
    });
  }

  Future<void> _addShape(NgmySlideShapeKind shape) async {
    if (NgmySlidesPayments.isPaidShape(shape) && !await _ensureSlidesPro()) return;
    if (!mounted) return;
    _mutate(() {
      final el = NgmySlideElement(
        id: NgmySlidesTemplates.newId(),
        type: NgmySlideElementType.shape,
        x: 0.3,
        y: 0.3,
        w: 0.25,
        h: 0.25,
        shape: shape,
        fillColor: _theme.accent.withValues(alpha: 0.25).value,
        strokeColor: _theme.accent.value,
      );
      _currentSlide!.elements.add(el);
      _selectedElementId = el.id;
    });
  }

  Future<void> _addImage() async {
    final ref = await ngmyPickImageBase64();
    if (ref == null || _currentSlide == null) return;
    _mutate(() {
      final el = NgmySlideElement(
        id: NgmySlidesTemplates.newId(),
        type: NgmySlideElementType.image,
        x: 0.2,
        y: 0.18,
        w: 0.6,
        h: 0.55,
        imageRef: ref,
      );
      _currentSlide!.elements.add(el);
      _selectedElementId = el.id;
    });
  }

  /// One of your Bio link pages on this slide, on a phone screen — its links open when tapped.
  Future<void> _addBioLink() async {
    if (_currentSlide == null) return;
    final bios = await loadNgmyBios(userEmail: widget.userEmail);
    if (!mounted) return;
    if (bios.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('You don\'t have a Bio link yet — create one in Bio first.')),
      );
      return;
    }
    final doc = bios.length == 1
        ? bios.first
        : await showModalBottomSheet<NgmyBioDocument>(
            context: context,
            builder: (ctx) => SafeArea(
              child: ListView(
                shrinkWrap: true,
                children: [
                  const ListTile(title: Text('Which Bio link?', style: TextStyle(fontWeight: FontWeight.w900))),
                  for (final b in bios)
                    ListTile(
                      leading: const Icon(Icons.phone_iphone_rounded),
                      title: Text(b.displayName.trim().isEmpty ? 'My Bio' : b.displayName.trim()),
                      subtitle: Text('${b.activeLinks.length} links${b.isPublished ? ' · ${b.publicUrl}' : ''}',
                          maxLines: 1, overflow: TextOverflow.ellipsis),
                      onTap: () => Navigator.pop(ctx, b),
                    ),
                ],
              ),
            ),
          );
    if (doc == null || !mounted || _currentSlide == null) return;
    _mutate(() {
      // Phone-shaped box, as tall as most of the slide.
      const h = 0.86;
      final w = (h * kNgmyBioPhoneAspect * 9 / 16).clamp(0.12, 0.5);
      final el = NgmySlideElement(
        id: NgmySlidesTemplates.newId(),
        type: NgmySlideElementType.bio,
        x: 0.5 - w / 2,
        y: 0.07,
        w: w,
        h: h,
        text: ngmyBioToSlideText(doc),
        fileName: doc.displayName,
      );
      _currentSlide!.elements.add(el);
      _selectedElementId = el.id;
    });
  }

  void _deleteSelected() {
    final id = _selectedElementId;
    if (id == null || _currentSlide == null) return;
    // The NGMY logo on a quote can be moved and reframed, but never removed.
    if (_currentSlide!.elements.any((e) => e.id == id && e.fileName == kNgmyQuoteLogoFile)) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('The NGMY logo stays on every quote. You can move it or change its frame.')),
      );
      return;
    }
    if (_editingTextId == id) _stopTextEditing(unfocus: true);
    _mutate(() {
      _currentSlide!.elements.removeWhere((e) => e.id == id);
      _selectedElementId = null;
      _editingTextId = null;
      _textControllers.remove(id)?.dispose();
      _textFocusNodes.remove(id)?.dispose();
    });
  }

  String _colorTargetHint() {
    final el = _selectedElement();
    if (el?.type == NgmySlideElementType.shape) return 'Tap a design shape, then pick a color to fill it.';
    if (el?.type == NgmySlideElementType.text) return 'Selected text — color applies to this text box.';
    return 'No selection — color applies to the slide background.';
  }

  void _applyPickedColor(Color color, {Color? secondary}) {
    final el = _selectedElement();
    final slide = _currentSlide;
    final deck = _activeDeck;
    if (deck == null) return;

    _mutate(() {
      if (el != null) {
        if (el.type == NgmySlideElementType.text) {
          el.color = color.value;
        } else if (el.type == NgmySlideElementType.shape) {
          el.fillColor = color.value;
          if (secondary != null) el.strokeColor = secondary.value;
        }
        return;
      }
      void applyBg(NgmySlide s) {
        s.background = color.value;
        s.backgroundEnd = secondary?.value;
      }
      if (_colorApplyAllSlides) {
        for (final s in deck.slides) {
          applyBg(s);
        }
      } else if (slide != null) {
        applyBg(slide);
      }
    });
  }

  Future<void> _applyThemeColor(NgmySlidesTheme theme) async {
    final needsPro = NgmySlidesPayments.isPaidThemeId(theme.id) || _colorApplyAllSlides;
    if (needsPro && !await _ensureSlidesPro()) return;
    if (!mounted) return;
    final el = _selectedElement();
    if (el != null) {
      if (el.type == NgmySlideElementType.text) {
        final isTitle = el.fontSize >= 28 || el.fontWeight.index >= FontWeight.w800.index;
        _applyPickedColor(isTitle ? theme.titleColor : theme.bodyColor);
      } else if (el.type == NgmySlideElementType.shape) {
        _applyPickedColor(theme.accent.withValues(alpha: 0.88), secondary: theme.accent);
      }
      return;
    }
    _mutate(() {
      final deck = _activeDeck!;
      void applyBg(NgmySlide s) {
        s.background = theme.slideBg.value;
        s.backgroundEnd = theme.slideBgEnd?.value;
      }
      if (_colorApplyAllSlides) {
        deck.themeId = theme.id;
        for (final s in deck.slides) {
          applyBg(s);
        }
      } else {
        final slide = _currentSlide;
        if (slide != null) applyBg(slide);
      }
    });
  }

  Future<void> _applyTextColor(int colorValue) async {
    final el = _selectedElement();
    final slide = _currentSlide;
    final deck = _activeDeck;
    if (deck == null) return;
    if (_colorApplyAllSlides && el == null && !await _ensureSlidesPro()) return;
    if (!mounted) return;

    _mutate(() {
      if (el != null && el.type == NgmySlideElementType.text) {
        el.color = colorValue;
        return;
      }
      void applyText(NgmySlide s) {
        for (final e in s.elements.where((x) => x.type == NgmySlideElementType.text)) {
          e.color = colorValue;
        }
      }
      if (_colorApplyAllSlides) {
        for (final s in deck.slides) {
          applyText(s);
        }
      } else if (slide != null) {
        applyText(slide);
      }
    });
  }

  void _applyLayout(NgmySlideLayout layout) {
    final slide = _currentSlide;
    if (slide == null) return;
    _mutate(() => NgmySlidesTemplates.applyLayout(slide, layout, _theme));
  }

  /// NGMY Quotes: pick a design and type a quote. Editing it opens it as a new presentation.
  Future<void> _openQuoteMaker() async {
    final deck = await showNgmyQuoteMaker(context);
    if (deck == null || !mounted) return;
    _syncDeckIntoList();
    setState(() => _decks.insert(0, deck));
    await _persistDecks();
    if (mounted) _openDeck(deck);
  }

  /// Design > Fold & Cut: printable envelopes, boxes, cards and more. The pick opens as a new presentation, on the
  /// Home tab (the slide strip with the AI, watermark, stamp and frame buttons), not back on Design.
  Future<void> _openPaperCrafts() async {
    final deck = await showNgmyPaperCraftPicker(context);
    if (deck == null || !mounted) return;
    _syncDeckIntoList();
    setState(() {
      _decks.insert(0, deck);
      _ribbonTab = 'Home';
    });
    await _persistDecks();
    if (mounted) _openDeck(deck);
  }

  /// Downloads the slides as a video: each slide stays on screen for the seconds set on it.
  Future<void> _downloadVideo() async {
    final deck = _activeDeck;
    if (deck == null) return;
    _stopTextEditing(unfocus: true);
    _syncDeckIntoList();
    final problem = await ngmyExportSlidesVideo(context, deck);
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(problem ?? 'Your video is ready. Check your downloads.')),
    );
  }

  Future<void> _downloadPdf() async {
    final deck = _activeDeck;
    if (deck == null) return;
    _syncDeckIntoList();
    try {
      final msg = await ngmySlidesDownloadDeckPdf(deck);
      if (!mounted) return;
      await ngmyHandleSlidesPdfDownloadResult(context, msg, deckName: deck.name);
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Could not create PDF: $e')));
    }
  }

  /// Optional: map filled names/fields/signatures from Hati ya Kuhowa ↔ Hati ya Kuhoweya.
  Future<void> _transferHatiToPartner(NgmySlideDeck sourceDeck, {required bool fromEditor}) async {
    if (_guardTransferredEdit()) return;
    if (!ngmyHatiIsTransferableDeck(sourceDeck)) return;

    NgmySlideDeck source = sourceDeck;
    if (fromEditor && _activeDeck != null && _activeDeck!.id == sourceDeck.id) {
      _stopTextEditing(unfocus: true);
      _syncDeckIntoList();
      source = _activeDeck!.copy();
    } else {
      final i = _decks.indexWhere((d) => d.id == sourceDeck.id);
      source = i >= 0 ? _decks[i].copy() : sourceDeck.copy();
    }

    final partnerKind = ngmyHatiTransferPartnerKind(source.deckKind ?? '');
    final partnerTitle = ngmyHatiTransferPartnerTitle(source.deckKind ?? '');
    if (partnerKind.isEmpty) return;

    final existing = _decks.where((d) => d.deckKind == partnerKind && d.id != source.id).toList();

    final choice = await _showHatiTransferSheet(
      sourceName: source.name,
      partnerTitle: partnerTitle,
      existingCount: existing.length,
    );
    if (choice == null || !mounted) return;

    NgmySlideDeck dest;
    var isNew = false;
    if (choice == 'new') {
      dest = ngmyHatiBuildPartnerDeck(source);
      isNew = true;
    } else {
      String? pickedId = existing.length == 1 ? existing.first.id : null;
      if (pickedId == null) {
        pickedId = await _showHatiTransferPickExistingSheet(
          partnerTitle: partnerTitle,
          existing: existing,
        );
      }
      if (pickedId == null || !mounted) return;
      final found = _decks.firstWhere((d) => d.id == pickedId);
      final overwrite = await _showHatiTransferConfirmSheet(
        sourceName: source.name,
        destName: found.name,
      );
      if (overwrite != true || !mounted) return;
      dest = found.copy();
      // The partner document is rebuilt on the SAME paper as the one being transferred (it keeps its own name, code
      // and state). Before, the details were poured into the old partner document on whatever paper it had been made
      // with, so the transferred document looked like a different one.
      final fresh = ngmyHatiBuildPartnerDeck(source);
      dest
        ..themeId = fresh.themeId
        ..paperAspect = fresh.paperAspect
        ..aspectRatio = fresh.aspectRatio
        ..slides = fresh.slides;
    }

    // The family's own faces painted with the AI go along too (the paper's own people stay where nothing was painted).
    final paperId = ngmyHatiPaperIdOfDeck(source);
    NgmySlideElement? bgOf(NgmySlideDeck d) {
      if (d.slides.isEmpty) return null;
      for (final e in d.slides.first.elements) {
        if (e.fileName == '${kMarriageLocked}_bg') return e;
      }
      return null;
    }
    final srcBg = bgOf(source), destBg = bgOf(dest);
    if (paperId != null && srcBg?.imageRef != null && destBg?.imageRef != null) {
      destBg!.imageRef = ngmyHatiCarryPeople(srcBg!.imageRef!, destBg.imageRef!, paperId);
    }

    final stats = ngmyHatiTransferDocumentContent(source: source, destination: dest);
    if (stats.names == 0 && stats.fields == 0 && stats.signatures == 0) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Nothing to transfer yet — fill names or details on this document first.')),
      );
      return;
    }

    final openAfter = await _showHatiTransferDoneSheet(
      partnerTitle: partnerTitle,
      names: stats.names,
      fields: stats.fields,
      signatures: stats.signatures,
    );
    if (!mounted) return;

    setState(() {
      if (isNew) {
        _decks.insert(0, dest);
      } else {
        final i = _decks.indexWhere((d) => d.id == dest.id);
        if (i >= 0) _decks[i] = dest;
      }
      if (source.adminShareEditOpen) {
        // The second document written from an admin share stays editable
        // for the same remaining window — and only that document.
        dest.adminShareEditUntil = source.adminShareEditUntil;
        dest.transferReceived = true;
      }
      if (openAfter == true) {
        _activeDeck = dest.copy();
        _slideIndex = 0;
        _selectedElementId = null;
        _isDraft = false;
        _undo.clear();
        _redo.clear();
        _clearTextControllers();
        _syncTextControllersForCurrentSlide();
      }
    });
    _scheduleAutosave();
  }

  Future<String?> _showHatiTransferSheet({
    required String sourceName,
    required String partnerTitle,
    required int existingCount,
  }) {
    return showModalBottomSheet<String>(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (ctx) => _HatiTransferSheetScaffold(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _hatiTransferHandle(),
            const SizedBox(height: 8),
            _hatiTransferHero(
              icon: Icons.swap_horiz_rounded,
              accent: const Color(0xFF0D9488),
              title: 'Transfer details',
              subtitle: 'Copy filled names, date, mahari, witnesses, and signatures into $partnerTitle.',
            ),
            const SizedBox(height: 18),
            _hatiTransferRouteCard(fromLabel: sourceName, toLabel: partnerTitle),
            const SizedBox(height: 18),
            _hatiTransferOptionCard(
              ctx: ctx,
              value: 'new',
              icon: Icons.note_add_rounded,
              accent: const Color(0xFF0D9488),
              title: 'Create new & transfer',
              subtitle: 'Make a fresh $partnerTitle and fill it automatically',
              primary: true,
            ),
            if (existingCount > 0) ...[
              const SizedBox(height: 10),
              _hatiTransferOptionCard(
                ctx: ctx,
                value: 'existing',
                icon: Icons.folder_open_rounded,
                accent: const Color(0xFF38BDF8),
                title: 'Use existing',
                subtitle: existingCount == 1
                    ? 'Update your saved $partnerTitle'
                    : 'Choose among $existingCount saved documents',
              ),
            ],
            const SizedBox(height: 14),
            _hatiTransferGhostButton(ctx: ctx, label: 'Not now'),
          ],
        ),
      ),
    );
  }

  Future<String?> _showHatiTransferPickExistingSheet({
    required String partnerTitle,
    required List<NgmySlideDeck> existing,
  }) {
    return showModalBottomSheet<String>(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (ctx) => _HatiTransferSheetScaffold(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _hatiTransferHandle(),
            const SizedBox(height: 8),
            _hatiTransferHero(
              icon: Icons.library_books_rounded,
              accent: const Color(0xFF38BDF8),
              title: 'Choose $partnerTitle',
              subtitle: 'Pick which saved document should receive the details.',
            ),
            const SizedBox(height: 16),
            ConstrainedBox(
              constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(ctx).height * 0.42),
              child: ListView.separated(
                shrinkWrap: true,
                itemCount: existing.length,
                separatorBuilder: (_, _) => const SizedBox(height: 10),
                itemBuilder: (_, i) {
                  final d = existing[i];
                  return Material(
                    color: Colors.transparent,
                    child: InkWell(
                      onTap: () => Navigator.pop(ctx, d.id),
                      borderRadius: BorderRadius.circular(16),
                      child: Container(
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: Colors.white.withValues(alpha: 0.05),
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(color: Colors.white.withValues(alpha: 0.08)),
                        ),
                        child: Row(
                          children: [
                            Container(
                              width: 42,
                              height: 42,
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(12),
                                gradient: const LinearGradient(
                                  colors: [Color(0xFF0F766E), Color(0xFF0D9488)],
                                ),
                              ),
                              child: const Icon(Icons.description_rounded, color: Colors.white, size: 22),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    d.name,
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 15),
                                  ),
                                  const SizedBox(height: 3),
                                  Text(
                                    'Updated ${_formatDate(d.updatedAt)}',
                                    style: TextStyle(color: Colors.white.withValues(alpha: 0.45), fontSize: 12, fontWeight: FontWeight.w600),
                                  ),
                                ],
                              ),
                            ),
                            Icon(Icons.chevron_right_rounded, color: Colors.white.withValues(alpha: 0.35)),
                          ],
                        ),
                      ),
                    ),
                  );
                },
              ),
            ),
            const SizedBox(height: 14),
            _hatiTransferGhostButton(ctx: ctx, label: 'Cancel'),
          ],
        ),
      ),
    );
  }

  Future<bool?> _showHatiTransferConfirmSheet({
    required String sourceName,
    required String destName,
  }) {
    return showModalBottomSheet<bool>(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (ctx) => _HatiTransferSheetScaffold(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _hatiTransferHandle(),
            const SizedBox(height: 8),
            _hatiTransferHero(
              icon: Icons.sync_alt_rounded,
              accent: const Color(0xFFF59E0B),
              title: 'Replace matching fields?',
              subtitle: 'Names and shared details from “$sourceName” will fill matching spots on “$destName”.',
            ),
            const SizedBox(height: 18),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: () => Navigator.pop(ctx, false),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: Colors.white,
                      side: BorderSide(color: Colors.white.withValues(alpha: 0.14)),
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                    ),
                    child: const Text('Cancel', style: TextStyle(fontWeight: FontWeight.w800)),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: FilledButton(
                    onPressed: () => Navigator.pop(ctx, true),
                    style: FilledButton.styleFrom(
                      backgroundColor: const Color(0xFF0D9488),
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                    ),
                    child: const Text('Transfer', style: TextStyle(fontWeight: FontWeight.w800)),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Future<bool?> _showHatiTransferDoneSheet({
    required String partnerTitle,
    required int names,
    required int fields,
    required int signatures,
  }) {
    return showModalBottomSheet<bool>(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (ctx) => _HatiTransferSheetScaffold(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _hatiTransferHandle(),
            const SizedBox(height: 8),
            _hatiTransferHero(
              icon: Icons.check_circle_rounded,
              accent: const Color(0xFF10B981),
              title: 'Transfer complete',
              subtitle: 'Everything that could be matched is now on $partnerTitle.',
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(child: _hatiTransferStatChip(label: 'Names', value: '$names')),
                const SizedBox(width: 8),
                Expanded(child: _hatiTransferStatChip(label: 'Fields', value: '$fields')),
                const SizedBox(width: 8),
                Expanded(child: _hatiTransferStatChip(label: 'Signatures', value: '$signatures')),
              ],
            ),
            const SizedBox(height: 18),
            FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              style: FilledButton.styleFrom(
                backgroundColor: const Color(0xFF2563EB),
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(vertical: 15),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
              ),
              child: Text('Open $partnerTitle', style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15)),
            ),
            const SizedBox(height: 10),
            _hatiTransferGhostButton(ctx: ctx, label: 'Stay here', value: false),
          ],
        ),
      ),
    );
  }

  Widget _hatiTransferHandle() {
    return Center(
      child: Container(
        width: 44,
        height: 4,
        decoration: BoxDecoration(color: Colors.white24, borderRadius: BorderRadius.circular(2)),
      ),
    );
  }

  Widget _hatiTransferHero({
    required IconData icon,
    required Color accent,
    required String title,
    required String subtitle,
  }) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 54,
          height: 54,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(16),
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [accent, Color.lerp(accent, const Color(0xFF121212), 0.35)!],
            ),
            boxShadow: [
              BoxShadow(color: accent.withValues(alpha: 0.28), blurRadius: 18, offset: const Offset(0, 8)),
            ],
          ),
          child: Icon(icon, color: Colors.white, size: 28),
        ),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 20, height: 1.15)),
              const SizedBox(height: 6),
              Text(
                subtitle,
                style: TextStyle(color: Colors.white.withValues(alpha: 0.58), fontSize: 13.5, height: 1.35, fontWeight: FontWeight.w600),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _hatiTransferRouteCard({required String fromLabel, required String toLabel}) {
    return Container(
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 14),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(18),
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            Colors.white.withValues(alpha: 0.07),
            Colors.white.withValues(alpha: 0.03),
          ],
        ),
        border: Border.all(color: Colors.white.withValues(alpha: 0.08)),
      ),
      child: Row(
        children: [
          Expanded(child: _hatiTransferDocPill(fromLabel, const Color(0xFF64748B))),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 8),
            child: Container(
              width: 34,
              height: 34,
              decoration: BoxDecoration(
                color: const Color(0xFF0D9488).withValues(alpha: 0.18),
                shape: BoxShape.circle,
              ),
              child: const Icon(Icons.arrow_forward_rounded, color: Color(0xFF2DD4BF), size: 18),
            ),
          ),
          Expanded(child: _hatiTransferDocPill(toLabel, const Color(0xFF0D9488))),
        ],
      ),
    );
  }

  Widget _hatiTransferDocPill(String label, Color accent) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 10),
      decoration: BoxDecoration(
        color: accent.withValues(alpha: 0.14),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: accent.withValues(alpha: 0.22)),
      ),
      child: Text(
        label,
        maxLines: 2,
        overflow: TextOverflow.ellipsis,
        textAlign: TextAlign.center,
        style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 12.5, height: 1.2),
      ),
    );
  }

  Widget _hatiTransferOptionCard({
    required BuildContext ctx,
    required String value,
    required IconData icon,
    required Color accent,
    required String title,
    required String subtitle,
    bool primary = false,
  }) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: () => Navigator.pop(ctx, value),
        borderRadius: BorderRadius.circular(16),
        child: Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(16),
            gradient: primary
                ? LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: [
                      accent.withValues(alpha: 0.22),
                      accent.withValues(alpha: 0.08),
                    ],
                  )
                : null,
            color: primary ? null : Colors.white.withValues(alpha: 0.05),
            border: Border.all(
              color: primary ? accent.withValues(alpha: 0.45) : Colors.white.withValues(alpha: 0.08),
            ),
          ),
          child: Row(
            children: [
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  color: accent.withValues(alpha: primary ? 0.22 : 0.14),
                  borderRadius: BorderRadius.circular(13),
                ),
                child: Icon(icon, color: accent, size: 22),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 15)),
                    const SizedBox(height: 3),
                    Text(
                      subtitle,
                      style: TextStyle(color: Colors.white.withValues(alpha: 0.5), fontSize: 12.5, fontWeight: FontWeight.w600, height: 1.25),
                    ),
                  ],
                ),
              ),
              Icon(Icons.arrow_forward_ios_rounded, size: 14, color: Colors.white.withValues(alpha: 0.35)),
            ],
          ),
        ),
      ),
    );
  }

  Widget _hatiTransferStatChip({required String label, required String value}) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.05),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: Colors.white.withValues(alpha: 0.08)),
      ),
      child: Column(
        children: [
          Text(value, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 18)),
          const SizedBox(height: 2),
          Text(label, style: TextStyle(color: Colors.white.withValues(alpha: 0.45), fontWeight: FontWeight.w700, fontSize: 11)),
        ],
      ),
    );
  }

  Widget _hatiTransferGhostButton({required BuildContext ctx, required String label, Object? value}) {
    return FilledButton(
      onPressed: () => Navigator.pop(ctx, value),
      style: FilledButton.styleFrom(
        backgroundColor: Colors.white.withValues(alpha: 0.08),
        foregroundColor: Colors.white,
        padding: const EdgeInsets.symmetric(vertical: 14),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
      ),
      child: Text(label, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15)),
    );
  }

  Future<void> _shareOutline() async {
    final ok = await NgmyTransferPayments.ensureCanTransfer(
      context: context,
      email: widget.userEmail,
      isAdmin: widget.isAdmin,
    );
    if (!ok || !mounted) return;
    final deck = _activeDeck;
    if (deck == null) return;
    final buf = StringBuffer('${deck.name}\n${'=' * deck.name.length}\n\n');
    for (var i = 0; i < deck.slides.length; i++) {
      final s = deck.slides[i];
      buf.writeln('Slide ${i + 1}: ${s.title.isEmpty ? '(untitled)' : s.title}');
      for (final e in s.elements.where((x) => x.type == NgmySlideElementType.text)) {
        if (e.text.trim().isNotEmpty) buf.writeln('  • ${e.text.replaceAll('\n', ' ')}');
      }
      if (s.notes.trim().isNotEmpty) buf.writeln('  Notes: ${s.notes}');
      buf.writeln();
    }
    await Share.share(buf.toString(), subject: deck.name);
    await NgmyTransferPayments.consumeFreeTransferIfNeeded(
      email: widget.userEmail,
      isAdmin: widget.isAdmin,
    );
  }

  Future<void> _exportJson() async {
    final ok = await NgmyTransferPayments.ensureCanTransfer(
      context: context,
      email: widget.userEmail,
      isAdmin: widget.isAdmin,
    );
    if (!ok || !mounted) return;
    final deck = _activeDeck;
    if (deck == null) return;
    await Share.share(jsonEncode(deck.toJson()), subject: '${deck.name}.json');
    await NgmyTransferPayments.consumeFreeTransferIfNeeded(
      email: widget.userEmail,
      isAdmin: widget.isAdmin,
    );
  }

  void _startSlideshow() {
    final deck = _activeDeck;
    if (deck == null || deck.slides.isEmpty) return;
    _syncDeckIntoList();
    unawaited(_persistDecks());
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => _NgmySlideshowPage(
          deck: _decks.firstWhere((d) => d.id == deck.id, orElse: () => deck).copy(),
          startIndex: _slideIndex,
        ),
      ),
    );
  }

  Future<void> _addPdf() async {
    if (!await _ensureSlidesPro()) return;
    if (!mounted) return;
    final picked = await ngmySlidesPickPdf();
    if (picked == null || _activeDeck == null || !mounted) return;
    final pages = ngmySlidesEstimatePdfPages(picked.bytes);
    final mode = await showModalBottomSheet<String>(
      context: context,
      backgroundColor: const Color(0xFF111827),
      builder: (ctx) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Padding(
              padding: const EdgeInsets.all(14),
              child: Text('Import ${picked.fileName} ($pages page${pages == 1 ? '' : 's'})', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800)),
            ),
            ListTile(
              leading: const Icon(Icons.view_day_rounded, color: Color(0xFF2563EB)),
              title: const Text('Scrollable PDF on this slide', style: TextStyle(color: Colors.white)),
              subtitle: Text('Scroll through all $pages pages inside the slide', style: TextStyle(color: Colors.white.withValues(alpha: 0.55), fontSize: 12)),
              onTap: () => Navigator.pop(ctx, 'scroll'),
            ),
            if (pages > 1)
              ListTile(
                leading: const Icon(Icons.view_carousel_rounded, color: Color(0xFF059669)),
                title: Text('One slide per page ($pages slides)', style: const TextStyle(color: Colors.white)),
                subtitle: const Text('Each page becomes its own slide you can present', style: TextStyle(color: Colors.white54, fontSize: 12)),
                onTap: () => Navigator.pop(ctx, 'split'),
              ),
          ],
        ),
      ),
    );
    if (mode == null) return;
    if (mode == 'scroll') {
      _mutate(() {
        final el = NgmySlideElement(
          id: NgmySlidesTemplates.newId(),
          type: NgmySlideElementType.pdf,
          x: 0.06,
          y: 0.08,
          w: 0.88,
          h: 0.84,
          imageRef: picked.dataUrl,
          fileName: picked.fileName,
          text: picked.fileName,
        );
        _currentSlide!.elements.add(el);
        _selectedElementId = el.id;
      });
      return;
    }
    if (mode == 'split') {
      _mutate(() {
        final insertAt = _slideIndex + 1;
        for (var p = 1; p <= pages; p++) {
          final slide = NgmySlide(
            id: NgmySlidesTemplates.newId(),
            title: '${picked.fileName} — page $p',
            layout: NgmySlideLayout.blank,
          );
          slide.elements.add(
            NgmySlideElement(
              id: NgmySlidesTemplates.newId(),
              type: NgmySlideElementType.pdf,
              x: 0.04,
              y: 0.06,
              w: 0.92,
              h: 0.88,
              imageRef: picked.dataUrl,
              fileName: '$p / $pages',
              pdfPage: p,
              text: picked.fileName,
            ),
          );
          _activeDeck!.slides.insert(insertAt + p - 1, slide);
        }
        _slideIndex = insertAt;
        _selectedElementId = null;
      });
    }
  }

  Future<void> _addSignature() async {
    if (_guardTransferredEdit()) return;
    if (!await _ensureSlidesPro()) return;
    if (!mounted) return;
    final result = await ngmySlidesCaptureSignature(context);
    if (result == null || _currentSlide == null) return;
    _mutate(() {
      final el = NgmySlideElement(
        id: NgmySlidesTemplates.newId(),
        type: NgmySlideElementType.signature,
        x: 0.55,
        y: 0.62,
        w: 0.35,
        h: 0.22,
        imageRef: result.imageRef,
        fileName: _activeDeck?.isLockedTemplateDoc == true ? '${kMarriageSignPrefix}placed' : 'Signature',
      );
      _currentSlide!.elements.add(el);
      _selectedElementId = el.id;
    });
  }

  Color? _deckSignatureInkColor() {
    final argb = _activeDeck?.signatureInkColor;
    if (argb != null) return Color(argb);
    // On a dark royal paper (emerald, navy, plum, onyx) a dark signature would not show: start with a light gold ink.
    final page = _currentSlide;
    if (_activeDeck?.isLockedTemplateDoc == true && page != null && ngmyHatiPaperIsDark(page.background)) {
      return const Color(0xFFF3DFA2);
    }
    return null;
  }

  void _rememberFirstDocumentSignatureStyle(NgmySlidesSignatureResult result) {
    final deck = _activeDeck;
    if (deck == null || !deck.isLockedTemplateDoc || deck.signatureStrokeWidth != null) return;
    deck.signatureStrokeWidth = result.strokeWidth;
    deck.signatureInkColor = result.color.toARGB32();
  }

  Future<NgmySlidesSignatureResult?> _captureDocumentSignature() {
    return ngmySlidesCaptureSignature(
      context,
      initialStrokeWidth: _activeDeck?.signatureStrokeWidth,
      initialInkColor: _deckSignatureInkColor(),
    );
  }

  Future<void> _addMarriageSignatureAtZone(NgmySlideElement zone) async {
    if (_guardTransferredEdit()) return;
    if (!_canEditKiapoDeck()) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Only the authorized registrar for this state can sign this document.')),
      );
      return;
    }
    final result = await _captureDocumentSignature();
    if (result == null || _currentSlide == null) return;
    _mutate(() {
      _rememberFirstDocumentSignatureStyle(result);
      final el = NgmySlideElement(
        id: NgmySlidesTemplates.newId(),
        type: NgmySlideElementType.signature,
        x: zone.x,
        y: zone.y,
        w: zone.w,
        h: zone.h,
        imageRef: result.imageRef,
        fileName: '${kMarriageSignPrefix}placed_${zone.fileName.replaceFirst(kMarriageSignPrefix, '')}',
      );
      _currentSlide!.elements.add(el);
      _currentSlide!.elements.removeWhere((e) => e.id == zone.id);
      _selectedElementId = null;
      if (ngmyIsHatiKiapoUongoziDeck(_activeDeck?.deckKind) &&
          zone.fileName.contains('rais')) {
        ngmyKiapoMarkSignedNow(_activeDeck!);
      }
    });
  }

  Future<void> _redoMarriageSignature(NgmySlideElement placed) async {
    if (_guardTransferredEdit()) return;
    if (!_canEditKiapoDeck()) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Only the authorized registrar for this state can update this signature.')),
      );
      return;
    }
    final result = await _captureDocumentSignature();
    if (result == null || _currentSlide == null) return;
    _mutate(() {
      _rememberFirstDocumentSignatureStyle(result);
      placed.imageRef = result.imageRef;
      _selectedElementId = null;
    });
  }

  static bool _isAkunaDeniHitTarget(NgmySlideElement e) {
    final f = e.fileName;
    return f == '${kMarriageLocked}_nim_akuna_deni' ||
        f == '${kMarriageLocked}_nim_akuna_box' ||
        f == '${kMarriageLocked}_nim_akuna_tick' ||
        f == '${kMarriageLocked}_nim_akuna_hit';
  }

  void _onAkunaDeniQuickTap() {
    if (_isTransferredReadOnly()) return;
    final now = DateTime.now();
    if (_akunaDeniQuickTapAt != null &&
        now.difference(_akunaDeniQuickTapAt!) <= const Duration(milliseconds: 500)) {
      _akunaDeniQuickTaps += 1;
    } else {
      _akunaDeniQuickTaps = 1;
    }
    _akunaDeniQuickTapAt = now;
    if (_akunaDeniQuickTaps >= 3) {
      _akunaDeniQuickTaps = 0;
      _akunaDeniQuickTapAt = null;
      _toggleAkunaDeniVisible();
    }
  }

  /// Triple-quick-tap the green "AKUNA DENI" / tick to hide; triple-tap the
  /// same spot again to bring them back.
  void _toggleAkunaDeniVisible() {
    final slide = _currentSlide;
    if (slide == null) return;
    const paidGreen = 0xFF16A34A;
    NgmySlideElement? deni;
    for (final e in slide.elements) {
      if (e.fileName == '${kMarriageLocked}_nim_akuna_deni') {
        deni = e;
        break;
      }
    }
    if (deni == null) return;
    final hidden = ((deni.color >> 24) & 0xFF) == 0 || deni.text.trim().isEmpty;
    _mutate(() {
      for (final e in slide.elements) {
        if (e.fileName == '${kMarriageLocked}_nim_akuna_deni') {
          // Keep the real words; only fade alpha so nothing else appears.
          e.text = 'AKUNA DENI';
          e.color = hidden ? paidGreen : 0x0016A34A;
        } else if (e.fileName == '${kMarriageLocked}_nim_akuna_box') {
          e.strokeColor = hidden ? paidGreen : 0x0016A34A;
        } else if (e.fileName == '${kMarriageLocked}_nim_akuna_tick') {
          e.text = '✓';
          e.color = hidden ? paidGreen : 0x0016A34A;
        }
      }
      _selectedElementId = null;
    });
  }

  /// Hides Hati ya Kuhowa's optional 4th NIMETOWE item and shifts every
  /// element below it up to close the gap that would otherwise be left —
  /// same spacing as if there had only ever been 3 items.
  void _hideHatiNimetoweItem4() {
    final slide = _currentSlide;
    if (slide == null) return;
    const rowGap = 0.043;
    NgmySlideElement? anchor;
    for (final e in slide.elements) {
      if (e.fileName == '${kMarriageLocked}_nim_n_4') anchor = e;
    }
    if (anchor == null) return;
    final cutoffY = anchor.y;
    _mutate(() {
      slide.elements.removeWhere((e) =>
          e.fileName == '${kMarriageLocked}_nim_n_4' ||
          e.fileName == '${kMarriageLocked}_nim_ul_4' ||
          e.fileName == '${kMarriageLocked}_nim_badge_4' ||
          e.fileName == '${kMarriageLocked}_nim_badge_4_fill' ||
          e.fileName.startsWith('${kMarriageFieldPrefix}mahari_4:'));
      // A paper drawn as one picture (the owner's own designs) cannot move up: the row is only emptied there.
      if (_activeDeck?.paperAspect == null) {
        for (final e in slide.elements) {
          if (e.y > cutoffY + 0.001) e.y -= rowGap;
        }
      }
      _selectedElementId = null;
    });
  }

  bool _marriageElementMovable(NgmySlideElement e) {
    if (_isTransferredReadOnly()) return false;
    if (_activeDeck?.isLockedTemplateDoc != true) return true;
    if (ngmyMarriageElementIsLocked(e)) return false;
    if (ngmyMarriageElementIsField(e)) return false;
    if (ngmyMarriageElementIsSignZone(e)) return false;
    if (ngmyKiapoElementIsVideoZone(e)) return false;
    if (e.type == NgmySlideElementType.signature && e.fileName.startsWith(kMarriageSignPrefix)) return false;
    return false;
  }

  bool _marriageElementSelectable(NgmySlideElement e) {
    if (_isTransferredReadOnly()) return false;
    if (_activeDeck?.isLockedTemplateDoc != true) return true;
    if (!_canEditKiapoDeck()) return false;
    if (ngmyMarriageElementIsLocked(e)) return false;
    if (ngmyMarriageElementIsSignZone(e)) return false;
    if (ngmyKiapoElementIsVideoZone(e)) return false;
    if (e.type == NgmySlideElementType.signature && e.fileName.startsWith(kMarriageSignPrefix)) return false;
    return ngmyMarriageElementIsField(e);
  }

  Future<void> _attachKiapoVideo(NgmySlideElement zone) async {
    if (_guardTransferredEdit()) return;
    if (!_canEditKiapoDeck()) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Only the authorized registrar for this state can add the oath video.')),
      );
      return;
    }
    final deck = _activeDeck;
    final state = (deck?.marriageState ?? '').trim();
    if (deck == null || state.isEmpty) return;

    // Keep the open editor alive across the picker — do not use _mutate
    // (draft commit + undo snapshot) until the upload finishes.
    final ref = await NgmyHatiKiapoStore.pickAndUploadOathVideo(state: state);
    if (!mounted) return;
    if (ref == null || ref.trim().isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Video upload failed. Check your connection and try again.'),
        ),
      );
      return;
    }
    if (!identical(_activeDeck, deck) && _activeDeck?.id != deck.id) {
      // Editor was closed while picking — still persist onto the civic store.
      final slide = deck.slides.isEmpty ? null : deck.slides.first;
      if (slide != null) {
        for (final e in slide.elements) {
          if (ngmyKiapoElementIsVideoZone(e)) {
            e.imageRef = ref;
            e.fileName = kKiapoVideoFileName;
          }
        }
      }
      unawaited(NgmyHatiKiapoStore.save(deck));
      return;
    }
    setState(() {
      zone.imageRef = ref;
      zone.fileName = kKiapoVideoFileName;
      _selectedElementId = null;
      _isDraft = false;
    });
    _syncDeckIntoList();
    // Persist off the UI frame so the video player can mount first.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;
      unawaited(_persistDecks());
    });
  }

  Future<void> _addEnhancedPhoto() async {
    if (!await _ensureSlidesPro()) return;
    if (!mounted) return;
    final ref = await ngmySlidesPickAndEnhancePhoto();
    if (ref == null || _currentSlide == null) return;
    _mutate(() {
      final el = NgmySlideElement(
        id: NgmySlidesTemplates.newId(),
        type: NgmySlideElementType.image,
        x: 0.1,
        y: 0.1,
        w: 0.8,
        h: 0.8,
        imageRef: ref,
        fileName: 'HD Photo',
      );
      _currentSlide!.elements.add(el);
      _selectedElementId = el.id;
    });
  }

  Future<void> _enhanceSelectedImage() async {
    if (!await _ensureSlidesPro()) return;
    if (!mounted) return;
    final el = _selectedElement();
    if (el == null || el.imageRef == null) return;
    final enhanced = await ngmySlidesEnhanceImage(el.imageRef!);
    if (enhanced == null) return;
    _mutate(() => el.imageRef = enhanced);
  }

  void _addPresetText(NgmySlideElement el) {
    _mutate(() {
      _currentSlide!.elements.add(el);
      _selectedElementId = el.id;
    });
  }

  Future<void> _applyDocTool(String toolId) async {
    if (toolId != 'print' && toolId != 'present' && _guardTransferredEdit()) return;
    if (NgmySlidesPayments.isPaidDocTool(toolId) && !await _ensureSlidesPro()) return;
    if (!mounted) return;
    switch (toolId) {
      case 'upload_pdf':
        unawaited(_addPdf());
        return;
      case 'sign_paper':
        unawaited(_addSignature());
        return;
      case 'hd_photo':
        unawaited(_addEnhancedPhoto());
        return;
      case 'sharpen':
        unawaited(_enhanceSelectedImage());
        return;
      case 'print':
        unawaited(_downloadPdf());
        return;
      case 'rotate':
        final el = _selectedElement();
        if (el != null) _mutate(() => el.rotation += 0.785398);
        return;
      case 'text_box':
        _addTextBox();
        return;
      case 'picture':
        unawaited(_addImage());
        return;
      case 'present':
        _startSlideshow();
        return;
      case 'new_slide':
        _addSlide();
        return;
      case 'export_json':
        unawaited(_exportJson());
        return;
      case 'outline_share':
        unawaited(_shareOutline());
        return;
      case 'flashcard_tool':
        _addSchoolSlide(NgmySlideLayout.flashcard);
        return;
      case 'quiz_tool':
        _addSchoolSlide(NgmySlideLayout.quiz);
        return;
      case 'worksheet_tool':
        _addSchoolSlide(NgmySlideLayout.worksheet);
        return;
      case 'duplicate_el':
        final el = _selectedElement();
        if (el == null) return;
        _mutate(() {
          final c = el.copy();
          final copy = NgmySlideElement(
            id: NgmySlidesTemplates.newId(),
            type: c.type,
            x: (c.x + 0.04).clamp(0, 0.92),
            y: (c.y + 0.04).clamp(0, 0.92),
            w: c.w,
            h: c.h,
            text: c.text,
            fontSize: c.fontSize,
            fontWeight: c.fontWeight,
            fontStyle: c.fontStyle,
            decoration: c.decoration,
            color: c.color,
            align: c.align,
            imageRef: c.imageRef,
            shape: c.shape,
            fillColor: c.fillColor,
            strokeColor: c.strokeColor,
            strokeWidth: c.strokeWidth,
            rotation: c.rotation,
            bulletList: c.bulletList,
            fileName: c.fileName,
            pdfPage: c.pdfPage,
            textTransition: c.textTransition,
            textAnimDelayMs: c.textAnimDelayMs,
          );
          _currentSlide!.elements.add(copy);
          _selectedElementId = copy.id;
        });
        return;
      case 'delete_el':
        _deleteSelected();
        return;
      case 'bring_fwd':
        final el = _selectedElement();
        if (el == null || _currentSlide == null) return;
        _mutate(() {
          final list = _currentSlide!.elements;
          final i = list.indexWhere((e) => e.id == el.id);
          if (i >= 0 && i < list.length - 1) {
            list.removeAt(i);
            list.insert(i + 1, el);
          }
        });
        return;
      case 'send_back':
        final el = _selectedElement();
        if (el == null || _currentSlide == null) return;
        _mutate(() {
          final list = _currentSlide!.elements;
          final i = list.indexWhere((e) => e.id == el.id);
          if (i > 0) {
            list.removeAt(i);
            list.insert(i - 1, el);
          }
        });
        return;
      case 'align_left':
        final el = _selectedElement();
        if (el != null) _mutate(() => el.align = TextAlign.left);
        return;
      case 'align_center':
        final el = _selectedElement();
        if (el != null) _mutate(() => el.align = TextAlign.center);
        return;
      case 'align_right':
        final el = _selectedElement();
        if (el != null) _mutate(() => el.align = TextAlign.right);
        return;
      case 'grayscale':
      case 'brighten':
        unawaited(_enhanceSelectedImage());
        return;
      case 'flip_h':
        final el = _selectedElement();
        if (el != null) _mutate(() => el.rotation += 3.14159);
        return;
      case 'flip_v':
        final el = _selectedElement();
        if (el != null) _mutate(() => el.rotation -= 3.14159);
        return;
      case 'rectangle':
        _addShape(NgmySlideShapeKind.rectangle);
        return;
      case 'circle':
        _addShape(NgmySlideShapeKind.circle);
        return;
      case 'triangle':
        _addShape(NgmySlideShapeKind.triangle);
        return;
      case 'arrow':
        _addShape(NgmySlideShapeKind.arrow);
        return;
      case 'line':
      case 'divider':
        _addShape(NgmySlideShapeKind.line);
        return;
      case 'word_count':
        final slide = _currentSlide;
        if (slide == null) return;
        var words = 0;
        for (final e in slide.elements.where((x) => x.type == NgmySlideElementType.text)) {
          words += e.text.trim().split(RegExp(r'\s+')).where((w) => w.isNotEmpty).length;
        }
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$words words on this slide')));
        return;
      case 'title':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Presentation Title', y: 0.28, h: 0.18, fontSize: 40, fontWeight: FontWeight.w900, color: _theme.titleColor.value, align: TextAlign.center, textTransition: NgmySlideTransition.zoom));
        return;
      case 'subtitle':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Subtitle goes here', y: 0.48, h: 0.12, fontSize: 22, color: _theme.bodyColor.value, align: TextAlign.center, textTransition: NgmySlideTransition.fade));
        return;
      case 'bullets':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '• First point\n• Second point\n• Third point', y: 0.22, h: 0.5, fontSize: 20, bulletList: true, textTransition: NgmySlideTransition.slideUp));
        return;
      case 'numbered':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '1. First item\n2. Second item\n3. Third item', y: 0.22, h: 0.5, fontSize: 20, textTransition: NgmySlideTransition.slideLeft));
        return;
      case 'quote':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '"Insert meaningful quote here."', y: 0.3, h: 0.25, fontSize: 24, fontStyle: FontStyle.italic, align: TextAlign.center, textTransition: NgmySlideTransition.fade));
        return;
      case 'citation':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Author, Title (Year). Publisher.', y: 0.78, h: 0.1, fontSize: 14, color: 0xFF64748B, textTransition: NgmySlideTransition.slideUp));
        return;
      case 'date_stamp':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: ngmySlidesTodayStamp(), x: 0.72, y: 0.04, w: 0.24, h: 0.08, fontSize: 14, align: TextAlign.right, textTransition: NgmySlideTransition.fade));
        return;
      case 'page_number':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Page ${_slideIndex + 1}', x: 0.78, y: 0.9, w: 0.18, h: 0.06, fontSize: 13, align: TextAlign.right));
        return;
      case 'header_bar':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0, y: 0, w: 1, h: 0.1, fillColor: _theme.accent.withValues(alpha: 0.18).value, strokeColor: 0x00000000));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Document Header', x: 0.05, y: 0.02, w: 0.9, h: 0.07, fontSize: 18, fontWeight: FontWeight.w800, color: _theme.titleColor.value));
        });
        return;
      case 'footer_bar':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0, y: 0.9, w: 1, h: 0.1, fillColor: _theme.accent.withValues(alpha: 0.12).value, strokeColor: 0x00000000));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Footer · ${ngmySlidesTodayStamp()}', x: 0.05, y: 0.92, w: 0.9, h: 0.06, fontSize: 12, color: _theme.bodyColor.value, align: TextAlign.center));
        });
        return;
      case 'highlight':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.12, y: 0.35, w: 0.76, h: 0.12, fillColor: 0x66FDE047, strokeColor: 0xFFFACC15));
        });
        return;
      case 'redact':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.2, y: 0.4, w: 0.5, h: 0.08, fillColor: 0xFF111827, strokeColor: 0xFF111827));
        });
        return;
      case 'callout':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), shape: NgmySlideShapeKind.arrow, x: 0.15, y: 0.55, w: 0.2, h: 0.12, fillColor: _theme.accent.withValues(alpha: 0.35).value));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Important note', x: 0.38, y: 0.52, w: 0.5, h: 0.15, fontSize: 18, textTransition: NgmySlideTransition.bounce));
        });
        return;
      case 'checkboxes':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '☐ Task one\n☐ Task two\n☐ Task three', y: 0.2, h: 0.45, fontSize: 20));
        return;
      case 'table':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Column A\tColumn B\tColumn C\nRow 1\tData\tData\nRow 2\tData\tData', y: 0.18, h: 0.55, fontSize: 16, align: TextAlign.left));
        return;
      case 'memo':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.08, y: 0.1, w: 0.84, h: 0.78, fillColor: 0xFFF8FAFC, strokeColor: 0xFFCBD5E1, strokeWidth: 1.5));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'MEMO\n\nTo:\nFrom:\nDate: ${ngmySlidesTodayStamp()}\n\nSubject:\n\nBody text…', x: 0.12, y: 0.14, w: 0.76, h: 0.7, fontSize: 16, color: 0xFF0F172A));
        });
        return;
      case 'letter':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '${ngmySlidesTodayStamp()}\n\nDear [Name],\n\n[Letter body]\n\nSincerely,\n[Your name]', y: 0.08, h: 0.82, fontSize: 17, color: 0xFF0F172A));
        return;
      case 'agenda':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'AGENDA\n\n1. Welcome\n2. Updates\n3. Discussion\n4. Action items\n5. Next steps', y: 0.12, h: 0.76, fontSize: 22, fontWeight: FontWeight.w700, textTransition: NgmySlideTransition.slideUp));
        return;
      case 'toc':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'TABLE OF CONTENTS\n\n1. Introduction .......... 1\n2. Main topic .......... 3\n3. Conclusion .......... 8', y: 0.12, h: 0.76, fontSize: 18));
        return;
      case 'sig_line':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Signature: _________________________', y: 0.78, h: 0.08, fontSize: 16));
        return;
      case 'initial_line':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Initials: ______', x: 0.65, y: 0.78, w: 0.3, h: 0.08, fontSize: 16));
        return;
      case 'approved':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'APPROVED', x: 0.62, y: 0.08, w: 0.32, h: 0.12, fontSize: 28, fontWeight: FontWeight.w900, color: 0xFF059669, align: TextAlign.center, textTransition: NgmySlideTransition.zoom));
        return;
      case 'draft':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'DRAFT', x: 0.62, y: 0.08, w: 0.32, h: 0.12, fontSize: 28, fontWeight: FontWeight.w900, color: 0xFFDC2626, align: TextAlign.center, textTransition: NgmySlideTransition.fade));
        return;
      case 'confidential':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'CONFIDENTIAL', y: 0.42, h: 0.12, fontSize: 36, fontWeight: FontWeight.w900, color: 0x33EF4444, align: TextAlign.center));
        return;
      case 'sticky':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.62, y: 0.12, w: 0.3, h: 0.28, fillColor: 0xFFFEF08A, strokeColor: 0xFFFACC15));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Sticky note', x: 0.64, y: 0.14, w: 0.26, h: 0.24, fontSize: 15, color: 0xFF713F12, textTransition: NgmySlideTransition.swing));
        });
        return;
      case 'progress':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.1, y: 0.48, w: 0.8, h: 0.04, fillColor: 0xFFE2E8F0, strokeColor: 0xFFCBD5E1));
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.1, y: 0.48, w: 0.55, h: 0.04, fillColor: 0xFF2563EB, strokeColor: 0xFF2563EB));
        });
        return;
      case 'stars':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '★★★★☆', y: 0.4, h: 0.12, fontSize: 36, align: TextAlign.center, textTransition: NgmySlideTransition.bounce));
        return;
      case 'equation':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'y = mx + b', y: 0.38, h: 0.14, fontSize: 32, align: TextAlign.center, fontWeight: FontWeight.w700));
        return;
      case 'timeline':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '2024 ──► 2025 ──► 2026\nPhase 1    Phase 2    Phase 3', y: 0.35, h: 0.2, fontSize: 18, align: TextAlign.center, textTransition: NgmySlideTransition.slideLeft));
        return;
      case 'two_col':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Left column\n\n• Point A\n• Point B', x: 0.06, y: 0.18, w: 0.42, h: 0.62, fontSize: 18, textTransition: NgmySlideTransition.slideRight));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Right column\n\n• Point C\n• Point D', x: 0.52, y: 0.18, w: 0.42, h: 0.62, fontSize: 18, textTransition: NgmySlideTransition.slideLeft, textAnimDelayMs: 200));
        });
        return;
      case 'compare':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.05, y: 0.18, w: 0.42, h: 0.62, fillColor: 0x332563EB, strokeColor: 0xFF2563EB));
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.53, y: 0.18, w: 0.42, h: 0.62, fillColor: 0x33059669, strokeColor: 0xFF059669));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Option A', x: 0.08, y: 0.2, w: 0.36, h: 0.1, fontSize: 20, fontWeight: FontWeight.w800));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'Option B', x: 0.56, y: 0.2, w: 0.36, h: 0.1, fontSize: 20, fontWeight: FontWeight.w800));
        });
        return;
      case 'link_text':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'https://example.com', y: 0.5, h: 0.1, fontSize: 16, color: 0xFF2563EB, decoration: TextDecoration.underline));
        return;
      case 'phone':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '(555) 123-4567', y: 0.5, h: 0.1, fontSize: 18));
        return;
      case 'email':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'name@email.com', y: 0.5, h: 0.1, fontSize: 18, color: 0xFF2563EB));
        return;
      case 'qr_placeholder':
        _mutate(() {
          _currentSlide!.elements.add(ngmySlidesMakeShape(id: NgmySlidesTemplates.newId(), x: 0.38, y: 0.28, w: 0.24, h: 0.36, fillColor: 0xFFFFFFFF, strokeColor: 0xFF111827));
          _currentSlide!.elements.add(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: '[ QR CODE ]', x: 0.38, y: 0.4, w: 0.24, h: 0.12, fontSize: 14, align: TextAlign.center));
        });
        return;
      case 'cover_page':
        final slide = _currentSlide;
        if (slide == null) return;
        _mutate(() => NgmySlidesTemplates.applyLayout(slide, NgmySlideLayout.title, _theme));
        return;
      case 'invoice':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'INVOICE #001\n\nBill To:\nItem\tQty\tPrice\nService A\t1\t\$100\nTOTAL\t\t\$100', y: 0.08, h: 0.84, fontSize: 16, color: 0xFF0F172A));
        return;
      case 'resume':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'YOUR NAME\nJob Title\n\nExperience\n• Role at Company\n\nEducation\n• Degree', y: 0.08, h: 0.84, fontSize: 17, color: 0xFF0F172A));
        return;
      case 'minutes':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'MEETING MINUTES\nDate: ${ngmySlidesTodayStamp()}\nAttendees:\n\nDiscussion:\n\nDecisions:\n\nAction items:', y: 0.06, h: 0.88, fontSize: 16));
        return;
      case 'lab_report':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'LAB REPORT\n\nHypothesis:\n\nProcedure:\n\nResults:\n\nConclusion:', y: 0.06, h: 0.88, fontSize: 17));
        return;
      case 'rubric':
        _addPresetText(ngmySlidesMakeText(id: NgmySlidesTemplates.newId(), text: 'RUBRIC\nCriteria\tExcellent\tGood\tNeeds work\nContent\t4\t3\t2\nOrganization\t4\t3\t2', y: 0.1, h: 0.8, fontSize: 15));
        return;
    }
  }

  bool _isCompactLayout(BuildContext context) => MediaQuery.sizeOf(context).width < 900;

  bool _shouldShowNotesPanel(bool compact) {
    if (!_showNotes) return false;
    if (_isEditingText) return false;
    if (!compact) return true;
    const hiddenTabs = {'Design', 'Transitions', 'Insert'};
    return !hiddenTabs.contains(_ribbonTab);
  }

  /// Format panel never auto-opens on phones (covers the keyboard). Desktop keeps a side panel.
  bool _shouldShowFormatPanel(bool compact) {
    if (_selectedElement() == null) return false;
    if (_isEditingText) return false;
    if (compact) return false;
    return _showDesktopFormat;
  }

  Widget _transitionChip(
    NgmySlideTransition tr,
    bool selected,
    Color accent,
    bool isDark,
    VoidCallback onTap, {
    bool isPro = false,
  }) {
    final isNone = tr == NgmySlideTransition.none;
    return Padding(
      padding: const EdgeInsets.only(right: 6),
      child: GestureDetector(
        onTap: onTap,
        child: Stack(
          clipBehavior: Clip.none,
          children: [
            Container(
              padding: EdgeInsets.symmetric(horizontal: isNone ? 12 : 10, vertical: 8),
              decoration: BoxDecoration(
                color: selected ? accent.withValues(alpha: 0.25) : (isDark ? Colors.white.withValues(alpha: 0.06) : Colors.black.withValues(alpha: 0.04)),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: selected ? accent : Colors.white12, width: isNone && selected ? 2 : 1),
              ),
              child: Text(
                ngmySlideTransitionChipLabel(tr),
                style: TextStyle(
                  fontSize: isNone ? 12 : 18,
                  fontWeight: isNone ? FontWeight.w800 : FontWeight.normal,
                  color: isNone ? (selected ? accent : (isDark ? Colors.white70 : const Color(0xFF64748B))) : null,
                ),
              ),
            ),
            if (isPro)
              Positioned(
                right: -2,
                top: -2,
                child: Container(
                  width: 12,
                  height: 12,
                  decoration: const BoxDecoration(color: Color(0xFF1D4ED8), shape: BoxShape.circle),
                  child: const Icon(Icons.lock_rounded, size: 8, color: Colors.white),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _elementTransitionPicker(bool isDark) {
    final el = _selectedElement();
    if (el == null) return const SizedBox.shrink();
    return Row(
      children: [
        const SizedBox(width: 8),
        Text('Anim:', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
        const SizedBox(width: 6),
        ...NgmySlideTransition.values.map((tr) {
          final selected = el.textTransition == tr;
          final isPro = NgmySlidesPayments.isPaidTransition(tr);
          return _transitionChip(
            tr,
            selected,
            const Color(0xFF059669),
            isDark,
            () async {
              if (isPro && !await _ensureSlidesPro()) return;
              if (!mounted) return;
              showNgmyTextTransitionPreview(context, transition: tr, onApply: () => _mutate(() => el.textTransition = tr));
            },
            isPro: isPro,
          );
        }),
      ],
    );
  }

  Future<void> _addSchoolSlide(NgmySlideLayout layout) async {
    if (NgmySlidesPayments.isPaidSchoolLayout(layout) && !await _ensureSlidesPro()) return;
    if (!mounted) return;
    _mutate(() {
      final theme = _theme;
      final slide = NgmySlide(id: NgmySlidesTemplates.newId());
      NgmySlidesTemplates.applyLayout(slide, layout, theme);
      final ref = _currentSlide;
      if (ref != null && layout != NgmySlideLayout.section) {
        slide.background = ref.background;
        slide.backgroundEnd = ref.backgroundEnd;
      }
      _activeDeck!.slides.insert(_slideIndex + 1, slide);
      _slideIndex++;
      _selectedElementId = null;
    });
  }

  @override
  Widget build(BuildContext context) {
    // No loading page: Slides opens at once, and the saved documents appear as soon as they are read from the phone.
    // While the full documents are still being read (a moment after the app opens) the page shows them but does not
    // take taps yet, so nothing is opened or saved from the light copy.
    if (_activeDeck == null || _loading) return IgnorePointer(ignoring: _loading, child: _buildLibrary());
    return _buildEditor();
  }

  Widget _buildLibrary() {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    // Light mode is calm: the cards stop pulsing.
    if (isDark) {
      if (!_framePulse.isAnimating) _framePulse.repeat(reverse: true);
    } else if (_framePulse.isAnimating) {
      _framePulse.stop(canceled: false);
    }
    return Scaffold(
      backgroundColor: isDark ? const Color(0xFF121212) : NgmyCalmLight.page,
      // The list runs right up under the clock when scrolled (no dark band at the top); only its start is kept below the clock.
      body: SafeArea(
        top: false,
        bottom: false,
        // While the list is moving the cards stop glowing, so each frame only moves them (rebuilding every card on every
        // frame is what made swiping up and down jerky); the glow comes back when the list stops.
        child: NotificationListener<ScrollNotification>(
          onNotification: (n) {
            if (!isDark) return false;
            if (n is ScrollStartNotification && _framePulse.isAnimating) {
              _framePulse.stop(canceled: false);
            } else if (n is ScrollEndNotification && !_framePulse.isAnimating) {
              _framePulse.repeat(reverse: true);
            }
            return false;
          },
          child: ListView(
          padding: EdgeInsets.fromLTRB(18, MediaQuery.paddingOf(context).top + 12, 18, widget.bottomScrollPadding),
          children: [
            _header(
              title: 'NGMY SLIDES',
              subtitle: 'School & document toolkit — edit PDFs, photos, sign papers, present, and build class decks',
              icon: Icons.auto_stories_rounded,
              accent: const Color(0xFF2563EB),
              onIconTap: () async {
                if (!mounted) return;
                await showNgmySlidesTransferHub(
                  context,
                  ownerEmail: widget.userEmail,
                  isAdmin: widget.isAdmin,
                  decks: _decks,
                  onImported: (imported) async {
                    setState(() {
                      for (final d in imported) {
                        _decks.insert(0, d);
                      }
                    });
                    await _persistDecks();
                  },
                );
                if (mounted) await _persistDecks();
              },
              onTrailingTap: _openDocumentCategoryPicker,
            ),
            const SizedBox(height: 18),
            Row(
              children: [
                Expanded(
                  child: _actionCard(
                    icon: Icons.add_rounded,
                    label: 'Blank Presentation',
                    color: const Color(0xFF2563EB),
                    onTap: () => _createDeck(),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: _actionCard(
                    icon: Icons.school_rounded,
                    label: 'Class Template',
                    color: const Color(0xFF059669),
                    onTap: () => _createDeck(sample: true, name: 'Class Presentation'),
                  ),
                ),
              ],
            ),
            // The app admin only: when there is no leadership oath paper (it was deleted, or never made), a button to make a new one.
            if (widget.isAdmin && _hasCivicRegistryAccess && !_decks.any((d) => ngmyIsHatiKiapoUongoziDeck(d.deckKind))) ...[
              const SizedBox(height: 10),
              KeyedSubtree(
                key: const Key('slides-create-kiapo'),
                child: _actionCard(
                  icon: Icons.workspace_premium_rounded,
                  label: 'Create Hati ya Kiapo',
                  color: const Color(0xFFB8860B),
                  onTap: _launchHatiKiapoUongozi,
                ),
              ),
            ],
            const SizedBox(height: 24),
            Text(
              'YOUR PRESENTATIONS',
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w900,
                letterSpacing: 1.2,
                color: isDark ? Colors.white54 : const Color(0xFF64748B),
              ),
            ),
            const SizedBox(height: 12),
            // While the documents are still being read from the phone (a moment after the app restarts) the list is
            // simply blank: no "no documents yet" and no loading circle.
            if (_decks.isEmpty && _loading)
              const SizedBox(height: 120)
            else if (_decks.isEmpty)
              _aliveEmptyPresentationsFrame(isDark)
            else
              ..._decks.asMap().entries.map((e) => RepaintBoundary(child: _deckTile(e.value, isDark, index: e.key))),
          ],
        ),
        ),
      ),
    );
  }

  void _dismissFormatPanel() {
    setState(() {
      _showDesktopFormat = false;
      if (_isCompactLayout(context)) {
        _selectedElementId = null;
        _editingTextId = null;
      }
    });
    if (_isCompactLayout(context)) {
      FocusManager.instance.primaryFocus?.unfocus();
    }
  }

  Future<void> _openMobileFormatSheet() async {
    final el = _selectedElement();
    if (el == null) return;
    final isDark = Theme.of(context).brightness == Brightness.dark;
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) {
        return Padding(
          padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(ctx).bottom),
          child: StatefulBuilder(
            builder: (ctx, setSheet) {
              return DraggableScrollableSheet(
                expand: false,
                initialChildSize: 0.52,
                minChildSize: 0.34,
                maxChildSize: 0.9,
                builder: (_, scrollCtrl) {
                  return Container(
                    decoration: BoxDecoration(
                      color: isDark ? const Color(0xFF111827) : Colors.white,
                      borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
                      border: Border.all(color: isDark ? Colors.white12 : const Color(0xFFE2E8F0)),
                    ),
                    child: Column(
                      children: [
                        const SizedBox(height: 10),
                        Container(
                          width: 40,
                          height: 4,
                          decoration: BoxDecoration(color: Colors.white24, borderRadius: BorderRadius.circular(99)),
                        ),
                        Padding(
                          padding: const EdgeInsets.fromLTRB(16, 12, 8, 4),
                          child: Row(
                            children: [
                              Text('Format', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 17, color: isDark ? Colors.white : const Color(0xFF0F172A))),
                              const Spacer(),
                              TextButton(
                                onPressed: () => Navigator.pop(ctx),
                                child: const Text('Done', style: TextStyle(fontWeight: FontWeight.w800)),
                              ),
                            ],
                          ),
                        ),
                        Expanded(
                          child: ListView(
                            controller: scrollCtrl,
                            padding: const EdgeInsets.fromLTRB(12, 0, 12, 24),
                            children: [
                              _formatPanel(
                                isDark,
                                compact: true,
                                embedded: true,
                                onLocalChanged: () {
                                  setSheet(() {});
                                  if (mounted) setState(() {});
                                },
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  );
                },
              );
            },
          ),
        );
      },
    );
  }

  Future<void> _showDeckActionsSheet(NgmySlideDeck deck, bool isDark) async {
    final action = await showGeneralDialog<String>(
      context: context,
      barrierDismissible: true,
      barrierLabel: 'Dismiss',
      barrierColor: const Color(0xD9000000),
      transitionDuration: const Duration(milliseconds: 220),
      pageBuilder: (ctx, anim, secondary) => const SizedBox.shrink(),
      transitionBuilder: (ctx, anim, secondary, child) {
        final curve = Curves.easeOutCubic.transform(anim.value);
        return Opacity(
          opacity: curve,
          child: Transform.scale(
            scale: 0.94 + curve * 0.06,
            child: _DeckActionsDialog(deck: deck, isDark: isDark, isAdmin: widget.isAdmin),
          ),
        );
      },
    );
    if (action == null || !mounted) return;
    if (action == 'rename' || action == 'duplicate') {
      if (deck.transferReceived) {
        _toastTransferredReadOnly();
        return;
      }
    }
    if (action == 'transfer_hati' && deck.transferReceived && !deck.adminShareEditOpen) {
      _toastTransferredReadOnly();
      return;
    }
    if (action == 'pdf') {
      try {
        final msg = await ngmySlidesDownloadDeckPdf(deck);
        if (!mounted) return;
        await ngmyHandleSlidesPdfDownloadResult(context, msg, deckName: deck.name);
      } catch (e) {
        if (!mounted) return;
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Could not create PDF: $e')));
      }
    } else if (action == 'transfer_hati') {
      await _transferHatiToPartner(deck, fromEditor: false);
    } else if (action == 'delete') {
      final ok = await showGeneralDialog<bool>(
        context: context,
        barrierDismissible: true,
        barrierLabel: 'Dismiss',
        barrierColor: const Color(0xD9000000),
        transitionDuration: const Duration(milliseconds: 200),
        pageBuilder: (ctx, anim, secondary) => const SizedBox.shrink(),
        transitionBuilder: (ctx, anim, secondary, child) {
          final curve = Curves.easeOutCubic.transform(anim.value);
          return Opacity(
            opacity: curve,
            child: Transform.scale(
              scale: 0.94 + curve * 0.06,
              child: _DeleteDeckDialog(deckName: deck.name),
            ),
          );
        },
      );
      if (ok == true) unawaited(_deleteDeck(deck));
    } else if (action == 'rename') {
      final name = await _promptText('Rename presentation', deck.name);
      if (name != null) _renameDeck(deck, name);
    } else if (action == 'duplicate') {
      final json = deck.toJson();
      json['id'] = NgmySlidesTemplates.newId();
      json['name'] = '${deck.name} (Copy)';
      setState(() => _decks.insert(0, NgmySlideDeck.fromJson(json)));
      _scheduleAutosave();
    }
  }

  Widget _panelDoneButton({required VoidCallback onDone, bool isDark = true}) {
    return TextButton(
      onPressed: onDone,
      style: TextButton.styleFrom(
        foregroundColor: const Color(0xFF2563EB),
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        minimumSize: Size.zero,
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      ),
      child: const Text('Done', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
    );
  }

  Widget _aliveEmptyPresentationsFrame(bool isDark) {
    if (!isDark) {
      return Container(
        width: double.infinity,
        padding: const EdgeInsets.all(24),
        decoration: NgmyCalmLight.tintCardDecoration(NgmyCalmLight.toneA, radius: 22),
        child: const Column(
          children: [
            NgmyCalmIconTile(accent: NgmyCalmLight.toneA, size: 56, icon: Icons.view_carousel_outlined),
            SizedBox(height: 14),
            Text('No presentations yet', style: TextStyle(fontWeight: FontWeight.w800, color: NgmyCalmLight.ink)),
            SizedBox(height: 6),
            Text(
              'Open Blank or Class Template to start — nothing is saved until you edit.',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 12, color: NgmyCalmLight.sub),
            ),
          ],
        ),
      );
    }
    return AnimatedBuilder(
      animation: _framePulse,
      builder: (context, _) {
        final t = Curves.easeInOut.transform(_framePulse.value);
        return ClipRRect(
          borderRadius: BorderRadius.circular(22),
          child: ngmyClipBackdrop(
              borderRadius: BorderRadius.zero,
              sigma: 14,
              child: Container(
              width: double.infinity,
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(22),
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: isDark
                      ? [
                          Colors.white.withValues(alpha: 0.10 + t * 0.04),
                          const Color(0xFF111827).withValues(alpha: 0.72),
                        ]
                      : [
                          Colors.white.withValues(alpha: 0.88),
                          const Color(0xFFECFEFF).withValues(alpha: 0.75),
                        ],
                ),
                border: Border.all(
                  color: const Color(0xFF67E8F9).withValues(alpha: 0.28 + t * 0.22),
                  width: 1.3,
                ),
              ),
              child: Column(
                children: [
                  Container(
                    width: 58,
                    height: 58,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      gradient: RadialGradient(
                        colors: [
                          const Color(0xFF67E8F9).withValues(alpha: 0.35 + t * 0.2),
                          const Color(0xFF6366F1).withValues(alpha: 0.18),
                          Colors.transparent,
                        ],
                      ),
                      border: Border.all(color: const Color(0xFF67E8F9).withValues(alpha: 0.45 + t * 0.2)),
                    ),
                    child: Icon(Icons.view_carousel_outlined, size: 28, color: isDark ? Colors.white70 : const Color(0xFF0F172A)),
                  ),
                  const SizedBox(height: 14),
                  Text(
                    'No presentations yet',
                    style: TextStyle(fontWeight: FontWeight.w800, color: isDark ? Colors.white : const Color(0xFF0F172A)),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'Open Blank or Class Template to start — nothing is saved until you edit.',
                    textAlign: TextAlign.center,
                    style: TextStyle(fontSize: 12, color: isDark ? Colors.white54 : const Color(0xFF64748B)),
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  /// The little details under a project name, in small frames side by side.
  Widget _deckInfoFrames(String info, {required Color accent, required bool isDark}) {
    final parts = info.split(' • ').map((p) => p.trim()).where((p) => p.isNotEmpty).toList();
    return Padding(
      padding: const EdgeInsets.only(top: 5),
      child: _alignedFrameRow(
        parts,
        accent: accent,
        isDark: isDark,
        iconFor: (p) => p.startsWith('Updated')
            ? Icons.schedule_rounded
            : RegExp(r'^\d+ slides?$').hasMatch(p)
                ? Icons.layers_rounded
                : Icons.description_outlined,
      ),
    );
  }

  /// Small framed tags in a single row. The row scales down to fit instead of
  /// wrapping, so a tag never ends up under another one.
  Widget _alignedFrameRow(
    List<String> labels, {
    required Color accent,
    required bool isDark,
    IconData Function(String label)? iconFor,
  }) {
    return FittedBox(
      fit: BoxFit.scaleDown,
      alignment: Alignment.centerLeft,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (var i = 0; i < labels.length; i++) ...[
            if (i > 0) const SizedBox(width: 5),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
              decoration: BoxDecoration(
                color: accent.withValues(alpha: isDark ? 0.14 : 0.10),
                borderRadius: BorderRadius.circular(6),
                border: Border.all(color: accent.withValues(alpha: isDark ? 0.55 : 0.45)),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (iconFor != null) ...[
                    Icon(iconFor(labels[i]), size: 10, color: isDark ? Colors.white70 : const Color(0xFF475569)),
                    const SizedBox(width: 3),
                  ],
                  Text(
                    labels[i],
                    maxLines: 1,
                    style: TextStyle(
                      fontSize: 9.5,
                      fontWeight: FontWeight.w800,
                      color: isDark ? Colors.white.withValues(alpha: 0.85) : const Color(0xFF334155),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ],
      ),
    );
  }

  Widget _deckTile(NgmySlideDeck deck, bool isDark, {int index = 0}) {
    final accent = deck.deckKind == 'hati_kuhowa'
        ? const [Color(0xFF2E4270), Color(0xFF12213D)]
        : deck.deckKind == 'hati_kuhoweya'
            ? const [Color(0xFF3E7A4F), Color(0xFF14532D)]
            : ngmyIsHatiKiapoUongoziDeck(deck.deckKind)
                ? const [Color(0xFFB8860B), Color(0xFF12213D)]
                : deck.isLockedTemplateDoc
                    ? const [Color(0xFFB8860B), Color(0xFF8B6914)]
                    : const [Color(0xFF22D3EE), Color(0xFF6366F1)];
    return AnimatedBuilder(
      animation: _framePulse,
      builder: (context, _) {
        final phase = ((_framePulse.value + index * 0.12) % 1.0);
        final t = Curves.easeInOut.transform(phase);
        return Container(
          margin: const EdgeInsets.only(bottom: 14),
          // Light mode: a wide soft shadow all round each project card.
          decoration: isDark ? null : BoxDecoration(borderRadius: BorderRadius.circular(20), boxShadow: NgmyCalmLight.shadow),
          child: ClipRRect(
            borderRadius: BorderRadius.circular(20),
            child: NgmyNoBackdrop(
              child: Material(
                color: Colors.transparent,
                child: InkWell(
                  onTap: () => _openDeck(deck),
                  child: Container(
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(20),
                      gradient: LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                        colors: isDark
                            ? [
                                Colors.white.withValues(alpha: 0.10 + t * 0.04),
                                const Color(0xFF111827).withValues(alpha: 0.78),
                              ]
                            : [Color.lerp(Colors.white, NgmyCalmLight.checkerTone(index, columns: 1), 0.10)!, Color.lerp(Colors.white, NgmyCalmLight.checkerTone(index, columns: 1), 0.24)!],
                      ),
                      border: Border.all(
                        color: !isDark ? NgmyCalmLight.framePalette(NgmyCalmLight.checkerTone(index, columns: 1), strong: true)[0].withValues(alpha: 0.75) : accent.first.withValues(alpha: 0.34 + t * 0.22),
                        width: !isDark ? NgmyCalmLight.brandEdgeWidth : 1.25,
                      ),
                    ),
                    child: ListTile(
                      contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                      leading: Container(
                        width: 52,
                        height: 36,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(10),
                          gradient: LinearGradient(colors: isDark ? accent : [NgmyCalmLight.framePalette(NgmyCalmLight.checkerTone(index, columns: 1), strong: true)[0], NgmyCalmLight.framePalette(NgmyCalmLight.checkerTone(index, columns: 1), strong: true)[1]]),
                        ),
                        child: Icon(
                          deck.isLockedTemplateDoc ? Icons.description_rounded : Icons.slideshow_rounded,
                          color: Colors.white,
                          size: 22,
                        ),
                      ),
                      title: Text(deck.name.toUpperCase(), style: TextStyle(fontWeight: FontWeight.w800, color: isDark ? Colors.white : const Color(0xFF0F172A))),
                      subtitle: _deckInfoFrames(
                        deck.deckKind == 'marriage_agreement'
                            ? 'Hati ya Kuhowesha • Updated ${_formatDate(deck.updatedAt)}'
                            : deck.deckKind == 'hati_kuhowa'
                                ? 'Hati ya Kuhowa • Updated ${_formatDate(deck.updatedAt)}'
                                : deck.deckKind == 'hati_kuhoweya'
                                    ? 'Hati ya Kuhoweya • Updated ${_formatDate(deck.updatedAt)}'
                                    : ngmyIsHatiKiapoUongoziDeck(deck.deckKind)
                                        ? 'Kiapo cha Uongozi • ${(deck.marriageState ?? '').trim().isEmpty ? 'Civic Registry' : deck.marriageState} • Updated ${_formatDate(deck.updatedAt)}'
                                        : '${deck.slides.length} slides • Updated ${_formatDate(deck.updatedAt)}',
                        accent: accent.first,
                        isDark: isDark,
                      ),
                      trailing: IconButton(
                        icon: Icon(Icons.more_horiz_rounded, color: isDark ? Colors.white54 : const Color(0xFF94A3B8)),
                        tooltip: 'Project options',
                        onPressed: () => _showDeckActionsSheet(deck, isDark),
                      ),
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

  Widget _buildEditor() {
    final deck = _activeDeck!;
    final slide = _currentSlide!;
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final compact = _isCompactLayout(context);
    final wide = !compact;
    final keyboardInset = MediaQuery.viewInsetsOf(context).bottom;
    final keyboardOpen = keyboardInset > 40;
    final editing = _isEditingText;
    final hideChrome = keyboardOpen || editing;

    return Scaffold(
      backgroundColor: isDark ? const Color(0xFF121212) : const Color(0xFFE8EEF6),
      // Avoid double-inset with MainScreen + iOS keyboard (caused the black void).
      resizeToAvoidBottomInset: false,
      body: SafeArea(
        bottom: false,
        child: Stack(
          children: [
            Column(
              children: [
                if (!editing && _activeDeck != null && _activeDeck!.adminShareEditOpen)
                  NgmyMarriageSessionTimerBar(
                    email: widget.userEmail,
                    isAdmin: false,
                    until: _activeDeck!.adminShareEditUntilAt,
                    onExpired: _onAdminShareEditExpired,
                  )
                else if (!editing &&
                    _activeDeck != null &&
                    !_isTransferredReadOnly() &&
                    NgmyStripePayments.marriageDocDeckKind(_activeDeck!.deckKind))
                  NgmyMarriageSessionTimerBar(
                    email: widget.userEmail,
                    isAdmin: widget.isAdmin,
                    onExpired: _onMarriageSessionExpired,
                  ),
                if (!editing) _editorTopBar(deck, isDark, compact: compact),
                if (!editing && _isTransferredReadOnly()) _transferredReadOnlyBanner(isDark),
                if (!hideChrome && !_isTransferredReadOnly()) _modernRibbon(isDark, compact: compact),
                if (!hideChrome && _isTransferredReadOnly()) _transferredReadOnlyRibbon(isDark),
                if (compact && _selectedElement() != null && !hideChrome && !_isTransferredReadOnly())
                  _mobileSelectionBar(isDark),
                Expanded(
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      if (wide && !hideChrome) SizedBox(width: 132, child: _slideStrip(isDark, vertical: true)),
                      Expanded(
                        child: Column(
                          children: [
                            if (compact && !hideChrome) SizedBox(height: 72, child: _slideStrip(isDark, vertical: false)),
                            Expanded(
                              child: Align(
                                alignment: Alignment.topCenter,
                                // The page is drawn on its own layer: the ticking timer and the menus above it no longer make
                                // the whole paper (its big picture and every field) redraw.
                                child: RepaintBoundary(child: _canvas(slide, isDark, tight: editing || keyboardOpen)),
                              ),
                            ),
                            if (_shouldShowNotesPanel(compact) && !keyboardOpen && !editing && !_isTransferredReadOnly())
                              _notesPanel(slide, isDark, compact: compact),
                          ],
                        ),
                      ),
                      if (wide && !_isTransferredReadOnly() && _shouldShowFormatPanel(compact)) SizedBox(width: 240, child: _formatPanel(isDark)),
                    ],
                  ),
                ),
                if (!keyboardOpen && !editing)
                  SizedBox(height: compact ? 72 : widget.bottomScrollPadding),
              ],
            ),
            if (editing && compact) _mobileTextEditOverlay(isDark),
          ],
        ),
      ),
    );
  }

  /// Full-width phone editor above the keyboard — no black dead space under the slide.
  Widget _mobileTextEditOverlay(bool isDark) {
    final el = _selectedElement();
    if (el == null || el.type != NgmySlideElementType.text) return const SizedBox.shrink();
    final c = _controllerFor(el);
    final node = _focusNodeFor(el);
    return Positioned.fill(
      child: Material(
        color: Colors.black.withValues(alpha: 0.55),
        child: Column(
          children: [
            SafeArea(
              bottom: false,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(12, 8, 12, 0),
                child: Row(
                  children: [
                    Text(
                      'Edit text',
                      style: TextStyle(color: Colors.white.withValues(alpha: 0.9), fontWeight: FontWeight.w900, fontSize: 15),
                    ),
                    const Spacer(),
                    TextButton(
                      onPressed: () {
                        _stopTextEditing();
                        setState(() {});
                      },
                      child: const Text('Done', style: TextStyle(fontWeight: FontWeight.w900, color: Color(0xFF60A5FA))),
                    ),
                  ],
                ),
              ),
            ),
            Expanded(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(12, 8, 12, 8),
                child: DecoratedBox(
                  decoration: BoxDecoration(
                    color: isDark ? const Color(0xFF111827) : Colors.white,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: const Color(0xFF2563EB).withValues(alpha: 0.45)),
                    boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.25), blurRadius: 20)],
                  ),
                  child: Padding(
                    padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
                    child: TextField(
                      controller: c,
                      focusNode: node,
                      autofocus: true,
                      maxLines: null,
                      expands: true,
                      textAlignVertical: TextAlignVertical.top,
                      keyboardType: TextInputType.multiline,
                      textInputAction: TextInputAction.newline,
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: el.fontWeight,
                        fontStyle: el.fontStyle,
                        decoration: el.decoration,
                        color: isDark ? Colors.white : const Color(0xFF0F172A),
                        // No custom line height: the phone's hidden copy of the text uses the font's own line height,
                        // so the lines match and holding the space bar moves the cursor to the right line and letter.
                      ),
                      cursorColor: const Color(0xFF2563EB),
                      // One cursor only: the round magnifier that followed the finger (with its own grey copy of the
                      // cursor) is off, and the cursor is a little thicker so it is easy to see and to drag.
                      magnifierConfiguration: TextMagnifierConfiguration.disabled,
                      cursorWidth: 2.6,
                      cursorRadius: const Radius.circular(2),
                      decoration: const InputDecoration(
                        border: InputBorder.none,
                        hintText: 'Type here…',
                        hintStyle: TextStyle(color: Color(0xFF94A3B8)),
                      ),
                      onChanged: (v) => _updateElementText(el.id, v),
                    ),
                  ),
                ),
              ),
            ),
            // Quick format strip sits just above the keyboard. The keyboard
            // itself is already accounted for by MainScreen's ancestor
            // Scaffold (resizeToAvoidBottomInset: true) shrinking the space
            // given to this whole editor — adding keyboardInset again here
            // double-reserved space and left an empty black gap above the
            // keyboard (the "black void" this screen's Scaffold comment
            // already warns about).
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 0, 12, 10),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(16),
                  color: isDark ? const Color(0xFF1E293B) : Colors.white,
                  border: Border.all(color: isDark ? const Color(0xFF334155) : const Color(0xFFE2E8F0)),
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: SingleChildScrollView(
                        scrollDirection: Axis.horizontal,
                        child: Row(
                          children: [
                            _selChip(Icons.format_bold, null, () {
                              _mutate(() => el.fontWeight = el.fontWeight == FontWeight.bold ? FontWeight.w500 : FontWeight.bold);
                            }, isDark),
                            _selChip(Icons.format_italic, null, () {
                              _mutate(() => el.fontStyle = el.fontStyle == FontStyle.italic ? FontStyle.normal : FontStyle.italic);
                            }, isDark),
                            _selChip(Icons.format_underlined_rounded, null, () {
                              _mutate(() => el.decoration = el.decoration == TextDecoration.underline ? TextDecoration.none : TextDecoration.underline);
                            }, isDark),
                            _selChip(Icons.format_list_bulleted_rounded, null, () {
                              _mutate(() => el.bulletList = !el.bulletList);
                            }, isDark),
                            _selChip(_alignIcon(el.align), null, () {
                              _mutate(() => el.align = _nextAlign(el.align));
                            }, isDark),
                            _selChip(Icons.text_increase_rounded, null, () => _mutate(() => el.fontSize = (el.fontSize + 2).clamp(10, 96)), isDark),
                            _selChip(Icons.text_decrease_rounded, null, () => _mutate(() => el.fontSize = (el.fontSize - 2).clamp(10, 96)), isDark),
                          ],
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      '${el.fontSize.toInt()} pt',
                      style: TextStyle(fontSize: 11, fontWeight: FontWeight.w800, color: isDark ? Colors.white54 : const Color(0xFF64748B)),
                    ),
                    const SizedBox(width: 4),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _mobileSelectionBar(bool isDark) {
    final el = _selectedElement();
    if (el == null) return const SizedBox.shrink();
    final isText = el.type == NgmySlideElementType.text;
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 0, 12, 8),
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(18),
        gradient: LinearGradient(
          colors: isDark
              ? [const Color(0xFF1E293B), const Color(0xFF0F172A)]
              : [Colors.white, const Color(0xFFF8FAFC)],
        ),
        border: Border.all(color: isDark ? const Color(0xFF334155) : const Color(0xFFE2E8F0)),
        boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.12), blurRadius: 16, offset: const Offset(0, 6))],
      ),
      child: Row(
        children: [
          if (isText)
            _selChip(Icons.edit_rounded, 'Edit', () => _startTextEditing(el.id), isDark, accent: true),
          if (el.type == NgmySlideElementType.image)
            _selChip(Icons.radio_button_checked_rounded, 'Shape & ring', () => unawaited(_openLogoLookSheet()), isDark, accent: true),
          _selChip(Icons.tune_rounded, 'Format', () {
            if (_isCompactLayout(context)) {
              unawaited(_openMobileFormatSheet());
            } else {
              setState(() => _showDesktopFormat = true);
            }
          }, isDark),
          if (isText) ...[
            _selChip(Icons.format_bold, null, () {
              _mutate(() => el.fontWeight = el.fontWeight == FontWeight.bold ? FontWeight.w500 : FontWeight.bold);
            }, isDark),
            _selChip(Icons.text_increase_rounded, null, () => _mutate(() => el.fontSize = (el.fontSize + 2).clamp(10, 96)), isDark),
            _selChip(Icons.text_decrease_rounded, null, () => _mutate(() => el.fontSize = (el.fontSize - 2).clamp(10, 96)), isDark),
          ],
          const Spacer(),
          _selChip(Icons.delete_outline_rounded, null, _deleteSelected, isDark, danger: true),
          _selChip(Icons.check_rounded, 'Done', () => _selectElement(null), isDark),
        ],
      ),
    );
  }

  IconData _alignIcon(TextAlign align) {
    switch (align) {
      case TextAlign.center:
        return Icons.format_align_center_rounded;
      case TextAlign.right:
      case TextAlign.end:
        return Icons.format_align_right_rounded;
      default:
        return Icons.format_align_left_rounded;
    }
  }

  TextAlign _nextAlign(TextAlign align) {
    switch (align) {
      case TextAlign.left:
      case TextAlign.start:
        return TextAlign.center;
      case TextAlign.center:
        return TextAlign.right;
      default:
        return TextAlign.left;
    }
  }

  Widget _selChip(IconData icon, String? label, VoidCallback onTap, bool isDark, {bool accent = false, bool danger = false}) {
    final fg = danger
        ? const Color(0xFFEF4444)
        : accent
            ? Colors.white
            : (isDark ? Colors.white70 : const Color(0xFF334155));
    return Padding(
      padding: const EdgeInsets.only(right: 4),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          // Icon buttons never need keyboard focus themselves — without this,
          // tapping one steals focus from the text field being edited and
          // dismisses the on-screen keyboard.
          canRequestFocus: false,
          borderRadius: BorderRadius.circular(12),
          child: Ink(
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
              gradient: accent
                  ? const LinearGradient(colors: [Color(0xFF2563EB), Color(0xFF7C3AED)])
                  : null,
              color: accent ? null : (isDark ? Colors.white.withValues(alpha: 0.06) : const Color(0xFFF1F5F9)),
            ),
            child: Padding(
              padding: EdgeInsets.symmetric(horizontal: label == null ? 10 : 12, vertical: 8),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(icon, size: 16, color: fg),
                  if (label != null) ...[
                    const SizedBox(width: 5),
                    Text(label, style: TextStyle(fontSize: 12, fontWeight: FontWeight.w800, color: fg)),
                  ],
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _editorTopBar(NgmySlideDeck deck, bool isDark, {required bool compact}) {
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 8, 10, 6),
      padding: const EdgeInsets.fromLTRB(6, 6, 8, 6),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: isDark
              ? [const Color(0xFF1E293B), const Color(0xFF0F172A)]
              : [Colors.white, const Color(0xFFF0F9FF)],
        ),
        border: Border.all(color: isDark ? const Color(0xFF334155) : const Color(0xFFDBEAFE), width: 1.2),
        boxShadow: [
          BoxShadow(color: const Color(0xFF2563EB).withValues(alpha: isDark ? 0.18 : 0.10), blurRadius: 18, offset: const Offset(0, 6)),
        ],
      ),
      child: Row(
        children: [
          _topIconBtn(Icons.arrow_back_ios_new_rounded, 'Back', _closeEditor, isDark),
          const SizedBox(width: 4),
          Expanded(
            // The title and the slide count sit on one line, on the same baseline.
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.baseline,
              textBaseline: TextBaseline.alphabetic,
              children: [
                Flexible(
                  child: Text(
                    deck.name,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontWeight: FontWeight.w900,
                      fontSize: compact ? 14 : 15,
                      letterSpacing: -0.2,
                      color: isDark ? Colors.white : const Color(0xFF0F172A),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                Text(
                  '${_slideIndex + 1} of ${deck.slides.length}',
                  maxLines: 1,
                  style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: isDark ? Colors.white38 : const Color(0xFF64748B)),
                ),
              ],
            ),
          ),
          if (!_isTransferredReadOnly()) ...[
            _topIconBtn(Icons.undo_rounded, 'Undo', _undo.isEmpty ? null : _undoAction, isDark),
            _topIconBtn(Icons.redo_rounded, 'Redo', _redo.isEmpty ? null : _redoAction, isDark),
          ],
          _topIconBtn(Icons.picture_as_pdf_outlined, 'PDF', () => unawaited(_downloadPdf()), isDark),
          // A document (Hati, marriage papers) downloads as its proper PDF page; a presentation downloads as a video.
          if (deck.isLockedTemplateDoc)
            _topIconBtn(Icons.download_rounded, 'Download', () => unawaited(_downloadPdf()), isDark)
          else
            _topIconBtn(Icons.download_rounded, 'Download as video', () => unawaited(_downloadVideo()), isDark),
          if (!_isTransferredReadOnly() || ngmyHatiPaperIdOfDeck(deck) != null)
          PopupMenuButton<String>(
            tooltip: 'More',
            padding: EdgeInsets.zero,
            icon: Icon(Icons.more_horiz_rounded, color: isDark ? Colors.white70 : const Color(0xFF475569)),
            offset: const Offset(0, 44),
            elevation: 14,
            color: isDark ? const Color(0xFF111827) : Colors.white,
            surfaceTintColor: Colors.transparent,
            shadowColor: Colors.black.withValues(alpha: 0.35),
            constraints: const BoxConstraints(minWidth: 264, maxWidth: 300),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(20),
              side: BorderSide(color: isDark ? const Color(0xFF263042) : const Color(0xFFE2E8F0)),
            ),
            onSelected: (v) async {
              switch (v) {
                case 'couple':
                  final page = _currentSlide;
                  if (page == null) return;
                  await ngmyHatiOpenCouplePicture(context, deck, page, (change) => _mutate(change));
                case 'pin':
                  final id = ngmyHatiPaperIdOfDeck(deck);
                  if (id == null) return;
                  final r = await ngmyHatiTogglePin(id);
                  if (!mounted) return;
                  final paper = ngmyHatiKuhowaTemplateById(id)?.name ?? 'This paper';
                  ScaffoldMessenger.of(context).showSnackBar(SnackBar(
                    content: Text(switch (r) {
                      NgmyHatiPinResult.pinned => '$paper is pinned: it comes first when you pick a paper.',
                      NgmyHatiPinResult.unpinned => '$paper is unpinned.',
                      NgmyHatiPinResult.full => 'You can pin up to $kNgmyHatiMaxPins papers. Unpin one first (open it, tap ⋯, then Unpin).',
                    }),
                  ));
                case 'share':
                  await _shareOutline();
                case 'timer':
                  final d = _activeDeck;
                  if (d == null) return;
                  final picked = await showModalBottomSheet<int>(
                    context: context,
                    backgroundColor: const Color(0xFF111827),
                    builder: (ctx) => SafeArea(
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Padding(padding: EdgeInsets.all(12), child: Text('Seconds per slide', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w800))),
                          for (final s in [3, 5, 8, 10, 15, 20, 30, 60])
                            ListTile(
                              title: Text('$s seconds', style: const TextStyle(color: Colors.white)),
                              trailing: d.autoAdvanceSeconds == s ? const Icon(Icons.check_rounded, color: Color(0xFF2563EB)) : null,
                              onTap: () => Navigator.pop(ctx, s),
                            ),
                        ],
                      ),
                    ),
                  );
                  if (picked != null) _mutate(() => d.autoAdvanceSeconds = picked);
                case 'motion':
                  final d = _activeDeck;
                  if (d == null) return;
                  _mutate(() => d.cinematic = !d.cinematic);
                  ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(d.cinematic ? 'Video motion on — press Play to watch it like a video.' : 'Video motion off.')));
                case 'loop':
                  final d = _activeDeck;
                  if (d == null) return;
                  _mutate(() => d.loop = !d.loop);
                  ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(d.loop ? 'Non-stop on — the show starts over after the last slide.' : 'Non-stop off — the show stops on the last slide.')));
                case 'finale':
                  final d = _activeDeck;
                  if (d == null) return;
                  final picked = await showNgmyFinaleGallery(
                    context,
                    NgmyFinaleChoice(style: d.finaleStyle ?? '', title: d.finaleTitle ?? 'NGMY', subtitle: d.finaleSubtitle ?? '', logo: d.finaleLogo ?? ''),
                  );
                  if (picked == null || !mounted) return;
                  _mutate(() {
                    d.finaleStyle = picked.none ? null : picked.style;
                    d.finaleTitle = picked.title;
                    d.finaleSubtitle = picked.subtitle;
                    d.finaleLogo = picked.logo.isEmpty ? null : picked.logo;
                  });
                  ScaffoldMessenger.of(context).showSnackBar(SnackBar(
                      content: Text(picked.none ? 'No ending celebration.' : '${ngmyFinaleStyle(picked.style)?.name} will play after your last slide.')));
              }
            },
            itemBuilder: (_) {
              final paperId = ngmyHatiPaperIdOfDeck(deck);
              final pinned = paperId != null && ngmyHatiIsPinned(paperId);
              final canEdit = !_isTransferredReadOnly();
              return [
                PopupMenuItem<String>(
                  enabled: false,
                  height: 34,
                  child: Text('MORE', style: TextStyle(fontSize: 11, letterSpacing: 1.4, fontWeight: FontWeight.w900, color: isDark ? Colors.white38 : const Color(0xFF94A3B8))),
                ),
                if (canEdit) ...[
                  _moreItem('share', Icons.ios_share_rounded, const Color(0xFF2563EB), 'Share text outline', 'Send the words of every slide', isDark),
                  _moreItem('timer', Icons.timer_outlined, const Color(0xFF0EA5E9), 'Timer', '${_activeDeck?.autoAdvanceSeconds ?? 5} seconds a slide', isDark),
                  _moreItem('motion', Icons.movie_filter_outlined, const Color(0xFF8B5CF6), 'Video motion', (_activeDeck?.cinematic ?? false) ? 'On' : 'Off', isDark),
                  _moreItem('loop', Icons.all_inclusive_rounded, const Color(0xFF10B981), 'Non-stop loop', (_activeDeck?.loop ?? false) ? 'On' : 'Off', isDark),
                  _moreItem('finale', Icons.celebration_outlined, const Color(0xFFF59E0B), 'Ending celebration', ngmyFinaleStyle(_activeDeck?.finaleStyle)?.name ?? 'None', isDark),
                ],
                // The owner's own designs: the AI paints the couple at the top with the family's own faces.
                if (canEdit && ngmyHatiHasCouplePicture(deck))
                  _moreItem('couple', Icons.face_retouching_natural_rounded, const Color(0xFFF2C14E), ngmyHatiHasParentsPicture(deck) ? 'Couple and parents (AI)' : 'Couple picture (AI)', 'Put your own faces in the picture', isDark),
                // Last: pin this paper so it comes first in the paper picker (up to four), or unpin it.
                if (paperId != null) ...[
                  const PopupMenuDivider(height: 10),
                  _moreItem(
                    'pin',
                    pinned ? Icons.push_pin : Icons.push_pin_outlined,
                    const Color(0xFFDB2777),
                    pinned ? 'Unpin this paper' : 'Pin this paper',
                    pinned ? 'Stop showing it first' : 'Show it first when you pick a paper',
                    isDark,
                  ),
                ],
              ];
            },
          ),
          const SizedBox(width: 4),
          Material(
            color: Colors.transparent,
            child: InkWell(
              onTap: _startSlideshow,
              borderRadius: BorderRadius.circular(14),
              child: Ink(
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(14),
                  gradient: const LinearGradient(colors: [Color(0xFF2563EB), Color(0xFF7C3AED)]),
                ),
                child: const Padding(
                  padding: EdgeInsets.symmetric(horizontal: 12, vertical: 9),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(Icons.play_arrow_rounded, color: Colors.white, size: 20),
                      SizedBox(width: 2),
                      Text('Play', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 12)),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _transferredReadOnlyBanner(bool isDark) {
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 0, 10, 8),
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: isDark ? const Color(0xFF1E3A5F) : const Color(0xFFEFF6FF),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0xFF2563EB).withValues(alpha: 0.35)),
      ),
      child: Row(
        children: [
          const Icon(Icons.lock_rounded, size: 16, color: Color(0xFF2563EB)),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              'Received copy — view, print, or download only. Editing is turned off.',
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w700,
                color: isDark ? Colors.white : const Color(0xFF1E3A5F),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _transferredReadOnlyRibbon(bool isDark) {
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 0, 10, 8),
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 10),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(18),
        color: isDark ? const Color(0xFF111827).withValues(alpha: 0.92) : Colors.white.withValues(alpha: 0.96),
        border: Border.all(color: isDark ? const Color(0xFF1F2937) : const Color(0xFFE2E8F0)),
      ),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          children: [
            _ribbonBtn(Icons.print_rounded, 'Print', () {
              final deck = _activeDeck;
              if (deck != null) unawaited(ngmySlidesOpenPrintPreview(context, deck));
            }, isDark),
            _ribbonBtn(Icons.picture_as_pdf_outlined, 'Download PDF', () => unawaited(_downloadPdf()), isDark),
            _ribbonBtn(Icons.slideshow_rounded, 'Present', _startSlideshow, isDark),
          ],
        ),
      ),
    );
  }

  /// One choice in the ⋯ menu: a coloured icon, the name, and what it is set to now underneath.
  PopupMenuItem<String> _moreItem(String value, IconData icon, Color tint, String title, String sub, bool isDark) {
    return PopupMenuItem<String>(
      value: value,
      height: 56,
      padding: const EdgeInsets.symmetric(horizontal: 12),
      child: Row(
        children: [
          Container(
            width: 36,
            height: 36,
            decoration: BoxDecoration(color: tint.withValues(alpha: isDark ? 0.18 : 0.12), borderRadius: BorderRadius.circular(11)),
            child: Icon(icon, size: 19, color: tint),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w800, color: isDark ? Colors.white : const Color(0xFF0F172A))),
                const SizedBox(height: 1),
                Text(sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w600, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _topIconBtn(IconData icon, String tip, VoidCallback? onTap, bool isDark) {
    return IconButton(
      tooltip: tip,
      onPressed: onTap,
      visualDensity: VisualDensity.compact,
      icon: Icon(icon, size: 20, color: onTap == null ? (isDark ? Colors.white24 : Colors.black26) : (isDark ? Colors.white70 : const Color(0xFF334155))),
    );
  }

  Widget _modernRibbon(bool isDark, {required bool compact}) {
    final tabs = ['Home', 'Insert', 'School', 'Tools', 'Design', 'Transitions', 'View'];
    // The AI-only buttons (green mic, ending, ring & frame, text edit) show only for a presentation the AI wrote.
    final aiMade = _activeDeck?.aiMade ?? false;
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 0, 10, 8),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(18),
        color: isDark ? const Color(0xFF111827).withValues(alpha: 0.92) : Colors.white.withValues(alpha: 0.96),
        border: Border.all(color: isDark ? const Color(0xFF1F2937) : const Color(0xFFE2E8F0)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.fromLTRB(8, 8, 8, 4),
            child: Row(
              children: tabs.map<Widget>((t) {
                final sel = _ribbonTab == t;
                return Padding(
                  padding: const EdgeInsets.only(right: 6),
                  child: GestureDetector(
                    onTap: () => setState(() => _ribbonTab = t),
                    child: AnimatedContainer(
                      duration: const Duration(milliseconds: 180),
                      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(999),
                        gradient: sel
                            ? const LinearGradient(colors: [Color(0xFF2563EB), Color(0xFF6366F1)])
                            : null,
                        color: sel ? null : (isDark ? Colors.white.withValues(alpha: 0.05) : const Color(0xFFF1F5F9)),
                      ),
                      child: Text(
                        t,
                        style: TextStyle(
                          fontWeight: FontWeight.w800,
                          fontSize: 12,
                          color: sel ? Colors.white : (isDark ? Colors.white60 : const Color(0xFF475569)),
                        ),
                      ),
                    ),
                  ),
                );
              }).toList()
                // Little mic next to View: describe it, AI creates the slides.
                ..add(
                  Padding(
                  padding: const EdgeInsets.only(left: 2),
                  child: Builder(builder: (context) {
                    // Purple: type a description, AI creates the slides.
                    // Green (after that): type what to change or add.
                    final ai = _activeDeck?.aiMade ?? false;
                    final colors = ai ? const [Color(0xFF22C55E), Color(0xFF15803D)] : const [Color(0xFF8B5CF6), Color(0xFFDB2777)];
                    return Tooltip(
                      message: ai ? 'Tell the AI what to change or add' : 'Type it — AI creates the slides',
                      child: GestureDetector(
                        onTap: ai ? _editWithAi : _createWithAi,
                        child: Container(
                          width: 34,
                          height: 34,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            gradient: LinearGradient(colors: colors),
                            boxShadow: [BoxShadow(color: colors.first.withValues(alpha: 0.45), blurRadius: 10)],
                          ),
                          child: const Icon(Icons.mic_rounded, color: Colors.white, size: 18),
                        ),
                      ),
                    );
                  }),
                  ),
                )
                // AI decks only, right after the mic: ending celebration, logo ring & frame, edit this slide's text.
                ..addAll(aiMade
                    ? <Widget>[
                        Padding(
                          padding: const EdgeInsets.only(left: 6),
                          child: _ribbonIconButton(Icons.celebration_rounded, 'Ending celebration', _openEndingPicker, isDark),
                        ),
                        Padding(
                          padding: const EdgeInsets.only(left: 6),
                          child: _ribbonIconButton(Icons.radio_button_checked_rounded, 'Logo ring & frame', _openLogoLookSheet, isDark),
                        ),
                      ]
                    : const <Widget>[])
                // Between Book and the text editor (AI decks only): look and feel, then edit this slide's text.
                ..addAll(aiMade
                    ? <Widget>[
                        Padding(
                          padding: const EdgeInsets.only(left: 6),
                          child: _ribbonIconButton(Icons.palette_rounded, 'Look and feel', _openLookAndFeel, isDark),
                        ),
                        Padding(
                          padding: const EdgeInsets.only(left: 6),
                          child: _ribbonIconButton(Icons.edit_note_rounded, 'Edit this slide\'s text', _openSlideTextSheet, isDark),
                        ),
                      ]
                    : const <Widget>[])
                // Book: write (yourself or with AI) and print a fold-and-staple book.
                ..add(
                  Padding(
                    padding: const EdgeInsets.only(left: 6),
                    child: Tooltip(
                      message: 'Books — write and print a fold & staple book',
                      child: GestureDetector(
                        onTap: () => showNgmyBookStudio(context, userEmail: widget.userEmail),
                        child: Container(
                          height: 34,
                          padding: const EdgeInsets.symmetric(horizontal: 12),
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(999),
                            gradient: const LinearGradient(colors: [Color(0xFF8B4513), Color(0xFFB45309)]),
                            boxShadow: [BoxShadow(color: const Color(0xFF8B4513).withValues(alpha: 0.4), blurRadius: 10)],
                          ),
                          child: const Row(mainAxisSize: MainAxisSize.min, children: [
                            Icon(Icons.menu_book_rounded, color: Colors.white, size: 16),
                            SizedBox(width: 5),
                            Text('Book', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 12)),
                          ]),
                        ),
                      ),
                    ),
                  ),
                )
            ),
          ),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: EdgeInsets.fromLTRB(8, 2, 8, compact ? 8 : 10),
            child: _ribbonTools(isDark),
          ),
        ],
      ),
    );
  }

  Widget _ribbonTools(bool isDark) {
    switch (_ribbonTab) {
      case 'School':
        return Row(
          children: [
            for (final (label, layout) in ngmySlidesSchoolLayouts)
              _ribbonBtn(
                _schoolLayoutIcon(layout),
                label,
                () => _addSchoolSlide(layout),
                isDark,
                isPro: NgmySlidesPayments.isPaidSchoolLayout(layout),
              ),
            _ribbonBtn(Icons.notes_rounded, 'Notes Slide', () => _addSchoolSlide(NgmySlideLayout.titleContent), isDark),
            _ribbonBtn(Icons.quiz_rounded, 'Quiz', () => _addSchoolSlide(NgmySlideLayout.quiz), isDark, isPro: true),
            _ribbonBtn(Icons.assignment_rounded, 'Worksheet', () => _addSchoolSlide(NgmySlideLayout.worksheet), isDark, isPro: true),
            _ribbonBtn(Icons.style_rounded, 'Flashcard', () => _addSchoolSlide(NgmySlideLayout.flashcard), isDark, isPro: true),
            _ribbonBtn(Icons.science_rounded, 'Lab Report', () => _applyDocTool('lab_report'), isDark, isPro: true),
            _ribbonBtn(Icons.fact_check_rounded, 'Rubric', () => _applyDocTool('rubric'), isDark, isPro: true),
            _ribbonBtn(Icons.groups_rounded, 'Minutes', () => _applyDocTool('minutes'), isDark, isPro: true),
            _ribbonBtn(Icons.menu_book_rounded, 'Syllabus', () => _applyDocTool('agenda'), isDark, isPro: true),
            _ribbonBtn(Icons.timeline_rounded, 'Timeline', () => _applyDocTool('timeline'), isDark, isPro: true),
          ],
        );
      case 'Tools':
        return Row(
          children: [
            for (final tool in ngmySlidesDocumentTools)
              _ribbonBtn(
                tool.icon,
                tool.label,
                () => _applyDocTool(tool.id),
                isDark,
                isPro: NgmySlidesPayments.isPaidDocTool(tool.id),
              ),
          ],
        );
      case 'Insert':
        return Row(
          children: [
            _ribbonBtn(Icons.title_rounded, 'Text Box', _addTextBox, isDark),
            _ribbonBtn(Icons.image_rounded, 'Picture', () => unawaited(_addImage()), isDark),
            _ribbonBtn(Icons.phone_iphone_rounded, 'Bio link', () => unawaited(_addBioLink()), isDark),
            _ribbonBtn(Icons.table_chart_rounded, 'Table', () => _applyDocTool('table'), isDark),
            _ribbonBtn(Icons.sticky_note_2_rounded, 'Sticky', () => _applyDocTool('sticky'), isDark),
            _ribbonBtn(Icons.horizontal_rule_rounded, 'Divider', () => _applyDocTool('divider'), isDark),
            _ribbonBtn(Icons.view_agenda_rounded, 'Header', () => _applyDocTool('header_bar'), isDark),
            _ribbonBtn(Icons.crop_square_rounded, 'Rectangle', () => _addShape(NgmySlideShapeKind.rectangle), isDark, isPro: true),
            _ribbonBtn(Icons.circle_outlined, 'Circle', () => _addShape(NgmySlideShapeKind.circle), isDark, isPro: true),
            _ribbonBtn(Icons.change_history_rounded, 'Triangle', () => _addShape(NgmySlideShapeKind.triangle), isDark, isPro: true),
            _ribbonBtn(Icons.arrow_forward_rounded, 'Arrow', () => _addShape(NgmySlideShapeKind.arrow), isDark, isPro: true),
            _ribbonBtn(Icons.crop_landscape_rounded, 'Parallelogram', () => _addShape(NgmySlideShapeKind.parallelogram), isDark, isPro: true),
            _ribbonBtn(Icons.hexagon_outlined, 'Hexagon', () => _addShape(NgmySlideShapeKind.hexagon), isDark, isPro: true),
            _ribbonBtn(Icons.horizontal_rule_rounded, 'Line', () => _addShape(NgmySlideShapeKind.line), isDark, isPro: true),
            _ribbonBtn(Icons.picture_as_pdf_outlined, 'PDF', () => unawaited(_addPdf()), isDark, isPro: true),
            _ribbonBtn(Icons.draw_outlined, 'Signature', () => unawaited(_addSignature()), isDark, isPro: true),
            _ribbonBtn(Icons.format_quote_rounded, 'Quote', () => _applyDocTool('quote'), isDark),
            _ribbonBtn(Icons.add_box_outlined, 'New Slide', () => _addSlide(), isDark),
          ],
        );
      case 'Design':
        final screenW = MediaQuery.sizeOf(context).width - 20;
        return SizedBox(
          width: screenW,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Row(
                children: [
                  _aspectChip('Wide 16:9', NgmySlideAspectRatio.landscape169, isDark),
                  _aspectChip('Short 9:16', NgmySlideAspectRatio.portrait916, isDark),
                  Padding(
                    padding: const EdgeInsets.only(right: 6),
                    child: ActionChip(
                      avatar: const Icon(Icons.format_quote_rounded, size: 14),
                      label: const Text('Quotes', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700)),
                      onPressed: () => unawaited(_openQuoteMaker()),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.only(right: 6),
                    child: ActionChip(
                      key: const ValueKey('design_fold_cut'),
                      avatar: const Icon(Icons.content_cut_rounded, size: 14),
                      label: const Text('Fold & Cut', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700)),
                      onPressed: () => unawaited(_openPaperCrafts()),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  _colorScopeChip('This slide', !_colorApplyAllSlides, isDark, () => setState(() => _colorApplyAllSlides = false)),
                  const SizedBox(width: 6),
                  _colorScopeChip(
                    'All slides',
                    _colorApplyAllSlides,
                    isDark,
                    () async {
                      if (!await _ensureSlidesPro()) return;
                      if (!mounted) return;
                      setState(() => _colorApplyAllSlides = true);
                    },
                    isPro: true,
                  ),
                ],
              ),
              const SizedBox(height: 6),
              Text(
                _colorTargetHint(),
                style: TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: isDark ? Colors.white38 : const Color(0xFF94A3B8)),
              ),
              const SizedBox(height: 8),
              Text('COLORS', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: isDark ? Colors.white54 : const Color(0xFF64748B), letterSpacing: 1)),
              const SizedBox(height: 4),
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: NgmySlidesTemplates.themes.map((t) {
                    final selected = _activeDeck?.themeId == t.id && _selectedElement() == null && !_colorApplyAllSlides;
                    return Padding(
                      padding: const EdgeInsets.only(right: 6),
                      child: GestureDetector(
                        onTap: () => unawaited(_applyThemeColor(t)),
                        child: Tooltip(
                          message: NgmySlidesPayments.isPaidThemeId(t.id) ? '${t.label} (Pro)' : t.label,
                          child: Stack(
                            clipBehavior: Clip.none,
                            children: [
                              Container(
                                width: 26,
                                height: 26,
                                decoration: BoxDecoration(
                                  shape: BoxShape.circle,
                                  gradient: LinearGradient(colors: [t.slideBg, t.slideBgEnd ?? t.accent]),
                                  border: Border.all(color: selected ? t.accent : Colors.white24, width: selected ? 2.5 : 1),
                                ),
                              ),
                              if (NgmySlidesPayments.isPaidThemeId(t.id))
                                Positioned(
                                  right: -2,
                                  top: -2,
                                  child: Container(
                                    width: 12,
                                    height: 12,
                                    decoration: const BoxDecoration(color: Color(0xFF1D4ED8), shape: BoxShape.circle),
                                    child: const Icon(Icons.lock_rounded, size: 8, color: Colors.white),
                                  ),
                                ),
                            ],
                          ),
                        ),
                      ),
                    );
                  }).toList(),
                ),
              ),
              const SizedBox(height: 8),
              Text('TEXT COLORS', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: isDark ? Colors.white54 : const Color(0xFF64748B), letterSpacing: 1)),
              const SizedBox(height: 4),
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: [
                    for (final c in const [
                      0xFF0F172A, 0xFF334155, 0xFF2563EB, 0xFF059669, 0xFFDC2626,
                      0xFF7C3AED, 0xFFEA580C, 0xFF0891B2, 0xFFFFFFFF, 0xFFFBBF24,
                    ])
                      Padding(
                        padding: const EdgeInsets.only(right: 6),
                        child: GestureDetector(
                          onTap: () => unawaited(_applyTextColor(c)),
                          child: Container(
                            width: 24,
                            height: 24,
                            decoration: BoxDecoration(
                              color: Color(c),
                              shape: BoxShape.circle,
                              border: Border.all(color: c == 0xFFFFFFFF ? Colors.black26 : Colors.white24, width: 1.5),
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'SLIDE DESIGNS · first 5 free',
                style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: isDark ? Colors.white54 : const Color(0xFF64748B), letterSpacing: 1),
              ),
              const SizedBox(height: 4),
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: ngmySlideDesignTemplates.map((d) {
                    final isProDesign = NgmySlidesPayments.isPaidDesign(d);
                    return Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: GestureDetector(
                        onTap: () async {
                          final slide = _currentSlide;
                          if (slide == null) return;
                          if ((isProDesign || _colorApplyAllSlides) && !await _ensureSlidesPro()) return;
                          if (!mounted) return;
                          _mutate(() => ngmyApplySlideDesignToCurrent(slide, d.id));
                        },
                        child: Column(
                          children: [
                            Stack(
                              children: [
                                ClipRRect(
                                  borderRadius: BorderRadius.circular(8),
                                  child: Container(
                                    width: 72,
                                    height: 44,
                                    decoration: BoxDecoration(
                                      border: Border.all(
                                        color: _currentSlide?.slideDesignId == d.id ? const Color(0xFF2563EB) : Colors.white24,
                                        width: _currentSlide?.slideDesignId == d.id ? 2.5 : 1,
                                      ),
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                    child: ClipRRect(
                                      borderRadius: BorderRadius.circular(7),
                                      child: ngmyMiniSlidePreview(ngmySlideDesignPreview(d.id)),
                                    ),
                                  ),
                                ),
                                if (isProDesign)
                                  Positioned(
                                    right: 2,
                                    top: 2,
                                    child: Container(
                                      width: 14,
                                      height: 14,
                                      decoration: const BoxDecoration(
                                        color: Color(0xFF1D4ED8),
                                        shape: BoxShape.circle,
                                      ),
                                      child: const Icon(Icons.lock_rounded, size: 9, color: Colors.white),
                                    ),
                                  ),
                              ],
                            ),
                            const SizedBox(height: 3),
                            Text(d.label, style: TextStyle(fontSize: 9, fontWeight: FontWeight.w700, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
                          ],
                        ),
                      ),
                    );
                  }).toList(),
                ),
              ),
              const SizedBox(height: 6),
              _layoutMenu(isDark),
            ],
          ),
        );
      case 'Transitions':
        final el = _selectedElement();
        final screenW = MediaQuery.sizeOf(context).width - 20;
        Future<void> applyTransition(NgmySlideTransition tr, VoidCallback apply) async {
          if (NgmySlidesPayments.isPaidTransition(tr) && !await _ensureSlidesPro()) return;
          if (!mounted) return;
          apply();
        }
        Widget transitionRow(List<NgmySlideTransition> transitions, NgmySlideTransition? selected, void Function(NgmySlideTransition) onTap, Color accent) {
          return SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: transitions.map((tr) {
                final isPro = NgmySlidesPayments.isPaidTransition(tr);
                return _transitionChip(
                  tr,
                  selected == tr,
                  accent,
                  isDark,
                  () => onTap(tr),
                  isPro: isPro,
                );
              }).toList(),
            ),
          );
        }
        return SizedBox(
          width: screenW,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              if (el != null) ...[
                Text('ELEMENT ANIMATION', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: isDark ? Colors.white54 : const Color(0xFF64748B), letterSpacing: 1)),
                const SizedBox(height: 4),
                transitionRow(
                  NgmySlideTransition.values,
                  el.textTransition,
                  (tr) => unawaited(applyTransition(
                    tr,
                    () => showNgmyTextTransitionPreview(context, transition: tr, onApply: () => _mutate(() => el.textTransition = tr)),
                  )),
                  const Color(0xFF059669),
                ),
                const SizedBox(height: 8),
                Text('SLIDE TRANSITION', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: isDark ? Colors.white54 : const Color(0xFF64748B), letterSpacing: 1)),
                const SizedBox(height: 4),
              ],
              transitionRow(
                NgmySlideTransition.values,
                _currentSlide?.transition,
                (tr) => unawaited(applyTransition(
                  tr,
                  () => showNgmyTransitionPreview(context, transition: tr, onApply: () => _mutate(() => _currentSlide!.transition = tr)),
                )),
                const Color(0xFF2563EB),
              ),
            ],
          ),
        );
      case 'View':
        return Row(
          children: [
            _ribbonBtn(Icons.notes_rounded, _showNotes ? 'Hide Notes' : 'Show Notes', () => setState(() => _showNotes = !_showNotes), isDark),
            _ribbonBtn(Icons.print_rounded, 'Print deck', () {
              final deck = _activeDeck;
              if (deck != null) unawaited(ngmySlidesOpenPrintPreview(context, deck));
            }, isDark),
            _ribbonBtn(
              Icons.file_download_outlined,
              'Export JSON',
              () => unawaited(_exportJson()),
              isDark,
              isPro: true,
            ),
            _ribbonBtn(Icons.content_copy_rounded, 'Duplicate Slide', _duplicateSlide, isDark),
            _ribbonBtn(Icons.delete_outline_rounded, 'Delete Slide', _deleteSlide, isDark),
            _slideDurationStepper(isDark),
          ],
        );
      case 'Home':
      default:
        final el = _selectedElement();
        return Row(
          children: [
            _ribbonBtn(Icons.add_box_outlined, 'New Slide', () => _addSlide(), isDark),
            _ribbonBtn(Icons.content_copy_rounded, 'Duplicate', _duplicateSlide, isDark),
            _ribbonBtn(Icons.delete_outline_rounded, 'Delete Slide', _deleteSlide, isDark),
            _ribbonBtn(Icons.slideshow_rounded, 'Present', _startSlideshow, isDark),
            _ribbonBtn(Icons.text_fields_rounded, 'Text Box', _addTextBox, isDark),
            _ribbonBtn(Icons.open_in_full_rounded, 'Fit Text', () {
              final el = _selectedElement();
              if (el != null && el.type == NgmySlideElementType.text) {
                _mutate(() {
                  el.h = (el.h * 1.25).clamp(0.08, 1.8);
                  el.w = (el.w * 1.1).clamp(0.08, 1.8);
                });
              }
            }, isDark),
            _ribbonBtn(Icons.picture_as_pdf_outlined, 'Download PDF', () => unawaited(_downloadPdf()), isDark),
            if (_activeDeck != null && ngmyHatiIsTransferableDeck(_activeDeck!))
              _ribbonBtn(
                Icons.swap_horiz_rounded,
                'Transfer',
                () => unawaited(_transferHatiToPartner(_activeDeck!, fromEditor: true)),
                isDark,
              ),
            if (el != null) ...[
              const SizedBox(width: 8),
              _ribbonBtn(Icons.format_bold, 'Bold', () {
                _mutate(() => el.fontWeight = el.fontWeight == FontWeight.bold ? FontWeight.w500 : FontWeight.bold);
              }, isDark),
              _ribbonBtn(Icons.format_italic, 'Italic', () {
                _mutate(() => el.fontStyle = el.fontStyle == FontStyle.italic ? FontStyle.normal : FontStyle.italic);
              }, isDark),
              _ribbonBtn(Icons.format_underlined, 'Underline', () {
                _mutate(() => el.decoration = el.decoration == TextDecoration.underline ? TextDecoration.none : TextDecoration.underline);
              }, isDark),
              _ribbonBtn(Icons.format_list_bulleted, 'Bullets', () {
                _mutate(() => el.bulletList = !el.bulletList);
              }, isDark),
              _fontSizeStepper(el, isDark),
              if (!el.fileName.startsWith('__design__')) _elementTransitionPicker(isDark),
              _ribbonBtn(Icons.delete_forever_outlined, 'Delete', _deleteSelected, isDark),
            ],
          ],
        );
    }
  }

  Widget _aspectChip(String label, NgmySlideAspectRatio ratio, bool isDark) {
    final selected = _activeDeck?.aspectRatio == ratio;
    final isPro = NgmySlidesPayments.isPaidAspect(ratio);
    return Padding(
      padding: const EdgeInsets.only(right: 6),
      child: ChoiceChip(
        label: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(label, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w700)),
            if (isPro) ...[
              const SizedBox(width: 4),
              const Icon(Icons.lock_rounded, size: 11),
            ],
          ],
        ),
        selected: selected,
        onSelected: (_) async {
          if (isPro && !await _ensureSlidesPro()) return;
          if (!mounted) return;
          _mutate(() => _activeDeck!.aspectRatio = ratio);
        },
        selectedColor: const Color(0xFF2563EB).withValues(alpha: 0.25),
      ),
    );
  }

  Widget _slideDurationStepper(bool isDark) {
    final slide = _currentSlide;
    if (slide == null) return const SizedBox.shrink();
    final val = slide.durationSeconds > 0 ? slide.durationSeconds : (_activeDeck?.autoAdvanceSeconds ?? 5);
    return Container(
      margin: const EdgeInsets.only(left: 8),
      padding: const EdgeInsets.symmetric(horizontal: 6),
      decoration: BoxDecoration(
        border: Border.all(color: isDark ? Colors.white24 : const Color(0xFFCBD5E1)),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(Icons.timer_outlined, size: 14, color: isDark ? Colors.white54 : const Color(0xFF64748B)),
          IconButton(
            visualDensity: VisualDensity.compact,
            icon: const Icon(Icons.remove, size: 16),
            onPressed: () => _mutate(() {
              final base = slide.durationSeconds > 0 ? slide.durationSeconds : (_activeDeck?.autoAdvanceSeconds ?? 5);
              slide.durationSeconds = (base - 1).clamp(1, 120);
            }),
          ),
          Text('${val}s', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 11, color: isDark ? Colors.white : Colors.black87)),
          IconButton(
            visualDensity: VisualDensity.compact,
            icon: const Icon(Icons.add, size: 16),
            onPressed: () => _mutate(() {
              final base = slide.durationSeconds > 0 ? slide.durationSeconds : (_activeDeck?.autoAdvanceSeconds ?? 5);
              slide.durationSeconds = (base + 1).clamp(1, 120);
            }),
          ),
        ],
      ),
    );
  }

  IconData _schoolLayoutIcon(NgmySlideLayout layout) {
    switch (layout) {
      case NgmySlideLayout.flashcard:
        return Icons.style_rounded;
      case NgmySlideLayout.quiz:
        return Icons.quiz_rounded;
      case NgmySlideLayout.worksheet:
        return Icons.assignment_rounded;
      case NgmySlideLayout.section:
        return Icons.view_agenda_rounded;
      default:
        return Icons.notes_rounded;
    }
  }

  Widget _fontSizeStepper(NgmySlideElement el, bool isDark) {
    return Container(
      margin: const EdgeInsets.only(left: 4),
      padding: const EdgeInsets.symmetric(horizontal: 6),
      decoration: BoxDecoration(
        border: Border.all(color: isDark ? Colors.white24 : const Color(0xFFCBD5E1)),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          IconButton(
            visualDensity: VisualDensity.compact,
            icon: const Icon(Icons.remove, size: 16),
            onPressed: () => _mutate(() => el.fontSize = (el.fontSize - 2).clamp(10, 96)),
          ),
          Text('${el.fontSize.toInt()}', style: TextStyle(fontWeight: FontWeight.w800, color: isDark ? Colors.white : Colors.black87)),
          IconButton(
            visualDensity: VisualDensity.compact,
            icon: const Icon(Icons.add, size: 16),
            onPressed: () => _mutate(() => el.fontSize = (el.fontSize + 2).clamp(10, 96)),
          ),
        ],
      ),
    );
  }

  Widget _layoutMenu(bool isDark) {
    return PopupMenuButton<NgmySlideLayout>(
      tooltip: 'Slide layout',
      child: Chip(
        avatar: Icon(Icons.dashboard_customize_outlined, size: 16, color: isDark ? Colors.white70 : const Color(0xFF475569)),
        label: const Text('Layout', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700)),
      ),
      onSelected: _applyLayout,
      itemBuilder: (_) => NgmySlideLayout.values
          .map((l) => PopupMenuItem(value: l, child: Text(l.name, style: const TextStyle(fontSize: 12))))
          .toList(),
    );
  }

  Widget _ribbonBtn(
    IconData icon,
    String label,
    VoidCallback onTap,
    bool isDark, {
    bool isPro = false,
  }) {
    return Padding(
      padding: const EdgeInsets.only(right: 6),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(14),
          child: Ink(
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(14),
              color: isDark ? Colors.white.withValues(alpha: 0.06) : const Color(0xFFF1F5F9),
              border: Border.all(color: isDark ? Colors.white10 : const Color(0xFFE2E8F0)),
            ),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Stack(
                    clipBehavior: Clip.none,
                    children: [
                      Icon(icon, size: 18, color: isDark ? const Color(0xFF93C5FD) : const Color(0xFF2563EB)),
                      if (isPro)
                        Positioned(
                          right: -6,
                          top: -4,
                          child: Container(
                            width: 12,
                            height: 12,
                            decoration: const BoxDecoration(
                              color: Color(0xFF1D4ED8),
                              shape: BoxShape.circle,
                            ),
                            child: const Icon(Icons.lock_rounded, size: 8, color: Colors.white),
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 3),
                  Text(
                    label,
                    style: TextStyle(
                      fontSize: 9,
                      fontWeight: FontWeight.w800,
                      color: isDark ? Colors.white60 : const Color(0xFF475569),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _slideStrip(bool isDark, {required bool vertical}) {
    final deck = _activeDeck!;
    final craftAi = ngmyIsPaperCraftDeck(deck) && !_isTransferredReadOnly();
    final craftButtons = [
      NgmyPaperCraftAiBubble(onTap: () => unawaited(_openPaperCraftAiChat())),
      NgmyCraftWatermarkButton(onTap: () => unawaited(_openPaperCraftWatermark())),
      if (ngmyDeckHasStampBox(deck)) NgmyCraftStampButton(onTap: () => unawaited(_openPaperCraftStamp())),
      if (ngmyDeckHasAddressFrames(deck)) NgmyCraftAddressFrameButton(onTap: () => unawaited(_openPaperCraftFrame())),
    ];
    // In the narrow side strip the buttons wrap two to a row.
    final Widget craftBubble = vertical
        ? Wrap(alignment: WrapAlignment.center, spacing: 6, runSpacing: 6, children: craftButtons)
        : Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              for (var i = 0; i < craftButtons.length; i++) ...[
                if (i > 0) const SizedBox(width: 6),
                craftButtons[i],
              ],
            ],
          );
    final list = ListView.separated(
      scrollDirection: vertical ? Axis.vertical : Axis.horizontal,
      padding: const EdgeInsets.all(8),
      itemCount: deck.slides.length,
      separatorBuilder: (_, __) => SizedBox(width: vertical ? 0 : 8, height: vertical ? 8 : 0),
      itemBuilder: (context, i) {
        final selected = i == _slideIndex;
        return GestureDetector(
          onTap: () => setState(() {
            _slideIndex = i;
            _selectedElementId = null;
            _syncTextControllersForCurrentSlide();
          }),
          onLongPress: _isTransferredReadOnly()
              ? null
              : () async {
            if (deck.slides.length <= 1) return;
            final action = await showModalBottomSheet<String>(
              context: context,
              builder: (ctx) => SafeArea(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    ListTile(leading: const Icon(Icons.content_copy), title: const Text('Duplicate'), onTap: () => Navigator.pop(ctx, 'dup')),
                    ListTile(leading: const Icon(Icons.delete_outline), title: const Text('Delete'), onTap: () => Navigator.pop(ctx, 'del')),
                    if (i > 0) ListTile(leading: const Icon(Icons.arrow_upward), title: const Text('Move up'), onTap: () => Navigator.pop(ctx, 'up')),
                    if (i < deck.slides.length - 1) ListTile(leading: const Icon(Icons.arrow_downward), title: const Text('Move down'), onTap: () => Navigator.pop(ctx, 'down')),
                  ],
                ),
              ),
            );
            if (action == 'dup') {
              setState(() => _slideIndex = i);
              _duplicateSlide();
            } else if (action == 'del') {
              setState(() => _slideIndex = i);
              _deleteSlide();
            } else if (action == 'up') _reorderSlide(i, i - 1);
            else if (action == 'down') _reorderSlide(i, i + 1);
          },
          child: Container(
            width: vertical ? double.infinity : 112,
            height: vertical ? 72 : 64,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(8),
              border: Border.all(color: selected ? const Color(0xFF2563EB) : (isDark ? Colors.white24 : const Color(0xFFCBD5E1)), width: selected ? 2 : 1),
              color: isDark ? const Color(0xFF1F2937) : Colors.white,
            ),
            child: Stack(
              children: [
                Positioned.fill(child: ngmyMiniSlidePreview(deck.slides[i])),
                Positioned(
                  left: 4,
                  bottom: 4,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
                    decoration: BoxDecoration(color: Colors.black54, borderRadius: BorderRadius.circular(4)),
                    child: Text('${i + 1}', style: const TextStyle(color: Colors.white, fontSize: 9, fontWeight: FontWeight.w800)),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
    return Container(
      color: isDark ? const Color(0xFF111827) : const Color(0xFFF1F5F9),
      child: Column(
        children: [
          if (vertical && !_isTransferredReadOnly())
            Padding(
              padding: const EdgeInsets.all(8),
              child: IconButton.filled(
                tooltip: 'Add slide',
                onPressed: () => _addSlide(),
                icon: const Icon(Icons.add, size: 18),
                style: IconButton.styleFrom(backgroundColor: const Color(0xFF2563EB), minimumSize: const Size(36, 36)),
              ),
            ),
          // Fold & Cut only: the green AI button sits here with the slide frames, to change the words or colours by chat.
          if (vertical && craftAi) Padding(padding: const EdgeInsets.only(bottom: 4), child: craftBubble),
          Expanded(
            child: vertical || !craftAi
                ? list
                : Row(children: [Padding(padding: const EdgeInsets.only(left: 8), child: Center(child: craftBubble)), Expanded(child: list)]),
          ),
        ],
      ),
    );
  }

  Widget _canvas(NgmySlide slide, bool isDark, {bool tight = false}) => _canvasPage(slide, isDark, tight: tight);

  /// Fold & Cut: the NGMY stamp designs for the stamp boxes (envelopes and postcards), for the whole deck.
  Future<void> _openPaperCraftStamp() async {
    if (_activeDeck == null) return;
    _stopTextEditing(unfocus: true);
    await showNgmyCraftStampPanel(
      context,
      deck: () => _activeDeck!,
      onApply: (id) {
        final d = _activeDeck;
        if (d == null || !mounted) return;
        _mutate(() {
          ngmyApplyCraftStamp(d, id);
          _selectedElementId = null;
        });
      },
    );
  }

  /// Fold & Cut: the frames around the name and address and the sender (envelopes and postcards), for the whole deck.
  Future<void> _openPaperCraftFrame() async {
    if (_activeDeck == null) return;
    _stopTextEditing(unfocus: true);
    await showNgmyCraftAddressFramePanel(
      context,
      deck: () => _activeDeck!,
      onApply: (id) {
        final d = _activeDeck;
        if (d == null || !mounted) return;
        _mutate(() {
          ngmyApplyCraftAddressFrame(d, id);
          _selectedElementId = null;
        });
      },
    );
  }

  /// Fold & Cut: the watermark panel (style, design, one or many, where, size, visibility) for the whole deck.
  Future<void> _openPaperCraftWatermark() async {
    if (_activeDeck == null) return;
    _stopTextEditing(unfocus: true);
    await showNgmyCraftWatermarkPanel(
      context,
      deck: () => _activeDeck!,
      onApply: (settings) {
        final d = _activeDeck;
        if (d == null || !mounted) return;
        _mutate(() {
          ngmyApplyCraftWatermarkSettings(d, settings);
          _selectedElementId = null;
        });
      },
    );
  }

  Future<void> _openPaperCraftAiChat() async {
    final deck = _activeDeck;
    if (deck == null) return;
    _stopTextEditing(unfocus: true);
    await showNgmyPaperCraftAiChat(
      context,
      deck: () => _activeDeck ?? deck,
      onApply: (answer) {
        final d = _activeDeck;
        if (d == null || !mounted) return false;
        var changed = false;
        _mutate(() {
          changed = ngmyApplyPaperCraftEdit(d, answer);
          _selectedElementId = null;
          _clearTextControllers();
        });
        return changed;
      },
    );
  }

  Widget _canvasPage(NgmySlide slide, bool isDark, {bool tight = false}) {
    final aspect = _activeDeck?.aspectValue ?? 16 / 9;
    return Padding(
      padding: EdgeInsets.all(tight ? 8 : 16),
      child: Align(
        alignment: Alignment.topCenter,
        child: AspectRatio(
          aspectRatio: aspect,
          child: GestureDetector(
            onTap: () {
              _stopTextEditing();
              _selectElement(null);
            },
            child: LayoutBuilder(
              builder: (context, constraints) {
                final w = constraints.maxWidth;
                final h = constraints.maxHeight;
                return DecoratedBox(
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(4),
                    boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.35), blurRadius: 24, offset: const Offset(0, 8))],
                    gradient: slide.backgroundEnd != null
                        ? LinearGradient(
                            begin: Alignment.topLeft,
                            end: Alignment.bottomRight,
                            colors: [Color(slide.background), Color(slide.backgroundEnd!)],
                          )
                        : null,
                    color: slide.backgroundEnd == null ? Color(slide.background) : null,
                  ),
                  child: Stack(
                    key: ValueKey('canvas_${slide.id}_${slide.slideDesignId}_${slide.designRevision}'),
                    clipBehavior: Clip.none,
                    children: [
                      ClipRRect(
                        borderRadius: BorderRadius.circular(4),
                        child: DecoratedBox(
                          decoration: BoxDecoration(
                            gradient: slide.backgroundEnd != null
                                ? LinearGradient(
                                    begin: Alignment.topLeft,
                                    end: Alignment.bottomRight,
                                    colors: [Color(slide.background), Color(slide.backgroundEnd!)],
                                  )
                                : null,
                            color: slide.backgroundEnd == null ? Color(slide.background) : null,
                          ),
                          child: const SizedBox.expand(),
                        ),
                      ),
                      ...slide.elements.map((e) => _canvasElement(e, w, h, isDark)),
                      if (slide.elements.isEmpty)
                        Center(
                          child: Text(
                            'Use Insert → Text Box, Picture, or Shapes',
                            style: TextStyle(color: isDark ? Colors.white54 : const Color(0xFF94A3B8), fontWeight: FontWeight.w600),
                          ),
                        ),
                    ],
                  ),
                );
              },
            ),
          ),
        ),
      ),
    );
  }

  Widget _canvasElement(NgmySlideElement e, double cw, double ch, bool isDark) {
    // Fold & Cut: the fold, cut and glue lines stay where they are (taps go through to the words on top).
    if (ngmyIsCraftLines(e) || ngmyIsCraftWatermark(e)) {
      return Positioned(
        key: ValueKey('el_${e.id}'),
        left: e.x * cw,
        top: e.y * ch,
        width: e.w * cw,
        height: e.h * ch,
        child: IgnorePointer(child: NgmySlideElementView(element: e, scale: cw / 960)),
      );
    }
    final marriage = _activeDeck?.isLockedTemplateDoc == true;
    final signZone = marriage && ngmyMarriageElementIsSignZone(e);
    final placedSign = marriage && ngmyMarriageElementIsPlacedSign(e);
    final videoZone = marriage && ngmyKiapoElementIsVideoZone(e);
    final selectable = !_isTransferredReadOnly() && (!marriage || _marriageElementSelectable(e));
    final movable = !_isTransferredReadOnly() && (!marriage || _marriageElementMovable(e));
    final selected = selectable && _selectedElementId == e.id;
    final scale = cw / 960;
    final isDesign = e.fileName.startsWith('__design__') || e.id.startsWith('design_');
    final accentColor = isDesign ? const Color(0xFFF97316) : const Color(0xFF2563EB);
    final marriageField = marriage && ngmyMarriageElementIsField(e);
    final void Function()? onCanvasTap;
    final akunaHit = marriage && _isAkunaDeniHitTarget(e);
    if (videoZone && ngmyKiapoHasVideo(e)) {
      // Defer to the embedded video player (play/pause).
      onCanvasTap = null;
    } else if (akunaHit && !_isTransferredReadOnly()) {
      onCanvasTap = _onAkunaDeniQuickTap;
    } else if (_isTransferredReadOnly()) {
      onCanvasTap = null;
    } else {
      onCanvasTap = () {
        if (videoZone) {
          unawaited(_attachKiapoVideo(e));
          return;
        }
        if (signZone) {
          unawaited(_addMarriageSignatureAtZone(e));
          return;
        }
        if (placedSign) {
          unawaited(_redoMarriageSignature(e));
          return;
        }
        if (selectable) _tapElement(e);
      };
    }
    return Positioned(
      key: ValueKey('el_${e.id}'),
      left: e.x * cw,
      top: e.y * ch,
      width: e.w * cw,
      height: e.h * ch,
      child: GestureDetector(
        behavior: akunaHit ? HitTestBehavior.opaque : HitTestBehavior.deferToChild,
        onTap: onCanvasTap,
        onLongPress: videoZone && ngmyKiapoHasVideo(e) && _canEditKiapoDeck()
            ? () => unawaited(_attachKiapoVideo(e))
            : null,
        onDoubleTap: selectable && e.type == NgmySlideElementType.text
            ? () => _startTextEditing(e.id)
            : null,
        onPanUpdate: movable
            ? (d) {
                if (_editingTextId == e.id) return;
                setState(() {
                  e.x = (e.x + d.delta.dx / cw).clamp(-0.3, 1.2);
                  e.y = (e.y + d.delta.dy / ch).clamp(-0.3, 1.2);
                });
                _commitDraftIfNeeded();
                _syncDeckIntoList();
                _scheduleAutosave();
              }
            : null,
        child: Transform.rotate(
          angle: e.rotation,
          child: Stack(
            clipBehavior: Clip.none,
            children: [
              Container(
                decoration: BoxDecoration(
                  border: Border.all(
                    color: selected
                        ? (_editingTextId == e.id
                            ? const Color(0xFF22C55E)
                            : (marriageField ? const Color(0xFFB8860B) : accentColor))
                        : Colors.transparent,
                    width: selected ? 2 : 0,
                  ),
                  borderRadius: BorderRadius.circular(selected ? 6 : 0),
                  color: signZone
                      ? const Color(0xFFB8860B).withValues(alpha: 0.08)
                      : (e.type == NgmySlideElementType.signature ? Colors.transparent : null),
                ),
                child: signZone
                    ? Center(
                        child: Text(
                          _isTransferredReadOnly() ? '' : 'Tap to sign',
                          style: TextStyle(
                            fontSize: 10 * scale,
                            fontWeight: FontWeight.w700,
                            color: const Color(0xFFB8860B).withValues(alpha: 0.7),
                          ),
                        ),
                      )
                    : NgmySlideElementView(
                        element: e,
                        scale: scale,
                        editing: _editingTextId == e.id && !_isCompactLayout(context),
                        selected: selected,
                        compactText: marriageField,
                        kiapoVideoCanUpload: videoZone && _canEditKiapoDeck(),
                        controller: e.type == NgmySlideElementType.text ? _controllerFor(e) : null,
                        focusNode: e.type == NgmySlideElementType.text ? _focusNodeFor(e) : null,
                        onTextChanged: _editingTextId == e.id && !_isCompactLayout(context)
                            ? (v) => _updateElementText(e.id, v)
                            : null,
                        onTap: () {
                          if (videoZone) {
                            if (!ngmyKiapoHasVideo(e)) {
                              unawaited(_attachKiapoVideo(e));
                            }
                            return;
                          }
                          if (!selectable) return;
                          if (_editingTextId == e.id) return;
                          _tapElement(e);
                        },
                        onDoubleTap: selectable && e.type == NgmySlideElementType.text
                            ? () => _startTextEditing(e.id)
                            : null,
                      ),
              ),
              if (selected && movable && _editingTextId != e.id)
                Positioned(
                  right: -4,
                  bottom: -4,
                  child: GestureDetector(
                    onPanUpdate: (d) {
                      setState(() {
                        e.w = (e.w + d.delta.dx / cw).clamp(0.04, 1.8);
                        e.h = (e.h + d.delta.dy / ch).clamp(0.04, 1.8);
                        if (e.type == NgmySlideElementType.text) {
                          e.fontSize = (e.fontSize + d.delta.dy * 0.15).clamp(10, 120);
                        }
                      });
                      _commitDraftIfNeeded();
                      _syncDeckIntoList();
                      _scheduleAutosave();
                    },
                    onScaleUpdate: (d) {
                      setState(() {
                        e.w = (e.w * d.scale).clamp(0.04, 1.8);
                        e.h = (e.h * d.scale).clamp(0.04, 1.8);
                        if (e.type == NgmySlideElementType.text) {
                          e.fontSize = (e.fontSize * d.scale).clamp(10, 120);
                        }
                      });
                      _commitDraftIfNeeded();
                      _syncDeckIntoList();
                      _scheduleAutosave();
                    },
                    child: Container(
                      width: 22,
                      height: 22,
                      decoration: BoxDecoration(
                        color: accentColor,
                        borderRadius: BorderRadius.circular(6),
                        border: Border.all(color: Colors.white, width: 1.5),
                      ),
                      child: const Icon(Icons.open_in_full_rounded, size: 12, color: Colors.white),
                    ),
                  ),
                ),
              if (marriage && !_isTransferredReadOnly() && e.fileName == '${kMarriageLocked}_nim_n_4')
                Positioned(
                  right: -6,
                  top: -6,
                  child: GestureDetector(
                    onTap: _hideHatiNimetoweItem4,
                    child: Container(
                      width: 20,
                      height: 20,
                      decoration: BoxDecoration(
                        color: const Color(0xFF9CA3AF),
                        shape: BoxShape.circle,
                        border: Border.all(color: Colors.white, width: 1.2),
                        boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.25), blurRadius: 4)],
                      ),
                      child: const Icon(Icons.close_rounded, size: 13, color: Colors.white),
                    ),
                  ),
                ),
              if (marriage && !_isTransferredReadOnly() && e.fileName.startsWith('${kMarriageFieldPrefix}tarehe:'))
                Positioned(
                  right: -6,
                  top: -6,
                  child: GestureDetector(
                    onTap: () {
                      setState(() {
                        e.text = ngmyHatiKuhowaTodayDate();
                      });
                      _commitDraftIfNeeded();
                      _syncDeckIntoList();
                      _scheduleAutosave();
                    },
                    child: Container(
                      width: 20,
                      height: 20,
                      decoration: BoxDecoration(
                        color: const Color(0xFFB8860B),
                        shape: BoxShape.circle,
                        border: Border.all(color: Colors.white, width: 1.2),
                        boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.25), blurRadius: 4)],
                      ),
                      child: const Icon(Icons.today_rounded, size: 12, color: Colors.white),
                    ),
                  ),
                ),
              if (selected && e.type == NgmySlideElementType.text && _editingTextId != e.id && _isCompactLayout(context))
                Positioned(
                  left: 0,
                  right: 0,
                  bottom: -28,
                  child: Center(
                    child: GestureDetector(
                      onTap: () => _startTextEditing(e.id),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                        decoration: BoxDecoration(
                          color: const Color(0xFF2563EB),
                          borderRadius: BorderRadius.circular(999),
                          boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.2), blurRadius: 8)],
                        ),
                        child: const Text('Edit text', style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w800)),
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _colorScopeChip(
    String label,
    bool selected,
    bool isDark,
    VoidCallback onTap, {
    bool isPro = false,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
        decoration: BoxDecoration(
          color: selected ? const Color(0xFF2563EB).withValues(alpha: 0.25) : (isDark ? Colors.white.withValues(alpha: 0.06) : Colors.black.withValues(alpha: 0.04)),
          borderRadius: BorderRadius.circular(10),
          border: Border.all(color: selected ? const Color(0xFF2563EB) : Colors.white12),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              label,
              style: TextStyle(
                fontSize: 10,
                fontWeight: FontWeight.w800,
                color: selected ? const Color(0xFF2563EB) : (isDark ? Colors.white54 : const Color(0xFF64748B)),
              ),
            ),
            if (isPro) ...[
              const SizedBox(width: 4),
              Container(
                width: 12,
                height: 12,
                decoration: const BoxDecoration(color: Color(0xFF1D4ED8), shape: BoxShape.circle),
                child: const Icon(Icons.lock_rounded, size: 8, color: Colors.white),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Widget _notesPanel(NgmySlide slide, bool isDark, {bool compact = false}) {
    if (_notesSlideId != slide.id) {
      _notesSlideId = slide.id;
      _notesControllers[slide.id]?.dispose();
      _notesControllers[slide.id] = TextEditingController(text: slide.notes);
    }
    final notesC = _notesControllers[slide.id]!;
    return Container(
      height: compact ? 96 : 96,
      padding: EdgeInsets.fromLTRB(12, compact ? 8 : 10, 12, compact ? 8 : 10),
      decoration: BoxDecoration(
        color: isDark ? const Color(0xFF111827) : const Color(0xFFF8FAFC),
        borderRadius: compact ? const BorderRadius.vertical(top: Radius.circular(18)) : null,
        border: compact ? Border(top: BorderSide(color: isDark ? Colors.white12 : const Color(0xFFE2E8F0))) : null,
        boxShadow: compact ? [BoxShadow(color: Colors.black.withValues(alpha: 0.12), blurRadius: 16, offset: const Offset(0, -4))] : null,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Text('Speaker Notes', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 12, color: isDark ? Colors.white70 : const Color(0xFF475569))),
              const Spacer(),
              _panelDoneButton(onDone: () => setState(() => _showNotes = false), isDark: isDark),
            ],
          ),
          const SizedBox(height: 6),
          Expanded(
            child: TextField(
              controller: notesC,
              maxLines: compact ? 2 : 2,
              style: TextStyle(fontSize: compact ? 12 : 12, color: isDark ? Colors.white : const Color(0xFF334155)),
              decoration: InputDecoration(
                isDense: true,
                hintText: 'Speaker notes for this slide…',
                hintStyle: TextStyle(color: isDark ? Colors.white38 : const Color(0xFF94A3B8)),
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 10),
              ),
              onChanged: (v) => _updateSlideNotes(slide.id, v),
            ),
          ),
        ],
      ),
    );
  }

  Widget _formatPanel(bool isDark, {bool compact = false, bool embedded = false, VoidCallback? onLocalChanged}) {
    final el = _selectedElement();
    if (el == null) return const SizedBox.shrink();
    void apply(VoidCallback fn) {
      _mutate(fn);
      onLocalChanged?.call();
    }
    final colors = [
      0xFF111827, 0xFFFFFFFF, 0xFF2563EB, 0xFF059669, 0xFFDC2626,
      0xFF7C3AED, 0xFFEA580C, 0xFF334155,
    ];
    final maxW = (1.0 - el.x).clamp(0.06, 1.0);
    final maxH = (1.0 - el.y).clamp(0.06, 1.0);
    final maxX = (1.0 - el.w).clamp(0.01, 1.0);
    final maxY = (1.0 - el.h).clamp(0.01, 1.0);
    final body = ListView(
      physics: embedded ? const NeverScrollableScrollPhysics() : null,
      shrinkWrap: embedded,
      children: [
        if (!embedded)
          Row(
            children: [
              Text('Format', style: TextStyle(fontWeight: FontWeight.w900, color: isDark ? Colors.white : const Color(0xFF0F172A))),
              const Spacer(),
              _panelDoneButton(onDone: _dismissFormatPanel, isDark: isDark),
            ],
          ),
        if (!embedded) const SizedBox(height: 10),
        Text('Size', style: TextStyle(fontSize: 11, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
        Row(
          children: [
            const Text('W', style: TextStyle(fontSize: 10)),
            Expanded(child: Slider(value: el.w.clamp(0.05, maxW), min: 0.05, max: maxW, onChanged: (v) => apply(() => el.w = v))),
          ],
        ),
        Row(
          children: [
            const Text('H', style: TextStyle(fontSize: 10)),
            Expanded(child: Slider(value: el.h.clamp(0.05, maxH), min: 0.05, max: maxH, onChanged: (v) => apply(() => el.h = v))),
          ],
        ),
        if (el.type == NgmySlideElementType.text)
          Row(
            children: [
              const Text('Font', style: TextStyle(fontSize: 10)),
              Expanded(child: Slider(value: el.fontSize.clamp(10, 96), min: 10, max: 96, onChanged: (v) => apply(() => el.fontSize = v))),
            ],
          ),
        if (el.type == NgmySlideElementType.image || el.type == NgmySlideElementType.signature || el.type == NgmySlideElementType.pdf) ...[
          Text('Crop / position', style: TextStyle(fontSize: 11, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
          Row(children: [const Text('X', style: TextStyle(fontSize: 10)), Expanded(child: Slider(value: el.x.clamp(0.0, maxX), min: 0, max: maxX, onChanged: (v) => apply(() => el.x = v)))]),
          Row(children: [const Text('Y', style: TextStyle(fontSize: 10)), Expanded(child: Slider(value: el.y.clamp(0.0, maxY), min: 0, max: maxY, onChanged: (v) => apply(() => el.y = v)))]),
        ],
        if (el.type == NgmySlideElementType.image) ...[
          const SizedBox(height: 8),
          Text('Shape (frame)', style: TextStyle(fontSize: 11, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
          const SizedBox(height: 6),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              for (final (id, label) in kNgmySlideFrames)
                ChoiceChip(
                  label: Text(label, style: const TextStyle(fontSize: 11)),
                  selected: el.frame == id,
                  onSelected: (_) => apply(() => el.frame = id),
                ),
            ],
          ),
          const SizedBox(height: 8),
          Text('Ring', style: TextStyle(fontSize: 11, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
          const SizedBox(height: 6),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              for (final (id, label) in kNgmySlideRings)
                ChoiceChip(
                  label: Text(label, style: const TextStyle(fontSize: 11)),
                  selected: el.ring == id,
                  onSelected: (_) => apply(() => el.ring = id),
                ),
            ],
          ),
        ],
        const SizedBox(height: 8),
        if (el.type == NgmySlideElementType.text) ...[
          Text('Text color', style: TextStyle(fontSize: 11, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
          const SizedBox(height: 6),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: colors.map((c) {
              return GestureDetector(
                onTap: () => apply(() => el.color = c),
                child: Container(
                  width: 24,
                  height: 24,
                  decoration: BoxDecoration(
                    color: Color(c),
                    shape: BoxShape.circle,
                    border: Border.all(color: el.color == c ? const Color(0xFF2563EB) : Colors.grey, width: el.color == c ? 2 : 1),
                  ),
                ),
              );
            }).toList(),
          ),
          const SizedBox(height: 12),
          SegmentedButton<TextAlign>(
            segments: const [
              ButtonSegment(value: TextAlign.left, icon: Icon(Icons.format_align_left, size: 16)),
              ButtonSegment(value: TextAlign.center, icon: Icon(Icons.format_align_center, size: 16)),
              ButtonSegment(value: TextAlign.right, icon: Icon(Icons.format_align_right, size: 16)),
            ],
            selected: {el.align},
            onSelectionChanged: (s) => apply(() => el.align = s.first),
          ),
        ],
        if (el.type == NgmySlideElementType.shape) ...[
          Text('Fill', style: TextStyle(fontSize: 11, color: isDark ? Colors.white54 : const Color(0xFF64748B))),
          Wrap(
            spacing: 6,
            children: colors.map((c) => GestureDetector(
                  onTap: () => apply(() => el.fillColor = c),
                  child: Container(width: 22, height: 22, decoration: BoxDecoration(color: Color(c), shape: BoxShape.circle)),
                )).toList(),
          ),
        ],
        const SizedBox(height: 12),
        FilledButton.icon(
          onPressed: () {
            if (embedded && Navigator.of(context).canPop()) Navigator.of(context).pop();
            _deleteSelected();
          },
          icon: const Icon(Icons.delete_outline, size: 16),
          label: const Text('Delete element'),
          style: FilledButton.styleFrom(backgroundColor: const Color(0xFFDC2626)),
        ),
      ],
    );
    if (embedded) return body;
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
      decoration: BoxDecoration(
        color: isDark ? const Color(0xFF1F2937) : Colors.white,
        borderRadius: compact ? const BorderRadius.vertical(top: Radius.circular(18)) : null,
        border: compact ? Border(top: BorderSide(color: isDark ? Colors.white12 : const Color(0xFFE2E8F0))) : null,
        boxShadow: compact ? [BoxShadow(color: Colors.black.withValues(alpha: 0.12), blurRadius: 16, offset: const Offset(0, -4))] : null,
      ),
      child: body,
    );
  }

  Widget _header({
    required String title,
    required String subtitle,
    required IconData icon,
    required Color accent,
    VoidCallback? onIconTap,
    VoidCallback? onTrailingTap,
  }) {
    const marriageAccent = Color(0xFFB8860B);
    final headerRow = Row(
      children: [
        AnimatedBuilder(
          animation: _framePulse,
          builder: (context, _) {
            final t = Curves.easeInOut.transform(_framePulse.value);
            return Material(
              color: Colors.transparent,
              elevation: 0,
              shadowColor: Colors.transparent,
              child: InkWell(
                onTap: onIconTap,
                borderRadius: BorderRadius.circular(16),
                child: Ink(
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(16),
                    gradient: LinearGradient(
                      begin: Theme.of(context).brightness == Brightness.light ? Alignment.topCenter : Alignment.topLeft,
                      end: Theme.of(context).brightness == Brightness.light ? Alignment.bottomCenter : Alignment.bottomRight,
                      colors: Theme.of(context).brightness == Brightness.light
                          ? const [Color(0xFF8B5CF6), NgmyCalmLight.brand]
                          : [
                              accent,
                              Color.lerp(accent, const Color(0xFF67E8F9), 0.35 + t * 0.15)!,
                            ],
                    ),
                    border: Border.all(color: Colors.white.withValues(alpha: 0.30 + t * 0.2), width: 1.2),
                  ),
                  child: SizedBox(
                    width: 48,
                    height: 48,
                    child: Stack(
                      alignment: Alignment.center,
                      children: [
                        Icon(icon, color: Colors.white, size: 26),
                        if (onIconTap != null)
                          Positioned(
                            right: 2,
                            bottom: 2,
                            child: Container(
                              padding: const EdgeInsets.all(2),
                              decoration: BoxDecoration(
                                color: Colors.white,
                                borderRadius: BorderRadius.circular(6),
                                border: Border.all(color: accent, width: 1.2),
                              ),
                              child: Icon(Icons.sync_alt_rounded, size: 10, color: accent),
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
            );
          },
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900, letterSpacing: 0.8)),
              const SizedBox(height: 2),
              const SizedBox(height: 3),
              // Feature tags in one aligned row — they shrink to fit, never stack.
              _alignedFrameRow(
                const ['School', 'Documents', 'Sign & present'],
                accent: accent,
                isDark: Theme.of(context).brightness == Brightness.dark,
              ),
            ],
          ),
        ),
        if (onTrailingTap != null) ...[
          const SizedBox(width: 8),
          Transform.translate(
            offset: Offset.zero,
            child: Tooltip(
              message: 'Documents (Hati)',
              child: Material(
                color: Colors.transparent,
                child: InkWell(
                  onTap: onTrailingTap,
                  customBorder: const CircleBorder(),
                  child: Ink(
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      gradient: const LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                        colors: [Color(0xFFE6C15C), Color(0xFFB8860B), Color(0xFF8B6914)],
                      ),
                      border: Border.all(color: Colors.white.withValues(alpha: 0.55), width: 1.3),
                      boxShadow: [
                        BoxShadow(color: marriageAccent.withValues(alpha: 0.4), blurRadius: 8, offset: const Offset(0, 3)),
                      ],
                    ),
                    child: const SizedBox(
                      width: 38,
                      height: 38,
                      child: Icon(Icons.workspace_premium_rounded, color: Colors.white, size: 19),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ],
      ],
    );
    final isDark = Theme.of(context).brightness == Brightness.dark;
    // A compact frame around the one-line header (icon, title, tagline).
    return Container(
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
      decoration: !isDark ? NgmyCalmLight.tintCardDecoration(NgmyCalmLight.toneB, radius: 20) : BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: isDark
              ? [const Color(0xFF1B2232), const Color(0xFF151A26)]
              : [Colors.white, const Color(0xFFEFF6FF)],
        ),
        border: Border.all(color: accent.withValues(alpha: isDark ? 0.45 : 0.25), width: 1.2),
        boxShadow: [
          BoxShadow(color: accent.withValues(alpha: isDark ? 0.18 : 0.10), blurRadius: 14, offset: const Offset(0, 6)),
        ],
      ),
      child: headerRow,
    );
  }

  Widget _actionCard({
    required IconData icon,
    required String label,
    required Color color,
    required VoidCallback onTap,
  }) {
    if (Theme.of(context).brightness == Brightness.light) {
      // Light mode: a white card with a soft shadow, an icon tile and dark words.
      return Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(22),
          child: Ink(
            width: double.infinity,
            padding: const EdgeInsets.fromLTRB(16, 18, 16, 18),
            decoration: NgmyCalmLight.tintCardDecoration(label.contains('Kiapo') ? NgmyCalmLight.toneB : NgmyCalmLight.toneA, radius: 22),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                NgmyCalmIconTile(accent: label.contains('Kiapo') ? NgmyCalmLight.toneB : NgmyCalmLight.toneA, size: 48, icon: icon),
                const SizedBox(height: 12),
                Text(
                  label,
                  textAlign: TextAlign.center,
                  style: const TextStyle(color: NgmyCalmLight.ink, fontWeight: FontWeight.w800, fontSize: 14),
                ),
              ],
            ),
          ),
        ),
      );
    }
    return AnimatedBuilder(
      animation: _framePulse,
      builder: (context, _) {
        final t = Curves.easeInOut.transform(_framePulse.value);
        return Material(
          color: Colors.transparent,
          elevation: 0,
          shadowColor: Colors.transparent,
          child: InkWell(
            onTap: onTap,
            borderRadius: BorderRadius.circular(22),
            child: Ink(
              width: double.infinity,
              padding: const EdgeInsets.fromLTRB(16, 18, 16, 18),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(22),
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    color,
                    Color.lerp(color, const Color(0xFF67E8F9), 0.22 + t * 0.12)!,
                    color.withValues(alpha: 0.90),
                  ],
                ),
                border: Border.all(
                  color: Colors.white.withValues(alpha: 0.28 + t * 0.22),
                  width: 1.35,
                ),
              ),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Transform.scale(
                    scale: 1.0 + t * 0.06,
                    child: Container(
                      width: 48,
                      height: 48,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        color: Colors.white.withValues(alpha: 0.14 + t * 0.08),
                        border: Border.all(color: Colors.white.withValues(alpha: 0.40 + t * 0.15)),
                      ),
                      child: Icon(icon, color: Colors.white, size: 26),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    label,
                    textAlign: TextAlign.center,
                    style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 14),
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  Future<String?> _promptText(String title, String initial) async {
    final c = TextEditingController(text: initial);
    final result = await showDialog<String>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(title),
        content: TextField(controller: c, autofocus: true),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Cancel')),
          FilledButton(onPressed: () => Navigator.pop(ctx, c.text), child: const Text('Save')),
        ],
      ),
    );
    c.dispose();
    return result;
  }

  String _formatDate(DateTime d) {
    final local = d.toLocal();
    return '${local.month}/${local.day}/${local.year}';
  }
}

class _UndoSnapshot {
  _UndoSnapshot(this.deck, this.slideIndex, this.selectedId);
  final NgmySlideDeck deck;
  final int slideIndex;
  final String? selectedId;
}

class _DeckActionsDialog extends StatefulWidget {
  const _DeckActionsDialog({required this.deck, required this.isDark, this.isAdmin = false});

  final NgmySlideDeck deck;
  final bool isDark;
  final bool isAdmin;

  @override
  State<_DeckActionsDialog> createState() => _DeckActionsDialogState();
}

class _DeckActionsDialogState extends State<_DeckActionsDialog> with TickerProviderStateMixin {
  late final AnimationController _pulse;
  late final AnimationController _enter;

  NgmySlideDeck get deck => widget.deck;

  String get _subtitle {
    final d = deck.updatedAt.toLocal();
    final when = '${d.month}/${d.day}/${d.year}';
    if (deck.deckKind == 'marriage_agreement') return 'Hati ya Kuhowesha · $when';
    if (deck.deckKind == 'hati_kuhowa') return 'Hati ya Kuhowa · $when';
    if (deck.deckKind == 'hati_kuhoweya') return 'Hati ya Kuhoweya · $when';
    if (ngmyIsHatiKiapoUongoziDeck(deck.deckKind)) {
      final st = (deck.marriageState ?? '').trim();
      return st.isEmpty ? 'Hati ya Kiapo cha Uongozi · $when' : 'Kiapo cha Uongozi · $st · $when';
    }
    return '${deck.slides.length} slides · $when';
  }

  List<Color> get _accent => deck.isLockedTemplateDoc
      ? const [Color(0xFFB8860B), Color(0xFF92400E)]
      : const [Color(0xFF2563EB), Color(0xFF1D4ED8)];

  @override
  void initState() {
    super.initState();
    _pulse = AnimationController(vsync: this, duration: const Duration(milliseconds: 2600))..repeat(reverse: true);
    _enter = AnimationController(vsync: this, duration: const Duration(milliseconds: 680))..forward();
  }

  @override
  void dispose() {
    _pulse.dispose();
    _enter.dispose();
    super.dispose();
  }

  double _stagger(int index) {
    final start = 0.12 + index * 0.09;
    final end = (start + 0.55).clamp(0.0, 1.0);
    return Curves.easeOutCubic.transform(
      Interval(start, end, curve: Curves.easeOutCubic).transform(_enter.value),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 44),
        child: AnimatedBuilder(
          animation: Listenable.merge([_pulse, _enter]),
          builder: (context, _) {
            final pulse = Curves.easeInOut.transform(_pulse.value);
            final shell = Curves.easeOutBack.transform(_enter.value.clamp(0.0, 1.0));
            return Transform.scale(
              scale: 0.88 + shell * 0.12,
              child: Opacity(
                opacity: Curves.easeOut.transform(_enter.value),
                child: Material(
                  color: Colors.transparent,
                  child: Container(
                    constraints: const BoxConstraints(maxWidth: 300),
                    decoration: BoxDecoration(
                      color: const Color(0xFF111827),
                      borderRadius: BorderRadius.circular(22),
                      border: Border.all(
                        color: Color.lerp(const Color(0xFF334155), _accent.first, pulse * 0.35)!,
                        width: 1.2,
                      ),
                      boxShadow: [
                        BoxShadow(
                          color: _accent.first.withValues(alpha: 0.18 + pulse * 0.12),
                          blurRadius: 32 + pulse * 10,
                          spreadRadius: pulse * 2,
                        ),
                        const BoxShadow(color: Color(0x90000000), blurRadius: 28, offset: Offset(0, 18)),
                      ],
                    ),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(22),
                      child: Stack(
                        children: [
                          Positioned(
                            top: -28,
                            left: 0,
                            right: 0,
                            child: Container(
                              height: 80,
                              decoration: BoxDecoration(
                                gradient: RadialGradient(
                                  center: Alignment.topCenter,
                                  radius: 0.9,
                                  colors: [
                                    _accent.first.withValues(alpha: 0.22 + pulse * 0.1),
                                    Colors.transparent,
                                  ],
                                ),
                              ),
                            ),
                          ),
                          Padding(
                            padding: const EdgeInsets.fromLTRB(18, 18, 18, 12),
                            child: Column(
                              mainAxisSize: MainAxisSize.min,
                              crossAxisAlignment: CrossAxisAlignment.center,
                              children: [
                                Stack(
                                  alignment: Alignment.center,
                                  children: [
                                    Container(
                                      width: 64 + pulse * 6,
                                      height: 64 + pulse * 6,
                                      decoration: BoxDecoration(
                                        shape: BoxShape.circle,
                                        gradient: RadialGradient(
                                          colors: [
                                            _accent.first.withValues(alpha: 0.28 + pulse * 0.14),
                                            _accent.last.withValues(alpha: 0.08),
                                            Colors.transparent,
                                          ],
                                        ),
                                      ),
                                    ),
                                    Transform.scale(
                                      scale: 1 + pulse * 0.04,
                                      child: Container(
                                        width: 46,
                                        height: 46,
                                        decoration: BoxDecoration(
                                          borderRadius: BorderRadius.circular(14),
                                          gradient: LinearGradient(
                                            begin: Alignment.topLeft,
                                            end: Alignment.bottomRight,
                                            colors: _accent,
                                          ),
                                          boxShadow: [
                                            BoxShadow(
                                              color: _accent.first.withValues(alpha: 0.45 + pulse * 0.2),
                                              blurRadius: 18,
                                              offset: const Offset(0, 6),
                                            ),
                                          ],
                                        ),
                                        child: Icon(
                                          deck.isLockedTemplateDoc ? Icons.description_rounded : Icons.slideshow_rounded,
                                          color: Colors.white,
                                          size: 22,
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                const SizedBox(height: 10),
                                Text(
                                  'PRESENTATION',
                                  textAlign: TextAlign.center,
                                  style: TextStyle(
                                    color: _accent.first.withValues(alpha: 0.85 + pulse * 0.15),
                                    fontSize: 10,
                                    fontWeight: FontWeight.w800,
                                    letterSpacing: 1.4,
                                  ),
                                ),
                                const SizedBox(height: 5),
                                Text(
                                  deck.name,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  textAlign: TextAlign.center,
                                  style: const TextStyle(
                                    color: Colors.white,
                                    fontWeight: FontWeight.w800,
                                    fontSize: 16,
                                    height: 1.2,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  _subtitle,
                                  textAlign: TextAlign.center,
                                  style: const TextStyle(
                                    color: Color(0xFF94A3B8),
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    height: 1.2,
                                  ),
                                ),
                                const SizedBox(height: 14),
                                if (deck.transferReceived) ...[
                                  Text(
                                    deck.adminShareEditOpen
                                        ? 'Shared by admin · editable for 4 hours'
                                        : 'Received copy · print or download only',
                                    textAlign: TextAlign.center,
                                    style: TextStyle(
                                      color: _accent.first.withValues(alpha: 0.9),
                                      fontSize: 11,
                                      fontWeight: FontWeight.w700,
                                    ),
                                  ),
                                  const SizedBox(height: 12),
                                ],
                                _DeckActionTile(
                                  icon: Icons.picture_as_pdf_outlined,
                                  label: 'Download PDF',
                                  value: 'pdf',
                                  tint: const Color(0xFF3B82F6),
                                  enter: _stagger(0),
                                ),
                                if ((!deck.transferReceived || deck.adminShareEditOpen) &&
                                    ngmyHatiIsTransferableDeck(deck)) ...[
                                  const SizedBox(height: 6),
                                  _DeckActionTile(
                                    icon: Icons.swap_horiz_rounded,
                                    label: 'Transfer to ${ngmyHatiTransferPartnerTitle(deck.deckKind ?? '')}',
                                    value: 'transfer_hati',
                                    tint: const Color(0xFF10B981),
                                    enter: _stagger(1),
                                  ),
                                ],
                                if (!deck.transferReceived) ...[
                                  const SizedBox(height: 6),
                                  _DeckActionTile(
                                    icon: Icons.drive_file_rename_outline_rounded,
                                    label: 'Rename presentation',
                                    value: 'rename',
                                    tint: const Color(0xFF6366F1),
                                    enter: _stagger(ngmyHatiIsTransferableDeck(deck) ? 2 : 1),
                                  ),
                                  const SizedBox(height: 6),
                                  _DeckActionTile(
                                    icon: Icons.content_copy_outlined,
                                    label: 'Duplicate',
                                    value: 'duplicate',
                                    tint: const Color(0xFF8B5CF6),
                                    enter: _stagger(ngmyHatiIsTransferableDeck(deck) ? 3 : 2),
                                  ),
                                ],
                                // The leadership oath paper: only the app admin can delete it - and then it is gone for everyone.
                                if (!ngmyIsHatiKiapoUongoziDeck(deck.deckKind) || widget.isAdmin) ...[
                                  const SizedBox(height: 8),
                                  _DeckActionTile(
                                    icon: Icons.delete_outline_rounded,
                                    label: ngmyIsHatiKiapoUongoziDeck(deck.deckKind) ? 'Delete for everyone' : 'Delete presentation',
                                    value: 'delete',
                                    tint: const Color(0xFFEF4444),
                                    destructive: true,
                                    enter: _stagger(deck.transferReceived ? 1 : (ngmyHatiIsTransferableDeck(deck) ? 4 : 3)),
                                  ),
                                ],
                                const SizedBox(height: 4),
                                Transform.translate(
                                  offset: Offset(0, (1 - _stagger(deck.transferReceived ? 2 : (ngmyHatiIsTransferableDeck(deck) ? 5 : 4))) * 8),
                                  child: Opacity(
                                    opacity: _stagger(deck.transferReceived ? 2 : (ngmyHatiIsTransferableDeck(deck) ? 5 : 4)),
                                    child: TextButton(
                                      onPressed: () => Navigator.pop(context),
                                      style: TextButton.styleFrom(
                                        foregroundColor: const Color(0xFF94A3B8),
                                        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 6),
                                        minimumSize: Size.zero,
                                        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                                      ),
                                      child: const Text('Cancel', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 13)),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}

class _DeleteDeckDialog extends StatelessWidget {
  const _DeleteDeckDialog({required this.deckName});

  final String deckName;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 44),
        child: Material(
          color: Colors.transparent,
          child: Container(
            constraints: const BoxConstraints(maxWidth: 320),
            decoration: BoxDecoration(
              color: const Color(0xFF111827),
              borderRadius: BorderRadius.circular(22),
              border: Border.all(color: const Color(0xFF334155), width: 1),
              boxShadow: const [
                BoxShadow(color: Color(0x80000000), blurRadius: 28, offset: Offset(0, 16)),
              ],
            ),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(22),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(22, 24, 22, 0),
                    child: Column(
                      children: [
                        Container(
                          width: 52,
                          height: 52,
                          decoration: BoxDecoration(
                            color: const Color(0xFFEF4444).withValues(alpha: 0.12),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          child: const Icon(Icons.delete_outline_rounded, color: Color(0xFFEF4444), size: 26),
                        ),
                        const SizedBox(height: 16),
                        const Text(
                          'Delete presentation?',
                          textAlign: TextAlign.center,
                          style: TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 18, height: 1.25),
                        ),
                        const SizedBox(height: 10),
                        Text(
                          '"$deckName" will be permanently removed. This cannot be undone.',
                          textAlign: TextAlign.center,
                          style: const TextStyle(color: Color(0xFF94A3B8), fontWeight: FontWeight.w600, fontSize: 14, height: 1.45),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 22),
                  const Divider(height: 1, thickness: 1, color: Color(0xFF1E293B)),
                  Row(
                    children: [
                      Expanded(
                        child: TextButton(
                          onPressed: () => Navigator.pop(context, false),
                          style: TextButton.styleFrom(
                            foregroundColor: const Color(0xFF94A3B8),
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: const RoundedRectangleBorder(),
                          ),
                          child: const Text('Cancel', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                        ),
                      ),
                      Container(width: 1, height: 48, color: const Color(0xFF1E293B)),
                      Expanded(
                        child: TextButton(
                          onPressed: () => Navigator.pop(context, true),
                          style: TextButton.styleFrom(
                            foregroundColor: const Color(0xFFEF4444),
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: const RoundedRectangleBorder(),
                          ),
                          child: const Text('Delete', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15)),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _DeckActionTile extends StatefulWidget {
  const _DeckActionTile({
    required this.icon,
    required this.label,
    required this.value,
    required this.tint,
    required this.enter,
    this.destructive = false,
  });

  final IconData icon;
  final String label;
  final String value;
  final Color tint;
  final double enter;
  final bool destructive;

  @override
  State<_DeckActionTile> createState() => _DeckActionTileState();
}

class _DeckActionTileState extends State<_DeckActionTile> {
  bool _pressed = false;

  @override
  Widget build(BuildContext context) {
    final tint = widget.tint;
    final destructive = widget.destructive;
    final enter = widget.enter;
    return Transform.translate(
      offset: Offset(0, (1 - enter) * 16),
      child: Opacity(
        opacity: enter,
        child: GestureDetector(
          onTapDown: (_) => setState(() => _pressed = true),
          onTapUp: (_) => setState(() => _pressed = false),
          onTapCancel: () => setState(() => _pressed = false),
          onTap: () => Navigator.pop(context, widget.value),
          child: AnimatedScale(
            scale: _pressed ? 0.96 : 1,
            duration: const Duration(milliseconds: 120),
            curve: Curves.easeOutCubic,
            child: AnimatedContainer(
              duration: const Duration(milliseconds: 180),
              width: double.infinity,
              padding: const EdgeInsets.symmetric(vertical: 9, horizontal: 12),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(12),
                color: tint.withValues(alpha: destructive ? 0.1 + (_pressed ? 0.06 : 0) : 0.08 + (_pressed ? 0.05 : 0)),
                border: Border.all(color: tint.withValues(alpha: destructive ? 0.34 : 0.28)),
                boxShadow: _pressed
                    ? []
                    : [
                        BoxShadow(
                          color: tint.withValues(alpha: 0.08),
                          blurRadius: 8,
                          offset: const Offset(0, 2),
                        ),
                      ],
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 32,
                    height: 32,
                    decoration: BoxDecoration(
                      color: tint.withValues(alpha: destructive ? 0.16 : 0.14),
                      borderRadius: BorderRadius.circular(9),
                    ),
                    child: Icon(widget.icon, color: tint, size: 18),
                  ),
                  const SizedBox(width: 10),
                  Flexible(
                    child: Text(
                      widget.label,
                      textAlign: TextAlign.center,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        color: destructive ? const Color(0xFFFCA5A5) : Colors.white,
                        fontWeight: FontWeight.w700,
                        fontSize: 13,
                        height: 1.2,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _DocumentCategoryTile extends StatelessWidget {
  const _DocumentCategoryTile({
    required this.icon,
    required this.colors,
    required this.title,
    required this.subtitle,
    required this.onTap,
  });

  final IconData icon;
  final List<Color> colors;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.white.withValues(alpha: 0.04),
      borderRadius: BorderRadius.circular(16),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
          child: Row(
            children: [
              Container(
                width: 46,
                height: 46,
                decoration: BoxDecoration(
                  gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: colors),
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: Colors.white.withValues(alpha: 0.5), width: 1.2),
                ),
                child: Icon(icon, color: Colors.white, size: 22),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 15)),
                    const SizedBox(height: 2),
                    Text(subtitle, style: TextStyle(color: Colors.white.withValues(alpha: 0.55), fontSize: 12)),
                  ],
                ),
              ),
              Icon(Icons.chevron_right_rounded, color: Colors.white.withValues(alpha: 0.4)),
            ],
          ),
        ),
      ),
    );
  }
}

class _NgmySlideshowPage extends StatefulWidget {
  const _NgmySlideshowPage({required this.deck, this.startIndex = 0});
  final NgmySlideDeck deck;
  final int startIndex;

  @override
  State<_NgmySlideshowPage> createState() => _NgmySlideshowPageState();
}

class _NgmySlideshowPageState extends State<_NgmySlideshowPage> with SingleTickerProviderStateMixin {
  late int _index;
  NgmySlideTransition _lastTransition = NgmySlideTransition.fade;
  Timer? _autoTimer;
  bool _autoPlaying = true;
  /// Locked: every button and number is hidden — only the slides show.
  /// Double-tap the top-right corner (where "Auto 5s" is) to lock / unlock.
  /// Remembered for the next time Play is pressed.
  static bool _locked = false;

  bool get _cinematic => widget.deck.cinematic;

  /// Video motion: the morph from [_morphFrom] into the current slide.
  late final AnimationController _morph = AnimationController(vsync: this, duration: const Duration(milliseconds: 1250));
  int? _morphFrom;

  void _startMorph(int from) {
    if (!_cinematic) return;
    _morphFrom = from;
    _morph.forward(from: 0);
  }

  @override
  void initState() {
    super.initState();
    _index = widget.startIndex.clamp(0, widget.deck.slides.length - 1);
    NgmyElevenLabsTts.active.addListener(_onVoiceChanged);
    SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);
    ngmyEnterFullscreen();
    _scheduleAutoAdvance();
  }

  @override
  void dispose() {
    NgmyElevenLabsTts.active.removeListener(_onVoiceChanged);
    if (_listenOn) NgmyElevenLabsTts.stop();
    _autoTimer?.cancel();
    _morph.dispose();
    _finaleTimer?.cancel();
    SystemChrome.setEnabledSystemUIMode(SystemUiMode.edgeToEdge);
    ngmyExitFullscreen();
    super.dispose();
  }

  void _toggleLock() {
    HapticFeedback.mediumImpact();
    setState(() => _locked = !_locked);
    final messenger = ScaffoldMessenger.of(context)..hideCurrentSnackBar();
    if (_locked) {
      messenger.showSnackBar(const SnackBar(
        content: Text('Buttons hidden. Double-tap the top-right corner to show them again.'),
        duration: Duration(milliseconds: 1800),
        behavior: SnackBarBehavior.floating,
      ));
    }
  }


  void _scheduleAutoAdvance() {
    _autoTimer?.cancel();
    _waitForVoice = false;
    if (!_autoPlaying || _finale) {
      if (_listenOn && _finale) unawaited(NgmyElevenLabsTts.stop());
      return;
    }
    _readSlide();
    final seconds = widget.deck.durationForSlide(_index).clamp(1, 120);
    _autoTimer = Timer(Duration(seconds: seconds), () {
      if (!mounted || !_autoPlaying) return;
      // Listen is on and the voice is still reading this slide: move on when it has finished.
      if (_listenOn && NgmyElevenLabsTts.isSpeaking(_voiceKey)) {
        _waitForVoice = true;
        return;
      }
      _advance();
    });
  }

  void _advance() {
    // Non-stop decks go back to the first slide after the last one.
    if (_index < widget.deck.slides.length - 1 || widget.deck.loop || _hasFinale) {
      _next();
    }
  }

  void _toggleAuto() {
    setState(() => _autoPlaying = !_autoPlaying);
    if (_autoPlaying) {
      _scheduleAutoAdvance();
    } else {
      _autoTimer?.cancel();
      _waitForVoice = false;
      // Paused: the voice stops too, and starts again from this slide on Play.
      if (_listenOn) unawaited(NgmyElevenLabsTts.stop());
    }
  }

  // ── Listen: the voice reads every slide while the show plays ──
  /// On: each slide is read aloud while the show plays (never while it is paused).
  bool _listenOn = false;
  bool _waitForVoice = false;
  String _voiceKey = '';
  int _reads = 0;

  /// The words of a slide, top to bottom: its title, then its text boxes.
  String _slideWords(NgmySlide slide) {
    final boxes = slide.elements.where((e) => e.type == NgmySlideElementType.text && e.text.trim().isNotEmpty).toList()
      ..sort((a, b) => a.y.compareTo(b.y));
    final parts = <String>[
      for (final e in boxes) e.text.replaceAll('*', '').trim(),
    ];
    if (slide.title.trim().isNotEmpty && !parts.any((p) => p.contains(slide.title.trim()))) parts.insert(0, slide.title.trim());
    return parts.join('.\n');
  }

  void _readSlide() {
    if (!_listenOn || !_autoPlaying || _finale) return;
    final words = _slideWords(widget.deck.slides[_index]);
    // A new name every time, so reading the same slide again (a one-slide loop) never counts as a tap to stop.
    _voiceKey = 'slides-${identityHashCode(widget.deck)}-$_index-${_reads++}';
    if (words.trim().isEmpty) {
      unawaited(NgmyElevenLabsTts.stop());
      return;
    }
    unawaited(NgmyElevenLabsTts.speak(text: words, langCode: 'en', key: _voiceKey).then((r) {
      if (r.error != null && mounted) {
        ScaffoldMessenger.of(context)
          ..hideCurrentSnackBar()
          ..showSnackBar(SnackBar(content: Text(r.error!), duration: const Duration(seconds: 3)));
      }
    }));
  }

  void _onVoiceChanged() {
    // The voice finished this slide after its time was up: go to the next slide now.
    if (!mounted || !_waitForVoice) return;
    if (NgmyElevenLabsTts.isSpeaking(_voiceKey)) return;
    _waitForVoice = false;
    if (_autoPlaying) _advance();
  }

  void _toggleListen() {
    setState(() => _listenOn = !_listenOn);
    if (_listenOn) {
      // Playing: reads from the slide on the screen now. Paused: waits for Play.
      _readSlide();
      final messenger = ScaffoldMessenger.of(context)..hideCurrentSnackBar();
      if (!_autoPlaying) {
        messenger.showSnackBar(const SnackBar(content: Text('Listen is on. Press Play and the slides are read aloud.'), duration: Duration(milliseconds: 2200), behavior: SnackBarBehavior.floating));
      }
    } else {
      unawaited(NgmyElevenLabsTts.stop());
      if (_waitForVoice) {
        _waitForVoice = false;
        if (_autoPlaying) _advance();
      }
    }
  }

  /// Ending celebration after the last slide (when the deck has one).
  bool _finale = false;
  Timer? _finaleTimer;
  bool get _hasFinale => (widget.deck.finaleStyle ?? '').isNotEmpty;

  void _showFinale() {
    _autoTimer?.cancel();
    setState(() => _finale = true);
    // Non-stop shows celebrate for a while, then start again from the first slide.
    _finaleTimer?.cancel();
    if (widget.deck.loop && _autoPlaying) {
      _finaleTimer = Timer(const Duration(seconds: 9), () {
        if (mounted && _finale) _next();
      });
    }
  }

  void _next() {
    final n = widget.deck.slides.length;
    if (_finale) {
      _finaleTimer?.cancel();
      if (widget.deck.loop) {
        setState(() {
          _finale = false;
          _lastTransition = widget.deck.slides.first.transition;
          _index = 0;
        });
        _scheduleAutoAdvance();
      }
      return;
    }
    if (_index == n - 1 && _hasFinale) {
      _showFinale();
      return;
    }
    if (_index < n - 1 || (widget.deck.loop && n > 1)) {
      final to = (_index + 1) % n;
      final was = _index;
      setState(() {
        _lastTransition = widget.deck.slides[to].transition;
        _index = to;
      });
      _startMorph(was);
      _scheduleAutoAdvance();
    }
  }

  void _prev() {
    final n = widget.deck.slides.length;
    if (_finale) {
      // Without Non-stop the celebration is the end of the show: it keeps playing (close to leave).
      if (!widget.deck.loop) return;
      _finaleTimer?.cancel();
      setState(() => _finale = false);
      _scheduleAutoAdvance();
      return;
    }
    if (_index > 0 || (widget.deck.loop && n > 1)) {
      final from = _index;
      setState(() {
        _lastTransition = widget.deck.slides[from].transition;
        _index = (_index - 1 + n) % n;
      });
      _startMorph(from);
      _scheduleAutoAdvance();
    }
  }

  Widget _slideshowSwitcher(Widget slideContent) {
    if (_lastTransition == NgmySlideTransition.none) {
      return KeyedSubtree(key: ValueKey(_index), child: slideContent);
    }
    final duration = _slideshowTransitionDuration(_lastTransition);
    return AnimatedSwitcher(
      duration: duration,
      layoutBuilder: (currentChild, previousChildren) => Stack(
        fit: StackFit.expand,
        alignment: Alignment.center,
        children: [
          ...previousChildren,
          if (currentChild != null) currentChild,
        ],
      ),
      transitionBuilder: (child, animation) {
        if (animation.status == AnimationStatus.reverse) {
          return FadeTransition(opacity: animation, child: child);
        }
        return _slideshowIncomingTransition(_lastTransition, child, animation);
      },
      child: KeyedSubtree(key: ValueKey(_index), child: slideContent),
    );
  }

  Duration _slideshowTransitionDuration(NgmySlideTransition tr) {
    switch (tr) {
      case NgmySlideTransition.flip:
      case NgmySlideTransition.flipVertical:
      case NgmySlideTransition.rotate3d:
      case NgmySlideTransition.cube:
      case NgmySlideTransition.spiral:
        return const Duration(milliseconds: 550);
      case NgmySlideTransition.bounce:
        return const Duration(milliseconds: 500);
      case NgmySlideTransition.flash:
        return const Duration(milliseconds: 350);
      default:
        return const Duration(milliseconds: 450);
    }
  }

  Widget _slideshowIncomingTransition(NgmySlideTransition tr, Widget child, Animation<double> animation) {
    final curved = CurvedAnimation(parent: animation, curve: Curves.easeOutCubic);
    switch (tr) {
      case NgmySlideTransition.none:
        return child;
      case NgmySlideTransition.fade:
      case NgmySlideTransition.dissolve:
      case NgmySlideTransition.flash:
        return FadeTransition(opacity: curved, child: child);
      case NgmySlideTransition.slideLeft:
      case NgmySlideTransition.push:
        return SlideTransition(position: Tween<Offset>(begin: const Offset(1, 0), end: Offset.zero).animate(curved), child: child);
      case NgmySlideTransition.slideRight:
        return SlideTransition(position: Tween<Offset>(begin: const Offset(-1, 0), end: Offset.zero).animate(curved), child: child);
      case NgmySlideTransition.slideUp:
      case NgmySlideTransition.curtain:
        return SlideTransition(position: Tween<Offset>(begin: const Offset(0, 1), end: Offset.zero).animate(curved), child: child);
      case NgmySlideTransition.slideDown:
        return SlideTransition(position: Tween<Offset>(begin: const Offset(0, -1), end: Offset.zero).animate(curved), child: child);
      case NgmySlideTransition.zoom:
      case NgmySlideTransition.bounce:
        return ScaleTransition(scale: Tween<double>(begin: 0.82, end: 1).animate(curved), child: FadeTransition(opacity: curved, child: child));
      case NgmySlideTransition.zoomOut:
        return ScaleTransition(scale: Tween<double>(begin: 1.18, end: 1).animate(curved), child: FadeTransition(opacity: curved, child: child));
      case NgmySlideTransition.flip:
        return AnimatedBuilder(
          animation: curved,
          child: child,
          builder: (_, c) => Transform(
            alignment: Alignment.center,
            transform: Matrix4.identity()..setEntry(3, 2, 0.001)..rotateY((1 - curved.value) * 1.5708),
            child: Opacity(opacity: curved.value, child: c),
          ),
        );
      case NgmySlideTransition.flipVertical:
        return AnimatedBuilder(
          animation: curved,
          child: child,
          builder: (_, c) => Transform(
            alignment: Alignment.center,
            transform: Matrix4.identity()..setEntry(3, 2, 0.001)..rotateX((1 - curved.value) * 1.5708),
            child: Opacity(opacity: curved.value, child: c),
          ),
        );
      case NgmySlideTransition.rotate3d:
        return AnimatedBuilder(
          animation: curved,
          child: child,
          builder: (_, c) => Transform(
            alignment: Alignment.center,
            transform: Matrix4.identity()
              ..setEntry(3, 2, 0.002)
              ..rotateY(curved.value * 0.8)
              ..rotateX(curved.value * 0.35),
            child: Opacity(opacity: curved.value, child: c),
          ),
        );
      case NgmySlideTransition.cube:
        return AnimatedBuilder(
          animation: curved,
          child: child,
          builder: (_, c) => Transform(
            alignment: Alignment.centerRight,
            transform: Matrix4.identity()
              ..setEntry(3, 2, 0.0025)
              ..rotateY(-curved.value * 1.2),
            child: Opacity(opacity: curved.value, child: c),
          ),
        );
      case NgmySlideTransition.blur:
        return FadeTransition(opacity: curved, child: ScaleTransition(scale: Tween<double>(begin: 1.03, end: 1).animate(curved), child: child));
      case NgmySlideTransition.wipeLeft:
        return ClipRect(
          clipper: _SlideWipeClipper(curved.value),
          child: SlideTransition(position: Tween<Offset>(begin: const Offset(1, 0), end: Offset.zero).animate(curved), child: child),
        );
      case NgmySlideTransition.wipeRight:
        return SlideTransition(position: Tween<Offset>(begin: const Offset(-1, 0), end: Offset.zero).animate(curved), child: child);
      case NgmySlideTransition.spiral:
        return Transform(
          alignment: Alignment.center,
          transform: Matrix4.identity()..rotateZ((1 - curved.value) * 2)..scale(curved.value, curved.value),
          child: Opacity(opacity: curved.value, child: child),
        );
      case NgmySlideTransition.swing:
        return Transform.rotate(angle: (1 - curved.value) * 0.2, child: FadeTransition(opacity: curved, child: child));
    }
  }

  @override
  Widget build(BuildContext context) {
    final slide = widget.deck.slides[_index];
    final Widget body;
    if (_cinematic) {
      // Video motion: one continuous scene. While moving between slides the
      // shared elements morph from one slide into the next; the camera keeps
      // drifting across the whole show without a cut.
      final from = _morphFrom;
      body = ClipRect(
        child: NgmyCinematicCamera(
          child: AnimatedBuilder(
            animation: _morph,
            builder: (context, _) {
              if (from != null && _morph.isAnimating) {
                return NgmySlideMorph(from: widget.deck.slides[from], to: slide, t: _morph.value);
              }
              return NgmySlideAnimatedRender(
                key: ValueKey('cine$_index'),
                slide: slide,
                // The first slide makes its entrance; later ones arrived by morph.
                animate: from == null,
                livingFx: true,
              );
            },
          ),
        ),
      );
    } else {
      final render = SizedBox.expand(child: NgmySlideAnimatedRender(slide: slide, animate: true));
      final slideContent = ColoredBox(color: Color(slide.background), child: ClipRect(child: render));
      body = _slideshowSwitcher(slideContent);
    }
    final pill = Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(color: Colors.black54, borderRadius: BorderRadius.circular(20)),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            _autoPlaying ? 'Auto ${widget.deck.durationForSlide(_index)}s' : 'Manual',
            style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 11),
          ),
          const SizedBox(width: 6),
          const Icon(Icons.lock_open_rounded, color: Colors.white70, size: 13),
        ],
      ),
    );

    return Scaffold(
      // Black around the slide, like a video player.
      backgroundColor: Colors.black,
      body: GestureDetector(
        onTapUp: (d) {
          final w = MediaQuery.sizeOf(context).width;
          if (d.localPosition.dx > w * 0.55) {
            _next();
          } else {
            _prev();
          }
        },
        child: Stack(
          fit: StackFit.expand,
          children: [
            // The slide as big as the screen allows, keeping its shape —
            // or the ending celebration over the whole screen.
            if (_finale)
              Positioned.fill(
                child: NgmyFinaleView(
                  choice: NgmyFinaleChoice(
                    style: widget.deck.finaleStyle ?? '',
                    title: widget.deck.finaleTitle ?? 'NGMY',
                    subtitle: widget.deck.finaleSubtitle ?? '',
                    logo: widget.deck.finaleLogo ?? '',
                  ),
                ),
              )
            else
              Center(
                child: AspectRatio(
                  aspectRatio: widget.deck.aspectValue,
                  child: ClipRect(
                    child: InteractiveViewer(minScale: 1, maxScale: 4, child: body),
                  ),
                ),
              ),
            if (!_locked) ...[
              Positioned(
                top: 12,
                left: 12,
                child: SafeArea(
                  child: Row(
                    children: [
                      IconButton.filled(
                        onPressed: () => Navigator.pop(context),
                        icon: const Icon(Icons.close_rounded),
                        style: IconButton.styleFrom(backgroundColor: Colors.black54),
                      ),
                      const SizedBox(width: 8),
                      IconButton.filled(
                        onPressed: _toggleAuto,
                        icon: Icon(_autoPlaying ? Icons.pause_rounded : Icons.play_arrow_rounded),
                        style: IconButton.styleFrom(backgroundColor: Colors.black54),
                      ),
                      const SizedBox(width: 8),
                      // Listen: reads the slides aloud while the show plays.
                      IconButton.filled(
                        key: const ValueKey('slides-listen'),
                        tooltip: _listenOn ? 'Listen is on' : 'Listen',
                        onPressed: _toggleListen,
                        icon: Icon(_listenOn ? Icons.volume_up_rounded : Icons.volume_off_rounded),
                        style: IconButton.styleFrom(
                          backgroundColor: _listenOn ? const Color(0xFF16A34A) : Colors.black54,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              if (!_finale) Positioned(
                bottom: 16,
                right: 16,
                child: SafeArea(
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                    decoration: BoxDecoration(color: Colors.black54, borderRadius: BorderRadius.circular(20)),
                    child: Text('${_index + 1} / ${widget.deck.slides.length}', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800)),
                  ),
                ),
              ),
            ],
            // Top-right corner: double-tap to hide everything (lock) or bring it back.
            // The spot stays there, invisible, while locked.
            Positioned(
              top: 0,
              right: 0,
              child: SafeArea(
                child: GestureDetector(
                  behavior: HitTestBehavior.opaque,
                  onDoubleTap: _toggleLock,
                  child: Container(
                    width: 150,
                    height: 64,
                    alignment: Alignment.topRight,
                    padding: const EdgeInsets.only(top: 16, right: 16),
                    child: _locked ? const SizedBox.shrink() : pill,
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _HatiTransferSheetScaffold extends StatelessWidget {
  const _HatiTransferSheetScaffold({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFF152033), Color(0xFF121212)],
        ),
      ),
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 18),
          child: child,
        ),
      ),
    );
  }
}

class _SlideWipeClipper extends CustomClipper<Rect> {
  _SlideWipeClipper(this.progress);
  final double progress;

  @override
  Rect getClip(Size size) => Rect.fromLTWH(0, 0, size.width * progress.clamp(0, 1), size.height);

  @override
  bool shouldReclip(covariant _SlideWipeClipper oldClipper) => oldClipper.progress != progress;
}

/// A picture shape as a tile: the shape itself is drawn, with its name under it.
class _LogoShapeTile extends StatelessWidget {
  const _LogoShapeTile({required this.id, required this.label, required this.selected, required this.background, required this.ink, required this.onTap});
  final String id;
  final String label;
  final bool selected;
  final Color background;
  final Color ink;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final radius = switch (id) {
      'circle' => BorderRadius.circular(999),
      'rounded' => BorderRadius.circular(18),
      'arch' => const BorderRadius.vertical(top: Radius.circular(30), bottom: Radius.circular(8)),
      _ => BorderRadius.circular(6),
    };
    return GestureDetector(
      onTap: onTap,
      child: SizedBox(
        width: 78,
        child: Column(
          children: [
            AnimatedContainer(
              duration: const Duration(milliseconds: 160),
              width: 64,
              height: 64,
              decoration: BoxDecoration(
                color: background,
                borderRadius: radius,
                border: Border.all(color: selected ? const Color(0xFF7C3AED) : Colors.transparent, width: 2.5),
              ),
              child: Center(
                child: Container(
                  width: 30,
                  height: 30,
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(colors: [Color(0xFF8B5CF6), Color(0xFFDB2777)]),
                    borderRadius: id == 'circle' ? BorderRadius.circular(999) : BorderRadius.circular(id == 'rounded' ? 9 : 3),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 6),
            Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(color: selected ? const Color(0xFF7C3AED) : ink, fontSize: 11.5, fontWeight: FontWeight.w800),
            ),
          ],
        ),
      ),
    );
  }
}

/// A ring as a round swatch with its own colours; the chosen one has a tick.
class _LogoRingTile extends StatelessWidget {
  const _LogoRingTile({required this.id, required this.label, required this.selected, required this.ink, required this.muted, required this.onTap});
  final String id;
  final String label;
  final bool selected;
  final Color ink;
  final Color muted;
  final VoidCallback onTap;

  static const Map<String, List<Color>> _colours = {
    'gold': [Color(0xFFFDE68A), Color(0xFFD4A017)],
    'platinum': [Color(0xFFF1F5F9), Color(0xFF94A3B8)],
    'glow': [Color(0xFF67E8F9), Color(0xFF2563EB)],
    'rainbow': [Color(0xFFF472B6), Color(0xFF38BDF8), Color(0xFFFACC15)],
    'double': [Color(0xFFCBD5E1), Color(0xFF475569)],
    'neon': [Color(0xFF22D3EE), Color(0xFFA855F7)],
    'framed': [Color(0xFF8B5CF6), Color(0xFF312E81)],
    'rosegold': [Color(0xFFF3C6B5), Color(0xFFB76E79)],
    'jewels': [Color(0xFFF43F5E), Color(0xFF7E22CE)],
    'aurora': [Color(0xFF34D399), Color(0xFF6366F1)],
  };

  @override
  Widget build(BuildContext context) {
    final colours = _colours[id] ?? const [Color(0xFFCBD5E1), Color(0xFF64748B)];
    return GestureDetector(
      onTap: onTap,
      child: SizedBox(
        width: 66,
        child: Column(
          children: [
            Container(
              width: 52,
              height: 52,
              padding: const EdgeInsets.all(4),
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: id == 'none' ? null : LinearGradient(colors: colours),
                color: id == 'none' ? Colors.grey.withValues(alpha: 0.25) : null,
                border: selected ? Border.all(color: const Color(0xFF7C3AED), width: 2.5) : null,
              ),
              child: Container(
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: muted.withValues(alpha: 0.15),
                ),
                child: selected ? const Icon(Icons.check_rounded, color: Colors.white, size: 20) : null,
              ),
            ),
            const SizedBox(height: 6),
            Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              textAlign: TextAlign.center,
              style: TextStyle(color: selected ? const Color(0xFF7C3AED) : ink, fontSize: 10.5, fontWeight: FontWeight.w800),
            ),
          ],
        ),
      ),
    );
  }
}
