'use strict';
window.DefineScript('Queue Editor', { author: 'eurekagliese', version: '6.0', features: { drag_n_drop: true } });

/**
 * Queue Editor for foobar2000 (Spider Monkey Panel / JSplitter)
 * 
 * Features:
 * - Compact single-line rows, or a detailed two-line layout with album art and per-track duration
 * - Album Art View toggle in the footer and context menu, showing its active state in its glyph
 * - Now Playing header card with the current cover, title, artist and length
 * - Restore Last Flushed Queue recovers the last non-empty queue, however it was emptied
 * - Drag to reorder, drag out to remove, or hand off to a system drag for exact playlist positions
 * - Files dropped from Windows Explorer are inserted through a scratch playlist cleaned up on unload
 * - Selection: click, Ctrl-click, Shift-click ranges, marquee drag and full keyboard navigation
 * - Per-row remove button on every row, highlighted on hover and suppressed during a drag
 * - Footer buttons: Save Queue as Playlist, Randomize, Album Art View toggle and Flush
 * - Optional "Queue" playlist mirror, kept in step with the playback queue
 * - Scroll to Now Playing selects and reveals the playing track
 * - Album art loads asynchronously and is cached as 48px thumbnails
 * - Covers for rows that scroll away are evicted lazily, with a neutral placeholder while loading
 * - Appearance matches DUI and CUI colors, with separate main and header fonts and a title format
 *  
 * Changelog:
 * 6.0
 * - Fix: the tooltip is dismissed when the panel unloads.
 * 5.9
 * - Fix: the component version check no longer accepts non-numeric version strings.
 * 5.8
 * - An outdated JSplitter version is now reported on load.
 * 5.7
 * - Footer buttons now act on mouse release instead of mouse press; layout offsets scale with DPI correctly.
 * 5.6
 * - Fix: resizing without arguments no longer breaks the layout, scrolling clamps after resize, the remove-button hover highlight and tooltip update correctly, and randomizing clears the selection.
 * 5.5
 * - Fix: mouse wheel scrolling no longer throws.
 * 5.4
 * - Layout sizes now scale with host DPI via `_scale()` helper.
 * 5.3
 * - Fix: dragging rows back onto the panel no longer duplicates them.
 * - Fix: Home/End move focus to the top/bottom of the queue.
 * - Fix: scrollbar thumb no longer breaks geometry on very short panels.
 * - Fix: compact rows no longer overlap the remove button; flush no longer reloads twice.
 * - Fix: invalid title format no longer throws; promptInput multiline param removed.
 * 5.2
 * - Fixed: drag-and-drop no longer inserts clipboard contents instead of the dragged tracks.
 * 5.1
 * - Fixed: removed invalid `Dispose()` calls so image references are released correctly.
 * 5.0
 * - Feature: updated footer and row buttons with Segoe Fluent Icons.
 * - Feature: the Album Art View button now shows the active view; hover enlarges button icons.
 * - Fix: remove-button glyphs now work with unsupported fonts, and hidden buttons cannot be clicked during drags.
 * - Perf: compact mode skips unnecessary track-duration and text formatting.
 * - Cleanup: split painting and selection logic into helper functions; centralized color handling and property keys.
 * - Note: undo snapshots are skipped above 50,000 queued tracks.
 * - Removed: deleted "Sort All Playlists (A-Z)" because foobar2000 already sorts playlists.
 * - Requirement: buttons use Segoe Fluent Icons; on Windows 10, unsupported glyphs fall back to the row font.
 * 4.9
 * - Feature: added "Restore Last Flushed Queue" to the context menu.
 * - Note: queue snapshots are temporary, do not resume playback, and are replaced by new queue contents.
 * - Note: snapshots are lost when the panel or script reloads; the Auto "Queue" Playlist remains a durable backup.
 * 4.8
 * - Refactor internal logic to reduce code footprint
 * 4.7
 * - Perf: queue rebuilding now triggers one reload instead of one reload per item.
 * - Fix: dragging rows out and back into the panel now works correctly.
 * - Fix: system drag operations advertise only supported COPY and LINK actions.
 * - Fix: drag targets are rejected correctly over the header, footer, and Now Playing card.
 * - Fix: abandoned external drops no longer use an outdated insertion position.
 * - Fix: pressing Enter now plays the focused row, matching double-click behavior.
 * - Fix: selection remains on the correct items after reordering.
 * - Fix: flushing the queue clears the Now Playing card.
 * - Fix: hidden footer buttons are no longer clickable, and short panels position them correctly.
 * - Fix: album-art requests finishing during unload no longer repaint a closed panel.
 * - Fix: FontPicker now receives the window ID and disposes temporary fonts correctly.
 * - Fix: mouse state is reset correctly after scrollbar, footer, and remove-button clicks.
 * - Feature: added `on_font_changed` to refresh fonts when foobar2000 settings change.
 * - Perf: reused list-bound calculations and unified scrolling limits.
 * - Perf: avoided unnecessary title-format evaluations and cached Now Playing text.
 * - Perf: album-art requests are now handled in one visible-art update pass.
 * - Perf: color changes no longer recreate fonts. Unused fonts were removed.
 * - Perf: footer tooltip data is now shared instead of rebuilt on every mouse move.
 * - Cleanup: removed unused options, flags, properties, fallbacks, constants, and duplicate code.
 * - Cleanup: replaced magic numbers with named constants and shared helpers.
 * 4.6
 * - Feature: dragging rows outside the panel now starts a standard system drag when removal is disabled. Tracks can be dropped at exact positions in foobar2000 playlists, and canceling the drag does nothing.
 * - Fix: album art now remains available after queue reordering. Art caches use stable track paths instead of temporary handle objects.
 * 4.5
 * - UI: removed the Love indicator from detailed rows and the Now Playing card.
 * - UI: removed the "Set Header Text..." context-menu option.
 * - Drag & drop: when removal is disabled, dragging rows outside the panel now adds them to the active playlist.
 * - Fix: album art no longer flashes during queue reorders. Cached thumbnails are retained and reused.
 * - Feature: added a lightweight drag preview using the existing thumbnail.
 * 4.4
 * - Context menu: moved UI Appearance and Settings commands into the main context menu.
 * - Footer: updated the Album Art View button icon.
 * - Drag & drop: added "Allow Drag-Outside to Remove," saved as `Queue.AllowDragToRemove`.
 * - Feature: added automatic syncing of the playback queue to a dedicated "Queue" playlist. Enabled by default and saved as `Queue.AutoSyncPlaylist`.
 * 4.3
 * - Footer: replaced Sort with an Album Art View toggle for switching between compact and detailed layouts. Sorting remains available under Settings.
 * 4.2
 * - Fix: album-art drawing no longer crashes when thumbnail creation fails or returns an invalid object. The original image is used as a fallback.
 * 4.1
 * - Fix: album art now supports both async result formats and falls back to the original image when needed.
 * - Perf: only visible rows and the Now Playing track keep cached artwork. Covers are downsampled to 48px and disposed when no longer needed.
 * 4.0
 * - Feature: added Main Font and Header Font pickers under UI Appearance, replacing Set Font Size.
 * - Feature: font settings are saved and separately control list text, headers, and section labels.
 * - Fix: fonts are disposed before recreation, and header heights scale with the selected font size.
 * 3.9
 * - Cleanup: removed smooth scrolling, including momentum physics, edge auto-scroll, its timer, and the Smooth Momentum Scrolling option.
 * - Change: wheel, keyboard, scrollbar, and programmatic scrolling are now immediate.
 * 3.8
 * - Fix: scrolling now reaches the wheel target more quickly and smoothly.
 * - Change: wheel scrolling moves four items per notch, including in instant-scroll mode.
 * 3.7
 * - Removed the session-only "Restore" button (out-of-memory risk from holding queue handle snapshots).
 * - Fixed Now Playing album art never appearing: art is now cached for the playing track even when it is not in the queue, and is no longer evicted on queue changes.
 * - Revamped smooth scrolling: time-based (frame-rate independent) physics with momentum/inertia on the wheel, faster drag edge auto-scroll, and a clean self-terminating animation loop.
 * 3.6
 * - Loved tracks now show a heart icon (was the "LOVED" text) in the Love slot.
 * - Added a "Now playing" caption to the top (Now Playing) card.
 * - Fixed slow smooth scrolling: each wheel notch now moves ~3 items with a quick eased glide.
 * 3.5
 * - Typography: swapped artist/title order (title on top), tighter two-line text via vertical padding, larger duration font.
 * - Added read-only "Love" (MOOD/LOVED) button before the duration.
 * - Restructured into a "Now Playing" card at top + "Next in queue" list below.
 * - Added session-only "Restore" button shown when a cleared queue can be recovered.
 * 3.4
 * - Added detailed view mode: album-art thumbnail, two-row artist/title text, and per-track duration.
 *   Toggle via right-click > UI Appearance > "Detailed (Album Art) View".
 * 3.3
 * - Fixed remove-button hit area being offset by the scrollbar width.
 * - Fixed internal (foobar-to-queue) drag-and-drop being silently rejected on drop.
 * - Fixed auto-scroll halting when the pointer is held still in the edge zone.
 * - Normalized mouse-wheel delta so scroll distance is independent of the API's raw value.
 * - Footer button clicks no longer clear the current selection.
 * 3.2
 * - Feature: Added option to customize the header text.
 * 3.1
 * - Fixed marquee selection bug starting from empty space and reorganized context menu.
 * 3.0
 * - Unified duration and track count visibility under "Show Queue Summary".
 * 2.9
 * - Fixed listBottom reference error and added queue duration indicator.
 * 2.8
 * - Added option to toggle footer visibility.
 * - Removed "Scroll to Now Playing" feature.
 * 2.7
 * - Fixed scrollbar mouse release bug.
 * - Added option to toggle header visibility.
 * 2.6
 * - Set "Slow" scroll preset as hardcoded default.
 * - Removed scroll speed presets from context menu.
 * - Fixed scrollbar dragging by neutralizing momentum velocity during interaction.
 * 2.5
 * - Fixed "bounce-back" snap by syncing scrollTarget during glide.
 * - Reduced default scroll speed and added Slow/Fast presets.
 * 2.4
 * - Fixed smooth scrolling physics by removing paint-loop clamping.
 * - Removed edge fade effects and redundant theme/callback code.
 * 2.3
 * - Added top/bottom fade effect for scrolling area.
 * - Fixed marquee selection bug starting from empty space and reorganized context menu.
 * - Added visual removal indicator when dragging tracks outside the panel.
 * - Retuned smooth scrolling for high responsiveness and better glide.
 * - Fixed momentum direction bug in mouse wheel handling.
 * 2.2
 * - Refined smooth scrolling with edge bounce-back physics.
 * - Merged sort buttons into a single toggle.
 * - Added visual removal indicator when dragging tracks outside the panel.
 * 1.9
 * - Added visual insertion line for external drag-and-drop operations.
 * - Changed sort buttons to sort all playlists by name.
 * - Fixed potential ReferenceError in on_drag_drop.
 * 1.7
 * - Updated updateColors logic to be theme-aware and calculate brightness for contrast.
 * - Added footer buttons for Ascending and Descending sort.
 * - Optimized on_paint by caching fonts and refining GDI text rendering.
 * - Fixed initialization bug where on_init was never called.
 * - Added performance-tier clamping for scroll offsets.
 * 1.6
 * - Verified on_paint efficiency.
 * - Optimized color processing for better contrast.
 * 1.5
 * - Added footer buttons for Save, Randomize, and Flush.
 * - Implemented smooth momentum scrolling.
 * - Added row-specific remove buttons and marquee selection.
 */ 

include('docs/Flags.js');
include('docs/Helpers.js');

const DPI = window.DPI;
function _scale(size) { return Math.round(size * DPI / 72); }

window.DlgCode = DLGC_WANTALLKEYS; // required for arrow keys navigation

// ========================
// MINIMUM COMPONENT VERSION
// ========================

function is_compatible(requiredVersionStr) {
    const required = requiredVersionStr.split('.').map(Number);
    const current = utils.Version.split('.').map(Number);
    const len = Math.max(required.length, current.length);
    for (let i = 0; i < len; i++) {
        const r = required[i] === undefined ? 0 : required[i];
        const c = current[i] === undefined ? 0 : current[i];
        if (isNaN(r) || isNaN(c)) return false;
        if (c > r) return true;
        if (c < r) return false;
    }

    return true;
}

