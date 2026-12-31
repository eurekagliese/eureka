'use strict';
window.DefineScript('Lyric Art and Chords', {author: 'eurekagliese', version: '8.8'});

/**
 * Lyric Art and Chords for foobar2000 (Spider Monkey Panel / JSplitter)
 * Features:
 * - Show lyrics. synced (LRC), unsynced, and multi-timestamp lyrics
 * - Fetches lyrics from LRCLIB, NetEase, and Kugou
 * - Fetches chords from Ultimate Guitar and local `.chordpro`/`.chordtab` files
 * - Show album art with rounded corners, drop shadows, and track text
 * - Loads lyrics from tags, local `.lrc`/`.txt` files, and online sources * 
 * - Provides `TRANSLATE`, `ROMAJI`, `SEARCH`, and `CHORDS` controls
 * - Automatically searches for lyrics when tracks change, with configurable skip-query rules
 * - Converts Japanese kana and common kanji to Hepburn romaji (Offline) using a bundled kanji table
 * - Supports real-time lyric translation through MyMemory and Google GTX, cached per track
 * - Supports displaying translation and romaji simultaneously in a dimmer sub-line
 * - Provides auto-scrolling lyrics with blurred album-art backgrounds
 * - Supports selecting and switching between available lyric sources
 * - Disables auto-scrolling for unsynced lyrics while paused and resumes it with playback
 * - Returns to the active lyric line after manual scrolling has been idle for approximately three seconds
 * - Displays source labels and search/save status indicators with automatic fading
 * - Opens lyrics in the default text editor
 * - Supports full ChordPro and ChordTab views with independent auto-scrolling and a `BACK` pill
 * - Supports batch chord downloads with a request cap, configurable delay, and skip-if-cached option
 * - Supports double-click artwork opening, middle-click play/pause, and optional wheel-track control
 * - Displays BPM, key, and source information
 * 
  * Changelog:
  * 8.8
  * - Change: theme assets are now installed from Artist Profile, and font pickers attach to the panel.
  * 8.7
  * - Change: theme assets installed from Artist Profile take effect immediately, including romaji lines and country flags.
  * 8.6
  * - Change: header format settings now accept real line breaks in a multi-line editor.
  * - Change: timers, scrolling animation and batch work now pause while the panel is hidden and resume when it is shown.
  * - Fix: the component version check no longer accepts non-numeric version strings.
  * 8.5
  * - Fix: local translation sidecar files are found again.
  * 8.4
  * - Network requests now use the JSplitter 4.4.8 HTTP API and cancel cleanly when the track changes or the panel unloads.
  * 8.3
  * - Fix: HTML entities in fetched Ultimate Guitar chords (e.g. &rsquo;) are decoded, and curly quotes become plain ' and ".
  * - Fix: chord and lyric files for tracks whose title contains a dot (e.g. "04. Boxing Day") keep the full name instead of being cut at the first dot.
  * 8.2
  * - Layout and tooltip sizes now scale with host DPI via `_scale()`; oversized padding reverted.
  * 8.1
  * - Layout sizes now scale with the host DPI via a shared `_scale()` helper.
  * 8.0
  * - Status messages now appear as a toast at the bottom of the panel instead of a top banner.
  * 7.9
  * - Translation source pills ([EN]/[JA]) now stay visible after resizing or switching sources.
  * - Remove All Lyrics now also deletes external .lrc/.txt files.
  * - Kugou lyrics fetch now uses plain HTTP, matching the song search endpoint.
  * - Removed a harmless duplicate lrcOffsetMs reset in track state.
  * 7.8
  * - Revamp: LRCLIB fetching now uses correct syncedLyrics field, fetches by ID when search results lack synced lyrics, and reports synced vs plain in status messages.
  * 7.7
  * - Fix: LRCLIB API response field is syncedLyrics (not syncLyrics), so synced lyrics were always missed and plain text used instead.
  * 7.6
  * - Fix: LRCLIB requests now send the required Lrclib-App-Id header so synced lyrics are returned instead of plain text.
  * 7.5
  * - Fix: re-entering the Chord view after switching lyric sources no longer shows an empty panel when chords were already loaded.
  * 7.4
  * - Change: in the Chord view, SEARCH CHORDS now sits directly above the CHORDS pill as well.
  * - Change: in the Album Art view, SEARCH CHORDS now sits directly above the CHORDS pill.
  * - Change: on the lyrics view, SEARCH LYRICS and SEARCH CHORDS now stack above the first source pill ([Tag]) instead of sitting inline with the sources.
  * 7.3
  * - Change: SEARCH CHORDS now sits in the bottom-left strip, directly above SEARCH LYRICS.
  * - Fix: the ALBUM ART / LYRICS toggle now switches in one click instead of needing a second click.
  * - Fix: "Toggle Auto-Scroll (Plain Text)" now shows a check mark when enabled.
  * 7.2
  * - Fix: Album Art view track text and the no-art placeholder now use the dark palette in Light theme instead of white-on-white.
  * 7.1
  * - Light theme no longer renders white-on-white text: body text and header switch to a dark palette, the active-line accent falls back to a dark accent, and System mode follows the host theme via window.IsDark instead of background luminance.
 * 7.0
 * - Change: album-art highlights now use brighter, higher-contrast colors for better readability.
 * 6.9
 * - Change: an outdated JSplitter is now reported with a dialog, instead of an in-panel notice.
 * 6.8
 * - Chore: the JSplitter check is silent on load again, and stale internal notes were trimmed.
 * 6.7
 * - Unsupported-JSplitter notice now probes for a required API rather than a version number, and always paints.
 * 6.6 
 * - Fix: resizing no longer rebuilds or repaints the entire lyric block unnecessarily.
 * - Fix: album-art caches are preserved during resizing, avoiding duplicate image builds and blurs.
 * - Fix: resizing with translation enabled no longer sends duplicate lyric requests.
 * - Fix: track identity is matched by content, so tag edits no longer discard valid lyric responses.
 * - Fix: LRC offsets are now applied, and `[hh:mm:ss]` timestamps are supported.
 * - Fix: saved lyrics no longer write invalid `[00:60.00]` timestamps after rounding.
 * - Fix: lyric lines beginning with “A” are no longer mistaken for chord lines.
 * - Fix: sidecar paths now work for extensionless files in dotted folders.
 * - Fix: errors while creating rounded masks or drop shadows no longer leave bitmaps locked.
 * - Change: cached GDI fonts are released on unload, and failed font creation no longer triggers repeated rebuilds.
 * 6.5
 * - Add: an outdated JSplitter is now reported in-panel with a link to the releases page, instead of a dialog.
 * 6.4
 * - Fix: the CHORDS pill now appears only when the track has local or loaded chords
 * - New: .chordtab files are now supported alongside .chordpro files
 * - Cleanup: chord-file detection now uses one shared extension list and file lookup
 * - Perf: local chord-file detection is cached per track instead of running during every paint
 * - Fix: saving chords now updates the cache so the CHORDS pill appears immediately
 * - Change: “Enable Chord View” is now called “Prefer Chords Over Missing Lyrics”
 * - Change: the Kanji-to-romaji table now uses only `${fb.ProfilePath}assets\KanjiRomaji.json`
 * - Cleanup: removed the script-relative and profile-cache fallback paths
 * - Fix: missing-table warnings now identify the exact path that was checked
 * 6.3
 * - Fix: fetched lyrics no longer hide the TRANSLATE, ROMAJI, ALBUM ART, and SEARCH CHORDS controls
 * - Fix: chord view now remembers the previous view and can return to lyrics or album art
 * - New: BACK pill returns from chord view to the previous view
 * - Fix: chord view preserves the selected lyric source when entered and restores it when closed
 * - Fix: fetched chords now properly enter chord view and remain visible after rebuilds
 * - Fix: fetching lyrics from the SEARCH pill exits chord view before displaying them
 * - New: SEARCH pill searches NetEase, Kugou, and LRCLIB without automatic-search restrictions
 * - Cleanup: replaced chordToggleRects with keyed bottomActionRects for the CHORDS and SEARCH pills
 * - Change: Kanji-to-romaji data is loaded from the component’s assets folder, with existing paths kept as fallbacks
 * 6.2
 * - Fix: track changes now fully reset chord, translation, queue, cache, and batch-download state
 * - Fix: track-generation tracking now correctly invalidates stale translation results
 * - Fix: stale album art and background updates are discarded after track changes
 * - Fix: changing Art Source during a pending request can no longer install the wrong artwork
 * - Fix: rounded corners now respect Fit, Crop Center, Crop Top, and Stretch modes
 * - Fix: album-art view no longer displays the default stub image when no artwork exists
 * - Fix: chord lines now keep their correct spacing while scrolling
 * - Fix: stopped and album-art views now clear old clickable UI regions
 * - Fix: album-art view now displays the LYRICS button correctly
 * - Perf: fonts are rebuilt only when needed, reducing GDI usage during resizing
 * - Fix: custom font and theme changes are now handled correctly
 * - Perf: artwork requests are skipped when the required image is already loaded
 * - Perf: rounded masks and drop shadows are built during layout instead of painting
 * - Perf: highlight and pill updates repaint only the affected areas
 * - Fix: header height now accounts for custom per-line fonts
 * - Fix: Kanji-to-romaji data now loads from the correct path, with a fallback and one-time error reporting
 * - Fix: long-vowel marks now convert correctly during kana-to-romaji conversion
 * - Fix: source-pill widths are refreshed after font changes
 * - Fix: previously inactive context-menu items now work, including album-art override and instrumental tagging
 * - Fix: the batch chord submenu now shows the correct active state
 * - Cleanup: Ultimate Guitar is now shown as disabled because it is the only chord source
 * - Fix: canceling context-menu prompts no longer causes script errors
 * - Fix: Remove All Lyrics now respects the “Remove Lyrics Tags Only” option
 * - Fix: on_size() now works when called without arguments
 * - Perf: derived album-art images are rebuilt once after resizing instead of during painting
 * - Cleanup: removed unused image disposal code, identifiers, wrappers, menu items, guards, and handle-list helpers
 * - Cleanup: simplified HTTP response handling, color-picker checks, track-info lookup, and chord-data lookup
 * - Fix: failed translation-file searches are no longer cached for the session
 * 6.1
 * - New: double-clicking instrumental artwork now opens it in foobar2000’s built-in picture viewer
 * - Change: artwork is resolved directly from the track in its original format; temporary JPEG files are no longer created
 * - Fix: artwork results from previous tracks are discarded after a track change
 * 6.0
 * - Cleanup: removed the unused per-path instrumental cache
 * - Fix: colors are initialized before the first frame, preventing black backgrounds on light themes
 * - Perf: startup work is deferred until after the first frame so the panel appears sooner
 * - Cleanup: startup timers are canceled during unload
 * - Perf: header and album-art fonts are created once and reused instead of rebuilt every frame
 * - Fix: changing header fonts now applies immediately
 * - Perf: lyric wrapping reuses graphics resources during resizing
 * - Perf: translation sidecar discovery is cached per directory and refreshed after file changes
 * - Perf: TitleFormat objects are cached instead of recreated repeatedly
 * - Perf: kana-to-romaji conversion now loads the Kanji table once per conversion
 * - Perf: header lines are no longer rebuilt on every paint frame
 * 5.9
 * - Fixed the "wobbly"/uneven look of unsynced lyrics scrolling: the scroll offset is now committed once per frame as a whole-pixel value instead of being rounded per line, so fractional layout coordinates can no longer make adjacent lines land on their rounding threshold at different times (line spacing used to oscillate by 1px, ~13Hz)
 * - Lyric layout now uses an integral vertical grid (wrapAndPositionLines) so the whole text block moves as a rigid sheet
 * - Fixed uneven auto-scroll cadence: the animation runs on an ideal tick grid (1000/maxAutoScrollFPS = 16.67ms; Math.round(...) made it 17ms and beat against the 60Hz refresh) and samples the position from the scheduled tick time, so OS timer jitter can no longer modulate the scroll speed
 * - Fixed auto-scroll freezing on the first lyric line once the text reached the bottom: the ramp is re-based at wrap-around instead of only being reset to 0 (previously elapsed time kept exceeding maxScroll, pinning the view to the top for the rest of the track)
 * - Auto-scroll and wheel smooth-scroll can no longer run simultaneously (both used to write state.scrollY), removing the bounce/jitter seen after a wheel scroll followed by a relayout; stopSmoothScroll()/stopChordSmoothScroll() are now the single clear path
 * - Chord view: same rigid whole-pixel offset and integral line height, with the line height/max-scroll math shared by the painter, the wheel handler and the auto-scroll loop (getChordLineHeight/getChordTotalHeight)
 * - clearAllNamedTimers() no longer calls ClearTimeout on interval handles (smoothScrollTimer/chordSmoothScrollTimer are stopped by their own helpers, also used on reset/unload)
 * 5.8
 * - Fixed search result picker showing an empty menu (labels were built but AppendMenuItem was never called)
 * - Fixed broken HTML entity decoding in extractChordsFromHTML (no-op replace chain replaced with decodeHtmlEntities)
 * - DRY: extracted extractChordResultsFromUGPayload/pickBestChordResult helpers shared by UG chord search and batch flow
 * - Cleanup: removed unreachable return, indexOf-inside-forEach, redundant SetTimeout closure wrapper
 * - Fixed chord wheel resume timer sharing autoScrollResumeTimeout with plain-text auto-scroll (dedicated chordAutoScrollResumeTimeout)
 * 5.7
 * - Introduce a new chord view mode to the lyric art viewer, including configuration for chord sources, auto-scrolling, and batch processing.
 * 5.5
 * - Various bug fixes
 * - Idle stopped view: when playback is stopped the panel clears its content (releases cached blurred background, album art and album-art-view images) and displays centered "Lyric Art Viewer" text, reducing memory and paint cost while idle; view is restored on new track, focus change or playback resume
 * 5.4
 * - Auto-scroll for unsynced/plain-text lyrics and TXT files is now automatically disabled when playback is paused or stopped: added on_playback_pause/on_playback_stop callbacks and a paused/stopped guard in startAutoScroll(), auto-scroll resumes when playback resumes
 * 5.3
 * - Removed Musixmatch and letras.com as lyrics data providers: their search URL builders, fetchers, HTTP response handlers, parsers, result-picker branches, context menu items and the Musixmatch API key setting were removed
 * - "Search All Sources" chain now runs NetEase -> Kugou -> LRCLIB only
 * 5.2
 * - Fixed header text (artist/title) overlapping lyric text: header is now positioned via a shared getHeaderReservedHeight() so it always sits fully above the first lyric line (rebuildVisualLayout previously placed it only ~half a line above, causing overlap after fetching lyrics / switching sources)
 * - Unsynced (plain) lyrics now start below the reserved header area instead of at the very top of the panel
 * - Lyric lines that scroll fully above the header are no longer drawn, preventing scroll-through collisions
 * - New "Show Header" toggle in the Header Settings context submenu (persisted as Lyrics.ShowHeader, default ON); when off, lyrics reflow into the freed space
 * 5.1
 * - Fixed lyrics panel staying stuck on the Album Art view after selecting a search result: setLyricsFromText() now clears albumArtViewActive and updates hasLyricSource/isTrackInfo so fetched lyrics render immediately (also fixes loadExternalLyricsFile/switchToSource paths)
 * 5.0
 * - Fixed Kugou lyrics displaying metadata tags ([ti:], [kana:], etc.) as lyric lines: LRC metadata tags are now stripped from fetched lyrics and skipped by the parser
 * 4.9
 * - Fixed Kugou search failing with HTTP 0: mobilecdn.kugou.com does not support HTTPS, switched to plain HTTP
 * 4.8
 * - Added Kugou as a new online lyrics source (song search -> KRC candidates -> base64 LRC download)
 * - Search All Sources chain now includes Kugou (Musixmatch -> NetEase -> Kugou -> LRCLIB -> letras)
 * - Context menu: added Search Kugou item; Kugou results appear in the result picker
 *
 * 4.7
 * - Fixed "Use Accent Color from Album Art" toggle: the menu item had a duplicate ID (408) collision with "Header Line 1 Color" and had no handler; it now properly toggles accent color extraction vs standard color scheme
 * - Fixed stale accent color persisting across track changes: clearActiveMetadata now resets extractedAccentColor to null
 * - Fixed BPM/Key metadata lines in on_paint using unguarded state.extractedAccentColor (would break when accent color disabled); now falls back to state.colors.highlight
 * 4.6
 * - Performance: externalized the ~2,300-entry kanji→romaji table to docs/KanjiRomaji.json, loaded lazily (JSON.parse) only on first Romaji use, removing ~42% of the script from parse/load; added getKanjiRomaji() accessor and cache reset on script unload
 * - Performance: cached per-track metadata (genre, date, instrumental flag, header lines, album-art track text) so fb.TitleFormat(...).EvalWithMetadb() no longer runs on every paint frame (header/album-art views)
 * - Performance: memoized getAllAvailableSources/getLyrics and isGenreInstrumental per track to avoid repeated directory globbing, file reads and JSON parsing on rebuilds
 * - Refactor: removed dead estimateTextWidth per-character helper (unused; native gr.CalcTextWidth is used for measurement); precompute source-label/mode-button rects and widths once per layout instead of per frame
 * - Cleanup: removed duplicated assignment in extractAccentColor
 * 4.5
 * - Added a contextual "Lyrics" button in the Album Art view (bottom-right, replacing the ALBUM ART slot) that toggles to the lyrics view for the current track; it auto-hides and reappears on hover like the other mode buttons
 * 4.4
 * - Fixed: removing lyrics now switches to the Album Art view — "Remove Lyrics" / "Remove External Lyrics Files" also delete the translation sidecar so it no longer counts as a remaining lyric source
 * 4.3
 * - Replaced the confusing state-flipping "Mark as Instrumental"/"Remove Instrumental Mark" menu label with a single clear "Instrumental" checkbox toggle (checked = track is currently instrumental; unchecking removes it)
 * - Reworded the Album Art view submenu items to "Add/Remove Instrumental Tag" for consistency
 * - Fixed Album Art view track-text descenders (y, g, p, q, j) being clipped by increasing the per-line text height and reserving matching space in the art area
 * 4.2
 * - Fixed HTML entity decoding in Musixmatch/letras lyric parsers (entities like &amp; now decode correctly)
 * - Added missing "Mouse Wheel Changes Track" context-menu toggle and fixed its status message config key
 * - Fixed on_script_unload releasing the correct album-art image caches (was nulling non-existent properties)
 * - Fixed romaji kanji dictionary: corrected palatalized on-yomi (e.g. 将→shou, 食→shoku) and removed stray macron characters
 * - on_size no longer re-fetches the size-independent blurred background or calls Repaint directly
 * - clearActiveMetadata now resets the extracted accent color so the highlight updates immediately on track change
 * - "Search All Sources" no longer also triggers a NetEase fetch when Musixmatch auto-loads a single result
 * 4.1
 * - Fixed "Remove All Lyrics" / "Remove Lyrics" requiring a second click: refresh the current metadb handle after UpdateFileInfoFromJSON so cleared/saved tags show immediately (handle went stale because no on_metadb_changed refreshes it)
 * - Same fix applied to "Save to Tag" and "Mark/Unmark as Instrumental" so they reflect on the first click
 * 4.0
 * - Fixed tag writes: UpdateFileInfoFromJSON now uses the correct {TAG: value} object format (was incorrectly wrapped in { meta: {...} }, which silently failed)
 * - This fixes "Mark as Instrumental" (GENRE token now persists) and "Remove Lyrics" tags (LYRICS / UNSYNCED LYRICS now clear)
 * - Moved "Mark as Instrumental" toggle to the top of the context menu, shown for every track (toggle label to "Remove Instrumental Mark" when already marked)
 * 3.9
 * - Instrumental tracks now suppress lyric display and show a styled album-art view (ported from Album Art Display)
 * - Auto-detect instrumental from lyric content: any parsed line containing "instrumental" (in addition to the manual LYRIC_VIEW_INSTRUMENTAL tag)
 * - Added dedicated "Show Album Art for Instrumentals" toggle (default ON), independent of the lyrics "Show Album Art" flag
 * - Added "Instrumental Art" context submenu: Art Source (Front/Back/Disc/Icon/Artist), Art Mode (Fit/Crop Center/Crop Top/Stretch), Rounded Corners + radius, Drop Shadow (blur/color/scale/offset X/Y), Track Text (line1/line2 format + colors), Mouse Wheel Changes Track
 * - Ported helpers: drawInstrumentalArt (fit/crop/stretch), createInstrumentalMaskedImage (rounded mask), getInstrumentalCachedShadow (cached), getInstrumentalArtRect/getInstrumentalArtArea
 * - Double-click instrumental art opens it in the default image viewer; middle-click toggles play/pause; wheel (when enabled) changes track
 * - Caches (masked image + shadow) invalidated on resize/option change; released on script unload
 * 3.8
 * - Fixed bare setTimeout() calls (now window.SetTimeout) so the multi-result search picker works
 * - Fixed "Search All Sources"/auto-search sequential chain (Musixmatch -> NetEase -> LRCLIB -> letras) that previously stopped after the second source
 * - Fixed instrumental tracks being mis-classified as "no lyrics" (no longer trigger auto-search or no-lyrics art)
 * - Fixed romaji dictionary malformed readings with stray combining vowel marks (e.g. ouō, kiyuuū, niyuu -> nyuu) producing incorrect output
 * - Removed console.log diagnostics from production code
 * - Resize now re-layouts without re-running online auto-search (on_size passes allowAutoSearch=false)
 * - Pre-created status/meta/label/mode fonts instead of allocating them on every paint frame
 * - Translation request errors now drain the queue so a batch can't stall
 * - Declared autoScrollResumeTimeout in state and clear translationQueueTimer on script unload
 * - Extracted shared wrapAndPositionLines() helper (DRY for rebuildLyrics/rebuildVisualLayout)
 * - Synced lines now highlight the first wrapped sub-line and center the whole line block
 * - External-file cycle hit area no longer overlaps the TRANSLATE/ROMAJI mode buttons
 * 3.7
 * - TRANSLATE/ROMAJI toggle buttons now share the source-label auto-hide: they fade in/out together with the Tag/LRC labels and stay hidden when no track/sources are available
 * 3.6
 * - Persist completed lyric translations to a track-folder sidecar (e.g. song.en.lrc) with the language code before the extension
 * - Translations are reused as a silent cache on next load (no network needed) and as a selectable [EN] source label
 * - Added "Save Translations To Disk" toggle (default ON); "Clear Translation Cache" now also deletes the on-disk sidecar
 * - Stale translation sidecars are removed when lyrics are saved/overwritten
 * - Added "Refetch / Update Translation" menu item that re-fetches and overwrites the local translation sidecar
 * - Lyrics layout: translation now occupies slot 1 when Romaji is off; sub-line space is reserved per-line based on Japanese content to avoid gaps in mixed-language lyrics
 * - Synced lyrics: manual wheel scroll now holds position ~3s then snaps back to the active line while playing; free scroll with no snap-back while paused
 * - Mode buttons redesigned as pill shapes; the ON state uses the same accent color as the highlighted lyric line
 * - Fixed header so artist (line 1) and track title (line 2) both render by default
 * - Mode-button and source-label widths now use real GDI text measurement (gr.CalcTextWidth) so labels fit inside the pills
 * - Source labels ([LRC]/[TXT]/[Tag]/[EN]) are now pills (FillRoundRect) with the accent color on the active source; translation source shows its [EN] label
 * 3.5
 * - Added translation cache lookup in processTranslationForLyrics() to prevent redundant network requests on toggle
 * - Expanded Kanji → Romaji dictionary from ~40 to 457+ entries for comprehensive kanji coverage
 * - Fixed incorrect kanji readings (e.g., 祈, 嘆) and removed duplicate dictionary entries
 * - Updated features comment to reflect kanji dictionary expansion
 * 3.4
 * - Added Kanji → Romaji dictionary (dominant readings for common lyric kanji)
 * - Fixed descender clipping for g/y/p by increasing line heights
 * - Added dual output mode: translation and romaji render simultaneously
 * - Added bottom-right TRANSLATE/ROMAJI toggle buttons with auto-hide + fade delay
 * 3.3
 * - Added real-time lyric translation with text-keyed per-track cache
 * - Added batched async translation requests via the existing HTTP dispatcher
 * - Added trackGeneration guard to discard stale translation responses
 * - Added Japanese → Romaji toggle with inline Hepburn converter
 * - Added translation/romaji sub-line rendering with dim smaller font
 * - Note: Romaji conversion covers kana (hiragana/katakana); kanji is left as-is
 * 3.2
 * - Removed three-dot loading animation
 * 3.1 
 * - Added text fading effect
 * - Fixed loading animation not showing during pre-sync phase when playback starts
 * 3.0
 * - Fixed album art variable collision (separate vars for lyrics/no-lyrics modes)
 * - Fixed regex lastIndex bug in multi-timestamp LRC parsing
 * - Fixed estimateTextWidth for non-Western characters
 * - Fixed timer semantics in mouse wheel auto-scroll resume
 * - Fixed HTML entity decoding in page parsers
 * - Fixed hasLyrics heuristic (use isTrackInfo flag)
 * - Added buildHeaderLines() to eliminate duplication
 * - Added trackInfo cache to avoid per-frame TitleFormat calls
 * - Added setConfig() for safe CONFIG mutation
 * - Better error logging in catch blocks
 * - Magic numbers moved to LAYOUT constants
 * 2.5
 * - Fixed D2D resize error when window dimensions not yet available (occurs during initialization or panel resize)
 * - Added dimension validation in fetchAlbumArt(), fetchNoLyricsArt(), and updateBackground()
 * 2.4
 * - Fixed "Show Album Art When No Lyrics" setting persisting across foobar2000 restarts
 * 2.3
 * - Bug fixes 
 * - Improve readability
 * - Optimize code structure 
 * - Best practices for performance and maintainability
 * 2.2
 * - Added loading animation with music symbols (♪♫♬♩)
 * - Added BPM display at top right
 * - Added Initial Key display at top left
 * - Moved Album Art and Header Settings to top menu level
 * - Loading animation shows before lyrics start, during long gaps, and when stopped
 * 2.1
 * - Added album art accent color extraction for highlight if enabled
 * 2.0
 * - Fixed track info display to show artist, title, album on separate lines
 * - Removed playlist generation feature
 * - Added Font Picker option with font family support
 * - Fixed FontPicker D2DFont error
 * - Added artist/title header display above lyrics with larger font
 * - Incremented version and updated changelog
 * 1.9
 * - Fixed playlist generation error (invalid argument)
 * - Fixed popup menu persistence issue
 * - Auto-load Musixmatch when only 1 result available
 * - Changed auto-search priority: Musixmatch → NetEase → LRCLIB
 * - Removed AZLyrics, Genius, QQ Music sources
 * - Reorganized menu: search options moved to top level
 * 1.7
 * - Added save options submenu with Track Folder / Tag / Both choices
 * - Auto-hide source labels with configurable timer
 * - Added mark as instrumental functionality with persistent tag
 * - Added generate "no lyrics" playlist feature with genre exclusions
 * 1.6
 * - Musixmatch: using REST API with user-provided key, falls back to HTML scraping if needed.
 * - Added configurable Musixmatch API key (context menu input + persisted).
 * - NetEase: using official music.163.com API endpoints.
 * - Added QQ Music source (c.y.qq.com public API).
 * - Genius, AZLyrics, letras.com remain as HTML scrapers.
 * - Added "Search All Sources" sequential search
 * - Auto-search priority: NetEase first, then LRCLIB fallback
 * - Show all available sources with LRC priority
 * - Clickable source labels to switch between sources
 * - Status message moved to top
 * - Added auto-search skip query option
 * 1.5
 * - Fixed NetEase: switched to public proxy API.
 * - Fixed Musixmatch: switched to HTML scraping.
 * - Added Genius, AZLyrics, letras.com sources.
 * 1.4
 * - Fixed LRC parser to handle multi-timestamp lines.
 * - Added configurable Musixmatch API key.
 * 1.3
 * - Added Load External File menu, source button, visual status indicators.
 * - Added Remove Lyrics option.
 * 1.2
 * - Auto-save fetched lyrics to track folder.
 * - Added Save Lyrics to Tag.
 * - Added Auto-Search Lyrics Online toggle.
 * - Added result picker for LRCLIB and NetEase.
 * 1.1
 * - Added Edit Lyrics and Search Lyrics Online submenu.
 * 1.0
 * - Initial release.
 */

window.DrawMode = 1;
window.DlgCode = 4;

const DPI = window.DPI;
function _scale(size) { return Math.round(size * DPI / 72); }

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

// --- Layout Constants ---
const LAYOUT = {
    padding: _scale(30),
    sourceLabelHeight: _scale(16.5),
    sourceLabelMargin: _scale(3),
    sourceLabelSpacing: _scale(1.5),
    metadataCornerMargin: _scale(7.5),
    albumArtPad: _scale(30),
    headerLineHeightRatio: 1.3,
    lyricsLineSpacing: _scale(7.5),
    smoothScrollEase: 0.15,
    smoothScrollIntervalMs: 16,
    fadeSteps: 20,
    fadeIntervalMs: 50,
    autoScrollResumeDelayMs: 3000,
    maxAutoScrollFPS: 60,
    lyricsFadeHeight: _scale(60),
    searchResultMax: 10,
    minWindowDimension: 1,
    maxBlurSize: 400,
    // Coalescing delay for on_size(): a drag-resize fires WM_SIZE continuously, and every
    // event re-parses, re-translates and re-measures each lyric line.
    resizeDebounceMs: 80
};

// --- Configuration ---
let CONFIG = {
    sourceMode: window.GetProperty('Lyrics.SourceMode', 0),
    showBlurredBg: window.GetProperty('Lyrics.ShowBlurredBg', true),
    blurOpacity: window.GetProperty('Lyrics.BlurOpacity', 200),
    blurRadius: window.GetProperty('Lyrics.BlurRadius', 40),
    fontSize: window.GetProperty('Lyrics.FontSize', 16),
    textAlign: window.GetProperty('Lyrics.TextAlign', 1),
    colorHighlight: window.GetProperty('Lyrics.ColorHighlight', RGB(255, 200, 0)),
    colorNormal: window.GetProperty('Lyrics.ColorNormal', RGB(220, 220, 220)),
    themeMode: window.GetProperty('Lyrics.ThemeMode', 2),
    autoSearchOnline: window.GetProperty('Lyrics.AutoSearchOnline', false),
    autoSearchSkipQuery: window.GetProperty('Lyrics.AutoSearchSkipQuery', ''),
    saveOption: window.GetProperty('Lyrics.SaveOption', 0),
    sourceLabelsAutoHide: window.GetProperty('Lyrics.SourceLabelsAutoHide', true),
    sourceLabelsFadeDelay: window.GetProperty('Lyrics.SourceLabelsFadeDelay', 5000),
    fontFamily: window.GetProperty('Lyrics.FontFamily', 'Segoe UI'),
    headerFontSize: window.GetProperty('Lyrics.HeaderFontSize', 22),
    headerFontFamily: window.GetProperty('Lyrics.HeaderFontFamily', 'Segoe UI'),
    headerColor: window.GetProperty('Lyrics.HeaderColor', RGB(255, 255, 255)),
    headerLine1Color: window.GetProperty('Lyrics.HeaderLine1Color', 0),
    headerLine2Color: window.GetProperty('Lyrics.HeaderLine2Color', 0),
    headerLine1Font: window.GetProperty('Lyrics.HeaderLine1Font', ''),
    headerLine2Font: window.GetProperty('Lyrics.HeaderLine2Font', ''),
    headerPadding: window.GetProperty('Lyrics.HeaderPadding', 10),
    headerFormat: window.GetProperty('Lyrics.HeaderFormat', '%artist%\n%title%'),
    headerLine1Format: window.GetProperty('Lyrics.HeaderLine1Format', '%artist%'),
    headerLine2Format: window.GetProperty('Lyrics.HeaderLine2Format', '%title%'),
    headerFormatLine3: window.GetProperty('Lyrics.HeaderFormatLine3', '%album%'),
    showHeaderLine3: window.GetProperty('Lyrics.ShowHeaderLine3', false),
    useAccentColor: window.GetProperty('Lyrics.UseAccentColor', true),
    showAlbumArt: window.GetProperty('Lyrics.ShowAlbumArt', false),
    showHeader: window.GetProperty('Lyrics.ShowHeader', true),
    albumArtSize: window.GetProperty('Lyrics.AlbumArtSize', 60),
    showBPM: window.GetProperty('Lyrics.ShowBPM', true),
    showInitialKey: window.GetProperty('Lyrics.ShowInitialKey', true),
    autoScrollPlainText: window.GetProperty('Lyrics.AutoScrollPlainText', true),
    autoScrollChords: window.GetProperty('Lyrics.AutoScrollChords', true),
    chordSaveOption: window.GetProperty('Lyrics.ChordSaveOption', 0),
    batchChordMax: window.GetProperty('Lyrics.BatchChordMax', 15),
    batchChordDelayMs: window.GetProperty('Lyrics.BatchChordDelayMs', 2000),
    batchChordSkipExisting: window.GetProperty('Lyrics.BatchChordSkipExisting', true),
    showTranslation: window.GetProperty('Lyrics.ShowTranslation', false),
    translationLang: window.GetProperty('Lyrics.TranslationLang', 'en'),
    translationApiBase: window.GetProperty('Lyrics.TranslationApiBase', 'https://api.mymemory.translated.net/get'),
    translationApiKey: window.GetProperty('Lyrics.TranslationApiKey', ''),
    lrclibAppId: window.GetProperty('Lyrics.LrclibAppId', 'LiCaPdYrVAa3joitnyw1x58qrmV8aQCyysbrG65-TbM'),
    romajiMode: window.GetProperty('Lyrics.RomajiMode', false),
    saveTranslation: window.GetProperty('Lyrics.SaveTranslation', true),
    // Album Art view mode (styled album art for instrumental / no-lyrics / forced tracks)
    albumArtViewEnabled: window.GetProperty('Lyrics.AlbumArtViewEnabled', true),
    forceAlbumArtView: window.GetProperty('Lyrics.ForceAlbumArtView', false),
    albumArtViewExtraGenres: window.GetProperty('Lyrics.AlbumArtViewExtraGenres', 'Classical;Soundtrack;Score'),
    albumArtViewArtType: window.GetProperty('Lyrics.AlbumArtViewArtType', 0),
    albumArtViewArtMode: window.GetProperty('Lyrics.AlbumArtViewArtMode', 0),
    albumArtViewRoundedCorners: window.GetProperty('Lyrics.AlbumArtViewRoundedCorners', true),
    albumArtViewCornerRadius: window.GetProperty('Lyrics.AlbumArtViewCornerRadius', 15),
    albumArtViewShowShadow: window.GetProperty('Lyrics.AlbumArtViewShowShadow', true),
    albumArtViewShadowBlur: window.GetProperty('Lyrics.AlbumArtViewShadowBlur', 15),
    albumArtViewShadowColor: window.GetProperty('Lyrics.AlbumArtViewShadowColor', RGBA(0, 0, 0, 180)),
    albumArtViewShadowScale: window.GetProperty('Lyrics.AlbumArtViewShadowScale', 100),
    albumArtViewShadowOffsetX: window.GetProperty('Lyrics.AlbumArtViewShadowOffsetX', 0),
    albumArtViewShadowOffsetY: window.GetProperty('Lyrics.AlbumArtViewShadowOffsetY', 0),
    albumArtViewShowTrackText: window.GetProperty('Lyrics.AlbumArtViewShowTrackText', true),
    albumArtViewTrackTextLine1: window.GetProperty('Lyrics.AlbumArtViewTrackTextLine1', '%artist%'),
    albumArtViewTrackTextLine2: window.GetProperty('Lyrics.AlbumArtViewTrackTextLine2', '%title%'),
    albumArtViewTrackTextLine1Color: window.GetProperty('Lyrics.AlbumArtViewTrackTextLine1Color', RGB(255, 255, 255)),
    albumArtViewTrackTextLine2Color: window.GetProperty('Lyrics.AlbumArtViewTrackTextLine2Color', RGB(255, 255, 255)),
    albumArtViewWheelTrack: window.GetProperty('Lyrics.AlbumArtViewWheelTrack', false),
    // Chord view mode
    chordViewEnabled: window.GetProperty('Lyrics.ChordViewEnabled', true),
    forceChordView: window.GetProperty('Lyrics.ForceChordView', false),
    showChords: window.GetProperty('Lyrics.ShowChords', false)
};

