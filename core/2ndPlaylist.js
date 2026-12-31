'use strict';
window.DefineScript('2nd Playlist', { author: 'eurekagliese', version: '22.4', features: { drag_n_drop: true } });

/**
 * 2nd Playlist View for foobar2000 (Spider Monkey Panel / JSplitter)
 * 
 * Features:
 * - Playlist views: grid, list, and Spotify-style, with configurable layouts, album art, backgrounds, hover zoom, and now-playing badges
 * - Group-track Blur: each group's cover blurred behind its header and its tracks.
 * - Customizable group-header layouts: 2×2 grid, 3-row list, 3×2 detailed, and single-line
 * - ★ Artist top-track badges using the shared Last.fm/Deezer index from the Artist Profile panel
 * - Now-playing highlights, progress indicators, queue positions, and auto-scroll
 * - Live spectrum visualizer
 * - Playback progress wipe that fills the currently playing row
 * - Star ratings and Love synced with Playback Statistics
 * - Dark, light, and system themes; adjustable header height
 * - Mirror or independent playlist modes
 * - Playlist switcher with search and management tools, plus undo/redo and playlist locking
 * - Playlist tools to remove duplicate or dead tracks, or create playlists from rated and ★-marked tracks
 * - Find, filter, and quick-type search
 * - Reorderable custom columns with TitleFormat and relative dates
 * - Drag and drop, native Edit menu, keyboard navigation, and Ctrl+C/X/V shortcuts
 * - Momentum scrolling and customizable selection styles
 * - Emoji support in playlist names and track titles
 * - Flow Mode: album-art backgrounds with adjustable opacity
 * - Lazy album-art loading, batch scanning, progress indicators, and cache tools
 * 
 * Changelog:
 * 22.4
 * - Change: theme assets are now installed from Artist Profile.
 * - Fix: paused spectrum badges clear after being hidden, and font and confirmation dialogs attach to the panel.
 * 22.3
 * - Fix: the panel no longer fails to load without BroadcastChannel, and the tooltip is dismissed on unload.
 * - Chore: condensed the feature overview.
 * 22.2
 * - Change: theme assets installed from Artist Profile take effect immediately without reloading the panel.
 * 22.1
 * - Fix: the Grid / List view button now turns Spotify View off and resets Row Layout to Single-Line when Spotify View is on.
 * 22.0
 * - Fix: a saved startup state with Spotify View and Grid View both on now starts in List view with Spotify View off and Row Layout set to Single-Line.
 * 21.9
 * - Change: when Spotify View is on, toggling Grid View keeps List view, turns Spotify View off and resets Row Layout to Single-Line.
 * 21.8
 * - Change: search boxes now accept text from input methods (IME) and show the text while it is composed.
 * - Fix: the component version check no longer accepts non-numeric version strings.
 * 21.7
 * - Change: confirmation dialogs now use the standard message box.
 * 21.6
 * - Cleanup: removed invalid bitmap release calls left over from the old API.
 * 21.5
 * - Animation timers now stop while the panel is hidden and resume when it is shown; requires JSplitter 4.4.8 or later.
 * 21.4
 * - Performance: much lower idle CPU (spectrum animation pauses off-screen, art keys cached per row, expanded-card blur composited once) and a smaller art memory ceiling.
 * 21.3
 * - Playlist Lock now blocks external playlist-content replacement (e.g. from Album List) so a locked playlist keeps its contents.
 * 21.2
 * - Undo / Redo now use foobar2000's native Edit/Undo and Edit/Redo commands instead of the independent panel stack.
 * 21.1
 * - Fix: artist flag no longer overflows panel edge or underflows header text width on narrow panels; country code no longer evaluated per track when the flag is off.
 * 21.0
 * - Fix: descenders clipped in the 3x2 Detailed group header layout.
 * 20.9
 * - Feature: Option to show the artist's country flag.
 * 20.8
 * - Changed: Layout sizes now dynamically scale with host DPI.
 * 20.7
 * - Removed: Debug Mode feature (Edit Script, Reload, Debug Mode toggle, Top Tracks Index Info).
 * - Moved: Sort by and Group by submenus from Playlist Actions to top-level menu items.
 * 20.6
 * - Fixed: batch art scan no longer crashes on playlist load.
 * - Fixed: love toggle survives unwritable files.
 * - Fixed: dead header-button cases removed.
 * - Fixed: scroll re-clamps on size.
 * - Fixed: on_unload flushes pending art-index writes.
 * - Fixed: focused-index bounds-checked before playlist access.
 * 20.5
 * - Fixed: duplicate entries in a playlist are now treated as separate rows, so playing or clicking one highlights and scrolls to that copy instead of jumping back to the first one.
 * 20.4
 * - Fixed: cross-panel love updates also match the cue-sheet subsong, so the heart no longer changes on the wrong track of a single-file album.
 * 20.3
 * - Fixed: the playing track's album-art accent is applied again (a leftover line cleared it right after it was computed, so the accent playing style and the header accent background never appeared).
 * - Fixed: changing the grouping pattern, the group header format or the Grouping toggle now updates the view immediately instead of reusing cached group keys and header text.
 * - Fixed: tracks without artwork no longer receive and permanently cache foobar2000's stub image, so the "no artwork" placeholder works again.
 * - Fixed: Undo / Redo now respect Playlist Locking.
 * - Fixed: switching playlists clears the search filter completely - the list no longer stays filtered behind an empty search box.
 * - Fixed: "Remove Duplicates" no longer deletes separate tracks of a cue sheet that share one file.
 * - Fixed: double-clicking a grid tile no longer collapses the card its first click just opened.
 * - Fixed: the header accent background applies as soon as it is enabled, and merged selection borders use each block's own accent color.
 * - Fixed: closing the playlist switcher by clicking outside it stops the search-caret blink timer.
 * - Fixed: deleting or renaming the tracked playlist in foobar2000 no longer leaves the panel pointing at a dead playlist.
 * - Fixed: the panel keeps its geometry if on_size is invoked without arguments, and cross-panel love updates expanded grid cards too.
 * 20.2
 * - Fixed: pasted tracks can now be played (they were added to the internal list but not synced to foobar2000); copy/cut/paste menu items now work instead of doing nothing.
 * 20.1
 * - Fixed: the panel no longer becomes unresponsive on track lists whose tracks have no album art; art-less tracks and albums are now probed once instead of on every repaint.
 * - Fixed: the "Last Played" custom column now updates when a track is played again, instead of keeping the value from the first play.
 * - Changed: tracks can no longer be added to an auto playlist; the panel says so instead of failing silently.
 * 19.8
 * - Feature: Theme menu now offers Dark / Light / System Sync so the palette follows foobar2000's light/dark theme; an `on_colours_changed` hook re-derives the theme live without a reload.
 * - Fix (System Sync): host background luminance now reads the COLORREF byte order (BBGGRR) correctly, so light hosts resolve to the light palette and dark hosts to dark.
 * 19.9
 * - System Sync now follows foobar2000's light/dark theme via the host window.IsDark flag; the background-color luminance probe did not move with the theme toggle, so it could not track it.
 * 20.0
 * - Moved Grid View settings from View Settings into a dedicated top-level Grid submenu; the Grid Tile Background color picker also moved there from Colors.
 * 19.6
 * - Fix: 2ndPlaylist now also writes the Loved Status tag (FCL_LOVED by default) alongside MOOD when toggling love, matching fluent-control-panel's tag writes so the tag is consistent for Last.fm batch sync and external readers.
 * 19.5
 * - Feature: cross-panel love toggle via BroadcastChannel; clicking love in either panel triggers Last.fm sync and updates both hearts immediately.
 * - Fixed: love heart stayed empty after toggling because RunMainMenuCommand fired its rebuild hook before the MOOD tag was written; MOOD is now written first.
 * - Fixed: love heart showed empty on hover after click because isHoverLove was not cleared; the state is now reset before repaint.
 * 19.3
 * - Feature: "Sort by" and "Group by" preset submenus (Artist, Album, Year, File Path, Decade, Custom Title Format, plus user-added presets); Group by also sorts so groups stay contiguous.
 * - Feature: clicking the scrollbar track pages the track list toward the click; the thumb still drags.
 * - Feature: custom column presets (Last Played, Play Count, Codec) in the Custom Columns menu.
 * - Fixed: "Group by Decade" grouped by folder path instead of decade.
 * 19.2
 * - Fixed: clicking the Love/Mood column now toggles the heart immediately and holds it on the next rebuild.
 * 19.1
 * - Fixed: the love icon now turns off for tracks saved as un-loved, and honors a configurable Loved fallback tag.
 * 18.9
* - Fixed: rating stars and the love icon are cached, preventing UI slowdowns during playback.
* 18.8
* - Changed: added Segoe UI and Segoe Fluent Icons icon options.
* 18.7
* - Fixed: item focus no longer errors when nothing is focused; rebuilt rows now reuse cached artwork and metadata.
* - Perf: reduced per-frame allocations and sped up track-position lookups.
* 18.6
 * - Fixed (★): a track that drops off an artist's top tracks now loses its badge on refresh instead of keeping it until a full rebuild.
 * - Fixed (★): a superseded index load can no longer leave the ★ index unbuilt for the rest of a session.
 * - UI (★): added a "Rebuild Top Tracks Index" menu item that re-scans the per-artist caches, and "Top Tracks Index Info" under Debug Mode.
 * - Fixed: the required JSplitter version is now 4.2.0, matching the APIs this panel uses.
 * 18.5
 * - Changed (★): the Top Tracks index is refreshed when the panel is focused, at startup and from a new "Refresh Top Tracks Index" menu item, instead of a background poll.
 * - Fixed (★): the Top Tracks index no longer re-reads and re-merges the shared index file on every startup.
 * 18.4
 * - Fixed: reordering or removing tracks keeps the list anchored to its current position instead of jumping to the top.
 * - Fixed: dragging tracks inside the panel now announces "Move to position N" instead of "Add to Independent List".
 * - Feature: a group header being dragged in the list view is highlighted with an accent outline, and the drop insertion line now marks collapsed groups correctly.
 * 18.3
 * - Fixed (view toggle): the now-playing card or group keeps its expanded state when switching between Grid and List instead of collapsing.
 * 18.1
 * - Feature (Header Style): added an "Icons" radio group that switches the header buttons between text symbols and Segoe Fluent Icons (text symbols by default).
 * 18.0
 * - Changed (Header Style > Height: Compact): the playlist name text, the header button glyphs and the header buttons now use the Compact mode sizes.
 * 17.9
 * - Changed (playing row): the progress wipe now draws behind the track text and rating elements instead of on top of them.
 * 17.8
 * - Fixed (Grid View): the playback progress wipe now starts at the track row's left edge instead of being inset by the card's corner radius.
 * 17.7
 * - Changed (menu): the debug actions are now listed directly in the top-level menu below the memory reading, instead of in a "Debug" submenu. They still appear only while "Debug Mode" is enabled.
 * 17.6
 * - Fixed (blue flash on double-click): the row that gets selected before playback starts now takes its accent from its own artwork, instead of the shared value that is still unset at that moment. This is what actually removed the flash.
 * - Changed (accent color): the panel now holds the last artwork-derived accent instead of returning to the default blue when artwork is missing.
 * 17.5
 * - Fixed (blue flash on double-click): the playing row now takes its color from its own cached artwork, so it no longer flashes the default blue (or the previous track's color) before the asynchronous accent arrives.
 * - Changed (playing row): the progress indicator is now a translucent wipe that fills the whole row instead of a bar along its bottom edge.
 * - Changed (menu): "Interaction" is now "UI Settings", and "Debug Mode" moved into it.
 * - Changed (menu): the "Debug" submenu is now the first entry in the top-level menu for quick access while debugging.
 * 17.4
 * - Feature (keyboard): Shift+Home / Shift+End now extend the selection from the anchor to the top or bottom row.
 * - Feature (playing row): added an optional progress bar along the bottom edge of the currently playing row, on by default.
 * - Feature (menu): added a "Debug" submenu. With "Debug Mode" enabled it exposes Edit Script and both panel Reload variants; note that clearing all settings also clears Debug mode.
 * - Changed (menu): "Cache Management" is now "Album art cache".
 * - Fixed (search box): the pill's accent ring now tracks real keyboard focus only, so a leftover filter or Find mode no longer makes it look permanently focused.
 * 17.3
 * - Change (Startup): the JSplitter check now probes a required API and no longer logs on every load.
 * 17.2
 * - Chore (★): the Top Tracks menu item and the shared-index references now name the panel "Artist Profile".
 * 17.1
 * - Added: an outdated JSplitter is now reported in-panel with a link to the releases page, instead of a dialog.
 * 17.0
 * - Fixed ("Index is out of bounds" on a rating hook): cached row indices now go through a bounds-checked accessor, because the playlist handle list throws instead of returning undefined.
 * - Fixed (rating hooks): one failing handle no longer abandons the rest of the batch, leaving later rows stale.
 * 16.9
 * - Chore (★): dropped the BroadcastChannel announcement; the file-stamp poll is now the single delivery path for top-track badges.
 * - Perf (★): artist-profile now announces each changed artist over a BroadcastChannel, so the badge appears immediately instead of after up to 5 s. The file stamp poll still runs as the reconciliation path.
 * 16.8
 * - Changed: starting a track no longer scrolls/centers the list; the now-playing row is only scrolled into view when the new "Scroll View to Playing Track" option is enabled.
 * 16.7
 * - Perf: the ★ top-tracks aggregate index and the one-time legacy cache scan are now read and parsed in a Worker, so playing a new artist no longer stalls the UI thread on large cache JSON.
 * 16.6
 * - Fixed (status toast): the overlay is now centered and grows to show the whole message, wrapping long text instead of truncating it.
 * - Fixed (grid view): the expanded-card header's Date / Total Track column and track-count pill now sit flush with the card edge, matching list view.
 * 16.5
 * - Fixed (Small header text did not scale): added separate header fonts for titles, search text, icons and buttons. Existing track-list fonts remain unchanged.
 * - Fixed header font sizing: header text now fits the band and search pill below 30px. Full and Compact modes remain unchanged.
 * - Feature (top header height): added View Settings > Header Style > Height:Full (45px), Compact (30px), Small (24px) or Custom (24–60px).
 * - Compact Mode now selects Compact or Full header height automatically. Users can still override it with Small or Custom.
 * - Search bar and button heights now adapt below 30px. Shared geometry helpers keep drawing and hit-testing aligned.
 * - Header height changes no longer rebuild rows or move the scroll anchor; only the viewport and controls are repositioned.
 * - Fixed (blank strip below the last row): scroll position is now reclamped whenever the header height changes, including through Compact Mode.
 * 16.4
 * - Fixed (switcher clicked the wrong playlist while scrolled): drawing, hit-testing and drag-and-drop now use the same filtered row indexes.
 * - Fixed (switcher scrollbar jumped while dragging): painting, hit-testing and dragging now share the same scrollbar geometry.
 * - Fixed (switcher snapped back after dragging): scrollbar drags now update both the current and target offsets; clicks stop scrolling momentum first.
 * - Fixed (switcher could remain scrolled past the end): scrolling is reclamped whenever the filtered list changes.
 * - Fixed (clicks landed on invisible rows): paint, hover, click and drag-and-drop now share the same visible-row checks.
 * - Corrected the 16.2 switcher fix: fractional offset handling was fixed, but the whole-row offset was still missing.
 * 16.3
 * - Removed the overscroll glow. Momentum rubber-band scrolling remains unchanged.
 * - Feature (toggleable "Start with no image"): added a persisted setting under Settings > Cache Management. It defaults ON to preserve existing behavior and updates artwork loading immediately when changed.
 * - Fixed (★ badge broke card outlines): the badge is now inset from the border and kept away from rounded corners.
 * 16.2
 * - Fixed (album art could stop loading permanently): rejected art requests now release their request and in-flight slots.
 * - Fixed (stale accent after track changes): null art results now clear the blurred background and accent instead of leaving the previous track's state.
 * - Fixed (undo/redo affected the wrong playlist): snapshots now preserve and restore playlist identity using its GUID.
 * - Fixed (redo history was cleared by no-op actions): undo snapshots are now created only when a playlist actually changes.
 * - Fixed (switcher clicked the wrong playlist): painting, hovering, clicking and drag-and-drop now share row-position calculations.
 * - Fixed (switcher geometry drift): all overlay, scrolling and icon calculations now use shared geometry helpers.
 * - Fixed (love used the UTC date): mood dates now use the local calendar date.
 * - Fixed (love required a rebuild to appear): liking a track now refreshes its metadata and row immediately.
 * - Fixed (startup order hazard): layout updates now run after the title-formatting object is initialized.
 * - Fixed (art pruning did not hold): the disk-art index is now authoritative, avoiding re-added entries and unnecessary file checks.
 * - Fixed (art pruning deleted live thumbnails): eviction no longer deletes files; disk cleanup remains an explicit action.
 * - Fixed (switcher names were truncated): unlocked rows no longer reserve space for the lock icon.
 * - Perf: art-index writes are debounced instead of writing the entire JSON index for every art load.
 * - Perf: list hit-testing now starts at the first visible row instead of scanning the entire list.
 * - Perf: card playing-state checks are cached until the playing track changes.
 * - Perf: paint no longer performs repeated query lowercasing or star-glyph measurements.
 * - Fixed (circle and rounded artwork drifted): shaped-art brushes are created per draw to avoid cumulative translations.
 * - Perf: metadata changes now rebuild rows only when the changed track is visible in this panel.
 * - Fixed (the wrong track was activated): press and release hit-tests now use the release position consistently. 
 * - Robustness: all sync and selection guards now use `try/finally`, preventing failed playlist calls from disabling synchronization.
 * - Robustness: status overlays now validate their dimensions and corner radius before drawing.
 * - Fixed (unused drag flag): removed the ineffective `isDraggingToSwitcher` flag; overlay hit-testing now runs whenever the overlay is visible.
 * - Cleanup: removed the obsolete grid implementation, unused art helpers and constants.
 * - Cleanup: restored switcher auto-scroll block nesting.
 * - Cleanup: centralized mouse and drag cleanup in `resetDragState()`, including timer cleanup.
 * - Cleanup: removed duplicate virtual-key definitions; only keys missing from `Flags.js` remain local.
 * 16.1
 * - Fixed (quick type search): matching tracks are now scrolled into view.
 * - Fixed (Home / End): jumping to the first or last track now repaints and reveals it.
 * - Fixed (keyboard navigation): all arrow and page-navigation commands now reveal the focused row using minimal scrolling instead of recentering the view.
 * 16.0
 * - Perf (startup): album-art loading is deferred until playback starts, reducing startup work and I/O.
 * 15.9
 * - Perf (art loading): limited concurrent art requests to four and added a "Loading..." placeholder.
 * - Perf (top-tracks index): doubled the legacy scan batch size to reduce timer overhead.
 * - Perf (startup): deferred top-tracks index creation until after the initial load and first paint.
 * 15.8
 * - Fixed (Spectrum Visualizer): spectrum bars now have uniform widths and integer-aligned spacing, removing rounding artifacts.
 * 15.7
 * - Feature (Playlist Actions): added a "Generate Playlist..." submenu for creating playlists from rated or top tracks in the active playlist.
 * 15.6
 * - Fixed (Spotify View): the track index is now centered in the space between the row edge and album art.
 * 15.5
 * - Fixed (view refresh): Track Title Format changes now rebuild rows and appear immediately.
 * - Fixed (row layout): changing the row layout no longer automatically enables the track-art column.
 * - Feature (row layout): customization now focuses on per-row TitleFormats. Global font and color editors were removed.
 * - Feature (Spotify View): added Off, 1 Row, 2 Rows and 3 Rows options. Selecting a row count also enables the matching row layout and track-art column.
 * 15.4
 * - Feature (alternative track views): added Single-Line, Two-Row and Three-Row layouts with configurable title formats, automatic row heights and Spotify-style artwork.
 * - Feature (row layout customization): added per-mode TitleFormat, font and color settings with reset support, stored separately from global settings.
 * - Perf (layout changes): preserved caches and scroll position during row-layout changes and used the existing batched rebuild.
 * - Perf (art loading): added a viewport-first art pump that prioritizes playing, selected and focused tracks while avoiding repeated attempts for tracks without artwork.
 * - Feature (processing feedback): added an animated or determinate progress bar for row rebuilding and art warming, with automatic timeout and minimal repainting.
 * 15.3
 * - Fixed (invisible status feedback): status messages and album-art scan progress now render in a bottom-left overlay.
 * - Fixed (batch scan control): scans now stop cleanly, avoid duplicate completion messages, debounce disk-index writes and report fetched, cached and failed totals.
 * - Feature (cache menu): moved Cache Management to a top-level Settings submenu and added memory-cache clearing, selected-track scans, scan controls and live progress statistics.
 * 15.2
 * - Fixed (foreign rating refresh): ratings changed from another panel now update immediately without switching playlists.
 * 15.1
 * - Removed rating re-sync polling, diagnostics and interval settings. External rating changes now use the metadata-change hook.
 * 15.0
 * - Fixed (native Edit menu disabled): the panel now claims the active playlist context and publishes its selection to foobar2000.
 * - Fixed (selection synchronization): panel selections now sync to foobar2000 when Two-Way Synchronization is enabled.
 * - Fixed (stale native selection): deleting selected tracks now clears the corresponding native selection.
 * 14.x
 * - Rating overhaul: added toggleable stars, live hook-based updates, foreign-rating synchronization, command fixes, selection improvements and merged-run borders.
 * - UI improvements: enhanced grid cards, hover zoom, now-playing badges, playlist locks, hamburger menus, search pills, header fixes and switcher behavior.
 * - Fixed "Go to Playing" for off-screen tracks and native-focus cases.
 * 13.x
 * - Reworked Artist Top Tracks indicators with aggregated indexing, caching, canonicalization and background loading.
 * - Added group-header layouts, per-layout formats, 3×2 layouts and automatic height.
 * - Added reorderable custom columns with optional relative dates.
 * - Added per-mode row TitleFormat, font and color customization.
 * 12.x
 * - Refined Grid View with multi-column tiles, expandable cards, accordion mode, hover selection, unified art caching, disk caching and viewport-first loading.
 * - Improved search navigation, including Home/End caret movement and Find/Filter mode.
 * 11.x
 * - Added Grid View refinements, hover zoom, now-playing indicators, playlist locks, header improvements and switcher overlay updates.
 * 10.x
 * - Added grid tile sizing, borders, text scaling, tile ratings, art refresh and cross-fade view transitions.
 * 9.x
 * - Added the Grid View foundation: album-art tiles, expandable cards, hover play controls and tile hover indicators.
 * - Added enhanced selection, clipboard shortcuts and duplicate/dead-track removal.
 * 8.x
 * - Added core panel features including fonts, emoji, playlist switching, drag-and-drop, keyboard shortcuts and initial Grid/List modes.
*/

window.DrawMode = 1;
window.DlgCode = 0x0004 | 0x0080; // DLGC_WANTALLKEYS | DLGC_WANTCHARS for IME input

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

const requiredVersionStr = '4.4.8';
if (!is_compatible(requiredVersionStr)) {
    fb.ShowPopupMessage(
        `This script requires a newer version of JSplitter. ` +
        `\n\nCurrent component version ${utils.Version} is not compatible .` +
        `\n\nPlease update the component to the latest version from https://github.com/dima-lur/jsplitter/releases/latest`);
}

include('docs/Flags.js');
include('docs/Helpers.js');

const DPI = window.DPI;
function _scale(size) { return Math.round(size * DPI / 72); }

// ========================
// NATIVE SELECTION CONTEXT
// ========================

/**
 * UI selection holder published to foobar2000 (selection viewers,
 * fb.GetSelection()). Playlist-viewer pattern from the FbUiSelectionHolder
 * documentation.
 */
const g_selectionHolder = fb.AcquireUiSelectionHolder();

// Claim the active playlist context once on startup so the native Edit menu
// and fb.RunMainMenuCommand("Edit/...") work while this panel has focus
// (official workaround documented under plman.SetActivePlaylistContext).
window.SetTimeout(() => {
    plman.SetActivePlaylistContext();
    g_selectionHolder.SetPlaylistSelectionTracking();
}, 0);

/**
 * Re-claims the playlist context whenever the panel regains focus, so the
 * native Edit menu stays enabled while the panel is the focused viewer.
 * Called on focus only (not on every click), per the official docs.
 * @param {boolean} is_focused - New focus state
 */
function on_focus(is_focused) {
    if (is_focused) {
        plman.SetActivePlaylistContext();
        g_selectionHolder.SetPlaylistSelectionTracking();
        // Pull, don't poll: picks up anything Artist Profile published while this panel was unfocused.
        refreshTopTracksAgg();
    }
}

/**
 * Stops the animation timers while the panel is hidden and restarts them, and
 * refreshes the ★ index, as soon as it becomes visible again.
 */
function on_visibility_changed(is_visible) {
    if (is_visible) {
        if (showSpectrum && playingTrackHandle && !fb.IsPaused && !spectrumTimer) {
            spectrumTimer = window.SetInterval(on_timer, 50);
        }
        if (showPlayingProgress && playingTrackHandle && !playProgressTimer) {
            playProgressTimer = window.SetInterval(onPlayProgressTick, TIMING.PLAY_PROGRESS_TICK);
        }
        refreshTopTracksAgg();
        window.Repaint();
    } else {
        if (spectrumTimer) {
            window.ClearInterval(spectrumTimer);
            spectrumTimer = null;
        }
        if (playProgressTimer) {
            window.ClearInterval(playProgressTimer);
            playProgressTimer = null;
        }
    }
}

// ========================
// CALLBACKS (host)
// ========================

/**
 * Fires when foobar2000's color/theme scheme changes. Re-derives the dark flag
 * from the host background so the palette follows foobar2000's light/dark theme;
 * in a fixed Dark/Light mode this is a (cheap) no-op re-resolve.
 */
function on_colours_changed() {
    syncThemeFromMode();
    updateColors();
    window.Repaint();
}

// ========================
// CONSTANTS
// ========================

/** Drag & Drop Effect Constants */
const DROPEFFECT_NONE = 0;
const DROPEFFECT_COPY = 1;
const DROPEFFECT_MOVE = 2;
const DROPEFFECT_LINK = 4;

// Only the keys Flags.js does NOT ship: F3, F4 and the Ctrl shortcuts. Page Up/Down,
// Shift, Control, Home, End, Back and the arrows are global constants from Flags.js.
const VK = {
    F3: 0x72,
    F4: 0x73,
    Z: 0x5A,
    A: 0x41,
    M: 0x4D,
    C: 0x43,
    X: 0x58,
    V: 0x56
};

/** Disk Cache Configuration */
const ART_CACHE_DIR = fb.ProfilePath + 'cache\\2ndplaylist\\art\\';
if (!utils.IsDirectory(ART_CACHE_DIR)) utils.CreateFolder(ART_CACHE_DIR);
const CACHE_THUMB_SIZE = 250;

/**
 * Prefix marking an `artOnDisk` entry as a group album thumbnail. Both the
 * group key and the track key are bare CRC32 hashes, so without a distinct
 * prefix a track could match a group's cached file (and serve the wrong cover).
 */
const GROUP_DISK_PREFIX = 'g:';

/**
 * Drops the cached group thumbnails and their disk index entries.
 *
 * The group disk key does not depend on the group art source, so switching the
 * source would otherwise keep serving the previous source's image from disk.
 * @returns {void}
 */
function clearGroupArtOnDisk() {
    for (const key of Array.from(artOnDisk)) {
        if (!key.startsWith(GROUP_DISK_PREFIX)) continue;
        artOnDisk.delete(key);
        try { utils.RemovePath(getArtCachePath(key.substring(GROUP_DISK_PREFIX.length))); } catch (e) {}
    }
    scheduleSaveArtOnDisk();
}

/**
 * Generates full cache file path using hash-based subdirectory structure.
 * Organizes cache into subdirectories by first 3 characters of hash (000-999).
 * This ensures <10 files per directory for optimal filesystem performance.
 * The subdirectory is created lazily on first use (knownArtSubdirs avoids
 * repeating the IsDirectory/CreateFolder pair per key), which replaced the
 * startup loop that synchronously stat-ed all 1000 subdirectories.
 * @param {string} artKey - CRC32 hash key (numeric string)
 * @returns {string} Full path to cache file
 */
function getArtCachePath(artKey) {
    const subdir = artKey.substring(0, 3);
    const subdirPath = ART_CACHE_DIR + subdir;
    // Create the subdirectory on first use; knownArtSubdirs tracks which exist.
    if (!knownArtSubdirs.has(subdir)) {
        if (!utils.IsDirectory(subdirPath)) utils.CreateFolder(subdirPath);
        knownArtSubdirs.add(subdir);
    }
    return subdirPath + "\\" + artKey + ".jpg";
}

/**
 * Persists the artOnDisk set to disk as JSON to avoid FileExists checks on startup.
 * Serializing up to 10k keys is not free on the UI thread, so the write is
 * skipped entirely when nothing was added/removed since the last save
 * (artOnDiskDirty is set by scheduleSaveArtOnDisk at every mutation site that
 * wants persistence).
 */
const ART_ON_DISK_FILE = fb.ProfilePath + 'cache\\2ndplaylist\\art_on_disk.json';
let artOnDiskDirty = false;
function saveArtOnDisk(force = false) {
    if (!force && !artOnDiskDirty) return;
    artOnDiskDirty = false;
    try {
        utils.WriteTextFile(ART_ON_DISK_FILE, JSON.stringify([...artOnDisk]), true);
    } catch (e) {}
}

/**
 * Debounced variant of saveArtOnDisk() for hot paths (batch scans write the
 * index once per processed track otherwise). Coalesces writes to at most one
 * every 2 seconds while the scan runs, and skips the rewrite when the set did
 * not change since the last write.
 */
function scheduleSaveArtOnDisk() {
    artOnDiskDirty = true;
    if (artOnDiskSaveTimer) return;
    artOnDiskSaveTimer = window.SetTimeout(() => {
        artOnDiskSaveTimer = null;
        saveArtOnDisk();
    }, 2000);
}

/**
 * Flushes any pending debounced artOnDisk write immediately (scan stop, unload).
 * Writes only when there is actually something pending (a scheduled write or an
 * unsaved mutation), so a quit with a quiet index costs no disk I/O.
 */
function flushArtOnDiskSave() {
    const hadTimer = !!artOnDiskSaveTimer;
    if (artOnDiskSaveTimer) {
        window.ClearTimeout(artOnDiskSaveTimer);
        artOnDiskSaveTimer = null;
    }
    if (hadTimer || artOnDiskDirty) saveArtOnDisk(true);
}

function loadArtOnDisk() {
    try {
        if (utils.IsFile(ART_ON_DISK_FILE)) {
            const arr = JSON.parse(utils.ReadTextFile(ART_ON_DISK_FILE));
            if (Array.isArray(arr)) {
                artOnDisk = new Set(arr);
            }
        }
    } catch (e) {
        artOnDisk = new Set();
    }
}

/** Cache Size Limits */
const CACHE = {
    MAX_ART: 500,
    // Hard ceiling so very large playlists can't grow the art cache without
    // bound (memory). Scaled toward playlist.Count by getArtCacheCap().
    // 1200 x 250x250 32bpp thumbnails ≈ a ~300 MB worst case; evicted entries
    // reload from the on-disk JPEG cache, so the visual cost is negligible.
    MAX_ART_HARD: 1200,
    // Raised from 100: large libraries with many distinct albums previously
    // thrashed this cache (single-oldest eviction) and re-triggered async art
    // loads, causing grid-tile flicker during scroll.
    MAX_GROUP_ART: 300,
    // Hard ceiling for the group-art cache (scaled by getArtCacheCap()).
    MAX_GROUP_ART_HARD: 2000,
    MAX_METADATA: 2000,
    // Hard ceiling so very large playlists can't grow the metadata cache without bound.
    MAX_METADATA_HARD: 20000,
    MAX_GROUP_BLUR_METRICS: 200,
    // Bounds for previously unbounded caches
    MAX_SWITCHER_TEXT_CACHE: 5000,
    MAX_ART_ON_DISK: 10000,
    MAX_ART_PATH_CACHE: 4000,
    MAX_LOW_RES_RETRIED: 1000,
    MAX_ART_MISSING: 2000,
    MAX_QUEUE_CACHE: 5000,
    MAX_KNOWN_ART_SUBDIRS: 1000,
};

/**
 * Minimum acceptable album-art pixel width. The first async foobar art fetch
 * often returns a downscaled/embedded thumbnail; anything below this is treated
 * as a "low-res first fetch" and re-requested once to capture the full-res cover.
 * Kept well under CACHE_THUMB_SIZE so we only retry genuinely poor images.
 */
const LOW_RES_ART_THRESHOLD = 200;

/**
 * Effective metadata cache capacity. Scales with the live playlist size so that
 * scrolling a playlist larger than MAX_METADATA never thrashes the cache (which
 * forced a full TitleFormat re-eval on every new track and caused scroll jank),
 * while still respecting the hard ceiling to bound memory.
 * @returns {number} Effective metadata cache cap
 */
function getMetadataCacheCap() {
    return Math.min(CACHE.MAX_METADATA_HARD, Math.max(CACHE.MAX_METADATA, playlist.Count));
}

/**
 * Effective track-art cache capacity. Mirrors getMetadataCacheCap: scales with
 * the live playlist size so scrolling a large playlist doesn't constantly evict
 * the art cache (which forced repeated disk re-reads + GDI re-decodes and caused
 * scroll jank), while still respecting a hard ceiling to bound memory.
 * @returns {number} Effective track-art cache cap
 */
function getArtCacheCap() {
    return Math.min(CACHE.MAX_ART_HARD, Math.max(CACHE.MAX_ART, playlist.Count));
}

/** Layout Constants */
const LAYOUT = {
    MAIN_SCROLL_NORMAL_W: _scale(9),
    MAIN_SCROLL_THIN_W: _scale(3),
    SWITCHER_SCROLL_W: _scale(6),
    BTN_SPACING: _scale(4),
    SCROLL_FADE_SPEED: 15,
    DRAG_THRESHOLD: 5,
    MAX_UNDO_STATES: 10,
    MAX_HISTORY: 15,
    TIME_COL_W: _scale(45),
    RATING_COL_W: _scale(64),
    SEARCH_BAR_H: _scale(21),
    SEARCH_BAR_W: _scale(120),
    RIGHT_MARGIN: _scale(9),
    SWITCHER_ITEM_H: _scale(20),
    SWITCHER_SEARCH_H: _scale(23),
    HEADER_BTN_W: _scale(23),
    HEADER_BTN_H: _scale(20),
    // Top header bar height (v16.5). SEARCH_BAR_H / HEADER_BTN_H above are now
    // UPPER BOUNDS for the header children, not fixed sizes: applyHeaderHeight()
    // shrinks the search pill and the buttons so they always fit inside headerH.
    HEADER_H_MIN: _scale(18),           // floor for the Custom input
    HEADER_H_MAX: _scale(45),           // ceiling for the Custom input
    HEADER_H_FULL: _scale(34),          // the classic height
    HEADER_H_COMPACT: _scale(22),       // also what the Compact Mode toggle selects
    HEADER_H_SMALL: _scale(18),         // slimmest preset; equals HEADER_H_MIN
    // The header sizes Compact Mode uses. Applied to any band of HEADER_H_COMPACT
    // or less, so "Height: Compact" renders the same type and buttons as Compact
    // Mode instead of the full-size font squeezed into 30px.
    HEADER_FONT_COMPACT: _scale(9),
    HEADER_BTN_H_COMPACT: _scale(17),
    COMPACT_HEADER_H: _scale(29),
    GROUP_HEADER_MIN_H: _scale(23),
    GROUP_HEADER_MAX_H: _scale(150),
    LOVE_W: _scale(23),
    INDEX_OFFSET: _scale(30),
    ART_OFFSET: _scale(6),
    GRID_PAD: _scale(9),
    GRID_GAP: _scale(9),
    GRID_MIN_CELL_W: _scale(105),
    GRID_TOP_MARGIN: _scale(6),
    // Symmetric vertical inset (top + bottom) applied to each text row of the
    // 3x2 group header layouts so the three rows are vertically balanced.
    GRID_3X2_CELL_VPAD: _scale(5),
    TILE_ART_PAD: _scale(8),

    // Row Layout (v15.4)
    ROW_H_ONE: _scale(23),
    ROW_H_ONE_COMPACT: _scale(17),
    ROW_H_TWO: _scale(38),
    ROW_H_TWO_COMPACT: _scale(27),
    ROW_H_THREE: _scale(48),
    ROW_H_THREE_COMPACT: _scale(35),
    ROW_H_MAX: _scale(72),          // cap when custom line fonts demand a taller row
    ART_PAD: _scale(2),             // vertical art inset: artSize = rowH - 2*ART_PAD
    ROW_LINE_GAP: _scale(1),
    PROC_BAR_H: _scale(2),          // bottom processing bar height (spec 6.5)
    PROC_BAR_SEG: _scale(72),       // indeterminate segment width
    PLAY_PROGRESS_FILL_ALPHA: 60,  // playing-row progress wipe opacity over the row background
};

/** Timing Constants (milliseconds) */
const TIMING = {
    CURSOR_BLINK: 530,
    SEARCH_DEBOUNCE: 200,
    METADATA_PRUNE_DELAY: 5000,
    STATUS_MSG_DISPLAY: 2000,
    INC_SEARCH_DISPLAY: 2000,
    BATCH_ART_SCAN_DELAY: 100,
    // 25 ms between batch-scan items: still ~40 items/sec but leaves the UI
    // thread breathing room for stat + JPEG-encode work (was 10 ms).
    BATCH_ART_SCAN_INTERVAL: 25,
    SCROLL_FADE_HIDE_DELAY: 2000,
    AUTO_SCROLL_INTERVAL: 30,
    MIDDLE_SCROLL_INTERVAL: 16,
    PHYSICS_INTERVAL: 16,
    DRAG_LINE_INTERVAL: 16,
    BUILD_BATCH_SIZE: 1500,
    FILTER_BATCH_SIZE: 2500,
    BUILD_BATCH_DELAY: 2,
    CARD_ANIM_DUR: 220,
    GRID_TOGGLE_DUR: 200,
    // Row Layout (v15.4)
    VIEW_FADE_DUR: 180,
    BAR_TICK: 90,
    BAR_STEP_PX: _scale(11),
    PLAY_PROGRESS_TICK: 200,
    ART_PUMP_BATCH: 12,
    ART_PUMP_DELAY: 30,
    PROCESSING_MAX_LIFE: 10000,
};

/** Grid hover-zoom configuration */
const GRID_ZOOM_AMOUNT = 0.08; // scale-up factor (8%) applied to a hovered collapsed tile

/** Property Keys (for window.GetProperty/SetProperty) */
const PROP = {
    THEME_DARK: 'Theme.Dark',
    // Theme.Mode: 0 = Dark | 1 = Light | 2 = System Sync (follow foobar2000 theme)
    THEME_MODE: 'Theme.Mode',
    HEADER_STYLE: 'Header.Style',
    HEADER_SHOW_TITLE: 'Header.ShowTitle',
    HEADER_SHOW_SEARCH: 'Header.ShowSearch',
    HEADER_GRADIENT_OPACITY: 'Header.GradientOpacity',
    // 0 = Full | 1 = Compact | 2 = Small | 3 = Custom
    HEADER_HEIGHT_MODE: 'Header.HeightMode',
    // Custom pixel value, only read when HEADER_HEIGHT_MODE is 3
    HEADER_HEIGHT_PX: 'Header.HeightPx',
    // Header button icon set: 0 = Text Symbols (default) | 1 = Segoe Fluent Icons
    HEADER_BTN_ICON_FONT: 'Header.ButtonIconFont',
    VIEW_COMPACT: 'View.CompactMode',
    VIEW_FLOW: 'View.FlowMode',
    VIEW_FLOW_OPACITY: 'View.FlowModeOpacity',
    VIEW_BLURRED_BG: 'View.ShowBlurredBg',
    VIEW_BLUR_OPACITY: 'View.BlurredBgOpacity',
    VIEW_BLUR_OVERLAY: 'View.BlurOverlayColor',
    VIEW_BLUR_ART_ID: 'View.BlurArtId',
    VIEW_HEADER_FOOTER_ACCENT: 'View.HeaderFooterAccent',
    VIEW_HEADER_FOOTER_BLUR: 'View.HeaderFooterBlur',
    VIEW_HEADER_FOOTER_SOLID: 'View.HeaderFooterSolid',
    VIEW_SHOW_ROW_DIVIDERS: 'View.ShowRowDividers',
    VIEW_DIVIDER_OPACITY: 'View.RowDividerOpacity',
    VIEW_SELECTION_STYLE: 'View.SelectionStyle',
    VIEW_SELECTION_ACCENT_BORDER: 'View.SelectionAccentBorder',
    VIEW_PLAYING_STYLE: 'View.PlayingTrackStyle',
    VIEW_SHOW_SPECTRUM: 'View.ShowSpectrum',
    VIEW_SHOW_PLAYING_PROGRESS: 'View.ShowPlayingProgress',
    VIEW_GRID: 'View.GridMode',
    VIEW_GRID_TILE_W: 'View.GridTileW',
    VIEW_GRID_TILE_H: 'View.GridTileH',
    VIEW_GRID_ACCORDION: 'View.GridAccordion',
    VIEW_HOVER_SELECT: 'View.HoverSelect',
    VIEW_GRID_TILE_BG: 'View.GridTileBg',
    VIEW_GRID_STRIP_COUNT: 'View.GridStripCount',
    VIEW_GRID_TILE_COUNT: 'View.GridTileCount',
    VIEW_GRID_EXPAND_BLUR: 'View.GridExpandBlur',
    VIEW_GRID_EXPAND_BLUR_OPACITY: 'View.GridExpandBlurOpacity',
    VIEW_GRID_EXPAND_HEADER_OPACITY: 'View.GridExpandHeaderOpacity',
    VIEW_GRID_TILE_BORDER: 'View.GridTileBorder',
    VIEW_GRID_TILE_BORDER_COLLAPSED: 'View.GridTileBorderCollapsed',
    VIEW_GRID_BORDER_GRAY: "View.GridBorderGrey",
    VIEW_GRID_HOVER_ZOOM: 'View.GridHoverZoom',
    VIEW_SHOW_TOP_TRACKS: 'View.ShowTopTracks',
    VIEW_GRID_TILE_TEXT_ALIGN: 'View.GridTileTextAlign',
    GROUPING_ENABLED: 'Grouping.Enabled',
    GROUPING_PATTERN: 'Grouping.Pattern',
    GROUPING_HEADER_FORMAT: 'Grouping.HeaderFormat',
    GROUPING_HEADER_FIELD_FORMATS: 'Grouping.HeaderFieldFormats',
    GROUPING_HEADER_HEIGHT: 'Grouping.HeaderHeight',
    GROUPING_COMPACT: 'Grouping.CompactHeader',
    GROUPING_COMPACT_FIELD: 'Grouping.CompactCustomField',
    GROUPING_SHOW_GENRE: 'Grouping.ShowGenreTag',
    GROUPING_FONT_CASE: 'Grouping.FontCase',
    GROUPING_HEADER_COLOR_MODE: 'Grouping.HeaderColorMode',
    GROUPING_HEADER_LINE: 'Grouping.ShowHeaderLine',
    GROUPING_HEADER_STYLE: 'Grouping.HeaderStyle',
    GROUPING_SUB_STYLE: 'Grouping.SubStyle',
    GROUPING_LAYOUT: 'Grouping.Layout',
    GROUPING_ART_SHAPE: 'Grouping.ArtShape',
    GROUPING_ART_ID: 'Grouping.ArtId',
    GROUPING_USE_ACCENT: 'Grouping.UseAccentColor',
    GROUPING_PADDING_ROW1: 'Grouping.SubPaddingRow1',
    GROUPING_PADDING_ROW2: 'Grouping.SubPaddingRow2',
    GROUPING_ALBUM_BLUR: 'Grouping.ShowAlbumBlur',
    GROUPING_BLUR_OPACITY: 'Grouping.BlurBackgroundOpacity',
    GROUPING_ROW_BLUR_OPACITY: 'Grouping.RowBlurOpacity',
    GROUPING_PANEL_FOLLOW_BLUR: 'Grouping.PanelFollowBlur',
    GROUPING_COLLAPSED: 'Grouping.Collapsed',
    SORT_GROUP_PRESETS: 'SortGroup.CustomPresets',
    COLUMN_TRACK_FORMAT: 'Column.TrackFormat',
    COLUMN_INDEX_FORMAT: 'Column.IndexFormat',
    COLUMN_CUSTOM_FORMAT: 'Column.CustomFormat',
    COLUMN_CUSTOM_COLUMNS: 'Column.CustomColumns',
    COLUMN_ARTIST_FORMAT: 'Column.ArtistFormat',
    COLUMN_ALBUM_FORMAT: 'Column.AlbumFormat',
    COLUMN_DATE_FORMAT: 'Column.DateFormat',
    COLUMN_GENRE_FORMAT: 'Column.GenreFormat',
    COLUMN_SHOW_RATING: 'Column.ShowRating',
    COLUMN_SHOW_LOVE: 'Column.ShowLove',
    COLUMN_LOVE_FALLBACK_TAG: 'Love.FallbackTag',
    COLUMN_SHOW_TIME: 'Column.ShowTime',
    COLUMN_SHOW_CUSTOM: 'Column.ShowCustom',
    COLUMN_INDEX_MODE: 'Column.IndexMode',
    COLUMN_SHOW_TRACK_ART: 'Column.ShowTrackArt',
    // Row Layout (v15.4)
    VIEW_ROW_LAYOUT: 'View.RowLayout',
    VIEW_ROW_LAYOUT_CUSTOM: 'View.RowLayoutCustom',
    COLUMN_TRACK_ART_SHAPE: 'Column.TrackArtShape',
    SEARCH_FIND_MODE: 'Search.FindMode',
    SEARCH_HISTORY: 'Search.History',
    SEARCH_INDICATOR_DELAY: 'Search.IndicatorDelay',
    SCROLL_SMOOTH: 'Scroll.Smooth',
    SCROLL_FRICTION: 'Scroll.Friction',
    SCROLL_SNAP_SPEED: 'Scroll.SnapSpeed',
    SCROLL_AUTO_SPEED: 'Scroll.AutoScrollSpeed',
    SCROLL_TO_PLAYING: 'Scroll.ScrollToPlaying',
    INTERNAL_MIRROR: 'Internal.MirrorMode',
    INTERNAL_ACTIVE_PL_MODE: 'Internal.ActivePlaylistMode',
    INTERNAL_SYNC_ENABLED: 'Internal.SyncEnabled',
    INTERNAL_SCROLL_FOLLOWS: 'Internal.ScrollFollowsPlayback',
    INTERNAL_LAST_NAME: 'Internal.LastLoadedName',
    INTERNAL_LAST_GUID: 'Internal.LastLoadedGUID',
    INTERNAL_IS_AUTO_PL: 'Internal.IsAutoPl',
    INTERNAL_PLAY_SETTINGS: 'Internal.PlaylistSettings',
    ART_AUTO_SCAN: 'Art.AutoScanActive',
    ART_START_NO_IMAGE: 'Art.StartWithNoImage',
    PLAYBACK_FOLLOW_CURSOR: 'Playback.FollowCursor',
    COLOR_ACCENT: 'Color.Accent',
    COLOR_RATING: 'Color.Rating',
    COLOR_GROUP_SUB: 'Color.GroupSubText',
    COLOR_LOVE: 'Color.Love',
    COLOR_SELECTION: 'Color.Selection',
    COLOR_PLAYING: 'Color.PlayingHighlight',
    SWITCHER_PINNED: 'Switcher.Pinned',
    PLAYLIST_LOCKED: 'Playlist.Locked',
    // Font settings (stored as "Name|Size|Style")
    FONT_MAIN: 'Font.Main',
    FONT_INDEX: 'Font.Index',
    FONT_HEADER: 'Font.Header',
    FONT_SMALL: 'Font.Small',
};

/** Menu ID Constants */
const MENU = {
    // Search bar context menu
    TOGGLE_FIND_MODE: 100,
    SEARCH_HISTORY_BASE: 101,
    CLEAR_HISTORY: 200,
    
    // View Settings
    TOGGLE_THEME: 401,
    RANDOMIZE: 402,
    UNDO: 403,
    REDO: 404,
    CURSOR_FOLLOWS: 405,
    INDEX_FORMAT: 485,
    TRACK_FORMAT: 406,
    TOGGLE_GROUPING: 421,
    GROUPING_PATTERN: 422,
    HEADER_FORMAT: 480,
    HEADER_FIELD_BASE: 700, // + layout*8 + slot (slots 0-3 = Artist/Title/Date/Duration, 4 = Reset); ids 700-744
    SHOW_GENRE_TAG: 423,
    COMPACT_HEADER: 495,
    COMPACT_FIELD: 496,
    HEADER_BOTTOM_LINE: 498,
    PADDING_ROW1: 459,
    PADDING_ROW2: 463,
    USE_ACCENT: 456,
    HEADER_HEIGHT: 455,
    HEADER_COLOR_MODE: 473,
    
    // Font case
    CASE_NORMAL: 471,
    CASE_UPPER: 472,
    
    // Group layouts
    LAYOUT_2X2: 451,
    LAYOUT_3ROW: 452,
    LAYOUT_3X2: 453,
    LAYOUT_SINGLE: 454,
    
    // Group art shapes
    ART_SQUARE: 460,
    ART_CIRCLE: 461,
    ART_ROUNDED: 462,
    
    // Group art source
    GROUP_ART_SOURCE_BASE: 590,
    
    // Columns
    SHOW_LOVE: 532,
    LOVE_FALLBACK_TAG: 529,
    SHOW_RATING: 430,
    SHOW_TIME: 431,
    SHOW_CUSTOM: 530,
    INDEX_SEQ: 534,
    INDEX_TRACKNUM: 535,
    SEARCH_DELAY: 533,
    CUSTOM_FORMAT: 531,
    // Custom column management (track-list): add + per-column edit/reorder/remove
    CUSTOM_COL_ADD: 5000,
    CUSTOM_COL_EDIT_BASE: 5065,
    CUSTOM_COL_REMOVE_BASE: 5100,
    CUSTOM_COL_MOVE_LEFT_BASE: 5200,
    CUSTOM_COL_MOVE_RIGHT_BASE: 5240,
    ARTIST_FORMAT: 479,
    ALBUM_FORMAT: 481,
    DATE_FORMAT: 482,
    GENRE_FORMAT: 483,
    
    // Interaction
    SMOOTH_SCROLL: 409,
    SCROLL_FOLLOWS: 418,
    AUTO_HIDE_SCROLL: 424,
    MIRROR_MODE: 415,
    SWITCH_TO_INDEPENDENT: 416,
    AUTO_SCAN_ART: 417,
    FRICTION: 410,
    SNAP_SPEED: 411,
    AUTO_SCROLL_SPEED: 419,
    SCROLL_TO_PLAYING: 420, // 16.8 - verified unused across all MENU ids
    
    // Playlist Actions
    SAVE_PLAYLIST: 601,
    RENAME_PLAYLIST: 602,
    NEW_PLAYLIST: 603,
    CLEAR_VIEW: 604,
    DELETE_PLAYLIST: 605,
    REMOVE_SELECTED: 606,
    SCROLL_TO_SELECTED: 607,
    RECOVER_DELETED: 608,
    DUPLICATE_PLAYLIST: 614,
    COPY_SELECTED: 615,
    CUT_SELECTED: 616,
    PASTE_TRACKS: 617,
    REMOVE_DUPLICATES: 618,
    REMOVE_DEAD: 619,
    
    // Move tracks
    MOVE_TOP: 610,
    MOVE_BOTTOM: 611,
    MOVE_UP: 612,
    MOVE_DOWN: 613,
    
    // Sort
    SORT_ASC: 407,
    SORT_DESC: 408,
    SORT_BY_GROUP: 570,
    SORT_RANDOM: 575,
    SORT_CUSTOM: 576,
    // Sort by / Group by preset ranges (dynamic IDs sized by MAX_SORT_GROUP_PRESETS)
    SORT_PRESET_BASE: 750, // 750-794
    GROUP_PRESET_BASE: 800, // 800-844
    GROUP_PRESET_CUSTOM: 850,
    PRESET_ADD: 851,
    PRESET_CLEAR: 852,
    // Custom column presets (860-869)
    COLUMN_PRESET_BASE: 860,
    
    // View
    FLOW_MODE: 540,
    FLOW_OPACITY: 541,
    COMPACT_MODE: 490,
    SHOW_DIVIDERS: 550,
    DIVIDER_OPACITY: 551,
    SHOW_TRACK_ART: 432,
    TRACK_ART_SHAPE_BASE: 520,
    SHOW_BLURRED_BG: 510,
    BG_BLUR_OPACITY: 511,
    BLUR_ART_ID_BASE: 580,
    HEADER_FOOTER_BLUR: 516,
    HEADER_FOOTER_SOLID: 517,
    HEADER_FOOTER_ACCENT: 513,
    SELECTION_STYLE: 514,
    SELECTION_STYLE_ROUNDED: 515,
    SELECTION_STYLE_ROUNDED_BORDER: 526,
    SELECTION_ROUNDED_RADIUS: 527,
    ACCENT_BORDER: 519,
    PLAYING_ACCENT: 518,
    PLAYING_ROUNDED: 528,
    SPECTRUM: 525,
    SHOW_PLAYING_PROGRESS: 536,
    GRID_MODE: 542,
    GRID_TILE_SM: 543,
    GRID_TILE_MD: 544,
    GRID_TILE_LG: 545,
    GRID_TILE_CUSTOM: 546,
    GRID_ACCORDION: 547,
    HOVER_SELECT: 548,
    GRID_TILE_BG_SET: 508,
    GRID_HIDE_COUNT: 549,
    GRID_TILE_COUNT: 539,
    GRID_EXPAND_BLUR: 521,
    GRID_EXPAND_BLUR_OPACITY: 522,
    GRID_EXPAND_HEADER_OPACITY: 523,
    GRID_TILE_XS: 638,
    GRID_TILE_BORDER: 639,
    GRID_TILE_BORDER_COLLAPSED: 640,
    GRID_BORDER_GRAY: 682,
    GRID_HOVER_ZOOM: 641,
    SHOW_TOP_TRACKS: 642,
    REFRESH_TOP_TRACKS: 643,
    REBUILD_TOP_TRACKS: 644,
    SHOW_ARTIST_FLAG: 950,
    // Grid tile text alignment radio group (contiguous for CheckMenuRadioItem)
    GRID_TILE_TEXT_ALIGN_LEFT: 670,
    GRID_TILE_TEXT_ALIGN_CENTER: 671,
    GRID_TILE_TEXT_ALIGN_RIGHT: 672,
    GENERATE_RATED: 680,
    GENERATE_TOP_TRACKS: 681,

    // Row Layout (v15.4) - alternative multi-line track views
    ROW_LAYOUT_SINGLE: 650,
    ROW_LAYOUT_TWO: 651,
    ROW_LAYOUT_THREE: 652,
    ROW_LAYOUT_CUSTOM_TWO: 653,
    ROW_LAYOUT_CUSTOM_THREE: 654,
    ROW_LAYOUT_RESET: 655,
    ROW_LAYOUT_CUSTOM_SINGLE: 656,
    
    // Spotify View row options
    SHOW_TRACK_ART_OFF: 660,
    SHOW_TRACK_ART_1ROW: 661,
    SHOW_TRACK_ART_2ROW: 662,
    SHOW_TRACK_ART_3ROW: 663,
    
    // Header style
    HEADER_SOLID: 443,
    HEADER_GRADIENT: 444,
    HEADER_GLASS: 445,
    HEADER_TITLE: 440,
    HEADER_SEARCH: 441,
    // Header height radio group. Contiguous by design - buildViewMenu() relies
    // on the spacing (MENU.HEADER_HEIGHT_FULL + mode) to pick the checked item.
    HEADER_HEIGHT_FULL: 446,
    HEADER_HEIGHT_COMPACT: 447,
    HEADER_HEIGHT_SMALL: 448,
    HEADER_HEIGHT_CUSTOM: 449,
    // Header button icon set radio group. Contiguous by design - buildViewMenu()
    // relies on (MENU.HEADER_BTN_ICONS_TEXT + iconFont) to pick the checked item.
    HEADER_BTN_ICONS_TEXT: 457,
    HEADER_BTN_ICONS_FLUENT: 458,
    
    // Album blur
    ALBUM_BLUR: 560,
    HEADER_BLUR_OPACITY: 561,
    ROW_BLUR_OPACITY: 563,
    PANEL_FOLLOW_BLUR: 565,
    
    // Cache
    CLEAR_DISK_CACHE: 434,
    BATCH_SCAN_ALL: 435,
    BATCH_SCAN_SELECTED: 436,
    STOP_BATCH_SCAN: 437,
    CLEAR_MEM_CACHE: 433,
    REFRESH_ART: 438,
    START_NO_IMAGE: 696,

    // Theme mode radio group (contiguous for CheckMenuRadioItem): 0 = Dark, 1 = Light, 2 = System Sync
    THEME_DARK: 697,
    THEME_LIGHT: 698,
    THEME_SYSTEM: 699,

    // Colors
    COLOR_ACCENT_SET: 501,
    COLOR_RATING_SET: 502,
    COLOR_LOVE_SET: 505,
    COLOR_SUB_SET: 504,
    COLOR_SELECTION_SET: 506,
    COLOR_PLAYING_SET: 507,
    COLOR_RESET: 503,
    VIEW_SHOW_ARTIST_FLAG: 'View.ShowArtistFlag',
};

/** Group Art Shape IDs (0-2) */
const ART_SHAPE = {
    SQUARE: 0,
    CIRCLE: 1,
    ROUNDED: 2,
};

/** Index Mode */
const INDEX_MODE = {
    SEQUENTIAL: 0,
    TRACK_NUM: 1,
};

// ========================
// STATE - View Configuration
// ========================

let rowH = _scale(23);
/** Top header band height. Written ONLY by applyHeaderHeight(). */
let headerH = _scale(34);
let footerH = 0;
/** Header button height. Written ONLY by applyHeaderHeight(). */
let btnH = _scale(20);
/** Search pill height. Written ONLY by applyHeaderHeight(). */
let searchBarH = LAYOUT.SEARCH_BAR_H;
let prevW = 0, prevH = 0;
let ww = 0, wh = 0;
let searchBarX = 0;
/** Width of a full 5-star run, measured once in updateLayout. */
let totalStarsW = 0;
/**
 * Precomputed star glyph strings and their widths for the rating column.
 * Built once in updateLayout (never on the paint thread): the paint path used
 * to call STAR.repeat(n) plus a gr.CalcTextWidth() for EVERY visible row on
 * EVERY frame. Indexed by star count 0-5. The glyph depends on the panel icon
 * set, so these are rebuilt with the fonts.
 */
let starFilledStr = [];
let starEmptyStr = [];
let starFilledW = [];
/** Filled / empty star and heart glyphs for the current icon set, rebuilt with the fonts. */
let starGlyph = '';
let starHoleGlyph = '';
let heartGlyph = '';
let heartEmptyGlyph = '';
/** Rasterised widths for the heart glyphs, measured alongside the star widths. */
let heartW = 0;
let heartEmptyW = 0;
/**
 * Rasterised rating stars and love hearts. GdiDrawText per row per frame created
 * a fresh text layout for PUA glyphs in the icon font every time; the playback
 * timers re-run the list up to 20fps, which starved the UI thread on the Fluent
 * set. Entries are keyed by code points + color + height, so the rating column
 * and the heart column (different heights) and the per-row color states (plain,
 * selected, playing) each get their own bitmap. The whole set is bounded: 11 star
 * strings plus 2 hearts, across the handful of colors the columns actually use.
 */
const g_glyphCache = new Map();
/** Keys touched in the current paint pass, refreshed per frame in on_paint. */
const g_glyphInUse = new Set();
const GLYPH_CACHE_MAX = 160;

function glyphCacheGet(str, color, h, w) {
    if (!str || h < 1) return null;
    const key = str + '|' + color + '|' + h;
    let img = g_glyphCache.get(key);
    if (img) {
        g_glyphInUse.add(key);
        return img;
    }
    // Callers pass the width measured in updateLayout, so a first-time variant
    // never measures on the paint thread either.
    const bx = w === undefined ? null : Math.ceil(w);
    if (bx !== null && bx < 1) return null;
    img = gdi.CreateImage(bx, h);
    const ig = img.GetGraphics();
    ig.SetTextRenderingHint(4);
    // Same alignment the paint path used: left-aligned, vertically centered in the
    // row. Rasterising with DT_TOP here would pin the glyphs to the row's top edge.
    ig.GdiDrawText(str, fontRating, color, 0, 0, bx, h,
        DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
    img.ReleaseGraphics(ig);
    if (g_glyphCache.size >= GLYPH_CACHE_MAX) {
        for (const k of g_glyphCache.keys()) {
            if (!g_glyphInUse.has(k)) g_glyphCache.delete(k);
        }
        // Everything is still in use - drop the oldest entry to stay bounded.
        if (g_glyphCache.size >= GLYPH_CACHE_MAX) {
            const oldest = g_glyphCache.keys().next().value;
            if (oldest !== undefined) g_glyphCache.delete(oldest);
        }
    }
    g_glyphCache.set(key, img);
    g_glyphInUse.add(key);
    return img;
}

/**
 * Rasterises the star and heart variants the rating and heart columns show, so
 * the paint path never creates a text layout. Called whenever the fonts or the
 * colors change; the columns build any remaining variants on demand.
 * @param {number} [h] - Row height to rasterise at; defaults to the current rowH
 */
function buildGlyphCache(h) {
    if (typeof h !== 'number' || h < 1) h = rowH;
    for (let n = 0; n <= 5; n++) {
        glyphCacheGet(starFilledStr[n], colors.rating, h, starFilledW[n]);
        // The empty run starts after the filled ones, so same box height, offset width.
        glyphCacheGet(starEmptyStr[n], colors.txtDim, h, Math.max(1, totalStarsW - starFilledW[n]));
    }
    glyphCacheGet(heartGlyph, colors.love, h, heartW);
    glyphCacheGet(heartEmptyGlyph, colors.txtDim, h, heartEmptyW);
    // The adaptive selection color is computed per row during paint, so it cannot
    // be warmed here - drawLoveColumn() and drawRatingColumn() build it on demand.
}

/** Clears the rasterised glyphs on unload and on every color change. */
function disposeGlyphCache() {
    g_glyphCache.clear();
    g_glyphInUse.clear();
}

// Cache timers
let metadataPruneTimer = null;
let batchArtScanTimer = null;
let artOnDiskSaveTimer = null;

let extractedAccentColor = null;

/**
 * Last artwork-derived accent seen anywhere, kept so the UI never falls back to
 * the default blue on a cold row. Assigned by getRowAccentColor(); deliberately
 * NOT cleared in on_playback_stop(), which is what makes it sticky across
 * stop/start cycles.
 */
let lastArtAccent = null;

// TitleFormat objects
let lovedTagStr = window.GetProperty(PROP.COLUMN_LOVE_FALLBACK_TAG, 'FCL_LOVED');
let trackTFStr = window.GetProperty(PROP.COLUMN_TRACK_FORMAT, '%artist% - %title%');
let trackTF = fb.TitleFormat(trackTFStr);
const ratingTF = fb.TitleFormat('%rating%');
// Authoritative source is the tag this panel writes: the click handler sets the
// MOOD tag directly, so %mood% reflects a toggle instantly on the deferred
// rebuild in getCachedMetadata - whereas %loved% (softplay) lags the write and
// re-reverts the manual flip at handleTrackClick. $if(%mood%,1,0) maps any
// non-empty MOOD to "1" and empty/absent to "0". %loved% and the FCL tag stay
// as cross-panel fallbacks only - tracks loved via fluent-control-panel's
// Last.fm sync (see the queue filter at line ~10068).
let loveTF = fb.TitleFormat('$if(%mood%,1,$if2(%loved%,$if2(%' + lovedTagStr + '%,0)))');
const lengthTF = fb.TitleFormat('%length%');

// Cross-panel love toggle: shares MOOD writes with fluent-control-panel.
// Both panels write MOOD and read it via loveTF; BroadcastChannel provides
// a fast-path display update (immediate ri.loved flip + repaint) before the
// async on_metadb_changed rebuild settles. The receiver only updates display
// state — no tag writes, no API calls, no toggleLove().
let loveToggleChannel = null;
if (typeof BroadcastChannel !== 'undefined') {
    try { loveToggleChannel = new BroadcastChannel('jsplitter-love-toggle'); } catch (e) { loveToggleChannel = null; }
}
if (loveToggleChannel) loveToggleChannel.onmessage = (event) => {
    const msg = event.data;
    if (!msg || msg.type !== 'sync-love') return;
    for (let i = 0; i < rowItems.length; i++) {
        const r = rowItems[i];
        if (r.type === 'track') {
            const h = r.handle || playlistAt(r.trackIdx);
            // The subsong is part of the identity: every track of a cue sheet shares
            // `Path`, so comparing the path alone updates the wrong subsong.
            if (h && h.Path === msg.path && h.SubSong === msg.subsong) {
                metadataCache.delete(metadataCacheKey(h));
                r.loved = msg.loved === 1 ? 1 : 0;
                isHoverLove = false;
                window.Repaint();
                return;
            }
        }
    }
};
// Theme assets installed from Artist Profile: drop cached flag misses so
// country flags appear without reopening the panel.
let themeAssetsChannel = null;
if (typeof BroadcastChannel !== 'undefined') {
    try {
        themeAssetsChannel = new BroadcastChannel('jsplitter-theme-assets');
        themeAssetsChannel.onmessage = (event) => {
            const msg = event.data;
            if (!msg || msg.type !== 'assets-updated') return;
            flagCache.clear();
            window.Repaint();
        };
    } catch (e) { themeAssetsChannel = null; }
}
let indexTFStr = window.GetProperty(PROP.COLUMN_INDEX_FORMAT, '%list_index%.');
let indexTF = null;
let customTFStr = window.GetProperty(PROP.COLUMN_CUSTOM_FORMAT, '[%bitrate% kbps]');
let customTF = fb.TitleFormat(customTFStr);
// User-managed list of custom track-list columns: { format, align (0=left/1=center/2=right), width }
let customColumns = JSON.parse(window.GetProperty(PROP.COLUMN_CUSTOM_COLUMNS, '[]') || '[]');
// One compiled TitleFormat per custom column, kept in sync with customColumns
let customColTFs = customColumns.map(c => fb.TitleFormat(c.format || ''));
/** Total width of all visible custom columns, used for title-area sizing. */
function getCustomColumnsTotalWidth() {
    if (!showCustomColumn) return 0;
    let w = 0;
    for (let i = 0; i < customColumns.length; i++) w += customColumns[i].width;
    return w;
}
/** Rebuilds the compiled TitleFormat objects after the column list changes. */
function syncCustomColTFs() {
    customColTFs = customColumns.map(c => fb.TitleFormat(c.format || ''));
}
/**
 * Ready-made column presets offered in the Custom Columns menu, in the same
 * { format, align, width, relativedate } shape as stored columns. Add an
 * entry here to offer another preset.
 */
const CUSTOM_COLUMN_PRESETS = [
    { name: 'Last Played', format: '[%last_played%]', align: 1, width: 70, relativedate: true },
    { name: 'Play Count', format: '[%play_count%]', align: 1, width: 50, relativedate: false },
    { name: 'Codec', format: '[%codec%]', align: 1, width: 70, relativedate: false },
];
let artistTFStr = window.GetProperty(PROP.COLUMN_ARTIST_FORMAT, '$if2(%album artist%,%artist%)');
let artistTF = fb.TitleFormat(artistTFStr);
// Raw track artist (%artist%, no album-artist fallback) — used as the primary key
// for the artist-profile top-tracks cache, which is keyed on the track artist.
let rawArtistTF = fb.TitleFormat('%artist%');
// Raw track title (%title%) — the artist-profile top-tracks cache stores bare
// Last.fm track names, so top-tracks matching must use the raw title, NOT the
// display string (item.title = "%artist% - %title%" by default).
let rawTitleTF = fb.TitleFormat('%title%');
let albumTFStr = window.GetProperty(PROP.COLUMN_ALBUM_FORMAT, '[%album%]');
let albumTF = fb.TitleFormat(albumTFStr);
let dateTFStr = window.GetProperty(PROP.COLUMN_DATE_FORMAT, '[%date%]');
let dateTF = fb.TitleFormat(dateTFStr);
let genreTFStr = window.GetProperty(PROP.COLUMN_GENRE_FORMAT, '[%genre%]');
let genreTF = fb.TitleFormat(genreTFStr);
const countryTF = fb.TitleFormat('[$meta(country,0)]');
const trackNumTF = fb.TitleFormat("%tracknumber%");

// Shared artist country codes (read-only consumer of artist-profile's cache).
// Key: lowercased artist name -> value: uppercase 2-letter country code.
const COUNTRY_CODES_PATH = fb.ProfilePath + 'cache\\lastfm_artists\\artist_country_codes.json';
let artistCountryCodes = new Map();

function readJsonObject(path) {
    if (!utils.FileExists(path)) return {};
    try {
        const parsed = JSON.parse(utils.ReadTextFile(path));
        return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (e) {
        return {};
    }
}

function loadCountryCodes() {
    const obj = readJsonObject(COUNTRY_CODES_PATH);
    for (const k of Object.keys(obj)) {
        artistCountryCodes.set(k.toLowerCase(), String(obj[k]).toUpperCase());
    }
}
loadCountryCodes();
let groupArtId = window.GetProperty(PROP.GROUPING_ART_ID, 0);

// View settings
let headerStyle = window.GetProperty(PROP.HEADER_STYLE, 0);
let compactMode = window.GetProperty(PROP.VIEW_COMPACT, false);
let flowMode = window.GetProperty(PROP.VIEW_FLOW, false);
let flowModeOpacity = window.GetProperty(PROP.VIEW_FLOW_OPACITY, 25);
let showBlurredBg = window.GetProperty(PROP.VIEW_BLURRED_BG, false);
let blurredBgOpacity = window.GetProperty(PROP.VIEW_BLUR_OPACITY, 60);
let blurOverlayColor = window.GetProperty(PROP.VIEW_BLUR_OVERLAY, -1);
let bgImg = null;

// Grouping settings
let groupShowAlbumBlur = !!window.GetProperty(PROP.GROUPING_ALBUM_BLUR, true);
let groupBlurOpacity = parseInt(window.GetProperty(PROP.GROUPING_BLUR_OPACITY, 100));
let groupRowBlurOpacity = parseInt(window.GetProperty(PROP.GROUPING_ROW_BLUR_OPACITY, 40));
let groupFollowBackgroundBlur = !!window.GetProperty(PROP.GROUPING_PANEL_FOLLOW_BLUR, true);
let isBatchArtScanning = false;
let batchArtScanQueue = [];
let batchArtScanCurrent = 0;
let batchArtScanTotal = 0;
let batchArtScanFetched = 0;
let batchArtScanCached = 0;
let batchArtScanFailed = 0;
let blurArtId = window.GetProperty(PROP.VIEW_BLUR_ART_ID, 0);

// Grouping layout
let groupHeaderH = window.GetProperty(PROP.GROUPING_HEADER_HEIGHT, 60);
let groupCompactHeader = window.GetProperty(PROP.GROUPING_COMPACT, false);
let groupCompactCustomField = window.GetProperty(PROP.GROUPING_COMPACT_FIELD, '[%date%]');
let groupShowGenreTag = window.GetProperty(PROP.GROUPING_SHOW_GENRE, false);
let groupHeaderCase = window.GetProperty(PROP.GROUPING_FONT_CASE, 0);
let groupHeaderColorMode = window.GetProperty(PROP.GROUPING_HEADER_COLOR_MODE, 0);
let groupShowHeaderLine = window.GetProperty(PROP.GROUPING_HEADER_LINE, false);
let groupLayout = 0; // 2x2 Grid is the base/default layout
let groupArtShape = window.GetProperty(PROP.GROUPING_ART_SHAPE, ART_SHAPE.SQUARE);
let trackArtShape = window.GetProperty(PROP.COLUMN_TRACK_ART_SHAPE, ART_SHAPE.SQUARE);
let groupUseAccent = window.GetProperty(PROP.GROUPING_USE_ACCENT, false);
let collapsedGroups = new Set(JSON.parse(window.GetProperty(PROP.GROUPING_COLLAPSED, '[]')));
/** Synthetic key used for the single wrapping card when grouping is disabled */
const GRID_CARD_ALL_KEY = "__ALL__";
/** True while the mouse is hovering over a collapsed grid tile (drives hand cursor) */
let gridTileHovered = false;
let groupSubPaddingRow1 = window.GetProperty(PROP.GROUPING_PADDING_ROW1, 0);
let groupSubPaddingRow2 = window.GetProperty(PROP.GROUPING_PADDING_ROW2, 0);

// Grid <-> List toggle cross-fade animation
let gridFadeImg = null;
let gridFadeT = 1;
let gridFadeTimer = null;

// Hover-zoom animation for collapsed grid tiles
let hoverZoomTimer = null;
/** Collapsed groupcard currently under the cursor (drives hover-zoom + repaint-on-change) */
let g_hoverGridTile = null;
let prevHoverGridTile = null;
/**
 * Geometry of the expanded grid card currently painting its track rows, or null
 * outside card painting. Set by drawGroupCard() around the row loop and read by
 * drawTopTrackIndicator() so the ★ badge can respect the card's rounded border.
 *
 * Positioning only: a D2D PushClip is rectangular and cannot round corners, so
 * the badge is inset past the border stroke and clamped to the card's straight
 * (non-rounded) section instead of being clipped.
 */
let g_gridCardClip = null;

// Helper: ease-out cubic for smooth transitions
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

/**
 * Converts a raw timestamp string (e.g. "2014-04-09 13:34:24" or "2014-04-09")
 * into a compact relative notation using the current date:
 *   same day -> "today"   | previous day -> "yesterday"
 *   < 45 days -> "Nd"     | < 10 weeks -> "Nw"
 *   < 24 months -> "Nm"   | otherwise -> "Ny"
 * Values that don't match the timestamp pattern (or fail to parse) are returned
 * unchanged so non-date custom columns are unaffected.
 * @param {string} str - Original custom column value
 * @returns {string} Relative shorthand or the original string
 */
function formatRelativeDate(str) {
    if (!str) return str;
    const m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(str.trim());
    if (!m) return str;
    const year = parseInt(m[1], 10);
    const month = parseInt(m[2], 10) - 1;
    const day = parseInt(m[3], 10);
    const hh = m[4] ? parseInt(m[4], 10) : 0;
    const mm = m[5] ? parseInt(m[5], 10) : 0;
    const ss = m[6] ? parseInt(m[6], 10) : 0;
    const then = new Date(year, month, day, hh, mm, ss);
    if (isNaN(then.getTime())) return str;
    const now = new Date();
    const startThen = new Date(year, month, day);
    const startNow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dayDiff = Math.round((startNow - startThen) / 86400000);
    if (dayDiff <= 0) return "today";
    if (dayDiff === 1) return "yesterday";
    if (dayDiff < 45) return dayDiff + "d";
    const weeks = Math.floor(dayDiff / 7);
    if (weeks < 10) return weeks + "w";
    const months = (now.getFullYear() - year) * 12 + (now.getMonth() - month);
    if (months < 24) return months + "m";
    const years = now.getFullYear() - year;
    return years + "y";
}

/**
 * Returns today's date as "YYYY-MM-DD" in LOCAL time.
 *
 * Deliberately not toISOString(): that is UTC, so a user east or west of
 * Greenwich loving a track shortly after midnight stamped the mood with the
 * wrong calendar day (UTC+2 at 01:00 wrote yesterday's date).
 * @returns {string} Local date stamp
 */
function getLocalDateStamp() {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
}

/**
 * Sets the per-group header height to a value appropriate for the active
 * grouping layout so the header "matches" the layout (e.g. the 3x2 layouts
 * need 3 text rows, 2x2 needs 2). Called whenever the layout is switched so
 * the header no longer stays static at the previously chosen height.
 * @param {number} layout - Active grouping layout id
 */
function applyLayoutHeaderHeight(layout) {
    // Single Line layout (3) uses a larger font, so it gets a taller single row
    // (a comfortable ~60px default that fits the scaled-up header text).
    if (layout === 3) {
        const h = 60;
        groupHeaderH = h;
        window.SetProperty(PROP.GROUPING_HEADER_HEIGHT, h);
        return;
    }
    const rows = layout === 0 ? 2            // 2x2 Grid
        : (layout === 1 || layout === 2) ? 3 // 3-Row List / 3x2 Grid (Detailed)
        : 1;
    const h = Math.max(30, Math.min(200, rows * 22 + 12));
    groupHeaderH = h;
    window.SetProperty(PROP.GROUPING_HEADER_HEIGHT, h);
}

// Header
let showHeaderTitle = window.GetProperty(PROP.HEADER_SHOW_TITLE, true);
let showHeaderSearch = window.GetProperty(PROP.HEADER_SHOW_SEARCH, true);
let headerGradientOpacity = window.GetProperty(PROP.HEADER_GRADIENT_OPACITY, 40);
let headerFooterAccent = window.GetProperty(PROP.VIEW_HEADER_FOOTER_ACCENT, false);
let headerFooterBlur = window.GetProperty(PROP.VIEW_HEADER_FOOTER_BLUR, false);
let headerFooterSolid = window.GetProperty(PROP.VIEW_HEADER_FOOTER_SOLID, false);
/**
 * Header height selection: 0 Full | 1 Compact | 2 Small | 3 Custom.
 * Default is Compact (1). An existing install may keep its previously-
 * stored value if it was explicitly set (0, 2, or 3).
 */
const storedHeaderHeightMode = parseInt(window.GetProperty(PROP.HEADER_HEIGHT_MODE, NaN), 10);
let headerHeightMode = (storedHeaderHeightMode >= 0 && storedHeaderHeightMode <= 3)
    ? storedHeaderHeightMode
    : 1;  // Default: Compact (1)
/** Custom header height in px; only consulted when headerHeightMode is 3. */
let headerHeightPx = window.GetProperty(PROP.HEADER_HEIGHT_PX, LAYOUT.HEADER_H_SMALL);
/**
 * Panel-wide icon set: 0 = Text Symbols (default) | 1 = Segoe Fluent Icons.
 * Anything other than 1 falls back to text symbols, so a hand-edited property
 * cannot pick an icon set the menu does not offer. Drives the header buttons,
 * the rating stars and the love/mood heart.
 */
let headerBtnIconFont = window.GetProperty(PROP.HEADER_BTN_ICON_FONT, 0) === 1 ? 1 : 0;
/** True when the Fluent set is selected. Kept beside the flag so every glyph
 *  site reads one value instead of re-testing the raw property. */
let iconSetFluent = headerBtnIconFont === 1;
let groupingEnabled = window.GetProperty(PROP.GROUPING_ENABLED, true);
let groupingPattern = window.GetProperty(PROP.GROUPING_PATTERN, '%album artist% - %album%');
let groupingTF = fb.TitleFormat(groupingPattern);
/**
 * Presets shared by the "Sort by" and "Group by" submenus. sortFormat
 * reorders the playlist, groupFormat is the grouping pattern (Group by also
 * sorts so groups stay contiguous). Add an entry to ship a new preset; user
 * presets from PROP.SORT_GROUP_PRESETS are appended after these.
 */
const SORT_GROUP_PRESETS = [
    { name: 'Artist', sortFormat: '%album artist% | %date% | %album% | %discnumber% | %tracknumber% | %title%', groupFormat: '%album artist%' },
    { name: 'Album', sortFormat: '%album% | %tracknumber% | %title%', groupFormat: '%album%' },
    { name: 'Year', sortFormat: '%date% | %album% | %tracknumber% | %title%', groupFormat: '%date%' },
    { name: 'File Path', sortFormat: '%path%', groupFormat: '$directory_path(%path%)' },
    { name: 'Decade', sortFormat: '[$left(%date%,3)0s] | %date% | %album% | %tracknumber%', groupFormat: '[$left(%date%,3)0s]' },
];
/** Cap for built-in + user presets so the dynamic menu ID ranges cannot collide. */
const MAX_SORT_GROUP_PRESETS = 45;
/** User-added presets ({ name, format }) for the Sort by / Group by menus, persisted as JSON. */
let userSortGroupPresets = JSON.parse(window.GetProperty(PROP.SORT_GROUP_PRESETS, '[]') || '[]');
let groupHeaderFormat = window.GetProperty(PROP.GROUPING_HEADER_FORMAT, '[%album artist% - ]%album%[|%date%][|%genre%]');
let groupCompactCustomTF = fb.TitleFormat(groupCompactCustomField);
let groupHeaderTF = fb.TitleFormat(groupHeaderFormat);

// ========================
// PER-LAYOUT HEADER FIELD FORMATS
// ========================

/** Human-readable names of the header layouts, indexed by groupLayout (0-3). */
const HEADER_LAYOUT_NAMES = [
    '2x2 Grid Layout',
    '3-Row List Layout',
    '3x2 Grid (Detailed) Layout',
    'Single Line (Artist - Album (Year)) Layout'
];

/** Field keys stored per layout, in menu display order. */
const HEADER_FIELD_KEYS = ['artist', 'title', 'date', 'duration'];

/** Human-readable names of the customizable header fields, indexed like HEADER_FIELD_KEYS. */
const HEADER_FIELD_NAMES = ['Artist', 'Title', 'Date', 'Total Duration'];

/** Example patterns shown in the edit prompts, indexed like HEADER_FIELD_KEYS. */
const HEADER_FIELD_EXAMPLES = ['%artist%', '%album%', '%date%', '%h%h %m%min'];

/**
 * Builds a default (empty = use built-in rendering) format set for one layout.
 * @returns {{artist: string, title: string, date: string, duration: string}}
 */
function makeDefaultHeaderFieldFormats() {
    return { artist: '', title: '', date: '', duration: '' };
}

/**
 * Loads the per-layout header field formats from the panel properties,
 * merging with defaults so layouts/fields added later keep working.
 * @returns {Array<{artist: string, title: string, date: string, duration: string}>}
 */
function loadGroupHeaderFieldFormats() {
    const formats = [];
    for (let l = 0; l < HEADER_LAYOUT_NAMES.length; l++) {
        formats.push(makeDefaultHeaderFieldFormats());
    }
    try {
        const stored = JSON.parse(window.GetProperty(PROP.GROUPING_HEADER_FIELD_FORMATS, '{}'));
        for (let l = 0; l < formats.length; l++) {
            if (!stored || !stored[l]) continue;
            HEADER_FIELD_KEYS.forEach(k => {
                if (typeof stored[l][k] === 'string') formats[l][k] = stored[l][k];
            });
        }
    } catch (e) {
        // Corrupted property: fall back to defaults silently.
    }
    return formats;
}

/**
 * Persists the per-layout header field formats.
 */
function saveGroupHeaderFieldFormats() {
    window.SetProperty(PROP.GROUPING_HEADER_FIELD_FORMATS,
        JSON.stringify(groupHeaderFieldFormats));
}

/**
 * Pre-creates fb.TitleFormat objects for every customized field (null for
 * empty/default ones) so the paint path never allocates. Layouts with no
 * Artist/Title/Date customization at all are stored as null for a zero-cost
 * fast path. (Duration is a token pattern, not a TitleFormat, so it is not
 * included here — see formatGroupDurationText.)
 * @param {Array<object>} formats - Per-layout format strings
 * @returns {Array<object|null>} Per-layout TF map or null
 */
function buildGroupHeaderFieldTFs(formats) {
    return formats.map(fmt => {
        const tfs = {};
        let any = false;
        HEADER_FIELD_KEYS.forEach(k => {
            if (k !== 'duration' && fmt[k]) {
                tfs[k] = fb.TitleFormat(fmt[k]);
                any = true;
            }
        });
        return any ? tfs : null;
    });
}

let groupHeaderFieldFormats = loadGroupHeaderFieldFormats();
let groupHeaderFieldTFs = buildGroupHeaderFieldTFs(groupHeaderFieldFormats);

/**
 * Evaluates a custom header field TitleFormat against the group's first track.
 * @param {number} layout - Header layout id (0-3)
 * @param {string} field - One of HEADER_FIELD_KEYS (duration handled separately)
 * @param {FbMetadbHandle} handle - First track handle of the group
 * @param {string|null} fallback - Built-in value used when no custom format exists
 * @returns {string|null} Evaluated text, or fallback
 */
function evalHeaderField(layout, field, handle, fallback) {
    const layoutTFs = groupHeaderFieldTFs[layout];
    const tf = layoutTFs && layoutTFs[field];
    if (!tf) return fallback;
    return handle ? tf.EvalWithMetadb(handle) : tf.Eval();
}

/**
 * Picks the override value for a header field, falling back to the built-in one.
 * @param {object|null} override - Per-field override object (null values = default)
 * @param {string} field - Field key
 * @param {string} fallback - Built-in value
 * @returns {string} Effective display text
 */
function pickHeaderField(override, field, fallback) {
    if (override && override[field] !== null && override[field] !== undefined) {
        return override[field];
    }
    return fallback;
}

/**
 * Builds the per-field display override for a group header, based on the
 * active layout's customized formats. Returns null when nothing is customized
 * (fast path: headers then render exactly as before with no extra evaluation).
 * @param {object} item - Header/card item with a `handle` (first track of group)
 * @returns {object|null} {artist, title, date, duration} overrides or null
 */
function buildHeaderFieldOverride(item) {
    if (!item.handle) return null;
    const layout = groupLayout;
    const layoutTFs = groupHeaderFieldTFs[layout];
    if (!layoutTFs && !groupHeaderFieldFormats[layout].duration) return null;
    const upper = groupHeaderCase === 1;
    const artist = evalHeaderField(layout, 'artist', item.handle, null);
    const title = evalHeaderField(layout, 'title', item.handle, null);
    return {
        artist: artist === null ? null : (upper ? artist.toUpperCase() : artist),
        title: title === null ? null : (upper ? title.toUpperCase() : title),
        date: evalHeaderField(layout, 'date', item.handle, null),
        duration: null // total duration is formatted at build time (see finalizeGroup)
    };
}

/**
 * Formats a total group duration with a user token pattern.
 * Tokens: %h% hours, %m% minutes, %s% seconds, %hm% "H:MM" (or "MM" when
 * under an hour), %ms% "MM:SS", %total% the built-in formatted duration.
 * @param {string} pattern - User pattern with tokens
 * @param {number} totalSec - Total group duration in seconds
 * @returns {string} Formatted duration text
 */
function formatGroupDurationPattern(pattern, totalSec) {
    const t = Math.max(0, Math.floor(totalSec || 0));
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    const pad2 = n => (n < 10 ? '0' : '') + n;
    return pattern
        .replace(/%h%/g, String(h))
        .replace(/%m%/g, String(m))
        .replace(/%s%/g, String(s))
        .replace(/%hm%/g, h > 0 ? h + ':' + pad2(m) : String(m))
        .replace(/%ms%/g, pad2(m) + ':' + pad2(s))
        .replace(/%total%/g, utils.FormatDuration(t));
}

/**
 * Applies the active layout's custom Total Duration pattern (if any) to a
 * total group duration, otherwise returns the built-in formatted duration.
 * @param {number} duration - Total group duration in seconds
 * @returns {string} Formatted duration text
 */
function formatGroupDurationText(duration) {
    const layoutFmt = groupHeaderFieldFormats[groupLayout];
    const pattern = layoutFmt && layoutFmt.duration;
    return pattern ? formatGroupDurationPattern(pattern, duration)
        : utils.FormatDuration(duration || 0);
}

// Columns
let showRatingColumn = window.GetProperty(PROP.COLUMN_SHOW_RATING, true);
let showLoveColumn = window.GetProperty(PROP.COLUMN_SHOW_LOVE, true);
let showTimeColumn = window.GetProperty(PROP.COLUMN_SHOW_TIME, true);
let showCustomColumn = window.GetProperty(PROP.COLUMN_SHOW_CUSTOM, false);
// Migrate the legacy single custom column into the managed list so existing setups keep working
if (customColumns.length === 0 && showCustomColumn) {
    customColumns = [{ format: customTFStr, align: 0, width: 100, relativedate: false }];
    customColTFs = [fb.TitleFormat(customTFStr)];
    window.SetProperty(PROP.COLUMN_CUSTOM_COLUMNS, JSON.stringify(customColumns));
}
let indexMode = window.GetProperty(PROP.COLUMN_INDEX_MODE, INDEX_MODE.SEQUENTIAL);
let showTrackArt = window.GetProperty(PROP.COLUMN_SHOW_TRACK_ART, false);

// ========================
// ROW LAYOUT (v15.4)
// ========================

/** Row view mode ids (View.RowLayout property). */
const ROW_LAYOUT = { SINGLE: 0, TWO: 1, THREE: 2 };
/** Active row view mode (0 = legacy single line - bit-compatible with v15.3). */
let rowLayout = Math.max(ROW_LAYOUT.SINGLE, Math.min(ROW_LAYOUT.THREE,
    parseInt(window.GetProperty(PROP.VIEW_ROW_LAYOUT, '0')) || 0));
let rowTFVersion = 1;              // bumps on template/mode change -> lazy line re-eval
let rowLayoutTFs = [];             // compiled TitleFormat slots for the ACTIVE mode
let rowLayoutCustomActive = false; // any custom line TF active in the ACTIVE mode
let rowLineFonts = [];             // per-line fonts for the ACTIVE mode
let rowLineBoxes = [];             // per-line {y,h} boxes (recomputed in updateLayout)
let rowLineColors = [];            // per-line color overrides (0 = none)
/** Per-mode line customization {two:{lines:[...]}, three:{lines:[...]}} (spec 5.2). */
let rowLayoutCustom = parseRowLayoutCustom(window.GetProperty(PROP.VIEW_ROW_LAYOUT_CUSTOM, ''));
/** Bottom processing bar state (spec 6.5). */
let g_processing = { active: false, mode: 'indeterminate', done: 0, total: 0, label: '', t0: 0 };
let barTimer = null;
let barPhase = 0;
let artPumpTimer = null;
let artPumpTried = null;           // Set of art cache keys tried in the current pump session
let layoutChangeAnchor = null;     // {trackIdx, screenOffset} captured by setRowLayout
let gridMode = window.GetProperty(PROP.VIEW_GRID, false);
// Saved state may hold Spotify View and Grid View on together. Spotify View
// lags in grid mode: start in List view with Spotify View off and a single line.
if (showTrackArt && gridMode) {
    showTrackArt = false;
    window.SetProperty(PROP.COLUMN_SHOW_TRACK_ART, false);
    groupingEnabled = true;
    window.SetProperty(PROP.GROUPING_ENABLED, true);
    rowLayout = ROW_LAYOUT.SINGLE;
    window.SetProperty(PROP.VIEW_ROW_LAYOUT, rowLayout);
    gridMode = false;
    window.SetProperty(PROP.VIEW_GRID, false);
}
let gridAccordion = window.GetProperty(PROP.VIEW_GRID_ACCORDION, false);
let hoverSelect = window.GetProperty(PROP.VIEW_HOVER_SELECT, false);
let gridTileBg = window.GetProperty(PROP.VIEW_GRID_TILE_BG, -1);
let showGridStripCount = window.GetProperty(PROP.VIEW_GRID_STRIP_COUNT, false);
let showGridTileCount = window.GetProperty(PROP.VIEW_GRID_TILE_COUNT, true);
let gridExpandBlur = window.GetProperty(PROP.VIEW_GRID_EXPAND_BLUR, true);
let gridExpandBlurOpacity = parseInt(window.GetProperty(PROP.VIEW_GRID_EXPAND_BLUR_OPACITY, 60));
let gridExpandHeaderOpacity = parseInt(window.GetProperty(PROP.VIEW_GRID_EXPAND_HEADER_OPACITY, 200));
let showGridTileBorderExpanded = window.GetProperty(PROP.VIEW_GRID_TILE_BORDER, true);
// Collapsed tiles default to the previous toggle value for backward compatibility.
let showGridTileBorderCollapsed = window.GetProperty(
    PROP.VIEW_GRID_TILE_BORDER_COLLAPSED,
    window.GetProperty(PROP.VIEW_GRID_TILE_BORDER, true));
let gridBorderGray = window.GetProperty(PROP.VIEW_GRID_BORDER_GRAY, true);
let gridHoverZoom = window.GetProperty(PROP.VIEW_GRID_HOVER_ZOOM, true);
let gridTileTextAlign = window.GetProperty(PROP.VIEW_GRID_TILE_TEXT_ALIGN, 1); // 0=left, 1=center, 2=right
let gridTopMargin = LAYOUT.GRID_TOP_MARGIN;
let tileW = window.GetProperty(PROP.VIEW_GRID_TILE_W, 150);
let tileH = window.GetProperty(PROP.VIEW_GRID_TILE_H, 190);
let showRowDividers = window.GetProperty(PROP.VIEW_SHOW_ROW_DIVIDERS, false);
let selectionStyle = parseInt(window.GetProperty(PROP.VIEW_SELECTION_STYLE, 1));
let rowDividerOpacity = window.GetProperty(PROP.VIEW_DIVIDER_OPACITY, 192);
let playingTrackStyle = parseInt(window.GetProperty(PROP.VIEW_PLAYING_STYLE, 1));
let selectionAccentBorder = window.GetProperty(PROP.VIEW_SELECTION_ACCENT_BORDER, false);

// ========================
// STATE - Runtime Data
// ========================

/** Queue position cache (handle path -> position) */
let queueCache = new Map();

/** Playlist handle list */
let playlist = new FbMetadbHandleList();

/** Set of selected track indices in the unfiltered playlist */
let selectedIndices = new Set();

/** Array of indices into playlist that pass the current filter */
let filteredTrackIndices = [];

/**
 * Reverse lookup: playlist trackIdx -> position in filteredTrackIndices. Rebuilt in the single
 * place the array is replaced, so it cannot drift. Resolving a row's position this way is O(1),
 * where an indexOf over the array ran on every keystroke, arrow key and selection drag.
 * @type {Map<number, number>}
 */
let filteredPosByTrackIdx = new Map();

/**
 * @param {number} trackIdx - Playlist track index
 * @returns {number} Position in filteredTrackIndices, or -1 when not present
 */
function filteredPosOf(trackIdx) {
    const pos = filteredPosByTrackIdx.get(trackIdx);
    return pos === undefined ? -1 : pos;
}

/** Total pixel height of all row items */
let totalContentHeight = 0;

/** Pre-computed row items with embedded metadata for painting */
let rowItems = [];

let currentBgGroup = "";
let dropTargetIdx = -1;

/** Reverse index: groupKey -> array of filteredTrackIndices indices for O(1) context menu lookup */
let groupTrackIndex = new Map();

/**
 * Bounds-checked element access for the playlist handle list.
 *
 * `playlist` is an FbMetadbHandleList, NOT a JS array: indexing it out of range THROWS
 * ("Index is out of bounds") rather than returning undefined, so a `playlist[idx] &&` guard
 * protects nothing — it is the very expression that throws. Indices are also not stable:
 * rowItems and groupTrackIndex capture them during a batched, asynchronous rebuild and can
 * outlive any playlist mutation (removal, sort, playlist switch, undo/redo), and startCard()
 * stores -1 when the playlist has no first track.
 *
 * Always reach a playlist index through this accessor when the index came from a cached index.
 * @param {number} idx - Playlist index to read
 * @returns {?FbMetadbHandle} The handle, or null when the index is out of range
 */
function playlistAt(idx) {
    // typeof/isFinite first on purpose: `null >= 0` and `null < Count` are both true, so a bare range
    // check would coerce null to index 0 and silently return the WRONG track.
    return (typeof idx === 'number' && isFinite(idx) && idx >= 0 && idx < playlist.Count)
        ? playlist[idx] : null;
}

// ========================
// STATE - Artist Top Tracks Indicator
// ========================

let showTopTracks = window.GetProperty(PROP.VIEW_SHOW_TOP_TRACKS, false);
let showArtistFlag = window.GetProperty(PROP.VIEW_SHOW_ARTIST_FLAG, false);

// ========================
// ARTIST FLAG
// ========================

/** Country name/code -> two-letter code lookup, same table as Artist Profile. */
const FLAG_COUNTRY_TO_CODE = {
    "United States": "us", "United States of America": "us", "USA": "us", "U.S.A.": "us", "American": "us", "America": "us",
    "United Kingdom": "gb", "UK": "gb", "British": "gb", "England": "gb", "Scotland": "gb", "Wales": "gb",
    "Canada": "ca", "Canadian": "ca", "Germany": "de", "German": "de", "France": "fr", "French": "fr", "Japan": "jp", "Japanese": "jp", 
    "Australia": "au", "Australian": "au", "Sweden": "se", "Swedish": "se", "Norway": "no", "Norwegian": "no", //
    "Finland": "fi", "Finnish": "fi", "Italy": "it", "Italian": "it", "Spain": "es", "Spanish": "es", "Brazil": "br", "Brazilian": "br",
    "Armenia": "am", "Armenian": "am", "Mongolia": "mn", "Mongolian": "mn", "Georgia": "ge", "Georgian": "ge", "Azerbaijan": "az", "Azerbaijani": "az",
    "Netherlands": "nl", "Dutch": "nl", "Belgium": "be", "Belgian": "be", "Switzerland": "ch", "Swiss": "ch", "Austria": "at", "Austrian": "at", 
    "Denmark": "dk", "Danish": "dk", "Russia": "ru", "Russian": "ru", "South Korea": "kr", "Korean": "kr", "Korea": "kr", "Iceland": "is", "Icelandic": "is",
    "Ireland": "ie", "Irish": "ie", "New Zealand": "nz", "Mexico": "mx", "Mexican": "mx", "Argentina": "ar", "Argentine": "ar", 
    "Poland": "pl", "Polish": "pl", "Greece": "gr", "Greek": "gr", "Portugal": "pt", "Portuguese": "pt",
    "Turkey": "tr", "Turkish": "tr", "China": "cn", "Chinese": "cn", "India": "in", "Indian": "in", "Israel": "il", "Israeli": "il",
    "Ukraine": "ua", "Ukrainian": "ua", "Jamaica": "jm", "Czech Republic": "cz", "Czech": "cz", //
    "Romania": "ro", "Romanian": "ro", "Hungary": "hu", "Hungarian": "hu", "Slovakia": "sk", "Slovak": "sk", "Slovenia": "si", "Slovenian": "si",
    "Croatia": "hr", "Croatian": "hr", "Serbia": "rs", "Serbian": "rs", "Bulgaria": "bg", "Bulgarian": "bg", "Estonia": "ee", "Estonian": "ee",
    "Latvia": "lv", "Latvian": "lv", "Lithuania": "lt", "Lithuanian": "lt", "South Africa": "za", "Nigeria": "ng", "Nigerian": "ng", 
    "Egypt": "eg", "Egyptian": "eg", "Colombia": "co", "Colombian": "co", "Chile": "cl", "Chilean": "cl", "Peru": "pe", "Peruvian": "pe", 
    "Venezuela": "ve", "Venezuelan": "ve", "Philippines": "ph", "Filipino": "ph", "Thailand": "th", "Thai": "th", "Vietnam": "vn", "Vietnamese": "vn", 
    "Malaysia": "my", "Malaysian": "my", "Indonesia": "id", "Indonesian": "id", "Singapore": "sg", "Taiwan": "tw", "Taiwanese": "tw", 
    "Hong Kong": "hk", "Puerto Rico": "pr", "Cuba": "cu", "Cuban": "cu", "Uruguay": "uy", "Uruguayan": "uy", "United Arab Emirates": "ae", "UAE": "ae" //
};
const FLAG_NAME_MAP = new Map();
for (const key in FLAG_COUNTRY_TO_CODE) FLAG_NAME_MAP.set(key.toLowerCase(), FLAG_COUNTRY_TO_CODE[key]);

/** Fixed flag height (px); width scales to preserve aspect ratio. */
const FLAG_H = 16;
/** code (lowercase) -> { img: GdiBitmap|null, w: number } | null (null = negative cache miss). */
let flagCache = new Map();

/**
 * Resolves a country name or code to a standardized two-letter code.
 * @param {string} name Country name or code from metadata
 * @returns {string} Lowercase two-letter code, or empty string when unresolved
 */
function _resolveFlagCode(name) {
    if (!name) return '';
    const n = name.trim().toLowerCase();
    if (n.length === 2) return n;
    return FLAG_NAME_MAP.get(n) || '';
}

/**
 * Resolves and loads a flag image for a country code, caching hits and misses.
 * @param {string} code Country code from metadata
 * @returns {{img: GdiBitmap|null, w: number}} img is null when no usable flag exists; w is the scaled width
 */
function getFlagEntry(code) {
    if (!code) return { img: null, w: 0 };
    const key = code.toLowerCase();
    if (flagCache.has(key)) return flagCache.get(key);
    const path = fb.ProfilePath + 'assets\\flags\\' + key + '.png';
    let img = null;
    let w = 0;
    try {
        if (utils.FileExists(path)) {
            img = gdi.Image(path);
            if (img && img.Width > 0 && img.Height > 0) {
                w = Math.round(FLAG_H * img.Width / img.Height);
            } else {
                img = null;
            }
        }
    } catch (e) {
        img = null;
    }
    const entry = { img, w };
    flagCache.set(key, entry);
    return entry;
}

/**
 * Draws the artist flag immediately before the date text in layouts that show a
 * date column (0 = 2x2 Grid, 2 = 3x2 Detailed). Omitted for layouts 1, 3,
 * compact mode and when groupCompactHeader is on, which have no separate date
 * position. The flag is vertically aligned with the album art thumbnail in the
 * header strip.
 * @param {GdiGraphics} gr - Graphics context
 * @param {object} item - Header/card item carrying `country`
 * @param {number} headerY - Y of the header strip top edge
 * @param {number} headerH - Height of the header strip
 * @param {number} layout - Group layout ID (0 or 2)
 * @param {number} contentRightX - Absolute right edge of the content area
 * @param {boolean} groupCompactHeader - True when compact header mode is on
 * @returns {number} Reserve width (flagW + 10) to shrink artist text area, 0 when no flag
 */
function drawArtistFlag(gr, item, headerY, headerH, layout, contentRightX, groupCompactHeader) {
    if (!showArtistFlag || !item || !item.country) return 0;
    if (groupCompactHeader) return 0;
    if (layout !== 0 && layout !== 2) return 0;
    const entry = getFlagEntry(item.country);
    if (!entry || !entry.img || entry.w <= 0) return 0;
    const col2W = getHeaderRightColReserve() - 10;
    // Layout 0 (2x2 Grid): flag sits 10px left of the date column edge.
    // Layout 2 (3x2 Detailed): shifted right for slightly wider inset.
    const flagX = Math.max(0, contentRightX - col2W - entry.w - 10 + (layout === 2 ? _scale(12) : 0));
    const flagY = headerY + 5 + Math.round((headerH - 10 - FLAG_H) / 2);
    gr.DrawImage(entry.img, flagX, flagY, entry.w, FLAG_H, 0, 0, entry.img.Width, entry.img.Height, 0, 255);
    return entry.w + 10;
}

/**
 * In-memory index: canonicalArtistKey -> Set of canonicalTopTrackName. Built by
 * reading the single aggregate index that artist-profile publishes (with a
 * batched legacy fallback that scans that panel's per-artist JSON directory), and
 * kept fresh afterwards by a file-stamp poll over that aggregate.
 * Matching is then a plain O(1) Set membership check — no fragile filename hashing
 * and no per-paint file I/O or string normalization.
 */
let topTracksIndex = new Map();
let topTracksIndexReady = false;
/** True while the async top-tracks index build is running (prevents duplicate background builds). */
let topTracksIndexBuilding = false;
/** Bumped whenever topTracksIndex is rebuilt/merged so each row's cached ★ boolean recomputes once instead of going stale. */
let topTracksIndexVersion = 0;
/** Handle of the in-flight background batch timer (cleared on unload to avoid a late repaint). */
let topTracksIndexTimer = null;
/**
 * ★ freshness is pull-based, never polled: the aggregate is re-merged only when its
 * "<size>_<mtime>" stamp changes, and the check runs at startup, on panel focus and from the
 * Refresh Top Tracks menu command. There is deliberately no idle timer — artist top tracks
 * change on the order of days, and this panel only has to be current while it is being used.
 *
 * A BroadcastChannel fast path existed in 16.9 and was removed the same release: it was lossy by
 * construction (a message posted while this panel is not a live receiver is dropped) and bought
 * only ~5 s of badge latency on data that changes over days.
 *
 * Note one consequence: a *shrinking* top-track list can no longer shrink an existing key, because
 * the whole-file merge unions. A title that falls off the chart keeps its badge until the next full
 * index rebuild.
 * @type {string}
 */
let topTracksAggStamp = '';
/** Timestamp of the last topTracksIndexBuilding = true (lazy watchdog, checked on each refresh). */
let topTracksBuildingSince = 0;
/**
 * One-time migration stamp. The durable per-artist JSON scan is the expensive
 * part of the ★ setup (one blocking read + JSON.parse per cached artist), so it
 * is no longer paid on every startup: it runs once against a given aggregate,
 * is recorded here, and is only repeated on an explicit rebuild (or when there
 * is no other source at all).
 */
const TOP_TRACKS_SCAN_STAMP_FILE = fb.ProfilePath + 'cache\\2ndplaylist\\top_tracks_scan.json';
/** Hard stop for a stale "building" flag left by a superseded load (ms). */
const TOP_TRACKS_BUILD_WATCHDOG_MS = 30000;
/** Monotonic generation for loadTopTracksIndex: starting a new load (or toggling the
 * feature off / unloading) cancels any stale in-flight deferred read or batch so two
 * loads can never clobber each other's shared timer slot or double-finish. */
let topTracksIndexGeneration = 0;
const TOP_TRACKS_CACHE_DIR = fb.ProfilePath + 'cache\\lastfm_artists\\data\\';
/** Single consolidated index published by artist-profile: { canonicalArtist: [canonicalTitle, ...] }. */
const TOP_TRACKS_AGGREGATE_FILE = fb.ProfilePath + 'cache\\lastfm_artists\\_top_tracks_index.json';

/**
 * Returns "<size>_<lastModified>" for the aggregate index, or '' when it does not
 * exist. Two cheap filesystem stats — this is the ENTIRE cost of keeping the ★
 * index fresh while the panel runs (the previous design required the producer
 * panel to broadcast, and each broadcast re-parsed the whole aggregate).
 * @returns {string} Change stamp
 */
function getTopTracksAggStamp() {
    try {
        if (!utils.IsFile(TOP_TRACKS_AGGREGATE_FILE)) return '';
        return utils.GetFileSize(TOP_TRACKS_AGGREGATE_FILE) + '_' +
            utils.GetLastModified(TOP_TRACKS_AGGREGATE_FILE);
    } catch (e) {
        return '';
    }
}

/**
 * Reads the one-time durable-scan stamp.
 * @returns {?string} The aggregate stamp the scan was completed against, or
 *                    null when the stamp does not exist / is unreadable
 */
function readTopTracksScanStamp() {
    try {
        if (!utils.IsFile(TOP_TRACKS_SCAN_STAMP_FILE)) return null;
        const j = JSON.parse(utils.ReadTextFile(TOP_TRACKS_SCAN_STAMP_FILE));
        return (j && typeof j.agg === 'string') ? j.agg : null;
    } catch (e) {
        return null;
    }
}

/**
 * Records that the durable per-artist scan completed, so later startups skip it.
 * @param {string} aggStamp - Aggregate stamp the scan was taken against
 */
function writeTopTracksScanStamp(aggStamp) {
    try {
        utils.WriteTextFile(TOP_TRACKS_SCAN_STAMP_FILE,
            JSON.stringify({ agg: aggStamp, done: Date.now() }), true);
    } catch (e) { /* non-fatal: the scan simply runs again on the next startup */ }
}

/**
 * Canonical artist key. Kept byte-identical to the helper in artist-profile.js
 * (which publishes the aggregate index) so both panels normalize the same way:
 * primary artist (first multi-value token), "feat./ft./featuring/with/pres./vs."
 * stripped, lowercase, punctuation collapsed to spaces, & folded to "and".
 * @param {string} s - Artist string
 * @returns {string} Canonical lookup key
 */
function topTrackArtistKey(s) {
    if (!s) return '';
    const stripped = String(s)
        .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
        .split(/[|;,]/)[0]
        .split(/\s+(?:feat\.?|ft\.?|featuring|with|pres\.?|vs\.?|versus)\b/i)[0];
    return stripped.toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[\s.,:;'"?!·‘’“”–—\/\\\-_]+/g, ' ')
        .trim();
}

/**
 * Canonical title key. Kept byte-identical to the helper in artist-profile.js.
 * Lowercases, strips parentheticals (e.g. "(Remastered)"), and collapses
 * punctuation/whitespace to single spaces.
 * @param {string} s - Track title
 * @returns {string} Canonical lookup key
 */
function topTrackTitleKey(s) {
    if (!s) return '';
    return String(s).toLowerCase()
        .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
        .replace(/[\s.,:;'"?!·‘’“”–—\/\\\-_]+/g, ' ')
        .trim();
}

// ---------------------------------------------------------------------------
// Memoized canonicalizers
// ---------------------------------------------------------------------------
// topTrackArtistKey/topTrackTitleKey run a multi-pass regex pipeline which is far
// too expensive for the per-frame paint path. Each unique raw string is
// canonicalized at most once and the result cached, cutting thousands of regex
// passes per frame down to a single Map lookup. Bounded so a huge library can't
// grow them unboundedly. Eviction removes a single oldest entry (matching the
// house LRU idiom used by metadataCache/trackArtCache) — a full Map.clear() on
// overflow silently wiped all previously memoized results, re-arming the regex
// pipeline for the whole library on every new distinct string.
const canonicalArtistKeyCache = new Map();
const canonicalTitleKeyCache = new Map();
const CANONICAL_KEY_CACHE_CAP = 8192;
/** Shared immutable empty canonical-key array used when the ★ feature is off. */
const EMPTY_TOP_KEYS = Object.freeze([]);
function getCachedCanonicalArtistKey(raw) {
    if (!raw) return '';
    let k = canonicalArtistKeyCache.get(raw);
    if (k === undefined) {
        k = topTrackArtistKey(raw);
        canonicalArtistKeyCache.set(raw, k);
        if (canonicalArtistKeyCache.size >= CANONICAL_KEY_CACHE_CAP) {
            canonicalArtistKeyCache.delete(canonicalArtistKeyCache.keys().next().value);
        }
    }
    return k;
}
function getCachedCanonicalTitleKey(raw) {
    if (!raw) return '';
    let k = canonicalTitleKeyCache.get(raw);
    if (k === undefined) {
        k = topTrackTitleKey(raw);
        canonicalTitleKeyCache.set(raw, k);
        if (canonicalTitleKeyCache.size >= CANONICAL_KEY_CACHE_CAP) {
            canonicalTitleKeyCache.delete(canonicalTitleKeyCache.keys().next().value);
        }
    }
    return k;
}

// ---------------------------------------------------------------------------
// Background index parser (Worker)
// ---------------------------------------------------------------------------
// Both ★ index reads JSON.parse whole files: the consolidated aggregate and the one-time per-artist
// legacy scan (which globs and parses every cached artist JSON). On a large cache that is hundreds of
// KB to a few MB of parsing, and it used to run on the UI thread — right where a new-artist scrape is
// also writing cache files. The parse now runs in a Worker and posts one compact map back.
//
// The canonicalizers are embedded by SOURCE (byte-identical to the panel's) so the keys returned here
// line up exactly with the O(1) Set lookups in isTopTrack().
const INDEX_WORKER_SOURCE = String.raw`'use strict';
const topTrackArtistKey = ${topTrackArtistKey.toString()};
const topTrackTitleKey = ${topTrackTitleKey.toString()};
const artistKeyMemo = new Map();
const titleKeyMemo = new Map();
function canonArtist(s) {
    if (!s) return '';
    let k = artistKeyMemo.get(s);
    if (k === undefined) { k = topTrackArtistKey(s); artistKeyMemo.set(s, k); }
    return k;
}
function canonTitle(s) {
    if (!s) return '';
    let k = titleKeyMemo.get(s);
    if (k === undefined) { k = topTrackTitleKey(s); titleKeyMemo.set(s, k); }
    return k;
}
onmessage = function (event) {
    const msg = event.data;
    try {
        if (msg.type === 'aggregate') {
            // The aggregate is already canonical (published by artist-profile), so it is parsed and
            // returned as-is — the panel merges it exactly as before.
            let agg = null;
            try { agg = JSON.parse(utils.ReadTextFile(msg.path)); } catch (e) { agg = null; }
            const out = {};
            if (agg && typeof agg === 'object') {
                for (const k in agg) {
                    if (!Object.prototype.hasOwnProperty.call(agg, k)) continue;
                    const arr = Array.isArray(agg[k]) ? agg[k] : [];
                    if (arr.length) out[k] = arr;
                }
            }
            postMessage({ requestId: msg.requestId, type: msg.type, data: out });
            return;
        }
        // legacy: glob + parse every per-artist JSON, canonicalising artist and titles.
        let files = [];
        try { files = utils.Glob(msg.dir + '*.json'); } catch (e) { files = []; }
        const sets = {};
        for (let i = 0; i < files.length; i++) {
            try {
                const json = JSON.parse(utils.ReadTextFile(files[i]));
                const artistName = json && json.artistInfo && json.artistInfo.name;
                if (!artistName) continue;
                const key = canonArtist(artistName);
                if (!key) continue;
                const tracks = json && json.topTracks && json.topTracks.track;
                if (!Array.isArray(tracks)) continue;
                let set = sets[key];
                if (!set) { set = new Set(); sets[key] = set; }
                for (let t = 0; t < tracks.length; t++) {
                    const raw = typeof tracks[t] === 'string' ? tracks[t] : (tracks[t] && tracks[t].name);
                    const nk = canonTitle(raw || '');
                    if (nk) set.add(nk);
                }
            } catch (e) { /* skip malformed cache file */ }
        }
        const payload = {};
        for (const k in sets) { payload[k] = Array.from(sets[k]); }
        postMessage({ requestId: msg.requestId, type: msg.type, data: payload });
    } catch (e) {
        postMessage({ requestId: msg.requestId, type: msg.type, data: {} });
    }
};
`;

/** Persistent index-parse Worker; null until first use, cleared on failure (caller falls back inline). */
let indexWorker = null;
let indexWorkerFailed = false;
let indexRequestSeq = 0;
/** requestId -> resolve(parsedData). */
const pendingIndexRequests = new Map();

/**
 * Lazily creates the persistent index-parse Worker.
 * @returns {?Worker} The worker, or null when unavailable (caller falls back to an inline parse)
 */
function getIndexWorker() {
    if (indexWorkerFailed) return null;
    if (indexWorker) return indexWorker;
    if (typeof Worker === 'undefined') { indexWorkerFailed = true; return null; }
    try {
        indexWorker = new Worker(INDEX_WORKER_SOURCE, '2ndplaylist-index');
        indexWorker.onmessage = function (event) {
            const r = event.data;
            const resolve = pendingIndexRequests.get(r.requestId);
            if (!resolve) return;
            pendingIndexRequests.delete(r.requestId);
            resolve(r.data || null);
        };
        indexWorker.onerror = function () {
            indexWorkerFailed = true;
            // Resolve everything in flight with null; the next call retries via the inline fallback.
            pendingIndexRequests.forEach(resolve => resolve(null));
            pendingIndexRequests.clear();
            indexWorker = null;
        };
        indexWorker.onmessageerror = function () {
            pendingIndexRequests.forEach(resolve => resolve(null));
            pendingIndexRequests.clear();
        };
    } catch (e) {
        indexWorker = null;
        indexWorkerFailed = true;
    }
    return indexWorker;
}

/**
 * Synchronous fallback used when the Worker is unavailable: parses on the UI thread exactly as the
 * pre-Worker code did.
 * @param {string} type - 'aggregate' | 'legacy'
 * @returns {?Object} Parsed data (aggregate object-of-arrays, or legacy canonical title map)
 */
function indexParseInline(type) {
    if (type === 'aggregate') {
        try {
            if (utils.IsFile(TOP_TRACKS_AGGREGATE_FILE)) {
                return JSON.parse(utils.ReadTextFile(TOP_TRACKS_AGGREGATE_FILE));
            }
        } catch (e) { /* fall through */ }
        return null;
    }
    let files = [];
    try { files = utils.Glob(TOP_TRACKS_CACHE_DIR + '*.json'); } catch (e) { return null; }
    const out = {};
    for (let i = 0; i < files.length; i++) {
        try {
            const json = JSON.parse(utils.ReadTextFile(files[i]));
            const artistName = json && json.artistInfo && json.artistInfo.name;
            if (!artistName) continue;
            const key = getCachedCanonicalArtistKey(artistName);
            if (!key) continue;
            const tracks = json && json.topTracks && json.topTracks.track;
            if (!Array.isArray(tracks)) continue;
            let arr = out[key];
            if (!arr) { arr = []; out[key] = arr; }
            for (let t = 0; t < tracks.length; t++) {
                const raw = typeof tracks[t] === 'string' ? tracks[t] : (tracks[t] && tracks[t].name);
                const nk = getCachedCanonicalTitleKey(raw || '');
                if (nk) arr.push(nk);
            }
        } catch (e) { /* skip malformed cache file */ }
    }
    return out;
}

/**
 * Requests one parse job, off-thread when the Worker is available.
 * @param {string} type - 'aggregate' | 'legacy'
 * @returns {Promise<?Object>} Resolves with the parsed data (null on failure)
 */
function requestIndexParse(type) {
    const worker = getIndexWorker();
    if (!worker) return Promise.resolve(indexParseInline(type));
    return new Promise(resolve => {
        const requestId = 'i' + (++indexRequestSeq);
        pendingIndexRequests.set(requestId, resolve);
        try {
            // Both paths are absolute (built from fb.ProfilePath), so worker-relative resolution does
            // not apply; the worker picks the field matching its type.
            worker.postMessage({
                requestId: requestId,
                type: type,
                path: TOP_TRACKS_AGGREGATE_FILE,
                dir: TOP_TRACKS_CACHE_DIR
            });
        } catch (e) {
            pendingIndexRequests.delete(requestId);
            resolve(indexParseInline(type));
        }
    });
}

/**
 * Loads the shared aggregated index into `topTracksIndex`. When `merge` is false the
 * map is replaced (initial build); when true, entries are merged in-place (delta
 * refresh). The ENTIRE body is deferred behind a zero-delay SetTimeout so the blocking
 * `ReadTextFile` + `JSON.parse` of a large aggregate never runs inline with a paint or
 * a notify handler (this synchronous parse used to stall the panel on big libraries).
 * The bulk parse+merge is additionally batched (yields to the message pump via
 * SetTimeout every AGG_BATCH keys) so even a very large aggregate never blocks the
 * UI thread in a single tick — this was previously a single unyielded `for…in`, which
 * stalled the cooperative render thread on big caches. A per-call generation guard
 * cancels a stale in-flight load if another one starts (or the feature is toggled off /
 * the panel unloads), so two loads can never clobber each other's shared timer slot.
 * Calls `onDone(true)` when an aggregate was read so callers can run the legacy scan.
 * @param {boolean} merge - Merge into the existing index instead of replacing it
 * @param {function(boolean):void} onDone - Completion callback (true = aggregate read)
 */
function loadTopTracksIndex(merge, onDone) {
    const gen = ++topTracksIndexGeneration;
    // The aggregate is read + parsed off-thread in the Worker; the merge below only touches an
    // in-memory object. A missing/failed read resolves null and takes the cache-miss path.
    requestIndexParse('aggregate').then(agg => {
        if (gen !== topTracksIndexGeneration) return; // superseded by a newer load/cancel

        const finish = (read) => {
            if (gen !== topTracksIndexGeneration) return;
            if (topTracksIndexTimer) window.ClearTimeout(topTracksIndexTimer);
            topTracksIndexTimer = null;
            if (read) {
                topTracksIndexVersion++;
                topTracksIndexReady = true;
            }
            if (onDone) onDone(read);
        };

        if (!(agg && typeof agg === 'object')) {
            finish(false);
            return;
        }

        const keys = Object.keys(agg);
        if (!merge) topTracksIndex = new Map();
        let i = 0;
        const AGGREGATE_BATCH = 1000;
        const processAggregateBatch = () => {
            if (gen !== topTracksIndexGeneration) return;
            const end = Math.min(i + AGGREGATE_BATCH, keys.length);
            for (; i < end; i++) {
                const k = keys[i];
                const arr = Array.isArray(agg[k]) ? agg[k] : [];
                if (!arr.length) continue;
                // The aggregate is authoritative per artist, so a key present in the payload is
                // REPLACED: a title that fell off the chart must lose its ★ on the next refresh
                // instead of keeping it until a full rebuild. Keys absent from the payload keep
                // their legacy-sourced entries, and the initial build clears the map anyway.
                topTracksIndex.set(k, new Set(arr));
            }
            if (i < keys.length) {
                if (gen === topTracksIndexGeneration) {
                    topTracksIndexTimer = window.SetTimeout(processAggregateBatch, 2);
                }
            } else {
                finish(true);
            }
        };
        processAggregateBatch();
    });
}

/**
 * Clears a "building" flag left behind by a superseded load and reports whether a ★ build may
 * proceed. Nothing periodic runs on this panel any more, so this lazy check at each entry point
 * is the only recovery from a stuck flag: without it, one superseded load would make
 * buildTopTracksIndex() a no-op for the rest of the session.
 * @returns {boolean} True when no build is in flight
 */
function clearStaleTopTracksBuild() {
    if (topTracksIndexBuilding &&
        Date.now() - topTracksBuildingSince > TOP_TRACKS_BUILD_WATCHDOG_MS) {
        topTracksIndexBuilding = false;
    }
    return !topTracksIndexBuilding;
}

/**
 * One-shot freshness check for the ★ index: merges the shared aggregate when (and only when) the
 * file's "<size>_<mtime>" stamp changed. Triggered at startup (by buildTopTracksIndex), on panel
 * focus and from the Refresh Top Tracks menu command — never on a timer, so an idle panel costs
 * nothing while a producer update burst still cannot cause more than one merge per burst.
 * @returns {void}
 */
function refreshTopTracksAgg() {
    if (!showTopTracks || !window.IsVisible) return;
    if (!clearStaleTopTracksBuild()) return;
    const stamp = getTopTracksAggStamp();
    if (!stamp || stamp === topTracksAggStamp) return;
    topTracksIndexBuilding = true;
    topTracksBuildingSince = Date.now();
    loadTopTracksIndex(true, () => {
        topTracksIndexBuilding = false;
        topTracksAggStamp = getTopTracksAggStamp();
        repaintList();
    });
}

/**
 * Forces a full ★ rebuild from both sources: cancels any in-flight load, drops the in-memory map
 * and the ready flag, and invalidates the durable-scan stamp so the per-artist JSONs are
 * re-scanned instead of skipped. The user-facing recovery path when badges look wrong.
 * @returns {void}
 */
function rebuildTopTracksIndex() {
    if (!showTopTracks) return;
    topTracksIndexGeneration++; // cancel any in-flight deferred load/batch
    if (topTracksIndexTimer) window.ClearTimeout(topTracksIndexTimer);
    topTracksIndexTimer = null;
    topTracksIndex.clear();
    topTracksIndexReady = false;
    topTracksIndexBuilding = false;
    // A stamp that can never equal a real "<size>_<mtime>" forces the one-time per-artist scan
    // below to re-run.
    writeTopTracksScanStamp('__rebuild__');
    buildTopTracksIndex();
    showStatusMessage('Rebuilding Top Tracks index...');
}

/**
 * Scans the artist-profile cache once and builds an index keyed by the artist
 * name stored INSIDE each JSON (json.artistInfo.name) -> Set of lower(top-track
 * names). This avoids reverse-engineering the cache filenames.
 */
function buildTopTracksIndex() {
    // Initial build: read the artist-profile aggregate index first (batched +
    // deferred, so it never blocks the UI thread). The aggregate is a
    // session-scoped derivative and can be sparse, while the per-artist files
    // are the durable source of truth — but scanning every per-artist JSON is
    // the expensive part of the ★ setup, so it is a ONE-TIME MIGRATION: it runs
    // only against an aggregate generation that has not been scanned yet
    // (stamped in top_tracks_scan.json). Later startups merge the aggregate
    // only and stay ready, keeping startup latency low.
    if (topTracksIndexReady || !clearStaleTopTracksBuild()) return;
    topTracksIndexBuilding = true;
    topTracksIndexTimer = null;
    loadTopTracksIndex(false, () => {
        const aggStamp = getTopTracksAggStamp();
        // Record it here: the first focus refresh would otherwise still see the seeded ''
        // and re-read plus re-merge the whole aggregate on every startup.
        if (aggStamp) topTracksAggStamp = aggStamp;
        if (aggStamp && readTopTracksScanStamp() === aggStamp) {
            // Already migrated against this aggregate generation — skip the scan.
            topTracksIndexBuilding = false;
            topTracksIndexVersion++;
            topTracksIndexReady = true;
            repaintList();
            return;
        }
        scanLegacyTopTracksIndex(() => {
            if (aggStamp) writeTopTracksScanStamp(aggStamp);
        });
    });
}

/**
 * Augments the in-memory index by scanning the artist-profile per-artist cache,
 * keyed by the artist name stored INSIDE each JSON (json.artistInfo.name) -> Set of
 * lower(top-track names), batched so it yields to the message pump between reads and
 * never blocks paint. This is the durable source of truth: entries are MERGED into
 * the existing `topTracksIndex` (never replacing it), so aggregate data read earlier
 * is preserved while the per-artist files fill any gaps the aggregate is missing.
 */
function scanLegacyTopTracksIndex(onDone) {
    const done = () => { if (onDone) onDone(); };
    const finish = () => {
        topTracksIndexBuilding = false;
        topTracksIndexVersion++;
        topTracksIndexReady = true;
        topTracksIndexTimer = null;
        done();
        repaintList();
    };
    // The per-file read + parse + canonicalisation runs in the Worker; the batched merge below only
    // touches an in-memory map, so it never blocks on disk. A missing/empty directory (or a failed
    // read) resolves with no keys and just marks the index ready so we never retry on every paint.
    requestIndexParse('legacy').then(data => {
        const keys = (data && typeof data === 'object') ? Object.keys(data) : [];
        if (keys.length === 0) {
            finish();
            return;
        }
        let i = 0;
        const BATCH_SIZE = 1000;
        function mergeBatch() {
            const end = Math.min(i + BATCH_SIZE, keys.length);
            for (; i < end; i++) {
                const key = keys[i];
                const arr = Array.isArray(data[key]) ? data[key] : [];
                if (!arr.length) continue;
                // Merge into the existing map (never replace) so aggregate data that was read first is
                // never lost; the durable files just fill in gaps.
                const existing = topTracksIndex.get(key);
                if (existing) {
                    for (let j = 0; j < arr.length; j++) existing.add(arr[j]);
                } else {
                    topTracksIndex.set(key, new Set(arr));
                }
            }
            if (i < keys.length) {
                // Yield to the message pump between batches so the UI stays responsive.
                topTracksIndexTimer = window.SetTimeout(mergeBatch, 2);
            } else {
                finish();
            }
        }
        mergeBatch();
    });
}

/**
 * Simple artist + title match: case-insensitive, trimmed equality against the
 * index built from the cache. Tries both the track artist (%artist%) and the
 * album-artist fallback as candidate keys.
 * @param {string[]} artists - Candidate artist strings
 * @param {string} title - Track title
 * @returns {boolean}
 */
function isTopTrack(artistKeys, titleKey) {
    if (!topTracksIndexReady || !artistKeys || !artistKeys.length) return false;
    for (let i = 0; i < artistKeys.length; i++) {
        if (!artistKeys[i]) continue;
        const s = topTracksIndex.get(artistKeys[i]);
        if (s && s.has(titleKey)) return true;
    }
    return false;
}

// ========================
// STATE - Persisted/Feature Flags
// ========================

let mirrorMode = window.GetProperty(PROP.INTERNAL_MIRROR, true);
/** Set of locked playlist GUIDs (editing disabled while locked) */
let lockedPlaylists = new Set(JSON.parse(window.GetProperty(PROP.PLAYLIST_LOCKED, '[]')));
let autoScanArt = window.GetProperty(PROP.ART_AUTO_SCAN, false);
let activePlaylistMode = window.GetProperty(PROP.INTERNAL_ACTIVE_PL_MODE, false);
let scrollFollowsPlayback = window.GetProperty(PROP.INTERNAL_SCROLL_FOLLOWS, true);
let cursorFollowsPlayback = window.GetProperty(PROP.PLAYBACK_FOLLOW_CURSOR, true);
// a track change must NOT move the viewport by default. This used to be implied by
// BOTH follow-flags: on_playback_new_track() called updateSelectionToPlayingTrack(metadb, true)
// or scrollToSelected(), and scrollToSelected() also centered the row
// (targetY - listH/2 + rowH/2) AND expanded collapsed groups / relaid the grid - which is why
// the jump looked so abrupt. Now this single setting is the ONLY thing that scrolls on a
// track change, so "off" means off even when both follow-flags are enabled.
let scrollToPlayingOnTrackChange = window.GetProperty(PROP.SCROLL_TO_PLAYING, false);
let syncEnabled = window.GetProperty(PROP.INTERNAL_SYNC_ENABLED, false);
let ignoreSyncCallbacks = false;
let ignoreSelectionSync = false;
let selectionSyncTimer = null;
let playlistSettings = JSON.parse(window.GetProperty(PROP.INTERNAL_PLAY_SETTINGS, '{}'));

// ========================
// STATE - Art Caches
// ========================

let groupBlurMetrics = new Map();
let groupArtCache = new Map();
let groupArtBlurCache = new Map();
/**
 * Composited visible-slice bitmaps for expanded grid cards (drawGroupCard).
 * Keyed by the card item; each entry holds the slice geometry key it was built
 * for plus the exact groupArtBlurCache bitmap it was rendered from, so any
 * geometry change, blur regeneration or rebuild (new card objects) misses and
 * rebuilds. Bounded to a handful of entries: only visibly expanded cards are
 * painted at all, and the slices are sized to the visible window.
 */
const EXPANDED_CARD_BLUR_MAX = 6;
const expandedCardBlurCache = new Map();
function cacheExpandedCardBlur(card, key, src, bmp) {
    if (expandedCardBlurCache.size >= EXPANDED_CARD_BLUR_MAX) {
        // Evict the oldest inserted entry (Map preserves insertion order).
        const first = expandedCardBlurCache.keys().next().value;
        if (first !== undefined) expandedCardBlurCache.delete(first);
    }
    expandedCardBlurCache.set(card, { key: key, src: src, bmp: bmp });
}

/**
 * Per-insert cap helpers for the group-art caches. These were only pruned
 * wholesale on playlist load, so one long session over a single huge playlist
 * could grow them without bound (each group holds a header-crop + a 250x250
 * blur ≈ 0.5 MB). Eviction drops the oldest-inserted keys.
 * @returns {number} Effective group-art cache cap
 */
function getGroupArtCap() {
    return Math.min(CACHE.MAX_GROUP_ART_HARD, Math.max(CACHE.MAX_GROUP_ART, playlist.Count));
}
function evictOldestCacheEntries(map, cap) {
    while (map.size > cap) {
        const first = map.keys().next().value;
        if (first === undefined) break;
        map.delete(first);
    }
}
function setGroupArt(title, bmp) {
    groupArtCache.set(title, bmp);
    evictOldestCacheEntries(groupArtCache, getGroupArtCap());
}
function setGroupArtBlur(title, bmp) {
    groupArtBlurCache.set(title, bmp);
    // Blur bitmaps are fixed-size 250x250 (~250 KB each), so their cap is the
    // group cap bounded to 512 entries (~125 MB worst case).
    evictOldestCacheEntries(groupArtBlurCache, Math.min(512, getGroupArtCap()));
}
// All four caches are keyed by STABLE STRINGS, never by FbMetadbHandle wrappers:
// JSplitter hands back a NEW wrapper object per access, so a wrapper-keyed Map missed
// on every rebuild (the 15.2 rating bug and the now-playing art miss both came from
// this). See the key helpers defined after getTrackArtCacheKey().
let trackArtCache = new Map();
let metadataCache = new Map();
let artPathCache = new Map();
let requestedArt = new Set();
let inFlightArtCount = 0;
const MAX_IN_FLIGHT_ART = 4;
/** Set of art cache keys already re-fetched once because the first async fetch came
 *  back as a low-resolution thumbnail. Prevents an infinite retry loop while
 *  still allowing one retry to capture the full-res cover. */
let lowResArtRetried = new Set();
/**
 * Negative caches for "this item has NO album art". Keys are the same key space
 * as `requestedArt` (trackArtKey / groupArtKey), so the two sets can be compared
 * directly. Without them a track or group without art is indistinguishable from
 * one that is merely not loaded yet, and the paint path re-probes it on every
 * repaint.
 *
 * Split in two because the group verdict depends on `groupArtId` (front / back /
 * disc / icon / artist) while the track verdict is always the front cover: a
 * change of the group art source must drop only the group entries.
 */
let trackArtMissing = new Set();
let groupArtMissing = new Set();
/**
 * Marks an art cache key as "this item has no album art". The set is pruned
 * as soon as it overflows, so a long scroll over an art-less library cannot
 * grow it without bound between rebuilds.
 * @param {Set} set - trackArtMissing or groupArtMissing
 * @param {string} key - Cache key
 */
function markArtMissing(set, key) {
    set.add(key);
    if (set.size > CACHE.MAX_ART_MISSING) pruneArtMissing();
}
/** Set of art-cache subdirectory names that already exist (avoids a blocking
 *  utils.IsDirectory/CreateFolder filesystem stat on every art request). */
let knownArtSubdirs = new Set();
/** Set of art keys whose disk cache file already exists (avoids a blocking
 *  utils.FileExists stat on every art request for already-cached art). */
let artOnDisk = new Set();
/**
 * When true the panel starts with NO album art at all: every art
 * loader early-returns on g_artLoadEnabled until on_playback_new_track flips it,
 * which is what eliminated the startup fetch. 
 */
let startWithNoImage = !!window.GetProperty(PROP.ART_START_NO_IMAGE, false);
let g_artLoadEnabled = !startWithNoImage;

// ========================
// STATE - Search
// ========================

let searchDebounceTimer = null;
let searchFilter = "";
/**
 * Lowercased mirror of searchFilter.
 *
 * The find-mode highlight runs on the paint thread for every visible row, and
 * lowercasing the query per row per frame was a fresh string allocation each
 * time. This is derived once per query change instead. ALWAYS assign via
 * setSearchFilter() so the two cannot drift.
 */
let searchFilterLower = "";
let findMode = window.GetProperty(PROP.SEARCH_FIND_MODE, false);
let searchHistory = JSON.parse(window.GetProperty(PROP.SEARCH_HISTORY, '[]'));
let isSearchBarFocused = false;
/** Text caret position within searchFilter (0..length); moved with HOME/END. */
let searchCursorPos = 0;
let cursorVisible = false;
let cursorTimer = null;
let showSearchBar = true;
let incSearchString = "";
let incSearchTimer = null;
let incSearchMatchIdx = -1;
let incSearchDelay = window.GetProperty(PROP.SEARCH_INDICATOR_DELAY, 2000);
let currentFunnyText = "";
// Live text from an Input Method Editor while it composes characters for a search box.
let imeActive = false;
let imeText = "";
let imeCursor = 0;

const funnyNoResultsTexts = [
    "No tracks found. Did you check under the couch?",
    "Empty playlist. Even the crickets left.",
    "Searching for tracks... found only dust bunnies.",
    "This playlist is quieter than a mime convention."
];

// ========================
// STATE - Scroll
// ========================

let focusedIndex = -1;
let scrollOffset = 0;
let scrollTarget = 0;
let scrollVelocity = 0;
let smoothScroll = window.GetProperty(PROP.SCROLL_SMOOTH, true);
let smoothScrollTimer = null;
let friction = window.GetProperty(PROP.SCROLL_FRICTION, 0.90);
let snapSpeed = window.GetProperty(PROP.SCROLL_SNAP_SPEED, 0.2);
let isScrollVisible = true;
let scrollAlpha = 255;
let isHoverScroll = false;
let autoScrollSpeed = window.GetProperty(PROP.SCROLL_AUTO_SPEED, 2);

// ========================
// STATE - Switcher
// ========================

let selectedPlaylistName = window.GetProperty(PROP.INTERNAL_LAST_NAME, 'Independent Playlist');
let selectedPlaylistGUID = window.GetProperty(PROP.INTERNAL_LAST_GUID, '');
let isCurrentAutoPl = window.GetProperty(PROP.INTERNAL_IS_AUTO_PL, false);
let switcherFilter = "";
let isSwitcherSearchFocused = false;
let filteredPlaylists = [];
let showSwitcher = false;
let switcherScrollTarget = 0;
let switcherScrollVelocity = 0;
let switcherOffset = 0;
let isHoverSwitcherScroll = false;
let hoverSwitcherIdx = -1;
let hoverDeleteIdx = -1;
let hoverEditIdx = -1;
let hoverAddNewBtn = false;
let hoverSortBtn = false;
let hoverPinBtn = false;
let hoverLockBtn = false;

// Switcher pinned state (remains visible until manually closed)
let switcherPinned = window.GetProperty(PROP.SWITCHER_PINNED, false);

// Drag drop target playlist index (for dropping onto switcher)
let dragDropTargetPlaylistIdx = -1;

// Switcher sort direction (true = ascending, false = descending)
let switcherSortAsc = true;

// Height for the bottom action bar in switcher
const SWITCHER_BOTTOM_BAR_H = 34;

// Cache for switcher text measurements (playlist name widths)
let switcherTextCache = new Map();

// ========================
// STATE - Mouse / Selection
// ========================

let mouseDown = false;
let mouseDownX = 0;
let mouseDownY = 0;
let mouseDownOnSelected = false;
let isSelecting = false;
let isAutoScrollMode = false;
let autoScrollAnchorY = 0;
let middleScrollTimer = null;
let middleScrollDirection = 0;
let m_x = 0, m_y = 0;
let hoverBtn = -1;
let hoverRatingIndex = -1;
let isHoverLove = false;
/** Track index whose index-column checkbox is hovered (Hover Select mode) */
let hoverCheckboxIndex = -1;
let hoverRecoverBtn = false;
let selectionAnchorIndex = -1;

// ========================
// STATE - Drag & Drop
// ========================

let isReordering = false;
let dragStartIndex = -1;
/** True while dragStartIndex points at a group header (drives the header drag cue). */
let dragStartIsHeader = false;
let dragTargetIndex = -1;
let dragTargetYVisual = -1;
let dragLineTimer = null;
let isDraggingScroll = false;
let isDraggingSwitcherScroll = false;
let scrollInterval = null;
let scrollDragY = 0;

// Switcher drag auto-scroll
let switcherAutoScrollTimer = null;
let switcherAutoScrollDirection = 0; // -1 = up, 0 = none, 1 = down

// ========================

/** FbMetadbHandleList for copy/cut/paste operations */
let clipboardHandles = null;

// ========================
// STATE - Status / Misc
// ========================

let statusMessage = "";
let statusMessageTimer = null;
/** Memoized wrap result for the status toast:
 *  { text, maxWidth, font, lines, lineWidths, lineH }. Recomputed only when the message,
 *  the available width or the font changes, so the measuring pass in
 *  wrapStatusToastText() does not run on every paint. */
let g_statusToastMetrics = null;
let isUpdating = false;
let updateCounter = 0;
let playingTrackHandle = fb.GetNowPlaying();
/** Memoized playing-row identity: a handle alone cannot distinguish duplicate
 *  playlist entries, so the paint path needs the resolved instance. Keyed by the
 *  playing handle, the current rowItems array (rebuildRowItems() installs a new
 *  array on every rebuild) and the tracked playlist GUID. */
let playingRowMemo = { handle: null, rows: null, guid: null, idx: -1 };


let themeMode = Number(window.GetProperty(PROP.THEME_MODE, 2));
let isDark = resolveIsDark();

function resolveIsDark() {
    if (themeMode === 0) return true;
    if (themeMode === 1) return false;
    return getSystemIsDark();
}

function syncThemeFromMode() {
    isDark = resolveIsDark();
}

function getSystemIsDark() {
    if (typeof window.IsDark === 'boolean') return window.IsDark;
    const isDUI = window.InstanceType === 1;
    const sysBg = isDUI ? window.GetColourDUI(1) : window.GetColourCUI(3);
    // JSplitter returns a Windows COLORREF (0x00BBGGRR); getLuminance assumes
    // 0x00RRGGBB, so swap the red and blue bytes before measuring, or the R/B
    // flip reverses the luminance result for the host background color.
    const rgb = ((sysBg & 0xFF) << 16) | (sysBg & 0xFF00) | ((sysBg >>> 16) & 0xFF);
    return getLuminance(rgb) < 128;
}

/**
 * Persists a theme mode choice (Dark / Light / System Sync), re-derives the dark
 * flag, refreshes the palette + glyph cache, and mirrors the resolved boolean into
 * the legacy Theme.Dark property for cross-panel readers.
 * @param {number} mode - 0 = Dark, 1 = Light, 2 = System Sync
 */
function applyThemeMode(mode) {
    themeMode = mode;
    window.SetProperty(PROP.THEME_MODE, themeMode);
    syncThemeFromMode();
    window.SetProperty(PROP.THEME_DARK, isDark);
    updateColors();
    window.Repaint();
}

// ========================
// STATE - Spectrum Visualizer
// ========================

let showSpectrum = window.GetProperty(PROP.VIEW_SHOW_SPECTRUM, true);
let spectrumBars = [0, 0, 0, 0];
let spectrumTimer = null;
let spectrumTime = 0;

let showPlayingProgress = window.GetProperty(PROP.VIEW_SHOW_PLAYING_PROGRESS, true);
let playProgressFrac = 0;
let playProgressTimer = null;

/**
 * Screen-space rect of the currently playing row, captured during drawTrackRow
 * so the progress timer can repaint just that row instead of the whole list.
 * Null until the row has been painted once, or after playback stops.
 */
let g_playingRowRect = null;
// Same purpose for grid mode: the collapsed tile that owns the now-playing
// badge, captured in drawTileContent so the spectrum timer can repaint just
// the badge's tile instead of the whole list.
let g_playingTileRect = null;

// ========================
// STATE - Colors / Fonts
// ========================

let colors = {};
let fontMain, fontHeader, fontHeaderLarge, fontSmall, fontRating, fontIndex, fontIndexGrid, fontRowL3;
// Header-ONLY fonts, rebuilt by refreshHeaderFonts(). fontMain / fontHeader are
// shared with the track list (rows and group headers), so they cannot be scaled
// for a header-only setting - these carry the header's own sizing instead.
let fontHeaderText = null;  // playlist title, search pill text, title-side icons
let fontHeaderBtn = null;   // the four header button glyphs
let fontFluentBtn = null;   // Segoe Fluent Icons for header buttons
let fontTileTitle, fontTileSub, fontTileCount;

/**
 * Parses a font string stored as "Name|Size|Style" and returns a GdiFont.
 * @param {string} fontStr - Font string (e.g. "Segoe UI|14|0")
 * @param {function} getFallback - Fallback function if font string is invalid
 * @returns {GdiFont|null}
 */
function parseFontFromString(fontStr, getFallback) {
    if (fontStr && typeof fontStr === 'string') {
        const parts = fontStr.split('|');
        const name = parts[0] || 'Segoe UI';
        const size = parseInt(parts[1]) || 14;
        const style = parseInt(parts[2]) || 0;
        try {
            return gdi.Font(name, size, style);
        } catch (e) {
            return getFallback ? getFallback() : gdi.Font('Segoe UI', 14);
        }
    }
    return getFallback ? getFallback() : gdi.Font('Segoe UI', 14);
}

/**
 * Gets a stored font string from properties.
 * @param {string} propKey - Property key
 * @param {string} defaultStr - Default font string
 * @returns {string} Font string
 */
function getFontString(propKey, defaultStr) {
    const stored = window.GetProperty(propKey);
    return stored !== null && stored !== undefined ? stored : defaultStr;
}

// Pre-created StringFormat constants for emoji text rendering performance.
// Creating these once at module level avoids per-paint DirectWrite object creation
// which was causing heavy smooth scrolling lag.
const sf_lc_e  = StringFormat(0, 1, 3, StringFormatFlags.NoWrap); // left/center/ellipsis, no wrap
const sf_cc_e  = StringFormat(1, 1, 3, StringFormatFlags.NoWrap); // center/center/ellipsis, no wrap
const sf_rc_e  = StringFormat(2, 1, 3, StringFormatFlags.NoWrap); // right/center/ellipsis, no wrap
const sf_lb_e  = StringFormat(0, 2, 3); // left/bottom/ellipsis
const sf_lt_e  = StringFormat(0, 0, 3); // left/top/ellipsis
const sf_rb_nt = StringFormat(2, 2, 0); // right/bottom/noTrim
const sf_rt_nt = StringFormat(2, 0, 0); // right/top/noTrim
const sf_cc_nt = StringFormat(1, 1, 0); // center/center/noTrim
const sf_rc_nt = StringFormat(2, 1, 0); // right/center/noTrim
const sf_lc_nt = StringFormat(0, 1, 0, StringFormatFlags.NoWrap); // left/center/noTrim, no wrap

// ========================
// BUTTONS
// ========================

const buttons = {
    goToPlaying: { x: 0, y: 0, w: LAYOUT.HEADER_BTN_W, h: LAYOUT.HEADER_BTN_H, id: 16 },
    toggleCollapse: { x: 0, y: 0, w: LAYOUT.HEADER_BTN_W, h: LAYOUT.HEADER_BTN_H, id: 28 },
    toggleGrid: { x: 0, y: 0, w: LAYOUT.HEADER_BTN_W, h: LAYOUT.HEADER_BTN_H, id: 29 },
    menu: { x: 0, y: 0, w: LAYOUT.HEADER_BTN_W, h: LAYOUT.HEADER_BTN_H, id: 32 }
};

// ========================
// HELPER FUNCTIONS
// ========================

/**
 * Checks if the mouse coordinates are within the switcher overlay bounds.
 * Used to distinguish clicks on switcher vs clicks on track list.
 * @param {number} x - Mouse X coordinate
 * @param {number} y - Mouse Y coordinate
 * @returns {boolean} True if mouse is over switcher overlay
 */
function isMouseOverSwitcher(x, y) {
    if (!showSwitcher) return false;
    const r = getSwitcherRect();
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

/**
 * Closes the playlist switcher overlay if it is open and not pinned.
 * Used so that interacting with the rest of the panel (header buttons, main
 * search bar, etc.) dismisses the overlay as expected.
 */
function closeSwitcherIfOpen() {
    if (showSwitcher && !switcherPinned) {
        showSwitcher = false;
        isSwitcherSearchFocused = false;
        stopCursorTimer();
        window.Repaint();
    }
}

/**
 * Sets alpha channel on a 32-bit color value.
 * @param {number} color - RGB color (0x00RRGGBB)
 * @param {number} alpha - Alpha value (0-255)
 * @returns {number} ARGB color
 */
function setAlpha(color, alpha) {
    return (alpha << 24) | (color & 0x00FFFFFF);
}

/**
 * Determines if a color is perceived as bright (for text readability).
 * @param {number} color - RGB color
 * @returns {boolean} True if the color luminance > 0.5
 */
function isColorBright(color) {
    const r = (color >> 16) & 0xFF;
    const g = (color >> 8) & 0xFF;
    const b = color & 0xFF;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5;
}

/**
 * Returns black or white text color for optimal contrast on a given background.
 * @param {number} bgColor - RGB background color
 * @returns {number} RGB text color
 */
function getTextColorForBg(bgColor) {
    return isColorBright(bgColor) ? RGB(0, 0, 0) : RGB(255, 255, 255);
}

/**
 * Generates a unique disk cache key for album art based on artist and album name.
 * @param {string} artist - Artist name
 * @param {string} album - Album name
 * @returns {string} CRC32 hash as string
 */
function getAlbumArtCacheKey(artist, album) {
    const key = (artist || "Unknown Artist") + "-" + (album || "Unknown Album");
    return utils.CRC32(key).toString();
}

/**
 * Generates a unique, collision-free disk cache key for a track's album art.
 * Keyed by the track file path (not artist+album text) so two different albums
 * that share an identical "artist - album" string can never collide on the same
 * cached thumbnail (which previously caused a tile to paint a sibling's art).
 * @param {FbMetadbHandle} handle - Track handle
 * @returns {string} CRC32 hash as string
 */
function getTrackArtCacheKey(handle) {
    return utils.CRC32(handle && handle.Path ? handle.Path : '').toString();
}

/**
 * Stable key for a track's art-cache entries (memory caches and `requestedArt`).
 * Prefixed with 't:' so it can never collide with a group-art key sharing the same Set.
 * @param {FbMetadbHandle} handle - Track handle
 * @returns {string} Cache key
 */
function trackArtKey(handle) {
    return 't:' + getTrackArtCacheKey(handle);
}

/**
 * Row-item-memoized variant of trackArtKey(). The key is computed once per row
 * item (usually during its first paint after the build pass) instead of a
 * utils.CRC32 hash + string allocation on every art-bearing row on EVERY frame.
 * Memoized on the item exactly like the header artKey at build time, so the
 * paint path never hashes anything. Callers pass the row/card item they are
 * painting; keyless probes (cache invalidation, loaders) keep using
 * trackArtKey(handle) directly.
 * @param {object} item - Row or card item with a `handle`
 * @returns {string} 't:'-prefixed cache key
 */
function itemArtKey(item) {
    if (typeof item.artKey === 'string') return item.artKey;
    const key = trackArtKey(item.handle);
    if (item.handle) item.artKey = key;
    return key;
}

/**
 * Stable key for group art's `requestedArt`/artPathCache entries ('g:' prefixed).
 * @param {string} artKey - Group art-cache key, i.e. getAlbumArtCacheKey()
 * @returns {string} Cache key
 */
function groupArtKey(artKey) {
    return 'g:' + artKey;
}

/**
 * Stable key for a metadataCache entry. Must include the subsong index: cue-sheet
 * entries share a Path but are different tracks.
 * @param {FbMetadbHandle} handle - Track handle
 * @returns {string} Cache key
 */
function metadataCacheKey(handle) {
    return handle.Path + '#' + handle.SubSong;
}

/**
 * Crops an image to a square from the center and resizes it.
 * @param {GdiBitmap} img - Source image
 * @param {number} size - Target square size
 * @returns {GdiBitmap|null} Cropped and resized image
 */
function cropResize(img, size) {
    if (!img) return null;
    const minDim = Math.min(img.Width, img.Height);
    const sx = Math.floor((img.Width - minDim) / 2);
    const sy = Math.floor((img.Height - minDim) / 2);
    return img.Clone(sx, sy, minDim, minDim).Resize(size, size, 2);
}

/**
 * Single source of truth for the playlist switcher overlay geometry.
 *
 * This replaces five hand-rolled copies of the same math that had drifted:
 * on_mouse_wheel used `wh - 150` while the other four used `wh - 200`, so the
 * wheel clamped scrolling to a range 50px taller than the list actually drawn
 * and could push the offset past the last visible row.
 *
 * Row geometry is also unified here. `offset` is a FRACTIONAL ROW index (the
 * animation produces fractional values); every consumer must derive both the
 * pixel position and the hit-test from `switcherRowY()` /
 * `switcherRowIndexAtY()` below, never from its own arithmetic - that
 * inconsistency made clicks land on a different playlist than the one
 * highlighted while the switcher was animating.
 *
 * @returns {{w:number,h:number,x:number,y:number,listH:number,visCount:number,
 *            startY:number,barY:number,rowH:number}} Switcher rect + derived metrics
 */
function getSwitcherRect() {
    const w = Math.min(300, ww - 40);
    const rowH = LAYOUT.SWITCHER_ITEM_H;
    const itemsH = filteredPlaylists.length * rowH;
    const listH = Math.min(Math.max(50, wh - 200), itemsH);
    const h = listH + LAYOUT.SWITCHER_SEARCH_H + SWITCHER_BOTTOM_BAR_H;
    const x = ww - w - 12;
    const y = headerH + 10;
    const visCount = Math.max(1, Math.floor(listH / rowH));
    return {
        w, h, x, y, listH, visCount, rowH,
        startY: y + LAYOUT.SWITCHER_SEARCH_H,
        barY: y + h - SWITCHER_BOTTOM_BAR_H
    };
}

/**
 * Screen Y of switcher list row `filterIdx` (a FILTERED-list index), accounting
 * for the fractional part of the animated scroll offset.
 *
 * This takes a FILTERED index, NOT a viewport row number: the whole-row part of
 * the scroll offset is folded in here, so this function and
 * switcherRowIndexAtY() are exact inverses of each other. An earlier version
 * took the viewport row number while the inverse returned a filtered index, and
 * the click/drop hit-tests - the only two callers of the inverse - therefore
 * resolved `filterIdx - floor(switcherOffset)` and targeted the wrong playlist
 * by exactly the scrolled distance whenever the list was not at the top.
 *
 * @param {number} filterIdx - filtered-playlist index
 * @param {{startY:number,rowH:number}} r - Result of getSwitcherRect()
 * @returns {number} Top Y of the row
 */
function switcherRowY(filterIdx, r) {
    return Math.floor(r.startY + (filterIdx - switcherOffset) * r.rowH);
}

/**
 * Is row `filterIdx` actually drawn inside the list viewport? The paint loop
 * skips rows that would cross the bottom-bar keep-out, so hit-tests must reject
 * them too - otherwise a click in the few pixels of empty space above the action
 * bar activates a row the user cannot see.
 * @param {number} filterIdx - filtered-playlist index
 * @param {{startY:number,rowH:number,barY:number}} r - Result of getSwitcherRect()
 * @returns {boolean} True when the row is fully drawn
 */
function isSwitcherRowDrawn(filterIdx, r) {
    return switcherRowY(filterIdx, r) + r.rowH <= r.barY - 5;
}

/**
 * True inverse of switcherRowY(): which FILTERED-list row is at screen Y `y`?
 * This is the ONLY correct hit-test for the switcher list.
 *
 * Row tops are `floor(startY + (F - switcherOffset) * rowH)`, and because rowH
 * is a whole number of pixels consecutive tops differ by exactly rowH. So the
 * inverse is "row 0's top, plus whole rows" - derived from switcherRowY()
 * itself, which is what guarantees the two cannot disagree.
 *
 * The previous version instead added `switcherOffset` to a viewport-relative
 * row number. That folds the fractional pixel remainder into whole rows and
 * drops the whole-row part entirely, so it returned a *viewport* row, not a
 * filtered index: the click and drop hit-tests - the only two callers - targeted
 * `filterIdx - floor(switcherOffset)`, i.e. the wrong playlist by exactly the
 * scrolled distance, which is zero only while the list sat at the top.
 *
 * @param {number} y - Screen Y
 * @param {{startY:number,rowH:number,barY:number}} r - Result of getSwitcherRect()
 * @returns {number} Filtered index, or -1 when no drawn row is at `y`
 */
function switcherRowIndexAtY(y, r) {
    const filterIdx = Math.floor((y - switcherRowY(0, r)) / r.rowH);
    if (filterIdx < 0 || filterIdx >= filteredPlaylists.length) return -1;
    return isSwitcherRowDrawn(filterIdx, r) ? filterIdx : -1;
}

/**
 * Right-edge X of the playlist-name text column, and the left edge of the
 * trailing icon cluster (count / delete / edit / auto-playlist / lock).
 * Shared by the paint, hover and click paths so the hit zones cannot drift
 * from what is drawn.
 * @param {{w:number,visCount:number,x:number}} r - Result of getSwitcherRect()
 * @returns {{scrollReserved:number,countX:number,deleteX:number,editX:number,
 *            autoPlIconX:number,lockIconX:number,textLeft:number,textW:number}}
 */
function getSwitcherRowIcons(r) {
    const iconW = 20, countW = 45, deleteW = 28, editW = 20;
    const scrollReserved = filteredPlaylists.length > r.visCount
        ? LAYOUT.SWITCHER_SCROLL_W + 20 : 15;
    const countX = r.x + r.w - scrollReserved - countW;
    const deleteX = countX - deleteW;
    const editX = deleteX - editW;
    const autoPlIconX = editX - iconW;
    // The lock glyph only occupies a slot on LOCKED rows, so the name column is
    // 20px wider for unlocked ones. Both variants are returned and the caller
    // picks per row - reserving the slot unconditionally (as an earlier version
    // did) truncated every playlist name ~20px too early.
    const lockIconX = autoPlIconX - iconW;
    const textLeft = r.x + 10;
    return {
        scrollReserved, countX, deleteX, editX, autoPlIconX, lockIconX, textLeft,
        textW: autoPlIconX - textLeft - 5,        // unlocked row
        textWLocked: lockIconX - textLeft - 5     // locked row
    };
}

/**
 * Geometry of the switcher scrollbar thumb - the single source of truth shared
 * by the paint path, the drag handler and the drag hit zone.
 *
 * These were three hand-rolled copies of the same math and had drifted: the drag
 * handler used a 15px minimum thumb against the painted 30px, and measured from
 * the OVERLAY top instead of the LIST top (30px lower, the search box's height),
 * so dragging the thumb scrolled to a different offset than the thumb's drawn
 * position implied.
 *
 * @param {{listH:number,startY:number,visCount:number}} r - Result of getSwitcherRect()
 * @param {boolean} active - true while the bar is hovered or dragged (wide bar)
 * @returns {{visible:boolean,y:number,h:number,w:number,trackTop:number,trackH:number}}
 */
function getSwitcherScrollThumb(r, active) {
    const len = Math.max(1, filteredPlaylists.length);
    const visible = filteredPlaylists.length > r.visCount;
    const h = Math.max(30, (r.visCount / len) * r.listH);
    const trackTop = r.startY;
    const trackH = Math.max(0, r.listH - h);
    const y = Math.floor(trackTop + (switcherOffset / Math.max(1, len - r.visCount)) * trackH);
    return {
        visible, y, h, trackTop, trackH,
        w: active ? LAYOUT.SWITCHER_SCROLL_W : LAYOUT.MAIN_SCROLL_THIN_W
    };
}

/**
 * Keeps switcherOffset and switcherScrollTarget inside the scrollable range.
 * The filtered list can shrink under a scrolled view - backspacing the switcher
 * search box reset switcherOffset but not the target, VK_ESCAPE reset neither,
 * and on_playlist_switch clamped only the offset - which left the list scrolled
 * past its end: nothing was drawn and every click resolved to no row at all.
 * Called from updateFilteredPlaylists(), the single point where the filtered
 * list is rebuilt.
 */
function clampSwitcherScroll() {
    const r = getSwitcherRect();
    const maxS = Math.max(0, filteredPlaylists.length - r.visCount);
    switcherScrollTarget = Math.max(0, Math.min(maxS, switcherScrollTarget));
    switcherOffset = Math.max(0, Math.min(maxS, switcherOffset));
}

/**
 * Coalesces album-art load completions into a single repaint per frame so
 * bursts of async loads don't each trigger a full-window Repaint() (which
 * caused visible flicker and momentary wrong-art on neighboring grid tiles).
 */
let artRepaintTimer = null;
function scheduleArtRepaint() {
    if (artRepaintTimer) window.ClearTimeout(artRepaintTimer);
    artRepaintTimer = window.SetTimeout(() => {
        artRepaintTimer = null;
        // Art completions only affect the scrollable list viewport, so repaint
        // just that region instead of the full window (cheaper, avoids redrawing
        // the static header/switcher every frame).
        repaintList();
        // Row Layout v15.4: lift the processing bar once art has settled (6.5)
        if (g_processing.active && !isUpdating && requestedArt.size === 0) clearProcessing();
    }, TIMING.PHYSICS_INTERVAL);
}

/**
 * Reads an entry from trackArtCache while bumping it to the most-recently-used
 * position. Because eviction removes the front (oldest) Map entry, touching on
 * read keeps on-screen tiles alive during a load storm instead of evicting a
 * visible tile that simply hasn't re-loaded yet.
 * @param {FbMetadbHandle} handle - Track handle
 * @param {object} [item] - Row/card item being painted; when given, the cache
 *     key is memoized on it (itemArtKey) instead of being recomputed per call
 * @returns {GdiBitmap|undefined}
 */
function getTrackArt(handle, item) {
    const key = item ? itemArtKey(item) : trackArtKey(handle);
    if (trackArtCache.has(key)) {
        const v = trackArtCache.get(key);
        // LRU touch ONLY while an art-load storm is in flight (that is the
        // scenario the touch was added for: keep on-screen tiles alive while
        // newer entries stream in). Outside a storm the delete+set pair ran on
        // every visible row on every frame - pure Map churn on the paint path.
        if (requestedArt.size > 0) {
            trackArtCache.delete(key);
            trackArtCache.set(key, v);
        }
        return v;
    }
    return undefined;
}

/**
 * Accent color for a row, derived from its own cached thumbnail.
 *
 * Deliberately NOT gated on g_artLoadEnabled and NOT derived from
 * extractedAccentColor: the selection repaint that precedes playback would then
 * paint a null/stale accent, which is the blue flash. Memoized on the bitmap
 * object so an art swap or Refresh Album Art re-derives the color, and so the
 * K-means pass never runs twice for the same thumbnail.
 * @param {FbMetadbHandle} handle - Row handle
 * @param {object} item - Row item, used as the memo carrier
 * @returns {?number} ARGB color, or null when unavailable
 */
function getRowAccentColor(handle, item) {
    const art = getTrackArt(handle, item);
    if (!art) return null;
    if (item.accentArt !== art) {
        item.accentColor = null;
        try {
            const scheme = JSON.parse(art.GetColourSchemeJSONV2(1, 0.1));
            item.accentColor = (scheme && scheme.length > 0) ? scheme[0].col : null;
        } catch (e) {
            item.accentColor = null;
        }
        item.accentArt = art;
    }
    if (item.accentColor !== null) lastArtAccent = item.accentColor;
    return item.accentColor;
}

/**
 * The accent a row should render with: its own artwork accent when available,
 * otherwise the shared playing-track accent, otherwise the global one. Every
 * accent-driven drawing path must resolve through this so the fill, the border
 * and the text contrast never disagree.
 * @param {object} item - Row item
 * @returns {number} ARGB color
 */
function resolveRowAccent(item) {
    const rowAccent = getRowAccentColor(item.handle, item);
    if (rowAccent !== null) return rowAccent;
    if (extractedAccentColor !== null) return extractedAccentColor;
    return colors.accent;
}

/**
 * Repaints only the scrollable list viewport (excludes the header/footer),
 * used by per-frame animation timers (scroll, drag line, auto-scroll) so they
 * don't pay to redraw the static header/switcher every frame.
 */
function repaintList() {
    window.RepaintRect(0, headerH, ww, Math.max(0, wh - headerH - footerH));
}

/**
 * Clamps scrollTarget AND the live scrollOffset to the current viewport.
 * on_size() only re-clamps scrollTarget, because it treats an unchanged w/h as
 * "not a resize" - but a header-height change shrinks or grows maxScroll just
 * the same. Without this the physics loop animates through blank space below the
 * last row after the header shrinks (v16.5).
 */
function clampScrollToViewport() {
    const maxScroll = Math.max(0, totalContentHeight - (wh - headerH - footerH));
    scrollTarget = Math.max(0, Math.min(maxScroll, scrollTarget));
    scrollOffset = Math.max(0, Math.min(maxScroll, scrollOffset));
}

/**
 * Releases the bookkeeping for a FAILED album-art request.
 *
 * Every art promise must route its rejection here. Without it a single rejected
 * promise permanently consumes one of the MAX_IN_FLIGHT_ART (4) budget slots
 * AND leaves the key stuck in `requestedArt`, so both gates stay closed for
 * that handle forever; after four rejections album art is dead for the rest of
 * the session with no error surfaced anywhere.
 * @param {*} key - requestedArt key: trackArtKey() for track art, groupArtKey() for group art
 * @param {boolean} counted - true when this request holds an inFlightArtCount slot
 *                           (track art only - group art is not counted against the cap)
 */
function releaseArtRequest(key, counted) {
    requestedArt.delete(key);
    if (counted) inFlightArtCount = Math.max(0, inFlightArtCount - 1);
}

/**
 * Handles a cached thumbnail that could not be read back.
 *
 * The file is dropped from the disk index and deleted, and the item is NOT
 * marked as "no art": a transient read failure must not blacklist it for the
 * rest of the session, foobar2000 may still have the cover. The repaint makes
 * the next request go to foobar2000 instead of retrying the dead file.
 * @param {string} artKey - Disk cache key of the thumbnail
 * @param {string} diskPath - Path of the unreadable file
 * @param {string} reqKey - requestedArt key to release
 * @param {boolean} counted - true when the request holds an inFlightArtCount slot
 */
function onDiskArtReadFailed(artKey, diskPath, reqKey, counted) {
    if (artOnDisk.delete(artKey)) scheduleSaveArtOnDisk();
    try { utils.RemovePath(diskPath); } catch (e) {}
    releaseArtRequest(reqKey, counted);
    scheduleArtRepaint();
}

/**
 * Unified track-album-art loader.
 * Resolution order: in-memory cache → high-res disk cache → foobar2000 async.
 * When fetched from foobar, the art is center-cropped, saved to the disk cache
 * (unified size), and stored in the in-memory cache. Art swaps are detected
 * via res.path so a changed image refreshes the disk entry.
 * @param {FbMetadbHandle} handle - Track handle
 */
function ensureTrackArt(handle) {
    if (!handle || !g_artLoadEnabled) return;
    const reqKey = trackArtKey(handle);
    const cached = trackArtCache.get(reqKey);
    if (cached) {
        trackArtCache.delete(reqKey);
        trackArtCache.set(reqKey, cached);
        return;
    }
    if (requestedArt.has(reqKey) || Math.abs(scrollVelocity) >= 100) return;
    if (inFlightArtCount >= MAX_IN_FLIGHT_ART) return;
    // A track that was already probed and came back without art is never
    // probed again: without this verdict the paint path re-requests it on every
    // repaint, which is what made art-less lists peg the panel.
    if (trackArtMissing.has(reqKey)) return;
    requestedArt.add(reqKey);

    const artKey = handle ? getTrackArtCacheKey(handle) : null;
    const diskPath = artKey ? getArtCachePath(artKey) : null;

    const finalize = (img, sourcePath, fromDisk) => {
        if (!img) {
            markArtMissing(trackArtMissing, reqKey);
            releaseArtRequest(reqKey, true);
            scheduleArtRepaint();
            return;
        }
        if (img.Width < LOW_RES_ART_THRESHOLD && !lowResArtRetried.has(reqKey)) {
            lowResArtRetried.add(reqKey);
            if (fromDisk && diskPath && artOnDisk.has(artKey)) {
                try { utils.RemovePath(diskPath); } catch (e) {}
                artOnDisk.delete(artKey);
            }
            utils.GetAlbumArtAsyncV2(window.ID, handle, AlbumArtId.front, false).then(res => {
                if (res && res.image) finalize(res.image, res.path, false);
                else { markArtMissing(trackArtMissing, reqKey); releaseArtRequest(reqKey, true); scheduleArtRepaint(); }
            }, () => { markArtMissing(trackArtMissing, reqKey); releaseArtRequest(reqKey, true); scheduleArtRepaint(); });
            return;
        }
        if (diskPath && !fromDisk && artPathCache.get(reqKey) !== sourcePath) {
            const thumb = cropResize(img, Math.min(CACHE_THUMB_SIZE, img.Width));
            if (thumb) {
                try {
                    thumb.SaveAs(diskPath, "image/jpeg");
                    artOnDisk.add(artKey);
                } catch (e) { /* unwritable cache dir - keep serving from memory */ }
            }
            // Debounced, NOT saveArtOnDisk(): this is the hot scroll path and
            // artOnDisk holds up to CACHE.MAX_ART_ON_DISK (10k) keys, so the
            // blocking variant serialized+wrote a large JSON file per art load.
            scheduleSaveArtOnDisk();
            artPathCache.set(reqKey, sourcePath);
        }
        const cropped = cropResize(img, Math.min(CACHE_THUMB_SIZE, img.Width));
        const isNew = !trackArtCache.has(reqKey) || (!fromDisk && artPathCache.get(reqKey) !== sourcePath);
        if (isNew) {
            if (trackArtCache.has(reqKey)) trackArtCache.delete(reqKey);
            if (trackArtCache.size >= getArtCacheCap()) {
                const oldest = trackArtCache.keys().next().value;
                trackArtCache.delete(oldest);
            }
            trackArtCache.set(reqKey, cropped);
            scheduleArtRepaint();
        }
        releaseArtRequest(reqKey, true);
    };

    // `artOnDisk` is the single source of truth for "is this thumbnail on disk".
    // The index is loaded from art_on_disk.json at startup (see loadArtOnDisk),
    // so no filesystem probe is needed here. The previous
    // `|| utils.FileExists(diskPath)` fallback defeated pruneArtOnDisk(): a
    // pruned key was re-added on its very next access, so the cap never held and
    // the index churned - a blocking stat per art request on the scroll path.
    if (diskPath && artOnDisk.has(artKey)) {
        inFlightArtCount++;
        scheduleSaveArtOnDisk();
        gdi.LoadImageAsyncV2(window.ID, diskPath).then(img => {
            if (img) finalize(img, diskPath, true);
            else { onDiskArtReadFailed(artKey, diskPath, reqKey, true); }
        }, () => { onDiskArtReadFailed(artKey, diskPath, reqKey, true); });
        return;
    }

    inFlightArtCount++;
    utils.GetAlbumArtAsyncV2(window.ID, handle, AlbumArtId.front, false).then(res => {
        if (res && res.image) {
            finalize(res.image, res.path, false);
        } else {
            markArtMissing(trackArtMissing, reqKey);
            releaseArtRequest(reqKey, true);
            scheduleArtRepaint();
        }
    }, () => { markArtMissing(trackArtMissing, reqKey); releaseArtRequest(reqKey, true); scheduleArtRepaint(); });
}

/**
 * Requests album art only for collapsed grid tiles currently within (or just
 * outside) the visible window. Used to lazily populate art as the user scrolls,
 * replacing the old behavior of eagerly loading every tile in the playlist
 * (which caused async-queue saturation, flicker, and UI lag on large lists).
 * No-op for tiles already cached or already requested (see ensureTrackArt).
 */
function loadVisibleGridArt() {
    if (!gridMode || rowItems.length === 0 || !g_artLoadEnabled) return;
    const margin = tileH;
    const top = scrollOffset - margin;
    const bottom = scrollOffset + (wh - headerH - footerH) + margin;
    for (let c = 0; c < rowItems.length; c++) {
        const card = rowItems[c];
        if (card.type === 'groupcard' && card.collapsed && card.handle) {
            if (card.y + tileH >= top && card.y <= bottom) {
                ensureTrackArt(card.handle);
            }
        }
    }
}

/**
 * Forces a clean re-fetch of album art for every row currently in (or near) the
 * visible window. Used by the "Refresh Album Art" command as a manual safety
 * valve when a tile is stuck on a low-resolution/stale image. Clears the
 * in-memory and disk caches for those handles (and resets the low-res retry
 * guard) so the next ensureTrackArt pass pulls a fresh, full-resolution cover.
 * Performance-neutral: only touches visible rows, not the whole playlist.
 */
function refreshVisibleArt() {
    if (rowItems.length === 0) return;
    const margin = tileH;
    const top = scrollOffset - margin;
    const bottom = scrollOffset + (wh - headerH - footerH) + margin;
    const visibleHandles = new Set();
    for (let c = 0; c < rowItems.length; c++) {
        const item = rowItems[c];
        const itemBottom = item.y + (item.h || tileH);
        if (itemBottom < top || item.y > bottom) continue;
        if (item.handle) visibleHandles.add(item.handle);
        if (item.tracks) {
            for (let t = 0; t < item.tracks.length; t++) {
                if (item.tracks[t] && item.tracks[t].handle) visibleHandles.add(item.tracks[t].handle);
            }
        }
    }
    let refreshed = 0;
    visibleHandles.forEach(handle => {
        const ak = getTrackArtCacheKey(handle);
        const key = trackArtKey(handle);
        if (artOnDisk.has(ak)) {
            const dp = getArtCachePath(ak);
            try { utils.RemovePath(dp); } catch (e) {}
            artOnDisk.delete(ak);
        }
        trackArtCache.delete(key);
        artPathCache.delete(key);
        requestedArt.delete(key);
        lowResArtRetried.delete(key);
        // Drop the "no art" verdict so a cover added after the first probe is
        // picked up by this manual refresh.
        trackArtMissing.delete(key);
        ensureTrackArt(handle);
        refreshed++;
    });
    // Group headers are refreshed through the same command, so their verdict
    // must go too - otherwise an art-less album stays blank.
    groupArtMissing.clear();
    showStatusMessage(refreshed > 0
        ? `Album art refreshed (${refreshed} item${refreshed === 1 ? '' : 's'})`
        : 'Album art refreshed');
}

/**
 * Draws an image centered and cropped to fill a specific area.
 */
function drawCoverImage(gr, img, x, y, w, h, alpha = 255) {
    if (!img || !w || !h) return;
    const srcW = img.Width;
    const srcH = img.Height;
    const scale = Math.max(w / srcW, h / srcH);
    const drawW = w / scale;
    const drawH = h / scale;
    const srcX = (srcW - drawW) / 2;
    const srcY = (srcH - drawH) / 2;
    gr.DrawImage(img, x, y, w, h, srcX, srcY, drawW, drawH, 0, alpha);
}

/**
 * Performance-optimized seamless background renderer.
 * Caches scaling math to prevent per-row CPU spikes.
 */
function drawSeamlessCoverImage(gr, img, destX, destY, destW, destH, totalW, totalH, offsetInsideY, alpha = 255) {
    if (!img || !totalW || !totalH) return;

    let m = groupBlurMetrics.get(img);
    if (!m || m.totalW !== totalW || m.totalH !== totalH) {
        const scale = Math.max(totalW / img.Width, totalH / img.Height);
        m = {
            scale: scale,
            srcW: totalW / scale,
            srcH: totalH / scale,
            sx: (img.Width - (totalW / scale)) / 2,
            sy: (img.Height - (totalH / scale)) / 2,
            totalW: totalW,
            totalH: totalH
        };
        groupBlurMetrics.set(img, m);

        // Cap metrics cache
        if (groupBlurMetrics.size > CACHE.MAX_GROUP_BLUR_METRICS) {
            const firstKey = groupBlurMetrics.keys().next().value;
            groupBlurMetrics.delete(firstKey);
        }
    }

    const sliceSy = m.sy + (offsetInsideY / m.scale);
    const sliceSh = destH / m.scale;
    gr.DrawImage(img, destX, destY, destW, destH, m.sx, sliceSy, m.srcW, sliceSh, 0, alpha);
}

// ========================
// PLAYLIST SETTINGS
// ========================

/**
 * Saves a UI setting for the currently active playlist.
 * Ensures per-playlist settings are persisted and restored on switch.
 * @param {string} key - Setting key
 * @param {*} val - Setting value
 */
function updatePlaylistSetting(key, val) {
    if (!selectedPlaylistGUID) return;
    if (!playlistSettings[selectedPlaylistGUID]) playlistSettings[selectedPlaylistGUID] = {};
    playlistSettings[selectedPlaylistGUID][key] = val;
    window.SetProperty(PROP.INTERNAL_PLAY_SETTINGS, JSON.stringify(playlistSettings));
}

/**
 * Returns true if the playlist identified by `guid` is currently locked.
 * @param {string} guid - Playlist GUID
 * @returns {boolean}
 */
function isPlaylistLocked(guid) {
    return !!guid && lockedPlaylists.has(guid);
}

/**
 * Returns true if the panel's currently tracked playlist is locked. Used to
 * reject external playlist-content replacements so a locked playlist keeps its
 * contents.
 * @returns {boolean}
 */
function isTrackedPlaylistLocked() {
    return isPlaylistLocked(selectedPlaylistGUID);
}

/**
 * Guards an editing operation against the playlist lock. When the target
 * playlist is locked, shows a status message and returns false so the caller
 * can early-exit. When unlocked, returns true.
 * @param {string} guid - Target playlist GUID
 * @param {string} actionName - Human-readable action for the status message
 * @returns {boolean} True if the operation may proceed
 */
function ensurePlaylistUnlocked(guid, actionName) {
    if (isPlaylistLocked(guid)) {
        showStatusMessage('Playlist is locked — ' + (actionName || 'edit') + ' disabled');
        return false;
    }
    return true;
}

/**
 * Guards an operation against writing to an auto playlist. Auto playlists are
 * read-only in foobar2000: inserting into one is rejected by the host, so the
 * panel must refuse the write and say so instead of reporting success.
 * @param {number} playlistIdx - Target playlist index (-1 = unknown)
 * @param {string} actionName - Human-readable action for the status message
 * @returns {boolean} True if the operation may proceed
 */
function ensurePlaylistWritable(playlistIdx, actionName) {
    if (playlistIdx !== -1 && plman.IsAutoPlaylist(playlistIdx)) {
        showStatusMessage('Auto playlist is read-only — ' + (actionName || 'edit') + ' disabled');
        return false;
    }
    return true;
}

/**
 * Index of the playlist the panel is currently showing, or -1 when it cannot
 * be resolved. Used by the auto-playlist guard.
 * @returns {number} Playlist index or -1
 */
function currentPlaylistIndex() {
    if (!selectedPlaylistGUID) return -1;
    return plman.FindByGUID(selectedPlaylistGUID);
}

/**
 * Auto-playlist check for the playlist the panel is showing. Falls back to the
 * cached flag when the playlist index cannot be resolved.
 * @param {string} actionName - Human-readable action for the status message
 * @returns {boolean} True if the operation may proceed
 */
function ensureCurrentPlaylistWritable(actionName) {
    const idx = currentPlaylistIndex();
    if (idx === -1) {
        if (!isCurrentAutoPl) return true;
        showStatusMessage('Auto playlist is read-only — ' + (actionName || 'edit') + ' disabled');
        return false;
    }
    return ensurePlaylistWritable(idx, actionName);
}

// ========================
// COLOR MANAGEMENT
// ========================

/**
 * Updates the colors object based on current theme (dark/light) and user customizations.
 * Applies manual overrides for accent, rating, love, selection, and playing highlight colors.
 */
function updateColors() {
    if (isDark) {
        colors = {
            bg: RGB(24, 24, 24),
            txt: RGB(220, 220, 220),
            txtDim: RGB(120, 120, 120),
            sel: RGB(50, 50, 50),
            btn: RGB(35, 35, 35),
            btnHover: RGB(0, 100, 200),
            border: RGB(60, 60, 60),
            scroll: RGB(80, 80, 80),
            scrollHover: RGB(100, 150, 255),
            accent: RGB(100, 150, 255),
            groupSub: RGB(160, 160, 160),
            love: RGB(255, 0, 0),
            rating: RGB(255, 200, 0),
            searchBg: RGB(12, 12, 12),
            tiles_border: RGB(80, 80, 80)
        };
    } else {
        colors = {
            bg: RGB(255, 255, 255),
            txt: RGB(30, 30, 30),
            txtDim: RGB(140, 140, 140),
            sel: RGB(230, 235, 255),
            btn: RGB(245, 245, 245),
            btnHover: RGB(0, 120, 215),
            border: RGB(200, 200, 200),
            scroll: RGB(180, 180, 180),
            scrollHover: RGB(0, 120, 215),
            accent: RGB(0, 120, 215),
            groupSub: RGB(100, 100, 100),
            love: RGB(185, 30, 30),
            rating: RGB(255, 170, 0),
            searchBg: RGB(242, 242, 242)
        };
    }

    // Apply user color overrides
    applyColorOverride(PROP.COLOR_ACCENT, 'accent');
    applyColorOverride(PROP.COLOR_RATING, 'rating');
    applyColorOverride(PROP.COLOR_GROUP_SUB, 'groupSub');
    applyColorOverride(PROP.COLOR_LOVE, 'love');

    // When the user has not set a custom Accent Color, fall back to the
    // currently-playing track's album-art accent (if available), otherwise keep
    // the default blue defined above.
    const userAccent = window.GetProperty(PROP.COLOR_ACCENT);
    if (userAccent === null || userAccent === undefined) {
        // Sticky: hold the last artwork-derived accent instead of reverting to the
        // default blue, so a cold or art-less row never flashes blue. lastArtAccent
        // is deliberately NOT cleared on playback stop.
        const artAccent = extractedAccentColor !== null ? extractedAccentColor : lastArtAccent;
        if (artAccent !== null) colors.accent = artAccent;
    }

    // Active scrollbar follows the (playing-track / user) accent instead of a fixed blue
    colors.scrollHover = colors.accent;

    const selColor = window.GetProperty(PROP.COLOR_SELECTION, -1);
    if (selColor !== -1) colors.sel = selColor;

    const playColor = window.GetProperty(PROP.COLOR_PLAYING, -1);
    if (playColor !== -1) {
        colors.playingHighlight = playColor;
    } else {
        colors.playingHighlight = colors.accent;
    }

    // Grid tile background (configurable; defaults to an elevated shade so tiles "pop")
    colors.gridTileBg = (gridTileBg !== -1) ? gridTileBg
        : (isDark ? RGB(34, 34, 34) : RGB(252, 252, 252));

    // Stars and hearts are rasterised per color, so a color change has to drop
    // them or the rows keep the previous theme's glyphs. On the very first call
    // (startup, before updateLayout has built the star strings) there is nothing
    // to rebuild yet - updateLayout warms the cache right after it builds them.
    disposeGlyphCache();
    if (starGlyph && starFilledStr.length > 0) buildGlyphCache(rowH);
}
function getLuminance(color) {
    const r = (color >>> 16) & 0xFF;
    const g = (color >>> 8) & 0xFF;
    const b = color & 0xFF;
    var toLin = function (c) {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function pickBrightAccentFromScheme(scheme) {
    if (!scheme || scheme.length === 0) return null;
    let best = null, bestScore = -1;
    for (const entry of scheme) {
        const col = entry && entry.col;
        if (col === undefined || col === null) continue;
        const luma = getLuminance(col);
        if (luma < 0.20 || luma > 0.85) continue;
        const r = (col >>> 16) & 0xFF, g = (col >>> 8) & 0xFF, b = col & 0xFF;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const sat = max === 0 ? 0 : (max - min) / max;
        if (sat < 0.25) continue;
        const freq = entry.freq || 0;
        const score = sat * freq * luma;
        if (score > bestScore) { bestScore = score; best = col; }
    }
    if (best !== null) return best;
    for (const entry of scheme) {
        const col = entry && entry.col;
        if (col !== undefined && col !== null) return col;
    }
    return null;
}


/**
 * Applies a saved color override if it exists.
 * @param {string} propKey - Property key
 * @param {string} colorKey - Key in the colors object
 */
function applyColorOverride(propKey, colorKey) {
    const c = window.GetProperty(propKey);
    if (c !== null && c !== undefined) colors[colorKey] = c;
}

// ========================
// LAYOUT ENGINE
// ========================

/**
 * Resolves the top header geometry (v16.5). Single writer of headerH, btnH and
 * searchBarH - every other code path only reads them.
 *
 * headerHeightMode: 0 = Full, 1 = Compact, 2 = Small, 3 = Custom. There is no
 * live link to Compact Mode; the Compact Mode toggle selects Compact (or Full
 * when switched off) as a one-time sync, and the user can override it afterwards
 * with Small or Custom. The default branch only catches an unset / hand-edited
 * property value and mirrors Compact Mode.
 * @returns {void}
 */
function applyHeaderHeight() {
    switch (headerHeightMode) {
        case 0:     // Full
            headerH = LAYOUT.HEADER_H_FULL;
            break;
        case 1:     // Compact
            headerH = LAYOUT.HEADER_H_COMPACT;
            break;
        case 2:     // Small
            headerH = LAYOUT.HEADER_H_SMALL;
            break;
        case 3:     // Custom - re-clamped here so a hand-edited property is safe
            headerH = Math.max(LAYOUT.HEADER_H_MIN,
                Math.min(LAYOUT.HEADER_H_MAX, parseInt(headerHeightPx) || LAYOUT.HEADER_H_SMALL));
            break;
        default:    // unset / stale value - mirror Compact Mode
            headerH = compactMode ? LAYOUT.HEADER_H_COMPACT : LAYOUT.HEADER_H_FULL;
            break;
    }
    // The children are upper-bounded, not fixed: a 28px pill inside a 24px
    // header would draw a negative searchBarTop and bleed over row 1. The -4
    // leaves the 1px bottom border its own strip. At headerH 45 (Full, the
    // default) both resolve to their pre-16.5 values, so an install that never
    // opens the menu renders pixel-identically.
    searchBarH = Math.max(18, Math.min(LAYOUT.SEARCH_BAR_H, headerH - 4));
    // Keeps the compactMode term so Compact Mode keeps its smaller buttons
    // whatever the header height; a band of HEADER_H_COMPACT or less takes the
    // same slim height so "Height: Compact" matches Compact Mode. The headerH
    // term only bites on a slimmer band still.
    const btnCap = (compactMode || headerH <= LAYOUT.HEADER_H_COMPACT)
        ? LAYOUT.HEADER_BTN_H_COMPACT : LAYOUT.HEADER_BTN_H;
    btnH = Math.max(16, Math.min(btnCap, headerH - 4));
}

/**
 * Rect of the search pill, in panel coordinates. Shared by the paint path and
 * all three header hit-testers so they can never disagree about where the pill
 * is (v16.5).
 * @returns {{x: number, y: number, w: number, h: number}}
 */
function getSearchBarRect() {
    return {
        x: searchBarX,
        y: Math.floor((headerH - searchBarH) / 2),
        w: LAYOUT.SEARCH_BAR_W,
        h: searchBarH
    };
}

/**
 * Built-in default font strings. They react to Compact Mode only; a font the
 * user picked in the Fonts menu is applied verbatim (getFontString's contract).
 * @returns {string} 'Name|Size|Style'
 */
function defaultMainFontString() {
    return 'Segoe UI|' + (compactMode ? '12' : '14') + '|0';
}

/** @returns {string} Built-in default Header font string */
function defaultHeaderFontString() {
    return 'Segoe UI|' + (compactMode ? '12' : '14') + '|0';
}

/**
 * Shrinks a requested header font size to what the resolved band can actually
 * show (v16.5). Without this the "Height: Small" band shrinks while its title,
 * search text and button glyphs stay at the full-size font - the header then
 * looks cramped instead of scaled, which is why Small read as broken next to
 * Compact Mode.
 *
 * A band of HEADER_H_COMPACT (30px) or less never renders the full-size font:
 * the Compact band caps at the size Compact Mode uses, so "Height: Compact"
 * reads like Compact Mode instead of the full-size font squeezed into 30px
 * (an oversized user font used to keep its overflow there). Below that the
 * budget is the tighter of the band and the search pill (the pill is the most
 * constrained element), minus 5px of padding, divided by a ~1.35em UI-font
 * line box. A user font SMALLER than the budget is never enlarged; the floor
 * of 1 only rejects a nonsensical size.
 * @param {number} requested - Size in px from the font string
 * @returns {number} Size in px that fits the current header height
 */
function fitHeaderFontSize(requested) {
    if (headerH > LAYOUT.HEADER_H_COMPACT) return requested;
    const size = Math.min(requested, LAYOUT.HEADER_FONT_COMPACT);
    if (headerH >= LAYOUT.HEADER_H_COMPACT) return size;
    const budget = Math.min(headerH, searchBarH) - 5;
    return Math.max(1, Math.min(size, Math.floor(budget / 1.35)));
}

/**
 * (Re)builds the header-only fonts from the resolved header height. Must run
 * AFTER applyHeaderHeight(), which sets headerH / searchBarH.
 *
 * Split out of updateLayout() because a Height change can arrive without a
 * full layout pass (setHeaderHeightMode); the header fonts have to follow the
 * band either way.
 * @returns {void}
 */
function refreshHeaderFonts() {
    const build = (fontStr, defSize) => {
        const parts = fontStr.split('|');
        const name = parts[0] || 'Segoe UI';
        const size = fitHeaderFontSize(parseInt(parts[1]) || defSize);
        const style = parseInt(parts[2]) || 0;
        // parseFontFromString guards gdi.Font; its fallback keeps the fitted
        // size so a bad family name cannot resurrect an oversized glyph.
        return parseFontFromString(name + '|' + size + '|' + style,
            () => gdi.Font('Segoe UI', size));
    };
    fontHeaderText = build(getFontString(PROP.FONT_HEADER, defaultHeaderFontString()), 12);
    fontHeaderBtn = build(getFontString(PROP.FONT_MAIN, defaultMainFontString()), 12);
    // Fluent icons are opt-in (Header Style > Icons): leaving fontFluentBtn null
    // is what makes on_paint() fall back to the text-symbol glyph set.
    fontFluentBtn = null;
    if (headerBtnIconFont !== 1) return;
    try {
        const mp = getFontString(PROP.FONT_MAIN, defaultMainFontString()).split('|');
        const fluentSize = Math.max(10, Math.min(12, parseInt(mp[1]) || 12));
        fontFluentBtn = gdi.Font('Segoe Fluent Icons', fluentSize);
    } catch (e) {
        fontFluentBtn = null;
    }
}

/**
 * Core layout engine. Updates metrics, regenerates GDI font objects,
 * recalculates star widths, and triggers a full row rebuild.
 */
function updateLayout() {
    updateColors();

    rowH = baseRowHeight();
    // Must stay ahead of the font blocks: on_size() at the end of this function
    // is the only place the header buttons get positioned, it reads
    // headerH / btnH, and refreshHeaderFonts() sizes off headerH / searchBarH.
    applyHeaderHeight();
    refreshHeaderFonts();
    footerH = 0;

    // Clear switcher text cache since fonts may have changed
    switcherTextCache.clear();

    // Font initialization - use dynamic FontPicker strings with defaults
    // NOTE: window.DrawMode = 1 (D2D) is set at script start for emoji rendering
    const defaultMain = defaultMainFontString();
    const defaultIndex = 'Segoe UI|' + (compactMode ? '12' : '14') + '|0';
    const defaultHeader = defaultHeaderFontString();
    const defaultSmall = 'Segoe UI|' + (compactMode ? '11' : '12') + '|0';

    fontMain = parseFontFromString(getFontString(PROP.FONT_MAIN, defaultMain));
    fontIndex = parseFontFromString(getFontString(PROP.FONT_INDEX, defaultIndex));
    const idxBaseStr = getFontString(PROP.FONT_INDEX, defaultIndex);
    const idxParts = idxBaseStr.split('|');
    const idxGridSize = (parseInt(idxParts[1]) || 12); // slightly larger index font inside grid expanded cards
    fontIndexGrid = gdi.Font(idxParts[0] || 'Segoe UI', idxGridSize, parseInt(idxParts[2]) || 0);
    fontHeader = parseFontFromString(getFontString(PROP.FONT_HEADER, defaultHeader));
    fontSmall = parseFontFromString(getFontString(PROP.FONT_SMALL, defaultSmall));
    // Row Layout (v15.4): third line font derived from Small (spec 4.2)
    const rp3 = getFontString(PROP.FONT_SMALL, defaultSmall).split('|');
    fontRowL3 = gdi.Font(rp3[0] || 'Segoe UI', Math.max(9, (parseInt(rp3[1]) || 12) - 1), parseInt(rp3[2]) || 0);

    // Icon set for the header buttons, the rating stars and the love heart:
    // Fluent needs its font installed, text symbols fall back to the UI font.
    // Fluent glyphs are drawn larger inside the em than the Segoe UI Symbol text
    // glyphs they replace - MDL2 needed the two-point-smaller sizes below to
    // match them - so the sets cannot share a point size.
    if (iconSetFluent) fontRating = gdi.Font('Segoe Fluent Icons', compactMode ? 9 : 11);
    else fontRating = gdi.Font('Segoe UI', compactMode ? 12 : 14);

    // Larger font for the Single Line group header layout. Built from the
    // user's Header font so it inherits the chosen family/style but renders
    // noticeably bigger than the standard header text.
    const hpLarge = getFontString(PROP.FONT_HEADER, defaultHeader).split('|');
    const hLargeSize = parseInt(hpLarge[1]) || (compactMode ? 12 : 14);
    fontHeaderLarge = gdi.Font(hpLarge[0] || 'Segoe UI',
        Math.max(12, Math.round(hLargeSize * 1.7)), parseInt(hpLarge[2]) || 0);

    // Tile-specific fonts that scale down for narrow tiles (e.g. X-Small 110px)
    // so the title/artist/count text stays legible and fits the shorter height.
    // Only shrinks below the 150px base; larger tiles keep their normal size.
    const tileBase = 150;
    const tileScale = tileW < tileBase ? Math.max(0.7, tileW / tileBase) : 1;
    const mp = getFontString(PROP.FONT_MAIN, defaultMain).split('|');
    const sp = getFontString(PROP.FONT_SMALL, defaultSmall).split('|');
    const mSize = parseInt(mp[1]) || (compactMode ? 12 : 14);
    const sSize = parseInt(sp[1]) || (compactMode ? 11 : 12);
    const mStyle = parseInt(mp[2]) || 0;
    const sStyle = parseInt(sp[2]) || 0;
    fontTileTitle = gdi.Font(mp[0] || 'Segoe UI', Math.max(8, Math.round(mSize * tileScale)), mStyle);
    fontTileSub = gdi.Font(sp[0] || 'Segoe UI', Math.max(8, Math.round(sSize * tileScale)), sStyle);
    fontTileCount = gdi.Font('Segoe UI', Math.max(7, Math.round((compactMode ? 8 : 10) * tileScale)), 0);

    // Row Layout (v15.4): compile line TFs/fonts/colors for the ACTIVE mode,
    // grow rowH when custom fonts need more space (capped at ROW_H_MAX), then
    // precompute per-line boxes so the paint path is pure array reads.
    recompileRowLayoutTFs();
    rowLineFonts = compileRowLineFonts();
    if (rowLayout !== ROW_LAYOUT.SINGLE) {
        rowH = Math.max(rowH, Math.min(LAYOUT.ROW_H_MAX, neededRowHeight(rowLineFonts)));
    }
    rowLineBoxes = computeLineBoxes(rowH, rowLineFonts);

    // Measure star icon width and precompute the per-count glyph strings +
    // widths, so the rating column's paint path is a pure array read. Each set
    // has its own filled / empty pair: Fluent PUA glyphs, or the non-PUA
    // symbols that Segoe UI font-links to Segoe UI Symbol.
    starGlyph = iconSetFluent ? '\uE735' : '\u2605';
    starHoleGlyph = iconSetFluent ? '\uE734' : '\u2606';
    heartGlyph = iconSetFluent ? '\uEB52' : '\u2665';
    heartEmptyGlyph = iconSetFluent ? '\uEB51' : '\u2661';
    const tempImg = gdi.CreateImage(1, 1);
    const g = tempImg.GetGraphics();
    totalStarsW = g.CalcTextWidth(starGlyph + starGlyph + starGlyph + starGlyph + starGlyph, fontRating);
    starFilledStr = [];
    starEmptyStr = [];
    starFilledW = [];
    for (let n = 0; n <= 5; n++) {
        starFilledStr[n] = starGlyph.repeat(n);
        starEmptyStr[n] = starHoleGlyph.repeat(5 - n);
        starFilledW[n] = n > 0 ? g.CalcTextWidth(starFilledStr[n], fontRating) : 0;
    }
    heartW = g.CalcTextWidth(heartGlyph, fontRating);
    heartEmptyW = g.CalcTextWidth(heartEmptyGlyph, fontRating);
    tempImg.ReleaseGraphics(g);

    // Rasterise the star and heart glyph strings once, here on the layout thread.
    // Painting used to call GdiDrawText with these strings per visible row (two
    // rating calls plus one heart per row), which created a fresh text layout for
    // PUA glyphs in an icon font on every one of those calls - and the playback
    // timers re-run the whole list at up to 20fps, so a viewport of rows meant
    // thousands of text layouts a second and saturated the UI thread. With the
    // icon set on 'Segoe Fluent Icons' that layout work is the expensive kind, so
    // only that set appeared to hang. Painting now blits a bitmap, and the
    // bitmaps are built from the widths measured just above, so no measurement
    // ever happens on the paint thread either.
    buildGlyphCache();

    rebuildRowItems();
    on_size(ww, wh);
    window.Repaint();
}

/**
 * Prepares the index TitleFormat by protecting the %list_index% placeholder.
 */
function prepareIndexTF() {
    const safeStr = indexTFStr
        .replace(/%list_index%/g, '___IDX___')
        .replace(/%list_total%/g, '___TOT___');
    indexTF = fb.TitleFormat(safeStr);
}
// MUST run before updateLayout(): that calls rebuildRowItems() ->
// getCachedMetadata() -> indexTF.EvalWithMetadb(handle). It only avoided a
// null-deref because filteredTrackIndices is still empty at this point in
// startup, so the batch loop body never ran - an accidental save, not a design.
prepareIndexTF();
syncThemeFromMode();
updateLayout();

// ========================
// QUEUE CACHE
// ========================

/**
 * Refreshes the queue position cache from foobar2000's playback queue.
 */
function refreshQueueCache() {
    queueCache.clear();
    const queueContents = plman.GetPlaybackQueueHandles();
    if (queueContents && queueContents.Count > 0) {
        for (let i = 0; i < queueContents.Count; i++) {
            queueCache.set(queueContents[i].Path, i + 1);
        }
    }
}

/**
 * Returns the queue position for a given handle, or null if not queued.
 * @param {FbMetadbHandle} handle - Track handle
 * @returns {number|null}
 */
function getQueuePosition(handle) {
    return queueCache.get(handle.Path) || null;
}

// ========================
// PLAYLIST SWITCHER FILTER
// ========================

/**
 * Filters playlist manager list for the switcher overlay based on user's search text.
 */
function updateFilteredPlaylists() {
    filteredPlaylists = [];
    if (!showSwitcher) return;
    const filter = switcherFilter.toLowerCase();
    
    // Clear cache when filter changes
    const lastFilter = switcherTextCache.get('_lastFilter');
    if (filter !== lastFilter) {
        switcherTextCache.clear();
        switcherTextCache.set('_lastFilter', filter);
    }
    
    // Use scratch graphics for measuring text widths
    const tempImg = gdi.CreateImage(1, 1);
    const g = tempImg.GetGraphics();
    
    for (let i = 0; i < plman.PlaylistCount; i++) {
        if (plman.GetPlaylistName(i).toLowerCase().indexOf(filter) !== -1) {
            filteredPlaylists.push(i);
            // Cache the text width for this playlist name
            if (!switcherTextCache.has(i)) {
                const nameWidth = g.CalcTextWidth(plman.GetPlaylistName(i), fontSmall);
                switcherTextCache.set(i, nameWidth);
            }
        }
    }
    
    tempImg.ReleaseGraphics(g);

    // The list may have shrunk under a scrolled view (a keystroke that matches
    // fewer playlists, a sort, a delete, an external playlist change), so
    // re-establish the scroll range here - the one place the filtered list is
    // rebuilt. Without this the view could sit past the end: nothing drawn,
    // every click dead, and the next momentum animation snapping it back.
    clampSwitcherScroll();
}

// ========================
// CALLBACK: on_size
// ========================

/**
 * Handles panel resize events. Updates dimensions, positions buttons, clamps scroll.
 * @param {number} w - New panel width
 * @param {number} h - New panel height
 */
function on_size(w, h) {
    // on_size may be invoked without arguments; a bare assignment would leave
    // ww/wh undefined and turn every later geometry computation into NaN.
    w = (typeof w === 'number') ? w : window.Width;
    h = (typeof h === 'number') ? h : window.Height;
    const wasResized = (w !== prevW || h !== prevH);
    ww = w;
    wh = h;
    prevW = w;
    prevH = h;

    // Clamp scroll to valid range
    const maxScroll = Math.max(0, totalContentHeight - (wh - headerH - footerH));
    scrollTarget = Math.max(0, Math.min(maxScroll, scrollTarget));

    // Only sync scrollOffset on actual resize, not on every repaint
    if (wasResized) {
        scrollOffset = scrollTarget;
    }
    clampScrollToViewport();

    // Update switcher scroll limits
    const sr = getSwitcherRect();
    switcherScrollTarget = Math.max(0,
        Math.min(filteredPlaylists.length - sr.visCount, switcherScrollTarget));

    // Position search bar and buttons. Shift the search bar left to reserve space
    // for the hamburger button on its right (top-right corner).
    searchBarX = ww - LAYOUT.SEARCH_BAR_W - LAYOUT.HEADER_BTN_W - LAYOUT.BTN_SPACING - LAYOUT.RIGHT_MARGIN;
    const btnY = Math.floor((headerH - btnH) / 2);
    let curX = searchBarX - buttons.goToPlaying.w - LAYOUT.BTN_SPACING -
               buttons.toggleCollapse.w - LAYOUT.BTN_SPACING -
               buttons.toggleGrid.w - LAYOUT.BTN_SPACING - 5;

    buttons.toggleGrid.x = curX;
    buttons.toggleGrid.y = btnY;
    curX += buttons.toggleGrid.w + LAYOUT.BTN_SPACING;

    buttons.toggleCollapse.x = curX;
    buttons.toggleCollapse.y = btnY;
    curX += buttons.toggleCollapse.w + LAYOUT.BTN_SPACING;

    buttons.goToPlaying.x = curX;
    buttons.goToPlaying.y = btnY;

    // Hamburger (⋮) sits at the top-right corner, immediately right of the search box
    buttons.menu.x = searchBarX + LAYOUT.SEARCH_BAR_W + LAYOUT.BTN_SPACING;
    buttons.menu.y = btnY;

    // Grid column count depends on panel width. Recompute the existing grid
    // cards when the size becomes known (startup) or changes (resize) so tiles
    // spread across multiple columns instead of stacking in one column.
    if (wasResized && gridMode && rowItems.length > 0) {
        relayoutGrid();
    }
}

// ========================
// PLAYBACK STATISTICS SYNC
// ========================

/** Delay before the authoritative re-read that follows a rating write (ms). */
const RATING_SETTLE_DELAY = 300;
/** A settle read is abandoned when a newer write happened within this window. */
const RATING_SETTLE_WINDOW_MS = 1500;

/**
 * Re-entrancy guard for every LIVE rating read. handle.RefreshStats() is itself
 * one of the documented sources of on_metadb_changed(fromhook) notifications
 * (see the JSplitter callbacks docs), so a live read can re-enter the hook
 * handler that triggered it. Without this guard a live read can amplify
 * itself into a storm of hook notifications.
 */
let g_inRatingSync = false;

/** Pending post-write settle-read timers (cleared on unload). */
let g_ratingSettleTimers = new Set();

/** Last rating this panel wrote, so an echo of our own write is not re-applied. */
let g_lastRatingWrite = { path: '', value: -1, ts: 0 };

// ========================
// METADATA CACHING
// ========================

/**
 * Reads a track's rating from the Playback Statistics database.
 * When refreshStats is true (default), the metadb's statistics snapshot is
 * refreshed (RefreshStats) BEFORE %rating% is evaluated, so the value always
 * reflects the current foo_playcount DB state rather than a stale snapshot
 * taken when the handle was loaded.
 *
 * When refreshStats is false, the current snapshot is used as-is. This is
 * correct for hook-driven updates (the snapshot is already fresh) and for
 * the deferred settle read after a rating write (the context command already
 * flushed the DB and a foo_playcount hook delivers the change).
 *
 * COST WARNING: RefreshStats() is a database round-trip and is, per the
 * JSplitter callbacks documentation, itself a source of
 * on_metadb_changed(fromhook) notifications. Use refreshStats=true only on
 * targeted paths (rating clicks, post-write settle reads and the hook
 * comparison) — never per track during
 * a cache fill or a rebuild.
 * @param {FbMetadbHandle} handle - Track handle
 * @param {boolean} [refreshStats=true] - Whether to RefreshStats before eval
 * @returns {number} Rating 0..5 (0 = unrated)
 */
function getLiveRating(handle, refreshStats = true) {
    if (!handle) return 0;
    if (refreshStats) {
        try { handle.RefreshStats(); } catch (e) {}
    }
    return parseInt(ratingTF.EvalWithMetadb(handle)) || 0;
}

/**
 * Evaluates the custom column TitleFormats for one handle.
 *
 * Shared by the metadata build path and the on_metadb_changed hook path, so
 * both produce the same value for a given handle snapshot. A column with
 * "relative date" enabled is passed through formatRelativeDate() so a
 * timestamp renders as shorthand (3d / 2m / 2y).
 * @param {FbMetadbHandle} handle - Track handle to evaluate against
 * @returns {string[]} One value per custom column
 */
function evalCustomCols(handle) {
    return customColTFs.map((tf, i) =>
        customColumns[i] && customColumns[i].relativedate
            ? formatRelativeDate(tf.EvalWithMetadb(handle))
            : tf.EvalWithMetadb(handle));
}

/**
 * Compares two custom-column value arrays.
 * @param {string[]|undefined} a - First array
 * @param {string[]|undefined} b - Second array
 * @returns {boolean} True when both arrays hold the same values
 */
function sameCustomCols(a, b) {
    if (a === b) return true;
    if (!a || !b || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

/**
 * Writes fresh custom-column values into a target value array.
 *
 * The array is mutated in place so that every row sharing it (the same track
 * listed twice) sees the new value. An array whose length no longer matches
 * the column count is reported as not updated, so the caller can replace it.
 * @param {string[]|null|undefined} target - Array to update
 * @param {string[]} fresh - New values
 * @returns {boolean} True when the target was updated
 */
function applyCustomCols(target, fresh) {
    if (!target || target.length !== fresh.length) return false;
    for (let i = 0; i < fresh.length; i++) target[i] = fresh[i];
    return true;
}

/**
 * High-performance metadata fetcher. Caches TitleFormat evaluations for reuse.
 * Implements LRU-like behavior by re-inserting on access.
 * @param {FbMetadbHandle} handle - Track handle
 * @returns {object|null} Cached metadata object
 */
function getCachedMetadata(handle) {
    if (!handle) return null;
    const metaKey = metadataCacheKey(handle);
    let cached = metadataCache.get(metaKey);
    if (!cached) {
        // Evict a single oldest entry (front of the insertion-ordered Map)
        // instead of clearing the whole cache. Clearing on every overflow
        // thrashes the cache on playlists larger than MAX_METADATA, forcing a
        // full TitleFormat re-eval on each refill and causing scroll jank.
        if (metadataCache.size >= getMetadataCacheCap()) {
            const oldest = metadataCache.keys().next().value;
            metadataCache.delete(oldest);
        }
        const rawArtistStr = rawArtistTF.EvalWithMetadb(handle);
        cached = {
            track: trackTF.EvalWithMetadb(handle),
            artist: artistTF.EvalWithMetadb(handle),
            rawArtist: rawArtistStr,
            rawTitle: rawTitleTF.EvalWithMetadb(handle),
            album: albumTF.EvalWithMetadb(handle),
            date: dateTF.EvalWithMetadb(handle),
            genre: genreTF.EvalWithMetadb(handle),
            country: showArtistFlag ? (() => {
                const shared = artistCountryCodes.get(rawArtistStr.toLowerCase());
                if (shared) return shared;
                return _resolveFlagCode(countryTF.EvalWithMetadb(handle));
            })() : '',
            groupKey: groupingEnabled ? groupingTF.EvalWithMetadb(handle) : "",
            headerInfo: groupingEnabled ? groupHeaderTF.EvalWithMetadb(handle) : "",
            compactCustom: groupCompactHeader ? groupCompactCustomTF.EvalWithMetadb(handle) : "",
            trackNum: trackNumTF.EvalWithMetadb(handle),
            indexEval: indexTF.EvalWithMetadb(handle),
            loved: (loveTF.EvalWithMetadb(handle) === '1' ? 1 : 0),
            // Always evaluate these so toggling a column on later shows the
            // correct value immediately (stale 0/"" was cached when the column
            // was disabled at eval time).
            //
            // Rating is read from the handle's statistics snapshot with a plain
            // TitleFormat eval — NOT getLiveRating(). getLiveRating() calls
            // RefreshStats() (a DB round-trip, and itself a source of
            // on_metadb_changed(fromhook) notifications), so using it here meant
            // one RefreshStats per cache miss, i.e. up to one per track during a
            // metadata build that can reach the 20k entry cap. That amplified the
            // build into a hook storm (each hook scanning its handle list and
            // refreshing statistics again) and was a major part of the observed
            // startup latency. The authoritative live read remains on the
            // targeted paths: rating clicks, post-write settle reads, the
            // on_metadb_changed hook comparison and the visible-window poll.
            rating: parseInt(ratingTF.EvalWithMetadb(handle)) || 0,
            time: lengthTF.EvalWithMetadb(handle),
            custom: customTF.EvalWithMetadb(handle),
            customCols: evalCustomCols(handle)
        };
        // Precompute canonical keys for the Artist Top Tracks ★ indicator once, here
        // at metadata-eval time, so the paint path never normalizes or allocates per
        // row/frame. rawArtist = %artist%, rawTitle = %title%. Gated on showTopTracks:
        // while the indicator is OFF the keys are an empty shared array (no regex, no
        // allocation, no memory), so a library never pays canonicalization it doesn't use.
        if (showTopTracks) {
            cached.topArtistKeys = [getCachedCanonicalArtistKey(cached.rawArtist),
                getCachedCanonicalArtistKey(cached.artist)].filter(Boolean);
            cached.topTitleKey = getCachedCanonicalTitleKey(cached.rawTitle);
        } else {
            cached.topArtistKeys = EMPTY_TOP_KEYS;
            cached.topTitleKey = '';
        }
        refreshRowLinesIfNeeded(handle, cached);
        metadataCache.set(metaKey, cached);
    } else {
        // Whatever state the entry was built in persists (keys are empty while the
        // feature is off, populated once on). No paint-time backfill: every cache
        // entry in this session carries topArtistKeys/topTitleKey, so the paint path
        // is a plain property read + Set membership and never runs regex.
        // Row Layout (v15.4): custom line TFs re-evaluate ONLY here (build path)
        // when the template version moved - never on the paint thread (13.2 rule).
        refreshRowLinesIfNeeded(handle, cached);
        // LRU touch: re-insert to move to end
        metadataCache.delete(metaKey);
        metadataCache.set(metaKey, cached);
    }
    return cached;
}

/**
 * Prunes cached metadata for handles no longer in the playlist.
 * Uses debounce to avoid frequent pruning.
 */
function pruneMetadataCache() {
    if (metadataPruneTimer) window.ClearTimeout(metadataPruneTimer);
    metadataPruneTimer = window.SetTimeout(() => {
        if (metadataCache.size < 500) return;
        const activeKeys = new Set();
        for (let i = 0; i < playlist.Count; i++) {
            activeKeys.add(metadataCacheKey(playlist[i]));
        }
        for (const key of metadataCache.keys()) {
            if (!activeKeys.has(key)) metadataCache.delete(key);
        }
        metadataPruneTimer = null;
    }, TIMING.METADATA_PRUNE_DELAY);
}

/**
 * Prunes switcherTextCache to prevent unbounded growth.
 * Keeps only entries for currently valid playlist indices.
 */
function pruneSwitcherTextCache() {
    if (switcherTextCache.size <= CACHE.MAX_SWITCHER_TEXT_CACHE) return;
    // Clear and rebuild with current filtered playlists only
    const newCache = new Map();
    newCache.set('_lastFilter', switcherTextCache.get('_lastFilter'));
    for (const pIdx of filteredPlaylists) {
        const w = switcherTextCache.get(pIdx);
        if (w !== undefined) newCache.set(pIdx, w);
    }
    switcherTextCache = newCache;
}

/**
 * Prunes artOnDisk to prevent unbounded growth of the in-memory key index.
 *
 * Drops INDEX ENTRIES ONLY - it deliberately does NOT delete the .jpg files.
 * An earlier version deleted them, which was wrong: artOnDisk is
 * insertion-ordered, so eviction removes the OLDEST-inserted keys, which are
 * the ones most likely still pinned in trackArtCache and on screen. Combined
 * with pruneAllCaches() running at the end of every filter pass (i.e. on every
 * debounced search keystroke), that deleted live thumbnails and made
 * ensureTrackArt() re-fetch them from foobar2000 - reintroducing exactly the
 * disk I/O and load-queue thrash the cache exists to avoid, and racing any
 * in-flight LoadImageAsyncV2 still reading the file.
 *
 * Reclaiming disk is the "Clear Disk Thumbnail Cache" action's job, which runs
 * once, on explicit user request.
 */
function pruneArtOnDisk() {
    if (artOnDisk.size <= CACHE.MAX_ART_ON_DISK) return;
    const toDelete = artOnDisk.size - CACHE.MAX_ART_ON_DISK;
    let count = 0;
    for (const key of artOnDisk) {
        artOnDisk.delete(key);
        if (++count >= toDelete) break;
    }
    saveArtOnDisk(true);
}

/**
 * Prunes artPathCache (handle -> sourcePath) with LRU eviction.
 */
function pruneArtPathCache() {
    if (artPathCache.size <= CACHE.MAX_ART_PATH_CACHE) return;
    const toDelete = artPathCache.size - CACHE.MAX_ART_PATH_CACHE;
    let count = 0;
    for (const key of artPathCache.keys()) {
        artPathCache.delete(key);
        if (++count >= toDelete) break;
    }
}

/**
 * Clears lowResArtRetried when it grows too large (e.g., on playlist change).
 */
function pruneLowResArtRetried() {
    if (lowResArtRetried.size <= CACHE.MAX_LOW_RES_RETRIED) return;
    lowResArtRetried.clear();
}

/**
 * Bounds the "no album art" negative caches. The oldest PROBED entries are
 * dropped first - insertion order is probe order, not visibility order.
 */
function pruneArtMissing() {
    if (trackArtMissing.size > CACHE.MAX_ART_MISSING) {
        const toDelete = trackArtMissing.size - CACHE.MAX_ART_MISSING;
        let count = 0;
        for (const key of trackArtMissing) {
            trackArtMissing.delete(key);
            if (++count >= toDelete) break;
        }
    }
    if (groupArtMissing.size > CACHE.MAX_ART_MISSING) {
        const toDelete = groupArtMissing.size - CACHE.MAX_ART_MISSING;
        let count = 0;
        for (const key of groupArtMissing) {
            groupArtMissing.delete(key);
            if (++count >= toDelete) break;
        }
    }
}

/**
 * Prunes queueCache to prevent unbounded growth.
 */
function pruneQueueCache() {
    if (queueCache.size <= CACHE.MAX_QUEUE_CACHE) return;
    const toDelete = queueCache.size - CACHE.MAX_QUEUE_CACHE;
    let count = 0;
    for (const key of queueCache.keys()) {
        queueCache.delete(key);
        if (++count >= toDelete) break;
    }
}

/**
 * Prunes knownArtSubdirs (should rarely exceed 1000 anyway).
 */
function pruneKnownArtSubdirs() {
    if (knownArtSubdirs.size <= CACHE.MAX_KNOWN_ART_SUBDIRS) return;
    knownArtSubdirs.clear();
    // Re-populate from actual directories on disk
    for (let i = 0; i < 1000; i++) {
        const subdir = i.toString().padStart(3, '0');
        const subdirPath = ART_CACHE_DIR + subdir;
        if (utils.IsDirectory(subdirPath)) knownArtSubdirs.add(subdir);
    }
}

/**
 * Runs all cache pruning functions. Called periodically or on playlist change.
 */
function pruneAllCaches() {
    pruneSwitcherTextCache();
    pruneArtOnDisk();
    pruneArtPathCache();
    pruneLowResArtRetried();
    pruneArtMissing();
    pruneQueueCache();
    pruneKnownArtSubdirs();
}

/**
 * Sets the search query and keeps the lowercased mirror in sync.
 * All assignments to searchFilter MUST go through this so searchFilterLower
 * can never go stale (the find-mode paint path reads the mirror).
 * @param {string} v - New search query
 */
function setSearchFilter(v) {
    searchFilter = v;
    searchFilterLower = v.toLowerCase();
}

/**
 * Keeps the search caret within the current query bounds. Called from the
 * paint path and editing helpers so external changes to searchFilter (clear
 * button, Escape, history selection) can never leave the caret out of range.
 */
function clampSearchCursor() {
    if (searchCursorPos > searchFilter.length) searchCursorPos = searchFilter.length;
    if (searchCursorPos < 0) searchCursorPos = 0;
}

// ========================
// SEARCH / FILTER LOGIC
// ========================

/**
 * Filters the playlist into a subset based on the current search string.
 * Uses batched processing for large playlists to avoid UI lockup.
 * @param {boolean} rebuildRows - Whether to rebuild row items after filtering
 */
function updateFilteredTracks(rebuildRows = true) {
    const currentUpdate = ++updateCounter;
    isUpdating = true;
    // Capture searchFilter at start to prevent race conditions across async batches
    const searchFilterAtStart = searchFilter;
    const filter = searchFilterAtStart.toLowerCase();
    const tempFilteredIndices = [];
    let i = 0;
    const batchSize = TIMING.FILTER_BATCH_SIZE;

    /**
     * Processes a batch of tracks for filtering.
     */
    function processBatch() {
        if (currentUpdate !== updateCounter) return;

        const end = Math.min(i + batchSize, playlist.Count);
        if (!searchFilterAtStart) {
            for (; i < end; i++) tempFilteredIndices.push(i);
        } else {
            for (; i < end; i++) {
                const meta = getCachedMetadata(playlist[i]);
                if (findMode || meta.track.toLowerCase().indexOf(filter) !== -1) {
                    tempFilteredIndices.push(i);
                }
            }
        }

        if (i < playlist.Count) {
            window.SetTimeout(processBatch, TIMING.BUILD_BATCH_DELAY);
            repaintList();
        } else {
            filteredTrackIndices = tempFilteredIndices;
            filteredPosByTrackIdx = new Map();
            for (let p = 0; p < filteredTrackIndices.length; p++) {
                filteredPosByTrackIdx.set(filteredTrackIndices[p], p);
            }
            if (rebuildRows) rebuildRowItems(currentUpdate);
            else {
                isUpdating = false;
                repaintList();
            }
            pruneMetadataCache();
            pruneAllCaches();
        }
    }
    processBatch();
}

// ========================
// VIRTUAL LAYOUT ENGINE
// ========================

/**
 * Calculates pixel positions for every row (headers and tracks).
 * Enables O(log n) visible-row detection and supports variable row heights.
 * Uses batched processing to avoid UI lockup.
 * @param {number|null} updateId - Update counter for stale detection
 */
/**
 * Positions every 'groupcard' rowItem into the multi-column tile grid and
 * stacks any expanded cards' track lists below their tile row. Shared by
 * rebuildRowItems() (initial build) and relayoutGrid() (collapse/expand/resize)
 * so the tile/expanded-card stacking math lives in exactly one place.
 * @param {Array} items - rowItems array (mutated in place)
 * @param {number} ww - Panel width
 * @param {number} tileW - Tile width
 * @param {number} tileH - Tile height
 * @returns {number} Total content height
 */
function layoutGridCards(items, ww, tileW, tileH) {
    const cardFullW = ww - (LAYOUT.MAIN_SCROLL_NORMAL_W + LAYOUT.GRID_PAD * 2);
    const availW = ww - (LAYOUT.MAIN_SCROLL_NORMAL_W + LAYOUT.GRID_PAD * 2);
    const tileCols = Math.max(1,
        Math.floor((availW + LAYOUT.GRID_GAP) / (tileW + LAYOUT.GRID_GAP)));
    const tileHorizontalPad = Math.round((availW - (tileCols * tileW) -
        ((tileCols - 1) * LAYOUT.GRID_GAP)) / 2) + LAYOUT.GRID_PAD;

    // Honor the fixed grid top margin so the first row never snaps to y=0.
    let currentY = gridTopMargin;
    let currentRowTopY = gridTopMargin;
    let tileRowCount = 0;
    let pendingExpanded = [];

    function flushPendingExpanded() {
        if (pendingExpanded.length === 0) return;
        let y = currentRowTopY + tileH + LAYOUT.GRID_GAP;
        for (let k = 0; k < pendingExpanded.length; k++) {
            const card = pendingExpanded[k];
            const headerHgt = card.headerH;
            const tracksH = card.tracks.length * rowH;
            card.innerH = tracksH;
            card.expandX = LAYOUT.GRID_PAD;
            card.expandW = cardFullW;
            // Note: do NOT add GRID_GAP to expandH here. The card background is
            // drawn to exactly expandH, while the track rows only fill
            // (headerHgt + tracksH). Padding the height left a blank band at the
            // bottom of every expanded card (the "excessive gap" below the list).
            card.expandH = headerHgt + tracksH;
            card.expandY = y;
            // Position each track row absolutely within the expanded card
            for (let t = 0; t < card.tracks.length; t++) {
                card.tracks[t].y = y + headerHgt + t * rowH;
                card.tracks[t].x = card.expandX;
                card.tracks[t].w = card.expandW;
            }
            y += card.expandH;
            // Add the inter-card gap only between stacked expanded cards; never
            // trail the very last one, otherwise a blank margin is left below
            // the final expanded track list.
            if (k < pendingExpanded.length - 1) y += LAYOUT.GRID_GAP;
        }
        currentY = y;
        currentRowTopY = y;
        pendingExpanded = [];
        tileRowCount = 0;
    }

    function advanceTileRow() {
        const hadExpanded = pendingExpanded.length > 0;
        flushPendingExpanded();
        // If a full-width expanded list was just flushed, currentRowTopY already
        // sits at its bottom, so only a GRID_GAP is needed before the next tile
        // row. Otherwise advance past the compact tile row by a full tileH + gap.
        // (Previously we always advanced by tileH + gap, which left a large blank
        // band below an expanded tile's track list.)
        currentY += hadExpanded ? LAYOUT.GRID_GAP : (tileH + LAYOUT.GRID_GAP);
        currentRowTopY = currentY;
        tileRowCount = 0;
    }

    for (let i = 0; i < items.length; i++) {
        const card = items[i];
        if (card.type !== 'groupcard') continue;
        // Reflect the current collapsed state (the toggle may have just changed
        // it) — collapsedGroups is the single source of truth.
        card.collapsed = collapsedGroups.has(card.key);
        const col = tileRowCount % tileCols;
        card.x = tileHorizontalPad + col * (tileW + LAYOUT.GRID_GAP);
        card.y = currentRowTopY;
        card.w = tileW;
        card.height = tileH;
        card.totalGroupHeight = tileH;
        tileRowCount++;
        if (card.collapsed) {
            if (tileRowCount >= tileCols) advanceTileRow();
        } else {
            // Expanded: keep the tile in the row and queue the full-width track
            // list to render BELOW the row (see flushPendingExpanded).
            pendingExpanded.push(card);
            if (tileRowCount >= tileCols) advanceTileRow();
        }
    }
    flushPendingExpanded();
    if (tileRowCount > 0) currentY += tileH;
    return currentY;
}

function rebuildRowItems(updateId = null) {
    recompileRowLayoutTFs();
    const currentUpdate = (updateId !== null) ? updateId : ++updateCounter;
    isUpdating = true;
    const tempRowItems = [];
    let currentY = gridMode ? gridTopMargin : 0;
    let lastGroupKey = null;
    let currentHeaderIdx = -1;
    let groupDuration = 0;
    let currentGroupCount = 0;
    let i = 0;
    const batchSize = TIMING.BUILD_BATCH_SIZE;
    const cardFullW = ww - (LAYOUT.MAIN_SCROLL_NORMAL_W + LAYOUT.GRID_PAD * 2);

    // Clear and rebuild the group-to-tracks reverse index for O(1) context menu lookups
    groupTrackIndex.clear();

    // Active grid card being populated (collapsed tile or expanded track list)
    let currentCard = null;

    /**
     * Finalizes a card: computes its duration and track count. The pixel
     * positioning of every card (tile slots + expanded track lists) is handled
     * once, after the build, by layoutGridCards() so the layout math has a
     * single source of truth shared with relayoutGrid().
     * @param {object} card - The groupcard item being finalized
     * @param {number} duration - Total group duration in seconds
     */
    function finalizeCard(card, duration) {
        card.duration = formatGroupDurationText(duration || 0);
        card.trackCount = card.tracks.length;
    }

    /**
     * Begins a new grid card (group) at the current scroll position.
     * @param {string} key - Group key (or GRID_CARD_ALL_KEY when ungrouped)
     * @param {object} meta - Cached metadata for the first handle in the group
     * @param {FbMetadbHandle} handle - First handle
     * @param {number} trackIdx - Index of the handle in the playlist
     */
    function startCard(key, meta, handle, trackIdx) {
        const h = groupCompactHeader ? LAYOUT.COMPACT_HEADER_H : groupHeaderH;
        const isCollapsed = collapsedGroups.has(key);
        currentCard = {
            type: 'groupcard',
            key: key,
            title: key === GRID_CARD_ALL_KEY ? '' : key,
            info: meta ? meta.headerInfo : '',
            compactCustom: meta ? meta.compactCustom : '',
            artist: meta ? meta.artist : '',
            rawArtist: meta ? meta.rawArtist : '',
            album: meta ? meta.album : '',
            date: meta ? meta.date : '',
            genre: meta ? meta.genre : '',
            country: meta ? meta.country : '',
            trackIdx: (trackIdx !== undefined && trackIdx !== null) ? trackIdx : -1,
            handle: handle,
            headerH: h,
            height: isCollapsed ? tileH : h,
            innerH: 0,
            y: 0,
            rowTopY: 0,
            x: LAYOUT.GRID_PAD,
            w: isCollapsed ? tileW : cardFullW,
            collapsed: isCollapsed,
            duration: '',
            trackCount: 0,
            totalGroupHeight: isCollapsed ? tileH : h,
            zoom: 0,
            tracks: []
        };
        tempRowItems.push(currentCard);
    }

    // In grid mode, always wrap content in one or more cards (tiles when collapsed).
    if (gridMode) {
        if (!groupingEnabled) {
            // Single wrapping card (collapsed tile) for the entire (filtered) list.
            const firstIdx = filteredTrackIndices.length ? filteredTrackIndices[0] : -1;
            startCard(GRID_CARD_ALL_KEY, null, playlistAt(firstIdx), firstIdx);
        }
    }

    // Scratch surface for text measurement
    const tempImg = gdi.CreateImage(1, 1);
    const g = tempImg.GetGraphics();

    /**
     * Processes a batch of filtered track indices into row items.
     */
    function processBatch() {
        if (currentUpdate !== updateCounter) {
            tempImg.ReleaseGraphics(g);
            return;
        }

        const end = Math.min(i + batchSize, filteredTrackIndices.length);
        for (; i < end; i++) {
            const idx = filteredTrackIndices[i];
            // playlistAt(): filteredTrackIndices is captured by the asynchronous filter pass and
            // can outlive a playlist mutation. The host list THROWS on an out-of-range read rather
            // than returning undefined, which is what makes the guard below real.
            const handle = playlistAt(idx);
            if (!handle) continue;
            const meta = getCachedMetadata(handle);

            // Build reverse index: groupKey -> array of playlist indices (for fast context menu)
            if (groupingEnabled && meta.groupKey) {
                const arr = groupTrackIndex.get(meta.groupKey);
                if (arr) arr.push(idx);
                else groupTrackIndex.set(meta.groupKey, [idx]);
            }

            if (gridMode) {
                // Grid mode: every track belongs to a card (grouped or the single wrapping card).
                if (groupingEnabled) {
                    const groupKey = meta.groupKey;
                    if (groupKey !== lastGroupKey) {
                        if (currentCard) finalizeCard(currentCard, groupDuration);
                        startCard(groupKey, meta, handle, idx);
                        lastGroupKey = groupKey;
                        groupDuration = 0;
                        currentGroupCount = 0;
                    }
                } else if (!currentCard) {
                    startCard(GRID_CARD_ALL_KEY, null, handle, idx);
                }
                groupDuration += handle.Length;
                currentGroupCount++;

                // Always build the track array (even for collapsed tiles) so an
                // expand/collapse toggle can be relaid out instantly via
                // relayoutGrid() without a full data rebuild. Tracks are only
                // rendered when the card is expanded.
                const queuePos = getQueuePosition(handle);
                const indexText = queuePos
                    ? `(${queuePos})`
                    : (indexMode === INDEX_MODE.SEQUENTIAL)
                        ? meta.indexEval
                            .replace(/___IDX___/g, (idx + 1).toString())
                            .replace(/___TOT___/g, playlist.Count.toString())
                        : meta.trackNum;

                currentCard.tracks.push({
                    type: 'track',
                    trackIdx: idx,
                    height: rowH,
                    y: 0,
                    x: 0,
                    w: cardFullW,
                    lines: buildItemLines(meta),
                    title: (rowLayout === ROW_LAYOUT.SINGLE && rowLayoutCustomActive && rowLayoutTFs[0])
                        ? rowLayoutTFs[0].EvalWithMetadb(handle)
                        : meta.track,
                    artist: meta.artist,
                    rawArtist: meta.rawArtist,
                    rawTitle: meta.rawTitle,
                    topArtistKeys: meta.topArtistKeys,
                    topTitleKey: meta.topTitleKey,
                    time: meta.time,
                    indexText: indexText,
                    custom: meta.custom,
                    customCols: meta.customCols,
                    loved: meta.loved,
                    rating: meta.rating,
                    groupTitle: groupingEnabled ? meta.groupKey : "",
                    groupCount: currentGroupCount,
                    handle: handle
                });
            } else {
                // Linear list mode (unchanged behavior).
                if (groupingEnabled) {
                    const groupKey = meta.groupKey;
                    if (groupKey !== lastGroupKey) {
                        if (currentHeaderIdx !== -1) {
                            finalizeGroup(tempRowItems, currentHeaderIdx, currentGroupCount, groupDuration);
                        }
                        const h = groupCompactHeader ? LAYOUT.COMPACT_HEADER_H : groupHeaderH;
                        currentHeaderIdx = tempRowItems.length;
                        groupDuration = 0;
                        currentGroupCount = 0;

                        tempRowItems.push({
                            type: 'header',
                            trackIdx: idx,
                            title: groupKey,
                            info: meta.headerInfo,
                            compactCustom: meta.compactCustom,
                            artist: meta.artist,
                            album: meta.album,
                            date: meta.date,
                            genre: meta.genre,
                            country: meta.country,
                            // Precomputed so the paint path never hashes the
                            // artist+album pair (utils.CRC32 + two string
                            // allocations) for every header on every frame.
                            artKey: getAlbumArtCacheKey(meta.artist, meta.album),
                            height: h,
                            y: currentY,
                            handle: handle,
                            collapsed: groupingEnabled ? collapsedGroups.has(groupKey) : false
                        });
                        lastGroupKey = groupKey;
                        currentY += h;
                    }
                }
                groupDuration += handle.Length;
                currentGroupCount++;

                const header = tempRowItems[currentHeaderIdx];
                if (header && header.collapsed) {
                    continue;
                }

                const queuePos = getQueuePosition(handle);
                const indexText = queuePos
                    ? `(${queuePos})`
                    : (indexMode === INDEX_MODE.SEQUENTIAL)
                        ? meta.indexEval
                            .replace(/___IDX___/g, (idx + 1).toString())
                            .replace(/___TOT___/g, playlist.Count.toString())
                        : meta.trackNum;

                tempRowItems.push({
                    type: 'track',
                    trackIdx: idx,
                    height: rowH,
                    y: currentY,
                    title: (rowLayout === ROW_LAYOUT.SINGLE && rowLayoutCustomActive && rowLayoutTFs[0])
                        ? rowLayoutTFs[0].EvalWithMetadb(handle)
                        : meta.track,
                    lines: buildItemLines(meta),
                    artist: meta.artist,
                    rawArtist: meta.rawArtist,
                    rawTitle: meta.rawTitle,
                    topArtistKeys: meta.topArtistKeys,
                    topTitleKey: meta.topTitleKey,
                    time: meta.time,
                    indexText: indexText,
                    custom: meta.custom,
                    customCols: meta.customCols,
                    loved: meta.loved,
                    rating: meta.rating,
                    groupTitle: groupingEnabled ? meta.groupKey : "",
                    groupCount: currentGroupCount,
                    handle: handle
                });
                currentY += rowH;
            }
        }

        if (i < filteredTrackIndices.length) {
            window.SetTimeout(processBatch, TIMING.BUILD_BATCH_DELAY);
            if (g_processing.active) tickProcessing(i, filteredTrackIndices.length);
            window.Repaint();
        } else {
            // Finalize any open group/card
            if (gridMode) {
                if (currentCard) finalizeCard(currentCard, groupDuration);
                // Position every card (tile slots + expanded track lists) via the
                // shared layout helper and adopt its computed content height.
                currentY = layoutGridCards(tempRowItems, ww, tileW, tileH);
            } else if (currentHeaderIdx !== -1) {
                finalizeGroup(tempRowItems, currentHeaderIdx, currentGroupCount, groupDuration);
            }
            rowItems = tempRowItems;
            totalContentHeight = currentY;
            isUpdating = false;

            // Pre-warm album art only for collapsed grid tiles currently (or
            // nearly) within the visible window. Eagerly loading every tile in a
            // large playlist saturated the async load queue and triggered a
            // repaint storm (flicker + UI lag). Visible-window loading keeps the
            // on-screen grid populated while staying responsive; off-screen tiles
            // load lazily as they scroll into view (see on_scroll settle hook).
            if (gridMode) {
                const margin = tileH;
                const top = scrollOffset - margin;
                const bottom = scrollOffset + (wh - headerH - footerH) + margin;
                for (let c = 0; c < rowItems.length; c++) {
                    const card = rowItems[c];
                    if (card.type === 'groupcard' && card.collapsed && card.handle) {
                        if (card.y + tileH >= top && card.y <= bottom) {
                            ensureTrackArt(card.handle);
                        }
                    }
                }
            }

            // Row Layout (v15.4): restore the scroll anchor captured by
            // setRowLayout, start a fresh art-pump session and lift the
            // processing bar once build + art are settled (spec 6.4/6.3/6.5).
            if (layoutChangeAnchor) {
                restoreScrollAnchor(layoutChangeAnchor);
                layoutChangeAnchor = null;
            }
            artPumpTried = null;
            pumpVisibleRowArt();
            if (g_processing.active && requestedArt.size === 0) clearProcessing();

            const listH = wh - headerH - footerH;
            const maxS = Math.max(0, totalContentHeight - listH);
            if (scrollOffset > maxS) scrollOffset = scrollTarget = maxS;

            tempImg.ReleaseGraphics(g);
            window.Repaint();
        }
    }
    processBatch();
}

/**
 * Recomputes the grid layout (tile columns + expanded-card positions) from the
 * already-built rowItems, without re-evaluating any track metadata or issuing
 * multiple full-window repaints. Used by collapse/expand toggles so a single
 * tile click does not trigger a full rebuildRowItems() — which re-evaluated
 * every track's metadata and fired a repaint per build batch, making every
 * visible tile flicker/reflow on a single click. Requires that track arrays
 * are built for all cards (see processBatch), which they now are.
 */
function relayoutGrid() {
    isUpdating = true;
    // Delegate the entire tile/expanded-card layout to the shared helper so the
    // stacking math is no longer duplicated from rebuildRowItems().
    totalContentHeight = layoutGridCards(rowItems, ww, tileW, tileH);
    isUpdating = false;

    const listH = wh - headerH - footerH;
    const maxS = Math.max(0, totalContentHeight - listH);
    if (scrollOffset > maxS) scrollOffset = scrollTarget = maxS;

    repaintList();
}

/**
 * Fills in duration, track count, and total group height for a completed group.
 * @param {Array} items - Row items array
 * @param {number} headerIdx - Index of the group header
 * @param {number} trackCount - Number of tracks in the group
 * @param {number} duration - Total duration in seconds
 */
function finalizeGroup(items, headerIdx, trackCount, duration) {
    const actualHeaderH = groupCompactHeader ? LAYOUT.COMPACT_HEADER_H : groupHeaderH;
    // Only ever called from the LIST path (grid cards use finalizeCard), so the
    // per-item height is always rowH - the old `gridMode ? GRID_CELL_H : rowH`
    // branch and the GRID_CELL_H constant it referenced were both dead.
    const totalGroupH = actualHeaderH + (trackCount * rowH);
    items[headerIdx].duration = formatGroupDurationText(duration);
    items[headerIdx].trackCount = trackCount;
    items[headerIdx].totalGroupHeight = totalGroupH;
    for (let j = headerIdx + 1; j < items.length; j++) {
        if (items[j].type === 'header') break;
        items[j].totalGroupHeight = totalGroupH;
    }
}

/**
 * Toggles the collapsed state of a group with a smooth eased height animation.
 * Persists the new state and triggers a final rebuild on animation completion.
 * @param {string} groupKey - Group key (meta.groupKey, or GRID_CARD_ALL_KEY when ungrouped)
 */
function toggleGroupCollapse(groupKey) {
    if (!groupKey) return;

    const willCollapse = !collapsedGroups.has(groupKey);

    if (!willCollapse && gridMode && gridAccordion) {
        // Accordion mode: expanding this card collapses every OTHER group card,
        // keeping only one expanded at a time. collapsedGroups is the single
        // source of truth for collapsed state, so we must NOT mutate any sibling
        // key by reading the pre-toggle rowItems (that couples the clicked tile's
        // state to unrelated tiles and corrupts persisted state).
        // Rebuild the set from the known group keys: expand the target, collapse
        // everything else. This guarantees exactly one card is open and that no
        // sibling's expansion state leaks into the clicked tile's toggle.
        const allKeys = new Set();
        for (let i = 0; i < rowItems.length; i++) {
            const item = rowItems[i];
            if (item.type === 'groupcard' && item.key) allKeys.add(item.key);
        }
        allKeys.add(groupKey);
        collapsedGroups = new Set(allKeys);
        collapsedGroups.delete(groupKey);
    } else {
        // Non-accordion (default) and list mode: toggle ONLY the clicked group.
        // Never touch sibling groups — each tile's expansion is fully independent.
        if (willCollapse) collapsedGroups.add(groupKey);
        else collapsedGroups.delete(groupKey);
    }

    // Persist state immediately
    window.SetProperty(PROP.GROUPING_COLLAPSED, JSON.stringify([...collapsedGroups]));

    // Grid mode: relayout instantly (no full rebuild) to avoid the repaint
    // storm that flickered every tile on a single click.
    if (gridMode) {
        relayoutGrid();
    } else {
        rebuildRowItems();
        window.Repaint();
    }
}

/**
 * Finds the grid group card at a given screen position (used for card clicks).
 * @param {number} x - Screen X coordinate
 * @param {number} y - Screen Y coordinate
 * @returns {object|null} The groupcard row item or null
 */
function getGroupCardAt(x, y) {
    const scrollY = y - headerH + scrollOffset;
    for (let i = 0; i < rowItems.length; i++) {
        const item = rowItems[i];
        if (item.type !== 'groupcard') continue;
        if (scrollY >= item.y && scrollY < item.y + item.height &&
            x >= item.x && x < item.x + item.w) {
            return item;
        }
    }
    return null;
}

/**
 * Returns the top-level card that contains a given child grid cell item.
 * @param {object} cell - A grid cell row item
 * @returns {object|null} The owning groupcard or null
 */
function getCardForCell(cell) {
    if (!cell) return null;
    for (let i = 0; i < rowItems.length; i++) {
        const item = rowItems[i];
        if (item.type === 'groupcard' && item.tracks) {
            for (let c = 0; c < item.tracks.length; c++) {
                if (item.tracks[c] === cell) return item;
            }
        }
    }
    return null;
}

/**
 * Animates the Grid <-> List view toggle with a smooth cross-fade.
 * Snapshots the current panel, switches mode + rebuilds instantly, then fades
 * the old snapshot out over GRID_TOGGLE_DUR for a CSS-like ease transition.
 * @param {boolean} toGrid - True if switching into grid mode
 */
/**
 * Leaves grid mode for list view (Spotify View must always use the track list).
 */
function leaveGridViewForSpotify() {
    if (!gridMode) return;
    gridMode = false;
    window.SetProperty(PROP.VIEW_GRID, false);
    collapsedGroups.clear();
    window.SetProperty(PROP.GROUPING_COLLAPSED, "[]");
}

/**
 * Toggles Grid / List view from the menu or the header button.
 * When Spotify View is on, stays in List view, turns Spotify View off and
 * resets the row layout to a single line, because Spotify View lags in grid.
 */
function toggleGridView() {
    if (showTrackArt) {
        showTrackArt = false;
        window.SetProperty(PROP.COLUMN_SHOW_TRACK_ART, false);
        groupingEnabled = true;
        window.SetProperty(PROP.GROUPING_ENABLED, true);
        trackArtCache.clear();
        leaveGridViewForSpotify();
        if (rowLayout !== ROW_LAYOUT.SINGLE) setRowLayout(ROW_LAYOUT.SINGLE);
        rebuildRowItems();
        window.Repaint();
        return;
    }
    startGridToggleAnim(!gridMode);
}

function startGridToggleAnim(toGrid) {
    snapshotViewToFade();

    // Apply the new mode immediately (layout becomes correct right away)
    gridMode = toGrid;
    window.SetProperty(PROP.VIEW_GRID, gridMode);
    if (gridMode) {
        trackArtCache.clear();
        requestedArt.clear();
        // Default to collapsed tiles when entering grid mode
        collapseAllGroups();
        // Enable Blurred Background Art and Accordion Mode by default in grid mode
        showBlurredBg = true;
        window.SetProperty(PROP.VIEW_BLURRED_BG, showBlurredBg);
        gridAccordion = true;
        window.SetProperty(PROP.VIEW_GRID_ACCORDION, gridAccordion);
    } else {
        // Switching to list view: expand all groups so nothing stays collapsed
        collapsedGroups.clear();
        window.SetProperty(PROP.GROUPING_COLLAPSED, "[]");
    }
    // Keep the now-playing card (grid) / group (list) expanded across the
    // toggle: collapseAllGroups() above would otherwise fold it shut and force
    // the user to press "Go to Playing" to open it again.
    ensurePlayingGroupExpanded();
    rebuildRowItems();

    runViewFade(TIMING.GRID_TOGGLE_DUR);
}

/**
 * Sets the grid tile size, persists it, and rebuilds the layout.
 * @param {number} w - Tile width (clamped 110-320)
 * @param {number} h - Tile height (clamped 140-360)
 */
function setGridTileSize(w, h) {
    tileW = Math.max(110, Math.min(320, w));
    tileH = Math.max(140, Math.min(360, h));
    window.SetProperty(PROP.VIEW_GRID_TILE_W, tileW);
    window.SetProperty(PROP.VIEW_GRID_TILE_H, tileH);
    rebuildRowItems();
    window.Repaint();
}

/**
 * Sets the grid tile text alignment.
 * @param {number} align - 0=Left, 1=Center, 2=Right
 */
function setGridTileTextAlign(align) {
    gridTileTextAlign = align;
    window.SetProperty(PROP.VIEW_GRID_TILE_TEXT_ALIGN, align);
    window.Repaint();
}

/**
 * Collapses or expands all groups in the current playlist.
 * If any group is collapsed, expands all; otherwise collapses all.
 * Persists state and rebuilds rows so hidden tracks are added/removed.
 */
function toggleAllGroupsCollapse() {
    if (!groupingEnabled) return;

    // Determine if any group is currently collapsed (cards in grid mode, headers in list mode)
    let anyCollapsed = false;
    for (let i = 0; i < rowItems.length; i++) {
        const t = rowItems[i].type;
        if ((t === 'header' || t === 'groupcard') && rowItems[i].collapsed) {
            anyCollapsed = true;
            break;
        }
    }

    if (anyCollapsed) {
        // Expand all groups
        collapsedGroups.clear();
        showStatusMessage("All groups expanded");
    } else {
        // Collapse all groups
        for (let i = 0; i < rowItems.length; i++) {
            const t = rowItems[i].type;
            if (t === 'header') collapsedGroups.add(rowItems[i].title);
            else if (t === 'groupcard') collapsedGroups.add(rowItems[i].key);
        }
        showStatusMessage("All groups collapsed");
    }

    window.SetProperty(PROP.GROUPING_COLLAPSED, JSON.stringify([...collapsedGroups]));
    rebuildRowItems();
    window.Repaint();
}

/**
 * Guarantees the group (list) or card (grid) containing the now-playing track
 * is expanded, persisting the state. Called on every grid <-> list toggle
 * because grid entry collapses every group via collapseAllGroups(); without
 * this the playing card folds shut and only "Go to Playing" reopens it.
 * Mirrors ensureGroupExpanded() (list) and the card branch of
 * scrollTrackIntoView() (grid).
 */
function ensurePlayingGroupExpanded() {
    if (!playingTrackHandle) return;
    let key = "";
    if (groupingEnabled) {
        const meta = getCachedMetadata(playingTrackHandle);
        key = meta ? meta.groupKey : "";
    } else if (gridMode) {
        key = GRID_CARD_ALL_KEY; // ungrouped grid: the single wrapping card
    }
    // Ungrouped list: no collapsible header, nothing to do. delete() on an
    // absent key is a no-op, so an unknown key can never alter saved state.
    if (!key) return;
    if (!collapsedGroups.delete(key)) return; // already expanded
    window.SetProperty(PROP.GROUPING_COLLAPSED, JSON.stringify([...collapsedGroups]));
}

/**
 * Collapses all groups (used when entering grid mode so the view always
 * starts as a grid of collapsed tiles).
 */
function collapseAllGroups() {
    if (groupingEnabled) {
        for (let i = 0; i < playlist.Count; i++) {
            const meta = getCachedMetadata(playlist[i]);
            if (meta && meta.groupKey) collapsedGroups.add(meta.groupKey);
        }
    } else {
        collapsedGroups.add(GRID_CARD_ALL_KEY);
    }
    window.SetProperty(PROP.GROUPING_COLLAPSED, JSON.stringify([...collapsedGroups]));
}

// ========================
// VISIBILITY DETECTION
// ========================

/**
 * Binary search to find the first visible row given the scroll position.
 * @param {number} scrollPos - Current scroll offset in pixels
 * @returns {number} Index of the first visible row
 */
/**
 * Returns the effective bottom edge (in content coordinates) of a row item.
 * For an expanded grid group card the visible extent spans the tile AND the
 * full-width track list rendered below it, so the plain tile height is not
 * enough — callers that skip past items based on height would otherwise hide
 * an expanded list that is still partly on screen.
 * @param {object} item - A row item
 * @returns {number} Bottom Y coordinate
 */
function getItemBottom(item) {
    if (item.type === 'groupcard' && !item.collapsed &&
        item.expandY !== undefined && item.expandH > 0) {
        return item.expandY + item.expandH;
    }
    return item.y + item.height;
}

function findFirstVisibleRow(scrollPos) {
    if (gridMode) {
        // Grid group cards can overhang: an expanded card's track list hangs far
        // below its tile, so getItemBottom() is NOT monotonic across rowItems
        // (a row like [expanded, collapsed, collapsed] yields [huge, small,
        // small]). Binary search needs a monotonic key, so a plain linear scan
        // is used instead. Grid rowItems holds only group cards (one per album/
        // group), so the count is small and a scan per paint is negligible, and
        // it is always correct regardless of overhang/arrangement.
        for (let i = 0; i < rowItems.length; i++) {
            if (getItemBottom(rowItems[i]) >= scrollPos) return i;
        }
        return rowItems.length;
    }
    // List mode: rows never overhang, so item.y + item.height is monotonic.
    let low = 0, high = rowItems.length - 1;
    while (low <= high) {
        const mid = (low + high) >> 1;
        if (rowItems[mid].y + rowItems[mid].height < scrollPos) low = mid + 1;
        else high = mid - 1;
    }
    return low;
}

/**
 * Binary search for the row at a given screen Y coordinate.
 * @param {number} y - Screen Y coordinate
 * @returns {object|null} Row item or null
 */
function getRowAt(y) {
    const scrollY = y - headerH + scrollOffset;
    if (gridMode) {
        // Same non-monotonic overhang caveat as findFirstVisibleRow: scan the
        // (few) group cards and return the one whose full extent contains the
        // point.
        for (let i = 0; i < rowItems.length; i++) {
            const item = rowItems[i];
            if (scrollY >= item.y && scrollY <= getItemBottom(item)) return item;
        }
        return null;
    }
    let low = 0, high = rowItems.length - 1;
    while (low <= high) {
        const mid = (low + high) >> 1;
        if (rowItems[mid].y > scrollY) high = mid - 1;
        else if (rowItems[mid].y + rowItems[mid].height < scrollY) low = mid + 1;
        else return rowItems[mid];
    }
    return null;
}

/**
 * Sets a track's star rating. This is the ONLY place in the panel that writes a
 * rating, and it owns three contracts:
 *
 * 1. The write goes to the Playback Statistics DB through the context command
 *    with flags = 8 (flag_view_full). Flags = 0 — the previous default — varies
 *    with the SHIFT key and respects the user's context-menu visibility
 *    settings, so a rating could silently fail to apply when the Playback
 *    Statistics entries were hidden. The command's boolean result is checked.
 * 2. The UI is updated OPTIMISTICALLY from the requested value, because the
 *    context command is asynchronous and an immediate re-read can still return
 *    the pre-write value.
 * 3. ONE deferred settle read (~300 ms) then adopts the authoritative DB value,
 *    so the star column converges without any per-frame read.
 *
 * Receiving a cross-panel notification never reaches this function — see
 * applyForeignRating(), which only re-reads the DB and repaints. That is what
 * fixes the rating conflict with fluent-control-panel: the panel that received
 * the user's click owns the single DB write, so a notification can no longer
 * re-write (and therefore revert) a rating.
 * @param {FbMetadbHandle} handle - Track handle to rate
 * @param {number} newRating - Rating 0..5 (0 = clear)
 */
function setTrackRating(handle, newRating) {
    if (!handle) return;
    const target = newRating > 0 ? Math.min(5, newRating) : 0;

    let ok = true;
    try {
        ok = fb.RunContextCommandWithMetadb(
            'Playback Statistics/Rating/' + (target === 0 ? '<not set>' : target),
            handle, 8);
    } catch (e) {
        ok = false;
    }
    if (ok === false) {
        showStatusMessage('Rating could not be set (Playback Statistics command unavailable)');
    }

    g_lastRatingWrite = { path: handle.Path, value: target, ts: Date.now() };
    applyRatingLocally(handle, target);
    repaintList();
    scheduleRatingSettle(handle);
}

/**
 * Applies a rating to this panel's metadata cache and row items only. It never
 * touches the Playback Statistics DB.
 * @param {FbMetadbHandle} handle - Track handle
 * @param {number} value - Rating 0..5
 */
function applyRatingLocally(handle, value) {
    if (!handle) return;
    metadataCache.delete(metadataCacheKey(handle));   // re-evaluated lazily from the handle snapshot
    const ri = findRatingRowItem(handle);
    if (ri) ri.rating = value;
}

/**
 * Schedules the single authoritative re-read that follows a rating write.
 * The context command is applied asynchronously, so reading the DB back
 * immediately can return the old value; a short delay makes the read reliable.
 * Coalesced per handle path and abandoned when a newer write superseded it.
 * @param {FbMetadbHandle} handle - Track handle that was written to
 */
function scheduleRatingSettle(handle) {
    if (!handle) return;
    const path = handle.Path;
    const timer = window.SetTimeout(() => {
        g_ratingSettleTimers.delete(timer);
        // A newer write (possibly another track) supersedes this settle read.
        if (g_lastRatingWrite.path !== path ||
            Date.now() - g_lastRatingWrite.ts > RATING_SETTLE_WINDOW_MS) return;
        const live = getLiveRating(handle, false);
        metadataCache.delete(metadataCacheKey(handle));
        const ri = findRatingRowItem(handle);
        if (ri && ri.rating !== live) {
            ri.rating = live;
            repaintList();
        }
    }, RATING_SETTLE_DELAY);
    g_ratingSettleTimers.add(timer);
}

/**
 * Gets the deepest interactive item at a screen position, descending into grid
 * group cards to hit-test inner track cells.
 * @param {number} x - Screen X coordinate
 * @param {number} y - Screen Y coordinate
 * @returns {object|null} The hit item (grid cell, groupcard, header, track) or null
 */
function getItemAt(x, y) {
    const scrollY = y - headerH + scrollOffset;
    if (!gridMode) {
        // List mode: rows are monotonic, so jump straight to the candidate with
        // the existing O(log n) search and stop as soon as we pass the point.
        // The previous unconditional linear scan ran over EVERY row on every
        // mouse-move (and every move during a drag) - with a large playlist
        // that is tens of thousands of iterations per input event.
        const listRight = ww - (LAYOUT.MAIN_SCROLL_NORMAL_W);
        let i = findFirstVisibleRow(scrollY);
        for (; i < rowItems.length; i++) {
            const item = rowItems[i];
            if (item.y > scrollY) break;                 // past the target
            if (scrollY >= item.y && scrollY < item.y + item.height &&
                x >= 0 && x < listRight) {
                return item;
            }
        }
        return null;
    }
    // Grid mode: an expanded card's track list overhangs its tile, so the
    // row order is NOT monotonic in Y (see getItemBottom) and a scan is
    // required. rowItems holds only group cards (one per album), so the count
    // is small and the scan is cheap.
    for (let i = 0; i < rowItems.length; i++) {
        const item = rowItems[i];
        if (item.type === 'groupcard') {
            // Expanded: hit-test inner track rows + header in the full-width
            // card rendered BELOW the tile's row.
            if (!item.collapsed && item.tracks && item.expandY !== undefined) {
                if (scrollY >= item.expandY && scrollY < item.expandY + item.expandH) {
                    for (let c = 0; c < item.tracks.length; c++) {
                        const cell = item.tracks[c];
                        if (scrollY >= cell.y && scrollY < cell.y + cell.height &&
                            x >= cell.x && x < cell.x + cell.w) {
                            return cell;
                        }
                    }
                    // Header strip also belongs to the card
                    if (scrollY < item.expandY + item.headerH &&
                        x >= item.expandX && x < item.expandX + item.expandW) {
                        return item;
                    }
                }
            }
            // The tile itself always occupies its grid slot (collapsed or expanded).
            if (scrollY >= item.y && scrollY < item.y + item.height &&
                x >= item.x && x < item.x + item.w) {
                return item;
            }
        } else {
            // Top-level header/track rows
            if (scrollY >= item.y && scrollY < item.y + item.height &&
                x >= 0 && x < (ww - (LAYOUT.MAIN_SCROLL_NORMAL_W))) {
                return item;
            }
        }
    }
    return null;
}

/**
 * Finds the on-screen track row item for a handle, including track rows nested
 * inside an expanded grid card's `card.tracks` (these are not in the top-level
 * `rowItems` array). Used to update a row's rating immediately after a click so
 * the stars repaint without waiting for the async rebuild.
 *
 * Never index `playlist` directly here: the cached `trackIdx` of a row can be stale
 * (the rebuild is batched and asynchronous, so rows outlive removals, sorts and
 * playlist switches) or negative, and `playlist` is a host handle list that throws on
 * an out-of-range index rather than returning undefined. playlistAt() makes both cases
 * resolve to "not shown" instead of an exception. Resolved once per row — the previous
 * `playlist[r.trackIdx] && playlist[r.trackIdx].Compare(...)` read the host list twice.
 * @param {FbMetadbHandle} handle - Track handle to match
 * @returns {object|null} The matching row/cell item, or null
 */
function findRatingRowItem(handle) {
    if (!handle) return null;
    for (let i = 0; i < rowItems.length; i++) {
        const r = rowItems[i];
        if (r.type === 'track') {
            const rowHandle = playlistAt(r.trackIdx);
            if (rowHandle && rowHandle.Compare(handle)) return r;
        }
        if (r.type === 'groupcard' && r.tracks) {
            for (let c = 0; c < r.tracks.length; c++) {
                const cell = r.tracks[c];
                if (cell.type !== 'track') continue;
                const cellHandle = playlistAt(cell.trackIdx);
                if (cellHandle && cellHandle.Compare(handle)) return cell;
            }
        }
    }
    return null;
}

/**
 * Builds a one-pass Map from Path#SubSong to the row/cell item that shows that
 * track, equivalent to calling findRatingRowItem() per handle but resolving
 * every handle of a batch with one hash lookup instead of a full rowItems scan
 * each (a playcount-hook storm previously cost O(rows) Compare calls PER
 * HANDLE). Like findRatingRowItem, the FIRST row for a duplicated track wins,
 * and rows whose playlistAt() read fails are skipped.
 * @returns {Map<string, object>} metadataCacheKey -> row/cell item
 */
function buildRowItemHandleIndex() {
    const map = new Map();
    for (let i = 0; i < rowItems.length; i++) {
        const r = rowItems[i];
        if (r.type === 'track') {
            const rowHandle = playlistAt(r.trackIdx);
            if (rowHandle) {
                const k = metadataCacheKey(rowHandle);
                if (!map.has(k)) map.set(k, r);
            }
        } else if (r.type === 'groupcard' && r.tracks) {
            for (let c = 0; c < r.tracks.length; c++) {
                const cell = r.tracks[c];
                if (cell.type !== 'track') continue;
                const cellHandle = playlistAt(cell.trackIdx);
                if (cellHandle) {
                    const k = metadataCacheKey(cellHandle);
                    if (!map.has(k)) map.set(k, cell);
                }
            }
        }
    }
    return map;
}

// ========================
// CURSOR TIMER
// ========================

/**
 * Starts the search bar cursor blink animation timer.
 */
function startCursorTimer() {
    stopCursorTimer();
    cursorVisible = true;
    cursorTimer = window.SetInterval(() => {
        cursorVisible = !cursorVisible;
        window.RepaintRect(searchBarX, 0, LAYOUT.SEARCH_BAR_W + 20, headerH);
    }, TIMING.CURSOR_BLINK);
}

/**
 * Stops the search bar cursor blink timer.
 */
function stopCursorTimer() {
    if (cursorTimer) window.ClearInterval(cursorTimer);
    cursorTimer = null;
    cursorVisible = false;
}

// ========================
// STARTUP
// ========================

const startupPlIdx = plman.FindPlaylist(selectedPlaylistName);
if (startupPlIdx !== -1) {
    playlist.AddRange(plman.GetPlaylistItems(startupPlIdx));
}
refreshQueueCache();
updateFilteredTracks();
// Load persisted art-on-disk index to avoid FileExists checks
loadArtOnDisk();
// Art cache subdirectories are created lazily by getArtCachePath() on first
// use - the previous startup loop synchronously stat-ed all 1000 of them.
// Warm the shared artist-profile top-tracks index in the background if the feature is on.
// buildTopTracksIndex is batched/async and must never run on the paint thread.
if (showTopTracks && !topTracksIndexReady) window.SetTimeout(() => buildTopTracksIndex(), 0);

// ========================
// RENDERING - PAINT SUB-FUNCTIONS
// ========================

/**
 * Main paint routine. Delegates to focused sub-functions for each visual layer.
 * @param {GdiGraphics} gr - Graphics context
 */
function on_paint(gr) {

    const listH = wh - headerH - footerH;
    const scrollVisible = totalContentHeight > listH;
    gridTileHovered = false;
    // Start of a new frame: the glyph rasterisation cache forgets which entries
    // this pass has touched, so anything unused since the last paint is evictable.
    g_glyphInUse.clear();
    // Playing-element rects are re-captured below every frame, so anything not
    // refreshed by THIS paint (view toggled, row scrolled out) would be stale
    // for the spectrum/progress timers. Null them here first: the captures in
    // drawTrackRow / drawTileContent re-populate exactly the rects that exist
    // in the current view.
    g_playingRowRect = null;
    g_playingTileRect = null;

    // Background
    drawBackground(gr, listH);

    if (rowItems.length === 0) {
        drawEmptyState(gr, listH);
    } else {
        const listW = ww - (scrollVisible ? LAYOUT.MAIN_SCROLL_NORMAL_W : 0);
        // Draw track rows
        drawTrackRows(gr, listW, listH);
        // Draw selection marquee
        drawSelectionMarquee(gr);
        // Draw middle-click indicator
        drawMiddleClickIndicator(gr);
        // Draw incremental search indicator
        drawIncrementalSearch(gr, listH);
        // Draw drag insertion line
        drawDragInsertionLine(gr, listW);
        // Draw scrollbar
        drawScrollbar(gr, listH);
    }

    // Header (drawn last on top)
    drawHeader(gr, listH);

    // Switcher overlay
    if (showSwitcher) {
        drawSwitcherOverlay(gr);
    }

    // Grid <-> List toggle cross-fade overlay (fades the old snapshot out)
    if (gridFadeImg && gridFadeT < 1) {
        const alpha = Math.round(255 * (1 - easeOutCubic(gridFadeT)));
        if (alpha > 0) gr.DrawImage(gridFadeImg, 0, 0, ww, wh, 0, 0, ww, wh, 0, alpha);
    }

    // Bottom processing bar (v15.4) sits under the status pill overlay
    drawProcessingBar(gr);
    // Status / batch-scan progress overlay (drawn last, above every layer)
    drawStatusOverlay(gr);
}

/**
 * Draws the panel background, including optional blurred album art.
 * @param {GdiGraphics} gr - Graphics context
 * @param {number} listH - List area height
 */
function drawBackground(gr, listH) {
    gr.FillSolidRect(0, 0, ww, wh, colors.bg);
    if (showBlurredBg && bgImg) {
        drawCoverImage(gr, bgImg, 0, 0, ww, wh, blurredBgOpacity);
    }
}

/**
 * Draws the empty state message when there are no tracks.
 * @param {GdiGraphics} gr - Graphics context
 * @param {number} listH - List area height
 */
function drawEmptyState(gr, listH) {
    if (searchFilter) {
        // Cache the funny text to prevent rapid changes during repaints
        if (!currentFunnyText) {
            currentFunnyText = funnyNoResultsTexts[Math.floor(Math.random() * funnyNoResultsTexts.length)];
        }
        gr.DrawString(currentFunnyText, fontMain, colors.txtDim, 0, headerH, ww, listH, sf_cc_e);
    } else {
        gr.DrawString('Drag tracks here from Explorer or Playlists', fontMain, colors.txtDim,
            0, headerH, ww, listH, sf_cc_e);
    }
}

/**
 * Reused per-paint scratch buffers. drawTrackRows runs on EVERY repaint, so the two
 * arrays, the selection-run objects and the sort comparator are module state instead
 * of per-frame allocations; entries are reset with length = 0.
 */
const g_selRuns = [];
const g_hoverZoomQueue = [];
const g_sortByZoom = (a, b) => a.zoom - b.zoom;
const g_selRunSlots = [];

/**
 * Main track rendering loop. Draws group headers and track rows within the visible area.
 * @param {GdiGraphics} gr - Graphics context
 * @param {number} listW - List width (excluding scrollbar)
 * @param {number} listH - List area height
 */
function drawTrackRows(gr, listW, listH) {
    const timeW = LAYOUT.TIME_COL_W;
    const ratingW = LAYOUT.RATING_COL_W;
    const customAreaW = getCustomColumnsTotalWidth();

    const startRow = findFirstVisibleRow(scrollOffset);

    // Merged selection borders: for outline styles (1/3) collect contiguous
    // selected row runs while iterating, then draw ONE border per run after the
    // loop, so adjacent selected rows do not paint doubled border lines.
    const mergeSelBorders = (selectionStyle === 1 || selectionStyle === 3);
    const selRuns = mergeSelBorders ? g_selRuns : null;
    if (selRuns) selRuns.length = 0;
    let curSelRun = null;

    // Collapsed grid tiles currently mid hover-zoom animation are deferred and
    // painted on top of their neighbors after the main loop (so the enlarged
    // tile is never covered by an adjacent tile).
    const hoverZoomQueue = g_hoverZoomQueue;
    hoverZoomQueue.length = 0;
    let anyZoomAnimating = false;

    for (let i = startRow; i < rowItems.length; i++) {
        const item = rowItems[i];
        const curY = Math.floor(headerH + item.y - scrollOffset);
        if (curY >= wh - footerH) break;

        if (item.type === 'header') {
            drawGroupHeader(gr, item, curY, listW);
        } else if (item.type === 'groupcard') {
            if (item.collapsed && gridMode) {
                const tileY = Math.floor(headerH + item.y - scrollOffset);
                const hovered = gridHoverZoom &&
                    m_x >= item.x && m_x <= item.x + item.w &&
                    m_y >= tileY && m_y <= tileY + item.height;
                const target = hovered ? 1 : 0;
                item.zoom += (target - item.zoom) * 0.25;
                if (Math.abs(target - item.zoom) < 0.004) item.zoom = target;
                if (item.zoom > 0.01) {
                    if (hovered) g_hoverGridTile = item;
                    hoverZoomQueue.push(item);
                    if (item.zoom < 0.995) anyZoomAnimating = true;
                    continue;
                }
            }
            drawGroupCard(gr, item, curY, listW);
        } else {
            drawTrackRow(gr, item, curY, listW, timeW, ratingW, customAreaW, listH);
            if (mergeSelBorders) {
                // Contiguity check: rows are adjacent only when the previous
                // run's bottom equals this row's top (a header/card in between
                // breaks the run naturally, since curY jumps).
                const selected = selectedIndices.has(item.trackIdx);
                if (selected) {
                    // A run spans contiguous rows, so it takes the accent of the row
                    // that starts it. Resolved here (not inside the border painter)
                    // because that function receives geometry only.
                    const runAccent = getRowAccentColor(item.handle, item);
                    if (curSelRun && curSelRun.yBottom === curY) {
                        curSelRun.yBottom = curY + item.height;
                    } else {
                        if (curSelRun) selRuns.push(curSelRun);
                        curSelRun = g_selRunSlots[selRuns.length] ||
                            (g_selRunSlots[selRuns.length] = {});
                        curSelRun.x0 = 0;
                        curSelRun.w = listW;
                        curSelRun.yTop = curY;
                        curSelRun.yBottom = curY + item.height;
                        curSelRun.accent = runAccent !== null ? runAccent : colors.accent;
                    }
                } else if (curSelRun) {
                    selRuns.push(curSelRun);
                    curSelRun = null;
                }
            }
        }
    }
    if (curSelRun) selRuns.push(curSelRun);
    if (selRuns && selRuns.length) drawSelectionRunBorders(gr, selRuns, selRuns[0].accent);

    // Draw hovered (zooming) collapsed grid tiles on top, smallest zoom first so
    // the most-zoomed tile ends up visually on top during a hover hand-off.
    if (hoverZoomQueue.length) {
        hoverZoomQueue.sort(g_sortByZoom);
        // Clip to the list viewport so the enlarged tile never paints the header
        // or footer. gr.Clip / gr.ClipReset are JSplitter GdiGraphics APIs; the
        // try/catch keeps us safe if a build lacks them.
        try { gr.Clip(0, headerH, ww, Math.max(0, wh - headerH - footerH)); } catch (e) {}
        for (const card of hoverZoomQueue) {
            const scale = 1 + card.zoom * GRID_ZOOM_AMOUNT;
            const sw = card.w * scale;
            const sh = card.height * scale;
            const sx = card.x + (card.w - sw) / 2;
            const sy = Math.floor(headerH + card.y - scrollOffset) + (card.height - sh) / 2;
            drawTileContent(gr, card, sx, sy, sw, sh);
        }
        try { gr.ClipReset(); } catch (e) {}
    }
    if (anyZoomAnimating) ensureHoverZoomTimer();

    // Draw insertion line at end of list if dragging beyond last item
    if (isReordering && dragTargetIndex === playlist.Count && rowItems.length > 0) {
        const lastItem = rowItems[rowItems.length - 1];
        const lastY = headerH + lastItem.y - scrollOffset + lastItem.height;
        gr.FillSolidRect(_scale(6), Math.floor(lastY) - _scale(1), listW - _scale(12), _scale(2), colors.accent);
    }
}

/**
 * Draws a grid group card. When collapsed it renders as a compact album-art
 * TILE (one of many in a multi-column grid). When expanded it grows in place
 * to full width and renders a header strip plus the group's track list.
 * Supports an animated (eased) height via card.animH.
 * @param {GdiGraphics} gr - Graphics context
 * @param {object} card - Row item with type 'groupcard'
 * @param {number} curY - Screen Y position of the card top
 * @param {number} listW - List width
 */
function drawGroupCard(gr, card, curY, listW) {
    // The album-art TILE always occupies its grid slot (collapsed or expanded),
    // so a clicked tile stays visible in the grid on expansion.
    const tileY = Math.floor(headerH + card.y - scrollOffset);
    drawTileContent(gr, card, card.x, tileY, card.w, card.height);

    if (card.collapsed || card.expandH === undefined || card.expandH <= 0) return;

    // Expanded: full-width track-list card rendered BELOW the tile's row.
    const exY = Math.floor(headerH + card.expandY - scrollOffset);
    const drawnH = card.expandH;

    // Visibility cull: skip drawing the (potentially large) expanded card when
    // it is fully outside the viewport. The tile above is still drawn, so the
    // grid stays correct without paying for off-screen track rows.
    const viewTop = headerH;
    const viewBottom = wh - footerH;
    if (exY + drawnH < viewTop || exY > viewBottom) return;

    const cardX = card.expandX;
    const cardW = card.expandW;
    // Guard against degenerate/non-finite dimensions (e.g. a very narrow panel
    // where cardFullW goes negative, or a transient state mid-rebuild after a
    // resize). FillRoundRect throws "Arc argument has invalid value" with a
    // negative/zero/non-finite width or height, which was the real cause of the
    // crash (not the corner radius). The collapsed tile is already drawn above,
    // so skipping here only drops the unrenderable expanded body.
    if (!(cardW > 1) || !(drawnH > 1) || !isFinite(cardW) || !isFinite(drawnH)) return;
    // Corner radius must be an integer and its diameter must stay strictly inside
    // the rect, otherwise GDI+ rejects it ("Arc argument has invalid value").
    const round = Math.max(0, Math.min(10,
        Math.floor((cardW - 2) / 2), Math.floor((drawnH - 2) / 2)));

    // Publish the card rect for the row loop below. Every early return in this
    // function happens before this point, so the matching clear at the end is
    // unconditional-safe.
    g_gridCardClip = { x: cardX, y: exY, w: cardW, h: drawnH, round: round };

    const cardBg = isDark ? RGB(26, 26, 26) : RGB(248, 248, 248);
    gr.SetSmoothingMode(SmoothingMode.AntiAlias);
    // Only render the blurred background for the VISIBLE slice of the card.
    // The full offscreen bitmap (cardW x drawnH) could exceed the maximum D2D
    // bitmap dimension for a large group (expandH = headerH + tracks*rowH), which
    // made gdi.CreateImage fail with E_INVALIDARG ("The parameter is incorrect").
    // Restricting the offscreen allocation to the visible window bounds both the
    // size and the memory cost; the off-screen remainder is clipped by the panel
    // anyway, so the visible result is unchanged.
    const visTop = Math.max(exY, viewTop);
    const visBottom = Math.min(exY + drawnH, viewBottom);
    const visH = visBottom - visTop;

    if (visH > 1 && gridExpandBlur && groupArtBlurCache.has(card.title)) {
        // Blurred album art as the card background, CLIPPED to the rounded-rect
        // boundary so it fills the curved corners too but never bleeds past the
        // tile's rounded edges. Render the blur to an offscreen bitmap sized to
        // the visible slice, apply a rounded-rect luminance mask (white corners =
        // drop, black interior = keep), then composite it back and add a
        // translucent scrim for row readability.
        //
        // The composited slice is CACHED per card (expandedCardBlurCache) and
        // reused whenever the visible slice geometry and the blur source are
        // unchanged - the steady state (spectrum/progress ticking, hover, any
        // full repaint without scrolling) previously rebuilt two offscreen
        // bitmaps plus a per-pixel mask composite for this card EVERY frame.
        const iw = Math.max(1, Math.floor(cardW));
        const ih = Math.max(1, Math.floor(visH));
        const topOffset = visTop - exY; // card-relative y of the slice top (>= 0)
        const blurBmp = groupArtBlurCache.get(card.title);
        const sliceKey = iw + 'x' + ih + '@' + topOffset + 'r' + round +
            'h' + drawnH + 'o' + gridExpandBlurOpacity;
        let cachedSlice = expandedCardBlurCache.get(card);
        if (cachedSlice && (cachedSlice.key !== sliceKey || cachedSlice.src !== blurBmp)) {
            cachedSlice = null;
        }
        if (cachedSlice) {
            gr.DrawImage(cachedSlice.bmp, cardX, visTop, iw, ih, 0, 0, iw, ih, 0, gridExpandBlurOpacity);
        } else {
            const bmp = gdi.CreateImage(iw, ih);
            const gOff = bmp.GetGraphics();
            drawSeamlessCoverImage(gOff, blurBmp,
                0, 0, iw, ih, iw, drawnH, topOffset, 255);
            bmp.ReleaseGraphics(gOff);

            // The mask only does work where the card's rounded corners
            // intersect the visible slice: an interior slice (card top/bottom
            // corner regions fully outside it) is black-keep everywhere, so
            // building a mask and compositing it would be a per-pixel no-op.
            const nearTopCorner = topOffset < round;
            const nearBottomCorner = topOffset + ih > drawnH - round;
            if (nearTopCorner || nearBottomCorner) {
                const mask = gdi.CreateImage(iw, ih);
                const gMask = mask.GetGraphics();
                // ApplyMask uses luminance: WHITE = drop, BLACK = keep. So fill
                // the whole mask white (the 4 corner squares become drop
                // regions) and stamp the rounded-rect INTERIOR black (keep
                // region). This is the inverse of the earlier attempt, which
                // dropped the interior and kept the corners. The rounded rect
                // is positioned in slice-local coordinates (its top sits at
                // exY - visTop, which is negative when the card's top is
                // scrolled out of view) so the bitmap canvas clips it: corners
                // only round where they are actually within the visible window.
                gMask.FillSolidRect(0, 0, iw, ih, RGB(255, 255, 255));
                gMask.FillRoundRect(0, exY - visTop, iw, drawnH, round, round, RGB(0, 0, 0));
                mask.ReleaseGraphics(gMask);
                bmp.ApplyMask(mask);
            }

            gr.DrawImage(bmp, cardX, visTop, iw, ih, 0, 0, iw, ih, 0, gridExpandBlurOpacity);
            cacheExpandedCardBlur(card, sliceKey, blurBmp, bmp);
        }

        // Translucent scrim keeps the track rows readable over the blur. Drawn at
        // the full card rect so the visible slice is always covered.
        gr.FillRoundRect(cardX, exY, cardW, drawnH, round, round, setAlpha(cardBg, 0xAA));
    } else {
        gr.FillRoundRect(cardX, exY, cardW, drawnH, round, round, cardBg);
    }

    // Derive an accent color from this card's album art (cached on the card) so
    // the expanded-card border can be tinted with the artwork's own color.
    const tArtForAccent = getTrackArt(card.handle, card);
    const artForAccent = tArtForAccent || (card.title ? groupArtCache.get(card.title) : null);
    if (showGridTileBorderExpanded && artForAccent && card.accentColor === undefined) {
        try {
            const scheme = JSON.parse(artForAccent.GetColourSchemeJSONV2(1, 0.1));
            card.accentColor = (scheme && scheme.length > 0) ? scheme[0].col : null;
        } catch (e) {
            card.accentColor = null;
        }
    }

    // Optional border: gated by the "Show Expanded Card Borders" toggle. When on,
    // the expanded card border is tinted with the album art's own accent color
    // (collapsed tiles use a separate, subtle toggle + border).
    if (showGridTileBorderExpanded) {
        gr.DrawRoundRect(cardX, exY, cardW - 1, drawnH - 1, round, round, 1,
            gridBorderGray ? setAlpha(colors.txt, 84)
                : (card.accentColor || colors.accent));
    }

    // Header strip
    const stripX = cardX + 6;
    const stripW = cardW - 12;
    const headerBg = isDark ? RGB(34, 34, 34) : RGB(238, 238, 238);
    // Clamp the strip radius as an integer so the arc diameter stays inside the
    // (possibly very narrow) strip rect. A fixed radius of 6 crashes
    // FillRoundRect when the panel/tile is too narrow (stripW < 12).
    const stripRound = Math.max(0, Math.min(6,
        Math.floor((stripW - 2) / 2), Math.floor((card.headerH - 2) / 2)));
    gr.FillRoundRect(stripX, exY + 4, stripW, card.headerH, stripRound, stripRound,
        setAlpha(headerBg, gridExpandHeaderOpacity));

    // Group art - prefer the high-res unified track art (what the tile displays)
    // so the clicked tile's artwork stays visible on expansion; fall back to the
    // header-size group art cache.
    const artSize = card.headerH - 10;
    const artX = stripX + LAYOUT.ART_OFFSET;
    const artY = exY + 4 + 5;
    const tArt = card.handle ? getTrackArt(card.handle, card) : null;
    const gArt = card.title ? groupArtCache.get(card.title) : null;
    const art = tArt || gArt;
    if (art) {
        paintShapedImage(gr, art, artX, artY, artSize, trackArtShape);
    } else if (card.handle && requestedArt.has(itemArtKey(card))) {
        gr.DrawRect(artX, artY, artSize, artSize, 1, colors.border);
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        gr.GdiDrawText("Loading...", fontSmall, setAlpha(colors.txtDim, 180),
            artX, artY, artSize, artSize, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
    } else if (card.handle) {
        gr.DrawRect(artX, artY, artSize, artSize, 1, colors.border);
        if (!trackArtMissing.has(itemArtKey(card))) ensureTrackArt(card.handle);
    }

    // Lazily build the expanded-card album-blur from the already-loaded tile art
    // (reuses the group-header blur cache, keyed by card title).
    if (gridExpandBlur && art && !groupArtBlurCache.has(card.title)) {
        const bImg = art.Resize(250, 250, 2);
        if (bImg) { bImg.StackBlur(30); setGroupArtBlur(card.title, bImg); scheduleArtRepaint(); }
    }

    // Header text
    let textX = stripX + LAYOUT.ART_OFFSET + artSize + 12;
    // The strip is inset inside the card, so every right-anchored element below (the
    // date/duration/track column, the compact right text and the count pill) must be placed
    // from its absolute right edge - not from its width, which would leave them short of the
    // border by stripX.
    const stripRightX = stripX + stripW;
    // Reserve space on the right for the trailing metadata (Date / Total Duration /
    // Total Track column, or the compact-mode custom text) plus, when shown, the collapse
    // chevron + track-count band that sits just left of it.
    const rightReserve = groupCompactHeader
        ? COMPACT_HEADER_RIGHT_RESERVE : getHeaderRightColReserve();
    // Collapse chevron + track-count pill: 50px wide, sitting 10px clear of the
    // trailing metadata column (before the date area). 0 when the "Show Track Count
    // in Expanded Header" toggle is off.
    const bandW = showGridStripCount ? 50 : 0;
    const bandGap = 8;
    const bandX = stripRightX - rightReserve - 10 - bandW;
    // Bound the title column by the pill's left edge when it is shown, so the two can never
    // overlap however narrow the card gets.
    const textRightX = bandW > 0 ? bandX - bandGap : stripRightX - rightReserve - 10;
    let textW = Math.max(40, textRightX - textX);
    const subColor = groupUseAccent ? colors.accent : colors.groupSub;
    const artistText = groupHeaderCase === 1 ? card.artist.toUpperCase() : card.artist;

    const flagReserve = drawArtistFlag(gr, card, exY + 4, card.headerH, groupLayout, stripRightX, groupCompactHeader);
    textW = Math.max(40, textW - flagReserve);
    const albumText = groupHeaderCase === 1 ? card.album.toUpperCase() : card.album;
    const titleText = groupHeaderCase === 1 ? card.title.toUpperCase() : card.title;
    const mainColor = (groupHeaderColorMode === 1) ? colors.accent : colors.txt;
    const headerItem = {
        artist: card.artist, album: card.album, title: card.title,
        height: card.headerH, info: card.info, compactCustom: card.compactCustom,
        date: card.date, genre: card.genre, duration: card.duration,
        handle: card.handle
    };
    // Per-layout custom Artist/Title/Date formats for the expanded header strip
    const headerOverride = buildHeaderFieldOverride(headerItem);
    if (groupCompactHeader) {
        drawCompactHeaderText(gr, headerItem, exY + 4, textX, textW, stripRightX, artistText, albumText, mainColor, subColor, headerOverride);
    } else {
        drawStandardHeaderText(gr, headerItem, exY + 4, textX, textW, stripRightX, artistText, albumText, titleText, mainColor, subColor, headerOverride);
    }

    // Track count pill. Hidden via the "Show Track Count in Expanded Header" toggle.
    if (bandW > 0) {
        const bandY = exY + _scale(3) + (card.headerH - _scale(17)) / 2;
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        gr.FillRoundRect(bandX, bandY, bandW, _scale(17), _scale(9), _scale(9),
            setAlpha(colors.border, 0x40));
        gr.GdiDrawText('\u25BC', fontSmall, colors.txtDim,
            bandX, bandY, _scale(14), _scale(17), DT_CENTER | DT_VCENTER | DT_SINGLELINE);
        if (card.trackCount > 0) {
            gr.GdiDrawText(card.trackCount.toString(), fontSmall, colors.txt,
                bandX + _scale(12), bandY, bandW - _scale(14), _scale(17),
                DT_LEFT | DT_VCENTER | DT_SINGLELINE);
        }
    }

    // Track list inside the expanded card
    const timeW = LAYOUT.TIME_COL_W;
    const ratingW = LAYOUT.RATING_COL_W;
    const customAreaW = getCustomColumnsTotalWidth();
    // merged selection borders for the card's contiguous track cells.
    const cardMergeSel = (selectionStyle === 1 || selectionStyle === 3);
    const cardSelRuns = cardMergeSel ? [] : null;
    let cardCurRun = null;
    for (let t = 0; t < card.tracks.length; t++) {
        const tr = card.tracks[t];
        const trScreenY = Math.floor(headerH + tr.y - scrollOffset);
        if (trScreenY + tr.height < exY + card.headerH) continue;
        if (trScreenY > exY + drawnH) continue;
        drawTrackRow(gr, tr, trScreenY, cardX + cardW, timeW, ratingW, customAreaW, drawnH, cardX, true);
        if (cardMergeSel) {
            const selected = selectedIndices.has(tr.trackIdx);
            if (selected) {
                // Run accent comes from the row that starts the run; see the list-mode
                // loop for the rationale.
                const runAccent = getRowAccentColor(tr.handle, tr);
                if (cardCurRun && cardCurRun.yBottom === trScreenY) {
                    cardCurRun.yBottom = trScreenY + tr.height;
                } else {
                    if (cardCurRun) cardSelRuns.push(cardCurRun);
                    cardCurRun = { x0: cardX, w: cardW, yTop: trScreenY, yBottom: trScreenY + tr.height,
                        accent: runAccent !== null ? runAccent : colors.accent };
                }
            } else if (cardCurRun) {
                cardSelRuns.push(cardCurRun);
                cardCurRun = null;
            }
        }
    }
    if (cardCurRun) cardSelRuns.push(cardCurRun);
    if (cardSelRuns && cardSelRuns.length) drawSelectionRunBorders(gr, cardSelRuns, cardSelRuns[0].accent);

    // No row painting below this point - release the card rect so a later row
    // outside a card cannot inherit it.
    g_gridCardClip = null;
}

/**
 * Renders the collapsed album-art tile content (art, title, artist, count).
 * Shared visual language with the old grid cell card.
 * @param {GdiGraphics} gr - Graphics context
 * @param {object} card - The groupcard item
 * @param {number} x - Tile X
 * @param {number} y - Tile Y
 * @param {number} w - Tile width
 * @param {number} h - Tile height (drawn)
 */
/**
 * True if this grid card's group contains the currently playing track.
 *
 * Cached on the card and keyed by the handle + resolved playing instance the
 * answer was computed for.
 * The previous implementation ran `tracks.some(...Compare())` for EVERY card on
 * EVERY repaint - with 200 tiles over 30-track groups that is ~6000 native
 * Compare() calls per frame. The result can only change when the playing handle
 * or its resolved instance changes, so it is memoized against both.
 * @param {object} card - The groupcard item
 * @returns {boolean} True when the card's group holds the playing track
 */
function isCardPlaying(card) {
    if (!playingTrackHandle || !card.tracks) return false;
    const playingIdx = getPlayingTrackIndex();
    if (card.playingFor === playingTrackHandle && card.playingIdx === playingIdx) {
        return card.isPlayingFlag === true;
    }
    let found = false;
    for (let i = 0; i < card.tracks.length; i++) {
        const t = card.tracks[i];
        if (!t.handle) continue;
        // Same rule as the row paint: the resolved instance wins, identity is
        // the fallback when the playing item is outside this playlist.
        if (playingIdx !== -1 ? t.trackIdx === playingIdx
                              : t.handle.Compare(playingTrackHandle)) {
            found = true;
            break;
        }
    }
    card.playingFor = playingTrackHandle;
    card.playingIdx = playingIdx;
    card.isPlayingFlag = found;
    return found;
}

function drawTileContent(gr, card, x, y, w, h) {
    const pad = LAYOUT.TILE_ART_PAD;
    // Size-aware metrics so the title + artist both fit inside small cards
    // (e.g. X-Small 110×140). Larger tiles keep their original spacing.
    const smallTile = w <= 130;
    const textPadX  = smallTile ? 8 : pad;
    const gap       = smallTile ? 4 : 6;
    const titleH    = smallTile ? 15 : 20;
    const subH      = smallTile ? 13 : 16;
    const artSize = w - textPadX * 2;
    const artX = x + textPadX;
    const artY = y + (smallTile ? 8 : pad);

    // Elevate the tile with its own card background so it "pops" off the panel bg
    gr.SetSmoothingMode(SmoothingMode.AntiAlias);
    gr.FillRoundRect(x, y, w, h, 10, 10, colors.gridTileBg);
    if (showGridTileBorderCollapsed) {
        // Subtle plain border (gated by its own toggle), distinct from the
        // album-art accent border used by expanded cards.
        gr.DrawRoundRect(x, y, w - 1, h - 1, 10, 10, 1, colors.tiles_border);
    }

    // Whole-tile hover affordance (clear interactive cue + hand cursor)
    const hovered = (m_x >= x && m_x <= x + w && m_y >= y && m_y <= y + h);
    if (hovered) {
        gridTileHovered = true;
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        // Subtle outer glow to draw the eye without changing layout
        gr.FillRoundRect(x - 2, y - 2, w + 4, h + 4, 12, 12, setAlpha(colors.accent, 30));
        // Prominent accent tint over the tile body
        gr.FillRoundRect(x, y, w, h, 10, 10, setAlpha(colors.accent, 48));
        // Crisp accent border so the hovered tile reads as interactive
        gr.DrawRoundRect(x, y, w - 1, h - 1, 10, 10, 2, colors.accent);
    }

    // Hover-select checkbox (revealed on hover over the tile's left strip;
    // mirrors the list-mode index-column checkbox visual & behavior).
    if (hoverSelect) {
        const over = (m_x >= x && m_x < x + 30 && m_y >= y && m_y < y + h);
        if (over) {
            hoverCheckboxIndex = card.trackIdx;
            const box = 14;
            const bx = x + LAYOUT.ART_OFFSET;
            const by = y + LAYOUT.ART_OFFSET;
            const checked = selectedIndices.has(card.trackIdx);
            gr.SetSmoothingMode(SmoothingMode.AntiAlias);
            gr.FillRoundRect(bx, by, box, box, _scale(2), _scale(2),
                checked ? colors.accent : setAlpha(colors.accent, 90));
            if (!checked) {
                gr.DrawRoundRect(bx, by, box - _scale(1), box - _scale(1), _scale(2), _scale(2), _scale(1), colors.accent);
            }
            gr.GdiDrawText('\u2713', fontSmall,
                checked ? (isColorBright(colors.accent) ? RGB(255, 255, 255) : RGB(0, 0, 0))
                        : setAlpha(colors.txtDim, 255),
                bx, by - _scale(1), box, box, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
        }
    }

    // Album art (prefer the unified high-res track art cache, then the
    // header-size group art as a fallback)
    const tArt = card.handle ? getTrackArt(card.handle, card) : null;
    const gArt = card.title ? groupArtCache.get(card.title) : null;
    const art = tArt || gArt;
    if (art) {
        paintShapedImage(gr, art, artX, artY, artSize, trackArtShape);
    } else {
        gr.DrawRect(artX, artY, artSize, artSize, _scale(1), setAlpha(colors.border, 0x44));
    }
    // Always kick off the high-res track art load while it is not cached, even
    // when a low-res group-header fallback is on screen. Previously the loader
    // was only invoked when BOTH caches were empty, so a tile whose album also
    // had a group-header image (cropped to groupHeaderH) painted that tiny
    // bitmap upscaled to tile size and never refreshed to full quality.
    if (card.handle && !tArt && !trackArtMissing.has(itemArtKey(card))) {
        ensureTrackArt(card.handle);
    }

    // Selection highlight
    if (selectedIndices.has(card.trackIdx)) {
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        gr.DrawRoundRect(x, y, w - _scale(1), h - _scale(1), _scale(8), _scale(8), _scale(2), colors.accent);
    }

    // Title + artist
    const titleY = artY + artSize + gap;
    // Get metadata for album check - use card's stored values as primary, metadata cache as fallback
    const meta = card.handle ? metadataCache.get(metadataCacheKey(card.handle)) : null;
    const album = (meta && meta.album) || card.album || '';
    const hasAlbum = album.trim() !== '';
    const rawTitle = (meta && meta.rawTitle) || '';
    const artist = (meta && meta.artist) || card.artist || '';
    // Main text: album name if album tag present, otherwise track title
    const mainText = hasAlbum ? album : (rawTitle || (card.trackCount ? `All Tracks (${card.trackCount})` : 'All Tracks'));
    // Artist text: always show artist
    const artistText = artist;
    // Select alignment format based on user preference
    const alignFormat = gridTileTextAlign === 1 ? sf_cc_e : gridTileTextAlign === 2 ? sf_rc_e : sf_lc_e;
    const titleDrawH = Math.min(titleH, (y + h - 2) - titleY);
    if (titleDrawH > 0 && mainText) {
        gr.DrawString(mainText, fontTileTitle, colors.txt, x + textPadX, titleY, w - textPadX * 2, titleDrawH, alignFormat);
    }
    const subTop = titleY + titleH;
    if (artistText && subTop + subH <= y + h - 2) {
        gr.DrawString(artistText, fontTileSub, colors.txtDim, x + textPadX, subTop, w - textPadX * 2, subH, alignFormat);
    }

    // Track count badge (bottom-right), gated by the "Show Track Count on Tiles" toggle.
    if (showGridTileCount && card.trackCount > 0) {
        const cntStr = card.trackCount.toString();
        const cntH = compactMode ? 16 : 18;
        const cntW = gr.CalcTextWidth(cntStr, fontTileCount) + 10;
        const cntX = x + w - textPadX - cntW + 6;
        const cntY = y + h - textPadX - cntH + 6;
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        // Radius must be <= half the smaller dimension, else GDI+ throws
        // "Arc argument has invalid value" for small counts (cntW can drop below cntH).
        const cntR = Math.max(1, Math.floor(Math.min(cntW, cntH) / 2));
        gr.FillRoundRect(cntX, cntY, cntW, cntH, cntR, cntR,
            setAlpha(colors.bg, 0xCC));
        gr.GdiDrawText(cntStr, fontTileCount, colors.txt,
            cntX, cntY, cntW, cntH, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
    }

    // Currently-playing indicator (Combo: border highlight + corner badge).
    // Reuses the existing Playing Track Style (0=Off/1=Accent/2=Highlight) and
    // Playing Highlight Color so list + grid stay consistent. Drawn last so it
    // sits on top of the hover affordance, selection border, art, and badges.
    if (playingTrackStyle !== 0 && isCardPlaying(card)) {
        const indColor = (playingTrackStyle === 1 && extractedAccentColor !== null)
            ? extractedAccentColor : colors.playingHighlight;

        // Captured so the spectrum timer can repaint just this tile's badge.
        // May be stale after a scroll (bounded RepaintRect until the next paint).
        g_playingTileRect = { x: x, y: y, w: w, h: h };

        gr.SetSmoothingMode(SmoothingMode.AntiAlias);

        // Style 2 = subtle full-tile highlight tint (mirrors list style 2).
        if (playingTrackStyle === 2) {
            gr.FillRoundRect(x, y, w, h, 10, 10, setAlpha(indColor, 28));
        }

        // Soft outer glow so the playing tile reads clearly from a distance.
        gr.FillRoundRect(x - 2, y - 2, w + 4, h + 4, 12, 12, setAlpha(indColor, 30));

        // Prominent border — thicker (3px) and a distinct color from the
        // 2px selection border, so a playing tile never reads as merely selected.
        gr.DrawRoundRect(x, y, w - 1, h - 1, 10, 10, 3, indColor);

        // Now-playing badge (top-right, clear of the hover-select checkbox at
        // top-left and the track-count badge at bottom-right). Filled chip with
        // a play glyph, or animated equalizer bars when the spectrum is enabled.
        const bs = 22;
        const bx = x + w - pad - bs;
        const by = y + pad;
        const badgeCol = getTextColorForBg(indColor);
        gr.FillRoundRect(bx, by, bs, bs, 5, 5, indColor);
        if (showSpectrum) {
            drawSpectrumBars(gr, bx + 4, by + 2, bs - 8, bs - 4, badgeCol);
        } else {
            gr.GdiDrawText('\u25B6', fontIndex, badgeCol, bx, by - 2, bs, bs,
                DT_CENTER | DT_VCENTER | DT_SINGLELINE);
        }
    }
}

/**
 * Draws a group header row with album art, title, and metadata.
 * @param {GdiGraphics} gr - Graphics context
 * @param {object} item - Row item with type 'header'
 * @param {number} curY - Screen Y position
 * @param {number} listW - List width
 */
function drawGroupHeader(gr, item, curY, listW) {
    // Header background
    const headerBaseCol = isDark ? RGB(30, 30, 30) : RGB(245, 245, 245);
    const headerFillCol = showBlurredBg ? setAlpha(headerBaseCol, 150) : headerBaseCol;
    gr.FillSolidRect(0, curY, listW, item.height, headerFillCol);

    // Per-album blurred background
    if (groupShowAlbumBlur) {
        const blurArt = groupArtBlurCache.get(item.title);
        if (blurArt) {
            drawSeamlessCoverImage(gr, blurArt, 0, curY, listW, item.height,
                listW, item.totalGroupHeight, 0, groupBlurOpacity);
        }
    }

    // Selection indicator
    if (selectedIndices.has(item.trackIdx)) {
        gr.FillSolidRect(0, curY, listW, item.height, setAlpha(colors.sel, 0x44));
    }

    // Album art
    drawGroupAlbumArt(gr, item, curY, listW);

    // Text
    const artSize = item.height - 10;
    let textX = LAYOUT.ART_OFFSET + artSize + 12;
    let textW = listW - textX - 10;
    const subColor = groupUseAccent ? colors.accent : colors.groupSub;
    // This header spans 0..listW, so listW is also its absolute content right edge.
    const contentRightX = listW;

    const flagReserve = drawArtistFlag(gr, item, curY, item.height, groupLayout, contentRightX, groupCompactHeader);
    textW = Math.max(0, textW - flagReserve);

    let artistText = groupHeaderCase === 1 ? item.artist.toUpperCase() : item.artist;
    let albumText = groupHeaderCase === 1 ? item.album.toUpperCase() : item.album;
    let titleText = groupHeaderCase === 1 ? item.title.toUpperCase() : item.title;
    let mainColor = groupHeaderColorMode === 1 ? colors.accent : colors.txt;

    if (groupCompactHeader) {
        drawCompactHeaderText(gr, item, curY, textX, textW, contentRightX, artistText, albumText, mainColor, subColor,
            buildHeaderFieldOverride(item));
    } else {
        drawStandardHeaderText(gr, item, curY, textX, textW, contentRightX, artistText, albumText, titleText, mainColor, subColor,
            buildHeaderFieldOverride(item));
    }

    // Header bottom line
    if (groupShowHeaderLine) {
        gr.DrawLine(textX, curY + item.height - 5, listW - 10, curY + item.height - 5, 1,
            setAlpha(colors.border, 0x44));
    }

    // Drag-source cue (v18.4): while this header is being dragged to reorder,
    // tint it and add an accent outline plus a move glyph so the header being
    // manipulated reads as "lifted" — especially in the collapsed list view,
    // where the insertion line only marks the TARGET. Drawn last so it sits
    // above the art and text.
    if (isReordering && dragStartIsHeader && item.trackIdx === dragStartIndex &&
        listW > 40 && item.height > 14) {
        gr.FillSolidRect(0, curY, listW, item.height, setAlpha(colors.accent, 40));
        gr.DrawRect(1, curY + 1, listW - 3, item.height - 3, 2, colors.accent);
        // Small chip keeps the glyph legible over any header-layout text.
        const chipW = 26;
        const chipH = Math.min(22, item.height - 6);
        const chipR = Math.max(1, Math.min(4,
            Math.floor((chipW - 2) / 2), Math.floor((chipH - 2) / 2)));
        const chipX = listW - chipW - 6;
        const chipY = curY + (item.height - chipH) / 2;
        gr.FillRoundRect(chipX, chipY, chipW, chipH, chipR, chipR, setAlpha(colors.bg, 210));
        gr.GdiDrawText('\u21F5', fontSmall, colors.accent, chipX, chipY, chipW, chipH,
            DT_CENTER | DT_VCENTER | DT_SINGLELINE);
    }
}

/**
 * Draws the album art thumbnail for a group header.
 * @param {GdiGraphics} gr - Graphics context
 * @param {object} item - Header row item
 * @param {number} curY - Screen Y position
 * @param {number} listW - List width
 */
function drawGroupAlbumArt(gr, item, curY, listW) {
    const artSize = item.height - 10;
    const artX = LAYOUT.ART_OFFSET;
    const artY = curY + 5;
    const art = groupArtCache.get(item.title);
    const artKey = item.artKey;

    if (art) {
        // Auto-generate blur if just toggled on
        if (groupShowAlbumBlur && !groupArtBlurCache.has(item.title)) {
            const bImg = art.Resize(250, 250, 2);
            if (bImg) {
                bImg.StackBlur(30);
                setGroupArtBlur(item.title, bImg);
            }
        }
        paintShapedImage(gr, art, artX, artY, artSize, groupArtShape);
    } else if (requestedArt.has(groupArtKey(artKey))) {
        gr.DrawRect(artX, artY, artSize, artSize, 1, colors.border);
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        gr.GdiDrawText("Loading...", fontSmall, setAlpha(colors.txtDim, 180),
            artX, artY, artSize, artSize, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
    } else {
        gr.DrawRect(artX, artY, artSize, artSize, 1, colors.border);
        // A group already known to have no art is never re-requested, so its box
        // settles on the empty frame instead of flickering "Loading...".
        if (!groupArtMissing.has(groupArtKey(artKey))) requestGroupArt(item, artKey);
    }

    // Play overlay on hover
    if (hoverRatingIndex === item.trackIdx &&
        m_x >= artX && m_x <= artX + artSize &&
        m_y >= artY && m_y <= artY + artSize) {
        const overlay = setAlpha(RGB(0, 0, 0), 120);
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        if (groupArtShape === ART_SHAPE.SQUARE) {
            gr.FillSolidRect(artX, artY, artSize, artSize, overlay);
        } else if (groupArtShape === ART_SHAPE.CIRCLE) {
            gr.FillEllipse(artX, artY, artSize, artSize, overlay);
        } else {
            gr.FillRoundRect(artX, artY, artSize, artSize, 8, 8, overlay);
        }
        // Centered play glyph (FillTriangle is not available in SMP graphics API)
        gr.GdiDrawText('\u25B6', fontIndex, setAlpha(RGB(255, 255, 255), 230),
            artX, artY, artSize, artSize,
            DT_CENTER | DT_VCENTER | DT_SINGLELINE);
    }
}

/**
 * Renders shaped image (square, circle, rounded rect).
 *
 * For non-square shapes the shaped bitmap is built ONCE per (art, shape, size)
 * and cached: the old path created a fresh bitmap brush and translated it on
 * every call - i.e. a new GDI brush object per visible artwork per frame. The
 * per-call Translate quirk that made brush caching break earlier (Translate is
 * cumulative) does not apply here: the cached brush is translated exactly once
 * when its shaped bitmap is built and never touched again, and the cached
 * bitmap is drawn 1:1 at the destination, which reproduces the original
 * geometry (same shape rect, same brush offset relative to it).
 * @param {GdiGraphics} gr - Graphics context
 * @param {GdiBitmap} art - Source image
 * @param {number} x - Destination X
 * @param {number} y - Destination Y
 * @param {number} size - Destination size
 * @param {number} shape - Art shape ID
 */
const shapedArtCache = new Map();
const SHAPED_ART_CACHE_MAX = 64;
function getShapedArtBitmap(art, shape, size) {
    let perArt = shapedArtCache.get(art);
    if (!perArt) {
        if (shapedArtCache.size >= SHAPED_ART_CACHE_MAX) {
            const first = shapedArtCache.keys().next().value;
            if (first !== undefined) shapedArtCache.delete(first);
        }
        perArt = {};
        shapedArtCache.set(art, perArt);
    }
    let shaped = perArt[shape + ':' + size];
    if (shaped) return shaped;

    shaped = gdi.CreateImage(size, size);
    const g = shaped.GetGraphics();
    const brush = gdi.Brush(BrushType.Bitmap, art);
    const offset = (size - art.Width) / 2;
    if (offset) brush.Translate(offset, offset);
    g.SetSmoothingMode(SmoothingMode.AntiAlias);
    if (shape === ART_SHAPE.CIRCLE) {
        g.FillEllipse(0, 0, size, size, brush);
    } else {
        g.FillRoundRect(0, 0, size, size, 8, 8, brush);
    }
    shaped.ReleaseGraphics(g);
    perArt[shape + ':' + size] = shaped;
    return shaped;
}

function paintShapedImage(gr, art, x, y, size, shape) {
    if (shape === ART_SHAPE.SQUARE) {
        gr.DrawImage(art, x, y, size, size, 0, 0, art.Width, art.Height, 0, 255);
        return;
    }

    const shaped = getShapedArtBitmap(art, shape, size);
    gr.SetSmoothingMode(SmoothingMode.AntiAlias);
    gr.DrawImage(shaped, x, y, size, size, 0, 0, size, size, 0, 255);
}

/**
 * Requests group album art from disk cache or foobar2000 asynchronously.
 * @param {object} item - Header row item
 * @param {string} artKey - Cache key
 */
function requestGroupArt(item, artKey) {
    if (!g_artLoadEnabled) return;
    const reqKey = groupArtKey(artKey);
    if (requestedArt.has(reqKey) || Math.abs(scrollVelocity) >= 5) return;
    // Already probed and there is no art: never ask again.
    if (groupArtMissing.has(reqKey)) return;
    requestedArt.add(reqKey);
    const diskPath = getArtCachePath(artKey);
    // Group entries carry a prefix in the shared disk index so a track key can
    // never match a group thumbnail (both are bare CRC32 hashes).
    const diskKey = GROUP_DISK_PREFIX + artKey;

    // The disk index is the fast path. A thumbnail written by an earlier
    // session is not indexed yet, so fall back to a single file probe - this
    // runs once per group, not once per frame, because the "no art" verdict
    // below stops the group from being requested again.
    let haveOnDisk = artOnDisk.has(diskKey);
    if (!haveOnDisk) {
        try { haveOnDisk = utils.FileExists(diskPath); } catch (e) { haveOnDisk = false; }
        if (haveOnDisk) {
            artOnDisk.add(diskKey);
            scheduleSaveArtOnDisk();
        }
    }

    if (haveOnDisk) {
        gdi.LoadImageAsyncV2(window.ID, diskPath).then(img => {
            if (img) {
                const cropped = cropResize(img, groupHeaderH);
                setGroupArt(item.title, cropped);
                if (groupShowAlbumBlur) {
                    const bImg = img.Resize(250, 250, 2);
                    if (bImg) {
                        bImg.StackBlur(30);
                        setGroupArtBlur(item.title, bImg);
                    }
                }
                releaseArtRequest(reqKey, false);
                scheduleArtRepaint();
            } else {
                onDiskArtReadFailed(diskKey, diskPath, reqKey, false);
            }
        }, () => { onDiskArtReadFailed(diskKey, diskPath, reqKey, false); });
    } else {
        utils.GetAlbumArtAsyncV2(window.ID, item.handle, groupArtId, false).then(res => {
            if (res && res.image) {
                const thumb = res.image.Resize(CACHE_THUMB_SIZE, CACHE_THUMB_SIZE, 2);
                try {
                    thumb.SaveAs(diskPath, "image/jpeg");
                    artOnDisk.add(diskKey);
                    scheduleSaveArtOnDisk();
                } catch (e) { /* unwritable cache dir - serve from memory */ }
                const cropped = cropResize(res.image, groupHeaderH);
                setGroupArt(item.title, cropped);
                artPathCache.set(reqKey, res.path);
                if (groupShowAlbumBlur) {
                    const bImg = res.image.Resize(250, 250, 2);
                    if (bImg) {
                        bImg.StackBlur(30);
                        setGroupArtBlur(item.title, bImg);
                    }
                }
                releaseArtRequest(reqKey, false);
                scheduleArtRepaint();
            } else {
                // No art: remember the verdict so the group is never probed
                // again. The repaint only replaces the "Loading..." placeholder
                // - the verdict is what stops the request from repeating.
                markArtMissing(groupArtMissing, reqKey);
                releaseArtRequest(reqKey, false);
                scheduleArtRepaint();
            }
        }, () => { markArtMissing(groupArtMissing, reqKey); releaseArtRequest(reqKey, false); scheduleArtRepaint(); });
    }
}

/** Width reserved at the right of a compact group header for the custom right-hand text. */
const COMPACT_HEADER_RIGHT_RESERVE = 160;

/**
 * Width reserved at the right of a standard group header for its trailing metadata column
 * (Date / Total Duration / Total Track), including the inset from the container's right
 * border. 0 for layouts that have no such column. Shared by drawStandardHeaderText (which
 * positions the column) and drawGroupCard (which keeps the chevron / track-count pill clear
 * of it, so the two can never overlap at any panel width).
 * @returns {number} Reserved width in pixels
 */
function getHeaderRightColReserve() {
    if (groupLayout === 0) return 90;   // 80px column + 10px inset
    if (groupLayout === 2) return 110;  // 100px column + 10px inset
    return 0;
}

/**
 * Draws text for compact group header mode.
 * @param {number} contentRightX - Absolute X of the container's content right edge. The
 *   container does not always start at x = 0 (the grid view's expanded-card header strip is
 *   inset), so right-anchored elements must be placed from this edge, never from a width.
 */
function drawCompactHeaderText(gr, item, curY, textX, textW, contentRightX, artistText, albumText, mainColor, subColor, override = null) {
    // Per-layout custom Artist/Title formats take precedence when set.
    artistText = pickHeaderField(override, 'artist', artistText);
    albumText = pickHeaderField(override, 'title', albumText);
    const mainTitle = artistText + (albumText ? " - " + albumText : "");
    const titleW = gr.CalcTextWidth(mainTitle, fontHeader);
    const maxTitleW = textW - (groupShowGenreTag && item.genre ? gr.CalcTextWidth(item.genre, fontSmall) + 25 : 0) - COMPACT_HEADER_RIGHT_RESERVE;

    // Use DrawString for emoji support (DirectWrite)
    gr.DrawString(mainTitle, fontHeader, mainColor, textX, curY,
        Math.max(50, maxTitleW), item.height, sf_lc_e);

    if (groupShowGenreTag && item.genre) {
        const genreW = gr.CalcTextWidth(item.genre, fontSmall) + 12;
        const genreX = textX + Math.min(titleW, Math.max(50, maxTitleW)) + 10;
        if (genreX + genreW < contentRightX - COMPACT_HEADER_RIGHT_RESERVE) {
            gr.FillRoundRect(genreX, curY + (item.height - _scale(14)) / 2, genreW, _scale(14), _scale(3), _scale(3),
                setAlpha(colors.accent, 0x33));
            gr.DrawString(item.genre, fontSmall, colors.accent, genreX, curY, genreW, item.height,
                sf_cc_nt);
        }
    }

    gr.DrawString(item.compactCustom, fontSmall, subColor, contentRightX - COMPACT_HEADER_RIGHT_RESERVE,
        curY, COMPACT_HEADER_RIGHT_RESERVE - 10, item.height, sf_rc_nt);
}

/**
 * Draws text for standard group header layouts (0, 1, 2, 3).
 * @param {number} contentRightX - Absolute X of the container's content right edge. The
 *   container does not always start at x = 0 (the grid view's expanded-card header strip is
 *   inset), so right-anchored elements must be placed from this edge, never from a width.
 */
function drawStandardHeaderText(gr, item, curY, textX, textW, contentRightX, artistText, albumText, titleText, mainColor, subColor, override = null) {
    const subColorVal = groupUseAccent ? colors.accent : colors.groupSub;
    const artistDisp = pickHeaderField(override, 'artist', artistText);
    const albumDisp = pickHeaderField(override, 'title', albumText);
    const dateDisp = pickHeaderField(override, 'date', item.date);
    const durationDisp = pickHeaderField(override, 'duration', item.duration);

    if (groupLayout === 0) { // 2x2 Grid
        const halfH = item.height / 2;
        const col2W = getHeaderRightColReserve() - 10;
        gr.DrawString(artistDisp, fontHeader, mainColor, textX, curY + groupSubPaddingRow1,
            textW - col2W, halfH, sf_lb_e);
        gr.DrawString(albumDisp, fontSmall, colors.groupSub, textX, curY + halfH + groupSubPaddingRow2,
            textW - col2W, halfH, sf_lt_e);
        gr.DrawString(dateDisp, fontSmall, subColorVal, contentRightX - col2W - 10, curY + groupSubPaddingRow1,
            col2W, halfH, sf_rb_nt);
        gr.DrawString(durationDisp, fontSmall, subColorVal, contentRightX - col2W - 10, curY + halfH + groupSubPaddingRow2,
            col2W, halfH, sf_rt_nt);
    } else if (groupLayout === 1) { // 3-Row List
        const thirdH = item.height / 3;
        gr.DrawString(artistDisp, fontHeader, mainColor, textX, curY + groupSubPaddingRow1,
            textW, thirdH, sf_lc_e);
        gr.DrawString(albumDisp, fontSmall, colors.groupSub, textX, curY + thirdH + groupSubPaddingRow1,
            textW, thirdH, sf_lc_e);
        gr.DrawString(item.genre, fontSmall, colors.groupSub, textX, curY + thirdH * 2 + groupSubPaddingRow2,
            textW, thirdH, sf_lc_e);
    } else if (groupLayout === 2) { // 3x2 Grid (Detailed)
        const thirdH = item.height / 3;
        const col2W = getHeaderRightColReserve() - 10;
        const cellH = thirdH;
        const row0Y = curY + groupSubPaddingRow1;
        const row1Y = curY + thirdH + groupSubPaddingRow1;
        const row2Y = curY + thirdH * 2 + groupSubPaddingRow2;
        gr.DrawString(artistDisp, fontHeader, mainColor, textX, row0Y,
            textW - col2W, cellH, sf_lc_e);
        gr.DrawString(albumDisp, fontSmall, colors.groupSub, textX, row1Y,
            textW - col2W, cellH, sf_lc_e);
        gr.DrawString(item.genre, fontSmall, colors.groupSub, textX, row2Y,
            textW - col2W, cellH, sf_lc_e);
        gr.DrawString(dateDisp, fontSmall, subColorVal, contentRightX - col2W - 10, row0Y,
            col2W, cellH, sf_rc_nt);
        gr.DrawString(durationDisp, fontSmall, subColorVal, contentRightX - col2W - 10, row1Y,
            col2W, cellH, sf_rc_nt);
        const trackText = item.trackCount + (item.trackCount === 1 ? " track" : " tracks");
        gr.DrawString(trackText, fontSmall, subColorVal, contentRightX - col2W - 10,
            row2Y, col2W, cellH, sf_rc_nt);
    } else if (groupLayout === 3) { // Single Line: "Artist - Album (Year)"
        // Composed from the per-layout customizable fields (Artist / Album /
        // Date) on a single line using the larger header font. The year is
        // extracted from the Date value for a clean "(Year)" look, falling
        // back to the raw date string when no 4-digit year is present.
        const rawYear = /(?:^|\D)(\d{4})(?:\D|$)/.exec(dateDisp);
        const yearText = rawYear ? rawYear[1] : (dateDisp || '');
        const singleLine = (artistDisp ? artistDisp : '') +
            (albumDisp ? " - " + albumDisp : '') +
            (yearText ? " (" + yearText + ")" : '');
        gr.DrawString(singleLine, fontHeaderLarge, mainColor, textX,
            curY + (item.height - 34) / 2 + groupSubPaddingRow1, textW, 34, sf_lc_e);
    }
}

/**
 * Draws a single track row including selection, playing indicator, art, columns, and dividers.
 */
function drawTrackRow(gr, item, curY, listW, timeW, ratingW, customAreaW, listH, x0 = 0, gridExpanded = false) {
    // Per-album blur for rows
    if (groupingEnabled && groupShowAlbumBlur) {
        const blurArt = groupArtBlurCache.get(item.groupTitle);
        const sliceOffset = groupHeaderH + (item.groupCount - 1) * rowH;
        if (blurArt) {
            drawSeamlessCoverImage(gr, blurArt, 0, curY, listW, item.height,
                listW, item.totalGroupHeight, sliceOffset, groupRowBlurOpacity);
        }
    }

    // Flow mode art background
    drawFlowModeBackground(gr, item, curY, listW);

    // Selection highlight
    drawTrackSelection(gr, item, curY, listW, x0);

    // Adaptive selection text: styles that paint the row with the OPAQUE
    // accent fill (style 0, or style 2 with "accent" fill) need the text to
    // flip black/white based on the accent's brightness, like the currently
    // playing highlight already does. Null = keep the theme colors.
    // The playing-track state overrides this (its own text is already adaptive
    // against its own fill).
    const selText = (selectedIndices.has(item.trackIdx) &&
            (selectionStyle === 0 || (selectionStyle === 2 && selectionAccentBorder)))
        // Must read the same per-row accent the fill uses (drawTrackSelection), or
        // the text contrast is computed against a different color than it sits on.
        ? getTextColorForBg(resolveRowAccent(item))
        : null;

    // Find mode highlight (v15.4: matches ANY rendered line in enhanced modes).
    // searchFilterLower is the pre-lowercased query (see rowMatchesFind) - no
    // per-row toLowerCase() allocation on the paint thread.
    if (findMode && searchFilter &&
        rowMatchesFind(item, searchFilterLower)) {
        gr.FillSolidRect(x0, curY, listW - x0, item.height, setAlpha(colors.accent, 0x33));
    }

    // Playing track indicator.
    // A handle comparison alone matches EVERY copy of a duplicated track, so
    // the resolved instance is used when the playing item is in this playlist;
    // the identity test remains only as the fallback for the case where the
    // panel shows a different playlist that happens to contain the same file.
    let isPlayingTrack = false;
    let playingTextColor = colors.txt;
    const playingIdx = getPlayingTrackIndex();
    if (playingIdx !== -1 ? item.trackIdx === playingIdx
                          : (playingTrackHandle && item.handle.Compare(playingTrackHandle))) {
        isPlayingTrack = true;
        // Captured here so the progress timer can repaint this row alone. May be
        // stale after a scroll, which only costs a bounded RepaintRect until the
        // next paint refreshes it.
        g_playingRowRect = { x: x0, y: curY, w: listW - x0, h: item.height };

        // Prefer this row's OWN artwork accent. refreshPlayingAccent() lands
        // asynchronously, so the shared extractedAccentColor is still null (or the
        // previous track's) on the first paint after a double-click.
        const rowArtAccent = getRowAccentColor(item.handle, item);
        const artAccent = rowArtAccent !== null ? rowArtAccent : extractedAccentColor;

        // Style 1 paints the row in the artwork accent, but ONLY when one actually
        // exists - otherwise it falls back to colors.playingHighlight. Comparing
        // against colors.accent would be wrong: with the sticky fallback the global
        // accent now equals the artwork color, so that test never distinguished
        // "has artwork accent" from "does not".
        const useArtAccent = playingTrackStyle === 1 && artAccent !== null;
        const accent = useArtAccent ? artAccent : colors.playingHighlight;
        playingTextColor = getTextColorForBg(accent);

        if (useArtAccent) {
            gr.FillSolidRect(x0, curY, listW - x0, item.height, accent);
        } else if (playingTrackStyle === 2) {
            gr.SetSmoothingMode(SmoothingMode.AntiAlias);
            gr.FillRoundRect(x0, curY, listW - x0, item.height, 4, 4, colors.playingHighlight);
        } else {
            gr.FillSolidRect(x0, curY, listW - x0, item.height, colors.playingHighlight);
        }

        // Playing-row progress: a translucent full-height wipe over the row fill but
        // UNDER all row content (indicator, art, title, rating, time, dividers), so it
        // tints the background instead of washing out what the user reads.
        // playingTextColor is the black/white picked against this row's own fill, so
        // the wipe reads on any background and under all three playing styles. It
        // spans the row rect (x0..listW) in list mode AND inside a grid card, so the
        // fill always begins at the track row's own left edge.
        if (showPlayingProgress && playProgressFrac > 0) {
            const wipeW = listW - x0;
            if (wipeW > 0) {
                gr.FillSolidRect(x0, curY, Math.round(wipeW * playProgressFrac), item.height,
                    setAlpha(playingTextColor, LAYOUT.PLAY_PROGRESS_FILL_ALPHA));
            }
        }

        drawPlayingIndicator(gr, curY, item.height, playingTextColor, x0, gridExpanded);
    } else {
        if (hoverSelect) {
            // Hover-select: render a checkbox in the index column center.
            const box = 14;
            const bx = x0 + LAYOUT.ART_OFFSET + 15 - box / 2;
            const by = curY + (item.height - box) / 2;
            const checked = selectedIndices.has(item.trackIdx);
            const over = (hoverCheckboxIndex === item.trackIdx);
            gr.SetSmoothingMode(SmoothingMode.AntiAlias);
            gr.FillRoundRect(bx, by, box, box, 3, 3,
                checked ? colors.accent : (over ? setAlpha(colors.accent, 90) : colors.border));
            if (!checked) {
                gr.DrawRoundRect(bx, by, box - 1, box - 1, 3, 3, 1,
                    over ? colors.accent : colors.border);
            }
            gr.GdiDrawText('\u2713', fontSmall,
                checked ? (isColorBright(colors.accent) ? RGB(255,255,255) : RGB(0,0,0))
                        : setAlpha(colors.txtDim, over ? 255 : 80),
                bx, by - 1, box, box, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
        } else {
            // Queue index "(N)" renders in the rating color so queued tracks stand out;
            // other index styles keep the theme text color.
            const isQueuedIndex = item.indexText.startsWith('(');
            gr.GdiDrawText(item.indexText, gridExpanded ? fontIndexGrid : fontIndex,
                isQueuedIndex ? colors.rating : (selText || colors.txtDim),
                x0 + LAYOUT.ART_OFFSET, curY, 36,
                item.height, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
        }
    }

    // Track art (Spotify view)
    let trackTextX = x0 + LAYOUT.INDEX_OFFSET;
    if (showTrackArt) {
        trackTextX = drawTrackRowArt(gr, item, curY, listW, trackTextX);
    }

    // Love column
    if (showLoveColumn) {
        drawLoveColumn(gr, item, curY, trackTextX, selText);
        trackTextX += LAYOUT.LOVE_W;
    }

    // Track title - Use DrawString for emoji support (DirectWrite).
    // Row Layout v15.4: enhanced modes render the prebuilt item.lines stack
    // inside precomputed line boxes; Single-Line keeps the legacy full-height
    // draw for bit-parity with v15.3.
    const infoW = listW - trackTextX - 5 - (showTimeColumn ? timeW : 0) -
                  (showRatingColumn ? ratingW : 0) - customAreaW;
    const trackTitleColor = isPlayingTrack ? playingTextColor : (selText || colors.txt);
    if ((rowLayout !== ROW_LAYOUT.SINGLE && item.lines && item.lines.length > 1 &&
         rowLineBoxes.length >= item.lines.length) ||
        (item.lines && item.lines.length === 1 && rowLayoutCustomActive)) {
        const baseAdaptive = isPlayingTrack || selText !== null;
        for (let li = 0; li < item.lines.length; li++) {
            if (item.lines.length === 1) {
                gr.DrawString(item.lines[li], rowLineFonts[li] || fontMain,
                    trackTitleColor, trackTextX, curY, infoW, item.height, sf_lc_e);
            } else {
                const box = rowLineBoxes[li];
                if (!box || !item.lines[li]) continue;
                gr.DrawString(item.lines[li], rowLineFonts[li] || fontMain,
                    getRowLineColor(li, trackTitleColor, baseAdaptive),
                    trackTextX, curY + box.y, infoW, box.h, sf_lc_e);
            }
        }
    } else {
        gr.DrawString(item.title, fontMain, trackTitleColor, trackTextX, curY, infoW, item.height,
            sf_lc_e);
    }

    // Custom columns - Use DrawString for emoji support (DirectWrite).
    // Drawn left-to-right in the region right of the title and left of the
    // rating/time block, each with its own horizontal alignment.
    if (showCustomColumn && customColumns.length) {
        let cx = listW - (showTimeColumn ? timeW : 0) -
                 (showRatingColumn ? ratingW : 0) - getCustomColumnsTotalWidth();
        const colColor = isPlayingTrack ? playingTextColor : (selText || colors.txtDim);
        for (let ci = 0; ci < customColumns.length; ci++) {
            const col = customColumns[ci];
            const sf = col.align === 1 ? sf_cc_e : col.align === 2 ? sf_rc_e : sf_lc_e;
            const val = item.customCols ? item.customCols[ci] : "";
            gr.DrawString(val, fontMain, colColor, cx, curY, col.width, item.height, sf);
            cx += col.width;
        }
    }

    // Rating column
    if (showRatingColumn) {
        drawRatingColumn(gr, item, curY, listW, timeW, ratingW, playingTextColor, selText);
    }

    // Time column
    if (showTimeColumn) {
        gr.GdiDrawText(item.time, fontMain,
            isPlayingTrack ? playingTextColor : (selText || colors.txt),
            listW - timeW - 10, curY, timeW, item.height,
            DT_VCENTER | DT_RIGHT | DT_SINGLELINE);
    }

    // Artist Top Tracks ★ indicator — drawn LAST as a top-level overlay so the
    // gold bar + glyph stay visible even on the currently playing track row.
    drawTopTrackIndicator(gr, item, curY, x0);

    // Row dividers
    if (showRowDividers) {
        gr.DrawLine(x0 + LAYOUT.ART_OFFSET, curY + item.height - _scale(1), listW - LAYOUT.ART_OFFSET,
            curY + item.height - 1, 1, setAlpha(colors.border, rowDividerOpacity));
    }

}

/**
 * Draws the Artist Top Tracks ★ indicator for a track row as a TOP-LEVEL
 * overlay. Called LAST in drawTrackRow (after the selection and playing-track
 * backgrounds), so the rating-gold left bar + star glyph are never obscured by
 * the background fill of the currently playing track row.
 * Matching uses the canonical keys precomputed at metadata-eval + row-build
 * time; per-frame work is a version check + O(1) Set membership (no regex).
 * Rows built while the feature was off hold empty keys, so isTopTrack resolves
 * false (re-resolved once after the index becomes ready via the version bump).
 *
 * Inside an expanded grid card the row's x0 IS the card's left edge
 * (card.expandX = LAYOUT.GRID_PAD), so drawing the bar at the bare x0 put it
 * straight on top of the card's 1px rounded border; because the last row's
 * bottom is exactly the card's bottom, its bar also painted over the bottom-left
 * corner arc. The badge is therefore inset past the stroke and clamped to the
 * card's straight (non-rounded) section. List mode (x0 === 0) is unchanged.
 * @param {GdiGraphics} gr - Graphics context
 * @param {object} item - Track row item
 * @param {number} curY - Screen Y position of the row
 * @param {number} x0 - Row left edge (card-local for grid-expanded rows)
 */
function drawTopTrackIndicator(gr, item, curY, x0) {
    if (!showTopTracks || !topTracksIndexReady) return;
    if (item.isTopTrackVersion !== topTracksIndexVersion) {
        item.isTopTrack = isTopTrack(item.topArtistKeys, item.topTitleKey);
        item.isTopTrackVersion = topTracksIndexVersion;
    }
    if (!item.isTopTrack) return;

    let barX = x0, barY = curY, barW = 3, barH = item.height;
    const card = g_gridCardClip;
    if (card) {
        const inset = 2; // clear the card's 1px border stroke
        barX = card.x + inset;
        const straightTop = card.y + card.round;
        const straightBottom = card.y + card.h - card.round;
        barY = Math.max(curY, straightTop);
        barH = Math.min(curY + item.height, straightBottom) - barY;
    }
    if (barH <= 0) return;

    // Top track indicator 
    // gr.FillSolidRect(barX, barY, barW, barH, colors.rating);
            gr.GdiDrawText('\u2605', fontSmall, colors.rating, barX, barY, _scale(11), barH,
        DT_CENTER | DT_VCENTER | DT_SINGLELINE);
}

/**
 * Draws the flow mode background (transparent album art) for a track row.
 */
function drawFlowModeBackground(gr, item, curY, listW) {
    if (!flowMode) return;
    const tArt = getTrackArt(item.handle, item);
    if (tArt) {
        drawCoverImage(gr, tArt, 0, curY, listW, item.height, flowModeOpacity);
    } else if (!trackArtMissing.has(itemArtKey(item))) {
        ensureTrackArt(item.handle);
    }
}

/**
 * Draws the selection FILL for a track row (14.5 two-phase selection rendering).
 * Border styles (1 and 3) no longer draw their outline here — the outline is
 * drawn ONCE per contiguous run of selected rows by drawSelectionRunBorders(),
 * so adjacent selected rows no longer stack borders into doubled lines across
 * their shared edge. Style 4 (new) is a Spotify-style left accent bar, which
 * merges seamlessly across rows by construction.
 */
function drawTrackSelection(gr, item, curY, listW, x0 = 0) {
    if (!selectedIndices.has(item.trackIdx)) return;

    // Prefer this row's own artwork accent over the global one. On a double-click
    // the selection repaint happens BEFORE playback starts, so the global accent
    // is still null (or the previous track's) and the row flashes the default blue.
    const accent = resolveRowAccent(item);

    if (selectionStyle === 0) {
        gr.FillSolidRect(x0, curY, listW - x0, item.height, accent);
    } else if (selectionStyle === 1) {
        // Subtle block fill; outline drawn per merged run (see drawSelectionRunBorders).
        gr.FillSolidRect(x0, curY, listW - x0, item.height, setAlpha(colors.sel, 0x88));
    } else if (selectionStyle === 2) {
        // Rounded rectangle fill
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        const selColor = selectionAccentBorder ? accent : colors.sel;
        gr.FillRoundRect(x0, curY, listW - x0, item.height, 4, 4, selColor);
    } else if (selectionStyle === 3) {
        // Rounded style: subtle fill + outline per merged run (not per row).
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        gr.FillRoundRect(x0, curY, listW - x0, item.height, 4, 4, setAlpha(colors.sel, 0x66));
    } else if (selectionStyle === 4) {
        // Left accent bar + subtle fill. Adjacent rows' bars touch seamlessly,
        // so a multi-row selection reads as one continuous bar with no seams.
        gr.FillSolidRect(x0, curY, listW - x0, item.height, setAlpha(colors.sel, 0x88));
        gr.FillSolidRect(x0, curY, 3, item.height, accent);
    } else if (selectionStyle === 5 || selectionStyle === 6) {
        // legacy PER-ROW border styles (the pre-14.5 look). Each selected
        // row draws its own outline; adjacent rows intentionally stack strokes
        // across their shared edge — offered as an explicit option now.
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        const borderColor = selectionAccentBorder ? accent : setAlpha(RGB(255, 255, 255), 128);
        if (selectionStyle === 5) {
            gr.DrawRect(x0, curY, listW - x0 - 1, item.height - 1, 1, borderColor);
        } else {
            gr.DrawRoundRect(x0, curY, listW - x0 - 1, item.height - 1, 4, 4, 1, borderColor);
        }
    }
}

/**
 * Draws ONE border per contiguous run of selected rows (14.5). Replaces the
 * previous per-row DrawRect/DrawRoundRect, whose strokes stacked into visually
 * thicker lines between adjacent selected rows. Run merging happens inline in
 * drawTrackRows / drawGroupCard: a run continues only while rows are
 * pixel-adjacent (prev bottom === next top), so a group header, card, or
 * unselected row naturally breaks the run.
 * @param {GdiGraphics} gr - Graphics context
 * @param {Array<{x0:number,w:number,yTop:number,yBottom:number,accent:?number}>} runs
 * @param {number} accent - Fallback accent for runs that carry none
 */
function drawSelectionRunBorders(gr, runs, accent) {
    if (!runs || runs.length === 0) return;
    gr.SetSmoothingMode(SmoothingMode.AntiAlias);
    for (let i = 0; i < runs.length; i++) {
        const r = runs[i];
        const h = r.yBottom - r.yTop;
        if (h <= 0) continue;
        const runAccent = (r.accent !== undefined && r.accent !== null) ? r.accent : accent;
        const borderColor = selectionAccentBorder ? runAccent : setAlpha(RGB(255, 255, 255), 128);
        if (selectionStyle === 3) {
            const rad = Math.min(4, Math.floor(h / 2));
            gr.DrawRoundRect(r.x0, r.yTop, r.w - 1, h - 1, rad, rad, 1, borderColor);
        } else {
            gr.DrawRect(r.x0, r.yTop, r.w - 1, h - 1, 1, borderColor);
        }
    }
}

/**
 * Draws the playing track indicator (spectrum bars or play icon).
 */
function drawPlayingIndicator(gr, curY, height, textColor, x0 = 0, gridExpanded = false) {
    if (showSpectrum) {
        drawSpectrumBars(gr, 6 + x0 + LAYOUT.ART_OFFSET, curY - 4, 20, height, textColor);
    } else {
            gr.GdiDrawText('\u25B6', gridExpanded ? fontIndexGrid : fontIndex, textColor, x0 + LAYOUT.ART_OFFSET, curY, _scale(27), height,
            DT_CENTER | DT_VCENTER | DT_SINGLELINE);
    }
}

/**
 * Draws track art for Spotify view mode.
 * @returns {number} Updated trackTextX position
 */
function drawTrackRowArt(gr, item, curY, listW, startX) {
    // v15.4: art derives from row height (ART_PAD preserves the legacy -6 at
    // 30px rows and scales the art up for Two-/Three-Row heights).
    const tArtSize = item.height - 2 * LAYOUT.ART_PAD;
    const artX = startX;
    const artY = curY + LAYOUT.ART_PAD;
    const tArt = getTrackArt(item.handle, item);

    if (tArt) {
        paintShapedImage(gr, tArt, artX, artY, tArtSize, trackArtShape);
    } else if (requestedArt.has(itemArtKey(item))) {
        gr.DrawRect(artX, artY, tArtSize, tArtSize, 1, setAlpha(colors.border, 0x44));
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        gr.GdiDrawText("Loading...", fontSmall, setAlpha(colors.txtDim, 180),
            artX, artY, tArtSize, tArtSize, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
    } else {
        gr.DrawRect(artX, artY, tArtSize, tArtSize, 1, setAlpha(colors.border, 0x44));
        if (!trackArtMissing.has(itemArtKey(item))) ensureTrackArt(item.handle);
    }
    return startX + tArtSize + 10;
}

/**
 * Draws the love/mood column with heart icon.
 * The heart is blitted from the rasterised glyph cache: one text layout per
 * variant at font-build time, no per-row layout work during playback.
 * @param {number|null} [selText=null] - Adaptive selection text color (14.6);
 *     used for the unloved (dim) glyph when the row has an accent fill.
 */
function drawLoveColumn(gr, item, curY, startX, selText = null) {
    const isOverThisLove = (isHoverLove && hoverRatingIndex === item.trackIdx);
    const isLoved = isOverThisLove ? !item.loved : item.loved;
    const heartCol = isLoved ? colors.love : (selText || colors.txtDim);
    const img = glyphCacheGet(isLoved ? heartGlyph : heartEmptyGlyph, heartCol, item.height,
        isLoved ? heartW : heartEmptyW);
    if (!img) {
        gr.GdiDrawText(isLoved ? heartGlyph : heartEmptyGlyph, fontRating, heartCol, startX, curY,
            LAYOUT.LOVE_W, item.height, DT_VCENTER | DT_CENTER | DT_SINGLELINE);
        return;
    }
    gr.DrawImage(img, startX + (LAYOUT.LOVE_W - img.Width) / 2, curY, img.Width, img.Height,
        0, 0, img.Width, img.Height);
}

    /**
     * Draws the rating column with star icons.
     *
     * Glyph strings and widths come from the precomputed tables built in
     * updateLayout - no string building or text measurement on the paint path.
     * The glyphs themselves are blitted from the rasterised cache, so no table
     * lookup ever creates a text layout either: the layout work is PUA glyphs in
     * the Fluent icon font and it used to be re-run per row per frame (see
     * g_glyphCache), which is what made the icon set unresponsive during playback.
     */
    function drawRatingColumn(gr, item, curY, listW, timeW, ratingW, playingTextColor, selText = null) {
        const ratingStart = listW - (showTimeColumn ? timeW : 0) - ratingW;
        const starsX = ratingStart + (ratingW - totalStarsW) / 2;
        const isHoverCol = (hoverRatingIndex === item.trackIdx &&
            m_x >= ratingStart && m_x <= listW - (showTimeColumn ? timeW : 0));

        const curRating = isHoverCol
            ? (m_x < starsX ? 0 : Math.min(5, Math.max(1, Math.ceil((m_x - starsX) / (totalStarsW / 5)))))
            : item.rating;

        const haloPad = 4;
        const haloY = curY + (item.height - 24) / 2;
        const haloW = totalStarsW + haloPad * 2;
        const haloH = 24;
        const haloColor = isColorBright(colors.rating) ? RGB(0, 0, 0) : RGB(255, 255, 255);
        gr.FillRoundRect(starsX - haloPad, haloY, haloW, haloH, 12, 12, setAlpha(haloColor, 50));

        const n = Math.max(0, Math.min(5, curRating));
        const filledImg = glyphCacheGet(starFilledStr[n], colors.rating, item.height, starFilledW[n]);
        if (filledImg) {
            gr.DrawImage(filledImg, starsX, curY, filledImg.Width, filledImg.Height,
                0, 0, filledImg.Width, filledImg.Height);
        } else {
            gr.GdiDrawText(starFilledStr[n], fontRating, colors.rating, starsX, curY,
                totalStarsW, item.height, DT_VCENTER | DT_LEFT | DT_SINGLELINE);
        }

        const filledW = starFilledW[n];
        // Empty (unfilled) stars: on an accent-filled selected row the adaptive
        // selection color keeps them readable (14.6); otherwise the playing/theme
        // text color as before.
        const emptyStarCol = selText || playingTextColor;
        const emptyImg = glyphCacheGet(starEmptyStr[n], setAlpha(emptyStarCol, 128), item.height,
            Math.max(1, totalStarsW - starFilledW[n]));
        if (emptyImg) {
            gr.DrawImage(emptyImg, starsX + filledW, curY, emptyImg.Width, emptyImg.Height,
                0, 0, emptyImg.Width, emptyImg.Height);
        } else {
            gr.GdiDrawText(starEmptyStr[n], fontRating, setAlpha(emptyStarCol, 128),
                starsX + filledW, curY, totalStarsW, item.height,
                DT_VCENTER | DT_LEFT | DT_SINGLELINE);
        }
    }

/**
 * Draws the selection marquee rectangle.
 */
function drawSelectionMarquee(gr) {
    if (!isSelecting) return;
    const marqueeX = Math.min(mouseDownX, m_x);
    const marqueeY = Math.min(mouseDownY, m_y);
    const marqueeW = Math.abs(m_x - mouseDownX);
    const marqueeH = Math.abs(m_y - mouseDownY);
    gr.FillSolidRect(marqueeX, marqueeY, marqueeW, marqueeH, setAlpha(colors.accent, 0x33));
    gr.DrawRect(marqueeX, marqueeY, marqueeW, marqueeH, 1, colors.accent);
}

/**
 * Draws the middle-click auto-scroll indicator icon.
 */
function drawMiddleClickIndicator(gr) {
    if (!isAutoScrollMode) return;
    const indSize = 44;
    const indX = ww - indSize - 16;
    const indY = wh - footerH - indSize - 16;
    gr.SetSmoothingMode(SmoothingMode.AntiAlias);
    gr.FillRoundRect(indX, indY, indSize, indSize, _scale(6), _scale(6), setAlpha(RGB(0, 0, 0), 200));
            gr.DrawRoundRect(indX, indY, indSize, indSize, _scale(6), _scale(6), _scale(1), colors.accent);
            gr.GdiDrawText('\u2195', fontSmall, colors.accent, indX, indY - _scale(2), indSize, indSize,
        DT_CENTER | DT_VCENTER | DT_SINGLELINE);
}

/**
 * Draws the incremental search overlay indicator.
 */
function drawIncrementalSearch(gr, listH) {
    if (!incSearchString) return;
    const isW = gr.CalcTextWidth("Searching: " + incSearchString, fontHeader) + _scale(15);
    const isH = _scale(27);
    gr.FillRoundRect((ww - isW) / 2, wh - footerH - _scale(45), isW, isH, _scale(8), _scale(8),
        setAlpha(colors.bg, 230));
    gr.DrawRoundRect((ww - isW) / 2, wh - footerH - _scale(45), isW, isH, _scale(8), _scale(8), _scale(1), colors.accent);
    gr.DrawString("Searching: " + incSearchString, fontHeader, colors.accent, 0,
        wh - footerH - _scale(45), ww, isH,
        sf_cc_nt);
}

/**
 * Wraps the status toast text so that every produced line fits maxTextW. Words wider than the
 * available column are broken character by character, so nothing is ever clipped: a long
 * playlist name or the batch-scan counters always render in full. The result is cached until
 * the message, the available width or the font changes, so the measuring pass does not run on
 * every paint of a toast that lives for seconds.
 * @param {GdiGraphics} gr - Graphics context
 * @param {string} text - Toast message text
 * @param {number} maxTextW - Widest the text may be before it must wrap, in pixels
 * @returns {{lines: Array<string>, lineWidths: Array<number>, lineH: number}} Wrapped lines,
 *   each line's measured width in pixels, and the per-line height
 */
function wrapStatusToastText(gr, text, maxTextW) {
    if (g_statusToastMetrics && g_statusToastMetrics.text === text &&
        g_statusToastMetrics.maxWidth === maxTextW &&
        g_statusToastMetrics.font === fontSmall) {
        return g_statusToastMetrics;
    }

    const lines = [];
    let current = '';
    let currentWidth = 0;
    for (const word of String(text).split(/(\s+)/).filter(w => w.length > 0)) {
        const wordWidth = gr.CalcTextWidth(word, fontSmall);
        if (current !== '' && currentWidth + wordWidth > maxTextW) {
            lines.push(current.trimEnd());
            current = '';
            currentWidth = 0;
        }
        if (wordWidth <= maxTextW) {
            current += word;
            currentWidth += wordWidth;
            continue;
        }
        // for...of iterates by code point, keeping surrogate pairs intact
        for (const ch of word) {
            const chWidth = gr.CalcTextWidth(ch, fontSmall);
            if (current !== '' && currentWidth + chWidth > maxTextW) {
                lines.push(current.trimEnd());
                current = '';
                currentWidth = 0;
            }
            current += ch;
            currentWidth += chWidth;
        }
    }
    if (current !== '' || lines.length === 0) lines.push(current.trimEnd());

    const lineWidths = [];
    for (let i = 0; i < lines.length; i++) {
        lineWidths.push(gr.CalcTextWidth(lines[i], fontSmall));
    }

    g_statusToastMetrics = {
        text: text,
        maxWidth: maxTextW,
        font: fontSmall,
        lines: lines,
        lineWidths: lineWidths,
        lineH: Math.max(1, fontSmall.Height),
    };
    return g_statusToastMetrics;
}

/**
 * Draws the bottom-center status overlay: a transient toast for
 * showStatusMessage() text, or - while a batch art scan runs - a
 * state-driven progress pill (counters + progress bar) that stays visible
 * for the whole scan and can never expire mid-scan. Painted last in
 * on_paint so it sits above the header, switcher overlay and fade layers.
 * Long messages (a long playlist name, the batch-scan counters) wrap onto as many
 * lines as they need instead of being truncated.
 * @param {GdiGraphics} gr - Graphics context
 */
function drawStatusOverlay(gr) {
    if (!isBatchArtScanning && !statusMessage) return;

    const scanning = isBatchArtScanning;
    const text = scanning
        ? `Scanning album art: ${batchArtScanCurrent}/${batchArtScanTotal} - ` +
          `${batchArtScanFetched} fetched, ${batchArtScanCached} cached, ${batchArtScanFailed} failed`
        : statusMessage;

    const padX = 14;
    const padY = 6;
    const margin = 12;
    const radius = 8;
    // `ww - margin * 2` goes NEGATIVE in a very narrow panel - clamp before it is used
    // both as the wrap width and as the pill width.
    const maxPillW = Math.max(1, ww - margin * 2);
    const wrapped = wrapStatusToastText(gr, text, Math.max(20, maxPillW - padX * 2));

    // The pill must fit between the header and the footer, so its height is clamped to the
    // space that is actually available. When the message needs more room than the panel has
    // (a very short panel), the pill keeps every line that fits and drops the surplus.
    const barPad = scanning ? 8 : 0;
    const spaceTop = headerH;
    const spaceBottom = wh - footerH - margin;
    const pillH = Math.max(1, Math.min(spaceBottom - spaceTop,
        Math.max(scanning ? 34 : 30, wrapped.lines.length * wrapped.lineH + padY * 2 + barPad)));
    const lineCount = Math.max(1, Math.min(wrapped.lines.length,
        Math.floor((pillH - padY * 2 - barPad) / wrapped.lineH)));
    // Size the pill to the widest line that is actually visible.
    let widestLineW = 0;
    for (let i = 0; i < lineCount; i++) {
        widestLineW = Math.max(widestLineW, wrapped.lineWidths[i]);
    }
    const pillW = Math.max(1, Math.min(maxPillW, widestLineW + padX * 2));
    const pillX = Math.round((ww - pillW) / 2);
    const pillY = Math.max(spaceTop, Math.min(spaceBottom - pillH,
        wh - footerH - pillH - margin - (g_processing.active ? LAYOUT.PROC_BAR_H : 0)));
    // Every dimension must be a positive, finite, on-panel value BEFORE drawing:
    // pillY goes negative when the panel is shorter than the pill, and both feed
    // FillRoundRect/DrawRoundRect, which throw "Arc argument has invalid value"
    // on a non-positive width/height (the same class of crash already guarded
    // in drawGroupCard). The radius must also stay strictly inside the rect.
    if (!(pillW > 1) || !(pillH > 1) || !isFinite(pillW) || !isFinite(pillH)) return;
    const pillR = Math.max(1, Math.min(radius, Math.floor(pillW / 2), Math.floor(pillH / 2)));

    gr.FillRoundRect(pillX, pillY, pillW, pillH, pillR, pillR, setAlpha(colors.bg, 235));
    gr.DrawRoundRect(pillX, pillY, pillW, pillH, pillR, pillR, 1, setAlpha(colors.accent, 160));

    // One DT_SINGLELINE draw per wrapped line, each in a band of exactly lineH. The text is
    // therefore positioned entirely by this code - no reliance on the renderer's own
    // multi-line spacing, and no ellipsis: wrapStatusToastText() guarantees every line fits.
    const textW = Math.max(1, pillW - padX * 2);
    const textTop = pillY + (pillH - barPad - lineCount * wrapped.lineH) / 2;
    for (let i = 0; i < lineCount; i++) {
        gr.GdiDrawText(wrapped.lines[i], fontSmall, colors.txt,
            pillX + padX, textTop + i * wrapped.lineH, textW, wrapped.lineH,
            DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
    }

    // Progress bar - driven by the live counters, so the display refreshes
    // with the same cadence as the scan bookkeeping (every 10 items).
    if (scanning && batchArtScanTotal > 0) {
        const barW = pillW - padX * 2;
        const barX = pillX + padX;
        const barY = pillY + pillH - 7;
        const frac = Math.max(0, Math.min(1, batchArtScanCurrent / batchArtScanTotal));
        gr.FillSolidRect(barX, barY, barW, 4, setAlpha(colors.txtDim, 80));
        gr.FillSolidRect(barX, barY, Math.max(1, Math.round(barW * frac)), 4, colors.accent);
    }
}

/**
 * Draws the drag-and-drop insertion line.
 */
function drawDragInsertionLine(gr, listW) {
    if (!isReordering || dragTargetYVisual === -1) return;
    if (dragTargetYVisual >= headerH && dragTargetYVisual <= wh - footerH) {
        gr.FillSolidRect(LAYOUT.ART_OFFSET, Math.floor(dragTargetYVisual) - 1,
            listW - 16, 2, colors.accent);
    }
}

/**
 * Geometry of the main scrollbar thumb - the single source of truth shared by
 * the paint path, the drag handler and track-click paging (mirrors
 * getSwitcherScrollThumb).
 * @param {number} listH - Viewport height of the track list
 * @returns {{visible:boolean,x:number,w:number,y:number,h:number,trackTop:number,trackH:number}}
 */
function getMainScrollThumb(listH) {
    const visible = totalContentHeight > listH;
    const w = LAYOUT.MAIN_SCROLL_NORMAL_W;
    const h = visible ? Math.max(40, (listH / totalContentHeight) * listH) : listH;
    const denom = visible ? (totalContentHeight - listH) : 1;
    const y = Math.floor(headerH + (scrollOffset / denom) * (listH - h));
    return { visible, x: ww - w, w, y, h, trackTop: headerH, trackH: listH };
}

/**
 * Scrolls the track list one full viewport toward the given direction - the
 * classic scrollbar behavior for a click on the track above/below the thumb.
 * @param {number} dir - -1 to scroll up, 1 to scroll down
 */
function pageScroll(dir) {
    const listH = wh - headerH - footerH;
    const maxScroll = Math.max(0, totalContentHeight - listH);
    const next = Math.max(0, Math.min(maxScroll, scrollOffset + dir * listH));
    if (next === scrollOffset) return;
    scrollVelocity = 0;
    scrollOffset = scrollTarget = next;
    // Re-arm the art pumps for the new viewport, as the wheel handler does.
    artPumpTried = null;
    pumpVisibleRowArt();
    loadVisibleGridArt();
    window.Repaint();
}

/**
 * Draws the vertical scrollbar.
 */
function drawScrollbar(gr, listH) {
    const t = getMainScrollThumb(listH);
    if (!t.visible) return;

    const scrollColor = (isHoverScroll || isDraggingScroll) ? colors.scrollHover : colors.scroll;

    if (isHoverScroll || isDraggingScroll || scrollAlpha > 0) {
        scrollAlpha = Math.min(255, scrollAlpha + LAYOUT.SCROLL_FADE_SPEED);
    } else if (scrollAlpha > 0) {
        scrollAlpha = Math.max(0, scrollAlpha - LAYOUT.SCROLL_FADE_SPEED);
    }
    if (scrollAlpha > 0) {
        gr.FillSolidRect(t.x, t.y, t.w, t.h, setAlpha(scrollColor, scrollAlpha));
    }
}

/**
 * Draws the header bar with background, search bar, title, and buttons.
 */
function drawHeader(gr, listH) {
    const headerBg = isDark ? RGB(35, 35, 35) : RGB(240, 240, 240);

    if (headerFooterSolid) {
        gr.FillSolidRect(0, 0, ww, headerH, colors.bg);
    }

    if (headerFooterBlur && bgImg) {
        drawSeamlessCoverImage(gr, bgImg, 0, 0, ww, headerH, ww, wh, 0, blurredBgOpacity);
    } else if (headerFooterAccent && extractedAccentColor !== null) {
        gr.FillSolidRect(0, 0, ww, headerH, extractedAccentColor);
    } else if (headerStyle === 0) {
        gr.FillSolidRect(0, 0, ww, headerH, headerBg);
    } else if (headerStyle === 1) {
        gr.FillSolidRect(0, 0, ww, headerH, headerBg);
        gr.FillGradRect(0, 0, ww, headerH, 90,
            setAlpha(colors.accent, headerGradientOpacity), setAlpha(colors.accent, 0));
    } else if (headerStyle === 2) {
        gr.FillSolidRect(0, 0, ww, headerH, setAlpha(headerBg, 220));
    }

    // Search bar
    if (showHeaderSearch) {
        drawSearchBar(gr);
    }

    // Determine adaptive header text color
    let headerTextColor = colors.txt;
    if (headerFooterBlur && bgImg) {
        headerTextColor = isDark ? RGB(255, 255, 255) : RGB(0, 0, 0);
    } else if (headerFooterAccent && extractedAccentColor !== null) {
        headerTextColor = getTextColorForBg(extractedAccentColor);
    }

    // Title
    if (showSearchBar && showHeaderTitle) {
        const headerTitle = selectedPlaylistName + ' (' + playlist.Count + ')';
        // Bound the title width to the leftmost header button so long playlist
        // names ellipsize before they can overlap the button cluster.
        let leftmostBtnX = Infinity;
        for (let key in buttons) {
            const b = buttons[key];
            if (typeof b.x === 'number' && b.x < leftmostBtnX) leftmostBtnX = b.x;
        }
        const titleMaxW = Math.max(40, (isFinite(leftmostBtnX) ? leftmostBtnX : searchBarX) - 24);
        const textW = gr.CalcTextWidth(headerTitle, fontHeaderText);
        // Use DrawString for emoji support (DirectWrite)
        gr.DrawString(headerTitle, fontHeaderText, headerTextColor, 12, 0, titleMaxW, headerH,
            sf_lc_e);
        let iconX = 12 + Math.min(textW, titleMaxW) + 8;
        if (isCurrentAutoPl) {
            gr.DrawString('\u24B6', fontHeaderText, headerTextColor, iconX, 0, 30, headerH,
                sf_lc_nt);
            iconX += 22;
        }
        if (isPlaylistLocked(selectedPlaylistGUID)) {
            gr.DrawString('\uD83D\uDD12', fontHeaderText, colors.accent, iconX, 0, 30, headerH,
                sf_lc_nt);
        }
    }

    // Header bottom border
    gr.DrawLine(0, headerH - 1, ww, headerH - 1, 1, colors.border);

    // Header buttons. fontHeaderBtn keeps each glyph in proportion to btnH, so
    // the icon set stays legible when the band is slimmed to "Height: Small".
    const useFluent = !!fontFluentBtn;
    const btnFont = useFluent ? { font: fontFluentBtn } : { font: fontHeaderBtn };
    // Grid button
    drawBtn(gr, buttons.toggleGrid.x, buttons.toggleGrid.y,
        useFluent ? (gridMode ? '\uE8A9' : '\uE700') : (gridMode ? '\u25F0' : '\u2630'),
        29, buttons.toggleGrid.w, btnFont);
    // Collapse/Expand All Groups button 
    const allCollapsed = groupingEnabled && collapsedGroups.size > 0 &&
        rowItems.every(r => r.type !== 'header' || r.collapsed);
    drawBtn(gr, buttons.toggleCollapse.x, buttons.toggleCollapse.y,
        useFluent ? (allCollapsed ? '\uE96D' : '\uE96E') : (allCollapsed ? '\u25B6' : '\u25BC'),
        28, buttons.toggleCollapse.w, btnFont);
    drawBtn(gr, buttons.goToPlaying.x, buttons.goToPlaying.y,
        useFluent ? '\uE8D6' : '\u266B',
        buttons.goToPlaying.id, buttons.goToPlaying.w, btnFont);
    // Hamburger / three-dots menu - opens the full script settings menu
    drawBtn(gr, buttons.menu.x, buttons.menu.y,
        useFluent ? '\uE712' : '\u22EE', 32, buttons.menu.w, btnFont);
}

let _imePositionKey = "";

/**
 * Tells Windows where the active text field's insertion point is, so IME UI can sit near it.
 * @param {boolean} active - True while a search box has focus
 * @param {number} x - Caret X position in panel pixels
 * @param {number} y - Caret Y position in panel pixels
 */
function syncImePosition(active, x, y) {
    const rx = Math.round(x);
    const ry = Math.round(y);
    const key = active ? rx + "," + ry : "off";
    if (key === _imePositionKey) return;
    _imePositionKey = key;
    if (active) window.SetImePosition(rx, ry);
}

/**
 * Draws the search bar text field.
 */
function drawSearchBar(gr) {
    const sb = getSearchBarRect();
    const searchBarTop = sb.y;
    const searchBarHeight = sb.h;
    const searchBarRadius = Math.floor(searchBarHeight / 2);
    const closeBtnX = sb.x + sb.w - searchBarHeight;

    if (searchFilter) {
        // Active-filter state: subtle tint across the search bar
        const filterTint = setAlpha(colors.accent, 15);  // 15% tint
        gr.FillSolidRect(sb.x + 3, searchBarTop, sb.w - 6, searchBarHeight, filterTint);

        // Clear button: give it a faint accent background so it stands out
        const clearBtnPad = 3;
        const clearBtnColor = setAlpha(colors.accent, 20);
        gr.FillSolidRect(closeBtnX - searchBarHeight + clearBtnPad, searchBarTop + clearBtnPad,
            searchBarHeight - clearBtnPad * 2, searchBarHeight - clearBtnPad * 2,
            clearBtnColor);
    }

    // Background + border (always drawn)
    gr.FillRoundRect(sb.x, searchBarTop, sb.w, searchBarHeight,
        searchBarRadius, searchBarRadius, colors.searchBg);
    gr.DrawRoundRect(sb.x, searchBarTop, sb.w, searchBarHeight,
        searchBarRadius, searchBarRadius, 1,
        isSearchBarFocused ? colors.accent : colors.border);

    const textX = sb.x + 10;
    const textMaxW = sb.w - searchBarHeight - 10;

    if (searchFilter) {
        // Use DrawString for emoji support (DirectWrite)
        gr.DrawString(searchFilter, fontHeaderText, colors.txt,
            textX, searchBarTop, textMaxW, searchBarHeight, sf_lc_e);
        // Clear button glyph
        gr.DrawString('\u2715', fontHeaderText, colors.txtDim,
            closeBtnX, searchBarTop, searchBarHeight, searchBarHeight, sf_cc_nt);
    } else {
        // Dim mode placeholder text (Filter = narrow, Find = highlight)
        gr.DrawString(findMode ? 'Find' : 'Filter', fontHeaderText, colors.txtDim,
            textX, searchBarTop, textMaxW, searchBarHeight, sf_lc_e);
        // Search button (magnifier) icon in the right toggle slot, same as the clear button
        gr.DrawString('\u2315', fontHeaderText, findMode ? colors.accent : colors.txtDim,
            closeBtnX, searchBarTop, searchBarHeight, searchBarHeight, sf_cc_nt);
    }

    const fieldActive = isSearchBarFocused && !showSwitcher;
    if (fieldActive && imeActive && imeText) {
        const committedBefore = searchCursorPos > 0 ? searchFilter.slice(0, searchCursorPos) : '';
        const beforeW = committedBefore ? gr.CalcTextWidth(committedBefore, fontHeaderText) : 0;
        const imeX = textX + beforeW;
        const remaining = Math.max(0, closeBtnX - imeX - 4);
        gr.DrawString(imeText, fontHeaderText, colors.accent,
            imeX, searchBarTop, remaining, searchBarHeight, sf_lc_e);
        const imeW = gr.CalcTextWidth(imeText, fontHeaderText);
        if (imeW > 0) gr.FillSolidRect(imeX, searchBarTop + searchBarHeight - 6, Math.min(imeW, remaining), 2, colors.accent);
    }
    let caretX = textX;
    if (fieldActive) {
        clampSearchCursor();
        let caretText = searchCursorPos > 0 ? searchFilter.slice(0, searchCursorPos) : '';
        if (imeActive && imeText) caretText += imeText.slice(0, imeCursor);
        const textW = caretText ? gr.CalcTextWidth(caretText, fontHeaderText) : 0;
        caretX = Math.min(textX + textW, closeBtnX - 4);
        if (cursorVisible || imeActive) {
            gr.DrawLine(caretX, searchBarTop + 5, caretX, searchBarTop + searchBarHeight - 5,
                1, colors.txt);
        }
    }
    syncImePosition(fieldActive, caretX, searchBarTop + searchBarHeight);
}

/**
 * Draws the playlist switcher overlay.
 */
function drawSwitcherOverlay(gr) {
    const r = getSwitcherRect();
    const switchW = r.w, switchH = r.h, sx = r.x, sy = r.y;
    const switchItemH = r.rowH, visCount = r.visCount;
    const switcherBg = isDark ? RGB(40, 40, 40) : RGB(245, 245, 245);
    const radius = 10;
    const icons = getSwitcherRowIcons(r);

    // Background
    gr.FillRoundRect(sx, sy, switchW, switchH, radius, radius, switcherBg);

    // List items
    const startIdx = Math.max(0, Math.floor(switcherOffset));
    // visCount + 1 so the partially scrolled row below the fold is enumerated
    // and then rejected by isSwitcherRowDrawn(), exactly as before.
    const lastIdx = Math.min(filteredPlaylists.length - 1, startIdx + visCount);

    for (let filterIdx = startIdx; filterIdx <= lastIdx; filterIdx++) {
        const pIdx = filteredPlaylists[filterIdx];

        // Row Y comes from the shared helper so paint and hit-test agree.
        const py = switcherRowY(filterIdx, r);
        if (!isSwitcherRowDrawn(filterIdx, r)) continue;

        const isHovering = (hoverSwitcherIdx === filterIdx);
        const isActive = (pIdx === plman.ActivePlaylist);
        const isDragTarget = (dragDropTargetPlaylistIdx === pIdx);

        if (isDragTarget) {
            gr.FillSolidRect(sx + 1, py + 1, switchW - 2, switchItemH - 2,
                setAlpha(colors.accent, 0x66));
        } else if (isHovering) {
            gr.FillSolidRect(sx + 1, py + 1, switchW - 2, switchItemH - 2,
                isDark ? RGB(60, 60, 60) : RGB(225, 235, 245));
        } else if (isActive) {
            gr.FillSolidRect(sx + 1, py + 1, switchW - 2, switchItemH - 2,
                setAlpha(colors.accent, 0x44));
        }

        const { countX, deleteX, editX, autoPlIconX, lockIconX,
                textLeft } = icons;
        const countW = 45, deleteW = 28, editW = 20, iconW = 20;
        const rowLocked = isPlaylistLocked(plman.GetGUID(pIdx));
        // Name column reserves the lock slot only on locked rows.
        const nameW = rowLocked ? icons.textWLocked : icons.textW;

        // Use cached text width to avoid paint-time CalcTextWidth calls
        const cachedNameWidth = switcherTextCache.get(pIdx);
        if (cachedNameWidth !== undefined && cachedNameWidth > nameW) {
            // Text will be truncated - use ellipsis format
            gr.DrawString(plman.GetPlaylistName(pIdx), fontSmall, colors.txt,
                textLeft, py, nameW, switchItemH, sf_lc_e);
        } else {
            // Text fits within allocated width - no trimming
            gr.DrawString(plman.GetPlaylistName(pIdx), fontSmall, colors.txt,
                textLeft, py, nameW, switchItemH, sf_lc_nt);
        }

        if (rowLocked) {
            gr.DrawString('\uD83D\uDD12', fontSmall, colors.accent,
                lockIconX, py, iconW, switchItemH, sf_cc_nt);
        }

        if (plman.IsAutoPlaylist(pIdx)) {
            gr.DrawString('\u24B6', fontMain, isActive ? colors.accent : colors.txtDim,
                autoPlIconX, py, iconW, switchItemH, sf_cc_nt);
        }

        // Edit (rename) icon
        gr.DrawString('\u270E', fontSmall,
            hoverEditIdx === filterIdx ? colors.accent : colors.txtDim,
            editX, py, editW, switchItemH, sf_cc_nt);

        // Delete icon
        gr.DrawString('\u2715', fontSmall,
            hoverDeleteIdx === filterIdx ? RGB(255, 50, 50) : colors.txtDim,
            deleteX, py, deleteW, switchItemH, sf_cc_nt);
        gr.DrawString('[' + plman.PlaylistItemCount(pIdx) + ']', fontSmall, colors.txtDim,
            countX, py, countW, switchItemH, sf_rc_nt);
    }

    // Search box
    gr.FillRoundRect(sx + 1, sy + 1, switchW - 2, LAYOUT.SWITCHER_SEARCH_H,
        radius, radius, switcherBg);
    gr.FillSolidRect(sx + 1, sy + LAYOUT.SWITCHER_SEARCH_H - 10, switchW - 2, 10, switcherBg);

    const searchBoxH = 24;
    const searchBoxY = sy + (LAYOUT.SWITCHER_SEARCH_H - searchBoxH) / 2 + 2;
    gr.FillRoundRect(sx + 10, searchBoxY, switchW - 20, searchBoxH, 12, 12, colors.searchBg);
    gr.DrawRoundRect(sx + 10, searchBoxY, switchW - 20, searchBoxH, 12, 12, 1,
        isSwitcherSearchFocused ? colors.accent : colors.border);

    const searchText = switcherFilter || (isSwitcherSearchFocused ? "" : "Search playlists...");
    const textColor = (switcherFilter || isSwitcherSearchFocused) ? colors.txt : colors.txtDim;
    // Use DrawString for emoji support (DirectWrite)
    // Apply 14px internal padding from the search box edge (box at sx+10, width switchW-20)
    const searchInset = sx + 24;
    const searchTextWidth = switchW - 48;
    gr.DrawString(searchText, fontSmall, textColor, searchInset, searchBoxY, searchTextWidth, searchBoxH,
        sf_lc_e);

    const switcherFieldActive = showSwitcher && isSwitcherSearchFocused;
    if (switcherFieldActive && imeActive && imeText) {
        const committedW = switcherFilter ? gr.CalcTextWidth(switcherFilter, fontSmall) : 0;
        const imeX = searchInset + committedW;
        const remaining = Math.max(0, searchTextWidth - committedW);
        gr.DrawString(imeText, fontSmall, colors.accent,
            imeX, searchBoxY, remaining, searchBoxH, sf_lc_e);
        const imeW = gr.CalcTextWidth(imeText, fontSmall);
        if (imeW > 0) gr.FillSolidRect(imeX, searchBoxY + searchBoxH - 5, Math.min(imeW, remaining), 2, colors.accent);
    }
    let curX = searchInset;
    if (switcherFieldActive) {
        let caretText = switcherFilter;
        if (imeActive && imeText) caretText += imeText.slice(0, imeCursor);
        const textW = caretText ? gr.CalcTextWidth(caretText, fontSmall) : 0;
        curX = Math.min(searchInset + textW, searchInset + searchTextWidth);
        if (cursorVisible || imeActive) {
            gr.DrawLine(curX, searchBoxY + 5, curX, searchBoxY + searchBoxH - 5, 1, colors.txt);
        }
    }
    syncImePosition(switcherFieldActive, curX, searchBoxY + searchBoxH);

    // Bottom action bar (4 equal segments: Add / Sort / Lock / Pin)
    const barY = r.barY;
    const barBg = isDark ? RGB(35, 35, 35) : RGB(235, 235, 235);
    gr.FillSolidRect(sx + 1, barY, switchW - 2, SWITCHER_BOTTOM_BAR_H, barBg);
    gr.DrawLine(sx + 10, barY, sx + switchW - 10, barY, 1, setAlpha(colors.border, 0x44));

    const segGap = 10;
    const segW = Math.floor((switchW - 50) / 4);
    const addBtnX = sx + 10;
    const addBtnW = segW;
    const addBtnH = 24;
    const addBtnY = barY + (SWITCHER_BOTTOM_BAR_H - addBtnH) / 2;
    const sortBtnX = addBtnX + addBtnW + segGap;
    const sortBtnW = segW;
    const lockBtnX = sortBtnX + sortBtnW + segGap;
    const lockBtnW = segW;
    const pinBtnX = lockBtnX + lockBtnW + segGap;
    const pinBtnW = segW;

    // Add New Playlist button
    const addBtnColor = hoverAddNewBtn ? colors.accent : setAlpha(colors.accent, 0x33);
    gr.FillRoundRect(addBtnX, addBtnY, addBtnW, addBtnH, 4, 4, addBtnColor);
    gr.DrawString('\u2795 New', fontSmall, hoverAddNewBtn ? RGB(255, 255, 255) : colors.txt,
        addBtnX, addBtnY, addBtnW, addBtnH, sf_cc_nt);

    // Sort toggle button
    const sortBtnColor = hoverSortBtn ? colors.accent : setAlpha(colors.accent, 0x33);
    gr.FillRoundRect(sortBtnX, addBtnY, sortBtnW, addBtnH, 4, 4, sortBtnColor);
    const sortIcon = switcherSortAsc ? '\u2191 A\u2192Z' : '\u2193 Z\u2192A';
    gr.DrawString(sortIcon, fontSmall, hoverSortBtn ? RGB(255, 255, 255) : colors.txt,
        sortBtnX, addBtnY, sortBtnW, addBtnH, sf_cc_nt);

    // Lock/Unlock button (toggles lock for the currently displayed playlist)
    const isDispLocked = isPlaylistLocked(selectedPlaylistGUID);
    const lockBtnColor = isDispLocked ? colors.accent : (hoverLockBtn ? colors.accent : setAlpha(colors.accent, 0x33));
    gr.FillRoundRect(lockBtnX, addBtnY, lockBtnW, addBtnH, 4, 4, lockBtnColor);
    gr.DrawString(isDispLocked ? '\uD83D\uDD12' : '\uD83D\uDD13', fontSmall,
        isDispLocked || hoverLockBtn ? RGB(255, 255, 255) : colors.txt,
        lockBtnX, addBtnY, lockBtnW, addBtnH, sf_cc_nt);

    // Pin/Unpin button
    const pinColor = switcherPinned ? colors.accent : setAlpha(colors.accent, 0x33);
    gr.FillRoundRect(pinBtnX, addBtnY, pinBtnW, addBtnH, 4, 4, pinColor);
    gr.DrawString(switcherPinned ? '\u2796 Unpin' : '\u{1F4CC} Pin', fontSmall, 
        switcherPinned ? RGB(255, 255, 255) : colors.txt,
        pinBtnX, addBtnY, pinBtnW, addBtnH, sf_cc_nt);

    // Border
    gr.DrawRoundRect(sx, sy, switchW, switchH, radius, radius, 1, colors.accent);

    // Switcher scrollbar
    const sThumbActive = isHoverSwitcherScroll || isDraggingSwitcherScroll;
    const sThumb = getSwitcherScrollThumb(r, sThumbActive);
    if (sThumb.visible) {
        const sRadius = sThumbActive ? 3 : 2;
        gr.FillRoundRect(sx + switchW - sThumb.w, sThumb.y, sThumb.w, sThumb.h,
            sRadius, sRadius, colors.accent);
    }
}

/**
 * Draws a header button with optional active state.
 */
function drawBtn(gr, x, y, text, id, customW, opts = {}) {
    const enabled = opts.enabled !== false;
    const active = !!opts.active;
    // Header callers pass fontHeaderBtn so the glyph scales with btnH; every
    // other caller keeps the list font.
    const font = opts.font || fontMain;
    const w = Math.max(0, customW);
    const radius = Math.max(1, Math.min(4, w / 2, btnH / 2));
    if (w > 0) {
        let btnColor = colors.btn;
        if (enabled && hoverBtn === id) {
            btnColor = isDark ? colors.btnHover : setAlpha(colors.accent, 0x44);
        } else if (active) {
            btnColor = setAlpha(colors.accent, 0x33);
        }
        gr.FillRoundRect(x, y, w, btnH, radius, radius, btnColor);
        gr.DrawRoundRect(x, y, w, btnH, radius, radius, 1, colors.border);
    }
    gr.GdiDrawText(text, font, enabled ? colors.txt : colors.txtDim, x, y, w, btnH,
        DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
}

/**
 * Draws spectrum visualizer bars for the currently playing track indicator.
 */
function drawSpectrumBars(gr, x, y, w, h, color) {
    const barCount = 4;
    const maxBarH = h - 6;
    const barW = Math.max(2, Math.round((w - 3 * (barCount - 1)) / barCount));
    const totalBarW = barW * barCount;
    const remaining = w - totalBarW;
    const gap = Math.max(0, Math.floor(remaining / barCount));
    const gapRem = remaining - gap * barCount;

    let curX = x;
    for (let i = 0; i < barCount; i++) {
        const barHeight = Math.max(2, spectrumBars[i] * maxBarH);
        gr.FillSolidRect(curX, y + h - barHeight, barW, barHeight, color);
        curX += barW;
        const curGap = gap + (i < gapRem ? 1 : 0);
        curX += curGap;
    }
}

// ========================
// PLAYLIST MANAGEMENT
// ========================

const bufferName = "Independent_Drop_Buffer";
const independentPlaylistName = "Independent Playlist";

/**
 * Gets or creates the buffer playlist used for external drag-and-drop.
 * @returns {number} Playlist index
 */
function getBufferIdx() {
    let idx = plman.FindPlaylist(bufferName);
    if (idx === -1) idx = plman.CreatePlaylist(plman.PlaylistCount, bufferName);
    return idx;
}

/**
 * Gets or creates the Independent Playlist for non-mirror mode.
 * @returns {number} Playlist index
 */
function getOrCreateIndependentPlaylist() {
    let idx = plman.FindPlaylist(independentPlaylistName);
    if (idx === -1) {
        idx = plman.CreatePlaylist(plman.PlaylistCount, independentPlaylistName);
    }
    return idx;
}

/**
 * Loads a foobar2000 playlist into the internal handle list.
 * @param {number} idx - Playlist index to load
 */
function loadPlaylistByIndex(idx) {
    if (idx < 0 || idx >= plman.PlaylistCount) return;

    // A reload of the SAME playlist (mirror callbacks after a reorder, removal
    // or native edit) is a content refresh, not a playlist switch: capture a
    // scroll anchor instead of jumping to the top (v18.4). The anchor is
    // restored when the batched rebuild completes; when it cannot be captured
    // (grid mode, no scannable row) the raw scrollOffset below is simply kept
    // and reclamped by the rebuild. A genuine playlist switch still starts at 0.
    const samePlaylist = selectedPlaylistGUID !== '' &&
        plman.GetGUID(idx) === selectedPlaylistGUID;
    if (samePlaylist) {
        layoutChangeAnchor = captureScrollAnchor();
    }

    playlist.RemoveAll();
    playlist.AddRange(plman.GetPlaylistItems(idx));
    updateFilteredTracks();
    clearSelection();

    selectedPlaylistName = plman.GetPlaylistName(idx);
    selectedPlaylistGUID = plman.GetGUID(idx);
    isCurrentAutoPl = plman.IsAutoPlaylist(idx);

    groupBlurMetrics.clear();
    requestedArt.clear();

    // Prune art caches only if they exceed the (scaled) cap. On playlist load
    // we reset art state anyway, so only clear when genuinely over-budget.
    if (trackArtCache.size > getArtCacheCap()) {
        trackArtCache.clear();
    }
    if (groupArtCache.size > Math.min(CACHE.MAX_GROUP_ART_HARD, Math.max(CACHE.MAX_GROUP_ART, playlist.Count))) {
        groupArtCache.clear();
        groupArtBlurCache.clear();
    }

    // Apply per-playlist settings
    if (playlistSettings[selectedPlaylistGUID]) {
        const s = playlistSettings[selectedPlaylistGUID];
        if (s.groupingEnabled !== undefined) {
            groupingEnabled = s.groupingEnabled;
            window.SetProperty(PROP.GROUPING_ENABLED, groupingEnabled);
        }
        if (s.groupingPattern !== undefined) {
            groupingPattern = s.groupingPattern;
            window.SetProperty(PROP.GROUPING_PATTERN, groupingPattern);
            groupingTF = fb.TitleFormat(groupingPattern);
        }
    }

    // Sync foobar2000's active playlist for native playlist switcher
    if (mirrorMode && idx !== plman.ActivePlaylist) {
        plman.ActivePlaylist = idx;
    }

    window.SetProperty(PROP.INTERNAL_LAST_NAME, selectedPlaylistName);
    window.SetProperty(PROP.INTERNAL_LAST_GUID, selectedPlaylistGUID);
    window.SetProperty(PROP.INTERNAL_IS_AUTO_PL, isCurrentAutoPl);
    window.SetProperty(PROP.INTERNAL_SYNC_ENABLED, syncEnabled);

    if (autoScanArt) startBatchArtScan(playlist);
    if (!samePlaylist) scrollOffset = scrollTarget = 0;
    pruneAllCaches();
    window.Repaint();
}

/**
 * Synchronizes the internal playlist to the tracked foobar2000 playlist.
 * @param {boolean} force - Force sync even if syncEnabled is false
 */
function syncToFoobar(force = false) {
    if (!syncEnabled && !force) return;
    const idx = plman.FindByGUID(selectedPlaylistGUID);
    if (idx === -1) return;

    // try/finally: if any plman call throws, a plain assignment would leave the
    // guard stuck true and silently disable sync for the rest of the session.
    ignoreSyncCallbacks = true;
    try {
        plman.UndoBackup(idx);
        plman.ClearPlaylist(idx);
        plman.InsertPlaylistItems(idx, 0, playlist);
    } finally {
        ignoreSyncCallbacks = false;
    }
}

/**
 * Synchronizes selection and focus from 2ndPlaylist to the native foobar2000
 * playlist, and publishes the selection to the UI selection holder.
 * Runs in Mirror, Active-Playlist, or Two-Way Sync mode (or when forced).
 * @param {boolean} force - Force sync even if conditions aren't met
 */
function syncSelectionToFoobar(force = false) {
    // Push whenever the native tracked playlist mirrors the panel's content
    // (mirror / active-playlist / two-way sync modes). Pure Independent mode
    // with sync disabled is skipped: local indices may have diverged from the
    // native list, so pushing there would select the wrong items.
    if (!mirrorMode && !activePlaylistMode && !syncEnabled && !force) return;
    if (ignoreSelectionSync) return;
    if (playlist.Count === 0) return;

    const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (trackedIdx === -1) return;

    // try/finally so a throwing plman call can never leave the guard stuck true
    // (which would silently disable selection sync for the whole session).
    ignoreSelectionSync = true;
    try {
        plman.ClearPlaylistSelection(trackedIdx);

        if (selectedIndices.size > 0) {
            const selectedArray = Array.from(selectedIndices);
            plman.SetPlaylistSelection(trackedIdx, selectedArray, true);
        }

        if (focusedIndex !== -1 && focusedIndex < playlist.Count) {
            plman.SetPlaylistFocusItem(trackedIdx, focusedIndex);
        }

        // Publish the panel selection to foobar2000's UI selection holders so
        // selection viewers and fb.GetSelection() see the same tracks.
        g_selectionHolder.SetSelection(getPanelSelectedItems());
    } finally {
        ignoreSelectionSync = false;
    }
}

/**
 * Debounced version of syncSelectionToFoobar to prevent performance issues.
 * Clears previous timer and schedules new sync after 50ms delay.
 */
function syncSelectionToFoobarDebounced() {
    if (selectionSyncTimer) {
        window.ClearTimeout(selectionSyncTimer);
        selectionSyncTimer = null;
    }
    selectionSyncTimer = window.SetTimeout(() => {
        syncSelectionToFoobar();
        selectionSyncTimer = null;
    }, 50);
}

/**
 * Synchronizes selection from foobar2000 playlist to 2ndPlaylist.
 * Only works in Mirror Mode.
 */
function syncSelectionFromFoobar() {
    if (!mirrorMode && !activePlaylistMode) return;
    if (ignoreSelectionSync) return;
    if (playlist.Count === 0) return;

    const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (trackedIdx === -1) return;

    ignoreSelectionSync = true;
    try {
        selectedIndices.clear();

        for (let i = 0; i < playlist.Count; i++) {
            if (plman.IsPlaylistItemSelected(trackedIdx, i)) {
                selectedIndices.add(i);
            }
        }

        const fbFocusIdx = plman.GetPlaylistFocusItemIndex(trackedIdx);
        if (fbFocusIdx !== -1 && fbFocusIdx < playlist.Count) {
            focusedIndex = fbFocusIdx;
        }
    } finally {
        ignoreSelectionSync = false;
    }
    window.Repaint();
}

/**
 * Compares two handle lists for exact equality.
 * @param {FbMetadbHandleList} list1
 * @param {FbMetadbHandleList} list2
 * @returns {boolean} True if identical
 */
function comparePlaylists(list1, list2) {
    if (list1.Count !== list2.Count) return false;
    for (let i = 0; i < list1.Count; i++) {
        if (!list1[i].Compare(list2[i])) return false;
    }
    return true;
}

/**
 * Prompts user to resolve sync conflicts between internal and foobar playlist.
 * @param {number} playlistIndex - The playlist index that changed externally
 */
function handleSyncConflict(playlistIndex) {
    if (!syncEnabled || ignoreSyncCallbacks) return;
    const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (playlistIndex !== trackedIdx || trackedIdx === -1) return;

    const fbItems = plman.GetPlaylistItems(playlistIndex);
    if (comparePlaylists(playlist, fbItems)) return;

    const msg = "Synchronization conflict detected for '" + selectedPlaylistName + "'.\n\n" +
        "The foobar2000 playlist content has diverged from the Independent View.\n\n" +
        "• YES: Update Independent View from foobar2000.\n" +
        "• NO: Overwrite foobar2000 from Independent View.\n" +
        "• CANCEL: Disable Two-Way Synchronization.";

    const ret = utils.MessageBox(msg, "Sync Conflict Resolution", MessageBoxButtons.YesNoCancel, MessageBoxIcon.Question, MessageBoxDefaultButton.Button1, "", window.ID);

    if (ret === 6) { // YES
        ignoreSyncCallbacks = true;
        try {
            playlist.RemoveAll();
            playlist.AddRange(fbItems);
            updateFilteredTracks();
        } finally {
            ignoreSyncCallbacks = false;
        }
        window.Repaint();
    } else if (ret === 7) { // NO
        syncToFoobar(true);
    } else if (ret === 2) { // CANCEL
        syncEnabled = false;
        window.SetProperty(PROP.INTERNAL_SYNC_ENABLED, false);
        window.Repaint();
    }
}

// ========================
// CALLBACKS - Playlist Events
// ========================

/**
 * Consolidated playlist switch callback. Handles Mirror Mode tracking.
 */
function on_playlist_switch() {
    if (mirrorMode && plman.ActivePlaylist !== -1) {
        const newGUID = plman.GetGUID(plman.ActivePlaylist);
        if (newGUID !== selectedPlaylistGUID) {
            if (isTrackedPlaylistLocked()) return;
            ignoreSelectionSync = true;
            loadPlaylistByIndex(plman.ActivePlaylist, true);
            ignoreSelectionSync = false;
            if (fb.IsPlaying) {
                const np = fb.GetNowPlaying();
                if (np) updateSelectionToPlayingTrack(np, true);
            }
        }
    }

    // Clear the search bar on playlist switch so the new playlist starts
    // with a clean view (no stale filter carried over)
    const hadFilter = searchFilter !== '';
    setSearchFilter('');
    searchCursorPos = 0;
    isSearchBarFocused = false;
    stopCursorTimer();
    // loadPlaylistByIndex() filtered with the OLD query; rebuild now that the
    // filter is gone, otherwise the list stays filtered behind an empty box.
    // With no filter there is nothing to undo, so skip the full rebuild.
    if (hadFilter) updateFilteredTracks();
    window.Repaint();

    // Clear switcher cache on playlist change
    switcherTextCache.clear();
    updateFilteredPlaylists();
    // Clamp here too: updateFilteredPlaylists() returns early when the switcher
    // is closed, and this path used to clamp only switcherOffset, leaving
    // switcherScrollTarget pointing past the end of a shrunken list.
    clampSwitcherScroll();
    window.Repaint();
}

/**
 * External playlist-list changes (add / remove / rename / reorder). The
 * switcher caches playlist names, and a deleted tracked playlist would leave a
 * dead GUID behind: syncToFoobar() then no-ops while the header keeps showing
 * the old name.
 */
function on_playlists_changed() {
    switcherTextCache.clear();
    updateFilteredPlaylists();
    const trackedIdx = selectedPlaylistGUID ? plman.FindByGUID(selectedPlaylistGUID) : -1;
    if (trackedIdx === -1) {
        if (selectedPlaylistGUID && plman.PlaylistCount > 0) {
            const idx = (plman.ActivePlaylist !== -1) ? plman.ActivePlaylist : 0;
            loadPlaylistByIndex(idx);
        }
    } else {
        // Renamed externally: keep the header and persisted name in sync.
        const name = plman.GetPlaylistName(trackedIdx);
        if (name !== selectedPlaylistName) {
            selectedPlaylistName = name;
            window.SetProperty(PROP.INTERNAL_LAST_NAME, name);
        }
    }
    window.Repaint();
}

/**
 * Captures the current selection/focus as occurrence-qualified metadata keys.
 * External playlist edits shift track indices, so keeping the raw indices would
 * highlight unrelated tracks after the handle list is reloaded.
 *
 * The occurrence ordinal is part of the key: duplicates share one
 * Path#SubSong identity, and a plain key made restoreSelectionKeys() select
 * EVERY copy of the track and leave the focus on the last one.
 * @returns {{sel: Set<string>, focus: ?string}} Snapshot for restoreSelectionKeys()
 */
function captureSelectionKeys() {
    const occSeen = new Map();
    const keyAt = new Array(playlist.Count);
    for (let i = 0; i < playlist.Count; i++) {
        const h = playlistAt(i);
        if (!h) continue;
        const base = metadataCacheKey(h);
        const n = occSeen.get(base) || 0;
        occSeen.set(base, n + 1);
        keyAt[i] = base + '#' + n;
    }
    const sel = new Set();
    for (const idx of selectedIndices) {
        if (idx >= 0 && idx < keyAt.length && keyAt[idx]) sel.add(keyAt[idx]);
    }
    return {
        sel: sel,
        focus: (focusedIndex >= 0 && focusedIndex < keyAt.length) ? keyAt[focusedIndex] : null
    };
}

/**
 * Re-applies a captureSelectionKeys() snapshot after the handle list was
 * reloaded from foobar2000. Keys are occurrence-qualified, so a duplicate
 * restores to the same copy rather than to every copy. Indices that no longer
 * exist are dropped.
 * @param {{sel: Set<string>, focus: ?string}} snap - Snapshot
 */
function restoreSelectionKeys(snap) {
    selectedIndices.clear();
    focusedIndex = -1;
    if (!snap || (snap.sel.size === 0 && !snap.focus)) return;
    const occSeen = new Map();
    for (let i = 0; i < playlist.Count; i++) {
        const h = playlistAt(i);
        if (!h) continue;
        const base = metadataCacheKey(h);
        const n = occSeen.get(base) || 0;
        occSeen.set(base, n + 1);
        const key = base + '#' + n;
        if (snap.sel.has(key)) selectedIndices.add(i);
        if (snap.focus && key === snap.focus) focusedIndex = i;
    }
}

function on_playlist_items_added(playlistIndex) {
    if (isTrackedPlaylistLocked()) return;
    const bufIdx = plman.FindPlaylist(bufferName);
    if (playlistIndex === bufIdx) {
        const items = plman.GetPlaylistItems(bufIdx);
        if (items.Count > 0) {
            clearSelection();
            const insertPos = (dropTargetIdx === -1 || dropTargetIdx >= playlist.Count)
                ? playlist.Count : dropTargetIdx;
            playlist.InsertRange(insertPos, items);
            dropTargetIdx = -1;
            updateFilteredTracks();
            if (insertPos < playlist.Count) {
                focusedIndex = insertPos;
                scrollToSelected();
            }
            plman.ClearPlaylist(bufIdx);
            syncToFoobar(true);
            window.Repaint();
        }
        return;
    }
    if (syncEnabled && !ignoreSyncCallbacks &&
        playlistIndex === plman.FindByGUID(selectedPlaylistGUID)) {
        const selSnap = captureSelectionKeys();
        playlist.RemoveAll();
        playlist.AddRange(plman.GetPlaylistItems(playlistIndex));
        restoreSelectionKeys(selSnap);
        updateFilteredTracks();
        window.Repaint();
    }
    // !ignoreSyncCallbacks (v18.4): a reload triggered by THIS panel's own
    // write would discard the scroll anchor and selection it just established,
    // for data it already holds. The syncEnabled branches above carry the same
    // guard; the mirror branches previously did not.
    if (mirrorMode && !ignoreSyncCallbacks && playlistIndex === plman.ActivePlaylist) {
        loadPlaylistByIndex(playlistIndex, true);
        return;
    }
    rebuildRowItems();
    handleSyncConflict(playlistIndex);
}

function on_playlist_items_removed(playlistIndex) {
    if (isTrackedPlaylistLocked()) return;
    if (syncEnabled && !ignoreSyncCallbacks &&
        playlistIndex === plman.FindByGUID(selectedPlaylistGUID)) {
        const selSnap = captureSelectionKeys();
        playlist.RemoveAll();
        playlist.AddRange(plman.GetPlaylistItems(playlistIndex));
        restoreSelectionKeys(selSnap);
        updateFilteredTracks();
        window.Repaint();
    }
    if (mirrorMode && !ignoreSyncCallbacks && playlistIndex === plman.ActivePlaylist) {
        loadPlaylistByIndex(playlistIndex, true);
    }
    handleSyncConflict(playlistIndex);
}

function on_playlist_items_reordered(playlistIndex) {
    if (isTrackedPlaylistLocked()) return;
    if (syncEnabled && !ignoreSyncCallbacks &&
        playlistIndex === plman.FindByGUID(selectedPlaylistGUID)) {
        const selSnap = captureSelectionKeys();
        playlist.RemoveAll();
        playlist.AddRange(plman.GetPlaylistItems(playlistIndex));
        restoreSelectionKeys(selSnap);
        updateFilteredTracks();
        window.Repaint();
    }
    if (mirrorMode && !ignoreSyncCallbacks && playlistIndex === plman.ActivePlaylist) {
        loadPlaylistByIndex(playlistIndex, true);
    }
    handleSyncConflict(playlistIndex);
}

/**
 * Handles selection changes in foobar2000 playlists.
 * Syncs selection to 2ndPlaylist when in Mirror Mode.
 */
function on_playlist_items_selection_change(playlistIndex) {
    if (!mirrorMode && !activePlaylistMode) return;
    if (ignoreSelectionSync) return;

    const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (playlistIndex !== trackedIdx || trackedIdx === -1) return;

    syncSelectionFromFoobar();
}

/**
 * Invalidates metadata cache when track tags are externally modified.
 * Also handles hook-based (Playback Statistics / foo_playcount) changes:
 * rating writes performed through the "Playback Statistics/Rating/N" context
 * command arrive with fromhook === true, so they must not be ignored — without
 * this path the cached %rating% in metadataCache goes stale and the star
 * column never refreshes. The same notification carries the new play count
 * and last-played timestamp, so the custom columns are re-evaluated too: a
 * "Last Played" column otherwise kept the value from the first play.
 *
 * This is the PRIMARY convergence path for external rating changes. Rows are
 * resolved through buildRowItemHandleIndex() (a one-pass Path#SubSong map with
 * the same first-row-wins semantics Compare()-based findRatingRowItem() had,
 * including for stale trackIdx), while the cache itself is reached through its
 * stable Path#SubSong key, so a host-delivered wrapper and this panel's own
 * wrapper hit the same entry. The g_inRatingSync guard keeps the handler from
 * re-entering itself while it invalidates caches and repaints.
 */
function on_metadb_changed(handle_list, fromhook) {
    if (fromhook) {
        // Cheap targeted path for hook notifications (Playback Statistics
        // rating/playcount updates). Skip the art-cache invalidation and full
        // rebuild — only rows whose cached rating or custom-column values
        // actually changed are invalidated and repainted, so playback-count hook
        // spam stays free.
        if (g_inRatingSync) return;   // re-entrancy guard (see doc above)
        let ratingChanged = false;
        let colsChanged = false;
        g_inRatingSync = true;
        try {
            // One pass over rowItems for the whole batch: each handle then
            // resolves with a hash lookup instead of its own full row scan.
            const rowIndex = buildRowItemHandleIndex();
            for (let i = 0; i < handle_list.Count; i++) {
                const h = handle_list[i];
                // Per-handle guard: an exception escaping here would abandon every LATER handle
                // in this batch, leaving their rows stale — the exact symptom this path exists to
                // prevent. Narrow on purpose, so a genuine bug still reaches the JSplitter console.
                try {
                    // The index resolves the ROW (stale trackIdx, foreign
                    // wrapper) via the stable Path#SubSong key — the same
                    // identity Compare() matched, without the per-handle scan.
                    const ri = rowIndex.get(metadataCacheKey(h)) || null;
                    if (!ri) continue;   // track not shown in this panel
                    // playlistAt(), not playlist[]: a row's cached trackIdx can be stale or -1 and
                    // the host handle list throws on an out-of-range read.
                    const rh = ri.handle || playlistAt(ri.trackIdx);
                    const key = rh ? metadataCacheKey(rh) : null;
                    const cached = key ? metadataCache.get(key) : null;
                    // Live read WITHOUT RefreshStats: a hook means the statistics
                    // snapshot is already fresh (fluent-control-panel contract),
                    // and RefreshStats here would re-fire the hook.
                    const newRating = getLiveRating(h, false);
                    if (cached && cached.rating !== newRating) {
                        // Delete (not patch) so every cached field re-evaluates
                        // on the next rebuild - keyed by Path#SubSong, so the
                        // panel's own wrapper and the host's foreign one hit the
                        // same entry.
                        metadataCache.delete(key);
                        ratingChanged = true;
                    }
                    if (ri.rating !== newRating) {
                        ri.rating = newRating;
                        ratingChanged = true;
                    }
                    // Custom columns can read Playback Statistics fields
                    // (%last_played%, %play_count%), which change on every play
                    // without touching the rating. Evaluate them against the hook
                    // handle, whose snapshot is fresh, and update the on-screen
                    // value right away - the row is not rebuilt by a hook.
                    if (showCustomColumn && customColumns.length > 0) {
                        const freshCols = evalCustomCols(h);
                        const cachedCols = cached ? cached.customCols : null;
                        const refCols = cachedCols || ri.customCols;
                        if (!sameCustomCols(refCols, freshCols)) {
                            const wroteCache = applyCustomCols(cachedCols, freshCols);
                            const wroteRow = applyCustomCols(ri.customCols, freshCols);
                            if (!wroteCache && !wroteRow) {
                                // The cached array no longer matches the column set.
                                if (cached) cached.customCols = freshCols;
                                ri.customCols = freshCols;
                            }
                            colsChanged = true;
                        }
                    }
                } catch (e) {
                    console.log('2ndPlaylist: rating hook failed for one handle: ' + e);
                }
            }
        } finally {
            g_inRatingSync = false;
        }
        if (ratingChanged || colsChanged) {
            // Only the list viewport contains rating stars / custom columns,
            // so the viewport repaint replaces the full-window one.
            repaintList();
        }
        return;
    }
    // Only rebuild when at least one changed handle is actually shown here.
    // A tag edit anywhere else in the library used to trigger a full batched
    // row rebuild (and a full repaint) of this panel for nothing.
    let anyInPanel = false;
    const rowIndex = buildRowItemHandleIndex();
    for (let i = 0; i < handle_list.Count; i++) {
        const h = handle_list[i];
        // Refresh stats so tag-based (or external) rating edits are picked up
        // by metadataCache re-evaluation during the rebuild below. One
        // RefreshStats is enough: the row's own wrapper (ph) is the same track
        // by Compare(), so the previous second round-trip was redundant.
        const ri = rowIndex.get(metadataCacheKey(h)) || null;
        const ph = ri ? (ri.handle || playlistAt(ri.trackIdx)) : null;
        if (ri) anyInPanel = true;
        try { h.RefreshStats(); } catch (e) {}
        metadataCache.delete(metadataCacheKey(h));
        if (ph) metadataCache.delete(metadataCacheKey(ph));
        // Invalidate track art so updated album art refreshes immediately.
        // Also drop the disk cache file + existence flag, otherwise the stale
        // cached thumbnail would be served instead of re-fetching from foobar.
        const ak = getTrackArtCacheKey(h);
        if (artOnDisk.has(ak)) {
            const dp = getArtCachePath(ak);
            try { utils.RemovePath(dp); } catch (e) {}
            artOnDisk.delete(ak);
            scheduleSaveArtOnDisk();
        }
        trackArtCache.delete(trackArtKey(h));
        artPathCache.delete(trackArtKey(h));
        requestedArt.delete(trackArtKey(h));
        // The file may have gained artwork, so the "no art" verdict is stale.
        trackArtMissing.delete(trackArtKey(h));
    }
    if (!anyInPanel) return;
    // A tag edit is how a cover is embedded, so an album that was reported as
    // art-less may have art now. The group verdict is dropped as a whole: the
    // group's key comes from its first track, which the edit may not touch.
    groupArtMissing.clear();
    rebuildRowItems();
    window.Repaint();
}

function on_item_focus_change(playlistIndex) {
    if (!(activePlaylistMode || mirrorMode) || ignoreSyncCallbacks || playlistIndex === -1) return;
    // Only the tracked playlist is mirrored into the panel, and in that case the
    // panel's indices ARE the native indices. Searching the panel by handle threw
    // the exact instance away and always landed on the FIRST copy of a duplicated
    // track - and then centered the view there because that handle is the playing
    // one.
    const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (trackedIdx === -1 || playlistIndex !== trackedIdx) return;
    const items = plman.GetPlaylistItems(playlistIndex);
    // Bounds-check FIRST: the focus index is -1 when nothing is focused, and a host
    // handle list THROWS on an out-of-range read - a `&&` guard after the index would
    // be the very expression that throws (see playlistAt()).
    const focusIdx = plman.GetPlaylistFocusItemIndex(playlistIndex);
    if (focusIdx < 0 || focusIdx >= items.Count) return;
    const handle = items[focusIdx];
    if (!handle) return;

    const panelHandle = playlistAt(focusIdx);
    // Same index + same track -> exact instance. Otherwise the panel copy is
    // stale (a reload is still in flight), so fall back to identity.
    focusedIndex = (panelHandle && panelHandle.Compare(handle))
        ? focusIdx
        : findHandleIndex(handle);
    if (focusedIndex === -1) return;
    if (playingTrackHandle && handle.Compare(playingTrackHandle)) {
        scrollToSelected();
    }
    window.Repaint();
}

// ========================
// CALLBACKS - Playback
// ========================

function on_playback_new_track(metadb) {
    g_artLoadEnabled = true;
    playingTrackHandle = metadb;
    // Proactively load the playing track's high-res album art (no-op when it
    // is already cached). Without this the now-playing grid tile could keep
    // showing the low-res group-header fallback until the user scrolled.
    // The art cache is keyed by Path, so this also satisfies every row's
    // getTrackArt() for the same file - no per-row warm-up needed.
    ensureTrackArt(metadb);
    updateBlurredBackground(metadb);
    refreshPlayingAccent(metadb);

    // Start spectrum animation if enabled, visible and not paused (on_visibility_changed restarts it if hidden)
    if (showSpectrum && !spectrumTimer && window.IsVisible && !fb.IsPaused) {
        spectrumTimer = window.SetInterval(on_timer, 50);
    }
    if (showPlayingProgress && !playProgressTimer && window.IsVisible) {
        playProgressFrac = 0;
        playProgressTimer = window.SetInterval(onPlayProgressTick, TIMING.PLAY_PROGRESS_TICK);
    }

    // a track change no longer moves the viewport. Selection / cursor still follow
    // playback when enabled, but scrolling is driven solely by
    // scrollToPlayingOnTrackChange (default OFF). Previously this read
    //   if (cursorFollowsPlayback) updateSelectionToPlayingTrack(metadb, true);
    //   else if (scrollFollowsPlayback) { ...; scrollToSelected(); ... }
    // so BOTH follow-flags implied a centered scroll.
    if (cursorFollowsPlayback) {
        updateSelectionToPlayingTrack(metadb, scrollToPlayingOnTrackChange);
    } else if (scrollFollowsPlayback && scrollToPlayingOnTrackChange) {
        const idx = resolvePlayingIndex(metadb);
        if (idx !== -1) {
            focusedIndex = idx;
            scrollToSelected();
            window.Repaint();
        } else if (mirrorMode) {
            // The playing item is not in the displayed playlist: if it exists in
            // the active playlist (which mirror mode would follow), load it and
            // resolve the exact instance there.
            const activeIdx = plman.ActivePlaylist;
            if (activeIdx !== -1) {
                const activeItems = plman.GetPlaylistItems(activeIdx);
                for (let i = 0; i < activeItems.Count; i++) {
                    if (activeItems[i].Compare(metadb)) {
                        if (isPlaylistLocked(plman.GetGUID(activeIdx))) break;
                        loadPlaylistByIndex(activeIdx, true);
                        updateSelectionToPlayingTrack(metadb, true);
                        break;
                    }
                }
            }
        }
    } else {
        window.Repaint();
    }

    syncSelectionToFoobar();
}

function on_playback_stop(reason) {
    playingTrackHandle = null;
    extractedAccentColor = null;
    updateColors();
    if (spectrumTimer) {
        window.ClearInterval(spectrumTimer);
        spectrumTimer = null;
    }
    spectrumBars = [0, 0, 0, 0];
    if (playProgressTimer) {
        window.ClearInterval(playProgressTimer);
        playProgressTimer = null;
    }
    playProgressFrac = 0;
    g_playingRowRect = null;
    g_playingTileRect = null;
    window.Repaint();
}

function on_playback_pause() {
    if (spectrumTimer) {
        window.ClearInterval(spectrumTimer);
        spectrumTimer = null;
    }
    spectrumBars = [0, 0, 0, 0];
    if (showSpectrum && playingTrackHandle && !fb.IsPaused && window.IsVisible) {
        spectrumTimer = window.SetInterval(on_timer, 50);
    }
    window.Repaint();
}

function on_playback_order_changed() {
    window.Repaint();
}

function on_playback_queue_changed(origin) {
    // Only rows whose queue position actually changed need a rebuild (the
    // queue index "(n)" in their index column). A full rebuildRowItems() ran
    // for EVERY queue change, even one that touched tracks not shown here.
    const oldPositions = new Map(queueCache);
    refreshQueueCache();
    let visualChange = false;
    for (let i = 0; i < rowItems.length && !visualChange; i++) {
        const r = rowItems[i];
        if (r.type === 'track') {
            visualChange = rowQueueChanged(r, oldPositions);
        } else if (r.type === 'groupcard' && r.tracks) {
            for (let c = 0; c < r.tracks.length; c++) {
                const cell = r.tracks[c];
                if (cell.type === 'track' && rowQueueChanged(cell, oldPositions)) {
                    visualChange = true;
                    break;
                }
            }
        }
    }
    if (visualChange) rebuildRowItems();
    // The queue index is drawn inside the list viewport only.
    repaintList();
}

/**
 * True when a row's queue position differs between the previous and the
 * refreshed queue cache (absent counts as position null).
 * @param {object} item - Track row or card cell
 * @param {Map<string, number>} oldPositions - Queue positions before refresh
 * @returns {boolean}
 */
function rowQueueChanged(item, oldPositions) {
    const h = playlistAt(item.trackIdx);
    if (!h) return false;
    return (oldPositions.get(h.Path) || null) !== (queueCache.get(h.Path) || null);
}

// ========================
// CALLBACKS - Timer
// ========================

/**
 * Spectrum visualizer animation timer (~20fps).
 * Generates sine-wave based pseudo-spectrum for visual interest.
 */
function on_timer() {
    if (!showSpectrum || !playingTrackHandle) {
        if (spectrumTimer) {
            window.ClearInterval(spectrumTimer);
            spectrumTimer = null;
        }
        return;
    }

    // While the panel is not visible nothing is painted, so ticking would only
    // burn CPU (the timer used to run at 20fps even when the panel was hidden).
    // Freeze the bars here; the next tick after the panel is shown resumes.
    if (!window.IsVisible) return;

    spectrumTime += 0.4;
    for (let i = 0; i < 4; i++) {
        const freq1 = 1.2 + (i * 0.4);
        const freq2 = 1.8 + (i * 0.3);
        const wave1 = Math.sin(spectrumTime * freq1);
        const wave2 = Math.sin(spectrumTime * freq2 + 2.0);
        const combined = (wave1 + wave2) / 2;
        const normalized = (combined + 1) / 2;
        spectrumBars[i] = 0.1 + (normalized * 0.9);
    }
    // The spectrum badge paints inside the playing element: the track row in
    // list mode, the now-playing tile AND (when expanded) the playing row in
    // grid mode. Repaint just those rects - padded for the row indicator's 4px
    // overshoot and the tile's outer glow. Both rects are re-captured on every
    // paint (on_paint nulls them first), so a null here means the playing
    // element is not on screen at all: nothing is animating, repaint nothing.
    const row = g_playingRowRect;
    const tile = g_playingTileRect;
    if (row) {
        window.RepaintRect(Math.max(0, row.x - 2), Math.max(0, row.y - 6),
            row.w + 4, row.h + 12);
    }
    if (tile) {
        window.RepaintRect(Math.max(0, tile.x - 6), Math.max(0, tile.y - 6),
            tile.w + 12, tile.h + 12);
    }
}

/**
 * Playing-row progress bar timer. Repaints only the playing row's rect.
 * @returns {void}
 */
function onPlayProgressTick() {
    if (!showPlayingProgress || !playingTrackHandle) {
        if (playProgressTimer) {
            window.ClearInterval(playProgressTimer);
            playProgressTimer = null;
        }
        return;
    }
    // Nothing paints while the panel is hidden; skip the poll entirely.
    if (!window.IsVisible) return;
    const length = fb.PlaybackLength;
    const frac = length > 0 ? Math.max(0, Math.min(1, fb.PlaybackTime / length)) : 0;
    // A paused track leaves the fraction unchanged, so this doubles as the pause
    // check and avoids having to entangle the pause callback's spectrum logic.
    if (Math.abs(frac - playProgressFrac) < 0.001) return;
    playProgressFrac = frac;
    if (g_playingRowRect) {
        window.RepaintRect(g_playingRowRect.x, g_playingRowRect.y,
            g_playingRowRect.w, g_playingRowRect.h);
    }
}

// ========================
// CALLBACKS - Mouse
// ========================

/**
 * Handles left button mouse down event.
 */
function on_mouse_lbtn_down(x, y) {
    // Check header button clicks
    if (y >= 0 && y < headerH) {
        for (let key in buttons) {
            const b = buttons[key];
            if (typeof b.x === 'number' && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + btnH) {
                handleButtonClick(b.id, x, y);
                // Dismiss the switcher overlay when a header button is used
                closeSwitcherIfOpen();
                return;
            }
        }
    }

    // Toggle playlist switcher on header title click
    if (x >= 0 && x < searchBarX && y >= 0 && y < headerH) {
        showSwitcher = !showSwitcher;
        isSwitcherSearchFocused = showSwitcher;
        if (isSwitcherSearchFocused) startCursorTimer();
        else stopCursorTimer();
        switcherFilter = "";
        updateFilteredPlaylists();
        window.Repaint();
        return;
    }

    // Search bar interaction
    const sb = getSearchBarRect();
    if (x >= sb.x && x <= sb.x + sb.w &&
        y >= sb.y && y <= sb.y + sb.h) {
        // Using the main search bar should dismiss the switcher overlay
        closeSwitcherIfOpen();
        const closeBtnX = sb.x + sb.w - sb.h;
        if (x >= closeBtnX) {
            if (searchFilter) {
                setSearchFilter("");
                updateFilteredTracks();
            } else {
                findMode = !findMode;
                window.SetProperty(PROP.SEARCH_FIND_MODE, findMode);
                updateFilteredTracks();
            }
            isSearchBarFocused = true;
            startCursorTimer();
            window.Repaint();
            return;
        }
        if (!isSearchBarFocused) {
            isSearchBarFocused = true;
            startCursorTimer();
        }
        isSwitcherSearchFocused = false;
        window.Repaint();
        return;
    } else {
        if (isSearchBarFocused) stopCursorTimer();
        isSearchBarFocused = false;
        window.Repaint();
    }

    // Suppress batch scanning when clicking
    if (isBatchArtScanning) stopBatchArtScan("stopped");

    scrollVelocity = 0;
    mouseDown = true;
    mouseDownX = x;
    mouseDownY = y;
    mouseDownOnSelected = false;

    if (hoverBtn !== -1) {
        handleButtonClick(hoverBtn, x, y);
        return;
    }

    // Switcher overlay handling - only handle if click is within switcher bounds
    if (showSwitcher && isMouseOverSwitcher(x, y)) {
        handleSwitcherClick(x, y);
        return;
    }

    // Scrollbar: the thumb starts a drag; a click on the track above/below it
    // pages the list one viewport toward the click (classic scrollbar behavior).
    const listH = wh - headerH - footerH;
    if (totalContentHeight > listH &&
        x > ww - LAYOUT.MAIN_SCROLL_NORMAL_W &&
        y > headerH && y < wh - footerH) {
        const thumb = getMainScrollThumb(listH);
        if (y >= thumb.y && y < thumb.y + thumb.h) {
            isDraggingScroll = true;
        } else {
            // No drag follows a track click, so clear any drag origin left by an
            // earlier row click - moving while held would start a marquee.
            dragStartIndex = -1;
            dragStartIsHeader = false;
            // Jump straight to the clicked track position (proportional along the
            // scrollbar track) instead of paging one viewport at a time.
            const maxScroll = Math.max(0, totalContentHeight - listH);
            const trackFrac = (y - thumb.trackTop - thumb.h / 2) / Math.max(1, thumb.trackH - thumb.h);
            const next = Math.max(0, Math.min(maxScroll, trackFrac * maxScroll));
            if (next !== scrollOffset) {
                scrollVelocity = 0;
                scrollOffset = scrollTarget = next;
                artPumpTried = null;
                pumpVisibleRowArt();
                loadVisibleGridArt();
                window.Repaint();
            }
        }
        return;
    }

    // Track/row selection - always allowed when not clicking on switcher
    const row = getItemAt(x, y);
    if (row) {
        handleTrackClick(row, x, y);
    } else if (y >= headerH && y < wh - footerH) {
        clearSelection();
        focusedIndex = -1;
        dragStartIndex = -1;
        dragStartIsHeader = false;
        mouseDownOnSelected = false;
        window.Repaint();
    }

    // If clicked outside switcher while it was pinned, close it
    if (showSwitcher && !isMouseOverSwitcher(x, y) && !switcherPinned) {
        showSwitcher = false;
        isSwitcherSearchFocused = false;
        stopCursorTimer();
        window.Repaint();
    }
}

/**
 * Handles clicks within the switcher overlay.
 */
function handleSwitcherClick(x, y) {
    // Freeze any in-flight momentum before the hit-test. The physics loop
    // rewrites switcherOffset every frame, so a click landing mid-animation
    // resolved against geometry that was already stale, and the list kept
    // sliding under the cursor while the rename/delete modal was open.
    stopSwitcherScrollTimer();
    switcherScrollVelocity = 0;

    const r = getSwitcherRect();
    const switchW = r.w, sx = r.x, sy = r.y;

    // Check if clicking outside switcher bounds
    if (!(x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)) {
        // Only close if not pinned
        if (!switcherPinned) {
            showSwitcher = false;
            isSwitcherSearchFocused = false;
            stopCursorTimer();
        }
        window.Repaint();
        return;
    }


    // Search area click
    if (y < r.startY) {
        isSwitcherSearchFocused = true;
        isSearchBarFocused = false;
        startCursorTimer();
        window.Repaint();
        return;
    }

    isSwitcherSearchFocused = false;
    stopCursorTimer();

    // Bottom action bar: Add New Playlist, Sort, Lock, and Pin buttons
    // MUST be checked BEFORE the row-index calculation to prevent early return
    // when clicking in the bottom bar area (which would produce an out-of-range index)
    const barY = r.barY;
    if (y >= barY && y < barY + SWITCHER_BOTTOM_BAR_H) {
        const segGap = 10;
        const segW = Math.floor((switchW - 50) / 4);
        const addBtnX = sx + 10;
        const addBtnW = segW;
        const sortBtnX = addBtnX + addBtnW + segGap;
        const sortBtnW = segW;
        const lockBtnX = sortBtnX + sortBtnW + segGap;
        const lockBtnW = segW;
        const pinBtnX = lockBtnX + lockBtnW + segGap;
        const pinBtnW = segW;

        // Add New Playlist button
        if (x >= addBtnX && x <= addBtnX + addBtnW) {
            try {
                const name = utils.InputBox(window.ID,
                    "Enter a name for the new playlist:",
                    "New Playlist", "New Playlist", true);
                if (name) {
                    const newIdx = plman.CreatePlaylist(plman.PlaylistCount, name);
                    switcherTextCache.clear();
                    updateFilteredPlaylists();
                    // Immediately switch to the new playlist
                    loadPlaylistByIndex(newIdx);
                    showSwitcher = false;
                    isSwitcherSearchFocused = false;
                    stopCursorTimer();
                    window.Repaint();
                }
            } catch (e) { /* canceled */ }
            return;
        }

        // Sort toggle button
        if (x >= sortBtnX && x <= sortBtnX + sortBtnW) {
            switcherSortAsc = !switcherSortAsc;
            plman.SortPlaylistsByName(switcherSortAsc ? 1 : -1);
            switcherTextCache.clear();
            updateFilteredPlaylists();
            window.Repaint();
            return;
        }

        // Lock/Unlock button (toggles lock for the currently displayed playlist)
        if (x >= lockBtnX && x <= lockBtnX + lockBtnW) {
            if (selectedPlaylistGUID) {
                if (lockedPlaylists.has(selectedPlaylistGUID)) {
                    lockedPlaylists.delete(selectedPlaylistGUID);
                    showStatusMessage('Playlist unlocked');
                } else {
                    lockedPlaylists.add(selectedPlaylistGUID);
                    showStatusMessage('Playlist locked');
                }
                window.SetProperty(PROP.PLAYLIST_LOCKED, JSON.stringify(Array.from(lockedPlaylists)));
                window.Repaint();
            }
            return;
        }

        // Pin/Unpin button
        if (x >= pinBtnX && x <= pinBtnX + pinBtnW) {
            switcherPinned = !switcherPinned;
            window.SetProperty(PROP.SWITCHER_PINNED, switcherPinned);
            showStatusMessage(switcherPinned ? "Playlist switcher pinned" : "Playlist switcher unpinned");
            window.Repaint();
            return;
        }
        
        // Click in bottom bar area but not on any button - consume event to prevent fall-through
        window.Repaint();
        return;
    }

    // Row hit-test MUST use the shared inverse of switcherRowY(). That helper
    // used to drop the whole-row part of the scroll offset and return a
    // viewport-relative row number, so every click landed on
    // `filterIdx - floor(switcherOffset)` - the wrong playlist by exactly the
    // scrolled distance, i.e. only once the list was not at the top. It also
    // affected the delete/rename icons below, which could then be confirmed
    // against a different playlist's name.
    const filterIdx = switcherRowIndexAtY(y, r);
    if (filterIdx < 0) return;
    const pIdx = filteredPlaylists[filterIdx];

    // Icon hit zones come from the same helper the paint path uses.
    const icons = getSwitcherRowIcons(r);
    const { deleteX, editX } = icons;
    const editW = 20, deleteW = 28;

    // Edit (rename) button check
    if (x > editX && x < editX + editW) {
        try {
            const newName = utils.InputBox(window.ID,
                "Enter a new name for the playlist:",
                "Rename Playlist",
                plman.GetPlaylistName(pIdx), true);
            if (newName) {
                plman.RenamePlaylist(pIdx, newName);
                // Update selected name if this is the current playlist
                if (pIdx === plman.FindByGUID(selectedPlaylistGUID)) {
                    selectedPlaylistName = newName;
                    window.SetProperty(PROP.INTERNAL_LAST_NAME, newName);
                }
                switcherTextCache.clear();
                updateFilteredPlaylists();
                window.Repaint();
            }
        } catch (e) { /* canceled */ }
        return;
    }

    // Delete button check
    if (x > deleteX && x < deleteX + deleteW) {
        if (plman.PlaylistCount > 1) {
            const confirm = utils.MessageBox(
                "Are you sure you want to delete the playlist '" +
                plman.GetPlaylistName(pIdx) + "'?",
                "Delete Playlist", MessageBoxButtons.YesNo, MessageBoxIcon.Question, MessageBoxDefaultButton.Button1, "", window.ID);
            if (confirm === 6) {
                plman.RemovePlaylistSwitch(pIdx);
                // Clear switcher cache after playlist deletion
                switcherTextCache.clear();
            }
            updateFilteredPlaylists();
            window.Repaint();
        }
        return;
    }

    // Scrollbar drag check. The zone is the WIDTH ACTUALLY PAINTED (4px idle,
    // 8px hovered/dragged) rather than always reserving the wide bar, which
    // made the pixels just left of the thin bar a dead zone that started a drag
    // with no thumb under the cursor.
    const sThumb = getSwitcherScrollThumb(r, isHoverSwitcherScroll);
    if (sThumb.visible && x > sx + switchW - sThumb.w) {
        isDraggingSwitcherScroll = true;
        scrollDragY = y;
        return;
    }

    // Select playlist (only if click is in the list area, not on action buttons)
    loadPlaylistByIndex(pIdx);
    showSwitcher = false;
    isSwitcherSearchFocused = false;
    stopCursorTimer();
}

/**
 * Handles click on a track row or group header.
 */
function handleTrackClick(row, x, y) {
    const listH = wh - headerH - footerH;
    const listW = ww - (totalContentHeight > listH ? LAYOUT.MAIN_SCROLL_NORMAL_W : 0);
    const idx = row.trackIdx;
    const wasSelected = selectedIndices.has(idx);
    const isCtrl = utils.IsKeyPressed(VK_CONTROL);

    // Grid group card header click - toggle that group's expand/collapse only
    if (row.type === 'groupcard') {
        // Hover-select checkbox toggle (tile's left strip) - same as list mode
        if (hoverSelect && x >= row.x && x < row.x + 30) {
            if (selectedIndices.has(idx)) selectedIndices.delete(idx);
            else selectedIndices.add(idx);
            focusedIndex = idx;

            window.Repaint();
            return;
        }
        toggleGroupCollapse(row.key);
        dragStartIndex = idx;
        dragStartIsHeader = false;
        mouseDownOnSelected = false;
        window.Repaint();
        return;
    }


    // Group header click - select all tracks in group
    if (row.type === 'header') {
        if (!isCtrl) clearSelection();
        const meta = getCachedMetadata(playlistAt(idx));
        const groupKey = meta ? meta.groupKey : "";
        if (groupKey) {
            for (let i = 0; i < filteredTrackIndices.length; i++) {
                const tIdx = filteredTrackIndices[i];
                const tMeta = getCachedMetadata(playlistAt(tIdx));
                if (tMeta && tMeta.groupKey === groupKey) selectedIndices.add(tIdx);
            }
        }
        focusedIndex = idx;

        dragStartIndex = idx;
        dragStartIsHeader = true;
        mouseDownOnSelected = true;
        window.Repaint();
        return;
    }

    // Hover-select checkbox toggle (index column).
    // Use the row's actual left edge (card-local for grid-expanded rows).
    const chkLeft = (row.x !== undefined) ? row.x : 0;
    if (hoverSelect && x >= chkLeft + LAYOUT.ART_OFFSET && x < chkLeft + LAYOUT.ART_OFFSET + 30) {
        if (selectedIndices.has(idx)) selectedIndices.delete(idx);
        else selectedIndices.add(idx);
        focusedIndex = idx;
        window.Repaint();
        return;
    }

    // Track row interactions.
    // Rows are drawn in panel space for list mode but in card-local space for
    // grid-expanded cards (row.x/row.w are the card's left edge / width), so
    // hit-test against the actual row edges to match the drawn geometry.
    const rowLeft = (row.x !== undefined) ? row.x : 0;
    const rowRight = (row.w !== undefined) ? row.x + row.w : listW;
    let trackTextX = rowLeft + LAYOUT.INDEX_OFFSET;
    if (showTrackArt) trackTextX += (row.height - 6) + 10;

    // Love column click
    if (showLoveColumn && x >= trackTextX && x < trackTextX + LAYOUT.LOVE_W) {
        const handle = playlistAt(idx);
        if (!handle) return;
        const currentLoved = loveTF.EvalWithMetadb(handle) === '1' ? 1 : 0;
        const handleList = new FbMetadbHandleList(handle);
        if (currentLoved === 1) {
            const unloveUpdate = { "MOOD": "" };
            unloveUpdate[lovedTagStr] = "0";
            try { handleList.UpdateFileInfoFromJSON(JSON.stringify([unloveUpdate])); } catch (e) {}
        } else {
            const loveUpdate = { "MOOD": getLocalDateStamp() };
            loveUpdate[lovedTagStr] = "1";
            try { handleList.UpdateFileInfoFromJSON(JSON.stringify([loveUpdate])); } catch (e) {}
        }
        // Invalidate so the heart repaints from the new tag immediately instead
        // of waiting for the next full rebuild.
        metadataCache.delete(metadataCacheKey(handle));
        const ri = findRatingRowItem(handle);
        if (ri) ri.loved = currentLoved === 1 ? 0 : 1;
        isHoverLove = false;
        window.Repaint();
        // Notify fluent-control-panel so its Last.fm love sync runs for this track.
        const newLoved = currentLoved === 1 ? 0 : 1;
        try { loveToggleChannel.postMessage({ type: 'sync-love', path: handle.Path, subsong: handle.SubSong, loved: newLoved }); } catch (e) {}
        return;
    }

    // Rating column click
    const ratingStart = rowRight - (showTimeColumn ? LAYOUT.TIME_COL_W : 0) - LAYOUT.RATING_COL_W;
    const starsX = ratingStart + (LAYOUT.RATING_COL_W - totalStarsW) / 2;
    if (showRatingColumn &&
        x >= ratingStart &&
        x <= rowRight - (showTimeColumn ? LAYOUT.TIME_COL_W : 0)) {
        const handle = playlistAt(idx);
        if (!handle) return;
        let newRating = 0;
        if (x >= starsX) {
            // Clamp to 1..5 inside the star strip so the left edge of the first
            // star sets rating 1 (not 0), and the click never overshoots 5.
            const clickedStar = Math.min(5, Math.max(1, Math.ceil((x - starsX) / (totalStarsW / 5))));
            // Star toggle: clicking a star sets its value, clicking the star
            // that is already the active rating resets (clears) it — same
            // semantics as fluent-control-panel's rating stars. The current
            // rating is read live from the Playback Statistics DB so the toggle
            // stays correct immediately after an external rating change, instead
            // of relying on the row item's cached value which may not have been
            // refreshed by the hook path or visible-window poll yet.
            const currentRating = getLiveRating(handle);
            newRating = (clickedStar === currentRating) ? 0 : clickedStar;
        }
        // Single source of truth for rating writes: updates this panel AND
        // broadcasts to every other instance for real-time cross-panel sync.
        setTrackRating(handle, newRating);
        return;
    }

    // Selection logic
    const isShift = utils.IsKeyPressed(VK_SHIFT);

    if (isCtrl && isShift) {
        // Ctrl+Shift: extend selection range from anchor, ADDING to existing selection
        if (focusedIndex !== -1) {
            const start = Math.min(focusedIndex, idx);
            const end = Math.max(focusedIndex, idx);
            for (let i = start; i <= end; i++) {
                selectedIndices.add(i);
            }
        } else {
            selectedIndices.add(idx);
        }
        focusedIndex = idx;
    } else if (isCtrl) {
        if (selectedIndices.has(idx)) selectedIndices.delete(idx);
        else selectedIndices.add(idx);
        focusedIndex = idx;
    } else if (isShift && focusedIndex !== -1) {
        selectedIndices.clear();
        const start = Math.min(focusedIndex, idx);
        const end = Math.max(focusedIndex, idx);
        for (let i = start; i <= end; i++) {
            selectedIndices.add(i);
        }
    } else {
        if (!wasSelected) {
            clearSelection();
            selectedIndices.add(idx);
            focusedIndex = idx;
    
        }
    }
    dragStartIndex = idx;
    dragStartIsHeader = false;
    mouseDownOnSelected = wasSelected;
}

/**
 * Middle-click toggle for auto-scroll mode.
 */
function on_mouse_mbtn_down(x, y) {
    isAutoScrollMode = !isAutoScrollMode;

    if (isAutoScrollMode) {
        autoScrollAnchorY = y;
        scrollVelocity = 0;
        window.SetCursor(IDC_HAND);
        startMiddleScroll();
    } else {
        stopMiddleScroll();
    }
    window.Repaint();
}

function on_mouse_mbtn_up(x, y) {
    // Middle-click is toggle-based; no action on release
}

/**
 * Handles mouse movement for hover states, dragging, and marquee selection.
 */
function on_mouse_move(x, y) {
    m_x = x;
    m_y = y;
    let oldHover = hoverBtn;
    let oldHoverScroll = isHoverScroll;
    let oldHoverRatingIndex = hoverRatingIndex;
    let oldHoverCheckboxIndex = hoverCheckboxIndex;
    let isHand = false;
    let isIBeam = false;
    let tooltipText = "";
    // Reset the hovered-grid-tile marker; drawTrackRows re-sets it for the tile
    // currently under the cursor so we can detect hover hand-offs for repaint.
    g_hoverGridTile = null;

    hoverBtn = -1;
    hoverSwitcherIdx = -1;

    // Header hover detection
    handleHeaderHover(x, y, () => { isHand = true; }, (text) => { tooltipText = text; },
        () => { isIBeam = true; });

    // Scrollbar hover
    const listH = wh - headerH - footerH;
    if (!showSwitcher && totalContentHeight > listH &&
        x >= ww - LAYOUT.MAIN_SCROLL_NORMAL_W &&
        y >= headerH && y <= wh - footerH) {
        isHoverScroll = true;
        isHand = true;
    } else if (showSwitcher) {
        handleSwitcherHover(x, y);
    } else {
        isHoverScroll = false;
    }

    // Track area hover (rating, love, art)
    hoverRatingIndex = -1;
    const oldHoverLove = isHoverLove;
    isHoverLove = false;
    handleTrackAreaHover(x, y, listH, () => { isHand = true; });

    // Set hand cursor for rating/love/art interactive columns
    if (hoverRatingIndex !== -1 || isHoverLove) {
        isHand = true;
    }

    // Drag threshold check
    const dx = x - mouseDownX;
    const dy = y - mouseDownY;
    const movedPastThreshold = Math.sqrt(dx * dx + dy * dy) >= LAYOUT.DRAG_THRESHOLD;

    // Initiate drag for selected tracks
    if (mouseDown && movedPastThreshold && dragStartIndex !== -1 && !isReordering && !isSelecting) {
        if (mouseDownOnSelected) {
            isSelecting = false;
            isReordering = false;
            dragTargetIndex = -1;
            ignoreSelectionSync = true;
            
            // Show switcher if pinned when drag starts
            if (switcherPinned && !showSwitcher) {
                showSwitcher = true;
                isSwitcherSearchFocused = false;
                switcherFilter = "";
                updateFilteredPlaylists();
            }

            window.Repaint();

            const selectedHandles = new FbMetadbHandleList();
            const sortedIndices = Array.from(selectedIndices).sort((a, b) => a - b);
            for (let idx of sortedIndices) {
                const dragHandle = playlistAt(idx);
                if (dragHandle) selectedHandles.Add(dragHandle);
            }

            fb.DoDragDrop(window.ID, selectedHandles, DROPEFFECT_COPY | DROPEFFECT_MOVE);
            ignoreSelectionSync = false;
            mouseDown = false;
            return;
        }
    }

    // Handle various drag states
    handleDragStates(x, y, movedPastThreshold);

    // Tooltip
    if (tooltipText !== window.Tooltip.Text) {
        window.Tooltip.Text = tooltipText;
        window.Tooltip.Activate();
    }
    if (!tooltipText && !showSwitcher) window.Tooltip.Deactivate();

    // Cursor
    if (isAutoScrollMode) {
        window.SetCursor(IDC_HAND);
    } else {
        window.SetCursor(isIBeam ? IDC_IBEAM : (isHand ? IDC_HAND : IDC_ARROW));
    }

    // Repaint if state changed. Header-button hover only affects the header band,
    // so repaint that region; everything else (rating/love/scroll/drag) is within
    // the list viewport, so repaint just that to avoid redrawing the whole window.
    if (oldHover !== hoverBtn) {
        window.RepaintRect(0, 0, ww, headerH);
    } else if (oldHoverScroll !== isHoverScroll ||
        oldHoverRatingIndex !== hoverRatingIndex || oldHoverLove !== isHoverLove ||
        oldHoverCheckboxIndex !== hoverCheckboxIndex ||
        isDraggingScroll || isDraggingSwitcherScroll || isAutoScrollMode ||
        isReordering || isSelecting || hoverRatingIndex !== -1) {
        repaintList();
    }

    // The hovered grid tile (if any) is set during the list paint. Repaint when
    // it changes so the hover-zoom animation starts/stops immediately.
    if (gridMode && !showSwitcher && g_hoverGridTile !== prevHoverGridTile) {
        prevHoverGridTile = g_hoverGridTile;
        repaintList();
    }
}

/**
 * Handles hover state for the header area including buttons and search bar.
 */
function handleHeaderHover(x, y, setHand, setTooltip, setIBeam) {
    if (y >= 0 && y < headerH) {
        const headerBtnTips = {
            16: "Go to currently playing track",
            18: "Toggle Grouping",
            28: "Collapse / Expand All Groups",
            29: "Toggle Grid / List View",
            31: "Lock / Unlock playlist (blocks delete, clear, and track edits)",
            32: "Settings"
        };
        for (let key in buttons) {
            const b = buttons[key];
            if (typeof b.x === 'number' && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + btnH) {
                hoverBtn = b.id;
                setHand();
                setTooltip(headerBtnTips[b.id] || "");
                return;
            }
        }

        // Search bar hover
        const sb = getSearchBarRect();
        if (x >= sb.x && x <= sb.x + sb.w) {
            if (y >= sb.y && y <= sb.y + sb.h) {
                const closeBtnX = sb.x + sb.w - sb.h;
                if (x >= closeBtnX) {
                    setHand();
                    setTooltip(searchFilter
                        ? "Clear Search"
                        : (findMode
                            ? "Disable Find Mode (currently: FIND / highlight matches)"
                            : "Enable Find Mode (currently: FILTER / narrow list)"));
                } else {
                    setIBeam();
                }
            }
        }
    }
}

/**
 * Handles hover state for the switcher overlay.
 */
function handleSwitcherHover(x, y) {
    const r = getSwitcherRect();
    const switchW = r.w, sx = r.x, sy = r.y;

    // Reset hover states
    hoverEditIdx = -1;
    hoverDeleteIdx = -1;
    hoverAddNewBtn = false;
    hoverSortBtn = false;
    hoverPinBtn = false;
    hoverLockBtn = false;

    // Deliberately the WIDE width, not the painted idle width: this zone is what
    // widens the bar, so testing against the 4px thin bar would make the wide
    // bar unreachable.
    if (filteredPlaylists.length > r.visCount &&
        x >= r.x + r.w - LAYOUT.SWITCHER_SCROLL_W &&
        y >= sy && y <= r.startY + r.listH) {
        isHoverSwitcherScroll = true;
    } else {
        isHoverSwitcherScroll = false;
    }

    // Check bottom bar buttons
    const barY = r.barY;
    if (y >= barY && y < barY + SWITCHER_BOTTOM_BAR_H) {
        const segGap = 10;
        const segW = Math.floor((switchW - 50) / 4);
        const addBtnX = sx + 10;
        const addBtnW = segW;
        const sortBtnX = addBtnX + addBtnW + segGap;
        const sortBtnW = segW;
        const lockBtnX = sortBtnX + sortBtnW + segGap;
        const lockBtnW = segW;
        if (x >= addBtnX && x <= addBtnX + addBtnW) {
            hoverAddNewBtn = true;
        } else if (x >= sortBtnX && x <= sortBtnX + sortBtnW) {
            hoverSortBtn = true;
        } else if (x >= lockBtnX && x <= lockBtnX + lockBtnW) {
            hoverLockBtn = true;
        } else if (x >= lockBtnX + lockBtnW + segGap && x <= sx + switchW - 10) {
            hoverPinBtn = true;
        }
        return;
    }

    // Check list item hover states (edit/delete and selection)
    const startIdx = Math.max(0, Math.floor(switcherOffset));
    const lastIdx = Math.min(filteredPlaylists.length - 1, startIdx + r.visCount);
    const icons = getSwitcherRowIcons(r);
    const { deleteX, editX, scrollReserved } = icons;
    const editW = 20, deleteW = 28;

    for (let filterIdx = startIdx; filterIdx <= lastIdx; filterIdx++) {
        // Shared row geometry - identical to the paint path.
        const py = switcherRowY(filterIdx, r);
        if (!isSwitcherRowDrawn(filterIdx, r)) continue;

        // Check if mouse is over this list item area
        const isOverItem = x >= sx + 1 && x <= sx + switchW - scrollReserved &&
                          y >= py && y < py + r.rowH;

        // Check edit icon
        if (isOverItem && x >= editX && x < editX + editW) {
            hoverEditIdx = filterIdx;
            hoverSwitcherIdx = filterIdx;
        }
        // Check delete icon
        else if (isOverItem && x >= deleteX && x < deleteX + deleteW) {
            hoverDeleteIdx = filterIdx;
            hoverSwitcherIdx = filterIdx;
        }
        // Check playlist item hover (for selection)
        else if (isOverItem) {
            hoverSwitcherIdx = filterIdx;
        }
    }
}

/**
 * Handles hover over the track list area (rating, love, art columns).
 */
function handleTrackAreaHover(x, y, listH, setHand) {
    if (y < headerH || y >= wh - footerH) return;

    const listW = ww - (totalContentHeight > listH ? LAYOUT.MAIN_SCROLL_NORMAL_W : 0);
    const row = getItemAt(x, y);

    if (!row) return;

    if (row.type === 'header') {
        const artSize = row.height - 10;
        const artX = LAYOUT.ART_OFFSET;
        const artY = headerH + row.y - scrollOffset + 5;
        if (x >= artX && x <= artX + artSize && y >= artY && y <= artY + artSize) {
            hoverRatingIndex = row.trackIdx;
        }
    } else if (row.type === 'track') {
        // Rows are drawn in panel space for list mode (x left edge = 0) but in
        // card-local space for grid-expanded cards (row.x/row.w are the card's
        // left edge / width). Hit-test against the actual row edges so the
        // hover-select checkbox, love and rating columns line up with what is
        // drawn instead of being offset by the card padding.
        const rowLeft = (row.x !== undefined) ? row.x : 0;
        const rowRight = (row.w !== undefined) ? row.x + row.w : listW;
        if (hoverSelect && x >= rowLeft + LAYOUT.ART_OFFSET && x < rowLeft + LAYOUT.ART_OFFSET + 30) {
            hoverCheckboxIndex = row.trackIdx;
            if (setHand) setHand();
        }
        if (showRatingColumn &&
            x >= rowRight - (showTimeColumn ? LAYOUT.TIME_COL_W : 0) - LAYOUT.RATING_COL_W &&
            x <= rowRight - (showTimeColumn ? LAYOUT.TIME_COL_W : 0)) {
            hoverRatingIndex = row.trackIdx;
        }

        let trackTextX = rowLeft + LAYOUT.INDEX_OFFSET;
        if (showTrackArt) trackTextX += (row.height - 6) + 10;
        if (showLoveColumn &&
            x >= trackTextX && x < trackTextX + LAYOUT.LOVE_W &&
            y >= headerH + row.y - scrollOffset &&
            y < headerH + row.y - scrollOffset + row.height) {
            isHoverLove = true;
            hoverRatingIndex = row.trackIdx;
        }
    } else if (row.type === 'groupcard') {
        // Tile hover (collapsed or the tile slot of an expanded card): hand
        // cursor + art play-overlay affordance, consistent with the prominent
        // whole-tile hover border/tint drawn in drawTileContent.
        if (setHand) setHand();
        // Hover-select checkbox: reveal in the tile's left strip (consistent
        // with the list-mode index-column checkbox behavior).
        if (hoverSelect && x >= row.x && x < row.x + 30) {
            hoverCheckboxIndex = row.trackIdx;
            if (setHand) setHand();
        }
        const pad = LAYOUT.TILE_ART_PAD;
        const artSize = row.w - pad * 2;
        const artX = row.x + pad;
        const artY = headerH + row.y - scrollOffset + pad;
        if (x >= artX && x <= artX + artSize && y >= artY && y <= artY + artSize) {
            hoverRatingIndex = row.trackIdx;
        }
    }
}

/**
 * Handles various drag states (scroll drag, reordering, marquee selection).
 */
function handleDragStates(x, y, movedPastThreshold) {
    if (isDraggingScroll) {
        const listH = wh - headerH - footerH;
        const pct = Math.max(0, Math.min(1, (y - headerH) / listH));
        const newScrollOffset = pct * (totalContentHeight - listH);
        if (Math.abs(newScrollOffset - scrollOffset) > 0.01) {
            scrollVelocity = 0;
            scrollOffset = scrollTarget = Math.max(0,
                Math.min(totalContentHeight - listH, newScrollOffset));
            window.Repaint();
        }
    } else if (movedPastThreshold && !isAutoScrollMode &&
               !isDraggingSwitcherScroll && dragStartIndex !== -1) {
        if (mouseDownOnSelected && !searchFilter) {
            isReordering = true;
            const r = getItemAt(x, y);
            dragTargetIndex = r ? r.trackIdx : playlist.Count;
        } else if (!isReordering) {
            isSelecting = true;
            const r = getItemAt(x, y);
            if (r && (r.type === 'track')) {
                const startIdx = filteredPosOf(dragStartIndex);
                const currentIdx = filteredPosOf(r.trackIdx);
                if (startIdx !== -1 && currentIdx !== -1) {
                    // Ctrl+Marquee: add to existing selection instead of clearing it
                    const isCtrl = utils.IsKeyPressed(VK_CONTROL);
                    if (!isCtrl) selectedIndices.clear();
                    const s = Math.min(startIdx, currentIdx);
                    const e = Math.max(startIdx, currentIdx);
                    for (let i = s; i <= e; i++) {
                        selectedIndices.add(filteredTrackIndices[i]);
                    }
                    focusedIndex = r.trackIdx;
                }
            }
        }
    } else if (isDraggingSwitcherScroll) {
        const sr = getSwitcherRect();
        const t = getSwitcherScrollThumb(sr, true);

        if (t.trackH > 0) {
            // Measured from the LIST top (sr.startY), not the overlay top, and
            // with the same thumb height the paint path uses - this previously
            // used sr.y and a 15px minimum, so the thumb jumped to an offset
            // ~30px off from the position it was grabbed at.
            const mouseRelativeY = y - t.trackTop - t.h / 2;
            const pct = Math.max(0, Math.min(1, mouseRelativeY / t.trackH));
            const maxS = Math.max(0, filteredPlaylists.length - sr.visCount);
            const newOffset = Math.max(0, Math.min(maxS, Math.floor(pct * maxS)));
            if (newOffset !== switcherOffset) {
                // offset, target and velocity move together. Leaving the target
                // (and the momentum velocity) stale made the next wheel or
                // hover auto-scroll animate the list back to where it was
                // before the drag.
                switcherOffset = switcherScrollTarget = newOffset;
                switcherScrollVelocity = 0;
            }
        }
    }

    // Middle-click auto-scroll direction
    if (isAutoScrollMode) {
        const delta = m_y - autoScrollAnchorY;
        middleScrollDirection = (delta < 0) ? -1 : (delta > 0) ? 1 : 0;
    }

    // Auto-scroll at panel edges during drag
    const autoScrollThreshold = 30;
    if ((isSelecting || isReordering) && !isDraggingScroll && !isDraggingSwitcherScroll) {
        if (y < headerH + autoScrollThreshold) {
            startAutoScroll(-1);
        } else if (y > wh - footerH - autoScrollThreshold) {
            startAutoScroll(1);
        } else {
            stopAutoScroll();
        }
    } else {
        stopAutoScroll();
    }
}

/**
 * Starts auto-scrolling the switcher when dragging near its edges.
 * @param {number} direction - -1 for up, 1 for down
 */
function startSwitcherDragAutoScroll(direction) {
    stopSwitcherDragAutoScroll();
    switcherAutoScrollDirection = direction;
    switcherAutoScrollTimer = window.SetInterval(() => {
        if (switcherAutoScrollDirection === 0 || dragDropTargetPlaylistIdx === -1) {
            stopSwitcherDragAutoScroll();
            return;
        }
        
        const sr = getSwitcherRect();
        const maxS = Math.max(0, filteredPlaylists.length - sr.visCount);

        // Scroll in the direction
        if (switcherAutoScrollDirection === -1 && switcherOffset > 0) {
            switcherScrollTarget = Math.max(0, switcherScrollTarget - 1);
            if (!smoothScroll) switcherOffset = switcherScrollTarget;
            else startSwitcherScrollTimer();
        } else if (switcherAutoScrollDirection === 1 && switcherOffset < maxS) {
            switcherScrollTarget = Math.min(maxS, switcherScrollTarget + 1);
            if (!smoothScroll) switcherOffset = switcherScrollTarget;
            else startSwitcherScrollTimer();
        }
        
        // Recalculate drag target based on new scroll position
        updateDragTargetFromMouse(m_x, m_y);
        // Only the switcher overlay can change visually during its drag
        // auto-scroll (row highlights + drag target), so keep the repaint
        // inside the switcher rect instead of the whole window.
        const r = getSwitcherRect();
        window.RepaintRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4);
    }, TIMING.AUTO_SCROLL_INTERVAL);
}

/**
 * Stops switcher auto-scroll timer.
 */
function stopSwitcherDragAutoScroll() {
    if (switcherAutoScrollTimer) {
        window.ClearInterval(switcherAutoScrollTimer);
        switcherAutoScrollTimer = null;
    }
    switcherAutoScrollDirection = 0;
}

/**
 * Updates dragDropTargetPlaylistIdx based on current mouse position and scroll offset.
 * Used to track which playlist the mouse is over during drag operations.
 */
function updateDragTargetFromMouse(x, y) {
    if (!showSwitcher || dragDropTargetPlaylistIdx === -1) return;

    const r = getSwitcherRect();
    const switchW = r.w, sx = r.x;

    // Only check list area
    if (x < r.x || x > r.x + r.w || y < r.startY || y > r.barY) {
        return;
    }

    // Shared row hit-test - the same inverse the paint path and the click
    // handler use, so the auto-scrolled drop target cannot drift from the row
    // the user is actually over.
    const filterIdx = switcherRowIndexAtY(y, r);
    if (filterIdx < 0) return;

    const { scrollReserved } = getSwitcherRowIcons(r);
    if (x <= sx + switchW - scrollReserved) {
        dragDropTargetPlaylistIdx = filteredPlaylists[filterIdx];
    }
}

/**
 * Left mouse button up handler - ends drag/selection operations.
 */
function on_mouse_lbtn_up() {

    // Resolve the row from the RELEASE position, not the press position, so the
    // row and the hit-rect below describe the same point. The previous version
    // used mouseDownY for getRowAt() but m_y for the art test, so a few pixels
    // of drift between press and release could play a DIFFERENT track than the
    // group whose art was actually clicked.
    const row = getRowAt(m_y);

    if (isReordering && dragStartIndex !== -1 && dragTargetIndex !== -1) {
        moveSelectedTracks(dragTargetIndex);
    } else if (!isSelecting && !isDraggingScroll && !isDraggingSwitcherScroll && !isAutoScrollMode) {
        // Non-drag click: clicking group album art plays the group's first track
        if (row && row.type === 'header') {
            const artSize = row.height - 10;
            const artX = LAYOUT.ART_OFFSET, artY = headerH + row.y - scrollOffset + 5;
            if (m_x >= artX && m_x <= artX + artSize && m_y >= artY && m_y <= artY + artSize) {
                playTrack(row.trackIdx);
                return;
            }
        }

        // If clicking on a selected track without Ctrl/Shift, keep only that track selected
        if (mouseDownOnSelected && !utils.IsKeyPressed(VK_CONTROL) && !utils.IsKeyPressed(VK_SHIFT)) {
            if (row && row.type === 'track') {
                clearSelection();
                selectedIndices.add(row.trackIdx);
                focusedIndex = row.trackIdx;
            }
        }
    }

    // Selection notifications are sent once, below (14.4): this path used to
    // broadcast the whole selection handle list two to three times per click
    // (here, after a marquee, and again unconditionally at the end), and
    // window.NotifyOthers is a SYNCHRONOUS cross-panel call, so each duplicate
    // blocked this panel while the receiving panels copied the handle list.

    // Comprehensive drag state reset (shared with on_mouse_leave / on_drag_leave
    // - these three blocks had drifted apart).
    resetDragState();

    syncSelectionToFoobar();
    stopAutoScroll();
    window.Repaint();
}

/**
 * Clears every piece of transient drag / marquee / selection state.
 *
 * Shared by on_mouse_lbtn_up, on_mouse_leave and on_drag_leave. The three
 * hand-maintained copies had drifted (only lbtn_up stopped the middle-scroll
 * timer and re-synced the native selection), so a drag abandoned by leaving
 * the panel could leave auto-scroll running.
 */
function resetDragState() {
    isDraggingScroll = false;
    isDraggingSwitcherScroll = false;
    isAutoScrollMode = false;
    stopMiddleScroll();
    isSelecting = false;
    isReordering = false;
    dragTargetIndex = -1;
    dragTargetYVisual = -1;
    dropTargetIdx = -1;
    dragStartIndex = -1;
    dragStartIsHeader = false;
    mouseDown = false;
    scrollVelocity = 0;

    if (dragLineTimer) {
        window.ClearInterval(dragLineTimer);
        dragLineTimer = null;
    }
}

/**
 * Mouse wheel handler for scrolling main list and switcher.
 */
function on_mouse_wheel(step) {
    const s = (step > 0 ? 1 : -1);

    if (showSwitcher) {
        // Geometry from the shared rect. This used `wh - 150` while every other
        // copy used `wh - 200`, so the wheel could scroll ~50px past the last
        // row actually drawn.
        const r = getSwitcherRect();
        const maxS = Math.max(0, filteredPlaylists.length - r.visCount);

        if (smoothScroll) {
            switcherScrollVelocity += s * 0.4;
            switcherScrollTarget = Math.max(0, Math.min(maxS, switcherScrollTarget - s));
            startSwitcherScrollTimer();
        } else {
            switcherOffset = switcherScrollTarget = Math.max(0,
                Math.min(maxS, switcherOffset - (s * 3)));
            window.Repaint();
        }
        return;
    }

    // Quick playlist switch when scrolling over header title area
    if (m_x >= 0 && m_x < searchBarX && m_y >= 0 && m_y < headerH) {
        const count = plman.PlaylistCount;
        if (count <= 1) return;
        let curIdx = plman.FindByGUID(selectedPlaylistGUID);
        if (curIdx === -1) curIdx = plman.ActivePlaylist;

        let newIdx = (curIdx - s + count) % count;
        if (plman.GetPlaylistName(newIdx) === bufferName) {
            newIdx = (s === 1) ? (newIdx - 1 + count) % count : (newIdx + 1) % count;
        }
        if (newIdx !== curIdx) loadPlaylistByIndex(newIdx);
        return;
    }

    const maxScroll = Math.max(0, totalContentHeight - (wh - headerH - footerH));
    let scrollStepMultiplier = 1;
    if (utils.IsKeyPressed(VK_SHIFT)) scrollStepMultiplier = 10;

    if (smoothScroll) {
        scrollVelocity += s * scrollStepMultiplier * 5.0;
        scrollTarget = Math.max(0, Math.min(maxScroll,
            scrollTarget - (s * scrollStepMultiplier * rowH)));
        startScrollTimer();
    } else {
        scrollOffset = scrollTarget = Math.max(0, Math.min(maxScroll,
            scrollOffset - (s * rowH * 3 * scrollStepMultiplier)));
        artPumpTried = null; // fresh pump session for the new viewport
        loadVisibleGridArt();
        pumpVisibleRowArt();
        window.Repaint();
    }
}

/**
 * Mouse leave handler - resets all hover and drag states.
 */
function on_mouse_leave() {
    isHoverScroll = false;
    hoverBtn = -1;
    hoverDeleteIdx = -1;
    hoverEditIdx = -1;
    hoverAddNewBtn = false;
    hoverSortBtn = false;
    hoverPinBtn = false;
    hoverRatingIndex = -1;
    isHoverSwitcherScroll = false;
    // Shared reset: this block previously omitted the middle-scroll timer and
    // the drag-line timer that on_mouse_lbtn_up cleared.
    resetDragState();
    stopAutoScroll();

    // Only clear switcher hover if not pinned
    if (!switcherPinned) {
        hoverSwitcherIdx = -1;
    }

    // No fade timer - scrollbar is always visible now

    window.Tooltip.Deactivate();
    window.Repaint();
}

/**
 * Right-click context menu handler.
 */
function on_mouse_rbtn_up(x, y) {
    const sb = getSearchBarRect();

    // Search bar context menu
    if (x >= sb.x && x <= sb.x + sb.w &&
        y >= sb.y && y <= sb.y + sb.h) {
        const m = window.CreatePopupMenu();
        m.AppendMenuItem(findMode ? MF_CHECKED : MF_STRING, MENU.TOGGLE_FIND_MODE,
            "Find Mode (Highlight instead of Filter)");
        m.AppendMenuSeparator();
        m.AppendMenuItem(MF_GRAYED, 0, "Search History:");
        if (searchHistory.length === 0) {
            m.AppendMenuItem(MF_GRAYED, 0, "  (Empty)");
        } else {
            for (let i = 0; i < searchHistory.length; i++) {
                m.AppendMenuItem(MF_STRING, MENU.SEARCH_HISTORY_BASE + i, "  " + searchHistory[i]);
            }
            m.AppendMenuSeparator();
            m.AppendMenuItem(MF_STRING, MENU.CLEAR_HISTORY, "Clear History");
        }

        const ret = m.TrackPopupMenu(x, y);
        if (ret === MENU.TOGGLE_FIND_MODE) {
            findMode = !findMode;
            window.SetProperty(PROP.SEARCH_FIND_MODE, findMode);
            updateFilteredTracks();
            window.Repaint();
        } else if (ret >= MENU.SEARCH_HISTORY_BASE && ret < MENU.CLEAR_HISTORY) {
            setSearchFilter(searchHistory[ret - MENU.SEARCH_HISTORY_BASE]);
            searchCursorPos = searchFilter.length;
            updateFilteredTracks();
            window.Repaint();
        } else if (ret === MENU.CLEAR_HISTORY) {
            searchHistory = [];
            window.SetProperty(PROP.SEARCH_HISTORY, JSON.stringify(searchHistory));
            window.Repaint();
        }
        return true;
    }

    if (showSwitcher) return true;

    // Main context menu
    const r = getItemAt(x, y);
    const m = createSettingsMenu();
    m.AppendMenuSeparator();

    // Determine which tracks to show context menu for
    // - Group header / grid card click: use all tracks in the group/card
    // - Track / grid cell click with selection: use all selected tracks
    // - Track / grid cell click without selection: use clicked track only
    let contextHandles = null;
    if (r && (r.type === 'header' || r.type === 'groupcard')) {
        // Right-click on group header / card - show properties for all tracks in group.
        // Both indices below come from caches the batched rebuild fills, so a right-click that
        // lands while a removal/sort is still settling can carry a stale index — hence playlistAt().
        const groupKey = r.type === 'header'
            ? (getCachedMetadata(playlistAt(r.trackIdx)) || {}).groupKey
            : r.title;
        if (groupKey) {
            contextHandles = new FbMetadbHandleList();
            // O(1) lookup using reverse index built during rebuildRowItems()
            const trackIndices = groupTrackIndex.get(groupKey);
            if (trackIndices) {
                for (const tIdx of trackIndices) {
                    const groupHandle = playlistAt(tIdx);
                    if (groupHandle) contextHandles.Add(groupHandle);
                }
            }
        }
    } else if (r && (r.type === 'track')) {
        if (selectedIndices.size > 0) {
            contextHandles = getPanelSelectedItems();
        } else {
            clearSelection();
            selectedIndices.add(r.trackIdx);
            focusedIndex = r.trackIdx;
            syncSelectionToFoobar();
            contextHandles = getPanelSelectedItems();
        }
    }

    if (contextHandles && contextHandles.Count > 0) {
        const cm = fb.CreateContextMenuManager();
        cm.InitContext(contextHandles);
        cm.BuildMenu(m, 1);
        const ret = m.TrackPopupMenu(x, y);
        if (!handleMenuRet(ret) && ret >= 1) cm.ExecuteByID(ret - 1);
    } else {
        const ret = m.TrackPopupMenu(x, y);
        handleMenuRet(ret);
    }
    return true;
}

/**
 * Double-click handler: plays track or jumps to playing track.
 */
function on_mouse_lbtn_dblclk(x, y) {
    // Footer double-click jumps to playing track
    if (y > wh - footerH) {
        const playingMetadb = fb.GetNowPlaying();
        if (playingMetadb) updateSelectionToPlayingTrack(playingMetadb);
        return;
    }
    // Header double-click toggles collapse
    if (y < headerH) return;

    const r = getItemAt(x, y);
    if (r && r.type === 'header') {
        toggleGroupCollapse(r.title);
        return;
    }
    if (r && (r.type === 'track')) playTrack(r.trackIdx);
}

// ========================
// CALLBACKS - Keyboard
// ========================

/**
 * Starts tracking text composed by an Input Method Editor for the focused search box.
 */
function on_ime_start() {
    imeActive = true;
    imeText = "";
    imeCursor = 0;
    window.Repaint();
}

/**
 * Shows the temporary IME text while it is being composed. It is not committed input.
 * @param {string} text - Current temporary IME text
 * @param {number} cursor - Caret position within text
 */
function on_ime_update(text, cursor) {
    imeActive = true;
    imeText = text || "";
    imeCursor = Math.max(0, Math.min(cursor || 0, imeText.length));
    window.Repaint();
}

/**
 * Clears the temporary IME text when composition ends.
 */
function on_ime_end() {
    imeActive = false;
    imeText = "";
    imeCursor = 0;
    window.Repaint();
}

/**
 * Character input handler for search and incremental search.
 */
function on_char(code) {
    if (showSwitcher && isSwitcherSearchFocused) {
        cursorVisible = true;
        startCursorTimer();
        if (code >= 32) switcherFilter += String.fromCharCode(code);
        updateFilteredPlaylists();
        // A new query starts the list from the top. Both the drawn offset and
        // the animation target have to move, or the next scroll animation eases
        // back towards the position the old query was left at.
        switcherOffset = switcherScrollTarget = 0;
        window.Repaint();
    } else if (showSearchBar && isSearchBarFocused) {
        if (code >= 32) {
            // Insert at the caret position (HOME/END move the caret).
            const ch = String.fromCharCode(code);
            setSearchFilter(searchFilter.slice(0, searchCursorPos) + ch +
                searchFilter.slice(searchCursorPos));
            searchCursorPos = Math.min(searchCursorPos + 1, searchFilter.length);
        }
        triggerSearchDebounce();
    } else if (code >= 32) {
        incSearchString += String.fromCharCode(code).toLowerCase();
        performIncSearch();
        if (incSearchTimer) window.ClearTimeout(incSearchTimer);
        incSearchTimer = window.SetTimeout(() => {
            incSearchString = "";
            window.Repaint();
        }, TIMING.INC_SEARCH_DISPLAY);
        window.Repaint();
    }
}

/**
 * Debounced search trigger to prevent lag on large playlists.
 */
function triggerSearchDebounce() {
    cursorVisible = true;
    startCursorTimer();
    currentFunnyText = ""; // Clear cached funny text for new search
    if (searchDebounceTimer) window.ClearTimeout(searchDebounceTimer);
    searchDebounceTimer = window.SetTimeout(() => {
        updateFilteredTracks();
        scrollOffset = scrollTarget = 0;
        window.Repaint();
        searchDebounceTimer = null;
    }, TIMING.SEARCH_DEBOUNCE);
}

/**
 * Incremental search: jumps to the next track matching typed characters.
 * @param {boolean} reverse - Search in reverse direction
 */
function performIncSearch(reverse = false) {
    if (!incSearchString) return;
    const start = (focusedIndex === -1) ? 0 : filteredPosOf(focusedIndex);
    const len = filteredTrackIndices.length;

    for (let i = 1; i <= len; i++) {
        const idx = reverse ? (start - i + len) % len : (start + i) % len;
        const trackIdx = filteredTrackIndices[idx];
        const meta = getCachedMetadata(playlistAt(trackIdx));
        if (meta && meta.track && meta.track.toLowerCase().indexOf(incSearchString) !== -1) {
            // Focus + scroll the match into view so the quick type search
            // actually shows (and highlights) the track it jumped to.
            focusAndRevealTrack(trackIdx);
            break;
        }
    }
}

/**
 * Main key down dispatcher for navigation, selection, and actions.
 */
function on_key_down(vkey) {
    const isCtrl = utils.IsKeyPressed(VK_CONTROL);
    const isShift = utils.IsKeyPressed(VK_SHIFT);

    // Stop scroll velocity on navigation keys
    if ([VK_UP, VK_DOWN, VK_HOME, VK_END, VK_PGUP, VK_PGDN].indexOf(vkey) !== -1) {
        scrollVelocity = 0;
    }

    // Ctrl+A: Select all
    if (isCtrl && vkey === VK.A) {
        selectedIndices.clear();
        for (let i = 0; i < filteredTrackIndices.length; i++) {
            selectedIndices.add(filteredTrackIndices[i]);
        }
        focusedIndex = filteredTrackIndices.length > 0 ? filteredTrackIndices[0] : -1;
        window.Repaint();
        syncSelectionToFoobarDebounced();
        return true;
    }

    // Search box caret navigation: HOME/END move the text caret to the
    // beginning/end of the search query instead of jumping the track list.
    if (showSearchBar && isSearchBarFocused && !showSwitcher &&
        (vkey === VK_HOME || vkey === VK_END)) {
        searchCursorPos = (vkey === VK_HOME) ? 0 : searchFilter.length;
        cursorVisible = true;
        window.RepaintRect(searchBarX, 0, LAYOUT.SEARCH_BAR_W + 20, headerH);
        return true;
    }

    // Switcher keyboard navigation
    if (showSwitcher && isSwitcherSearchFocused) {
        return handleSwitcherKey(vkey);
    }

    // F3: Toggle search bar focus
    if (vkey === VK.F3) {
        isSearchBarFocused = !isSearchBarFocused;
        findMode = false;
        window.SetProperty(PROP.SEARCH_FIND_MODE, findMode);
        if (isSearchBarFocused) startCursorTimer();
        else stopCursorTimer();
        window.RepaintRect(searchBarX, 0, LAYOUT.SEARCH_BAR_W, headerH);
        updateFilteredTracks();
        window.Repaint();
        return true;
    }

    // F4: Find mode
    if (vkey === VK.F4) {
        findMode = true;
        window.SetProperty(PROP.SEARCH_FIND_MODE, findMode);
        isSearchBarFocused = true;
        startCursorTimer();
        updateFilteredTracks();
        window.Repaint();
        return true;
    }

    // Ctrl+Z / Ctrl+Shift+Z: Undo/Redo
    if (isCtrl && vkey === VK.Z) {
        if (isShift) redo();
        else undo();
        return true;
    }

    // Ctrl+M: Toggle Mirror Mode
    if (isCtrl && vkey === VK.M) {
        mirrorMode = !mirrorMode;
        window.SetProperty(PROP.INTERNAL_MIRROR, mirrorMode);
        if (mirrorMode && plman.ActivePlaylist !== -1) {
            loadPlaylistByIndex(plman.ActivePlaylist, true);
        }
        window.Repaint();
        return true;
    }

    // Ctrl+C: Copy selected tracks
    if (isCtrl && vkey === VK.C) {
        copySelectedTracks();
        return true;
    }

    // Ctrl+X: Cut selected tracks
    if (isCtrl && vkey === VK.X) {
        cutSelectedTracks();
        return true;
    }

    // Ctrl+V: Paste tracks
    if (isCtrl && vkey === VK.V) {
        pasteTracks();
        return true;
    }

    // Action keys
    return handleActionKey(vkey, isCtrl, isShift);
}

/**
 * Handles keyboard navigation within the switcher overlay.
 */
function handleSwitcherKey(vkey) {
    if (vkey === VK_UP || vkey === VK_DOWN) {
        if (filteredPlaylists.length > 0) {
            if (vkey === VK_UP) {
                hoverSwitcherIdx = (hoverSwitcherIdx <= 0)
                    ? filteredPlaylists.length - 1 : hoverSwitcherIdx - 1;
            } else {
                hoverSwitcherIdx = (hoverSwitcherIdx >= filteredPlaylists.length - 1 ||
                    hoverSwitcherIdx === -1) ? 0 : hoverSwitcherIdx + 1;
            }
            ensureSwitcherVisible();
            window.Repaint();
        }
        return true;
    }

    if (vkey === VK_RETURN) {
        if (hoverSwitcherIdx !== -1 && hoverSwitcherIdx < filteredPlaylists.length) {
            loadPlaylistByIndex(filteredPlaylists[hoverSwitcherIdx]);
            showSwitcher = false;
            isSwitcherSearchFocused = false;
            stopCursorTimer();
        }
        return true;
    }

    if (vkey === VK_BACK) {
        if (switcherFilter.length > 0) {
            switcherFilter = switcherFilter.slice(0, -1);
            updateFilteredPlaylists();
            window.Repaint();
        }
        return true;
    }

    if (vkey === VK_ESCAPE) {
        isSwitcherSearchFocused = false;
        switcherFilter = "";
        updateFilteredPlaylists();
        window.Repaint();
        return true;
    }

    return false;
}

/**
 * Handles navigation and action keys (arrows, home/end, page up/down, delete, etc.).
 */
function handleActionKey(vkey, isCtrl, isShift) {
    switch (vkey) {
        case VK_RETURN:
            handleReturnKey(isCtrl, isShift);
            break;
        case VK_ESCAPE:
            handleEscapeKey();
            break;
        case VK_DELETE:
            removeSelectedTracks();
            return true;
        case VK_UP:
            return handleUpKey(isCtrl, isShift);
        case VK_DOWN:
            return handleDownKey(isCtrl, isShift);
        case VK_HOME:
            return handleHomeKey(isCtrl, isShift);
        case VK_END:
            return handleEndKey(isCtrl, isShift);
        case VK_PGUP:
            return handlePageUpKey(isCtrl, isShift);
        case VK_PGDN:
            return handlePageDownKey(isCtrl, isShift);
        case VK_BACK:
            handleBackspaceKey();
            break;
        case VK_LEFT:
            handleLeftKey();
            break;
        case VK_RIGHT:
            handleRightKey();
            break;
    }
    return false;
}

/**
 * Handles the Return/Enter key: executes search or plays focused track.
 */
function handleReturnKey(isCtrl, isShift) {
    if (isSearchBarFocused && searchFilter) {
        const histIdx = searchHistory.indexOf(searchFilter);
        if (histIdx !== -1) searchHistory.splice(histIdx, 1);
        searchHistory.unshift(searchFilter);
        if (searchHistory.length > LAYOUT.MAX_HISTORY) searchHistory.pop();
        window.SetProperty(PROP.SEARCH_HISTORY, JSON.stringify(searchHistory));
    }
    if (focusedIndex !== -1) playTrack(focusedIndex);
}

/**
 * Handles the Escape key: closes switcher, clears search or incremental search.
 */
function handleEscapeKey() {
    if (showSwitcher) {
        showSwitcher = false;
        isSwitcherSearchFocused = false;
    } else {
        if (incSearchString) {
            incSearchString = "";
            if (incSearchTimer) window.ClearTimeout(incSearchTimer);
            window.Repaint();
            return;
        }
        setSearchFilter("");
        currentFunnyText = ""; // Clear cached funny text for next search
    }
    stopCursorTimer();
    isSearchBarFocused = false;
    updateFilteredTracks();
    window.Repaint();
}

/**
 * Handles Backspace in search bar.
 */
function handleBackspaceKey() {
    if (showSearchBar && isSearchBarFocused && searchFilter.length > 0) {
        clampSearchCursor();
        if (searchCursorPos > 0) {
            setSearchFilter(searchFilter.slice(0, searchCursorPos - 1) +
                searchFilter.slice(searchCursorPos));
            searchCursorPos--;
            triggerSearchDebounce();
        }
    }
}

/**
 * Handles Left arrow: previous playlist (unless search is focused).
 */
function handleLeftKey() {
    if (isSearchBarFocused || showSwitcher) return;
    const count = plman.PlaylistCount;
    if (count <= 1) return;
    let curIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (curIdx === -1) curIdx = plman.FindPlaylist(selectedPlaylistName);
    if (curIdx === -1) curIdx = plman.ActivePlaylist;

    let newIdx = (curIdx - 1 + count) % count;
    if (plman.GetPlaylistName(newIdx) === bufferName)
        newIdx = (newIdx - 1 + count) % count;
    if (newIdx !== curIdx) loadPlaylistByIndex(newIdx);
}

/**
 * Handles Right arrow: next playlist (unless search is focused).
 */
function handleRightKey() {
    if (isSearchBarFocused || showSwitcher) return;
    const count = plman.PlaylistCount;
    if (count <= 1) return;
    let curIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (curIdx === -1) curIdx = plman.FindPlaylist(selectedPlaylistName);
    if (curIdx === -1) curIdx = plman.ActivePlaylist;

    let newIdx = (curIdx + 1) % count;
    if (plman.GetPlaylistName(newIdx) === bufferName)
        newIdx = (newIdx + 1) % count;
    if (newIdx !== curIdx) loadPlaylistByIndex(newIdx);
}

/**
 * Handles Up arrow: move up or extend selection upward.
 */
function handleUpKey(isCtrl, isShift) {
    // Ctrl+Shift+Up: Move selected tracks up
    if (isCtrl && isShift) {
        if (selectedIndices.size > 0) {
            const sortedIndices = Array.from(selectedIndices).sort((a, b) => a - b);
            const firstIdx = sortedIndices[0];
            if (firstIdx > 0) moveSelectedTracks(firstIdx - 1);
        }
        return true;
    }

    // Shift+Up: Extend selection upward
    if (isShift && !isCtrl) {
        return handleShiftArrow(-1);
    }

    // Incremental search: reverse direction
    if (incSearchString) {
        performIncSearch(true);
        window.Repaint();
        return true;
    }

    // Normal up navigation
    return navigateFiltered(-1);
}

/**
 * Handles Down arrow: move down or extend selection downward.
 */
function handleDownKey(isCtrl, isShift) {
    // Ctrl+Shift+Down: Move selected tracks down
    if (isCtrl && isShift) {
        if (selectedIndices.size > 0) {
            const sortedIndices = Array.from(selectedIndices).sort((a, b) => a - b);
            const lastIdx = sortedIndices[sortedIndices.length - 1];
            if (lastIdx < playlist.Count - 1) moveSelectedTracks(lastIdx + 2);
        }
        return true;
    }

    // Shift+Down: Extend selection downward
    if (isShift && !isCtrl) {
        return handleShiftArrow(1);
    }

    // Incremental search: forward direction
    if (incSearchString) {
        performIncSearch(false);
        window.Repaint();
        return true;
    }

    // Normal down navigation
    return navigateFiltered(1);
}

/**
 * Handles Home key: first track, extend selection to the top, or move to top.
 */
function handleHomeKey(isCtrl, isShift) {
    if (isCtrl && isShift && selectedIndices.size > 0) {
        moveSelectedTracks(0);
    } else if (isShift) {
        return extendSelectionToFiltered(0);
    } else if (filteredTrackIndices.length > 0) {
        focusAndRevealTrack(filteredTrackIndices[0]);
    }
    return true;
}

/**
 * Handles End key: last track, extend selection to the bottom, or move to bottom.
 */
function handleEndKey(isCtrl, isShift) {
    if (isCtrl && isShift && selectedIndices.size > 0) {
        moveSelectedTracks(playlist.Count);
    } else if (isShift) {
        return extendSelectionToFiltered(filteredTrackIndices.length - 1);
    } else if (filteredTrackIndices.length > 0) {
        focusAndRevealTrack(filteredTrackIndices[filteredTrackIndices.length - 1]);
    }
    return true;
}

/**
 * Handles Page Up key.
 */
function handlePageUpKey(isCtrl, isShift) {
    if (isCtrl && isShift && selectedIndices.size > 0) {
        const rowsCount = Math.max(1, Math.floor((wh - headerH - footerH) / rowH));
        const sortedIndices = Array.from(selectedIndices).sort((a, b) => a - b);
        const firstIdx = sortedIndices[0];
        if (firstIdx > 0) moveSelectedTracks(Math.max(0, firstIdx - rowsCount));
        return true;
    }
    return navigatePage(-1);
}

/**
 * Handles Page Down key.
 */
function handlePageDownKey(isCtrl, isShift) {
    if (isCtrl && isShift && selectedIndices.size > 0) {
        const rowsCount = Math.max(1, Math.floor((wh - headerH - footerH) / rowH));
        const sortedIndices = Array.from(selectedIndices).sort((a, b) => a - b);
        const lastIdx = sortedIndices[sortedIndices.length - 1];
        if (lastIdx < playlist.Count - 1) {
            moveSelectedTracks(Math.min(playlist.Count, lastIdx + rowsCount + 1));
        }
        return true;
    }
    return navigatePage(1);
}

/**
 * Shift+Arrow selection with anchor support.
 * @param {number} direction - -1 for up, 1 for down
 */
function handleShiftArrow(direction) {
    let currentFilteredIdx = filteredPosOf(focusedIndex);
    if (selectionAnchorIndex === -1) selectionAnchorIndex = currentFilteredIdx;

    const newIdx = currentFilteredIdx + direction;
    if (newIdx < 0 || newIdx >= filteredTrackIndices.length) return true;

    focusedIndex = filteredTrackIndices[newIdx];
    const startIdx = Math.min(selectionAnchorIndex, newIdx);
    const endIdx = Math.max(selectionAnchorIndex, newIdx);

    const oldAnchor = selectionAnchorIndex;
    selectedIndices.clear();
    selectionAnchorIndex = oldAnchor;
    for (let i = startIdx; i <= endIdx; i++) {
        selectedIndices.add(filteredTrackIndices[i]);
    }
    window.Repaint();
    // Keep the extending end of the range on screen.
    scrollTrackIntoView(focusedIndex);
    syncSelectionToFoobarDebounced();
    return true;
}

/**
 * Extends the selection from the anchor to an endpoint position in the filtered
 * list (Shift+Home / Shift+End). Anchor-based, like Shift+Arrow, so shifting away
 * from the anchor and back still spans from where the range started.
 * @param {number} targetFilteredPos - Endpoint position in filteredTrackIndices
 * @returns {boolean} True when handled
 */
function extendSelectionToFiltered(targetFilteredPos) {
    const count = filteredTrackIndices.length;
    if (count === 0) return true;

    let currentFilteredIdx = filteredPosOf(focusedIndex);
    if (currentFilteredIdx === -1) currentFilteredIdx = 0;
    if (selectionAnchorIndex === -1) selectionAnchorIndex = currentFilteredIdx;
    const target = Math.max(0, Math.min(count - 1, targetFilteredPos));

    const startIdx = Math.min(selectionAnchorIndex, target);
    const endIdx = Math.max(selectionAnchorIndex, target);

    // clearSelection() would reset the anchor, so restore it after clearing.
    const oldAnchor = selectionAnchorIndex;
    selectedIndices.clear();
    selectionAnchorIndex = oldAnchor;
    for (let i = startIdx; i <= endIdx; i++) {
        selectedIndices.add(filteredTrackIndices[i]);
    }
    focusedIndex = filteredTrackIndices[target];

    window.Repaint();
    scrollTrackIntoView(focusedIndex);
    syncSelectionToFoobarDebounced();
    return true;
}

/**
 * Navigates to the next/previous filtered track.
 * @param {number} direction - -1 for previous, 1 for next
 */
function navigateFiltered(direction) {
    if (filteredTrackIndices.length === 0) return true;

    let currentFilteredIdx = filteredPosOf(focusedIndex);
    let nextIdx;
    if (currentFilteredIdx === -1) {
        nextIdx = direction === -1 ? filteredTrackIndices.length - 1 : 0;
    } else {
        nextIdx = currentFilteredIdx + direction;
        // Wrap around at both ends of the (possibly filtered) list.
        if (nextIdx < 0 || nextIdx >= filteredTrackIndices.length) {
            nextIdx = direction === -1 ? filteredTrackIndices.length - 1 : 0;
        }
    }
    focusAndRevealTrack(filteredTrackIndices[nextIdx]);
    return true;
}

/**
 * Navigates by one page.
 * @param {number} direction - -1 for up, 1 for down
 */
function navigatePage(direction) {
    if (filteredTrackIndices.length === 0) return true;
    const rowsCount = Math.max(1, Math.floor((wh - headerH - footerH) / rowH));
    let curIdx = filteredPosOf(focusedIndex);
    let nextIdx = curIdx === -1
        ? (direction === -1 ? filteredTrackIndices.length - 1 : 0)
        : Math.max(0, Math.min(filteredTrackIndices.length - 1, curIdx + rowsCount * direction));
    focusAndRevealTrack(filteredTrackIndices[nextIdx]);
    return true;
}

// ========================
// CALLBACKS - Drag & Drop
// ========================

function on_drag_enter(action, x, y, mask) {
    if (action.IsInternal) action.Effect = DROPEFFECT_MOVE;
    else action.Effect = (action.Effect & DROPEFFECT_COPY)
        ? DROPEFFECT_COPY
        : (action.Effect & DROPEFFECT_LINK ? DROPEFFECT_LINK : DROPEFFECT_NONE);

    // Show pinned switcher when dragging enters
    if (switcherPinned && !showSwitcher) {
        showSwitcher = true;
        isSwitcherSearchFocused = false;
        switcherFilter = "";
        updateFilteredPlaylists();
        window.Repaint();
    }
    // NOTE: there is deliberately no "isDraggingToSwitcher" flag here. The old
    // code set it true and then unconditionally cleared it two lines later, so
    // the `!isDraggingToSwitcher` guard in on_drag_over was always true and the
    // flag did nothing. Switcher hit-testing simply runs whenever the overlay is
    // visible, which is the behavior that actually shipped.
}

function on_drag_over(action, x, y, mask) {
    if (action.IsInternal) action.Effect = DROPEFFECT_MOVE;
    else action.Effect = (action.Effect & DROPEFFECT_COPY)
        ? DROPEFFECT_COPY
        : (action.Effect & DROPEFFECT_LINK ? DROPEFFECT_LINK : DROPEFFECT_NONE);

    // Check if dragging over switcher (when visible, including pinned state)
    if (showSwitcher) {
        // Named sr (not r) because this function already uses `r` for the
        // dragged-over ROW further down.
        const sr = getSwitcherRect();

        // Check if mouse is over a playlist item in the switcher
        if (x >= sr.x && x <= sr.x + sr.w && y >= sr.startY && y < sr.barY) {
            const startIdx = Math.max(0, Math.floor(switcherOffset));
            const lastIdx = Math.min(filteredPlaylists.length - 1, startIdx + sr.visCount);
            const { scrollReserved } = getSwitcherRowIcons(sr);

            for (let filterIdx = startIdx; filterIdx <= lastIdx; filterIdx++) {
                // Shared row geometry - same as paint / hover / click.
                const py = switcherRowY(filterIdx, sr);
                if (isSwitcherRowDrawn(filterIdx, sr) &&
                    y >= py && y < py + sr.rowH && x <= sr.x + sr.w - scrollReserved) {
                    dragDropTargetPlaylistIdx = filteredPlaylists[filterIdx];
                    // Internal drags MOVE the tracks out of the source playlist
                    // (see handlePlaylistDrop), so only external drags "Add".
                    // An auto playlist is read-only, so say that instead of
                    // promising a move or an add that cannot happen.
                    const targetName = plman.GetPlaylistName(dragDropTargetPlaylistIdx);
                    if (plman.IsAutoPlaylist(dragDropTargetPlaylistIdx)) {
                        action.Effect = DROPEFFECT_NONE;
                        action.Text = "Cannot add to auto playlist " + targetName;
                    } else {
                        action.Text = (action.IsInternal ? "Move to " : "Add to ") + targetName;
                    }
                    startDragLineTimer();
                    window.Repaint();
                    return;
                }
            }
        }

        // Auto-scroll switcher when dragging near its list edges. Deliberately
        // a SIBLING of the bounds check above (not nested inside it) - matching
        // the original structure, so a drag just outside the list still damps
        // the auto-scroll instead of leaving it running.
        {
            const listTop = sr.startY;
            const listBottom = sr.barY;
            const SWITCHER_AUTO_SCROLL_THRESHOLD = 30;

            // Check if near top edge
            if (y >= listTop && y < listTop + SWITCHER_AUTO_SCROLL_THRESHOLD) {
                if (dragDropTargetPlaylistIdx !== -1 && switcherAutoScrollDirection !== -1) {
                    startSwitcherDragAutoScroll(-1);
                }
            }
            // Check if near bottom edge
            else if (y > listBottom - SWITCHER_AUTO_SCROLL_THRESHOLD && y <= listBottom) {
                if (dragDropTargetPlaylistIdx !== -1 && switcherAutoScrollDirection !== 1) {
                    startSwitcherDragAutoScroll(1);
                }
            }
            // Not in edge zone
            else {
                stopSwitcherDragAutoScroll();
            }
        }
    }

    // Reset drag drop target when not over the switcher
    if (dragDropTargetPlaylistIdx !== -1) {
        dragDropTargetPlaylistIdx = -1;
        window.Repaint();
    }

    const prevReordering = isReordering;
    const prevTargetIndex = dragTargetIndex;
    isReordering = (action.Effect !== DROPEFFECT_NONE);

    const r = getRowAt(y);
    if (r) {
        const rowMidY = headerH + r.y - scrollOffset + r.height / 2;
        dragTargetIndex = (y > rowMidY) ? r.trackIdx + 1 : r.trackIdx;
    } else {
        dragTargetIndex = playlist.Count;
    }

    // Context-aware feedback (v18.4): an INTERNAL drag reorders within THIS
    // playlist, so it announces the insertion position; only an EXTERNAL drag
    // adds new tracks. The previous unconditional "Add to Independent List"
    // was wrong for every reorder, including group-header drags.
    let dropText;
    if (!action.IsInternal) {
        dropText = `Add to ${selectedPlaylistName}`;
    } else if (dragTargetIndex <= 0) {
        dropText = 'Move to top';
    } else if (dragTargetIndex >= playlist.Count) {
        dropText = 'Move to end';
    } else {
        dropText = `Move to position ${dragTargetIndex + 1}`;
    }
    action.Text = dropText;

    // Auto-scroll at edges
    const threshold = 50;
    const maxScroll = Math.max(0, totalContentHeight - (wh - headerH - footerH));
    if (y < headerH + threshold && scrollTarget > 0) {
        const intensity = Math.max(1, (headerH + threshold - y) / 10);
        scrollTarget = Math.max(0, scrollTarget - (rowH * autoScrollSpeed * intensity * 0.5));
        if (smoothScroll) startScrollTimer();
        else { scrollOffset = scrollTarget; window.Repaint(); }
    } else if (y > wh - footerH - threshold && scrollTarget < maxScroll) {
        const intensity = Math.max(1, (y - (wh - footerH - threshold)) / 10);
        scrollTarget = Math.min(maxScroll, scrollTarget + (rowH * autoScrollSpeed * intensity * 0.5));
        if (smoothScroll) startScrollTimer();
        else { scrollOffset = scrollTarget; window.Repaint(); }
    }

    if (isReordering) startDragLineTimer();
    // Repaint only when something visible actually changed: drag-over fires at
    // the OS drag cadence, and the old unconditional full-window repaint made
    // every drag stream repaints even while hovering motionless over a row.
    if (isReordering !== prevReordering || dragTargetIndex !== prevTargetIndex) {
        window.Repaint();
    }
}

function on_drag_leave() {
    // Also clears the switcher drag-scroll + auto-scroll flags, which this
    // handler previously left set when a drag exited over the switcher.
    resetDragState();
    dragDropTargetPlaylistIdx = -1;
    stopSwitcherDragAutoScroll();
    stopAutoScroll();
    window.Repaint();
}

/**
 * Handles dropping tracks onto a playlist in the switcher overlay.
 * @param {number} targetPlaylistIdx - The playlist index to drop tracks into
 * @param {object} action - The drag action object
 */
function handlePlaylistDrop(targetPlaylistIdx, action) {
    if (targetPlaylistIdx === -1 || targetPlaylistIdx >= plman.PlaylistCount) return;

    const targetGuid = plman.GetGUID(targetPlaylistIdx);
    if (isPlaylistLocked(targetGuid)) {
        showStatusMessage('Playlist is locked — drop disabled');
        window.Repaint();
        return;
    }
    // Auto playlists are read-only: the host rejects the insert, so refuse it
    // here instead of reporting a successful add.
    if (!ensurePlaylistWritable(targetPlaylistIdx, 'add tracks')) {
        action.Effect = DROPEFFECT_NONE;
        window.Repaint();
        return;
    }

    // Get the dragged handles
    let handle_list = null;
    // For internal drags, snapshot the source indices up front: clearSelection()
    // below wipes selectedIndices, so reading it afterward would drop nothing
    // from the source playlist (turning a move into a copy).
    let sourceIndices = null;
    if (action.IsInternal) {
        // Internal drag - move selected tracks from current playlist
        sourceIndices = Array.from(selectedIndices).sort((a, b) => b - a);
        handle_list = new FbMetadbHandleList();
        for (const idx of sourceIndices) {
            const srcHandle = playlistAt(idx);
            if (srcHandle) handle_list.Add(srcHandle);
        }
    } else {
        // External drag - get handles from action
        try {
            handle_list = action.GetData();
        } catch (e) {
            handle_list = fb.GetClipboardContents(window.ID);
        }
    }

    if (handle_list && handle_list.Count > 0) {
        // Clear current selection
        clearSelection();

        // Shift+Drop: Insert at top (position 0) of target playlist
        const insertPos = utils.IsKeyPressed(VK_SHIFT) ? 0 : plman.PlaylistItemCount(targetPlaylistIdx);
        plman.UndoBackup(targetPlaylistIdx);
        plman.InsertPlaylistItems(targetPlaylistIdx, insertPos, handle_list);

        // If this was an internal drag, remove tracks from source playlist
        if (action.IsInternal && sourceIndices && sourceIndices.length > 0) {
            for (const idx of sourceIndices) {
                playlist.RemoveById(idx);
            }
            updateFilteredTracks();
            syncToFoobar();
        }
        
        const positionText = utils.IsKeyPressed(VK_SHIFT) ? "top" : `end`;
        showStatusMessage(`Added ${handle_list.Count} track${handle_list.Count > 1 ? 's' : ''} to ${plman.GetPlaylistName(targetPlaylistIdx)} (${positionText})`);
        action.Effect = DROPEFFECT_MOVE;
    }
    
    window.Repaint();
}

function on_drag_drop(action, x, y, mask) {
    const isOverSwitcherPlaylist = (dragDropTargetPlaylistIdx !== -1);
    let target = isOverSwitcherPlaylist ? dragDropTargetPlaylistIdx : dragTargetIndex;
    
    // Clear all drag state
    dragDropTargetPlaylistIdx = -1;
    isReordering = false;
    dragTargetIndex = -1;
    dragTargetYVisual = -1;
    dropTargetIdx = -1;
    if (dragLineTimer) {
        window.ClearInterval(dragLineTimer);
        dragLineTimer = null;
    }
    stopAutoScroll();

    if (isOverSwitcherPlaylist) {
        // Dropped on a playlist in switcher - handle as playlist transfer
        handlePlaylistDrop(target, action);
        return;
    }

    if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'drop tracks')) return;

    // Shift+Drop: Move selected tracks to top (position 0)
    if (action.IsInternal && utils.IsKeyPressed(VK_SHIFT)) {
        moveSelectedTracks(0);
        action.Effect = DROPEFFECT_NONE;
        return;
    }

    if (action.IsInternal) {
        moveSelectedTracks(target);
        action.Effect = DROPEFFECT_NONE;
    } else {
        let handle_list = null;
        try {
            handle_list = action.GetData();
        } catch (e) {
            handle_list = fb.GetClipboardContents(window.ID);
        }

        if (handle_list && handle_list.Count > 0) {
            // Adding tracks to the panel's own list writes back to the tracked
            // playlist, which is impossible when that playlist is an auto
            // playlist. The guard sits here so the buffer-playlist fallback
            // below - which writes to a normal playlist - is not blocked.
            if (!ensureCurrentPlaylistWritable('add tracks')) {
                action.Effect = DROPEFFECT_NONE;
                return;
            }
            clearSelection();
            const insertPos = (target === -1 || target >= playlist.Count)
                ? playlist.Count : target;
            playlist.InsertRange(insertPos, handle_list);
            updateFilteredTracks();
            syncToFoobar(true);
            action.Effect = DROPEFFECT_COPY;
        } else {
            const bufIdx = getBufferIdx();
            plman.ClearPlaylist(bufIdx);
            dropTargetIdx = target;
            action.Playlist = bufIdx;
            action.Base = 0;
            action.ToSelect = false;
            action.Effect = DROPEFFECT_COPY;
        }
    }
    window.Repaint();
}

// ========================
// UNDO / REDO (native foobar2000 Edit/Undo, Edit/Redo)
// ========================

/**
 * Undo the last foobar2000 playlist change via the host's Edit/Undo command.
 * Works regardless of panel mode; native commands no-op when the host stack
 * is empty. Panel-driven syncing writes create undo points in syncToFoobar()
 * via plman.UndoBackup(), so this reverts to foobar2000 state and the panel
 * reloads through the playlist-change hooks.
 */
function undo() {
    fb.RunMainMenuCommand("Edit/Undo");
}

/**
 * Redo the last foobar2000 playlist change via the host's Edit/Redo command.
 */
function redo() {
    fb.RunMainMenuCommand("Edit/Redo");
}

// ========================
// TRACK OPERATIONS
// ========================

/**
 * Plays the track at the given index.
 * @param {number} idx - Track index
 */
function playTrack(idx) {
    if (idx < 0 || idx >= playlist.Count) return;
    const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (trackedIdx !== -1) {
        plman.ExecutePlaylistDefaultAction(trackedIdx, idx);
    }
}

/**
 * Clears all track selections.
 *
 * The repaint is intentional: ~30 call sites rely on it, many of which mutate
 * other state afterwards and would otherwise not refresh. Callers that already
 * repaint immediately after should not add a second one.
 */
function clearSelection() {
    selectedIndices.clear();
    selectionAnchorIndex = -1;
    window.Repaint();
}

/**
 * Removes all selected tracks from the playlist.
 */
function removeSelectedTracks() {
    if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'remove tracks')) return;
    let indicesToRemove = Array.from(selectedIndices);
    // Fall back to the focused track when no explicit selection exists,
    // so Delete/Shift+Delete still removes the intended (focused) track
    // instead of letting foobar2000 natively delete the playing track.
    if (indicesToRemove.length === 0 && focusedIndex !== -1 && focusedIndex < playlist.Count) {
        indicesToRemove = [focusedIndex];
    }
    if (indicesToRemove.length === 0) return;

    const sortedIndices = indicesToRemove.sort((a, b) => b - a);
    for (const idx of sortedIndices) {
        // Clear metadata for removed handles
        const handle = playlistAt(idx);
        if (handle) metadataCache.delete(metadataCacheKey(handle));
        playlist.RemoveById(idx);
    }
    // Clear selection BEFORE notifySelection to prevent getPanelSelectedItems
    // from accessing invalid playlist indices (causing "Index is out of bounds" error)
    clearSelection();
    updateFilteredTracks();
    focusedIndex = -1;
    syncToFoobar(true);
    // Re-sync the now-empty selection so foobar2000 never keeps native
    // selection indices pointing at items shifted by the removal (15.0).
    syncSelectionToFoobar();
    window.Repaint();
}

/**
 * Copies all selected tracks to the internal clipboard.
 */
function copySelectedTracks() {
    if (selectedIndices.size === 0) return;
    clipboardHandles = getPanelSelectedItems();
    const count = clipboardHandles.Count;
    showStatusMessage(`Copied ${count} track${count > 1 ? 's' : ''} to clipboard`);
}

/**
 * Cuts all selected tracks to the internal clipboard and removes them from the playlist.
 */
function cutSelectedTracks() {
    if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'cut tracks')) return;
    if (selectedIndices.size === 0) return;
    clipboardHandles = getPanelSelectedItems();
    const count = clipboardHandles.Count;
    removeSelectedTracks();
    showStatusMessage(`Cut ${count} track${count > 1 ? 's' : ''} to clipboard`);
}

/**
 * Pastes tracks from the internal clipboard into the playlist at the focused position.
 */
function pasteTracks() {
    if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'paste tracks')) return;
    if (!ensureCurrentPlaylistWritable('paste tracks')) return;
    if (!clipboardHandles || clipboardHandles.Count === 0) {
        showStatusMessage("Clipboard is empty");
        return;
    }

    const insertPos = (focusedIndex === -1 || focusedIndex >= playlist.Count)
        ? playlist.Count : focusedIndex + 1;

    playlist.InsertRange(insertPos, clipboardHandles);
    clearSelection();
    for (let i = 0; i < clipboardHandles.Count; i++) {
        selectedIndices.add(insertPos + i);
    }
    focusedIndex = insertPos;
    updateFilteredTracks();
    syncToFoobar(true);  // force write to the real foobar2000 playlist so pasted tracks can play
    scrollToSelected();
    window.Repaint();
    showStatusMessage(`Pasted ${clipboardHandles.Count} track${clipboardHandles.Count > 1 ? 's' : ''}`);
}

/**
 * Removes duplicate tracks from the playlist, keeping the first occurrence of each.
 */
function removeDuplicateTracks() {
    if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'remove duplicates')) return;
    if (playlist.Count === 0) return;

    const seenPaths = new Set();
    const indicesToRemove = [];

    for (let i = 0; i < playlist.Count; i++) {
        const handle = playlist[i];
        // Cue-sheet entries share Path but are different tracks, so the
        // subsong must be part of the identity.
        const key = handle.Path + '#' + handle.SubSong;
        if (seenPaths.has(key)) {
            indicesToRemove.push(i);
        } else {
            seenPaths.add(key);
        }
    }

    if (indicesToRemove.length === 0) {
        showStatusMessage("No duplicate tracks found");
        return;
    }

    // Remove from end to preserve indices
    for (let i = indicesToRemove.length - 1; i >= 0; i--) {
        const idx = indicesToRemove[i];
        const handle = playlistAt(idx);
        if (handle) metadataCache.delete(metadataCacheKey(handle));
        playlist.RemoveById(idx);
    }

    clearSelection();
    updateFilteredTracks();
    syncToFoobar(true);
    window.Repaint();
    showStatusMessage(`Removed ${indicesToRemove.length} duplicate track${indicesToRemove.length > 1 ? 's' : ''}`);
}

/**
 * Removes dead tracks (files that no longer exist on disk) from the playlist.
 */
function removeDeadTracks() {
    if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'remove dead tracks')) return;
    if (playlist.Count === 0) return;

    const indicesToRemove = [];

    for (let i = 0; i < playlist.Count; i++) {
        const handle = playlist[i];
        if (handle && !utils.IsFile(handle.Path)) {
            indicesToRemove.push(i);
        }
    }

    if (indicesToRemove.length === 0) {
        showStatusMessage("No dead tracks found");
        return;
    }

    // Remove from end to preserve indices
    for (let i = indicesToRemove.length - 1; i >= 0; i--) {
        const idx = indicesToRemove[i];
        const handle = playlistAt(idx);
        if (handle) metadataCache.delete(metadataCacheKey(handle));
        playlist.RemoveById(idx);
    }

    clearSelection();
    updateFilteredTracks();
    syncToFoobar(true);
    window.Repaint();
    showStatusMessage(`Removed ${indicesToRemove.length} dead track${indicesToRemove.length > 1 ? 's' : ''}`);
}

/**
 * Moves selected tracks to a target index in the list.
 * @param {number} targetIndex - Destination index
 */
function moveSelectedTracks(targetIndex) {
    if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'reorder tracks')) return;
    if (selectedIndices.size === 0) return;

    const selectedHandles = [];
    const sortedSelectedIndices = Array.from(selectedIndices).sort((a, b) => a - b);

    // Adjust target index for items removed before it
    let removedBefore = 0;
    for (let idx of sortedSelectedIndices) {
        if (idx < targetIndex) removedBefore++;
    }

    for (let i = sortedSelectedIndices.length - 1; i >= 0; i--) {
        const idx = sortedSelectedIndices[i];
        const moveHandle = playlistAt(idx);
        if (moveHandle) selectedHandles.unshift(moveHandle);
        playlist.RemoveById(idx);
    }

    const insertPos = Math.max(0, targetIndex - removedBefore);
    playlist.InsertRange(insertPos, new FbMetadbHandleList(selectedHandles));

    const count = sortedSelectedIndices.length;
    if (targetIndex === 0) {
        showStatusMessage(`Moved ${count} track${count > 1 ? 's' : ''} to top`);
    } else if (targetIndex >= playlist.Count) {
        showStatusMessage(`Moved ${count} track${count > 1 ? 's' : ''} to bottom`);
    } else {
        showStatusMessage(`Moved ${count} track${count > 1 ? 's' : ''} to position ${insertPos + 1}`);
    }

    // Re-select the moved tracks
    clearSelection();
    for (let i = 0; i < count; i++) {
        selectedIndices.add(insertPos + i);
    }
    focusedIndex = insertPos;

    isReordering = false;
    dragTargetIndex = -1;
    dragTargetYVisual = -1;
    scrollVelocity = 0;
    stopAutoScroll();

    updateFilteredTracks();
    // The filtered-position map is rebuilt asynchronously for large lists, so
    // seeding the anchor from it here would still read the pre-move order. -1
    // makes the next shift-range selection anchor on the focused row.
    selectionAnchorIndex = -1;
    syncToFoobar();

    // Sync to active playlist if same as tracked
    const activeIdx = plman.ActivePlaylist;
    const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
    if (activeIdx !== -1 && trackedIdx !== -1 && activeIdx === trackedIdx) {
        ignoreSyncCallbacks = true;
        try {
            plman.UndoBackup(activeIdx);
            plman.ClearPlaylist(activeIdx);
            plman.InsertPlaylistItems(activeIdx, 0, playlist);
        } finally {
            ignoreSyncCallbacks = false;
        }
    }

    syncSelectionToFoobar();

    window.Repaint();
}

/**
 * Scrolls the panel to show the currently focused track, centered vertically.
 */
/**
 * Ensures the group containing the given track index is expanded.
 * If it is collapsed, expands it (persisting state) and rebuilds rows.
 * @param {number} trackIdx - Index into playlist
 */
function ensureGroupExpanded(trackIdx) {
    if (!groupingEnabled) return;
    if (trackIdx < 0 || trackIdx >= playlist.Count) return;
    const meta = getCachedMetadata(playlist[trackIdx]);
    if (!meta || !meta.groupKey) return;
    if (collapsedGroups.has(meta.groupKey)) {
        collapsedGroups.delete(meta.groupKey);
        window.SetProperty(PROP.GROUPING_COLLAPSED, JSON.stringify([...collapsedGroups]));
        rebuildRowItems();
    }
}

function scrollToSelected() {
    if (focusedIndex === -1) return;
    if (focusedIndex < 0 || focusedIndex >= playlist.Count) return;
    ensureGroupExpanded(focusedIndex);
    // Grid mode: ensure the card owning the focused track is expanded so its
    // track row is reachable (fixes "Go to Playing" doing nothing in grid mode).
    if (gridMode) {
        for (let i = 0; i < rowItems.length; i++) {
            const card = rowItems[i];
            if (card.type !== 'groupcard') continue;
            const owns = card.trackIdx === focusedIndex ||
                (card.tracks && card.tracks.some(t => t.trackIdx === focusedIndex));
            if (owns && card.collapsed) {
                collapsedGroups.delete(card.key);
                window.SetProperty(PROP.GROUPING_COLLAPSED, JSON.stringify([...collapsedGroups]));
                relayoutGrid();
                break;
            }
        }
    }
    const listH = wh - headerH - footerH;

    let targetY = -1;
    for (let i = 0; i < rowItems.length; i++) {
        const item = rowItems[i];
        if (item.type === 'track') {
            if (item.trackIdx === focusedIndex) {
                targetY = item.y;
                break;
            }
        } else if (item.type === 'groupcard') {
            if (item.trackIdx === focusedIndex) {
                targetY = item.y;
                break;
            }
            if (item.tracks) {
                for (let c = 0; c < item.tracks.length; c++) {
                    if (item.tracks[c].trackIdx === focusedIndex) {
                        targetY = (item.tracks[c].y !== undefined) ? item.tracks[c].y : item.y;
                        break;
                    }
                }
                if (targetY !== -1) break;
            }
        }
    }

    if (targetY === -1) {
        const filteredIdx = filteredPosOf(focusedIndex);
        if (filteredIdx !== -1) {
            // Content-space estimate: row Y starts at 0, not at the header.
            targetY = 0;
            let lastGroupKey = null;
            for (let j = 0; j < filteredIdx; j++) {
                const idx2 = filteredTrackIndices[j];
                const meta2 = getCachedMetadata(playlistAt(idx2));
                if (groupingEnabled && meta2 && meta2.groupKey && meta2.groupKey !== lastGroupKey) {
                    targetY += groupCompactHeader ? LAYOUT.COMPACT_HEADER_H : groupHeaderH;
                    lastGroupKey = meta2.groupKey;
                }
                targetY += rowH;
            }
        } else {
            return; // Track is filtered out; nothing to scroll to
        }
    }

    scrollTarget = targetY - (listH / 2) + (rowH / 2);
    const maxS = Math.max(0, totalContentHeight - listH);
    scrollTarget = Math.max(0, Math.min(maxS, scrollTarget));

    if (smoothScroll) {
        startScrollTimer();
    } else {
        scrollOffset = scrollTarget;
        window.Repaint();
    }
}

/**
 * Locates a track row in the current layout and returns its content-space box.
 * Handles both the flat list (top-level `rowItems`) and the expanded grid
 * group cards, whose track rows live in `card.tracks` with their own absolute
 * Y. Returns null when the row is not present (still building, filtered out,
 * or inside a collapsed group).
 * @param {number} trackIdx - Index into playlist
 * @returns {{y: number, h: number}|null} Content-space box of the row
 */
function findTrackRowBox(trackIdx) {
    if (trackIdx < 0) return null;
    for (let i = 0; i < rowItems.length; i++) {
        const item = rowItems[i];
        if (item.type === 'track' && item.trackIdx === trackIdx) {
            return { y: item.y, h: item.height };
        }
        if (item.type === 'groupcard' && item.tracks) {
            for (let c = 0; c < item.tracks.length; c++) {
                const cell = item.tracks[c];
                if (cell.trackIdx === trackIdx && cell.y !== undefined) {
                    return { y: cell.y, h: cell.height };
                }
            }
        }
    }
    return null;
}

/**
 * Scrolls the list just far enough to bring a track row into view (minimal
 * scroll, no re-centering), which is what keyboard navigation wants: the view
 * only moves when the focus actually leaves the viewport.
 * Expands the owning group / grid card first so a hidden row is reachable,
 * and falls back to the centered scrollToSelected() when the row geometry
 * cannot be resolved yet (e.g. a rebuild is still in flight).
 * @param {number} trackIdx - Index into playlist
 */
function scrollTrackIntoView(trackIdx) {
    if (trackIdx < 0 || trackIdx >= playlist.Count) return;
    // Make sure the row is not hidden inside a collapsed group / grid card.
    ensureGroupExpanded(trackIdx);
    if (gridMode) {
        for (let i = 0; i < rowItems.length; i++) {
            const card = rowItems[i];
            if (card.type !== 'groupcard') continue;
            const owns = card.trackIdx === trackIdx ||
                (card.tracks && card.tracks.some(t => t.trackIdx === trackIdx));
            if (owns && card.collapsed) {
                collapsedGroups.delete(card.key);
                window.SetProperty(PROP.GROUPING_COLLAPSED, JSON.stringify([...collapsedGroups]));
                relayoutGrid();
                break;
            }
        }
    }

    const listH = wh - headerH - footerH;
    if (listH <= 0) return;
    const maxS = Math.max(0, totalContentHeight - listH);
    const box = findTrackRowBox(trackIdx);
    // Row not resolvable (collapsed / rebuilding / filtered out): reuse the
    // centered path, which has its own geometry estimation fallback.
    if (!box) {
        scrollToSelected();
        return;
    }

    let want = scrollTarget;
    if (box.y < scrollTarget) {
        want = box.y;                                  // above the viewport
    } else if (box.y + box.h > scrollTarget + listH) {
        want = box.y + box.h - listH;                  // below the viewport
    } else {
        return;                                         // already fully visible
    }
    want = Math.max(0, Math.min(maxS, want));
    if (Math.abs(want - scrollTarget) < 0.5) return;

    scrollTarget = want;
    if (smoothScroll) {
        startScrollTimer();
    } else {
        scrollOffset = scrollTarget;
        window.Repaint();
    }
}

/**
 * Single entry point for keyboard navigation (quick type search, arrows,
 * Home/End, page keys): focuses a track, makes it the only selected row,
 * repaints and scrolls it into view. Centralizing this guarantees the panel
 * always shows where the focus went - previously the quick-search and
 * Home/End paths only moved the selection, so the match/first/last track was
 * never scrolled into view (or repainted at all) and appeared to do nothing.
 * @param {number} trackIdx - Index into playlist
 */
function focusAndRevealTrack(trackIdx) {
    if (trackIdx < 0 || trackIdx >= playlist.Count) return;
    focusedIndex = trackIdx;
    // clearSelection() repaints, so no extra Repaint() here - the previous pair
    // of calls meant every navigation keypress painted the panel twice.
    clearSelection();
    selectedIndices.add(trackIdx);
    selectionAnchorIndex = filteredPosOf(trackIdx);
    scrollTrackIntoView(trackIdx);
    syncSelectionToFoobarDebounced();
}

/**
 * First playlist index whose handle compares equal to the given one.
 * NOTE: duplicate entries share one metadb identity, so this always resolves to
 * the FIRST copy. Use resolvePlayingIndex() when the exact instance matters.
 * @param {FbMetadbHandle} handle - Track handle
 * @returns {number} Playlist index, or -1
 */
function findHandleIndex(handle) {
    if (!handle) return -1;
    for (let i = 0; i < playlist.Count; i++) {
        if (playlist[i].Compare(handle)) return i;
    }
    return -1;
}

/**
 * Resolves the playlist index of a playing handle, preferring the exact
 * playlist instance over the first handle match.
 *
 * A track can appear several times in one playlist; every copy reports as the
 * same FbMetadbHandle, so a Compare()-scan can only ever find the first one.
 * foobar2000's playing item location carries the real PlaylistItemIndex, which
 * is also the panel's index whenever the panel mirrors that playlist.
 * @param {FbMetadbHandle} handle - Playing track handle
 * @returns {number} Panel playlist index, or -1 when it is not in this playlist
 */
function resolvePlayingIndex(handle) {
    if (!handle) return -1;
    const loc = plman.GetPlayingItemLocation();
    if (loc && loc.IsValid && loc.PlaylistIndex >= 0 &&
        loc.PlaylistIndex < plman.PlaylistCount &&
        plman.GetGUID(loc.PlaylistIndex) === selectedPlaylistGUID) {
        const idx = loc.PlaylistItemIndex;
        // Validate: the panel's copy can lag the native playlist by one
        // callback, and a stale index must never highlight the wrong row.
        const h = playlistAt(idx);
        if (h && h.Compare(handle)) return idx;
    }
    // Panel shows a different playlist (or the location is stale): identity is
    // all that is available, which is inherently the first occurrence.
    return findHandleIndex(handle);
}

/**
 * Playlist index of the now-playing track's ACTUAL instance, memoized once per
 * playing track / row-layout generation. The paint path cannot use a handle
 * comparison: it would light up every copy of a duplicated track.
 * @returns {number} Playlist index, or -1 when not in the displayed playlist
 */
function getPlayingTrackIndex() {
    if (playingRowMemo.handle === playingTrackHandle &&
        playingRowMemo.rows === rowItems &&
        playingRowMemo.guid === selectedPlaylistGUID) {
        return playingRowMemo.idx;
    }
    playingRowMemo = {
        handle: playingTrackHandle,
        rows: rowItems,
        guid: selectedPlaylistGUID,
        idx: resolvePlayingIndex(playingTrackHandle)
    };
    return playingRowMemo.idx;
}

/**
 * Jumps focus to the currently playing track in foobar2000.
 * @param {FbMetadbHandle} metadb - Playing track handle
 */
function updateSelectionToPlayingTrack(metadb, shouldScroll = true) {
    if (!metadb) return;
    let idx = resolvePlayingIndex(metadb);
    if (idx === -1) {
        // The playing location is not available yet (on_playback_new_track can
        // fire before foobar2000 reports it): keep the row the user actually
        // started rather than falling back to the first copy.
        const fh = playlistAt(focusedIndex);
        if (fh && fh.Compare(metadb)) idx = focusedIndex;
    }
    if (idx === -1) return;
    // Only rebuild the selection when it is not already exactly this row, so
    // "Go to Playing" on the already-focused instance does not flash.
    if (focusedIndex !== idx || selectedIndices.size !== 1 || !selectedIndices.has(idx)) {
        clearSelection();
        selectedIndices.add(idx);
        focusedIndex = idx;
    } else {
        // clearSelection() also drops the shift-range anchor; keep the same
        // post-condition when the selection is skipped.
        selectionAnchorIndex = -1;
    }
    if (shouldScroll) scrollToSelected();
    window.Repaint();
    syncSelectionToFoobar();
}

/**
 * Returns the selected items as an FbMetadbHandleList for other panels.
 *
 * Indices are sorted ascending before the handles are emitted: selectedIndices
 * is a Set, so it iterates in INSERTION order (ctrl+click / marquee order), not
 * playlist order. This list feeds the Ctrl+C clipboard, drag-and-drop and
 * plman.SetPlaylistSelection, so an unsorted version copied a ctrl-clicked
 * selection in click order.
 * @returns {FbMetadbHandleList} Handles in playlist order
 */
function getPanelSelectedItems() {
    const handles = new FbMetadbHandleList();
    const indices = Array.from(selectedIndices).sort((a, b) => a - b);
    for (const idx of indices) {
        // Defensive bounds check: ensure idx is valid before accessing playlist
        if (idx >= 0 && idx < playlist.Count && playlist[idx]) {
            handles.Add(playlist[idx]);
        }
    }
    return handles;
}

// ========================
// BUTTON CLICK HANDLER
// ========================

/**
 * Dispatches header/footer button clicks to their respective actions.
 */
function handleButtonClick(id, x, y) {
    hoverBtn = -1;
    window.Repaint();

    switch (id) {
        case 16: // Go to Playing
            handleGoToPlaying();
            break;
        case 28: // Collapse / Expand All Groups
            toggleAllGroupsCollapse();
            break;
        case 29: // Toggle Grid View
            toggleGridView();
            break;
        case 32: { // Hamburger / three-dots menu
            const ret = createSettingsMenu().TrackPopupMenu(x, y);
            handleMenuRet(ret);
            break;
        }
    }
}

/**
 * Handles "Go to Playing" button: finds and focuses the currently playing track.
 */
function handleGoToPlaying() {
    const playingMetadb = fb.GetNowPlaying();
    if (!playingMetadb) {
        fb.ShowPopupMessage('No track is currently playing.', '2nd Playlist');
        return;
    }
    const playingPlIdx = plman.PlayingPlaylist;
    // Compare GUIDs, not names: two playlists can share a name, and skipping the
    // load there left the panel on the wrong playlist, so the playing item could
    // only be guessed by handle (first duplicate).
    if (playingPlIdx !== -1 && plman.GetGUID(playingPlIdx) !== selectedPlaylistGUID) {
        loadPlaylistByIndex(playingPlIdx);
    }
    if (searchFilter !== "") {
        setSearchFilter("");
        updateFilteredTracks();
    }

    if (isUpdating) {
        let attempts = 0;
        const maxAttempts = 15;
        const timer = window.SetInterval(() => {
            attempts++;
            if (!isUpdating || attempts >= maxAttempts) {
                window.ClearInterval(timer);
                updateSelectionToPlayingTrack(playingMetadb, true);
            }
        }, 20);
    } else {
        updateSelectionToPlayingTrack(playingMetadb, true);
    }
}

/**
 * Handles save playlist dialog.
 */
function handleSavePlaylist() {
    try {
        const name = utils.InputBox(window.ID, 'Enter a name for the new playlist:',
            'Save 2nd Playlist', 'New Playlist', true);
        if (name) {
            const idx = plman.CreatePlaylist(plman.PlaylistCount, name);
            plman.InsertPlaylistItems(idx, 0, playlist);
            loadPlaylistByIndex(idx);
        }
    } catch (e) { /* canceled */ }
}

/**
 * Creates a new playlist from a filtered set of handles, prompting for a name.
 * @param {string} baseName - Base name for the playlist
 * @param {FbMetadbHandleList} handles - Handles to insert
 */
function createGeneratedPlaylist(baseName, handles) {
    if (!handles || handles.Count === 0) {
        showStatusMessage("No tracks found");
        return;
    }
    try {
        const name = utils.InputBox(window.ID,
            'Enter a name for the generated playlist:',
            'Generate Playlist', baseName, true);
        if (name) {
            const idx = plman.CreatePlaylist(plman.PlaylistCount, name);
            plman.InsertPlaylistItems(idx, 0, handles);
            loadPlaylistByIndex(idx);
            showStatusMessage(`Generated "${name}" with ${handles.Count} track${handles.Count > 1 ? 's' : ''}`);
        }
    } catch (e) { /* canceled */ }
}

/**
 * Generates a playlist from tracks that have a rating in the current playlist.
 */
function generateRatedPlaylist() {
    if (playlist.Count === 0) {
        showStatusMessage("Current playlist is empty");
        return;
    }
    const rated = new FbMetadbHandleList();
    for (let i = 0; i < playlist.Count; i++) {
        const h = playlist[i];
        if (!h) continue;
        const rating = parseInt(ratingTF.EvalWithMetadb(h)) || 0;
        if (rating > 0) rated.Add(h);
    }
    createGeneratedPlaylist(`Rated Tracks - ${selectedPlaylistName}`, rated);
}

/**
 * Generates a playlist from tracks that are in the Top Tracks index within the current playlist.
 */
function generateTopTracksPlaylist() {
    if (playlist.Count === 0) {
        showStatusMessage("Current playlist is empty");
        return;
    }
    if (!showTopTracks) {
        showStatusMessage("Enable View Settings > Show Top Tracks first to build the index");
        return;
    }
    if (!topTracksIndexReady) {
        if (topTracksIndexBuilding) {
            showStatusMessage("Top Tracks index is building, please wait...");
        } else {
            showStatusMessage("Top Tracks index is not ready yet");
        }
        return;
    }
    const top = new FbMetadbHandleList();
    for (let i = 0; i < playlist.Count; i++) {
        const h = playlist[i];
        if (!h) continue;
        const meta = getCachedMetadata(h);
        if (!meta) continue;
        if (isTopTrack(meta.topArtistKeys, meta.topTitleKey)) top.Add(h);
    }
    createGeneratedPlaylist(`Top Tracks - ${selectedPlaylistName}`, top);
}

/**
 * Toggles Mirror Mode and manages dependent settings.
 */
function toggleMirrorMode() {
    mirrorMode = !mirrorMode;
    window.SetProperty(PROP.INTERNAL_MIRROR, mirrorMode);

    if (mirrorMode) {
        if (plman.ActivePlaylist !== -1) loadPlaylistByIndex(plman.ActivePlaylist, true);
        activePlaylistMode = true;
        window.SetProperty(PROP.INTERNAL_ACTIVE_PL_MODE, true);
        syncEnabled = true;
        window.SetProperty(PROP.INTERNAL_SYNC_ENABLED, true);
    } else {
        activePlaylistMode = false;
        window.SetProperty(PROP.INTERNAL_ACTIVE_PL_MODE, false);
        syncEnabled = false;
        window.SetProperty(PROP.INTERNAL_SYNC_ENABLED, false);
    }
    window.Repaint();
}

// ========================
// SCROLLING / PHYSICS
// ========================

/**
 * Drives the per-frame hover-zoom animation for collapsed grid tiles.
 * Runs while any tile is between fully settled (zoom 0) and fully zoomed (1),
 * repainting the list each frame so the eased scale animates smoothly.
 */
function ensureHoverZoomTimer() {
    if (hoverZoomTimer) return;
    hoverZoomTimer = window.SetInterval(() => {
        let active = false;
        for (let i = 0; i < rowItems.length; i++) {
            const it = rowItems[i];
            if (it.type === 'groupcard' && it.collapsed && it.zoom > 0.005 && it.zoom < 0.995) {
                active = true;
                break;
            }
        }
        repaintList();
        if (!active) {
            window.ClearInterval(hoverZoomTimer);
            hoverZoomTimer = null;
        }
    }, TIMING.PHYSICS_INTERVAL);
}

/**
 * Main momentum scrolling physics loop.
 */
function startScrollTimer() {
    if (smoothScrollTimer) return;
    smoothScrollTimer = window.SetInterval(() => {
        const maxScroll = Math.max(0, totalContentHeight - (wh - headerH - footerH));

        scrollOffset -= scrollVelocity;

        const over_top = -scrollOffset;
        const over_bottom = scrollOffset - maxScroll;

        if (over_top > 0 || over_bottom > 0) {
            const edge = over_top > 0 ? 0 : maxScroll;
            scrollVelocity *= 0.5;
            scrollOffset = scrollOffset * 0.5 + edge * 0.5;
            scrollTarget = edge;
        } else if (Math.abs(scrollVelocity) > 0.05) {
            scrollVelocity *= friction;
            scrollTarget = scrollOffset;
        } else {
            scrollVelocity = 0;
            const diff = scrollTarget - scrollOffset;
            if (Math.abs(diff) < 0.01) scrollOffset = scrollTarget;
            else scrollOffset += diff * snapSpeed;
        }

        if (Math.abs(scrollVelocity) < 0.01 &&
            Math.abs(scrollTarget - scrollOffset) < 0.01 &&
            over_top <= 0 && over_bottom <= 0) {
            scrollOffset = scrollTarget;
            window.ClearInterval(smoothScrollTimer);
            smoothScrollTimer = null;
            // Scroll settled: lazily load art for tiles now in the visible window
            // (replaces eager per-build loading of every tile).
            loadVisibleGridArt();
            artPumpTried = null;
            pumpVisibleRowArt();
        }
        repaintList();
    }, TIMING.PHYSICS_INTERVAL);
}

/**
 * Switcher momentum scrolling physics loop.
 */
let smoothSwitcherScrollTimer = null;

function startSwitcherScrollTimer() {
    if (smoothSwitcherScrollTimer) return;
    smoothSwitcherScrollTimer = window.SetInterval(() => {
        const sr = getSwitcherRect();
        const maxS = Math.max(0, filteredPlaylists.length - sr.visCount);

        switcherOffset -= switcherScrollVelocity;

        if (switcherOffset < 0) {
            switcherOffset = switcherScrollTarget = 0;
            switcherScrollVelocity = 0;
        } else if (switcherOffset > maxS) {
            switcherOffset = switcherScrollTarget = maxS;
            switcherScrollVelocity = 0;
        } else if (Math.abs(switcherScrollVelocity) > 0.05) {
            switcherScrollVelocity *= friction;
            switcherScrollTarget = switcherOffset;
        } else {
            switcherScrollVelocity = 0;
            const diff = switcherScrollTarget - switcherOffset;
            if (Math.abs(diff) < 0.01) switcherOffset = switcherScrollTarget;
            else switcherOffset += diff * snapSpeed;
        }

        // Continuously recalculate hover state during scrolling to maintain button and list item highlights
        handleSwitcherHover(m_x, m_y);

        if (Math.abs(switcherScrollVelocity) < 0.01 &&
            Math.abs(switcherScrollTarget - switcherOffset) < 0.01) {
            switcherOffset = switcherScrollTarget;
            stopSwitcherScrollTimer();
        }
        // The switcher is a self-contained overlay: only its own rect can have
        // changed during a scroll tick (hover state lives inside it too), so a
        // full-window repaint per 16ms tick was wasted work.
        const r = getSwitcherRect();
        window.RepaintRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4);
    }, TIMING.PHYSICS_INTERVAL);
}

function stopSwitcherScrollTimer() {
    if (smoothSwitcherScrollTimer) {
        window.ClearInterval(smoothSwitcherScrollTimer);
        smoothSwitcherScrollTimer = null;
    }
}

/**
 * Starts auto-scroll when dragging near panel edges.
 * @param {number} direction - -1 for up, 1 for down
 */
function startAutoScroll(direction) {
    if (scrollInterval) return;
    scrollInterval = window.SetInterval(() => {
        const maxScroll = Math.max(0, totalContentHeight - (wh - headerH - footerH));
        const scrollSpeed = direction * rowH * autoScrollSpeed;
        scrollTarget = Math.max(0, Math.min(maxScroll, scrollTarget + scrollSpeed));
        if (smoothScroll) {
            startScrollTimer();
        } else {
            scrollOffset = scrollTarget;
            // Auto-scroll only moves the list viewport, never the header or
            // footer, so repaint the list region only.
            repaintList();
        }
    }, TIMING.AUTO_SCROLL_INTERVAL);
}

function stopAutoScroll() {
    if (scrollInterval) {
        window.ClearInterval(scrollInterval);
        scrollInterval = null;
    }
}

/**
 * Starts middle-click auto-scroll based on mouse position relative to anchor.
 */
function startMiddleScroll() {
    stopMiddleScroll();
    middleScrollTimer = window.SetInterval(() => {
        const listH = wh - headerH - footerH;
        const maxScroll = Math.max(0, totalContentHeight - listH);
        const delta = m_y - autoScrollAnchorY;
        const distance = Math.abs(delta);
        const baseSpeed = 5;
        const speedMultiplier = 0.5;
        const scrollSpeed = Math.min(50, baseSpeed + (distance * speedMultiplier));

        if (middleScrollDirection === -1) {
            if (scrollOffset > 0) {
                scrollOffset = Math.max(0, scrollOffset - scrollSpeed);
                scrollTarget = scrollOffset;
                repaintList();
            } else {
                stopMiddleScroll();
            }
        } else if (middleScrollDirection === 1) {
            if (scrollOffset < maxScroll) {
                scrollOffset = Math.min(maxScroll, scrollOffset + scrollSpeed);
                scrollTarget = scrollOffset;
                repaintList();
            } else {
                stopMiddleScroll();
            }
        }
    }, TIMING.MIDDLE_SCROLL_INTERVAL);
}

function stopMiddleScroll() {
    if (middleScrollTimer) {
        window.ClearInterval(middleScrollTimer);
        middleScrollTimer = null;
    }
}

/**
 * Ensures the hovered switcher item is visible, scrolling if needed.
 */
function ensureSwitcherVisible() {
    if (hoverSwitcherIdx === -1 || filteredPlaylists.length === 0) return;
    const sr = getSwitcherRect();
    const visCount = sr.visCount;
    const maxS = Math.max(0, filteredPlaylists.length - visCount);

    if (hoverSwitcherIdx < switcherScrollTarget) {
        switcherScrollTarget = hoverSwitcherIdx;
    } else if (hoverSwitcherIdx >= switcherScrollTarget + visCount) {
        switcherScrollTarget = hoverSwitcherIdx - visCount + 1;
    }

    switcherScrollTarget = Math.max(0, Math.min(maxS, switcherScrollTarget));
    if (!smoothScroll) switcherOffset = switcherScrollTarget;
    else startSwitcherScrollTimer();
}

/**
 * Starts the drag line animation timer (lerps insertion line position).
 */
function startDragLineTimer() {
    if (dragLineTimer) return;
    dragLineTimer = window.SetInterval(() => {
        if (!isReordering) {
            window.ClearInterval(dragLineTimer);
            dragLineTimer = null;
            return;
        }
        const targetY = getLineYForIndex(dragTargetIndex);
        if (dragTargetYVisual === -1) dragTargetYVisual = targetY;
        const diff = targetY - dragTargetYVisual;
        if (Math.abs(diff) < 0.5) dragTargetYVisual = targetY;
        else {
            dragTargetYVisual += diff * 0.4;
            repaintList();
        }
    }, TIMING.DRAG_LINE_INTERVAL);
}

/**
 * Calculates the screen Y position for the drag insertion line.
 * @param {number} idx - Target index
 * @returns {number} Screen Y coordinate
 */
function getLineYForIndex(idx) {
    if (idx <= 0) return headerH;
    if (idx >= playlist.Count) return headerH + totalContentHeight - scrollOffset;
    // Exact match on the first header/track row holding this playlist index.
    // A group header precedes its first track row in rowItems, so inserting at
    // a group's first track resolves to the header top (previously a special
    // case). Headers must be candidates at all: collapsed groups contribute NO
    // track rows, so every drop inside them used to miss and fall through to
    // the bottom-of-content default, drawing the insertion line off-screen (v18.4).
    for (let i = 0; i < rowItems.length; i++) {
        const it = rowItems[i];
        if ((it.type === 'header' || it.type === 'track') && it.trackIdx === idx) {
            return headerH + it.y - scrollOffset;
        }
    }
    // idx lands inside a collapsed group: snap to the next visible row,
    // i.e. the group's bottom boundary.
    for (let i = 0; i < rowItems.length; i++) {
        const it = rowItems[i];
        if ((it.type === 'header' || it.type === 'track') && it.trackIdx > idx) {
            return headerH + it.y - scrollOffset;
        }
    }
    return headerH + totalContentHeight - scrollOffset;
}

// ========================
// STATUS MESSAGE
// ========================

/**
 * Shows a temporary status toast at the bottom of the panel.
 * Rendered by drawStatusOverlay() at the end of on_paint; the text clears
 * itself after TIMING.STATUS_MSG_DISPLAY.
 * @param {string} msg - Message text
 */
function showStatusMessage(msg) {
    statusMessage = msg;
    if (statusMessageTimer) window.ClearTimeout(statusMessageTimer);
    statusMessageTimer = window.SetTimeout(() => {
        statusMessage = "";
        window.Repaint();
    }, TIMING.STATUS_MSG_DISPLAY);
    window.Repaint();
}

// ========================
// BACKGROUND BLUR
// ========================

/**
 * Generates blurred album art for panel background and accent extraction.
 * @param {FbMetadbHandle} handle - Track handle to get art from
 */
function updateBlurredBackground(handle) {
    if (!g_artLoadEnabled || (!showBlurredBg && !headerFooterBlur && !headerFooterAccent &&
         playingTrackStyle !== 1) || !handle) {
        bgImg = null;
        return;
    }
    utils.GetAlbumArtAsyncV2(window.ID, handle, blurArtId, false).then(res => {
        // `res &&` is required: a null/undefined result would throw inside the
        // continuation, leaving the PREVIOUS track's bgImg/accent in place.
        if (res && res.image) {
            try {
                if (showBlurredBg || headerFooterBlur) {
                    bgImg = res.image.Resize(250, 250, 2);
                    if (bgImg) bgImg.StackBlur(30);
                }
                if (headerFooterAccent || playingTrackStyle === 1) {
                    const scheme = JSON.parse(res.image.GetColourSchemeJSONV2(1, 0.1));
                    if (scheme && scheme.length > 0) {
                        extractedAccentColor = pickBrightAccentFromScheme(scheme);

                    }
                }
            } catch (e) {
                bgImg = null;
            }
        } else {
            bgImg = null;
        }
        window.Repaint();
    }, () => { bgImg = null; window.Repaint(); });
}

/**
 * Extracts the album-art accent color of the given (playing) track and stores
 * it in extractedAccentColor so the default UI accent follows the current track.
 * Unlike updateBlurredBackground this runs regardless of the blur/accent/playing
 * toggles, and recomputes colors so the whole UI adopts the new accent.
 * @param {FbMetadbHandle} handle - Track handle to extract the accent from
 */
function refreshPlayingAccent(handle) {
    if (!g_artLoadEnabled || !handle) {
        extractedAccentColor = null;
        updateColors();
        window.Repaint();
        return;
    }
    utils.GetAlbumArtAsyncV2(window.ID, handle, blurArtId, false).then(res => {
        // `res &&` is required, and BOTH the failure branches must clear the
        // accent: otherwise a track with no art leaves the previous track's
        // color applied to the whole UI.
        if (res && res.image) {
            try {
                const scheme = JSON.parse(res.image.GetColourSchemeJSONV2(1, 0.1));
                if (scheme && scheme.length > 0) {
                    lastArtAccent = extractedAccentColor;
                    extractedAccentColor = pickBrightAccentFromScheme(scheme);
                }
            } catch (e) {
                extractedAccentColor = null;
            }
        } else {
            extractedAccentColor = null;
        }
        updateColors();
        window.Repaint();
    }, () => {
        extractedAccentColor = null;
        updateColors();
        window.Repaint();
    });
}

// ========================
// BATCH ART SCAN
// ========================

/**
 * Starts batch scanning album art for all handles in the list.
 * @param {FbMetadbHandleList} handles - Handles to scan
 */
function startBatchArtScan(handles) {
    if (!handles || handles.Count === 0) {
        fb.ShowPopupMessage("No tracks to scan.", "Batch Scan");
        return;
    }
    if (isBatchArtScanning) {
        fb.ShowPopupMessage("Batch scan is already running.", "Batch Scan");
        return;
    }

    batchArtScanQueue = Array.from(handles);
    isBatchArtScanning = true;
    batchArtScanCurrent = 0;
    batchArtScanTotal = batchArtScanQueue.length;
    batchArtScanFetched = 0;
    batchArtScanCached = 0;
    batchArtScanFailed = 0;
    
    showStatusMessage(`Scanning album art: 0/${batchArtScanTotal}`);
    
    batchArtScanTimer = window.SetTimeout(processNextArtScanItem, TIMING.BATCH_ART_SCAN_DELAY);
    window.Repaint();
}

/**
 * Processes the next item in the batch art scan queue.
 */
function processNextArtScanItem() {
    if (!isBatchArtScanning || batchArtScanQueue.length === 0) {
        stopBatchArtScan("done");
        return;
    }

    const handle = batchArtScanQueue.shift();
    batchArtScanCurrent++;

    // Key the disk cache by the track file path (the same key ensureTrackArt
    // reads from), and fetch the front cover - previously this used the
    // artist+album key + blurArtId, which wrote to a cache the loader never
    // read, so the scan was effectively a no-op for track art.
    const artKey = getTrackArtCacheKey(handle);
    const diskPath = getArtCachePath(artKey);
    // The scan is an explicit re-probe, so the "no art" verdict for this track
    // is stale: the file may have gained a cover since the last look.
    trackArtMissing.delete(trackArtKey(handle));

    // Refresh the progress overlay at the same cadence as the bookkeeping.
    // The overlay reads the live counters (drawStatusOverlay), so no toast
    // text is needed - and none could expire mid-scan.
    if (batchArtScanCurrent % 10 === 0 || batchArtScanCurrent === batchArtScanTotal) {
        window.Repaint();
    }

    // Skip if art already cached on disk (avoid a blocking FileExists stat once known)
    if (artOnDisk.has(artKey) || utils.FileExists(diskPath)) {
        artOnDisk.add(artKey);
        batchArtScanCached++;
        scheduleSaveArtOnDisk();
        batchArtScanTimer = window.SetTimeout(processNextArtScanItem, TIMING.BATCH_ART_SCAN_INTERVAL);
        return;
    }

    utils.GetAlbumArtAsyncV2(window.ID, handle, AlbumArtId.front, false)
        .then(res => {
            if (res && res.image) {
                const thumb = res.image.Resize(CACHE_THUMB_SIZE, CACHE_THUMB_SIZE, 2);
                try {
                    thumb.SaveAs(diskPath, "image/jpeg");
                    artOnDisk.add(artKey);
                    batchArtScanFetched++;
                } catch (e) { batchArtScanFailed++; }
                scheduleSaveArtOnDisk();
            } else {
                batchArtScanFailed++;
            }
            // Track the chained handle so stop/unload can cancel the pending tick
            // (previously only the very first timer was cancelable)
            batchArtScanTimer = window.SetTimeout(processNextArtScanItem, TIMING.BATCH_ART_SCAN_INTERVAL);
        })
        .catch(e => {
            batchArtScanFailed++;
            batchArtScanTimer = window.SetTimeout(processNextArtScanItem, TIMING.BATCH_ART_SCAN_INTERVAL);
        });
}

/**
 * Stops the running batch art scan and reports the outcome.
 * Idempotent: when no scan is running it only clears stale state and never
 * posts a duplicate toast (script unload passes silent = true).
 * @param {string} [reason="stopped"] - "done" (queue exhausted) or "stopped"
 * @param {boolean} [silent=false] - Suppress the status toast
 */
function stopBatchArtScan(reason = "stopped", silent = false) {
    const wasRunning = isBatchArtScanning;
    const processed = batchArtScanCurrent;
    const total = batchArtScanTotal;
    const fetched = batchArtScanFetched;
    const cached = batchArtScanCached;
    const failed = batchArtScanFailed;

    isBatchArtScanning = false;
    batchArtScanQueue = [];
    batchArtScanCurrent = 0;
    batchArtScanTotal = 0;
    batchArtScanFetched = 0;
    batchArtScanCached = 0;
    batchArtScanFailed = 0;
    if (batchArtScanTimer) {
        window.ClearTimeout(batchArtScanTimer);
        batchArtScanTimer = null;
    }
    flushArtOnDiskSave();

    if (wasRunning && !silent) {
        showStatusMessage(reason === "done"
            ? `Album art scan complete: ${fetched} fetched, ${cached} cached, ${failed} failed (${total} tracks)`
            : `Batch scan stopped at ${processed}/${total} (${fetched} fetched, ${cached} cached)`);
    }
    window.Repaint();
}

// ========================
// ROW LAYOUT ENGINE (v15.4)
// ========================

/**
 * Returns the built-in default line config (empty tf = built-in rendering).
 * @param {number} mode - ROW_LAYOUT.SINGLE, TWO, or THREE
 * @returns {{tf: string, font: ?string, color: ?string}[]}
 */
function defaultRowLayoutLines(mode) {
    const n = mode === ROW_LAYOUT.THREE ? 3 : (mode === ROW_LAYOUT.TWO ? 2 : 1);
    const lines = [];
    for (let i = 0; i < n; i++) lines.push({ tf: '', font: null, color: null });
    return lines;
}

/**
 * Built-in TitleFormat defaults per line, used for editor dialog hints only.
 * The runtime path reads meta.track/artist/date from the metadata cache, so
 * defaults cost zero extra evals (spec 5.4).
 * @param {number} mode - ROW_LAYOUT.SINGLE, TWO, or THREE
 * @returns {string[]}
 */
function defaultRowLayoutTFStrings(mode) {
    if (mode === ROW_LAYOUT.SINGLE) return ['%artist% - %title%'];
    return mode === ROW_LAYOUT.THREE
        ? ['%%title%%', '$if2(%%album artist%%,%%artist%%)', '%%date%%']
        : ['%%title%%', '$if2(%%album artist%%,%%artist%%)'];
}

/**
 * Parses the View.RowLayoutCustom JSON into a normalized {single,two,three} config.
 * Corrupt or missing JSON falls back to built-in defaults.
 * @param {string} json - Stored JSON (may be empty)
 * @returns {object}
 */
function parseRowLayoutCustom(json) {
    const out = {
        single: { lines: defaultRowLayoutLines(ROW_LAYOUT.SINGLE) },
        two: { lines: defaultRowLayoutLines(ROW_LAYOUT.TWO) },
        three: { lines: defaultRowLayoutLines(ROW_LAYOUT.THREE) }
    };
    try {
        const p = JSON.parse(json || '{}');
        if (p && p.single && Array.isArray(p.single.lines)) {
            for (let i = 0; i < 1 && i < p.single.lines.length; i++) {
                const L = p.single.lines[i];
                if (L && typeof L.tf === 'string') {
                    out.single.lines[i] = { tf: L.tf, font: L.font || null, color: L.color || null };
                }
            }
        }
        if (p && p.two && Array.isArray(p.two.lines)) {
            for (let i = 0; i < 2 && i < p.two.lines.length; i++) {
                const L = p.two.lines[i];
                if (L && typeof L.tf === 'string') {
                    out.two.lines[i] = { tf: L.tf, font: L.font || null, color: L.color || null };
                }
            }
        }
        if (p && p.three && Array.isArray(p.three.lines)) {
            for (let i = 0; i < 3 && i < p.three.lines.length; i++) {
                const L = p.three.lines[i];
                if (L && typeof L.tf === 'string') {
                    out.three.lines[i] = { tf: L.tf, font: L.font || null, color: L.color || null };
                }
            }
        }
    } catch (e) { /* corrupt -> defaults */ }
    return out;
}

/**
 * Base row height for the active mode + compact state (spec 4.2 metrics).
 * Single-Line returns the legacy 30/22 so v15.3 parity is exact.
 * @returns {number}
 */
function baseRowHeight() {
    if (rowLayout === ROW_LAYOUT.TWO) return compactMode ? LAYOUT.ROW_H_TWO_COMPACT : LAYOUT.ROW_H_TWO;
    if (rowLayout === ROW_LAYOUT.THREE) return compactMode ? LAYOUT.ROW_H_THREE_COMPACT : LAYOUT.ROW_H_THREE;
    return compactMode ? LAYOUT.ROW_H_ONE_COMPACT : LAYOUT.ROW_H_ONE;
}

/**
 * Height demanded by the compiled line fonts (rowH follows the fonts, capped
 * at LAYOUT.ROW_H_MAX). Returns 0 for single-line stacks.
 * @param {GdiFont[]} fonts
 * @returns {number}
 */
function neededRowHeight(fonts) {
    if (!fonts || fonts.length <= 1) return 0;
    let sum = 4 + LAYOUT.ROW_LINE_GAP * (fonts.length - 1);
    for (let i = 0; i < fonts.length; i++) {
        sum += (fonts[i] && fonts[i].Height ? fonts[i].Height : 14) + 2;
    }
    return sum;
}

/**
 * Computes per-line {y,h} boxes for the row, centered as a block (spec 4.2).
 * Runs ONLY from updateLayout (never on the paint path): desired box = font
 * height + 2, shrunk proportionally only if a huge custom font would
 * overflow the row (minimum 10px per line).
 * @param {number} rowHpx - Final row height
 * @param {GdiFont[]} fonts - One font per line
 * @returns {{y: number, h: number}[]}
 */
function computeLineBoxes(rowHpx, fonts) {
    const n = fonts ? fonts.length : 0;
    if (n <= 1) return [];
    const gap = LAYOUT.ROW_LINE_GAP;
    const want = fonts.map(f => (f && f.Height ? f.Height : 14) + 2);
    let hs = want;
    let sum = hs.reduce((a, b) => a + b, 0) + gap * (n - 1);
    const avail = rowHpx - 4;
    if (sum > avail) {
        const availContent = Math.max(10 * n, avail - gap * (n - 1));
        const wantContent = Math.max(1, sum - gap * (n - 1));
        const scale = availContent / wantContent;
        hs = want.map(h => Math.max(10, Math.floor(h * scale)));
        sum = hs.reduce((a, b) => a + b, 0) + gap * (n - 1);
    }
    let y = Math.floor((rowHpx - sum) / 2);
    const boxes = [];
    for (let i = 0; i < hs.length; i++) {
        boxes.push({ y: y, h: hs[i] });
        y += hs[i] + gap;
    }
    return boxes;
}

/**
 * Compiles the ACTIVE mode's custom line TitleFormats and color overrides.
 * Called from updateLayout and rebuildRowItems. An invalid TF slot degrades to its built-in
 * default (null) instead of throwing later.
 */
function recompileRowLayoutTFs() {
    rowLayoutTFs = [];
    rowLayoutCustomActive = false;
    rowLineColors = [];
    const key = rowLayout === ROW_LAYOUT.THREE ? 'three' : (rowLayout === ROW_LAYOUT.TWO ? 'two' : 'single');
    const cfg = rowLayoutCustom[key];
    const n = rowLayout === ROW_LAYOUT.THREE ? 3 : (rowLayout === ROW_LAYOUT.TWO ? 2 : 1);
    for (let i = 0; i < n; i++) {
        const line = (cfg && cfg.lines[i]) ? cfg.lines[i] : { tf: '', color: null };
        const tfStr = (line.tf || '').trim();
        let compiled = null;
        if (tfStr) {
            try {
                compiled = fb.TitleFormat(tfStr);
                rowLayoutCustomActive = true;
            } catch (e) { compiled = null; }
        }
        rowLayoutTFs.push(compiled);
        let col = 0;
        if (line.color) {
            const m = /^#([0-9a-fA-F]{6})$/.exec(line.color);
            if (m) {
                const hex = m[1];
                col = RGB(parseInt(hex.substr(0, 2), 16),
                          parseInt(hex.substr(2, 2), 16),
                          parseInt(hex.substr(4, 2), 16));
            }
        }
        rowLineColors.push(col);
    }
}

/**
 * Builds the per-line font stack for the ACTIVE mode (custom Name|Size|Style
 * overrides fall back to fontMain / fontSmall / fontRowL3). Called from
 * updateLayout so global font changes flow through until overridden.
 * @returns {GdiFont[]}
 */
function compileRowLineFonts() {
    const n = rowLayout === ROW_LAYOUT.THREE ? 3 : (rowLayout === ROW_LAYOUT.TWO ? 2 : 1);
    const key = rowLayout === ROW_LAYOUT.THREE ? 'three' : (rowLayout === ROW_LAYOUT.TWO ? 'two' : 'single');
    const cfg = rowLayoutCustom[key];
    const defaults = [fontMain, fontSmall, fontRowL3];
    const out = [];
    for (let i = 0; i < n; i++) {
        const fstr = (cfg && cfg.lines[i]) ? cfg.lines[i].font : null;
        out.push(fstr ? parseFontFromString(fstr, () => defaults[i] || fontSmall) : defaults[i]);
    }
    return out;
}

/**
 * Keeps cached.layoutLines fresh for the ACTIVE mode's custom templates.
 * Runs ONLY on the build path (rebuildRowItems -> getCachedMetadata); the
 * rowTFVersion stamp makes mode switches and editor saves re-evaluate exactly
 * once per entry, lazily - never on the paint thread (13.2 rule).
 * Defaults map to already-cached meta.track/artist/date (zero extra evals).
 * @param {FbMetadbHandle} handle
 * @param {object} cached - metadataCache entry (mutated in place)
 */
function refreshRowLinesIfNeeded(handle, cached) {
    if (!rowLayoutCustomActive) {
        cached.layoutLines = null;
        cached.layoutV = rowTFVersion;
        return;
    }
    if (cached.layoutV === rowTFVersion && cached.layoutLines) return;
    
    if (rowLayout === ROW_LAYOUT.SINGLE) {
        const def = cached.track;
        let s = '';
        try {
            s = (rowLayoutTFs[0] ? rowLayoutTFs[0].EvalWithMetadb(handle) : def) || '';
        } catch (e) { s = def || ''; }
        cached.layoutLines = [s];
        cached.layoutV = rowTFVersion;
        return;
    }
    
    const defs = rowLayout === ROW_LAYOUT.THREE
        ? [cached.track, cached.artist, cached.date]
        : [cached.track, cached.artist];
    const out = [];
    for (let i = 0; i < defs.length; i++) {
        let s = '';
        try {
            s = (rowLayoutTFs[i] ? rowLayoutTFs[i].EvalWithMetadb(handle) : defs[i]) || '';
        } catch (e) { s = defs[i] || ''; }
        out.push(s);
    }
    cached.layoutLines = out;
    cached.layoutV = rowTFVersion;
}

/**
 * Returns the text lines for a row item under the ACTIVE mode.
 * Single-Line returns null when no custom TF is set (legacy paint path),
 * otherwise returns the custom line.
 * @param {object} meta - metadataCache entry
 * @returns {string[]|null}
 */
function buildItemLines(meta) {
    if (!meta) return null;
    if (rowLayout === ROW_LAYOUT.TWO) {
        return (rowLayoutCustomActive && meta.layoutLines && meta.layoutLines.length >= 2)
            ? [meta.layoutLines[0], meta.layoutLines[1]]
            : [meta.track, meta.artist];
    }
    if (rowLayout === ROW_LAYOUT.THREE) {
        return (rowLayoutCustomActive && meta.layoutLines && meta.layoutLines.length >= 3)
            ? meta.layoutLines
            : [meta.track, meta.artist, meta.date];
    }
    if (rowLayoutCustomActive && meta.layoutLines && meta.layoutLines.length >= 1) {
        return [meta.layoutLines[0]];
    }
    return null;
}

/**
 * Find-mode matcher: any rendered line counts (v15.4); Single-Line items
 * (lines === null) fall back to the title exactly like v15.3.
 *
 * `filterLower` MUST already be lowercased by the caller: the previous version
 * called filter.toLowerCase() here, i.e. once per row per frame on the paint
 * thread, which is a fresh string allocation for every visible row every repaint.
 * @param {object} item - Row item
 * @param {string} filterLower - Pre-lowercased filter text
 * @returns {boolean} True when any rendered line matches
 */
function rowMatchesFind(item, filterLower) {
    const f = filterLower;
    if (item.title && item.title.toLowerCase().indexOf(f) !== -1) return true;
    if (item.lines) {
        for (let i = 0; i < item.lines.length; i++) {
            if (item.lines[i] && item.lines[i].toLowerCase().indexOf(f) !== -1) return true;
        }
    }
    return false;
}

/**
 * Resolves a line's paint color: 14.6 adaptive rows flip every line for
 * contrast first; otherwise the per-line #RRGGBB override (if configured) or
 * the theme default (txt / txtDim / dimmed txtDim).
 * @param {number} i - Line index (0-based)
 * @param {number} baseColor - Line-0 color (playing/selection adaptive chain)
 * @param {boolean} baseAdaptive - True when baseColor came from a contrast flip
 * @returns {number} ARGB color
 */
function getRowLineColor(i, baseColor, baseAdaptive) {
    if (baseAdaptive) {
        if (i === 0) return baseColor;
        return setAlpha(baseColor, i === 1 ? 190 : 160);
    }
    const ov = rowLineColors[i];
    if (ov) return ov;
    if (i === 0) return baseColor;
    return i === 1 ? colors.txtDim : setAlpha(colors.txtDim, 180);
}

/**
 * Captures the first visible track row + its screen offset so a rowH change
 * can keep the same music at the same place (spec 6.4 scroll anchoring).
 * Falls back to the first visible group header (collapsed lists have no
 * visible track rows), keyed by title + row for a stable match.
 * @returns {{trackIdx?: number, headerKey?: string, row?: number, screenOffset: number}|null}
 */
function captureScrollAnchor() {
    if (gridMode || rowItems.length === 0) return null;
    const start = findFirstVisibleRow(scrollOffset);
    const limit = scrollOffset + rowH * 4;
    let headerFallback = null;
    for (let i = start; i < rowItems.length && i < start + 8; i++) {
        const it = rowItems[i];
        if (it.type === 'track') {
            return { trackIdx: it.trackIdx, screenOffset: headerH + it.y - scrollOffset };
        }
        // Collapsed groups expose only their header: anchor on the first
        // visible one so a content refresh keeps the same GROUP in view
        // (v18.4 — previously the collapsed case captured nothing at all).
        if (headerFallback === null && it.type === 'header') {
            headerFallback = { headerKey: it.title, row: i,
                screenOffset: headerH + it.y - scrollOffset };
        }
        if (it.y > limit) break;
    }
    return headerFallback;
}

/**
 * Restores a captured anchor after the rowItems swap (rebuild completion).
 * No-op when the anchor track / header was filtered away.
 * @param {{trackIdx?: number, headerKey?: string, row?: number, screenOffset: number}|null} anchor
 */
function restoreScrollAnchor(anchor) {
    if (!anchor || gridMode) return;
    let y = null;
    if (anchor.headerKey !== undefined) {
        // Prefer the exact row it was captured from (two groups can share a
        // display key when the same group pattern reappears non-consecutively).
        const at = rowItems[anchor.row];
        if (at && at.type === 'header' && at.title === anchor.headerKey) {
            y = at.y;
        } else {
            for (let i = 0; i < rowItems.length; i++) {
                const it = rowItems[i];
                if (it.type === 'header' && it.title === anchor.headerKey) { y = it.y; break; }
            }
        }
    } else {
        for (let i = 0; i < rowItems.length; i++) {
            const it = rowItems[i];
            if (it.type === 'track' && it.trackIdx === anchor.trackIdx) { y = it.y; break; }
        }
    }
    if (y === null) return;
    const listH = wh - headerH - footerH;
    const want = headerH + y - anchor.screenOffset;
    scrollOffset = scrollTarget = Math.max(0,
        Math.min(Math.max(0, totalContentHeight - listH), want));
}

/**
 * Snapshots the current view into an offscreen image for cross-fading.
 * Shared by the grid toggle and the Row Layout toggle (spec 6.2).
 */
function snapshotViewToFade() {
    gridFadeImg = null;
    try {
        const snap = gdi.CreateImage(Math.max(1, ww), Math.max(1, wh));
        const g = snap.GetGraphics();
        on_paint(g);
        g.ReleaseGraphics(g);
        gridFadeImg = snap;
    } catch (e) { gridFadeImg = null; }
}

/**
 * Cross-fades the snapshot taken by snapshotViewToFade() out over durMs.
 * @param {number} durMs - Fade duration in ms
 */
function runViewFade(durMs) {
    if (!gridFadeImg) { window.Repaint(); return; }
    if (gridFadeTimer) window.ClearInterval(gridFadeTimer);
    gridFadeT = 0;
    gridFadeTimer = window.SetInterval(() => {
        gridFadeT += TIMING.PHYSICS_INTERVAL / durMs;
        const p = Math.min(1, gridFadeT);
        window.Repaint();
        if (p >= 1) {
            window.ClearInterval(gridFadeTimer);
            gridFadeTimer = null;
            gridFadeImg = null;
            gridFadeT = 1;
        }
    }, TIMING.PHYSICS_INTERVAL);
    window.Repaint();
}

/**
 * Applies a header-height selection (v16.5) and re-lays out only what changed.
 *
 * Deliberately does NOT call updateLayout(): rowItems[].y and
 * totalContentHeight are content-relative and independent of headerH, so no row
 * rebuild is needed - and skipping it avoids recreating the ~10 list fonts for a
 * change that only affects the header. Only the two header fonts are rebuilt
 * (refreshHeaderFonts), which is what makes the band and its type stay in
 * proportion. on_size() is the only path that repositions the header buttons, so
 * it is the one call that is required after that.
 *
 * Also deliberately does NOT use captureScrollAnchor()/restoreScrollAnchor():
 * those exist for setRowLayout(), where rowH changes and rows actually move.
 * Here the rows stay stationary in content space and only the viewport grows,
 * so the track under the cursor stays under the cursor.
 *
 * @param {number} mode - 0 Full | 1 Compact | 2 Small | 3 Custom
 * @param {number|null} px - Custom height to store, or null to keep the stored one
 */
function setHeaderHeightMode(mode, px) {
    if (px !== null && px !== undefined) {
        headerHeightPx = Math.max(LAYOUT.HEADER_H_MIN,
            Math.min(LAYOUT.HEADER_H_MAX, parseInt(px) || LAYOUT.HEADER_H_SMALL));
    }
    headerHeightMode = mode;
    window.SetProperty(PROP.HEADER_HEIGHT_PX, headerHeightPx);
    window.SetProperty(PROP.HEADER_HEIGHT_MODE, headerHeightMode);

    applyHeaderHeight();
    refreshHeaderFonts(); // the header's own fonts track the new band
    on_size(ww, wh);
    clampScrollToViewport();
    pumpVisibleRowArt(); // warm the rows the taller viewport just exposed
    showStatusMessage('Header height: ' + headerH + 'px');
    window.Repaint();
}

/**
 * Switches the panel icon set (18.8): header buttons, rating stars and the
 * love/mood heart all follow it. A full updateLayout() rather than a repaint,
 * because the font objects, the star widths and the glyph strings are all
 * rebuilt there.
 * @param {number} mode - 0 Text Symbols | 1 Segoe Fluent Icons
 */
function setHeaderBtnIconFont(mode) {
    if (mode !== 0 && mode !== 1) return;
    if (headerBtnIconFont === mode) return;
    headerBtnIconFont = mode;
    iconSetFluent = mode === 1;
    window.SetProperty(PROP.HEADER_BTN_ICON_FONT, mode);
    updateLayout();
}

/**
 * Switches the track-list row layout (spec 6.2 orchestrator).
 * Never clears metadataCache / trackArtCache / requestedArt: the 250px art
 * source serves every display size and cached fields feed the default lines.
 * @param {number} mode - ROW_LAYOUT.SINGLE | TWO | THREE
 */
function setRowLayout(mode) {
    if (mode === rowLayout) return;
    layoutChangeAnchor = captureScrollAnchor(); // keep the anchor track on screen
    snapshotViewToFade();                       // snapshot BEFORE state mutates
    rowLayout = mode;
    window.SetProperty(PROP.VIEW_ROW_LAYOUT, mode);
    setProcessing({ mode: 'indeterminate', label: 'Building rows...' });
    rowTFVersion++; // lazy partial line re-eval on the next build pass
    updateLayout();  // fonts/boxes/rowH + batched rebuild + Repaint
    runViewFade(TIMING.VIEW_FADE_DUR);
}

/**
 * Sequential per-line editor for one enhanced mode (spec 5.3): TitleFormat,
 * font and color dialogs per line; cancel at ANY step aborts and keeps the
 * previous config. Saves to View.RowLayoutCustom.
 * @param {number} mode - ROW_LAYOUT.TWO or ROW_LAYOUT.THREE
 */
function editRowLayoutConfig(mode) {
    const key = mode === ROW_LAYOUT.THREE ? 'three' : (mode === ROW_LAYOUT.TWO ? 'two' : 'single');
    const modeName = mode === ROW_LAYOUT.THREE ? 'Three-Row' : (mode === ROW_LAYOUT.TWO ? 'Two-Row' : 'Single-Row');
    const n = mode === ROW_LAYOUT.THREE ? 3 : (mode === ROW_LAYOUT.TWO ? 2 : 1);
    const defTFs = defaultRowLayoutTFStrings(mode);
    const cfg = rowLayoutCustom[key];
    const next = [];
    for (let i = 0; i < n; i++) {
        const cur = cfg.lines[i] || { tf: '' };
        const tf = utils.InputBox(window.ID,
            `TitleFormat for Line ${i + 1} of ${n} (empty = default). Default: ${defTFs[i] || ''}`,
            `Row Layout Fields - ${modeName}`, cur.tf || '', false);
        if (tf === null) return; // cancel aborts the sequence
        const tfv = tf.trim();
        if (tfv !== '') {
            try { fb.TitleFormat(tfv); }
            catch (e) { showStatusMessage('Invalid TitleFormat - unchanged'); return; }
        }
        next.push({ tf: tfv, font: (cfg.lines[i] && cfg.lines[i].font) || null, color: (cfg.lines[i] && cfg.lines[i].color) || null });
    }
    cfg.lines = next;
    rowLayoutCustom[key] = cfg;
    window.SetProperty(PROP.VIEW_ROW_LAYOUT_CUSTOM,
        JSON.stringify({ v: 1, single: rowLayoutCustom.single, two: rowLayoutCustom.two, three: rowLayoutCustom.three }));
    if (mode === ROW_LAYOUT.SINGLE) {
        trackTFStr = next[0].tf || '%artist% - %title%';
        trackTF = fb.TitleFormat(trackTFStr);
        window.SetProperty(PROP.COLUMN_TRACK_FORMAT, trackTFStr);
        metadataCache.clear();
    }
    rowTFVersion++;
    if (mode === rowLayout) {
        updateLayout(); // recompile TFs + rowH + rebuild
        showStatusMessage(`${modeName} line formats updated`);
    } else {
        showStatusMessage(`Saved - applies when ${modeName} is active`);
        window.Repaint();
    }
}

/**
 * Restores both enhanced modes' line formats to built-in defaults.
 */
function resetRowLayoutConfig() {
    const confirm = utils.MessageBox(
        'Reset all row layout formats to defaults?', 'Row Layout', 4, 32, MessageBoxDefaultButton.Button1, "", window.ID);
    if (confirm !== 6) return;
    rowLayoutCustom = parseRowLayoutCustom('');
    window.SetProperty(PROP.VIEW_ROW_LAYOUT_CUSTOM, '');
    trackTFStr = '%artist% - %title%';
    trackTF = fb.TitleFormat(trackTFStr);
    window.SetProperty(PROP.COLUMN_TRACK_FORMAT, trackTFStr);
    rowTFVersion++;
    updateLayout();
    showStatusMessage('Row layout formats reset');
}

/**
 * Art-priority rank for the pump: playing > selected/focused > window order.
 * @param {object} it - Row item
 * @returns {number}
 */
function rankArt(it) {
    if (playingTrackHandle && it.handle.Compare(playingTrackHandle)) return 2;
    if (selectedIndices.has(it.trackIdx) || it.trackIdx === focusedIndex) return 1;
    return 0;
}

/**
 * Viewport-first album-art pump for list rows (spec 6.3): warms +/-2 row
 * heights around the viewport in ART_PUMP_BATCH chunks with a per-session
 * tried-set so art-less tracks cannot re-arm an infinite loop. Grid mode
 * keeps its own loadVisibleGridArt() pump.
 */
function pumpVisibleRowArt() {
    if (!g_artLoadEnabled || gridMode || rowItems.length === 0) return;
    if (artPumpTried === null) artPumpTried = new Set();
    const listH = wh - headerH - footerH;
    const top = Math.max(0, scrollOffset - rowH * 2);
    const bottom = scrollOffset + listH + rowH * 2;
    const start = findFirstVisibleRow(top);
    const candidates = [];
    for (let i = start; i < rowItems.length; i++) {
        const it = rowItems[i];
        if (it.y > bottom) break;
        if (it.type !== 'track' || !it.handle) continue;
        const artKey = itemArtKey(it);
        if (trackArtCache.has(artKey) || requestedArt.has(artKey)) continue;
        if (artPumpTried.has(artKey)) continue;
        candidates.push(it);
    }
    if (candidates.length === 0) {
        if (artPumpTimer) { window.ClearTimeout(artPumpTimer); artPumpTimer = null; }
        if (g_processing.active && !isUpdating && requestedArt.size === 0) clearProcessing();
        return;
    }
    candidates.sort((a, b) => rankArt(b) - rankArt(a)); // stable: window order kept
    for (let i = 0; i < candidates.length; i++) {
        if (i >= TIMING.ART_PUMP_BATCH) {
            artPumpTimer = window.SetTimeout(pumpVisibleRowArt, TIMING.ART_PUMP_DELAY);
            break;
        }
        const h = candidates[i].handle;
        artPumpTried.add(itemArtKey(candidates[i]));
        ensureTrackArt(h);
    }
}

/**
 * Raises the bottom processing bar (spec 6.5). Only explicit user actions
 * call this (layout toggle / format edits) - that IS the grace rule: filter
 * typing never flashes the bar.
 * @param {{mode?: string, label?: string}} p - Initial state
 */
function setProcessing(p) {
    g_processing.active = true;
    g_processing.mode = (p && p.mode) || 'indeterminate';
    g_processing.label = (p && p.label) || '';
    g_processing.done = (p && p.done) || 0;
    g_processing.total = (p && p.total) || 0;
    g_processing.t0 = Date.now();
    ensureBarTimer();
    repaintProcessingStrip();
}

/**
 * Updates determinate progress and repaints only the bottom strip.
 * @param {number} done - Completed units
 * @param {number} total - Total units
 */
function tickProcessing(done, total) {
    if (!g_processing.active) return;
    g_processing.done = done;
    g_processing.total = total;
    g_processing.mode = 'determinate';
    repaintProcessingStrip();
}

/**
 * Hides the bar and stops its timer (also called from on_script_unload).
 */
function clearProcessing() {
    if (barTimer) { window.ClearInterval(barTimer); barTimer = null; }
    if (!g_processing.active) return;
    g_processing.active = false;
    g_processing.done = 0;
    g_processing.total = 0;
    repaintProcessingStrip();
}

/**
 * Ensures the 90ms bar tick runs while processing is active. The tick
 * animates the indeterminate segment and enforces PROCESSING_MAX_LIFE so a
 * missed clear can never leave a stuck bar (spec 6.5 timer hygiene).
 */
function ensureBarTimer() {
    if (barTimer) return;
    barTimer = window.SetInterval(() => {
        if (!g_processing.active || Date.now() - g_processing.t0 > TIMING.PROCESSING_MAX_LIFE) {
            clearProcessing();
            return;
        }
        if (g_processing.mode === 'indeterminate') {
            barPhase += TIMING.BAR_STEP_PX;
            repaintProcessingStrip();
        }
    }, TIMING.BAR_TICK);
}

/**
 * Repaints only the bottom processing-bar strip (RepaintRect, spec 6.5).
 */
function repaintProcessingStrip() {
    window.RepaintRect(0, wh - footerH - LAYOUT.PROC_BAR_H - 1, ww, LAYOUT.PROC_BAR_H + 1);
}

/**
 * Draws the bottom processing bar: determinate fill when totals are known,
 * otherwise a sweeping 96px indeterminate segment over a dim track.
 * Called from on_paint right before drawStatusOverlay().
 * @param {GdiGraphics} gr - Graphics context
 */
function drawProcessingBar(gr) {
    if (!g_processing.active) return;
    const barH = LAYOUT.PROC_BAR_H;
    const barY = wh - footerH - barH;
    gr.FillSolidRect(0, barY, ww, barH, setAlpha(colors.txtDim, 60));
    if (g_processing.mode === 'determinate' && g_processing.total > 0) {
        const frac = Math.max(0, Math.min(1, g_processing.done / g_processing.total));
        gr.FillSolidRect(0, barY, Math.max(2, Math.round(ww * frac)), barH, colors.accent);
    } else {
        const segW = LAYOUT.PROC_BAR_SEG;
                const segX = (barPhase % (ww + segW)) - segW;
        gr.FillSolidRect(segX, barY, segW, barH, colors.accent);
    }
}

// ========================
// MENU SYSTEM
// ========================

/**
 * Constructs the full right-click Settings menu.
 * @returns {GdiPopupMenu} The constructed menu
 */
function createSettingsMenu() {
    const m_main = window.CreatePopupMenu();

    // View Settings submenu
    const m_view = buildViewMenu();
    m_view.AppendTo(m_main, MF_STRING, "View Settings");

    // Grid View submenu
    const m_grid = buildGridMenu();
    m_grid.AppendTo(m_main, MF_STRING, "Grid View");

    // Grouping Settings submenu
    const m_group = buildGroupingMenu();
    m_group.AppendTo(m_main, MF_STRING, "Grouping Settings");

    // Columns & Formatting submenu
    const m_cols = buildColumnsMenu();
    m_cols.AppendTo(m_main, MF_STRING, "Columns & Formatting");

    m_main.AppendMenuSeparator();

    // Playlist Actions submenu
    const m_actions = buildActionsMenu();
    m_actions.AppendTo(m_main, MF_STRING, "Playlist Actions");
    
    m_main.AppendMenuSeparator();

    // Sort by / Group by submenus (moved to top level for direct access)
    const presets = getSortGroupPresets();
    const hasUserPresets = userSortGroupPresets.length > 0;

    const m_sort = window.CreatePopupMenu();
    for (let i = 0; i < presets.length; i++) {
        m_sort.AppendMenuItem(MF_STRING, MENU.SORT_PRESET_BASE + i, presets[i].name);
    }
    m_sort.AppendMenuSeparator();
    m_sort.AppendMenuItem(MF_STRING, MENU.SORT_CUSTOM, "Custom Title Format...");
    m_sort.AppendMenuSeparator();
    m_sort.AppendMenuItem(MF_STRING, MENU.PRESET_ADD, "Add Preset...");
    m_sort.AppendMenuItem(hasUserPresets ? MF_STRING : MF_GRAYED, MENU.PRESET_CLEAR, "Clear Custom Presets");
    m_sort.AppendMenuSeparator();
    m_sort.AppendMenuItem(groupingEnabled ? MF_STRING : MF_GRAYED, MENU.SORT_BY_GROUP, "Sort by Grouping Pattern");
    m_sort.AppendMenuItem(MF_STRING, MENU.SORT_RANDOM, "Randomize Tracks");
    m_sort.AppendTo(m_main, MF_STRING, "Sort by");

    const m_grp = window.CreatePopupMenu();
    for (let i = 0; i < presets.length; i++) {
        m_grp.AppendMenuItem(presets[i].groupFormat === groupingPattern ? MF_CHECKED : MF_STRING,
            MENU.GROUP_PRESET_BASE + i, presets[i].name);
    }
    m_grp.AppendMenuSeparator();
    m_grp.AppendMenuItem(MF_STRING, MENU.GROUP_PRESET_CUSTOM, "Custom Title Format...");
    m_grp.AppendMenuSeparator();
    m_grp.AppendMenuItem(MF_STRING, MENU.PRESET_ADD, "Add Preset...");
    m_grp.AppendMenuItem(hasUserPresets ? MF_STRING : MF_GRAYED, MENU.PRESET_CLEAR, "Clear Custom Presets");
    m_grp.AppendTo(m_main, MF_STRING, "Group by");

    const m_gen = window.CreatePopupMenu();
    m_gen.AppendMenuItem(MF_STRING, MENU.GENERATE_RATED, "Rated Tracks in Playlist");
    m_gen.AppendMenuItem(MF_STRING, MENU.GENERATE_TOP_TRACKS, "Top Tracks [Last.fm/Deezer] (Require Artist Profile)");
    m_gen.AppendTo(m_main, MF_STRING, "Generate Playlist");

    m_main.AppendMenuSeparator();
    
    // Colors submenu
    const m_colors = buildColorsMenu();
    m_colors.AppendTo(m_main, MF_STRING, "Colors");

    // Font submenu
    const m_font = buildFontMenu();
    m_font.AppendTo(m_main, MF_STRING, "Fonts");

    m_main.AppendMenuSeparator();

    // UI Settings submenu
    const m_behavior = buildUiSettingsMenu();
    m_behavior.AppendTo(m_main, MF_STRING, "UI Settings");

    const m_cache = buildCacheMenu();
    m_cache.AppendTo(m_main, MF_STRING, "Album art cache");

    m_main.AppendMenuSeparator();

    // Memory stats
    const stats = window.JsMemoryStats;
    const memUsage = (stats.MainThreadHeapUsage / 1024 / 1024).toFixed(2);
    m_main.AppendMenuItem(MF_GRAYED, 0, "Memory: " + memUsage + " MB");

    return m_main;
}

/**
 * Builds the View Settings submenu.
 * @returns {GdiPopupMenu}
 */
function buildViewMenu() {
    const m = window.CreatePopupMenu();
    const m_theme = window.CreatePopupMenu();
    m_theme.AppendMenuItem(MF_STRING, MENU.THEME_DARK, "Dark");
    m_theme.AppendMenuItem(MF_STRING, MENU.THEME_LIGHT, "Light");
    m_theme.AppendMenuItem(MF_STRING, MENU.THEME_SYSTEM, "System Sync");
    m_theme.CheckMenuRadioItem(MENU.THEME_DARK, MENU.THEME_SYSTEM, MENU.THEME_DARK + themeMode);
    m_theme.AppendTo(m, MF_STRING, "Theme");
    m.AppendMenuItem(compactMode ? MF_CHECKED : MF_STRING, MENU.COMPACT_MODE, "Compact Mode");
    m.AppendMenuSeparator();

    const m_spotify = window.CreatePopupMenu();
    m_spotify.AppendMenuItem(MF_STRING, MENU.SHOW_TRACK_ART_OFF, "Off");
    m_spotify.AppendMenuItem(MF_STRING, MENU.SHOW_TRACK_ART_1ROW, "1 Row (Title)");
    m_spotify.AppendMenuItem(MF_STRING, MENU.SHOW_TRACK_ART_2ROW, "2 Rows (Title / Artist)");
    m_spotify.AppendMenuItem(MF_STRING, MENU.SHOW_TRACK_ART_3ROW, "3 Rows (Title / Artist / Date)");
    const spotifyChecked = !showTrackArt ? MENU.SHOW_TRACK_ART_OFF
        : (rowLayout === ROW_LAYOUT.SINGLE ? MENU.SHOW_TRACK_ART_1ROW
        : (rowLayout === ROW_LAYOUT.TWO ? MENU.SHOW_TRACK_ART_2ROW
        : MENU.SHOW_TRACK_ART_3ROW));
    try {
        m_spotify.CheckMenuRadioItem(MENU.SHOW_TRACK_ART_OFF, MENU.SHOW_TRACK_ART_3ROW, spotifyChecked);
    } catch (e) {}
    m_spotify.AppendTo(m, MF_STRING, "Spotify View");

    m.AppendMenuSeparator();
    
    m.AppendMenuItem(flowMode ? MF_CHECKED : MF_STRING, MENU.FLOW_MODE, "Flow Mode (Art as Row Background)");
    if (flowMode) {
        m.AppendMenuItem(MF_STRING, MENU.FLOW_OPACITY, "Set Flow Mode Opacity (" + flowModeOpacity + ")...");
    }
    m.AppendMenuSeparator();
    
    const m_header = window.CreatePopupMenu();    
    m_header.AppendMenuItem(headerFooterAccent ? MF_CHECKED : MF_STRING, MENU.HEADER_FOOTER_ACCENT, "Header Accent Background");
    m_header.AppendMenuItem(headerFooterBlur ? MF_CHECKED : MF_STRING, MENU.HEADER_FOOTER_BLUR, "Header Blur Background");
    m_header.AppendMenuItem(headerFooterSolid ? MF_CHECKED : MF_STRING, MENU.HEADER_FOOTER_SOLID, "Header Solid Background");
    m_header.AppendMenuSeparator();
    m_header.AppendMenuItem(showHeaderTitle ? MF_CHECKED : MF_STRING, MENU.HEADER_TITLE, "Show Title");
    m_header.AppendMenuItem(showHeaderSearch ? MF_CHECKED : MF_STRING, MENU.HEADER_SEARCH, "Show Search Bar");
    m_header.AppendMenuSeparator();
    m_header.AppendMenuItem(MF_STRING, MENU.HEADER_SOLID, "Style: Solid");
    m_header.AppendMenuItem(MF_STRING, MENU.HEADER_GRADIENT, "Style: Gradient");
    m_header.AppendMenuItem(MF_STRING, MENU.HEADER_GLASS, "Style: Glass");
    m_header.CheckMenuRadioItem(MENU.HEADER_SOLID, MENU.HEADER_GLASS, MENU.HEADER_SOLID + headerStyle);
    m_header.AppendMenuSeparator();
    m_header.AppendMenuItem(MF_STRING, MENU.HEADER_HEIGHT_FULL,
        "Height: Full (" + LAYOUT.HEADER_H_FULL + "px)");
    m_header.AppendMenuItem(MF_STRING, MENU.HEADER_HEIGHT_COMPACT,
        "Height: Compact (" + LAYOUT.HEADER_H_COMPACT + "px)");
    m_header.AppendMenuItem(MF_STRING, MENU.HEADER_HEIGHT_SMALL,
        "Height: Small (" + LAYOUT.HEADER_H_SMALL + "px)");
    m_header.AppendMenuItem(MF_STRING, MENU.HEADER_HEIGHT_CUSTOM,
        "Height: Custom (" + headerHeightPx + "px)...");
    m_header.CheckMenuRadioItem(MENU.HEADER_HEIGHT_FULL, MENU.HEADER_HEIGHT_CUSTOM,
        MENU.HEADER_HEIGHT_FULL + headerHeightMode);
    m_header.AppendMenuSeparator();
    m_header.AppendTo(m, MF_STRING, "Header Style");

    m.AppendMenuSeparator();
    const m_rl = window.CreatePopupMenu();
    m_rl.AppendMenuItem(MF_STRING, MENU.ROW_LAYOUT_SINGLE, "Single-Line");
    m_rl.AppendMenuItem(MF_STRING, MENU.ROW_LAYOUT_TWO, "Two-Row (Title / Artist)");
    m_rl.AppendMenuItem(MF_STRING, MENU.ROW_LAYOUT_THREE, "Three-Row (Title / Artist / Date)");
    try {
        m_rl.CheckMenuRadioItem(MENU.ROW_LAYOUT_SINGLE, MENU.ROW_LAYOUT_THREE,
            MENU.ROW_LAYOUT_SINGLE + rowLayout);
    } catch (e) {}
    m_rl.AppendMenuSeparator();
    m_rl.AppendMenuItem(MF_STRING, MENU.ROW_LAYOUT_CUSTOM_SINGLE, "Track Title Format (Single Row)...");
    m_rl.AppendMenuItem(MF_STRING, MENU.ROW_LAYOUT_CUSTOM_TWO, "Customize Two-Row Lines...");
    m_rl.AppendMenuItem(MF_STRING, MENU.ROW_LAYOUT_CUSTOM_THREE, "Customize Three-Row Lines...");
    m_rl.AppendMenuItem(MF_STRING, MENU.ROW_LAYOUT_RESET, "Reset Row Layout Formats");
    m_rl.AppendTo(m, MF_STRING, "Row Layout");

    
    m.AppendMenuSeparator();    
    m.AppendMenuItem(showTopTracks ? MF_CHECKED : MF_STRING, MENU.SHOW_TOP_TRACKS,
        "Show Top Tracks Indicator (★)");
    if (showTopTracks) {
        m.AppendMenuItem(MF_STRING, MENU.REFRESH_TOP_TRACKS, "Refresh Top Tracks Index");
        m.AppendMenuItem(MF_STRING, MENU.REBUILD_TOP_TRACKS, "Rebuild Top Tracks Index");
    }

    m.AppendMenuItem(showArtistFlag ? MF_CHECKED : MF_STRING, MENU.SHOW_ARTIST_FLAG,
        "Show Artist Flag");
    
    if (showTrackArt) {
        const m_shape = window.CreatePopupMenu();
        m_shape.AppendMenuItem(MF_STRING, MENU.TRACK_ART_SHAPE_BASE + 0, "Square (Standard)");
        m_shape.AppendMenuItem(MF_STRING, MENU.TRACK_ART_SHAPE_BASE + 1, "Circular");
        m_shape.AppendMenuItem(MF_STRING, MENU.TRACK_ART_SHAPE_BASE + 2, "Rounded Rectangle");
        m_shape.CheckMenuRadioItem(MENU.TRACK_ART_SHAPE_BASE, MENU.TRACK_ART_SHAPE_BASE + 2,
            MENU.TRACK_ART_SHAPE_BASE + trackArtShape);
        m_shape.AppendTo(m, MF_STRING, "Track Art Shape");
    }
    m.AppendMenuSeparator();
    m.AppendMenuItem(showBlurredBg ? MF_CHECKED : MF_STRING, MENU.SHOW_BLURRED_BG, "Enable Blurred Background Art");
    if (showBlurredBg) {
        m.AppendMenuItem(MF_STRING, MENU.BG_BLUR_OPACITY, "   Set Background Blur Opacity...");
        const m_aid = window.CreatePopupMenu();
        const ids = ["Front", "Back", "Disc", "Icon", "Artist"];
        ids.forEach((n, i) => m_aid.AppendMenuItem(MF_STRING, MENU.BLUR_ART_ID_BASE + i, n));
        m_aid.CheckMenuRadioItem(MENU.BLUR_ART_ID_BASE, MENU.BLUR_ART_ID_BASE + 4,
            MENU.BLUR_ART_ID_BASE + blurArtId);
        m_aid.AppendTo(m, MF_STRING, "   Change Blur Source Image");
    }

    m.AppendMenuSeparator();

    // Selection style submenu
    const m_sel = window.CreatePopupMenu();
    m_sel.AppendMenuItem(MF_STRING, 5140, "Solid Fill");
    m_sel.AppendMenuItem(MF_STRING, 5141, "Rectangle Border (Merged)");
    m_sel.AppendMenuItem(MF_STRING, 5142, "Rounded Rectangle Fill");
    m_sel.AppendMenuItem(MF_STRING, 5143, "Rounded Rectangle Border (Merged)");
    m_sel.AppendMenuItem(MF_STRING, 5144, "Accent Bar (Continuous)");
    m_sel.AppendMenuItem(MF_STRING, 5145, "Rectangle Border (Per Row)");
    m_sel.AppendMenuItem(MF_STRING, 5146, "Rounded Border (Per Row)");
    try { m_sel.CheckMenuRadioItem(5140, 5146, 5140 + selectionStyle); } catch(e) {}
    m_sel.AppendTo(m, MF_STRING, "Selection Style");

    if (selectionStyle === 1 || selectionStyle === 3) {
        m.AppendMenuItem(selectionAccentBorder ? MF_CHECKED : MF_STRING, MENU.ACCENT_BORDER, "Selection Border: Accent Color");
    }

    // Playing track style submenu
    const m_play = window.CreatePopupMenu();
    m_play.AppendMenuItem(MF_STRING, 5180, "Default (Text Highlight)");
    m_play.AppendMenuItem(MF_STRING, 5181, "Album Art Accent Color");
    m_play.AppendMenuItem(MF_STRING, 5182, "Rounded Rectangle Fill");
    try { m_play.CheckMenuRadioItem(5180, 5182, 5180 + playingTrackStyle); } catch(e) {}
    m_play.AppendTo(m, MF_STRING, "Playing Track Style");

    m.AppendMenuSeparator();

    m.AppendMenuItem(showSpectrum ? MF_CHECKED : MF_STRING, MENU.SPECTRUM, "Show Spectrum Visualizer");
    m.AppendMenuItem(showPlayingProgress ? MF_CHECKED : MF_STRING, MENU.SHOW_PLAYING_PROGRESS,
        "Show Playing Progress Bar");
    const m_div = window.CreatePopupMenu();
    m_div.AppendMenuItem(showRowDividers ? MF_CHECKED : MF_STRING, MENU.SHOW_DIVIDERS, "Show Row Dividers");
    m_div.AppendMenuItem(showRowDividers ? MF_STRING : MF_GRAYED, MENU.DIVIDER_OPACITY,
        "Set Divider Opacity (" + rowDividerOpacity + ")...");
    m_div.AppendTo(m, MF_STRING, "Dividers");
    
    m.AppendMenuSeparator();
    
    m.AppendMenuItem(MF_STRING, MENU.HEADER_BTN_ICONS_TEXT, "Icons: Segoe UI");
    m.AppendMenuItem(MF_STRING, MENU.HEADER_BTN_ICONS_FLUENT, "Icons: Segoe Fluent Icons");
    m.CheckMenuRadioItem(MENU.HEADER_BTN_ICONS_TEXT, MENU.HEADER_BTN_ICONS_FLUENT,
        MENU.HEADER_BTN_ICONS_TEXT + headerBtnIconFont);
   
    return m;
}

/**
 * Builds the Grid View submenu (top level). Contains the Grid View toggle and,
 * when grid mode is active, all grid-card sub-settings (card size, borders,
 * accordion, track counts, hover zoom, text alignment and expanded-list blur).
 * The Grid Tile Background color picker lives here too, moved out of the Colors
 * menu for discoverability.
 * @returns {GdiPopupMenu}
 */
function buildGridMenu() {
    const m = window.CreatePopupMenu();
    m.AppendMenuItem(gridMode ? MF_CHECKED : MF_STRING, MENU.GRID_MODE, "Grid View (Album Art)");
    if (gridMode) {
        const m_tile = window.CreatePopupMenu();
        m_tile.AppendMenuItem(MF_STRING, MENU.GRID_TILE_SM, "Small (150 × 190)");
        m_tile.AppendMenuItem(MF_STRING, MENU.GRID_TILE_MD, "Medium (180 × 230)");
        m_tile.AppendMenuItem(MF_STRING, MENU.GRID_TILE_LG, "Large (220 × 280)");
        m_tile.AppendMenuItem(MF_STRING, MENU.GRID_TILE_XS, "X-Small (110 × 140)");
        m_tile.AppendMenuItem(MF_STRING, MENU.GRID_TILE_CUSTOM, "Custom Size...");
        let checkedId = 0;
        if (tileW === 150 && tileH === 190) checkedId = MENU.GRID_TILE_SM;
        else if (tileW === 180 && tileH === 230) checkedId = MENU.GRID_TILE_MD;
        else if (tileW === 220 && tileH === 280) checkedId = MENU.GRID_TILE_LG;
        else if (tileW === 110 && tileH === 140) checkedId = MENU.GRID_TILE_XS;
        try { m_tile.CheckMenuRadioItem(MENU.GRID_TILE_SM, MENU.GRID_TILE_XS, checkedId); } catch (e) {}
        m_tile.AppendTo(m, MF_STRING, "Grid Card Size");
        m.AppendMenuSeparator();

        m.AppendMenuItem(showGridTileBorderCollapsed ? MF_CHECKED : MF_STRING, MENU.GRID_TILE_BORDER_COLLAPSED,
            "Show Collapsed Tile Borders");
        m.AppendMenuItem(showGridTileBorderExpanded ? MF_CHECKED : MF_STRING, MENU.GRID_TILE_BORDER,
            "Show Expanded Card Borders");
        m.AppendMenuItem(gridBorderGray ? MF_CHECKED : MF_STRING, MENU.GRID_BORDER_GRAY,
            "Use Gray Expanded Card Border");
        m.AppendMenuSeparator();

        m.AppendMenuItem(gridAccordion ? MF_CHECKED : MF_STRING, MENU.GRID_ACCORDION,
            "Grid Mode : Accordion (one card expanded)");
        m.AppendMenuSeparator();

        m.AppendMenuItem(showGridStripCount ? MF_CHECKED : MF_STRING, MENU.GRID_HIDE_COUNT,
            "Show Track Count in Expanded Header");
        m.AppendMenuSeparator();

        m.AppendMenuItem(showGridTileCount ? MF_CHECKED : MF_STRING, MENU.GRID_TILE_COUNT,
            "Show Track Count on Tiles");
        m.AppendMenuSeparator();

        m.AppendMenuItem(gridHoverZoom ? MF_CHECKED : MF_STRING, MENU.GRID_HOVER_ZOOM,
            "Hover Zoom Grid Tiles");
        m.AppendMenuSeparator();

        const m_textAlign = window.CreatePopupMenu();
        m_textAlign.AppendMenuItem(MF_STRING, MENU.GRID_TILE_TEXT_ALIGN_LEFT, "Left");
        m_textAlign.AppendMenuItem(MF_STRING, MENU.GRID_TILE_TEXT_ALIGN_CENTER, "Center");
        m_textAlign.AppendMenuItem(MF_STRING, MENU.GRID_TILE_TEXT_ALIGN_RIGHT, "Right");
        m_textAlign.CheckMenuRadioItem(MENU.GRID_TILE_TEXT_ALIGN_LEFT, MENU.GRID_TILE_TEXT_ALIGN_RIGHT,
            MENU.GRID_TILE_TEXT_ALIGN_LEFT + gridTileTextAlign);
        m_textAlign.AppendTo(m, MF_STRING, "Grid Tile Text Alignment");
        m.AppendMenuSeparator();

        m.AppendMenuItem(gridExpandBlur ? MF_CHECKED : MF_STRING, MENU.GRID_EXPAND_BLUR,
            "Album Blur (Expanded List)");
        if (gridExpandBlur) {
            m.AppendMenuItem(MF_STRING, MENU.GRID_EXPAND_BLUR_OPACITY,
                "Set Expanded List Blur Opacity (" + gridExpandBlurOpacity + ")...");
            m.AppendMenuItem(MF_STRING, MENU.GRID_EXPAND_HEADER_OPACITY,
                "Set Expanded Header Opacity (" + gridExpandHeaderOpacity + ")...");
        }
    }
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, MENU.GRID_TILE_BG_SET, "Grid Tile Background...");
    return m;
}

/**
 * Builds the Grouping Settings submenu.
 * @returns {GdiPopupMenu}
 */
function buildGroupingMenu() {
    const m = window.CreatePopupMenu();
    m.AppendMenuItem(groupingEnabled ? MF_CHECKED : MF_STRING, MENU.TOGGLE_GROUPING, "Enable Grouping");
    m.AppendMenuItem(groupCompactHeader ? MF_CHECKED : MF_STRING, MENU.COMPACT_HEADER, "Compact Header Mode");
    if (groupCompactHeader) {
        m.AppendMenuItem(MF_STRING, MENU.COMPACT_FIELD, "   Set Custom Right Field...");
    }
    m.AppendMenuSeparator();

    // Layout
    const m_gl = window.CreatePopupMenu();
    m_gl.AppendMenuItem(MF_STRING, MENU.LAYOUT_2X2, "2x2 Grid (Artist/Album, Date/Duration)");
    m_gl.AppendMenuItem(MF_STRING, MENU.LAYOUT_3ROW, "3-Row List (Artist, Album, Genre)");
    m_gl.AppendMenuItem(MF_STRING, MENU.LAYOUT_3X2, "3x2 Grid (Detailed)");
    m_gl.AppendMenuItem(MF_STRING, MENU.LAYOUT_SINGLE, "Single Line (Artist - Album (Year))");
    m_gl.CheckMenuRadioItem(MENU.LAYOUT_2X2, MENU.LAYOUT_SINGLE,
        MENU.LAYOUT_2X2 + groupLayout);
    m_gl.AppendTo(m, MF_STRING, "Layout");

        // Per-layout header field formats (Artist / Title / Date / Total Duration).
    // The active layout is marked with a bullet so the user always knows which
    // layout header each entry edits; edit dialogs repeat the layout name.
    const m_hf = window.CreatePopupMenu();
    for (let l = 0; l < HEADER_LAYOUT_NAMES.length; l++) {
        const m_l = window.CreatePopupMenu();
        for (let f = 0; f < HEADER_FIELD_NAMES.length; f++) {
            const key = HEADER_FIELD_KEYS[f];
            const cur = groupHeaderFieldFormats[l][key];
            m_l.AppendMenuItem(MF_STRING, MENU.HEADER_FIELD_BASE + l * 8 + f,
                HEADER_FIELD_NAMES[f] + ": " + (cur ? cur : "(default)") + "...");
        }
        m_l.AppendMenuSeparator();
        m_l.AppendMenuItem(MF_STRING, MENU.HEADER_FIELD_BASE + l * 8 + 4,
            "Reset " + HEADER_LAYOUT_NAMES[l] + " to Defaults");
        m_l.AppendTo(m_hf, MF_STRING,
            (l === groupLayout ? "\u25CF " : "") + HEADER_LAYOUT_NAMES[l]);
    }
    m_hf.AppendTo(m, MF_STRING, "Layout Header Fields");

    // Art Shape
    const m_art = window.CreatePopupMenu();
    m_art.AppendMenuItem(MF_STRING, MENU.ART_SQUARE, "Square");
    m_art.AppendMenuItem(MF_STRING, MENU.ART_CIRCLE, "Circular");
    m_art.AppendMenuItem(MF_STRING, MENU.ART_ROUNDED, "Rounded Rectangle");
    m_art.CheckMenuRadioItem(MENU.ART_SQUARE, MENU.ART_ROUNDED,
        MENU.ART_SQUARE + groupArtShape);
    m_art.AppendTo(m, MF_STRING, "Art Shape");

    // Art Source
    const m_aid = window.CreatePopupMenu();
    const ids = ["Front", "Back", "Disc", "Icon", "Artist"];
    ids.forEach((n, i) => m_aid.AppendMenuItem(MF_STRING, MENU.GROUP_ART_SOURCE_BASE + i, n));
    m_aid.CheckMenuRadioItem(MENU.GROUP_ART_SOURCE_BASE, MENU.GROUP_ART_SOURCE_BASE + 4,
        MENU.GROUP_ART_SOURCE_BASE + groupArtId);
    m_aid.AppendTo(m, MF_STRING, "Group Art Source");
    m.AppendMenuSeparator();

    m.AppendMenuItem(MF_STRING, MENU.GROUPING_PATTERN, "Grouping Pattern (" + groupingPattern + ")...");
    m.AppendMenuItem(MF_STRING, MENU.HEADER_FORMAT, "Default Group Header Format...");

    m.AppendMenuItem(groupShowGenreTag ? MF_CHECKED : MF_STRING, MENU.SHOW_GENRE_TAG, "Show Genre as Tag (Compact Group Header)");
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, MENU.HEADER_HEIGHT, "Group Header Height (" + groupHeaderH + "px)...");
    m.AppendMenuItem(groupShowHeaderLine ? MF_CHECKED : MF_STRING, MENU.HEADER_BOTTOM_LINE, "Show Group Header Bottom Line");
    m.AppendMenuSeparator();

    // Padding
    const m_pad = window.CreatePopupMenu();
    m_pad.AppendMenuItem(MF_STRING, MENU.PADDING_ROW1, "Row 1 Vertical Padding (" + groupSubPaddingRow1 + "px)...");
    m_pad.AppendMenuItem(MF_STRING, MENU.PADDING_ROW2, "Row 2 Vertical Padding (" + groupSubPaddingRow2 + "px)...");
    m_pad.AppendTo(m, MF_STRING, "Sub-info Padding");

    m.AppendMenuItem(groupShowAlbumBlur ? MF_CHECKED : MF_STRING, MENU.ALBUM_BLUR, "Album Blur (Group Header & Tracks)");
    m.AppendMenuItem(groupFollowBackgroundBlur ? MF_CHECKED : MF_STRING, MENU.PANEL_FOLLOW_BLUR, "Panel Background follows Top Group");
    if (groupShowAlbumBlur) {
        m.AppendMenuItem(MF_STRING, MENU.HEADER_BLUR_OPACITY, "Set Group Header Blur Opacity (" + groupBlurOpacity + ")...");
        m.AppendMenuItem(MF_STRING, MENU.ROW_BLUR_OPACITY, "Set Track Row Blur Opacity (" + groupRowBlurOpacity + ")...");
    }
    m.AppendMenuSeparator();

    // Font case
    const m_case = window.CreatePopupMenu();
    m_case.AppendMenuItem(MF_STRING, MENU.CASE_NORMAL, "Normal Case");
    m_case.AppendMenuItem(MF_STRING, MENU.CASE_UPPER, "UPPER CASE");
    m_case.CheckMenuRadioItem(MENU.CASE_NORMAL, MENU.CASE_UPPER, MENU.CASE_NORMAL + groupHeaderCase);
    m_case.AppendTo(m, MF_STRING, "Font Case");

    m.AppendMenuItem(groupUseAccent ? MF_CHECKED : MF_STRING, MENU.USE_ACCENT, "Use Accent Color for Info Fields");
    m.AppendMenuItem(groupHeaderColorMode === 1 ? MF_CHECKED : MF_STRING, MENU.HEADER_COLOR_MODE, "Use Accent Color for Main Row");

    m.AppendMenuSeparator();


    return m;
}

/**
 * Builds the Columns & Formatting submenu.
 * @returns {GdiPopupMenu}
 */
function buildColumnsMenu() {
    const m = window.CreatePopupMenu();
    m.AppendMenuItem(showLoveColumn ? MF_CHECKED : MF_STRING, MENU.SHOW_LOVE, "Show Love/Mood Column");
    m.AppendMenuItem(MF_STRING, MENU.LOVE_FALLBACK_TAG, "Loved Fallback Tag...");
    m.AppendMenuItem(showRatingColumn ? MF_CHECKED : MF_STRING, MENU.SHOW_RATING, "Show Rating Column");
    m.AppendMenuItem(showTimeColumn ? MF_CHECKED : MF_STRING, MENU.SHOW_TIME, "Show Time Column");
    m.AppendMenuSeparator();
    m.AppendMenuItem(showCustomColumn ? MF_CHECKED : MF_STRING, MENU.SHOW_CUSTOM, "Show Custom Columns");
    // Custom column manager (add + per-column edit/remove).
    // NOTE: Items are kept at a single nesting level under "Custom Columns..."
    // because this SMP build's TrackPopupMenu does not reliably return the
    // command IDs of items nested deeper than two levels (the previous
    // per-column "Column N" submenu made Edit/Remove unreachable).
    const m_cc = window.CreatePopupMenu();
    m_cc.AppendMenuItem(MF_STRING, MENU.CUSTOM_COL_ADD, "Add Custom Column...");
    // Ready-made presets (same shape as stored columns) - kept flat because this
    // menu may not nest deeper than two levels (see note above).
    if (CUSTOM_COLUMN_PRESETS.length) {
        m_cc.AppendMenuSeparator();
        for (let i = 0; i < CUSTOM_COLUMN_PRESETS.length; i++) {
            const p = CUSTOM_COLUMN_PRESETS[i];
            m_cc.AppendMenuItem(MF_STRING, MENU.COLUMN_PRESET_BASE + i,
                `Add Preset: ${p.name} (${p.width}px)`);
        }
    }
    if (customColumns.length > 0) {
        m_cc.AppendMenuSeparator();
        for (let i = 0; i < customColumns.length; i++) {
            m_cc.AppendMenuItem(MF_STRING, MENU.CUSTOM_COL_EDIT_BASE + i,
                "Edit Column " + (i + 1) + "...");
            m_cc.AppendMenuItem(i > 0 ? MF_STRING : MF_GRAYED,
                MENU.CUSTOM_COL_MOVE_LEFT_BASE + i,
                "Move Column " + (i + 1) + " Left");
            m_cc.AppendMenuItem(i < customColumns.length - 1 ? MF_STRING : MF_GRAYED,
                MENU.CUSTOM_COL_MOVE_RIGHT_BASE + i,
                "Move Column " + (i + 1) + " Right");
            m_cc.AppendMenuItem(MF_STRING, MENU.CUSTOM_COL_REMOVE_BASE + i,
                "Remove Column " + (i + 1));
        }
    }
    m_cc.AppendTo(m, MF_STRING, "Custom Columns...");
    m.AppendMenuSeparator();

    const m_idx = window.CreatePopupMenu();
    m_idx.AppendMenuItem(MF_STRING, MENU.INDEX_SEQ, "Mode: Sequential Index");
    m_idx.AppendMenuItem(MF_STRING, MENU.INDEX_TRACKNUM, "Mode: Track Number Metadata");
    m_idx.CheckMenuRadioItem(MENU.INDEX_SEQ, MENU.INDEX_TRACKNUM,
        MENU.INDEX_SEQ + indexMode);
    m_idx.AppendTo(m, MF_STRING, "Index Column");


    m.AppendMenuItem(MF_STRING, MENU.INDEX_FORMAT, "Index Format...");

    const m_fmt = window.CreatePopupMenu();
    m_fmt.AppendMenuItem(MF_STRING, MENU.ARTIST_FORMAT, "Artist Format...");
    m_fmt.AppendMenuItem(MF_STRING, MENU.ALBUM_FORMAT, "Album Format...");
    m_fmt.AppendMenuItem(MF_STRING, MENU.DATE_FORMAT, "Date Format...");
    m_fmt.AppendMenuItem(MF_STRING, MENU.GENRE_FORMAT, "Genre Format...");
    m_fmt.AppendTo(m, MF_STRING, "Header Fields Format");

    return m;
}

/**
 * Builds the UI Settings submenu.
 * @returns {GdiPopupMenu}
 */
function buildUiSettingsMenu() {
    const m = window.CreatePopupMenu();
    m.AppendMenuItem(smoothScroll ? MF_CHECKED : MF_STRING, MENU.SMOOTH_SCROLL, "Smooth Momentum Scrolling");
    m.AppendMenuItem(cursorFollowsPlayback ? MF_CHECKED : MF_STRING, MENU.CURSOR_FOLLOWS, "Cursor Follows Playback");
    m.AppendMenuItem(scrollFollowsPlayback ? MF_CHECKED : MF_STRING, MENU.SCROLL_FOLLOWS, "Focus Follows Playback (no scroll)");
    m.AppendMenuItem(scrollToPlayingOnTrackChange ? MF_CHECKED : MF_STRING, MENU.SCROLL_TO_PLAYING, "Scroll View to Playing Track");
    m.AppendMenuItem(mirrorMode ? MF_CHECKED : MF_STRING, MENU.MIRROR_MODE, "Mirror foobar2000 Active Playlist");
    m.AppendMenuItem(MF_STRING, MENU.SWITCH_TO_INDEPENDENT, "Switch to Independent Playlist");
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, MENU.SEARCH_DELAY, "Incremental Search Indicator Stay Delay (" + incSearchDelay + "ms)...");
    m.AppendMenuSeparator();
    m.AppendMenuItem(smoothScroll ? MF_STRING : MF_GRAYED, MENU.FRICTION,
        "Momentum Friction (" + friction.toFixed(2) + ")...");
    m.AppendMenuItem(smoothScroll ? MF_STRING : MF_GRAYED, MENU.SNAP_SPEED,
        "Snap Speed (" + snapSpeed.toFixed(2) + ")...");
    m.AppendMenuItem(MF_STRING, MENU.AUTO_SCROLL_SPEED, "Auto-Scroll Speed (" + autoScrollSpeed + "x)...");
    m.AppendMenuSeparator();
    m.AppendMenuItem(hoverSelect ? MF_CHECKED : MF_STRING, MENU.HOVER_SELECT,
        "Hover Checkbox Selection (Index Column)");
    return m;
}

/**
 * Builds the Album art cache submenu (top level). Live batch-scan state is
 * reflected here: the start entries are grayed out while a scan runs, the
 * stop entry shows the current progress, and a grayed stats line reports
 * the running counters - so the menu itself is a functional indicator.
 * @returns {GdiPopupMenu}
 */
function buildCacheMenu() {
    const m = window.CreatePopupMenu();
    m.AppendMenuItem(startWithNoImage ? MF_CHECKED : MF_STRING, MENU.START_NO_IMAGE,"Start with no image");
    m.AppendMenuSeparator();
    m.AppendMenuItem(autoScanArt ? MF_CHECKED : MF_STRING, MENU.AUTO_SCAN_ART, "Auto-Scan Album Art on Playlist Load");
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, MENU.REFRESH_ART, "Refresh Album Art (Visible)");
    m.AppendMenuSeparator();
    m.AppendMenuItem(isBatchArtScanning ? MF_GRAYED : MF_STRING, MENU.BATCH_SCAN_ALL,
        "Batch Scan Album Art (Active Playlist)");
    m.AppendMenuItem(!isBatchArtScanning && selectedIndices.size > 0 ? MF_STRING : MF_GRAYED,
        MENU.BATCH_SCAN_SELECTED, `Batch Scan Album Art (Selected: ${selectedIndices.size})`);
    m.AppendMenuItem(isBatchArtScanning ? MF_STRING : MF_GRAYED, MENU.STOP_BATCH_SCAN,
        isBatchArtScanning
            ? `Stop Batch Scan (${batchArtScanCurrent}/${batchArtScanTotal})`
            : "Stop Batch Scan");
    if (isBatchArtScanning) {
        m.AppendMenuSeparator();
        m.AppendMenuItem(MF_GRAYED, 0,
            `Scanned ${batchArtScanCurrent}/${batchArtScanTotal} - ${batchArtScanFetched} fetched, ` +
            `${batchArtScanCached} cached, ${batchArtScanFailed} failed`);
    }
    
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, MENU.CLEAR_DISK_CACHE, "Clear Disk Thumbnail Cache");
    m.AppendMenuItem(MF_STRING, MENU.CLEAR_MEM_CACHE, "Clear Memory Caches");
    return m;
}

/**
 * Builds the Playlist Actions submenu.
 * @returns {GdiPopupMenu}
 */
function buildActionsMenu() {
    const m = window.CreatePopupMenu();
    m.AppendMenuItem(MF_STRING, MENU.UNDO, "Undo\tCtrl+Z");
    m.AppendMenuItem(MF_STRING, MENU.REDO, "Redo\tCtrl+Shift+Z");
    m.AppendMenuItem(playlist.Count > 0 ? MF_STRING : MF_GRAYED, MENU.RANDOMIZE, "Randomize Tracks");
    m.AppendMenuSeparator();
    m.AppendMenuItem(playlist.Count > 0 ? MF_STRING : MF_GRAYED, MENU.DUPLICATE_PLAYLIST, "Duplicate Current Playlist");
    m.AppendMenuItem(MF_STRING, MENU.SAVE_PLAYLIST, "Save current playlist to ...");
    m.AppendMenuItem(MF_STRING, MENU.RENAME_PLAYLIST, "Rename current playlist...");
    m.AppendMenuItem(MF_STRING, MENU.NEW_PLAYLIST, "Add new empty playlist...");
    m.AppendMenuItem(MF_STRING, MENU.CLEAR_VIEW, "Clear current independent view");
    m.AppendMenuItem(MF_STRING, MENU.DELETE_PLAYLIST, "Delete current playlist");
    m.AppendMenuSeparator();
    m.AppendMenuItem(selectedIndices.size > 0 ? MF_STRING : MF_GRAYED, MENU.REMOVE_SELECTED, "Remove selected tracks\tDel");
    m.AppendMenuItem(selectedIndices.size > 0 ? MF_STRING : MF_GRAYED, MENU.SCROLL_TO_SELECTED, "Scroll to selected track");
    m.AppendMenuSeparator();
    m.AppendMenuItem(selectedIndices.size > 0 ? MF_STRING : MF_GRAYED, MENU.COPY_SELECTED, "Copy selected tracks\tCtrl+C");
    m.AppendMenuItem(selectedIndices.size > 0 ? MF_STRING : MF_GRAYED, MENU.CUT_SELECTED, "Cut selected tracks\tCtrl+X");
    m.AppendMenuItem(clipboardHandles && clipboardHandles.Count > 0 ? MF_STRING : MF_GRAYED, MENU.PASTE_TRACKS, "Paste tracks\tCtrl+V");
    m.AppendMenuSeparator();
    m.AppendMenuItem(playlist.Count > 0 ? MF_STRING : MF_GRAYED, MENU.REMOVE_DUPLICATES, "Remove duplicate tracks");
    m.AppendMenuItem(playlist.Count > 0 ? MF_STRING : MF_GRAYED, MENU.REMOVE_DEAD, "Remove dead tracks (missing files)");
    m.AppendMenuSeparator();

    // Sort by / Group by preset submenus moved to the top menu; this menu keeps
    // only the playlist-level actions that remain under Playlist Actions.

    const m_move = window.CreatePopupMenu();
    m_move.AppendMenuItem(selectedIndices.size > 0 ? MF_STRING : MF_GRAYED, MENU.MOVE_TOP, "Move to Top\tCtrl+Shift+Home");
    m_move.AppendMenuItem(selectedIndices.size > 0 ? MF_STRING : MF_GRAYED, MENU.MOVE_BOTTOM, "Move to Bottom\tCtrl+Shift+End");
    m_move.AppendMenuItem(selectedIndices.size > 0 ? MF_STRING : MF_GRAYED, MENU.MOVE_UP, "Move Up\tCtrl+Shift+Up");
    m_move.AppendMenuItem(selectedIndices.size > 0 ? MF_STRING : MF_GRAYED, MENU.MOVE_DOWN, "Move Down\tCtrl+Shift+Down");
    m_move.AppendTo(m, MF_STRING, "Move Selected Tracks");

    m.AppendMenuItem(plman.PlaylistRecycler.Count > 0 ? MF_STRING : MF_GRAYED, MENU.RECOVER_DELETED, "Recover deleted playlists...");
    m.AppendMenuSeparator();

    // Sort Playlists by Name submenu
    const m_sort_pl = window.CreatePopupMenu();
    m_sort_pl.AppendMenuItem(MF_STRING, MENU.SORT_ASC, "Ascending (A\u2192Z)");
    m_sort_pl.AppendMenuItem(MF_STRING, MENU.SORT_DESC, "Descending (Z\u2192A)");
    m_sort_pl.AppendTo(m, MF_STRING, "Sort Playlists by Name");
    return m;
}

/**
 * Builds the Colors submenu.
 * @returns {GdiPopupMenu}
 */
function buildColorsMenu() {
    const m = window.CreatePopupMenu();
    m.AppendMenuItem(MF_STRING, MENU.COLOR_ACCENT_SET, "Accent Color...");
    m.AppendMenuItem(MF_STRING, MENU.COLOR_RATING_SET, "Rating Color...");
    m.AppendMenuItem(MF_STRING, MENU.COLOR_LOVE_SET, "Love Color...");
    m.AppendMenuItem(MF_STRING, MENU.COLOR_SUB_SET, "Group Sub-info Color...");
    m.AppendMenuItem(MF_STRING, MENU.COLOR_SELECTION_SET, "Selection Color...");
    m.AppendMenuItem(MF_STRING, MENU.COLOR_PLAYING_SET, "Playing Highlight Color...");
    m.AppendMenuItem(MF_STRING, MENU.COLOR_RESET, "Reset Colors to Theme Defaults");
    return m;
}

function buildFontMenu() {
    const m = window.CreatePopupMenu();
    const curMainStr = getFontString(PROP.FONT_MAIN, 'Segoe UI|14|0');
    const curIdxStr = getFontString(PROP.FONT_INDEX, 'Segoe UI|14|0');
    const curHeaderStr = getFontString(PROP.FONT_HEADER, 'Segoe UI|14|0');
    const curSmallStr = getFontString(PROP.FONT_SMALL, 'Segoe UI|12|0');
    m.AppendMenuItem(MF_STRING, 5400, "Main Font: " + curMainStr.split('|')[0] + " (" + curMainStr.split('|')[1] + "pt)...");
    m.AppendMenuItem(MF_STRING, 5401, "Index Font: " + curIdxStr.split('|')[0] + " (" + curIdxStr.split('|')[1] + "pt)...");
    m.AppendMenuItem(MF_STRING, 5402, "Header Font: " + curHeaderStr.split('|')[0] + " (" + curHeaderStr.split('|')[1] + "pt)...");
    m.AppendMenuItem(MF_STRING, 5403, "Sub-info Font: " + curSmallStr.split('|')[0] + " (" + curSmallStr.split('|')[1] + "pt)...");
    return m;
}

// ========================
// MENU DISPATCH
// ========================

/**
 * Dispatches menu actions using a dispatch map for readability and performance.
 * @param {number} ret - Menu return ID
 */
/** Menu actions blocked while the target playlist is locked (delete + track edits) */
const LOCKED_BLOCKED = {
    [MENU.SORT_BY_GROUP]: 'sort', [MENU.SORT_RANDOM]: 'sort', [MENU.SORT_CUSTOM]: 'sort',
    [MENU.MOVE_TOP]: 'reorder', [MENU.MOVE_BOTTOM]: 'reorder',
    [MENU.MOVE_UP]: 'reorder', [MENU.MOVE_DOWN]: 'reorder',
    [MENU.CLEAR_VIEW]: 'clear', [MENU.DELETE_PLAYLIST]: 'delete',
    [MENU.REMOVE_SELECTED]: 'remove tracks', [MENU.PASTE_TRACKS]: 'paste tracks',
    [MENU.REMOVE_DUPLICATES]: 'remove duplicates', [MENU.REMOVE_DEAD]: 'remove dead tracks'
};

/**
 * All presets for the Sort by / Group by menus: the built-in table plus the
 * user-added ones (one TitleFormat used for both sorting and grouping).
 * @returns {Array<{name:string,sortFormat:string,groupFormat:string}>}
 */
function getSortGroupPresets() {
    return SORT_GROUP_PRESETS.concat(userSortGroupPresets.map(
        p => ({ name: p.name, sortFormat: p.format, groupFormat: p.format })));
}

/**
 * Sorts the playlist with a Sort by preset.
 * @param {{name:string,sortFormat:string,groupFormat:string}} preset
 */
function applySortPreset(preset) {
    if (!preset) return;
    playlist.OrderByFormat(fb.TitleFormat(preset.sortFormat), 1);
    updateFilteredTracks();
    clearSelection();
    syncToFoobar(true);
    window.Repaint();
}

/**
 * Groups the playlist with a Group by preset: applies and enables its grouping
 * pattern, then sorts by it so groups stay contiguous. groupKey lives in the
 * metadata cache, so the caches must be cleared before the rebuild.
 * @param {{name:string,sortFormat:string,groupFormat:string}} preset
 */
function applyGroupPreset(preset) {
    if (!preset) return;
    groupingPattern = preset.groupFormat;
    window.SetProperty(PROP.GROUPING_PATTERN, groupingPattern);
    groupingTF = fb.TitleFormat(groupingPattern);
    groupingEnabled = true;
    window.SetProperty(PROP.GROUPING_ENABLED, true);
    updatePlaylistSetting('groupingEnabled', true);
    updatePlaylistSetting('groupingPattern', groupingPattern);
    metadataCache.clear();
    groupArtCache.clear();
    requestedArt.clear();
    playlist.OrderByFormat(fb.TitleFormat(preset.sortFormat || preset.groupFormat), 1);
    updateFilteredTracks();
    clearSelection();
    syncToFoobar(true);
    window.Repaint();
}

function handleMenuRet(ret) {
    if (LOCKED_BLOCKED[ret] && !ensurePlaylistUnlocked(selectedPlaylistGUID, LOCKED_BLOCKED[ret])) {
        return true; // blocked / no-op; do not fall through to Explorer execute
    }
    // Custom column per-column edit/remove (dynamic menu IDs)
    if (ret >= MENU.CUSTOM_COL_EDIT_BASE && ret < MENU.CUSTOM_COL_EDIT_BASE + customColumns.length) {
        editCustomColumn(ret - MENU.CUSTOM_COL_EDIT_BASE);
        return true;
    }
    if (ret >= MENU.CUSTOM_COL_REMOVE_BASE && ret < MENU.CUSTOM_COL_REMOVE_BASE + customColumns.length) {
        removeCustomColumn(ret - MENU.CUSTOM_COL_REMOVE_BASE);
        return true;
    }
    if (ret >= MENU.CUSTOM_COL_MOVE_LEFT_BASE && ret < MENU.CUSTOM_COL_MOVE_LEFT_BASE + customColumns.length) {
        moveCustomColumn(ret - MENU.CUSTOM_COL_MOVE_LEFT_BASE, -1);
        return true;
    }
    if (ret >= MENU.CUSTOM_COL_MOVE_RIGHT_BASE && ret < MENU.CUSTOM_COL_MOVE_RIGHT_BASE + customColumns.length) {
        moveCustomColumn(ret - MENU.CUSTOM_COL_MOVE_RIGHT_BASE, 1);
        return true;
    }
    // Sort by / Group by presets (dynamic menu IDs, one range per submenu)
    const presets = getSortGroupPresets();
    if (ret >= MENU.SORT_PRESET_BASE && ret < MENU.SORT_PRESET_BASE + presets.length) {
        if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'sort')) return true;
        applySortPreset(presets[ret - MENU.SORT_PRESET_BASE]);
        return true;
    }
    if (ret >= MENU.GROUP_PRESET_BASE && ret < MENU.GROUP_PRESET_BASE + presets.length) {
        if (!ensurePlaylistUnlocked(selectedPlaylistGUID, 'sort')) return true;
        applyGroupPreset(presets[ret - MENU.GROUP_PRESET_BASE]);
        return true;
    }
    // Custom column presets (dynamic menu IDs)
    if (ret >= MENU.COLUMN_PRESET_BASE && ret < MENU.COLUMN_PRESET_BASE + CUSTOM_COLUMN_PRESETS.length) {
        addCustomColumnPreset(CUSTOM_COLUMN_PRESETS[ret - MENU.COLUMN_PRESET_BASE]);
        return true;
    }
    if (ret >= MENU.HEADER_FIELD_BASE && ret < MENU.HEADER_FIELD_BASE + HEADER_LAYOUT_NAMES.length * 8) {
        editGroupHeaderField(ret - MENU.HEADER_FIELD_BASE);
        return true;
    }
    const action = menuActions[ret];
    if (action) {
        action();
        return true;
    }
    return false;
}

/**
 * Edits an existing custom track-list column via input dialogs.
 * @param {number} i - Column index
 */
function editCustomColumn(i) {
    const col = customColumns[i];
    if (!col) return;
    const fmt = utils.InputBox(window.ID, "Custom column format (TitleFormat):",
        "Edit Column " + (i + 1), col.format, false);
    if (fmt === null) return;
    const alignStr = utils.InputBox(window.ID, "Alignment (0 = Left, 1 = Center, 2 = Right):",
        "Edit Column " + (i + 1), String(col.align), false);
    if (alignStr === null) return;
    const align = Math.max(0, Math.min(2, parseInt(alignStr) || 0));
    const wStr = utils.InputBox(window.ID, "Column width in pixels (40-300):",
        "Edit Column " + (i + 1), String(col.width), false);
    if (wStr === null) return;
    const width = Math.max(40, Math.min(300, parseInt(wStr) || 100));
    const rdStr = utils.InputBox(window.ID, "Relative date? (1 = yes, 0 = no) — transforms a timestamp value into shorthand like 3m / 2y:",
        "Edit Column " + (i + 1), col.relativedate ? "1" : "0", false);
    if (rdStr === null) return;
    const relativedate = rdStr.trim() === "1";
    customColumns[i] = { format: fmt, align: align, width: width, relativedate: relativedate };
    syncCustomColTFs();
    window.SetProperty(PROP.COLUMN_CUSTOM_COLUMNS, JSON.stringify(customColumns));
    metadataCache.clear();
    rebuildRowItems();
    window.Repaint();
}

/**
 * Removes an existing custom track-list column by index.
 * @param {number} i - Column index
 */
function removeCustomColumn(i) {
    if (i < 0 || i >= customColumns.length) return;
    customColumns.splice(i, 1);
    syncCustomColTFs();
    window.SetProperty(PROP.COLUMN_CUSTOM_COLUMNS, JSON.stringify(customColumns));
    metadataCache.clear();
    rebuildRowItems();
    window.Repaint();
}

/**
 * Moves a custom track-list column one position left/right.
 * Reordering invalidates the metadata cache because each row's cached
 * customCols value array is ordered by column index.
 * @param {number} i - Column index to move
 * @param {number} dir - -1 to move left, 1 to move right
 */
function moveCustomColumn(i, dir) {
    const j = i + dir;
    if (i < 0 || i >= customColumns.length || j < 0 || j >= customColumns.length) return;
    const tmp = customColumns[i];
    customColumns[i] = customColumns[j];
    customColumns[j] = tmp;
    syncCustomColTFs();
    window.SetProperty(PROP.COLUMN_CUSTOM_COLUMNS, JSON.stringify(customColumns));
    metadataCache.clear();
    rebuildRowItems();
    window.Repaint();
}

/**
 * Appends a ready-made preset to the custom columns list.
 * @param {{format:string,align:number,width:number,relativedate:boolean}} preset
 */
function addCustomColumnPreset(preset) {
    customColumns.push({ format: preset.format, align: preset.align, width: preset.width, relativedate: preset.relativedate });
    syncCustomColTFs();
    window.SetProperty(PROP.COLUMN_CUSTOM_COLUMNS, JSON.stringify(customColumns));
    if (!showCustomColumn) { showCustomColumn = true; window.SetProperty(PROP.COLUMN_SHOW_CUSTOM, true); }
    metadataCache.clear();
    rebuildRowItems();
    window.Repaint();
}

/**
 * Edits a per-layout header field format (Artist / Title / Date / Total
 * Duration) or resets one layout's fields. The dialog title always includes
 * the layout name so it is clear which layout header is being modified.
 * ID layout: MENU.HEADER_FIELD_BASE + layout*8 + slot
 * (slots 0-3 = fields, 4 = reset).
 * @param {number} id - Offset from MENU.HEADER_FIELD_BASE
 */
function editGroupHeaderField(id) {
    const layout = Math.floor(id / 8);
    const slot = id % 8;
    if (layout < 0 || layout >= HEADER_LAYOUT_NAMES.length) return;
    const layoutName = HEADER_LAYOUT_NAMES[layout];

    if (slot === 4) {
        // Reset this layout's fields back to the built-in rendering.
        groupHeaderFieldFormats[layout] = makeDefaultHeaderFieldFormats();
        groupHeaderFieldTFs = buildGroupHeaderFieldTFs(groupHeaderFieldFormats);
        saveGroupHeaderFieldFormats();
        rebuildRowItems(); // re-applies the Total Duration pattern at build time
        window.Repaint();
        return;
    }

    const fieldKey = HEADER_FIELD_KEYS[slot];
    const fieldName = HEADER_FIELD_NAMES[slot];
    const dialogTitle = "Layout Header Fields \u2014 " + layoutName;
    const prompt = (fieldKey === 'duration')
        ? fieldName + " pattern for " + layoutName + ". Tokens: %h% %m% %s% %hm% %ms% %total%. Example: " +
            HEADER_FIELD_EXAMPLES[slot] + " (empty = default):"
        : fieldName + " TitleFormat for " + layoutName + ". Example: " +
            HEADER_FIELD_EXAMPLES[slot] + " (empty = default):";
    const val = utils.InputBox(window.ID, prompt, dialogTitle,
        groupHeaderFieldFormats[layout][fieldKey], false);
    if (val === null) return;

    groupHeaderFieldFormats[layout][fieldKey] = val.trim();
    groupHeaderFieldTFs = buildGroupHeaderFieldTFs(groupHeaderFieldFormats);
    saveGroupHeaderFieldFormats();
    rebuildRowItems(); // re-applies the Total Duration pattern at build time
    window.Repaint();
}

/**
 * Dispatch map for all menu actions.
 * Maps menu ID constants to handler functions.
 */
const menuActions = {
    // View settings
    // Theme mode: 0 = Dark | 1 = Light | 2 = System Sync
    [MENU.THEME_DARK]:   () => applyThemeMode(0),
    [MENU.THEME_LIGHT]:  () => applyThemeMode(1),
    [MENU.THEME_SYSTEM]: () => applyThemeMode(2),
    [MENU.CURSOR_FOLLOWS]: () => {
        cursorFollowsPlayback = !cursorFollowsPlayback;
        window.SetProperty(PROP.PLAYBACK_FOLLOW_CURSOR, cursorFollowsPlayback);
    },
    // Playlist actions: copy / cut / paste / remove
    [MENU.COPY_SELECTED]: copySelectedTracks,
    [MENU.CUT_SELECTED]: cutSelectedTracks,
    [MENU.PASTE_TRACKS]: pasteTracks,
    [MENU.REMOVE_SELECTED]: removeSelectedTracks,
    [MENU.REMOVE_DUPLICATES]: removeDuplicateTracks,
    [MENU.REMOVE_DEAD]: removeDeadTracks,
    [MENU.INDEX_FORMAT]: () => {
        const val = utils.InputBox(window.ID, "Enter Index Format (e.g. %list_index%.):",
            "Index Settings", indexTFStr, false);
        if (val !== null) {
            indexTFStr = val;
            window.SetProperty(PROP.COLUMN_INDEX_FORMAT, val);
            prepareIndexTF();
            metadataCache.clear();
            rebuildRowItems();
            window.Repaint();
        }
    },
    [MENU.TRACK_FORMAT]: () => {
        const val = utils.InputBox(window.ID, "Enter Title Format:", "Row Layout",
            trackTFStr, false);
        if (val !== null) {
            trackTFStr = val;
            window.SetProperty(PROP.COLUMN_TRACK_FORMAT, val);
            trackTF = fb.TitleFormat(val);
            if (!rowLayoutCustom.single) rowLayoutCustom.single = { lines: defaultRowLayoutLines(ROW_LAYOUT.SINGLE) };
            rowLayoutCustom.single.lines[0] = { tf: val, font: null, color: null };
            window.SetProperty(PROP.VIEW_ROW_LAYOUT_CUSTOM,
                JSON.stringify({ v: 1, single: rowLayoutCustom.single, two: rowLayoutCustom.two, three: rowLayoutCustom.three }));
            metadataCache.clear();
            rebuildRowItems();
        }
    },
    [MENU.TOGGLE_GROUPING]: () => {
        groupingEnabled = !groupingEnabled;
        window.SetProperty(PROP.GROUPING_ENABLED, groupingEnabled);
        updatePlaylistSetting('groupingEnabled', groupingEnabled);
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.GROUPING_PATTERN]: () => {
        const val = utils.InputBox(window.ID, "Enter Grouping Pattern (e.g. %album%):",
            "Grouping Settings", groupingPattern, false);
        if (val !== null) {
            groupingPattern = val;
            window.SetProperty(PROP.GROUPING_PATTERN, val);
            groupingTF = fb.TitleFormat(val);
            groupArtCache.clear();
            requestedArt.clear();
            metadataCache.clear();
            rebuildRowItems();
            window.Repaint();
        }
    },
    [MENU.HEADER_FORMAT]: () => {
        const val = utils.InputBox(window.ID, "Enter Header Format (e.g. %album%|%date%):",
            "Grouping Settings", groupHeaderFormat, false);
        if (val !== null) {
            groupHeaderFormat = val;
            window.SetProperty(PROP.GROUPING_HEADER_FORMAT, val);
            groupHeaderTF = fb.TitleFormat(val);
            metadataCache.clear();
            rebuildRowItems();
            window.Repaint();
        }
    },
    [MENU.SHOW_GENRE_TAG]: () => {
        groupShowGenreTag = !groupShowGenreTag;
        window.SetProperty(PROP.GROUPING_SHOW_GENRE, groupShowGenreTag);
        window.Repaint();
    },
    [MENU.COMPACT_HEADER]: () => {
        groupCompactHeader = !groupCompactHeader;
        window.SetProperty(PROP.GROUPING_COMPACT, groupCompactHeader);
        updateLayout();
    },
    [MENU.COMPACT_FIELD]: () => {
        const val = utils.InputBox(window.ID, "Enter TitleFormat for compact right field:",
            "Header Settings", groupCompactCustomField, false);
        if (val !== null) {
            groupCompactCustomField = val;
            window.SetProperty(PROP.GROUPING_COMPACT_FIELD, val);
            groupCompactCustomTF = fb.TitleFormat(val);
            metadataCache.clear();
            rebuildRowItems();
            window.Repaint();
        }
    },
    [MENU.HEADER_HEIGHT]: () => {
        const val = utils.InputBox(window.ID, "Enter Group Header Height (30-200):",
            "Grouping Settings", groupHeaderH, false);
        if (val !== null) {
            groupHeaderH = Math.max(30, Math.min(200, parseInt(val) || 60));
            window.SetProperty(PROP.GROUPING_HEADER_HEIGHT, groupHeaderH);
            rebuildRowItems();
            window.Repaint();
        }
    },
    [MENU.PADDING_ROW1]: () => {
        const val = utils.InputBox(window.ID, "Enter Row 1 Vertical Padding (-20 to 20):",
            "Grouping Settings", groupSubPaddingRow1, false);
        if (val !== null) {
            groupSubPaddingRow1 = Math.max(-20, Math.min(20, parseInt(val) || 0));
            window.SetProperty(PROP.GROUPING_PADDING_ROW1, groupSubPaddingRow1);
            window.Repaint();
        }
    },
    [MENU.PADDING_ROW2]: () => {
        const val = utils.InputBox(window.ID, "Enter Row 2 Vertical Padding (-20 to 20):",
            "Grouping Settings", groupSubPaddingRow2, false);
        if (val !== null) {
            groupSubPaddingRow2 = Math.max(-20, Math.min(20, parseInt(val) || 0));
            window.SetProperty(PROP.GROUPING_PADDING_ROW2, groupSubPaddingRow2);
            window.Repaint();
        }
    },
    [MENU.HEADER_BOTTOM_LINE]: () => {
        groupShowHeaderLine = !groupShowHeaderLine;
        window.SetProperty(PROP.GROUPING_HEADER_LINE, groupShowHeaderLine);
        window.Repaint();
    },
    [MENU.USE_ACCENT]: () => {
        groupUseAccent = !groupUseAccent;
        window.SetProperty(PROP.GROUPING_USE_ACCENT, groupUseAccent);
        window.Repaint();
    },
    [MENU.HEADER_COLOR_MODE]: () => {
        groupHeaderColorMode = groupHeaderColorMode === 0 ? 1 : 0;
        window.SetProperty(PROP.GROUPING_HEADER_COLOR_MODE, groupHeaderColorMode);
        window.Repaint();
    },
    [MENU.CASE_NORMAL]: () => {
        groupHeaderCase = 0;
        window.SetProperty(PROP.GROUPING_FONT_CASE, groupHeaderCase);
        window.Repaint();
    },
    [MENU.CASE_UPPER]: () => {
        groupHeaderCase = 1;
        window.SetProperty(PROP.GROUPING_FONT_CASE, groupHeaderCase);
        window.Repaint();
    },
    // Sort by Name Ascending
    [MENU.SORT_ASC]: () => {
        plman.SortPlaylistsByName(1);
        updateFilteredPlaylists();
        window.Repaint();
    },
    // Sort by Name Descending
    [MENU.SORT_DESC]: () => {
        plman.SortPlaylistsByName(-1);
        updateFilteredPlaylists();
        window.Repaint();
    },
    // Smooth Scroll toggle
    [MENU.SMOOTH_SCROLL]: () => {
        smoothScroll = !smoothScroll;
        window.SetProperty(PROP.SCROLL_SMOOTH, smoothScroll);
        if (!smoothScroll) {
            scrollVelocity = 0;
            scrollOffset = scrollTarget = Math.floor(scrollOffset);
            if (smoothScrollTimer) {
                window.ClearInterval(smoothScrollTimer);
                smoothScrollTimer = null;
            }
        }
        window.Repaint();
    },
    // Friction
    [MENU.FRICTION]: () => {
        const val = utils.InputBox(window.ID, "Enter Friction (0.1 - 0.99):",
            "Momentum Physics", friction, false);
        if (val !== null) {
            const n = parseFloat(val);
            if (!isNaN(n) && n >= 0.1 && n < 1) {
                friction = n;
                window.SetProperty(PROP.SCROLL_FRICTION, friction);
            }
        }
        window.Repaint();
    },
    // Snap Speed
    [MENU.SNAP_SPEED]: () => {
        const val = utils.InputBox(window.ID, "Enter Snap Speed (0.05 - 0.5):",
            "Momentum Physics", snapSpeed, false);
        if (val !== null) {
            const n = parseFloat(val);
            if (!isNaN(n) && n >= 0.05 && n <= 0.5) {
                snapSpeed = n;
                window.SetProperty(PROP.SCROLL_SNAP_SPEED, snapSpeed);
            }
        }
        window.Repaint();
    },
    // Mirror Mode toggle
    [MENU.MIRROR_MODE]: () => {
        mirrorMode = !mirrorMode;
        window.SetProperty(PROP.INTERNAL_MIRROR, mirrorMode);
        if (mirrorMode) {
            activePlaylistMode = true;
            window.SetProperty(PROP.INTERNAL_ACTIVE_PL_MODE, true);
            syncEnabled = true;
            window.SetProperty(PROP.INTERNAL_SYNC_ENABLED, true);
            loadPlaylistByIndex(plman.ActivePlaylist, true);
        } else {
            activePlaylistMode = false;
            window.SetProperty(PROP.INTERNAL_ACTIVE_PL_MODE, false);
            syncEnabled = false;
            window.SetProperty(PROP.INTERNAL_SYNC_ENABLED, false);
        }
        window.Repaint();
    },
    // Switch to Independent Playlist
    [MENU.SWITCH_TO_INDEPENDENT]: () => {
        const independentIdx = getOrCreateIndependentPlaylist();
        mirrorMode = false;
        window.SetProperty(PROP.INTERNAL_MIRROR, mirrorMode);
        activePlaylistMode = false;
        window.SetProperty(PROP.INTERNAL_ACTIVE_PL_MODE, false);
        syncEnabled = false;
        window.SetProperty(PROP.INTERNAL_SYNC_ENABLED, false);
        loadPlaylistByIndex(independentIdx, true);
        window.Repaint();
    },
    // Scroll follows playback
    [MENU.SCROLL_FOLLOWS]: () => {
        scrollFollowsPlayback = !scrollFollowsPlayback;
        window.SetProperty(PROP.INTERNAL_SCROLL_FOLLOWS, scrollFollowsPlayback);
    },
    // the single switch that lets a track change scroll the viewport.
    [MENU.SCROLL_TO_PLAYING]: () => {
        scrollToPlayingOnTrackChange = !scrollToPlayingOnTrackChange;
        window.SetProperty(PROP.SCROLL_TO_PLAYING, scrollToPlayingOnTrackChange);
    },
    // Auto-scan art
    [MENU.AUTO_SCAN_ART]: () => {
        autoScanArt = !autoScanArt;
        window.SetProperty(PROP.ART_AUTO_SCAN, autoScanArt);
    // Auto-scan warms the disk cache, but queueing the entire playlist (thousands
    // of async fetches) at startup saturates foobar's art pipeline and repaints
    // the window per item. Only auto-run for reasonably sized playlists; rely on
    // the lazy visible-window loader for very large ones.
    if (autoScanArt && playlist.Count <= 2000) startBatchArtScan(playlist);
    },
    // Auto-scroll speed
    [MENU.AUTO_SCROLL_SPEED]: () => {
        const val = utils.InputBox(window.ID, "Enter Auto-Scroll Speed (1-10):",
            "Scroll Settings", autoScrollSpeed, false);
        if (val !== null) {
            const n = parseInt(val);
            if (!isNaN(n) && n >= 1 && n <= 10) {
                autoScrollSpeed = n;
                window.SetProperty(PROP.SCROLL_AUTO_SPEED, autoScrollSpeed);
            }
        }
        window.Repaint();
    },

    // Randomize
    [MENU.RANDOMIZE]: () => {
        playlist.OrderByFormat(fb.TitleFormat('$rand()'), 1);
        scrollOffset = scrollTarget = 0;
        updateFilteredTracks();
        clearSelection();
        syncToFoobar(true);
    },
    // Undo
    [MENU.UNDO]: () => undo(),
    // Redo (handled via handleButtonClick)
    [MENU.REDO]: () => redo(),

    // Color settings
    [MENU.COLOR_ACCENT_SET]: () => {
        const val = utils.ColourPicker(window.ID, colors.accent);
        colors.accent = val;
        window.SetProperty(PROP.COLOR_ACCENT, val);
        updateLayout();
    },
    [MENU.COLOR_RATING_SET]: () => {
        const val = utils.ColourPicker(window.ID, colors.rating);
        colors.rating = val;
        window.SetProperty(PROP.COLOR_RATING, val);
        updateLayout();
    },
    [MENU.COLOR_SELECTION_SET]: () => {
        const val = utils.ColourPicker(window.ID, colors.sel);
        colors.sel = val;
        window.SetProperty(PROP.COLOR_SELECTION, val);
        updateLayout();
    },
    [MENU.COLOR_PLAYING_SET]: () => {
        const val = utils.ColourPicker(window.ID, colors.playingHighlight);
        colors.playingHighlight = val;
        window.SetProperty(PROP.COLOR_PLAYING, val);
        window.Repaint();
    },
    [MENU.GRID_TILE_BG_SET]: () => {
        const val = utils.ColourPicker(window.ID, colors.gridTileBg);
        gridTileBg = val;
        window.SetProperty(PROP.VIEW_GRID_TILE_BG, val);
        window.Repaint();
    },
    [MENU.COLOR_LOVE_SET]: () => {
        const val = utils.ColourPicker(window.ID, colors.love);
        colors.love = val;
        window.SetProperty(PROP.COLOR_LOVE, val);
        updateLayout();
    },
    [MENU.COLOR_SUB_SET]: () => {
        const val = utils.ColourPicker(window.ID, colors.groupSub);
        colors.groupSub = val;
        window.SetProperty(PROP.COLOR_GROUP_SUB, val);
        updateLayout();
    },
    [MENU.COLOR_RESET]: () => {
        window.SetProperty(PROP.COLOR_ACCENT, null);
        window.SetProperty(PROP.COLOR_RATING, null);
        window.SetProperty(PROP.COLOR_GROUP_SUB, null);
        window.SetProperty(PROP.COLOR_SELECTION, null);
        window.SetProperty(PROP.COLOR_PLAYING, null);
        window.SetProperty(PROP.COLOR_LOVE, null);
        window.SetProperty(PROP.VIEW_GRID_TILE_BG, null);
        gridTileBg = -1;
        updateLayout();
    },

    // Move tracks
    [MENU.MOVE_TOP]: () => {
        if (selectedIndices.size > 0) moveSelectedTracks(0);
    },
    [MENU.MOVE_BOTTOM]: () => {
        if (selectedIndices.size > 0) moveSelectedTracks(playlist.Count);
    },
    [MENU.MOVE_UP]: () => {
        if (selectedIndices.size > 0) {
            const sorted = Array.from(selectedIndices).sort((a, b) => a - b);
            if (sorted[0] > 0) moveSelectedTracks(sorted[0] - 1);
        }
    },
    [MENU.MOVE_DOWN]: () => {
        if (selectedIndices.size > 0) {
            const sorted = Array.from(selectedIndices).sort((a, b) => a - b);
            const last = sorted[sorted.length - 1];
            if (last < playlist.Count - 1) moveSelectedTracks(last + 2);
        }
    },

    // View toggles
    [MENU.SHOW_BLURRED_BG]: () => {
        showBlurredBg = !showBlurredBg;
        window.SetProperty(PROP.VIEW_BLURRED_BG, showBlurredBg);
        updateBlurredBackground(fb.GetNowPlaying());
    },
    [MENU.HEADER_FOOTER_BLUR]: () => {
        headerFooterBlur = !headerFooterBlur;
        window.SetProperty(PROP.VIEW_HEADER_FOOTER_BLUR, headerFooterBlur);
        if (headerFooterBlur) updateBlurredBackground(fb.GetNowPlaying());
        window.Repaint();
    },
    [MENU.HEADER_FOOTER_SOLID]: () => {
        headerFooterSolid = !headerFooterSolid;
        window.SetProperty(PROP.VIEW_HEADER_FOOTER_SOLID, headerFooterSolid);
        window.Repaint();
    },
    [MENU.HEADER_FOOTER_ACCENT]: () => {
        headerFooterAccent = !headerFooterAccent;
        window.SetProperty(PROP.VIEW_HEADER_FOOTER_ACCENT, headerFooterAccent);
        if (headerFooterAccent) updateBlurredBackground(fb.GetNowPlaying());
        window.Repaint();
    },
    // Selection style radio group
    5140: () => { selectionStyle = 0; window.SetProperty(PROP.VIEW_SELECTION_STYLE, 0); window.Repaint(); },
    5141: () => { selectionStyle = 1; window.SetProperty(PROP.VIEW_SELECTION_STYLE, 1); window.Repaint(); },
    5142: () => { selectionStyle = 2; window.SetProperty(PROP.VIEW_SELECTION_STYLE, 2); window.Repaint(); },
    5143: () => { selectionStyle = 3; window.SetProperty(PROP.VIEW_SELECTION_STYLE, 3); window.Repaint(); },
    5144: () => { selectionStyle = 4; window.SetProperty(PROP.VIEW_SELECTION_STYLE, 4); window.Repaint(); },
    5145: () => { selectionStyle = 5; window.SetProperty(PROP.VIEW_SELECTION_STYLE, 5); window.Repaint(); },
    5146: () => { selectionStyle = 6; window.SetProperty(PROP.VIEW_SELECTION_STYLE, 6); window.Repaint(); },
    [MENU.ACCENT_BORDER]: () => {
        selectionAccentBorder = !selectionAccentBorder;
        window.SetProperty(PROP.VIEW_SELECTION_ACCENT_BORDER, selectionAccentBorder);
        window.Repaint();
    },
    // Playing track style radio group
    5180: () => { playingTrackStyle = 0; window.SetProperty(PROP.VIEW_PLAYING_STYLE, 0); window.Repaint(); },
    5181: () => { playingTrackStyle = 1; window.SetProperty(PROP.VIEW_PLAYING_STYLE, 1); updateBlurredBackground(fb.GetNowPlaying()); window.Repaint(); },
    5182: () => { playingTrackStyle = 2; window.SetProperty(PROP.VIEW_PLAYING_STYLE, 2); window.Repaint(); },
    // Font pickers
    5400: () => {
        try {
            const curFontObj = parseFontFromString(getFontString(PROP.FONT_MAIN, 'Segoe UI|14|0'), null);
            const f = utils.FontPicker(curFontObj, window.ID);
            if (f && f.Name && f.Size > 0) {
                const fontStr = f.Name + '|' + f.Size + '|' + f.Style;
                window.SetProperty(PROP.FONT_MAIN, fontStr);
                updateLayout();
            }
        } catch(e) { /* font picker failed */ }
    },
    5401: () => {
        try {
            const curFontObj = parseFontFromString(getFontString(PROP.FONT_INDEX, 'Segoe UI|14|0'), null);
            const f = utils.FontPicker(curFontObj, window.ID);
            if (f && f.Name && f.Size > 0) {
                const fontStr = f.Name + '|' + f.Size + '|' + f.Style;
                window.SetProperty(PROP.FONT_INDEX, fontStr);
                updateLayout();
            }
        } catch(e) { /* font picker failed */ }
    },
    5402: () => {
        try {
            const curFontObj = parseFontFromString(getFontString(PROP.FONT_HEADER, 'Segoe UI|14|0'), null);
            const f = utils.FontPicker(curFontObj, window.ID);
            if (f && f.Name && f.Size > 0) {
                const fontStr = f.Name + '|' + f.Size + '|' + f.Style;
                window.SetProperty(PROP.FONT_HEADER, fontStr);
                updateLayout();
            }
        } catch(e) { /* font picker failed */ }
    },
    5403: () => {
        try {
            const curFontObj = parseFontFromString(getFontString(PROP.FONT_SMALL, 'Segoe UI|12|0'), null);
            const f = utils.FontPicker(curFontObj, window.ID);
            if (f && f.Name && f.Size > 0) {
                const fontStr = f.Name + '|' + f.Size + '|' + f.Style;
                window.SetProperty(PROP.FONT_SMALL, fontStr);
                updateLayout();
            }
        } catch(e) { /* font picker failed */ }
    },
    [MENU.SPECTRUM]: () => {
        showSpectrum = !showSpectrum;
        window.SetProperty(PROP.VIEW_SHOW_SPECTRUM, showSpectrum);
        if (showSpectrum) {
            if (playingTrackHandle && !spectrumTimer && window.IsVisible && !fb.IsPaused) {
                spectrumTimer = window.SetInterval(on_timer, 50);
            }
        } else {
            if (spectrumTimer) {
                window.ClearInterval(spectrumTimer);
                spectrumTimer = null;
            }
            spectrumBars = [0, 0, 0, 0];
        }
        window.Repaint();
    },
    [MENU.SHOW_PLAYING_PROGRESS]: () => {
        showPlayingProgress = !showPlayingProgress;
        window.SetProperty(PROP.VIEW_SHOW_PLAYING_PROGRESS, showPlayingProgress);
        if (!showPlayingProgress) {
            if (playProgressTimer) {
                window.ClearInterval(playProgressTimer);
                playProgressTimer = null;
            }
            playProgressFrac = 0;
        } else if (playingTrackHandle && !playProgressTimer && window.IsVisible) {
            playProgressTimer = window.SetInterval(onPlayProgressTick, TIMING.PLAY_PROGRESS_TICK);
        }
        window.Repaint();
    },
    // Blur art ID
    580: () => { blurArtId = 0; window.SetProperty(PROP.VIEW_BLUR_ART_ID, 0); updateBlurredBackground(fb.GetNowPlaying()); window.Repaint(); },
    581: () => { blurArtId = 1; window.SetProperty(PROP.VIEW_BLUR_ART_ID, 1); updateBlurredBackground(fb.GetNowPlaying()); window.Repaint(); },
    582: () => { blurArtId = 2; window.SetProperty(PROP.VIEW_BLUR_ART_ID, 2); updateBlurredBackground(fb.GetNowPlaying()); window.Repaint(); },
    583: () => { blurArtId = 3; window.SetProperty(PROP.VIEW_BLUR_ART_ID, 3); updateBlurredBackground(fb.GetNowPlaying()); window.Repaint(); },
    584: () => { blurArtId = 4; window.SetProperty(PROP.VIEW_BLUR_ART_ID, 4); updateBlurredBackground(fb.GetNowPlaying()); window.Repaint(); },
    // Group art source
    590: () => { groupArtId = 0; window.SetProperty(PROP.GROUPING_ART_ID, 0); groupArtCache.clear(); requestedArt.clear(); groupArtMissing.clear(); clearGroupArtOnDisk(); rebuildRowItems(); window.Repaint(); },
    591: () => { groupArtId = 1; window.SetProperty(PROP.GROUPING_ART_ID, 1); groupArtCache.clear(); requestedArt.clear(); groupArtMissing.clear(); clearGroupArtOnDisk(); rebuildRowItems(); window.Repaint(); },
    592: () => { groupArtId = 2; window.SetProperty(PROP.GROUPING_ART_ID, 2); groupArtCache.clear(); requestedArt.clear(); groupArtMissing.clear(); clearGroupArtOnDisk(); rebuildRowItems(); window.Repaint(); },
    593: () => { groupArtId = 3; window.SetProperty(PROP.GROUPING_ART_ID, 3); groupArtCache.clear(); requestedArt.clear(); groupArtMissing.clear(); clearGroupArtOnDisk(); rebuildRowItems(); window.Repaint(); },
    594: () => { groupArtId = 4; window.SetProperty(PROP.GROUPING_ART_ID, 4); groupArtCache.clear(); requestedArt.clear(); groupArtMissing.clear(); clearGroupArtOnDisk(); rebuildRowItems(); window.Repaint(); },

    // Background blur opacity
    [MENU.BG_BLUR_OPACITY]: () => {
        const val = utils.InputBox(window.ID, "Enter Opacity (0-255):", "Background Settings",
            blurredBgOpacity, false);
        if (val !== null) {
            blurredBgOpacity = Math.max(0, Math.min(255, parseInt(val) || 60));
            window.SetProperty(PROP.VIEW_BLUR_OPACITY, blurredBgOpacity);
            window.Repaint();
        }
    },
    // Track art shape
    520: () => { trackArtShape = 0; window.SetProperty(PROP.COLUMN_TRACK_ART_SHAPE, 0); window.Repaint(); },
    521: () => { trackArtShape = 1; window.SetProperty(PROP.COLUMN_TRACK_ART_SHAPE, 1); window.Repaint(); },
    522: () => { trackArtShape = 2; window.SetProperty(PROP.COLUMN_TRACK_ART_SHAPE, 2); window.Repaint(); },
    // Group art shape
    460: () => { groupArtShape = 0; window.SetProperty(PROP.GROUPING_ART_SHAPE, 0); window.Repaint(); },
    461: () => { groupArtShape = 1; window.SetProperty(PROP.GROUPING_ART_SHAPE, 1); window.Repaint(); },
    462: () => { groupArtShape = 2; window.SetProperty(PROP.GROUPING_ART_SHAPE, 2); window.Repaint(); },
    // Group layout
    451: () => { groupLayout = 0; window.SetProperty(PROP.GROUPING_LAYOUT, 0); applyLayoutHeaderHeight(0); rebuildRowItems(); updateLayout(); },
    452: () => { groupLayout = 1; window.SetProperty(PROP.GROUPING_LAYOUT, 1); applyLayoutHeaderHeight(1); rebuildRowItems(); updateLayout(); },
    453: () => { groupLayout = 2; window.SetProperty(PROP.GROUPING_LAYOUT, 2); applyLayoutHeaderHeight(2); rebuildRowItems(); updateLayout(); },
    454: () => { groupLayout = 3; window.SetProperty(PROP.GROUPING_LAYOUT, 3); applyLayoutHeaderHeight(3); rebuildRowItems(); updateLayout(); },
    // Header field formats
    479: () => updateHeaderFieldFormat('Column.ArtistFormat', 'Artist Format', artistTFStr, (v) => { artistTFStr = v; artistTF = fb.TitleFormat(v); }),
    481: () => updateHeaderFieldFormat('Column.AlbumFormat', 'Album Format', albumTFStr, (v) => { albumTFStr = v; albumTF = fb.TitleFormat(v); }),
    482: () => updateHeaderFieldFormat('Column.DateFormat', 'Date Format', dateTFStr, (v) => { dateTFStr = v; dateTF = fb.TitleFormat(v); }),
    483: () => updateHeaderFieldFormat('Column.GenreFormat', 'Genre Format', genreTFStr, (v) => { genreTFStr = v; genreTF = fb.TitleFormat(v); }),
    // Columns
    [MENU.SHOW_RATING]: () => {
        showRatingColumn = !showRatingColumn;
        window.SetProperty(PROP.COLUMN_SHOW_RATING, showRatingColumn);
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.SHOW_TIME]: () => {
        showTimeColumn = !showTimeColumn;
        window.SetProperty(PROP.COLUMN_SHOW_TIME, showTimeColumn);
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.SHOW_CUSTOM]: () => {
        showCustomColumn = !showCustomColumn;
        window.SetProperty(PROP.COLUMN_SHOW_CUSTOM, showCustomColumn);
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.SHOW_LOVE]: () => {
        showLoveColumn = !showLoveColumn;
        window.SetProperty(PROP.COLUMN_SHOW_LOVE, showLoveColumn);
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.LOVE_FALLBACK_TAG]: () => {
        const val = utils.InputBox(window.ID,
            "Tag name holding the loved flag (empty falls back to %loved% only):",
            "Love/Mood", lovedTagStr, false);
        if (val === null) return;
        // Strip chars that would corrupt the $if2 titleformat expression.
        const clean = val.toUpperCase().replace(/[\s%$',\[\]{}()<>]/g, '');
        if (!clean) return;
        if (clean === lovedTagStr) return;
        lovedTagStr = clean;
        window.SetProperty(PROP.COLUMN_LOVE_FALLBACK_TAG, lovedTagStr);
        loveTF = fb.TitleFormat('$if(%mood%,1,$if2(%loved%,$if2(%' + lovedTagStr + '%,0)))');
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.CUSTOM_COL_ADD]: () => {
        const fmt = utils.InputBox(window.ID, "Custom column format (TitleFormat, e.g. %album%):",
            "Custom Column", "[%last_played%]", false);
        if (fmt === null) return;
        const alignStr = utils.InputBox(window.ID, "Alignment (0 = Left, 1 = Center, 2 = Right):",
            "Custom Column", "0", false);
        if (alignStr === null) return;
        const align = Math.max(0, Math.min(2, parseInt(alignStr) || 0));
        const wStr = utils.InputBox(window.ID, "Column width in pixels (40-300):",
            "Custom Column", "100", false);
        if (wStr === null) return;
        const width = Math.max(40, Math.min(300, parseInt(wStr) || 100));
        const rdStr = utils.InputBox(window.ID, "Relative date? (1 = yes, 0 = no) — transforms a timestamp value into shorthand like 3m / 2y:",
            "Custom Column", "0", false);
        if (rdStr === null) return;
        const relativedate = rdStr.trim() === "1";
        customColumns.push({ format: fmt, align: align, width: width, relativedate: relativedate });
        syncCustomColTFs();
        window.SetProperty(PROP.COLUMN_CUSTOM_COLUMNS, JSON.stringify(customColumns));
        if (!showCustomColumn) { showCustomColumn = true; window.SetProperty(PROP.COLUMN_SHOW_CUSTOM, true); }
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.FLOW_MODE]: () => {
        flowMode = !flowMode;
        window.SetProperty(PROP.VIEW_FLOW, flowMode);
        trackArtCache.clear();
        requestedArt.clear();
        window.Repaint();
    },
    [MENU.FLOW_OPACITY]: () => {
        const val = utils.InputBox(window.ID, "Enter Opacity (0-255):", "View Settings",
            flowModeOpacity, false);
        if (val !== null) {
            flowModeOpacity = Math.max(0, Math.min(255, parseInt(val) || 40));
            window.SetProperty(PROP.VIEW_FLOW_OPACITY, flowModeOpacity);
            window.Repaint();
        }
    },
    [MENU.COMPACT_MODE]: () => {
        compactMode = !compactMode;
        window.SetProperty(PROP.VIEW_COMPACT, compactMode);
        // Compact Mode also drives the header height (v16.5), so the two
        // settings can never look contradictory: ON selects Compact, OFF goes
        // back to Full. Set before updateLayout() so its applyHeaderHeight()
        // call picks it up; afterwards the user is free to pick Small / Custom.
        headerHeightMode = compactMode ? 1 : 0;
        window.SetProperty(PROP.HEADER_HEIGHT_MODE, headerHeightMode);
        updateLayout();
        clampScrollToViewport();
    },
    [MENU.GRID_MODE]: () => {
        toggleGridView();
    },
    [MENU.GRID_ACCORDION]: () => {
        gridAccordion = !gridAccordion;
        window.SetProperty(PROP.VIEW_GRID_ACCORDION, gridAccordion);
        window.Repaint();
    },
    [MENU.GRID_HIDE_COUNT]: () => {
        showGridStripCount = !showGridStripCount;
        window.SetProperty(PROP.VIEW_GRID_STRIP_COUNT, showGridStripCount);
        window.Repaint();
    },
    [MENU.GRID_TILE_COUNT]: () => {
        showGridTileCount = !showGridTileCount;
        window.SetProperty(PROP.VIEW_GRID_TILE_COUNT, showGridTileCount);
        window.Repaint();
    },
    [MENU.GRID_EXPAND_BLUR]: () => {
        gridExpandBlur = !gridExpandBlur;
        window.SetProperty(PROP.VIEW_GRID_EXPAND_BLUR, gridExpandBlur);
        window.Repaint();
    },
    [MENU.GRID_EXPAND_BLUR_OPACITY]: () => {
        const val = utils.InputBox(window.ID, "Enter Expanded List Blur Opacity (0-255):",
            "Grid View", gridExpandBlurOpacity, false);
        if (val !== null) {
            gridExpandBlurOpacity = Math.max(0, Math.min(255, parseInt(val) || 60));
            window.SetProperty(PROP.VIEW_GRID_EXPAND_BLUR_OPACITY, gridExpandBlurOpacity);
            window.Repaint();
        }
    },
    [MENU.GRID_EXPAND_HEADER_OPACITY]: () => {
        const val = utils.InputBox(window.ID, "Enter Expanded Header Opacity (0-255):",
            "Grid View", gridExpandHeaderOpacity, false);
        if (val !== null) {
            gridExpandHeaderOpacity = Math.max(0, Math.min(255, parseInt(val) || 200));
            window.SetProperty(PROP.VIEW_GRID_EXPAND_HEADER_OPACITY, gridExpandHeaderOpacity);
            window.Repaint();
        }
    },
    [MENU.HOVER_SELECT]: () => {
        hoverSelect = !hoverSelect;
        window.SetProperty(PROP.VIEW_HOVER_SELECT, hoverSelect);
        window.Repaint();
    },
    [MENU.SHOW_TOP_TRACKS]: () => {
        showTopTracks = !showTopTracks;
        window.SetProperty(PROP.VIEW_SHOW_TOP_TRACKS, showTopTracks);
        if (showTopTracks) {
            // Canonical keys are gated on showTopTracks, so entries cached while the
            // feature was OFF hold empty keys. Invalidate the metadata cache and rebuild
            // the rows so each track gets its keys re-resolved (and tile artist text kept
            // in sync) with the feature on, then build the index in the background. The
            // batched build bumps topTracksIndexVersion; paint then re-resolves each
            // cached boolean badge once (Set membership only, never regex).
            metadataCache.clear();
            rebuildRowItems();
            buildTopTracksIndex();
        } else {
            topTracksIndexGeneration++; // cancel any in-flight deferred load/batch
            topTracksIndex.clear();
            topTracksIndexReady = false;
            topTracksIndexBuilding = false;
            canonicalArtistKeyCache.clear();
            canonicalTitleKeyCache.clear();
            if (topTracksIndexTimer) window.ClearTimeout(topTracksIndexTimer);
            topTracksIndexTimer = null;
        }
        window.Repaint();
    },
    [MENU.SHOW_ARTIST_FLAG]: () => {
        showArtistFlag = !showArtistFlag;
        window.SetProperty(PROP.VIEW_SHOW_ARTIST_FLAG, showArtistFlag);
        window.Repaint();
    },
    [MENU.REFRESH_TOP_TRACKS]: () => refreshTopTracksAgg(),
    [MENU.REBUILD_TOP_TRACKS]: () => rebuildTopTracksIndex(),
    [MENU.GRID_TILE_SM]: () => setGridTileSize(150, 190),
    [MENU.GRID_TILE_MD]: () => setGridTileSize(180, 230),
    [MENU.GRID_TILE_LG]: () => setGridTileSize(220, 280),
    [MENU.GRID_TILE_XS]: () => setGridTileSize(110, 140),
    [MENU.GRID_TILE_CUSTOM]: () => {
        const w = utils.InputBox(window.ID, "Enter Grid Card Width (110-320):", "Grid Card Size", tileW, false);
        if (w === null) return;
        const h = utils.InputBox(window.ID, "Enter Grid Card Height (140-360):", "Grid Card Size", tileH, false);
        if (h === null) return;
        setGridTileSize(
            Math.max(110, Math.min(320, parseInt(w) || 180)),
            Math.max(140, Math.min(360, parseInt(h) || 230))
        );
    },
    [MENU.GRID_TILE_BORDER]: () => {
        showGridTileBorderExpanded = !showGridTileBorderExpanded;
        window.SetProperty(PROP.VIEW_GRID_TILE_BORDER, showGridTileBorderExpanded);
        window.Repaint();
    },
    [MENU.GRID_TILE_BORDER_COLLAPSED]: () => {
        showGridTileBorderCollapsed = !showGridTileBorderCollapsed;
        window.SetProperty(PROP.VIEW_GRID_TILE_BORDER_COLLAPSED, showGridTileBorderCollapsed);
    },
    [MENU.GRID_BORDER_GRAY]: () => {
        gridBorderGray = !gridBorderGray;
        window.SetProperty(PROP.VIEW_GRID_BORDER_GRAY, gridBorderGray);
        window.Repaint();
    },
    [MENU.GRID_HOVER_ZOOM]: () => {
        gridHoverZoom = !gridHoverZoom;
        window.SetProperty(PROP.VIEW_GRID_HOVER_ZOOM, gridHoverZoom);
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.GRID_TILE_TEXT_ALIGN_LEFT]: () => setGridTileTextAlign(0),
    [MENU.GRID_TILE_TEXT_ALIGN_CENTER]: () => setGridTileTextAlign(1),
    [MENU.GRID_TILE_TEXT_ALIGN_RIGHT]: () => setGridTileTextAlign(2),
    [MENU.SHOW_DIVIDERS]: () => {
        showRowDividers = !showRowDividers;
        window.SetProperty(PROP.VIEW_SHOW_ROW_DIVIDERS, showRowDividers);
        window.Repaint();
    },
    [MENU.DIVIDER_OPACITY]: () => {
        const val = utils.InputBox(window.ID, "Enter Row Divider Opacity (0-255):",
            "View Settings", rowDividerOpacity, false);
        if (val !== null) {
            rowDividerOpacity = Math.max(0, Math.min(255, parseInt(val) || 34));
            window.SetProperty(PROP.VIEW_DIVIDER_OPACITY, rowDividerOpacity);
            window.Repaint();
        }
    },
    // Row Layout (v15.4)
    [MENU.ROW_LAYOUT_SINGLE]: () => setRowLayout(ROW_LAYOUT.SINGLE),
    [MENU.ROW_LAYOUT_TWO]: () => setRowLayout(ROW_LAYOUT.TWO),
    [MENU.ROW_LAYOUT_THREE]: () => setRowLayout(ROW_LAYOUT.THREE),
    [MENU.ROW_LAYOUT_CUSTOM_SINGLE]: () => editRowLayoutConfig(ROW_LAYOUT.SINGLE),
    [MENU.ROW_LAYOUT_CUSTOM_TWO]: () => editRowLayoutConfig(ROW_LAYOUT.TWO),
    [MENU.ROW_LAYOUT_CUSTOM_THREE]: () => editRowLayoutConfig(ROW_LAYOUT.THREE),
    [MENU.ROW_LAYOUT_RESET]: () => resetRowLayoutConfig(),
    [MENU.SHOW_TRACK_ART_OFF]: () => {
        showTrackArt = false;
        window.SetProperty(PROP.COLUMN_SHOW_TRACK_ART, false);
        groupingEnabled = true;
        window.SetProperty(PROP.GROUPING_ENABLED, true);
        trackArtCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.SHOW_TRACK_ART_1ROW]: () => {
        showTrackArt = true;
        window.SetProperty(PROP.COLUMN_SHOW_TRACK_ART, true);
        groupingEnabled = false;
        window.SetProperty(PROP.GROUPING_ENABLED, false);
        showBlurredBg = true;
        window.SetProperty(PROP.VIEW_BLURRED_BG, true);
        updateBlurredBackground(fb.GetNowPlaying());
        leaveGridViewForSpotify();
        setRowLayout(ROW_LAYOUT.SINGLE);
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.SHOW_TRACK_ART_2ROW]: () => {
        showTrackArt = true;
        window.SetProperty(PROP.COLUMN_SHOW_TRACK_ART, true);
        groupingEnabled = false;
        window.SetProperty(PROP.GROUPING_ENABLED, false);
        showBlurredBg = true;
        window.SetProperty(PROP.VIEW_BLURRED_BG, true);
        updateBlurredBackground(fb.GetNowPlaying());
        leaveGridViewForSpotify();
        setRowLayout(ROW_LAYOUT.TWO);
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.SHOW_TRACK_ART_3ROW]: () => {
        showTrackArt = true;
        window.SetProperty(PROP.COLUMN_SHOW_TRACK_ART, true);
        groupingEnabled = false;
        window.SetProperty(PROP.GROUPING_ENABLED, false);
        showBlurredBg = true;
        window.SetProperty(PROP.VIEW_BLURRED_BG, true);
        updateBlurredBackground(fb.GetNowPlaying());
        leaveGridViewForSpotify();
        setRowLayout(ROW_LAYOUT.THREE);
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.SHOW_TRACK_ART]: () => {
        showTrackArt = !showTrackArt;
        window.SetProperty(PROP.COLUMN_SHOW_TRACK_ART, showTrackArt);
        trackArtCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    // Album blur
    [MENU.ALBUM_BLUR]: () => {
        groupShowAlbumBlur = !groupShowAlbumBlur;
        window.SetProperty(PROP.GROUPING_ALBUM_BLUR, groupShowAlbumBlur);
        groupArtBlurCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.HEADER_BLUR_OPACITY]: () => {
        const val = utils.InputBox(window.ID, "Enter Header Blur Opacity (0-255):",
            "Grouping Settings", groupBlurOpacity, false);
        if (val !== null) {
            groupBlurOpacity = Math.max(0, Math.min(255, parseInt(val) || 100));
            window.SetProperty(PROP.GROUPING_BLUR_OPACITY, groupBlurOpacity);
            window.Repaint();
        }
    },
    [MENU.ROW_BLUR_OPACITY]: () => {
        const val = utils.InputBox(window.ID, "Enter Track Row Blur Opacity (0-255):",
            "Grouping Settings", groupRowBlurOpacity, false);
        if (val !== null) {
            groupRowBlurOpacity = Math.max(0, Math.min(255, parseInt(val) || 40));
            window.SetProperty(PROP.GROUPING_ROW_BLUR_OPACITY, groupRowBlurOpacity);
            window.Repaint();
        }
    },
    [MENU.PANEL_FOLLOW_BLUR]: () => {
        groupFollowBackgroundBlur = !groupFollowBackgroundBlur;
        window.SetProperty(PROP.GROUPING_PANEL_FOLLOW_BLUR, groupFollowBackgroundBlur);
        if (groupFollowBackgroundBlur) currentBgGroup = "";
        window.Repaint();
    },
    // Index mode
    [MENU.INDEX_SEQ]: () => {
        indexMode = 0;
        window.SetProperty(PROP.COLUMN_INDEX_MODE, indexMode);
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    [MENU.INDEX_TRACKNUM]: () => {
        indexMode = 1;
        window.SetProperty(PROP.COLUMN_INDEX_MODE, indexMode);
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    },
    // Search delay
    [MENU.SEARCH_DELAY]: () => {
        const val = utils.InputBox(window.ID, "Enter Indicator Stay Delay (ms):",
            "Search Settings", incSearchDelay, false);
        if (val !== null) {
            incSearchDelay = Math.max(500, parseInt(val) || 2000);
            window.SetProperty(PROP.SEARCH_INDICATOR_DELAY, incSearchDelay);
            window.Repaint();
        }
    },
    // Header style
    [MENU.HEADER_SOLID]: () => {
        headerStyle = 0;
        window.SetProperty(PROP.HEADER_STYLE, 0);
        window.Repaint();
    },
    [MENU.HEADER_GRADIENT]: () => {
        headerStyle = 1;
        window.SetProperty(PROP.HEADER_STYLE, 1);
        const val = utils.InputBox(window.ID, "Enter Gradient Opacity (0-255):",
            "Header Settings", headerGradientOpacity, false);
        if (val !== null) {
            headerGradientOpacity = Math.max(0, Math.min(255, parseInt(val) || 40));
            window.SetProperty(PROP.HEADER_GRADIENT_OPACITY, headerGradientOpacity);
            window.Repaint();
        }
    },
    [MENU.HEADER_GLASS]: () => {
        headerStyle = 2;
        window.SetProperty(PROP.HEADER_STYLE, 2);
        window.Repaint();
    },
    [MENU.HEADER_TITLE]: () => {
        showHeaderTitle = !showHeaderTitle;
        window.SetProperty(PROP.HEADER_SHOW_TITLE, showHeaderTitle);
        window.Repaint();
    },
    [MENU.HEADER_SEARCH]: () => {
        showHeaderSearch = !showHeaderSearch;
        window.SetProperty(PROP.HEADER_SHOW_SEARCH, showHeaderSearch);
        window.Repaint();
    },
    // Header height. Not in LOCKED_BLOCKED: header geometry is not playlist
    // content, so it must stay reachable on a locked playlist.
    [MENU.HEADER_HEIGHT_FULL]: () => {
        setHeaderHeightMode(0, null);
    },
    [MENU.HEADER_HEIGHT_COMPACT]: () => {
        setHeaderHeightMode(1, null);
    },
    [MENU.HEADER_HEIGHT_SMALL]: () => {
        setHeaderHeightMode(2, null);
    },
    [MENU.HEADER_HEIGHT_CUSTOM]: () => {
        const val = utils.InputBox(window.ID,
            "Enter Header Height (" + LAYOUT.HEADER_H_MIN + "-" + LAYOUT.HEADER_H_MAX + "):",
            "Header Settings", headerHeightPx, false);
        if (val === null) return; // cancel: no state change, no repaint
        setHeaderHeightMode(3, val);
    },
    // Header button icon set (Header Style > Icons)
    [MENU.HEADER_BTN_ICONS_TEXT]: () => {
        setHeaderBtnIconFont(0);
    },
    [MENU.HEADER_BTN_ICONS_FLUENT]: () => {
        setHeaderBtnIconFont(1);
    },
    // Cache management
    [MENU.CLEAR_DISK_CACHE]: () => {
        const confirm = utils.MessageBox("Are you sure you want to clear the disk thumbnail cache?\nThis will delete all cached album art images.",
            "Clear Cache", 4, 32, MessageBoxDefaultButton.Button1, "", window.ID);
        if (confirm === 6) {
            // Clear all subdirectories (000-999)
            for (let i = 0; i < 1000; i++) {
                const subdir = i.toString().padStart(3, '0');
                const subdirPath = ART_CACHE_DIR + subdir;
                if (utils.IsDirectory(subdirPath)) {
                    const subFiles = utils.Glob(subdirPath + "\\*.jpg");
                    subFiles.forEach(f => utils.RemovePath(f));
                }
            }
            
            groupArtCache.clear();
            requestedArt.clear();
            trackArtMissing.clear();
            groupArtMissing.clear();
            // The disk files were just deleted, so drop the existence/memory
            // bookkeeping that would otherwise keep claiming art is on disk.
            artOnDisk.clear();
            saveArtOnDisk();
            artPathCache.clear();
            knownArtSubdirs.clear();
            showStatusMessage("Disk cache cleared");
            window.Repaint();
        }
    },
    [MENU.BATCH_SCAN_ALL]: () => {
        startBatchArtScan(plman.GetPlaylistItems(plman.ActivePlaylist));
    },
    [MENU.BATCH_SCAN_SELECTED]: () => {
        startBatchArtScan(getPanelSelectedItems());
    },
    [MENU.STOP_BATCH_SCAN]: () => {
        stopBatchArtScan("stopped");
    },
    [MENU.CLEAR_MEM_CACHE]: () => {
        trackArtCache.clear();
        groupArtCache.clear();
        groupArtBlurCache.clear();
        requestedArt.clear();
        trackArtMissing.clear();
        groupArtMissing.clear();
        artPathCache.clear();
        artOnDisk.clear();
        saveArtOnDisk();
        window.Repaint();
    },
    [MENU.REFRESH_ART]: () => {
        refreshVisibleArt();
    },
    // Start with no image: the v16.0 deferred art load, now a live toggle.
    [MENU.START_NO_IMAGE]: () => {
        startWithNoImage = !startWithNoImage;
        window.SetProperty(PROP.ART_START_NO_IMAGE, startWithNoImage);
        g_artLoadEnabled = !startWithNoImage;
        if (g_artLoadEnabled) {
            // Startup deferral is bypassed, so run the warm-up that
            // on_playback_new_track would have performed for us.
            if (playingTrackHandle) {
                updateBlurredBackground(playingTrackHandle);
                refreshPlayingAccent(playingTrackHandle);
            }
            // Art loading resumes, so the "no art" verdicts collected while it
            // was deferred must be dropped - the files may have gained a cover.
            trackArtMissing.clear();
            groupArtMissing.clear();
            // artPumpTried is never touched while the flag is off
            // (pumpVisibleRowArt returns on its first line), so it is still null
            // here - reset defensively so the viewport pump re-arms.
            artPumpTried = null;
            pumpVisibleRowArt();
            loadVisibleGridArt();
        } else {
            // Make the deferred state visible immediately. The DISK cache
            // (artOnDisk) is deliberately untouched, so re-loading is a local
            // read rather than a fresh fetch.
            trackArtCache.clear();
            groupArtCache.clear();
            groupArtBlurCache.clear();
            bgImg = null;
        }
        showStatusMessage(startWithNoImage
            ? "Album art deferred until playback"
            : "Album art loading enabled");
        window.Repaint();
    },
    // Sort by / Group by presets (dynamic ranges are dispatched in handleMenuRet)
    [MENU.GROUP_PRESET_CUSTOM]: () => {
        const val = utils.InputBox(window.ID, "Enter Group-by TitleFormat (e.g. %album artist%):",
            "Group by", groupingPattern, false);
        if (val) applyGroupPreset({ name: 'Custom', sortFormat: val, groupFormat: val });
    },
    [MENU.PRESET_ADD]: () => {
        const name = utils.InputBox(window.ID,
            "Preset name (shown in the Sort by and Group by menus):", "Add Preset", "", false);
        const presetName = name ? name.trim() : '';
        if (!presetName) return;
        const fmt = utils.InputBox(window.ID,
            "TitleFormat for this preset (used to sort and group by it, e.g. %genre%):",
            "Add Preset", "%album artist%", false);
        const presetFmt = fmt ? fmt.trim() : '';
        if (!presetFmt) return;
        if (userSortGroupPresets.length >= MAX_SORT_GROUP_PRESETS - SORT_GROUP_PRESETS.length) {
            showStatusMessage(`Preset limit reached (${MAX_SORT_GROUP_PRESETS})`);
            return;
        }
        userSortGroupPresets.push({ name: presetName, format: presetFmt });
        window.SetProperty(PROP.SORT_GROUP_PRESETS, JSON.stringify(userSortGroupPresets));
    },
    [MENU.PRESET_CLEAR]: () => {
        if (!userSortGroupPresets.length) return;
        userSortGroupPresets = [];
        window.SetProperty(PROP.SORT_GROUP_PRESETS, '[]');
    },
    // Sort patterns
    [MENU.SORT_BY_GROUP]: () => {
        playlist.OrderByFormat(groupingTF, 1);
        updateFilteredTracks();
        clearSelection();
        syncToFoobar(true);
        window.Repaint();
    },
    [MENU.SORT_RANDOM]: () => {
        playlist.OrderByFormat(fb.TitleFormat('$rand()'), 1);
        updateFilteredTracks();
        clearSelection();
        syncToFoobar(true);
        window.Repaint();
    },
    [MENU.SORT_CUSTOM]: () => {
        const val = utils.InputBox(window.ID, "Enter Sort Pattern:", "Playlist Sorting",
            "%album artist% | %date% | %album%", false);
        if (val) {
            playlist.OrderByFormat(fb.TitleFormat(val), 1);
            updateFilteredTracks();
            clearSelection();
            syncToFoobar(true);
            window.Repaint();
        }
    },
    // Playlist actions
    [MENU.SAVE_PLAYLIST]: () => handleSavePlaylist(),
    [MENU.GENERATE_RATED]: () => generateRatedPlaylist(),
    [MENU.GENERATE_TOP_TRACKS]: () => generateTopTracksPlaylist(),
    [MENU.RENAME_PLAYLIST]: () => {
        try {
            const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
            if (trackedIdx === -1) return;
            const newName = utils.InputBox(window.ID,
                "Enter a new name for the playlist:",
                "Rename Playlist",
                plman.GetPlaylistName(trackedIdx), true);
            if (newName) {
                plman.RenamePlaylist(trackedIdx, newName);
                selectedPlaylistName = newName;
                window.SetProperty(PROP.INTERNAL_LAST_NAME, newName);
                switcherTextCache.clear();
                window.Repaint();
            }
        } catch (e) { /* canceled */ }
    },
    [MENU.NEW_PLAYLIST]: () => {
        try {
            const name = utils.InputBox(window.ID,
                "Enter a name for the new playlist:",
                "New Playlist", "New Playlist", true);
            if (name) {
                const newIdx = plman.CreatePlaylist(plman.PlaylistCount, name);
                switcherTextCache.clear();
                loadPlaylistByIndex(newIdx);
                window.Repaint();
            }
        } catch (e) { /* canceled */ }
    },
    [MENU.DELETE_PLAYLIST]: () => {
        const trackedIdx = plman.FindByGUID(selectedPlaylistGUID);
        if (trackedIdx === -1 || plman.PlaylistCount <= 1) return;
        const confirm = utils.MessageBox(
            "Are you sure you want to delete the playlist '" +
            plman.GetPlaylistName(trackedIdx) + "'?",
            "Delete Playlist", MessageBoxButtons.YesNo, MessageBoxIcon.Question, MessageBoxDefaultButton.Button1, "", window.ID);
        if (confirm === 6) {
            plman.RemovePlaylistSwitch(trackedIdx);
            switcherTextCache.clear();
            window.Repaint();
        }
    },
    [MENU.CLEAR_VIEW]: () => {
        playlist.RemoveAll();
        clearSelection();
        updateFilteredTracks();
        scrollOffset = scrollTarget = 0;
        syncToFoobar();
        window.Repaint();
    },
    [MENU.REMOVE_SELECTED]: () => removeSelectedTracks(),
    [MENU.SCROLL_TO_SELECTED]: () => scrollToSelected(),
    [MENU.COPY_SELECTED]: () => copySelectedTracks(),
    [MENU.CUT_SELECTED]: () => cutSelectedTracks(),
    [MENU.PASTE_TRACKS]: () => pasteTracks(),
    [MENU.REMOVE_DUPLICATES]: () => removeDuplicateTracks(),
    [MENU.REMOVE_DEAD]: () => removeDeadTracks(),
    [MENU.DUPLICATE_PLAYLIST]: () => {
        try {
            const name = utils.InputBox(window.ID, 'Enter a name for the duplicated playlist:',
                'Duplicate Playlist', selectedPlaylistName + ' (Copy)', true);
            if (name) {
                let idx = plman.CreatePlaylist(plman.PlaylistCount, name);
                plman.InsertPlaylistItems(idx, 0, playlist);
                loadPlaylistByIndex(idx);
            }
        } catch (e) { /* canceled */ }
    },
};

/**
 * Helper for updating header field format strings.
 * @param {string} propKey - Property key
 * @param {string} label - Dialog label
 * @param {string} current - Current value
 * @param {function} setter - Callback to apply new value
 */
function updateHeaderFieldFormat(propKey, label, current, setter) {
    const val = utils.InputBox(window.ID, "Enter Title Format:", "Field Settings",
        current, false);
    if (val !== null) {
        window.SetProperty(propKey, val);
        setter(val);
        metadataCache.clear();
        rebuildRowItems();
        window.Repaint();
    }
}

// ========================
// SCRIPT UNLOAD
// ========================

/**
 * Cleanup handler for script unload. Frees timers and caches.
 */
function on_script_unload() {
    stopCursorTimer();
    stopSwitcherScrollTimer();
    stopMiddleScroll();
    stopBatchArtScan("stopped", true);
    flushArtOnDiskSave();

    if (smoothScrollTimer) window.ClearInterval(smoothScrollTimer);
    if (searchDebounceTimer) window.ClearTimeout(searchDebounceTimer);
    if (incSearchTimer) window.ClearTimeout(incSearchTimer);
    if (scrollInterval) window.ClearInterval(scrollInterval);
    if (metadataPruneTimer) window.ClearTimeout(metadataPruneTimer);
    if (statusMessageTimer) window.ClearTimeout(statusMessageTimer);
    if (dragLineTimer) window.ClearInterval(dragLineTimer);
    if (spectrumTimer) window.ClearInterval(spectrumTimer);
    if (playProgressTimer) window.ClearInterval(playProgressTimer);
    g_playingRowRect = null;
    g_playingTileRect = null;
    if (switcherAutoScrollTimer) window.ClearInterval(switcherAutoScrollTimer);
    if (selectionSyncTimer) window.ClearTimeout(selectionSyncTimer);
    if (gridFadeTimer) window.ClearInterval(gridFadeTimer);
    if (hoverZoomTimer) window.ClearInterval(hoverZoomTimer);
    if (artRepaintTimer) window.ClearTimeout(artRepaintTimer);
    if (batchArtScanTimer) window.ClearTimeout(batchArtScanTimer);
    clearProcessing();
    if (artPumpTimer) window.ClearTimeout(artPumpTimer);
    // Cancel pending post-write rating settle reads (14.4)
    g_ratingSettleTimers.forEach(timer => window.ClearTimeout(timer));
    g_ratingSettleTimers.clear();

    topTracksIndexGeneration++; // cancel any in-flight deferred load/batch
    topTracksIndex.clear();
    topTracksIndexReady = false;
    topTracksIndexBuilding = false;
    canonicalArtistKeyCache.clear();
    canonicalTitleKeyCache.clear();
    if (topTracksIndexTimer) window.ClearTimeout(topTracksIndexTimer);
    topTracksIndexTimer = null;
    // Tear down the index-parse Worker (JSplitter auto-terminates panel workers, but be explicit for
    // reloads) and drop any in-flight request resolvers.
    if (indexWorker) { try { indexWorker.terminate(); } catch (e) {} indexWorker = null; }
    pendingIndexRequests.clear();

    // Clear caches to free memory
    metadataCache.clear();
    flagCache.clear();
    requestedArt.clear();
    trackArtMissing.clear();
    groupArtMissing.clear();
    trackArtCache.clear();
    groupArtCache.clear();
    groupArtBlurCache.clear();
    expandedCardBlurCache.clear();
    shapedArtCache.clear();
    groupBlurMetrics.clear();
    switcherTextCache.clear();
    // Rasterised star/heart glyphs, same treatment as the art caches above.
    disposeGlyphCache();
    bgImg = null;
    gridFadeImg = null;
    try { loveToggleChannel.close(); } catch (e) {}
    if (themeAssetsChannel) { try { themeAssetsChannel.close(); } catch (e) {} themeAssetsChannel = null; }
    window.Tooltip.Deactivate();
}