const requiredVersionStr = '4.1.15';
if (!is_compatible(requiredVersionStr)) {
    fb.ShowPopupMessage(
        `This script requires a newer version of JSplitter. ` +
        `\n\nCurrent component version ${utils.Version} is not compatible .` +
        `\n\nPlease update the component to the latest version from https://github.com/dima-lur/jsplitter/releases/latest`);
}

// ===== Constants =====
const DEFAULT_FONT_SIZE = 12;
const DEFAULT_TITLE_FORMAT = '%artist% - %title%';
const ITEM_HEIGHT_PADDING = _scale(11);
const LIST_PADDING_LEFT = _scale(9);
const LIST_OFFSET_TOP = _scale(3);
const LIST_OFFSET_BOTTOM = _scale(3);
const BUTTON_GAP = _scale(4);
const SCROLLBAR_WIDTH = _scale(9);
const BUTTON_HEIGHT = _scale(21);
const BUTTON_WIDTH = _scale(23);
const REMOVE_BTN_WIDTH = _scale(23);
const DRAG_THRESHOLD = _scale(6);
const WHEEL_SCROLL_ITEMS = 3;
const CLEAR_TYPE_HINT = 5;
const FOOTER_HEIGHT = _scale(30);
const BUFFER_PLAYLIST = 'Queue_Drop_Buffer';   // scratch playlist for external file drops
const QUEUE_PLAYLIST_NAME = 'Queue';           // playlist mirrored from the playback queue

const DROPEFFECT_NONE = 0;
const DROPEFFECT_COPY = 1;
const DROPEFFECT_LINK = 4;

// Alpha (0..255) for the translucent overlay fills drawn during a drag.
const ALPHA_HOVER_WASH = 0x55;
const ALPHA_ACCENT_WASH = 0x22;
const ALPHA_ACCENT_EDGE = 0x66;
const ALPHA_TRACK_BG = 0x33;

/**
 * Replaces a color's alpha channel, keeping its RGB. The `& 0x00FFFFFF` is required —
 * without it the color's own alpha byte would be OR-ed with the new one instead of
 * being overwritten.
 * @param {number} color ARGB color
 * @param {number} alpha Replacement alpha, 0..255
 * @returns {number} ARGB color carrying `alpha`
 */
function withAlpha(color, alpha) {
    return color & 0x00FFFFFF | (alpha << 24);
}

// Only the now-playing marker is left in the text-font set. U+25B6 is an ordinary geometric
// shape that Segoe UI covers, so it needs no icon font.
const GLYPH_PLAYING = '\u25B6';     // ▶

// Family used for every button glyph.
const ICON_FONT_FAMILY = 'Segoe Fluent Icons';

// Glyph table for the button icons, keyed by role rather than by button name so the footer
// and the per-row remove button can share one codepoint. The comment after each escape is the
// glyph's name in Microsoft's Segoe Fluent Icons list (learn.microsoft.com, "Segoe Fluent
// Icons font"). The album-art toggle has two entries because it shows the active view with
// its glyph rather than lighting up an accent.
const ICONS = {
    save: '\uE74E',          // Save
    randomize: '\uE8B1',     // Shuffle
    art_compact: '\uE8FD',   // BulletedList
    art_detailed: '\uEB9F',  // Photo2
    dismiss: '\uE711'        // Cancel
};

// ===== View Mode =====
// Persisted as 0/1 under 'Queue.ViewMode'; the key is kept stable on purpose so
// existing installations do not lose their saved layout.
const VIEW_MODE_COMPACT = 0;
const VIEW_MODE_DETAILED = 1;
const ART_SIZE = _scale(30);
const ART_GAP = _scale(8);
const DURATION_WIDTH = _scale(35);
const DETAIL_ROW_VPAD = _scale(6);
const DETAIL_TEXT_VPAD = _scale(8);
const NP_ART_SIZE = _scale(36);
const ART_THUMB = _scale(36);            // cached thumbnail size (rows + Now Playing card)
const MAX_ART_CACHE = 64;       // safety cap; lazy eviction keeps usage near visible+1
// Ceiling for the flush-undo snapshot. The snapshot holds only refcounted handles to
// file_info foobar2000 has already parsed for the queue, so its marginal cost per track is
// a pointer, not the file data — this is a backstop against an absurd queue, not a limit
// any realistic playlist reaches. Past it, Restore is simply not offered.
const MAX_SNAPSHOT_ITEMS = 50000;
// Drag ghost size. Small and pre-rendered once at drag start so the drag loop
// never downscales/decodes a full cover per frame.
const DRAG_PREVIEW_SIZE = 60;
let nqLabelHeight = _scale(17);          // derived from the header font by rebuildFonts()
let npCaptionHeight = _scale(12);

// ===== Properties =====
// Every persisted key in one map, used by both the load below and each save. Each key is
// named after the variable it backs, so a mistyped key can no longer split a setting's
// load and save sides or rename one side only.
const PROP = {
    itemFontSize: 'Theme.ItemFontSize',
    fontFamily: 'Theme.FontFamily',
    headerFontFamily: 'Theme.HeaderFontFamily',
    headerFontSize: 'Theme.HeaderFontSize',
    titleFormatStr: 'Theme.TitleFormat',
    showRemoveBtn: 'Theme.ShowRemoveButton',
    showHeader: 'Theme.ShowHeader',
    showFooter: 'Theme.ShowFooter',
    viewMode: 'Queue.ViewMode',
    allowDragToRemove: 'Queue.AllowDragToRemove',
    autoSyncQueuePlaylist: 'Queue.AutoSyncPlaylist'
};

let itemFontSize = window.GetProperty(PROP.itemFontSize, DEFAULT_FONT_SIZE);
let fontFamily = window.GetProperty(PROP.fontFamily, 'Segoe UI');
let headerFontFamily = window.GetProperty(PROP.headerFontFamily, 'Segoe UI Semibold');
let headerFontSize = window.GetProperty(PROP.headerFontSize, 18);
let titleFormatStr = window.GetProperty(PROP.titleFormatStr, DEFAULT_TITLE_FORMAT);
let showRemoveBtn = window.GetProperty(PROP.showRemoveBtn, true);
let showHeader = window.GetProperty(PROP.showHeader, false);
let showFooter = window.GetProperty(PROP.showFooter, true);
let viewMode = window.GetProperty(PROP.viewMode, VIEW_MODE_DETAILED);
let allowDragToRemove = window.GetProperty(PROP.allowDragToRemove, true);
let autoSyncQueuePlaylist = window.GetProperty(PROP.autoSyncQueuePlaylist, true);

// ===== State =====
let panelWidth = 0;
let panelHeight = 0;
let queue = [];
let selectedIndices = new Set();
let focusedIndex = -1;
let selectionAnchor = -1;
let itemHeight = itemFontSize + ITEM_HEIGHT_PADDING;
let scrollOffset = 0;
let actualHeaderHeight = 0;
let actualFooterHeight = 0;

let mouseDown = false;
let mouseDownOnSelected = false;
let mouseDownX = 0;
let mouseDownY = 0;
let m_x = 0;
let m_y = 0;
let isSelecting = false;
let isMouseOutside = false;
let dragging = false;
let dragStartIndex = -1;
let dragTargetIndex = -1;
let dropTargetIdx = -1;
let scrollbarActive = false;
let scrollbarHover = false;
let hoverIndex = -1;
let hoverBtn = -1;
let hoverRemoveIdx = -1;
let pendingFooterBtn = -1;  // footer button pressed with the mouse, waiting for release

let playingTrackHandle = null;
let syncingQueuePlaylist = false;  // re-entrancy guard for syncQueuePlaylist()
let g_rebuildingQueue = false;     // true while rebuildQueue() transiently empties the queue
// Last non-empty playback-queue contents, kept as the undo point for a flush.
// Handles are lightweight refs to already-parsed file_info (no file data, no JS
// strings), so this costs almost nothing even for very large queues.
let g_snapshot = null;
let g_canRestore = false;          // g_snapshot holds recoverable queue contents
let g_unloaded = false;            // true after on_script_unload; blocks late async work

let titleFormat = fb.TitleFormat(titleFormatStr);
const artistFmt = fb.TitleFormat('%artist%');
const titleFmt = fb.TitleFormat('%title%');
const durationFmt = fb.TitleFormat('%length%');

// Fonts
let itemFont;
let durationFont;
// Button glyph fonts, all Segoe Fluent Icons. Sized relative to itemFontSize (as the single
// Segoe UI Symbol iconFont they replace was) so the icons follow the user's chosen text size.
// iconFont and iconFontSm double as the two hover sizes: footer hover is +4, row-remove
// hover is +2, and the row remove's normal size is itemFontSize — so +2 and +4 are the only
// sizes above the base, and each hover reuses another button's normal font instead of
// allocating a fourth object.
let iconFont;
let iconFontLg;
let iconFontSm;
let headerFont;

// Colors
let colors = {};

// Album-art cache (detailed view mode). Keyed by handle.Path (a stable string) — NOT
// by the handle object: loadQueue() re-reads the playback queue and every item.Handle
// is a fresh wrapper object, so object-keyed lookups would miss after every rebuild
// and the cache would be pointlessly evicted (art vanished after drag reorders).
let g_artCache = new Map();   // handle.Path -> GdiBitmap (downsampled thumbnail)
let g_artPending = new Set();  // handle.Paths with an in-flight async load
let g_placeholder = null;      // neutral tile shown before/without art
let g_queuedHandles = new Set(); // handle.Paths currently in the queue (O(1) membership tests)
let g_liveArtHandles = new Set(); // handle.Paths that must stay cached this frame (visible rows + now playing)
let g_dragPreview = null;       // pre-rendered 60px drag ghost (created once at drag start)
let g_oleDragActive = false;    // true while the Explorer-style system (OLE) drag hand-off runs

// ===== Footer Buttons =====
// `icon` is a key into ICONS, resolved at draw time so this table does not depend on the
// font-availability probe having run first.
const footerButtons = {
    save: { x: 0, y: 0, w: BUTTON_WIDTH, h: BUTTON_HEIGHT, icon: 'save', id: 1 },
    randomize: { x: 0, y: 0, w: BUTTON_WIDTH, h: BUTTON_HEIGHT, icon: 'randomize', id: 2 },
    art: { x: 0, y: 0, w: BUTTON_WIDTH, h: BUTTON_HEIGHT, icon: 'art', id: 4 },
    flush: { x: 0, y: 0, w: BUTTON_WIDTH, h: BUTTON_HEIGHT, icon: 'dismiss', id: 3 },
};

// Tooltip per footer button id. Module-level so on_mouse_move allocates nothing.
const FOOTER_TOOLTIPS = {
    1: 'Save Queue as Playlist',
    2: 'Randomize Queue',
    3: 'Flush Queue',
    4: 'Toggle Album Art View',
};

// Context-menu command ids. Named so the AppendMenuItem calls and the dispatch
// switch can no longer drift apart.
const CMD = {
    FLUSH: 3,
    RANDOMIZE: 2,
    SAVE_PLAYLIST: 8,
    SHOW_HEADER: 14,
    SHOW_FOOTER: 15,
    SHOW_REMOVE_BTN: 9,
    DETAILED_VIEW: 18,
    MAIN_FONT: 6,
    HEADER_FONT: 19,
    TITLE_FORMAT: 7,
    ALLOW_DRAG_REMOVE: 13,
    RESTORE_FLUSHED: 21,
    AUTO_QUEUE_PLAYLIST: 20,
    GOTO_PLAYING: 5,
    CONFIGURE: 999,
};

// Scroll/list bounds, computed once per event by computeListBounds() and read by
// every hit test and draw routine. Avoids allocating a fresh object per call.
let listTop = 0;
let listBottom = 0;
let listHeight = 0;
let listShowScrollbar = false;
let listWidth = 0;
let listRight = 0;

/**
 * Recomputes the list geometry into the module-level scratch values above.
 * Called once at the start of each paint / mouse / drag event, before any
 * hit test or draw routine reads them.
 */
function computeListBounds() {
    listTop = actualHeaderHeight + LIST_OFFSET_TOP;
    listBottom = panelHeight - actualFooterHeight - LIST_OFFSET_BOTTOM;
    listHeight = Math.max(0, listBottom - listTop);
    listShowScrollbar = queue.length * itemHeight > listHeight;
    listWidth = panelWidth - LIST_PADDING_LEFT * 2 - (listShowScrollbar ? SCROLLBAR_WIDTH + _scale(4) : 0);
    listRight = panelWidth - LIST_PADDING_LEFT - (listShowScrollbar ? SCROLLBAR_WIDTH + _scale(4) : 0);
}