const TRANSLATION_API_PRESETS = {
    myMemory: 'https://api.mymemory.translated.net/get',
    googleGtx: 'https://translate.googleapis.com/translate_a/single'
};

function setConfig(key, value) {
    CONFIG[key] = value;
    window.SetProperty('Lyrics.' + key, value);
}

/**
 * Prompts for a value and reports a canceled dialog as null.
 *
 * utils.InputBox with error_on_cancel = true THROWS when the dialog is canceled by Esc,
 * Cancel or the close button, so it cannot be wrapped in a `val !== null` check - which is
 * what four menu prompts used to do, aborting the rest of the handler with an uncaught
 * script error. Wrapping the throw here keeps every call site uniform.
 * @param {string} prompt - Dialog prompt text
 * @param {string} caption - Dialog caption
 * @param {string} defaultValue - Default field value
 * @returns {?string} Trimmed input ('' when left blank), or null when canceled
 */
function promptInput(prompt, caption, defaultValue) {
    try {
        const value = utils.InputBox(window.ID, prompt, caption, defaultValue, true);
        return (value === null || value === undefined) ? null : value.trim();
    } catch (e) {
        return null;
    }
}

// --- State ---
// --- State (flat object, grouped by concern) ---
// Layout & Track: window size, current track, metadata, fonts, colors
// Lyrics: parsed lines, sync state, scroll, view flags
// Album Art: blurred background, inline art, instrumental art view
// Chords: chord data, scroll, batch download
// Translation/Romaji: caches, queues, in-flight
// UI: source labels, mode buttons, status, mouse
// Timers: all interval/timeout handles
const state = {
    // Layout
    ww: 0,
    wh: 0,
    headerY: 60,
    // Track context
    currentMetadb: null,
    trackInfo: null,
    trackMeta: { genre: '', date: '', isInstrumental: false, albumArtViewLine1: '', albumArtViewLine2: '', hasLocalChords: false, localChordPath: '' },
    currentBPM: '',
    currentKey: '',
    // Fonts
    fontMain: null,
    fontHighlight: null,
    fontHeader: null,
    // Excluded from every reset factory: clearActiveMetadata() Object.assigns these and would
    // wipe them.
    fontHeaderLine1: null,
    fontHeaderLine2: null,
    fontAlbumArtText: null,
    fontSub: null,
    fontMsg: null,
    fontMeta: null,
    fontLabel: null,
    fontModeBtn: null,
    // Per-line header font descriptors ({font, size}). The reserved header height must use the
    // size that is actually drawn, or a custom header-line font larger than
    // CONFIG.headerFontSize overlaps the first lyric line.
    headerLine1: null,
    headerLine2: null,
    fontKey: '',
    // Theme
    colors: { bg: 0, txt: 0, highlight: 0, overlay: 0, header: 0 },
    extractedAccentColor: null,
    extractedAccentColors: [],
    useRandomAccent: window.GetProperty('Lyrics.UseRandomAccent', false),
    // Lyrics
    lyrics: [],
    originalLyricsText: '',
    isSynced: false,
    isTrackInfo: false,
    hasLyricSource: false,
    lyricsViewOverride: false,
    // Transient mirror of lyricsViewOverride, so the chord view's BACK button can return to
    // the album-art view without writing the persisted forceAlbumArtView setting.
    albumArtViewOverride: false,
    // Which view was on screen when the user entered the chord view ('lyrics' | 'albumart').
    viewBeforeChords: 'lyrics',
    activeLineIdx: -1,
    // Lyric scrolling
    scrollY: 0,
    targetScrollY: 0,
    userScrollOverride: false,
    userScrollResumeTimeout: null,
    autoScrollTimer: null,
    autoScrollStartTime: 0,
    autoScrollStartY: 0,
    autoScrollPixelsPerMs: 0,
    autoScrollMaxScroll: 0,
    autoScrollTickMs: 0,
    autoScrollTickTime: 0,
    autoScrollResumeTimeout: null,
    smoothScrollTimer: null,
    lyricTimer: null,
    // Lyrics art
    bgImg: null,
    albumArtImg: null,
    // Track the inline lyrics art belongs to, so rebuildLyrics() can skip the fetch
    // when on_size() triggers it on every resize event.
    albumArtHandle: null,
    // Album art view
    albumArtViewActive: false,
    isStoppedView: false,
    albumArtViewImg: null,
    // Track + art type the displayed image came from. The picture viewer resolves the
    // artwork from this handle, so it must match the pixels on screen.
    albumArtViewHandle: null,
    albumArtViewArtId: AlbumArtId.front,
    // Path reported by the art fetch, used as a fallback when the handle form throws
    // (a track without artwork shows the panel's own placeholder instead).
    albumArtViewArtPath: '',
    // Monotonic request id for the artwork fetch. Bumped on every request AND on
    // every track change; a late response whose token no longer matches is dropped.
    // This is what covers an Art Source change while a request is still in flight.
    albumArtViewRequestToken: 0,
    albumArtViewToken: 0,
    albumArtViewMaskedImg: null,
    albumArtViewMaskedToken: -1,
    albumArtViewMaskedAreaW: 0,
    albumArtViewMaskedAreaH: 0,
    albumArtViewMaskedRadius: -1,
    albumArtViewShadowImg: null,
    albumArtViewShadowKey: '',
    albumArtViewMouseX: 0,
    albumArtViewMouseY: 0,
    // Chord view
    chordViewActive: false,
    chordViewRequested: false,
    // source selection snapshotted on entering the chord view and restored by
    // leaveChordView(). resetLyricsForView() clears these because the album-art branch
    // genuinely replaces them, but the chord view only covers the lyrics temporarily.
    chordSourceRestore: null,
    chordData: null,
    chordSearchResults: null,
    hasChordSource: false,
    // Chord scrolling
    chordScrollY: 0,
    chordTargetScrollY: 0,
    chordSmoothScrollTimer: null,
    chordAutoScrollTimer: null,
    chordAutoScrollPaused: false,
    chordAutoScrollResumeTimeout: null,
    chordAutoScrollStartTime: 0,
    chordAutoScrollStartY: 0,
    chordAutoScrollPixelsPerMs: 0,
    chordAutoScrollMaxScroll: 0,
    chordAutoScrollTickMs: 0,
    chordAutoScrollTickTime: 0,
    // Chord batch
    batchChordActive: false,
    batchChordQueue: [],
    batchChordTotal: 0,
    batchChordDone: 0,
    batchChordOk: 0,
    batchChordFail: 0,
    batchChordTimer: null,
    // Translation / Romaji
    translationCache: {},
    romajiCache: {},
    trackGeneration: 0,
    translationQueue: [],
    // Keys of translation requests that have been issued and not yet settled. Authoritative
    // source for translationInFlight, which is derived from it - requests cannot be canceled,
    // so the counter has to survive a queue reset.
    translationInFlightKeys: new Set(),
    translationInFlight: 0,
    translationAttempted: false,
    translationQueueTimer: null,
    layoutTimer: null,
    // UI
    statusMessage: '',
    statusTimer: null,
    currentSourceLabel: '',
    availableSources: [],
    currentSourceIndex: -1,
    sourceLabelsRects: [],
    sourceLabelsOpacity: 255,
    sourceLabelsFadeTimeout: null,
    sourceLabelsFadeInterval: null,
    sourceLabelsVisible: true,
    modeBtnRects: [],
    lastMouseX: 0,
    lastMouseY: 0,
    headerLines: [],
    // keyed hit rects for the bottom-left action pills (CHORDS, SEARCH). Replaces the
    // unkeyed chordToggleRects, which could only describe the single chords pill.
    bottomActionRects: [],
    // Network
    pendingRequests: {},
    searchResults: null
};

// --- Utility Functions ---
// targeted repaints. window.Repaint() redraws the blurred background and the full
// text block, which is by far the most expensive part of a frame. Anything that only
// touches the status banner or the bottom pill strip repaints just that rectangle.
//
// The status banner is drawn before the lyric block, so a repaint of its rectangle
// re-runs the whole background pass for that area and nothing else depends on it.
// The pill strip is painted last, so it repaints over whatever the previous frame left.
function toastRect() {
    if (state.ww < LAYOUT.minWindowDimension || !state.statusMessage) return null;
    const msgFont = state.fontMsg || state.fontMain;
    const textW = msgFont ? getMeasureGraphics().CalcTextWidth(state.statusMessage, msgFont) : state.ww / 2;
    const msgH = CONFIG.fontSize + _scale(7.5);
    const toastW = Math.max(textW + _scale(18), _scale(90));
    const toastX = Math.max(_scale(15), Math.floor((state.ww - toastW) / 2));
    const stripH = bottomStripHeight();
    const toastY = state.wh - LAYOUT.padding;
    return { x: toastX, y: toastY, w: toastW, h: msgH };
}

function repaintStatusBar() {
    if (state.ww < LAYOUT.minWindowDimension) { window.Repaint(); return; }
    const rect = toastRect();
    if (rect) {
        const top = Math.max(0, rect.y - _scale(3));
        const h = rect.h + _scale(6);
        window.RepaintRect(Math.max(0, rect.x - _scale(3)), top, rect.w + _scale(6), Math.max(1, h));
        const stripH = bottomStripHeight();
        window.RepaintRect(0, Math.max(0, state.wh - stripH), state.ww, Math.max(1, stripH));
    } else {
        const stripH = bottomStripHeight();
        window.RepaintRect(0, Math.max(0, state.wh - stripH), state.ww, Math.max(1, stripH));
    }
}

function bottomStripHeight() {
    return LAYOUT.sourceLabelHeight + LAYOUT.sourceLabelMargin
        + 4 * (LAYOUT.sourceLabelHeight + LAYOUT.sourceLabelSpacing);
}

function repaintBottomStrip() {
    if (state.ww < LAYOUT.minWindowDimension) { window.Repaint(); return; }
    const h = Math.min(state.wh, bottomStripHeight());
    window.RepaintRect(0, Math.max(0, state.wh - h), state.ww, Math.max(1, h));
}

function setStatusMessage(msg, duration) {
    if (duration === undefined) duration = 3000;
    state.statusMessage = msg;
    if (state.statusTimer) window.ClearTimeout(state.statusTimer);
    if (duration > 0) {
        state.statusTimer = window.SetTimeout(function() {
            state.statusMessage = '';
            repaintStatusBar();
        }, duration);
    }
    repaintStatusBar();
}

function fadeSourceLabels() {
    if (!CONFIG.sourceLabelsAutoHide || !state.sourceLabelsVisible) return;
    const { fadeSteps, fadeIntervalMs } = LAYOUT;
    let step = 0;
    if (state.sourceLabelsFadeInterval) {
        window.ClearInterval(state.sourceLabelsFadeInterval);
        state.sourceLabelsFadeInterval = null;
    }
    state.sourceLabelsFadeInterval = window.SetInterval(function() {
        step++;
        state.sourceLabelsOpacity = Math.max(0, 255 - Math.floor((step / fadeSteps) * 255));
        if (step >= fadeSteps) {
            window.ClearInterval(state.sourceLabelsFadeInterval);
            state.sourceLabelsFadeInterval = null;
            state.sourceLabelsOpacity = 0;
            state.sourceLabelsVisible = false;
        }
        repaintBottomStrip();
    }, fadeIntervalMs);
}

function showSourceLabelsTemporarily() {
    if (!CONFIG.sourceLabelsAutoHide) {
        state.sourceLabelsOpacity = 255;
        state.sourceLabelsVisible = true;
        repaintBottomStrip();
        return;
    }
    state.sourceLabelsOpacity = 255;
    state.sourceLabelsVisible = true;
    if (state.sourceLabelsFadeInterval) {
        window.ClearInterval(state.sourceLabelsFadeInterval);
        state.sourceLabelsFadeInterval = null;
    }
    if (state.sourceLabelsFadeTimeout) {
        window.ClearTimeout(state.sourceLabelsFadeTimeout);
        state.sourceLabelsFadeTimeout = null;
    }
    repaintBottomStrip();
    state.sourceLabelsFadeTimeout = window.SetTimeout(fadeSourceLabels, CONFIG.sourceLabelsFadeDelay);
}