/**
 * Maximum scroll offset in item units. Single source of truth for clamping.
 * @returns {number}
 */
function maxScrollItems() {
    const visibleItems = Math.max(1, Math.floor(listHeight / itemHeight));
    return Math.max(0, queue.length - visibleItems);
}

/**
 * Updates theme colors based on current UI theme (DUI/CUI) and brightness.
 */
function updateColors() {
    const isDUI = (window.InstanceType === 1);
    const bg = isDUI ? window.GetColourDUI(1) : window.GetColourCUI(3);
    const txt = isDUI ? window.GetColourDUI(0) : window.GetColourCUI(0);
    const accent = isDUI ? window.GetColourDUI(2) : window.GetColourCUI(4);

    // Calculate brightness to determine contrast colors
    const br = (0.299 * ((bg >> 16) & 0xFF) + 0.587 * ((bg >> 8) & 0xFF) + 0.114 * (bg & 0xFF));
    const isDark = br < 128;

    colors.bg = bg;
    colors.txt = txt;
    colors.accent = accent;

    colors.btnBg = isDark ? RGB(45, 45, 45) : RGB(240, 240, 240);
    colors.btnBorder = isDark ? RGB(70, 70, 70) : RGB(210, 210, 210);
    colors.txtDim = isDark ? RGB(140, 140, 140) : RGB(100, 100, 100);
    colors.headerLine = isDark ? RGB(55, 55, 55) : RGB(220, 220, 220);
    colors.sel = isDark ? RGB(50, 50, 50) : RGB(218, 229, 245);
    colors.scrollbarThumb = accent;
    colors.playingIndicator = isDark ? RGB(0, 255, 100) : RGB(0, 160, 60);
    colors.removeHover = RGB(255, 60, 60);

    ensurePlaceholder();
}

/**
 * (Re)creates the panel's GDI fonts from the currently configured families/sizes.
 * Split out of updateColors() so a mere color or theme change allocates no fonts.
 * The previous font objects are reclaimed by being reassigned below - JSplitter
 * exposes no font release API.
 */
function rebuildFonts() {
    itemFont = gdi.Font(fontFamily, itemFontSize);
    durationFont = gdi.Font(fontFamily, itemFontSize, 1);
    // Footer normal keeps the size the single Segoe UI Symbol iconFont used, so nothing
    // shifts; iconFontLg is the hover bump, mirroring fluent-control-panel.js's 48 -> 54
    // font pair. gdi.Font may fail when the family is absent — Segoe Fluent Icons ships with
    // Windows 11 and is not installed by default on Windows 10 — so each falls back to a
    // font that does exist, which keeps the panel painting (tofu glyphs) instead of throwing
    // a null font into the draw call.
    iconFont = gdi.Font(ICON_FONT_FAMILY, itemFontSize + 2) || itemFont;
    iconFontLg = gdi.Font(ICON_FONT_FAMILY, itemFontSize + 4) || iconFont;
    iconFontSm = gdi.Font(ICON_FONT_FAMILY, itemFontSize) || iconFont;
    headerFont = gdi.Font(headerFontFamily, headerFontSize, 1);

    // Section label heights scale with the header font so a large header font is
    // not clipped.
    nqLabelHeight = Math.max(_scale(17), headerFont.Height + 4);
    npCaptionHeight = Math.max(_scale(12), headerFont.Height + 4);
}

/**
 * (Re)creates / repaints the neutral placeholder tile used for missing album art.
 * Safe to call on every color change; only (re)allocates the image once.
 */
function ensurePlaceholder() {
    if (!g_placeholder) g_placeholder = gdi.CreateImage(ART_SIZE, ART_SIZE);
    const pg = g_placeholder.GetGraphics();
    pg.FillSolidRect(0, 0, ART_SIZE, ART_SIZE, colors.btnBg);
    g_placeholder.ReleaseGraphics(pg);
}

/**
 * Pre-renders the lightweight (~60px) drag ghost used while dragging a row.
 * Built ONCE at drag start from the already-cached 48px thumbnail (or the neutral
 * placeholder when the thumb isn't decoded yet) so the drag loop never downscales or
 * decodes the full-resolution cover per-frame. No GDI objects are allocated in
 * on_paint — this runs only when `dragging` transitions to true. A null handle /
 * missing source leaves the previous preview (if any) untouched.
 * @param {IFbMetadbHandle} [handle] - Row handle whose art the ghost should show
 */
function ensureDragPreview(handle) {
    // on_mouse_move fires repeatedly while the button is held, so keep the ghost
    // until the drag ends rather than rebuilding it per frame.
    if (g_dragPreview) return;
    if (!handle) return;
    const src = g_artCache.get(handle.Path) || g_placeholder;
    if (!src || typeof src.Width !== 'number') return;

    try {
        const prev = gdi.CreateImage(DRAG_PREVIEW_SIZE, DRAG_PREVIEW_SIZE);
        if (typeof prev.Width !== 'number' || typeof prev.Height !== 'number') {
            return;
        }
        const pg = prev.GetGraphics();
        pg.FillSolidRect(0, 0, DRAG_PREVIEW_SIZE, DRAG_PREVIEW_SIZE, colors.bg);
        pg.DrawImage(src, 0, 0, DRAG_PREVIEW_SIZE, DRAG_PREVIEW_SIZE, 0, 0, src.Width, src.Height, 0, 255);
        prev.ReleaseGraphics(pg);
        g_dragPreview = prev;
    } catch (e) {
        g_dragPreview = null;
    }
}

/**
 * Releases the drag ghost. Safe to call unconditionally; it is a no-op when no
 * preview is active.
 */
function disposeDragPreview() {
    g_dragPreview = null;
}

/**
 * Drops the cached bitmap for a handle and removes it from the cache. No-op if the
 * handle is not cached.
 *
 * JSplitter exposes no image release API - ReleaseGraphics() applies to a borrowed
 * graphics context, not to the bitmap - so dropping the last reference is the whole
 * of the release.
 * @param {IFbMetadbHandle} handle
 */
function disposeArt(handleOrKey) {
    // Accepts either an IFbMetadbHandle or a cache key (the handle's Path string).
    const key = (typeof handleOrKey === 'string') ? handleOrKey : (handleOrKey && handleOrKey.Path);
    if (!key) return;
    g_artCache.delete(key);
}

/**
 * Drops every cached bitmap and the placeholder.
 */
function clearArtCache() {
    g_artCache.clear();
    g_placeholder = null;
}

/**
 * Evicts the least-recently-used cached thumbnail (Map preserves insertion order,
 * so the first key is the oldest) and disposes its GDI bitmap. Used to enforce the
 * MAX_ART_CACHE bound so a large queue cannot grow memory without limit.
 */
function evictOldestArt() {
    const oldest = g_artCache.keys().next().value;
    if (oldest !== undefined) disposeArt(oldest);
}

/**
 * Lazy visible-only eviction: disposes any cached bitmap whose handle is no longer
 * "live" (i.e. not currently an on-screen row and not the now-playing track). Called
 * once per paint pass after the live-handle set has been populated.
 */
function pruneArtCache() {
    if (g_rebuildingQueue) return; // never evict while the queue is being rebuilt
    for (const key of g_artCache.keys()) {
        const live = g_liveArtHandles.has(key) ||
            (playingTrackHandle && key === playingTrackHandle.Path);
        if (!live) disposeArt(key);
    }
}

/**
 * Recomputes itemHeight based on the active view mode and current font size.
 */
function recalcItemHeight() {
    itemHeight = (viewMode === VIEW_MODE_DETAILED)
        ? ART_SIZE + DETAIL_ROW_VPAD * 2
        : itemFontSize + ITEM_HEIGHT_PADDING;
}

/**
 * Toggles between the compact list layout and the detailed (album-art) layout,
 * persisting the choice and refreshing geometry. Shared by the footer button and
 * the "Detailed (Album Art) View" context-menu item so both stay in sync.
 */
function toggleAlbumArtView() {
    viewMode = viewMode === VIEW_MODE_DETAILED ? VIEW_MODE_COMPACT : VIEW_MODE_DETAILED;
    window.SetProperty(PROP.viewMode, viewMode);
    recalcItemHeight();
    // loadQueue() only pre-evaluates the fields the active layout draws, so the
    // queue text must be rebuilt when the layout changes.
    loadQueue();
    computeListBounds();
    scrollToSelected();
    window.Repaint();
}

/**
 * Updates header and footer heights based on visibility toggles.
 * The header region now includes the "Now Playing" card plus the
 * "Next in queue" section label.
 */
function updateGeometry() {
    actualHeaderHeight = getNowPlayingHeight() + (showHeader ? nqLabelHeight : 0);
    actualFooterHeight = showFooter ? FOOTER_HEIGHT : 0;
}

/**
 * Initializes fonts and loads the queue.
 */
function initialize() {
    rebuildFonts();
    updateColors();
    // itemHeight must be correct before loadQueue(), because loadQueue() ends in
    // scrollToSelected(), which reads it. The list bounds deliberately are NOT primed
    // here: scrollToSelected() calls computeListBounds() itself, and the host's first
    // on_size() re-derives them with the real panel height.
    recalcItemHeight();
    loadQueue();
    // Seed the undo point from whatever is already queued, so a flush immediately
    // after startup is recoverable too.
    updateQueueSnapshot();
}

/**
 * Updates panel dimensions and positions footer buttons.
 */
function on_size(w, h) {
    // on_size may be called internally without arguments; fall back to window size
    // so panelWidth/panelHeight never become undefined.
    panelWidth = (typeof w === 'number') ? w : window.Width;
    panelHeight = (typeof h === 'number') ? h : window.Height;
    recalcItemHeight();
    updateGeometry();
    computeListBounds();
    scrollOffset = Math.max(0, Math.min(maxScrollItems(), scrollOffset));

    // Footer button row. When the footer is hidden actualFooterHeight is 0, which
    // would place the (undrawn) buttons over the bottom edge of the panel — they
    // would still be clickable, hence the explicit clamp plus the showFooter guard
    // in hitFooterButton().
    const btnY = showFooter
        ? panelHeight - actualFooterHeight + (actualFooterHeight - BUTTON_HEIGHT) / 2
        : panelHeight - BUTTON_HEIGHT;

    footerButtons.art.x = _scale(9);
    footerButtons.art.y = btnY;

    footerButtons.flush.x = panelWidth - BUTTON_WIDTH - _scale(9);
    footerButtons.flush.y = btnY;
    footerButtons.randomize.x = footerButtons.flush.x - BUTTON_WIDTH - BUTTON_GAP;
    footerButtons.randomize.y = btnY;
    footerButtons.save.x = footerButtons.randomize.x - BUTTON_WIDTH - BUTTON_GAP;
    footerButtons.save.y = btnY;
}

// ===== Event Handlers =====

function on_playback_queue_changed() {
    // rebuildQueue() replaces the queue item-by-item; FlushPlaybackQueue and every
    // AddItemToPlaybackQueue fire this callback. Without this guard a 500-track
    // reorder caused ~1000 full queue reloads plus ~1000 rewrites of the mirrored
    // "Queue" playlist. rebuildQueue() performs a single loadQueue() itself when it
    // is done, so skipping here collapses the rebuild to exactly one reload.
    if (g_rebuildingQueue) return;

    loadQueue();
    updateQueueSnapshot();
    syncQueuePlaylist();
    window.Repaint();
}

function on_playback_new_track(metadb) {
    // Release the previous track's cached art if it is no longer in the queue.
    if (playingTrackHandle && !g_queuedHandles.has(playingTrackHandle.Path)) {
        disposeArt(playingTrackHandle);
    }
    playingTrackHandle = metadb;
    updateNowPlayingText(metadb);
    computeListBounds();
    window.Repaint();
}

function on_playback_stop(reason) {
    if (playingTrackHandle && !g_queuedHandles.has(playingTrackHandle.Path)) {
        disposeArt(playingTrackHandle);
    }
    playingTrackHandle = null;
    updateNowPlayingText(null);
    window.Repaint();
}

/**
 * Returns the index of the item at the given coordinates, or -1 if none.
 * Requires computeListBounds() to have run for the current event.
 */
function itemAt(x, y) {
    if (x < LIST_PADDING_LEFT || x >= listRight || y < listTop || y >= listBottom) {
        return -1;
    }
    const index = Math.floor((y - listTop) / itemHeight + scrollOffset);
    return index >= 0 && index < queue.length ? index : -1;
}

/**
 * Checks if coordinates are over the queue list area.
 * Requires computeListBounds() to have run for the current event.
 */
function isOverQueueList(x, y) {
    return x >= LIST_PADDING_LEFT && x < listRight && y >= listTop && y < listBottom;
}

function on_paint(gr) {
    gr.SetTextRenderingHint(CLEAR_TYPE_HINT);
    gr.FillSolidRect(0, 0, panelWidth, panelHeight, colors.bg);

    // Reset the set of handles that must stay cached this frame (lazy visible-only).
    g_liveArtHandles.clear();
    if (playingTrackHandle) g_liveArtHandles.add(playingTrackHandle.Path);

    // Every draw helper below reads the module-level list bounds, so this call is the
    // single place the frame's geometry is established.
    computeListBounds();
    const startIndex = Math.max(0, Math.floor(Math.min(maxScrollItems(), scrollOffset)));
    const endIndex = Math.min(queue.length, startIndex + Math.ceil(listHeight / itemHeight) + 1);

    if (!queue.length) {
        gr.GdiDrawText('Queue is empty. Add tracks to the playback queue or drag them here.',
            itemFont, colors.txtDim, LIST_PADDING_LEFT, listTop + _scale(3),
            panelWidth - LIST_PADDING_LEFT * 2, itemHeight * 3,
            DT_LEFT | DT_TOP | DT_WORDBREAK | DT_NOPREFIX);
    } else {
        // Register the visible handles and start any missing art loads in one pass,
        // before drawing. requestAlbumArt() creates a Promise per miss, so it must
        // not be called from inside the per-row draw loop.
        if (viewMode === VIEW_MODE_DETAILED) pumpVisibleArt(startIndex, endIndex);

        for (let i = startIndex; i < endIndex; i++) {
            const item = queue[i];
            const rowY = listTop + (i - scrollOffset) * itemHeight;
            const rowRect = [LIST_PADDING_LEFT, rowY, listWidth, itemHeight];

            if (i === hoverIndex && !dragging) {
                gr.FillSolidRect(rowRect[0], rowRect[1], rowRect[2], rowRect[3], withAlpha(colors.sel, ALPHA_HOVER_WASH));
            }

            if (selectedIndices.has(i)) {
                gr.FillSolidRect(rowRect[0], rowRect[1], rowRect[2], rowRect[3], colors.sel);
            }

            if (viewMode === VIEW_MODE_DETAILED) {
                drawDetailedRow(gr, item, i, rowRect);
            } else {
                drawCompactRow(gr, item, i, rowRect);
            }
        }
    }

    drawDragOutsideOverlay(gr);
    drawScrollbar(gr);
    drawInsertionLine(gr);
    drawMarquee(gr);

    // Draw "Now Playing" card + "Next in queue" section label (top region)
    if (showHeader) {
        drawNowPlayingCard(gr);
    }

    // Draw Footer
    if (showFooter) {
        gr.FillSolidRect(0, panelHeight - FOOTER_HEIGHT, panelWidth, FOOTER_HEIGHT, colors.bg);
        gr.DrawLine(0, panelHeight - FOOTER_HEIGHT, panelWidth, panelHeight - FOOTER_HEIGHT, _scale(1), colors.headerLine);
        drawFooterButtons(gr);
    }

    // Top-most, so the ghost floats above the rows, the overlay and the footer.
    drawDragGhost(gr);

    // Lazy visible-only eviction: drop cached art for rows no longer on screen.
    pruneArtCache();
}

// The five helpers below cover the frame's non-row content. They take only `gr` and read
// the module-level list bounds that on_paint's computeListBounds() has just refreshed,
// which is the same contract every hit test already uses.

/**
 * Full-list overlay shown while a drag leaves the panel: a red "release to remove" wash,
 * or an accent "drop onto a playlist" wash when removal is not allowed.
 * @param {GdiGraphics} gr Graphics context
 */