// --- Drawing Helpers ---
function drawPill(gr, x, y, w, h, text, font, isActive, alpha) {
    const r = h / 2;
    const bgColor = isActive ? setAlpha(state.colors.highlight, alpha) : RGBA(40, 40, 40, alpha);
    // The album-art accent can now be a light color, so the pill text follows its luminance
    // instead of assuming a dark fill.
    const textColor = isActive ? (getLuminance(state.colors.highlight) > 0.5 ? RGBA(20, 20, 20, alpha) : RGBA(255, 255, 255, alpha)) : RGBA(200, 200, 200, alpha);
    const borderColor = isActive ? setAlpha(state.colors.highlight, alpha) : RGBA(120, 120, 120, alpha);
    gr.FillRoundRect(x, y, w, h, r, r, borderColor);
    gr.FillRoundRect(x + 1, y + 1, w - 2, h - 2, Math.max(0, r - 1), Math.max(0, r - 1), bgColor);
    gr.GdiDrawText(text, font, textColor, x, y, w, h, DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
}

const _availableSourcesCache = { key: '', sources: null };
const _pillWidthCache = {};
const _tfCache = {};

/**
 * Returns the measured pill width for a label (6.2).
 * One cache for the source pills, the CHORDS toggle and the mode buttons, keyed by the
 * label text AND the font family. The source pills used to cache the width on the source
 * object itself, which no font change could invalidate, so they clipped after a font
 * change while the other two pills resized correctly.
 * @param {string} text - Label text
 * @param {object} font - GDI font used for the measurement
 * @param {number} minWidth - Lower bound, including horizontal padding
 * @returns {number} Pill width in pixels
 */
function pillWidth(text, font, minWidth) {
    const key = text + '|' + (CONFIG.fontFamily || '');
    let w = _pillWidthCache[key];
    if (w === undefined) {
        w = Math.max(getMeasureGraphics().CalcTextWidth(text, font) + _scale(15), minWidth);
        _pillWidthCache[key] = w;
    }
    return w;
}

/**
 * Returns a memoized fb.TitleFormat for an expression (6.0).
 * Every fb.TitleFormat() call builds and compiles an object, and the metadata
 * helpers below run per track change - and twice per handle in
 * markTracksInstrumental()/unmarkTracksInstrumental(). The expression string is
 * itself the cache key, so CONFIG-driven expressions (album-art track text,
 * auto-search skip query) re-create the object automatically when they change.
 * @param {string} expr - TitleFormat expression
 * @returns {object} Cached TitleFormat object
 */
function getTF(expr) {
    let tf = _tfCache[expr];
    if (!tf) { tf = fb.TitleFormat(expr); _tfCache[expr] = tf; }
    return tf;
}

// --- Per-track state reset ---
// Factory functions, not shared object literals: Object.assign copies references, so reused
// containers let the translation/romaji caches and the in-flight request map bleed across tracks.
function newLyricState() {
    return {
        lyrics: [],
        isSynced: false,
        // LRC [offset:±ms] of the currently loaded lyric source, captured in cleanLrcText before
        // the metadata filter strips the tag. Reset with the rest of the lyric state.
        lrcOffsetMs: 0,
        activeLineIdx: -1,
        scrollY: 0,
        targetScrollY: 0,
        userScrollOverride: false,
        userScrollResumeTimeout: null,
        autoScrollResumeTimeout: null,
        autoScrollStartTime: 0,
        autoScrollStartY: 0,
        autoScrollPixelsPerMs: 0,
        autoScrollMaxScroll: 0,
        autoScrollTickMs: 0,
        autoScrollTickTime: 0
    };
}

function newChordState() {
    return {
        chordViewActive: false,
        chordViewRequested: false,
        chordSourceRestore: null,
        chordData: null,
        chordSearchResults: null,
        hasChordSource: false,
        chordScrollY: 0,
        chordTargetScrollY: 0,
        chordSmoothScrollTimer: null,
        chordAutoScrollTimer: null,
        chordAutoScrollPaused: false,
        chordAutoScrollResumeTimeout: null,
        chordAutoScrollStartTime: 0,
        chordAutoScrollStartY: 0,
        chordAutoScrollPixelsPerMs: 0,
        chordAutoScrollMaxScroll: 0,
        chordAutoScrollTickMs: 0,
        chordAutoScrollTickTime: 0,
        batchChordActive: false,
        batchChordQueue: [],
        batchChordTotal: 0,
        batchChordDone: 0,
        batchChordOk: 0,
        batchChordFail: 0,
        batchChordTimer: null
    };
}

function newTranslationState() {
    return {
        translationCache: {},
        romajiCache: {},
        translationQueue: [],
        translationInFlightKeys: new Set(),
        translationInFlight: 0,
        translationAttempted: false,
        translationQueueTimer: null
    };
}

function newUiState() {
    return {
        statusMessage: '',
        statusTimer: null,
        sourceLabelsRects: [],
        sourceLabelsOpacity: 255,
        sourceLabelsFadeTimeout: null,
        sourceLabelsFadeInterval: null,
        sourceLabelsVisible: true,
        modeBtnRects: [],
        bottomActionRects: [],
        lastMouseX: 0,
        lastMouseY: 0
    };
}

function newMetaState() {
    return {
        trackInfo: null,
trackMeta: { genre: '', date: '', isInstrumental: false, albumArtViewLine1: '', albumArtViewLine2: '', hasLocalChords: false, localChordPath: '' },
        extractedAccentColor: null,
        extractedAccentColors: [],
        isTrackInfo: false,
        hasLyricSource: false,
        lyricsViewOverride: false,
        albumArtViewOverride: false,
        viewBeforeChords: 'lyrics',
        albumArtHandle: null,
        currentSourceLabel: '',
        availableSources: [],
        currentSourceIndex: -1,
        pendingRequests: {},
        searchResults: null,
        headerLines: []
    };
}

function clearNamedTimer(name) {
    if (!state[name]) return;
    if (name.indexOf('Interval') >= 0) window.ClearInterval(state[name]);
    else window.ClearTimeout(state[name]);
    state[name] = null;
}

function clearAllNamedTimers() {
    clearNamedTimer('statusTimer');
    clearNamedTimer('sourceLabelsFadeTimeout');
    clearNamedTimer('sourceLabelsFadeInterval');
    clearNamedTimer('translationQueueTimer');
    clearNamedTimer('autoScrollResumeTimeout');
    clearNamedTimer('chordAutoScrollResumeTimeout');
    clearNamedTimer('layoutTimer');
    clearNamedTimer('userScrollResumeTimeout');
    // smoothScrollTimer/chordSmoothScrollTimer are SetInterval handles: stop them through
    // their own helpers so the matching clear function is used (ClearTimeout on an
    // interval handle is not reliable) and so no scroll driver survives a reset/unload.
    stopSmoothScroll();
    stopChordSmoothScroll();
    clearNamedTimer('batchChordTimer');
}
function evaluateInstrumental(handle) {
    if (!handle) return false;
    const g = getTF('%genre%').EvalWithMetadb(handle) || '';
    const tokens = g.split(/[;,\/\\|]+/).map(function(s) { return s.trim().toLowerCase(); }).filter(function(s) { return s.length > 0; });
    for (let i = 0; i < tokens.length; i++) {
        if (tokens[i].indexOf('instrumental') !== -1) return true;
    }
    const extra = (CONFIG.albumArtViewExtraGenres || '').split(';').map(function(s) { return s.trim().toLowerCase(); }).filter(function(s) { return s.length > 0; });
    for (let i = 0; i < tokens.length; i++) {
        if (extra.indexOf(tokens[i]) !== -1) return true;
    }
    // Legacy custom tag for tracks marked by older versions
    const legacy = getTF('%LYRIC_VIEW_INSTRUMENTAL%').EvalWithMetadb(handle);
    if (legacy && legacy === '1') return true;
    return false;
}

// Chord file extensions recognized for a track, in load-priority order. guitar-pro-tab-and-pdf-viewer.js
// treats .chordpro and .chordtab as the same kind of chord file; this panel does the same.
// Kept in priority order so findLocalChordFile() is deterministic when both exist.
const LOCAL_CHORD_EXTS = ['.chordpro', '.chordtab'];

/**
 * Returns the path of a track's local chord file, or null.
 * @param {?object} h - Track handle
 * @returns {?string} Full path, or null when the track has no chord file
 */
function findLocalChordFile(h) {
    if (!h || !h.Path) return null;
    const p = splitPathToBase(h.Path);
    for (let i = 0; i < LOCAL_CHORD_EXTS.length; i++) {
        const candidate = p.dir + p.baseName + LOCAL_CHORD_EXTS[i];
        if (utils.FileExists(candidate)) return candidate;
    }
    return null;
}

// Precompute per-track foobar2000 metadata once per track so paint functions never call
// fb.TitleFormat(...).EvalWithMetadb() on a per-frame basis (a very expensive operation).
function refreshTrackMeta(handle) {
    if (!handle) {
        state.trackMeta = { genre: '', date: '', isInstrumental: false, albumArtViewLine1: '', albumArtViewLine2: '', hasLocalChords: false, localChordPath: '' };
        state.headerLines = [];
        return;
    }
    state.trackMeta.genre = getTF('%genre%').EvalWithMetadb(handle) || '';
    state.trackMeta.date = getTF('%date%').EvalWithMetadb(handle) || '';
    // was isGenreInstrumental(handle), which memoized per path in a cache
    // this function invalidated for the same path on every call - a write-only
    // cache that grew by one entry per track played.
    state.trackMeta.isInstrumental = evaluateInstrumental(handle);
    state.trackMeta.albumArtViewLine1 = getTF(CONFIG.albumArtViewTrackTextLine1).EvalWithMetadb(handle) || '';
    state.trackMeta.albumArtViewLine2 = getTF(CONFIG.albumArtViewTrackTextLine2).EvalWithMetadb(handle) || '';
    // probed once per track here, not per paint frame. The CHORDS pill visibility test
    // in paintSourceLabels reads this.
    state.trackMeta.localChordPath = findLocalChordFile(handle) || '';
    state.trackMeta.hasLocalChords = state.trackMeta.localChordPath !== '';
    state.headerLines = state.trackInfo ? buildHeaderLines(state.trackInfo) : [];
}

// Append "instrumental" as a genre token so future genre-based detection catches it
function markTracksInstrumental(handles) {
    if (!handles || handles.Count === 0) { setStatusMessage('No tracks to mark', 2000); return; }
    let count = 0;
    for (let i = 0; i < handles.Count; i++) {
        const h = handles[i];
        if (!h) continue;
        const g = getTF('%genre%').EvalWithMetadb(h) || '';
        const tokens = g.split(/[;,\/\\|]+/).map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
        const has = tokens.some(function(t) { return t.toLowerCase() === 'instrumental'; });
        if (!has) {
            tokens.push('instrumental');
            const single = new FbMetadbHandleList();
            single.Add(h);
            try {
                single.UpdateFileInfoFromJSON(JSON.stringify({ GENRE: tokens }));
                count++;
            } catch (e) { /* ignore individual failures */ }
        }
    }
    setStatusMessage(count > 0 ? ('Marked ' + count + ' track(s) as instrumental') : 'Already marked', 2000);
    refreshCurrentMetadb();
    rebuildLyrics();
    updateBackground(state.currentMetadb);
}

function unmarkTracksInstrumental(handles) {
    if (!handles || handles.Count === 0) { setStatusMessage('No tracks to unmark', 2000); return; }
    let count = 0;
    for (let i = 0; i < handles.Count; i++) {
        const h = handles[i];
        if (!h) continue;
        const g = getTF('%genre%').EvalWithMetadb(h) || '';
        const tokens = g.split(/[;,\/\\|]+/).map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
        const filtered = tokens.filter(function(t) { return t.toLowerCase() !== 'instrumental'; });
        if (filtered.length !== tokens.length) {
            const single = new FbMetadbHandleList();
            single.Add(h);
            try {
                single.UpdateFileInfoFromJSON(JSON.stringify({ GENRE: filtered }));
                count++;
            } catch (e) { /* ignore individual failures */ }
        }
    }
    setStatusMessage(count > 0 ? ('Unmarked ' + count + ' track(s)') : 'None were marked', 2000);
    refreshCurrentMetadb();
    rebuildLyrics();
    updateBackground(state.currentMetadb);
}

function markAsInstrumental() {
    if (!state.currentMetadb) { setStatusMessage('No track selected', 2000); return; }
    const list = new FbMetadbHandleList();
    list.Add(state.currentMetadb);
    markTracksInstrumental(list);
}

function unmarkInstrumental() {
    if (!state.currentMetadb) { setStatusMessage('No track selected', 2000); return; }
    const list = new FbMetadbHandleList();
    list.Add(state.currentMetadb);
    unmarkTracksInstrumental(list);
}

function isExplicitlyMarkedInstrumental(handle) {
    if (!handle) return false;
    const g = getTF('%genre%').EvalWithMetadb(handle) || '';
    const tokens = g.split(/[;,\/\\|]+/).map(function(s) { return s.trim().toLowerCase(); }).filter(function(s) { return s.length > 0; });
    if (tokens.indexOf('instrumental') !== -1) return true;
    return getTF('%LYRIC_VIEW_INSTRUMENTAL%').EvalWithMetadb(handle) === '1';
}

function splitPathToBase(fullPath) {
    const lastSlash = fullPath.lastIndexOf('\\');
    // The extension separator must belong to the FILE NAME. A dotted folder name puts the
    // last dot BEFORE the last slash, and substring() swaps its arguments when start > end -
    // which turned C:\my.dir\track into baseName ".dir\" and ext ".dir\track", so every
    // sidecar path derived from it (chord/lyric save, translation save) pointed at garbage.
    //
    // The dot also has to be the LAST one of the name, not the first: a title like
    // "04. Boxing Day" put the first dot right after "04", so baseName came out as "04" and
    // the chord sheet was saved as 04.chordpro. `dot > nameStart` keeps a dot that belongs to
    // a folder, and extensionless or dotfile names, from being read as an extension.
    const nameStart = lastSlash >= 0 ? lastSlash + 1 : 0;
    const dot = fullPath.lastIndexOf('.');
    const hasExt = dot > nameStart;
    return {
        dir: nameStart > 0 ? fullPath.substring(0, nameStart) : '',
        baseName: hasExt ? fullPath.substring(nameStart, dot) : fullPath.substring(nameStart),
        ext: hasExt ? fullPath.substring(dot) : ''
    };
}

// --- Text file reading (6.2) ---
// Lyric files are not reliably UTF-8: Japanese and Chinese libraries commonly ship
// Shift-JIS / GBK .lrc files, and utils.ReadUTF8 decoded those as mojibake. utils.ReadTextFile
// (JSplitter 4.2.2) accepts a codepage, where 0 runs the host charset detection. Detection is
// slow, so it runs only after the cheap UTF-8 read produced replacement characters, and the
// verdict is remembered per path.
const _needsAutodetect = {};

function readTextFileSmart(path) {
    if (!path) return '';
    const key = path.toLowerCase();
    if (_needsAutodetect[key]) return utils.ReadTextFile(path, 0);
    const text = utils.ReadTextFile(path);
    if (text && text.indexOf('\uFFFD') >= 0) {
        _needsAutodetect[key] = true;
        return utils.ReadTextFile(path, 0);
    }
    return text;
}

// the translation sidecar is JSON written by saveTranslationsToDisk(). The BOM is
// stripped on write, and ReadTextFile also strips a matching BOM, so JSON.parse is safe.
function writeTextFileNoBom(path, content) {
    utils.WriteTextFile(path, content, false);
}

function getAllAvailableSources(handle) {
    if (!handle) return [];
    const cacheKey = handle.Path + '|' + CONFIG.sourceMode + '|' + (CONFIG.translationLang || 'en');
    if (_availableSourcesCache.key === cacheKey && _availableSourcesCache.sources) {
        return _availableSourcesCache.sources;
    }
    const sources = [];
    let tagLyrics = getTF('%lyrics%').EvalWithMetadb(handle);
    if (!tagLyrics || tagLyrics === '?') {
        tagLyrics = getTF('%unsynced lyrics%').EvalWithMetadb(handle);
    }
    if (tagLyrics && tagLyrics !== '?') {
        sources.push({ type: 'tag', label: '[Tag]', text: tagLyrics });
    }
    const p = splitPathToBase(handle.Path);
    const lrcPath = p.dir + p.baseName + '.lrc';
    const txtPath = p.dir + p.baseName + '.txt';
    if (utils.FileExists(lrcPath)) {
        const text = readTextFileSmart(lrcPath);
        if (text) sources.push({ type: 'lrc', label: '[LRC]', text: text });
    }
    if (utils.FileExists(txtPath)) {
        const text = readTextFileSmart(txtPath);
        if (text) sources.push({ type: 'txt', label: '[TXT]', text: text });
    }
    _availableSourcesCache.key = cacheKey;
    _availableSourcesCache.sources = sources;
    // translation sidecars are discovered by name only (a memoized directory listing),
    // then read, JSON-parsed and rebuilt into an LRC in a one-shot Worker. Doing that inline
    // blocked the track change on a full file read plus a JSON parse per sidecar. The Worker
    // result is applied asynchronously and appends the [LANG] source.
    loadTranslationSidecarsAsync(handle, cacheKey, findTranslationSidecarFiles(handle.Path));
    return sources;
}

// Per-directory file listing memo (6.0). findTranslationSidecarFiles() ran
// utils.Glob(dir + '*.*'), enumerating the whole track folder, and
// getAllAvailableSources() reaches it on every track change. The per-path cache
// only helps on a path repeat, so a 12-track album folder was enumerated 12
// times. The expensive part is the enumeration, so the whole directory's file
// names are memoized once and the (cheap) per-track filter runs against that.
// Every sidecar write/delete invalidates the directory (see
// saveTranslationsToDisk and deleteTranslationSidecars).
//
// The Glob is kept rather than replaced with targeted FileExists probes, because
// the [JA]/[PT] source pills depend on discovering every 2-5 letter language
// code, not just the currently configured one.
const _dirListingCache = {};

/** Drops the memoized listing for one directory. */
function invalidateDirListing(dir) {
    if (dir) delete _dirListingCache[dir.toLowerCase()];
}

/** Drops every memoized listing (script unload). */
function clearDirListingCache() {
    Object.keys(_dirListingCache).forEach(function(k) { delete _dirListingCache[k]; });
}

/**
 * Returns the memoized file names in a directory, enumerating it on first use.
 * The returned array is shared - callers must treat it as read-only.
 *
 * 6.2: a failed enumeration is no longer cached. Caching the partial (usually empty) list
 * from a failing utils.Glob() disabled sidecar discovery for that folder until some
 * unrelated save happened to invalidate it.
 * @param {string} dir - Directory path (with trailing separator)
 * @returns {Array<string>} File names, or an empty array if the listing failed
 */
function getDirListing(dir) {
    const key = dir.toLowerCase();
    const cached = _dirListingCache[key];
    if (cached !== undefined) return cached;
    const names = [];
    let complete = false;
    try {
        const files = utils.Glob(dir + '*.*');
        for (let i = 0; i < files.length; i++) names.push(files[i]);
        complete = true;
    } catch (e) {
        complete = false;
    }
    if (complete) _dirListingCache[key] = names;
    return names;
}

/**
 * Finds translation sidecars for a track: <base>.<lang>.(lrc|txt).
 * @param {string} fullPath - Track file path
 * @returns {Array<{path: string, name: string, lang: string}>} Sidecar descriptors
 */
function findTranslationSidecarFiles(fullPath) {
    const p = splitPathToBase(fullPath);
    const dir = p.dir || (fullPath.substring(0, fullPath.lastIndexOf('\\') + 1));
    const re = /^(.+)\.([a-z]{2,5})\.(lrc|txt)$/i;
    const base = p.baseName.toLowerCase();
    const results = [];
    const listing = getDirListing(dir);
    for (let i = 0; i < listing.length; i++) {
        const full = listing[i];
        const fname = full.substring(full.lastIndexOf('\\') + 1);
        const m = re.exec(fname);
        if (!m) continue;
        if (m[1].toLowerCase() !== base) continue;
        results.push({ path: full, name: fname, lang: m[2].toLowerCase() });
    }
    return results;
}

function getTranslationSidecarPath(fullPath, lang, isLrc) {
    const p = splitPathToBase(fullPath);
    const ext = isLrc ? 'lrc' : 'txt';
    return p.dir + p.baseName + '.' + lang + '.' + ext;
}

/**
 * Reads, parses and converts every translation sidecar of the current track in a
 * one-shot Worker (JSplitter 4.2.2 Worker.RunAsync).
 *
 * Only the cheap part - the file names, matched by a memoized directory listing - runs on
 * the panel thread. Reading the files, JSON.parse and rebuilding the LRC are the parts that
 * block a track change, so they run in the Worker. The panel-side conversion helper that
 * used to do this is gone: a Worker callback is recreated from its source in the Worker
 * realm and cannot call panel functions, so the (tiny) timestamp conversion is inlined.
 *
 * The result is discarded when the cache key or the track changed meanwhile.
 * @param {object} handle - Track the sources were built for
 * @param {string} cacheKey - Source cache key the caller is building
 * @param {Array<{path: string, lang: string}>} files - Sidecar descriptors
 */
function loadTranslationSidecarsAsync(handle, cacheKey, files) {
    if (!files || files.length === 0) return;
    const generation = state.trackGeneration;
    const targets = files.map(function(f) { return { path: f.path, lang: f.lang }; });
    let worker = null;
    try {
        worker = Worker.RunAsync(function(sidecars) {
            const out = [];
            for (let i = 0; i < sidecars.length; i++) {
                const sidecar = sidecars[i];
                let data = null;
                try {
                    const raw = utils.ReadTextFile(sidecar.path);
                    if (raw) data = JSON.parse(raw);
                } catch (e) {
                    data = null;
                }
                if (!data || !Array.isArray(data.entries) || data.entries.length === 0) continue;
                const entries = data.entries;
                const lines = [];
                for (let j = 0; j < entries.length; j++) {
                    const e = entries[j];
                    const text = (e.translation && e.translation.trim() !== '') ? e.translation : (e.original || '');
                    if (!text) continue;
                    if (data.synced && e.time >= 0) {
                        // Centisecond rounding first, so 59.999 s carries to [01:00.00] instead of
                        // the invalid [00:60.00] that `(totalSec % 60).toFixed(2)` produced.
                        // Inlined rather than shared: this callback is recreated inside the Worker
                        // realm by Worker.RunAsync and cannot close over panel-scope helpers.
                        const centis = Math.round(Math.max(0, e.time) / 10);
                        const mins = Math.floor(centis / 6000);
                        const secs = ((centis % 6000) / 100).toFixed(2);
                        lines.push('[' + String(mins).padStart(2, '0') + ':' + String(secs).padStart(5, '0') + ']' + text);
                    } else {
                        lines.push(text);
                    }
                }
                out.push({ path: sidecar.path, lang: sidecar.lang, entries: entries, text: lines.join('\r\n') });
            }
            return out;
        }, targets);
    } catch (e) {
        return;
    }
    worker.then(function(results) {
        if (!results || results.length === 0) return;
        if (_availableSourcesCache.key !== cacheKey) return;
        if (!state.currentMetadb || !state.currentMetadb.Compare(handle)) return;
        if (generation !== state.trackGeneration) return;
        const currentLang = (CONFIG.translationLang || 'en').toLowerCase();
        results.forEach(function(r) {
            // Idempotent: rebuildLyrics() can run several times for the same track (every
            // on_size() event does), which would otherwise append the [LANG] source twice.
            if (state.availableSources.some(function(s) { return s.type === 'translation' && s.lang === r.lang; })) return;
            // Silent cache: pre-populate translationCache so no network is needed this load
            if (r.lang === currentLang) {
                r.entries.forEach(function(e) {
                    if (e.original && e.translation) {
                        state.translationCache[canonicalLineKey(e.original)] = e.translation;
                    }
                });
            }
            // Selectable source: build an LRC/TXT of the translations
            state.availableSources.push({
                type: 'translation',
                label: '[' + r.lang.toUpperCase() + ']',
                lang: r.lang,
                text: r.text
            });
        });
        _availableSourcesCache.sources = state.availableSources.slice();
        // The sidecar supplied the cached translations for lines already on screen, so apply
        // them without re-running the request pass (which would cancel a running batch).
        applyCachedTranslations();
        window.Repaint();
    }).catch(function() { /* Worker start/parse failure: the sidecar is simply not offered */ });
}

/**
 * Fills in translations that are already in the cache, without touching the request queue.
 * @returns {number} Number of lines updated
 */
function applyCachedTranslations() {
    let applied = 0;
    state.lyrics.forEach(function(line) {
        if (line.translation || !hasJapaneseText(line.text)) return;
        const cached = state.translationCache[canonicalLineKey(line.text)];
        if (!cached) return;
        line.translation = cached;
        line.transStatus = 'done';
        applied++;
    });
    return applied;
}

function saveTranslationsToDisk() {
    if (!CONFIG.saveTranslation || !CONFIG.showTranslation || !state.currentMetadb || !state.translationAttempted) return;
    const lang = (CONFIG.translationLang || 'en').toLowerCase();
    const entries = [];
    state.lyrics.forEach(function(line) {
        if (line.transStatus === 'done' && line.translation && line.translation.trim() !== '') {
            entries.push({ time: (line.time !== undefined ? line.time : -1), original: line.text || '', translation: line.translation });
        }
    });
    if (entries.length === 0) return;
    const isLrc = state.isSynced;
    const path = getTranslationSidecarPath(state.currentMetadb.Path, lang, isLrc);
    const payload = JSON.stringify({ lang: lang, synced: isLrc, entries: entries });
    try {
        writeTextFileNoBom(path, payload);
        // the sidecar discovery memo would otherwise not see the new file
        invalidateDirListing(splitPathToBase(state.currentMetadb.Path).dir);
        setStatusMessage('Translation saved (' + lang + ')', 2000);
    } catch (e) {
        setStatusMessage('Translation save failed', 3000);
    }
}

function deleteTranslationSidecars(fullPath) {
    if (!fullPath) return;
    const files = findTranslationSidecarFiles(fullPath);
    files.forEach(function(f) {
        try { if (utils.FileExists(f.path)) utils.RemovePath(f.path); } catch (e) { /* ignore */ }
    });
    // the removals above must not stay visible in the discovery memo
    invalidateDirListing(splitPathToBase(fullPath).dir);
}



// --- Fade Helpers ---
function calculateFadeOpacity(drawY, lineHeight, containerHeight, fadeHeight) {
    if (drawY < fadeHeight) {
        return Math.min(255, Math.max(0, Math.round(255 * (drawY + lineHeight) / fadeHeight)));
    }
    if (drawY > containerHeight - fadeHeight) {
        return Math.min(255, Math.max(0, Math.round(255 * (containerHeight - drawY) / fadeHeight)));
    }
    return 255;
}

// --- Track Info Cache ---
function refreshTrackInfo() {
    if (!state.currentMetadb) { state.trackInfo = null; return; }
    const artist = getTF('%artist%').EvalWithMetadb(state.currentMetadb);
    const title = getTF('%title%').EvalWithMetadb(state.currentMetadb);
    const album = getTF('%album%').EvalWithMetadb(state.currentMetadb);
    const durationRaw = getTF('%length_seconds%').EvalWithMetadb(state.currentMetadb);
    const duration = parseFloat(durationRaw);
    if (!artist || artist === '?' || !title || title === '?') {
        state.trackInfo = null;
        return;
    }
    state.trackInfo = { 
        artist, 
        title, 
        album: album === '?' ? '' : album, 
        duration: isNaN(duration) ? 0 : duration 
    };
}

function refreshCurrentMetadb() {
    if (!state.currentMetadb) return;
    const path = state.currentMetadb.Path;
    let fresh = (CONFIG.sourceMode === 0) ? fb.GetNowPlaying() : fb.GetFocusItem();
    if (!fresh || fresh.Path !== path) {
        const lib = fb.GetLibraryItems();
        for (let i = 0; i < lib.Count; i++) {
            if (lib[i].Path === path) { fresh = lib[i]; break; }
        }
    }
    if (fresh && fresh.Path === path) state.currentMetadb = fresh;
}

// the handle argument was never used - the function always returns the cached
// trackInfo for the current track - so it is gone from the signature and the call sites.
function getTrackInfo() {
    return state.trackInfo;
}

// --- Accent Color Helpers ---
// Minimum luminance distance an album-art accent must hold from the surface behind it.
// getLuminance() is this panel's own 0.299/0.587/0.114 scale, so these values are not
// interchangeable with the WCAG numbers used by fluent-control-panel.js.
const ACCENT_MIN_CONTRAST = 0.3;
const ACCENT_LIFT_RATIO = 4;
const ACCENT_SHADE_STEPS = 12;

function getLuminance(color) {
    const r = (color >> 16) & 0xFF;
    const g = (color >> 8) & 0xFF;
    const b = color & 0xFF;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function getSaturation(color) {
    const r = (color >> 16) & 0xFF;
    const g = (color >> 8) & 0xFF;
    const b = color & 0xFF;
    const max = Math.max(r, g, b) / 255;
    const min = Math.min(r, g, b) / 255;
    if (max === min) return 0;
    const l = (max + min) / 2;
    const d = max - min;
    return l > 0.5 ? d / (2 - max - min) : d / (max + min);
}

function isNearBlackOrWhite(color, thresholdLow, thresholdHigh) {
    const lum = getLuminance(color);
    return lum < thresholdLow || lum > thresholdHigh;
}

function scoreAccentColor(color, bgLuminance) {
    const sat = getSaturation(color);
    const satScore = sat * 3;
    const lum = getLuminance(color);
    let contrastScore;
    if (bgLuminance < 0.5) {
        contrastScore = Math.min(1, lum * 2) * 2;
    } else {
        contrastScore = lum * 3;
    }
    return satScore + contrastScore;
}

/** Linear channel mix between two ARGB colors. */
function blendColors(c1, c2, t) {
    const r = Math.round(((c1 >> 16) & 0xFF) * (1 - t) + ((c2 >> 16) & 0xFF) * t);
    const g = Math.round(((c1 >> 8) & 0xFF) * (1 - t) + ((c2 >> 8) & 0xFF) * t);
    const b = Math.round((c1 & 0xFF) * (1 - t) + (c2 & 0xFF) * t);
    return RGB(r, g, b);
}

/**
 * Moves a color away from the backdrop until it clears ACCENT_MIN_CONTRAST.
 *
 * Scaling all channels equally preserves the hue and the relative R/G/B balance, so a dark
 * blue stays blue instead of turning gray. A light backdrop needs a darker accent and a dark
 * one a lighter accent, so the scaling direction follows the backdrop. When channel scaling
 * alone cannot clear the bar (deep near-black art), the color is blended towards the
 * direction's extreme instead.
 *
 * @param {number} col Unsigned ARGB color from a color scheme
 * @param {number} bgLuminance Luminance of the surface the accent is drawn on
 * @returns {number} ARGB color clearing ACCENT_MIN_CONTRAST from bgLuminance
 */
function liftAccentContrast(col, bgLuminance) {
    const r = (col >> 16) & 0xFF;
    const g = (col >> 8) & 0xFF;
    const b = col & 0xFF;
    if (bgLuminance >= 0.5) {
        const target = bgLuminance - ACCENT_MIN_CONTRAST;
        let lo = 0, hi = 1;
        for (let i = 0; i < ACCENT_SHADE_STEPS; i++) {
            const mid = (lo + hi) / 2;
            if (getLuminance(RGB(Math.round(r * mid), Math.round(g * mid), Math.round(b * mid))) <= target) lo = mid;
            else hi = mid;
        }
        return RGB(Math.round(r * lo), Math.round(g * lo), Math.round(b * lo));
    }
    const target = bgLuminance + ACCENT_MIN_CONTRAST;
    const max = Math.max(r, g, b);
    if (max === 0) return RGB(255, 255, 255);
    const ratio = Math.min(ACCENT_LIFT_RATIO, 255 / max);
    const lifted = RGB(Math.min(255, Math.round(r * ratio)), Math.min(255, Math.round(g * ratio)), Math.min(255, Math.round(b * ratio)));
    if (getLuminance(lifted) >= target) return lifted;
    const white = RGB(255, 255, 255);
    let lo = 0, hi = 1;
    for (let i = 0; i < ACCENT_SHADE_STEPS; i++) {
        const mid = (lo + hi) / 2;
        if (getLuminance(blendColors(lifted, white, mid)) >= target) hi = mid;
        else lo = mid;
    }
    return blendColors(lifted, white, hi);
}

function pickBestAccentColor(colors, bgLuminance) {
    let bestColor = colors[0];
    let bestScore = -1;
    for (let i = 0; i < colors.length; i++) {
        const score = scoreAccentColor(colors[i], bgLuminance);
        if (score > bestScore) { bestScore = score; bestColor = colors[i]; }
    }
    return bestColor;
}

function getRandomAccentColor() {
    if (!state.extractedAccentColors || state.extractedAccentColors.length === 0) return null;
    const idx = Math.floor(Math.random() * state.extractedAccentColors.length);
    return state.extractedAccentColors[idx];
}

function extractAccentColor(image) {
    if (!CONFIG.useAccentColor) return;
    try {
        const scheme = JSON.parse(image.GetColourSchemeJSONV2(10, 0.1));
        if (scheme && scheme.length > 0) {
            const bgLum = getLuminance(state.colors.bg);
            const validColors = scheme.map(function (c) { return c.col; }).filter(function (col) { return !isNearBlackOrWhite(col, 0.1, 0.9); });
            // scoreAccentColor() is saturation-led and its contrast term is capped at luminance
            // 0.5, so a dark saturated cluster can outrank a readable mid-tone and the highlight
            // ends up too dark to read. Only colors that clear the backdrop compete for the pick.
            const readable = validColors.filter(function (col) {
                return Math.abs(getLuminance(col) - bgLum) >= ACCENT_MIN_CONTRAST;
            });
            let palette;
            if (readable.length > 0) {
                palette = readable;
            } else {
                // Monochrome or very dark art: lift the usable colors clear of the backdrop
                // instead of leaving a hue that vanishes against the background.
                const usable = validColors.length > 0 ? validColors : [scheme[0].col];
                palette = usable.map(function (col) { return liftAccentContrast(col, bgLum); });
            }
            state.extractedAccentColor = pickBestAccentColor(palette, bgLum);
            // Distinct grays converge on the same shade once scaled, and identical entries would
            // make the random accent pick the same color every time.
            const seen = new Set();
            state.extractedAccentColors = palette.filter(function (col) {
                if (seen.has(col)) return false;
                seen.add(col);
                return true;
            });
        } else {
            state.extractedAccentColor = null;
            state.extractedAccentColors = [];
        }
    } catch (e) {

        state.extractedAccentColor = null;
        state.extractedAccentColors = [];
    }
    updateColors();
}

// Light-theme hues. The color pickers default to light-on-dark values that are illegible on the
// light backdrop, so these dark defaults are used in the Light palette; CONFIG.colorNormal /
// colorHighlight / headerColor still drive Dark mode.
const LIGHT_TEXT = RGB(45, 45, 45);
const DARK_ACCENT = RGB(69, 120, 228); 
// Exposed from updateColors() so painters (e.g. paintAlbumArtView) can branch on Light mode.
let themeIsLight = false;

/**
 * Recomputes the derived color set from the active theme and the extracted accent.
 * @param {boolean} [skipRepaint] - True when the caller is on_size(), which must not repaint
 */
function updateColors(skipRepaint) {
    const isDUI = window.InstanceType === 1;
    let currentTheme = CONFIG.themeMode;
    if (CONFIG.themeMode === 2) {
        if (typeof window.IsDark === 'boolean') {
            currentTheme = window.IsDark ? 0 : 1;
        } else {
            const sysBg = isDUI ? window.GetColourDUI(1) : window.GetColourCUI(3);
            const luminance = 0.299 * ((sysBg >> 16) & 0xFF) + 0.587 * ((sysBg >> 8) & 0xFF) + 0.114 * (sysBg & 0xFF);
            currentTheme = (luminance < 128) ? 0 : 1;
        }
    }
    if (currentTheme === 1) {
        state.colors.bg = RGB(250, 250, 250);
        state.colors.txt = LIGHT_TEXT;
        state.colors.highlight = DARK_ACCENT;
        state.colors.header = LIGHT_TEXT;
        state.colors.overlay = RGBA(255, 255, 255, 180);
    } else {
        state.colors.bg = RGB(20, 20, 20);
        state.colors.txt = CONFIG.colorNormal;
        state.colors.highlight = CONFIG.colorHighlight;
        state.colors.header = CONFIG.headerColor;
        state.colors.overlay = RGBA(0, 0, 0, 160);
    }
    themeIsLight = (currentTheme === 1);
    if (CONFIG.useAccentColor && state.extractedAccentColor) {
        if (state.useRandomAccent && state.extractedAccentColors.length > 0) {
            const randomColor = getRandomAccentColor();
            state.colors.highlight = randomColor || state.extractedAccentColor;
        } else {
            state.colors.highlight = state.extractedAccentColor;
        }
    }
    // An image-extracted accent can still land too light to read on a light backdrop; force the
    // dark accent in Light theme so the active-line highlight stays legible.
    if (currentTheme === 1 && getLuminance(state.colors.highlight) > 0.5) {
        state.colors.highlight = DARK_ACCENT;
    }
    // Repainting from on_size() is forbidden, and updateLayout() already honors a
    // skipRepaint flag. This unconditional repaint silently defeated it, so every resize
    // event repainted the blurred background plus the entire wrapped lyric block.
    if (!skipRepaint) window.Repaint();
}

// --- Header Formatting (DRY: extracted from on_paint duplicates) ---
function buildHeaderLines(info) {
    if (!info) return [];
    const dateVal = state.trackMeta.date;
    const genreVal = state.trackMeta.genre;
    const fmt = function(s) {
        if (!s) return '';
        return s.replace(/%artist%/g, info.artist || '')
            .replace(/%title%/g, info.title || '')
            .replace(/%album%/g, info.album || '')
            .replace(/%date%/g, dateVal)
            .replace(/%genre%/g, genreVal);
    };
    const splitFormat = function(s) {
        return fmt(s).split(/\r?\n|\\n/).map(function(part) { return part.trim(); }).filter(function(part) { return part.length > 0; });
    };
    let lines = [];
    if (CONFIG.headerLine1Format || CONFIG.headerLine2Format) {
        if (CONFIG.headerLine1Format) lines = lines.concat(splitFormat(CONFIG.headerLine1Format));
        const l2fmt = (CONFIG.headerLine2Format && CONFIG.headerLine2Format.trim() !== '') ? CONFIG.headerLine2Format : '%title%';
        lines = lines.concat(splitFormat(l2fmt));
    } else {
        lines = fmt(CONFIG.headerFormat).split('\n');
    }
    if (CONFIG.showHeaderLine3) {
        lines = lines.concat(splitFormat(CONFIG.headerFormatLine3));
    }
    return lines;
}

// Height reserved above the lyrics area for the header block (0 when hidden or not drawn).
// Used both to position the header above the first lyric line and to push unsynced
// lyrics down so they start below the header instead of overlapping them.
//
// Sums the per-line heights from the fonts that are actually drawn, not from
// CONFIG.headerFontSize — a larger custom header-line font would under-report the block.
function getHeaderReservedHeight() {
    if (!CONFIG.showHeader) return 0;
    if (state.isTrackInfo || !state.headerLines || state.headerLines.length === 0) return 0;
    let height = 0;
    for (let i = 0; i < state.headerLines.length; i++) height += getHeaderLineHeight(i);
    return height + (CONFIG.headerPadding >= 0 ? CONFIG.headerPadding : _scale(7.5));
}

/**
 * Returns the drawn height of one header line.
 * @param {number} idx - 0-based line index
 * @returns {number} Height in pixels
 */
function getHeaderLineHeight(idx) {
    return getHeaderLineSize(idx) * LAYOUT.headerLineHeightRatio;
}

/**
 * Returns the font size actually used for one header line.
 * @param {number} idx - 0-based line index
 * @returns {number} Font size in pixels
 */
function getHeaderLineSize(idx) {
    if (idx === 0 && state.headerLine1) return state.headerLine1.size;
    if (idx === 1 && state.headerLine2) return state.headerLine2.size;
    return CONFIG.headerFontSize || 22;
}

// --- Font Helpers ---
/**
 * Creates a GDI font, falling back to the interface's own font.
 *
 * gdi.Font() returns null for a family that is not installed, and every one of these fonts
 * is drawn unguarded from on_paint, which would throw on every frame. The GetFontCUI /
 * GetFontDUI pair each throw under the other interface, so both are guarded.
 * @param {string} family - Font family name
 * @param {number} size - Font size in pixels
 * @param {number=} style - Optional FontStyle, 1 = bold
 * @returns {?object} GDI font, or null when no interface font could be obtained
 */
function makeFont(family, size, style) {
    let font = null;
    try {
        font = (style === undefined) ? gdi.Font(family, size) : gdi.Font(family, size, style);
    } catch (e) {
        font = null;
    }
    if (font) return font;
    try {
        font = (window.InstanceType === 1) ? window.GetFontDUI(0) : window.GetFontCUI(0);
    } catch (e) {
        font = null;
    }
    return font;
}

/**
 * Resolves a "Name, Size" header-line font override to a GDI font and its size.
 * @param {string} spec - Comma-separated font name and size, may be empty
 * @returns {{font: ?object, size: number}} Font descriptor, falling back to the header font
 */
function resolveHeaderLineFont(spec) {
    const baseSize = CONFIG.headerFontSize || 22;
    if (!spec || spec.trim() === '') return { font: state.fontHeader, size: baseSize };
    const parsed = spec.split(',');
    if (parsed.length < 2) return { font: state.fontHeader, size: baseSize };
    const size = parseInt(parsed[1].trim()) || baseSize;
    return { font: makeFont(parsed[0].trim(), size), size: size };
}

/**
 * Returns the cache key covering every font-affecting setting.
 * @returns {string} Key string
 */
function buildFontKey() {
    return [
        CONFIG.fontFamily, CONFIG.fontSize,
        CONFIG.headerFontFamily, CONFIG.headerFontSize,
        CONFIG.headerLine1Font, CONFIG.headerLine2Font
    ].join('\u0001');
}

/**
 * Rebuilds the cached fonts (6.2).
 *
 * The fonts used to be rebuilt from updateLayout(), which on_size() calls on EVERY resize
 * event - a resize drag created eleven GDI fonts per event and could reach the Windows
 * font-count limit, after which gdi.Font() fails outright. The rebuild is now gated on a
 * font setting actually having changed, and on_font_changed / on_colours_changed (which the
 * panel did not implement at all) force one.
 *
 * Also pre-creates the shared measurement image, so nothing is allocated inside on_paint.
 * @param {boolean=} force - Rebuild even when no font setting changed
 * @returns {boolean} True when the fonts were rebuilt
 */
function refreshFonts(force) {
    const key = buildFontKey();
    // Gate on the key alone. The extra `&& state.fontMain` meant that when makeFont() returned
    // null - i.e. the Windows font ceiling had been reached, the exact moment this guard exists to
    // protect - the gate could never trip, so every updateLayout() rebuilt all eleven fonts.
    if (!force && key === state.fontKey) return false;
    state.fontKey = key;
    state.fontMain = makeFont(CONFIG.fontFamily, CONFIG.fontSize);
    state.fontHighlight = makeFont(CONFIG.fontFamily, CONFIG.fontSize, 1);
    state.fontHeader = makeFont(CONFIG.headerFontFamily, CONFIG.headerFontSize || 22);
    state.fontSub = makeFont(CONFIG.fontFamily, Math.max(6, CONFIG.fontSize - 3));
    state.fontMsg = makeFont('Segoe UI', CONFIG.fontSize + 2, 1);
    state.fontMeta = makeFont('Segoe UI', CONFIG.fontSize - 1, 1);
    const labelSize = 11;
    state.fontLabel = makeFont(CONFIG.fontFamily, labelSize, 1);
    state.fontModeBtn = makeFont(CONFIG.fontFamily, labelSize, 1);
    // Per-line header descriptors. The size travels with the font so that
    // getHeaderReservedHeight() sizes the block from what is really drawn.
    state.headerLine1 = resolveHeaderLineFont(CONFIG.headerLine1Font);
    state.headerLine2 = resolveHeaderLineFont(CONFIG.headerLine2Font);
    state.fontHeaderLine1 = state.headerLine1.font;
    state.fontHeaderLine2 = state.headerLine2.font;
    // Album-art-view track text: same family/size pair as the header, with the
    // '|| 22' guard the paint path used for a missing headerFontSize.
    state.fontAlbumArtText = makeFont(CONFIG.headerFontFamily, CONFIG.headerFontSize || 22);
    // The pill widths are measured with this graphics; drop them when the font changes.
    clearPillWidthCache();
    getMeasureGraphics();
    return true;
}

/** Drops every memoized pill width (font family changed). */
function clearPillWidthCache() {
    Object.keys(_pillWidthCache).forEach(function(k) { delete _pillWidthCache[k]; });
}

function updateLayout(allowAutoSearch, skipRepaint) {
    if (allowAutoSearch === undefined) allowAutoSearch = true;
    updateColors(skipRepaint);
    refreshFonts();
    rebuildLyrics(allowAutoSearch, skipRepaint);
    ensureAlbumArtViewCaches();
    if (!skipRepaint) window.Repaint();
}

function resizeIfValid(image, maxW, maxH) {
    if (!image || image.Width <= 0 || image.Height <= 0) return image;
    if (state.ww < LAYOUT.minWindowDimension || state.wh < LAYOUT.minWindowDimension) return image;
    const scale = Math.min(maxW / image.Width, maxH / image.Height, 1);
    if (scale > 0 && scale < 1) {
        return image.Resize(Math.round(image.Width * scale), Math.round(image.Height * scale), 2);
    }
    return image;
}

function blurImage(image) {
    if (!image) return null;
    try { image.StackBlur(CONFIG.blurRadius); } catch (e) { /* ignore */ }
    return image;
}

// --- Lyrics Parsing ---
// Matches a line that consists solely of an LRC metadata tag ([ti:], [ar:], [al:], [by:], [offset:], [kana:], ...) - i.e. a bracketed tag that is not a timestamp
const LRC_METADATA_TAG_REGEX = /^\s*\[(?!\d{1,2}:\d{1,2})[^\]]*\]\s*$/;

/**
 * Strip LRC metadata tag lines ([ti:], [kana:], etc.) from fetched lyrics text.
 * Timestamped lyric lines are left untouched.
 * @param {string} text Raw LRC text
 * @returns {string} Cleaned LRC text
 */
function cleanLrcText(text) {
    if (!text) return text;
    // Capture the offset BEFORE the tag is filtered out below, otherwise parseLyrics never
    // sees it and the whole file stays out of sync by that amount.
    const offset = extractLrcOffsetMs(text);
    if (offset) state.lrcOffsetMs = offset;
    const lines = text.split(/\r?\n/);
    const kept = lines.filter(function(line) { return !LRC_METADATA_TAG_REGEX.test(line); });
    return kept.join('\r\n').trim();
}

/**
 * Reads the LRC `[offset:±ms]` tag. Karaoke LRC files routinely ship one, and it used to be
 * matched by the metadata-tag filter and stripped without ever being applied - so every line
 * of such a file landed early by that amount and the sync highlight was wrong throughout.
 * Per the LRC convention a positive offset shifts the lyrics UP, i.e. it is subtracted.
 * @param {string} text Raw LRC text
 * @returns {number} Offset in milliseconds, 0 when absent
 */
function extractLrcOffsetMs(text) {
    if (!text) return 0;
    const m = text.match(/^\s*\[offset:\s*([+-]?\d+)\s*\]/im);
    return m ? (parseInt(m[1], 10) || 0) : 0;
}

function parseLyrics(text) {
    if (!text) return [];
    const lines = text.split(/\r?\n/);
    const result = [];
    // Hours are optional: [mm:ss.xx] and [hh:mm:ss.xx] are both in circulation. The optional
    // leading group is only consumed when a THIRD colon-separated field follows, so [01:02]
    // still reads as 1m02s.
    const multiLrcRegex = /^((?:\[(?:\d{1,3}:)?\d{1,2}:\d{1,2}(?:\.\d{1,3})?\])+)(.*)/;
    const singleTsRegex = /\[(?:(\d{1,3}):)?(\d{1,2}):(\d{1,2}(?:\.\d{1,3})?)\]/g;
    const offsetMs = extractLrcOffsetMs(text) || state.lrcOffsetMs || 0;
    let synced = false;

    for (let i = 0; i < lines.length; i++) {
        const trimmed = lines[i].trim();
        if (!trimmed) continue;
        const match = multiLrcRegex.exec(trimmed);
        if (match) {
            synced = true;
            const timestampsStr = match[1];
            const lineText = match[2].trim();
            singleTsRegex.lastIndex = 0;
            let tsMatch;
            while ((tsMatch = singleTsRegex.exec(timestampsStr)) !== null) {
                const hours = tsMatch[1] ? parseInt(tsMatch[1], 10) : 0;
                const timeMs = ((hours * 60 + parseInt(tsMatch[2], 10)) * 60 + parseFloat(tsMatch[3])) * 1000;
                result.push({ time: Math.max(0, timeMs - offsetMs), text: lineText });
            }
        } else if (!synced && !LRC_METADATA_TAG_REGEX.test(trimmed)) {
            // Once a timestamp has been seen, a non-matching line is dropped. That is
            // deliberate: an untimed line inside a synced set would sort to the top with
            // time -1 and render as a stray orphan above the synced block.
            result.push({ time: -1, text: trimmed });
        }
    }

    if (synced && result.length > 1) result.sort(function(a, b) { return a.time - b.time; });
    state.isSynced = synced;
    return result;
}

function detectSynced(text) {
    return /^\[(?:\d{1,3}:)?\d{1,2}:\d{1,2}(?:\.\d{1,3})?\]/.test(text.trim());
}

// ========== Chord Parsing ==========
/**
 * Parse UG chord format into structured sections.
 * UG format typically:
 * [Section Name]
 * Chord Chord Chord
 * Lyrics line
 * Chord Chord Chord
 * ...
 * @param {string} text Raw chord text from UG
 * @returns {object} { sections: Array<{name, lines}>, originalText: string }
 */
function parseChords(text) {
    if (!text) return { sections: [], originalText: '' };
    const lines = text.split(/\r?\n/);
    const sections = [];
    let currentSection = { name: '', lines: [] };
    // A chord line is chord TOKENS plus separators only. The previous test was a bare
    // /\b[A-G]...\b/ scan over the whole line, so an ordinary lyric line beginning with the
    // article "A" ("A thousand miles") was classified as a chord line and the line AFTER it
    // was consumed as that chord's lyrics - the visible lyric text was lost. Residual
    // characters that are not chord tokens and not punctuation mean the line is prose.
    const chordScan = /[A-G][#b]?(?:maj|min|m|dim|aug|sus|add)?\d*(?:\/[A-G][#b]?)?|(?:maj|min|dim|aug|sus|add)\d*/g;
    const isChordLine = function(line) {
        const remainder = line.replace(chordScan, '');
        if (remainder === line) return false;          // no chord token anywhere
        return remainder.replace(/[\s|:;,.\-()[\]{}]/g, '') === '';
    };

    lines.forEach(function(line) {
        const trimmed = line.trim();
        if (!trimmed) return;

        // Section header: [Verse], [Chorus], [Bridge], [Intro], [Outro], [Pre-Chorus], etc.
        if (/^\[.+\]$/.test(trimmed)) {
            if (currentSection.lines.length > 0) sections.push(currentSection);
            currentSection = { name: trimmed, lines: [] };
            return;
        }

        const hasChords = isChordLine(trimmed);

        if (hasChords) {
            // This is a chord line - next line might be lyrics
            currentSection.lines.push({ chords: trimmed, lyrics: null });
        } else if (currentSection.lines.length > 0 && !currentSection.lines[currentSection.lines.length - 1].lyrics) {
            // This is lyrics for previous chord line
            currentSection.lines[currentSection.lines.length - 1].lyrics = trimmed;
        } else {
            // Standalone lyrics line
            currentSection.lines.push({ chords: '', lyrics: trimmed });
        }
    });

    if (currentSection.lines.length > 0) sections.push(currentSection);
    return { sections: sections, originalText: text };
}

// ========== Kana → Romaji (inline Hepburn port, self-contained) ==========
const KANA_ROMAJI = {
    // gojūon base
    'あ':'a','い':'i','う':'u','え':'e','お':'o',
    'か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko',
    'さ':'sa','し':'shi','す':'su','せ':'se','そ':'so',
    'た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to',
    'な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no',
    'は':'ha','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho',
    'ま':'ma','み':'mi','む':'mu','め':'me','も':'mo',
    'や':'ya','ゆ':'yu','よ':'yo',
    'ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro',
    'わ':'wa','を':'o','ん':'n',
    'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go',
    'ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo',
    'だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do',
    'ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo',
    'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po',
    // katakana mirror
    'ア':'a','イ':'i','ウ':'u','エ':'e','オ':'o',
    'カ':'ka','キ':'ki','ク':'ku','ケ':'ke','コ':'ko',
    'サ':'sa','シ':'shi','ス':'su','セ':'se','ソ':'so',
    'タ':'ta','チ':'chi','ツ':'tsu','テ':'te','ト':'to',
    'ナ':'na','ニ':'ni','ヌ':'nu','ネ':'ne','ノ':'no',
    'ハ':'ha','ヒ':'hi','フ':'fu','ヘ':'he','ホ':'ho',
    'マ':'ma','ミ':'mi','ム':'mu','メ':'me','モ':'mo',
    'ヤ':'ya','ユ':'yu','ヨ':'yo',
    'ラ':'ra','リ':'ri','ル':'ru','レ':'re','ロ':'ro',
    'ワ':'wa','ヲ':'o','ン':'n',
    'ガ':'ga','ギ':'gi','グ':'gu','ゲ':'ge','ゴ':'go',
    'ザ':'za','ジ':'ji','ズ':'zu','ゼ':'ze','ゾ':'zo',
    'ダ':'da','ヂ':'ji','ヅ':'zu','デ':'de','ド':'do',
    'バ':'ba','ビ':'bi','ブ':'bu','ベ':'be','ボ':'bo',
    'パ':'pa','ピ':'pi','プ':'pu','ペ':'pe','ポ':'po',
    // small kana
    'ぁ':'a','ぃ':'i','ぅ':'u','ぇ':'e','ぉ':'o',
    'ァ':'a','ィ':'i','ゥ':'u','ェ':'e','ォ':'o',
    'ゃ':'ya','ゅ':'yu','ょ':'yo',
    'ャ':'ya','ュ':'yu','ョ':'yo',
    'ゎ':'wa','ヮ':'wa',
    'っ':'','ッ':'' // sokuon handled separately
};
const KANA_SOKUON = new Set(['っ','ッ']);
const KANA_SMALL_Y = new Set(['ゃ','ゅ','ょ','ャ','ュ','ョ']);
// The long-vowel mark. It has no consonant of its own: it repeats the vowel of the
// preceding syllable, so kanaToRomaji() replaces it with the previous output vowel.
// Without this コーヒー came out as "koーhi" with the mark copied through verbatim.
const KANA_LONG_VOWEL_MARK = 'ー';
const ROMAJI_VOWELS = new Set(['a', 'i', 'u', 'e', 'o']);

// --- Kanji -> Romaji (dominant readings for common lyric kanji; unmatched pass through) ---
// The full table (~2,300 entries) is externalized so script parse/load stays light, and is
// read lazily on first romaji use. Single-reading kanji->romaji is approximate; accurate
// conversion needs a proper tokenizer / kakasi-style library.
//
// Single, authoritative location - ${fb.ProfilePath}assets\KanjiRomaji.json, where the
// component ships it, so there is exactly one place the table has to live.
const KANJI_TABLE_PATH = fb.ProfilePath + 'assets\\KanjiRomaji.json';
let _kanjiRomajiMap = null;
let _kanjiRomajiLoaded = false;

// Theme assets installed from Artist Profile: forget the loaded table so the
// next lookup reads the newly installed KanjiRomaji.json without reopening the panel.
let themeAssetsChannel = null;
if (typeof BroadcastChannel !== 'undefined') {
    try {
        themeAssetsChannel = new BroadcastChannel('jsplitter-theme-assets');
        themeAssetsChannel.onmessage = function (event) {
            const msg = event.data;
            if (!msg || msg.type !== 'assets-updated') return;
            _kanjiRomajiMap = null;
            _kanjiRomajiLoaded = false;
            state.romajiCache = {};
            state.lyrics.forEach(function(line) { line.romaji = undefined; });
            applyRomajiToLyrics();
        };
    } catch (e) { themeAssetsChannel = null; }
}

/**
 * Returns the kanji reading table, loading it on first use.
 * @returns {Object} Kanji to romaji map, empty when the table could not be read
 */
function getKanjiRomaji() {
    if (_kanjiRomajiLoaded) return _kanjiRomajiMap;
    _kanjiRomajiMap = {};
    try {
        const raw = utils.ReadTextFile(KANJI_TABLE_PATH);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') _kanjiRomajiMap = parsed;
        }
    } catch (e) {
        _kanjiRomajiMap = {};
    }
    _kanjiRomajiLoaded = true;
    if (!_kanjiRomajiMap || Object.keys(_kanjiRomajiMap).length === 0) {
        setStatusMessage('KanjiRomaji.json not found in ' + KANJI_TABLE_PATH + ' - kanji stay untranslated', 5000);
    }
return _kanjiRomajiMap;
}

function kanaToRomaji(text) {
    if (!text) return '';
    const chars = Array.from(text);
    // hoisted out of the per-character loop below. The lazy load is
    // synchronous and idempotent, so one call per conversion is equivalent to
    // one call per character - without a call + property load for every char.
    const kanji = getKanjiRomaji();
    let out = '';
    let i = 0;
    while (i < chars.length) {
        // Multi-character kanji compounds first (e.g. 世界, 未来, 大丈夫)
        const two = chars[i] + (chars[i + 1] || '');
        const twoRomaji = kanji[two];
        if (twoRomaji) {
            out += twoRomaji;
            i += 2;
            continue;
        }
        const c = chars[i];
        if (KANA_SOKUON.has(c)) {
            // Double next consonant if the next char maps to a consonant
            const next = chars[i + 1];
            if (next && KANA_ROMAJI[next]) {
                const nextRomaji = KANA_ROMAJI[next];
                if (/^[a-z]+$/i.test(nextRomaji)) {
                    out += nextRomaji[0];
                }
            }
            i++;
            continue;
        }
        // the long-vowel mark repeats the vowel of the previous syllable. Without
        // this it fell through to the "unknown character" branch and was copied verbatim,
        // turning コーヒー into "koーhi".
        if (c === KANA_LONG_VOWEL_MARK) {
            for (let k = out.length - 1; k >= 0; k--) {
                if (ROMAJI_VOWELS.has(out[k])) {
                    out += out[k];
                    break;
                }
            }
            i++;
            continue;
        }
        // Palatalized: base kana + small ya/yu/yo
        if (i + 1 < chars.length && KANA_SMALL_Y.has(chars[i + 1])) {
            const base = KANA_ROMAJI[c];
            if (base) {
                const smallR = KANA_ROMAJI[chars[i + 1]]; // 'ya'|'yu'|'yo'
                // Strip trailing 'i' from consonant-ending bases, handle exceptions
                const exceptions = {
                    'shi': 'sh', 'chi': 'ch', 'ji': 'j', 'gi': 'gy',
                    'ki': 'ky', 'ni': 'ny', 'hi': 'hy', 'mi': 'my',
                    'ri': 'ry', 'bi': 'by', 'pi': 'py'
                };
                let consonantCore = base.slice(0, -1); // default: drop the -i
                if (exceptions[base]) consonantCore = exceptions[base];
                out += consonantCore + smallR;
                i += 2;
                continue;
            }
        }
        const r = KANA_ROMAJI[c];
        if (r) out += r;
        else {
            const kanjiR = kanji[c];
            if (kanjiR) out += kanjiR;
            else out += c; // unknown kanji / punctuation passes through
        }
        i++;
    }
    return out;
}

function hasJapaneseText(text) {
    if (!text) return false;
    // Hiragana, Katakana, CJK ideographs, halfwidth katakana
    return /[\u3040-\u30ff\u4e00-\u9fff\uff66-\uff9f]/.test(text);
}

// ========== Translation ==========
/**
 * Identity test for two FbMetadbHandle values.
 *
 * Handle wrappers are re-obtained rather than interned - refreshCurrentMetadb() replaces
 * state.currentMetadb with a fresh wrapper for the same file after every tag write - so `===`
 * compares wrappers, not tracks, and silently drops valid in-flight responses. Keyed on Path,
 * which is the handle's identity.
 * @param {?FbMetadbHandle} a
 * @param {?FbMetadbHandle} b
 * @returns {boolean}
 */
function sameTrack(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    try { return a.Compare(b); } catch (e) { return a.Path === b.Path; }
}

function canonicalLineKey(text) {
    return text.replace(/\s+/g, ' ').trim();
}

function processTranslationForLyrics() {
    if (!CONFIG.showTranslation || !state.currentMetadb || state.isTrackInfo) return;
    // Clear stale queue
    state.translationQueue = [];
    if (state.translationQueueTimer) {
        window.ClearTimeout(state.translationQueueTimer);
        state.translationQueueTimer = null;
    }
    // state.translationInFlight is deliberately NOT reset here. Requests already issued cannot be
    // canceled, so zeroing the counter let this pass re-queue lines whose request was still
    // outstanding and fire duplicate network calls for the same text. The counter is now derived
    // from translationInFlightKeys, which survives a queue reset.
    state.translationInFlight = state.translationInFlightKeys.size;
    const seen = {};
    state.lyrics.forEach(function(line) {
        if (!line.translation && hasJapaneseText(line.text)) {
            const key = canonicalLineKey(line.text);
            // Cache hit - apply stored translation directly, avoiding redundant network requests
            if (state.translationCache[key]) {
                line.translation = state.translationCache[key];
                line.transStatus = 'done';
                seen[key] = true;
            } else if (!seen[key]) {
                seen[key] = true;
                // Already requested and still outstanding: leave its line marked 'loading' rather
                // than queueing a second request for the same text.
                if (state.translationInFlightKeys.has(key)) {
                    line.transStatus = 'loading';
                    return;
                }
                state.translationQueue.push({ key: key, text: line.text, line: line });
            }
        }
    });
    if (state.translationQueue.length > 0) {
        state.translationAttempted = true;
        drainTranslationQueue();
    }
}

function refetchTranslations() {
    if (!CONFIG.showTranslation || !state.currentMetadb || state.isTrackInfo) {
        setStatusMessage('Translation not active', 2000);
        return;
    }
    // Invalidate any in-flight translation responses so stale data isn't applied
    state.trackGeneration++;
    state.translationCache = {};
    state.translationQueue = [];
    // The in-flight requests below are abandoned by the generation bump, so their keys go with
    // them; a late response for one of them will then find nothing to release.
    state.translationInFlightKeys.clear();
    state.translationInFlight = 0;
    if (state.translationQueueTimer) {
        window.ClearTimeout(state.translationQueueTimer);
        state.translationQueueTimer = null;
    }
    if (state.currentMetadb) deleteTranslationSidecars(state.currentMetadb.Path);
    state.translationAttempted = true; // ensure saveTranslationsToDisk overwrites on completion
    state.lyrics.forEach(function(line) {
        line.translation = undefined;
        line.transStatus = '';
    });
    processTranslationForLyrics();
    setStatusMessage('Refetching translation...', 2000);
}

function drainTranslationQueue() {
    if (state.translationQueue.length === 0) return;
    // Process up to 3 concurrent requests per tick
    const maxConcurrent = 3;
    while (state.translationInFlight < maxConcurrent && state.translationQueue.length > 0) {
        const item = state.translationQueue.shift();
        // Skip anything already outstanding (a queue reset can re-add a line whose request is
        // still running); re-derive the counter from the authoritative key set.
        if (state.translationInFlightKeys.has(item.key)) continue;
        state.translationInFlightKeys.add(item.key);
        state.translationInFlight = state.translationInFlightKeys.size;
        item.line.transStatus = 'loading';
        fireTranslationRequest(item);
    }
    if (state.translationQueue.length > 0 && !state.translationQueueTimer && window.IsVisible) {
        state.translationQueueTimer = window.SetTimeout(function() {
            state.translationQueueTimer = null;
            drainTranslationQueue();
        }, 400);
    }
    window.Repaint();
}

function fireTranslationRequest(item) {
    let url;
    const lang = CONFIG.translationLang || 'en';
    // Detect base URL scheme (MyMemory vs google gtx vs custom)
    const base = CONFIG.translationApiBase || '';
    if (base.indexOf('mymemory') >= 0) {
        url = base + '?q=' + encodeURIComponent(item.text) + '&langpair=ja%7C' + encodeURIComponent(lang);
    } else if (base.indexOf('translate.googleapis.com') >= 0 || base.indexOf('translate_a/single') >= 0) {
        url = base + '?client=gtx&sl=ja&tl=' + encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(item.text);
    } else {
        // Custom/LibreTranslate-style GET fallback — append query params
        const sep = base.indexOf('?') >= 0 ? '&' : '?';
        url = base + sep + 'q=' + encodeURIComponent(item.text) + '&sl=ja&tl=' + encodeURIComponent(lang);
        if (CONFIG.translationApiKey) url += '&api_key=' + encodeURIComponent(CONFIG.translationApiKey);
    }
    startHttpRequest(url, { 'User-Agent': 'LyricView/1.0', 'Accept': 'application/json' }, {
        source: 'Translation',
        handle: state.currentMetadb,
        generation: state.trackGeneration,
        cacheKey: item.key,
        line: item.line
    });
}

function applyRomajiToLyrics() {
    if (!CONFIG.romajiMode || !state.currentMetadb || state.isTrackInfo) return;
    state.lyrics.forEach(function(line) {
        if (!line.romaji && hasJapaneseText(line.text)) {
            const key = canonicalLineKey(line.text);
            if (!state.romajiCache[key]) {
                state.romajiCache[key] = kanaToRomaji(line.text);
            }
            line.romaji = state.romajiCache[key];
        }
    });
    window.Repaint();
}

// --- Source Selection ---
function getLyrics(handle) {
    if (!handle) return [];
    state.availableSources = getAllAvailableSources(handle);
    let selectedSource = state.availableSources.find(function(s) { return s.type === 'lrc'; });
    if (!selectedSource) selectedSource = state.availableSources.find(function(s) { return s.type === 'txt'; });
    if (!selectedSource && state.availableSources.length > 0) selectedSource = state.availableSources[0];
    const selectedIndex = selectedSource ? state.availableSources.indexOf(selectedSource) : -1;
    state.hasLyricSource = !!selectedSource;
    if (selectedSource) {
        state.currentSourceIndex = selectedIndex;
        state.currentSourceLabel = selectedSource.label;
        state.originalLyricsText = selectedSource.text;
        return parseLyrics(selectedSource.text);
    } else {
        state.currentSourceLabel = '';
        const info = getTrackInfo();
        if (info) {
            let result = [
                { time: -1, text: info.artist, role: 'artist' },
                { time: -1, text: info.title, role: 'title' }
            ];
            if (info.album) result.push({ time: -1, text: info.album, role: 'album' });
            return result;
        } else {
            return [{ time: -1, text: 'No track info available' }];
        }
    }
}

function setLyricsFromText(text) {
    if (!text) return false;
    // this is the single funnel for "lyrics became available", so it is also where the
    // chord sheet has to get out of the way - otherwise a fetch started from the SEARCH pill
    // while in chord view would render the new lyrics behind it.
    if (state.chordViewActive || state.chordViewRequested) leaveChordView();
    state.originalLyricsText = text;
    state.lyrics = parseLyrics(text);
    state.isSynced = state.lyrics.length > 0 && state.lyrics[0].time >= 0;
    state.currentSourceLabel = state.isSynced ? '[LRC]' : '[TXT]';
    // Lyrics are now available, so leave the Album Art view and update view flags.
    // rebuildVisualLayout() does not re-evaluate these; without this the panel stays
    // stuck on the album-art view until the next rebuildLyrics() (e.g. script reload).
    state.albumArtViewActive = false;
    state.hasLyricSource = true;
    state.isTrackInfo = false;
    rebuildVisualLayout();
    return true;
}

/**
 * Formats a millisecond timestamp as an LRC `[mm:ss.xx]` tag.
 * `(ms % 60000).toFixed(2)` rounded 59.999 s up to "60.00" without carrying into the minutes,
 * emitting `[00:60.00]` - invalid for any other LRC reader (this panel silently re-read it as
 * 60 s). Rounding to whole centiseconds first makes the carry fall out naturally.
 * @param {number} ms Milliseconds
 * @returns {string} Formatted LRC tag
 */
function formatLrcTimestamp(ms) {
    const centis = Math.round(Math.max(0, ms) / 10);
    const mins = Math.floor(centis / 6000);
    const secs = ((centis % 6000) / 100).toFixed(2);
    return '[' + String(mins).padStart(2, '0') + ':' + String(secs).padStart(5, '0') + ']';
}

function getLyricsText() {
    if (state.originalLyricsText) return state.originalLyricsText;
    let lines = [];
    state.lyrics.forEach(function(l) {
        if (state.isSynced && l.time >= 0) {
            lines.push(formatLrcTimestamp(l.time) + l.text);
        } else {
            lines.push(l.text);
        }
    });
    return lines.join('\r\n');
}

function saveLyricsToTrackFolder(text) {
    if (!text) return false;
    _availableSourcesCache.key = '';
    const p = state.currentMetadb ? splitPathToBase(state.currentMetadb.Path) : null;
    if (!p) return false;
    const isLrc = detectSynced(text);
    const savePath = p.dir + p.baseName + (isLrc ? '.lrc' : '.txt');
    try {
        writeTextFileNoBom(savePath, text);
        deleteTranslationSidecars(state.currentMetadb.Path);
        setStatusMessage('Saved to ' + (isLrc ? 'LRC' : 'TXT'), 2000);
        return true;
    } catch (e) {
        setStatusMessage('Save failed!', 3000);
        return false;
    }
}

function saveLyricsToTemp() {
    if (!state.currentMetadb) return '';
    const tempDir = fb.ProfilePath + 'lyrics_temp';
    if (!utils.IsDirectory(tempDir)) utils.CreateFolder(tempDir);
    const info = getTrackInfo() || { artist: 'Unknown', title: 'Unknown' };
    const artist = info.artist.replace(/[\\/:*?"<>|]/g, '_') || 'Unknown';
    const title = info.title.replace(/[\\/:*?"<>|]/g, '_') || 'Unknown';
    const ext = state.isSynced ? '.lrc' : '.txt';
    const safePath = tempDir + '\\' + artist + ' - ' + title + ext;
    utils.WriteTextFile(safePath, getLyricsText(), false);
    return safePath;
}

function saveLyricsToTag() {
    _availableSourcesCache.key = '';
    if (!state.currentMetadb) { fb.ShowPopupMessage('No track selected.'); return; }
    const text = getLyricsText();
    if (!text || text.trim() === '') { fb.ShowPopupMessage('No lyrics to save.'); return; }
    const isLrc = detectSynced(text);
    const tagName = isLrc ? 'lyrics' : 'unsynced lyrics';
    try {
        const handles = new FbMetadbHandleList();
        handles.Add(state.currentMetadb);
        handles.UpdateFileInfoFromJSON(JSON.stringify({ [tagName]: [text] }));
        deleteTranslationSidecars(state.currentMetadb.Path);
        refreshCurrentMetadb();
        setStatusMessage('Saved to tag "' + tagName + '"', 2000);
        rebuildLyrics();
    } catch (e) {
        setStatusMessage('Tag save failed: ' + ((e && e.message) ? e.message : String(e)), 3000);
    }
}

// --- Chord Save Functions ---
function saveChordsToTrackFolder(text, handle) {
    if (!text) return false;
    _availableSourcesCache.key = '';
    const h = handle || state.currentMetadb;
    const p = h ? splitPathToBase(h.Path) : null;
    if (!p) return false;
    const savePath = p.dir + p.baseName + LOCAL_CHORD_EXTS[0];
    try {
        writeTextFileNoBom(savePath, text);
        // keep the per-track probe in step so the CHORDS pill reflects the file we
        // just wrote even when nothing else triggers a rebuild.
        if (sameTrack(h, state.currentMetadb)) {
            state.trackMeta.localChordPath = savePath;
            state.trackMeta.hasLocalChords = true;
        }
        if (!handle) setStatusMessage('Saved to ChordPro', 2000);
        return true;
    } catch (e) {
        if (!handle) setStatusMessage('Save failed!', 3000);
        return false;
    }
}

function trackHasLocalChordFile(h) {
    // .chordpro and .chordtab both count.
    return findLocalChordFile(h) !== null;
}

function saveChordsToTag() {
    _availableSourcesCache.key = '';
    if (!state.currentMetadb) { fb.ShowPopupMessage('No track selected.'); return; }
    const text = state.chordData ? state.chordData.originalText : '';
    if (!text || text.trim() === '') { fb.ShowPopupMessage('No chords to save.'); return; }
    try {
        const handles = new FbMetadbHandleList();
        handles.Add(state.currentMetadb);
        handles.UpdateFileInfoFromJSON(JSON.stringify({ 'CHORDS': [text] }));
        refreshCurrentMetadb();
        setStatusMessage('Saved to CHORDS tag', 2000);
        rebuildLyrics();
    } catch (e) {
        setStatusMessage('Tag save failed: ' + ((e && e.message) ? e.message : String(e)), 3000);
    }
}

function removeLyricsTags() {
    _availableSourcesCache.key = '';
    if (!state.currentMetadb) { fb.ShowPopupMessage('No track selected.'); return; }
    try {
        const handles = new FbMetadbHandleList();
        handles.Add(state.currentMetadb);
        handles.UpdateFileInfoFromJSON(JSON.stringify({ 'lyrics': '', 'unsynced lyrics': '' }));
    } catch (e) { /* ignore */ }
    if (state.currentMetadb) deleteTranslationSidecars(state.currentMetadb.Path);
    refreshCurrentMetadb();
    setStatusMessage('Lyrics tags removed', 2000);
    rebuildLyrics();
}

function removeExternalLyricsFiles() {
    _availableSourcesCache.key = '';
    if (!state.currentMetadb) { fb.ShowPopupMessage('No track selected.'); return; }
    const p = splitPathToBase(state.currentMetadb.Path);
    let removed = '';
    [p.dir + p.baseName + '.lrc', p.dir + p.baseName + '.txt'].forEach(function(f) {
        if (utils.FileExists(f)) {
            try { utils.RemovePath(f); removed += ' ' + f.substring(f.lastIndexOf('.') + 1).toUpperCase(); } catch (e) { /* ignore */ }
        }
    });
    deleteTranslationSidecars(state.currentMetadb.Path);
    setStatusMessage('Removed external files:' + removed, 2000);
    rebuildLyrics();
}

function removeAllLyrics() {
    removeLyricsTags();
    removeExternalLyricsFiles();
}

// --- Track Metadata ---
function updateTrackMetadata() {
    state.currentBPM = (function() {
        if (!CONFIG.showBPM || !state.currentMetadb) return '';
        const bpm = getTF('%bpm%').EvalWithMetadb(state.currentMetadb);
        if (!bpm || bpm === '?' || bpm === '0' || bpm === '') return '';
        return bpm;
    })();
    state.currentKey = (function() {
        if (!CONFIG.showInitialKey || !state.currentMetadb) return '';
        let key = getTF('%initial_key%').EvalWithMetadb(state.currentMetadb);
        if (!key || key === '?') key = getTF('%initial key%').EvalWithMetadb(state.currentMetadb);
        if (!key || key === '?') key = getTF('%key%').EvalWithMetadb(state.currentMetadb);
        if (!key || key === '?') return '';
        return key;
    })();
    window.Repaint();
}

// --- Image Fetching ---
// all three artwork fetches capture the handle they were started for and drop a late
// result. Only fetchAlbumArtViewArt() had this guard (added in 6.1); without it a slow read
// for the previous track installed its image AND its extracted accent color on the new one.
//
// They also skip the request when the artwork they would fetch is already loaded.
// rebuildLyrics() runs from updateLayout(), which on_size() calls on EVERY resize event, so
// without this a resize drag on an instrumental track issued one artwork read per event. The
// decoded image does not depend on the window size - only the rounded mask and the shadow do,
// and those are rebuilt by ensureAlbumArtViewCaches() from the geometry.
function fetchAlbumArt() {
    if (!state.currentMetadb || !CONFIG.showAlbumArt) { state.albumArtImg = null; state.albumArtHandle = null; return; }
    const handle = state.currentMetadb;
    if (state.albumArtImg && state.albumArtHandle && state.albumArtHandle.Compare(handle)) return;
    state.albumArtHandle = handle;
    utils.GetAlbumArtAsyncV2(window.ID, handle, AlbumArtId.front).then(function(res) {
        if (!state.currentMetadb || !state.currentMetadb.Compare(handle)) return;
        if (res.image) {
            const maxW = Math.round(state.ww * (CONFIG.albumArtSize / 100));
            const maxH = Math.round((state.wh - LAYOUT.albumArtPad * 2) * 0.7);
            state.albumArtImg = resizeIfValid(res.image, maxW, maxH);
            if (CONFIG.useAccentColor) extractAccentColor(res.image);
        } else {
            state.albumArtImg = null;
            state.extractedAccentColor = null;
            updateColors();
        }
        window.Repaint();
    });
}

function updateBackground(handle) {
    if (!handle) { state.bgImg = null; state.extractedAccentColor = null; state.extractedAccentColors = []; updateColors(); return; }
    utils.GetAlbumArtAsyncV2(window.ID, handle, AlbumArtId.front).then(function(res) {
        if (!state.currentMetadb || !state.currentMetadb.Compare(handle)) return;
        if (res.image) {
            if (CONFIG.showBlurredBg) {
                const small = resizeIfValid(res.image, LAYOUT.maxBlurSize, LAYOUT.maxBlurSize);
                state.bgImg = small ? blurImage(small) : null;
            } else {
                state.bgImg = null;
            }
            if (CONFIG.useAccentColor) extractAccentColor(res.image);
        } else {
            state.bgImg = null;
            state.extractedAccentColor = null;
            updateColors();
        }
        window.Repaint();
    });
}

// --- Album Art view (styled like Album Art Display) ---
function albumArtViewAlbumArtId() {
    switch (CONFIG.albumArtViewArtType) {
        case 1: return AlbumArtId.back;
        case 2: return AlbumArtId.disc;
        case 3: return AlbumArtId.icon;
        case 4: return AlbumArtId.artist;
        default: return AlbumArtId.front;
    }
}

const ALBUM_ART_VIEW_PAD = 30;
const ALBUM_ART_VIEW_TEXT_LINE_PAD = 10; // extra vertical room so descenders (y, g) are not clipped

function getAlbumArtViewArea() {
    let textHeight = 0;
    if (CONFIG.albumArtViewShowTrackText) {
        const fh = CONFIG.headerFontSize || 22;
        textHeight = (fh + ALBUM_ART_VIEW_TEXT_LINE_PAD) + (fh + ALBUM_ART_VIEW_TEXT_LINE_PAD) + 16;
    }
    return {
        x: ALBUM_ART_VIEW_PAD,
        y: ALBUM_ART_VIEW_PAD,
        w: Math.max(1, state.ww - ALBUM_ART_VIEW_PAD * 2),
        h: Math.max(1, state.wh - ALBUM_ART_VIEW_PAD * 2 - textHeight)
    };
}

// Rect actually occupied by the drawn art (matches paintAlbumArtView)
function getAlbumArtViewRect() {
    if (!state.albumArtViewImg) return null;
    if (CONFIG.albumArtViewRoundedCorners && state.albumArtViewMaskedImg) {
        return { x: state.albumArtViewMaskedImg.x, y: state.albumArtViewMaskedImg.y, w: state.albumArtViewMaskedImg.w, h: state.albumArtViewMaskedImg.h };
    }
    return computeAlbumArtViewDraw(getAlbumArtViewArea()).dest;
}

/**
 * Resolves the configured Art Mode into a source rect and a destination rect.
 *
 * 6.2: this is the single source of truth for the geometry. It used to be duplicated - the
 * rounded-corner mask path always center-cropped to a square and ignored the mode entirely,
 * so Fit / Crop Center / Crop Top / Stretch silently did nothing whenever Rounded Corners was
 * on (which is the default). The mask path now consumes the same rects.
 * @param {{x: number, y: number, w: number, h: number}} area - Available area
 * @returns {{dest: object, src: object}} Destination and source rects
 */
function computeAlbumArtViewDraw(area) {
    const img = state.albumArtViewImg;
    const iw = Math.max(1, img.Width);
    const ih = Math.max(1, img.Height);
    const mode = CONFIG.albumArtViewArtMode;
    if (mode === 3) { // Stretch: fill the area, ignoring the aspect ratio
        return { dest: { x: area.x, y: area.y, w: area.w, h: area.h }, src: { x: 0, y: 0, w: iw, h: ih } };
    }
    if (mode === 0) { // Fit: letterbox, preserving the aspect ratio
        const scale = Math.min(area.w / iw, area.h / ih);
        const w = iw * scale;
        const h = ih * scale;
        return {
            dest: { x: area.x + (area.w - w) / 2, y: area.y + (area.h - h) / 2, w: w, h: h },
            src: { x: 0, y: 0, w: iw, h: ih }
        };
    }
    // Crop from center (1) or focus top (2): fill the area, cropping the source
    const scale = Math.max(area.w / iw, area.h / ih);
    const sw = Math.min(iw, area.w / scale);
    const sh = Math.min(ih, area.h / scale);
    return {
        dest: { x: area.x, y: area.y, w: area.w, h: area.h },
        src: {
            x: Math.max(0, (iw - sw) / 2),
            y: mode === 1 ? Math.max(0, (ih - sh) / 2) : 0,
            w: sw,
            h: sh
        }
    };
}

/**
 * Crops, resizes and rounds the corners of the source art.
 *
 * 6.2: honors the resolved destination rect, so the art mode and the rounded corners can
 * be combined. It previously cropped to the largest centered square and ignored both the mode
 * and the aspect ratio of the area.
 * @param {{dest: object, src: object}} draw - Resolved rects from computeAlbumArtViewDraw
 * @param {number} cornerRadius - Corner radius in pixels
 * @returns {?object} Masked image record with its absolute position, or null on failure
 */
function createAlbumArtViewMaskedImage(draw, cornerRadius) {
    try {
        const targetW = Math.max(1, Math.round(draw.dest.w));
        const targetH = Math.max(1, Math.round(draw.dest.h));
        const srcX = Math.max(0, Math.round(draw.src.x));
        const srcY = Math.max(0, Math.round(draw.src.y));
        const srcW = Math.max(1, Math.round(draw.src.w));
        const srcH = Math.max(1, Math.round(draw.src.h));
        const cropped = srcW === state.albumArtViewImg.Width && srcH === state.albumArtViewImg.Height && srcX === 0 && srcY === 0
            ? state.albumArtViewImg
            : state.albumArtViewImg.Clone(srcX, srcY, srcW, srcH);
        const scaled = cropped.Resize(targetW, targetH, 2);
        const arc = Math.max(1, Math.min(cornerRadius, Math.floor(Math.min(targetW, targetH) / 2)));
        const mask = gdi.CreateImage(targetW, targetH);
        const maskGr = mask.GetGraphics();
        try {
            maskGr.SetSmoothingMode(2);
            maskGr.FillSolidRect(0, 0, targetW, targetH, RGB(255, 255, 255));
            maskGr.FillRoundRect(0, 0, targetW, targetH, arc, arc, RGB(0, 0, 0));
        } finally {
            mask.ReleaseGraphics(maskGr);
        }
        scaled.ApplyMask(mask);
        return { img: scaled, x: Math.round(draw.dest.x), y: Math.round(draw.dest.y), w: targetW, h: targetH };
    } catch (e) {
        return null;
    }
}

// Cached drop shadow image, rebuilt only on input change (ported from Album Art Display)
function getAlbumArtViewCachedShadow(artBounds) {
    if (!CONFIG.albumArtViewShowShadow || !state.albumArtViewImg || !artBounds) return null;
    const padding = CONFIG.albumArtViewShadowBlur;
    const scale = Math.max(80, Math.min(120, CONFIG.albumArtViewShadowScale)) / 100;
    const rectW = Math.round(artBounds.w * scale);
    const rectH = Math.round(artBounds.h * scale);
    const imgW = rectW + padding * 2;
    const imgH = rectH + padding * 2;
    const finalRadius = CONFIG.albumArtViewRoundedCorners
        ? Math.min(Math.max(1, CONFIG.albumArtViewCornerRadius), Math.min(rectW, rectH) / 2)
        : 0;
    const key = [imgW, imgH, CONFIG.albumArtViewShadowBlur, CONFIG.albumArtViewShadowColor, finalRadius].join('|');
    if (state.albumArtViewShadowImg && state.albumArtViewShadowKey === key) return state.albumArtViewShadowImg;
    const shadow = gdi.CreateImage(imgW, imgH);
    const shadowGr = shadow.GetGraphics();
    try {
        shadowGr.SetSmoothingMode(2);
        shadowGr.FillRoundRect(padding, padding, rectW, rectH, finalRadius, finalRadius, CONFIG.albumArtViewShadowColor);
    } finally {
        shadow.ReleaseGraphics(shadowGr);
    }
    shadow.StackBlur(CONFIG.albumArtViewShadowBlur);
    state.albumArtViewShadowImg = shadow;
    state.albumArtViewShadowKey = key;
    return state.albumArtViewShadowImg;
}

/**
 * Rebuilds the album-art-view derived images (rounded mask, drop shadow).
 *
 * 6.2: both used to be rebuilt lazily from paintAlbumArtView(), so a Clone + Resize + mask
 * and a CreateImage + StackBlur happened inside on_paint on the first frame after any resize
 * or option change - a visible hitch and a documented no-no. Every input is available here,
 * so the build moved to the layout/fetch path and on_paint only draws.
 * @returns {boolean} True when a cached image was (re)built
 */
function ensureAlbumArtViewCaches() {
    if (!state.albumArtViewActive || !state.albumArtViewImg) return false;
    let rebuilt = false;
    const draw = computeAlbumArtViewDraw(getAlbumArtViewArea());
    const bounds = draw.dest;
    if (CONFIG.albumArtViewRoundedCorners) {
        if (!state.albumArtViewMaskedImg
            || state.albumArtViewMaskedToken !== state.albumArtViewToken
            || state.albumArtViewMaskedAreaW !== Math.round(bounds.w)
            || state.albumArtViewMaskedAreaH !== Math.round(bounds.h)
            || state.albumArtViewMaskedRadius !== CONFIG.albumArtViewCornerRadius) {
            state.albumArtViewMaskedImg = createAlbumArtViewMaskedImage(draw, CONFIG.albumArtViewCornerRadius);
            state.albumArtViewMaskedToken = state.albumArtViewToken;
            state.albumArtViewMaskedAreaW = Math.round(bounds.w);
            state.albumArtViewMaskedAreaH = Math.round(bounds.h);
            state.albumArtViewMaskedRadius = CONFIG.albumArtViewCornerRadius;
            rebuilt = true;
        }
    } else if (state.albumArtViewMaskedImg) {
        state.albumArtViewMaskedImg = null;
        rebuilt = true;
    }
    const shadowBounds = CONFIG.albumArtViewRoundedCorners && state.albumArtViewMaskedImg
        ? { x: state.albumArtViewMaskedImg.x, y: state.albumArtViewMaskedImg.y, w: state.albumArtViewMaskedImg.w, h: state.albumArtViewMaskedImg.h }
        : bounds;
    // getAlbumArtViewCachedShadow() stores the new image on state before returning it, so
    // the previous value has to be captured to tell a rebuild from a cache hit.
    const previousShadow = state.albumArtViewShadowImg;
    getAlbumArtViewCachedShadow(shadowBounds);
    if (state.albumArtViewShadowImg !== previousShadow) rebuilt = true;
    return rebuilt;
}

/** Drops the derived album-art-view images so the next ensure rebuilds them. */
function invalidateAlbumArtViewCaches() {
    state.albumArtViewMaskedImg = null;
    state.albumArtViewShadowImg = null;
    state.albumArtViewShadowKey = '';
}

/** Rebuilds the derived images and repaints, for an option change. */
function refreshAlbumArtView() {
    ensureAlbumArtViewCaches();
    window.Repaint();
}

/**
 * Loads the artwork for the instrumental / no-lyrics view.
 * @param {boolean=} force - Reload even when the same artwork is already loaded
 */
function fetchAlbumArtViewArt(force) {
    const handle = state.currentMetadb;
    const artId = albumArtViewAlbumArtId();
    if (!state.albumArtViewActive || !handle) {
        releaseAlbumArtView();
        return;
    }
    if (!force && state.albumArtViewImg && state.albumArtViewHandle
        && state.albumArtViewHandle.Compare(handle) && state.albumArtViewArtId === artId) return;
    state.albumArtViewImg = null;
    invalidateAlbumArtViewCaches();
    state.albumArtViewHandle = null;
    state.albumArtViewArtPath = '';
    // a monotonic request token, bumped on every request. The 6.1 guard compared only
    // the track, so changing Art Source while a request was in flight let the late response
    // install the previous art type and make double-click open artwork that was not drawn.
    const requestToken = ++state.albumArtViewRequestToken;
    // need_stub defaults to true, which handed the view the Preferences stub image and made
    // the "no artwork" placeholder unreachable. The blurred background keeps the stub.
    utils.GetAlbumArtAsyncV2(window.ID, handle, artId, false).then(function(res) {
        if (requestToken !== state.albumArtViewRequestToken) return;
        if (!state.currentMetadb || !state.currentMetadb.Compare(handle)) return;
        state.albumArtViewArtId = artId;
        if (res.image) {
            // Cap the decode to the drawn area rather than the full embedded size.
            const artArea = getAlbumArtViewArea();
            state.albumArtViewImg = resizeIfValid(res.image, Math.round(artArea.w), Math.round(artArea.h));
            state.albumArtViewHandle = handle;
            state.albumArtViewArtPath = res.path || '';
            state.albumArtViewToken++;
            if (CONFIG.useAccentColor) extractAccentColor(res.image);
        } else {
            state.albumArtViewImg = null;
            state.albumArtViewHandle = null;
            state.albumArtViewArtPath = '';
            state.albumArtViewToken++;
            state.extractedAccentColor = null;
            updateColors();
        }
        ensureAlbumArtViewCaches();
        window.Repaint();
    });
}

function loadLocalChordFile() {
    if (!state.currentMetadb) return false;
    // shared probe, so the CHORDS pill, this loader and the batch skip all agree on
    // which extensions count and on the same priority order.
    const chordPath = state.trackMeta.localChordPath || findLocalChordFile(state.currentMetadb);
    if (!chordPath) return false;
    const text = readTextFileSmart(chordPath);
    if (!text || text.trim() === '') return false;
    state.chordData = parseChords(text);
    state.chordViewActive = true;
    state.hasChordSource = true;
    rebuildVisualLayout();
    setStatusMessage('Loaded local ' + chordPath.substring(chordPath.lastIndexOf('\\') + 1), 2000);
    return true;
}

// the local info check moved into searchLyricsOnline(), which already raises the
// "could not determine artist/title" message, so the duplicate lookup here is gone.
function fetchChordData() {
    if (!state.currentMetadb) return;
    searchLyricsOnline('UG_Chords');
}

// --- Batch Chord Download ---
function getInfoForHandle(h) {
    if (!h) return null;
    const artist = getTF('%artist%').EvalWithMetadb(h);
    const title = getTF('%title%').EvalWithMetadb(h);
    if (!artist || artist === '?' || !title || title === '?') return null;
    return { artist: artist, title: title, duration: 0 };
}

function startBatchChordDownload() {
    if (state.batchChordActive) {
        setStatusMessage('Chord batch already running', 2000);
        return;
    }
    let handles = fb.GetSelection();
    if (!handles || handles.Count === 0) {
        if (!state.currentMetadb) { setStatusMessage('No tracks selected', 2000); return; }
        handles = new FbMetadbHandleList();
        handles.Add(state.currentMetadb);
    }
    const queue = [];
    for (let i = 0; i < handles.Count && queue.length < CONFIG.batchChordMax; i++) {
        const h = handles[i];
        if (!h) continue;
        if (CONFIG.batchChordSkipExisting && trackHasLocalChordFile(h)) continue;
        if (!getInfoForHandle(h)) continue;
        queue.push(h);
    }
    if (queue.length === 0) {
        setStatusMessage('Batch: no tracks to process', 3000);
        return;
    }
    state.batchChordQueue = queue;
    state.batchChordTotal = queue.length;
    state.batchChordDone = 0;
    state.batchChordOk = 0;
    state.batchChordFail = 0;
    state.batchChordActive = true;
    _batchChordPaused = false;
    setStatusMessage('Batch chords: 0/' + state.batchChordTotal + '...', 0);
    batchChordProcessNext();
}

function batchChordProcessNext() {
    if (!state.batchChordActive) return;
    const h = state.batchChordQueue.shift();
    if (!h) { batchChordFinish(); return; }
    const info = getInfoForHandle(h);
    if (!info) { state.batchChordDone++; state.batchChordFail++; batchChordScheduleNext(); return; }
    const built = buildSearchUrl('UG_Chords', info);
    if (!built) { state.batchChordDone++; state.batchChordFail++; batchChordScheduleNext(); return; }
    startHttpRequest(built.url, built.headers, { source: 'Batch_UG_Search', isBatch: true, batchHandle: h, batchTitle: info.title });
}

// True when a running chord batch was paused because the panel became hidden.
let _batchChordPaused = false;

function batchChordScheduleNext() {
    if (!state.batchChordActive) return;
    if (state.batchChordTimer) window.ClearTimeout(state.batchChordTimer);
    state.batchChordTimer = null;
    if (!window.IsVisible) {
        _batchChordPaused = true;
        return;
    }
    state.batchChordTimer = window.SetTimeout(batchChordProcessNext, CONFIG.batchChordDelayMs);
}

function batchChordFinish() {
    state.batchChordActive = false;
    _batchChordPaused = false;
    if (state.batchChordTimer) { window.ClearTimeout(state.batchChordTimer); state.batchChordTimer = null; }
    setStatusMessage('Batch chords: ' + state.batchChordOk + ' ok, ' + state.batchChordFail + ' failed (' + state.batchChordTotal + ' total)', 5000);
}

function handleBatchChordSearchResults(jsonText, pending) {
    try {
        const best = pickBestChordResult(jsonText);
        if (!best) {
            state.batchChordDone++;
            state.batchChordFail++;
            batchChordScheduleNext();
            return;
        }
        const tabUrl = best.tab_url || best.url || 'https://tabs.ultimate-guitar.com' + best.tab_path;
        startHttpRequest(tabUrl, { 'User-Agent': 'Mozilla/5.0', 'Accept': 'text/html' }, { source: 'Batch_UG_Fetch', isBatch: true, batchHandle: pending.batchHandle, batchTitle: pending.batchTitle });
    } catch (e) {
        state.batchChordDone++;
        state.batchChordFail++;
        batchChordScheduleNext();
    }
}

function handleBatchChordFetchResponse(htmlText, pending) {
    state.batchChordDone++;
    try {
        let chordText = null;
        const ugData = extractUGEmbeddedJson(htmlText);
        if (ugData) chordText = normalizeUGTabContent(extractChordContentFromUGData(ugData));
        if (!chordText) {
            const ldMatch = htmlText.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
            if (ldMatch) {
                try {
                    const ld = JSON.parse(ldMatch[1]);
                    if (ld.description) chordText = decodeHtmlEntities(ld.description);
                } catch (e) { /* ignore */ }
            }
        }
        if (!chordText) chordText = extractChordsFromHTML(htmlText);
        if (chordText && chordText.trim() !== '') {
            if (saveChordsToTrackFolder(chordText, pending.batchHandle)) state.batchChordOk++;
            else state.batchChordFail++;
        } else {
            state.batchChordFail++;
        }
    } catch (e) {
        state.batchChordFail++;
    }
    setStatusMessage('Batch chords: ' + state.batchChordDone + '/' + state.batchChordTotal + '...', 0);
    batchChordScheduleNext();
}

// --- Scrolling & Animation ---
// Repaints only the two lines whose highlight changed, instead of the whole panel.
function repaintActiveLines(prevIdx, newIdx) {
    if (state.ww < LAYOUT.minWindowDimension || state.wh < LAYOUT.minWindowDimension) return;
    if (state.lyricsViewOverride || state.chordViewActive || state.albumArtViewActive || state.isTrackInfo) return;
    const idxs = [prevIdx, newIdx];
    const width = state.ww - LAYOUT.padding * 2;
    for (let i = 0; i < idxs.length; i++) {
        const line = state.lyrics[idxs[i]];
        if (!line) continue;
        const scrollOffset = Math.round(state.scrollY);
        window.RepaintRect(LAYOUT.padding, line.y - scrollOffset, width, line.height + ((line.subCount || 0) * CONFIG.fontSize * 1.05));
    }
}

function checkSync() {
    // the 50 ms interval also ran in the stopped view and the album-art view, where
    // there is nothing to sync.
    if (state.isStoppedView || state.albumArtViewActive) return;
    if (!fb.IsPlaying || fb.IsPaused || CONFIG.sourceMode !== 0) return;
    if (!state.isSynced) return;
    const curTime = fb.PlaybackTime * 1000;
    let newIdx = -1;
    for (let i = 0; i < state.lyrics.length; i++) { if (state.lyrics[i].time <= curTime) newIdx = i; else break; }
    if (newIdx > 0) {
        while (newIdx - 1 >= 0 && state.lyrics[newIdx - 1].time === state.lyrics[newIdx].time) newIdx--;
    }
    if (newIdx !== state.activeLineIdx) {
        const previousIdx = state.activeLineIdx;
        state.activeLineIdx = newIdx;
        repaintActiveLines(previousIdx, newIdx);
    }
    if (state.userScrollOverride) return; // don't snap while the user is holding a manual position
    if (state.activeLineIdx !== -1 && state.lyrics[state.activeLineIdx]) {
        const targetY = state.lyrics[state.activeLineIdx].y - (state.wh / 2) + (state.lyrics[state.activeLineIdx].height / 2);
        state.targetScrollY = Math.max(0, targetY);
        startSmoothScroll();
    }
}

function stopSmoothScroll() {
    if (state.smoothScrollTimer) {
        window.ClearInterval(state.smoothScrollTimer);
        state.smoothScrollTimer = null;
    }
}

function startSmoothScroll() {
    // Single owner: the wheel ease and the auto-scroll ramp must never write
    // state.scrollY at the same time (that produced a visible bounce/jitter).
    stopAutoScroll();
    if (state.smoothScrollTimer) return;
    state.smoothScrollTimer = window.SetInterval(function() {
        const diff = state.targetScrollY - state.scrollY;
        if (Math.abs(diff) < 0.5) {
            state.scrollY = state.targetScrollY;
            stopSmoothScroll();
            window.Repaint();
            return;
        }
        state.scrollY += diff * LAYOUT.smoothScrollEase;
        window.Repaint();
    }, LAYOUT.smoothScrollIntervalMs);
}

// Self-correcting reschedule: keeps the tick grid anchored to the wall clock, so
// accumulated SetTimeout jitter cannot shift the scroll ramp over time.
function getAutoScrollDelay(scheduledTime) {
    return Math.max(1, Math.round(scheduledTime - Date.now()));
}

function startAutoScroll() {
    stopAutoScroll();
    if (fb.IsPaused || !fb.IsPlaying) return;
    if (!CONFIG.autoScrollPlainText || state.isSynced || state.lyrics.length === 0 || !state.currentMetadb) return;
    const info = getTrackInfo();
    if (!info || info.duration <= 0) return;
    const firstLine = state.lyrics[0];
    const lastLine = state.lyrics[state.lyrics.length - 1];
    const totalLyricsHeight = (state.lyrics.length > 0 ? lastLine.y + lastLine.height - firstLine.y : 0);
    if (totalLyricsHeight <= state.wh) return;
    stopSmoothScroll();
    state.targetScrollY = state.scrollY;
    state.autoScrollPixelsPerMs = (totalLyricsHeight + 50) / (info.duration * 1000);
    state.autoScrollMaxScroll = totalLyricsHeight - state.wh + 50;
    state.autoScrollStartY = state.scrollY;
    state.autoScrollStartTime = Date.now();
    // Ideal tick grid, left unrounded: Math.round(1000 / maxAutoScrollFPS) gives 17ms, which
    // beats against the 60Hz refresh and makes the steps uneven.
    state.autoScrollTickMs = 1000 / LAYOUT.maxAutoScrollFPS;
    state.autoScrollTickTime = state.autoScrollStartTime;
    const tick = function() {
        // Sample the ramp from the *scheduled* tick time, not from Date.now() at call
        // time: OS timer jitter would otherwise modulate the scroll speed every frame.
        state.autoScrollTickTime += state.autoScrollTickMs;
        const elapsed = state.autoScrollTickTime - state.autoScrollStartTime;
        let y = state.autoScrollStartY + state.autoScrollPixelsPerMs * elapsed;
        if (y >= state.autoScrollMaxScroll) {
            // Re-base the ramp at the wrap point. The old code only reset scrollY to 0
            // while elapsed kept growing, so every later tick clamped back to 0 and the
            // view stayed pinned to the first line for the rest of the track.
            state.autoScrollStartY = y - state.autoScrollMaxScroll;
            state.autoScrollStartTime = state.autoScrollTickTime;
            y = state.autoScrollStartY;
        }
        state.scrollY = y;
        window.Repaint();
        state.autoScrollTimer = window.SetTimeout(tick, getAutoScrollDelay(state.autoScrollTickTime));
    };
    state.autoScrollTimer = window.SetTimeout(tick, 0);
}

function stopAutoScroll() {
    if (state.autoScrollTimer) {
        window.ClearTimeout(state.autoScrollTimer);
        state.autoScrollTimer = null;
    }
}

// --- Chord Scrolling ---
// Integer chord line height shared by the layout math, the wheel handler and the
// painter, so the scroll limit always matches what is actually drawn.
function getChordLineHeight() {
    return Math.round(CONFIG.fontSize * 1.5);
}

function getChordTotalHeight() {
    if (!state.chordData || !state.chordData.sections) return 0;
    const lineH = getChordLineHeight();
    let totalHeight = 0;
    state.chordData.sections.forEach(function(section) {
        totalHeight += lineH + 4;
        section.lines.forEach(function(line) {
            totalHeight += lineH + (line.lyrics ? lineH : 0) + LAYOUT.lyricsLineSpacing;
        });
        totalHeight += 8;
    });
    return totalHeight;
}

function stopChordSmoothScroll() {
    if (state.chordSmoothScrollTimer) {
        window.ClearInterval(state.chordSmoothScrollTimer);
        state.chordSmoothScrollTimer = null;
    }
}

function startChordAutoScroll() {
    stopChordAutoScroll();
    if (fb.IsPaused || !fb.IsPlaying) return;
    if (!CONFIG.autoScrollChords || !state.chordData || !state.currentMetadb) return;
    const info = getTrackInfo();
    if (!info || info.duration <= 0) return;
    const totalHeight = getChordTotalHeight();
    if (totalHeight <= state.wh) return;
    stopChordSmoothScroll();
    state.chordTargetScrollY = state.chordScrollY;
    state.chordAutoScrollPixelsPerMs = (totalHeight + 50) / (info.duration * 1000);
    state.chordAutoScrollMaxScroll = totalHeight - state.wh + 50;
    state.chordAutoScrollStartY = state.chordScrollY;
    state.chordAutoScrollStartTime = Date.now();
    state.chordAutoScrollPaused = false;
    state.chordAutoScrollTickMs = 1000 / LAYOUT.maxAutoScrollFPS;
    state.chordAutoScrollTickTime = state.chordAutoScrollStartTime;
    const tick = function() {
        // Same jitter-immune, drift-free grid as the lyrics ramp (see startAutoScroll()).
        state.chordAutoScrollTickTime += state.chordAutoScrollTickMs;
        const elapsed = state.chordAutoScrollTickTime - state.chordAutoScrollStartTime;
        let y = state.chordAutoScrollStartY + state.chordAutoScrollPixelsPerMs * elapsed;
        if (y >= state.chordAutoScrollMaxScroll) {
            state.chordAutoScrollStartY = y - state.chordAutoScrollMaxScroll;
            state.chordAutoScrollStartTime = state.chordAutoScrollTickTime;
            y = state.chordAutoScrollStartY;
        }
        state.chordScrollY = y;
        window.Repaint();
        state.chordAutoScrollTimer = window.SetTimeout(tick, getAutoScrollDelay(state.chordAutoScrollTickTime));
    };
    state.chordAutoScrollTimer = window.SetTimeout(tick, 0);
}

function stopChordAutoScroll() {
    if (state.chordAutoScrollTimer) {
        window.ClearTimeout(state.chordAutoScrollTimer);
        state.chordAutoScrollTimer = null;
    }
    state.chordAutoScrollPaused = false;
}

function startChordSmoothScroll() {
    // Single owner for state.chordScrollY (see startSmoothScroll()).
    stopChordAutoScroll();
    if (state.chordSmoothScrollTimer) return;
    state.chordSmoothScrollTimer = window.SetInterval(function() {
        const diff = state.chordTargetScrollY - state.chordScrollY;
        if (Math.abs(diff) < 0.5) {
            state.chordScrollY = state.chordTargetScrollY;
            stopChordSmoothScroll();
            window.Repaint();
            return;
        }
        state.chordScrollY += diff * LAYOUT.smoothScrollEase;
        window.Repaint();
    }, LAYOUT.smoothScrollIntervalMs);
}

// Persistent 1x1 image used only for text measurement (6.0). wrapAndPositionLines()
// created and abandoned a fresh pair on every call, and it is reached from
// updateLayout() - which on_size() calls on EVERY resize event - so a resize drag
// allocated dozens of throwaway GDI images per second. Same pattern helpers.js
// already keeps alive for EstimateLineWrap / CalcTextWidth.
//
// the object graph is released by dropping the reference. The _disposeImg() helper
// that called img.Dispose() is gone - a GDI image has no Dispose, its only release
// protocol is ReleaseGraphics, so that call never did anything. refreshFonts() pre-creates
// the pair so it is never built inside on_paint.
let _measureImg = null;
let _measureGr = null;

/**
 * Returns the shared measurement graphics, creating the 1x1 image on first use.
 * @returns {object} GDI graphics for EstimateLineWrap and CalcTextWidth
 */
function getMeasureGraphics() {
    if (_measureGr) return _measureGr;
    _measureImg = gdi.CreateImage(1, 1);
    _measureGr = _measureImg.GetGraphics();
    return _measureGr;
}

/** Releases the shared measurement image (script unload). */
function disposeMeasureImage() {
    _measureGr = null;
    _measureImg = null;
}

function wrapAndPositionLines(raw, romajiOn, transOn, startY) {
    const g = getMeasureGraphics();
    // clamped. The startup work is deferred behind a 0 ms timeout so the panel can
    // paint first, which means this can run before the first on_size and produce a negative
    // wrap width.
    const availableW = Math.max(1, state.ww - LAYOUT.padding * 2);
    const mainH = CONFIG.fontSize * 1.7;
    const subH = CONFIG.fontSize * 1.05;
    // Integral text boxes and integer y positions: together with the single whole-pixel
    // scroll offset used in on_paint() this makes the text block move as a rigid sheet.
    // With fractional y values, adjacent lines reached their Math.round() threshold at
    // different scroll positions and the line spacing visibly oscillated by 1px.
    const lineH = Math.round(mainH);
    const subLineH = Math.round(subH);
    let currentY = startY; // kept fractional so long texts do not accumulate rounding error
    const processed = [];
    raw.forEach(function(line) {
        const wrapped = g.EstimateLineWrap(line.text, state.fontMain, availableW);
        const hasSub = hasJapaneseText(line.text);
        const lineSubCount = hasSub ? ((romajiOn ? 1 : 0) + (transOn ? 1 : 0)) : 0;
        for (let i = 0; i < wrapped.length; i += 2) {
            const lineY = Math.round(currentY);
            const entry = {
                time: line.time,
                text: wrapped[i],
                y: lineY,
                height: lineH,
                role: line.role,
                subCount: lineSubCount
            };
            if (hasSub) {
                let slot = 0;
                if (romajiOn) { entry.romajiY = lineY + lineH + slot * subLineH; slot++; }
                if (transOn) { entry.translationY = lineY + lineH + slot * subLineH; slot++; }
            }
            processed.push(entry);
            currentY += mainH + (entry.subCount * subH) + LAYOUT.lyricsLineSpacing;
        }
    });
    // The shared measurement graphics stay alive across calls — never ReleaseGraphics them
    // here; the pair was created once for this function.
    return processed;
}

function rebuildVisualLayout() {
    if (state.chordViewActive && state.chordData) {
        state.scrollY = 0;
        state.targetScrollY = 0;
        if (CONFIG.autoScrollChords && fb.IsPlaying && !fb.IsPaused) {
            startChordAutoScroll();
        } else {
            stopChordAutoScroll();
        }
        window.Repaint();
        return;
    }
    if (!state.lyrics || state.lyrics.length === 0) return;
    if (state.trackInfo) state.headerLines = buildHeaderLines(state.trackInfo);
    state.isTrackInfo = state.lyrics.length > 0 && state.lyrics.every(function(line) { return line.time === -1; }) && !state.currentSourceLabel;
    const romajiOn = CONFIG.romajiMode;
    const transOn = CONFIG.showTranslation;
    const mainH = CONFIG.fontSize * 1.7;
    const startY = state.isSynced ? (state.wh / 2 - mainH / 2) : (getHeaderReservedHeight() + 20);
    state.lyrics = wrapAndPositionLines(state.lyrics, romajiOn, transOn, startY);
    applyRomajiToLyrics();
    processTranslationForLyrics();
    if (state.lyrics.length > 0) {
        // Keep the header block fully above the first lyric line (consistent with rebuildLyrics)
        state.headerY = state.lyrics[0].y - getHeaderReservedHeight();
    }
    state.activeLineIdx = -1;
    state.scrollY = 0;
    state.targetScrollY = 0;
    if (!state.isSynced && CONFIG.autoScrollPlainText && state.currentMetadb) {
        startAutoScroll();
    } else {
        stopAutoScroll();
    }
    window.Repaint();
}

function resetLyricsForView() {
    state.lyrics = [];
    state.isTrackInfo = false;
    state.isSynced = false;
    state.currentSourceLabel = '';
    state.availableSources = [];
    state.currentSourceIndex = -1;
    state.activeLineIdx = -1;
    state.scrollY = 0;
    state.targetScrollY = 0;
    stopAutoScroll();
    // The album-art and chord branches of rebuildLyrics() call this before setting their own
    // flags, so it must clear chordViewActive — a stale value makes the wheel handler scroll
    // the chord sheet instead of the artwork and the CHORDS toggle report the wrong state.
    stopChordSmoothScroll();
    state.chordViewActive = false;
    state.chordAutoScrollPaused = false;
}

/**
 * Enters the chord view, remembering where the user came from (6.3).
 *
 * The chord view only covers the lyrics temporarily, but resetLyricsForView() clears the
 * source selection (the album-art branch needs that; this one does not). The selection is
 * snapshotted here so leaveChordView() can put it back.
 * @returns {boolean} True when the view actually changed
 */
function enterChordView() {
    if (state.chordViewActive && state.chordViewRequested) return false;
    state.viewBeforeChords = state.albumArtViewActive ? 'albumart' : 'lyrics';
    state.chordSourceRestore = {
        availableSources: state.availableSources,
        currentSourceIndex: state.currentSourceIndex,
        currentSourceLabel: state.currentSourceLabel
    };
    state.lyricsViewOverride = false;
    state.albumArtViewOverride = false;
    state.chordViewRequested = true;
    return true;
}

/**
 * Leaves the chord view and restores the view it covered (6.3).
 *
 * Previously the CHORDS pill always forced lyrics on the way out, so there was no route
 * back to the album-art view, and the only alternative (the ALBUM ART button) wrote the
 * persisted forceAlbumArtView setting as a side effect of navigation. The transient
 * albumArtViewOverride is the mirror of lyricsViewOverride and keeps this side-effect free.
 * @returns {string} The view that is now active ('lyrics' or 'albumart')
 */
function leaveChordView() {
    const restore = state.chordSourceRestore;
    state.chordViewRequested = false;
    state.chordViewActive = false;
    state.chordSourceRestore = null;
    if (state.viewBeforeChords === 'albumart') {
        state.lyricsViewOverride = false;
        state.albumArtViewOverride = true;
    } else {
        state.lyricsViewOverride = true;
        state.albumArtViewOverride = false;
    }
    // Put the source pills and the current selection back. rebuildLyrics() re-derives them
    // from getLyrics() anyway, but restoring keeps the strip stable for the current frame.
    if (restore) {
        state.availableSources = restore.availableSources;
        state.currentSourceIndex = restore.currentSourceIndex;
        state.currentSourceLabel = restore.currentSourceLabel;
    }
    return state.viewBeforeChords === 'albumart' ? 'albumart' : 'lyrics';
}

function rebuildLyrics(allowAutoSearch, skipRepaint) {
    if (allowAutoSearch === undefined) allowAutoSearch = true;
    refreshTrackMeta(state.currentMetadb);
    const raw = getLyrics(state.currentMetadb);
    const force = CONFIG.forceAlbumArtView;
    const auto = CONFIG.albumArtViewEnabled && (state.trackMeta.isInstrumental || !state.hasLyricSource);
    // albumArtViewOverride is the transient, non-persisted mirror of
    // lyricsViewOverride. It exists so leaveChordView() can restore the album-art view
    // without writing the persisted forceAlbumArtView setting.
    let albumArtActive = force || state.albumArtViewOverride || auto;
    if (state.lyricsViewOverride) albumArtActive = false;
    if (state.chordViewRequested) albumArtActive = false;
    state.albumArtViewActive = albumArtActive;
    if (state.albumArtViewActive) {
        resetLyricsForView();
        fetchAlbumArtViewArt();
        // rebuild the mask/shadow here too, so every caller of rebuildLyrics() - not
        // just updateLayout() - has them ready and on_paint never has to create anything.
        ensureAlbumArtViewCaches();
        if (!skipRepaint) window.Repaint();
        return;
    }
    
    // Chord view mode
    const chordForce = CONFIG.forceChordView;
    const chordAuto = CONFIG.chordViewEnabled && !state.hasLyricSource && !state.trackMeta.isInstrumental && !state.albumArtViewActive;
    let chordViewActive = chordForce || chordAuto || state.chordViewRequested;
    if (state.lyricsViewOverride) chordViewActive = false;
    state.chordViewActive = chordViewActive;
    if (state.chordViewActive) {
        resetLyricsForView();
        // resetLyricsForView() clears chordViewActive so a stale value cannot leak into the
        // album-art/lyrics views. The chord branch must re-arm it for this frame, otherwise
        // re-entering the view with already-loaded chords paints an empty panel.
        state.chordViewActive = true;
        stopChordAutoScroll();
        if (!state.chordData) {
            if (!loadLocalChordFile()) fetchChordData();
        }
        if (state.chordData && CONFIG.autoScrollChords && fb.IsPlaying && !fb.IsPaused) {
            startChordAutoScroll();
        }
        if (!skipRepaint) window.Repaint();
        return;
    }
    
    const romajiOn = CONFIG.romajiMode;
    const transOn = CONFIG.showTranslation;
    const mainH = CONFIG.fontSize * 1.7;
    const subH = CONFIG.fontSize * 1.05;
    state.isTrackInfo = raw.length > 0 && raw.every(function(line) { return line.time === -1; }) && !state.currentSourceLabel;
    const startY = (!state.isSynced && !state.isTrackInfo) ? (getHeaderReservedHeight() + 20) : (state.wh / 2 - mainH / 2);
    const processed = wrapAndPositionLines(raw, romajiOn, transOn, startY);
    if (state.isTrackInfo && processed.length > 0) {
        const totalHeight = processed.reduce(function(acc, l) { return acc + l.height + (l.subCount * subH) + LAYOUT.lyricsLineSpacing; }, 0) - LAYOUT.lyricsLineSpacing;
        const offsetY = (state.wh - totalHeight) / 2;
        processed.forEach(function(line) { line.y += offsetY; if (line.romajiY !== undefined) line.romajiY += offsetY; if (line.translationY !== undefined) line.translationY += offsetY; });
    }
    if (!state.isTrackInfo && processed.length > 0) {
        // Header sits fully above the first lyric line (uses reserved header height)
        state.headerY = processed[0].y - getHeaderReservedHeight();
    }
    state.lyrics = processed;
    applyRomajiToLyrics();
    processTranslationForLyrics();
    state.activeLineIdx = -1;
    state.scrollY = 0;
    state.targetScrollY = 0;
    if (CONFIG.showAlbumArt) fetchAlbumArt();
    if (state.isTrackInfo) {
        if (allowAutoSearch) performAutoSearch();
    }
    if (!state.isSynced && CONFIG.autoScrollPlainText && state.currentMetadb && !state.isTrackInfo) {
        startAutoScroll();
    } else {
        stopAutoScroll();
    }
    if (!skipRepaint) window.Repaint();
}
// --- Online Lyrics Search ---
function buildSearchUrl(source, info) {
    const artistEnc = encodeURIComponent(info.artist);
    const titleEnc = encodeURIComponent(info.title);
    switch (source) {
        case 'LRCLIB':
            return { url: 'https://lrclib.net/api/search?q=' + artistEnc + '+' + titleEnc, headers: { 'User-Agent': 'LyricView/1.0', 'Accept': 'application/json', 'Lrclib-App-Id': CONFIG.lrclibAppId } };
        case 'NetEase':
            return { url: 'https://music.163.com/api/search/get?s=' + artistEnc + '+' + titleEnc + '&type=1&offset=0&sub=false&limit=10', headers: { 'User-Agent': 'Mozilla/5.0', 'Referer': 'https://music.163.com/', 'Content-Type': 'application/x-www-form-urlencoded', 'Cookie': 'appver=2.0.2', 'X-Real-IP': '202.96.0.0' } };
        case 'Kugou':
            return { url: 'http://mobilecdn.kugou.com/api/v3/search/song?format=json&keyword=' + artistEnc + '+' + titleEnc + '&page=1&pagesize=10', headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' } };
        case 'UG_Chords':
            // UG has no public JSON API (the old /api/search endpoint returns 404).
            // The site's search.php page embeds results in a <div class="js-store"
            // data-content="..."> JSON blob that extractUGSearchFromHTML parses.
            return { url: 'https://www.ultimate-guitar.com/search.php?search_type=title&value=' + artistEnc + '+' + titleEnc, headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'text/html' } };
        default:
            return null;
    }
}

function searchLyricsOnline(source, registeredSource) {
    if (!state.currentMetadb) return;
    const info = getTrackInfo();
    if (!info) { fb.ShowPopupMessage('Could not determine artist/title for the current track.'); return; }
    if (source === 'All') { searchAllSourcesSequentially(info); return; }
    const built = buildSearchUrl(source, info);
    if (!built) return;
    const regSource = registeredSource || source;
    setStatusMessage('Searching ' + source + '...', 0);
    startHttpRequest(built.url, built.headers, { source: regSource, handle: state.currentMetadb });
}

function searchAllSourcesSequentially(info) {
    setStatusMessage('Searching all sources...', 0);
    const built = buildSearchUrl('NetEase', info);
    if (!built) return;
    startHttpRequest(built.url, built.headers, { source: 'AllSearch_NetEase', handle: state.currentMetadb });
}

function performAutoSearch() {
    if (!CONFIG.autoSearchOnline || !state.currentMetadb) return;
    if (CONFIG.autoSearchSkipQuery && CONFIG.autoSearchSkipQuery.trim() !== '') {
        const skipResult = getTF(CONFIG.autoSearchSkipQuery).EvalWithMetadb(state.currentMetadb);
        if (skipResult && skipResult !== '0' && skipResult !== '') return;
    }
    const info = getTrackInfo();
    if (!info) return;
    searchAllSourcesSequentially(info);
}

/**
 * Runs the global lyrics search chain (NetEase -> Kugou -> LRCLIB) from the SEARCH pill.
 *
 * Same chain as the "Search All Sources" context-menu item, but deliberately NOT gated on
 * CONFIG.autoSearchOnline: the pill is an explicit user action, whereas performAutoSearch()
 * only fires when the automatic setting is enabled. The auto-search skip query is not
 * applied either - skipping is an auto-search concept.
 * @returns {boolean} True when a request was issued
 */
function searchLyricsAllSources() {
    if (!state.currentMetadb) { setStatusMessage('No track selected', 2000); return false; }
    const info = getTrackInfo();
    if (!info) { setStatusMessage('Could not determine artist/title', 3000); return false; }
    searchAllSourcesSequentially(info);
    return true;
}

// --- Fetchers ---
function fetchLRCLIByID(resultId) {
    const url = 'https://lrclib.net/api/get/' + resultId;
    const headers = { 'User-Agent': 'LyricView/1.0', 'Accept': 'application/json', 'Lrclib-App-Id': CONFIG.lrclibAppId };
    startHttpRequest(url, headers, { source: 'LRCLIB_Fetch', handle: state.currentMetadb });
}

function fetchNetEaseLyric(songId, fallbackWhenEmpty) {
    const url = 'https://music.163.com/api/song/lyric?id=' + songId + '&tv=-1&kv=-1&lv=-1&os=pc';
    const headers = { 'User-Agent': 'Mozilla/5.0', 'Referer': 'https://music.163.com/', 'Content-Type': 'application/x-www-form-urlencoded', 'Cookie': 'appver=2.0.2', 'X-Real-IP': '202.96.0.0' };
    startHttpRequest(url, headers, { source: 'NetEase_Lyric', handle: state.currentMetadb, fallbackWhenEmpty: !!fallbackWhenEmpty });
}

// --- Kugou fetchers ---
function decodeBase64Utf8(b64) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let bytes = [];
    let buffer = 0, bits = 0;
    for (let i = 0; i < b64.length; i++) {
        const c = chars.indexOf(b64[i]);
        if (c === -1) continue;
        buffer = (buffer << 6) | c;
        bits += 6;
        if (bits >= 8) {
            bits -= 8;
            bytes.push((buffer >> bits) & 0xFF);
        }
    }
    let out = '';
    for (let i = 0; i < bytes.length; i++) {
        const b = bytes[i];
        if (b < 0x80) out += String.fromCharCode(b);
        else if (b < 0xE0) { out += String.fromCharCode(((b & 0x1F) << 6) | (bytes[++i] & 0x3F)); }
        else { out += String.fromCharCode(((b & 0x0F) << 12) | ((bytes[++i] & 0x3F) << 6) | (bytes[++i] & 0x3F)); }
    }
    return out;
}

/**
 * Fetch KRC lyric candidates for a Kugou song hash.
 * @param {string} hash Kugou song hash from the search API
 * @param {string} resultLabel Source label applied when lyrics are applied
 * @param {boolean} fallbackWhenEmpty When true, continue the all-search chain at LRCLIB if nothing is found
 */
function fetchKugouCandidates(hash, resultLabel, fallbackWhenEmpty) {
    const url = 'http://krcs.kugou.com/search?ver=1&man=yes&client=mobi&keyword=&duration=&hash=' + hash;
    const headers = { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' };
    startHttpRequest(url, headers, { source: 'Kugou_Krc', handle: state.currentMetadb, resultLabel: resultLabel || 'Kugou', fallbackWhenEmpty: !!fallbackWhenEmpty });
}

function fetchKugouDownload(id, accessKey, resultLabel, fallbackWhenEmpty) {
    const url = 'http://lyrics.kugou.com/download?ver=1&client=pc&id=' + id + '&accesskey=' + accessKey + '&fmt=lrc&charset=utf8';
    const headers = { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' };
    startHttpRequest(url, headers, { source: 'Kugou_Download', handle: state.currentMetadb, resultLabel: resultLabel || 'Kugou', fallbackWhenEmpty: !!fallbackWhenEmpty });
}

// --- UG Chord Fetchers ---
function fetchUGChordTab(tabUrl, resultLabel, fallbackWhenEmpty) {
    const headers = { 'User-Agent': 'Mozilla/5.0', 'Accept': 'text/html' };
    startHttpRequest(tabUrl, headers, { source: 'UG_Chord_Fetch', handle: state.currentMetadb, resultLabel: resultLabel || 'UG Chords', fallbackWhenEmpty: !!fallbackWhenEmpty, tabUrl: tabUrl });
}


function applyFetchedLyrics(lyricsText, source) {
    if (!lyricsText) {
        setStatusMessage(source + ': No lyrics found', 3000);
        return false;
    }
    lyricsText = cleanLrcText(lyricsText);
    setLyricsFromText(lyricsText);
    if (CONFIG.saveOption === 0 || CONFIG.saveOption === 2) saveLyricsToTrackFolder(lyricsText);
    if (CONFIG.saveOption === 1 || CONFIG.saveOption === 2) saveLyricsToTag();
    setStatusMessage('Loaded from ' + source, 2000);
    return true;
}

function applyFetchedChords(chordText, source) {
    if (!chordText) {
        setStatusMessage(source + ': No chords found', 3000);
        return false;
    }
    state.chordData = parseChords(chordText);
    state.hasChordSource = true;
    // Route through the shared helper so the BACK button knows which view to restore,
    // and so chordViewRequested keeps the chord sheet up across a later rebuild.
    enterChordView();
    state.chordViewActive = true;
    rebuildVisualLayout();
    if (CONFIG.chordSaveOption === 0 || CONFIG.chordSaveOption === 2) saveChordsToTrackFolder(chordText);
    if (CONFIG.chordSaveOption === 1 || CONFIG.chordSaveOption === 2) saveChordsToTag();
    setStatusMessage('Loaded chords from ' + source, 2000);
    return true;
}

function parseTranslationResponse(responseText, base) {
    if (!responseText) return null;
    let text = null;
    try {
        if (base.indexOf('mymemory') >= 0) {
            const data = JSON.parse(responseText);
            if (data && data.responseData && data.responseData.translatedText) {
                text = data.responseData.translatedText;
                // Strip MyMemory's appended warning notice
                text = text.replace(/\s*MYMEMORY WARNING:\s*.*$/i, '').trim();
            }
        } else if (base.indexOf('translate.googleapis.com') >= 0 || base.indexOf('translate_a/single') >= 0) {
            const data = JSON.parse(responseText);
            if (Array.isArray(data) && data[0] && Array.isArray(data[0])) {
                text = data[0].map(function(seg) { return seg && seg[0] ? seg[0] : ''; }).join('');
            }
        } else {
            // Custom/LibreTranslate-style JSON: { translatedText } or { data: { translations: [...] } }
            const data = JSON.parse(responseText);
            if (data && data.translatedText) text = data.translatedText;
            else if (data && data.data && data.data.translations && data.data.translations[0]) {
                text = data.data.translations[0].translatedText;
            }
        }
    } catch (e) {

        return null;
    }
    if (text) text = text.trim();
    return text || null;
}

// --- HTTP Requests & Response Handler ---
let _httpRequestSeq = 0;

/**
 * Issues an HTTP GET through the JSplitter 4.4.8 http API and routes its Promise
 * settlement into handleHttpResponse(). The pending record is kept in
 * state.pendingRequests until settlement so clearActiveMetadata()/unload can cancel it.
 * @param {string} url Request URL
 * @param {Object<string,string>} headers Request headers
 * @param {object} pending Dispatch metadata ({ source, handle, ... })
 */
function startHttpRequest(url, headers, pending) {
    const id = ++_httpRequestSeq;
    state.pendingRequests[id] = pending;
    try {
        pending.task = http.RequestAsync(url, { Method: 'GET', Headers: headers, Timeout: 60000 });
    } catch (e) {
        delete state.pendingRequests[id];
        handleHttpResponse(pending, false, 0, '');
        return;
    }
    pending.task.Result.then(function(response) {
        if (pending.cancelled) return;
        delete state.pendingRequests[id];
        handleHttpResponse(pending, response.Status === 200, response.Status, response.Body);
    }, function(err) {
        if (pending.cancelled) return;
        delete state.pendingRequests[id];
        const status = (err && typeof err.Status === 'number') ? err.Status : 0;
        handleHttpResponse(pending, false, status, '');
    });
}

function abortPendingRequests() {
    const pendingMap = state.pendingRequests;
    Object.keys(pendingMap).forEach(function(id) {
        const pending = pendingMap[id];
        pending.cancelled = true;
        if (pending.task) {
            try { pending.task.Abort(); } catch (e) { /* already settled */ }
        }
    });
    state.pendingRequests = {};
}

function handleHttpResponse(pending, success, status, response_text) {
    if (!pending.isBatch && !sameTrack(pending.handle, state.currentMetadb)) return;
    if (!success || status !== 200) {
        if (pending.source === 'Translation') {
            // Network/HTTP errors must not stall the translation batch: release the
            // in-flight slot, mark the line as failed and continue draining.
            // Only release the key when the response belongs to the current generation: a
            // refetch abandons its requests and re-requests the same text, so releasing from a
            // stale response would free the *new* request's slot (ABA).
            if (pending.generation === state.trackGeneration && pending.cacheKey !== undefined) {
                state.translationInFlightKeys.delete(pending.cacheKey);
            }
            state.translationInFlight = state.translationInFlightKeys.size;
            if (pending.line) pending.line.transStatus = 'error';
            window.Repaint();
            if (state.translationQueue.length > 0) drainTranslationQueue();
            else if (state.translationInFlight === 0 && state.translationAttempted) saveTranslationsToDisk();
        } else if (pending.isBatch) {
            state.batchChordDone++;
            state.batchChordFail++;
            batchChordScheduleNext();
        } else {
            setStatusMessage(pending.source + ' failed (HTTP ' + status + ')', 3000);
        }
        return;
    }
    try {
        switch (pending.source) {
            case 'LRCLIB': handleLRCLIBSearchResults(response_text); return;
            case 'LRCLIB_Fetch': {
                const r = parseLRCLIBFetchResponse(response_text);
                if (r) {
                    applyFetchedLyrics(r.text, 'LRCLIB');
                    setStatusMessage('LRCLIB: ' + (r.type === 'synced' ? 'synced' : 'plain') + ' lyrics loaded', 2000);
                } else {
                    setStatusMessage('LRCLIB: Empty', 3000);
                }
            } return;
            case 'NetEase': handleNetEaseSearchResults(response_text); return;
            case 'NetEase_Lyric': {
                const t = parseNetEaseLyricResponse(response_text);
                if (t) applyFetchedLyrics(t, 'NetEase');
                else if (pending.fallbackWhenEmpty) {
                    setStatusMessage('NetEase: not found, trying Kugou...', 0);
                    searchLyricsOnline('Kugou', 'AllSearch_Kugou');
                } else setStatusMessage('NetEase: Empty', 3000);
            } return;
            case 'Kugou': handleKugouSearchResults(response_text); return;
            case 'Kugou_Krc': handleKugouKrcResponse(response_text, pending); return;
            case 'Kugou_Download': handleKugouDownloadResponse(response_text, pending); return;
            case 'UG_Chords': handleUGChordSearchResults(response_text); return;
            case 'UG_Chord_Fetch': handleUGChordFetchResponse(response_text, pending); return;
            case 'Batch_UG_Search': handleBatchChordSearchResults(response_text, pending); return;
            case 'Batch_UG_Fetch': handleBatchChordFetchResponse(response_text, pending); return;
            case 'Translation': {
                // Release only for the current generation - see the stale-response note in the
                // error branch above.
                if (pending.generation === state.trackGeneration && pending.cacheKey !== undefined) {
                    state.translationInFlightKeys.delete(pending.cacheKey);
                }
                state.translationInFlight = state.translationInFlightKeys.size;
                if (pending.generation !== state.trackGeneration) return;
                const t = parseTranslationResponse(response_text, CONFIG.translationApiBase || '');
                if (t) {
                    state.translationCache[pending.cacheKey] = t;
                    if (pending.line) {
                        pending.line.translation = t;
                        pending.line.transStatus = 'done';
                    }
                } else if (pending.line) {
                    pending.line.transStatus = 'error';
                }
                window.Repaint();
                if (state.translationQueue.length > 0) {
                    drainTranslationQueue();
                } else if (state.translationInFlight === 0 && state.translationAttempted) {
                    saveTranslationsToDisk();
                }
                return;
            }
            case 'AutoSearch_LRCLIB': {
                const t = parseLRCLIBAutoSearchResponse(response_text);
                if (t) applyFetchedLyrics(t, 'LRCLIB (Auto)'); else setStatusMessage('Auto: nothing found', 3000);
            } return;
            case 'AllSearch_NetEase': {
                try {
                    const data = JSON.parse(response_text);
                    if (data && data.result && data.result.songs && data.result.songs.length > 0) {
                        const songId = data.result.songs[0].id;
                        setStatusMessage('NetEase: fetching lyrics...', 0);
                        fetchNetEaseLyric(songId, true);
                        return;
                    }
                } catch (e) { /* ignore */ }
                setStatusMessage('NetEase: not found, trying Kugou...', 0);
                searchLyricsOnline('Kugou', 'AllSearch_Kugou');
                return;
            }
            case 'AllSearch_Kugou': {
                let song = null;
                try {
                    const data = JSON.parse(response_text);
                    const songs = data && data.data && data.data.info;
                    if (songs && songs.length > 0) song = songs[0];
                } catch (e) { /* ignore */ }
                if (song && song.hash) {
                    setStatusMessage('Auto: fetching Kugou lyrics...', 0);
                    fetchKugouCandidates(song.hash, 'Kugou', true);
                } else {
                    setStatusMessage('Kugou: not found, trying LRCLIB...', 0);
                    tryAllSearchLRCLIB();
                }
            } return;
            case 'AllSearch_LRCLIB': {
                let r = parseLRCLIBFetchResponse(response_text);
                if (!r) {
                    try {
                        const data = JSON.parse(response_text);
                        if (data && data.length > 0) {
                            const best = data[0];
                            if (best.syncedLyrics && best.syncedLyrics.trim()) r = { text: best.syncedLyrics.trim(), type: 'synced' };
                            if (!r && best.plainLyrics && best.plainLyrics.trim()) r = { text: best.plainLyrics.trim(), type: 'plain' };
                            if (!r && best.id) { fetchLRCLIByID(best.id); return; }
                        }
                    } catch (e) { /* ignore */ }
                }
                if (r) {
                    applyFetchedLyrics(r.text, 'LRCLIB');
                    setStatusMessage('LRCLIB: ' + (r.type === 'synced' ? 'synced' : 'plain') + ' lyrics loaded', 2000);
                    return;
                }
                else {
                    setStatusMessage('LRCLIB: not found', 3000);
                    return;
                }
            } return;
        }
    } catch (e) {
        setStatusMessage('Parse error: ' + pending.source, 3000);
    }
}

function tryAllSearchLRCLIB() {
    try {
        const info = getTrackInfo();
        if (info) {
            const url = 'https://lrclib.net/api/search?q=' + encodeURIComponent(info.artist) + '+' + encodeURIComponent(info.title);
            const headers = { 'User-Agent': 'LyricView/1.0', 'Accept': 'application/json', 'Lrclib-App-Id': CONFIG.lrclibAppId };
            startHttpRequest(url, headers, { source: 'AllSearch_LRCLIB', handle: state.currentMetadb });
        } else {
            setStatusMessage('No results from any source', 3000);
        }
    } catch (e) {

    }
}

// ========== LRCLIB parsers ==========
function handleLRCLIBSearchResults(jsonText) {
    const data = JSON.parse(jsonText);
    if (!Array.isArray(data) || data.length === 0) { setStatusMessage('LRCLIB: No results', 3000); return; }
    state.searchResults = { source: 'LRCLIB', items: data.slice(0, LAYOUT.searchResultMax), handle: state.currentMetadb };
    setStatusMessage('LRCLIB: ' + state.searchResults.items.length + ' results', 5000);
    window.SetTimeout(showSearchResultPicker, 100);
}

function parseLRCLIBFetchResponse(jsonText) {
    const data = JSON.parse(jsonText);
    if (data.syncedLyrics && data.syncedLyrics.trim()) return { text: data.syncedLyrics.trim(), type: 'synced' };
    if (data.plainLyrics && data.plainLyrics.trim()) return { text: data.plainLyrics.trim(), type: 'plain' };
    return null;
}

function parseLRCLIBAutoSearchResponse(jsonText) {
    const data = JSON.parse(jsonText);
    if (!Array.isArray(data) || data.length === 0) return null;
    const best = data[0];
    if (best.syncedLyrics && best.syncedLyrics.trim()) return best.syncedLyrics.trim();
    // Synced not in search result, but we have an ID — fetch by ID to get full data (may include syncedLyrics)
    if (best.id) { fetchLRCLIByID(best.id); return null; }
    if (best.plainLyrics && best.plainLyrics.trim()) return best.plainLyrics.trim();
    const url = 'https://lrclib.net/api/get?artist_name=' + encodeURIComponent(best.artistName || '') + '&track_name=' + encodeURIComponent(best.trackName || '') + '&album_name=' + encodeURIComponent(best.albumName || '') + '&duration=' + (best.duration || 0);
    const headers = { 'User-Agent': 'LyricView/1.0', 'Accept': 'application/json', 'Lrclib-App-Id': CONFIG.lrclibAppId };
    startHttpRequest(url, headers, { source: 'LRCLIB_Fetch', handle: state.currentMetadb });
    return null;
}

// ========== NetEase parsers ==========
function handleNetEaseSearchResults(jsonText) {
    const data = JSON.parse(jsonText);
    if (!data.result || !data.result.songs || data.result.songs.length === 0) { setStatusMessage('NetEase: No results', 3000); return; }
    state.searchResults = { source: 'NetEase', items: data.result.songs.slice(0, LAYOUT.searchResultMax), handle: state.currentMetadb };
    setStatusMessage('NetEase: ' + state.searchResults.items.length + ' results', 5000);
    window.SetTimeout(showSearchResultPicker, 100);
}

function parseNetEaseLyricResponse(jsonText) {
    const data = JSON.parse(jsonText);
    if (data.lrc && data.lrc.lyric && data.lrc.lyric.trim()) return data.lrc.lyric.trim();
    if (data.tlyric && data.tlyric.lyric && data.tlyric.lyric.trim()) return data.tlyric.lyric.trim();
    return null;
}

// ========== Kugou parsers ==========
function handleKugouSearchResults(jsonText) {
    const data = JSON.parse(jsonText);
    const songs = data && data.data && data.data.info;
    if (!Array.isArray(songs) || songs.length === 0) { setStatusMessage('Kugou: No results', 3000); return; }
    state.searchResults = { source: 'Kugou', items: songs.slice(0, LAYOUT.searchResultMax), handle: state.currentMetadb };
    setStatusMessage('Kugou: ' + state.searchResults.items.length + ' results', 5000);
    window.SetTimeout(showSearchResultPicker, 100);
}

function handleKugouKrcResponse(jsonText, pending) {
    let candidate = null;
    try {
        const data = JSON.parse(jsonText);
        const candidates = data && data.candidates;
        if (Array.isArray(candidates) && candidates.length > 0) {
            candidates.sort(function(a, b) { return (b.score || 0) - (a.score || 0); });
            candidate = candidates[0];
        }
    } catch (e) { /* ignore */ }
    if (candidate && candidate.id && candidate.accesskey) {
        fetchKugouDownload(candidate.id, candidate.accesskey, pending.resultLabel, pending.fallbackWhenEmpty);
        return;
    }
    if (pending.fallbackWhenEmpty) {
        setStatusMessage('Kugou: not found, trying LRCLIB...', 0);
        tryAllSearchLRCLIB();
    } else {
        setStatusMessage('Kugou: No lyrics found', 3000);
    }
}

function handleKugouDownloadResponse(jsonText, pending) {
    let lyrics = null;
    try {
        const data = JSON.parse(jsonText);
        if (data && data.status === 200 && data.content) lyrics = decodeBase64Utf8(data.content);
    } catch (e) { /* ignore */ }
    if (lyrics) { applyFetchedLyrics(lyrics, pending.resultLabel || 'Kugou'); return; }
    if (pending.fallbackWhenEmpty) {
        setStatusMessage('Kugou: not found, trying LRCLIB...', 0);
        tryAllSearchLRCLIB();
    } else {
        setStatusMessage('Kugou: Could not extract lyrics', 3000);
    }
}

// ========== UG Chord parsers ==========
function handleUGChordSearchResults(jsonText) {
    const chordResults = extractChordResultsFromUGPayload(jsonText);

    if (chordResults.length === 0) {
        setStatusMessage('UG: No chord results found', 3000); 
        return; 
    }
    
    state.chordSearchResults = { source: 'UG Chords', items: chordResults.slice(0, LAYOUT.searchResultMax), handle: state.currentMetadb };
    setStatusMessage('UG Chords: ' + state.chordSearchResults.items.length + ' results', 5000);
    window.SetTimeout(showChordResultPicker, 100);
}

// Named HTML entities that appear in UG tab text: the site stores its page JSON
// entity-encoded inside an HTML attribute, and its tab markup is HTML. Anything missing here
// is left verbatim rather than guessed at.
const HTML_ENTITIES = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
    lsquo: '\u2018', rsquo: '\u2019', sbquo: '\u201A', ldquo: '\u201C', rdquo: '\u201D', bdquo: '\u201E',
    ndash: '\u2013', mdash: '\u2014', hellip: '\u2026', middot: '\u00B7', bull: '\u2022',
    prime: '\u2032', Prime: '\u2033', laquo: '\u00AB', raquo: '\u00BB',
    copy: '\u00A9', reg: '\u00AE', trade: '\u2122', deg: '\u00B0', plusmn: '\u00B1',
    times: '\u00D7', divide: '\u00F7', frac12: '\u00BD', frac14: '\u00BC', frac34: '\u00BE',
    sup2: '\u00B2', sup3: '\u00B3', micro: '\u00B5',
    euro: '\u20AC', pound: '\u00A3', yen: '\u00A5', cent: '\u00A2',
    sect: '\u00A7', para: '\u00B6', dagger: '\u2020', Dagger: '\u2021', permil: '\u2030',
    Agrave: '\u00C0', Aacute: '\u00C1', Acirc: '\u00C2', Atilde: '\u00C3', Auml: '\u00C4',
    Aring: '\u00C5', AElig: '\u00C6', Ccedil: '\u00C7',
    Egrave: '\u00C8', Eacute: '\u00C9', Ecirc: '\u00CA', Euml: '\u00CB',
    Igrave: '\u00CC', Iacute: '\u00CD', Icirc: '\u00CE', Iuml: '\u00CF',
    ETH: '\u00D0', Ntilde: '\u00D1',
    Ograve: '\u00D2', Oacute: '\u00D3', Ocirc: '\u00D4', Otilde: '\u00D5', Ouml: '\u00D6',
    Oslash: '\u00D8', Ugrave: '\u00D9', Uacute: '\u00DA', Ucirc: '\u00DB', Uuml: '\u00DC',
    Yacute: '\u00DD', THORN: '\u00DE', szlig: '\u00DF',
    agrave: '\u00E0', aacute: '\u00E1', acirc: '\u00E2', atilde: '\u00E3', auml: '\u00E4',
    aring: '\u00E5', aelig: '\u00E6', ccedil: '\u00E7',
    egrave: '\u00E8', eacute: '\u00E9', ecirc: '\u00EA', euml: '\u00EB',
    igrave: '\u00EC', iacute: '\u00ED', icirc: '\u00EE', iuml: '\u00EF',
    eth: '\u00F0', ntilde: '\u00F1',
    ograve: '\u00F2', oacute: '\u00F3', ocirc: '\u00F4', otilde: '\u00F5', ouml: '\u00F6',
    oslash: '\u00F8', ugrave: '\u00F9', uacute: '\u00FA', ucirc: '\u00FB', uuml: '\u00FC',
    yacute: '\u00FD', thorn: '\u00FE', yuml: '\u00FF'
};

/**
 * Decodes the HTML entities UG leaves in tab text and normalises curly quotes to ASCII.
 *
 * The old replace-chain knew seven entities, so `Let&rsquo;s` reached the painter and the
 * saved .chordpro verbatim. Numeric references are decoded generically (decimal and hex),
 * named ones through HTML_ENTITIES, and typographic quotes end up as plain ' and " so a
 * fetched sheet cannot mix ’ with '. One pass, so a double-encoded `&amp;lt;` decodes to
 * `&lt;` - the same result the old `&amp;`-last chain produced.
 * @param {string} text Entity-encoded text
 * @returns {string} Decoded text
 */
function decodeHtmlEntities(text) {
    if (!text) return text;
    const fromCodePoint = function(cp) {
        return (cp >= 0 && cp <= 0x10FFFF) ? String.fromCodePoint(cp) : null;
    };
    return text
        .replace(/&#x([0-9a-f]+);/gi, function(m, hex) {
            const ch = fromCodePoint(parseInt(hex, 16));
            return ch === null ? m : ch;
        })
        .replace(/&#(\d+);/g, function(m, dec) {
            const ch = fromCodePoint(parseInt(dec, 10));
            return ch === null ? m : ch;
        })
        .replace(/&([a-z][a-z0-9]{1,31});/gi, function(m, name) {
            const entity = HTML_ENTITIES[name];
            return entity === undefined ? m : entity;
        })
        .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
        .replace(/[\u201C\u201D\u201E]/g, '"');
}

/** Extract chord-type results from a UG search payload (JSON, with HTML fallback). */
function extractChordResultsFromUGPayload(payload) {
    let results = [];
    try {
        const data = JSON.parse(payload);
        if (data && data.data && data.data.results) results = data.data.results;
        else if (data && data.results) results = data.results;
        else if (Array.isArray(data)) results = data;
    } catch (e) {
        results = extractUGSearchFromHTML(payload);
    }
    return results.filter(function(r) {
        const t = (r.type || r.tab_type || r.tabType || '').toLowerCase();
        return t === 'chords' || t === 'ukulele chords';
    });
}

/** Pick the highest-voted chord result from a UG search payload (batch flow). */
function pickBestChordResult(payload) {
    let best = null;
    extractChordResultsFromUGPayload(payload).forEach(function(r) {
        if (!best || (r.votes || 0) > (best.votes || 0)) best = r;
    });
    return best;
}

// Extract the JSON UG embeds into its pages. Modern UG (2023+) stores the page data in
// <div class="js-store" data-content="{...}"> (entity-encoded JSON); older pages used a
// <script id="__UG_DATA__" type="application/json"> tag. Returns the parsed object or null.
function extractUGEmbeddedJson(html) {
    if (!html) return null;
    // Modern UG: <div class="js-store" data-content="...">
    const divMatch = html.match(/<div[^>]*\bclass="[^"]*\bjs-store\b[^"]*"[^>]*>/i);
    if (divMatch) {
        const dm = /data-content="([\s\S]*?)"/i.exec(divMatch[0]);
        if (dm && dm[1]) {
            try {
                return JSON.parse(decodeHtmlEntities(dm[1]));
            } catch (e) { /* ignore */ }
        }
    }
    // Legacy UG: <script id="__UG_DATA__" type="application/json">...</script>
    const ugDataMatch = html.match(/<script id="__UG_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
    if (ugDataMatch) {
        try {
            return JSON.parse(ugDataMatch[1]);
        } catch (e) { /* ignore */ }
    }
    return null;
}

// Turn raw UG tab markup (from wiki_tab.content) into plain chord text: drop [ch]/[tab]
// markers and stray tags, convert <br> to newlines, and decode HTML entities.
function normalizeUGTabContent(content) {
    if (!content) return content;
    return decodeHtmlEntities(content
        .replace(/\[\/?ch\]/gi, '')
        .replace(/\[\/?tab\]/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/\r?\n/g, '\n')
        .trim());
}

function extractUGSearchFromHTML(html) {
    // Fallback: extract search results from the JSON UG embeds into the page
    // (modern: <div class="js-store" data-content="...">, legacy: __UG_DATA__ script tag).
    const ugData = extractUGEmbeddedJson(html);
    if (ugData && ugData.store && ugData.store.page && ugData.store.page.data && Array.isArray(ugData.store.page.data.results)) {
        return ugData.store.page.data.results;
    }
    return [];
}

function handleUGChordFetchResponse(htmlText, pending) {
    // UG embeds tab data as JSON in the page: modern pages use
    // <div class="js-store" data-content="...">, older ones used
    // <script id="__UG_DATA__" type="application/json">. JSON-LD is a last resort.
    let chordText = null;

    // Try the embedded page JSON first
    const ugData = extractUGEmbeddedJson(htmlText);
    if (ugData) {
        chordText = normalizeUGTabContent(extractChordContentFromUGData(ugData));
    }

    // Fallback: JSON-LD
    if (!chordText) {
        const ldMatch = htmlText.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
        if (ldMatch) {
            try {
                const ld = JSON.parse(ldMatch[1]);
                if (ld.description) chordText = decodeHtmlEntities(ld.description);
            } catch (e) { /* ignore */ }
        }
    }

    // Last resort: regex extract from page - look for chord content in <pre> or similar
    if (!chordText) {
        chordText = extractChordsFromHTML(htmlText);
    }

    if (chordText) {
        applyFetchedChords(chordText, pending.resultLabel || 'UG Chords');
    } else if (pending.fallbackWhenEmpty) {
        setStatusMessage('UG: No chords found, trying next source...', 0);
        // Could chain to another source here
    } else {
        setStatusMessage('UG: Could not extract chords', 3000);
    }
}

function extractChordContentFromUGData(data) {
    // UG data structure varies - try common paths
    // data.store.page.data.tab_view.wiki_tab.content (current)
    // data.store.page.data.tab_view.content
    // data.store.page.data.tab.tab_content
    // data.store.page.data.tab.content
    // data.store.page.data.tab.content_text
    try {
        if (data.store && data.store.page && data.store.page.data) {
            const pageData = data.store.page.data;
            if (pageData.tab_view && pageData.tab_view.wiki_tab && pageData.tab_view.wiki_tab.content) return pageData.tab_view.wiki_tab.content;
            if (pageData.tab_view && pageData.tab_view.content) return pageData.tab_view.content;
            if (pageData.tab && pageData.tab.tab_content) return pageData.tab.tab_content;
            if (pageData.tab && pageData.tab.content) return pageData.tab.content;
            if (pageData.tab && pageData.tab.content_text) return pageData.tab.content_text;
        }
    } catch (e) { /* ignore */ }
    return null;
}

function extractChordsFromHTML(html) {
    // Regex fallback: find chord content in page
    // Look for <pre class="chord-content"> or <div class="js-tab-content"> or similar
    const patterns = [
        /<pre[^>]*class="[^"]*chord[^"]*"[^>]*>([\s\S]*?)<\/pre>/i,
        /<div[^>]*class="[^"]*js-tab-content[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
        /<div[^>]*class="[^"]*tab-content[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
        /<pre[^>]*class="[^"]*tab-content[^"]*"[^>]*>([\s\S]*?)<\/pre>/i,
    ];
    
    for (let i = 0; i < patterns.length; i++) {
        const match = html.match(patterns[i]);
        if (match && match[1]) {
            // Clean HTML entities
            let text = decodeHtmlEntities(match[1]
                .replace(/<br\s*\/?>/gi, '\n')
                .replace(/<[^>]+>/g, ''))
                .trim();
            if (text.length > 50) return text; // Only return if substantial content
        }
    }
    return null;
}

// ========== Result Picker ==========
function showSearchResultPicker() {
    if (!state.searchResults || !state.searchResults.items || state.searchResults.items.length === 0) {
        state.searchResults = null;
        return;
    }
    if (state.searchResults.handle !== state.currentMetadb) { state.searchResults = null; return; }
    const m = window.CreatePopupMenu();
    const src = state.searchResults.source;
    m.AppendMenuItem(MF_STRING, 0, 'Results from ' + src + ' (cancel to dismiss)');
    m.AppendMenuSeparator();
    let id = 1000;
    state.searchResults.items.forEach(function(item, idx) {
        let label = '';
        if (src === 'LRCLIB') {
            label = (idx + 1) + '. ' + (item.artistName || '?') + ' - ' + (item.trackName || '?');
            if (item.albumName) label += ' [' + item.albumName + ']';
            if (item.duration) label += ' (' + utils.FormatDuration(item.duration) + ')';
            label += (item.syncedLyrics && item.syncedLyrics.trim()) ? ' ✓ [Synced]' : ' [Plain]';
        } else if (src === 'NetEase') {
            const artists = (item.artists || []).map(function(a) { return a.name; }).join(',') || '?';
            label = (idx + 1) + '. ' + artists + ' - ' + (item.name || '?');
            if (item.album && item.album.name) label += ' [' + item.album.name + ']';
            if (item.duration) label += ' (' + utils.FormatDuration(Math.round(item.duration / 1000)) + ')';
            label += ' ✓ [Synced]';
        } else if (src === 'Kugou') {
            label = (idx + 1) + '. ' + (item.singername || '?') + ' - ' + (item.songname || '?');
            if (item.album_name) label += ' [' + item.album_name + ']';
            if (item.duration) label += ' (' + utils.FormatDuration(Math.round(item.duration / 1000)) + ')';
            label += ' [Synced]';
        }
        m.AppendMenuItem(MF_STRING, 1000 + idx, label);
    });
    const ret = m.TrackPopupMenu(state.lastMouseX, state.lastMouseY);
    if (ret >= 1000) {
        const idx = ret - 1000;
        const selected = state.searchResults.items[idx];
        if (!selected) { state.searchResults = null; return; }
        setStatusMessage('Fetching...', 0);
        if (src === 'LRCLIB') {
            if (selected.id) fetchLRCLIByID(selected.id);
            else {
                const url = 'https://lrclib.net/api/get?artist_name=' + encodeURIComponent(selected.artistName || '') + '&track_name=' + encodeURIComponent(selected.trackName || '') + '&album_name=' + encodeURIComponent(selected.albumName || '') + '&duration=' + (selected.duration || 0);
                const headers = { 'User-Agent': 'LyricView/1.0', 'Accept': 'application/json', 'Lrclib-App-Id': CONFIG.lrclibAppId };
                startHttpRequest(url, headers, { source: 'LRCLIB_Fetch', handle: state.currentMetadb });
            }
        } else if (src === 'NetEase') {
            if (selected.id) fetchNetEaseLyric(selected.id);
        } else if (src === 'Kugou') {
            if (selected.hash) fetchKugouCandidates(selected.hash, 'Kugou', false);
        }
    } else {
        setStatusMessage('Search canceled', 1500);
    }
    state.searchResults = null;
}

// ========== Chord Result Picker ==========
function showChordResultPicker() {
    if (!state.chordSearchResults || !state.chordSearchResults.items || state.chordSearchResults.items.length === 0) {
        state.chordSearchResults = null;
        return;
    }
    if (state.chordSearchResults.handle !== state.currentMetadb) { state.chordSearchResults = null; return; }
    const m = window.CreatePopupMenu();
    m.AppendMenuItem(MF_STRING, 0, 'Results from UG Chords (cancel to dismiss)');
    m.AppendMenuSeparator();
    state.chordSearchResults.items.forEach(function(item, idx) {
        let label = (idx + 1) + '. ' + (item.artist_name || item.artist || '?') + ' - ' + (item.song_name || item.name || '?');
        if (item.rating) label += ' ★' + item.rating;
        if (item.votes) label += ' (' + item.votes + ' votes)';
        label += ' [' + (item.type || item.tab_type || 'Chords') + ']';
        m.AppendMenuItem(MF_STRING, 7000 + idx, label);
    });
    const ret = m.TrackPopupMenu(state.lastMouseX, state.lastMouseY);
    if (ret >= 7000) {
        const idx = ret - 7000;
        const selected = state.chordSearchResults.items[idx];
        if (!selected) { state.chordSearchResults = null; return; }
        setStatusMessage('Fetching chords...', 0);
        const tabUrl = selected.tab_url || selected.url || 'https://tabs.ultimate-guitar.com' + selected.tab_path;
        fetchUGChordTab(tabUrl, 'UG Chords', false);
    } else {
        setStatusMessage('Chord search canceled', 1500);
    }
    state.chordSearchResults = null;
}

// --- Source Switching ---
function switchToSource(index) {
    if (index < 0 || index >= state.availableSources.length) return;
    state.currentSourceIndex = index;
    const source = state.availableSources[index];
    state.originalLyricsText = source.text;
    state.lyrics = parseLyrics(source.text);
    state.isSynced = state.lyrics.length > 0 && state.lyrics[0].time >= 0;
    state.currentSourceLabel = source.label;
    rebuildVisualLayout();
    setStatusMessage('Switched to ' + source.label, 2000);
}

// removed loadExternalLyricsFile() and findExternalLyricsFiles(). They only served the
// external-file cycle hit area in the bottom-right corner, which sat at
// ww - 54 .. ww - 4 x wh - 26 .. wh - 4 - entirely inside the lowest mode button
// (ALBUM ART / LYRICS, at least 44px wide plus a 4px margin), so it could never be
// reached. Switching .lrc/.txt is covered by the source pills.

// ========== Painting ==========
function paintHeader(gr, lines, headerDrawY) {
    const sFormat = CONFIG.textAlign === 0 ? DT_LEFT : (CONFIG.textAlign === 1 ? DT_CENTER : DT_RIGHT);
    const { padding } = LAYOUT;
    // the per-line height comes from the font that is actually drawn, so a custom
    // header-line override no longer overlaps the first lyric line.
    let y = headerDrawY;
    lines.forEach(function(line, idx) {
    let lineColor = state.colors.header;
    if (idx === 0 && CONFIG.headerLine1Color !== 0) lineColor = CONFIG.headerLine1Color;
        else if (idx === 1 && CONFIG.headerLine2Color !== 0) lineColor = CONFIG.headerLine2Color;
        // Cached in refreshFonts() (6.0) - this ran per paint frame before.
        let lineFont = state.fontHeader;
        if (idx === 0) lineFont = state.fontHeaderLine1 || state.fontHeader;
        else if (idx === 1) lineFont = state.fontHeaderLine2 || state.fontHeader;
        const lineHeight = getHeaderLineHeight(idx);
        let effectiveHeaderColor = lineColor;
        if (CONFIG.useAccentColor && state.extractedAccentColor !== null) {
            if (idx === 0) {
                effectiveHeaderColor = (CONFIG.headerLine1Color !== 0) ? CONFIG.headerLine1Color : state.extractedAccentColor;
            } else if (idx === 1) {
                effectiveHeaderColor = state.extractedAccentColor & 0xCCFFFFFF;
            } else {
                effectiveHeaderColor = state.extractedAccentColor;
            }
        }
        gr.GdiDrawText(line, lineFont, effectiveHeaderColor, padding, y, state.ww - padding * 2, lineHeight, sFormat | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
        y += lineHeight;
    });
}

// Styled album-art view for instrumental tracks (matches Album Art Display style)
function paintAlbumArtView(gr) {
    const area = getAlbumArtViewArea();
    if (!state.albumArtViewImg) {
        const msgFont = state.fontMsg || state.fontMain;
        const msg = "\u266A Instrumental";
        gr.GdiDrawText(msg, msgFont, themeIsLight ? LIGHT_TEXT : RGB(200, 200, 200), 0, (state.wh - CONFIG.fontSize * 2) / 2, state.ww, CONFIG.fontSize * 2, DT_CENTER | DT_VCENTER);
        return;
    }

    const artBounds = getAlbumArtViewRect();
    if (!artBounds) return;

    // Drop shadow (built by ensureAlbumArtViewCaches from the layout path, never here)
    if (CONFIG.albumArtViewShowShadow && state.albumArtViewShadowImg) {
        const shadow = state.albumArtViewShadowImg;
        const drawW = shadow.Width, drawH = shadow.Height;
        const drawX = artBounds.x + artBounds.w / 2 - drawW / 2 + CONFIG.albumArtViewShadowOffsetX;
        const drawY = artBounds.y + artBounds.h / 2 - drawH / 2 + CONFIG.albumArtViewShadowOffsetY;
        gr.DrawImage(shadow, drawX, drawY, drawW, drawH, 0, 0, drawW, drawH, 0, 255);
    }

    // Main art
    if (CONFIG.albumArtViewRoundedCorners && state.albumArtViewMaskedImg) {
        const masked = state.albumArtViewMaskedImg;
        gr.DrawImage(masked.img, masked.x, masked.y, masked.w, masked.h, 0, 0, masked.w, masked.h, 0, 255);
    } else {
        const draw = computeAlbumArtViewDraw(area);
        gr.DrawImage(state.albumArtViewImg, draw.dest.x, draw.dest.y, draw.dest.w, draw.dest.h,
            draw.src.x, draw.src.y, draw.src.w, draw.src.h, 0, 255);
    }

    // Optional track text below the art
    if (CONFIG.albumArtViewShowTrackText && state.currentMetadb) {
        const fh = CONFIG.headerFontSize || 22;
        const lineHeight = fh + ALBUM_ART_VIEW_TEXT_LINE_PAD;
        const textStartY = area.y + area.h + 16;
        const line1 = state.trackMeta.albumArtViewLine1;
        const line2 = state.trackMeta.albumArtViewLine2;
        const textFont = state.fontAlbumArtText || state.fontHeader;
        // Light backdrop: drop a light-configured color (white by default) and use the dark header text
        // so artist/title stay readable; Dark mode keeps the user's pick.
        const line1Color = themeIsLight ? state.colors.header : CONFIG.albumArtViewTrackTextLine1Color;
        const line2Color = themeIsLight ? state.colors.header : CONFIG.albumArtViewTrackTextLine2Color;
        if (line1) gr.GdiDrawText(line1, textFont, line1Color, 0, textStartY, state.ww, lineHeight, DT_CENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
        if (line2) gr.GdiDrawText(line2, textFont, line2Color, 0, textStartY + lineHeight, state.ww, lineHeight, DT_CENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
    }
}

// ========== Chord View Painting ==========
function paintChordView(gr) {
    const mainFont = state.fontMain;
    const highlightFont = state.fontHighlight || mainFont;
    if (!state.chordData || !state.chordData.sections || state.chordData.sections.length === 0) {
        const msgFont = state.fontMsg || mainFont;
        const msg = "\u{1F3B8} No chords found";
        gr.GdiDrawText(msg, msgFont, RGB(200, 200, 200), 0, (state.wh - CONFIG.fontSize * 2) / 2, state.ww, CONFIG.fontSize * 2, DT_CENTER | DT_VCENTER);
        return;
    }

    const { padding } = LAYOUT;
    const sFormat = DT_LEFT; // chords typically left-aligned
    const lineH = getChordLineHeight();
    // Whole-pixel offset + integer line grid (see on_paint) so the chord sheet scrolls rigidly
    const scrollOffset = Math.round(state.chordScrollY);
    let y = Math.round(padding) - scrollOffset;

    // Draw sections: [Intro], [Verse], [Chorus], etc.
    state.chordData.sections.forEach(function(section) {
        // Section header
        const headerDrawY = y;
        if (headerDrawY > -lineH && headerDrawY < state.wh) {
            gr.GdiDrawText(section.name, highlightFont, state.colors.highlight, padding, headerDrawY, state.ww - padding * 2, lineH, sFormat | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
        }
        y += lineH + 4;

        // Chord lines
        section.lines.forEach(function(line) {
            const drawY = y;
            // The cursor advances unconditionally — never move it inside the viewport cull or
            // fade branch. A chord line scrolled above the fade zone would otherwise lose
            // a line height, desyncing painting from getChordTotalHeight(), which is the
            // basis of the wheel clamp and the auto-scroll limit.
            if (drawY > -lineH && drawY < state.wh) {
                const fadeAlpha = calculateFadeOpacity(drawY, lineH, state.wh, LAYOUT.lyricsFadeHeight);
                if (fadeAlpha > 0 && line.chords) {
                    gr.GdiDrawText(line.chords, mainFont, setAlpha(state.colors.txt, fadeAlpha), padding, drawY, state.ww - padding * 2, lineH, sFormat | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
                }
            }
            let lyricsStep = 0;
            if (line.lyrics) {
                const lyricsY = drawY + lineH;
                if (lyricsY > -lineH && lyricsY < state.wh) {
                    const lyricsFade = calculateFadeOpacity(lyricsY, lineH, state.wh, LAYOUT.lyricsFadeHeight);
                    if (lyricsFade > 0) {
                        gr.GdiDrawText(line.lyrics, state.fontSub, setAlpha(state.colors.txt, Math.floor(lyricsFade * 0.7)), padding, lyricsY, state.ww - padding * 2, lineH, sFormat | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
                    }
                }
                lyricsStep = lineH;
            }
            y += lyricsStep + lineH + LAYOUT.lyricsLineSpacing;
        });
        y += 8; // section spacing
    });
}

function on_paint(gr) {
    const { padding } = LAYOUT;
    const sFormat = CONFIG.textAlign === 0 ? DT_LEFT : (CONFIG.textAlign === 1 ? DT_CENTER : DT_RIGHT);
    gr.FillSolidRect(0, 0, state.ww, state.wh, state.colors.bg);
    // The bottom strip's hit rects are cleared here, before the early returns below — those
    // skip the painters that populate them, so on_mouse_lbtn_down would otherwise dispatch
    // against the previous lyrics frame's geometry.
    state.modeBtnRects = [];
    state.sourceLabelsRects = [];
    state.bottomActionRects = [];
    // Idle stopped view: draw only centered title text, skip all heavy drawing (images/lyrics)
    if (state.isStoppedView) {
        gr.GdiDrawText('Lyric Art and Chords', state.fontHighlight || state.fontMain, setAlpha(state.colors.txt, 180), 0, 0, state.ww, state.wh, DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
        return;
    }
    if (CONFIG.showBlurredBg && state.bgImg && state.bgImg.Width > 0 && state.bgImg.Height > 0) {
        const scale = Math.max(state.ww / state.bgImg.Width, state.wh / state.bgImg.Height);
        const dw = state.bgImg.Width * scale, dh = state.bgImg.Height * scale;
        gr.DrawImage(state.bgImg, (state.ww - dw) / 2, (state.wh - dh) / 2, dw, dh, 0, 0, state.bgImg.Width, state.bgImg.Height, 0, CONFIG.blurOpacity);
        gr.FillSolidRect(0, 0, state.ww, state.wh, state.colors.overlay);
    }
    const toast = toastRect();
    if (toast) {
        const msgFont = state.fontMsg || state.fontMain;
        const r = toast.h / 2;
        gr.FillRoundRect(toast.x, toast.y, toast.w, toast.h, r, r, RGBA(0, 0, 0, 200));
        gr.GdiDrawText(state.statusMessage, msgFont, RGB(255, 255, 255), toast.x, toast.y, toast.w, toast.h, DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
    }
    const metaFont = state.fontMeta || state.fontMain;
    const metaColor = (CONFIG.useAccentColor && state.extractedAccentColor !== null) ? state.extractedAccentColor : state.colors.highlight;
    if (state.currentKey && CONFIG.showInitialKey) {
        gr.GdiDrawText('♪ = ' + state.currentKey, metaFont, metaColor, LAYOUT.metadataCornerMargin, _scale(6), _scale(82.5), CONFIG.fontSize + 6, DT_LEFT | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
    }
    if (state.currentBPM && CONFIG.showBPM) {
        const bpmW = _scale(82.5);
        gr.GdiDrawText('BPM: ' + state.currentBPM, metaFont, metaColor, state.ww - bpmW - LAYOUT.metadataCornerMargin, _scale(6), bpmW, CONFIG.fontSize + 6, DT_RIGHT | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
    }
    if (state.albumArtViewActive) {
        paintAlbumArtView(gr);
        // the bottom strip is painted here too. Returning before paintModeButtons() is
        // what made the 4.5 "LYRICS" button invisible in the album-art view while its stale
        // hit rect stayed clickable.
        paintSourceLabels(gr);
        paintModeButtons(gr);
        return;
    }
    if (state.chordViewActive) {
        paintChordView(gr);
        paintSourceLabels(gr);
        paintModeButtons(gr);
        return;
    }
    // Single whole-pixel scroll offset for this frame: rounding once (instead of rounding
    // every line's fractional difference) keeps all lines, sub-lines, the header and the
    // header clip line on one rigid grid, so the scroll can no longer look wobbly.
    const scrollOffset = Math.round(state.scrollY);
    let artBottomY = 0;
    const showLyricsArt = CONFIG.showAlbumArt && state.albumArtImg && state.albumArtImg.Width > 0 && state.albumArtImg.Height > 0 && !state.isTrackInfo;
    if (showLyricsArt) {
        const artX = (state.ww - state.albumArtImg.Width) / 2;
        const spaceAbove = Math.max(_scale(7.5), (state.headerY - state.scrollY) / 2 - state.albumArtImg.Height / 2);
        const artY = Math.max(_scale(7.5), spaceAbove);
        gr.DrawImage(state.albumArtImg, artX, artY, state.albumArtImg.Width, state.albumArtImg.Height, 0, 0, state.albumArtImg.Width, state.albumArtImg.Height, 0, 255);
        artBottomY = artY + state.albumArtImg.Height + _scale(7.5);
    }
    const drawHeaderCondition = CONFIG.showHeader && !state.isTrackInfo && state.lyrics.length > 0 && !(state.isSynced && CONFIG.showAlbumArt && state.albumArtImg && fb.IsPlaying);
    if (drawHeaderCondition) {
        const info = getTrackInfo();
        if (info) {
            let lines = state.headerLines;
            if (!lines || lines.length === 0) {
                lines = buildHeaderLines(info);
                // Store the result — do NOT rebuild per paint frame.
                state.headerLines = lines;
            }
            const headerDrawY = (artBottomY > 0) ? artBottomY + _scale(3.75) : Math.round(state.headerY) - scrollOffset;
            if (lines.length) paintHeader(gr, lines, headerDrawY);
        }
    }
    if (state.isTrackInfo && !showLyricsArt) {
        state.lyrics.forEach(function(line) {
            if (line.role === 'album' && !CONFIG.showHeaderLine3) return;
            const drawY = line.y - scrollOffset;
            const fadeAlpha = calculateFadeOpacity(drawY, line.height, state.wh, LAYOUT.lyricsFadeHeight);
            if (fadeAlpha <= 0) return;
            if (line.role === 'title') {
                gr.GdiDrawText(line.text, state.fontHighlight || state.fontMain, setAlpha(state.colors.highlight, fadeAlpha), padding, drawY, state.ww - padding * 2, line.height, sFormat | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
            } else {
                gr.GdiDrawText(line.text, state.fontMain, setAlpha(RGB(255, 255, 255), fadeAlpha), padding, drawY, state.ww - padding * 2, line.height, sFormat | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
            }
        });
    } else {
        const subLineH = Math.round(CONFIG.fontSize * 1.05);
        // When the header is visible, skip lyric lines that have scrolled fully above it
        const headerClipY = CONFIG.showHeader ? Math.round(state.headerY + getHeaderReservedHeight()) - scrollOffset : 0;
        state.lyrics.forEach(function(line, i) {
            const drawY = line.y - scrollOffset;
            if (headerClipY > 0 && drawY + line.height <= headerClipY) return;
            const fadeAlpha = calculateFadeOpacity(drawY, line.height, state.wh, LAYOUT.lyricsFadeHeight);
            if (fadeAlpha <= 0) return;
            const isActive = (state.isSynced && i === state.activeLineIdx);
            gr.GdiDrawText(line.text, isActive ? (state.fontHighlight || state.fontMain) : state.fontMain, isActive ? setAlpha(state.colors.highlight, fadeAlpha) : setAlpha(state.colors.txt, fadeAlpha), padding, drawY, state.ww - padding * 2, line.height, sFormat | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
            // Romaji sub-line
            if (CONFIG.romajiMode && line.romaji && line.romajiY !== undefined) {
                const subDrawY = line.romajiY - scrollOffset;
                const subFade = calculateFadeOpacity(subDrawY, subLineH, state.wh, LAYOUT.lyricsFadeHeight);
                if (subFade > 0 && state.fontSub) {
                    gr.GdiDrawText(line.romaji, state.fontSub, setAlpha(state.colors.txt, Math.floor(subFade * 0.7)), padding, subDrawY, state.ww - padding * 2, subLineH, sFormat | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
                }
            }
            // Translation sub-line
            if (CONFIG.showTranslation && line.translation && line.translationY !== undefined) {
                const subDrawY = line.translationY - scrollOffset;
                const subFade = calculateFadeOpacity(subDrawY, subLineH, state.wh, LAYOUT.lyricsFadeHeight);
                if (subFade > 0 && state.fontSub) {
                    gr.GdiDrawText(line.translation, state.fontSub, setAlpha(state.colors.txt, Math.floor(subFade * 0.7)), padding, subDrawY, state.ww - padding * 2, subLineH, sFormat | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
                }
            }
        });
    }
    paintSourceLabels(gr);
    paintModeButtons(gr);
}

function paintSourceLabels(gr) {
    state.sourceLabelsRects = [];
    state.bottomActionRects = [];
    if (state.sourceLabelsOpacity <= 0) return;
    const labelFont = state.fontLabel || state.fontMain;
    const labelH = LAYOUT.sourceLabelHeight;
    const labelY = state.wh - labelH - LAYOUT.sourceLabelMargin;
    let labelX = LAYOUT.sourceLabelMargin;
    const alpha = state.sourceLabelsOpacity;
    if (state.availableSources && state.availableSources.length > 0) {
        state.availableSources.forEach(function(source, idx) {
            const prefix = source.label || (source.type === 'lrc' ? '[LRC]' : (source.type === 'txt' ? '[TXT]' : '[Tag]'));
            const labelW = pillWidth(prefix, labelFont, _scale(27));
            const isCurrent = (idx === state.currentSourceIndex);
            drawPill(gr, labelX, labelY, labelW, labelH, prefix, labelFont, isCurrent, alpha);
            state.sourceLabelsRects.push({ x: labelX, y: labelY, w: labelW, h: labelH });
            labelX += labelW + LAYOUT.sourceLabelSpacing;
        });
    }
    // Action pills (bottom-left): CHORDS toggle, plus the global lyric/chord searches.
    // On the lyrics view the two search pills stack above the first source pill; elsewhere
    // they stay inline with the sources.
    //
    // CHORDS is shown when the track actually has chords - a local .chordpro/.chordtab
    // file (probed once per track in refreshTrackMeta), or chords already loaded or fetched
    // for it. CONFIG.chordViewEnabled is deliberately NOT part of this test: it defaults to
    // true, which would put the pill on every track. CONFIG.forceChordView is kept so the user
    // can always get back out of a forced chord view.
    const chordToggleVisible = state.chordViewActive
        || state.hasChordSource
        || !!state.chordData
        || state.trackMeta.hasLocalChords
        || CONFIG.forceChordView;
    let chordsPillX = -1;
    if (chordToggleVisible) {
        const prefix = 'CHORDS';
        const labelW = pillWidth(prefix, labelFont, _scale(27));
        chordsPillX = labelX;
        drawPill(gr, labelX, labelY, labelW, labelH, prefix, labelFont, state.chordViewActive, alpha);
        state.bottomActionRects.push({ x: labelX, y: labelY, w: labelW, h: labelH, key: 'chords' });
        labelX += labelW + LAYOUT.sourceLabelSpacing;
    }
    if (state.currentMetadb) {
        const prefix = 'SEARCH LYRICS';
        const labelW = pillWidth(prefix, labelFont, _scale(27));
        // On the lyrics view both search pills form a column above the first source pill
        // (the [Tag] pill when the track has tag lyrics) instead of sitting inline after
        // the source/CHORDS row. SEARCH CHORDS stays on top of SEARCH LYRICS. In the
        // album-art and chord views it sits above the CHORDS pill instead.
        const stackAboveSources = !state.albumArtViewActive && !state.chordViewActive;
        const searchLyricsX = stackAboveSources ? LAYOUT.sourceLabelMargin : labelX;
        const searchLyricsY = stackAboveSources ? (labelY - labelH - LAYOUT.sourceLabelSpacing) : labelY;
        drawPill(gr, searchLyricsX, searchLyricsY, labelW, labelH, prefix, labelFont, false, alpha);
        state.bottomActionRects.push({ x: searchLyricsX, y: searchLyricsY, w: labelW, h: labelH, key: 'search' });
        const chordPrefix = 'SEARCH CHORDS';
        const chordW = pillWidth(chordPrefix, labelFont, _scale(27));
        const chordY = searchLyricsY - labelH - LAYOUT.sourceLabelSpacing;
        // Outside the lyrics view SEARCH CHORDS moves above the CHORDS pill (falling back
        // to its previous column when that pill is not shown).
        const searchChordsX = (!stackAboveSources && chordsPillX >= 0) ? chordsPillX : searchLyricsX;
        drawPill(gr, searchChordsX, chordY, chordW, labelH, chordPrefix, labelFont, false, alpha);
        state.bottomActionRects.push({ x: searchChordsX, y: chordY, w: chordW, h: labelH, key: 'chord_search' });
    }
}

// --- Mode Buttons (bottom-right: TRANSLATE / ROMAJI / LYRICS / BACK) ---
function paintModeButtons(gr) {
    state.modeBtnRects = [];
    // Guard on "is there a track, a source, or an art/chord view" — NOT on availableSources
    // alone. Lyrics fetched over the network are shown by setLyricsFromText(), which never
    // adds a source entry, so a track whose text came from LRCLIB/NetEase/Kugou has an empty
    // list. These buttons act on what is displayed, not on where it came from.
    const nothingToDo = !state.currentMetadb
        && state.availableSources.length === 0
        && !state.albumArtViewActive
        && !state.chordViewActive;
    if (nothingToDo || !state.sourceLabelsVisible || state.sourceLabelsOpacity <= 0) return;
    const btnFont = state.fontModeBtn || state.fontMain;
    const btnH = LAYOUT.sourceLabelHeight;
    const margin = LAYOUT.sourceLabelMargin;
    const spacing = LAYOUT.sourceLabelSpacing;
    const alpha = state.sourceLabelsOpacity;
    // In the album-art view the ALBUM ART slot becomes a LYRICS toggle back (feature 4.5);
    // in the chord view there is no art on screen, so the slot becomes the way back out.
    let thirdSlot = { text: 'ALBUM ART', active: CONFIG.forceAlbumArtView, key: 'albumart' };
    if (state.albumArtViewActive) {
        // Always offer a way out of an art view, including auto views on tracks without
        // a lyric source (which previously kept showing a dead ALBUM ART toggle).
        thirdSlot = { text: 'LYRICS', active: false, key: 'lyrics' };
    } else if (state.chordViewActive) {
        thirdSlot = { text: 'BACK', active: false, key: 'chord_back' };
    }
    const labels = [
        { text: 'TRANSLATE', active: CONFIG.showTranslation, key: 'translation' },
        { text: 'ROMAJI', active: CONFIG.romajiMode, key: 'romaji' },
        thirdSlot
    ];
    let btnY = state.wh - btnH - margin;
    for (let i = labels.length - 1; i >= 0; i--) {
        const label = labels[i];
        const btnW = pillWidth(label.text, btnFont, _scale(33));
        const btnX = state.ww - btnW - margin;
        drawPill(gr, btnX, btnY, btnW, btnH, label.text, btnFont, label.active, alpha);
        state.modeBtnRects.push({ x: btnX, y: btnY, w: btnW, h: btnH, key: label.key });
        btnY -= btnH + spacing;
    }
}

// ========== Event Handlers ==========
function on_size(w, h) {
    // on_size may be called internally without arguments, so fall back to the window size.
    const newW = w || window.Width;
    const newH = h || window.Height;
    // Size is applied immediately: it is cheap, and every paint/hit-test depends on it. A
    // track change cancels the named timers (clearActiveMetadata -> clearAllNamedTimers), so
    // deferring the assignment too could leave the panel at its previous size indefinitely.
    state.ww = newW;
    state.wh = newH;
    // The rebuild is what costs: updateLayout() re-parses the lyric source, re-runs the romaji
    // pass, re-translates and re-measures every wrapped line. A resize drag fires WM_SIZE
    // continuously, so coalesce those into one rebuild per gesture instead of one per event.
    if (state.layoutTimer) window.ClearTimeout(state.layoutTimer);
    state.layoutTimer = window.SetTimeout(function() {
        state.layoutTimer = null;
        // No invalidateAlbumArtViewCaches() here: ensureAlbumArtViewCaches() (called from
        // updateLayout) already compares token, area width/height and corner radius, so it
        // rebuilds on any real geometry change. Clearing the cache first meant those guards could
        // never hit, and every resize event paid for a Clone + Resize + ApplyMask plus a
        // CreateImage + StackBlur - two image builds and a blur per WM_SIZE.
        updateLayout(false, true);
    }, LAYOUT.resizeDebounceMs);
}

function on_font_changed() {
    refreshFonts(true);
    window.Repaint();
}

function on_colours_changed() {
    updateColors();
    window.Repaint();
}

function on_mouse_lbtn_down(x, y) {
    for (let i = 0; i < state.modeBtnRects.length; i++) {
        const rect = state.modeBtnRects[i];
        if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) {
            if (rect.key === 'translation') {
                setConfig('showTranslation', !CONFIG.showTranslation);
                if (!CONFIG.showTranslation) {
                    state.lyrics.forEach(function(line) { line.translation = undefined; line.transStatus = ''; });
                }
                updateLayout();
                setStatusMessage('Translation: ' + (CONFIG.showTranslation ? 'ON' : 'OFF'), 2000);
            } else if (rect.key === 'romaji') {
                setConfig('romajiMode', !CONFIG.romajiMode);
                if (!CONFIG.romajiMode) {
                    state.lyrics.forEach(function(line) { line.romaji = undefined; });
                }
                updateLayout();
                setStatusMessage('Romaji: ' + (CONFIG.romajiMode ? 'ON' : 'OFF'), 2000);
            } else if (rect.key === 'albumart') {
                // Always land in the album-art view. Toggling the persisted flag used to let a
                // stale lyricsViewOverride swallow the first click, so switching back needed two.
                state.lyricsViewOverride = false;
                state.albumArtViewOverride = false;
                setConfig('forceAlbumArtView', true);
                rebuildLyrics();
                // setStatusMessage('Album Art view: ' + (CONFIG.forceAlbumArtView ? 'FORCED' : 'Auto'), 2000);
            } else if (rect.key === 'lyrics') {
                // Mirror of the ALBUM ART branch: clear the forced setting too, so the pill
                // state and the next ALBUM ART click stay in sync.
                state.lyricsViewOverride = true;
                state.albumArtViewOverride = false;
                setConfig('forceAlbumArtView', false);
                rebuildLyrics();
                // setStatusMessage('Lyrics view', 2000);
            } else if (rect.key === 'chord_back') {
                // return to whatever the chord view covered, without persisting anything.
                const backTo = leaveChordView();
                rebuildLyrics();
                setStatusMessage(backTo === 'albumart' ? 'Back to Album Art view' : 'Back to Lyrics view', 2000);
            }
            showSourceLabelsTemporarily();
            return true;
        }
    }
    for (let i = 0; i < state.sourceLabelsRects.length; i++) {
        const rect = state.sourceLabelsRects[i];
        if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) {
            switchToSource(i);
            showSourceLabelsTemporarily();
            return true;
        }
    }
    for (let i = 0; i < state.bottomActionRects.length; i++) {
        const rect = state.bottomActionRects[i];
        if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) {
            if (rect.key === 'chords') {
                // both directions go through the shared helpers, so the CHORDS pill and
                // the BACK button restore exactly the same view.
                if (state.chordViewActive) {
                    const backTo = leaveChordView();
                    rebuildLyrics();
                    setStatusMessage(backTo === 'albumart' ? 'Back to Album Art view' : 'Back to Lyrics view', 2000);
                } else {
                    enterChordView();
                    rebuildLyrics();
                    setStatusMessage('Chord view', 2000);
                }
            } else if (rect.key === 'search') {
                searchLyricsAllSources();
            } else if (rect.key === 'chord_search') {
                searchLyricsOnline('UG_Chords');
            }
            showSourceLabelsTemporarily();
            return true;
        }
    }
    // the external-file cycle hit area in the bottom-right corner is gone. It sat at
    // ww - 54 .. ww - 4 x wh - 26 .. wh - 4, which is entirely inside the lowest mode button
    // (ALBUM ART / LYRICS, at least 44px wide with a 4px margin), so it could never be reached.
    if (state.chordViewActive && CONFIG.autoScrollChords) {
        if (state.chordAutoScrollTimer || state.chordAutoScrollPaused) {
            if (state.chordAutoScrollPaused) {
                startChordAutoScroll();
                setStatusMessage('Auto-scroll: RESUMED', 2000);
            } else {
                // stopChordAutoScroll() clears the timer and resets the paused flag,
                // so the flag has to be set afterwards.
                stopChordAutoScroll();
                state.chordAutoScrollPaused = true;
                setStatusMessage('Auto-scroll: PAUSED', 2000);
            }
            showSourceLabelsTemporarily();
            return true;
        }
    }
    return false;
}

function on_mouse_move(x, y) { 
    state.lastMouseX = x; 
    state.lastMouseY = y; 
    state.albumArtViewMouseX = x;
    state.albumArtViewMouseY = y;
    if (y > state.wh - 50) {
        showSourceLabelsTemporarily();
    }
}

function on_mouse_lbtn_dblclk(x, y) {
    if (!state.albumArtViewActive || !state.albumArtViewImg) return false;
    const rect = getAlbumArtViewRect();
    if (!rect) return false;
    if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) {
        // the foobar2000 picture viewer resolves the artwork from the handle, so
        // no temp JPEG is written and embedded art keeps its original format.
        const handle = state.albumArtViewHandle;
        if (handle) {
            try {
                fb.ShowPictureViewer(handle, state.albumArtViewArtId);
            } catch (e) {
                // The view passes need_stub = false, so an image on screen means real
                // artwork - but the viewer can still refuse it (an embedded-only file
                // with no external art of this type, for example). The path form
                // loads the resolved file directly and still works.
                const path = state.albumArtViewArtPath;
                let opened = false;
                if (path && utils.IsFile(path)) {
                    try { fb.ShowPictureViewer(path); opened = true; } catch (e2) { /* fall through */ }
                }
                if (!opened) setStatusMessage('No artwork for this track', 2000);
            }
        } else {
            setStatusMessage('No artwork for this track', 2000);
        }
        return true;
    }
    return false;
}

function on_mouse_mbtn_up(x, y) {
    if (!state.albumArtViewActive || !state.albumArtViewImg) return false;
    const rect = getAlbumArtViewRect();
    if (!rect) return false;
    if (x < rect.x || x > rect.x + rect.w || y < rect.y || y > rect.y + rect.h) return false;
    if (fb.IsPlaying) {
        if (fb.IsPaused) fb.Play(); else fb.Pause();
    } else if (state.currentMetadb) {
        fb.Play();
    }
    return true;
}

function on_mouse_wheel(step) {
    if (state.albumArtViewActive && CONFIG.albumArtViewWheelTrack) {
        const rect = getAlbumArtViewRect();
        const overArt = rect && state.albumArtViewMouseX >= rect.x && state.albumArtViewMouseX <= rect.x + rect.w && state.albumArtViewMouseY >= rect.y && state.albumArtViewMouseY <= rect.y + rect.h;
        if (overArt) {
            if (step > 0) fb.Prev(); else if (step < 0) fb.Next();
            return;
        }
    }
    if (state.chordViewActive) {
        const scrollStep = CONFIG.fontSize * 2;
        state.chordTargetScrollY -= step * scrollStep;
        const maxScroll = Math.max(0, getChordTotalHeight() - state.wh + 50);
        state.chordTargetScrollY = Math.max(0, Math.min(state.chordTargetScrollY, maxScroll));
        startChordSmoothScroll();
        if (CONFIG.autoScrollChords) {
            stopChordAutoScroll();
            if (state.chordAutoScrollResumeTimeout) window.ClearTimeout(state.chordAutoScrollResumeTimeout);
            state.chordAutoScrollResumeTimeout = window.SetTimeout(function() {
                stopChordSmoothScroll();
                state.chordScrollY = Math.round(state.chordScrollY);
                startChordAutoScroll();
            }, LAYOUT.autoScrollResumeDelayMs);
        }
        return;
    }
    const scrollStep = CONFIG.fontSize * 3;
    state.targetScrollY -= step * scrollStep;
    const maxScroll = state.lyrics.length > 0 ? Math.max(0, state.lyrics[state.lyrics.length - 1].y + state.lyrics[state.lyrics.length - 1].height - state.wh + 50) : 0;
    state.targetScrollY = Math.max(0, Math.min(state.targetScrollY, maxScroll));
    startSmoothScroll();
    if (state.isSynced) {
        if (fb.IsPlaying && !fb.IsPaused) {
            // Hold the user's manual position, then snap back to the active synced line after the delay
            state.userScrollOverride = true;
            if (state.userScrollResumeTimeout) window.ClearTimeout(state.userScrollResumeTimeout);
            state.userScrollResumeTimeout = window.SetTimeout(function() {
                state.userScrollOverride = false;
                state.userScrollResumeTimeout = null;
                checkSync(); // resume snapping to the active synced line
            }, LAYOUT.autoScrollResumeDelayMs);
        }
        // Paused (or not playing): no override timer; checkSync already skips when paused => free scroll
    } else if (CONFIG.autoScrollPlainText) {
        stopAutoScroll();
        if (state.autoScrollResumeTimeout) window.ClearTimeout(state.autoScrollResumeTimeout);
        state.autoScrollResumeTimeout = window.SetTimeout(function() {
            stopSmoothScroll();
            state.scrollY = Math.round(state.scrollY);
            startAutoScroll();
        }, LAYOUT.autoScrollResumeDelayMs);
    }
}

function on_mouse_rbtn_up(x, y) {
    state.lastMouseX = x; 
    state.lastMouseY = y; 
    if (state.searchResults && state.searchResults.items && state.searchResults.items.length > 0) {
        if (sameTrack(state.searchResults.handle, state.currentMetadb)) { showSearchResultPicker(); return true; }
        else state.searchResults = null;
    }
    const m = window.CreatePopupMenu();
    const markedInstr = isExplicitlyMarkedInstrumental(state.currentMetadb);
    m.AppendMenuItem(markedInstr ? MF_CHECKED : MF_STRING, 430, 'Instrumental');
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, 49, 'Search All Sources');
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, 50, 'Search LRCLIB');
    m.AppendMenuItem(MF_STRING, 51, 'Search NetEase');
    m.AppendMenuItem(MF_STRING, 54, 'Search Kugou');
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, 55, 'Search UG Chords');
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, 59, 'Set Font Size (' + CONFIG.fontSize + 'pt)...');
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, 209, 'Toggle BPM Display');
    m.AppendMenuItem(MF_STRING, 210, 'Toggle Initial Key Display');
    m.AppendMenuItem(CONFIG.autoScrollPlainText ? MF_CHECKED : MF_STRING, 211, 'Toggle Auto-Scroll (Plain Text)');
    m.AppendMenuSeparator();
    m.AppendMenuItem(CONFIG.autoSearchOnline ? MF_CHECKED : MF_STRING, 60, 'Auto-Search Lyrics Online');
    m.AppendMenuItem(MF_STRING, 58, 'Set Auto-Search Skip Query...');
    m.AppendMenuSeparator();
    const m_view = window.CreatePopupMenu();
    m_view.AppendMenuItem(MF_STRING, 10, 'Source: Now Playing');
    m_view.AppendMenuItem(MF_STRING, 11, 'Source: Follow Selection');
    m_view.CheckMenuRadioItem(10, 11, 10 + Math.min(CONFIG.sourceMode, 1));
    m_view.AppendMenuSeparator();
    m_view.AppendMenuItem(CONFIG.showBlurredBg ? MF_CHECKED : MF_STRING, 20, 'Show Blurred Background');
    if (CONFIG.showBlurredBg) {
        m_view.AppendMenuItem(MF_STRING, 21, 'Set Background Opacity (' + CONFIG.blurOpacity + ')...');
        m_view.AppendMenuItem(MF_STRING, 22, 'Set Blur Intensity (' + CONFIG.blurRadius + ')...');
    }
    m_view.AppendMenuSeparator();
    m_view.AppendMenuItem(MF_STRING, 23, 'Text Alignment: Left');
    m_view.AppendMenuItem(MF_STRING, 24, 'Text Alignment: Center');
    m_view.AppendMenuItem(MF_STRING, 25, 'Text Alignment: Right');
    m_view.CheckMenuRadioItem(23, 25, 23 + Math.min(Math.max(CONFIG.textAlign, 0), 2));
    m_view.AppendMenuSeparator();
    m_view.AppendTo(m, MF_STRING, 'View Settings');
    const m_translate = window.CreatePopupMenu();
    m_translate.AppendMenuItem(CONFIG.showTranslation ? MF_CHECKED : MF_STRING, 500, 'Toggle Translation');
    if (CONFIG.showTranslation) {
        m_translate.AppendMenuItem(MF_STRING, 501, 'Set Translation Language (' + CONFIG.translationLang + ')...');
    }
    const m_transApi = window.CreatePopupMenu();
    m_transApi.AppendMenuItem(MF_STRING, 5021, 'MyMemory');
    m_transApi.AppendMenuItem(MF_STRING, 5022, 'Google gtx');
    m_transApi.AppendMenuItem(MF_STRING, 5023, 'Custom...');
    let radioIdx = 2;
    if (CONFIG.translationApiBase === TRANSLATION_API_PRESETS.myMemory) radioIdx = 0;
    else if (CONFIG.translationApiBase === TRANSLATION_API_PRESETS.googleGtx) radioIdx = 1;
    m_transApi.CheckMenuRadioItem(5021, 5023, 5021 + radioIdx);
    m_transApi.AppendTo(m_translate, MF_STRING, 'Translation API (Base URL)');
    m_translate.AppendMenuItem(MF_STRING, 503, 'Set Translation API Key...');
    m_translate.AppendMenuItem(CONFIG.romajiMode ? MF_CHECKED : MF_STRING, 504, 'Toggle Japanese → Romaji');
    m_translate.AppendMenuSeparator();
    m_translate.AppendMenuItem(CONFIG.saveTranslation ? MF_CHECKED : MF_STRING, 508, 'Save Translations To Disk');
    m_translate.AppendMenuItem(MF_STRING, 509, 'Refetch / Update Translation');
    m_translate.AppendMenuItem(MF_STRING, 505, 'Clear Translation Cache');
    m_translate.AppendTo(m, MF_STRING, 'Translation & Romaji');
    const m_albumArt = window.CreatePopupMenu();
    m_albumArt.AppendMenuItem(CONFIG.showAlbumArt ? MF_CHECKED : MF_STRING, 300, 'Show Album Art');
    m_albumArt.AppendMenuItem(MF_STRING, 301, 'Album Art Size (' + CONFIG.albumArtSize + '%)...');
    m_albumArt.AppendTo(m, MF_STRING, 'Album Art');
    m.AppendMenuSeparator();

    // Album Art view submenu (styled album art for instrumental / no-lyrics / forced tracks)
    const m_instr = window.CreatePopupMenu();
    m_instr.AppendMenuItem(CONFIG.albumArtViewEnabled ? MF_CHECKED : MF_STRING, 600, 'Enable Album Art View');
    m_instr.AppendMenuItem(CONFIG.forceAlbumArtView ? MF_CHECKED : MF_STRING, 601, 'Force Album Art View (override)');
    m_instr.AppendMenuSeparator();
    const m_instrType = window.CreatePopupMenu();
    m_instrType.AppendMenuItem(MF_STRING, 610, 'Front Cover');
    m_instrType.AppendMenuItem(MF_STRING, 611, 'Back Cover');
    m_instrType.AppendMenuItem(MF_STRING, 612, 'Disc Image');
    m_instrType.AppendMenuItem(MF_STRING, 613, 'Icon');
    m_instrType.AppendMenuItem(MF_STRING, 614, 'Artist');
    m_instrType.CheckMenuRadioItem(610, 614, 610 + CONFIG.albumArtViewArtType);
    m_instrType.AppendTo(m_instr, MF_STRING, 'Art Source');
    const m_instrMode = window.CreatePopupMenu();
    m_instrMode.AppendMenuItem(MF_STRING, 620, 'Fit (Letterbox)');
    m_instrMode.AppendMenuItem(MF_STRING, 621, 'Crop from Center');
    m_instrMode.AppendMenuItem(MF_STRING, 622, 'Crop Focus Top');
    m_instrMode.AppendMenuItem(MF_STRING, 623, 'Stretch (Fill)');
    m_instrMode.CheckMenuRadioItem(620, 623, 620 + CONFIG.albumArtViewArtMode);
    m_instrMode.AppendTo(m_instr, MF_STRING, 'Art Mode');
    m_instr.AppendMenuSeparator();
    m_instr.AppendMenuItem(CONFIG.albumArtViewRoundedCorners ? MF_CHECKED : MF_STRING, 630, 'Rounded Corners');
    m_instr.AppendMenuItem(MF_STRING, 631, '   Corner Radius (' + CONFIG.albumArtViewCornerRadius + ')...');
    m_instr.AppendMenuSeparator();
    m_instr.AppendMenuItem(CONFIG.albumArtViewShowShadow ? MF_CHECKED : MF_STRING, 640, 'Show Drop Shadow');
    m_instr.AppendMenuItem(MF_STRING, 641, '   Shadow Blur (' + CONFIG.albumArtViewShadowBlur + ')...');
    m_instr.AppendMenuItem(MF_STRING, 642, '   Shadow Color...');
    m_instr.AppendMenuItem(MF_STRING, 643, '   Shadow Scale (' + CONFIG.albumArtViewShadowScale + '%)...');
    m_instr.AppendMenuItem(MF_STRING, 644, '   Shadow Offset X (' + CONFIG.albumArtViewShadowOffsetX + 'px)...');
    m_instr.AppendMenuItem(MF_STRING, 645, '   Shadow Offset Y (' + CONFIG.albumArtViewShadowOffsetY + 'px)...');
    m_instr.AppendMenuSeparator();
    m_instr.AppendMenuItem(CONFIG.albumArtViewWheelTrack ? MF_CHECKED : MF_STRING, 660, 'Mouse Wheel Changes Track');
    m_instr.AppendMenuSeparator();
    m_instr.AppendMenuItem(CONFIG.albumArtViewShowTrackText ? MF_CHECKED : MF_STRING, 650, 'Show Track Text');
    m_instr.AppendMenuItem(MF_STRING, 651, '   Line 1 Format (' + CONFIG.albumArtViewTrackTextLine1 + ')...');
    m_instr.AppendMenuItem(MF_STRING, 652, '   Line 2 Format (' + CONFIG.albumArtViewTrackTextLine2 + ')...');
    m_instr.AppendMenuItem(MF_STRING, 653, '   Line 1 Color...');
    m_instr.AppendMenuItem(MF_STRING, 654, '   Line 2 Color...');
    m_instr.AppendMenuSeparator();
    m_instr.AppendMenuItem(MF_STRING, 670, 'Extra Instrumental Genres (' + (CONFIG.albumArtViewExtraGenres || 'none') + ')...');
    m_instr.AppendMenuSeparator();
    m_instr.AppendMenuItem(MF_STRING, 680, 'Add Instrumental Tag to Current Track');
    m_instr.AppendMenuItem(MF_STRING, 682, 'Remove Instrumental Tag from Current Track');
    m_instr.AppendTo(m, MF_STRING, 'Album Art view');
    m.AppendMenuSeparator();

    // Chord View submenu. chordViewEnabled no longer controls pill visibility (6.4) - it is
    // the "no lyrics and no instrumental: prefer chords" rule in rebuildLyrics().
    const m_chord = window.CreatePopupMenu();
    m_chord.AppendMenuItem(CONFIG.chordViewEnabled ? MF_CHECKED : MF_STRING, 700, 'Prefer Chords Over Missing Lyrics');
    m_chord.AppendMenuItem(CONFIG.forceChordView ? MF_CHECKED : MF_STRING, 701, 'Force Chord View (override)');
    m_chord.AppendMenuSeparator();
    m_chord.AppendMenuItem(CONFIG.autoScrollChords ? MF_CHECKED : MF_STRING, 722, 'Auto-Scroll Chords');
    m_chord.AppendMenuSeparator();
    m_chord.AppendMenuItem(MF_DISABLED | MF_GRAYED, 710, 'Chord Source: Ultimate Guitar');
    m_chord.AppendMenuSeparator();
    const m_chordSave = window.CreatePopupMenu();
    m_chordSave.AppendMenuItem(MF_STRING, 730, 'Save to Track Folder');
    m_chordSave.AppendMenuItem(MF_STRING, 731, 'Save to Tag');
    m_chordSave.AppendMenuItem(MF_STRING, 732, 'Save to Both');
    m_chordSave.CheckMenuRadioItem(730, 732, 730 + Math.min(Math.max(CONFIG.chordSaveOption, 0), 2));
    m_chordSave.AppendTo(m_chord, MF_STRING, 'Save Chords');
    m_chord.AppendMenuSeparator();
    const m_chordBatch = window.CreatePopupMenu();
    m_chordBatch.AppendMenuItem(MF_STRING, 740, 'Download Chords for Selected Tracks');
    m_chordBatch.AppendMenuSeparator();
    m_chordBatch.AppendMenuItem(MF_STRING, 741, 'Max Tracks (' + CONFIG.batchChordMax + ')...');
    m_chordBatch.AppendMenuItem(MF_STRING, 742, 'Delay Between Requests (' + CONFIG.batchChordDelayMs + ' ms)...');
    m_chordBatch.AppendMenuItem(CONFIG.batchChordSkipExisting ? MF_CHECKED : MF_STRING, 743, 'Skip Tracks with Local .chordpro/.chordtab');
    m_chordBatch.AppendTo(m_chord, MF_STRING, state.batchChordActive ? 'Batch Download (running...)' : 'Batch Download');
    m_chord.AppendTo(m, MF_STRING, 'Chord View');
    m.AppendMenuSeparator();

    const m_header = window.CreatePopupMenu();
    m_header.AppendMenuItem(MF_STRING, 400, 'Header Font (Default)...');
    m_header.AppendMenuItem(MF_STRING, 401, 'Header Line 1 Font...');
    m_header.AppendMenuItem(MF_STRING, 410, 'Header Line 2 Font...');
    m_header.AppendMenuItem(CONFIG.showHeader ? MF_CHECKED : MF_STRING, 413, 'Show Header');
    m_header.AppendMenuItem(MF_STRING, 402, 'Header Color...');
    m_header.AppendMenuItem(MF_STRING, 408, 'Header Line 1 Color...');
    m_header.AppendMenuItem(MF_STRING, 409, 'Header Line 2 Color...');
    m_header.AppendMenuItem(MF_STRING, 403, 'Header Padding (' + CONFIG.headerPadding + 'px)...');
    m_header.AppendMenuItem(MF_STRING, 404, 'Header Format Line 1 (' + (CONFIG.headerLine1Format || '%artist%').replace(/\\n|\r?\n/g, ' ') + ')...');
    m_header.AppendMenuItem(MF_STRING, 405, 'Header Format Line 2 (' + (CONFIG.headerLine2Format || '%title%').replace(/\\n|\r?\n/g, ' ') + ')...');
    m_header.AppendMenuSeparator();
    m_header.AppendMenuItem(CONFIG.showHeaderLine3 ? MF_CHECKED : MF_STRING, 406, 'Show Third Line');
    m_header.AppendMenuItem(MF_STRING, 407, 'Third Line Format (' + CONFIG.headerFormatLine3.replace(/%/g, '%%').replace(/\\n|\r?\n/g, ' ') + ')...');
    m_header.AppendMenuSeparator();
    m_header.AppendMenuItem(CONFIG.useAccentColor ? MF_CHECKED : MF_STRING, 412, 'Use Accent Color from Album Art');
    m_header.AppendMenuItem(state.useRandomAccent ? MF_CHECKED : MF_STRING, 901, 'Random Accent Color (from palette)');
    m_header.AppendTo(m, MF_STRING, 'Header Settings');
    m.AppendMenuSeparator();
    const m_colors = window.CreatePopupMenu();
    m_colors.AppendMenuItem(MF_STRING, 30, 'Highlight Color...');
    m_colors.AppendMenuItem(MF_STRING, 31, 'Normal Text Color...');
    m_colors.AppendMenuSeparator();
    m_colors.AppendMenuItem(MF_STRING, 32, 'Theme: Dark');

    m_colors.AppendMenuItem(MF_STRING, 33, 'Theme: Light');
    m_colors.AppendMenuItem(MF_STRING, 34, 'Theme: System Sync');
    m_colors.CheckMenuRadioItem(32, 34, 32 + Math.min(Math.max(CONFIG.themeMode, 0), 2));
    m_colors.AppendTo(m, MF_STRING, 'Colors');
    m.AppendMenuSeparator();
    const hasLyrics = !state.isTrackInfo && state.lyrics.length > 0;
    if (hasLyrics) {
        const m_save = window.CreatePopupMenu();
        m_save.AppendMenuItem(MF_STRING, 200, 'Save to Track Folder');
        m_save.AppendMenuItem(MF_STRING, 201, 'Save to Tag');
        m_save.AppendMenuItem(MF_STRING, 202, 'Save to Both');
        m_save.CheckMenuRadioItem(200, 202, 200 + Math.min(Math.max(CONFIG.saveOption, 0), 2));
        m_save.AppendMenuSeparator();
        m_save.AppendMenuItem(MF_STRING, 203, 'Set Default Save Option');
        m_save.AppendMenuItem(MF_STRING, 204, 'Toggle Auto-Hide Source Labels');
        m_save.AppendMenuItem(MF_STRING, 205, 'Set Fade Delay (' + CONFIG.sourceLabelsFadeDelay + 'ms)...');
        m_save.AppendTo(m, MF_STRING, 'Save Lyrics');
        m.AppendMenuSeparator();
        m.AppendMenuItem(MF_STRING, 41, 'Edit Lyrics');
        m.AppendMenuSeparator();
        if (state.availableSources.length > 1) {
            const m_remove = window.CreatePopupMenu();
            m_remove.AppendMenuItem(MF_STRING, 440, 'Remove Lyrics Tags Only');
            m_remove.AppendMenuItem(MF_STRING, 441, 'Remove External Files Only');
            m_remove.AppendMenuItem(MF_STRING, 442, 'Remove All Lyrics');
            m_remove.AppendTo(m, MF_STRING, 'Remove Lyrics');
        } else {
            m.AppendMenuItem(MF_STRING, 440, 'Remove Lyrics');
        }
        m.AppendMenuSeparator();
    }
    m.AppendMenuItem(MF_STRING, 1, 'Reload Lyrics');
    const ret = m.TrackPopupMenu(x, y);
    if (ret === 1) { rebuildLyrics(); }
    else if (ret === 10 || ret === 11) {
        setConfig('sourceMode', ret - 10);
        clearActiveMetadata();
        state.currentMetadb = (CONFIG.sourceMode === 0) ? fb.GetNowPlaying() : fb.GetFocusItem();
        rebuildLyrics(); 
        updateBackground(state.currentMetadb);
    } else if (ret === 20) {
        setConfig('showBlurredBg', !CONFIG.showBlurredBg);
        updateBackground(state.currentMetadb);
    } else if (ret === 21) {
        const val = utils.InputBox(window.ID, 'Enter opacity (0-255):', 'Lyrics Settings', String(CONFIG.blurOpacity), false);
        if (val !== null) { 
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) setConfig('blurOpacity', Math.max(0, Math.min(255, parsed))); 
            window.Repaint(); 
        }
    } else if (ret === 22) {
        const val = utils.InputBox(window.ID, 'Enter blur intensity (2-254):', 'Lyrics Settings', String(CONFIG.blurRadius), false);
        if (val !== null) { 
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) setConfig('blurRadius', Math.max(2, Math.min(254, parsed))); 
            updateBackground(state.currentMetadb); 
        }
    } else if (ret >= 23 && ret <= 25) {
        setConfig('textAlign', ret - 23);
        window.Repaint();
    } else if (ret === 30) {
        const val = utils.ColourPicker(window.ID, CONFIG.colorHighlight);
        setConfig('colorHighlight', val); 
        updateLayout();
    } else if (ret === 31) {
        const val = utils.ColourPicker(window.ID, CONFIG.colorNormal);
        setConfig('colorNormal', val); 
        updateLayout();
    } else if (ret >= 32 && ret <= 34) {
        setConfig('themeMode', ret - 32);
        updateLayout();
    } else if (ret === 41) {
        const filePath = saveLyricsToTemp();
        utils.EditTextFile(filePath);
    } else if (ret === 300) {
        setConfig('showAlbumArt', !CONFIG.showAlbumArt);
        if (!CONFIG.showAlbumArt) state.albumArtImg = null;
        else fetchAlbumArt();
        window.Repaint();
    } else if (ret === 301) {
        const val = utils.InputBox(window.ID, 'Enter album art size as % of panel width (20-100):', 'Album Art Size', String(CONFIG.albumArtSize), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) setConfig('albumArtSize', Math.max(20, Math.min(100, parsed)));
            fetchAlbumArt();
        }
    } else if (ret === 400) {
        const pickedFont = utils.FontPicker(state.fontHeader, window.ID);
        if (pickedFont) {
            setConfig('headerFontFamily', pickedFont.Name);
            setConfig('headerFontSize', pickedFont.Size);
            updateLayout();
        }
    } else if (ret === 401) {
        const pickedFont = utils.FontPicker(state.fontHeader, window.ID);
        if (pickedFont) {
            setConfig('headerLine1Font', pickedFont.Name + ', ' + pickedFont.Size);
            // refreshFonts() also caches fontHeaderLine1 and the matching line height -
            // without it neither the picked font nor the reserved header height would update.
            refreshFonts(true);
            updateLayout();
        }
    } else if (ret === 410) {
        const pickedFont = utils.FontPicker(state.fontHeader, window.ID);
        if (pickedFont) {
            setConfig('headerLine2Font', pickedFont.Name + ', ' + pickedFont.Size);
            refreshFonts(true);
            updateLayout();
        }
    } else if (ret === 402) {
        const val = utils.ColourPicker(window.ID, CONFIG.headerColor);
        if (val !== null) {
            setConfig('headerColor', val);
            window.Repaint();
        }
    } else if (ret === 408) {
        const val = utils.ColourPicker(window.ID, CONFIG.headerLine1Color !== 0 ? CONFIG.headerLine1Color : CONFIG.headerColor);
        if (val !== null) {
            setConfig('headerLine1Color', val);
            window.Repaint();
        }
    } else if (ret === 409) {
        const val = utils.ColourPicker(window.ID, CONFIG.headerLine2Color !== 0 ? CONFIG.headerLine2Color : CONFIG.headerColor);
        if (val !== null) {
            setConfig('headerLine2Color', val);
            window.Repaint();
        }
    } else if (ret === 403) {
        const val = utils.InputBox(window.ID, 'Enter header padding in pixels (0-500):', 'Header Padding', String(CONFIG.headerPadding), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) setConfig('headerPadding', Math.max(0, Math.min(500, parsed)));
            updateLayout();
        }
    } else if (ret === 404) {
        const val = utils.TextBox(window.ID, 'Enter header format string. Use %artist%, %title%, %album%. Put each header line on a new line.', 'Header Format', CONFIG.headerLine1Format.replace(/\\n/g, '\n'), false);
        if (val !== null && val.trim() !== '') {
            setConfig('headerLine1Format', val.trim());
            window.Repaint();
        }
    } else if (ret === 405) {
        const val = utils.TextBox(window.ID, 'Enter header format string. Use %artist%, %title%, %album%. Put each header line on a new line.', 'Header Format Line 2', CONFIG.headerLine2Format.replace(/\\n/g, '\n'), false);
        if (val !== null && val.trim() !== '') {
            setConfig('headerLine2Format', val.trim());
            window.Repaint();
        }
    } else if (ret === 406) {
        setConfig('showHeaderLine3', !CONFIG.showHeaderLine3);
        window.Repaint();
    } else if (ret === 407) {
        const val = utils.InputBox(window.ID, 'Enter third line format string.\nUse %album%, %date%, %genre%, etc.\n\nExample:\n%album%', 'Third Line Format', CONFIG.headerFormatLine3, false);
        if (val !== null && val.trim() !== '') {
            setConfig('headerFormatLine3', val.trim());
            window.Repaint();
        }
    } else if (ret === 440) {
        removeLyricsTags();
    } else if (ret === 441) {
        removeExternalLyricsFiles();
    } else if (ret === 442) {
        removeAllLyrics();
    } else if (ret >= 200 && ret <= 202) {
        setConfig('saveOption', ret - 200);
        setStatusMessage('Default save option: ' + ['Track Folder', 'Tag', 'Both'][CONFIG.saveOption], 2000);
    } else if (ret === 203) {
        const val = utils.InputBox(window.ID, 'Enter default save option (0=Track Folder, 1=Tag, 2=Both):', 'Save Options', String(CONFIG.saveOption), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) setConfig('saveOption', Math.max(0, Math.min(2, parsed)));
        }
    } else if (ret === 204) {
        setConfig('sourceLabelsAutoHide', !CONFIG.sourceLabelsAutoHide);
        setStatusMessage('Source labels auto-hide: ' + (CONFIG.sourceLabelsAutoHide ? 'ON' : 'OFF'), 2000);
    } else if (ret === 205) {
        const val = utils.InputBox(window.ID, 'Enter fade delay in ms (1000-30000):', 'Source Labels Fade Delay', String(CONFIG.sourceLabelsFadeDelay), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) setConfig('sourceLabelsFadeDelay', Math.max(1000, Math.min(30000, parsed)));
        }
    } else if (ret === 430) {
        if (isExplicitlyMarkedInstrumental(state.currentMetadb)) unmarkInstrumental(); else markAsInstrumental();
    } else if (ret === 49) searchLyricsOnline('All');
    else if (ret === 50) searchLyricsOnline('LRCLIB');
    else if (ret === 51) searchLyricsOnline('NetEase');
    else if (ret === 54) searchLyricsOnline('Kugou');
    else if (ret === 55) searchLyricsOnline('UG_Chords');
    else if (ret === 58) {
        const val = utils.InputBox(window.ID, 'Enter auto-search skip query (foobar2000 title format, leave empty to disable):\n\nExamples:\n%genre% IS instrumental\n%codec% IS lossless\n%title% IS "Live Version"', 'Auto-Search Skip Query', CONFIG.autoSearchSkipQuery, false);
        if (val !== null) {
            setConfig('autoSearchSkipQuery', val.trim());
            setStatusMessage(CONFIG.autoSearchSkipQuery ? 'Skip query set: ' + CONFIG.autoSearchSkipQuery : 'Skip query cleared', 2000);
        }
    } else if (ret === 59) {
        const pickedFont = utils.FontPicker(state.fontMain, window.ID);
        if (pickedFont && pickedFont !== state.fontMain) {
            setConfig('fontFamily', pickedFont.Name);
            setConfig('fontSize', pickedFont.Size);
            updateLayout();
            window.Repaint();
        }
    } else if (ret === 60) {
        setConfig('autoSearchOnline', !CONFIG.autoSearchOnline);
        setStatusMessage('Auto-search: ' + (CONFIG.autoSearchOnline ? 'ON' : 'OFF'), 1500);
        window.Repaint();
    } else if (ret === 209) {
        setConfig('showBPM', !CONFIG.showBPM);
        setStatusMessage('BPM display: ' + (CONFIG.showBPM ? 'ON' : 'OFF'), 2000);
        updateTrackMetadata();
        window.Repaint();
    } else if (ret === 210) {
        setConfig('showInitialKey', !CONFIG.showInitialKey);
        setStatusMessage('Initial key display: ' + (CONFIG.showInitialKey ? 'ON' : 'OFF'), 2000);
        updateTrackMetadata();
        window.Repaint();
    } else if (ret === 211) {
        setConfig('autoScrollPlainText', !CONFIG.autoScrollPlainText);
        setStatusMessage('Auto-scroll plain text: ' + (CONFIG.autoScrollPlainText ? 'ON' : 'OFF'), 2000);
        if (CONFIG.autoScrollPlainText && !state.isSynced) startAutoScroll();
        else stopAutoScroll();
        window.Repaint();
    } else if (ret === 500) {
        setConfig('showTranslation', !CONFIG.showTranslation);
        if (!CONFIG.showTranslation) {
            state.lyrics.forEach(function(line) { line.translation = undefined; line.transStatus = ''; });
        }
        updateLayout();
        setStatusMessage('Translation: ' + (CONFIG.showTranslation ? 'ON' : 'OFF'), 2000);
    } else if (ret === 501) {
        const val = utils.InputBox(window.ID, 'Enter translation language code (e.g. en, zh-CN, es, ko):', 'Translation Language', CONFIG.translationLang, false);
        if (val !== null && val.trim() !== '') {
            setConfig('translationLang', val.trim());
            updateLayout();
            setStatusMessage('Translation language set to ' + CONFIG.translationLang, 2000);
        }
    } else if (ret === 5021) {
        setConfig('translationApiBase', TRANSLATION_API_PRESETS.myMemory);
        setStatusMessage('Translation API: MyMemory', 2000);
    } else if (ret === 5022) {
        setConfig('translationApiBase', TRANSLATION_API_PRESETS.googleGtx);
        setStatusMessage('Translation API: Google gtx', 2000);
    } else if (ret === 5023) {
        const val = utils.InputBox(window.ID, 'Enter translation API base URL:\nDefault: https://api.mymemory.translated.net/get\nGoogle gtx: https://translate.googleapis.com/translate_a/single', 'Translation API Base URL', CONFIG.translationApiBase, false);
        if (val !== null && val.trim() !== '') {
            setConfig('translationApiBase', val.trim());
            setStatusMessage('Translation API base URL updated', 2000);
        }
    } else if (ret === 503) {
        const val = utils.InputBox(window.ID, 'Enter translation API key (optional, for LibreTranslate/paid MyMemory):', 'Translation API Key', CONFIG.translationApiKey, false);
        if (val !== null) {
            setConfig('translationApiKey', val.trim());
            setStatusMessage('Translation API key updated', 2000);
        }
    } else if (ret === 504) {
        setConfig('romajiMode', !CONFIG.romajiMode);
        if (!CONFIG.romajiMode) {
            state.lyrics.forEach(function(line) { line.romaji = undefined; });
        }
        updateLayout();
        setStatusMessage('Romaji: ' + (CONFIG.romajiMode ? 'ON' : 'OFF'), 2000);
    } else if (ret === 505) {
        state.translationCache = {};
        state.lyrics.forEach(function(line) { line.translation = undefined; line.transStatus = ''; });
        if (state.currentMetadb) deleteTranslationSidecars(state.currentMetadb.Path);
        setStatusMessage('Translation cache cleared', 2000);
        window.Repaint();
    } else if (ret === 508) {
        setConfig('saveTranslation', !CONFIG.saveTranslation);
        setStatusMessage('Save translations to disk: ' + (CONFIG.saveTranslation ? 'ON' : 'OFF'), 2000);
    } else if (ret === 509) {
        refetchTranslations();
    } else if (ret === 413) {
        setConfig('showHeader', !CONFIG.showHeader);
        rebuildLyrics();
        setStatusMessage('Header: ' + (CONFIG.showHeader ? 'ON' : 'OFF'), 2000);
    } else if (ret === 412) {
        setConfig('useAccentColor', !CONFIG.useAccentColor);
        if (!CONFIG.useAccentColor) {
            state.extractedAccentColor = null;
            state.extractedAccentColors = [];
        }
        updateColors();
        window.Repaint();
        setStatusMessage('Accent color: ' + (CONFIG.useAccentColor ? 'ON' : 'OFF'), 2000);
    } else if (ret === 901) {
        if (CONFIG.useAccentColor) {
            state.useRandomAccent = !state.useRandomAccent;
            setConfig('useRandomAccent', state.useRandomAccent);
            setStatusMessage('Random accent color: ' + (state.useRandomAccent ? 'ON' : 'OFF'), 2000);
            updateColors();
        } else {
            setStatusMessage('Enable "Use Accent Color" first', 2000);
        }
    } else if (ret === 600) {
        setConfig('albumArtViewEnabled', !CONFIG.albumArtViewEnabled);
        rebuildLyrics();
    } else if (ret === 601) {
        // Same toggle as the on-screen ALBUM ART button. The menu item existed with no
        // handler, so it only ever reflected the setting without being able to change it.
        setConfig('forceAlbumArtView', !CONFIG.forceAlbumArtView);
        rebuildLyrics();
        setStatusMessage('Album Art view: ' + (CONFIG.forceAlbumArtView ? 'FORCED' : 'Auto'), 2000);
    } else if (ret === 670) {
        const val = promptInput('Extra instrumental genres, separated by ";"\n(e.g. Classical;Soundtrack;Score):', 'Album Art view', CONFIG.albumArtViewExtraGenres);
        if (val !== null) {
            setConfig('albumArtViewExtraGenres', val);
            refreshTrackMeta(state.currentMetadb);
            rebuildLyrics();
            setStatusMessage('Instrumental genres updated', 2000);
        }
    } else if (ret === 680) {
        markAsInstrumental();
    } else if (ret === 682) {
        unmarkInstrumental();
    } else if (ret >= 610 && ret <= 614) {
        setConfig('albumArtViewArtType', ret - 610);
        fetchAlbumArtViewArt(true);
    } else if (ret >= 620 && ret <= 623) {
        setConfig('albumArtViewArtMode', ret - 620);
        invalidateAlbumArtViewCaches();
        refreshAlbumArtView();
    } else if (ret === 630) {
        setConfig('albumArtViewRoundedCorners', !CONFIG.albumArtViewRoundedCorners);
        invalidateAlbumArtViewCaches();
        refreshAlbumArtView();
    } else if (ret === 631) {
        const val = utils.InputBox(window.ID, 'Corner radius (1-200):', 'Instrumental Art', String(CONFIG.albumArtViewCornerRadius), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) {
                setConfig('albumArtViewCornerRadius', Math.max(1, Math.min(200, parsed)));
                invalidateAlbumArtViewCaches();
                refreshAlbumArtView();
            }
        }
    } else if (ret === 640) {
        setConfig('albumArtViewShowShadow', !CONFIG.albumArtViewShowShadow);
        invalidateAlbumArtViewCaches();
        refreshAlbumArtView();
    } else if (ret === 641) {
        const val = utils.InputBox(window.ID, 'Shadow blur radius (1-50):', 'Instrumental Art', String(CONFIG.albumArtViewShadowBlur), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) {
                setConfig('albumArtViewShadowBlur', Math.max(1, Math.min(50, parsed)));
                invalidateAlbumArtViewCaches();
                refreshAlbumArtView();
            }
        }
    } else if (ret === 642) {
        setConfig('albumArtViewShadowColor', utils.ColourPicker(window.ID, CONFIG.albumArtViewShadowColor));
        invalidateAlbumArtViewCaches();
        refreshAlbumArtView();
    } else if (ret === 643) {
        const val = utils.InputBox(window.ID, 'Shadow scale (80-120%):', 'Instrumental Art', String(CONFIG.albumArtViewShadowScale), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) {
                setConfig('albumArtViewShadowScale', Math.max(80, Math.min(120, parsed)));
                invalidateAlbumArtViewCaches();
                refreshAlbumArtView();
            }
        }
    } else if (ret === 644) {
        const val = utils.InputBox(window.ID, 'Shadow offset X (-20 to 20):', 'Instrumental Art', String(CONFIG.albumArtViewShadowOffsetX), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) setConfig('albumArtViewShadowOffsetX', Math.max(-20, Math.min(20, parsed)));
            window.Repaint();
        }
    } else if (ret === 645) {
        const val = utils.InputBox(window.ID, 'Shadow offset Y (-20 to 20):', 'Instrumental Art', String(CONFIG.albumArtViewShadowOffsetY), false);
        if (val !== null) {
            const parsed = parseInt(val, 10);
            if (!isNaN(parsed)) setConfig('albumArtViewShadowOffsetY', Math.max(-20, Math.min(20, parsed)));
            window.Repaint();
        }
    } else if (ret === 650) {
        setConfig('albumArtViewShowTrackText', !CONFIG.albumArtViewShowTrackText);
        window.Repaint();
    } else if (ret === 651) {
        // error_on_cancel = true makes utils.InputBox THROW on Cancel/Esc
        // (docs: "@throws ... if the dialog is canceled while error_on_cancel is true"),
        // so a cancel must return early rather than fall through this handler.
        const val = promptInput('Line 1 format:', 'Album Art view', CONFIG.albumArtViewTrackTextLine1);
        if (val) { setConfig('albumArtViewTrackTextLine1', val); refreshAlbumArtView(); }
    } else if (ret === 652) {
        const val = promptInput('Line 2 format:', 'Album Art view', CONFIG.albumArtViewTrackTextLine2);
        if (val) { setConfig('albumArtViewTrackTextLine2', val); refreshAlbumArtView(); }
    } else if (ret === 653) {
        // utils.ColourPicker returns default_color on cancel, never null.
        setConfig('albumArtViewTrackTextLine1Color', utils.ColourPicker(window.ID, CONFIG.albumArtViewTrackTextLine1Color));
        window.Repaint();
    } else if (ret === 654) {
        setConfig('albumArtViewTrackTextLine2Color', utils.ColourPicker(window.ID, CONFIG.albumArtViewTrackTextLine2Color));
        window.Repaint();
    } else if (ret === 660) {
        setConfig('albumArtViewWheelTrack', !CONFIG.albumArtViewWheelTrack);
        setStatusMessage('Mouse wheel changes track: ' + (CONFIG.albumArtViewWheelTrack ? 'ON' : 'OFF'), 2000);
        window.Repaint();
    } else if (ret === 700) {
        setConfig('chordViewEnabled', !CONFIG.chordViewEnabled);
        rebuildLyrics();
    } else if (ret === 701) {
        setConfig('forceChordView', !CONFIG.forceChordView);
        rebuildLyrics();
    } else if (ret === 722) {
        setConfig('autoScrollChords', !CONFIG.autoScrollChords);
        setStatusMessage('Chord auto-scroll: ' + (CONFIG.autoScrollChords ? 'ON' : 'OFF'), 2000);
        if (CONFIG.autoScrollChords && state.chordViewActive && !state.isSynced) startChordAutoScroll();
        else stopChordAutoScroll();
    } else if (ret >= 730 && ret <= 732) {
        setConfig('chordSaveOption', ret - 730);
        setStatusMessage('Chord save: ' + ['Track Folder', 'Tag', 'Both'][CONFIG.chordSaveOption], 2000);
    } else if (ret === 740) {
        startBatchChordDownload();
    } else if (ret === 741) {
        const val = promptInput('Max tracks per batch (1-100):', 'Batch Chord Download', String(CONFIG.batchChordMax));
        if (val) {
            const n = parseInt(val, 10);
            if (!isNaN(n)) { setConfig('batchChordMax', Math.min(Math.max(n, 1), 100)); setStatusMessage('Batch max tracks: ' + CONFIG.batchChordMax, 2000); }
        }
    } else if (ret === 742) {
        const val = promptInput('Delay between requests (ms, 250-10000):', 'Batch Chord Download', String(CONFIG.batchChordDelayMs));
        if (val) {
            const n = parseInt(val, 10);
            if (!isNaN(n)) { setConfig('batchChordDelayMs', Math.min(Math.max(n, 250), 10000)); setStatusMessage('Batch delay: ' + CONFIG.batchChordDelayMs + ' ms', 2000); }
        }
    } else if (ret === 743) {
        setConfig('batchChordSkipExisting', !CONFIG.batchChordSkipExisting);
        setStatusMessage('Batch skip existing files: ' + (CONFIG.batchChordSkipExisting ? 'ON' : 'OFF'), 2000);
    }
    return true;
}

function clearActiveMetadata() {
    abortPendingRequests();
    clearAllNamedTimers();
    stopAutoScroll();
    stopChordAutoScroll();
    Object.assign(state, newLyricState(), newChordState(), newTranslationState(), newUiState(), newMetaState());
    // Bumped AFTER the reset — newMetaState() ends with trackGeneration: 0, so bumping
    // first would let the assign wipe the increment and the staleness guard would never advance.
    state.trackGeneration++;
    _availableSourcesCache.key = '';
}

// ========== Foobar Event Entry Points ==========
/**
 * Stops timers, scrolling animation and batch scheduling while the panel is hidden,
 * and resumes them when it is shown again.
 * @param {boolean} is_visible - New panel visibility state
 */
function on_visibility_changed(is_visible) {
    if (!is_visible) {
        stopSmoothScroll();
        stopChordSmoothScroll();
        stopAutoScroll();
        stopChordAutoScroll();
        if (state.lyricTimer) {
            window.ClearInterval(state.lyricTimer);
            state.lyricTimer = null;
        }
        clearNamedTimer('translationQueueTimer');
        clearNamedTimer('layoutTimer');
        clearNamedTimer('userScrollResumeTimeout');
        clearNamedTimer('autoScrollResumeTimeout');
        clearNamedTimer('chordAutoScrollResumeTimeout');
        if (state.batchChordTimer) {
            window.ClearTimeout(state.batchChordTimer);
            state.batchChordTimer = null;
            _batchChordPaused = state.batchChordActive;
        }
        return;
    }
    if (!state.lyricTimer && !_startupTimer) state.lyricTimer = window.SetInterval(checkSync, 50);
    if (_batchChordPaused) {
        _batchChordPaused = false;
        if (state.batchChordActive) batchChordScheduleNext();
    }
    if (state.translationQueue.length > 0 && !state.translationQueueTimer) drainTranslationQueue();
    if (!state.isSynced && CONFIG.autoScrollPlainText && state.currentMetadb && !state.isTrackInfo) startAutoScroll();
    else stopAutoScroll();
    if (state.chordViewActive && !state.isSynced && CONFIG.autoScrollChords && state.currentMetadb) startChordAutoScroll();
    else stopChordAutoScroll();
    window.Repaint();
}