function drawDragOutsideOverlay(gr) {
    if (!dragging || !isMouseOutside) return;
    if (allowDragToRemove) {
        gr.FillSolidRect(LIST_PADDING_LEFT, listTop, listWidth, listHeight, RGBA(255, 60, 60, 30));
        gr.GdiDrawText('RELEASE OUTSIDE TO REMOVE', itemFont, colors.removeHover,
            LIST_PADDING_LEFT, listTop, listWidth, listHeight,
            DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
    } else {
        gr.FillSolidRect(LIST_PADDING_LEFT, listTop, listWidth, listHeight, withAlpha(colors.accent, ALPHA_ACCENT_WASH));
        gr.GdiDrawText('DROP ONTO A PLAYLIST TO INSERT AT POSITION', itemFont, colors.accent,
            LIST_PADDING_LEFT, listTop, listWidth, listHeight,
            DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
    }
}

/**
 * Vertical scrollbar: a translucent track plus a proportional thumb that brightens on
 * hover or while being dragged.
 * @param {GdiGraphics} gr Graphics context
 */
function drawScrollbar(gr) {
    const maxScroll = maxScrollItems();
    if (!listShowScrollbar || maxScroll <= 0) return;

    const thumbH = Math.max(_scale(20), (listHeight / (queue.length * itemHeight)) * listHeight);
    const thumbY = listTop + (scrollOffset / maxScroll) * (listHeight - thumbH);
    const scrollX = panelWidth - LIST_PADDING_LEFT - SCROLLBAR_WIDTH;
    const thumbColor = (scrollbarHover || scrollbarActive) ? colors.scrollbarThumb : colors.btnBg;
    gr.FillSolidRect(scrollX, listTop, SCROLLBAR_WIDTH, listHeight, withAlpha(colors.btnBg, ALPHA_TRACK_BG));
    gr.FillSolidRect(scrollX, thumbY, SCROLLBAR_WIDTH, thumbH, thumbColor);
}

/**
 * Horizontal insertion line marking where a reordered row would land. Skipped when the
 * target row has scrolled out of the list area.
 * @param {GdiGraphics} gr Graphics context
 */
function drawInsertionLine(gr) {
    if (dragTargetIndex === -1) return;
    const lineY = listTop + (dragTargetIndex - scrollOffset) * itemHeight;
    if (lineY < listTop || lineY > listBottom) return;
    gr.FillSolidRect(LIST_PADDING_LEFT, lineY - _scale(1), listWidth, _scale(2), colors.accent);
}

/**
 * Translucent marquee rectangle spanning the drag from the press point to the cursor,
 * clamped vertically to the list area.
 * @param {GdiGraphics} gr Graphics context
 */
function drawMarquee(gr) {
    if (!isSelecting) return;
    const x = Math.min(mouseDownX, m_x);
    const y = Math.max(listTop, Math.min(listBottom, Math.min(mouseDownY, m_y)));
    const w = Math.abs(m_x - mouseDownX);
    const h = Math.min(listBottom - y, Math.abs(m_y - mouseDownY));
    gr.FillSolidRect(x, y, w, h, withAlpha(colors.accent, ALPHA_ACCENT_WASH));
    gr.DrawRect(x, y, w, h, _scale(1), withAlpha(colors.accent, ALPHA_ACCENT_EDGE));
}

/**
 * Follows the cursor while dragging a row, using the ghost pre-rendered once at drag
 * start, so no image is allocated or downscaled per frame.
 * @param {GdiGraphics} gr Graphics context
 */
function drawDragGhost(gr) {
    if (!dragging || !g_dragPreview || typeof g_dragPreview.Width !== 'number') return;
    const off = _scale(6);
    const edge = _scale(2);
    // Keep the ghost fully inside the panel.
    const px = Math.max(edge, Math.min(panelWidth - DRAG_PREVIEW_SIZE - edge, m_x + off));
    const py = Math.max(edge, Math.min(panelHeight - DRAG_PREVIEW_SIZE - edge, m_y - DRAG_PREVIEW_SIZE - off));
    gr.DrawImage(g_dragPreview, px, py, DRAG_PREVIEW_SIZE, DRAG_PREVIEW_SIZE,
        0, 0, DRAG_PREVIEW_SIZE, DRAG_PREVIEW_SIZE, 0, 255);
}

// Draw order is also the hit-test order (left to right).
const FOOTER_ORDER = ['save', 'randomize', 'art', 'flush'];

// What each footer button does, keyed by its id.
const FOOTER_ACTIONS = {
    1: saveQueueAsPlaylist,
    2: randomizeQueue,
    3: flushQueue,
    4: toggleAlbumArtView,
};

/**
 * Hit tests for a footer button. Returns its id, or -1 when the footer is hidden — the
 * buttons are positioned but never drawn in that case, so they must not be clickable
 * either. -1 matches the hoverBtn sentinel.
 * @param {number} x Panel-relative x
 * @param {number} y Panel-relative y
 * @returns {number} Footer button id, or -1
 */
function hitFooterButton(x, y) {
    if (!showFooter) return -1;
    for (const key of FOOTER_ORDER) {
        const b = footerButtons[key];
        if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) return b.id;
    }
    return -1;
}

/**
 * Glyph for the album-art toggle, which shows the active view rather than lighting up an
 * accent: BulletedList for the compact list, Photo2 while album art is shown.
 * @returns {string} Character to draw
 */
function artToggleIcon() {
    return (viewMode === VIEW_MODE_DETAILED) ? ICONS.art_detailed : ICONS.art_compact;
}

/**
 * Draws the footer buttons with hover and active states.
 */
function drawFooterButtons(gr) {
    const radius = _scale(3);
    for (const key of FOOTER_ORDER) {
        const btn = footerButtons[key];
        const isHover = (hoverBtn === btn.id);
        // The album-art toggle conveys its state through its glyph, so no button is ever
        // drawn in an accented "active" style.
        const glyph = (key === 'art') ? artToggleIcon() : ICONS[btn.icon];

        gr.FillRoundRect(btn.x, btn.y, btn.w, btn.h, radius, radius,
            isHover ? withAlpha(colors.accent, ALPHA_TRACK_BG) : colors.btnBg);
        gr.DrawRoundRect(btn.x, btn.y, btn.w, btn.h, radius, radius, 1,
            isHover ? colors.scrollbarThumb : colors.btnBorder);
        // Hover swaps to the larger icon font, matching fluent-control-panel.js, so the glyph
        // grows as well as recoloring. No allocation here — both fonts pre-exist.
        gr.GdiDrawText(glyph, isHover ? iconFontLg : iconFont,
            isHover ? colors.scrollbarThumb : colors.txt,
            btn.x, btn.y, btn.w, btn.h, DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
    }
}

/**
 * Marks visible row handles as "live" for this frame and starts their art loads.
 * Hoisted out of the per-row draw loop so on_paint issues one call, not a
 * Promise per row.
 * @param {number} startIndex First visible row index (inclusive)
 * @param {number} endIndex Last visible row index (exclusive)
 */
function pumpVisibleArt(startIndex, endIndex) {
    for (let i = startIndex; i < endIndex; i++) {
        const item = queue[i];
        if (!item || !item.handle) continue;
        g_liveArtHandles.add(item.handle.Path);
        requestAlbumArt(item.handle);
    }
}

/**
 * Loads art asynchronously and caches a downsampled thumbnail. The thumbnail is built
 * in the callback, so no GDI object is allocated on the calling (paint) thread, and
 * the full-size source is freed straight after. Results that arrive after the row
 * scrolled away are disposed instead of cached.
 * @param {IFbMetadbHandle} handle
 */
function requestAlbumArt(handle) {
    if (!handle || !handle.Path) return;
    const artKey = handle.Path;
    if (g_artCache.has(artKey) || g_artPending.has(artKey)) return;
    g_artPending.add(artKey);
    utils.GetAlbumArtAsyncV2(window.ID, handle, AlbumArtId.front).then(res => {
        g_artPending.delete(artKey);
        // v4.2.2 always resolves an ArtPromiseResult wrapper; `image` is null on failure.
        const img = res ? res.image : null;
        // The script may have been unloaded while this load was in flight — a late
        // Repaint() would target a dead script, so drop the bitmap and bail out.
        if (g_unloaded) {
            return;
        }
        const isLive = g_liveArtHandles.has(artKey) ||
            (playingTrackHandle && playingTrackHandle.Path === artKey) ||
            // During a drag reorder rebuildQueue() transiently empties the queue
            // (FlushPlaybackQueue fires on_playback_queue_changed → loadQueue), so a
            // thumbnail that resolves mid-rebuild looks "not live" and would otherwise
            // be disposed + re-fetched (the art flashes/disappears). Retain it while
            // the rebuild guard is set so cached art is re-used instantly.
            g_rebuildingQueue;
        // Reject anything that isn't a usable GdiBitmap (avoids drawing invalid objects).
        if (!img || typeof img.Width !== 'number' || typeof img.Height !== 'number') {
            return;
        }
        if (!isLive) {
            // No longer needed (scrolled away / stopped) — don't cache it.
            return;
        }

        // Try to downsample the (potentially large) cover into a small cached thumbnail
        // to save memory. Only keep the thumbnail if it is a valid GdiBitmap; otherwise
        // fall back to the original image (which is known to be drawable).
        let bmp = null;
        try {
            const thumb = gdi.CreateImage(ART_THUMB, ART_THUMB);
            if (typeof thumb.Width === 'number' && typeof thumb.Height === 'number') {
                const tg = thumb.GetGraphics();
                tg.DrawImage(img, 0, 0, ART_THUMB, ART_THUMB, 0, 0, img.Width, img.Height, 0, 255);
                thumb.ReleaseGraphics(tg);
                bmp = thumb;
            } else {
                bmp = img;
            }
        } catch (e) {
            bmp = img; // fallback: keep original so art still shows
        }
        if (!bmp) return;
        // Enforce the LRU safety cap before inserting.
        if (g_artCache.size >= MAX_ART_CACHE) evictOldestArt();
        g_artCache.set(artKey, bmp); // moves key to the "most recent" end
        window.Repaint();
    }).catch(() => {
        g_artPending.delete(artKey);
    });
}

/**
 * Draws the per-row "remove from queue" button, shared by the compact and detailed
 * row renderers. Suppressed while dragging and when the option is disabled.
 * @param {GdiGraphics} gr Graphics context
 * @param {number[]} rowRect [x, y, width, height] of the row
 * @param {number} index Row index, used for the hover highlight
 */
function drawRemoveButton(gr, rowRect, index) {
    if (dragging || !showRemoveBtn) return;
    const removeBtnX = rowRect[0] + rowRect[2] - REMOVE_BTN_WIDTH;
    const isHoverRemove = (index === hoverRemoveIdx);
    gr.GdiDrawText(ICONS.dismiss, isHoverRemove ? iconFont : iconFontSm,
        isHoverRemove ? colors.removeHover : colors.txtDim,
        removeBtnX, rowRect[1], REMOVE_BTN_WIDTH, rowRect[3],
        DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
}

/**
 * Horizontal offset of the row's remove button (0 when it is not shown), so the
 * text/duration widths can make room for it.
 * @returns {number}
 */
function removeButtonWidth() {
    return (!dragging && showRemoveBtn) ? REMOVE_BTN_WIDTH : 0;
}

/**
 * Left edge of the per-row remove button in list-area coordinates, i.e. just inside the
 * right-hand text/duration block. Shared by the click hit test in on_mouse_lbtn_down and
 * the hover hit test in on_mouse_move. (The `removeBtnX` local inside drawRemoveButton is a
 * different, row-relative value.)
 * @returns {number}
 */
function listRemoveButtonX() {
    return LIST_PADDING_LEFT + listWidth - REMOVE_BTN_WIDTH;
}

/**
 * Renders a single queue row in the legacy compact (single-line) layout.
 */
function drawCompactRow(gr, item, index, rowRect) {
    const displayPrefix = playingTrackHandle && item.handle.Compare(playingTrackHandle)
        ? GLYPH_PLAYING + ' '
        : (index + 1) + '. ';

    const textW = rowRect[2] - _scale(16) - removeButtonWidth();
    gr.GdiDrawText(displayPrefix + item.text, itemFont, colors.txt, rowRect[0] + _scale(6), rowRect[1], textW, rowRect[3], DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);

    drawRemoveButton(gr, rowRect, index);
}

/**
 * Renders a single queue row in the detailed layout:
 *   [ album art | artist (top) / title (bottom) | duration ] [ remove ]
 */
function drawDetailedRow(gr, item, index, rowRect) {
    const isPlaying = playingTrackHandle && item.handle.Compare(playingTrackHandle);

    // Left accent bar for the currently playing track
    if (isPlaying) {
        gr.FillSolidRect(rowRect[0], rowRect[1], _scale(2), rowRect[3], colors.playingIndicator);
    }

    // Album art thumbnail (placeholder until async load resolves)
    const img = g_artCache.get(item.handle.Path) || g_placeholder;
    const artX = rowRect[0] + _scale(8);
    const artY = rowRect[1] + (itemHeight - ART_SIZE) / 2;
    if (img && typeof img.Width === 'number' && typeof img.Height === 'number') {
        gr.DrawImage(img, artX, artY, ART_SIZE, ART_SIZE, 0, 0, img.Width, img.Height, 0, 255);
    }

    // Text block: TITLE on top, ARTIST below, inset with vertical padding to tighten the two lines
    const removeW = removeButtonWidth();
    const textX = artX + ART_SIZE + ART_GAP;
    const textW = rowRect[2] - (textX - rowRect[0]) - DURATION_WIDTH - removeW - _scale(3);

    const blockTop = rowRect[1] + DETAIL_TEXT_VPAD;
    const blockH = itemHeight - DETAIL_TEXT_VPAD * 2;
    const lineH = blockH / 2;

    gr.GdiDrawText(item.title, itemFont, colors.txt, textX, blockTop, textW, lineH, DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
    gr.GdiDrawText(item.artist, itemFont, colors.txtDim, textX, blockTop + lineH, textW, lineH, DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);

    // Track duration (larger font), right-aligned just left of the remove button
    const durationX = rowRect[0] + rowRect[2] - removeW - DURATION_WIDTH;
    gr.GdiDrawText(item.duration, durationFont, colors.txt, durationX, rowRect[1], DURATION_WIDTH, rowRect[3], DT_RIGHT | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);

    drawRemoveButton(gr, rowRect, index);
}

/**
 * Height of the "Now Playing" card region (0 when the header is hidden).
 */
function getNowPlayingHeight() {
    return showHeader ? Math.max(NP_ART_SIZE + npCaptionHeight + _scale(6), itemFontSize * 5) : 0;
}

/**
 * Now Playing text for the current track. Title formats are evaluated once per
 * track (in on_playback_new_track) rather than three times on every paint.
 */
let npTitle = '';
let npArtist = '';
let npDuration = '';

/**
 * (Re)evaluates the Now Playing text for the given track.
 * @param {?IFbMetadbHandle} handle Currently playing track, or null
 */
function updateNowPlayingText(handle) {
    if (!handle) {
        npTitle = '';
        npArtist = '';
        npDuration = '';
        return;
    }
    npTitle = titleFmt.EvalWithMetadb(handle) || 'Unknown track';
    npArtist = artistFmt.EvalWithMetadb(handle) || 'Unknown artist';
    npDuration = durationFmt.EvalWithMetadb(handle) || utils.FormatDuration(handle.Length);
}

/**
 * Draws the "Now Playing" card (current track) followed by the
 * "Next in queue" section label at the top of the panel.
 */
function drawNowPlayingCard(gr) {
    const npHeight = getNowPlayingHeight();
    gr.FillSolidRect(0, 0, panelWidth, npHeight, colors.bg);

    // "Now playing" caption
    gr.GdiDrawText('Now playing', headerFont, colors.txtDim, LIST_PADDING_LEFT + _scale(3), 2, panelWidth - LIST_PADDING_LEFT * 2, npCaptionHeight, DT_LEFT | DT_VCENTER | DT_NOPREFIX);

    if (playingTrackHandle) {
        requestAlbumArt(playingTrackHandle);
        const img = g_artCache.get(playingTrackHandle.Path) || g_placeholder;
        const artX = LIST_PADDING_LEFT + _scale(4);
        const artY = npCaptionHeight + Math.max(_scale(2), (npHeight - npCaptionHeight - NP_ART_SIZE) / 2);
        if (img && typeof img.Width === 'number' && typeof img.Height === 'number') {
            gr.DrawImage(img, artX, artY, NP_ART_SIZE, NP_ART_SIZE, 0, 0, img.Width, img.Height, 0, 255);
        }

        // Right cluster: duration (centered in full card height)
        const durX = panelWidth - _scale(9) - DURATION_WIDTH;
        gr.GdiDrawText(npDuration, durationFont, colors.txt, durX, 0, DURATION_WIDTH, npHeight, DT_RIGHT | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);

        // Title (top) / artist (bottom), inset to tighten, below the caption
        const textX = artX + NP_ART_SIZE + ART_GAP;
        const titleW = durX - textX - _scale(4);
        const blockTop = npCaptionHeight + _scale(2);
        const blockH = npHeight - npCaptionHeight - _scale(3);
        const lineH = blockH / 2;
        gr.GdiDrawText(npTitle, headerFont, colors.txt, textX, blockTop, titleW, lineH, DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
        gr.GdiDrawText(npArtist, itemFont, colors.txtDim, textX, blockTop + lineH, titleW, lineH, DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
    } else {
        gr.GdiDrawText('Nothing playing', itemFont, colors.txtDim, LIST_PADDING_LEFT + _scale(3), npCaptionHeight, panelWidth - LIST_PADDING_LEFT * 2, npHeight - npCaptionHeight, DT_LEFT | DT_VCENTER | DT_NOPREFIX);
    }

    gr.DrawLine(0, npHeight, panelWidth, npHeight, _scale(1), colors.headerLine);

    // "Next in queue" section label
    const labelY = npHeight;
    gr.FillSolidRect(0, labelY, panelWidth, nqLabelHeight, colors.bg);
    gr.GdiDrawText('Next in queue', headerFont, colors.txtDim, LIST_PADDING_LEFT, labelY, panelWidth - LIST_PADDING_LEFT * 2, nqLabelHeight, DT_LEFT | DT_VCENTER | DT_NOPREFIX);
    gr.DrawLine(0, labelY + nqLabelHeight, panelWidth, labelY + nqLabelHeight, _scale(1), colors.headerLine);
}

function on_mouse_lbtn_down(x, y) {
    mouseDown = true;
    mouseDownX = x;
    mouseDownY = y;
    dragTargetIndex = -1;
    pendingFooterBtn = -1;

    computeListBounds();
    const maxScroll = maxScrollItems();

    // Scrollbar drag start
    if (maxScroll > 0 && x >= panelWidth - LIST_PADDING_LEFT - SCROLLBAR_WIDTH && y >= listTop && y <= listBottom) {
        mouseDown = false;   // a scrollbar grab is not a row drag
        scrollbarActive = true;
        moveScrollbar(y);
        return true;
    }

    // Footer button press (hitFooterButton returns -1 while the footer is hidden).
    // The action runs on mouse release, and only when release happens on the same button.
    const btnId = hitFooterButton(x, y);
    if (btnId !== -1) {
        mouseDown = false;
        pendingFooterBtn = btnId;
        return true;
    }

    // Clear selection if clicking outside the list area (header/footer region, not a footer button)
    if (y < actualHeaderHeight || y > panelHeight - actualFooterHeight) {
        selectedIndices.clear();
        focusedIndex = -1;
        window.Repaint();
    }

    const itemIndex = itemAt(x, y);
    if (itemIndex >= 0) {
        const removeBtnX = listRemoveButtonX();

        // Same visibility rule as removeButtonWidth()/drawRemoveButton, so the button cannot be
        // clicked while it would not be drawn.
        if (removeButtonWidth() > 0 && x >= removeBtnX) {
            mouseDown = false;
            plman.RemoveItemFromPlaybackQueue(itemIndex);
            return true;
        }

        mouseDownOnSelected = selectedIndices.has(itemIndex);
        const isCtrl = utils.IsKeyPressed(VK_CONTROL);
        const isShift = utils.IsKeyPressed(VK_SHIFT);

        if (isShift) {
            // selectRange() clears the selection and adds min..max inclusive, which is
            // exactly what an anchor-to-click range needs.
            selectRange(selectionAnchor === -1 ? 0 : selectionAnchor, itemIndex);
            focusedIndex = itemIndex;
        } else if (isCtrl) {
            if (selectedIndices.has(itemIndex)) {
                selectedIndices.delete(itemIndex);
            } else {
                selectedIndices.add(itemIndex);
            }
            selectionAnchor = itemIndex;
            focusedIndex = itemIndex;
        } else if (!mouseDownOnSelected) {
            selectOnly(itemIndex);
            selectionAnchor = itemIndex;
            focusedIndex = itemIndex;
        }

        dragStartIndex = itemIndex;
        scrollToSelected();
        window.Repaint();
        return true;
    } else if (isOverQueueList(x, y)) {
        selectedIndices.clear();
        focusedIndex = -1;
        selectionAnchor = -1;
        // Marquee anchor: the row under the press point, or -1 when starting below
        // the last row. Uses listTop rather than recomputing the header offset.
        dragStartIndex = queue.length > 0
            ? Math.max(0, Math.min(queue.length - 1, Math.floor((y - listTop) / itemHeight + scrollOffset)))
            : -1;
        mouseDownOnSelected = false;
        window.Repaint();
    }

    return true;
}

function on_mouse_move(x, y) {
    m_x = x;
    m_y = y;
    computeListBounds();
    const listLeft = LIST_PADDING_LEFT;

    const dx = x - mouseDownX;
    const dy = y - mouseDownY;
    const movedPastThreshold = Math.sqrt(dx * dx + dy * dy) >= DRAG_THRESHOLD;

    if (scrollbarActive) {
        moveScrollbar(y);
        return true;
    }

    scrollbarHover = (listShowScrollbar && x >= panelWidth - LIST_PADDING_LEFT - SCROLLBAR_WIDTH && y >= listTop && y <= listBottom);

    let newCursor = IDC_ARROW;
    const itemIndex = itemAt(x, y);

    // Resolve the remove-button hover first so the tooltip and repaint see it.
    const oldHoverRemoveIdx = hoverRemoveIdx;
    hoverRemoveIdx = -1;
    if (itemIndex >= 0 && !dragging && showRemoveBtn) {
        const removeBtnX = listRemoveButtonX();
        if (x >= removeBtnX && x < listLeft + listWidth) {
            hoverRemoveIdx = itemIndex;
        }
    }
    if (hoverRemoveIdx !== oldHoverRemoveIdx) window.Repaint();

    // Tooltip logic
    let tooltipText = '';
    const btnId = hitFooterButton(x, y);
    if (btnId !== -1) {
        if (btnId !== hoverBtn) {
            hoverBtn = btnId;
            window.Repaint();
        }
        newCursor = IDC_HAND;
        tooltipText = FOOTER_TOOLTIPS[btnId] || '';
    } else if (scrollbarHover || scrollbarActive) {
        newCursor = IDC_HAND;
    } else if (hoverBtn !== -1) {
        hoverBtn = -1;
        window.Repaint();
    }

    if (hoverRemoveIdx !== -1) {
        newCursor = IDC_HAND;
        if (!tooltipText) tooltipText = 'Remove from Queue';
    }

    if (window.Tooltip.Text !== tooltipText) {
        window.Tooltip.Text = tooltipText;
        tooltipText ? window.Tooltip.Activate() : window.Tooltip.Deactivate();
    }

    if (itemIndex !== hoverIndex) {
        hoverIndex = itemIndex;
        window.Repaint();
    }

    isMouseOutside = (x < 0 || x >= panelWidth || y < 0 || y >= panelHeight);

    if (mouseDown) {
        if (movedPastThreshold && dragStartIndex !== -1) {
            if (mouseDownOnSelected) {
                dragging = true;
                // Pre-render the lightweight drag ghost once at drag start (from the
                // already-cached thumbnail) — never downscales the full cover per frame.
                const leadItem = (dragStartIndex >= 0 && dragStartIndex < queue.length)
                    ? queue[dragStartIndex] : null;
                ensureDragPreview(leadItem ? leadItem.handle : null);
            } else if (!dragging) {
                isSelecting = true;
            }
        }

        if (dragging) {
            if (isMouseOutside) {
                dragTargetIndex = -1;
                // Explorer-style hand-off: with "Allow Drag-Outside to Remove" disabled,
                // leaving the panel converts the internal drag into a real system (OLE)
                // drag. Drop targets (native playlist switcher, playlist panels, other
                // SMP panels, Explorer) then insert the tracks at their own precise
                // drop position — just like dragging files in Windows Explorer.
                if (!allowDragToRemove) {
                    startOleDragDrop();
                    window.SetCursor(IDC_HAND);
                    return true;
                }
            } else {
                const targetIdx = Math.floor((y - listTop) / itemHeight + scrollOffset + 0.5);
                dragTargetIndex = Math.max(0, Math.min(queue.length, targetIdx));
            }
        } else if (isSelecting) {
            const currentIdx = queue.length > 0
                ? Math.max(0, Math.min(queue.length - 1, Math.floor((y - listTop) / itemHeight + scrollOffset)))
                : -1;
            if (currentIdx !== -1 && dragStartIndex !== -1) {
                if (!utils.IsKeyPressed(VK_CONTROL)) selectedIndices.clear();
                for (let i = Math.min(dragStartIndex, currentIdx); i <= Math.max(dragStartIndex, currentIdx); i++) {
                    selectedIndices.add(i);
                }
                focusedIndex = currentIdx;
            }
        }

        window.Repaint();
    }

    window.SetCursor(newCursor);
    return true;
}

/**
 * Moves scrollbar thumb to match mouse position. Requires computeListBounds().
 */
function moveScrollbar(y) {
    const maxScroll = maxScrollItems();
    if (maxScroll <= 0) return;

    const thumbH = Math.max(_scale(20), (listHeight / (queue.length * itemHeight)) * listHeight);
    if (listHeight - thumbH <= 0) return; // thumb fills the list; nothing to scroll
    const pct = Math.max(0, Math.min(1, (y - listTop - thumbH / 2) / (listHeight - thumbH)));
    scrollOffset = pct * maxScroll;
    window.Repaint();
}

function on_mouse_lbtn_up(x, y) {
    const wasDragging = dragging;
    mouseDown = false;
    scrollbarActive = false;

    if (pendingFooterBtn !== -1) {
        const btnId = pendingFooterBtn;
        pendingFooterBtn = -1;
        if (hitFooterButton(x, y) === btnId) FOOTER_ACTIONS[btnId]();
        return true;
    }

    if (dragging) {
        const isOutside = (x < 0 || x >= panelWidth || y < 0 || y >= panelHeight);
        if (isOutside && allowDragToRemove) {
            removeQueueItem();
        } else if (!isOutside && dragTargetIndex !== -1) {
            // (Outside drops with drag-to-remove disabled were already handed off to
            // the system drag in on_mouse_move via startOleDragDrop().)
            moveQueueItems(selectedIndices, dragTargetIndex);
        }
    } else if (dragStartIndex >= 0 && mouseDownOnSelected && !utils.IsKeyPressed(VK_CONTROL) && !utils.IsKeyPressed(VK_SHIFT)) {
        // Collapse a multi-row drag selection down to the row that actually moved.
        selectOnly(dragStartIndex);
        focusedIndex = dragStartIndex;
    }

    mouseDownOnSelected = false;
    isSelecting = false;
    dragging = false;
    disposeDragPreview(); // free the drag ghost GDI memory
    dragTargetIndex = -1;
    dragStartIndex = -1;

    if (wasDragging) {
        window.Repaint();
    }
    return true;
}

function on_mouse_lbtn_dblclk(x, y) {
    computeListBounds();
    const itemIndex = itemAt(x, y);
    if (itemIndex >= 0) {
        // The clear()/add(0) pair around moveQueueItems() is NOT selectOnly(): the move
        // reloads the queue, which rebuilds selectedIndices, so the selection can only be
        // re-seeded after it returns.
        selectedIndices.clear();
        moveQueueItems(new Set([itemIndex]), 0);
        selectedIndices.add(0);
        focusedIndex = 0;
        scrollToSelected();
        window.Repaint();
        fb.Stop();
        fb.Play();
        return true;
    }
    return false;
}

function on_mouse_wheel(delta) {
    if (!queue.length) return false;

    computeListBounds();
    const maxScroll = maxScrollItems();
    if (maxScroll <= 0) return false;

    // Normalize the wheel delta to +/-1 per notch (the raw value varies by API/build).
    const lines = delta > 0 ? 1 : (delta < 0 ? -1 : 0);

    // Instant (no momentum) scroll: shift the target and apply it immediately.
    scrollOffset = Math.max(0, Math.min(maxScroll, scrollOffset - (lines * WHEEL_SCROLL_ITEMS)));
    window.Repaint();
    return true;
}

/**
 * Moves the focus by one row and updates the selection. Shift extends from the
 * existing anchor, otherwise the selection collapses onto the new row.
 * @param {number} delta -1 for up, +1 for down
 * @param {boolean} isShift Whether the shift key is held
 */
function moveFocus(delta, isShift) {
    const next = focusedIndex + delta;
    if (next < 0 || next >= queue.length) return;

    focusedIndex = next;
    if (isShift) {
        // With no anchor yet, the row we came from becomes one.
        if (selectionAnchor === -1) selectionAnchor = next - delta;
        selectRange(selectionAnchor, focusedIndex);
    } else {
        selectOnly(focusedIndex);
        selectionAnchor = focusedIndex;
    }
    scrollToSelected();
    window.Repaint();
}

function on_key_down(vkey) {
    const isCtrl = utils.IsKeyPressed(VK_CONTROL);
    const isShift = utils.IsKeyPressed(VK_SHIFT);

    switch (vkey) {
        case VK_UP:
            moveFocus(-1, isShift);
            break;
        case VK_DOWN:
            moveFocus(1, isShift);
            break;
        case VK_HOME:
            if (isCtrl && isShift && selectedIndices.size > 0) {
                moveQueueItems(selectedIndices, 0);
                break;
            }
            if (queue.length) {
                focusedIndex = 0;
                selectOnly(0);
                selectionAnchor = 0;
                scrollToSelected();
                window.Repaint();
            }
            break;
        case VK_END:
            if (isCtrl && isShift && selectedIndices.size > 0) {
                moveQueueItems(selectedIndices, queue.length);
                break;
            }
            if (queue.length) {
                focusedIndex = queue.length - 1;
                selectOnly(focusedIndex);
                selectionAnchor = focusedIndex;
                scrollToSelected();
                window.Repaint();
            }
            break;
        case VK_DELETE:
            removeQueueItem();
            break;
        case VK_RETURN:
            // fb.Play() resumes the playback queue's *current* item, not the focused
            // row, so move the focused row to the front first (as the double-click
            // handler does) — otherwise Enter plays the wrong track.
            if (focusedIndex >= 0 && focusedIndex < queue.length) {
                selectedIndices.clear();
                moveQueueItems(new Set([focusedIndex]), 0);
                selectedIndices.add(0);
                focusedIndex = 0;
                scrollToSelected();
                window.Repaint();
                fb.Stop();
                fb.Play();
            }
            break;
    }
    return false;
}

// ===== Queue Operations =====

/**
 * Loads the playback queue contents into `queue`, pre-evaluating the per-row text
 * fields. In detailed view the compact "text" field is never drawn, so the user's
 * (arbitrary, possibly expensive) title format is not evaluated at all.
 */
function loadQueue() {
    const contents = plman.GetPlaybackQueueContents() || [];
    const detailed = (viewMode === VIEW_MODE_DETAILED);

    queue = contents.map((item) => {
        const handle = item.Handle;
        return {
            handle,
            artist: detailed ? (artistFmt.EvalWithMetadb(handle) || 'Unknown artist') : '',
            title: detailed ? (titleFmt.EvalWithMetadb(handle) || 'Unknown track') : '',
            // Only drawDetailedRow reads duration, so skip the title-format evaluation and
            // the FormatDuration host call for every row while in the compact layout.
            duration: detailed ? (durationFmt.EvalWithMetadb(handle) || utils.FormatDuration(handle.Length)) : '',
            text: detailed ? '' : (titleFormat.EvalWithMetadb(handle) || 'Unknown track'),
        };
    });

    // Rebuild the set of queued handles for O(1) membership tests (used by art loading).
    g_queuedHandles = new Set(queue.map(q => q.handle.Path));

    // NOTE: cached album art is intentionally NOT disposed here. During drag
    // reorders rebuildQueue() transiently empties the playback queue, which fires
    // on_playback_queue_changed with an empty queue; eager eviction at that point
    // disposed every thumbnail and forced async re-loads (visible art flashing).
    // Eviction is handled lazily by pruneArtCache() at the end of each paint.

    // Clamp indices that no longer exist
    if (focusedIndex >= queue.length) focusedIndex = queue.length - 1;
    if (selectionAnchor >= queue.length) selectionAnchor = queue.length - 1;
    const validIndices = Array.from(selectedIndices).filter(idx => idx < queue.length);
    selectedIndices = new Set(validIndices);

    if (focusedIndex < 0 && queue.length) {
        focusedIndex = 0;
        selectionAnchor = 0;
    }
    scrollToSelected();
}

/**
 * Rebuilds the playback queue with the given items. Every mutation below fires
 * on_playback_queue_changed, suppressed by g_rebuildingQueue, so the queue is
 * re-read exactly once at the end instead of once per item.
 */
function rebuildQueue(items) {
    g_rebuildingQueue = true;
    try {
        plman.FlushPlaybackQueue();
        for (const item of items) {
            if (item && item.handle) {
                plman.AddItemToPlaybackQueue(item.handle);
            }
        }
    } finally {
        g_rebuildingQueue = false;
    }
    loadQueue();
    updateQueueSnapshot();   // the suppressed callbacks would have done this
    syncQueuePlaylist();
    window.Repaint();
}

/**
 * Selects a range of indices from a to b (inclusive).
 */
function selectRange(a, b) {
    selectedIndices.clear();
    const start = Math.min(a, b);
    const end = Math.max(a, b);
    for (let i = start; i <= end; i++) {
        selectedIndices.add(i);
    }
}

/**
 * Replaces the selection with a single row.
 * @param {number} index Row to select
 */
function selectOnly(index) {
    selectedIndices.clear();
    selectedIndices.add(index);
}

/**
 * Moves selected items to an insertion index. The selection is remapped afterwards by
 * item identity — the same row objects carry into the new order, so their new
 * positions can be looked up directly.
 * @param {Set<number>} indices Source indices (current queue order)
 * @param {number} toIndex Destination insertion index
 */
function moveQueueItems(indices, toIndex) {
    if (!queue.length || indices.size === 0) return;
    const sorted = Array.from(indices).sort((a, b) => a - b);
    const itemsToMove = sorted.map(i => queue[i]);

    let newItems = queue.slice();
    for (let i = sorted.length - 1; i >= 0; i--) {
        newItems.splice(sorted[i], 1);
    }

    let removedBefore = 0;
    for (const idx of sorted) {
        if (idx < toIndex) removedBefore++;
    }

    const actualInsertPos = Math.max(0, Math.min(newItems.length, toIndex - removedBefore));
    newItems.splice(actualInsertPos, 0, ...itemsToMove);

    rebuildQueue(newItems);

    // Remap the selection onto the new order. A plain indexOf would collapse duplicates
    // (the same track can appear several times in a queue), so each moved row is
    // located at its own slot inside the re-inserted block, scanning backwards so
    // an earlier duplicate cannot steal a later row's position.
    const newSelection = new Set();
    for (let i = itemsToMove.length - 1; i >= 0; i--) {
        const slot = actualInsertPos + i;
        if (newItems[slot] === itemsToMove[i]) {
            newSelection.add(slot);
        } else {
            const pos = newItems.lastIndexOf(itemsToMove[i], slot);
            if (pos !== -1) newSelection.add(pos);
        }
    }
    selectedIndices = newSelection;
    focusedIndex = newSelection.size ? Math.min(...newSelection) : -1;
    selectionAnchor = focusedIndex;
    scrollToSelected();
    window.Repaint();
}

/**
 * Hands the in-progress internal drag over to a real system (OLE) drag, so any
 * target that accepts tracks (playlist tabs, playlist panels, other SMP panels,
 * Explorer) inserts the rows at its OWN precise drop position. Blocks until the
 * user drops or cancels (Esc = no-op). Used when dragging rows outside the panel
 * while "Allow Drag-Outside to Remove" is disabled.
 */
function startOleDragDrop() {
    if (g_oleDragActive) return;
    if (selectedIndices.size === 0) return;

    const handles = new FbMetadbHandleList();
    const sorted = Array.from(selectedIndices).sort((a, b) => a - b);
    for (const idx of sorted) {
        const item = queue[idx];
        if (item && item.handle) handles.Add(item.handle);
    }
    if (handles.Count === 0) return;

    // End the internal drag visuals before the modal system drag loop starts.
    g_oleDragActive = true;
    dragging = false;
    dragTargetIndex = -1;
    disposeDragPreview();
    window.Repaint();

    // Blocks until the user drops on a target or cancels the drag.
    // Copy-only effects: this panel has no move semantics, so offering MOVE would
    // let a target delete the rows while the playback queue keeps them (duplicates).
    try {
        fb.DoDragDrop(window.ID, handles, DROPEFFECT_COPY | DROPEFFECT_LINK);
    } catch (e) {
        // fb.DoDragDrop throws only on invalid arguments / an uninitialised panel
        // host. If that happens the gesture is lost — tell the user instead of
        // silently appending to the active playlist, which would be surprising.
        fb.ShowPopupMessage('This drag could not be started:\n' + e, 'Queue Editor');
    }

    g_oleDragActive = false;
    // The system drag consumed the mouse gesture — end all drag state.
    mouseDown = false;
    mouseDownOnSelected = false;
    isSelecting = false;
    dragStartIndex = -1;
    dragTargetIndex = -1;
    window.Repaint();
}

/**
 * Removes selected items from the playback queue.
 */
function removeQueueItem() {
    if (selectedIndices.size === 0) return;

    const sorted = Array.from(selectedIndices).sort((a, b) => b - a);
    plman.RemoveItemsFromPlaybackQueue(sorted);
    
    selectedIndices.clear();
    focusedIndex = -1;
    loadQueue();
    window.Repaint();
}

/**
 * Randomizes the order of tracks in the queue.
 */
function randomizeQueue() {
    if (!queue.length) return;
    
    const items = queue.slice();
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }
    rebuildQueue(items);
    selectedIndices.clear();
    focusedIndex = 0;
    selectionAnchor = 0;
    scrollToSelected();
}

/**
 * Keeps the undo point in step with the playback queue.
 *
 * The snapshot is only ever *replaced* by non-empty content, so a queue that
 * becomes empty never destroys it. That makes it work for every way the queue can
 * be emptied, not just the Flush button:
 *   - the "Flush Queue" action / footer button
 *   - foobar2000 core flushing the queue when playback of a new track starts
 *   - the last track being removed from the queue
 * New non-empty content legitimately invalidates the previous undo point.
 */
function updateQueueSnapshot() {
    if (queue.length > MAX_SNAPSHOT_ITEMS) {
        // Too large to hold an undo point for; drop any stale one so the menu entry
        // grays out rather than offering a Restore that would exhaust memory.
        g_snapshot = null;
        g_canRestore = false;
    } else if (queue.length > 0) {
        const handles = new FbMetadbHandleList();
        for (const item of queue) {
            if (item && item.handle) handles.Add(item.handle);
        }
        g_snapshot = handles;
        g_canRestore = false;
    } else {
        g_canRestore = !!(g_snapshot && g_snapshot.Count > 0);
    }
}

/**
 * Restores the queue contents captured by the last updateQueueSnapshot(). Rebuilds
 * through rebuildQueue(), so this costs a single reload rather than one per item.
 * Note: restores the queue contents only — it does not resume playback.
 */
function restoreFlushedQueue() {
    if (!g_canRestore || !g_snapshot || g_snapshot.Count === 0) return;

    const items = [];
    for (let i = 0; i < g_snapshot.Count; i++) items.push({ handle: g_snapshot[i] });

    rebuildQueue(items);
}

/**
 * Clears all tracks from the playback queue. The undo point is maintained by
 * updateQueueSnapshot(), which the flush triggers through on_playback_queue_changed.
 */
function flushQueue() {
    plman.FlushPlaybackQueue();   // fires on_playback_queue_changed -> loadQueue + snapshot
    // The Now Playing card must not keep showing a track that is no longer queued.
    playingTrackHandle = null;
    updateNowPlayingText(null);
    selectedIndices.clear();
    focusedIndex = -1;
    selectionAnchor = -1;
    scrollOffset = 0;
    window.Repaint();
}

/**
 * Scrolls to make the focused item visible. Recomputes the list bounds first so it
 * is safe to call from any state (many callers reach it indirectly).
 */
function scrollToSelected() {
    computeListBounds();
    const visibleItems = Math.max(1, Math.floor(listHeight / itemHeight));

    if (focusedIndex < 0) {
        scrollOffset = 0;
        return;
    }

    if (focusedIndex < scrollOffset) {
        scrollOffset = focusedIndex;
    } else if (focusedIndex >= scrollOffset + visibleItems) {
        scrollOffset = focusedIndex - visibleItems + 1;
    }
    scrollOffset = Math.max(0, Math.min(maxScrollItems(), scrollOffset));
    window.Repaint();
}

// ===== Drag and Drop Handlers =====

/**
 * Resolves the drop effect this panel accepts at the given position.
 * DROPPEFFECT_LINK is used as the fallback because some external sources only
 * offer LINK (per the fb.DoDragDrop guidance).
 * @param {number} effect Effect offered by the drag source
 * @returns {number} Effect this panel will accept
 */
function acceptedDropEffect(effect) {
    if (effect & DROPEFFECT_COPY) return DROPEFFECT_COPY;
    if (effect & DROPEFFECT_LINK) return DROPEFFECT_LINK;
    return DROPEFFECT_NONE;
}

function on_drag_enter(action, x, y, mask) {
    computeListBounds();
    // Deny drops of this panel's own rows back onto itself: they were never removed,
    // so re-adding them would duplicate them. External drops are handled normally.
    if (action.IsInternal && isOverQueueList(x, y)) {
        action.Effect = DROPEFFECT_NONE;
        dragTargetIndex = -1;
        return;
    }
    // Only offer an effect over the list. on_drag_drop refuses drops anywhere else,
    // so accepting here would show a "copy" cursor over the header/footer and then
    // do nothing on release.
    action.Effect = isOverQueueList(x, y) ? acceptedDropEffect(action.Effect) : DROPEFFECT_NONE;
}

function on_drag_over(action, x, y, mask) {
    computeListBounds();
    // Deny drops of this panel's own rows back onto itself.
    if (action.IsInternal && isOverQueueList(x, y)) {
        action.Effect = DROPEFFECT_NONE;
        dragTargetIndex = -1;
        window.Repaint();
        return;
    }
    if (isOverQueueList(x, y)) {
        action.Effect = acceptedDropEffect(action.Effect);
        action.Text = 'Add to Playback Queue';

        const targetIdx = Math.floor((y - listTop) / itemHeight + scrollOffset + 0.5);
        dragTargetIndex = Math.max(0, Math.min(queue.length, targetIdx));
        window.Repaint();
    } else {
        action.Effect = DROPEFFECT_NONE;
        dragTargetIndex = -1;
        window.Repaint();
    }
}

function on_drag_leave() {
    dragTargetIndex = -1;
    // Also clear the deferred insert position: an external file drop is resolved
    // asynchronously via on_playlist_items_added, and a stale value left over from
    // an abandoned drag would insert the files at the wrong row.
    dropTargetIdx = -1;
    window.Repaint();
}

function on_drag_drop(action, x, y, mask) {
    computeListBounds();
    if (!isOverQueueList(x, y)) {
        action.Effect = DROPEFFECT_NONE;
        dragTargetIndex = -1;
        return;
    }

    dragTargetIndex = -1;

    // Deny drops of this panel's own rows back onto itself (belt and braces: enter/
    // over already refuse them, but an internal drop must never duplicate rows).
    if (action.IsInternal && isOverQueueList(x, y)) {
        action.Effect = DROPEFFECT_NONE;
        return;
    }

    // Resolve the dragged handles. action.GetData() does not exist on
    // DropTargetAction, so this always throws — the panel's own drags are rejected
    // above, and external files arrive via the buffer playlist below.
    let handle_list = null;
    try {
        handle_list = action.GetData();
    } catch (e) {
        handle_list = null;
    }

    let targetIdx = Math.floor((y - listTop) / itemHeight + scrollOffset);
    if (y > listBottom) targetIdx = queue.length;
    targetIdx = Math.max(0, Math.min(queue.length, targetIdx));

    if (handle_list && handle_list.Count > 0) {
        insertDroppedItems(handle_list, targetIdx);
        action.Effect = DROPEFFECT_COPY;
        return;
    }

    // For external files, use buffer playlist
    let bufferIdx = plman.FindPlaylist(BUFFER_PLAYLIST);
    if (bufferIdx === -1) bufferIdx = plman.CreatePlaylist(plman.PlaylistCount, BUFFER_PLAYLIST);
    plman.ClearPlaylist(bufferIdx);

    dropTargetIdx = targetIdx;

    action.Playlist = bufferIdx;
    action.Base = 0;
    action.ToSelect = false;
    action.Effect = DROPEFFECT_COPY;
}

function on_playlist_items_added(playlistIndex) {
    if (playlistIndex === plman.FindPlaylist(BUFFER_PLAYLIST)) {
        const items = plman.GetPlaylistItems(playlistIndex);
        if (items.Count > 0) {
            insertDroppedItems(items, dropTargetIdx !== -1 ? dropTargetIdx : queue.length);
            plman.ClearPlaylist(playlistIndex);
        }
        dropTargetIdx = -1;
    }
}

/**
 * Inserts dropped items at the specified index in the queue.
 * Only the handle is needed here — loadQueue() re-derives the displayed text.
 * @param {FbMetadbHandleList} handle_list Dropped handles
 * @param {number} index Destination index in the playback queue
 */
function insertDroppedItems(handle_list, index) {
    if (!handle_list || !handle_list.Count) return;

    const dropped = [];
    for (let i = 0; i < handle_list.Count; i++) {
        dropped.push({ handle: handle_list[i] });
    }

    const items = queue.slice();
    items.splice(Math.max(0, Math.min(items.length, index)), 0, ...dropped);
    rebuildQueue(items);
}

// ===== Context Menu =====

function on_mouse_rbtn_up(x, y) {
    const m = window.CreatePopupMenu();
    const hasItems = queue.length > 0;

    // --- Queue Actions ---
    m.AppendMenuItem(hasItems ? MF_STRING : MF_GRAYED, CMD.FLUSH, 'Flush Queue');
    // Available while the mirrored "Queue" playlist still holds the pre-flush tracks.
    m.AppendMenuItem(g_canRestore ? MF_STRING : MF_GRAYED, CMD.RESTORE_FLUSHED, 'Restore Last Flushed Queue');
    m.AppendMenuItem(hasItems ? MF_STRING : MF_GRAYED, CMD.RANDOMIZE, 'Randomize Queue');
    m.AppendMenuItem(hasItems ? MF_STRING : MF_GRAYED, CMD.SAVE_PLAYLIST, 'Save Queue as Playlist...');
    m.AppendMenuSeparator();

    // --- UI Settings (flattened to top level, 4.4) ---
    m.AppendMenuItem(showHeader ? MF_CHECKED : MF_STRING, CMD.SHOW_HEADER, 'Show Now Playing Header');
    m.AppendMenuItem(showFooter ? MF_CHECKED : MF_STRING, CMD.SHOW_FOOTER, 'Show Footer');
    m.AppendMenuItem(showRemoveBtn ? MF_CHECKED : MF_STRING, CMD.SHOW_REMOVE_BTN, 'Show Track Remove Button');
    m.AppendMenuItem(allowDragToRemove ? MF_CHECKED : MF_STRING, CMD.ALLOW_DRAG_REMOVE, 'Allow Drag-Outside to Remove');
    m.AppendMenuItem(viewMode === VIEW_MODE_DETAILED ? MF_CHECKED : MF_STRING, CMD.DETAILED_VIEW, 'Detailed (Album Art) View');
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, CMD.MAIN_FONT, 'Main Font...');
    m.AppendMenuItem(MF_STRING, CMD.HEADER_FONT, 'Header Font...');
    m.AppendMenuItem(MF_STRING, CMD.TITLE_FORMAT, 'Change Title Formatting...');
    m.AppendMenuSeparator();
    // --- Behavioral Settings (flattened to top level, 4.4) ---
    m.AppendMenuItem(autoSyncQueuePlaylist ? MF_CHECKED : MF_STRING, CMD.AUTO_QUEUE_PLAYLIST, "Auto 'Queue' Playlist");

    m.AppendMenuSeparator();
    m.AppendMenuItem(fb.GetNowPlaying() ? MF_STRING : MF_GRAYED, CMD.GOTO_PLAYING, 'Scroll to Now Playing');
    m.AppendMenuItem(MF_STRING, CMD.CONFIGURE, 'Configure Panel...');

    const ret = m.TrackPopupMenu(x, y);

    switch (ret) {
        case CMD.MAIN_FONT:
            try {
                // utils.FontPicker takes the owner window (v4.1.15+) and returns
                // The temporary font is a block-scoped const, so letting it go out of
                // scope after the picker closes reclaims it. JSplitter exposes no font
                // release API, so the previous `currentFont.Dispose()` threw into the
                // finally and the "leak one GDI object per menu use" it warned about
                // was never actually prevented.
                const currentFont = gdi.Font(fontFamily, itemFontSize, 0);
                const pickedFont = utils.FontPicker(currentFont, window.ID);
                if (pickedFont && pickedFont !== currentFont && pickedFont.Name && pickedFont.Size > 0) {
                    fontFamily = pickedFont.Name;
                    itemFontSize = pickedFont.Size;
                    window.SetProperty(PROP.fontFamily, fontFamily);
                    window.SetProperty(PROP.itemFontSize, itemFontSize);
                    // on_size() runs recalcItemHeight/updateGeometry/computeListBounds
                    // itself, after rebuildFonts() has refreshed the label heights.
                    rebuildFonts();
                    on_size(panelWidth, panelHeight);
                    window.Repaint();
                }
            } catch (e) {
                fb.ShowPopupMessage('Font picker error: ' + e, 'Queue Editor');
            }
            break;
        case CMD.HEADER_FONT:
            try {
                const currentHeaderFont = gdi.Font(headerFontFamily, headerFontSize, 1);
                const pickedHeaderFont = utils.FontPicker(currentHeaderFont, window.ID);
                if (pickedHeaderFont && pickedHeaderFont !== currentHeaderFont && pickedHeaderFont.Name && pickedHeaderFont.Size > 0) {
                    headerFontFamily = pickedHeaderFont.Name;
                    headerFontSize = pickedHeaderFont.Size;
                    window.SetProperty(PROP.headerFontFamily, headerFontFamily);
                    window.SetProperty(PROP.headerFontSize, headerFontSize);
                    // on_size() covers the geometry that the header font affects.
                    rebuildFonts();
                    on_size(panelWidth, panelHeight);
                    window.Repaint();
                }
            } catch (e) {
                fb.ShowPopupMessage('Header font picker error: ' + e, 'Queue Editor');
            }
            break;
        case CMD.SHOW_REMOVE_BTN:
            showRemoveBtn = !showRemoveBtn;
            window.SetProperty(PROP.showRemoveBtn, showRemoveBtn);
            window.Repaint();
            break;
        case CMD.DETAILED_VIEW:
            toggleAlbumArtView();
            break;
        case CMD.SHOW_HEADER:
            showHeader = !showHeader;
            window.SetProperty(PROP.showHeader, showHeader);
            updateGeometry();
            on_size(panelWidth, panelHeight);
            window.Repaint();
            break;
        case CMD.SHOW_FOOTER:
            showFooter = !showFooter;
            window.SetProperty(PROP.showFooter, showFooter);
            updateGeometry();
            on_size(panelWidth, panelHeight);
            window.Repaint();
            break;
        case CMD.TITLE_FORMAT:
            const newVal = promptInput('Title Formatting', 'Enter Title Formatting pattern:', titleFormatStr);
            if (newVal !== null && newVal !== titleFormatStr) {
                titleFormatStr = newVal;
                window.SetProperty(PROP.titleFormatStr, titleFormatStr);
                try {
                    titleFormat = fb.TitleFormat(titleFormatStr);
                } catch (e) {
                    fb.ShowPopupMessage('Invalid title format:\n' + e, 'Queue Editor');
                    break;
                }
                loadQueue();
                window.Repaint();
            }
            break;
        case CMD.SAVE_PLAYLIST:
            saveQueueAsPlaylist();
            break;
        case CMD.RANDOMIZE:
            randomizeQueue();
            break;
        case CMD.FLUSH:
            flushQueue();
            break;
        case CMD.RESTORE_FLUSHED:
            restoreFlushedQueue();
            break;
        case CMD.GOTO_PLAYING:
            goToPlayingTrack();
            break;
        case CMD.ALLOW_DRAG_REMOVE:
            allowDragToRemove = !allowDragToRemove;
            window.SetProperty(PROP.allowDragToRemove, allowDragToRemove);
            window.Repaint();
            break;
        case CMD.AUTO_QUEUE_PLAYLIST:
            autoSyncQueuePlaylist = !autoSyncQueuePlaylist;
            window.SetProperty(PROP.autoSyncQueuePlaylist, autoSyncQueuePlaylist);
            if (autoSyncQueuePlaylist) syncQueuePlaylist();
            window.Repaint();
            break;
        case CMD.CONFIGURE:
            window.ShowConfigureV2();
            break;
    }
    return true;
}

function on_colours_changed() {
    // Colors only — fonts are untouched, so no GDI objects are recreated here.
    updateColors();
    computeListBounds();
    window.Repaint();
}

function on_font_changed() {
    // foobar2000 font set changed: rebuild so metrics/label heights follow.
    rebuildFonts();
    updateGeometry();
    computeListBounds();
    window.Repaint();
}

// ===== Utility Functions =====

function promptInput(caption, prompt, def) {
    try {
        // error_on_cancel = true so cancel / Esc throws; the catch turns it into null.
        const r = utils.InputBox(window.ID, prompt, caption, def, true);
        return (r === undefined) ? null : r;
    } catch (e) {
        return null;
    }
}

function goToPlayingTrack() {
    const nowPlaying = fb.GetNowPlaying();
    if (!nowPlaying) {
        fb.ShowPopupMessage('No track is currently playing.', 'Queue Editor');
        return;
    }

    let foundIndex = -1;
    for (let i = 0; i < queue.length; i++) {
        if (queue[i].handle.Compare(nowPlaying)) {
            foundIndex = i;
            break;
        }
    }

    if (foundIndex !== -1) {
        selectOnly(foundIndex);
        focusedIndex = foundIndex;
        scrollToSelected();
        window.Repaint();
    } else {
        fb.ShowPopupMessage('Currently playing track is not in the queue.', 'Queue Editor');
    }
}

/**
 * Mirrors the playback queue into a dedicated "Queue" playlist, created on demand.
 * Playlist edits cannot re-trigger on_playback_queue_changed, so the guard is only
 * defensive against nested calls.
 */
function syncQueuePlaylist() {
    if (!autoSyncQueuePlaylist || syncingQueuePlaylist) return;
    try {
        syncingQueuePlaylist = true;
        const idx = plman.FindOrCreatePlaylist(QUEUE_PLAYLIST_NAME, true);
        if (idx < 0) return;
        const handles = plman.GetPlaybackQueueHandles();
        plman.ClearPlaylist(idx);
        if (handles.Count > 0) {
            plman.InsertPlaylistItems(idx, 0, handles);
        }
    } catch (e) {
        // Never let automation errors break the panel; retry on next queue change.
    } finally {
        syncingQueuePlaylist = false;
    }
}

function saveQueueAsPlaylist() {
    try {
        const name = promptInput('Save Queue', 'Enter a name for the new playlist:', 'Queue backup');
        if (name) {
            const playlistIndex = plman.CreatePlaylist(plman.PlaylistCount, name);
            const handle_list = plman.GetPlaybackQueueHandles();
            plman.InsertPlaylistItems(playlistIndex, 0, handle_list);
            plman.ActivePlaylist = playlistIndex;
        }
    } catch (e) {
        // Silently ignore cancellation
    }
}

/**
 * Releases every GDI object owned by the panel. Nulls the references afterwards so
 * a later rebuildFonts()/clearArtCache() cannot double-dispose.
 */
function on_script_unload() {
    // Mark first: any album-art promise still in flight will now dispose its bitmap
    // and return instead of calling Repaint() on the unloaded script.
    g_unloaded = true;

    clearArtCache();
    g_artPending.clear();
    disposeDragPreview(); // free the drag ghost GDI memory

    itemFont = durationFont = iconFont = iconFontLg = iconFontSm = headerFont = null;

    // Remove the scratch drop playlist so the user's playlist list is not polluted.
    const bufferIdx = plman.FindPlaylist(BUFFER_PLAYLIST);
    if (bufferIdx !== -1) plman.RemovePlaylist(bufferIdx);
    try { window.Tooltip.Deactivate(); } catch (e) {}
}

initialize();