function exitStoppedView() {
    if (!state.isStoppedView) return false;
    state.isStoppedView = false;
    return true;
}

function on_playback_pause(is_paused) {
    if (is_paused) {
        // Disable auto-scroll while paused
        stopAutoScroll();
        stopChordAutoScroll();
        clearAllNamedTimers();
    } else {
        // Exit the stopped view and rebuild content (cached images were released on stop)
        if (exitStoppedView() && state.currentMetadb) {
            refreshTrackInfo();
            rebuildLyrics();
            updateBackground(state.currentMetadb);
        }
        // Resume auto-scroll for unsynced/plain-text lyrics when playback resumes
        if (!state.isSynced && CONFIG.autoScrollPlainText && state.currentMetadb && !state.isTrackInfo) startAutoScroll();
        else stopAutoScroll();
        if (state.chordViewActive && !state.isSynced && CONFIG.autoScrollChords && state.currentMetadb) startChordAutoScroll();
        else stopChordAutoScroll();
    }
    window.Repaint();
}

function on_playback_stop(reason) {
    // Disable auto-scroll when playback stops
    stopAutoScroll();
    stopChordAutoScroll();
    clearAllNamedTimers();
    state.userScrollOverride = false;
    state.sourceLabelsVisible = true;
    state.sourceLabelsOpacity = 255;
    // Enter idle stopped view: release cached images/resources so nothing heavy is held in memory
    state.isStoppedView = true;
    state.bgImg = null;
    state.albumArtImg = null;
    state.albumArtHandle = null;
    releaseAlbumArtView();
    state.extractedAccentColor = null;
    state.headerLines = [];
    state.trackMeta = { genre: '', date: '', isInstrumental: false, albumArtViewLine1: '', albumArtViewLine2: '', hasLocalChords: false, localChordPath: '' };
    state.statusMessage = '';
    window.Repaint();
}

function on_playback_new_track(metadb) {
    if (CONFIG.sourceMode === 0) {
        exitStoppedView();
        state.currentMetadb = metadb;
        clearActiveMetadata();
        refreshTrackInfo();
        rebuildLyrics();
        updateBackground(metadb);
        if (CONFIG.sourceLabelsAutoHide) showSourceLabelsTemporarily();
        updateTrackMetadata();
    }
}

function on_item_focus_change() {
    if (CONFIG.sourceMode === 1) {
        exitStoppedView();
        state.currentMetadb = fb.GetFocusItem();
        clearActiveMetadata();
        refreshTrackInfo();
        rebuildLyrics();
        updateBackground(state.currentMetadb);
        if (CONFIG.sourceLabelsAutoHide) showSourceLabelsTemporarily();
        updateTrackMetadata();
    }
}

/** Drops every album-art-view image and its identity fields. */
function releaseAlbumArtView() {
    state.albumArtViewImg = null;
    state.albumArtViewHandle = null;
    state.albumArtViewArtPath = '';
    state.albumArtViewArtId = AlbumArtId.front;
    state.albumArtViewRequestToken++;
    invalidateAlbumArtViewCaches();
}

function on_script_unload() {
    abortPendingRequests();
    if (state.lyricTimer) window.ClearInterval(state.lyricTimer);
    if (_startupTimer) { window.ClearTimeout(_startupTimer); _startupTimer = null; }
    clearAllNamedTimers();
    stopAutoScroll();
    stopChordAutoScroll();
    releaseAlbumArtView();
    state.bgImg = null;
    state.albumArtImg = null;
    state.albumArtHandle = null;
    state.chordData = null;
    _kanjiRomajiMap = null;
    _kanjiRomajiLoaded = false;
    if (themeAssetsChannel) { try { themeAssetsChannel.close(); } catch (e) {} themeAssetsChannel = null; }
    Object.keys(_needsAutodetect).forEach(function(k) { delete _needsAutodetect[k]; });
    disposeMeasureImage();
    clearDirListingCache();
    clearPillWidthCache();
    // Drop the cached GDI fonts too. 
    const fontFields = ['fontMain', 'fontHighlight', 'fontHeader', 'fontSub', 'fontMsg',
        'fontMeta', 'fontLabel', 'fontModeBtn', 'fontHeaderLine1', 'fontHeaderLine2',
        'fontAlbumArtText'];
    for (let i = 0; i < fontFields.length; i++) state[fontFields[i]] = null;
}

state.currentMetadb = (CONFIG.sourceMode === 0) ? fb.GetNowPlaying() : fb.GetFocusItem();
updateColors();
refreshFonts(true);

let _startupTimer = null;
_startupTimer = window.SetTimeout(function() {
    _startupTimer = null;
    state.currentMetadb = (CONFIG.sourceMode === 0) ? fb.GetNowPlaying() : fb.GetFocusItem();
    refreshTrackInfo();
    rebuildLyrics();
    updateBackground(state.currentMetadb);
    updateTrackMetadata();
    state.lyricTimer = window.SetInterval(checkSync, 50);
}, 0);
