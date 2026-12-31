'use strict';
window.DefineScript('Fluent Control Panel', {author:'eurekagliese', version:'17.2', options:{grab_focus:false}});
window.DrawMode = 1;

/**
 * Fluent Control Panel for foobar2000 (Spider Monkey Panel / JSplitter)
 * Features:
 * - Interactive Playback Controls: Includes standard controls, Love/Mood toggle, and Stop After Current.
 * - Waveform Seekbar: FFmpeg-based waveform with custom or album accent color, drag-to-seek, stereo layouts and presets.
 *   FFmpeg is located automatically, including after a winget install the running foobar2000 cannot see yet, and
 *   may be installed from the panel with an explicit confirmation.
 * - Seekbar: Preview bar, customizable corners, colors, widths, and a knob that appears on hover with an accent-colored fill.
 * - Progress Bar: an optional flat, full-width seekbar pinned to the top or bottom panel edge, with
 *   click / drag seeking and a hover time tooltip. Independent of the classic seekbar and waveform.
 * - Spectrum Analyzer: Worker-based FFT visualization with bar, stacked, and waveform modes,
 *   album-art accent color sync, falling peak markers, and a right-click configuration submenu.
 * - Last.fm: Authentication, scrobbling, love sync, writing tags and now-playing updates in one module.
 * - ListenBrainz: Independent scrobbling with user token, threshold, skip rules and offline cache.
 * - Authentication Wizard: Guided setup for API key, secret, token, browser authorization, and session creation.
 * - Adaptive Layout: Automatically positions buttons based on panel width.
 * - Visuals: Asynchronous album-art loading with blurred backgrounds and overlays.
 * - Independent Positioning: Configure the placement of playback time, next-track controls, ratings, volume, and other accessories.
 * - Queue Management: Randomized queue appending and “Append to Top” with Shift-click.
 * - Track Info Block: Customizable title, artist and date formats, plus an optional extra-text line
 *   with its own title format, rendered under the date.
 * - Volume HUD: Animated horizontal volume control with flexible positioning.
 * - Theme Support: Matches foobar2000 DUI/CUI colors and Dark/Light modes, and can theme the panel
 *   from the album art's own colour scheme (background, text, hover focus and track selection).
 * - Host Window: Optional hiding of the foobar2000 main menu and status bar (DUI only).
 * - Auto-Skip: Configurable skip thresholds, playback-order filters, and custom queries.
 * - Playlist Repair: Added the ability to scan playlists, remove dead links, and repair broken entries using custom match patterns, including previews and undo support.
 * - Playlist Generation: Create playlists using ratings, moods, recently added tracks, and custom queries.
 *
 * Changelog:
 * 17.2
 * - Change: Theme Assets moved to Artist Profile; hidden waveform and spectrum work now pauses, and font dialogs are attached to the panel.
 * 17.1
 * - Fix: the tooltip is dismissed when the panel unloads.
 * 17.0
 * - Feature: added a Download Theme Assets menu item and a one-time prompt to install the country flags and kanji reading table into the profile.
 * 16.9
 * - Fix: dark album-art accent colors are brightened so the accent stays visible.
 * 16.8
 * - Fix: the seekbar, progress bar and volume track backgrounds now use 50% of the chosen Color Mode color.
 * 16.7
 * - Feature: added a Text Color option to the Spectrum Color menu.
 * 16.6
 * - Fix: the seekbar refresh timer now stops while the panel is hidden and restarts when it is shown.
 * 16.5
 * - Change: the component version check no longer accepts non-numeric version strings.
 * 16.4
 * - Fix: main menu and status bar check marks now match the real window state under Columns UI, and icon font detection uses the GDI font set.
 * 16.3
 * - Fix: ListenBrainz listens now reach the correct API endpoint, cached listens survive a failed retry, and the token can be validated from the menu.
 * 16.2
 * - Network requests now use the JSplitter 4.4.8 HTTP API, and authentication polling stops cleanly when cancelled.
 * 16.1
 * - Feature: added ListenBrainz scrobbling (user token, threshold, skip rules, offline cache), independent of Last.fm.
 * 16.0
 * - Feature: album-art theming now covers the panel background and text, the hover ring and the seekbar, progress and volume tracks, while the album accent still drives the spectrum and the bar fills.
 * 15.9
 * - Feature: Seekbar Color Mode can now also be set from the Progress Bar menu.
 * 15.8
 * - Change: the Progress Bar now follows Seekbar Color Mode; the separate Use Accent Color option was removed.
 * 15.7
 * - Fix: hovering the seekbar no longer recolors the fill when Accent or Theme Highlight mode is selected.
 * 15.6
 * - Fix: Accent Color seekbar fill no longer falls back to the text color on blur backgrounds.
 * 15.5
 * - Fix: Theme Highlight seekbar fill no longer falls back to the text color on blur backgrounds.
 * 15.4
 * - Feature: added a Theme Highlight option to Seekbar Color Mode.
 * 15.3
 * - Change: Fixed Color spectrum mode now defaults to the theme highlight until a custom color is set.
 * 15.2
 * - Change: spelling changes.
 * 15.1
 * - Cleanup: removed the dead button-hover resolver, duplicate RGB helpers and the vestigial accent light/dark pair, and unified the color helper names. No visual changes.
 * 15.0
 * - Feature: the edge progress bar shows the same hover preview bar as the seekbar, and seekbar/progress bar hover colors follow Colors > Hover & Accent Color.
 * 14.9
 * - Feature: Show Title and Show Artist toggles join Show Date and Show Extra Text, so every info line can be hidden.
 * - Feature: Colors > Hover & Accent Color picks the theme highlight (new default) or the album-art accent for button hover, playback-time hover and the shuffle dot.
 * 14.8
 * - Feature: Add shadow option to title, artist and date text. Colors > Stack Blur Text.
 * 14.7
 * - Last.fm button opens the Begin Authentication Wizard when Last.fm is not set up yet, and the user account page when connected.
 * 14.6
 * - Fix: the progress bar id and accent color fixed.
 * 14.5
 * - Fix: auto-skip now updates the displayed track so the love button and rating no longer show the skipped track.
 * - Fix: auto-skip now honors the Repeat and Repeat-One skip modes, not just Always and Shuffle.
 * - Fix: stopping playback cancels a pending album-art request so the old artwork no longer reappears.
 * - Fix: the seekbar hover fill now keeps its contrast guarantee on every background mode.
 * - Fix: FFmpeg cache clear now removes extensionless files too.
 * - Fix: the panel no longer fails to load when BroadcastChannel is unavailable.
 * 14.4
 * - Progress Bar moved to the top-level menu with an "Enable Progress Bar" toggle; the Hide option is removed and "Use Accent Color" is on by default.
 * 14.3
 * - Spectrum bar now uses the album-art theme accent color instead of the extracted dominant cluster.
 * - Fix: cached scrobbles are discarded only after Last.fm confirms the upload, so offline playback no longer loses them.
 * - Fix: artwork, accent colors and blur can no longer be applied to the next track when an image loads after a track change.
 * - Fix: the waveform color pickers keep the real color while paused or while grayscale unplayed colors are enabled.
 * - Fix: the Last.fm button scales with Button Size and no longer overlaps the button beside it.
 * - Fix: cross-panel love updates also match the cue-sheet subsong, in both panels.
 * - Fix: Playlist Repair skips a playlist that changed since the scan instead of editing the wrong entries.
 * - Fix: "Now Playing" is no longer sent for tracks excluded by the scrobble skip query.
 * - Fix: the love button never writes tags when the request cannot be sent, and the panel respects transparent backgrounds.
 * 14.1
 * - Fix: cross-panel love messages now carry the cue-sheet subsong, so the heart no longer updates the wrong track of a single-file cue album.
 * 14.0
 * - Change: the waveform moved to the Waveform menu, which now has an "Enable Waveform" toggle; the Seekbar menu has an "Enable Progress Seekbar" toggle and no longer offers the Progress / Waveform / Hide radio.
 * 13.9
 * - Feature: title, artist and date can now sit on a rounded background pill while the Spectrum Analyzer is enabled (Spectrum menu > Info Background Pills).
 * 13.8
 * - Removed (Menu/Property): "Set Shuffle Active Color (override)" (FLUENT.SHUFFLE.COLOR / FLUENT.SHUFFLE.SHOW_COLOR). The shuffle button now always uses the album-art accent with the panel accent as fallback.
 * - Chore: both removed property keys are cleared when loading.
 * 13.7
 * - Feature: added a `Use Accent Color` option under Progress Bar so the edge progress bar fill can always use the panel accent.
 * 13.6
 * - Feature: added a "Control bar Alignment" option under Layout to center the playback controls across the full panel width, ignoring the album art; attached rating stars and playback time follow the row.
 * - Feature: added a "Center control bar vertically" shortcut under Layout that overrides the buttons/right-buttons Y position (stored values are preserved and restored on uncheck).
 * - Change: removed the Always Accent Fill option and merged Seekbar Color Mode's Album Art Accent into Accent Color; saved Album Art Accent settings migrate automatically.
 * - Feature: added a separate Auto-Hide Ratings toggle; auto-hidden surfaces now fade in and out instead of popping.
 * - Fix: tooltips no longer disappear immediately when hovering buttons, rating stars or the volume control.
 * 13.5
 * - Feature: added a queue-badge accent color option, seekbar/waveform/progress-bar auto-hide, always-accent fill and always-visible knob options.
 * 13.4
 * - Fix: the Last.fm SVG icon now uses the theme text color (and highlight color on hover) instead of a hardcoded white fill, so it is visible on light themes.
 * 13.3
 * - Fix: the BroadcastChannel receiver now updates the love button display (invalidates text cache, rebuilds buttons, repaints) before firing the Last.fm API call, so clicking love in 2nd Playlist updates the heart immediately.
 * 13.2
 * - Feature: cross-panel love toggle via BroadcastChannel; clicking love in either panel triggers Last.fm sync and updates both hearts immediately.
 * 13.1
 * - Feature: the Love button now also writes the MOOD tag, so both panels share the same love state via on_metadb_changed.
 * 13.0
 * - Fix: the Love button now reflects the saved loved state, including tracks saved as un-loved, and follows a renamed Loved Status Tag.
 * 12.9
 * - Fix: spectrum bars now use a fixed pixel pitch, removing the periodic double-width gap around bar 63/64.
 * - Change: the spectrum band count keeps full bar width and spans the panel instead of leaving a wide unused tail.
 * - Fix: enabling the Spectrum Analyzer now shows it immediately, even while a track is already playing.
 * 12.8
 * - Fix: Debug Mode now uses the panel-level debugMode variable instead of re-reading the property.
 * - Change: one shared Background > Overlay Opacity for both blur and accent; the separate Overlay and Tint Overlay options are gone.
 * - Change: the Spectrum Tint Opacity now tints the spectrum bars and spans the full panel height.
 * 12.7
 * - Change: the Spectrum overlay opacity now tints the whole panel instead of only the spectrum strip.
 * - Change: removed the Spectrum Position option; the strip is always anchored to the bottom edge.
 * - Fix: Grow from bottom now starts at the panel edge instead of one edge margin above it.
 * 12.6
 * - Fix: "Draw Waveform in Front" now places the whole waveform above the Spectrum; the unplayed half no longer stays behind it.
 * - Feature: added a Spectrum "Overlay Opacity" tint over the whole spectrum zone.
 * 12.5
 * - Feature: added a Grayscale Unplayed Colors option to the Air Waveform Color Settings submenu.
 * - Feature: added an album-art Border option with its own color, under Album Art in Panel Settings.
 * - Feature: added a Draw Waveform in Front option to the Spectrum menu, controlling the waveform/spectrum z-order.
 * - Fix: the Spectrum Analyzer waveform modes now honor the Grow from Center direction.
 * 12.4
 * - Change: the Air Waveform settings menu is now an 'Air Waveform' submenu of the panel context menu; right-clicking the waveform band opens the panel menu too.
 * - Fix: the Spectrum Analyzer draws inside its zone again in the Bottom position; grow-from-center was centered below the zone.
 * 12.3
 * - Fix: Spectrum Analyzer now anchors to the configured zone position (Top/Bottom); the bottom position was drawing at Y=0.
 * - Fix: Eliminated a visible gap between bar 63 and bar 64 by switching to floor-based X accumulation.
 * 12.2
 * - Feature: Added a Spectrum Analyzer visualization with Worker-based FFT, bar/waveform modes,
 *   and album-art accent color sync. Configurable via the Spectrum context submenu.
 * 12.1
 * - Feature: Added a customizable, seekable Progress Bar pinned to the top or bottom panel edge.
 * - Fix: Separated Seekbar and Progress Bar settings so they can be toggled independently without layout conflicts.
 * 12.0
 * - Feature: added an optional extra text line below the date, with a customizable format.
 * - Fix: title, artist, and date format changes now update immediately.
 * - Feature: Playlist Repair can scan all playlists and reports skipped playlists.
 * - Feature: remove dead links from all playlists with confirmation and undo.
 * - Change: replaced matching presets with one editable match-field pattern.
 * - Change: removed the Bottom position; saved settings move to Center Bottom.
 * 11.9
 * - Change: the rating stars now use the Segoe Fluent Icons glyph.
 * - Change: Add utils.CheckFont for missing Segoe Fluent Icons
 * 11.8
 * - Change: the control bar is centered beside the album art; rating stars and playback time sit beside the buttons.
 * 11.7
 * - Feature: added a Disabled option to the Progress / Waveform Seekbar radio selection.
 * - Fix: the split playback-time labels now stay inside the panel margins beside the seekbar instead of stretching the layout.
 * 11.6
 * - Change: removed the track-info display-mode option; the panel always shows title and artist (single line in Center Bottom).
 * 11.5
 * - Change: removed the redundant Custom Background Color menu item; the color is now picked from Background > Custom color.
 * - Change: the Center Bottom track-info position renders artist, title and date on a single line.
 * 11.4
 * - Change: selecting Background > Custom color opens the color picker instead of only enabling the mode.
 * 11.3
 * - Feature: added a Center Bottom track-info position that centers the title and artist text at the bottom of the panel.
 * - Feature: Background > Custom color is now its own radio option with the color picker, so a custom color no longer overrides the accent background.
 * 11.2
 * - Fix: Background > Accent now applies the accent background; the redundant accent-enable flag was removed.
 * 11.1
 * - Change: dropped the stored Next Track Format preset migration; the custom format starts from its default.
 * 11.0
 * - Change: the Next Track Format presets are replaced by "Customize Next Track Title Format..." for a custom title format.
 * 10.9
 * - UI: added a Background menu with Default, Blur and Accent as mutually exclusive radio options.
 *   Moved Blur Intensity, Overlay Opacity, Tint Overlay Opacity and Custom Background Color
 *   into Background. Removed the accent background and adaptive text toggles from Colors.
 * - Change: adaptive text color is always applied when accent colors are enabled.
 * - Migration: stored FLUENT.ACCENT.USE_BG is converted once to FLUENT.BACKGROUND.MODE, then cleared.
 * 10.8
 * - Feature: a Profile Folder button next to the Console button opens the foobar2000 profile directory.
 * - Change: album-art extraction now yields an accent light and an accent dark, each applied against the surface behind it.
 * - Feature: clicking the volume dB text toggles mute.
 * 10.7
 * - Add JSplitter compatibility version check.
 * 10.6 
 * - Fix: resizing no longer creates new fonts on every resize tick.
 * - Fix: the "Next track italic" font size now matches the font it replaces.
 * - Fix: removed invalid `Dispose()` calls; image references are now released correctly.
 * - Change: cached fonts and stroke resources are released on unload.
 * - Fix: Circular and Rounded album art shapes now render correctly.
 * - Perf: the flat seekbar gradient now uses one fill instead of many small fills and brushes.
 * - Fix: tracks without artwork no longer keep the previous track's accent color.
 * - Fix: double-clicking controls no longer jumps to the currently playing playlist item.
 * - Fix: album-art requests for tracks without artwork are canceled safely.
 * - Change: queue updates are combined, avoiding repeated full playlist reads when adding multiple tracks.
 * - Fix: album-art masking, glyph rendering and several layout updates now work correctly.
 * 10.5
 * - Change: an outdated JSplitter is now reported in-panel with a link to the releases page, instead of a dialog.
 * 10.4
 * - Feature: the waveform now finds FFmpeg by itself, repairing a stale PATH, and offers to run
 *   "winget install Gyan.FFmpeg" once per session after an explicit confirmation. "System: Check FFmpeg..." does the same on demand.
 * 10.3
 * - Fix: the waveform band renders again under Direct2D. The layer buffers held their graphics object open across
 *   frames, and reading a locked bitmap is illegal there; the graphics is now taken and released per draw.
 * - Change: toolbar buttons light up in the extracted album-art accent on hover, and keep the theme highlight when
 *   there is no art accent or the accent background would swallow it.
 * - Fix: the seekbar stays visible on an accent background. The track and the played portion each fall back to a
 *   contrasting black or white when they would otherwise blend into the backdrop.
 * - Change: the stop button shows a filled glyph while "stop after current" is armed.
 * 10.2
 * - Requirement: the panel now renders with Direct2D and needs JSplitter 4.2.1 or later (d2d.StrokeStyle).
 * - Fix: the seekbar progress, hover preview and volume fills are each drawn as one round-capped line, so the fill no
 *   longer stretches its starting edge and there is no cap/rectangle seam. The gradient is now a single brush pinned
 *   to the track, and the leading edge stays flat until the track is nearly full.
 * 10.1
 * - Change: the seekbar knob is now hidden until you hover the track, and the active fill switches to the accent color while hovering.
 * 10.0
 * - Requirement: JSplitter 4.1.7 or later is needed for waveforms. Older versions continue to work, but waveform support is disabled with a console message.
 * - Change: FFmpeg waveform generation now uses `utils.RunCmdAsync` with safely separated arguments. Track paths containing spaces or quotes no longer break the command.
 * - Perf: removed temporary-PNG polling and the fixed 45-second timer. Waveform data is read once when FFmpeg finishes.
 * - Fix: timed-out FFmpeg processes are now terminated, including their child processes. The timeout also adjusts to the track length.
 * - Fix: waveform errors now show FFmpeg's error message instead of only saying "Waveform unavailable."
 * - Change: Last.fm, YouTube, and authentication browser links now use `utils.Run` for safer URL handling.
 * - Note: canceling a waveform job only abandons the task and removes its temporary file. The FFmpeg process continues until its own timeout.
 * - Cleanup: removed the remaining `WScript.Shell` usage and obsolete command-line helpers.
 * - Fix: waveform completion callbacks now reach JSplitter correctly. A global forwarding function was added so generated waveforms are received and reported.
 * 9.9
 * - Feature: added an "Main Menu" hamburger button beside Settings. 
 * - Refactor: simplified menu selection by looping through root menus and their ID ranges. 
 * - Fix: the "Circle Background on Hover" toggle now works correctly with nearby menu IDs.
 * 9.8
 * - Fix: the Window submenu no longer overrides hide/show requests made by other panels.
 * - Fix: Window toggles now use the state shown by their checkmarks, so the first click always works correctly.
 * - Fix: double-clicking the cover can no longer open artwork from the previous track.
 * - Fix: full-resolution album art is released after being scaled down, reducing memory use.
 * - Fix: tracks started while paused now generate waveforms correctly and refresh them when playback resumes.
 * - Fix: normal track changes again use the waveform cache and reset horizontal zoom and scrolling.
 * - Fix: invalid panel Min/Max Height settings are corrected instead of making the panel unresizable.
 * - Fix: canceling color pickers no longer saves invalid color values.
 * - Fix: corrupt offline-cache settings no longer crash the panel during startup.
 * - Fix: the scrobble threshold is now limited to 10–100 when loaded and saved.
 * - Perf: artist hover checks now use cached text measurements.
 * - Perf: glyph caches now remove only the oldest entries instead of clearing everything.
 * - Perf: playback updates repaint only the waveform areas that are actually used.
 * - Perf: waveform painting now receives transparency settings directly.
 * - Cleanup: removed unused code, properties, constants, aliases, and duplicate assignments.
 * - Cleanup: range constants are now used consistently by getters and menu handlers.
 * - Chore: standardized the DUI/CUI check with `isDefaultUI()`.
 * 9.7
 * - Chore: removed obsolete startup migrations. Users upgrading from 8.10 or older may get the default Volume Auto-Hide and info Position settings.
 * - Feature: added a Window submenu with "Hide Main Menu" and "Hide Status Bar." These options are disabled under Columns UI.
 * - Feature: Window preferences are reapplied whenever the panel loads.
 * - Note: hiding the main menu removes File/Edit/View. Use the panel's context menu to restore it. This conflicts with foo_ui_wizard, foo_ui_openhacks, and foo_ui_hacks.
 * 9.6
 * - Feature: double-clicking album art now opens foobar2000's built-in picture viewer using the current track's artwork at full resolution. External JPEG export and Windows Photo Viewer are no longer used.
 * - Feature: tracks without artwork fall back to the Preferences stub image.
 * - Fix: the viewer now opens the artwork currently displayed by the panel, not the focus item's artwork.
 * 9.5
 * - Fix: the shuffle glyph and hover color now correctly reflect whether shuffle is active.
 * - Fix: clicking Shuffle now turns it off from every shuffle order.
 * - Feature: dark artwork accents now fall back to a brighter, more readable color.
 * - Feature: added an optional "Shuffle Active Dot" under Colors. It shows an accent dot while shuffle is active and is off by default.
 * 9.4
 * - Feature: the shuffle button now uses an accent color derived from the CURRENT album art.
 *   It stores this separately in g_shuffleArtColor, so it does not affect other panel accents.
 * - Feature: pickAccentFromScheme() now chooses the most vivid color cluster instead of the most
 *   frequent one. Dark, light and grayscale colors are ignored; monochrome art uses the dominant
 *   cluster as a fallback.
 * - Fix: the shuffle glyph now updates when the artwork changes instead of keeping the previous
 *   track's color.
 * - Fix: the shuffle glyph now lights only for shuffle orders 3-6, not Repeat or Repeat-One.
 * - Fix: tracks without album art now clear the shuffle accent instead of reusing the old color.
 * - Migration: any stored FLUENT.SHUFFLE.COLOR is reset once so album-art colors can be used.
 *   Manual overrides remain available under Colors > "Set Shuffle Active Color (override)...".
 * 9.3
 * - Removed (Menu/Property): "Single line track info" (FLUENT.SINGLE.LINE). 
 * - Removed (Menu/Property): "Show "No next track" text" (FLUENT.NEXT.SHOW_NO_TRACK). 
 * - Chore: both removed property keys are cleared when loading.
 * 9.2
 * - Removed (Menu/Property): "Vertically Center Info Block" (FLUENT.INFO.VERTICAL_CENTER). The
 *   Position radio now controls vertical placement by itself.
 * - Fix: the Center position now applies the correct margin limits, preventing tall info blocks
 *   from extending outside the inset area.
 * - Migration: stored FLUENT.INFO.VERTICAL_CENTER=true is converted once to
 *   FLUENT.INFO.POSITION_MODE=1 (Center), then the old key is cleared.
 * 9.1
 * - UI (Menu): reorganized Volume settings to match the layout of Next Track Info and Rating Stars.
 *   "Volume slider" now has a Position submenu, while "Volume Auto-Hide (Fade)" is a separate
 *   toggle. Menu item ids are unchanged.
 * - Removed (Menu/Property): "Volume Always Show". Disabling Auto-Hide now keeps the slider visible.
 * - Migration: stored FLUENT.VOLUME.ALWAYS_SHOW=true is converted once to
 *   FLUENT.VOLUME.AUTO_HIDE=false, then the old key is cleared.
 * - Fix: changing Volume Auto-Hide now immediately updates the slider visibility and idle timer.
 * 9.0
 * - Fix (CRASH): protected the volume fill from invalid round-rectangle sizes when the volume is
 *   very low or zero.
 * - Fix: protected the volume background from invalid sizes on very narrow panels.
 * - Fix: non-finite volume values now produce an empty slider instead of invalid geometry.
 * - Fix: fixed the seekbar progress fill when its width is too small for the rounded corners.
 * - Refactor: added roundRectArc(w, h, maxArc) to centralize GDI+ corner-radius handling for the
 *   volume slider and seekbar. Waveform bars and album-art masks keep their existing logic.
 * 8.9
 * - Startup: replaced the full lodash include with a small local shim containing only the helpers
 *   used by the panel, reducing load-time parsing cost.
 * - Startup: removed three unused TitleFormat compilations from tfo.
 * - Startup: createCacheFolder() now runs only when waveform generation first needs it.
 * - Startup: LastFM configuration is now loaded once through updateConfig().
 * - Startup: the scrobble threshold is read once and the offline cache is parsed only when needed.
 * - Startup: updateNextTrackInfo() now skips work when next-track text is disabled. Re-enabling the
 *   option refreshes the text.
 * 8.8
 * - Adjusted date text vertical positioning with a scale offset.
 * 8.7
 * - Fix (GDI leak): button glyph bitmaps are now cached and disposed when the cache is full or the
 *   script unloads.
 * - Fix (GDI leak): album-art and blur bitmaps are now released when replaced and on unload.
 * - Fix: cleared the old blurred artwork before repainting, preventing it from appearing behind new
 *   artwork while the new blur is generated.
 * - Fix: pending waveform generation is now canceled safely when the panel unloads.
 * - Perf: TitleFormat expressions are now cached per track instead of being evaluated every frame.
 * - Perf: the playback queue count is cached instead of rebuilding the queue on every paint frame.
 * - Perf: TitleFormat objects are memoized and reused across the panel.
 * - Perf: PlaylistRepair now reuses the shared file-system object when checking files.
 * - Startup: cache folders reuse the shared file-system object and the album-art viewer folder is
 *   created only when first needed.
 * 8.6
 * - UI: improved next-track placement, added Center Bottom and Right Bottom options, and increased
 *   right-edge padding.
 * - UI: moved Playback Time Placement into Panel Settings, aligned split seekbar labels, and
 *   improved accessory layout.
 * - Fix: Combined-at-End time now chooses a high-contrast text color.
 * - Fix: classic seekbar clicks now immediately select and commit the clicked playback time.
 * 8.5
 * - UI: added Volume Position options for the right side or beside Add Queue, including dB text in
 *   the centered layout.
 * - UI: added playback-time placement before Love or as elapsed/duration labels around the seekbar
 *   or waveform band.
 * - Fix: restored the Next Track Info position submenu and corrected its layout and overlap logic.
 * 8.4
 * - Fix: the "Before play buttons" rating position now places the stars correctly within the
 *   centered playback controls.
 * - Removed: DEBUG TOGGLES and related FPS, timing, blur, and waveform override code.
 * 8.3
 * - Removed: all window.NotifyOthers cross-panel calls and the on_notify_data handler. The queue
 *   button now reads the active playlist selection directly.
 * 8.2
 * - Perf: the blur effect now crops the album art to the panel's aspect ratio before resizing,
 *   reducing the number of source pixels and speeding up blur generation.
 * 8.1
 * - Fix (hover flicker): rating-star hover previews no longer reset when metadata updates.
 *   The preview now resets only when the displayed track changes, while the pointer is hovering.
 *   Existing freeze protections remain unchanged.
 * 8.0
 * - Fix (CRITICAL - freeze): rating updates no longer cause an infinite notification loop.
 *   Hook events now skip unnecessary database refreshes, only update the displayed track, use a
 *   re-entrancy guard, and repaint only the rating area. Deferred rating reads no longer refresh
 *   the database unnecessarily.
 * 7.9.2
 * - Fix: rating changes now broadcast the applied value, including 0 when clearing a rating, so
 *   the panel and 2nd Playlist no longer overwrite each other.
 * - Fix: stars update immediately after a click, followed by one delayed database check.
 * - Perf: external rating changes now use one live rating read instead of repeated work.
 * - Feature: the panel now accepts '2ndPlaylist_RatingChanged' notifications for the displayed
 *   track without writing to the database.
 * 7.9.1
 * - Perf: debug and runtime properties are cached instead of read on every paint frame.
 * - Perf: the blur background now uses a cached upscaled image and skips unnecessary overlay work.
 * - Perf: waveform data hashes are calculated once when data changes.
 * - Perf: large and medium panels use stronger blur downscaling to reduce CPU usage.
 * - Perf: seekbar gradients consistently render in 4px batches.
 * - Perf: button hover hit-testing uses a cached button list.
 * 7.9
 * - Perf: the waveform now uses persistent offscreen layers and redraws only when its visual
 *   inputs change, greatly reducing per-frame GDI work.
 * - Perf: waveform updates repaint only the waveform area instead of the entire panel.
 * - Perf: Last.fm scrobble checks now run once per track instead of every playback-time update.
 * - Perf: seekbar gradients use 4px batches, reducing drawing calls.
 * - Perf: artist hover measurements are cached until the text or font changes.
 * - Perf: effective colors are cached and invalidated when their inputs change.
 * - Perf: blur, overlay and waveform settings are synchronized once per frame.
 * - Perf: waveform buffers use nearest-neighbor scaling for faster drawing.
 * - Perf: album art is downscaled before blurring, reducing blur work.
 * - Debug: added toggles for hiding the waveform or blur, showing FPS, and logging slow paints.
 * - Cleanup: completed the deferred button hover-hit-test optimization.
 * 7.8
 * - Fix: rating changes now notify the 2nd Playlist panel so its star column refreshes immediately.
 * 7.7
 * - Fix: waveform hover tooltips now disappear when the pointer leaves the waveform band.
 * - Feature: added "Grayscale Waveform When Paused" to the Seekbar menu. The waveform becomes
 *   grayscale while paused and restores its colors on resume.
 * 7.6
 * - Fix: the waveform remains visible while playback is paused. Only stopped playback hides it.
 * - Feature: added a waveform hover-time tooltip showing elapsed time and track length. It works
 *   while paused and during drag-seeking.
 * 7.5
 * - Fix: the waveform no longer disappears during panel resizing or after resizing while paused or
 *   stopped. Generation is also rescheduled correctly if resizing interrupts it.
 * - Fix: waveform buffers are now replaced only after the new buffer is created successfully.
 * - Module: waveform enable/disable operations are idempotent and preserve data during temporary
 *   disables.
 * 7.4
 * - Fix: tracks without cached waveforms now automatically start waveform generation instead of
 *   showing "Waveform unavailable".
 * 7.3
 * - Feature: waveform seeking now uses drag preview and release-to-seek. Playback position changes
 *   only when the mouse button is released, with a highlighted preview cursor during dragging.
 * 7.2
 * - Fix: re-enabling the waveform now recreates its drawing buffer so it appears immediately
 *   without requiring a panel resize.
 * 7.1
 * - Fix: selecting "Progress Seekbar" while it was already active no longer disables both
 *   seekbars.
 * - Perf: rounded album art is rendered once and reused until the artwork or layout changes.
 * - Perf: the waveform transparency setting is no longer read from properties every frame.
 * - Fix: playback-time click-to-cycle works when the waveform replaces the classic seekbar.
 * - Fix: Last.fm sync tag defaults now consistently use LASTFM_* names.
 * - Fix: the inline seekbar "Accent Color" mode is now available in the menu.
 * - Cleanup: removed unused AirWaveform callbacks and self-referencing handlers.
 * - Change: on_size() now uses supplied dimensions when available, preventing invalid geometry
 *   during startup.
 * - Change: PlaylistRepair logging now requires Debug Mode.
 * - Change: the scrobble threshold is clamped to 10-100 at startup.
 * 7.0
 * - Refactor: combined Visibility, Appearance, Display and seekbar settings into one
 *   "Panel Settings" menu. Fonts, Colors, Album Art and Layout settings are organized there too.
 * 6.9
 * - Refactor: Seekbar and Waveform Seekbar are now mutually exclusive radio options, with
 *   Waveform Seekbar selected by default.
 * - Removed: Transparent Waveform Background from the UI; it is now always enabled.
 * - Change: Band Height and Band Width are disabled unless Waveform Seekbar is selected.
 * 6.8
 * - Fix: transparent waveform buffers are now properly disposed and recreated, preventing old
 *   waveform pixels and GDI handle leaks after track changes.
 * 6.7
 * - Fix: transparent waveform backgrounds no longer accumulate old pixels.
 * - Fix: old waveform data is cleared immediately when tracks change, and late results for skipped
 *   tracks are ignored.
 * 6.6
 * - Fix: Transparent Waveform Background now correctly shows the panel's blur, tint overlay and
 *   background color through the waveform band.
 * 6.5
 * - Refactor: inlined the Air Waveform module into this script. The external file is no longer
 *   required, while its public API remains unchanged.
 * - Feature: added a configurable Transparent Waveform Background option.
 * - Fix: transparent mode now correctly lets the panel background, tint and blur show through.
 * 6.4
 * - Change: enabling Waveform Seekbar now disables the classic seekbar.
 * - Change: the waveform band defaults to the classic seekbar width.
 * - Feature: added configurable waveform width and height options.
 * - Refactor: inline seekbar time text and click handling now work with the waveform band.
 * 6.3
 * - Feature: added Waveform Seekbar with FFmpeg generation, caching, drag-to-seek, stereo layouts
 *   and color presets. It can be enabled from Visibility settings and has its own context menu.
 * 6.2
 * - Feature: added Playlist Repair to find missing files in the media library and replace broken
 *   playlist entries. Includes matching modes, dry-run preview, progress reporting and undo.
 * - Fix: playlist repairs now replace entries in place with the correct library handle.
 * 6.1
 * - Perf: per-track timestamp sync now uses Last.fm's targeted track-scrobble endpoint, requiring
 *   at most two requests per track instead of scanning recent-history pages.
 * 6.0
 * - Fix: First Played and Last Played now correctly use the oldest and newest matching scrobbles.
 * - Feature: added a persistent scrobble-history cache for faster batch synchronization. It stores
 *   up to 5000 tracks and updates incrementally.
 * 5.9
 * - Change: First/Last Played timestamps are now stored as local time
 *   (YYYY-MM-DD HH:MM:SS). Existing Unix timestamps remain supported.
 * - Change: removed the non-functional single-track sync menu item and renamed Batch Sync to
 *   reflect that it also syncs Last Played. Automatic sync remains unchanged.
 * 5.8
 * - Fix: tracks missing First or Last Played tags now correctly fetch their timestamps instead of
 *   being skipped because they already had a playcount.
 * - Change: tags are no longer rewritten when the incoming values are unchanged, reducing file
 *   writes and library rescans.
 * 5.7
 * - Fix: restored First/Last Played timestamps using the recent-tracks API, with configurable
 *   history depth and improved artist/title matching.
 * - Change: automatic metadata sync on track start is now opt-in and disabled by default.
 * - Fix: tracks with cached playcounts now load from tags without requiring timestamp tags.
 * 5.6
 * - Fix: First/Last Played timestamps are read from track.getInfo instead of scanning recent
 *   history, resolving timestamp failures for older tracks.
 * - Cleanup: removed the old recent-track timestamp scanning and matching code.
 * 5.5
 * - Fix: single-track sync now retries the recent-tracks lookup when a track is missing.
 * - Improve: the number of recent-history pages scanned is configurable, defaulting to 10 pages.
 * - Fix: improved timestamp logging and warnings for tracks outside the scanned history window.
 * - Fix: artist/title matching now handles case, whitespace, accents and punctuation more reliably.
 * 5.4
 * - Fix: single-track sync now fetches timestamps when only playcount or loved tags exist.
 * - Fix: sync requests use a task registry so playback changes do not apply results to the wrong
 *   track.
 * 5.3
 * - Fix: single-track sync now fetches recent tracks before track information so timestamps are
 *   populated.
 * - Fix: First and Last Played now use separate oldest and newest timestamps.
 * - Fix: improved artist/title key matching between API responses.
 * 5.2
 * - Seekbar: replaced the full hover highlight with a progress preview bar and timestamp tooltip.
 * 5.1
 * - Fix: First/Last Played timestamps now come from the recent-tracks API. Batch sync builds a
 *   timestamp map before applying metadata.
 * - Fix: added detailed logging for timestamp fetching and tag writes.
 * 5.0
 * - Fix: added autocorrect=1 to Last.fm requests so artist names with special characters work.
 * - Fix: added full request URL and response logging for troubleshooting.
 * - Note: timestamps are available only for tracks scrobbled by the authenticated user.
 * 4.9
 * - Fix: added the missing Debug Mode menu item to Last.fm settings.
 * - Fix: custom Last.fm tag names now refresh correctly for single and batch sync.
 * - Fix: numeric timestamp responses are converted safely before writing.
 * - Fix: added detailed sync logging and error handling for tag writes.
 * 4.8
 * - Fix: Batch Sync Selected Tracks now captures the selection before focus changes.
 * - Fix: custom Last.fm tag names refresh at the start of batch sync.
 * - UI: moved Volume to Visibility, promoted Auto-Skip and Generate Playlist, and removed the
 *   empty Playback Features submenu.
 * 4.7
 * - Last.fm: removed the JSON file cache; sync now reads directly from track tags.
 * - Last.fm: expanded debug logging for authentication, scrobbling, syncing and love toggles.
 * - Seekbar: added a Spotify-style hover bar and a more visible knob border.
 * - Volume: auto-hide is now enabled by default.
 * 4.6
 * - Replaced manual Last.fm credential setup with a single Authentication Wizard that handles
 *   credentials, browser authorization, session creation and username detection.
 * - Fix: removed the unnecessary text field during browser authorization. The wizard now displays
 *   a read-only message, polls for authorization, and completes automatically.
 * 4.5
 * - Code cleanup: removed unused PROPERTY_DEFAULTS, dead on_playlist_switch() callback, and unused last_hover_x/y globals
 * 4.4
 * - Removed the global "Reset All Settings" command from the context menu
 * 4.3
 * - Fixed volume dB text clipping (now uses a proper text box height with vertical centering)
 * - Promoted Fonts and Display to top-level context menus (removed from under Appearance)
 * - Reorganized the context menu for clearer grouping
 * - Removed Playlist Switcher feature (dropdown, menu, properties, and handlers)
 * - Removed Layout Template selection feature (template presets, properties, and handlers)
 * - Removed Volume Position feature; Right Side (Horizontal) is now the fixed default
 * - Fonts menu now shows the currently selected font name and size for each entry
 * 4.2
 * - Fixed volume slider hit-testing (volume.w was never synced from layout zones; now mirrors zone width/height and vertical flag)
 * - Wired up configurable panel min/max height (previously dead properties); added Layout submenu entries
 * - Fixed volume dB text alignment: replaced non-standard RIGHT constant with DT_RIGHT
 * - Consolidated getEffectiveColors() accent/adaptive logic into a single clear path (behavior preserved)
 * - Removed redundant volume.lbtn_down() call and per-frame badge font allocation
 * - Cleaned up dead code: duplicate nxt_pos default, legacy rating_beside_buttons property, unused DROPDOWN_ (and other) constants plus bs_cache/rx/margin/dropdown_width/font globals
 * - Nullify image references on script unload to release GDI memory
 * - Aligned seekbar height input bounds with getter clamp (4-20)
 * 4.1
 * - Split position controls: playback buttons, rating stars, playback time; plus independent title/artist text heights
 * - Updated artist hover/click detection to match new title height
 * 4.0
 * - Fixed next track info blanking with non-default playback orders
 * - Fixed playlist switcher overlapping seekbar when seekbar is at top
 * - Enhanced progress bar: seekbar_color_mode, centered knob, width presets, color customization
 * - Added volume placement and auto-hide (fade), independent from always-show
 * - Added rating position modes and replaced old rating_beside_buttons with rating_position_mode
 * 3.9
 * - Fixed layout templates to generate distinct presets
 * - Cleaned up initialization (removed unused variable)
 * - Added configurable panel min/max height
 * - Added rounded seekbar option and seekbar color mode
 * - Added option to use album-art accent color for buttons/text
 * - Added next-track info center-top option and rating stars placement beside buttons
 * - Moved volume slider below the control bar; set default seekbar height to 12
 * 3.8
 * - Added layout template system (Classic/Compact/Extended/Minimal) and seekbar top/bottom toggle
 * - Unified control bar row and defined layout zones for track info/time/rating/next-track/controls
 * - Added context-menu Layout submenu for template + seekbar position
 * 3.7
 * - Added granular font controls for artist, track title, next-track info, playback time, volume dB, and playlist switcher
 * - Added FontSetting utility to mirror Album Art Display.js font pickers
 * 3.6
 * - Center-cropped album art for Circular/Rounded layouts (no stretching)
 * - Added Last.fm status indicator + show/hide option; reorganized menu (removed Debug)
 * - Scrobble button visibility tied to connected status; middle-click opens profile; status updates immediately after auth
 * 3.5
 * - UI polish: smaller hover circle, button tooltips, and adaptive dropdown text color
 * - Refreshed color settings: moved accent/custom bg/text into Colors menu and fixed independent behavior
 * - Added reset-all-settings option plus queue count badge
 * - Added show/hide toggles for rating stars, playback time, right-side buttons (extended), volume dB text, artist clickable area, playlist dropdown arrow, no-next text, love/shuffle active colors, and various layout elements
 * - Added numerous customization options: blur intensity, overlay opacity, seekbar height/thickness, button size, margin/padding, album art size, next-track format, next-track visibility, etc.
 * 3.4
 * - Added next-track info bottom-right option and improved adaptive button text colors/contrast handling
 * - Added tint overlay for accent background and button hover circle background
 * - Fixed multiple crashes/typos and removed dead code; standardized indentation and optimized album-art scaling/offline cache timing
 * 3.3
 * - Added center-bottom next-track info option; album art opens on double-click
 * - Improved UX: hand cursor on artist name hover
 * - Album color now drives accent with adaptive text/background colors; added custom background/text options
*/

include(fb.ComponentPath + 'samples\\complete\\js\\seekbar.js');
include(fb.ComponentPath + 'samples\\complete\\js\\volume.js');

// ============================================================================
// MINIMUM COMPONENT VERSION
// ============================================================================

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

const HAS_RUN_CMD_ASYNC = typeof utils.RunCmdAsync === 'function';

// The icon glyphs are drawn with GDI fonts, so check the GDI font set (mode 1).
const HAS_FLUENT_ICONS = (() => {
    if (typeof utils.CheckFont !== 'function') return true;
    try {
        return utils.CheckFont('Segoe Fluent Icons', 1);
    } catch (e) {
        return true;
    }
})();

// ============================================================================
// FLAG CONSTANTS AND DPI
// ============================================================================

const MSGBOX_YESNO = 4;             // MessageBoxButtons.YesNo
const MSGBOX_ICON_WARNING = 48;     // MessageBoxIcon.Warning
const MSGBOX_DEFAULT_SECOND = 256;  // MessageBoxDefaultButton.Button2 (No)
const DIALOG_RESULT_YES = 6;        // DialogResult.Yes

const DT_LEFT = 0x00000000;
const DT_CENTER = 0x00000001;
const DT_RIGHT = 0x00000002;
const DT_VCENTER = 0x00000004;
const DT_NOPREFIX = 0x00000800;
const DT_END_ELLIPSIS = 0x00008000;
const MF_STRING = 0x00000000;
const MF_GRAYED = 0x00000001;
const SF_CENTER = 285212672;
const IDC_ARROW = 32512;
const IDC_HAND = 32649;
const DLGC_WANTALLKEYS = 0x0004;
const VK_SHIFT = 0x10;
// Direct2D stroke/brush enums (docs/Flags.js: CapStyle, LineJoin, BrushType, BrushWrapMode).
// Declared here for the same reason as the constants above - Flags.js is not included.
const CAP_STYLE_FLAT = 0;
const CAP_STYLE_ROUND = 2;
const LINE_JOIN_ROUND = 2;
const BRUSH_TYPE_LINEAR_GRADIENT = 1;
const BRUSH_WRAP_CLAMP = 4;
// docs/Flags.js is not included by this panel (see note below), so the BrushType
// enum is declared here for the spectrum analyzer's brush creation.
const BrushType = { Solid: 0, LinearGradient: 1, RadialGradient: 2, Bitmap: 3, RadialGradientExtended: 4 };
const DPI = window.DPI;
// Window display mode for utils.Run / utils.RunCmdAsync. Hide is used by the waveform (it must
// not flash a console window), Normal by the profile-folder explorer launch - the whole enum is
// not carried over - see the note above about docs/Flags.js not being included.
const ShowWindow = { Hide: 0, Normal: 1 };

const LASTFM_SVG_PATH = 'm 21.91,10.52 c -2.01,-0.2 -3.93,1.79 -3.53,3.8 0.28,1.42 1.79,2.12 3.11,2.23 1.21,0.09 2.69,0.3 3.32,1.48 0.32,0.76 -0.46,1.46 -1.12,1.69 -1.88,0.78 -4.32,0.69 -5.77,-0.88 -1.27,-1.28 -1.85,-3.05 -2.19,-4.78 -0.53,-2.29 -2.97,-3.71 -5.23,-3.57 -1.87,0.06 -3.73,1.22 -4.34,3.04 -0.61,1.77 -0.43,3.76 0.26,5.47 0.54,1.35 1.83,2.37 3.29,2.49 1.68,0.21 3.34,-0.4 4.81,-1.17 -0.21,-0.39 -0.41,-0.79 -0.62,-1.18 -1.51,0.77 -3.36,1.46 -5.02,0.74 C 7.56,19.16 7.24,17.53 7.14,16.16 7.01,14.64 7.54,12.82 9.07,12.19 c 1.7,-0.74 3.98,-0.25 5.02,1.35 0.44,0.98 0.51,2.1 0.96,3.08 0.75,2.1 2.29,4.15 4.56,4.7 1.85,0.44 3.92,0.18 5.51,-0.88 1.01,-0.72 1.49,-2.24 0.72,-3.31 -0.9,-1.4 -2.65,-1.83 -4.21,-1.92 -0.83,-0.07 -2.07,-0.47 -1.94,-1.52 0.15,-1.15 1.33,-2.06 2.48,-1.84 0.91,0.05 2.13,0.29 2.35,1.35 -0.06,0.53 0.53,0.18 0.84,0.21 0.64,0.1 0.59,-0.38 0.36,-0.86 -0.51,-1.45 -2.16,-2.02 -3.57,-2.03 l -0.12,0 z';


// ============================================================================
// CONSTANTS
// ============================================================================
window.MinHeight = 50;
window.MaxHeight = 200;
const ColourTypeCUI = {
    text: 0,
    selection_text: 1,
    inactive_selection_text: 2,
    background: 3,
    selection_background: 4,
    inactive_selection_background: 5,
    active_item_frame: 6
};

const ColourTypeDUI = {
    text: 0,
    background: 1,
    highlight: 2,
    selection: 3
};

// Luminance calculation constants (WCAG standard)
const LUMINANCE_REC709 = {
    coeffRed: 0.2126,
    coeffGreen: 0.7152,
    coeffBlue: 0.0722,
    linearThreshold: 0.03928,
    linearFactor: 0.055,
    linearDivisor: 1.055,
    gamma: 2.4
};

// Adaptive text contrast threshold
const MIN_CONTRAST_RATIO = 2.5;
// Body text needs a stronger bar than decorative chrome (WCAG AA). Used to decide whether
// the album-art scheme's own text role is legible on the panel fill (see getEffectiveColors).
const TEXT_MIN_CONTRAST_RATIO = 4.5;

// Seekbar against an accent background (10.3). The track is decorative, so it only has to
// be distinguishable; the played portion carries meaning and is held to the same bar the
// adaptive text uses.
const SEEKBAR_TRACK_MIN_CONTRAST = 1.5;
const SEEKBAR_FILL_MIN_CONTRAST = MIN_CONTRAST_RATIO;

// Art-derived accent brightness floor (9.5). Luminance is WCAG relative luminance, so 0.18
// stays legible on both a near-black and a white panel background.
const ACCENT_MIN_LUMINANCE = 0.18;
const ACCENT_LIFT_RATIO = 4;
const ACCENT_LIFT_WHITE_MIX = 0.35;
const ACCENT_DARK_SHADE_STEPS = 12;

// Shuffle active dot (9.5). Sized relative to the button, not in fixed pixels: getButtonSize()
// allows 20px buttons, where the fixed _scale(6) used by the Last.fm status dot would cover a
// third of the button and collide with the glyph.
const SHUFFLE_DOT_SIZE_RATIO = 0.17;
const SHUFFLE_DOT_INSET_RATIO = 0.08;
const SHUFFLE_DOT_MIN_SIZE = 4;
const SHUFFLE_DOT_MIN_INSET = 1;
const DT_SINGLELINE = 0x00000020;

// Album art constants
const MAX_ART_SCALE_WIDTH = 200;
const MIN_BLUR_RADIUS = 1;
const MAX_BLUR_RADIUS = 50;
const MIN_OVERLAY_OPACITY = 0;
const MAX_OVERLAY_OPACITY = 255;
const MIN_ART_PCT = 50;
const MAX_ART_PCT = 200;
const MIN_BUTTON_SIZE = 20;
const MAX_BUTTON_SIZE = 64;
const MIN_PANEL_MARGIN = 2;
const MAX_PANEL_MARGIN = 30;
const MIN_SEEKBAR_HEIGHT = 4;
const MAX_SEEKBAR_HEIGHT = 20;
// Edge progress bar (12.1). Flat, full-width, pinned to the top or bottom panel edge.
const MIN_PROGRESSBAR_HEIGHT = 2;
const MAX_PROGRESSBAR_HEIGHT = 20;
const MIN_ART_PADDING = 0;
const MAX_ART_PADDING = 50;
const MIN_BLUR_INTENSITY = 1;
const MAX_BLUR_INTENSITY = 50;

// GetThemeColourSchemeJSON() always returns the same five semantic roles; this value is only
// the number of K-means centroids fed into the palette stage. The documented/sample default
// (15) separates the art's colour families better than the former 5.
const PALETTE_SIZE = 15;

// Panel height constraint bounds. on_size() also forces min <= max, so these bound the
// individual inputs while the ordering is enforced once, in one place.
const MIN_PANEL_HEIGHT = 50;
const MAX_PANEL_HEIGHT = 200;

// Independent positioning constants (4.1)
const MIN_Y_PCT = 0;
const MAX_Y_PCT = 100;
const MIN_TEXT_HEIGHT = 8;
const MAX_TEXT_HEIGHT = 40;

// Volume animation constants
const VOL_FADE_INCREMENT = 40;
const VOL_FADE_DECREMENT = 20;
const VOL_ANIMATION_INTERVAL = 16;
const VOL_HIDE_DELAY = 2000;
const VOL_MAX_OFFSET = 5;
const VOL_BG_ALPHA_DIVISOR = 128;

// Auto-hide fade (13.6). Mirrors the volume fade timings so every fading element shares
// one feel. Applied PER SURFACE: a shared alpha would keep the seekbar up while the
// pointer crosses from it to the rating stars.
const AUTOHIDE_FADE_INCREMENT = 10;
const AUTOHIDE_FADE_DECREMENT = 6;
const AUTOHIDE_FADE_INTERVAL = 16;
const AUTOHIDE_HIDE_DELAY = 2000;

// Hover circle constants
const HOVER_CIRCLE_ALPHA = 48;
const HOVER_CIRCLE_PADDING = 1;

// Right-aligned next-track text keeps extra breathing room beyond panel margin.
const NEXT_TRACK_EDGE_PADDING = 16;

// Default title format for the next-track line; also the fallback when the custom format is empty or invalid.
const DEFAULT_NEXT_TITLE_FORMAT = '%artist% - %title%';


// Seekbar width mode constants
const SEEKBAR_WIDTH_FULL = 0;
const SEEKBAR_WIDTH_MEDIUM = 1;
const SEEKBAR_WIDTH_SHORT = 2;

// Rating position constants
const RATING_POS_DEFAULT = 0;
const RATING_POS_AFTER_TITLE = 1;
const RATING_POS_BEFORE_BUTTONS = 2;
const RATING_POS_AFTER_BUTTONS = 3;

// Control bar horizontal alignment. ART centers the row within the strip right of
// the album art; PANEL ignores the art and centers it across the full margin-inset
// band, matching how the seekbar already centers.
const CONTROL_BAR_ALIGN_ART = 0;
const CONTROL_BAR_ALIGN_PANEL = 1;

// Leading above the extra-text line. The date line's own leading is the fixed _scale(8)
// in on_paint; without its own the extra text starts flush against the date box, so the
// two read as a single crowded line.
const EXTRA_TEXT_LEADING = _scale(8);

// Unrated stars are dimmed rather than outlined: the effective text color at reduced
// alpha, refreshed per frame by on_paint because it follows the accent/adaptive-text color.
const STAR_IDLE_ALPHA = 110;

// Seekbar color mode constants (13.6: Album Art Accent was merged into Accent Color,
// which already resolves to the art accent variant whenever artwork is loaded)
const SB_COLOR_TEXT = 0;
const SB_COLOR_ACCENT = 1;
const SB_COLOR_HIGHLIGHT = 2;

// Edge progress bar edge selection. Anything other than TOP is the bottom edge.
const PROGRESSBAR_POS_TOP = 0;

// Playback time placement constants
const SEEKBAR_TIME_DEFAULT = 0;
const SEEKBAR_TIME_END = 1;
const SEEKBAR_TIME_SPLIT = 2;
const SEEKBAR_TIME_BEFORE_LOVE = 3;

// Volume position constants
const VOLUME_POS_FIXED = 0;
const VOLUME_POS_ADD_QUEUE = 1;

// Next-track position constants
const NEXT_POS_DEFAULT = 0;
const NEXT_POS_RIGHT = 1;
const NEXT_POS_CENTER_BOTTOM = 2;
const NEXT_POS_RIGHT_BOTTOM = 3;

// ============================================================================
// FONT SETTING UTILITY
// ============================================================================

/**
 * FontSetting utility (inspired by Album Art Display.js font pickers)
 * Stores a font as a "Name|Size|Style" string, caches the GDI font object,
 * and provides a picker helper. Style flags follow gdi.Font conventions
 * (0=regular, 1=bold, 2=italic, 3=bold+italic).
 */
function FontSetting(value) {
    this.value = value || 'Segoe UI|12|0';
    this._gdi = null;
}

// One FontSetting instance per font property, reused for the panel's lifetime.
// FontSetting.get() only rebuilds the GDI font when Name/Size/Style actually differ, so the
// cache only pays off on a persistent instance - on_size used to construct throwaway ones
// every tick, which defeated it and allocated 6-7 fonts per resize event until the Windows
// font ceiling rejected further creation.
const g_fontSettings = Object.create(null);

/**
 * Returns the shared FontSetting for a font property, refreshed to the stored value.
 * @param {string} propKey Property name (e.g. 'font_title')
 * @returns {FontSetting}
 */
function fontSettingFor(propKey) {
    let fs = g_fontSettings[propKey];
    if (!fs) {
        fs = g_fontSettings[propKey] = new FontSetting(properties[propKey].value);
    } else {
        fs.value = properties[propKey].value || 'Segoe UI|12|0';
    }
    return fs;
}

// Italic variant of the "next track" font, cached by its resolved spec so the nxt_italic
// toggle does not rebuild it on every resize tick.
let g_nextItalicFont = null;
let g_nextItalicKey = '';

/**
 * Builds (or reuses) the italic variant of the next-track font.
 *
 * Deliberately unscaled: FontSetting.get() passes the stored size straight through so the
 * size chosen in the font picker round-trips exactly, and this override has to match the
 * font it overrides. It previously applied _scale(), making it the only DPI-scaled font in
 * the panel and ~1.33x larger than its own non-italic base at 96 DPI.
 * @param {{name:string,size:number,style:number}} parts
 * @returns {?object} GDI font
 */
function nextItalicFont(parts) {
    const key = parts.name + '|' + parts.size + '|' + parts.style;
    if (key !== g_nextItalicKey) {
        try { g_nextItalicFont = gdi.Font(parts.name, parts.size, parts.style | 2); }
        catch (e) { g_nextItalicFont = null; }
        g_nextItalicKey = key;
    }
    return g_nextItalicFont;
}

/**
 * Splits the stored "Name|Size|Style" string into parts.
 * @returns {{name:string, size:number, style:number}}
 */
FontSetting.prototype.parts = function () {
    const p = this.value.split('|');
    return {
        name: p[0] || 'Segoe UI',
        size: parseInt(p[1]) || 12,
        style: parseInt(p[2]) || 0
    };
};

/**
 * Returns (and caches) the GDI font for the current setting.
 * The stored size is used directly (no DPI rescaling) so that the size chosen
 * in the font picker round-trips exactly, matching Album Art Display.js.
 * @returns {object} gdi.Font
 */
FontSetting.prototype.get = function () {
    const parts = this.parts();
    if (!this._gdi || this._gdi.Name !== parts.name || this._gdi.Size !== parts.size || this._gdi.Style !== parts.style) {
        this._gdi = gdi.Font(parts.name, parts.size, parts.style);
    }
    return this._gdi;
};

/**
 * Opens the foobar2000 font picker seeded with the current font and applies
 * the chosen font if confirmed.
 */
FontSetting.prototype.pick = function () {
    try {
        const f = utils.FontPicker(this.get(), window.ID);
        if (f) {
            this.value = (f.Name || 'Segoe UI') + '|' + (f.Size || 12) + '|' + (f.Style || 0);
            this._gdi = null;
            return true;
        }
    } catch (e) { }
    return false;
};


// ============================================================================
// GLOBAL VARIABLES
// ============================================================================
let g_theme_text = 0;
let g_theme_highlight = 0;
let g_theme_back = 0;
let g_hot = false;
let art_accent = null; // Art-derived panel accent (10.8) = opaque, brightness-lifted playingBackgroundColor
let art_scheme = null; // Full art theme colour scheme (background/text/focus/selection roles)
let art_scheme_key = ''; // Signature of the applied scheme, for cache and rebuild invalidation
let g_art_hover = false; // Whether the cursor is hovering over the album art
let time_display_mode = 0; // Playback time click toggle: 0=elapsed, 1=remaining, 2=percent

let g_metadb = null;
let g_img = null;
let g_img_full_res = null; // Full resolution album art (display, blur source, color scheme)
let g_img_path = '';
let g_lastfm_svg = null;
let g_lastfm_svg_hover = null;
let g_artist_hover = false;
let g_volume_hover = false;
let g_volumedb_hover = false;
let g_time_hover = false;
let blur_img = null;
let blur_src_img = null;
let blur_img_upscaled = null; // Cached upscaled blur image for paint
let blur_img_upscaled_key = ''; // Cache key: panel.w|panel.h|blur_img identity

let g_cachedEffColors = null;
let g_effColorsKey = '';
let g_blurRadius = 24;
let g_waveformTransparent = true;

// Debug logging switch. MUST live at host scope: the panel's context menu and the
// Last.fm / Playlist Repair loggers all read it, and none of them are inside the
// AirWaveform IIFE. A copy declared in there is invisible to them (12.8).
let debugMode = window.GetProperty("Debug: Mode", false);

let properties = {
    art : new _p('FLUENT.ALBUMART.SHOW', true),
    vol : new _p('FLUENT.VOLUME.SHOW', true),
    blur : new _p('FLUENT.BLUR.SHOW', false),
    sbar : new _p('FLUENT.SEEKBAR.SHOW', false),
    nxt : new _p('FLUENT.NEXT.SHOW', true),
    rate : new _p('FLUENT.BUTTON.RATING', _RGB(255, 200, 0)),
    art_layout : new _p('FLUENT.ALBUMART.LAYOUT', 2), // 0=Square, 1=Circular, 2=Rounded
    art_border : new _p('FLUENT.ALBUMART.BORDER', true), // outline around the artwork
    art_border_color : new _p('FLUENT.ALBUMART.BORDER_COLOR', -1), // -1 = panel accent
    nxt_pos : new _p('FLUENT.NEXT.POS', 1), // 0=default/lower, 1=right side, 2=center bottom, 3=right bottom
    btn_love: new _p('FLUENT.BTN.LOVE', true),
    btn_stop: new _p('FLUENT.BTN.STOP', true),
    btn_prev: new _p('FLUENT.BTN.PREV', true),
    btn_play: new _p('FLUENT.BTN.PLAY', true),
    btn_next: new _p('FLUENT.BTN.NEXT', true),
    btn_shuffle: new _p('FLUENT.BTN.SHUFFLE', true),
    btn_add_queue: new _p('FLUENT.BTN.ADDQUEUE', true),
    btn_lastfm: new _p('FLUENT.BTN.LASTFM', true),
    btn_youtube: new _p('FLUENT.BTN.YOUTUBE', false),
    btn_volume: new _p('FLUENT.BTN.VOLUME', false),
    btn_search: new _p('FLUENT.BTN.SEARCH', false),
    btn_consol: new _p('FLUENT.BTN.CONSOL', false),
    btn_profile: new _p('FLUENT.BTN.PROFILE', false),
    btn_settings: new _p('FLUENT.BTN.SETTINGS', true),
    btn_menu: new _p('FLUENT.BTN.MENU', true), 
    auto_skip: new _p('FLUENT.AUTOSKIP.ENABLE', false),
    skip_threshold: new _p('FLUENT.AUTOSKIP.THRESHOLD', 3), 
    skip_order_filter: new _p('FLUENT.AUTOSKIP.ORDER_FILTER', 0), // 0=default, 1=shuffle, 2=repeat, 3=repeat one
    custom_skip_query_enabled: new _p('FLUENT.AUTOSKIP.CUSTOM_QUERY.ENABLE', false),
    custom_skip_query: new _p('FLUENT.AUTOSKIP.CUSTOM_QUERY', '%title% HAS instrumental'),
    preview_mode: new _p('FLUENT.PREVIEW.ENABLE', false),
    preview_val: new _p('FLUENT.PREVIEW.VALUE', 30),
    preview_unit: new _p('FLUENT.PREVIEW.UNIT', 0), // 0=seconds, 1=percent
    nxt_italic: new _p('FLUENT.NEXT.ITALIC', true),
    background_mode: new _p('FLUENT.BACKGROUND.MODE', 1), // 0=default, 1=blur, 2=album art colors, 3=custom
    accent_custom_bg: new _p('FLUENT.ACCENT.CUSTOM_BG', -1),
    accent_custom_text: new _p('FLUENT.ACCENT.CUSTOM_TEXT', -1),
    // One overlay/tint opacity for the whole background: blur and accent share it, so the
    // former separate Overlay / Tint Overlay pair is gone (12.8). 0 = off.
    overlay_opacity: new _p('FLUENT.OVERLAY.OPACITY', 128),
    btn_hover_circle: new _p('FLUENT.BTN.HOVER_CIRCLE', true),
    show_rating: new _p('FLUENT.SHOW.RATING', true),
    show_playback_time: new _p('FLUENT.SHOW.PLAYTIME', true),
    info_position_mode: new _p('FLUENT.INFO.POSITION_MODE', 1), // 0=top, 1=center, 3=center bottom
    blur_intensity: new _p('FLUENT.BLUR.INTENSITY', 24),
    seekbar_height: new _p('FLUENT.SEEKBAR.HEIGHT', 12),
    // Edge progress bar (12.1). Independent of the seekbar and waveform toggles: the
    // classic seekbar, the waveform and the edge bar are each controllable on their own,
    // so those options must never touch these.
    progressbar: new _p('FLUENT.PROGRESSBAR.SHOW', true),
    progressbar_position: new _p('FLUENT.PROGRESSBAR.POSITION', 0), // 0=top, 1=bottom
    progressbar_height: new _p('FLUENT.PROGRESSBAR.HEIGHT', 6),
    show_vol_db: new _p('FLUENT.VOLUME.SHOW_DB', true),
    button_size: new _p('FLUENT.BUTTON.SIZE', 32),
    panel_margin: new _p('FLUENT.PANEL.MARGIN', 10),
    art_size_pct: new _p('FLUENT.ALBUMART.SIZE', 100),
    next_title_format: new _p('FLUENT.NEXT.TITLE_FORMAT', DEFAULT_NEXT_TITLE_FORMAT),
    show_love_color: new _p('FLUENT.LOVE.SHOW_COLOR', true),
    love_color: new _p('FLUENT.LOVE.COLOR', _RGB(255, 10, 50)),
    shuffle_dot: new _p('FLUENT.SHUFFLE.DOT', true),
    show_tooltips: new _p('FLUENT.TOOLTIPS.SHOW', true),
    art_padding: new _p('FLUENT.ALBUMART.PADDING', 12),
    show_lfm_status: new _p('FLUENT.LASTFM.SHOW_STATUS', true),
    show_queue_badge: new _p('FLUENT.QUEUE.SHOW_BADGE', true),
    queue_badge_accent: new _p('FLUENT.QUEUE.BADGE_ACCENT', false), // badge uses the accent color instead of red
    font_artist: new _p('FLUENT.FONT.ARTIST', 'Segoe UI|12|0'),
    font_title: new _p('FLUENT.FONT.TITLE', 'Segoe UI Semibold|14|0'),
    font_next: new _p('FLUENT.FONT.NEXT', 'Segoe UI|12|0'),
    font_playback_time: new _p('FLUENT.FONT.PLAYBACK_TIME', 'Segoe UI|12|0'),
    font_volume_db: new _p('FLUENT.FONT.VOLUME_DB', 'Segoe UI|12|0'),
    seekbar_position: new _p('FLUENT.LAYOUT.SEEKBAR_POS', 64),
    panel_min_height: new _p('FLUENT.PANEL.MIN_HEIGHT', 60),
    panel_max_height: new _p('FLUENT.PANEL.MAX_HEIGHT', 150),
    seekbar_rounded: new _p('FLUENT.SEEKBAR.ROUNDED', true),
    seekbar_color_mode: new _p('FLUENT.SEEKBAR.COLOR_MODE', 0), // 0=text, 1=accent, 2=theme highlight
    seekbar_knob_color: new _p('FLUENT.SEEKBAR.KNOB_COLOR', -1),
    seekbar_gradient_enable: new _p('FLUENT.SEEKBAR.GRADIENT', false),
    seekbar_gradient_start_color: new _p('FLUENT.SEEKBAR.GRADIENT_START', -1),
    seekbar_gradient_end_color: new _p('FLUENT.SEEKBAR.GRADIENT_END', -1),
    // 13.5 options: always-visible knob and hover-reveal auto-hide for the classic
    // seekbar, the waveform band and the edge progress bar.
    seekbar_knob_always: new _p('FLUENT.SEEKBAR.KNOB_ALWAYS', false),
    seekbar_auto_hide: new _p('FLUENT.SEEKBAR.AUTO_HIDE', false),
    // 13.6: ratings get their own auto-hide toggle, independent of the seekbar one.
    rating_auto_hide: new _p('FLUENT.RATING.AUTO_HIDE', false),
    accent_buttons_enabled: new _p('FLUENT.ACCENT.BUTTONS', false),
    // 14.9: source for the hover/highlight color (button hover, playback-time hover,
    // shuffle active dot). 0 = theme highlight, 1 = album-art accent (previous behavior).
    accent_hover_source: new _p('FLUENT.ACCENT.HOVER_SOURCE', 0),
    // New 4.0 properties
    volume_auto_hide: new _p('FLUENT.VOLUME.AUTO_HIDE', false), // true=auto-hide, false=always show
    volume_position_mode: new _p('FLUENT.VOLUME.POSITION', 1), // 0=fixed right, 1=next to Add Queue
    rating_position_mode: new _p('FLUENT.RATING.POSITION_MODE', 2), // 0=default, 1=after title, 2=before buttons, 3=after buttons
    seekbar_width_mode: new _p('FLUENT.SEEKBAR.WIDTH_MODE', 1), // 0=full, 1=medium, 2=short
    seekbar_time_mode: new _p('FLUENT.SEEKBAR.TIME_MODE', 3), // 0=separate, 1=combined end, 2=split sides, 3=before Love
    // New 4.1 properties
    buttons_y_pct: new _p('FLUENT.LAYOUT.BUTTONS_Y', 24),
    right_buttons_y_pct: new _p('FLUENT.LAYOUT.RIGHT_BUTTONS_Y', 50),
    control_bar_align: new _p('FLUENT.LAYOUT.CONTROL_BAR_ALIGN', 0), // 0=beside album art, 1=centered full-width
    control_bar_vertical_center: new _p('FLUENT.LAYOUT.CONTROL_BAR_VCENTER', false), // shortcut: center buttons row + right buttons vertically
    rating_y_pct: new _p('FLUENT.LAYOUT.RATING_Y', 80),
    time_y_pct: new _p('FLUENT.LAYOUT.TIME_Y', 55),
    title_height: new _p('FLUENT.LAYOUT.TITLE_H', 20),
    artist_height: new _p('FLUENT.LAYOUT.ARTIST_H', 16),
    info_show_title: new _p('FLUENT.INFO.SHOW_TITLE', true),
    info_show_artist: new _p('FLUENT.INFO.SHOW_ARTIST', true),
    info_show_date: new _p('FLUENT.INFO.SHOW_DATE', true),
    info_show_extra: new _p('FLUENT.INFO.SHOW_EXTRA', false),
    info_title_format: new _p('FLUENT.INFO.TITLE_FORMAT', '%title%'),
    info_artist_format: new _p('FLUENT.INFO.ARTIST_FORMAT', '%artist%'),
    info_date_format: new _p('FLUENT.INFO.DATE_FORMAT', '%date%'),
    info_extra_format: new _p('FLUENT.INFO.EXTRA_FORMAT', '%codec%'),
    info_text_blur: new _p('FLUENT.INFO.TEXT_BLUR', false),
    font_date: new _p('FLUENT.FONT.DATE', 'Segoe UI|12|0'),
    volume_y_pct: new _p('FLUENT.LAYOUT.VOLUME_Y', 75),
    next_y_pct: new _p('FLUENT.LAYOUT.NEXT_Y', 80),
    sync_auto: new _p('Sync.AutoSyncOnTrackStart', false), // Last.fm metadata sync on every track start (opt-in)
    // Playlist Repair (6.2)
    repair_custom_pattern: new _p('FLUENT.REPAIR.CUSTOM_PATTERN', '%artist%|%title%'), // pipe-separated fields for matching
    repair_dry_run: new _p('FLUENT.REPAIR.DRY_RUN', true), // preview-only unless disabled
    // Waveform seekbar (6.3) - embeds the Air Waveform module; when enabled it
    // replaces the classic seekbar. Band height is a % of the content area,
    // band width is a % of the classic seekbar width (100% = identical width).
    waveform_show: new _p('FLUENT.WAVEFORM.SHOW', false), // default: waveform seekbar active
    waveform_height_pct: new _p('FLUENT.WAVEFORM.HEIGHT_PCT', 40),
    waveform_width_pct: new _p('FLUENT.WAVEFORM.WIDTH_PCT', 100),
    waveform_transparent: new _p('FLUENT.WAVEFORM.TRANSPARENT_BG', true),
    waveform_gray_pause: new _p('FLUENT.WAVEFORM.GRAY_ON_PAUSE', true), // desaturate band while paused
    waveform_gray_unplayed: new _p('FLUENT.WAVEFORM.GRAY_UNPLAYED', true), // desaturate only the unplayed palette
    // Spectrum Analyzer (additional visualization, Worker-based FFT)
    spectrum_enabled: new _p('FLUENT.SPECTRUM.ENABLED', true),
    // Retained only so existing saved FLUENT.SPECTRUM.POSITION values stay valid; the
    // Position menu option was removed in 12.7 and the strip is always bottom-anchored.
    spectrum_position: new _p('FLUENT.SPECTRUM.POSITION', 1),
    spectrum_height: new _p('FLUENT.SPECTRUM.HEIGHT', 80),
    spectrum_color: new _p('FLUENT.SPECTRUM.COLOUR', 'art'), // 'fixed', 'art' or 'text'
    spectrum_fixed_color: new _p('FLUENT.SPECTRUM.FIXED_COLOUR', -1), // -1 = follow the theme highlight until Set Custom Color is used
    spectrum_style: new _p('FLUENT.SPECTRUM.STYLE', 'block'), // 'block', 'stacked', 'outline'
    spectrum_growth: new _p('FLUENT.SPECTRUM.GROWTH', 'bottom'), // 'bottom', 'center'
    spectrum_mode: new _p('FLUENT.SPECTRUM.MODE', 'bars'), // 'bars', 'wave', 'wave_outline'
    spectrum_peaks: new _p('FLUENT.SPECTRUM.PEAKS', 'on'), // 'on', 'off'
    spectrum_waveform_front: new _p('FLUENT.SPECTRUM.WAVEFORM_FRONT', true), // waveform band drawn over the spectrum strip
    spectrum_overlay_opacity: new _p('FLUENT.SPECTRUM.OVERLAY_OPACITY', 64), // dark/light tint over the spectrum strip only, 0 = off
    // Rounded background pills behind the title/artist/date while the Spectrum is on (13.9).
    spectrum_info_pill: new _p('FLUENT.SPECTRUM.INFO_PILL', false),
    // Host window chrome (fb.Window, DUI only). These are per-panel REQUESTS: the host drops
    // them on unload and restores the previous live panel's value, so applyWindowChrome()
    // re-pushes the stored preference on every panel load.
    hide_main_menu: new _p('FLUENT.WINDOW.HIDE_MAIN_MENU', false),
    hide_status_bar: new _p('FLUENT.WINDOW.HIDE_STATUS_BAR', false)
};

// 13.6 migration note: Album Art Accent (formerly mode 2) was merged into Accent Color
// (mode 1) in 13.6 and every load since has persisted the converted value, so no
// migration remains here - mode 2 was reused for Theme Highlight in 15.4.


// Air Waveform engine, vendored from air-waveform.js and inlined in 6.5. Wrapped in an
// IIFE so its names (no DefineScript / DrawMode / include) stay out of the host scope.
const AirWaveform = (() => {
/**
 * AirWaveform: FFmpeg-generated waveform peaks, cached as binary so color and style
 * can change without reprocessing audio. Doubles as a drag-to-seek bar.
 *
 * Vendored from the standalone "Air Waveform" script and inlined in 6.5; its own
 * changelog was dropped then, since the panel changelog above is now the record.
 *
 * Layout modes: Bars / Smooth / Points / Outlines. Stereo: Stacked, Side-by-Side,
 * Overlapped, Center-Out, plus Mono and Mirror (bipolar). Interactive drag-to-seek,
 * horizontal/vertical zoom, 16 color presets, album-art color sync, batch scanning.
 */
// Flag/IDC/MF/DT_* globals come from the host panel; only the constants the
// standalone version read from docs/Flags.js are redeclared here.
const VK_SHIFT = 0x10;
const VK_CONTROL = 0x11;
const SmoothingMode = { None: 3, AntiAlias: 4 };

// Placeholder labels ("Generating Waveform...", "Waveform failed: ...") used to be drawn with
// window.GetFontDUI(0). That returns a GdiFont, which Direct2D's DrawText cannot take and which
// has no Direct2D counterpart, so one D2DFont is created on first use and reused. Font objects
// are hard-limited by Windows and must never be created from a paint callback.
let placeholderFont_ = null;
function getPlaceholderFont() {
    if (placeholderFont_) return placeholderFont_;
    try {
        placeholderFont_ = d2d.Font('Segoe UI', _scale(12));
    } catch (e) {
        placeholderFont_ = null;
    }
    return placeholderFont_;
}

/** Draws a centered status line over the waveform band; skipped when no font is available. */
function drawPlaceholder(gr, text, color) {
    const font = getPlaceholderFont();
    if (!font) return;
    gr.DrawText(text, font, color, 0, 0, ww, wh, 1 | 4);
}

// --- Properties ---
let ffmpegPath = window.GetProperty("FFmpeg Path", "ffmpeg.exe");
const CACHE_DIR = fb.ProfilePath + "cache\\waveforms\\";

let showCursor = window.GetProperty("Style: Show Cursor", true);
let barStyleEnabled = window.GetProperty("Style: Bar Mode", false);
let barRoundedCaps = window.GetProperty("Style: Bar Rounded Caps", false);
let smoothInterpolated = window.GetProperty("Style: Smooth Interpolated", true);
let outlineMode = window.GetProperty("Style: Outline Mode", false);
let pointMode = window.GetProperty("Style: Point Mode", false);
let sourceMode = window.GetProperty("Display: Source Mode", 0); // 0: Now Playing, 1: Follow Selection
let showStereo = window.GetProperty("Display: Show Stereo", true);
let stereoMode = window.GetProperty("Display: Stereo Mode", 3); // 0: Stacked, 1: Side-by-Side, 2: Overlapped, 3: Center-Out
let halfWaveMode = window.GetProperty("Display: Half Wave Mode", false);
let mirrorMode = window.GetProperty("Display: Mirror Mode", false);
let showRMS = window.GetProperty("Display: Show RMS", true);
let showOverlay = window.GetProperty("Display: Show Progress Overlay", false);
let verticalScale = window.GetProperty("Display: Vertical Scale", 1.4);
let rmsHeightFactor = window.GetProperty("Display: RMS Height Factor", 0.65); // 0.0 to 1.0
let horizZoom = window.GetProperty("Display: Horizontal Zoom", 1.0);
let scaleMode = window.GetProperty("Display: Scale Mode", 1); // 0: lin, 1: sqrt, 2: cbrt, 3: log
let barWidth = window.GetProperty("Style: Bar Width", 2);
let barGap = window.GetProperty("Style: Bar Gap", 1);
let followCursor = window.GetProperty("Display: Follow Cursor on Zoom", true);

let followAlbumArt = window.GetProperty("Color: Follow Album Art", true);
let useStereoColors = window.GetProperty("Color: Use Stereo Colors", true);
let colorPeakL_U = window.GetProperty("Color: Peak L (Unplayed)", _RGB(120, 120, 120));
let colorPeakL_P = window.GetProperty("Color: Peak L (Played)", _RGB(255, 187, 221));
let colorPeakR_U = window.GetProperty("Color: Peak R (Unplayed)", _RGB(120, 120, 120));
let colorPeakR_P = window.GetProperty("Color: Peak R (Played)", _RGB(120, 150, 255));
let colorRMSL_U = window.GetProperty("Color: RMS L (Unplayed)", _RGB(80, 80, 80));
let colorRMSL_P = window.GetProperty("Color: RMS L (Played)", _RGB(255, 0, 128));
let colorRMSR_U = window.GetProperty("Color: RMS R (Unplayed)", _RGB(80, 80, 80));
let colorRMSR_P = window.GetProperty("Color: RMS R (Played)", _RGB(80, 100, 200));
let colorCursor = window.GetProperty("Color: Cursor", _RGB(255, 255, 255));
let cursorThickness = window.GetProperty("Style: Cursor Thickness", 1);

// --- Palette layer (grayscale-on-pause support) -----------------------------
// The 9 live color variables above are the DRAW palette. g_origColors holds
// the pristine (user-configured / art-synced) values; when playback is paused
// the live palette is swapped to a desaturated copy and restored on resume.
const PALETTE_KEYS = [
    'colorPeakL_U', 'colorPeakL_P', 'colorPeakR_U', 'colorPeakR_P',
    'colorRMSL_U', 'colorRMSL_P', 'colorRMSR_U', 'colorRMSR_P', 'colorCursor'
];
const g_origColors = {};
let g_paletteGray = false;   // true while the live palette is grayscaled
let g_lastPaused = null;     // pause-state transition tracker for paint_()
// Seed the pristine palette from the startup property values (never paused at
// init, so the live values are already pristine).
g_origColors.colorPeakL_U = colorPeakL_U;
g_origColors.colorPeakL_P = colorPeakL_P;
g_origColors.colorPeakR_U = colorPeakR_U;
g_origColors.colorPeakR_P = colorPeakR_P;
g_origColors.colorRMSL_U = colorRMSL_U;
g_origColors.colorRMSL_P = colorRMSL_P;
g_origColors.colorRMSR_U = colorRMSR_U;
g_origColors.colorRMSR_P = colorRMSR_P;
g_origColors.colorCursor = colorCursor;

/** Grayscale-on-pause option (host-owned _p when embedded, raw property standalone). */
function grayOnPauseEnabled() {
    if (typeof properties !== 'undefined' && properties.waveform_gray_pause) {
        return properties.waveform_gray_pause.enabled;
    }
    return window.GetProperty('FLUENT.WAVEFORM.GRAY_ON_PAUSE', true);
}

/** Grayscale-unplayed option: the _U palette entries always draw desaturated (12.5). */
function grayUnplayedEnabled() {
    if (typeof properties !== 'undefined' && properties.waveform_gray_unplayed) {
        return properties.waveform_gray_unplayed.enabled;
    }
    return window.GetProperty('FLUENT.WAVEFORM.GRAY_UNPLAYED', false);
}

/**
 * True when a palette entry is drawn desaturated right now: whole-band
 * grayscale-on-pause, or the unplayed-only option for the _U entries.
 * @param {string} name One of PALETTE_KEYS
 * @param {boolean} grayAll True while the pause grayscale is active
 * @returns {boolean}
 */
function paletteGrayFor(name, grayAll) {
    return grayAll || (grayUnplayedEnabled() && name.endsWith('_U'));
}

/**
 * Desaturates an ARGB color to its luminance gray, preserving alpha.
 * @param {number} argb Signed 32-bit ARGB color
 * @returns {number} Grayscale ARGB color
 */
function desaturateColor(argb) {
    const a = (argb >>> 24) & 0xFF;
    const y = Math.round(getLuma601(argb));
    return (a << 24) | (y << 16) | (y << 8) | y;
}

/** Writes a value into one of the live (draw) palette variables. */
function applyPaletteColor(name, value) {
    switch (name) {
        case 'colorPeakL_U': colorPeakL_U = value; break;
        case 'colorPeakL_P': colorPeakL_P = value; break;
        case 'colorPeakR_U': colorPeakR_U = value; break;
        case 'colorPeakR_P': colorPeakR_P = value; break;
        case 'colorRMSL_U': colorRMSL_U = value; break;
        case 'colorRMSL_P': colorRMSL_P = value; break;
        case 'colorRMSR_U': colorRMSR_U = value; break;
        case 'colorRMSR_P': colorRMSR_P = value; break;
        case 'colorCursor': colorCursor = value; break;
    }
}

/**
 * Records a pristine palette color and updates the live draw palette.
 * All palette assignments (defaults, art sync, pickers, presets) go through
 * this so the pristine values survive pause/grayscale cycles.
 * @param {string} name One of PALETTE_KEYS
 * @param {number} value ARGB color
 */
function setPaletteColor(name, value) {
    g_origColors[name] = value;
    if (!g_paletteGray) {
        applyPaletteColor(name, paletteGrayFor(name, false) ? desaturateColor(value) : value);
    }
}

/**
 * Rebuilds the live palette from the pristine values, applying the grayscale
 * transform when playback is paused and the feature is enabled.
 */
function rebuildPalette() {
    g_paletteGray = fb.IsPaused && grayOnPauseEnabled();
    for (const name of PALETTE_KEYS) {
        const v = g_origColors[name];
        if (v === undefined) continue;
        applyPaletteColor(name, paletteGrayFor(name, g_paletteGray) ? desaturateColor(v) : v);
    }
}
// ---------------------------------------------------------------------------

const PROGRESS_OVERLAY = _RGBA(255, 255, 255, 20);
// VK_CONTROL / VK_SHIFT are NOT taken from docs/Flags.js (not included here);
// they are declared at the top of this module.
const VK_MENU = 0x12; // Alt
const DATA_SIZE = 2048; // Fixed binary data size (1024 * 2 channels)

// --- State ---
let ww = 0, wh = 0;
let waveData = null; // { left: Float32Array, right: Float32Array }
let waveDataPath = ""; // Path of the track `waveData` belongs to (staleness guard)
let waveDataHash = ""; // Content hash of waveData for fingerprint caching (7.9+)
let isDragging = false;
let dragPreviewProgress = -1; // -1 = no preview active; 0-1 = previewed position during drag
let isGenerating = false;
let currentMetadb = null;
let refreshTimer = null;
let updateTimerTarget = null;
let manualScrollX = -1; // -1 means follow playback cursor
let lastArtPath = "";
let lastArtPathReset = true;
let scanQueue = [];
let isBatchScanning = false;

// --- Helpers ---
let g_cacheFolderReady = false;
function createCacheFolder() {
    // no longer called at module scope. Only generateWaveform() writes to
    // CACHE_DIR, so the COM FolderExists probe was a filesystem round-trip on
    // every panel load for users who never generate a waveform. The flag is set
    // BEFORE the probe so a failed attempt does not retry on every track.
    if (g_cacheFolderReady) return;
    g_cacheFolderReady = true;
    // uses the native utils folder helpers.
    try {
        const base = fb.ProfilePath + "cache";
        const wave = CACHE_DIR.replace(/\\$/, "");
        if (!_isFolder(base)) _createFolder(base);
        if (!_isFolder(wave)) _createFolder(wave);
    } catch (e) {
        if (!utils.IsDirectory(CACHE_DIR)) utils.CreateFolder(CACHE_DIR);
    }
}

function getCachePath(metadb) {
    return metadb ? CACHE_DIR + utils.CRC32(metadb.Path) + ".bin" : "";
}

/** Load cached { left, right } peak arrays, or null. */
function getWaveformData(metadb) {
    if (!metadb) return null;
    const path = getCachePath(metadb);
    if (!utils.IsFile(path)) return null;
    try {
        const buffer = utils.ReadBinaryFile(path);
        // DATA_SIZE counts 32-bit samples (1024 per channel), so the byte length must be 4x it.
        // Comparing bytes against the sample count let a truncated 2-8 KB file pass, and the
        // subarray below then produced a short `right`, so waveData.right[i] was undefined and
        // the derived height reached FillSolidRect as NaN.
        if (!buffer || buffer.byteLength < DATA_SIZE * 4) return null;
        const floats = new Float32Array(buffer.buffer.slice(0));
        if (floats.length < DATA_SIZE) return null;
        return { left: floats.subarray(0, 1024), right: floats.subarray(1024, 2048) };
    } catch (e) {
        return null;
    }
}

/** Parse a temporary FFmpeg PNG mask into numeric peak data. */
function extractPeaks(pngPath) {
    const img = gdi.Image(pngPath);
    if (!img) return null;
    const width = img.Width, height = img.Height;
    if (width === 0 || height === 0) return null;
    const pixels = img.GetPixelData("bgra32");
    if (!pixels) return null;

    const data = { left: new Float32Array(width), right: new Float32Array(width) };
    const halfH = Math.floor(height / 2);
    const len = width * 4; // bytes per row

    for (let x = 0; x < width; x++) {
        let lMin = halfH, lMax = 0;
        for (let y = 0; y < halfH; y++) {
            if (pixels[(y * len) + (x * 4) + 3] > 10) { if (y < lMin) lMin = y; if (y > lMax) lMax = y; }
        }
        data.left[x] = (lMax > lMin) ? ((lMax - lMin) / halfH) : 0;

        let rMin = height, rMax = halfH;
        for (let y = halfH; y < height; y++) {
            if (pixels[(y * len) + (x * 4) + 3] > 10) { if (y < rMin) rMin = y; if (y > rMax) rMax = y; }
        }
        data.right[x] = (rMax > rMin) ? ((rMax - rMin) / (height - halfH)) : 0;
    }
    return data;
}

function updateWaveform(metadb, data) {
    waveData = data;
    waveDataPath = metadb ? metadb.Path : "";
    // Compute content hash for fingerprint caching (sample 5 points from left channel)
    if (data && data.left && data.left.length > 0) {
        const len = data.left.length;
        const indices = [0, Math.floor(len / 4), Math.floor(len / 2), Math.floor(3 * len / 4), len - 1];
        waveDataHash = indices.map(i => data.left[i].toFixed(6)).join(',');
    } else {
        waveDataHash = "";
    }
    window.Repaint();
}

/** True when `waveData` still belongs to a previous (or unknown) track. */
function isWaveDataStale() {
    return !!waveData && (!currentMetadb || waveDataPath !== currentMetadb.Path);
}

/** Check if waveform should be active based on playback state and settings. */
function isWaveformActive() {
    if (!enabled) return false;
    // Pause must NOT block generation, only the moving cursor chrome: a track that
    // starts while paused still needs its waveform built. onResume_() re-arms the rest.
    if (!fb.IsPlaying) return false;
    if (!currentMetadb) return false;
    if (!currentMetadb.Path || currentMetadb.Path.startsWith('http')) return false;
    return true;
}

// --- Timers ---
function startTimer() {
    // Only start timer if waveform is enabled, visible and playback is active
    if (!enabled || !fb.IsPlaying || fb.IsPaused || !window.IsVisible) return;
    if (!refreshTimer) {
        refreshTimer = window.SetInterval(() => {
            // Check state inside callback to avoid stale closures
            if (window.IsVisible && enabled && fb.IsPlaying && !fb.IsPaused) {
                // Band-scoped repaint (7.9): cursor movement no longer redraws
                // the whole panel (blur bg + album art + text/buttons ~33x/s).
                if (region.w > 0 && region.h > 0) window.RepaintRect(region.x, region.y, region.w, region.h);
            }
        }, 50); // ~20fps for smooth cursor updates
    }
}

function stopTimer() {
    if (refreshTimer) { 
        window.ClearInterval(refreshTimer); 
        refreshTimer = null; 
    }
}

/**
 * Stops the refresh timer while the panel is hidden and restarts it when shown.
 * Lives inside the IIFE because sourceMode is scoped here.
 * @param {boolean} is_visible - New panel visibility state
 */
function onVisibilityChanged_(is_visible) {
    if (!is_visible) {
        stopTimer();
        return;
    }
    if (sourceMode === 0) startTimer();
}

// --- Scroll & Zoom ---
function getCurrentScrollX(currentHorizZoom) {
    if (currentHorizZoom <= 1.0) return 0;
    const currentViewW = Math.max(1, Math.round(ww * currentHorizZoom));
    const progress = (sourceMode === 0 && fb.IsPlaying && fb.PlaybackLength > 0) ?
        (fb.PlaybackTime / fb.PlaybackLength) : 0;
    const px = Math.max(0, Math.round(currentViewW * progress));
    if (manualScrollX !== -1 && !followCursor) return manualScrollX;
    return Math.max(0, Math.min(currentViewW - ww, px - Math.round(ww / 2)));
}
// --- Waveform Generation ---
// Pending utils.RunCmdAsync jobs, keyed by task id. The callback is the completion
// signal, so nothing here needs polling; the entry exists only so the callback can
// recover which track and temp file a given task belonged to.
const g_waveTasks = new Map();

// Last failure reason, shown on the band so a broken FFmpeg path is not silent.
let g_waveError = '';

// RunCmdAsync reports a timeout with this exit code and terminates the process tree.
const WAVE_TIMEOUT_EXIT_CODE = 0xFFFFFFFF;
// Ceiling for the per-track timeout budget (20000ms + track length).
const WAVE_MAX_TIMEOUT_MS = 180000;

// --- FFmpeg discovery / install ---
// The ffmpeg binary is the only external tool this module needs, and the default
// "FFmpeg Path" is the bare name "ffmpeg.exe", which CreateProcess resolves through
// the PATH of the foobar2000 process. That PATH is frozen at process start, so after
// a winget install the tool is present and reachable from any new process, yet a
// long-running foobar2000 still fails to launch it - the panel's most confusing
// failure mode, because generateWaveform() used to drop it silently.
//
// A PowerShell probe is the fix: it reads the CURRENT user and machine PATH from the
// environment block instead of inheriting it, so it sees entries that were added
// after foobar2000 started, and prints the absolute path of the first ffmpeg.exe.
//
// The probe is deliberately not part of the happy path. It only ever runs after a
// launch failure or from the "System: Check FFmpeg..." menu item, so a working
// setup never spawns a process - the same reasoning that moved createCacheFolder()
// off module scope in 8.9.
const TOOL_PROBE_TIMEOUT_MS = 15000;
// winget downloads a ~100 MB archive; 10 minutes is a generous ceiling that still
// bounds a hidden, non-interactive install.
const TOOL_INSTALL_TIMEOUT_MS = 600000;
// The value "FFmpeg Path" falls back to. A probe result is only written back to the
// property while it is still this untouched default.
const FFMPEG_PATH_DEFAULT = 'ffmpeg.exe';
// Pending probe / install tasks, keyed by task id. onRunCmdDone_() routes these
// before the waveform map, so the host callback can deliver every RunCmdAsync
// result to the same place.
const g_toolTasks = new Map();
// Consent is requested at most once per panel load: a missing FFmpeg would
// otherwise re-prompt on every track change and during every batch scan.
let installPrompted = false;
// Tail of the last winget output, kept so a re-probe that finds nothing can explain
// itself. The install window is hidden, so this text is the only feedback there is.
let g_installDetail = '';
// The configured path a "found somewhere else" notice was already shown for, so a
// path that stays broken reports once rather than on every track change.
let g_mismatchPath = '';
// True once the automatic recovery has run this panel load. FFmpeg is verified at
// most one time per load, so a batch scan over a folder of unreadable files cannot
// spawn a verifier per track.
let g_ffmpegChecked = false;

/**
 * PowerShell one-liner that prints the absolute path of the first ffmpeg.exe found
 * on the live user + machine PATH, or prints nothing when there is none.
 *
 * Written without double quotes, backticks or pipes so the whole script survives
 * as one RunCmdAsync argument: it is handed straight to CreateProcess, so no shell
 * ever parses it and PowerShell's own command-line parser is the only consumer.
 * The user PATH is read from the environment block rather than inherited, which is
 * precisely what makes entries newer than the foobar2000 process visible.
 * @type {string}
 */
const PS_PATH_PROBE =
    "$c = @([Environment]::GetEnvironmentVariable('Path','User') + ';' + " +
    "[Environment]::GetEnvironmentVariable('Path','Machine') + ';' + $env:Path) -split ';'; " +
    "foreach ($d in $c) { $d = $d.Trim(); " +
    "if ($d -and (Test-Path (Join-Path $d 'ffmpeg.exe'))) { " +
    "Write-Output (Join-Path $d 'ffmpeg.exe'); break } }";

/**
 * Abandons every in-flight waveform job: forgets the tasks (so a late
 * on_run_cmd_async_done for them is ignored) and deletes their temp PNGs.
 *
 * utils.RunCmdAsync exposes no cancel/terminate API, so the child ffmpeg process
 * itself is left to finish or hit its own timeout. That is the one behavior
 * regression versus the old implementation, which cleared its timers and so had
 * nothing left running; here the bound is RunCmdAsync's timeout_ms, not the panel.
 * @returns {void}
 */
function cancelWaveJobs() {
    for (const job of g_waveTasks.values()) {
        try { utils.RemovePath(job.png); } catch (e) { /* already gone */ }
    }
    g_waveTasks.clear();
    isGenerating = false;
}

/**
 * True when the given path is a real file. Used to validate what the PowerShell
 * probe printed: its output is only ever believed once the filesystem confirms it,
 * so a truncated line or an unrelated message can never be adopted as the path.
 * @param {string} name Absolute executable path
 * @returns {boolean} True when the file exists
 */
function isExecutablePresent_(name) {
    if (!name) return false;
    try { if (utils.IsFile(name)) return true; } catch (e) { /* fall through */ }
    try { return !!utils.FileExists(name); } catch (e) { return false; }
}

/**
 * Launches a process whose completion this module handles, and registers it so
 * onRunCmdDone_() routes the result back here.
 * @param {string} app Executable name or absolute path
 * @param {string[]} args Command line arguments, one array item per argument
 * @param {number} timeout_ms RunCmdAsync timeout; the process tree is killed on expiry
 * @param {string} kind 'verify', 'probe' or 'install'
 * @param {boolean} [interactive] True when the user asked for this via the menu
 * @returns {number} Task id, or 0 when the process could not be started
 */
function startToolTask_(app, args, timeout_ms, kind, interactive) {
    let taskId = 0;
    try {
        taskId = utils.RunCmdAsync(app, args, '', ShowWindow.Hide, timeout_ms);
    } catch (e) {
        return 0;
    }
    if (!taskId) return 0;
    g_toolTasks.set(taskId, { kind: kind, interactive: !!interactive });
    return taskId;
}

/**
 * Starts the PATH probe that decides whether ffmpeg can be found at all.
 * @param {boolean} [interactive] True when the user asked for the check
 * @returns {void}
 */
function startPathProbe_(interactive) {
    const taskId = startToolTask_('powershell.exe',
        ['-NoProfile', '-NonInteractive', '-Command', PS_PATH_PROBE], TOOL_PROBE_TIMEOUT_MS, 'probe', interactive);
    if (!taskId) {
        // PowerShell itself would not start; there is nothing to install over that.
        g_waveError = 'ffmpeg not found';
        window.Repaint();
        if (interactive) fb.ShowPopupMessage('PowerShell could not be started, so FFmpeg was not checked.', 'FFmpeg');
    }
}

/**
 * Handles one PATH-probe completion.
 * @param {boolean} success True when PowerShell exited with code 0
 * @param {string} stdout Captured standard output
 * @param {boolean} [interactive] True when the user asked for the check
 * @returns {void}
 */
function onProbeResult_(success, stdout, interactive) {
    // The probe prints the first ffmpeg.exe it finds and nothing else, so the first
    // line that passes a real file check is the answer. Anything else means absent.
    let found = '';
    if (success) {
        const lines = (stdout || '').split(/\r?\n/);
        for (let i = 0; i < lines.length; i++) {
            const candidate = lines[i].trim();
            if (!candidate) continue;
            if (isExecutablePresent_(candidate)) { found = candidate; break; }
        }
    }

    if (found) {
        g_installDetail = '';
        // Only an untouched configuration may be written to: the bare default, or an
        // empty value from a cleared property. A path the user typed is theirs.
        const pathIsUnset = !ffmpegPath || ffmpegPath === FFMPEG_PATH_DEFAULT;
        const autoAdopted = pathIsUnset && (found !== ffmpegPath);
        if (autoAdopted) {
            ffmpegPath = found;
            window.SetProperty('FFmpeg Path', ffmpegPath);
        }
        g_waveError = '';
        window.Repaint();
        if (autoAdopted) {
            // Repaired silently; the band now regenerates from the working path.
            waveData = null; waveDataHash = "";
            generateWaveform(currentMetadb);
        } else if (found !== ffmpegPath) {
            if (g_mismatchPath === ffmpegPath) return;   // already reported for this path
            // Hand-configured path that is not the one on disk. Nothing is
            // regenerated - the configured path cannot work - and the notice is
            // remembered per path, so a broken configuration reports once instead of
            // on every track change.
            g_mismatchPath = ffmpegPath;
            fb.ShowPopupMessage('FFmpeg found at:\n' + found +
                '\n\nThe configured path does not match. Use "System: Configure FFmpeg Path..." to change it.',
                'FFmpeg');
            return;
        }
        // A check the user asked for deserves an answer, not silence.
        if (interactive) {
            fb.ShowPopupMessage('FFmpeg:\n' + ffmpegPath +
                (autoAdopted ? '\n\nSaved as the waveform FFmpeg path.' : ''), 'FFmpeg');
        }
        return;
    }

    // Not installed anywhere the panel can see: report the outcome of an install that
    // just ran, otherwise offer the install - once per load.
    g_waveError = 'ffmpeg not found';
    window.Repaint();
    if (g_installDetail) {
        const detail = g_installDetail;
        g_installDetail = '';
        fb.ShowPopupMessage('FFmpeg is still not available after installing it.\n\n' + detail +
            '\n\nUse "System: Configure FFmpeg Path..." to point the panel at ffmpeg.exe by hand.',
            'FFmpeg');
        return;
    }
    if (installPrompted) {
        // The question was already asked and answered earlier in this session; a
        // manual re-check still deserves a plain answer.
        if (interactive) fb.ShowPopupMessage('FFmpeg was not found on this system.', 'FFmpeg');
        return;
    }
    requestFfmpegInstall();
}

/**
 * Asks for permission to install FFmpeg, and runs winget only on an explicit Yes.
 *
 * The default button is No, so pressing Enter can never authorise an installation,
 * and the flag makes the question a once-per-load event rather than one per track.
 * @returns {void}
 */
function requestFfmpegInstall() {
    if (installPrompted) return;
    installPrompted = true;

    let answer = 0;
    try {
        answer = utils.MessageBox(
            'FFmpeg was not found.\n\nThe panel can install it now by running:\n\n' +
            '    winget install Gyan.FFmpeg\n\n' +
            'Requires winget, and downloads roughly 100 MB.\n\nInstall it now?',
            'FFmpeg', MSGBOX_YESNO, MSGBOX_ICON_WARNING, MSGBOX_DEFAULT_SECOND, '', window.ID);
    } catch (e) {
        return;
    }
    if (answer !== DIALOG_RESULT_YES) return;

    g_waveError = 'installing ffmpeg...';
    window.Repaint();
    // --accept-*-agreements and --disable-interactivity are required: without them
    // winget blocks on a prompt inside a hidden window until the timeout expires.
    const taskId = startToolTask_('powershell.exe',
        ['-NoProfile', '-NonInteractive', '-Command',
         'winget install Gyan.FFmpeg --accept-source-agreements --accept-package-agreements --disable-interactivity'],
        TOOL_INSTALL_TIMEOUT_MS, 'install', true);
    if (!taskId) {
        g_waveError = 'ffmpeg install failed to start';
        window.Repaint();
    }
}

/**
 * Handles one install completion. Success is judged by re-probing, never by the exit
 * code: winget reports a non-zero code for "already installed", and RunCmdAsync only
 * sets success for exit code 0.
 * @param {boolean} success True when winget exited with code 0
 * @param {string} stdout Captured standard output
 * @param {string} stderr Captured standard error
 * @returns {void}
 */
function onInstallResult_(success, stdout, stderr) {
    // Keep the tail of winget's own output: if the re-probe finds nothing, this is
    // the only explanation the user gets, since the install window was hidden.
    const lines = ((stderr || '') + '\n' + (stdout || '')).split('\n').filter(line => line.trim());
    g_installDetail = lines.slice(-3).join(' ').substr(0, 400);
    if (!success && g_installDetail) {
        console.log('[Fluent] winget install FFmpeg reported: ' + g_installDetail);
    }
    // The probe is the source of truth either way: it is what distinguishes a working
    // install from a failed one, and it is what finds the new absolute path - the
    // running foobar2000 still has the PATH it was launched with, so a bare
    // "ffmpeg.exe" would still fail until the absolute path is stored. It is started
    // non-interactively so the confirmation below is the only dialog of the sequence.
    if (success) fb.ShowPopupMessage('FFmpeg installed.', 'FFmpeg');
    startPathProbe_();
}

/**
 * Entry point for both the automatic recovery and the "System: Check FFmpeg..."
 * menu item: resolve ffmpeg, and offer the install when it cannot be found.
 * @param {boolean} [interactive] True when the user asked for the check by hand
 * @returns {void}
 */
function checkFfmpeg_(interactive) {
    // Waveforms stay disabled where utils.RunCmdAsync is missing, rather than letting the panel
    // fail to load.
    if (!HAS_RUN_CMD_ASYNC) return;
    // Already verifying, probing or installing: one question, one child process, one
    // answer, whatever asked for it.
    if (g_toolTasks.size > 0) return;
    g_ffmpegChecked = true;
    startPathProbe_(interactive);
}

function generateWaveform(metadb, silent = false) {
    // Guard: don't generate waveform if not active
    if (!isWaveformActive()) return;
    if (!metadb || isGenerating || !metadb.Path || metadb.Path.startsWith('http')) return;
    if (!HAS_RUN_CMD_ASYNC) return;

    // the cache folder is created on first generation instead of at module
    // scope, so it must exist before both the read below and the writes after it.
    createCacheFolder();

    // Serve from disk cache instantly when present
    const cached = getWaveformData(metadb);
    if (cached) { if (!silent) updateWaveform(metadb, cached); return; }

    isGenerating = true;
    g_waveError = '';
    if (!silent) window.Repaint();

    const tempPng = CACHE_DIR + "temp_" + Date.now() + ".png";
    const scale = ["lin", "sqrt", "cbrt", "log"][Math.min(scaleMode, 3)];
    // Argument array, not a hand-built command line: utils.RunCmdAsync quotes each
    // item itself, so paths containing spaces or quotes cannot break the command.
    // FFmpeg writes its diagnostics to stderr, so -v error keeps that quiet on success.
    const args = [
        "-v", "error",
        "-threads", "2",
        "-i", metadb.Path,
        "-filter_complex", "showwavespic=s=1024x60:colors=white:split_channels=1:scale=" + scale,
        "-frames:v", "1",
        tempPng
    ];

    const isStillCurrent = () => metadb && currentMetadb && metadb.Compare(currentMetadb);

    const finish = () => {
        // Launch-failure path only: the callback owns every other outcome.
        utils.RemovePath(tempPng);
        isGenerating = false;
        if (!silent) window.Repaint();
        if (isBatchScanning) processScanQueue();
    };

    // Replaced the 250 ms file-existence poll and the 45 s abandon-timer: the
    // callback IS the completion signal, and RunCmdAsync kills the process tree on
    // timeout rather than leaving an orphan ffmpeg running. Waveform timeouts are
    // per track, so the budget scales with length instead of a flat 45 s.
    const timeoutMs = Math.min(WAVE_MAX_TIMEOUT_MS, 20000 + (metadb.Length * 1000));
    let taskId = 0;
    try {
        taskId = utils.RunCmdAsync(ffmpegPath, args, "", ShowWindow.Hide, timeoutMs);
    } catch (e) {
        g_waveError = 'ffmpeg not found';
        reportFfmpegLaunchFailure_();
        finish();
        return;
    }
    if (!taskId) {
        // RunCmdAsync refused to create the process: say so, because without this the
        // band shows nothing at all and a missing FFmpeg looks like a broken panel.
        g_waveError = 'ffmpeg not found';
        reportFfmpegLaunchFailure_();
        finish();
        return;
    }
    g_waveTasks.set(taskId, { metadb: metadb, png: tempPng, silent: silent });
}

/**
 * A waveform job failed; this decides whether the tooling or the audio was at fault.
 *
 * RunCmdAsync can report a process it cannot start either by returning no task id or
 * by completing with success=false, so the trigger cannot depend on which one
 * happened - and the verifier below is what tells the two cases apart.
 * @returns {void}
 */
function reportFfmpegLaunchFailure_() {
    // Once per panel load, whatever the failure looked like. The verifier is what
    // tells a missing binary from an unreadable track, and one attempt per load is
    // enough: discovery is not something a batch scan should repeat per track.
    if (g_ffmpegChecked) return;
    g_ffmpegChecked = true;
    startFfmpegVerify_();
}

/**
 * Asks the configured FFmpeg for its version, which is the cheapest possible proof
 * that it can be launched at all - and it goes through exactly the same resolution
 * (bare name vs absolute path) as the real waveform job.
 *
 * If it answers, the binary is fine and the waveform failure was about the audio or
 * the file, so nothing is touched. If it cannot even print a version, discovery runs.
 * @returns {void}
 */
function startFfmpegVerify_() {
    const taskId = startToolTask_(ffmpegPath, ['-version'], TOOL_PROBE_TIMEOUT_MS, 'verify');
    if (!taskId) startPathProbe_();
}

/**
 * Handles the version probe.
 * @param {boolean} success True when ffmpeg ran and exited with code 0
 * @returns {void}
 */
function onVerifyResult_(success) {
    // A working ffmpeg means the waveform failure was content, not tooling: leave the
    // configured path, the cache and the current track exactly as they are.
    if (success) return;
    startPathProbe_();
}

/**
 * Handles one utils.RunCmdAsync completion. Exposed through the module API rather
 * than declared as a global: JSplitter resolves panel callbacks BY NAME in the
 * host scope, and everything in this IIFE is private to it. The host registers the
 * thin global wrapper that forwards here.
 * @param {number} task_id Id returned by utils.RunCmdAsync
 * @param {boolean} success True only when the process exited with code 0
 * @param {number} exit_code Process exit code, or 0xFFFFFFFF on timeout
 * @param {string} stdout Captured standard output
 * @param {string} stderr Captured standard error
 */
function onRunCmdDone_(task_id, success, exit_code, stdout, stderr) {
    // The verify / probe / install tasks share this callback with the waveform jobs, so
    // they are matched first. Nothing else in the panel uses RunCmdAsync.
    const tool = g_toolTasks.get(task_id);
    if (tool) {
        g_toolTasks.delete(task_id);
        if (tool.kind === 'probe') onProbeResult_(success, stdout, tool.interactive);
        else if (tool.kind === 'verify') onVerifyResult_(success);
        else onInstallResult_(success, stdout, stderr);
        return;
    }

    const job = g_waveTasks.get(task_id);
    if (!job) return;               // not ours (or already finished)
    g_waveTasks.delete(task_id);

    const { metadb, png, silent } = job;
    const isStillCurrent = () => metadb && currentMetadb && metadb.Compare(currentMetadb);

    if (success) {
        try {
            const peaks = extractPeaks(png);
            if (peaks && peaks.left.length > 0) {
                const floats = new Float32Array(DATA_SIZE);
                floats.set(peaks.left.subarray(0, 1024), 0);
                floats.set(peaks.right.subarray(0, 1024), 1024);
                utils.WriteBinaryFile(getCachePath(metadb), new Uint8Array(floats.buffer));
                // Only display results for the track that is still the current
                // target; a late job for a skipped track must not overwrite it.
                if (isStillCurrent() && !silent) updateWaveform(metadb, peaks);
            }
        } catch (e) { /* ignore corrupt output */ }
        g_waveError = '';
    } else {
        // Only a FAILURE discards the band. Clearing unconditionally would wipe the
        // data updateWaveform() just installed on the success path above.
        if (isStillCurrent()) {
            waveData = null;
            waveDataPath = "";
            waveDataHash = "";
        }
        // FFmpeg reports real problems on stderr; surface them instead of
        // silently showing "Waveform unavailable" with no explanation.
        if (exit_code === WAVE_TIMEOUT_EXIT_CODE) {
            g_waveError = 'timed out (' + Math.round(metadb.Length || 0) + 's track)';
        } else {
            const detail = (stderr || '').trim().split('\n').slice(-2).join(' ').substr(0, 200);
            g_waveError = detail || ('exit code ' + exit_code);
        }
        // This may be a missing binary rather than a bad file: RunCmdAsync reports a
        // process it cannot start through this callback too. The verifier decides.
        reportFfmpegLaunchFailure_();
    }
    utils.RemovePath(png);
    isGenerating = false;
    if (!silent) window.Repaint();
    if (isBatchScanning) processScanQueue();
}

// --- Batch Scanning ---
function startBatchScan(handles) {
    if (!handles || handles.Count === 0) return;
    for (let i = 0; i < handles.Count; i++) scanQueue.push(handles[i]);
    if (!isBatchScanning && scanQueue.length > 0) {
        isBatchScanning = true;
        stopTimer(); // Pause refresh repaints during batch
        window.Repaint();
        processScanQueue(); // one FFmpeg at a time, chained via completion
    }
}

function stopBatchScan() {
    cancelWaveJobs();
    scanQueue = [];
    isBatchScanning = false;
    isGenerating = false;
    if (fb.IsPlaying && !fb.IsPaused) startTimer();
    window.Repaint();
}

function processScanQueue() {
    if (!isBatchScanning || isGenerating) return;

    while (scanQueue.length > 0) {
        // Discard streaming tracks at the front of the queue
        while (scanQueue.length > 0 && (!scanQueue[0] || scanQueue[0].Path.startsWith('http'))) scanQueue.shift();
        if (scanQueue.length === 0) break;

        const next = scanQueue.shift();
        generateWaveform(next, true); // silent scan; isGenerating becomes true if FFmpeg launched
        if (isGenerating) return; // wait for the completion callback to resume the queue
    }

    if (scanQueue.length === 0) {
        stopBatchScan();
        fb.ShowPopupMessage("Batch scan completed.", "FFmpeg Waveform");
    }
}

function purgeAllCache() {
    try {
        const files = utils.Glob(CACHE_DIR + "*");
        for (let i = 0; i < files.length; i++) {
            if (!files[i].endsWith(".db")) utils.RemovePath(files[i]);
        }
    } catch (e) { /* ignore */ }
    fb.ShowPopupMessage("Waveform cache cleared.", "FFmpeg Waveform");
    waveData = null;
    waveDataHash = "";
    if (fb.IsPlaying) updateTarget(true);
}
// --- Track Update ---
function updateTarget(force = false) {
    // Don't update if waveform is disabled
    if (!enabled) {
        currentMetadb = null;
        waveData = null;
        waveDataPath = '';
        waveDataHash = '';
        return;
    }
    
    const newMetadb = (sourceMode === 0) ? fb.GetNowPlaying() : fb.GetFocusItem();
    if (updateTimerTarget) { window.ClearTimeout(updateTimerTarget); updateTimerTarget = null; }

    // Streaming tracks have no cacheable waveform
    if (newMetadb && newMetadb.Path.startsWith('http')) {
        currentMetadb = newMetadb;
        waveData = null;
        waveDataHash = "";
        window.Repaint();
        return;
    }

    // Instant load from cache unless forcing regeneration
    const cached = getWaveformData(newMetadb);
    if (cached && !force) {
        currentMetadb = newMetadb;
        waveData = cached;
        waveDataPath = newMetadb ? newMetadb.Path : "";
        // Compute content hash for fingerprint caching
        if (cached.left && cached.left.length > 0) {
            const len = cached.left.length;
            const indices = [0, Math.floor(len / 4), Math.floor(len / 2), Math.floor(3 * len / 4), len - 1];
            waveDataHash = indices.map(i => cached.left[i].toFixed(6)).join(',');
        } else {
            waveDataHash = "";
        }
        isGenerating = false;
        if (followAlbumArt && currentMetadb) { lastArtPathReset = true; updateArtColors(currentMetadb); }
        if (sourceMode === 0) startTimer(); else stopTimer();
        window.Repaint();
        return;
    }

    if (force || (newMetadb && (!currentMetadb || !newMetadb.Compare(currentMetadb)))) {
        // Reset zoom and scroll on track change (unless forced)
        if (!force) {
            horizZoom = 1.0;
            manualScrollX = -1;
            window.SetProperty("Display: Horizontal Zoom", horizZoom);
        }
        // Drop the previous track's waveform immediately (before the debounce
        // window and FFmpeg generation) so it cannot linger behind the new one.
        currentMetadb = newMetadb;
        waveData = null;
        waveDataPath = "";
        waveDataHash = "";
        window.Repaint();
        scheduleGeneration(force ? 0 : 1000); // 1s debounce to prevent thrashing during skips
    } else if (!newMetadb) {
        currentMetadb = null;
        waveData = null;
        waveDataHash = "";
        window.Repaint();
    } else if (!waveData) {
        // Same-track re-entry with no waveform data yet (e.g. the host calls
        // syncWaveform() on every panel resize during the debounce window).
        // Previously the pending generation timer was canceled at the top of
        // this function and never rescheduled (currentMetadb was already set,
        // so the track-change branch above was skipped), permanently dropping
        // the waveform. Re-arm the debounce so generation still runs.
        scheduleGeneration(1000);
    }
}

/**
 * Schedule (or re-schedule) the debounced FFmpeg generation for the current
 * track. Callers must have already cleared any pending `updateTimerTarget`.
 * @param {number} delay Debounce delay in milliseconds.
 */
function scheduleGeneration(delay) {
    updateTimerTarget = window.SetTimeout(() => {
        updateTimerTarget = null;
        if (followAlbumArt && currentMetadb) { lastArtPathReset = true; updateArtColors(currentMetadb); }
        generateWaveform(currentMetadb);
        if (sourceMode === 0) startTimer(); else stopTimer();
    }, delay);
}

function updateArtColors(metadb) {
    if (!followAlbumArt || !metadb) return;
    const targetHandle = metadb;

    utils.GetAlbumArtAsyncV2(window.ID, targetHandle, 0).then(res => {
        const current = (sourceMode === 0) ? fb.GetNowPlaying() : fb.GetFocusItem();
        if (res.image && current && targetHandle.Compare(current)) {
            if (!lastArtPathReset && res.path === lastArtPath) return;
            lastArtPath = res.path;
            lastArtPathReset = false;

            const scheme = JSON.parse(res.image.GetColourSchemeJSONV2(4, 0.1));
            if (scheme && scheme.length >= 2) {
                const _dim = (c) => (120 << 24) | (c & 0x00FFFFFF);
                setPaletteColor('colorPeakL_P', scheme[0].col);
                setPaletteColor('colorPeakL_U', _dim(g_origColors.colorPeakL_P));
                setPaletteColor('colorRMSL_P', scheme[1].col);
                setPaletteColor('colorRMSL_U', _dim(g_origColors.colorRMSL_P));
                if (scheme.length >= 4) {
                    setPaletteColor('colorPeakR_P', scheme[2].col);
                    setPaletteColor('colorPeakR_U', _dim(g_origColors.colorPeakR_P));
                    setPaletteColor('colorRMSR_P', scheme[3].col);
                    setPaletteColor('colorRMSR_U', _dim(g_origColors.colorRMSR_P));
                } else {
                    setPaletteColor('colorPeakR_P', g_origColors.colorPeakL_P);
                    setPaletteColor('colorPeakR_U', g_origColors.colorPeakL_U);
                    setPaletteColor('colorRMSR_P', g_origColors.colorRMSL_P);
                    setPaletteColor('colorRMSR_U', g_origColors.colorRMSL_U);
                }
                // Persist the pristine values (never the grayscaled draw palette)
                window.SetProperty("Color: Peak L (Played)", g_origColors.colorPeakL_P);
                window.SetProperty("Color: Peak L (Unplayed)", g_origColors.colorPeakL_U);
                window.SetProperty("Color: Peak R (Played)", g_origColors.colorPeakR_P);
                window.SetProperty("Color: Peak R (Unplayed)", g_origColors.colorPeakR_U);
                window.SetProperty("Color: RMS L (Played)", g_origColors.colorRMSL_P);
                window.SetProperty("Color: RMS L (Unplayed)", g_origColors.colorRMSL_U);
                window.SetProperty("Color: RMS R (Played)", g_origColors.colorRMSR_P);
                window.SetProperty("Color: RMS R (Unplayed)", g_origColors.colorRMSR_U);
                window.Repaint();
            }
        }
    });
}

// NOTE (7.1): the standalone SMP callbacks this module used to declare
// (on_playback_new_track / on_playback_pause / on_playback_stop / on_size /
// on_colours_changed / on_playback_time / on_item_focus_change) were
// module-local inside this IIFE and therefore never invoked as panel
// callbacks — the host script defines its own globals and routes every event
// through the public API below. They have been removed to avoid the
// self-referencing dead paths (the old pause/stop handlers called
// `AirWaveform` from inside its own module) and to keep a single source of
// truth for waveform lifecycle handling.

// --- Rendering Helpers ---
function drawBar(gr, x, scrollX, y, h, barW, peakColor, rmsColor) {
    const px = x - scrollX;
    if (pointMode && !barStyleEnabled) {
        gr.FillSolidRect(px, y, 1, 1, peakColor);
        gr.FillSolidRect(px, y + h - 1, 1, 1, peakColor);
        return;
    }
    if (barRoundedCaps && barStyleEnabled) {
        const arc = Math.floor(Math.min(barW, Math.max(1, h)) / 2);
        if (arc >= 1) gr.FillRoundRect(px, y, barW, h, arc, arc, peakColor);
        else gr.FillSolidRect(px, y, barW, h, peakColor);
    } else {
        gr.FillSolidRect(px, y, barW, h, peakColor);
    }
    if (showRMS) {
        const rms = Math.max(h > 0 ? 1 : 0, h * rmsHeightFactor);
        gr.FillSolidRect(px, y + (h - rms) / 2, barW, rms, rmsColor);
    }
}

/**
 * Draws the per-frame dynamic chrome (progress overlay, cursor, drag preview)
 * directly on `gr` (7.9). These used to be baked into the offscreen buffer by
 * on_paint(), forcing a full layer redraw every frame under transparent mode.
 * They are now drawn on the host graphics over the (static) composited buffers.
 * `ox,oy` translate buffer-local coords (e.g. `px - scrollX`, 0) into
 * host-panel coordinates so the chrome lands exactly over the blitted band.
 * @param {number} [ox=0] - host x offset of the band (region.x)
 * @param {number} [oy=0] - host y offset of the band (region.y)
 * @param {number} [alpha=255] - auto-hide fade opacity (13.6); the chrome is drawn on
 *   the host graphics so its colors are scaled here, while the static layers fade
 *   through the blit alpha in paint_().
 */
function drawOverlayAndCursor(gr, sideBySide, scrollX, progress, px, scaledZoneW, wh, ox = 0, oy = 0, alpha = 255) {
    // Skip while the static layers are being (re)rendered into the buffers.
    if (g_baseRender) return;
    const overlayCol = scaleColorAlpha(PROGRESS_OVERLAY, alpha);
    const cursorCol = scaleColorAlpha(colorCursor, alpha);
    if (showOverlay && progress > 0) {
        if (sideBySide) {
            const pl = Math.round(scaledZoneW * progress);
            gr.FillSolidRect(0 - scrollX + ox, oy, pl, wh, overlayCol);
            gr.FillSolidRect(scaledZoneW - scrollX + ox, oy, pl, wh, overlayCol);
        } else {
            gr.FillSolidRect(0 + ox, oy, px - scrollX, wh, overlayCol);
        }
    }
    if (showCursor) {
        if (sideBySide) {
            const pl = Math.round(scaledZoneW * progress);
            const cX1 = pl - scrollX;
            const cX2 = scaledZoneW + pl - scrollX;
            if (cX1 >= 0 && cX1 <= ww) gr.FillSolidRect(cX1 + ox, oy, cursorThickness, wh, cursorCol);
            if (cX2 >= 0 && cX2 <= ww) gr.FillSolidRect(cX2 + ox, oy, cursorThickness, wh, cursorCol);
        } else {
            const cursorX = px - scrollX;
            if (cursorX >= 0 && cursorX <= ww) gr.FillSolidRect(cursorX + ox, oy, cursorThickness, wh, cursorCol);
        }
    }
    if (isDragging && dragPreviewProgress >= 0) {
        const dragHL = scaleColorAlpha(_RGBA(255, 255, 255, 180), alpha);
        if (sideBySide) {
            const pl = Math.round(scaledZoneW * progress);
            const cX1 = pl - scrollX - 1;
            const cX2 = scaledZoneW + pl - scrollX - 1;
            if (cX1 + 2 >= 0 && cX1 <= ww) gr.FillSolidRect(cX1 + ox, oy, 2, wh, dragHL);
            if (cX2 + 2 >= 0 && cX2 <= ww) gr.FillSolidRect(cX2 + ox, oy, 2, wh, dragHL);
        } else {
            const cursorX = px - scrollX - 1;
            if (cursorX + 2 >= 0 && cursorX <= ww) gr.FillSolidRect(cursorX + ox, oy, 2, wh, dragHL);
        }
    }
}

/**
 * Renders one waveform segment (peak + optional RMS) as an interpolated polygon
 * or outline. Reads rendering settings from module globals; geometry lives in `seg`.
 */
function renderPolygon(gr, seg) {
    const { data, left, top, width, height, right, played, centerOut, halfH, scrollX, progress } = seg;
    const localPx = Math.floor(width * progress);
    const splitX = left + localPx;
    const startX = Math.max(played ? left : Math.max(left, splitX), Math.floor(scrollX));
    const endX = Math.min(played ? Math.min(left + width, splitX) : left + width, Math.ceil(scrollX + ww));
    if (startX >= endX) return;

    const idxFactor = (data.length - 1) / width;
    const offsetIn = -left * idxFactor;
    const step = Math.max(1, Math.floor(horizZoom / 3));
    const center = top + height / 2;
    const monoMirror = mirrorMode && !showStereo;
    const pColor = (useStereoColors && right) ? (played ? colorPeakR_P : colorPeakR_U) : (played ? colorPeakL_P : colorPeakL_U);
    const rColor = (useStereoColors && right) ? (played ? colorRMSR_P : colorRMSR_U) : (played ? colorRMSL_P : colorRMSL_U);

    const build = (isRMS) => {
        const hf = isRMS ? rmsHeightFactor : 1;
        const pts = [];
        for (let x = startX; x <= endX; x += step) {
            const p = (data[Math.floor(x * idxFactor + offsetIn)] || 0) * verticalScale;
            const h = Math.max(1, height * p) / 2 * hf;
            pts.push(x - scrollX, centerOut
                ? (right ? halfH + h * 2 : halfH - h * 2)
                : (monoMirror ? center - h : (halfWaveMode ? top + height - h * 2 : center - h)));
        }
        for (let x = endX; x >= startX; x -= step) {
            const p = (data[Math.floor(x * idxFactor + offsetIn)] || 0) * verticalScale;
            const h = Math.max(1, height * p) / 2 * hf;
            pts.push(x - scrollX, centerOut
                ? halfH
                : (monoMirror ? center + h : (halfWaveMode ? top + height : center + h)));
        }
        return pts;
    };

    const pts = build(false);
    if (pts.length >= 6) {
        if (outlineMode) gr.DrawPolygon(pColor, 1, pts);
        else gr.FillPolygon(pColor, 0, pts);
    }
    if (showRMS && height >= 2) {
        const rpts = build(true);
        if (rpts.length >= 6) {
            if (outlineMode) gr.DrawPolygon(rColor, 1, rpts);
            else gr.FillPolygon(rColor, 0, rpts);
        }
    }
}

/** Build the list of geometry segments to render for the active layout. */
function waveSegments(isSideBySide, isCenterOut, isOverlapped, isStacked, viewW, zoneH, scaledZoneW, halfH) {
    const segs = [];
    if (isSideBySide) {
        segs.push({ data: waveData.left,  left: 0,          top: 0, width: scaledZoneW, height: wh, right: false });
        segs.push({ data: waveData.right, left: scaledZoneW, top: 0, width: scaledZoneW, height: wh, right: true });
    } else if (isCenterOut) {
        segs.push({ data: waveData.left,  left: 0, top: 0,     width: viewW, height: halfH, right: false, centerOut: true });
        segs.push({ data: waveData.right, left: 0, top: halfH, width: viewW, height: halfH, right: true,  centerOut: true });
    } else if (isOverlapped) {
        segs.push({ data: waveData.left,  left: 0, top: 0, width: viewW, height: zoneH, right: false });
        segs.push({ data: waveData.right, left: 0, top: 0, width: viewW, height: zoneH, right: true });
    } else {
        segs.push({ data: waveData.left, left: 0, top: 0, width: viewW, height: zoneH, right: false });
        if (isStacked) segs.push({ data: waveData.right, left: 0, top: halfH, width: viewW, height: halfH, right: true });
    }
    return segs;
}
// --- Rendering Engine ---
function renderWaveformBase(gr, palette) {
    // Never draw waveform data that belongs to a previous track (belt-and-braces
    // guard so stale data can never be rendered, whatever path missed a clear).
    if (isWaveDataStale()) { waveData = null; waveDataPath = ""; waveDataHash = ""; }
    if (isBatchScanning) {
        drawPlaceholder(gr, "Generating Waveform...", window.GetColourDUI(0));
        return;
    }

    if (!waveData || ww <= 0 || wh <= 0) {
        if (isGenerating) {
            drawPlaceholder(gr, "Generating Waveform...", window.GetColourDUI(0));
        } else if (g_waveError) {
            // RunCmdAsync hands back FFmpeg's own stderr; showing it beats a bare
            // "Waveform unavailable" when the configured path is wrong.
            drawPlaceholder(gr, "Waveform failed: " + g_waveError, window.GetColourDUI(0) & 0x55ffffff);
        } else if (fb.IsPlaying) {
            drawPlaceholder(gr, "Waveform unavailable", window.GetColourDUI(0) & 0x55ffffff);
        }
        return;
    }

    // Two-layer base mode (7.9): each call paints the FULL viewport in ONE
    // palette; the per-frame progress boundary lives in paint_(). renderBase_()
    // fingerprints exactly this set of inputs to skip redundant redraws.
    const played = palette === 'played';
    const viewW = Math.max(1, Math.round(ww * horizZoom));
    const scrollX = getCurrentScrollX(horizZoom);
    const halfH = Math.floor(wh / 2);

    const showStereoFlag = showStereo && !mirrorMode; // Don't double-show in mirror mode
    const isStacked = showStereoFlag && stereoMode === 0;
    const isSideBySide = showStereoFlag && stereoMode === 1;
    const isOverlapped = showStereoFlag && stereoMode === 2;
    const isCenterOut = showStereoFlag && stereoMode === 3;
    const zoneH = isStacked ? halfH : wh;
    const scaledZoneW = Math.round((isSideBySide ? (ww / 2) : ww) * horizZoom);

    // Smooth / Outline interpolated polygon path
    if ((smoothInterpolated || outlineMode) && !barStyleEnabled) {
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        // progress:1 + played:false renders the full unplayed (_U) band;
        // progress:1 + played:true renders the full played (_P) band.
        // (renderPolygon splits at splitX = left + floor(width*progress); at
        // progress:1 that is the right edge, so each palette fills [left..right].)
        const baseProg = played ? 1 : 0;
        for (const seg of waveSegments(isSideBySide, isCenterOut, isOverlapped, isStacked, viewW, zoneH, scaledZoneW, halfH)) {
            renderPolygon(gr, { ...seg, scrollX, progress: baseProg, halfH, played });
        }
        return;
    }

    // Strict-pixel Bars / Points / dotted path
    gr.SetSmoothingMode(SmoothingMode.None);
    const dataLen = waveData.left.length;
    const step = barStyleEnabled ? Math.max(1, barWidth + barGap) : 1;

    for (let x = 0; x < viewW; x += step) {
        if (x < scrollX || x > scrollX + ww) continue;

        const localX = isSideBySide ? (x % scaledZoneW) : x;
        const dataIdx = Math.min(dataLen - 1, Math.floor((localX / scaledZoneW) * dataLen));
        const barW = barStyleEnabled ? barWidth : Math.min(viewW, x + step) - x; // no gaps

        const pCL = played ? colorPeakL_P : colorPeakL_U;
        const rCL = played ? colorRMSL_P : colorRMSL_U;
        const pCR = useStereoColors ? (played ? colorPeakR_P : colorPeakR_U) : pCL;
        const rCR = useStereoColors ? (played ? colorRMSR_P : colorRMSR_U) : rCL;

        const lPeak = (isSideBySide && x >= scaledZoneW) ? 0 : waveData.left[dataIdx] * verticalScale;
        const rPeak = (isSideBySide && x < scaledZoneW) ? 0 :
            (showStereo ? waveData.right[dataIdx] : waveData.left[dataIdx]) * verticalScale;

        // Left / mono channel
        if (!isSideBySide || x < scaledZoneW) {
            let lH, lY;
            if (mirrorMode && !showStereo) { lH = halfH * lPeak; lY = halfH - lH; }
            else if (isSideBySide) { lH = (x < scaledZoneW) ? wh * lPeak : 0; lY = (wh - lH) / 2; }
            else { lH = zoneH * lPeak; lY = halfWaveMode ? (zoneH - lH) : (zoneH - lH) / 2; }
            lH = Math.max(1, Math.round(lH));
            drawBar(gr, x, scrollX, lY, lH, barW, pCL, rCL);
        }

        // Right channel
        if ((showStereo || mirrorMode) && (!isSideBySide || x >= scaledZoneW)) {
            let rH, rY;
            if (isStacked) { rH = halfH * rPeak; rY = halfH + (halfWaveMode ? 0 : (halfH - rH) / 2); }
            else if (isSideBySide) { rH = (x >= scaledZoneW) ? wh * rPeak : 0; rY = (wh - rH) / 2; }
            else if (isCenterOut) { rH = halfH * rPeak; rY = halfH; }
            else if (isOverlapped) { rH = wh * rPeak; rY = halfWaveMode ? (wh - rH) : (wh - rH) / 2; }
            else { rH = halfH * lPeak; rY = halfH; } // Mono mirror
            rH = Math.max(1, Math.round(rH));
            drawBar(gr, x, scrollX, rY, rH, barW, pCR, rCR);
        }
    }

    gr.SetSmoothingMode(SmoothingMode.AntiAlias);
}
// --- Context Menu ---
/**
 * Fills the AirWaveform settings into the given popup menu. The host owns the 'Waveform'
 * submenu itself, so it can prepend the enable toggle and the band options (14.0).
 * @param {object} menu Popup menu to fill
 */
function appendItems_(menu) {
    const m = menu;
    const m_layout = window.CreatePopupMenu();
    const m_style = window.CreatePopupMenu();
    const m_batch = window.CreatePopupMenu();
    const m_colors = window.CreatePopupMenu();
    const m_presets = window.CreatePopupMenu();

    // Visual Presets
    m_presets.AppendMenuItem(MF_STRING, 40, "Classic Blue (Smooth Mono)");
    m_presets.AppendMenuItem(MF_STRING, 41, "Gold Rush (Smooth Mono)");
    m_presets.AppendMenuItem(MF_STRING, 42, "Cyberpunk Pink (Smooth Mono)");
    m_presets.AppendMenuItem(MF_STRING, 43, "Electric Pulse (Mono Bars)");
    m_presets.AppendMenuSeparator();
    m_presets.AppendMenuItem(MF_STRING, 50, "Vaporwave (Teal/Pink - Stereo)");
    m_presets.AppendMenuItem(MF_STRING, 51, "Fire & Ice (Blue/Red - Stereo)");
    m_presets.AppendMenuItem(MF_STRING, 52, "Emerald City (Green/Gold - Stereo)");
    m_presets.AppendMenuItem(MF_STRING, 53, "Synthwave Duel (Overlapped Stereo)");
    m_presets.AppendMenuItem(MF_STRING, 54, "Studio Stack (Stacked Bars)");
    m_presets.AppendMenuItem(MF_STRING, 55, "Techno Side-by-Side (Horizontal Bars)");
    m_presets.AppendMenuSeparator();
    m_presets.AppendMenuItem(MF_STRING, 57, "Setup: Studio Monitor (Stacked/Loudness)");
    m_presets.AppendMenuItem(MF_STRING, 58, "Setup: Analytical (Side-by-Side/Independent)");

    // Layout
    m_layout.AppendMenuItem(MF_STRING, 110, "Single Channel (Mono)");
    m_layout.AppendMenuItem(MF_STRING, 111, "Dual Channels (Stereo)");
    m_layout.CheckMenuRadioItem(110, 111, showStereo ? 111 : 110);
    m_layout.AppendMenuSeparator();

    const stereoEnabled = showStereo ? MF_STRING : MF_GRAYED;
    m_layout.AppendMenuItem(stereoEnabled, 100, "Split: Stacked (Top/Bottom)");
    m_layout.AppendMenuItem(stereoEnabled, 101, "Split: Side-by-Side (Horizontal)");
    m_layout.AppendMenuItem(stereoEnabled, 102, "Overlapped (Dual Color Mono)");
    m_layout.AppendMenuItem(stereoEnabled, 103, "Center-Out (Half-Wave)");
    m_layout.CheckMenuRadioItem(100, 103, showStereo ? (100 + stereoMode) : 100);
    m_layout.AppendMenuSeparator();
    m_layout.AppendMenuItem(MF_STRING, 2, "Mirror Mode (Horizontal Symmetry)");
    m_layout.CheckMenuItem(2, mirrorMode);
    m_layout.AppendMenuItem(MF_STRING, 21, "Half-Wave Mode");
    m_layout.CheckMenuItem(21, halfWaveMode);
    m_layout.AppendMenuSeparator();
    m_layout.AppendMenuItem(MF_STRING, 4, "Show Progress Overlay");
    m_layout.CheckMenuItem(4, showOverlay);
    m_layout.AppendMenuItem(MF_STRING, 24, "Show Progress Cursor");
    m_layout.CheckMenuItem(24, showCursor);

    const m_zoom = window.CreatePopupMenu();
    m_zoom.AppendMenuItem(MF_STRING, 70, "Horizontal Zoom (" + (horizZoom * 100).toFixed(0) + "%)...");
    m_zoom.AppendMenuItem(MF_STRING, 71, "Reset Horizontal Zoom");
    m_zoom.AppendMenuSeparator();
    m_zoom.AppendMenuItem(MF_STRING, 72, "Follow Playback Cursor on Zoom");
    m_zoom.CheckMenuItem(72, followCursor);
    m_zoom.AppendMenuSeparator();
    m_zoom.AppendMenuItem(MF_STRING, 22, "Vertical Scale (" + (verticalScale * 100).toFixed(0) + "%)...");
    m_zoom.AppendTo(m_layout, MF_STRING, "Zoom & Scale");
    m_layout.AppendTo(m, MF_STRING, "Layout Options");

    const m_scale = window.CreatePopupMenu();
    m_scale.AppendMenuItem(MF_STRING, 120, "Linear");
    m_scale.AppendMenuItem(MF_STRING, 121, "Square Root (Enhanced)");
    m_scale.AppendMenuItem(MF_STRING, 122, "Cubic Root");
    m_scale.AppendMenuItem(MF_STRING, 123, "Logarithmic (Highest dynamic range)");
    m_scale.CheckMenuRadioItem(120, 123, 120 + scaleMode);
    m_scale.AppendTo(m, MF_STRING, "Extraction Scale");

    m_style.AppendMenuItem(MF_STRING, 23, "Bar Style Mode");
    m_style.CheckMenuItem(23, barStyleEnabled);
    m_style.AppendMenuItem(barStyleEnabled ? MF_STRING : MF_GRAYED, 25, "Rounded Bar Caps");
    m_style.CheckMenuItem(25, barRoundedCaps);
    m_style.AppendMenuItem(barStyleEnabled ? MF_STRING : MF_GRAYED, 6, "Bar Width (" + barWidth + "px)...");
    m_style.AppendMenuItem(barStyleEnabled ? MF_STRING : MF_GRAYED, 7, "Bar Gap (" + barGap + "px)...");
    m_style.AppendMenuSeparator();
    m_style.AppendMenuItem(MF_STRING, 3, "Show RMS Layer");
    m_style.CheckMenuItem(3, showRMS);
    m_style.AppendMenuItem(showRMS ? MF_STRING : MF_GRAYED, 5, "RMS Height Ratio (" + (rmsHeightFactor * 100).toFixed(0) + "%)...");
    m_style.AppendMenuSeparator();
    m_style.AppendMenuItem(MF_STRING, 49, "Smooth Interpolated View");
    m_style.CheckMenuItem(49, smoothInterpolated);
    m_style.AppendMenuItem(MF_STRING, 56, "Outline Mode (Stroked)");
    m_style.CheckMenuItem(56, outlineMode);
    m_style.AppendMenuItem(showCursor ? MF_STRING : MF_GRAYED, 8, "Cursor Thickness (" + cursorThickness + "px)...");
    m_style.AppendMenuSeparator();
    m_style.AppendMenuItem(MF_STRING, 59, "Point Mode (Dots)");
    m_style.CheckMenuItem(59, pointMode);
    m_style.AppendTo(m, MF_STRING, "Style");
    m_colors.AppendMenuItem(MF_STRING, 66, "Sync Colors with Album Art");
    m_colors.CheckMenuItem(66, followAlbumArt);
    m_colors.AppendMenuSeparator();
    m_colors.AppendMenuItem(MF_STRING, 60, "Use Independent Channel Colors");
    m_colors.CheckMenuItem(60, useStereoColors);
    m_colors.AppendMenuSeparator();
    m_colors.AppendMenuItem(MF_STRING, 10, "Left Peak (Unplayed)...");
    m_colors.AppendMenuItem(MF_STRING, 11, "Left Peak (Played)...");
    m_colors.AppendMenuItem((showStereo && useStereoColors) ? MF_STRING : MF_GRAYED, 61, "Right Peak (Unplayed)...");
    m_colors.AppendMenuItem((showStereo && useStereoColors) ? MF_STRING : MF_GRAYED, 62, "Right Peak (Played)...");
    m_colors.AppendMenuSeparator();
    m_colors.AppendMenuItem(MF_STRING, 12, "Left RMS (Unplayed)...");
    m_colors.AppendMenuItem(MF_STRING, 13, "Left RMS (Played)...");
    m_colors.AppendMenuItem((showStereo && useStereoColors) ? MF_STRING : MF_GRAYED, 63, "Right RMS (Unplayed)...");
    m_colors.AppendMenuItem((showStereo && useStereoColors) ? MF_STRING : MF_GRAYED, 64, "Right RMS (Played)...");
    m_colors.AppendMenuSeparator();
    m_colors.AppendMenuItem(MF_STRING, 14, "Cursor Color...");
    m_colors.AppendMenuSeparator();
    m_colors.AppendMenuItem(MF_STRING, 15, "Grayscale Unplayed Colors");
    m_colors.CheckMenuItem(15, grayUnplayedEnabled());
    m_colors.AppendTo(m, MF_STRING, "Color Settings");

    m_presets.AppendTo(m, MF_STRING, "Visual Presets");
    m.AppendMenuSeparator();

    // System & Maintenance
    m_batch.AppendMenuItem(MF_STRING, 26, "Source: Now Playing");
    m_batch.AppendMenuItem(MF_STRING, 27, "Source: Follow Selection");
    m_batch.CheckMenuRadioItem(26, 27, 26 + sourceMode);
    m_batch.AppendMenuSeparator();
    m_batch.AppendMenuItem(MF_STRING, 30, "Batch Scan Selected Tracks");
    m_batch.AppendMenuItem(MF_STRING, 31, "Batch Scan Active Playlist");
    m_batch.AppendMenuItem(MF_STRING, 32, "Batch Scan Media Library");
    m_batch.AppendMenuItem(isBatchScanning ? MF_STRING : MF_GRAYED, 35, "Stop Current Batch Scan");
    m_batch.AppendMenuSeparator();
    m_batch.AppendMenuItem(currentMetadb ? MF_STRING : MF_GRAYED, 36, "Regenerate This Waveform");
    m_batch.AppendMenuItem(MF_STRING, 34, "Delete Entire Cache Folder");
    m_batch.AppendMenuSeparator();
    m_batch.AppendMenuItem(MF_STRING, 20, "System: Configure FFmpeg Path...");
    m_batch.AppendMenuItem(MF_STRING, 37, "System: Check FFmpeg...");
    m_batch.AppendTo(m, MF_STRING, "System");
}

/**
 * Handles one command id returned by the panel's TrackPopupMenu (12.4).
 * @param {number} ret Menu id
 * @returns {boolean} True when the id belonged to the AirWaveform menu
 */
function handleCommand_(ret) {
    // AirWaveform ids are 2-123; the panel menu's own ids start at 310, so a hit in
    // this range is unambiguous and anything else is left for the panel to dispatch.
    if (ret < 2 || ret > 123) return false;
    if (ret === 110 || ret === 111) {
        showStereo = (ret === 111);
        window.SetProperty("Display: Show Stereo", showStereo);
        waveData = null; waveDataHash = ""; generateWaveform(currentMetadb);
    } else if (ret >= 100 && ret <= 103) {
        stereoMode = ret - 100;
        if (stereoMode === 1 || stereoMode === 2 || stereoMode === 3) mirrorMode = false;
        window.SetProperty("Display: Stereo Mode", stereoMode);
        window.Repaint();
    } else if (ret === 2) { mirrorMode = !mirrorMode; window.SetProperty("Display: Mirror Mode", mirrorMode); window.Repaint(); }
    else if (ret === 26 || ret === 27) { sourceMode = ret - 26; window.SetProperty("Display: Source Mode", sourceMode); updateTarget(true); }
    else if (ret === 3) { showRMS = !showRMS; window.SetProperty("Display: Show RMS", showRMS); window.Repaint(); }
    else if (ret === 4) { showOverlay = !showOverlay; window.SetProperty("Display: Show Progress Overlay", showOverlay); window.Repaint(); }
    else if (ret === 21) { halfWaveMode = !halfWaveMode; window.SetProperty("Display: Half Wave Mode", halfWaveMode); window.Repaint(); }
    else if (ret === 23) { barStyleEnabled = !barStyleEnabled; window.SetProperty("Style: Bar Mode", barStyleEnabled); window.Repaint(); }
    else if (ret === 25) { barRoundedCaps = !barRoundedCaps; window.SetProperty("Style: Bar Rounded Caps", barRoundedCaps); window.Repaint(); }
    else if (ret === 24) { showCursor = !showCursor; window.SetProperty("Style: Show Cursor", showCursor); window.Repaint(); }
    else if (ret === 49) { smoothInterpolated = !smoothInterpolated; outlineMode = false; pointMode = false; window.SetProperty("Style: Smooth Interpolated", smoothInterpolated); window.Repaint(); }
    else if (ret === 56) { outlineMode = !outlineMode; smoothInterpolated = false; pointMode = false; window.SetProperty("Style: Outline Mode", outlineMode); window.Repaint(); }
    else if (ret === 59) { pointMode = !pointMode; smoothInterpolated = false; outlineMode = false; window.SetProperty("Style: Point Mode", pointMode); window.Repaint(); }
    else if (ret === 5) {
        const val = utils.InputBox(window.ID, "Enter RMS height factor (10-100):", "Display Settings", (rmsHeightFactor * 100).toFixed(0), false);
        if (val !== null) {
            rmsHeightFactor = Math.max(0.1, Math.min(1.0, (parseInt(val) || 65) / 100));
            window.SetProperty("Display: RMS Height Factor", rmsHeightFactor);
            window.Repaint();
        }
    }
    else if (ret === 22) {
        const val = utils.InputBox(window.ID, "Enter vertical scale percentage (10-400):", "Display Settings", (verticalScale * 100).toFixed(0), false);
        if (val !== null) {
            verticalScale = Math.max(0.1, Math.min(4.0, (parseInt(val) || 100) / 100));
            window.SetProperty("Display: Vertical Scale", verticalScale);
            window.Repaint();
        }
    }
    else if (ret === 6) {
        const val = utils.InputBox(window.ID, "Enter bar width (1-20):", "Style Settings", barWidth, false);
        if (val !== null) {
            barWidth = Math.max(1, Math.min(20, parseInt(val) || 2));
            window.SetProperty("Style: Bar Width", barWidth);
            window.Repaint();
        }
    }
    else if (ret === 7) {
        const val = utils.InputBox(window.ID, "Enter bar gap (0-10):", "Style Settings", barGap, false);
        if (val !== null) {
            barGap = Math.max(0, Math.min(10, parseInt(val) || 0));
            window.SetProperty("Style: Bar Gap", barGap);
            window.Repaint();
        }
    }
    else if (ret === 8) {
        const val = utils.InputBox(window.ID, "Enter cursor thickness (1-10):", "Style Settings", cursorThickness, false);
        if (val !== null) {
            cursorThickness = Math.max(1, Math.min(10, parseInt(val) || 1));
            window.SetProperty("Style: Cursor Thickness", cursorThickness);
            window.Repaint();
        }
    }
    else if (ret === 70) {
        const val = utils.InputBox(window.ID, "Enter horizontal zoom level (1.0 to 10.0):", "Display Settings", horizZoom.toFixed(1), false);
        if (val !== null) {
            horizZoom = Math.max(1.0, Math.min(10.0, parseFloat(val) || 1.0));
            window.SetProperty("Display: Horizontal Zoom", horizZoom);
            window.Repaint();
        }
    }
    else if (ret === 71) { horizZoom = 1.0; manualScrollX = -1; window.SetProperty("Display: Horizontal Zoom", horizZoom); window.Repaint(); }
    else if (ret === 72) { followCursor = !followCursor; window.SetProperty("Display: Follow Cursor on Zoom", followCursor); window.Repaint(); }
    else if (ret >= 120 && ret <= 123) {
        scaleMode = ret - 120;
        window.SetProperty("Display: Scale Mode", scaleMode);
        if (currentMetadb) {
            utils.RemovePath(getCachePath(currentMetadb));
            updateTarget(true);
        }
    }
else if (ret === 30) startBatchScan(plman.GetPlaylistSelectedItems(plman.ActivePlaylist));
    else if (ret === 31) startBatchScan(plman.GetPlaylistItems(plman.ActivePlaylist));
    else if (ret === 32) startBatchScan(fb.GetLibraryItems());
    else if (ret === 35) stopBatchScan();
    else if (ret === 36) {
        if (currentMetadb) {
            const path = getCachePath(currentMetadb);
            if (utils.IsFile(path)) utils.RemovePath(path);
            updateTarget(true);
        }
    }
    else if (ret === 40 || ret === 41 || ret === 42 || ret === 43 || ret === 50 || ret === 51 ||
             ret === 52 || ret === 53 || ret === 54 || ret === 55 || ret === 57 || ret === 58) applyColorPreset(ret);
    else if (ret === 34) purgeAllCache();
    else if (ret === 66) { followAlbumArt = !followAlbumArt; window.SetProperty("Color: Follow Album Art", followAlbumArt); if (followAlbumArt) { lastArtPath = ""; lastArtPathReset = true; updateArtColors(currentMetadb); } }
    else if (ret === 60) { useStereoColors = !useStereoColors; window.SetProperty("Color: Use Stereo Colors", useStereoColors); window.Repaint(); }
    // The picker default must be the PRISTINE color, not the live variable: while
    // grayscale-on-pause is active (or grayscale unplayed colors are on) the live
    // entries are already desaturated, and ColourPicker returns its default when the
    // dialog is canceled - so passing the live value would persist gray as the new
    // user color even on a plain cancel.
    else if (ret === 10) { setPaletteColor('colorPeakL_U', utils.ColourPicker(window.ID, g_origColors.colorPeakL_U)); window.SetProperty("Color: Peak L (Unplayed)", g_origColors.colorPeakL_U); window.Repaint(); }
    else if (ret === 11) { setPaletteColor('colorPeakL_P', utils.ColourPicker(window.ID, g_origColors.colorPeakL_P)); window.SetProperty("Color: Peak L (Played)", g_origColors.colorPeakL_P); window.Repaint(); }
    else if (ret === 61) { setPaletteColor('colorPeakR_U', utils.ColourPicker(window.ID, g_origColors.colorPeakR_U)); window.SetProperty("Color: Peak R (Unplayed)", g_origColors.colorPeakR_U); window.Repaint(); }
    else if (ret === 62) { setPaletteColor('colorPeakR_P', utils.ColourPicker(window.ID, g_origColors.colorPeakR_P)); window.SetProperty("Color: Peak R (Played)", g_origColors.colorPeakR_P); window.Repaint(); }
    else if (ret === 12) { setPaletteColor('colorRMSL_U', utils.ColourPicker(window.ID, g_origColors.colorRMSL_U)); window.SetProperty("Color: RMS L (Unplayed)", g_origColors.colorRMSL_U); window.Repaint(); }
    else if (ret === 13) { setPaletteColor('colorRMSL_P', utils.ColourPicker(window.ID, g_origColors.colorRMSL_P)); window.SetProperty("Color: RMS L (Played)", g_origColors.colorRMSL_P); window.Repaint(); }
    else if (ret === 63) { setPaletteColor('colorRMSR_U', utils.ColourPicker(window.ID, g_origColors.colorRMSR_U)); window.SetProperty("Color: RMS R (Unplayed)", g_origColors.colorRMSR_U); window.Repaint(); }
    else if (ret === 64) { setPaletteColor('colorRMSR_P', utils.ColourPicker(window.ID, g_origColors.colorRMSR_P)); window.SetProperty("Color: RMS R (Played)", g_origColors.colorRMSR_P); window.Repaint(); }
    else if (ret === 14) { setPaletteColor('colorCursor', utils.ColourPicker(window.ID, g_origColors.colorCursor)); window.SetProperty("Color: Cursor", g_origColors.colorCursor); window.Repaint(); }
    else if (ret === 15) {
        properties.waveform_gray_unplayed.toggle();
        refreshPalette_(); // forces rebuildPalette() on the next painted frame
        window.Repaint();
    }
    else if (ret === 20) {
        const newPath = utils.InputBox(window.ID, "Enter full path to ffmpeg.exe:", "Configuration", ffmpegPath, false);
        if (newPath !== null) {
            ffmpegPath = newPath;
            window.SetProperty("FFmpeg Path", ffmpegPath);
            waveData = null; waveDataHash = "";
            generateWaveform(currentMetadb);
        }
    }
    else if (ret === 37) {
        // Manual trigger for the same discovery the panel runs after a failed launch,
        // plus the install offer when ffmpeg is genuinely absent.
        AirWaveform.checkFfmpeg(true);
    }

    return true;
}
function applyColorPreset(id) {
    if (id === 57) { // Setup: Studio Monitor (Stacked)
        showStereo = true; stereoMode = 0; useStereoColors = true;
        smoothInterpolated = false; barStyleEnabled = true; barWidth = 1; barGap = 0;
        showRMS = true; mirrorMode = false;
        window.SetProperty("Display: Show Stereo", true);
        window.SetProperty("Display: Stereo Mode", 0);
        window.SetProperty("Color: Use Stereo Colors", true);
        window.SetProperty("Display: Mirror Mode", false);
        window.SetProperty("Style: Bar Mode", true);
        window.Repaint(); return;
    }
    if (id === 58) { // Setup: Analytical (Side-by-Side)
        showStereo = true; stereoMode = 1; useStereoColors = true;
        smoothInterpolated = true; barStyleEnabled = false; showRMS = true;
        window.SetProperty("Display: Show Stereo", true);
        window.SetProperty("Display: Stereo Mode", 1);
        window.SetProperty("Color: Use Stereo Colors", true);
        window.Repaint(); return;
    }

    const presetMap = {
        40: { pU: _RGB(120, 120, 120), pP: _RGB(120, 150, 255), rU: _RGB(80, 80, 80), rP: _RGB(80, 100, 200) },
        41: { pU: _RGB(80, 60, 0), pP: _RGB(255, 200, 50), rU: _RGB(60, 40, 0), rP: _RGB(220, 150, 30), smooth: true, mono: true },
        42: { pU: _RGB(80, 0, 120), pP: _RGB(255, 0, 200), rU: _RGB(40, 0, 80), rP: _RGB(200, 0, 150), smooth: true, mono: true },
        43: { pU: _RGB(20, 40, 80), pP: _RGB(0, 255, 255), rU: _RGB(10, 20, 40), rP: _RGB(0, 180, 180), bars: true, mono: true },
        50: { pU: _RGB(0, 50, 50), pP: _RGB(0, 220, 220), rU: _RGB(0, 30, 30), rP: _RGB(0, 180, 180), dual: true, pRU: _RGB(60, 0, 40), pRP: _RGB(255, 0, 150), rRU: _RGB(40, 0, 30), rRP: _RGB(200, 0, 120), sideBySide: true },
        51: { pU: _RGB(0, 40, 80), pP: _RGB(0, 150, 255), rU: _RGB(0, 20, 60), rP: _RGB(0, 100, 220), dual: true, pRU: _RGB(80, 20, 0), pRP: _RGB(255, 80, 0), rRU: _RGB(60, 10, 0), rRP: _RGB(220, 60, 0), sideBySide: true },
        52: { pU: _RGB(0, 60, 20), pP: _RGB(0, 255, 100), rU: _RGB(0, 40, 10), rP: _RGB(0, 200, 80), dual: true, pRU: _RGB(80, 60, 0), pRP: _RGB(255, 200, 0), rRU: _RGB(60, 40, 0), rRP: _RGB(220, 150, 0) },
        53: { pU: _RGB(20, 0, 60), pP: _RGB(255, 0, 255), rU: _RGB(10, 0, 30), rP: _RGB(180, 0, 180), dual: true, pRU: _RGB(0, 40, 60), pRP: _RGB(0, 255, 255), rRU: _RGB(0, 20, 30), rRP: _RGB(0, 180, 180), overlapped: true, smooth: true },
        54: { pU: _RGB(40, 40, 40), pP: _RGB(240, 240, 240), rU: _RGB(20, 20, 20), rP: _RGB(180, 180, 180), dual: true, pRU: _RGB(60, 30, 0), pRP: _RGB(255, 120, 0), rRU: _RGB(30, 15, 0), rRP: _RGB(200, 80, 0), stacked: true, bars: true },
        55: { pU: _RGB(0, 40, 20), pP: _RGB(0, 255, 120), rU: _RGB(0, 20, 10), rP: _RGB(0, 180, 100), dual: true, pRU: _RGB(40, 0, 60), pRP: _RGB(150, 100, 255), rRU: _RGB(20, 0, 30), rRP: _RGB(120, 80, 220), sideBySide: true, bars: true }
    };

    const p = presetMap[id];
    if (!p) return;

    if (p.mono) { showStereo = false; window.SetProperty("Display: Show Stereo", false); }
    else {
        showStereo = true;
        window.SetProperty("Display: Show Stereo", true);
        if (p.sideBySide) stereoMode = 1;
        else if (p.overlapped) stereoMode = 2;
        else if (p.stacked) stereoMode = 0;
        else stereoMode = 1; // default side-by-side for dual presets
        window.SetProperty("Display: Stereo Mode", stereoMode);
    }

    if (stereoMode === 1 || stereoMode === 2) {
        mirrorMode = false;
        window.SetProperty("Display: Mirror Mode", false);
    }

    if (p.smooth) {
        smoothInterpolated = true; barStyleEnabled = false; outlineMode = false; pointMode = false;
        window.SetProperty("Style: Smooth Interpolated", true);
        window.SetProperty("Style: Bar Mode", false);
        window.SetProperty("Style: Outline Mode", false);
        window.SetProperty("Style: Point Mode", false);
    } else if (p.bars) {
        barStyleEnabled = true; smoothInterpolated = false; outlineMode = false; pointMode = false;
        window.SetProperty("Style: Bar Mode", true);
        window.SetProperty("Style: Smooth Interpolated", false);
        window.SetProperty("Style: Outline Mode", false);
        window.SetProperty("Style: Point Mode", false);
    } else {
        smoothInterpolated = true; barStyleEnabled = false; outlineMode = false; pointMode = false;
        window.SetProperty("Style: Smooth Interpolated", true);
        window.SetProperty("Style: Bar Mode", false);
        window.SetProperty("Style: Outline Mode", false);
        window.SetProperty("Style: Point Mode", false);
    }

    showRMS = true; window.SetProperty("Display: Show RMS", true);
    halfWaveMode = false; window.SetProperty("Display: Half Wave Mode", false);

    setPaletteColor('colorPeakL_U', p.pU); setPaletteColor('colorPeakL_P', p.pP);
    setPaletteColor('colorRMSL_U', p.rU); setPaletteColor('colorRMSL_P', p.rP);
    if (p.dual) {
        useStereoColors = true;
        setPaletteColor('colorPeakR_U', p.pRU); setPaletteColor('colorPeakR_P', p.pRP);
        setPaletteColor('colorRMSR_U', p.rRU); setPaletteColor('colorRMSR_P', p.rRP);
    } else {
        useStereoColors = false;
        setPaletteColor('colorPeakR_U', p.pU); setPaletteColor('colorPeakR_P', p.pP);
        setPaletteColor('colorRMSR_U', p.rU); setPaletteColor('colorRMSR_P', p.rP);
    }
    window.SetProperty("Color: Use Stereo Colors", useStereoColors);
    window.SetProperty("Color: Peak L (Unplayed)", g_origColors.colorPeakL_U);
    window.SetProperty("Color: Peak L (Played)", g_origColors.colorPeakL_P);
    window.SetProperty("Color: Peak R (Unplayed)", g_origColors.colorPeakR_U);
    window.SetProperty("Color: Peak R (Played)", g_origColors.colorPeakR_P);
    window.SetProperty("Color: RMS L (Unplayed)", g_origColors.colorRMSL_U);
    window.SetProperty("Color: RMS L (Played)", g_origColors.colorRMSL_P);
    window.SetProperty("Color: RMS R (Unplayed)", g_origColors.colorRMSR_U);
    window.SetProperty("Color: RMS R (Played)", g_origColors.colorRMSR_P);
    window.Repaint();
}
// --- Mouse Interaction ---
// NOT dead code, despite the same names appearing at the end of the file. This block is
// inside the AirWaveform IIFE (`const AirWaveform = (() => {` .. `})();`), so these are
// MODULE-LOCAL overrides: onLeftDown_/onLeftUp_/onMouseMove_/onWheel_ below resolve to
// these, not to the panel-level handlers. They deliberately do only the waveform's drag
// and zoom bookkeeping, whereas the panel-level handlers also route buttons and regions.
// Renaming them (e.g. dragDown_, dragUp_, move_, wheel_) would make that unambiguous.
function on_mouse_lbtn_down(x, y) {
    if (fb.IsPlaying && fb.PlaybackLength > 0) {
        isDragging = true;
        dragPreviewProgress = -1;
        updateDragPreview(x);
    }
}

function on_mouse_lbtn_up(x, y) {
    if (isDragging) {
        updateDragPreview(x);
        if (dragPreviewProgress >= 0 && fb.PlaybackLength > 0) {
            fb.PlaybackTime = dragPreviewProgress * fb.PlaybackLength;
        }
        isDragging = false;
        dragPreviewProgress = -1;
        window.Repaint();
    }
}

function on_mouse_move(x, y) {
    if (isDragging) updateDragPreview(x);
    window.SetCursor(IDC_HAND);
}

function on_mouse_wheel(step, x, y, mask) { // x, y are coordinates relative to the panel
    const isCtrl = utils.IsKeyPressed(VK_CONTROL);
    const isShift = utils.IsKeyPressed(VK_SHIFT);
    const isAlt = utils.IsKeyPressed(VK_MENU);

    if (isCtrl) {
        const oldZoom = horizZoom;
        horizZoom = Math.max(1.0, Math.min(10.0, horizZoom + step * 0.25));
        if (oldZoom !== horizZoom) {
            const currentScrollX = getCurrentScrollX(oldZoom);
            const zoomFactor = horizZoom / oldZoom;
            manualScrollX = Math.max(0, Math.min(Math.round(ww * horizZoom) - ww, (currentScrollX + x) * zoomFactor - x));
            followCursor = false;
            window.SetProperty("Display: Follow Cursor on Zoom", false);
        }
        window.SetProperty("Display: Horizontal Zoom", horizZoom);
        window.Repaint();
    } else if (isShift) { // Horizontal scrolling while zoomed
        if (horizZoom > 1.0) {
            manualScrollX = Math.max(0, Math.min(Math.round(ww * horizZoom) - ww, manualScrollX + step * 50));
            followCursor = false;
            window.SetProperty("Display: Follow Cursor on Zoom", false);
            window.Repaint();
        }
    } else if (isAlt) { // Vertical zoom
        verticalScale = Math.max(0.1, Math.min(4.0, verticalScale + step * 0.2));
        window.SetProperty("Display: Vertical Scale", verticalScale);
        window.Repaint();
    }
}

function updateDragPreview(x) {
    if (ww > 0 && fb.PlaybackLength > 0) {
        const viewW = Math.round(ww * horizZoom);
        const scrollX = getCurrentScrollX(horizZoom);
        dragPreviewProgress = Math.max(0, Math.min(1, (x + scrollX) / viewW));
        window.Repaint();
    }
}

// ============================================================================
// Embedded integration - renders the waveform into a centered band using TWO
// persistent offscreen GDI buffers (local size = band size) that the host panel
// blits at the band's position. bufU holds the full unplayed waveform; bufP
// holds the full played waveform. paint_() blits bufU fully and bufP only over
// the played region (native source-rect blit), then draws the cursor/overlay/
// drag preview on the host graphics - so the static layers render once
// (fingerprinted by renderBase_()) instead of every frame (7.9 perf fix).
// ============================================================================
let region = { x: 0, y: 0, w: 0, h: 0 };
let bufU = null;      // unplayed waveform base layer (persisted, 7.9)
let bufP = null;      // played waveform base layer (persisted, 7.9)
// Layer dimensions kept in plain JS. A bitmap's own Width/Height are read exactly
// once per frame all over this module, and Direct2D forbids calling anything on a
// bitmap while its graphics object is live - so the numbers live here instead and the
// graphics are taken and released inside renderBase_() for the duration of the draw.
let bufW = 0;
let bufH = 0;
let g_baseFingerprint = ''; // static-input key; '' forces a re-render (7.9)
let g_baseRender = false;   // true while renderWaveformBase paints the layers
let enabled = false;

function ensureBuffers(force = false) {
    const rw = Math.max(1, Math.round(region.w));
    const rh = Math.max(1, Math.round(region.h));
    if (!force && bufU && bufW === rw && bufH === rh && bufP) return;
    // Create both layers before releasing the old pair: dropping a buffer mid-frame
    // made paint_() skip the band (blank waveform) during a WM_SIZE storm. The
    // previous pair stays as a fallback until the swap succeeds (6.8 fix).
    let nbU = null, nbP = null;
    if (rw > 0 && rh > 0) {
        try { nbU = gdi.CreateImage(rw, rh); } catch (e) { nbU = null; }
        try { nbP = gdi.CreateImage(rw, rh); } catch (e) { nbP = null; }
    }
    if (nbU && nbP) {
        // No JSplitter class exposes Dispose(); the only release protocol is ReleaseGraphics(),
        // and no graphics context is held here. Dropping the reference is what reclaims the surface.
        bufU = nbU; bufP = nbP; bufW = rw; bufH = rh;
    }
}

/**
 * Re-renders the static waveform layers (bufU unplayed + bufP played) ONLY when
 * the band's visual inputs changed (7.9). Between changes paint_() just blits the
 * existing buffers + draws the cursor/overlay/drag chrome on the host graphics,
 * so transparent-mode no longer recreates a GDI bitmap every frame (~33fps).
 * Every input on_paint reads is part of the key, so palette swaps, style
 * toggles, zoom/scroll, track changes and drags all force a redraw into a
 * pristine (fully transparent) surface - the 6.7/6.8 stale-pixel guarantee at
 * zero per-frame cost.
 * @param {boolean} transparent - band background is transparent
 * @param {number} bg - host background color ARGB (used to fill when !transparent)
 */
function renderBase_(transparent, bg) {
    if (!bufU || !bufP) { ensureBuffers(true); }
    if (!bufU || !bufP) return;
    const dataLen = waveData ? waveData.left.length : 0;
    const fp = [
        bufW, bufH, bg, transparent,
        Math.round(horizZoom * 1000), getCurrentScrollX(horizZoom),
        showStereo, stereoMode, mirrorMode, halfWaveMode,
        smoothInterpolated, outlineMode, barStyleEnabled, pointMode,
        barWidth, barGap, barRoundedCaps, showRMS, showOverlay, showCursor, cursorThickness,
        rmsHeightFactor, verticalScale, useStereoColors, sourceMode, followCursor, manualScrollX,
        waveData ? waveDataPath : '', dataLen,
        isGenerating, isBatchScanning,
        colorPeakL_U, colorPeakL_P, colorPeakR_U, colorPeakR_P,
        colorRMSL_U, colorRMSL_P, colorRMSR_U, colorRMSR_P, colorCursor,
        // g_waveError is read by the painter (drawPlaceholder shows it) but every write is
        // followed only by Repaint(), so without it here the band kept painting the previous
        // message: an error set after a failed generation was byte-identical to the fingerprint
        // and therefore skipped.
        g_waveError,
        // Use cached content hash instead of sampling array every frame (7.9+ perf)
        waveDataHash
    ].join('|');
    if (fp === g_baseFingerprint) return;
    if (transparent) {
        // GDI cannot clear a persistent bitmap to fully transparent (FillSolidRect
        // alpha 0 is a no-op under source-over), so a content change recreates
        // the layer pair to guarantee pristine alpha (6.7/6.8 guarantee).
        ensureBuffers(true);
        if (!bufU || !bufP) return;
    }
    // Recorded only once the buffers are known good: storing it before the recreations above
    // meant a failed ensureBuffers() left the fingerprint already matching, so every later
    // frame short-circuited and the band stayed stale until an unrelated resize.
    g_baseFingerprint = fp;
    // Each layer is drawn through a graphics object that exists only for the duration
    // of the draw: Direct2D locks the bitmap for as long as the graphics is open, and
    // anything reading the bitmap in that window is an error there.
    g_baseRender = true;
    try {
        const grU = bufU.GetGraphics();
        try {
            if (!transparent) grU.FillSolidRect(0, 0, bufW, bufH, bg);
            renderWaveformBase(grU, 'unplayed');
        } finally { bufU.ReleaseGraphics(grU); }
        const grP = bufP.GetGraphics();
        try {
            if (!transparent) grP.FillSolidRect(0, 0, bufW, bufH, bg);
            renderWaveformBase(grP, 'played');
        } finally { bufP.ReleaseGraphics(grP); }
    } catch (e) {
        // A failed layer draw must not leave the band permanently blank: drop the
        // fingerprint so the next frame retries from scratch.
        g_baseFingerprint = '';
    }
    g_baseRender = false;
}

// The createCacheFolder() call is not here. 8.9 moved it off module scope
// entirely: it now runs on first generateWaveform(), which is the only place
// that writes to CACHE_DIR, so the panel no longer pays a COM folder probe on
// every load for users who never generate a waveform. init_ stays because the
// module's public API maps init: init_.
function init_() { }

function setEnabled_(v) {
    v = !!v;
    // Idempotent: the host calls setEnabled() on every on_size (via
    // syncWaveform) and on pause/unpause. Re-applying the same state must not
    // churn the buffer, restart updateTarget()'s debounce or repaint from
    // inside the on_size call chain (forbidden by the JSplitter API).
    if (v === enabled) return;
    enabled = v;
    if (enabled) {
        ensureBuffers();        // (re)create both layer buffers at the band size
        g_baseFingerprint = ''; // -> renderBase_() redraws both layers next paint
        updateTarget();
    } else {
        // Temporary disable (e.g. paused during a panel resize): stop timers but
        // KEEP waveData / currentMetadb / the offscreen buffers, so resuming
        // playback repaints the band instantly instead of showing blank until
        // the waveform is regenerated. Full release happens in unload_().
        stopTimer();
        if (updateTimerTarget) { window.ClearTimeout(updateTimerTarget); updateTimerTarget = null; }
        isGenerating = false;
    }
    // Band-scoped repaint (7.9): setEnabled toggles playback state, which only
    // affects the waveform band - not blur bg / album art / text/buttons.
    if (region.w > 0 && region.h > 0) window.RepaintRect(region.x, region.y, region.w, region.h);
}

function onSize_(r) {
    if (r) { region.x = r.x; region.y = r.y; region.w = r.w; region.h = r.h; }
    ww = Math.max(1, Math.round(region.w));
    wh = Math.max(1, Math.round(region.h));
    ensureBuffers(); // recreates both layer buffers at the new band dimensions
    g_baseFingerprint = ''; // band resized -> re-render both layers on next paint
    // Warm the placeholder font here rather than letting the first paint create it.
    // getPlaceholderFont()'s own comment (and the D2D font ceiling) require that no font is
    // built from a paint callback; onSize_ runs once per resize, not once per frame.
    getPlaceholderFont();
}

function overRegion_(gx, gy) {
    return region.w > 0 && region.h > 0 &&
        gx >= region.x && gx <= region.x + region.w &&
        gy >= region.y && gy <= region.y + region.h;
}

/**
 * Paints the waveform band: static layers blitted from the persistent buffers, plus the
 * dynamic chrome drawn straight onto the host graphics.
 * @param {object} gr Host graphics for this frame
 * @param {number} bg Host background color (fills the layers when not transparent)
 * @param {boolean} transparent When true the layers are recreated on every content change
 *   so they start from a pristine alpha surface (GDI cannot clear a bitmap to fully
 *   transparent); when false they are filled with `bg` and reused.
 * @param {string} [layer] Which static layer(s) to blit: 'all' (default) draws both,
 *   'unplayed' only the unplayed layer and 'played' only the played layer. The host uses
 *   the split forms to sandwich the Spectrum Analyzer strip between the two layers (12.6).
 * @param {number} [alpha=255] Auto-hide fade opacity (13.6): applied to both layer
 *   blits, while drawOverlayAndCursor() scales the host-drawn chrome colors by the
 *   same factor. The offscreen buffers themselves never change during a fade.
 */
function paint_(gr, bg, transparent, layer = 'all', alpha = 255) {
    if (!enabled || !bufU || !bufP) return;
    // Pause/unpause transition: swap the draw palette to grayscale (or back)
    // before this frame is rendered, so the very first frame reflects it.
    const paused = fb.IsPaused;
    if (paused !== g_lastPaused) {
        g_lastPaused = paused;
        rebuildPalette();
        g_baseFingerprint = ''; // palette colors changed -> re-render both layers
    }
    renderBase_(transparent, bg);
    if (!bufU || !bufP) return;

    const drawUnplayed = layer !== 'played';
    const drawPlayed = layer !== 'unplayed';

    // Static layers (bufU unplayed, bufP played) are already composited by
    // renderBase_(). This frame only blits them and draws DYNAMIC chrome
    // (progress boundary, cursor, overlay, drag preview) on the host graphics -
    // so transparent-mode no longer recreates a GDI bitmap per frame (7.9 fix).
    // Buffers are pixel-aligned with the band; nearest-neighbor avoids
    // unnecessary bicubic upsampling (7→1) for identical-size blits.
    // Using direct DrawImage (not _drawImage) to preserve SetInterpolationMode(1);
    // _drawImage internally forces SetInterpolationMode(7).
    gr.SetInterpolationMode(1);
    if (drawUnplayed) {
        gr.DrawImage(bufU, region.x, region.y, bufW, bufH, 0, 0, bufW, bufH, 0, alpha);
    }
    const progress = (sourceMode === 0 && fb.IsPlaying && fb.PlaybackLength > 0)
        ? fb.PlaybackTime / fb.PlaybackLength : 0;
    const viewW = Math.max(1, Math.round(ww * horizZoom));
    let previewProgress = progress;
    if (isDragging && dragPreviewProgress >= 0) previewProgress = dragPreviewProgress;
    const px = Math.round(viewW * previewProgress);
    const scrollX = getCurrentScrollX(horizZoom);
    const playW = Math.max(0, Math.min(bufW, px - scrollX));
    if (drawPlayed && playW > 0) {
        gr.DrawImage(bufP, region.x, region.y, playW, bufH, 0, 0, playW, bufH, 0, alpha);
    }
    gr.SetInterpolationMode(7);
    // Dynamic chrome, offset to the band origin. These mirror renderWaveformBase's
    // layout (cheap arithmetic, not part of the base fingerprint key). Chrome tracks the
    // playhead, so it travels with the played pass - a split pass must not draw it twice.
    if (drawPlayed) {
        const showStereoFlag = showStereo && !mirrorMode;
        const isSideBySide = showStereoFlag && stereoMode === 1;
        const scaledZoneW = Math.round((isSideBySide ? (ww / 2) : ww) * horizZoom);
        if (showOverlay || showCursor || (isDragging && dragPreviewProgress >= 0)) {
            drawOverlayAndCursor(gr, isSideBySide, scrollX, previewProgress, px, scaledZoneW, wh, region.x, region.y, alpha);
        }
    }
}

function onLeftDown_(gx, gy) { if (!enabled || !overRegion_(gx, gy)) return false; on_mouse_lbtn_down(gx - region.x, gy - region.y); return true; }
function onLeftUp_(gx, gy) {
    if (!enabled) return false;
    if (isDragging) { on_mouse_lbtn_up(gx - region.x, gy - region.y); return true; }
    if (!overRegion_(gx, gy)) return false;
    on_mouse_lbtn_up(gx - region.x, gy - region.y);
    return true;
}
function onMouseMove_(gx, gy) {
    if (!enabled) return false;
    if (isDragging) { on_mouse_move(gx - region.x, gy - region.y); return true; }
    if (!overRegion_(gx, gy)) return false;
    on_mouse_move(gx - region.x, gy - region.y);
    return true;
}
function onWheel_(step, gx, gy) { if (!enabled || !overRegion_(gx, gy)) return false; on_mouse_wheel(step, gx - region.x, gy - region.y, 0); return true; }
// No `force` here. updateTarget(force) skips BOTH the cached fast path and the
// track-change zoom reset, so passing it would blank the band for a frame on every
// track and leave the zoom stuck. Reserve it for an explicit regeneration request.
function onNewTrack_(metadb) { updateTarget(); dragPreviewProgress = -1; return true; }

/** Forces the palette to be re-evaluated on the next painted frame (used by the host's "Grayscale When Paused" menu toggle). */
function refreshPalette_() { g_lastPaused = null; }

/**
 * Returns the track time (in seconds) under the pointer, or null when the
 * pointer is outside the band, the module is disabled, or there is no valid
 * track length. Accounts for horizontal zoom / scroll so the tooltip matches
 * the visible viewport rather than the full waveform.
 * @param {number} gx Global panel X coordinate
 * @param {number} gy Global panel Y coordinate
 * @returns {?number} Time in seconds, or null
 */
function timeAt_(gx, gy) {
    if (!enabled || !overRegion_(gx, gy) || !waveData) return null;
    const len = fb.PlaybackLength;
    if (!(len > 0) || !isFinite(len)) return null;
    const localX = gx - region.x;
    const viewW = Math.max(1, Math.round(ww * horizZoom));
    const px = Math.max(0, Math.min(viewW - 1, getCurrentScrollX(horizZoom) + localX));
    return (px / viewW) * len;
}
function onPlaybackTime_() {
    if (enabled && showCursor && fb.IsPlaying && !fb.IsPaused && region.w > 0 && region.h > 0) {
        // Band-scoped repaint (7.9): the cursor moved, only the waveform band
        // needs refreshing - not the whole panel (blur bg + art + text/buttons).
        window.RepaintRect(region.x, region.y, region.w, region.h);
    }
    return true;
}
function onStop_() {
    stopTimer();
    if (updateTimerTarget) { window.ClearTimeout(updateTimerTarget); updateTimerTarget = null; }
    // Clear state but keep enabled flag - let setEnabled manage that
    waveData = null;
    waveDataHash = "";
    waveDataPath = '';
    currentMetadb = null;
    isGenerating = false;
    dragPreviewProgress = -1;
    window.Repaint();
    return true;
}
function isDragging_() { return enabled && isDragging; }
/**
 * Re-arms waveform generation after a pause -> play transition (9.8).
 *
 * A track that started while paused used to consume its single debounced generation slot
 * and produce nothing; resuming did not re-arm it because setEnabled() was already true and
 * early-returned. The band then read "Waveform unavailable" until a full Stop/Play cycle.
 * Every condition is a bail-out, so the common resume path (data already present) is free.
 */
function onResume_() {
    if (!enabled || !fb.IsPlaying) return;
    if (waveData || isGenerating || updateTimerTarget) return;
    if (!currentMetadb || currentMetadb.Path.startsWith('http')) return;
    scheduleGeneration(0);
    if (sourceMode === 0) startTimer(); else stopTimer();
}
function unload_() {
    stopTimer();
    cancelWaveJobs();
    // Forgetting the probe / install tasks makes a late completion a no-op. The
    // PowerShell or winget process itself cannot be canceled - RunCmdAsync has no
    // such API - so an install started before a reload keeps running to its end.
    g_toolTasks.clear();
    g_installDetail = '';
    g_mismatchPath = '';
    g_ffmpegChecked = false;
    installPrompted = false;
    if (updateTimerTarget) { window.ClearTimeout(updateTimerTarget); updateTimerTarget = null; }
    waveData = null;
    waveDataHash = "";
    // The layer graphics are taken and released inside renderBase_(), so nothing is
    // locked here - dropping the references is what reclaims the surfaces.
    bufU = null; bufP = null; bufW = 0; bufH = 0;
    placeholderFont_ = null;
}

// Public API consumed by the host Fluent Control Panel.
return {
    init: init_,
    setEnabled: setEnabled_,
    onSize: onSize_,
    paint: paint_,
    onLeftDown: onLeftDown_,
    onLeftUp: onLeftUp_,
    onMouseMove: onMouseMove_,
    onWheel: onWheel_,
    appendItems: appendItems_,
    handleCommand: handleCommand_,
    onNewTrack: onNewTrack_,
    onPlaybackTime: onPlaybackTime_,
    onStop: onStop_,
    isDragging: isDragging_,
    timeAt: timeAt_,
    refreshPalette: refreshPalette_,
    onResume: onResume_,
    onVisibilityChanged: onVisibilityChanged_,
    onRunCmdDone: onRunCmdDone_,
    checkFfmpeg: checkFfmpeg_,
    unload: unload_
};
})();

// === SPECTRUM ANALYZER (Worker-based FFT, integrated from spectrum-lite.js) ===
// SmoothingMode is defined as a const inside the AirWaveform IIFE and thus not
// visible at module scope, so it is re-declared here for the spectrum renderer.
const SmoothingMode = { Default: 0, None: 3, AntiAlias: 4 };

// ============================================================================
// SPECTRUM ANALYZER (Worker-based FFT, integrated from spectrum-lite.js)
// ============================================================================

const SPECTRUM_FFT_SIZE = 4096;
const SPECTRUM_MIN_FREQ = 30;
const SPECTRUM_MAX_FREQ = 16000;
const SPECTRUM_BAR_WIDTH = 4;
const SPECTRUM_BAR_GAP = 1;
const SPECTRUM_EDGE_MARGIN = 5;
const SPECTRUM_TARGET_FPS = 60;
const SPECTRUM_FRAME_TIME = 1000 / SPECTRUM_TARGET_FPS;

// Stacked bar style: SEGMENT_HEIGHT blocks separated by SEGMENT_GAP.
const SPECTRUM_SEG_HEIGHT = 6;
const SPECTRUM_SEG_GAP = 2;
const SPECTRUM_SEG_PITCH = SPECTRUM_SEG_HEIGHT + SPECTRUM_SEG_GAP;

// Waveform mode constants
const SPECTRUM_WAVE_SMOOTHING = 0.45;
const SPECTRUM_WAVE_EXPONENT = 0.9;
const SPECTRUM_WAVE_LINE_WIDTH = 1.5;
const SPECTRUM_WAVE_GLOW_ALPHA = 0.18;

// LUT for Math.pow(x, SPECTRUM_WAVE_EXPONENT) to avoid per-frame Math.pow calls
const SPECTRUM_EXPONENT_LUT = new Float32Array(256);
for (let i = 0; i < 256; ++i) SPECTRUM_EXPONENT_LUT[i] = Math.pow(i / 255, SPECTRUM_WAVE_EXPONENT);

// Spectrum rendering state
let g_spectrumWorker = null;
let g_spectrumWorkerFailed = false;
let g_spectrumFrame = null;
let g_spectrumFrameReturn = null;
let g_spectrumAwaitingAck = false;
let g_spectrumBands = 0;
let g_spectrumPlaying = false;
let g_spectrumSmoothLevels = null;
let g_spectrumRenderStyle = { outline: false, stacked: false, centered: false, wave: false, peaks: false };

// Pre-allocated arrays for spectrum wave drawing (resized as needed)
let g_spectrumWaveXs = null;
let g_spectrumWaveYs = null;
let g_spectrumWaveYsMirror = null; // mirrored curve for grow-from-center (12.5)

// Pre-created brushes (never created in on_paint)
let g_spectrumBarBrush = null;
let g_spectrumWaveGlow = null;
let g_spectrumPeakBrush = null;
let g_spectrumBarColor = 0;
let g_spectrumPeakColor = 0;
let g_spectrumZone = null;

/**
 * Spectrum Analyzer Worker: audio capture via fb.GetAudioChunkTo, FFT, log-band
 * mapping, level smoothing, peak fall, and decayed-state detection so a stopped
 * panel parks without animation.
 *
 * Vendored from spectrum-lite.js and adapted for the Fluent Control Panel: accent
 * color extraction moved to the panel thread, so the Worker only owns audio analysis.
 */
const SPECTRUM_WORKER_SOURCE = String.raw`
'use strict';

const FRAME_TIME = ${SPECTRUM_FRAME_TIME};
const FFT_SIZE = ${SPECTRUM_FFT_SIZE};
const createSpectrumEngine = ${createSpectrumEngine.toString()};

let bands = 1;
const engine = createSpectrumEngine(${SPECTRUM_FFT_SIZE}, ${SPECTRUM_MIN_FREQ}, ${SPECTRUM_MAX_FREQ}, bands);

let playing = false;
let waiting = false;
let errored = false;
let timerId = 0;
let lastStart = 0;
let spare = null;

const msg = { frame: null };

function schedule() {
    if (timerId || waiting) return;
    const delay = Math.max(0, FRAME_TIME - (performance.now() - lastStart));
    timerId = setTimeout(tick, delay);
}

function tick() {
    timerId = 0;
    if (waiting) return;

    const now = performance.now();
    const elapsed = lastStart ? now - lastStart : FRAME_TIME;
    const dt = Math.min(0.2, Math.max(0.001, elapsed / 1000));
    lastStart = now;

    let frame = spare;
    spare = null;
    if (!frame || frame.length !== bands * 2) frame = new Float32Array(bands * 2);

    try {
        if (!playing && engine.isDecayed()) {
            spare = frame;
            return;
        }
        engine.render(frame, dt, playing);
        msg.frame = frame;
        postMessage(msg, [frame.buffer]);
        msg.frame = null;
        waiting = true;
        errored = false;
    } catch (error) {
        spare = frame;
        if (!errored) {
            errored = true;
            console.log(String(error));
        }
        schedule();
    }
}

onmessage = function (event) {
    const message = event.data;

    if (message.type === 'bands') {
        bands = message.count;
        engine.configure(bands);
        schedule();
        return;
    }

    if (message.type === 'state') {
        playing = message.playing;
        schedule();
        return;
    }

    waiting = false;
    spare = message.frame || null;
    schedule();
};
`;

/**
 * Spectrum engine: FFT computation, log-band mapping, dynamics (attack/release),
 * peak fall physics, and decayed-state detection.
 * Serialized into the Worker source, so it must reference nothing outside its own parameters.
 */
function createSpectrumEngine(fftSize, minFrequency, maxFrequency, initialBandCount) {
    const half = fftSize >> 1;
    let bandCount = Math.max(1, initialBandCount | 0);
    const CHUNK_SECONDS = 0.06;
    const CHUNK_OFFSET = -0.03;
    // Sized for 0.06 s at 768 kHz across 8 channels: GetAudioChunkTo throws rather than truncates
    // when the destination is too small.
    const PCM_CAPACITY = 524288;
    const DYNAMIC_RANGE_DB = 72;
    const ATTACK_SECONDS = 0.018;
    const RELEASE_SECONDS = 0.095;
    const PEAK_FALL_GRAVITY = 3.0;
    const PEAK_HOLD_SECONDS = 0.1;
    const SILENCE_FLOOR = 1e-3;
    const CEILING = 0.98;

    const real = new Float32Array(fftSize);
    const imag = new Float32Array(fftSize);
    const magnitudes = new Float32Array(half + 1);
    const reverse = new Int32Array(fftSize);
    const pcm = new Float32Array(PCM_CAPACITY);
    const info = { SampleCount: 0, ChannelCount: 0, SampleRate: 0, ChannelConfig: 0 };

    let binLow = new Float32Array(bandCount);
    let binHigh = new Float32Array(bandCount);
    let targets = new Float32Array(bandCount);
    let levels = new Float32Array(bandCount);
    let peaks = new Float32Array(bandCount);
    let peakVelocity = new Float32Array(bandCount);
    let peakHold = new Float32Array(bandCount);

    let windowCoefficients = null;
    let windowLength = 0;
    let configuredRate = 0;

    // Bit-reversal permutation, derived once instead of per frame.
    for (let i = 1, j = 0; i < fftSize; ++i) {
        let bit = fftSize >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        reverse[i] = j;
    }

    function ensureWindow(length) {
        if (length === windowLength) return;
        windowLength = length;
        windowCoefficients = new Float32Array(length);

        if (length === 1) {
            windowCoefficients[0] = 1;
            return;
        }

        const scale = 2 * Math.PI / (length - 1);
        for (let i = 0; i < length; ++i) {
            windowCoefficients[i] = 0.5 - 0.5 * Math.cos(scale * i);
        }
    }

    function fft() {
        for (let i = 1; i < fftSize; ++i) {
            const j = reverse[i];
            if (i < j) {
                let temp = real[i]; real[i] = real[j]; real[j] = temp;
                temp = imag[i]; imag[i] = imag[j]; imag[j] = temp;
            }
        }

        for (let length = 2; length <= fftSize; length <<= 1) {
            const wLenCos = Math.cos(-2 * Math.PI / length);
            const wLenSin = Math.sin(-2 * Math.PI / length);
            const halfLength = length >> 1;

            for (let i = 0; i < fftSize; i += length) {
                let wCos = 1;
                let wSin = 0;

                for (let k = 0; k < halfLength; ++k) {
                    const even = i + k;
                    const odd = even + halfLength;
                    const oddReal = real[odd] * wCos - imag[odd] * wSin;
                    const oddImag = real[odd] * wSin + imag[odd] * wCos;
                    const evenReal = real[even];
                    const evenImag = imag[even];

                    real[even] = evenReal + oddReal;
                    imag[even] = evenImag + oddImag;
                    real[odd] = evenReal - oddReal;
                    imag[odd] = evenImag - oddImag;

                    const nextCos = wCos * wLenCos - wSin * wLenSin;
                    wSin = wCos * wLenSin + wSin * wLenCos;
                    wCos = nextCos;
                }
            }
        }
    }

    // --- Public API ---

    function configure(count) {
        const next = Math.max(1, count | 0);
        if (next === bandCount) return;
        bandCount = next;
        binLow = new Float32Array(bandCount);
        binHigh = new Float32Array(bandCount);
        targets = new Float32Array(bandCount);
        levels = new Float32Array(bandCount);
        peaks = new Float32Array(bandCount);
        peakVelocity = new Float32Array(bandCount);
        peakHold = new Float32Array(bandCount);
        configuredRate = 0; // the bin ranges depend on the band count
    }

    function configureBands(rate) {
        if (rate === configuredRate) return;
        configuredRate = rate;

        const nyquist = rate * 0.5;
        const low = Math.min(minFrequency, nyquist * 0.5);
        const high = Math.max(low + 1, Math.min(maxFrequency, nyquist * 0.96));
        const ratio = high / low;
        const scale = fftSize / rate;

        for (let band = 0; band < bandCount; ++band) {
            binLow[band] = low * Math.pow(ratio, band / bandCount) * scale;
            binHigh[band] = low * Math.pow(ratio, (band + 1) / bandCount) * scale;
        }
    }

    function updateDynamics(dt) {
        const attack = 1 - Math.exp(-dt / ATTACK_SECONDS);
        const release = 1 - Math.exp(-dt / RELEASE_SECONDS);

        for (let i = 0; i < bandCount; ++i) {
            const target = targets[i];
            let level = levels[i] + (target - levels[i]) * (target >= levels[i] ? attack : release);
            if (!(level >= 0)) level = 0;
            levels[i] = level;

            let peak = peaks[i];
            if (level >= peak) {
                peak = level;
                peakVelocity[i] = 0;
                peakHold[i] = PEAK_HOLD_SECONDS;
            } else {
                const hold = Math.max(0, peakHold[i] - dt);
                peakHold[i] = hold;
                if (hold <= 0) {
                    const velocity = peakVelocity[i] + PEAK_FALL_GRAVITY * dt;
                    peak -= velocity * dt;
                    peakVelocity[i] = velocity;
                    if (peak <= level) {
                        peak = level;
                        peakVelocity[i] = 0;
                    }
                }
            }
            peaks[i] = Math.max(level, Math.min(CEILING, peak));

            // Exact zero keeps an idle panel from grinding on Float32 denormals.
            if (levels[i] < SILENCE_FLOOR) {
                levels[i] = 0;
                if (peaks[i] < SILENCE_FLOOR) {
                    peaks[i] = 0;
                    peakVelocity[i] = 0;
                    peakHold[i] = 0;
                }
            }
        }
    }

    function analyze(sampleCount, channels, rate, available, dt) {
        if (!sampleCount || !channels || !rate || available < sampleCount * channels) {
            targets.fill(0);
            updateDynamics(dt);
            return;
        }

        configureBands(rate);

        const used = Math.min(sampleCount, fftSize);
        const first = sampleCount - used;
        ensureWindow(fftSize);

        for (let i = 0; i < used; ++i) {
            const at = (first + i) * channels;
            let mono = 0;
            for (let channel = 0; channel < channels; ++channel) mono += pcm[at + channel];
            real[i] = (mono / channels) * windowCoefficients[i];
        }
        real.fill(0, used);
        imag.fill(0);

        fft();

        const coherentGain = used > 1 ? 4 / used : 1;
        for (let bin = 0; bin <= half; ++bin) {
            const re = real[bin];
            const im = imag[bin];
            magnitudes[bin] = Math.hypot(re, im) * coherentGain;
        }

        for (let band = 0; band < bandCount; ++band) {
            const low = binLow[band];
            const high = binHigh[band];
            let magnitude;

            if (high - low < 1) {
                const position = Math.min(half, Math.max(1, Math.sqrt(low * high)));
                const bin = position | 0;
                const next = Math.min(half, bin + 1);
                magnitude = magnitudes[bin] + (magnitudes[next] - magnitudes[bin]) * (position - bin);
            } else {
                const from = Math.max(1, low | 0);
                const to = Math.min(half + 1, Math.max(from + 1, Math.ceil(high)));
                let energy = 0;
                for (let bin = from; bin < to; ++bin) {
                    const value = magnitudes[bin];
                    energy += value * value;
                }
                magnitude = Math.sqrt(energy / (to - from));
            }

            const db = 20 * Math.log10(Math.max(1e-12, magnitude));
            let level = (db + DYNAMIC_RANGE_DB) / DYNAMIC_RANGE_DB;
            if (!(level >= 0)) level = 0;
            targets[band] = Math.min(CEILING, level);
        }

        updateDynamics(dt);
    }

    function render(frame, dt, playing) {
        let sampleCount = 0;
        let channels = 0;
        let rate = 0;
        let available = 0;

        if (playing) {
            available = fb.GetAudioChunkTo(pcm, CHUNK_SECONDS, CHUNK_OFFSET, info);
            sampleCount = info.SampleCount;
            channels = info.ChannelCount;
            rate = info.SampleRate;
        }

        analyze(sampleCount, channels, rate, available, dt);

        for (let i = 0; i < bandCount; ++i) {
            frame[i * 2] = levels[i];
            frame[i * 2 + 1] = peaks[i];
        }
    }

    function isDecayed() {
        for (let i = 0; i < bandCount; ++i) {
            if (levels[i] !== 0 || peaks[i] !== 0) return false;
        }
        return true;
    }

    return { configure: configure, render: render, isDecayed: isDecayed };
}

// --- Spectrum Worker management ---

function startSpectrumWorker() {
    if (g_spectrumWorkerFailed || typeof Worker === 'undefined') {
        g_spectrumWorkerFailed = true;
        console.log('[Fluent] Spectrum Worker unavailable: real-time analysis disabled.');
        return;
    }

    try {
        const worker = new Worker(SPECTRUM_WORKER_SOURCE, 'spectrum-analyzer');
        worker.onmessage = (event) => acceptSpectrumFrame(event.data.frame);
        worker.onerror = (event) => {
            if (g_spectrumWorker) {
                console.log('[Fluent] Spectrum Worker error: ' + event.message);
                g_spectrumWorkerFailed = true;
                g_spectrumWorker = null;
            }
        };
        g_spectrumWorker = worker;
        g_spectrumPlaying = fb.IsPlaying && !fb.IsPaused && window.IsVisible;
        worker.postMessage({ type: 'bands', count: spectrumBandCountFor(layoutZones.spectrum ? layoutZones.spectrum.w : 0) });
    } catch (e) {
        g_spectrumWorkerFailed = true;
        console.log('[Fluent] Spectrum Worker creation failed: ' + e.message);
        g_spectrumWorker = null;
    }
}

function postSpectrumState() {
    if (g_spectrumWorker && !g_spectrumWorkerFailed) {
        g_spectrumWorker.postMessage({ type: 'state', playing: g_spectrumPlaying });
    }
}

function setSpectrumPlaying(playing) {
    playing = !!playing && window.IsVisible;
    if (playing === g_spectrumPlaying) return;
    g_spectrumPlaying = playing;
    postSpectrumState();
}

function acceptSpectrumFrame(frame) {
    if (!(frame instanceof Float32Array)) return;

    // Throttle: skip frames identical to what's on screen, but still acknowledge so Worker keeps producing.
    let same = g_spectrumFrame && frame.length === g_spectrumFrame.length;
    if (same) {
        for (let i = 0, len = frame.length; i < len; ++i) {
            if (g_spectrumFrame[i] !== frame[i]) { same = false; break; }
        }
    }

    if (same) {
        g_spectrumFrameReturn = frame;
        g_spectrumAwaitingAck = true;
        window.Repaint();
        return;
    }

    // Return the previous frame to the pool if not yet acknowledged
    if (g_spectrumAwaitingAck && g_spectrumFrameReturn && g_spectrumWorker) {
        g_spectrumWorker.postMessage({ type: 'next', frame: g_spectrumFrameReturn }, [g_spectrumFrameReturn.buffer]);
        g_spectrumFrameReturn = null;
        g_spectrumAwaitingAck = false;
    }

    if (g_spectrumFrame && frame.length !== g_spectrumFrame.length) {
        g_spectrumSmoothLevels = null;
    }
    g_spectrumFrame = frame;
    g_spectrumAwaitingAck = true;
    window.Repaint();
}

// --- Spectrum constants & helpers ---

const SPECTRUM_FIXED_DEFAULT = _RGB(95, 176, 232);
const SPECTRUM_COL_PEAK = _RGB(232, 237, 242); // white-ish peak marker // matches spectrum-lite.js COL_PEAK

/**
 * Number of bars that fit the zone at the fixed integer pitch. Dividing the width by the
 * pitch (rather than (width + GAP)) keeps count * pitch inside the zone, so bars keep their
 * full width and span the panel instead of leaving a large unused tail (12.9).
 * @param {number} width Zone width in pixels
 * @returns {number} Band count, at least 1
 */
function spectrumBandCountFor(width) {
    return Math.max(1, Math.floor(width / (SPECTRUM_BAR_WIDTH + SPECTRUM_BAR_GAP)));
}

/**
 * Rebuilds spectrum brushes. Called from on_size / accent changes, never from on_paint.
 * Uses panel accent system: getAccentColor() returns the current art-derived accent,
 * or the Fixed Color when color mode is 'fixed' - the user's custom pick, or the theme
 * highlight until one is set (getSpectrumFixedColor, 15.3). In 'text' mode the bar uses
 * the panel text color (custom text color or the adaptive art-background text color).
 */
function rebuildSpectrumBrushes() {
    const mode = properties.spectrum_color.value;
    const col = mode === 'art'
        ? (getAccentColor() || getSpectrumFixedColor())
        : mode === 'text'
            ? getEffectiveColorsCached().useTextColor
            : getSpectrumFixedColor();

    g_spectrumBarColor = col;
    g_spectrumBarBrush = gdi.Brush(BrushType.Solid, col);
    const glowAlpha = Math.round(0xFF * SPECTRUM_WAVE_GLOW_ALPHA);
    g_spectrumWaveGlow = gdi.Brush(BrushType.Solid, ((glowAlpha << 24) | (col & 0x00FFFFFF)) >>> 0);
    const peakCol = SPECTRUM_COL_PEAK;
    if (!g_spectrumPeakBrush || g_spectrumPeakColor !== peakCol) {
        g_spectrumPeakBrush = gdi.Brush(BrushType.Solid, peakCol);
        g_spectrumPeakColor = peakCol;
    }
    window.Repaint();
}

function updateSpectrumRenderStyle() {
    Object.assign(g_spectrumRenderStyle, {
        outline: properties.spectrum_style.value === 'outline',
        stacked: properties.spectrum_style.value === 'stacked',
        centered: properties.spectrum_growth.value === 'center',
        wave: properties.spectrum_mode.value.startsWith('wave'),
        peaks: properties.spectrum_peaks.value === 'on',
    });
}

/**
 * Draws one spectrum bar honoring the outline and stacked settings.
 */
function drawSpectrumBar(gr, x, y, w, h) {
    if (g_spectrumRenderStyle.outline) {
        gr.DrawRect(x, y, w, h, 1, g_spectrumBarBrush);
        return;
    }

    if (g_spectrumRenderStyle.stacked) {
        const fullBlocks = Math.floor(h / SPECTRUM_SEG_PITCH);
        for (let block = 0; block < fullBlocks; ++block) {
            const blockBottom = y + h - block * SPECTRUM_SEG_PITCH;
            gr.FillSolidRect(x, blockBottom - SPECTRUM_SEG_HEIGHT, w, SPECTRUM_SEG_HEIGHT, g_spectrumBarBrush);
        }
        const remainder = h - fullBlocks * SPECTRUM_SEG_PITCH;
        if (remainder > 0) {
            gr.FillSolidRect(x, y, w, remainder, g_spectrumBarBrush);
        }
        return;
    }

    gr.FillSolidRect(x, y, w, h, g_spectrumBarBrush);
}

/**
 * Draws the spectrum as bars honoring the outline/stacked/centered settings.
 */
function drawSpectrumBars(gr, top, bottom, usable) {
    if (!g_spectrumFrame || g_spectrumFrame.length === 0) return;

    const count = g_spectrumFrame.length >> 1;
    const slot = g_spectrumZone.w / count;
    const barWidth = Math.min(SPECTRUM_BAR_WIDTH, Math.max(1, Math.floor(slot) - SPECTRUM_BAR_GAP));
    const mid = (top + bottom) * 0.5;
    const centered = g_spectrumRenderStyle.centered;
    const showPeaks = g_spectrumRenderStyle.peaks;

    // A constant INTEGER pitch is what makes the gap uniform. slot = w / count is almost never
    // a whole number, so accumulating it and flooring the running X truncates unevenly: the
    // rounding deficit grows until it swallows a pixel and one gap swells to 2px - visibly
    // mid-panel, around bar 63/64 (12.9). Math.round(i * slot) does not help; only a fixed
    // pitch gives every gap the same width.
    const pitch = barWidth + SPECTRUM_BAR_GAP;
    let bx = g_spectrumZone.x;
    for (let i = 0; i < count; ++i) {
        const height = g_spectrumFrame[i * 2] * usable;
        if (height > 0) {
            drawSpectrumBar(gr, bx, centered ? mid - height * 0.5 : bottom - height, barWidth, height);
        }
        if (showPeaks) {
            const peakHeight = g_spectrumFrame[i * 2 + 1] * usable;
            if (peakHeight >= 1) {
                if (centered) {
                    gr.FillSolidRect(bx, mid - peakHeight * 0.5, barWidth, 1, g_spectrumPeakBrush);
                    if (peakHeight >= 2) gr.FillSolidRect(bx, mid + peakHeight * 0.5 - 1, barWidth, 1, g_spectrumPeakBrush);
                } else {
                    gr.FillSolidRect(bx, bottom - peakHeight, barWidth, 1, g_spectrumPeakBrush);
                }
            }
        }
        bx += pitch;
    }
}

/**
 * Draws a spectrum waveform with smooth anti-aliased edges using SetSmoothingMode.
 * Supports filled area or just outline.
 */
function drawSpectrumWave(gr, top, bottom, usable) {
    if (!g_spectrumFrame || g_spectrumFrame.length === 0) return;

    const count = g_spectrumFrame.length >> 1;
    const n = count;

    if (n < 2 || g_spectrumZone.w === 0) return;

    // Same fixed integer pitch the bars use, so both modes line up on the zone (12.9).
    const pitch = Math.min(SPECTRUM_BAR_WIDTH, Math.max(1, Math.floor(g_spectrumZone.w / count) - SPECTRUM_BAR_GAP)) + SPECTRUM_BAR_GAP;

    // Temporal smoothing: exponential moving average of the level channels.
    if (!g_spectrumSmoothLevels || g_spectrumSmoothLevels.length !== n) {
        g_spectrumSmoothLevels = new Float32Array(n);
        g_spectrumSmoothLevels.fill(0);
    }
    const frame = g_spectrumFrame;
    for (let i = 0; i < n; ++i) {
        g_spectrumSmoothLevels[i] += (frame[i * 2] - g_spectrumSmoothLevels[i]) * SPECTRUM_WAVE_SMOOTHING;
    }

    // Build the smoothed curve: one point per band, centered on each bar (keep as float).
    if (!g_spectrumWaveXs || g_spectrumWaveXs.length !== n) {
        g_spectrumWaveXs = new Float32Array(n);
        g_spectrumWaveYs = new Float32Array(n);
        g_spectrumWaveYsMirror = new Float32Array(n);
    }
    const xs = g_spectrumWaveXs;
    const ys = g_spectrumWaveYs;
    const ym = g_spectrumWaveYsMirror;
    const centered = g_spectrumRenderStyle.centered;
    const mid = (top + bottom) * 0.5;
    const halfSlotBar = (pitch - SPECTRUM_BAR_WIDTH) * 0.5 + SPECTRUM_BAR_WIDTH * 0.5;
    for (let i = 0; i < n; ++i) {
        xs[i] = g_spectrumZone.x + i * pitch + halfSlotBar;
        const idx = Math.min(255, Math.floor(g_spectrumSmoothLevels[i] * 255));
        if (centered) {
            // Symmetric band: half the level above and below the zone center (12.5).
            const half = usable * SPECTRUM_EXPONENT_LUT[idx] * 0.5;
            ys[i] = mid - half;
            ym[i] = mid + half;
        } else {
            ys[i] = bottom - usable * SPECTRUM_EXPONENT_LUT[idx];
        }
    }

    gr.SetSmoothingMode(SmoothingMode.AntiAlias);

    // Build glowPoints once for both outline and glow (top curve, reversed order).
    const glowPoints = new Array(2 * n);
    for (let i = n - 1, j = 0; i >= 0; --i, j += 2) {
        glowPoints[j] = xs[i];
        glowPoints[j + 1] = ys[i];
    }
    // Mirrored (lower) curve for the centered band, same point order.
    const mirrorPoints = new Array(2 * n);
    for (let i = n - 1, j = 0; i >= 0; --i, j += 2) {
        mirrorPoints[j] = xs[i];
        mirrorPoints[j + 1] = ym[i];
    }

    if (properties.spectrum_mode.value === 'wave') {
        if (centered) {
            // Filled symmetric band: top curve left-to-right, mirrored curve right-to-left.
            const poly = new Array(4 * n); // n top-curve points + n mirrored points, 2 values each
            let pi = 0;
            for (let i = 0; i < n; ++i) { poly[pi++] = xs[i]; poly[pi++] = ys[i]; }
            for (let i = n - 1; i >= 0; --i) { poly[pi++] = xs[i]; poly[pi++] = ym[i]; }
            gr.FillPolygon(g_spectrumBarBrush, 1, poly);
        } else {
            // Filled area: polygon from curve down to bottom edge.
            const poly = new Array(10 + 2 * n);
            let pi = 0;
            poly[pi++] = xs[0]; poly[pi++] = ys[0];
            poly[pi++] = xs[0]; poly[pi++] = bottom;
            poly[pi++] = g_spectrumZone.x + g_spectrumZone.w; poly[pi++] = bottom;
            poly[pi++] = g_spectrumZone.x + g_spectrumZone.w; poly[pi++] = ys[n - 1];
            poly[pi++] = xs[n - 1]; poly[pi++] = ys[n - 1];
            for (let i = n - 1; i >= 0; --i) {
                poly[pi++] = xs[i];
                poly[pi++] = ys[i];
            }
            gr.FillPolygon(g_spectrumBarBrush, 1, poly);
        }
    } else {
        // Outline only: the curve stroke, plus its mirror while centered.
        gr.DrawLines(g_spectrumBarBrush, SPECTRUM_WAVE_LINE_WIDTH, glowPoints);
        if (centered) gr.DrawLines(g_spectrumBarBrush, SPECTRUM_WAVE_LINE_WIDTH, mirrorPoints);
    }

    // Soft under-glow: same curve points, wider translucent stroke.
    gr.DrawLines(g_spectrumWaveGlow, SPECTRUM_WAVE_LINE_WIDTH * 2, glowPoints);
    if (centered) gr.DrawLines(g_spectrumWaveGlow, SPECTRUM_WAVE_LINE_WIDTH * 2, mirrorPoints);

    gr.SetSmoothingMode(SmoothingMode.Default);
}

function drawSpectrum(gr, zone) {
    if (!g_spectrumFrame) return;

    // Both bounds are relative to the zone, THEN offset into panel coordinates. Mixing
    // the two (an absolute top compared against a relative zone.h) pushed bottom past
    // the zone for a bottom-anchored spectrum, so grow-from-center was centered below
    // the zone and bars clipped at the panel edge (12.4).
    // The strip is always bottom-anchored (12.7), so the baseline sits ON the panel edge:
    // only the top keeps the margin, otherwise grow-from-bottom starts one margin short.
    const relTop = Math.min(SPECTRUM_EDGE_MARGIN, Math.max(0, zone.h - 1));
    const relBottom = zone.h;
    const top = zone.y + relTop;
    const bottom = zone.y + relBottom;
    const usable = relBottom - relTop;

    if (g_spectrumRenderStyle.wave) {
        drawSpectrumWave(gr, top, bottom, usable);
    } else {
        drawSpectrumBars(gr, top, bottom, usable);
    }

    // Tint (12.8): translucent fill drawn LAST so it lands on top of the bars / wave instead
    // of underneath them, and spanning the WHOLE panel rather than just this zone - the option
    // lives in the Spectrum menu, so it tints the analyzer but covers the full panel height.
    // Same dark-in-dark-mode / light-in-light-mode rule as the panel's background overlays.
    // Clamped here as well as on save.
    const tintAlpha = Math.max(MIN_OVERLAY_OPACITY, Math.min(MAX_OVERLAY_OPACITY, properties.spectrum_overlay_opacity.value | 0));
    if (tintAlpha > 0) {
        gr.FillSolidRect(0, 0, panel.w, panel.h, window.IsDark ? _RGBA(0, 0, 0, tintAlpha) : _RGBA(255, 255, 255, tintAlpha));
    }
}

/**
 * Syncs the spectrum Worker with the current panel width. Called from on_size().
 * Band count changes only when the zone width changes, so the Worker is reconfigured
 * only on actual layout changes, not on every resize tick.
 */
function syncSpectrum() {
    if (!g_spectrumZone || !g_spectrumZone.w) return;
    const bandCount = spectrumBandCountFor(g_spectrumZone.w);
    if (bandCount === g_spectrumBands) return;
    g_spectrumBands = bandCount;
    if (g_spectrumWorker && !g_spectrumWorkerFailed) {
        try {
            g_spectrumWorker.postMessage({ type: 'bands', count: bandCount });
        } catch (e) { /* Worker may have died */ }
    }
}

/**
 * Terminates the spectrum Worker and releases all resources. Called from on_script_unload()
 * and when the spectrum is disabled via the context menu.
 */
function cleanupSpectrum() {
    if (g_spectrumWorker) {
        try {
            g_spectrumWorker.terminate();
        } catch (e) { /* best effort */ }
        g_spectrumWorker = null;
    }
    g_spectrumFrame = null;
    g_spectrumFrameReturn = null;
    g_spectrumAwaitingAck = false;
    g_spectrumBands = 0;
    g_spectrumSmoothLevels = null;
    g_spectrumWaveXs = null;
    g_spectrumWaveYs = null;
    g_spectrumWaveYsMirror = null;
    g_spectrumBarBrush = null;
    g_spectrumWaveGlow = null;
    g_spectrumPeakBrush = null;
    g_spectrumPeakColor = 0;
}

/**
 * JSplitter callback for utils.RunCmdAsync completions.
 *
 * This MUST live at host scope. JSplitter resolves panel callbacks by global name,
 * so a declaration inside the AirWaveform IIFE is invisible to it and the result
 * never arrives - which is why waveform generation appeared to do nothing. It
 * forwards straight into the module, which ignores task ids it does not own.
 * @param {number} task_id Id returned by utils.RunCmdAsync
 * @param {boolean} success True only when the process exited with code 0
 * @param {number} exit_code Process exit code, or 0xFFFFFFFF on timeout
 * @param {string} stdout Captured standard output
 * @param {string} stderr Captured standard error
 */
function on_run_cmd_async_done(task_id, success, exit_code, stdout, stderr) {
    AirWaveform.onRunCmdDone(task_id, success, exit_code, stdout, stderr);
}

// ============================================================================
// HOST WINDOW CHROME (fb.Window)
// ============================================================================
// MainMenuHidden / StatusBarHidden are per-panel requests: the most recent assignment from any
// live panel wins, and unloading this panel drops its request so the previous live panel's value
// becomes effective again. Therefore on_script_unload() writes nothing here - it would take the
// request slot away from whichever other panel legitimately holds it. Instead the stored
// preference is re-applied on load.
// Both properties only work under Default UI. Under Columns UI they read back false and ignore
// writes (JSplitter 4.4.7+), so the getter is read directly and a refused write is detected by
// reading the value back. Once the main menu is hidden, this panel's own right-click menu is the
// recovery path (src/scripts/panels/fb-window-tester.js remains a manual harness).

/** True while the Default User Interface is active. Columns UI is UIInstanceType 0. */
function isDefaultUI() {
    return window.InstanceType === 1;
}

/**
 * Reads one fb.Window visibility flag. Returns the EFFECTIVE global value, which may have been set
 * by another live panel - that is what the menu checkmark has to reflect. Under Columns UI the
 * property reads back false.
 * @param {'MainMenuHidden'|'StatusBarHidden'} fb_name
 * @returns {boolean}
 */
function readWindowFlag(fb_name) {
    return fb.Window[fb_name] === true;
}

/**
 * Writes one fb.Window visibility flag. A write under Columns UI is ignored by the host, which is
 * detected by reading the value back.
 * @param {'MainMenuHidden'|'StatusBarHidden'} fb_name
 * @param {boolean} value
 * @returns {boolean} True when the host accepted the value.
 */
function writeWindowFlag(fb_name, value) {
    try {
        fb.Window[fb_name] = value;
        return readWindowFlag(fb_name) === value;
    } catch (e) {
        return false;
    }
}

/**
 * Flips one toggle: updates the stored preference, pushes it to fb.Window, and reverts the stored
 * value when the host refused so the menu and the property store never disagree with the window.
 *
 * The new value is derived from the EFFECTIVE flag the menu checkmark displayed, not from the stored
 * preference. Those differ whenever another live panel owns the request slot: with this panel stored
 * false and another panel holding the slot true, the item renders CHECKED, so "toggle" has to mean
 * "go back to false". Deriving from the stored value instead made the first click a silent no-op that
 * also rewrote the stored preference.
 *
 * @param {'hide_main_menu'|'hide_status_bar'} prop_key
 */
function toggleWindowFlag(prop_key) {
    const fb_name = prop_key === 'hide_main_menu' ? 'MainMenuHidden' : 'StatusBarHidden';
    const current = readWindowFlag(fb_name);
    const next = !current;
    properties[prop_key].enabled = next;
    if (writeWindowFlag(fb_name, next)) return;
    properties[prop_key].enabled = current;
    if (!isDefaultUI()) {
        fb.ShowPopupMessage('Hiding the main menu and status bar is only supported in Default UI.', 'Fluent Control Panel');
    } else {
        fb.ShowPopupMessage('foobar2000 refused the window layout change. '
            + 'Another plugin may be controlling the main window.', 'Fluent Control Panel');
    }
}

/**
 * Re-applies the stored preferences to fb.Window. Called once from the startup block: the
 * request is per panel, so a reload drops it and the preference has to be pushed again.
 *
 * Only a request this panel actually owns is asserted. Writing `false` is itself an assignment
 * under the per-panel model, so pushing the stored value unconditionally would STEAL the request
 * slot from whichever live panel (or plugin) legitimately holds it, silently re-showing a menu the
 * user had hidden elsewhere. Withholding the write leaves the current holder untouched; the next
 * right-click still shows the real effective state, because the checkmark reads the live getter.
 *
 * Failures are silent here - there is no user gesture to report against.
 */
function applyWindowChrome() {
    if (properties.hide_main_menu.enabled) writeWindowFlag('MainMenuHidden', true);
    if (properties.hide_status_bar.enabled) writeWindowFlag('StatusBarHidden', true);
}

// Layout zones cache - computed in on_size() and used in on_paint() and mouse handlers
let layoutZones = {};

function getButtonSize() {
    return _scale(properties.button_size.value);
}

let g_lastWaveformSync = { x: -1, y: -1, w: -1, h: -1, show: null, playing: null, paused: null };

/**
 * Synchronizes the embedded Air Waveform module with the current panel state:
 * refreshes its render region (a centered horizontal band) and toggles it on or
 * off according to the "Enable Waveform" toggle.
 * Change-detected: on_size() fires on every resize tick, but the module is only
 * touched when the band geometry or the playback state actually changed, so a
 * WM_SIZE storm can no longer churn the offscreen buffer or restart the
 * waveform's generation debounce.
 */
function syncWaveform() {
    const show = properties.waveform_show.enabled;
    const reg = (show && layoutZones.waveform)
        ? layoutZones.waveform
        : { x: getMargin(), y: getMargin() + 4, w: Math.max(8, ww - getMargin() * 2), h: 0 };
    const playing = fb.IsPlaying;
    const paused = fb.IsPaused;
    const s = g_lastWaveformSync;
    if (s.show === show && s.playing === playing && s.paused === paused &&
        s.x === reg.x && s.y === reg.y && s.w === reg.w && s.h === reg.h) return;
    g_lastWaveformSync = { x: reg.x, y: reg.y, w: reg.w, h: reg.h, show, playing, paused };
    AirWaveform.onSize(reg);
    // Only enable waveform if it's supposed to be shown AND playback is active.
    // Paused counts as active: the track, its waveform and cursor position stay
    // valid, so the band must remain visible while paused (only Stop hides it).
    const shouldEnable = show && playing;
    AirWaveform.setEnabled(shouldEnable);
}

function getMargin() {
    return properties.panel_margin.value;
}

/**
 * Album-art rectangle in panel pixels, or null when the art is hidden. The art zone,
 * the info block, the next-track label and the control-bar container all read this, so
 * every zone that starts right of the art shares one definition of where the art ends.
 * @returns {{x: number, y: number, w: number, h: number}|null}
 */
function getArtRect() {
    if (!properties.art.enabled) return null;
    const artSize = getArtSize();
    if (artSize <= 0) return null;
    const m = getMargin();
    const padding = Math.min(properties.art_padding.value, Math.floor(artSize / 2));
    const padded = artSize - padding * 2;
    return {
        x: m + padding,
        y: m + Math.round(((wh - m * 2) - padded) / 2),
        w: padded,
        h: padded
    };
}

/**
 * Left edge of the strip that starts right of the album art - the anchor the info block
 * and the next-track label already use.
 * @returns {number} X in panel pixels
 */
function getContentLeft() {
    const m = getMargin();
    const art = getArtRect();
    return art ? art.x + art.w + m : m;
}

/**
 * Parent container of the control bar: the strip right of the album art, or the full
 * margin-inset band when the bar is set to center across the whole panel. In ART mode the
 * container is art-aware on purpose, so the row re-centers when the art is toggled - the
 * same rule the next-track label beside it follows. In PANEL mode the art is ignored and the
 * row (and the rating stars / playback time attached to it) center like the seekbar.
 * @returns {{x: number, y: number, w: number, h: number}} Rectangle in panel pixels
 */
function getControlBarContainer() {
    const m = getMargin();
    if (properties.control_bar_align.value === CONTROL_BAR_ALIGN_PANEL) {
        return { x: m, y: m, w: Math.max(0, ww - m * 2), h: Math.max(0, wh - m * 2) };
    }
    const left = getContentLeft();
    return { x: left, y: m, w: Math.max(0, ww - left - m), h: Math.max(0, wh - m * 2) };
}

/**
 * Width of the control row: the visible core buttons only. Every other member of the
 * bar - rating stars, before-Love time, volume - hangs off the row and is placed
 * relative to it, so none of them can push the row off its center.
 * @returns {number} Width in pixels
 */
function getControlBarGroupWidth() {
    const btnSize = getButtonSize();
    let w = 0;
    for (let i = 0; i < CONTROL_BAR_KEYS.length; i++) {
        if (properties[CONTROL_BAR_KEYS[i].prop].enabled) w += btnSize;
    }
    return w;
}

/**
 * Left edge of the control row centered inside getControlBarContainer().
 * @param {number} [groupW] Pre-computed row width, when the caller already has it
 * @returns {number} X in panel pixels
 */
function getControlBarX(groupW) {
    const c = getControlBarContainer();
    const w = typeof groupW === 'number' ? groupW : getControlBarGroupWidth();
    return c.x + Math.max(0, Math.round((c.w - w) / 2));
}

function getSeekbarHeight() {
    return Math.max(MIN_SEEKBAR_HEIGHT, Math.min(MAX_SEEKBAR_HEIGHT, properties.seekbar_height.value));
}

function getProgressBarHeight() {
    return Math.max(MIN_PROGRESSBAR_HEIGHT, Math.min(MAX_PROGRESSBAR_HEIGHT, properties.progressbar_height.value));
}

/** True while the classic (non-waveform) seekbar is the active main surface. */
function isClassicSeekbarMode() {
    return properties.sbar.enabled && !properties.waveform_show.enabled;
}

/**
 * True while the flat edge progress bar is shown. It is independent of the seekbar and
 * waveform toggles: the classic seekbar, the waveform and the edge bar can each be on or
 * off on their own.
 * @returns {boolean}
 */
function isProgressBarEnabled() {
    return properties.progressbar.enabled;
}

/**
 * Fill color for a seekbar surface: the accent while it is hovered or dragged,
 * the configured seekbar color otherwise. Shared by the classic seekbar and the edge
 * progress bar so both react identically.
 * @param {number} textColor Panel text color
 * @param {number} textColorHl Highlight text color
 * @param {boolean} hover True while the surface is hovered or dragged
 * @returns {number}
 */
function getSeekbarFillColor(textColor, textColorHl, hover) {
    const fill = getConfiguredSeekbarColor(textColor);
    // Accent and Theme Highlight are explicit user picks: the fill keeps the configured
    // color on hover too - no switch to the hover source, no luminance lift, and no
    // contrast remap (the blur backdrop's mid-gray approximation otherwise swaps
    // mid-tone fills for the text color). Text mode keeps the hover switch to the
    // highlight as its hover feedback.
    if (properties.seekbar_color_mode.value !== SB_COLOR_TEXT) return fill;
    if (hover) {
        // The hover color comes from the user-selected source (15.0): theme highlight by
        // default, album-art accent when Colors > Hover & Accent Color opts in - the same
        // color the toolbar and playback-time hover use. Without an art accent the
        // resolved color keeps the 9.5 luminance lift. Only an accent-colored panel
        // background can swallow the hover color, so that is the one case that falls back.
        const hoverFill = hasArtAccent()
            ? getHoverColor()
            : ensureAccentLuminance(getHoverColor()) || textColor;
        return ensureContrast(hoverFill, g_seekbar_backdrop, SEEKBAR_FILL_MIN_CONTRAST,
            textColor, textColorHl);
    }
    return ensureContrast(fill, g_seekbar_backdrop, SEEKBAR_FILL_MIN_CONTRAST,
        textColor, textColorHl);
}

/**
 * Reusable Direct2D stroke styles for the rounded track fills. Both are created once on
 * first use and reused for the life of the script: stroke styles are host resources and must
 * never be created from a paint callback. `startCap` is always Round, so a fill's left end
 * carries the track's own semicircular cap; only the leading end differs.
 * @param {boolean} roundLead True for a rounded leading end, false for a flat cut
 * @returns {?object} D2DStrokeStyle, or null when the host cannot provide one
 */
let g_stroke_flat = null;
let g_stroke_round = null;
function getCapsuleStroke(roundLead) {
    const cached = roundLead ? g_stroke_round : g_stroke_flat;
    if (cached) return cached;
    try {
        const stroke = d2d.StrokeStyle({
            startCap: CAP_STYLE_ROUND,
            endCap: roundLead ? CAP_STYLE_ROUND : CAP_STYLE_FLAT,
            lineJoin: LINE_JOIN_ROUND
        });
        if (roundLead) g_stroke_round = stroke; else g_stroke_flat = stroke;
        return stroke;
    } catch (e) {
        // JSplitter older than 4.2.1 has no d2d.StrokeStyle. Returning null lets the caller
        // fall back to a plain rectangle instead of failing the whole paint frame.
        return null;
    }
}

/**
 * Draws a track fill as a round-capped line of the track's own height - geometrically the
 * exact capsule a progress bar wants - in a single call, with no cap/middle junction and no
 * geometry derived from the animated width. The start cap sits half a track height before the
 * first endpoint, so a segment from `x + h / 2` to `x + fillW` spans exactly [x, x + fillW].
 *
 * The leading end is a flat cut while the track is filling and becomes a round cap once the
 * remaining gap is within half a track height, so a complete fill is the track itself and the
 * knob stays centered on the real playback position throughout. A fill narrower than one cap
 * would reverse the segment, so that range is drawn by clipping the track's own capsule.
 * @param {object} gr Graphics context
 * @param {number} x Track left edge
 * @param {number} y Track top edge
 * @param {number} trackW Full track width
 * @param {number} h Track height, also the stroke width
 * @param {number} fillW Animated fill width, clamped to [0, trackW]
 * @param {*} paint ARGB color or D2DBrush
 */
function drawCapsuleFill(gr, x, y, trackW, h, fillW, paint) {
    if (!isFinite(trackW) || !isFinite(h) || trackW <= 0 || h <= 0) return;
    const w = (!isFinite(fillW) || fillW <= 0) ? 0 : Math.min(Math.round(fillW), trackW);
    if (w <= 0) return;
    const stroke = getCapsuleStroke(true);
    const cy = y + h / 2;
    const x1 = x + h / 2;
    const x2 = x + trackW - h / 2;
    if (!stroke || x2 < x1) {
        // No stroke style available (pre-4.2.1 host), or a track narrower than its own height,
        // which cannot carry round caps. Both degrade to a plain rectangle.
        gr.FillSolidRect(x, y, w, h, paint);
        return;
    }
    if (w >= trackW) {
        gr.DrawLine(x1, cy, x2, cy, h, paint, stroke);
        return;
    }
    if (w < h) {
        gr.PushClip(x, y, w, h);
        gr.DrawLine(x1, cy, x2, cy, h, paint, stroke);
        gr.PopClip();
        return;
    }
    if ((trackW - w) <= h / 2) {
        gr.DrawLine(x1, cy, x + w - h / 2, cy, h, paint, stroke);
        return;
    }
    gr.DrawLine(x1, cy, x + w, cy, h, paint, getCapsuleStroke(false));
}

let g_track_gradient_brush = null;
let g_track_gradient_key = '';
/**
 * Left-to-right gradient brush pinned to the whole track, so the played color at a given x
 * does not shift as playback advances. Direct2D brush geometry lives in world coordinates,
 * which is why the track's x and width are part of the cache key.
 * @param {number} colorStart ARGB color at the track's left edge
 * @param {number} colorEnd ARGB color at the track's right edge
 * @param {number} x Track left edge
 * @param {number} y Track vertical center
 * @param {number} w Track width
 * @returns {?object} D2DBrush, or null when the host cannot provide one
 */
function getTrackGradientBrush(colorStart, colorEnd, x, y, w) {
    const key = colorStart + '|' + colorEnd + '|' + x + '|' + w;
    if (g_track_gradient_brush && g_track_gradient_key === key) return g_track_gradient_brush;
    g_track_gradient_brush = null;
    g_track_gradient_key = key;
    try {
        g_track_gradient_brush = d2d.Brush(BRUSH_TYPE_LINEAR_GRADIENT, [x, y], [x + w, y],
            [0, colorStart, 1, colorEnd], BRUSH_WRAP_CLAMP);
    } catch (e) {
        g_track_gradient_brush = null;
    }
    return g_track_gradient_brush;
}

function getBlurRadius() {
    return Math.max(MIN_BLUR_RADIUS, Math.min(MAX_BLUR_RADIUS, properties.blur_intensity.value));
}

function getArtSize() {
    const pct = Math.max(MIN_ART_PCT, Math.min(MAX_ART_PCT, properties.art_size_pct.value));
    return Math.round(panel.h * pct / 100);
}

let ww = 0;
let wh = 0;

let vol_alpha = 0;
let vol_y_offset = 5;
let vol_fade_timer = null;
let vol_hide_timeout = null;
let seekbar_hover = false;
let seekbar_hover_pos = 0;
// Hover state for the flat bar. Since 15.0 it also has a preview highlight, so the
// hovered x is kept like the classic seekbar's seekbar_hover_pos.
let progressbar_hover = false;
let progressbar_hover_pos = 0;
// Auto-hide fade (13.6): per-surface opacity for the elements governed by the two
// auto-hide options, plus the targets the fade loop steers toward. Both are pinned to
// 255 while the owning option is off, so the paint-side color scaling is a pass-through.
let g_hide_alpha = { seekbar: 255, waveform: 255, progressbar: 255, rating: 255 };
let g_hide_target = { seekbar: 255, waveform: 255, progressbar: 255, rating: 255 };
let g_hide_fade_timer = null;
let g_hide_delay_timer = null;

/**
 * Repaints a seekbar surface plus a margin wide enough to contain the hover-revealed knob
 * and its border ring, which extends _scale(2) past knobSize on every side.
 *
 * The rect is clamped to the panel: the edge progress bar pads past the panel boundary,
 * and a negative origin leaves the repaint region undefined.
 * @param {{x: number, y: number, w: number, h: number}} zone Surface rectangle
 * @param {number} pad Padding in pixels
 */
function _repaintSeekbarRect(zone, pad) {
    if (!zone) return;
    const x = Math.max(0, zone.x - pad);
    const y = Math.max(0, zone.y - pad);
    const w = Math.max(0, Math.min(ww - x, zone.w + pad * 2));
    const h = Math.max(0, Math.min(wh - y, zone.h + pad * 2));
    window.RepaintRect(x, y, w, h);
}

function _repaintSeekbarHoverRect() {
    _repaintSeekbarRect(layoutZones.seekbar, _scale(8));
}

function _repaintProgressBarRect() {
    _repaintSeekbarRect(layoutZones.progressbar, _scale(8));
}

let nextTrackInfo = "No next track.";

let colors = {
    red : _RGB(255, 0, 0),
    love : _RGB(255, 0, 0),
    seekbar_background : _RGBA(128, 128, 128, 128),
    rating_bg : _RGBA(128, 128, 128, 224)
};

let tfo = {
    artist: fb.TitleFormat('%artist%'),
    title: fb.TitleFormat('%title%'),
    playback_time : fb.TitleFormat('%playback_time%  '),
    length : fb.TitleFormat('  %length%'),
    track_number: fb.TitleFormat('$num(%tracknumber%,2)'),
    album: fb.TitleFormat('%album%'),
    date: fb.TitleFormat('%date%')
};

// Cached per-track text (8.7). tfo.<field>.Eval() with no metadb argument
// evaluates against the now-playing item, so on_paint() was running up to 4
// TitleFormat evaluations per frame for the info block and 3 more per frame for
// '%length%' (getPlaybackTimeText + the two seekbar time drawers). None of these
// change within a track - only '%playback_time%' does, and the two elapsed-time
// branches already compute it in plain JS.
//
// The cache is refreshed lazily (key === null means "stale") and invalidated from
// the track-change and metadata-change callbacks, so tag edits still show up.
const g_tfc = { key: null, artist: '', title: '', album: '', track_number: '', date: '', extra: '', length: '', lov: '' };

/** Marks the per-track text cache stale; the next read repopulates it. */
function invalidateTrackTextCache() { g_tfc.key = null; }

/**
 * Returns the cached per-track text values, repopulating on first read after an
 * invalidation. Callers must only read fields - never assign to the result.
 * @returns {object} Cached text values
 */
function getTrackTextCache() {
    if (g_tfc.key === null) {
        g_tfc.key = fb.GetNowPlaying() ? '1' : '';
        g_tfc.artist = getTF(properties.info_artist_format.value).Eval();
        g_tfc.title = getTF(properties.info_title_format.value).Eval();
        g_tfc.album = tfo.album.Eval();
        g_tfc.track_number = tfo.track_number.Eval();
        g_tfc.date = getTF(properties.info_date_format.value).Eval();
        g_tfc.extra = getTF(properties.info_extra_format.value).Eval();
        g_tfc.length = tfo.length.Eval();
        g_tfc.lov = getLovedTF().Eval();
    }
    return g_tfc;
}

/**
 * TitleFormat for the love state. Checks MOOD first (the authoritative tag
 * written by both panels), then the sync loved tag, then %loved% as a
 * softplay fallback. Mirrors 2ndPlaylist's loveTF priority chain.
 * @returns {object} Cached TitleFormat object
 */
function getLovedTF() {
    const tag = LastFM.Scrobbler.config.syncLovedTag || 'FCL_LOVED';
    return getTF('$if(%mood%,1,$if2(%' + tag + '%,$if2(%loved%,0)))');
}

// Cross-panel love toggle: receives sync-love messages from 2nd Playlist.
// Both panels write MOOD, so this handler's job is twofold:
// 1. Mirror the display update: invalidate the text cache, rebuild buttons,
//    and repaint — on_metadb_changed does NOT rebuild the love button.
// 2. Fire the Last.fm API call (2ndPlaylist does not call Last.fm directly).
// Must NOT call toggleLove() (double-toggle) or write local tags.
let loveToggleChannel = null;
if (typeof BroadcastChannel !== 'undefined') {
    loveToggleChannel = new BroadcastChannel('jsplitter-love-toggle');
    loveToggleChannel.onmessage = (event) => {
    const msg = event.data;
    if (!msg || msg.type !== 'sync-love') return;
    // Update the love button for the currently played track if it matches. The
    // subsong is part of the identity: every track of a cue sheet shares `Path`,
    // so comparing the path alone updates (and loves) the wrong subsong.
    if (panel.metadb && msg.path === panel.metadb.Path && msg.subsong === panel.metadb.SubSong) {
        invalidateTrackTextCache();
        buttons.update();
        window.Repaint();
        // Fire Last.fm API call only when authenticated.
        if (!LastFM.config.sessionKey) return;
        const handle = panel.metadb;
        const artist = getTF("%artist%").EvalWithMetadb(handle);
        const title = getTF("%title%").EvalWithMetadb(handle);
        const method = msg.loved === 1 ? 'track.love' : 'track.unlove';
        LastFM._log(`${msg.loved === 1 ? 'Loving' : 'Unloving'} (from 2ndPlaylist): ${artist} - ${title}`);
        LastFM.callLastFM(method, { artist: artist, track: title }, true);
    }
};
}
// font sizes
let fluent_font = gdi.Font('Segoe Fluent Icons', 48);
let fluent_font_hover = gdi.Font('Segoe Fluent Icons', 54);
let chara = {
    heart_on : '\ueb52',
    heart_off : '\ueb51',
    heart_break : '\ue00C',
    stop : '\uE71A',
    stop_active : '\uEE95', // filled variant, shown while StopAfterCurrent is armed
    prev : '\uE892',
    play : '\uE768',
    pause : '\uE769',
    next : '\uE893',
    add_queue : '\ue109',
    search : '\uE721',
    consol : '\uE9A4',
    profile : '\uE838', // Folder
    settings : '\uE713',
    volume : '\ue767',
    vol0 : '\uE992',
    vol1 : '\uE993',
    vol2 : '\uE994',
    vol3 : '\uE995',
    shuffle : '\ue8b1',
    rating_on : '\uE735', // SolidStar - the rating column's filled star
    rating_off : '\uE734', // RegularStar - the outline star
    lastfm : '\ueB44',
    scrobble_on : '\ue768',
    scrobble_off : '\ue71A',
    youtube : '\ue8AA',
    menu : '\uE700', // GlobalNavButton - the hamburger. Rendered with fluent_font below.
};

// Memoized TitleFormat objects (8.7). fb.TitleFormat() builds and compiles an
// object on every call, and the metadata helpers below run per track change - and
// once per handle in the Last.fm batch sync, which previously built tens of
// thousands of throwaway objects for a large library. The expression string is
// itself the cache key, so CONFIG-driven expressions re-create automatically.
// (Promoted from PlaylistRepair.getTF, which cached the same way locally.)
const _tfCache = {};

/**
 * Returns a memoized fb.TitleFormat for an expression.
 * @param {string} expr - TitleFormat expression
 * @returns {object} Cached TitleFormat object
 */
function getTF(expr) {
    let tf = _tfCache[expr];
    if (!tf) { tf = fb.TitleFormat(expr); _tfCache[expr] = tf; }
    return tf;
}

// Glyph bitmap cache (8.7). _chrToImg() allocates a 96x96 GDI bitmap per call and
// NOTHING ever disposes the result - _button (helpers.js) only swaps the reference
// between img_normal/img_hover. buttons.update() runs on every on_size plus ~25
// menu/state handlers, so every call used to leak ~24 bitmaps (thousands during a
// resize drag). The image is a pure function of (glyph, color, font), so it is
// memoized and reused instead.
//
// Keyed on the font object itself, which cleanly separates fluent_font from
// fluent_font_hover without threading a tag through every call site.
const _chrImgCache = new Map();
const CHR_IMG_CACHE_LIMIT = 128;
// Upper bound on the glyphs one buttons.update() pass can create. Reserved as
// headroom so the per-pass pre-eviction in buttons.update() can guarantee the
// in-function guard in _chrToImgCached never has to evict mid-pass (which would
// dispose a bitmap an earlier button in the same pass still references).
const GLYPHS_PER_PASS = 32;
let _chrImgCacheCount = 0;

function _chrToImgCached(chr, color, font) {
    const key = chr + '\u0000' + (color >>> 0);
    let byGlyph = _chrImgCache.get(font);
    if (byGlyph !== undefined) {
        const hit = byGlyph.get(key);
        if (hit) return hit;
    }
    // oldest-first eviction instead of dropping the whole cache. Map iterates in
    // insertion order, so the first key of the first bucket is the least recently
    // ADDED entry. A full flush threw away ~128 valid 96x96 bitmaps and reallocated
    // all of them, and because the accent color is derived from album art it changes
    // every track - so a listener hit the limit every few tracks and paid a full
    // rebuild each time. Evicting one entry at a time keeps the hot glyphs (whose
    // colors have not changed) alive across those rebuilds.
    // Still a full flush past the hard ceiling, in case one pass ever exceeds it.
    if (_chrImgCacheCount >= CHR_IMG_CACHE_LIMIT) evictOldestChrImg();
    const img = _chrToImg(chr, color, font);
    if (!img) return null;
    byGlyph = _chrImgCache.get(font);
    if (byGlyph === undefined) {
        byGlyph = new Map();
        _chrImgCache.set(font, byGlyph);
    }
    byGlyph.set(key, img);
    _chrImgCacheCount++;
    return img;
}

/**
 * Clears the whole glyph cache (script unload, and the hard-ceiling fallback
 * inside evictOldestChrImg).
 *
 * No JSplitter class exposes Dispose(); the only release protocol is
 * ReleaseGraphics(), and these glyphs hold no graphics context. Clearing the map
 * is what reclaims them.
 */
function disposeChrImgCache() {
    _chrImgCache.clear();
    _chrImgCacheCount = 0;
}

/**
 * Evicts the single oldest glyph bitmap, freeing one cache slot. Map preserves
 * insertion order, so the first entry of the first bucket is the oldest.
 * @returns {boolean} True when an entry was evicted, false when the cache was empty
 */
function evictOldestChrImg() {
    for (const [font, byGlyph] of _chrImgCache) {
        const oldest = byGlyph.keys().next();
        if (oldest.done) continue;
        byGlyph.delete(oldest.value);
        if (byGlyph.size === 0) _chrImgCache.delete(font);
        _chrImgCacheCount--;
        return true;
    }
    return false;
}

// Playback-queue badge count (8.7). on_paint() called
// plman.GetPlaybackQueueHandles() on EVERY frame - a host call that materializes a
// fresh handle list purely to read .Count. The count is now cached and refreshed
// only on the events that can change it, plus a coarse 1s fallback so queue edits
// made from other panels or context commands still surface within a second.
let g_queueCount = 0;
let g_queueCountValid = false;
let g_queueCountTimer = null;
let g_queueChangedTimer = null;
const QUEUE_COUNT_MAX_AGE_MS = 1000;

/** Marks the cached queue count stale; the next read re-queries the host. */
function invalidateQueueCount() {
    g_queueCountValid = false;
    if (g_queueCountTimer) { window.ClearTimeout(g_queueCountTimer); g_queueCountTimer = null; }
}

/**
 * Returns the playback queue length, querying the host at most once per second
 * instead of once per paint frame.
 * @returns {number} Number of handles in the playback queue
 */
function getQueueCount() {
    if (g_queueCountValid) return g_queueCount;
    try { g_queueCount = plman.GetPlaybackQueueHandles().Count; } catch (e) { g_queueCount = 0; }
    g_queueCountValid = true;
    g_queueCountTimer = window.SetTimeout(invalidateQueueCount, QUEUE_COUNT_MAX_AGE_MS);
    return g_queueCount;
}

// Playlist switcher
const MF_CHECKED = 0x00000008;

const badge_font = _gdiFont('Segoe UI', 8, 0);

let panel = new _panel();
let seekbar = new _seekbar(0, 0, 0, 0);
// Edge progress bar: a second instance of the vendored _seekbar so it can be shown and
// dragged alongside the classic seekbar or the waveform without sharing their state.
let progressbar = new _seekbar(0, 0, 0, 0);
// The sample repaints an unpadded rect (x - 75, y - 10, w + 150, h + 20), which puts the
// origin above the panel whenever the bar sits at the top edge - a negative origin is an
// invalid repaint region. The bar is flush with that edge by design, so give it the clamped
// rect the panel's own surfaces use instead of the sample's.
progressbar.playback_seek = () => _repaintProgressBarRect();
let buttons = new _buttons();
let artDebounceTimer = null;
let rating = new _rating(0, 0, 14, 0);
let volume = new _volume(0, 0, 100, 40);

// ============================================================================
// HELPER FUNCTIONS (from helpers.js - essential subset)
// ============================================================================
/**
 * Creates an RGB color value with full opacity
 * @param {number} r - Red component (0-255)
 * @param {number} g - Green component (0-255)
 * @param {number} b - Blue component (0-255)
 * @returns {number} ARGB color value with alpha channel set to 0xFF
 */
function _RGB(r, g, b) { return 0xFF000000 | (r << 16) | (g << 8) | b; }

/**
 * Creates an RGBA color value
 * @param {number} r - Red component (0-255)
 * @param {number} g - Green component (0-255)
 * @param {number} b - Blue component (0-255)
 * @param {number} a - Alpha component (0-255)
 * @returns {number} ARGB color value
 */
function _RGBA(r, g, b, a) { return (a << 24) | (r << 16) | (g << 8) | b; }
function _scale(size) { return Math.round(size * DPI / 72); }
function _gdiFont(name, size, style) { return gdi.Font(name, _scale(size), style); }
function _blendColors(c1, c2, f) {
    c1 = _toRGB(c1);
    c2 = _toRGB(c2);
    const r = Math.round(c1[0] + f * (c2[0] - c1[0]));
    const g = Math.round(c1[1] + f * (c2[1] - c1[1]));
    const b = Math.round(c1[2] + f * (c2[2] - c1[2]));
    return _RGB(r, g, b);
}
function _toRGB(a) {
    const b = a - 0xFF000000;
    return [b >> 16, b >> 8 & 0xFF, b & 0xFF];
}
/**
 * Truncates text to a maximum length with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum character length
 * @param {boolean} multiLine - Whether to use multiline truncation
 * @returns {string} Truncated text with ellipsis
 */
function _truncateText(text, maxLength, multiLine) {
    const truncate = _truncateText;
    if (!multiLine && !truncate.regex.singleLine.hasOwnProperty(maxLength)) { truncate.regex.singleLine[maxLength] = new RegExp('^([^]{' + maxLength + '})[^]{2,}', 'g'); }
    else if (multiLine && !truncate.regex.multiLine.hasOwnProperty(maxLength)) { truncate.regex.multiLine[maxLength] = new RegExp('^(.{' + maxLength + '}).{2,}', 'gm'); }
    return text.replace(multiLine ? truncate.regex.multiLine[maxLength] : truncate.regex.singleLine[maxLength], '$1…');
}
_truncateText.regex = { multiLine: {}, singleLine: {} };

/**
 * Sets tooltip text with sanitization
 * @param {string} value - Tooltip text
 */
function _setTooltip(value) {
    if (!properties.show_tooltips.enabled) return;
    const sanitized = _truncateText(value, 2000, true);
    if (tooltip.Text != sanitized) {
        tooltip.Text = sanitized;
        tooltip.Activate();
    }
}

/**
 * Safe tooltip setter that honors the "Tooltips" visibility option.
 * The underlying _tt() is provided by helpers.js; this wrapper ensures
 * tooltips are suppressed when properties.show_tooltips is disabled.
 * @param {string} value - Tooltip text
 */
function _ttSafe(value) {
    if (!properties.show_tooltips.enabled) {
        _tt('');
        return;
    }
    _tt(value);
}

// ============================================================================
// TOOLTIP AND TEXT MEASUREMENT (inlined from helpers.js)
// ============================================================================
// window.CreateTooltip is deprecated (docs/js/foo_uie_jsplitter.js:4876); the supported form is the
// window.Tooltip instance plus FbTooltip#SetFont. The other panels in this repo already use it.
const tooltip = window.Tooltip;
tooltip.SetFont('Segoe UI', _scale(12));
// Scaled to match the font: the old literal 1200 did not track DPI.
tooltip.SetMaxWidth(_scale(1200));

// 1x1 scratch surface used only for text measurement. Declared here because the
// sample's version lived in helpers.js, which is no longer included. The graphics is
// held for the life of the script (taking it per measurement would cost more than it
// saves on a 1x1 surface), so nothing may touch _bmp itself - only _gr is ever used,
// and on_script_unload() releases the lock.
const _bmp = gdi.CreateImage(1, 1);
const _gr = _bmp.GetGraphics();

/** Aspect modes accepted by _drawImage(). */
const image = {
    crop: 0,
    crop_top: 1,
    stretch: 2,
    center: 3
};

/**
 * Sets the panel tooltip, honoring the "Tooltips" visibility option.
 * Replaces the sample's _tt(), which this panel previously monkey-patched at
 * script end to inject the same check.
 * @param {string} value - Tooltip text
 */
function _tt(value) {
    if (!properties.show_tooltips.enabled) value = '';
    const sanitized = _truncateText(value, 2000, true);
    if (tooltip.Text != sanitized) {
        tooltip.Text = sanitized;
        tooltip.Activate();
    }
}

// ============================================================================
// PROPERTIES, FILESYSTEM AND SHELL (inlined from helpers.js)
// ============================================================================
// Only the members this panel actually calls are carried over; the rest of
// helpers.js (AllMusic, clipboard, DOM helpers, ~80% of the file) is dropped
// along with the include. See the note above the include block.

/**
 * Property wrapper: reads/writes window.GetProperty / SetProperty under `a`, and
 * exposes `.value` for non-boolean defaults or `.enabled` for boolean ones.
 * @param {string} a Property name
 * @param {*} b Default value; its type decides which accessor name is exposed
 * @constructor
 */
function _p(a, b) {
    Object.defineProperty(this, typeof b === 'boolean' ? 'enabled' : 'value', {
        get() { return this.b; },
        set(value) {
            this.b = value;
            window.SetProperty(this.a, this.b);
        }
    });

    this.toggle = () => {
        this.b = !this.b;
        window.SetProperty(this.a, this.b);
    };

    this.a = a;
    this.b = window.GetProperty(a, b);
}

// Filesystem checks use the native JSplitter utils helpers.

/**
 * True when `file` is an existing local file. Streams always pass upstream.
 * @param {string} file
 * @returns {boolean}
 */
function _isFile(file) {
    return typeof file === 'string' ? utils.IsFile(file) : false;
}

/**
 * @param {string} folder
 * @returns {boolean} True when the folder exists
 */
function _isFolder(folder) {
    return typeof folder === 'string' ? utils.IsDirectory(folder) : false;
}

/**
 * Creates `folder` and any missing parents. No-op when it already exists.
 * @param {string} folder
 * @returns {void}
 */
function _createFolder(folder) {
    if (!_isFolder(folder)) utils.CreateFolder(folder);
}

/**
 * Opens a URL (or document) with the system default handler via utils.Run.
 *
 * utils.Run wraps ShellExecuteEx, so the URL is passed as a `target` rather than
 * being spliced into a shell command line - no quoting concerns at all. Returns a
 * RunResult whose OK field reports whether the shell accepted the request.
 * @param {string} url
 * @returns {boolean} True when the shell accepted the request
 */
function _runUrl(url) {
    try {
        return utils.Run(url).OK === true;
    } catch (e) {
        return false;
    }
}

// ============================================================================
// ============================================================================
// DRAWING, BUTTONS AND TEXT MEASUREMENT (inlined from helpers.js)
// ============================================================================
// Copied verbatim from the sample (tabs normalized to spaces); behavior must not
// drift from the original. _button/_buttons are additionally wrapped at the bottom of
// this file for hover-circle painting.

function _chrToImg(chr, color, font) {
    const size = 96;
    const temp_bmp = gdi.CreateImage(size, size);
    if (!temp_bmp) return null;
    const temp_gr = temp_bmp.GetGraphics();
    try {
        temp_gr.SetTextRenderingHint(4);
        // The sample fell back to a shared icon font when no font was given.
        // That global lived in helpers.js; every call site here passes one explicitly,
        // so the fallback is dropped rather than reintroducing the dependency.
        temp_gr.DrawString(chr, font, color, 0, 0, size, size, SF_CENTER);
    } finally {
        // ReleaseGraphics is the only release protocol for a GDI image; a throw from
        // DrawString must not leave it locked for good.
        temp_bmp.ReleaseGraphics(temp_gr);
    }
    return temp_bmp;
}

function _button(x, y, w, h, img_src, fn, tiptext) {
    this.paint = (gr) => {
        if (this.img) {
            _drawImage(gr, this.img, this.x, this.y, this.w, this.h);
        }
    }

    this.trace = (x, y) => {
        return x > this.x && x < this.x + this.w && y > this.y && y < this.y + this.h;
    }

    this.lbtn_up = (x, y, mask) => {
        if (this.fn) {
            this.fn(x, y, mask);
        }
    }

    this.cs = (s) => {
        if (s == 'hover') {
            this.img = this.img_hover;
            _tt(this.tiptext);
        } else {
            this.img = this.img_normal;
        }
        window.RepaintRect(this.x, this.y, this.w, this.h);
    }

    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.fn = fn;
    this.tiptext = tiptext;
    // The sample also accepted a file-path string here and loaded it via _img().
    // That path is dead in this panel - all 8 call sites pass GDI bitmaps from
    // _chrToImgCached - and _img depended on the sample's `folders` global, so
    // only the bitmap case is carried over.
    this.img_normal = img_src.normal;
    this.img_hover = img_src.hover || this.img_normal;
    this.img = this.img_normal;
}

function _buttons() {
    this.paint = (gr) => {
        // Was _.invokeMap(this.buttons, 'paint', gr): buttons is a plain object, so
        // iterate its keys and keep each button as the receiver of paint().
        for (const key in this.buttons) this.buttons[key].paint(gr);
    }

    this.move = (x, y) => {
        let temp_btn = null;
        for (const key in this.buttons) {
            if (this.buttons[key].trace(x, y)) {
                temp_btn = key;
            }
        }
        if (this.btn == temp_btn) {
            return this.btn;
        }
        if (this.btn) {
            this.buttons[this.btn].cs('normal');
        }
        if (temp_btn) {
            this.buttons[temp_btn].cs('hover');
        } else {
            _tt('');
        }
        this.btn = temp_btn;
        return this.btn;
    }

    this.leave = () => {
        if (this.btn) {
            _tt('');
            this.buttons[this.btn].cs('normal');
        }
        this.btn = null;
    }

    this.lbtn_up = (x, y, mask) => {
        if (this.btn) {
            this.buttons[this.btn].lbtn_up(x, y, mask);
            return true;
        } else {
            return false;
        }
    }

    this.buttons = {};
    this.btn = null;
}

function _drawImage(gr, img, src_x, src_y, src_w, src_h, aspect, border, alpha) {
    if (!img) {
        return [];
    }
    gr.SetInterpolationMode(7);
    let dst_x, dst_y, dst_w, dst_h;
    switch (aspect) {
        case image.crop:
        case image.crop_top:
            if (img.Width / img.Height < src_w / src_h) {
                dst_w = img.Width;
                dst_h = Math.round(src_h * img.Width / src_w);
                dst_x = 0;
                dst_y = Math.round((img.Height - dst_h) / (aspect == image.crop_top ? 4 : 2));
            } else {
                dst_w = Math.round(src_w * img.Height / src_h);
                dst_h = img.Height;
                dst_x = Math.round((img.Width - dst_w) / 2);
                dst_y = 0;
            }
            gr.DrawImage(img, src_x, src_y, src_w, src_h, dst_x + 3, dst_y + 3, dst_w - 6, dst_h - 6, 0, alpha || 255);
            break;
        case image.stretch:
            gr.DrawImage(img, src_x, src_y, src_w, src_h, 0, 0, img.Width, img.Height, 0, alpha || 255);
            break;
        case image.center:
        default:
            const s = Math.min(src_w / img.Width, src_h / img.Height);
            const w = Math.floor(img.Width * s);
            const h = Math.floor(img.Height * s);
            src_x += Math.round((src_w - w) / 2);
            src_y += Math.round((src_h - h) / 2);
            src_w = w;
            src_h = h;
            dst_x = 0;
            dst_y = 0;
            dst_w = img.Width;
            dst_h = img.Height;
            gr.DrawImage(img, src_x, src_y, src_w, src_h, dst_x, dst_y, dst_w, dst_h, 0, alpha || 255);
            break;
    }
    if (border) {
        gr.DrawRect(src_x, src_y, src_w - 1, src_h - 1, 1, border);
    }
    return [src_x, src_y, src_w, src_h];
}

function _textWidth(value, font) {
    return _gr.CalcTextWidth(value, font);
}

// ============================================================================
// ADAPTIVE COLOR HELPERS
// ============================================================================

/**
 * Calculates relative luminance of a color using WCAG (sRGB) standard
 * @param {number} color - ARGB color value
 * @returns {number} Luminance value (0-1)
 */
function getLuminance(color) {
    const r = (color >> 16) & 0xFF;
    const g = (color >> 8) & 0xFF;
    const b = color & 0xFF;
    // sRGB linear approximation
    const rsrgb = r / 255;
    const gsrgb = g / 255;
    const bsrgb = b / 255;
    const rL = rsrgb <= LUMINANCE_REC709.linearThreshold ? rsrgb / 12.92 : Math.pow((rsrgb + LUMINANCE_REC709.linearFactor) / LUMINANCE_REC709.linearDivisor, LUMINANCE_REC709.gamma);
    const gL = gsrgb <= LUMINANCE_REC709.linearThreshold ? gsrgb / 12.92 : Math.pow((gsrgb + LUMINANCE_REC709.linearFactor) / LUMINANCE_REC709.linearDivisor, LUMINANCE_REC709.gamma);
    const bL = bsrgb <= LUMINANCE_REC709.linearThreshold ? bsrgb / 12.92 : Math.pow((bsrgb + LUMINANCE_REC709.linearFactor) / LUMINANCE_REC709.linearDivisor, LUMINANCE_REC709.gamma);
    return LUMINANCE_REC709.coeffRed * rL + LUMINANCE_REC709.coeffGreen * gL + LUMINANCE_REC709.coeffBlue * bL;
}

/**
 * Calculates WCAG contrast ratio between two colors
 * @param {number} c1 - First ARGB color value
 * @param {number} c2 - Second ARGB color value
 * @returns {number} Contrast ratio (1-21)
 */
function getContrastRatio(c1, c2) {
    const l1 = getLuminance(c1);
    const l2 = getLuminance(c2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
}

/**
 * ITU-R BT.601 luma (television weighting), 0-255. Deliberately linear - unlike the WCAG
 * luminance above it keeps the 50% value as the visual midpoint, which is what the
 * grayscale palette transform and the shadow-color choice were tuned against.
 * @param {number} color ARGB color value
 * @returns {number} Luma 0-255
 */
function getLuma601(color) {
    const r = (color >>> 16) & 0xFF;
    const g = (color >>> 8) & 0xFF;
    const b = color & 0xFF;
    return 0.299 * r + 0.587 * g + 0.114 * b;
}

/**
 * True when a color reads as light. Uses a linear rec709 weighted average with the 50%
 * midpoint - a deliberately different measure from the WCAG luminance above (a mid gray is
 * "bright" here but dark to WCAG), which the contrast fallbacks depend on.
 * @param {number} color ARGB color value
 * @returns {boolean} True when the color is brighter than the midpoint
 */
function isColorLight(color) {
    const r = (color >> 16) & 0xFF;
    const g = (color >> 8) & 0xFF;
    const b = color & 0xFF;
    const luminance = (LUMINANCE_REC709.coeffRed * r + LUMINANCE_REC709.coeffGreen * g + LUMINANCE_REC709.coeffBlue * b) / 255;
    return luminance > 0.5;
}

function getTextColorForBg(bgColor) {
    return isColorLight(bgColor) ? _RGB(0, 0, 0) : _RGB(255, 255, 255);
}

function interpolateColor(c1, c2, t) {
    const r1 = (c1 >> 16) & 0xFF, g1 = (c1 >> 8) & 0xFF, b1 = c1 & 0xFF;
    const r2 = (c2 >> 16) & 0xFF, g2 = (c2 >> 8) & 0xFF, b2 = c2 & 0xFF;
    const r = Math.round(r1 + t * (r2 - r1));
    const g = Math.round(g1 + t * (g2 - g1));
    const b = Math.round(b1 + t * (b2 - b1));
    return _RGB(r, g, b);
}

/**
 * The Background > Album art colors panel fill: the scheme's representative background
 * role, or the theme background when no artwork supplies one. The vivid playing accent is not
 * used here any more - it stays the accent for the playing surfaces.
 * @returns {number} ARGB background color
 */
function getArtPanelBackground() {
    return getArtBackground() || g_theme_back;
}

/**
 * Builds the Seekbar Color Mode items into any menu. Shared by the Seekbar and
 * Progress Bar menus: both entries drive the same seekbar_color_mode property
 * (10910-10912), so the two bars always stay in sync.
 * 13.6: Album Art Accent (10912's old value 2) was merged into Accent Color - both
 * resolved to the art accent whenever artwork is loaded; value 2 is Theme Highlight now.
 * @param {PopupMenu} menu Menu to append the mode items to
 */
function appendSeekbarColorModeItems(menu) {
    menu.AppendMenuItem(MF_STRING, 10910, 'Text Color');
    menu.AppendMenuItem(MF_STRING, 10911, 'Accent Color');
    menu.AppendMenuItem(MF_STRING, 10912, 'Theme Highlight');
    menu.CheckMenuRadioItem(10910, 10912, 10910 + Math.min(properties.seekbar_color_mode.value, 2));
}

/**
 * Gets the effective seekbar progress color based on color mode setting
 * @param {number} useTextColor - Default text color
 * @returns {number} Color to use for seekbar progress
 */
function getConfiguredSeekbarColor(useTextColor) {
    const mode = properties.seekbar_color_mode.value;
    switch (mode) {
        case SB_COLOR_ACCENT:
            // Accent = custom text color when set, otherwise the art accent
            return getAccentColor();
        case SB_COLOR_HIGHLIGHT:
            // Theme Highlight = the theme's highlight color, the same one the hover
            // glyphs use by default; follows theme / DUI-CUI changes live.
            return g_theme_highlight;
        case SB_COLOR_TEXT:
        default:
            return useTextColor;
    }
}

/**
 * Raises a color until it clears ACCENT_MIN_LUMINANCE (9.5).
 *
 * The channel scale preserves the hue and the relative balance of R/G/B, so a dark blue stays blue
 * rather than turning gray. When the brightest channel has saturated and the floor is still missed
 * (deep near-black art), the lifted color is blended toward white instead. Pure black cannot be
 * scaled, so it becomes white.
 *
 * @param {?number} col Unsigned ARGB color from a color scheme, may be null
 * @returns {?number} ARGB color at or above ACCENT_MIN_LUMINANCE, or null for a null input
 */
function ensureAccentLuminance(col) {
    if (col === undefined || col === null) return null;
    if (getLuminance(col) >= ACCENT_MIN_LUMINANCE) return col;
    const r = (col >>> 16) & 0xFF, g = (col >>> 8) & 0xFF, b = col & 0xFF;
    const max = Math.max(r, g, b);
    if (max === 0) return _RGB(255, 255, 255);
    const ratio = Math.min(ACCENT_LIFT_RATIO, 255 / max);
    const lifted = _RGB(Math.min(255, Math.round(r * ratio)), Math.min(255, Math.round(g * ratio)), Math.min(255, Math.round(b * ratio)));
    if (getLuminance(lifted) >= ACCENT_MIN_LUMINANCE) return lifted;
    // The fixed white mix can still miss the bar on a saturated hue (pure blue gains almost
    // nothing from channel scaling), so search for the smallest mix that clears it - never
    // blending less than the documented minimum (10.8).
    const white = _RGB(255, 255, 255);
    let lo = 0, hi = 1;
    for (let i = 0; i < ACCENT_DARK_SHADE_STEPS; i++) {
        const mid = (lo + hi) / 2;
        if (getLuminance(interpolateColor(lifted, white, mid)) >= ACCENT_MIN_LUMINANCE) hi = mid; else lo = mid;
    }
    return interpolateColor(lifted, white, Math.max(ACCENT_LIFT_WHITE_MIX, hi));
}

// Strip the row-highlight alpha from a color to get an opaque accent.
function opaque(color) {
    return 0xFF000000 | (color & 0x00FFFFFF);
}

/**
 * Applies the album-art theme colour scheme.
 *
 * Replaces the accent-only extraction with the five semantic roles returned by
 * GetThemeColourSchemeJSON(), the same API the JSplitter theme colour scheme sample uses.
 * The roles map onto this panel as:
 * - backgroundColor         panel fill in Background > Album art colors
 * - textColor               text and glyphs in that mode
 * - playingBackgroundColor  the panel accent (alpha stripped): spectrum, seekbar/progress
 *                           bar Accent fill, hover accents, shuffle glyph and badges
 * - focusFrameColor         the button hover ring
 * - selectionBackgroundColor seekbar / progress-bar / volume track
 *
 * The state roles keep the recommended alpha they come with; only background and text are
 * normalised to opaque. An empty scheme from the host clears the cached roles.
 *
 * @param {GdiBitmap} image Album art to sample
 * @returns {boolean} True when the applied scheme is new (callers must rebuild glyphs)
 */
function setArtScheme(image) {
    const previousKey = art_scheme_key;
    art_scheme = null;
    art_accent = null;
    art_scheme_key = '';
    if (!image || typeof image.GetThemeColourSchemeJSON !== 'function') {
        return previousKey !== art_scheme_key;
    }

    let parsed = null;
    try {
        parsed = JSON.parse(image.GetThemeColourSchemeJSON(PALETTE_SIZE));
    } catch (e) {
        return previousKey !== art_scheme_key;
    }
    if (!parsed || parsed.backgroundColor === undefined || parsed.backgroundColor === null) {
        return previousKey !== art_scheme_key;
    }

    const role = (value) => (value === undefined || value === null ? null : value);
    art_scheme = {
        backgroundColor: opaque(parsed.backgroundColor),
        textColor: parsed.textColor === undefined || parsed.textColor === null ? null : opaque(parsed.textColor),
        playingBackgroundColor: role(parsed.playingBackgroundColor),
        focusFrameColor: role(parsed.focusFrameColor),
        selectionBackgroundColor: role(parsed.selectionBackgroundColor)
    };
    // Dark artwork often yields a nearly black accent. Lift it to the accent brightness
    // floor so the accent (spectrum, bar fills, hover accents, badges) stays visible.
    art_accent = art_scheme.playingBackgroundColor !== null
        ? ensureAccentLuminance(opaque(art_scheme.playingBackgroundColor))
        : null;
    art_scheme_key = [
        art_scheme.backgroundColor,
        art_scheme.textColor || 0,
        art_accent || 0,
        art_scheme.focusFrameColor || 0,
        art_scheme.selectionBackgroundColor || 0
    ].join('|');
    return previousKey !== art_scheme_key;
}

/** Art theme roles for the current artwork; null when no scheme is applied. */
function getArtBackground() { return art_scheme ? art_scheme.backgroundColor : null; }
function getArtText() { return art_scheme ? art_scheme.textColor : null; }
function getArtFocus() { return art_scheme ? art_scheme.focusFrameColor : null; }
function getArtSelection() { return art_scheme ? art_scheme.selectionBackgroundColor : null; }

/** True when album art has supplied the panel accent (10.8). */
function hasArtAccent() {
    return art_accent !== null;
}

/**
 * The playback orders that mean "shuffle is on" .
 * Mirrors the auto-skip order filter in check_skip_conditions() (orders 3-6 are the shuffle
 * family, 1/2 are the repeat modes), so the shuffle button lights up for exactly the same set
 * the rest of the panel treats as shuffle. Before the button tested `PlaybackOrder == 0`,
 * which meant Repeat and Repeat-One also lit it.
 * @param {number} order plman.PlaybackOrder value
 * @returns {boolean} true when shuffle is active
 */
function isShuffleOrder(order) { return order >= 3 && order <= 6; }

/**
 * Resolves the color the shuffle glyph is drawn in while shuffle is active.
 *
 * The shuffle glyph deliberately ignores the Hover & Accent Color source (see
 * getHoverColor): it always reads the album-art accent chain, never the theme
 * highlight. Today that chain resolves to the same value as getAccentColor(), so the
 * wrapper exists only to keep that distinction explicit at the call site.
 */
function getShuffleActiveColor() {
    return getAccentColor();
}

/**
 * Resolves the "color accent": the album-art accent when available, otherwise the
 * configured custom text color, otherwise the default text color.
 * @returns {number} ARGB color value
 */
function getAccentColor() {
    if (art_accent !== null) return art_accent;
    if (properties.accent_custom_text.value !== -1) return properties.accent_custom_text.value;
    return g_theme_text;
}

/**
 * Resolves the hover/highlight color shared by the button hover glyphs, the playback-time
 * hover and the shuffle active dot (14.9). The theme highlight color is the default; the
 * album-art accent path (getAccentColor, with its custom-text and text-color fallbacks) is
 * the opt-in. The shuffle glyph's active color intentionally stays on the art accent - see
 * getShuffleActiveColor().
 * @returns {number} ARGB color value
 */
function getHoverColor() {
    if ((properties.accent_hover_source.value | 0) === 1) return getAccentColor();
    return g_theme_highlight;
}

/**
 * A picker-driven seekbar element color: the stored color when set (-1 = follow the
 * accent), otherwise the art accent, otherwise the fallback. Replaces the identical
 * stored-vs-accent ternary that the knob and gradient menu prefills used to copy.
 * @param {number} value Stored property value (-1 when unset)
 * @param {number} fallback ARGB color when neither is available
 * @returns {number} ARGB color to prefill the picker with
 */
function getStoredOrAccentColor(value, fallback) {
    return value !== -1 ? value : (art_accent || fallback);
}

/**
 * The Fixed Color spectrum mode color: the user's custom pick, otherwise the theme
 * highlight. -1 is the "no custom pick" sentinel, so the bar follows the theme until
 * Set Custom Color is used.
 * @returns {number} ARGB color value
 */
function getSpectrumFixedColor() {
    return properties.spectrum_fixed_color.value !== -1
        ? properties.spectrum_fixed_color.value
        : g_theme_highlight;
}

/**
 * Builds the playback time string based on the click-toggle display mode.
 * 0 = elapsed / length, 1 = -remaining / length, 2 = percent% / length.
 * @returns {string}
 */
function getPlaybackTimeText() {
    const trackLength = getTrackTextCache().length;
    if (time_display_mode === 1) {
        const remaining = Math.max(0, fb.PlaybackLength - fb.PlaybackTime);
        return '-' + formatTime(remaining) + '/' + trackLength;
    }
    if (time_display_mode === 2) {
        const pct = fb.PlaybackLength > 0 ? (fb.PlaybackTime / fb.PlaybackLength * 100).toFixed(0) : 0;
        return pct + '% / ' + trackLength;
    }
    return tfo.playback_time.Eval() + '/' + trackLength;
}

function formatTime(secs) {
    secs = Math.max(0, Math.floor(secs));
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
}

/** Selects the most legible text color across all backgrounds the text may overlap. */
function getAdaptiveOverlayTextColor(preferredColor, backgrounds) {
    const candidates = [preferredColor, _RGB(0, 0, 0), _RGB(255, 255, 255)];
    let bestColor = preferredColor;
    let bestScore = -1;
    for (const candidate of candidates) {
        let worstContrast = 21;
        for (const background of backgrounds) {
            worstContrast = Math.min(worstContrast, getContrastRatio(candidate, background));
        }
        if (worstContrast > bestScore) {
            bestScore = worstContrast;
            bestColor = candidate;
        }
    }
    return bestColor;
}

/**
 * Returns a color only when it actually reads as different from what it sits on, otherwise the caller keeps its own.
 * @param {number} color Candidate ARGB color
 * @param {number} backdrop ARGB color it has to stand out from
 * @param {number} minRatio Minimum acceptable WCAG contrast ratio
 * @returns {boolean} True when the candidate may be used
 */
function hasEnoughContrast(color, backdrop, minRatio) {
    return getContrastRatio(color, backdrop) >= minRatio;
}

/**
 * Keeps a color when it separates from the backdrop, otherwise returns the fallback that
 * does. Used for the seekbar, which disappears into an accent-colored background: the
 * track is decorative so it needs only a token difference, while the played portion
 * carries meaning and is held to a real legibility bar. getLuminance() reads RGB only, so
 * the fallbacks - not the candidates - carry the alpha.
 *
 * @param {number} color Preferred ARGB color
 * @param {number} backdrop ARGB color actually behind the element
 * @param {number} minRatio Minimum acceptable WCAG contrast ratio
 * @param {number} darkFallback Used when the backdrop is light
 * @param {number} lightFallback Used when the backdrop is dark
 * @returns {number} ARGB color to paint with
 */
function ensureContrast(color, backdrop, minRatio, darkFallback, lightFallback) {
    if (hasEnoughContrast(color, backdrop, minRatio)) return color;
    return isColorLight(backdrop) ? darkFallback : lightFallback;
}

/**
 * Color actually behind the seekbar, which is not the panel background whenever the
 * accent background or the blurred artwork is in play. The blurred case is approximated
 * with mid gray: sampling the blurred surface would mean a GetPixelData() call per frame,
 * and mid gray is what the default 50% gray track already assumes.
 *
 * @param {number} useBackColor Panel background color
 * @returns {number} ARGB color behind the seekbar
 */
function getSeekbarBackdrop(useBackColor) {
    if (properties.background_mode.value === 2) {
        // The overlay tint is painted over the art background, so it is part of the surface.
        return getTintedBackground(getArtPanelBackground());
    }
    if (properties.blur.enabled) return _RGB(128, 128, 128);
    return useBackColor;
}

// Adaptive seekbar colors, resolved once per frame (10.3). The track is state-independent;
// the fill is not (hover swaps it for the accent) so it is guarded where it is resolved.
let g_seekbar_backdrop = 0;
let g_seekbar_track_color = 0;

/**
 * Recomputes the backdrop and track colors for this frame. The track background is 50%
 * of the chosen Seekbar Color Mode color (Text Color, Accent Color or Theme Highlight).
 * When that color vanishes into the panel background, the track falls back to a
 * translucent black or white - whichever contrasts with the surface behind it.
 * @param {number} useBackColor Panel background color
 * @param {number} useTextColor Effective panel text color
 */
function updateSeekbarContrast(useBackColor, useTextColor) {
    g_seekbar_backdrop = getSeekbarBackdrop(useBackColor);
    const track = withAlpha(getConfiguredSeekbarColor(useTextColor), 128);
    g_seekbar_track_color = ensureContrast(track,
        g_seekbar_backdrop, SEEKBAR_TRACK_MIN_CONTRAST, _RGBA(0, 0, 0, 50), _RGBA(255, 255, 255, 128));
}

/** Draws the combined elapsed/duration label at the end of the active seekbar. */
function drawSeekbarTimeAtEnd(gr, zone, useTextColor, backgrounds) {
    if (properties.seekbar_time_mode.value !== SEEKBAR_TIME_END || !zone) return;
    const full = formatTime(fb.PlaybackTime) + ' / ' + getTrackTextCache().length;
    const textColor = getAdaptiveOverlayTextColor(useTextColor, backgrounds || [useTextColor]);
    gr.DrawText(full, panel.fonts.playback_time, textColor,
        zone.x + _scale(2), zone.y, zone.w - _scale(4), zone.h,
        DT_VCENTER | DT_RIGHT | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
}

/** Draws elapsed time left and total duration right of the active seekbar. */
function drawSeekbarSplitTime(gr, leftZone, rightZone, useTextColor) {
    if (properties.seekbar_time_mode.value !== SEEKBAR_TIME_SPLIT || !leftZone || !rightZone) return;
    const font = panel.fonts.playback_time;
    // Align each label toward the bar (elapsed right-aligned, duration left-aligned) so the
    // times sit one timeLabelGap from the seekbar instead of drifting to the outer edges
    // of their fixed-width zones.
    gr.DrawText(formatTime(fb.PlaybackTime), font, useTextColor,
        leftZone.x, leftZone.y, leftZone.w, leftZone.h, DT_VCENTER | DT_RIGHT | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
    gr.DrawText(getTrackTextCache().length, font, useTextColor,
        rightZone.x, rightZone.y, rightZone.w, rightZone.h, DT_VCENTER | DT_LEFT | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
}

// Determine Last.fm connection status for visual indicator
function getLastFmStatus() {
    if (!LastFM.config.apiKey || LastFM.config.apiKey === 'YOUR_API_KEY_HERE') {
        return 0; // Not configured - red
    }
    if (!LastFM.config.sessionKey) {
        return 1; // Configured but not authenticated - orange/yellow
    }
    return 2; // Authenticated and connected - green
}

// Check if Last.fm is fully connected (has session key)
function isLastFmConnected() {
    return LastFM.config.sessionKey && LastFM.config.sessionKey.length > 0;
}

const LFM_STATUS_COLORS = [
    _RGB(255, 0, 0),    // Not configured - red
    _RGB(255, 165, 0),  // Configured but not authenticated - orange
    _RGB(0, 200, 0)     // Authenticated - green
];

/**
 * The colour a panel fill actually reads as once the shared Background > Overlay Opacity tint
 * is composited over it (on_paint paints that tint over the album art background and the
 * blur). Judging the art text against the tinted surface - not the raw role - is what keeps the
 * text legible at the default 50% overlay.
 * @param {number} baseColor Opaque panel background
 * @returns {number} Opaque composited background
 */
function getTintedBackground(baseColor) {
    const alpha = Math.max(MIN_OVERLAY_OPACITY, Math.min(MAX_OVERLAY_OPACITY, properties.overlay_opacity.value | 0));
    if (alpha <= 0) return baseColor;
    return interpolateColor(baseColor, window.IsDark ? _RGB(0, 0, 0) : _RGB(255, 255, 255), alpha / 255);
}

/**
 * Centralized function to compute effective colors for rendering
 * Respects accent color settings, custom colors, and auto-adaptive contrast
 * @returns {Object} Object containing useTextColor, useTextColorHl, useBackColor
 */
function getEffectiveColors() {
    let useBackColor = g_theme_back;
    let useTextColor = g_theme_text;
    let useTextColorHl = g_theme_highlight;

    // The custom color is a background MODE (Background > Custom color), not an
    // override, so Accent / Blur / Default are never shadowed by a stored color.
    const hasCustomText = properties.accent_custom_text.value !== -1;
    if (properties.background_mode.value === 3 && properties.accent_custom_bg.value !== -1) {
        useBackColor = properties.accent_custom_bg.value;
    }
    if (hasCustomText) {
        useTextColor = properties.accent_custom_text.value;
        useTextColorHl = properties.accent_custom_text.value;
    }

    if (properties.background_mode.value === 2) {
        useBackColor = getArtPanelBackground();
        if (!hasCustomText) {
            // The scheme's text role belongs to its background role, but the overlay
            // tint changes the surface it sits on, so keep it only while it clears the body
            // text bar and fall back to adaptive black/white otherwise.
            const backdrop = getTintedBackground(useBackColor);
            const artText = getArtText();
            useTextColor = artText !== null && hasEnoughContrast(artText, backdrop, TEXT_MIN_CONTRAST_RATIO)
                ? artText
                : getTextColorForBg(backdrop);
            useTextColorHl = useTextColor;
        }
    }

    return { useTextColor, useTextColorHl, useBackColor };
}

function getEffectiveColorsCached() {
    const key = [g_theme_back, g_theme_text, g_theme_highlight, art_scheme_key,
        properties.background_mode.value,
        properties.accent_custom_bg.value, properties.accent_custom_text.value,
        properties.overlay_opacity.value
    ].join('|');
    if (key === g_effColorsKey) return g_cachedEffColors;
    g_effColorsKey = key;
    g_cachedEffColors = getEffectiveColors();
    return g_cachedEffColors;
}

function syncRuntimeGlobals() {
    g_blurRadius = getBlurRadius();
    g_waveformTransparent = (typeof properties !== 'undefined' && properties.waveform_transparent)
        ? properties.waveform_transparent.enabled : false;
}

// ============================================================================
// LAYOUT ZONE COMPUTATION
// ============================================================================

/**
 * Clamps a panel-height InputBox result to the supported range.
 * @param {string} val Raw InputBox text
 * @param {number} fallback Value to use when the text is not a number
 * @returns {number} Clamped height in pixels
 */
function clampPanelHeight(val, fallback) {
    const n = parseInt(val);
    return Math.max(MIN_PANEL_HEIGHT, Math.min(MAX_PANEL_HEIGHT, isNaN(n) ? fallback : n));
}

// ============================================================================

/**
 * Computes layout zones based on panel dimensions.
 * Zones are cached in layoutZones and used by on_paint() and mouse handlers.
 * @returns {Object} Object containing zone rectangles for all layout elements
 */
function computeLayoutZones() {
    const sbPos = properties.seekbar_position.value;
    const m = getMargin();
    const btnSize = getButtonSize();
    const sbHeight = getSeekbarHeight();
    const ratingPosMode = properties.rating_position_mode.value;
    const sbWidthMode = properties.seekbar_width_mode.value;

    const zones = {};

    // --- Baseline layout parameters (Classic template values) ---
    let effectiveMargin = m;
    let showInfo = true;
    let showNext = true;
    let showTime = true;
    let showRating = true;

    // --- Seekbar zone with width presets ---
    const availableWidth = ww - effectiveMargin * 2;
    const timeMode = properties.seekbar_time_mode.value;
    const timeLabelGap = _scale(6);
    const minSeekbarW = _scale(40);
    const timeZoneW = Math.max(_scale(48), Math.min(_scale(60), Math.floor(availableWidth * 0.25)));
    const maxSplitLabelW = Math.floor((availableWidth - minSeekbarW - timeLabelGap * 2) / 2);
    const timeLabelW = Math.max(_scale(24), Math.min(_scale(60), maxSplitLabelW));
    const splitTimeReserve = timeMode === SEEKBAR_TIME_SPLIT
        && properties.show_playback_time.enabled
        && (properties.sbar.enabled || properties.waveform_show.enabled)
        && maxSplitLabelW >= _scale(24) ? timeLabelW + timeLabelGap : 0;
    let sbW = availableWidth;
    if (sbWidthMode === SEEKBAR_WIDTH_MEDIUM) {
        sbW = Math.round(availableWidth * 0.6);
    } else if (sbWidthMode === SEEKBAR_WIDTH_SHORT) {
        sbW = Math.round(availableWidth * 0.3);
    }
    sbW = Math.max(_scale(40), Math.min(sbW, availableWidth - splitTimeReserve * 2));
    const seekbarGroupW = sbW + splitTimeReserve * 2;
    // Center the whole group (label + gap + bar + gap + label) inside the margins.
    // sbX is the bar's own x, one reserve in from the group's left edge - without the
    // offset the row sits `splitTimeReserve` too far left and the elapsed label
    // pokes out past the left margin.
    const sbX = Math.round(effectiveMargin + ((availableWidth - seekbarGroupW) / 2) + splitTimeReserve);

    let sbPct = properties.seekbar_position.value;
    if (sbPct === 1) sbPct = 100;
    const sbPctClamped = Math.max(0, Math.min(100, sbPct));
    const availableH = wh - effectiveMargin * 2 - sbHeight;
    const sbY = effectiveMargin + Math.round(availableH * sbPctClamped / 100);

    zones.seekbar = {
        x: sbX,
        y: sbY,
        w: sbW,
        h: sbHeight
    };
    // Flat edge progress bar (12.1). Its own zone, independent of the seekbar and waveform
    // toggles: it spans the full panel width at the absolute edge, so no margin inset and no
    // width preset. Present whether or not either surface is switched on.
    if (isProgressBarEnabled()) {
        const pbHeight = getProgressBarHeight();
        zones.progressbar = {
            x: 0,
            y: (properties.progressbar_position.value | 0) === PROGRESSBAR_POS_TOP
                ? 0
                : Math.max(0, wh - pbHeight),
            w: Math.max(0, ww),
            h: pbHeight
        };
    }
    // Flanking time labels beside the classic seekbar or the waveform band. The edge
    // progress bar has no room for them: it spans the full width at the panel edge.
    if (splitTimeReserve > 0) {
        zones.timeLeft = { x: sbX - timeLabelGap - timeLabelW, y: sbY, w: timeLabelW, h: sbHeight };
        zones.timeRight = { x: sbX + sbW + timeLabelGap, y: sbY, w: timeLabelW, h: sbHeight };
    }

    // --- Content area (full available space, independent of seekbar position) ---
    const contentTop = effectiveMargin;
    const contentBottom = wh - effectiveMargin;
    const contentH = contentBottom - contentTop;

    // --- Album art zone (left side) ---
    const artRect = getArtRect();
    if (artRect) zones.art = artRect;

    // --- Control bar zone (centered horizontally, vertically positioned by buttons_y_pct) ---
    // Center control bar vertically shortcut overrides the saved Y percentages (50 ==
    // content-center) without mutating them, so unchecking restores the last values.
    const vcenter = properties.control_bar_vertical_center.enabled;
    const buttonsYPct = vcenter ? 50 : properties.buttons_y_pct.value;
    const rightButtonsYPct = vcenter ? 50 : properties.right_buttons_y_pct.value;
    const buttonsY = Math.max(contentTop, Math.min(contentBottom - btnSize,
        contentTop + Math.round(contentH * buttonsYPct / 100) - Math.round(btnSize / 2)));
    const controlBarY = buttonsY;
    // The zone is the row's own rectangle, not the container it lives in: on_paint(),
    // buttons.update() all read it and must agree on where the row actually is. 
    // The center comes from getControlBarContainer(), which is the strip right of the album art 
    // in ART mode or the full margin-inset band in
    // PANEL mode, so the row (and its attached rating/time) re-centers accordingly.
    const controlBarGroupW = getControlBarGroupWidth();
    zones.controlBar = {
        x: getControlBarX(controlBarGroupW),
        y: controlBarY,
        w: controlBarGroupW,
        h: btnSize
    };

    // --- Right-side buttons zone (vertically positioned by right_buttons_y_pct, or centered) ---
    const rightButtonsY = Math.max(contentTop, Math.min(contentBottom - btnSize,
        contentTop + Math.round(contentH * rightButtonsYPct / 100) - Math.round(btnSize / 2)));
    zones.rightButtons = {
        x: effectiveMargin,
        y: rightButtonsY,
        w: ww - effectiveMargin * 2,
        h: btnSize
    };

    // --- Info zone (right of art, above controls) ---
    if (showInfo) {
        const infoLeft = getContentLeft();

        const infoRight = ww - effectiveMargin;
        const infoWidth = infoRight - infoLeft;
        
        // Info height is now determined by independent title/artist text heights
        const infoShowDate = properties.info_show_date.enabled;
        const infoShowExtra = properties.info_show_extra.enabled;
        const titleH = properties.info_show_title.enabled ? _scale(properties.title_height.value) : 0;
        const artistH = properties.info_show_artist.enabled ? _scale(properties.artist_height.value) : 0;
        const dateH = infoShowDate ? _scale(12) : 0;
        const extraH = infoShowExtra ? _scale(12) : 0;
        // The extra line's leading is part of the block whenever the line is shown, so
        // the Bottom / Center modes cannot push it outside the reserved height.
        let infoHeight = titleH + artistH + dateH + extraH + (extraH ? EXTRA_TEXT_LEADING : 0);
        
        const infoPosMode = properties.info_position_mode.value | 0;
        // Center Bottom renders the block as ONE line (see on_paint), so the zone only
        // needs the height of its tallest line instead of all four stacked.
        if (infoPosMode === 3) {
            infoHeight = Math.max(titleH, artistH, dateH, extraH);
        }
        let infoTop;
        if (infoPosMode === 1) {
            // Center within the margin-inset band, then clamp so a block too tall for that
            // band cannot spill past it. 8.12: this clamp used to live in the removed
            // "Vertically Center Info Block" checkbox, which (being applied after this
            // switch) silently overrode the Top and Center modes as well.
            const maxInfoH = contentBottom - contentTop - effectiveMargin * 2;
            const centeredY = contentTop + effectiveMargin + Math.round((maxInfoH - infoHeight) / 2);
            infoTop = Math.max(contentTop + effectiveMargin,
                               Math.min(centeredY, contentBottom - effectiveMargin - infoHeight));
        } else if (infoPosMode === 3) {
            infoTop = Math.max(contentTop, contentBottom - infoHeight);
        } else {
            infoTop = contentTop + effectiveMargin;
        }

        // Mode 3 (center bottom) spans the whole content width so the text can be centered
        // on the panel instead of on the strip right of the album art.
        zones.info = {
            x: infoPosMode === 3 ? effectiveMargin : infoLeft,
            y: infoTop,
            w: infoPosMode === 3 ? availableWidth : infoWidth,
            h: infoHeight
        };

        if (showTime && properties.show_playback_time.enabled) {
            const timeH = _scale(18);
            if (timeMode === SEEKBAR_TIME_DEFAULT) {
                const timeY = Math.max(contentTop, Math.min(contentBottom - timeH,
                    contentTop + Math.round(contentH * properties.time_y_pct.value / 100)));
                zones.time = {
                    x: infoLeft,
                    y: timeY,
                    w: infoWidth,
                    h: timeH
                };
            } else if (timeMode === SEEKBAR_TIME_BEFORE_LOVE) {
                zones.time = {
                    x: 0,
                    y: controlBarY,
                    w: timeZoneW,
                    h: timeH,
                    _dynamic: true
                };
            }
        }

        // --- Rating zone based on position mode ---
        if (showRating) {
            const ratingH = _scale(14);
            switch (ratingPosMode) {
                case RATING_POS_AFTER_TITLE: {
                    // Inline with title text - will be drawn in on_paint alongside title.
                    // The centered-bottom mode centers the text, so center the stars too.
                    // 14.9: anchor to whichever info line occupies the top slot when the
                    // title line is hidden, so the stars stay aligned with visible text.
                    const ratingW = ratingH * 5;
                    const ratingAnchorH = properties.info_show_title.enabled ? _scale(properties.title_height.value)
                        : (properties.info_show_artist.enabled ? _scale(properties.artist_height.value) : _scale(properties.title_height.value));
                    zones.rating = {
                        x: infoPosMode === 3 ? zones.info.x + Math.round((zones.info.w - ratingW) / 2) : infoLeft,
                        y: infoTop + Math.round((ratingAnchorH - ratingH) / 2),
                        w: ratingW,
                        h: ratingH
                    };
                    break;
                }
                case RATING_POS_BEFORE_BUTTONS:
                case RATING_POS_AFTER_BUTTONS:
                    // Positioned by buttons.update() in the centered control flow.
                    zones.rating = {
                        x: 0, // Assigned after the visible control width is known
                        y: controlBarY + (btnSize - ratingH) / 2,
                        w: ratingH * 5,
                        h: ratingH,
                        _dynamic: true
                    };
                    break;
                default:
                    // Default: positioned by rating_y_pct
                    const ratingY = Math.max(contentTop, Math.min(contentBottom - ratingH,
                        contentTop + Math.round(contentH * properties.rating_y_pct.value / 100)));
                    zones.rating = {
                        x: infoLeft,
                        y: ratingY,
                        w: ratingH * 5,
                        h: ratingH
                    };
                    break;
            }
        }
    }

    // --- Next track zone ---
    if (showNext) {
        const nextH = _scale(18);
        const nextLeft = getContentLeft();
        const nextW = ww - nextLeft - effectiveMargin;
        const nextY = Math.max(contentTop, Math.min(contentBottom - nextH,
            contentTop + Math.round(contentH * properties.next_y_pct.value / 100) - Math.round(nextH / 2)));
        // Next track info width
        // const maxNextW = Math.max(0, Math.min(_scale(480), nextW));
        const maxNextW = Math.round(ww * 0.2);
        const rawNxtPos = properties.nxt_pos.value | 0;
        const nxtPos = rawNxtPos >= NEXT_POS_DEFAULT && rawNxtPos <= NEXT_POS_RIGHT_BOTTOM
            ? rawNxtPos : NEXT_POS_RIGHT;
        const nextEdgePadding = effectiveMargin + _scale(NEXT_TRACK_EDGE_PADDING);
        const rightW = Math.max(0, Math.min(maxNextW, ww - nextEdgePadding - nextLeft));
        const rightX = ww - nextEdgePadding - rightW;
        const centerW = Math.max(0, Math.min(maxNextW, ww - nextLeft - nextEdgePadding));
        const centerX = nextLeft + (ww - nextLeft - nextEdgePadding - centerW) / 2;
        const bottomY = Math.max(contentTop, contentBottom - nextH);

        switch (nxtPos) {
            case NEXT_POS_RIGHT:
                zones.next = { x: rightX, y: controlBarY + Math.round((btnSize - nextH) / 2), w: rightW, h: nextH, _rightAligned: true };
                break;
            case NEXT_POS_CENTER_BOTTOM:
                zones.next = { x: centerX, y: bottomY + _scale(4), w: centerW, h: nextH, _centerAligned: true };
                break;
            case NEXT_POS_RIGHT_BOTTOM:
                zones.next = { x: rightX, y: controlBarY + Math.round((btnSize - nextH) / 2), w: rightW, h: nextH, _rightAligned: true };
                break;
            case NEXT_POS_DEFAULT:
            default:
                zones.next = { x: nextLeft, y: nextY, w: nextW, h: nextH };
                break;
        }
    }

    // --- Volume zone (horizontal; position finalized in buttons.update()) ---
    const volH = _scale(4);
    let volX, volY, volW;

    // Volume Y position based on volume_y_pct
    const volYBase = Math.max(contentTop, Math.min(contentBottom - volH,
        contentTop + Math.round(contentH * properties.volume_y_pct.value / 100)));

    // Right side, horizontal slider
    volW = _scale(80);
    volX = ww - effectiveMargin - volW;
    volY = volYBase;

    zones.volume = {
        x: volX,
        y: volY,
        w: volW,
        h: volH,
        _vertical: false
    };

    // --- Waveform seekbar zone (follows seekbar_position) ---
    // Defaults to the exact same width/position as the classic seekbar (sbW/sbX,
    // honoring the Seekbar Width preset); the Band Width option scales and
    // re-centers it on the seekbar's horizontal axis. Y follows seekbar_position.
    if (properties.waveform_show.enabled) {
        const waveH = Math.max(20, Math.min(Math.max(20, contentH - 4), Math.round(contentH * (properties.waveform_height_pct.value / 100))));
        const waveW = Math.max(8, Math.round(sbW * Math.max(10, Math.min(100, properties.waveform_width_pct.value)) / 100));
        const waveX = sbX + Math.round((sbW - waveW) / 2);
        zones.waveform = {
            x: waveX,
            y: Math.max(contentTop, Math.min(contentBottom - waveH,
                contentTop + Math.round(contentH * properties.seekbar_position.value / 100) - Math.round(waveH / 2))),
            w: waveW,
            h: waveH
        };
        if (splitTimeReserve > 0) {
            zones.timeLeft.x = waveX - timeLabelGap - timeLabelW;
            zones.timeLeft.y = zones.waveform.y;
            zones.timeLeft.h = waveH;
            zones.timeRight.x = waveX + waveW + timeLabelGap;
            zones.timeRight.y = zones.waveform.y;
            zones.timeRight.h = waveH;
        }
    }

    // --- Spectrum Analyzer zone (full-width strip at the bottom of the panel) ---
    // Independent visualization: shows alongside the seekbar/waveform, not instead of.
    // Uses the full panel width pinned to the bottom edge, with a configurable height.
    // The Position option was removed in 12.7 - bottom is the only position.
    if (properties.spectrum_enabled.enabled) {
        const specH = _scale(properties.spectrum_height.value);
        const specW = Math.max(0, ww);
        zones.spectrum = {
            x: 0,
            y: Math.max(0, wh - specH),
            w: specW,
            h: specH
        };
    }

    return zones;
}

// ============================================================================
// PANEL CLASS (inlined from panel.js - essential methods only)
// ============================================================================
function _panel() {
    this.item_focus_change = () => {
        if (this.metadb_func) {
            if (this.selection.value == 0) {
                this.metadb = fb.IsPlaying ? fb.GetNowPlaying() : fb.GetFocusItem();
            } else {
                this.metadb = fb.GetFocusItem();
            }
            on_metadb_changed();
        if (!this.metadb) {
            _ttSafe('');
        }
        }
    }

    this.size = () => {
        this.w = window.Width;
        this.h = window.Height;
    }

    this.tf = (t) => {
        if (!this.metadb) {
            return '';
        }
        if (!this.tfo[t]) {
            this.tfo[t] = fb.TitleFormat(t);
        }
        const path = this.tfo['$if2(%__@%,%path%)'].EvalWithMetadb(this.metadb);
        if (fb.IsPlaying && (path.startsWith('http') || path.startsWith('mms'))) {
            return this.tfo[t].Eval();
        } else {
            return this.tfo[t].EvalWithMetadb(this.metadb);
        }
    }

    // Stub for color changes (called by on_colours_changed)
    this.colors_changed = () => {};

    // Stub for right-click on rating (called by on_mouse_rbtn_up)
    this.rbtn_up = (x, y, ratingObj) => {
        // Default: no menu action
        return false;
    }

    window.DlgCode = DLGC_WANTALLKEYS;
    this.fonts = {};
    this.colors = {};
    this.w = 0;
    this.h = 0;
    this.metadb = fb.GetFocusItem();
    this.metadb_func = typeof on_metadb_changed == 'function';
    this.fonts.sizes = [10, 12, 14, 16];
    this.fonts.size = new _p('FLUENT.PANEL.FONTS.SIZE', 12);
    if (this.metadb_func) {
        this.selection = new _p('FLUENT.PANEL.SELECTION', 0);
    }
    this.list_objects = [];
    this.text_objects = [];
    this.tfo = {
        '$if2(%__@%,%path%)' : fb.TitleFormat('$if2(%__@%,%path%)')
    };
}

// ============================================================================
// RATING MODULE (foo_playcount only)
// ============================================================================
// Re-entrancy guard for the live rating read. panel.metadb.RefreshStats() is a
// documented source of on_metadb_changed(fromhook) notifications; without this
// guard, metadb_changed → RefreshStats → on_metadb_changed → metadb_changed → …
// amplified itself into an unbounded hook storm that froze foobar2000 (8.1).
let g_inRatingSync = false;

function _rating(x, y, size, color) {
    /**
     * Draws the five stars.
     * @param {object} gr Graphics context
     * @param {number} [alpha=255] Auto-hide fade opacity (13.6). Passed into _drawImage's
     *     own alpha slot so the cached glyph bitmaps are never rebuilt per fade step.
     */
    this.paint = (gr, alpha = 255) => {
        if (!panel.metadb || this.h <= 0) return;
        const value = this.hover ? this.hrating : this.rating;
        for (let i = 0; i < this.get_max(); i++) {
            const filled = i + 1 <= value;
            const star = _chrToImgCached(filled ? chara.rating_on : chara.rating_off,
                filled ? this.color : this.idle_color, this.font);
            if (star) _drawImage(gr, star, this.x + (i * this.h), this.y, this.h, this.h, undefined, undefined, alpha);
        }
    }

    /**
     * Re-reads the displayed track's rating and repaints the stars.
     * @param {boolean} [refreshStats=true] - When true, RefreshStats()es the
     *     metadb's statistics snapshot before evaluating %rating% (needed when
     *     the rating changed outside a foo_playcount hook, e.g. via a cross-panel
     *     notification). MUST be false on hook-driven updates: a hook means the
     *     DB already changed, and RefreshStats() would re-fire the hook
     *     (the unbounded metadb_changed → RefreshStats → on_metadb_changed → …
     *     loop that froze foobar2000 in 8.1). A g_inRatingSync guard backstops
     *     the whole body so a refresh inside can never re-enter it.
     *
     * Hover state (7.13): hover/hrating are POINTER-OWNED preview state. A
     * rating re-read must never clobber them — hooks now arrive regularly
     * (2nd Playlist's visible-window rating poll RefreshStats()es every tick,
     * and each RefreshStats emits a hook), so the previous unconditional
     * `hover = false; hrating = rating` made the hover preview flicker off
     * and back on. The preview is reset ONLY when the displayed track
     * actually changed; while the pointer is over the stars, hrating keeps
     * the preview value and only the underlying rating is refreshed.
     */
    this.metadb_changed = (refreshStats = true) => {
        if (g_inRatingSync) return;
        // Track-change detector: only a different displayed track may reset
        // the hover preview (it belongs to the previous track's stars).
        const curPath = panel.metadb ? panel.metadb.Path : '';
        const trackChanged = (curPath !== this._hoverTrackPath);
        this._hoverTrackPath = curPath;
        if (panel.metadb) {
            if (trackChanged) {
                this.hover = false;
            }
            g_inRatingSync = true;
            try {
                if (refreshStats) {
                    try { panel.metadb.RefreshStats(); } catch (e) {}
                }
                this.rating = this.get_rating();
                // While hovering, hrating is the pointer's preview — do not
                // sync it to the DB value; the preview repaints correctly
                // against the fresh rating on the next mouse move anyway.
                if (!this.hover) {
                    this.hrating = this.rating;
                }
                this.tiptext = panel.tf('Rate "%title%" by "%artist%".');
            } finally {
                g_inRatingSync = false;
            }
        }
        // Band-scoped repaint: the stars only occupy the rating zone. Falls back
        // to a full repaint while the zone is still dynamic (position 3 is set
        // by buttons.update()) so the stars are never left stale on screen.
        if (this.w > 0 && this.h > 0 && this.x > 0) {
            window.RepaintRect(this.x, this.y, this.w, this.h);
        } else {
            window.Repaint();
        }
    }

    this.trace = (x, y) => {
        return x > this.x && x < this.x + this.w && y > this.y && y < this.y + this.h;
    }

    this.move = (x, y) => {
        if (this.trace(x, y)) {
            if (panel.metadb) {
                _ttSafe(this.tiptext);
                this.hover = true;
                this.hrating = Math.ceil((x - this.x) / this.h);
                window.RepaintRect(this.x, this.y, this.w, this.h);
            }
            return true;
        } else {
            // false: the move-driven path must not clear the shared tooltip - widgets
            // routed AFTER rating in on_mouse_move own it by then (13.6).
            this.leave(false);
            return false;
        }
    }

    // clearTooltip=false on the move-driven path so a rating leave cannot wipe the
    // tooltip a later-routed widget (buttons, volume) just set; the end-of-move clear
    // and on_mouse_leave handle the arbitration instead (13.6).
    this.leave = (clearTooltip = true) => {
        if (this.hover) {
            if (clearTooltip) _ttSafe('');
            this.hover = false;
            window.RepaintRect(this.x, this.y, this.w, this.h);
        }
    }

    this.lbtn_up = (x, y) => {
        if (this.trace(x, y)) {
            if (panel.metadb) {
                this.set_rating();
            }
            return true;
        } else {
            return false;
        }
    }

    this.rbtn_up = (x, y) => {
        // No menu options for foo_playcount only mode
    }

    this.rbtn_up_done = (idx) => {
        // No menu options for foo_playcount only mode
    }

    this.get_rating = () => {
        // foo_playcount mode only
        return panel.tf('$if2(%rating%,0)');
    }

    this.set_rating = () => {
        // foo_playcount mode only.
        // Toggle semantics: clicking the star that is already the active rating
        // clears the rating, so the value actually being APPLIED is 0 there.
        // (8.1 fix: the broadcast used to carry this.hrating — the PRE-toggle
        // value — even when clearing, so 2nd Playlist re-issued the rating
        // command with the old value and the clear was silently reverted. That
        // was the rating "conflict" between the two panels.)
        const clearing = (this.hrating == this.rating);
        const target = clearing ? 0 : this.hrating;
        // flags = 8 (flag_view_full): the command also runs when the user has
        // hidden the Playback Statistics entries from the context menu. Flags = 0
        // would additionally vary with the SHIFT key.
        let ok = true;
        try {
            ok = fb.RunContextCommandWithMetadb(
                'Playback Statistics/Rating/' + (clearing ? '<not set>' : target),
                panel.metadb, 8);
        } catch (e) { ok = false; }
        if (ok === false) {
            _ttSafe('Rating could not be set (Playback Statistics command unavailable)');
        }
        // Optimistic local update — the context command is asynchronous, so the
        // stars must not wait for a foo_playcount hook round-trip.
        this.rating = target;
        this.hrating = target;
        this.hover = false;
        window.RepaintRect(this.x, this.y, this.w, this.h);
        window.SetTimeout(() => {
            if (panel.metadb) {
                this.metadb_changed(false);
            }
        }, 300);
    }

    this.get_max = () => {
        return 5; // foo_playcount is limited to 5 stars
    }

    this.x = x;
    this.y = y;
    this.h = _scale(size);
    this.w = this.h * this.get_max();
    this.color = color;
    // Same glyph set, font and cached-bitmap path as the control bar buttons.
    this.font = gdi.Font('Segoe Fluent Icons', 72);
    // Unrated stars: the panel's effective text color at reduced alpha, refreshed per
    // frame by on_paint because it follows the accent/adaptive-text color.
    this.idle_color = 0;
    this.hover = false;
    this.rating = 0;
    this.hrating = 0;
}

// ============================================================================
// LAST.FM UNIFIED MODULE
// ============================================================================

/**
 * Cleans a string to be used as a Last.fm username (alphanumeric, spaces, hyphens, underscores)
 * @param {string} str - Input string to clean
 * @returns {string} Cleaned string safe for Last.fm username
 */
function cleanKey(str) { return str.replace(/[^\w\d\s\-_.]/g, '').trim(); }

/**
 * Builds a normalized artist|title lookup key so keys built from
 * user.getRecentTracks responses match keys built from track tags / handles.
 * Folds case, whitespace, diacritics and punctuation.
 * @param {string} str - Artist or title string
 * @returns {string} Normalized key fragment
 */
function _normKey(str) {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^\w\s]|_/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Formats a Last.fm scrobble timestamp (unix seconds) as human-readable local
 * time "YYYY-MM-DD HH:MM:SS". Non-numeric input (e.g. an already-formatted
 * timestamp read back from tags) is returned unchanged, so re-syncing tracks
 * written by earlier versions never mangles stored values.
 * @param {string|number} uts - Unix timestamp in seconds (or formatted string)
 * @returns {string} Formatted timestamp or the original value
 */
function _formatTimestamp(uts) {
    const s = String(uts || '');
    if (!/^\d+$/.test(s)) return s;
    const d = new Date(parseInt(s, 10) * 1000);
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
        ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}

/**
 * True when a POST that reported HTTP success was also accepted by Last.fm.
 * The API reports failures (bad session key, rate limit, ...) in a JSON body
 * with an "error" member while the HTTP request itself succeeds.
 * @param {boolean} success - HTTP-level result
 * @param {string} response_text - Response body
 * @returns {boolean} True when the call really succeeded
 */
function _lastFmResponseOk(success, response_text) {
    if (!success) return false;
    try {
        return !JSON.parse(response_text).error;
    } catch (e) {
        return false;
    }
}

/**
 * Last.fm unified module for authentication, scrobbling, and metadata sync
 * @module LastFM
 */
const LastFM = {
    // Placeholders only. updateConfig() is the single loader: nothing reads
    // LastFM.config during module evaluation (getLastFmStatus / isLastFmConnected
    // are only reached from buttons.update and on_paint, both after init).
    config: {
        apiKey: 'YOUR_API_KEY_HERE',
        apiSecret: 'YOUR_API_SECRET_HERE',
        sessionKey: '',
        username: '',
        authToken: '',
    },
    /**
     * Normalizes an HttpTask Result Promise into the success/body shape used by
     * the Last.fm handlers, without ever rejecting.
     * @param {HttpTask} task - Task returned by http.RequestAsync
     * @returns {Promise.<{success:boolean,status:number,responseText:string,aborted:boolean}>}
     */
    _requestResult(task) {
        return task.Result.then(function(response) {
            return {
                success: response.Status >= 200 && response.Status < 300,
                status: response.Status,
                responseText: typeof response.Body === 'string' ? response.Body : '',
                aborted: false
            };
        }, function(err) {
            return {
                success: false,
                status: (err && typeof err.Status === 'number') ? err.Status : 0,
                responseText: '',
                aborted: !!(err && err.name === 'AbortError')
            };
        });
    },
    /**
     * Generates MD5 signature for Last.fm API authentication
     * @param {Object} params - API parameters (excluding api_sig and format)
     * @returns {string} MD5 hash signature
     */
    getSignature(params) {
        const sortedKeys = Object.keys(params).sort();
        let str = "";
        for (let i = 0; i < sortedKeys.length; i++) {
            const key = sortedKeys[i];
            if (key === "format" || key === "callback") continue;
            str += key + params[key].toString();
        }
        str += this.config.apiSecret;
        this._log("Signature: " + str.replace(this.config.apiSecret, "***"));
        return utils.MD5(str).toLowerCase();
    },
    /**
     * Makes an authenticated request to Last.fm API
     * @param {string} method - Last.fm API method name
     * @param {Object} params - Method parameters
     * @param {boolean} isPost - Whether to use POST (true) or GET (false)
     * @returns {?Promise.<{success:boolean,status:number,responseText:string,aborted:boolean}>} Request result Promise, or null when the request cannot be sent
     */
    callLastFM(method, params, isPost) {
        if (this.config.apiKey === 'YOUR_API_KEY_HERE') {
            this._log("ERROR: API Key not configured");
            return null;
        }
        params.method = method;
        params.api_key = this.config.apiKey;
        if (this.config.sessionKey && method !== 'auth.getToken' && method !== 'auth.getSession') {
            params.sk = this.config.sessionKey;
        }
        params.api_sig = this.getSignature(params);
        params.format = 'json';
        let url = "https://ws.audioscrobbler.com/2.0/";
        const options = { Method: isPost ? 'POST' : 'GET', Timeout: 60000 };
        if (isPost) {
            if (method !== 'auth.getSession' && method !== 'auth.getToken' && !this.config.sessionKey) {
                this._log("ERROR: Session key required for " + method);
                return null;
            }
            let postData = "";
            for (let p in params) postData += (postData ? "&" : "") + p + "=" + encodeURIComponent(params[p]);
            options.Headers = { "Content-Type": "application/x-www-form-urlencoded" };
            options.Body = postData;
            this._log("POST " + method);
        } else {
            url += "?";
            for (let p in params) url += (url.endsWith("?") ? "" : "&") + p + "=" + encodeURIComponent(params[p]);
            this._log("GET " + method + " | " + url);
        }
        let task;
        try {
            task = http.RequestAsync(url, options);
        } catch (e) {
            this._log("ERROR: Request could not start: " + (e && e.message ? e.message : e));
            return null;
        }
        return this._requestResult(task);
    },
    /**
     * Logs a debug message if debug mode is enabled
     * @param {string} msg - Message to log
     */
    _log(msg) { if (debugMode) console.log("[Last.fm] " + msg); },

    /**
     * Initiates Last.fm authentication flow (Step 1: Get Token)
     * @returns {?HttpTask} The running request, or null on error
     */
    requestAuthToken() {
        LastFM._log("requestAuthToken called");
        LastFM._log("API Key: " + this.config.apiKey);
        LastFM._log("API Secret: " + (this.config.apiSecret ? this.config.apiSecret.substring(0, 4) + "..." : "NOT SET"));
        if (this.config.apiKey === 'YOUR_API_KEY_HERE') {
            fb.ShowPopupMessage("Please configure your API Key first (run 'Begin Authentication Wizard').", "Last.fm Auth Error");
            return null;
        }
        const url = `https://ws.audioscrobbler.com/2.0/?method=auth.getToken&api_key=${this.config.apiKey}&format=json`;
        LastFM._log("Requesting token from: " + url);
        let task;
        try {
            task = http.RequestAsync(url, { Method: 'GET', Timeout: 60000 });
        } catch (e) {
            LastFM._log("HTTP request failed: " + (e && e.message ? e.message : e));
            authWizardActive = false;
            return null;
        }
        LastFM._log("HTTP request started");
        task.Result.then((response) => {
            const success = response.Status >= 200 && response.Status < 300;
            const response_text = typeof response.Body === 'string' ? response.Body : '';
            LastFM._log("auth1 response received: status=" + response.Status);
            if (!success) {
                LastFM._log("HTTP request failed");
                authWizardActive = false;
                return;
            }
            try {
                LastFM._log("Response text: " + response_text);
                if (response_text === "200" || response_text === "OK") {
                    LastFM._log("Error: Received status code instead of response body");
                    fb.ShowPopupMessage("HTTP request returned status code instead of response body. Please check your network connection.", "Last.fm Auth Error");
                    authWizardActive = false;
                    return;
                }
                const json = JSON.parse(response_text);
                if (json.token) {
                    LastFM.config.authToken = json.token.trim();
                    window.SetProperty('LastFM.AuthToken', json.token);
                    LastFM._log("Token acquired: " + json.token);
                    const url = `https://www.last.fm/api/auth/?api_key=${LastFM.config.apiKey}&token=${json.token}`;
                    LastFM._log("Opening browser with URL: " + url);
                    _runUrl(url);
                    if (authWizardActive) {
                        fb.ShowPopupMessage("The Last.fm authorization page opened in your browser. Click 'Allow', then the setup will complete automatically.", "Last.fm Authentication");
                        startAuthSessionPolling();
                    } else {
                        fb.ShowPopupMessage("Authorization page opened in browser. Authorize the app, then run authentication again to finish.", "Last.fm Authorization");
                    }
                } else if (json.error) {
                    authWizardActive = false;
                    fb.ShowPopupMessage("Last.fm auth error: " + json.message, "Last.fm Authentication");
                    LastFM._log("Auth error: " + json.message);
                }
            } catch (e) {
                authWizardActive = false;
                LastFM._log("Auth Error: " + e);
                fb.ShowPopupMessage("Failed to parse Last.fm response: " + e.message, "Last.fm Auth Error");
            }
        }, (err) => {
            LastFM._log("HTTP request failed: " + (err && err.message ? err.message : err));
            authWizardActive = false;
        });
        return task;
    },

    /**
     * Completes Last.fm authentication (Step 2: Get Session Key)
     * @returns {?HttpTask} The running request, or null on error
     */
    requestSessionKey() {
        if (!this.config.authToken) {
            fb.ShowPopupMessage("Please run 'Begin Authentication Wizard' first to obtain a token.", "Last.fm Auth Error");
            return null;
        }
        if (!this.config.apiSecret || this.config.apiSecret === 'YOUR_API_SECRET_HERE') {
            fb.ShowPopupMessage("Please configure your API Secret first (run 'Begin Authentication Wizard').", "Last.fm Auth Error");
            return null;
        }

        const currentToken = window.GetProperty('LastFM.AuthToken', this.config.authToken).trim();
        if (!currentToken) {
            fb.ShowPopupMessage("Authentication token is missing. Please run 'Begin Authentication Wizard' again and wait for the token to be acquired.", "Auth Error");
            this._log("Session request aborted. No token found in properties.");
            return null;
        }

        this._log("Attempting to complete authentication with token: " + currentToken.substring(0, 8) + "...");
        const sessionParams = {
            method: 'auth.getSession',
            api_key: this.config.apiKey,
            token: currentToken
        };
        sessionParams.api_sig = this.getSignature(sessionParams);
        this._log("Session signature computed: " + sessionParams.api_sig.substring(0, 8) + "...");

        let sessionUrl = `https://ws.audioscrobbler.com/2.0/?format=json&method=auth.getSession&api_key=${this.config.apiKey}&token=${currentToken}&api_sig=${sessionParams.api_sig}`;
        this._log("GET auth.getSession (polling: " + (authPollTimer ? "active" : "single") + ")");
        let task;
        try {
            task = http.RequestAsync(sessionUrl, { Method: 'GET', Timeout: 60000 });
        } catch (e) {
            this._log("Session request failed to start: " + (e && e.message ? e.message : e));
            if (!authPollTimer) authWizardActive = false;
            return null;
        }
        authPollTask = task;
        this._log("Session request started");
        task.Result.then((response) => {
            if (authPollTask === task) authPollTask = null;
            const success = response.Status >= 200 && response.Status < 300;
            const response_text = typeof response.Body === 'string' ? response.Body : '';
            if (!success) {
                LastFM._log("auth2 network failure (polling: " + (authPollTimer ? "active" : "inactive") + ")");
                if (!authPollTimer) authWizardActive = false;
                return;
            }
            try {
                const json = JSON.parse(response_text);
                if (json.session && json.session.key) {
                    LastFM.config.sessionKey = json.session.key;
                    window.SetProperty('LastFM.SessionKey', json.session.key);
                    LastFM.config.username = json.session.name;
                    window.SetProperty('LastFM.Username', json.session.name);
                    LastFM._log("Session key obtained for user: " + json.session.name);
                    fb.ShowPopupMessage("Authenticated as " + json.session.name, "Last.fm Authentication");
                    // Update status indicator immediately after authentication
                    buttons.update();
                    window.Repaint();
                    stopAuthSessionPolling();
                    authWizardActive = false;
                } else if (json.error) {
                    // Expected while polling ("Unauthorized Token" until the user
                    // clicks Allow in the browser): log only, keep retrying.
                    LastFM._log("Auth polling: error " + json.error + " - " + (json.message || "waiting for user authorization"));
                    if (!authPollTimer) {
                        authWizardActive = false;
                        fb.ShowPopupMessage("Last.fm auth error: " + json.message, "Last.fm Authentication");
                    }
                }
            } catch (e) {
                LastFM._log("Auth Error: " + e);
                if (!authPollTimer) authWizardActive = false;
            }
        }, (err) => {
            if (authPollTask === task) authPollTask = null;
            if (err && err.name === 'AbortError') {
                LastFM._log("auth2 request cancelled");
                return;
            }
            LastFM._log("auth2 network failure (polling: " + (authPollTimer ? "active" : "inactive") + ")");
            if (!authPollTimer) authWizardActive = false;
        });
        return task;
    },

    /**
     * Updates Last.fm configuration from foobar2000 properties
     */
    updateConfig() {
        this.config.apiKey = window.GetProperty('LastFM.APIKey', 'YOUR_API_KEY_HERE');
        this.config.apiSecret = window.GetProperty('LastFM.APISecret', 'YOUR_API_SECRET_HERE');
        this.config.sessionKey = window.GetProperty('LastFM.SessionKey', '');
        this.config.username = cleanKey(window.GetProperty('LastFM.Username', ''));
        this.config.authToken = window.GetProperty('LastFM.AuthToken', '');
    }
};
// Wizard state: true while the sequential authentication flow is in progress
let authWizardActive = false;

// Session-completion polling state (replaces the gating InputBox at the
// browser-authorization step, which had no real text input to collect)
const AUTH_POLL_INTERVAL = 4000;       // ms between session attempts
const AUTH_POLL_MAX_ATTEMPTS = 20;     // ~80s total before timeout

// Scrobble history cache limits (persistent artist|title -> first/last map)
const SCROBBLE_CACHE_MAX_ENTRIES = 5000;   // cap cached tracks (property size)
const SCROBBLE_CACHE_MAX_PAGES = 1000;     // safety cap for full builds (~200k scrobbles)
const SCROBBLE_CACHE_PAGE_DELAY = 100;     // ms between page fetches (keep UI/API friendly)
let authPollTimer = null;
let authPollTask = null;
let authPollAttempts = 0;

/**
 * Polls Last.fm for the session key until the user authorizes in the browser
 * (auth.getSession succeeds) or the attempt budget is exhausted.
 */
function startAuthSessionPolling() {
    stopAuthSessionPolling();
    authPollAttempts = 0;
    const poll = () => {
        // Never overlap a request still in flight from the previous tick.
        if (authPollTask) return;
        authPollAttempts++;
        if (authPollAttempts > AUTH_POLL_MAX_ATTEMPTS) {
            fb.ShowPopupMessage("Last.fm authorization timed out. Run 'Begin Authentication Wizard' again after allowing access in your browser.", "Last.fm Authentication");
            stopAuthSessionPolling();
            authWizardActive = false;
            return;
        }
        LastFM.requestSessionKey();
    };
    poll();                                  // immediate first attempt
    authPollTimer = window.SetInterval(poll, AUTH_POLL_INTERVAL);
}

/**
 * Stops the session-completion polling loop and cancels any in-flight poll request.
 */
function stopAuthSessionPolling() {
    if (authPollTimer) { window.ClearInterval(authPollTimer); authPollTimer = null; }
    if (authPollTask) {
        const task = authPollTask;
        authPollTask = null;
        try { task.Abort(); } catch (e) { /* already settled */ }
    }
}

/**
 * Sequential Last.fm authentication wizard.
 * Chains modal dialogs automatically: API Key -> API Secret -> request token
 * (opens browser) -> request session. Username is auto-captured from the
 * session response. Aborts gracefully on any canceled/empty prompt.
 */
function startLastFmAuthWizard() {
    const k = utils.InputBox(window.ID, "Enter your Last.fm API Key:", "Last.fm Authentication", LastFM.config.apiKey);
    if (!k || !k.trim() || k.trim() === 'YOUR_API_KEY_HERE') {
        fb.ShowPopupMessage("Last.fm API Key is required to continue setup.", "Last.fm Authentication");
        return;
    }
    LastFM.config.apiKey = k.trim();
    window.SetProperty('LastFM.APIKey', k.trim());

    const sec = utils.InputBox(window.ID, "Enter your Last.fm API Secret:", "Last.fm Authentication", LastFM.config.apiSecret);
    if (!sec || !sec.trim() || sec.trim() === 'YOUR_API_SECRET_HERE') {
        fb.ShowPopupMessage("Last.fm API Secret is required to continue setup.", "Last.fm Authentication");
        return;
    }
    LastFM.config.apiSecret = sec.trim();
    window.SetProperty('LastFM.APISecret', sec.trim());

    authWizardActive = true;
    stopAuthSessionPolling();
    LastFM.requestAuthToken();
}

/**
 * Last.fm Scrobbler module for track scrobbling, metadata sync, and playback tracking
 * @module LastFM.Scrobbler
 */
LastFM.Scrobbler = {
    config: { scrobbleEnabled: true, updateNowPlaying: true, scrobbleThreshold: 50, scrobbleMaxTime: 240, skipQuery: "%path% HAS podcast OR %genre% IS Audiobook", syncPlaycountTag: 'FCL_LASTFM_PLAYCOUNT', syncLovedTag: 'FCL_LOVED', syncFirstPlayedTag: 'FCL_FIRST_PLAYED', syncLastPlayedTag: 'FCL_LAST_PLAYED', trackScrobblesMaxPages: 20 },
        state: { curHandle: null, timePlayed: 0, hasScrobbled: false, hasUpdatedNowPlaying: false, scrobbleCache: [], statusText: "Ready", batchSyncQueue: [], currentBatchHandle: null, lastOfflineSubmitMinute: -1, skipQueryMatch: false, offlineSubmitting: false, historyCache: null, cacheTimer: null, cachePulling: false, cachePage: 1, cacheTotalPages: 1, cacheWatermark: 0 },
    
    /**
     * Initializes scrobbler configuration from foobar2000 properties
     */
    init() {
        this.config.scrobbleEnabled = window.GetProperty('Scrobble.Enabled', true);
        this.config.updateNowPlaying = window.GetProperty('Scrobble.UpdateNowPlaying', true);
        // Read once and clamped in place: a second read for the clamp cost a
        // property lookup on every panel load.
        this.config.scrobbleThreshold = Math.max(10, Math.min(100, window.GetProperty('Scrobble.ThresholdPct', 50)));
        this.config.scrobbleMaxTime = window.GetProperty('Scrobble.MaxTimeSeconds', 240);
        this.config.skipQuery = window.GetProperty('Scrobble.SkipQuery', "%path% HAS podcast OR %genre% IS Audiobook");
        this.config.syncPlaycountTag = window.GetProperty('Sync.PlaycountTag', 'FCL_LASTFM_PLAYCOUNT');
        this.config.syncLovedTag = window.GetProperty('Sync.LovedTag', 'FCL_LOVED');
        this.config.syncFirstPlayedTag = window.GetProperty('Sync.FirstPlayedTag', 'FCL_FIRST_PLAYED');
        this.config.syncLastPlayedTag = window.GetProperty('Sync.LastPlayedTag', 'FCL_LAST_PLAYED');
        this.config.trackScrobblesMaxPages = Math.max(1, window.GetProperty('Sync.TrackScrobblesMaxPages', 20));
        // Parsed only when something is queued - JSON.parse of a populated cache is
        // not cheap. Guarded because this runs during panel init: a corrupt
        // Internal.OfflineCache would otherwise take the whole panel down with it.
        const offline = window.GetProperty('Internal.OfflineCache', '[]');
        try {
            this.state.scrobbleCache = (offline && offline !== '[]') ? JSON.parse(offline) : [];
        } catch (e) {
            this.state.scrobbleCache = [];
            window.SetProperty('Internal.OfflineCache', '[]');
        }
    },
    /**
     * Validates if current track should be scrobbled based on playback time and filters.
     * The skip query is NOT evaluated here (7.9): it cannot change mid-track, so it
     * is resolved once per track in on_playback_new_track and cached in
     * state.skipQueryMatch. Previously fb.GetQueryItems was parsed and run every
     * playback-time tick (~1/s) for as long as the track played.
     */
    validatePlayback() {
        if (!this.state.curHandle || !this.config.scrobbleEnabled || this.state.hasScrobbled) return;
        if (this.state.skipQueryMatch) return;
        const length = this.state.curHandle.Length;
        if (length < 30) return;
        const threshold = Math.min(this.config.scrobbleMaxTime, length * (this.config.scrobbleThreshold / 100));
        if (this.state.timePlayed >= threshold) { this.doScrobble(this.state.curHandle); }
    },
    /**
     * Evaluates the scrobble skip query once per track (7.9). A result of true
     * means "this track matches the skip query" and should not be scrobbled.
     * @param {FbMetadbHandle} handle - Track handle to test
     * @returns {boolean} True when the track matches the skip query
     */
    evalSkipQuery(handle) {
        if (!this.config.skipQuery || !handle) return false;
        try {
            const skip = fb.GetQueryItems(new FbMetadbHandleList(handle), this.config.skipQuery);
            return !!(skip && skip.Count > 0);
        } catch (e) { return false; }
    },
    /**
     * Submits a scrobble to Last.fm for the current track
     * @param {FbMetadbHandle} handle - Track handle to scrobble
     */
    doScrobble(handle) {
        this.state.hasScrobbled = true;
        const timestamp = Math.floor(Date.now() / 1000);
        const artist = getTF("%artist%").EvalWithMetadb(handle);
        const title = getTF("%title%").EvalWithMetadb(handle);
        const album = getTF("%album%").EvalWithMetadb(handle);
        const params = { artist: artist, track: title, timestamp: timestamp };
        if (album) params.album = album;
        LastFM._log(`Scrobble: ${artist} - ${title} | Album: ${album || 'N/A'} | TS: ${timestamp}`);
        const request = LastFM.callLastFM('track.scrobble', params, true);
        if (!request) {
            this._cacheScrobble(params, 'Scrobble could not be sent');
        } else {
            LastFM._log('Scrobble submitted successfully.');
            request.then((result) => {
                if (!_lastFmResponseOk(result.success, result.responseText)) {
                    this._cacheScrobble(params, 'Scrobble failed to send');
                }
            });
        }
    },
    /**
     * Appends one scrobble to the offline cache and persists it.
     * @param {Object} item - Scrobble parameters
     * @param {string} reason - Log prefix
     */
    _cacheScrobble(item, reason) {
        this.state.scrobbleCache.push(item);
        window.SetProperty('Internal.OfflineCache', JSON.stringify(this.state.scrobbleCache));
        LastFM._log(`${reason} - added to offline cache (size: ${this.state.scrobbleCache.length}).`);
    },
    /**
     * Updates "Now Playing" status on Last.fm
     * @param {FbMetadbHandle} handle - Track handle to update
     */
    doUpdateNowPlaying(handle) {
        if (!this.config.updateNowPlaying || this.state.hasUpdatedNowPlaying) return;
        this.state.hasUpdatedNowPlaying = true;
        const artist = getTF("%artist%").EvalWithMetadb(handle);
        const title = getTF("%title%").EvalWithMetadb(handle);
        LastFM._log(`Now Playing: ${artist} - ${title}`);
        const request = LastFM.callLastFM('track.updateNowPlaying', { artist: artist, track: title }, true);
        LastFM._log(`Now Playing request: ${request ? 'sent' : 'not sent'} (session: ${LastFM.config.sessionKey ? 'present' : 'missing'})`);
    },
    /**
     * Submits cached scrobbles to Last.fm when connection is available
     */
    submitOfflineCache() {
        // One upload in flight at a time: the entry now stays in the cache until
        // Last.fm confirms it, so starting a second request would send it twice.
        if (this.state.offlineSubmitting) return;
        if (this.state.scrobbleCache.length === 0 || !LastFM.config.sessionKey) return;
        LastFM._log(`Attempting to submit ${this.state.scrobbleCache.length} cached scrobbles...`);
        const item = this.state.scrobbleCache[0];
        const request = LastFM.callLastFM('track.scrobble', item, true);
        if (!request) return;   // still cached; retried on the next playback tick
        this.state.offlineSubmitting = true;
        request.then((result) => {
            this.state.offlineSubmitting = false;
            const ok = _lastFmResponseOk(result.success, result.responseText);
            if (ok) {
                const idx = this.state.scrobbleCache.indexOf(item);
                if (idx !== -1) this.state.scrobbleCache.splice(idx, 1);
                window.SetProperty('Internal.OfflineCache', JSON.stringify(this.state.scrobbleCache));
                LastFM._log(`Cached scrobble accepted; ${this.state.scrobbleCache.length} left in the cache.`);
            } else {
                LastFM._log('Cached scrobble not accepted - kept for the next attempt.');
            }
        });
    },
    /**
     * Loads the persistent scrobble history cache (artist|title -> {f,l}).
     * Lazily parsed from the Sync.ScrobbleCache property and cached in state.
     * @returns {{newestUts:number, map:Object}} Cache object
     */
    _loadHistoryCache() {
        if (this.state.historyCache) return this.state.historyCache;
        let cache = { newestUts: 0, map: {} };
        try {
            const raw = JSON.parse(window.GetProperty('Sync.ScrobbleCache', '{}'));
            if (raw && raw.map && typeof raw.map === 'object') {
                cache = { newestUts: parseInt(raw.newestUts, 10) || 0, map: raw.map };
            }
        } catch (e) {
            LastFM._log("Scrobble cache parse error (rebuilding): " + e.message);
        }
        this.state.historyCache = cache;
        return cache;
    },

    /**
     * Prunes the cache to SCROBBLE_CACHE_MAX_ENTRIES (keeping the most
     * recently played tracks) and persists it to the Sync.ScrobbleCache
     * property.
     */
    _saveHistoryCache() {
        const cache = this.state.historyCache;
        if (!cache) return;
        const keys = Object.keys(cache.map);
        if (keys.length > SCROBBLE_CACHE_MAX_ENTRIES) {
            keys.sort((a, b) => parseInt(cache.map[b].l, 10) - parseInt(cache.map[a].l, 10));
            for (let i = SCROBBLE_CACHE_MAX_ENTRIES; i < keys.length; i++) delete cache.map[keys[i]];
            LastFM._log(`Scrobble cache pruned to ${SCROBBLE_CACHE_MAX_ENTRIES} entries`);
        }
        try {
            window.SetProperty('Sync.ScrobbleCache', JSON.stringify(cache));
        } catch (e) {
            LastFM._log("Scrobble cache save error: " + e.message);
        }
    },

    /**
     * Merges one scrobble (artist/title/uts) into the cache, tracking the
     * oldest (f) and newest (l) play per key plus the global newest watermark
     * used for incremental refreshes.
     */
    _cacheTouchScrobble(cache, artist, title, uts) {
        const key = _normKey(artist) + '|' + _normKey(title);
        const n = parseInt(uts, 10);
        const e = cache.map[key];
        if (!e) {
            cache.map[key] = { f: n, l: n };
        } else {
            if (n < e.f) e.f = n;
            if (n > e.l) e.l = n;
        }
        if (n > cache.newestUts) cache.newestUts = n;
    },

    /**
     * Starts a cache refresh. First run walks the full scrobble history;
     * subsequent runs stop as soon as a page reaches the cached watermark
     * (only new scrobbles are fetched) — the foo_enhanced_playcount
     * incremental-pull strategy.
     */
    startScrobbleCacheRefresh() {
        if (!LastFM.config.username) {
            fb.ShowPopupMessage("Set up Last.fm authentication first.", "Scrobble History Cache");
            return;
        }
        if (this.state.cachePulling) {
            fb.ShowPopupMessage("A scrobble cache refresh is already running.", "Scrobble History Cache");
            return;
        }
        const cache = this._loadHistoryCache();
        this.state.cachePulling = true;
        this.state.cachePage = 1;
        this.state.cacheTotalPages = 1;
        this.state.cacheWatermark = cache.newestUts || 0;
        this.state.statusText = cache.newestUts ? "Cache: refreshing..." : "Cache: building...";
        window.Repaint();
        LastFM._log(`Scrobble cache refresh started (watermark: ${this.state.cacheWatermark || 'none, full build'})`);
        this._fetchCachePage();
    },

    /**
     * Fetches one user.getRecentTracks page for the cache; the response is
     * handled directly when the request settles.
     */
    _fetchCachePage() {
        const page = this.state.cachePage;
        const request = LastFM.callLastFM('user.getRecentTracks', {
            user: LastFM.config.username,
            limit: '200',
            page: String(page)
        }, false);
        if (!request) {
            LastFM._log(`Scrobble cache: page ${page}/${this.state.cacheTotalPages} could not be requested`);
            this._handleCachePageResponse(false, '');
            return;
        }
        LastFM._log(`Scrobble cache: fetching page ${page}/${this.state.cacheTotalPages}`);
        request.then((result) => {
            this._handleCachePageResponse(result.success, result.responseText);
        });
    },

    /**
     * Processes one cache page: merges scrobbles into the cache, then either
     * schedules the next page or finishes (incremental stop when a page
     * reaches the cached watermark, or when totalPages / the page cap is hit).
     * @param {boolean} success - HTTP success flag
     * @param {string} response_text - Raw response body
     */
    _handleCachePageResponse(success, response_text) {
        if (!success) {
            LastFM._log("Scrobble cache refresh: page fetch failed, saving partial cache.");
            this._saveHistoryCache();
            this.state.cachePulling = false;
            this.state.statusText = "Cache Failed";
            window.SetTimeout(() => { this.state.statusText = "Ready"; window.Repaint(); }, 3000);
            window.Repaint();
            return;
        }
        let pageOldest = 0;
        try {
            const json = JSON.parse(response_text);
            const rt = json.recenttracks;
            const cache = this.state.historyCache;
            if (rt && rt.track) {
                const tracks = Array.isArray(rt.track) ? rt.track : [rt.track];
                for (let i = 0; i < tracks.length; i++) {
                    const t = tracks[i];
                    const uts = t.date && t.date.uts;
                    if (!uts) continue; // now-playing entries carry no date
                    const artist = (t.artist && (t.artist.name || t.artist['#text'])) || t.artist || '';
                    const n = parseInt(uts, 10);
                    this._cacheTouchScrobble(cache, artist, t.name || '', uts);
                    if (!pageOldest || n < pageOldest) pageOldest = n;
                }
            }
            if (rt && rt['@attr'] && rt['@attr'].totalPages) {
                this.state.cacheTotalPages = parseInt(rt['@attr'].totalPages, 10) || 1;
            }
        } catch (e) {
            LastFM._log("Scrobble cache parse error: " + e.message);
        }
        this.state.cachePage++;
        // Incremental stop: this page already reaches cached territory.
        const reachedWatermark = this.state.cacheWatermark > 0 && pageOldest > 0 && pageOldest <= this.state.cacheWatermark;
        const done = this.state.cachePage > this.state.cacheTotalPages
            || this.state.cachePage > SCROBBLE_CACHE_MAX_PAGES
            || reachedWatermark;
        if (!done) {
            this.state.statusText = "Cache: page " + (this.state.cachePage - 1) + "/" + this.state.cacheTotalPages;
            window.Repaint();
            // Small delay between pages keeps the API and UI responsive.
            this.state.cacheTimer = window.SetTimeout(() => {
                this.state.cacheTimer = null;
                this._fetchCachePage();
            }, SCROBBLE_CACHE_PAGE_DELAY);
            return;
        }
        this._saveHistoryCache();
        this.state.cachePulling = false;
        const entries = Object.keys(this.state.historyCache.map).length;
        LastFM._log(`Scrobble cache refresh complete: ${entries} tracks cached (${this.state.cachePage - 1} pages scanned, watermark ${this.state.historyCache.newestUts})`);
        this.state.statusText = "Cache: " + entries + " tracks";
        window.SetTimeout(() => { this.state.statusText = "Ready"; window.Repaint(); }, 3000);
        window.Repaint();
    },

    /**
     * Issues a user.getTrackScrobbles page request for a pending sync entry
     * (the targeted per-track endpoint foo_enhanced_playcount uses in
     * lastfm.cpp queryByTrack). The server filters to one artist+title, so
     * the response depends only on the track's own play count, not on the
     * user's total history size. Page 1 yields the newest scrobble (Last)
     * and @attr.totalPages lets us jump straight to the final page for the
     * oldest scrobble (First) — at most two requests per track.
     * @param {Object} entry - Pending sync task entry (stage 'tscrob')
     */
    _fetchTrackScrobblesPage(entry) {
        const artist = getTF("%artist%").EvalWithMetadb(entry.handle);
        const title = getTF("%title%").EvalWithMetadb(entry.handle);
        const request = LastFM.callLastFM('user.getTrackScrobbles', {
            user: LastFM.config.username,
            artist: artist,
            track: title,
            limit: '200',
            page: String(entry.tsPage)
        }, false);
        if (!request) {
            LastFM._log(`Track scrobbles: page ${entry.tsPage}/${entry.tsTotalPages} for "${entry.key}" could not be requested`);
            // Request could not start; fall through to the track.getInfo fetch
            this._finishTimestampScan(entry);
            return;
        }
        LastFM._log(`Track scrobbles: requesting page ${entry.tsPage}/${entry.tsTotalPages} for "${entry.key}"`);
        request.then((result) => {
            this._handleTrackScrobblesResponse(entry, result.success, result.responseText);
        });
    },

    /**
     * Parses a user.getTrackScrobbles response, updates First/Last
     * timestamps on the entry, and either jumps to the final page (for the
     * oldest scrobble) or moves on to the track.getInfo fetch.
     * @param {Object} entry - Pending sync task entry (stage 'tscrob')
     * @param {boolean} success - HTTP success flag
     * @param {string} response_text - Raw response body
     */
    _handleTrackScrobblesResponse(entry, success, response_text) {
        try {
            const json = JSON.parse(response_text);
            const ts = json.trackscrobbles;
            if (ts && ts.track) {
                const tracks = Array.isArray(ts.track) ? ts.track : [ts.track];
                for (let i = 0; i < tracks.length; i++) {
                    const uts = tracks[i].date && tracks[i].date.uts;
                    if (!uts) continue;
                    if (!entry.first || parseInt(uts, 10) < parseInt(entry.first, 10)) entry.first = String(uts);
                    if (!entry.last || parseInt(uts, 10) > parseInt(entry.last, 10)) entry.last = String(uts);
                }
            }
            if (ts && ts['@attr'] && ts['@attr'].totalPages) {
                entry.tsTotalPages = parseInt(ts['@attr'].totalPages, 10) || 1;
            }
        } catch (e) {
            LastFM._log("Track scrobbles parse error: " + e.message);
        }
        if (success && entry.tsPage === 1 && entry.tsTotalPages > 1) {
            // Jump straight to the final page for the oldest scrobble
            // (First Played) — one extra request regardless of history size.
            entry.tsPage = entry.tsTotalPages;
            this._fetchTrackScrobblesPage(entry);
            return;
        }
        if (!entry.first) {
            LastFM._log(`No scrobbles found for "${entry.key}" on Last.fm`);
        }
        this._finishTimestampScan(entry);
    },

    /**
     * Completes the timestamp resolution by fetching track.getInfo (for
     * playcount/loved) and carrying the resolved timestamps on the new entry.
     * @param {Object} entry - Pending sync task entry (stage 'tscrob')
     */
    _finishTimestampScan(entry) {
        const artist = getTF("%artist%").EvalWithMetadb(entry.handle);
        const title = getTF("%title%").EvalWithMetadb(entry.handle);
        LastFM._log(`Single sync: fetching track.getInfo for ${artist} - ${title} | First:${entry.first || 'N/A'} Last:${entry.last || 'N/A'}`);
        const infoEntry = { handle: entry.handle, batch: entry.batch, stage: 'info', first: entry.first, last: entry.last };
        const request = LastFM.callLastFM('track.getInfo', {
            artist: artist,
            track: title,
            username: LastFM.config.username,
            autocorrect: '1'
        }, false);
        if (!request) {
            LastFM._log('track.getInfo request could not be sent');
            if (entry.batch) this.processNextBatchItem();
            return;
        }
        LastFM._log('track.getInfo request started');
        request.then((result) => {
            this._handleTrackInfoResponse(infoEntry, result.success, result.responseText);
        });
    },

    /**
     * Applies a track.getInfo response and advances the batch (or resets the status text).
     * @param {Object} entry - Pending sync entry (stage 'info')
     * @param {boolean} success - HTTP success flag
     * @param {string} response_text - Raw response body
     */
    _handleTrackInfoResponse(entry, success, response_text) {
        const targetHandle = entry.handle;
        const isBatch = entry.batch;
        if (!targetHandle) {
            LastFM._log("Sync response: no target handle.");
            if (isBatch) this.processNextBatchItem();
            return;
        }
        try {
            LastFM._log("Sync response text length: " + (response_text ? response_text.length : 0) + " chars");
            const json = JSON.parse(response_text);
            if (json.track && !json.error) {
                LastFM._log(`API response full: ${JSON.stringify(json.track).substring(0, 500)}`);
                LastFM._log(`API fields: userplaycount=${json.track.userplaycount} userloved=${json.track.userloved} | Resolved First:${entry.first || 'N/A'} Last:${entry.last || 'N/A'}`);
                this._applyTrackMetadata(targetHandle, json, !isBatch, entry.first, entry.last);
            } else if (json.error) {
                LastFM._log(`API error ${json.error}: ${json.message || 'unknown'} - skipping track`);
            } else {
                LastFM._log("Sync response: unexpected JSON structure (no track, no error)");
            }
        } catch (e) {
            if (!isBatch) this.state.statusText = "Sync Error";
            LastFM._log("Sync parse error: " + e.message);
        }

        if (isBatch) {
            this.processNextBatchItem();
        } else {
            window.SetTimeout(() => { this.state.statusText = "Ready"; window.Repaint(); }, 3000);
            window.Repaint();
        }
    },

    /**
     * Starts the sync pipeline for a handle: scrobble history cache lookup /
     * user.getTrackScrobbles timestamp fetch, followed by a track.getInfo
     * fetch (playcount/loved).
     * @param {FbMetadbHandle} handle - Track handle to fetch
     * @param {boolean} batch - Whether part of a batch sync
     */
    _fetchInfoForHandle(handle, batch) {
        if (!handle) return;
        if (!LastFM.config.username) return;
        const artistTF = getTF("%artist%").EvalWithMetadb(handle);
        const titleTF = getTF("%title%").EvalWithMetadb(handle);
        const entry = {
            handle: handle,
            batch: !!batch,
            stage: 'tscrob',
            key: _normKey(artistTF) + '|' + _normKey(titleTF),
            first: '',
            last: '',
            tsPage: 1,
            tsTotalPages: 1
        };
        // Cache-first: a hit in the persistent scrobble history cache skips
        // the per-track API timestamp fetch entirely (instant timestamps).
        // Only cache misses fall back to the targeted endpoint fetch.
        const cache = this._loadHistoryCache();
        const hit = cache.map[entry.key];
        if (hit) {
            entry.first = String(hit.f);
            entry.last = String(hit.l);
            LastFM._log(`Scrobble cache hit for "${entry.key}" | First:${entry.first} Last:${entry.last}`);
            this._finishTimestampScan(entry);
            return;
        }
        this._fetchTrackScrobblesPage(entry);
    },
    /**
     * Syncs track metadata from Last.fm (playcount, loved status, timestamps)
     * @param {FbMetadbHandle} handle - Track handle to sync
     */
    syncMetadata(handle) {
        if (!handle || !LastFM.config.username) return;
        this.config.syncPlaycountTag = window.GetProperty('Sync.PlaycountTag', 'FCL_LASTFM_PLAYCOUNT');
        this.config.syncLovedTag = window.GetProperty('Sync.LovedTag', 'FCL_LOVED');
        this.config.syncFirstPlayedTag = window.GetProperty('Sync.FirstPlayedTag', 'FCL_FIRST_PLAYED');
        this.config.syncLastPlayedTag = window.GetProperty('Sync.LastPlayedTag', 'FCL_LAST_PLAYED');
        this.config.trackScrobblesMaxPages = Math.max(1, window.GetProperty('Sync.TrackScrobblesMaxPages', 20));
        this.state.statusText = "Syncing...";
        window.Repaint();

        const artistTF = getTF("%artist%").EvalWithMetadb(handle);
        const titleTF = getTF("%title%").EvalWithMetadb(handle);

        // Read directly from tags (previously synced data)
        const pcTag = '$if2(%' + this.config.syncPlaycountTag + '%,0)';
        const lovedTag = '$if2(%' + this.config.syncLovedTag + '%,0)';
        const firstPlayedTag = '$if2(%' + this.config.syncFirstPlayedTag + '%,)';
        const lastPlayedTag = '$if2(%' + this.config.syncLastPlayedTag + '%,)';

        const tagPc = getTF(pcTag).EvalWithMetadb(handle);
        const tagLoved = getTF(lovedTag).EvalWithMetadb(handle);
        const tagFirst = getTF(firstPlayedTag).EvalWithMetadb(handle);
        const tagLast = getTF(lastPlayedTag).EvalWithMetadb(handle);

        // Track info fully cached in tags: skip the API round-trip. The
        // short-circuit requires playcount AND both timestamps — tracks with
        // a playcount but missing First/Last Played (written by older
        // versions / Batch Sync before timestamps existed) fall through to
        // the recent-tracks scan so their timestamps can be resolved.
        if (tagPc && tagPc !== "0" && tagFirst && tagLast) {
            LastFM._log(`Loading track info from tags: ${artistTF} - ${titleTF} | PC:${tagPc} Loved:${tagLoved} First:${tagFirst || 'N/A'} Last:${tagLast || 'N/A'}`);
            this._applyTrackMetadata(handle, {
                track: {
                    userplaycount: tagPc,
                    userloved: tagLoved,
                    artist: { name: artistTF },
                    name: titleTF
                }
            }, true, tagFirst, tagLast);
            return;
        }

        LastFM._log(`No tag cache found for: ${artistTF} - ${titleTF}. Fetching from API.`);
        this._fetchInfoForHandle(handle, false);
    },
    /**
     * Applies Last.fm metadata to track file tags
     * @param {FbMetadbHandle} handle - Track handle to update
     * @param {Object} json - Last.fm API response JSON
     * @param {boolean} isSingle - Whether this is a single track or batch operation
     */
    _applyTrackMetadata(handle, json, isSingle, firstPlayed, lastPlayed) {
        if (!json.track) return;
        const pc = json.track.userplaycount || "0";
        const loved = json.track.userloved === "1" ? "1" : "0";

        const artist = json.track.artist ? (json.track.artist.name || '') : '';
        const title = json.track.name || '';

        // First/Last Played are resolved from the user.getRecentTracks scan
        // (track.getInfo never returns timestamp fields). Values may also be
        // present in the API JSON for forward-compatibility; the scan result
        // (when passed) takes precedence. Unix seconds are converted to
        // human-readable local time; already-formatted values pass through.
        firstPlayed = _formatTimestamp(firstPlayed || json.track.userfirstplayed || "");
        lastPlayed = _formatTimestamp(lastPlayed || json.track.userlastplayed || "");

        const update = {};
        update[this.config.syncPlaycountTag] = pc;
        update[this.config.syncLovedTag] = loved;
        if (firstPlayed) update[this.config.syncFirstPlayedTag] = firstPlayed;
        if (lastPlayed) update[this.config.syncLastPlayedTag] = lastPlayed;

        // Skip the file write when nothing would change (mirrors
        // foo_enhanced_playcount's verifyFirstLastPlayed/needsWrite discipline):
        // repeated syncs of an already-synced track must not rewrite tags,
        // which costs disk I/O and triggers library metadata re-scans.
        const readCur = (tag) => getTF('$if2(%' + tag + '%,)').EvalWithMetadb(handle);
        const needsWrite =
            readCur(this.config.syncPlaycountTag) !== pc ||
            readCur(this.config.syncLovedTag) !== loved ||
            (firstPlayed && readCur(this.config.syncFirstPlayedTag) !== firstPlayed) ||
            (lastPlayed && readCur(this.config.syncLastPlayedTag) !== lastPlayed);
        if (!needsWrite) {
            LastFM._log(`Tags already up to date, skipping write: ${artist} - ${title}`);
            if (isSingle) {
                this.state.statusText = "Synced";
                window.SetTimeout(() => { this.state.statusText = "Ready"; window.Repaint(); }, 3000);
                window.Repaint();
            }
            return;
        }

        const jsonStr = JSON.stringify([update]);
        LastFM._log(`Writing tags: ${jsonStr} | First:${firstPlayed || 'N/A'} Last:${lastPlayed || 'N/A'}`);
        try {
            new FbMetadbHandleList(handle).UpdateFileInfoFromJSON(jsonStr);
            LastFM._log(`Tags written OK: ${artist} - ${title}`);
        } catch (e) {
            LastFM._log(`Tag write error: ${e.message}`);
        }
        if (isSingle) {
            this.state.statusText = "Synced";
            window.SetTimeout(() => { this.state.statusText = "Ready"; window.Repaint(); }, 3000);
            window.Repaint();
        }
    },
    /**
     * Starts batch sync of multiple tracks with Last.fm
     * @param {FbMetadbHandleList} handles - List of track handles to sync
     */
    startBatchSync(handles) {
        this.config.syncPlaycountTag = window.GetProperty('Sync.PlaycountTag', 'FCL_LASTFM_PLAYCOUNT');
        this.config.syncLovedTag = window.GetProperty('Sync.LovedTag', 'FCL_LOVED');
        this.config.syncFirstPlayedTag = window.GetProperty('Sync.FirstPlayedTag', 'FCL_FIRST_PLAYED');
        this.config.syncLastPlayedTag = window.GetProperty('Sync.LastPlayedTag', 'FCL_LAST_PLAYED');
        LastFM._log("Batch sync tags: PC=" + this.config.syncPlaycountTag + " Loved=" + this.config.syncLovedTag + " First=" + this.config.syncFirstPlayedTag + " Last=" + this.config.syncLastPlayedTag);
        if (!handles || handles.Count === 0 || !LastFM.config.username) {
            LastFM._log("Batch sync aborted: " + (!handles || handles.Count === 0 ? "no tracks" : "no username"));
            fb.ShowPopupMessage("No tracks to sync or username not set.", "Last.fm Batch Sync");
            return;
        }
        if (this.state.batchSyncQueue.length > 0) {
            LastFM._log("Batch sync aborted: already running (" + this.state.batchSyncQueue.length + " remaining)");
            fb.ShowPopupMessage("Batch sync is already running.", "Last.fm Batch Sync");
            return;
        }
        this.state.batchSyncQueue = handles.Convert();
        LastFM._log("Starting batch sync for " + this.state.batchSyncQueue.length + " tracks. Username: " + LastFM.config.username);
        this.processNextBatchItem();
    },
    /**
     * Processes next item in batch sync queue
     */
    processNextBatchItem() {
        if (this.state.batchSyncQueue.length === 0) {
            this.state.statusText = "Batch Done";
            LastFM._log("Batch sync complete.");
            window.Repaint();
            window.SetTimeout(() => { this.state.statusText = "Ready"; window.Repaint(); }, 3000);
            return;
        }
        this.state.currentBatchHandle = this.state.batchSyncQueue.shift();
        const artist = getTF("%artist%").EvalWithMetadb(this.state.currentBatchHandle);
        const title = getTF("%title%").EvalWithMetadb(this.state.currentBatchHandle);
        const remaining = this.state.batchSyncQueue.length;
        this.state.statusText = "Batch: " + (remaining + 1) + " left";
        LastFM._log(`Batch sync [${remaining + 1} remaining]: ${artist} - ${title}`);
        window.Repaint();
        // Route through the shared pipeline: recent-tracks timestamp scan
        // followed by track.getInfo. The batch advances when the track.getInfo
        // response for this item is handled.
        this._fetchInfoForHandle(this.state.currentBatchHandle, true);
    },
    /**
     * Generates a local date stamp (YYYY-MM-DD) for the MOOD tag.
     */
    getLocalDateStamp() {
        const d = new Date();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        return `${d.getFullYear()}-${mm}-${dd}`;
    },
    /**
     * Toggles love status of current track on Last.fm
     */
    toggleLove() {
        if (!this.state.curHandle || !LastFM.config.sessionKey) {
            LastFM._log("toggleLove aborted: " + (!this.state.curHandle ? "no handle" : "no session key"));
            return;
        }
        const lovedVal = getTF(`$if2(%${this.config.syncLovedTag}%,0)`).EvalWithMetadb(this.state.curHandle);
        const isLoved = (lovedVal === "1");
        const method = isLoved ? 'track.unlove' : 'track.love';

        const artist = getTF("%artist%").EvalWithMetadb(this.state.curHandle);
        const title = getTF("%title%").EvalWithMetadb(this.state.curHandle);

        LastFM._log(`${isLoved ? "Unloving" : "Loving"}: ${artist} - ${title} (current tag: ${lovedVal})`);
        const request = LastFM.callLastFM(method, { artist: artist, track: title }, true);
        LastFM._log(`Love toggle request: ${request ? 'sent' : 'not sent'}`);

        // A null result means the request was never queued (no API key/session),
        // so do not mutate the tags for a change that will not reach Last.fm.
        if (!request) {
            LastFM._log("Love toggle not applied locally: the request could not be sent.");
            return;
        }
        request.then((result) => {
            if (!_lastFmResponseOk(result.success, result.responseText)) {
                LastFM._log("Love toggle request was not accepted by Last.fm.");
            }
        });

        // Both panels read the loved state from these tags, so the optimistic write is
        // what updates the UI immediately. It must not abort the repaint when the file
        // is locked or read-only.
        const update = {};
        update[this.config.syncLovedTag] = isLoved ? "0" : "1";
        update["MOOD"] = isLoved ? "" : this.getLocalDateStamp();
        try {
            new FbMetadbHandleList(this.state.curHandle).UpdateFileInfoFromJSON(JSON.stringify([update]));
        } catch (e) {
            LastFM._log("Love tag write failed: " + e.message);
        }

        window.Repaint();
    }
};

/**
 * ListenBrainz scrobbling module
 * Mirrors LastFM.Scrobbler patterns but targets api.listenbrainz.org.
 * Submits single listens through POST /1/submit-listens; the user token comes from
 * https://listenbrainz.org/settings/. Failed scrobbles are cached locally and
 * retried once per minute of playback.
 */

/** Oldest listened_at value the API accepts (2002-10-01); earlier values are rejected. */
const LISTENBRAINZ_MINIMUM_TS = 1033430400;

const ListenBrainz = {
    // ---------------------------------------------------------------- CONFIG
    config: {
        enabled: false,
        token: '',
        scrobbleThreshold: 50,
        scrobbleMaxTime: 240,
        skipQuery: '',
    },
    // ---------------------------------------------------------------- STATE
    state: {
        curHandle: null,
        timePlayed: 0,
        hasScrobbled: false,
        lastOfflineSubmitMinute: -1,
        skipQueryMatch: false,
        scrobbleCache: [],
        offlineSubmitting: false,
        statusText: 'Ready',
    },
    // ----------------------------------------------------------- INIT / CONFIG
    init() {
        const p = window;
        this.config.enabled = p.GetProperty('ListenBrainz.Enabled', false) === true;
        this.config.token = p.GetProperty('ListenBrainz.Token', '') || '';
        this.config.scrobbleThreshold = Math.max(10, Math.min(100, p.GetProperty('ListenBrainz.ThresholdPct', 50) || 50));
        this.config.scrobbleMaxTime = Math.max(30, Math.min(900, p.GetProperty('ListenBrainz.MaxTimeSec', 240) || 240));
        this.config.skipQuery = p.GetProperty('ListenBrainz.SkipQuery', '') || '';
        this.state.scrobbleCache = [];
        try {
            const raw = p.GetProperty('Internal.ListenBrainzCache', '[]');
            if (raw) this.state.scrobbleCache = JSON.parse(raw);
            if (!Array.isArray(this.state.scrobbleCache)) this.state.scrobbleCache = [];
        } catch (e) {
            ListenBrainz._log('Failed to parse ListenBrainz cache: ' + e.message);
            this.state.scrobbleCache = [];
        }
    },
    updateConfig() { this.init(); },
    // ----------------------------------------------------------- SKIP QUERY
    evalSkipQuery(handle) {
        if (!this.config.skipQuery || !handle) return false;
        try {
            const skip = fb.GetQueryItems(new FbMetadbHandleList(handle), this.config.skipQuery);
            return !!(skip && skip.Count > 0);
        } catch (e) { return false; }
    },
    // ----------------------------------------------------------- VALIDATION
    validatePlayback() {
        if (!this.config.enabled || !this.config.token || !this.state.curHandle) return;
        if (this.state.hasScrobbled) return;
        if (this.state.skipQueryMatch) return;

        const handle = this.state.curHandle;
        const lengthSec = handle.Length > 0 ? handle.Length : 0;
        const playedSec = this.state.timePlayed;

        let shouldScrobble = false;
        if (lengthSec > 0 && playedSec >= lengthSec * (this.config.scrobbleThreshold / 100)) {
            shouldScrobble = true;
        } else if (playedSec >= this.config.scrobbleMaxTime) {
            shouldScrobble = true;
        }

        if (!shouldScrobble) return;

        this.state.hasScrobbled = true;
        this.doScrobble(handle);
    },
    // ----------------------------------------------------------- SUBMIT
    /**
     * Posts one listen to ListenBrainz; calls onDone(ok) when it settles.
     * @param {Object} listen - One listen object (listened_at + track_metadata)
     * @param {function(boolean):void} onDone - Settlement callback with API acceptance flag
     * @returns {boolean} True when the request started, false on a synchronous failure
     */
    _sendListen(listen, onDone) {
        let task;
        try {
            task = http.RequestAsync('https://api.listenbrainz.org/1/submit-listens', {
                Method: 'POST',
                Headers: {
                    'Authorization': 'Token ' + this.config.token,
                    'Content-Type': 'application/json',
                },
                // The endpoint always takes a listen_type wrapper, even for one listen.
                Body: JSON.stringify({ listen_type: 'single', payload: [listen] }),
                Timeout: 60000,
            });
        } catch (e) {
            this._log('HTTP request failed to start: ' + (e && e.message ? e.message : e));
            return false;
        }
        task.Result.then((response) => {
            const body = typeof response.Body === 'string' ? response.Body : '';
            const ok = this._listenbrainzResponseOk(
                response.Status >= 200 && response.Status < 300,
                body
            );
            if (!ok) {
                this._log('Submit rejected - HTTP ' + response.Status + ': ' + body.substring(0, 200));
            }
            onDone(ok);
        }, (err) => {
            if (err && err.name === 'AbortError') {
                this._log('Scrobble request cancelled');
            } else {
                this._log('Scrobble request failed: ' + (err && err.message ? err.message : err));
            }
            onDone(false);
        });
        return true;
    },
    doScrobble(handle) {
        if (!this.config.enabled || !this.config.token || !handle) return;
        const artist = fb.TitleFormat('%artist%').EvalWithMetadb(handle) || '';
        const title = fb.TitleFormat('%title%').EvalWithMetadb(handle) || '';
        const album = fb.TitleFormat('%album%').EvalWithMetadb(handle) || '';
        // The API requires both names and answers 400 otherwise; caching such a listen
        // would only retry a request that can never be accepted.
        if (!artist || !title) {
            this._log('Skipped scrobble without artist or title');
            return;
        }
        // The API expects the playback start time, not the moment the threshold was
        // crossed, so back-date the timestamp by the elapsed playback time.
        const elapsed = Math.max(0, Math.round(this.state.timePlayed || 0));
        const listened_at = Math.max(LISTENBRAINZ_MINIMUM_TS, Math.floor(Date.now() / 1000) - elapsed);
        const item = { artist: artist, title: title, album: album, played_at: listened_at };
        const additional_info = {
            media_player: 'foobar2000',
            submission_client: 'Fluent Control Panel',
        };
        if (handle.Length > 0) additional_info.duration_ms = handle.Length * 1000;
        const payload = {
            listened_at: listened_at,
            track_metadata: {
                artist_name: artist,
                track_name: title,
                release_name: album,
                additional_info: additional_info,
            },
        };
        const started = this._sendListen(payload, (ok) => {
            if (!ok) this._cacheScrobble(item, 'Scrobble failed to send');
        });
        if (started) {
            this._log('Submitted scrobble: ' + artist + ' - ' + title);
        } else {
            this._cacheScrobble(item, 'Scrobble request failed to send');
        }
    },
    // ----------------------------------------------------------- OFFLINE CACHE
    _cacheScrobble(item, reason) {
        if (!item) return;
        this.state.scrobbleCache.push(item);
        while (this.state.scrobbleCache.length > 5000) this.state.scrobbleCache.shift();
        window.SetProperty('Internal.ListenBrainzCache', JSON.stringify(this.state.scrobbleCache));
        this._log('Cached scrobble (' + this.state.scrobbleCache.length + ' total): ' + reason);
    },
    submitOfflineCache() {
        // One upload in flight at a time: the entry stays in the cache until the API
        // accepts it, so starting a second request would send it twice.
        if (this.state.offlineSubmitting) return;
        if (!this.config.token) return;
        if (this.state.scrobbleCache.length === 0) return;
        const item = this.state.scrobbleCache[0];
        const payload = {
            listened_at: Math.max(LISTENBRAINZ_MINIMUM_TS, item.played_at || Math.floor(Date.now() / 1000)),
            track_metadata: {
                artist_name: item.artist || '',
                track_name: item.title || '',
                release_name: item.album || '',
                additional_info: {
                    media_player: 'foobar2000',
                    submission_client: 'Fluent Control Panel',
                },
            },
        };
        this.state.offlineSubmitting = true;
        const started = this._sendListen(payload, (ok) => {
            this.state.offlineSubmitting = false;
            if (ok) {
                const idx = this.state.scrobbleCache.indexOf(item);
                if (idx !== -1) this.state.scrobbleCache.splice(idx, 1);
                this._log(`Cached ListenBrainz scrobble accepted; ${this.state.scrobbleCache.length} left in the cache.`);
            } else {
                this._log('Cached ListenBrainz scrobble not accepted - kept for the next attempt.');
            }
            window.SetProperty('Internal.ListenBrainzCache', JSON.stringify(this.state.scrobbleCache));
        });
        if (started) {
            this._log('Retrying cached scrobble: ' + item.artist + ' - ' + item.title);
        } else {
            this.state.offlineSubmitting = false;
            this._log('Failed to send cached scrobble; keeping for next attempt.');
        }
    },
    // ----------------------------------------------------------- RESPONSE OK
    _listenbrainzResponseOk(success, response_text) {
        if (!success) return false;
        // A 2xx without a body still means the listen was accepted; treating it as a
        // failure would cache and later resubmit an already accepted listen.
        if (!response_text) return true;
        try {
            const json = JSON.parse(response_text);
            return json && json.status === 'ok';
        } catch (e) { return false; }
    },
    // ----------------------------------------------------------- LOGGING
    _log(msg) {
        if (debugMode) console.log('[ListenBrainz] ' + msg);
    },
};

// ============================================================================
// PLAYLIST REPAIR MODULE
// ============================================================================
const REPAIR_BATCH_SIZE = 50;    // Tracks per processing chunk
const REPAIR_BATCH_DELAY = 5;    // ms between chunks (keeps UI responsive)
const REPAIR_DEFAULT_FIELDS = ['%artist%', '%title%'];

/**
 * True when a playlist lock forbids the given action. An unreadable lock state is
 * reported as locked, so a scan never mutates a playlist whose rights it could
 * not establish.
 * @param {number} pl Playlist index
 * @param {string} action 'ReplaceItems' or 'RemoveItems'
 * @returns {boolean}
 */
function playlistActionLocked(pl, action) {
    try {
        return (plman.GetPlaylistLockedActions(pl) || []).indexOf(action) !== -1;
    } catch (e) {
        return true;
    }
}

/**
 * Resolves the pipe-separated match pattern into TitleFormat fields. Tokens that
 * are not `%field%` are dropped, so a malformed pattern degrades to artist +
 * title rather than producing an empty query.
 * @param {string} pattern
 * @returns {Array<string>}
 */
function parseMatchFields(pattern) {
    const fields = String(pattern || '')
        .split('|').map(f => f.trim()).filter(f => f.indexOf('%') !== -1);
    return fields.length ? fields : REPAIR_DEFAULT_FIELDS;
}

/**
 * Playlist Repair: detects broken/missing file paths in the active playlist or
 * across every playlist, then either re-locates the tracks in the media library
 * by metadata or removes the dead entries outright. Matching is a single
 * user-defined field pattern (artist + title by default), with a dry-run
 * preview, chunked progress reporting and undo.
 */
const PlaylistRepair = {
    state: {
        scanning: false,
        mode: 'repair',    // 'repair' | 'remove'
        scope: 'active',   // 'active' | 'all'
        queue: [],
        cursor: 0,
        fields: [],
        results: [],
        library: null,
        timer: null,
        undoEntries: [],
        undoMode: 'repair', // 'repair' | 'remove'
        skipped: [],        // [playlistIndex, reason] pairs left out of the scan
        scanCounts: {}      // playlistIndex -> entry count when the scan started
    },

    _log(msg) { if (debugMode) console.log('[Playlist Repair] ' + msg); },

    /** Returns (and caches) a TitleFormat object per expression (shared getTF, 8.7). */
    getTF(expr) {
        return getTF(expr);
    },

    /** True when the path points at an existing local file (streams always pass). */
    fileExists(path) {
        if (!path || path.indexOf('://') !== -1) return true;
        // _isFile() uses the native utils.IsFile check.
        try { return _isFile(path); }
        catch (e) { return false; }
    },

    /** Resolves the match fields from the custom pattern property. */
    getMatchFields() {
        return parseMatchFields(properties.repair_custom_pattern.value);
    },

    /**
     * Builds the list of playlists to scan. Auto-playlists and locked playlists
     * are collected into state.skipped instead of scanned, because neither can
     * be rewritten by this feature.
     * @param {'active'|'all'} scope
     * @param {'repair'|'remove'} mode
     * @returns {?Array<number>} Playlist indexes, or null when the scan cannot start.
     */
    resolvePlaylists(scope, mode) {
        const skipped = [];
        this.state.skipped = skipped;
        const action = mode === 'remove' ? 'RemoveItems' : 'ReplaceItems';
        if (scope !== 'all') {
            const pl = plman.ActivePlaylist;
            if (pl < 0 || pl >= plman.PlaylistCount) {
                fb.ShowPopupMessage('No active playlist to scan.', 'Playlist Repair');
                return null;
            }
            // A locked active playlist is still scanned: a single explicit target
            // reports its failures per entry instead of silently doing nothing.
            return [pl];
        }
        const playlists = [];
        const total = plman.PlaylistCount;
        for (let pl = 0; pl < total; pl++) {
            if (plman.IsAutoPlaylist(pl)) {
                skipped.push([pl, 'auto-playlist']);
                continue;
            }
            if (playlistActionLocked(pl, action)) {
                skipped.push([pl, 'locked']);
                continue;
            }
            playlists.push(pl);
        }
        if (!playlists.length) {
            fb.ShowPopupMessage('No playlist can be scanned - every playlist is an auto-playlist or is locked.', 'Playlist Repair');
            return null;
        }
        return playlists;
    },

    /** Evaluates all match fields (+ length for disambiguation) on a handle. */
    extractMeta(handle, fields) {
        const meta = {};
        let hasData = false;
        for (let i = 0; i < fields.length; i++) {
            meta[fields[i]] = this.getTF(fields[i]).EvalWithMetadb(handle) || '';
            if (meta[fields[i]]) hasData = true;
        }
        meta['%length_seconds%'] = this.getTF('%length_seconds%').EvalWithMetadb(handle) || '';
        return hasData ? meta : null;
    },

    /** Builds a library query from metadata using the active match fields. */
    buildQuery(meta, fields) {
        const parts = [];
        for (let i = 0; i < fields.length; i++) {
            if (!meta[fields[i]]) continue;
            parts.push(fields[i] + ' IS "' + String(meta[fields[i]]).replace(/"/g, '') + '"');
        }
        return parts.join(' AND ');
    },

    /**
     * Finds the library track matching the metadata. A single hit is
     * confident; multiple hits are disambiguated by duration, and unresolved
     * multi-hits are reported as ambiguous (confidence < 0.5) so they are
     * never auto-applied.
     */
    findMatch(meta, fields, library) {
        const query = this.buildQuery(meta, fields);
        if (!query) return null;
        let results = null;
        try { results = fb.GetQueryItems(library, query); } catch (e) { return null; }
        if (!results || results.Count === 0) return null;
        if (results.Count === 1) return { handle: results[0], confidence: 1 };
        const refLen = parseFloat(meta['%length_seconds%']);
        if (!isNaN(refLen) && refLen > 0) {
            const lenTF = this.getTF('%length_seconds%');
            for (let i = 0; i < results.Count; i++) {
                const l = parseFloat(lenTF.EvalWithMetadb(results[i]));
                if (!isNaN(l) && Math.abs(l - refLen) < 3) return { handle: results[i], confidence: 0.9 };
            }
        }
        return { handle: results[0], confidence: 0.4 };
    },

    /**
     * Starts a chunked scan.
     * @param {'active'|'all'} [scope='active'] Playlist scope.
     * @param {'repair'|'remove'} [mode='repair'] Rebuild dead entries ('repair') or delete them ('remove').
     */
    startScan(scope, mode) {
        scope = scope || 'active';
        mode = mode || 'repair';
        if (this.state.scanning) {
            fb.ShowPopupMessage('A playlist repair scan is already running.', 'Playlist Repair');
            return;
        }
        const playlists = this.resolvePlaylists(scope, mode);
        if (!playlists) return;
        this.state.mode = mode;
        this.state.scope = scope;
        this.state.results = [];
        this.state.cursor = 0;
        this.state.queue = [];
        this.state.scanning = true;
        // Snapshot the entry count per playlist: the apply and undo steps address
        // entries by scan-time index, so they can only run safely while the
        // playlist still has the shape the scan saw.
        const scanCounts = {};
        for (let i = 0; i < playlists.length; i++) {
            const items = plman.GetPlaylistItems(playlists[i]);
            scanCounts[playlists[i]] = items ? items.Count : -1;
            if (!items) continue;
            for (let j = 0; j < items.Count; j++) {
                this.state.queue.push({ pl: playlists[i], index: j, handle: items[j] });
            }
        }
        this.state.scanCounts = scanCounts;
        if (!this.state.queue.length) {
            this.state.scanning = false;
            fb.ShowPopupMessage(scope === 'all'
                ? 'No playlist contains any tracks.'
                : 'The active playlist is empty.', 'Playlist Repair');
            return;
        }
        this.state.fields = mode === 'repair' ? this.getMatchFields() : [];
        // The library is only needed to locate a replacement track; removing dead
        // links never queries it, and GetLibraryItems() is expensive.
        this.state.library = mode === 'repair' ? fb.GetLibraryItems() : null;
        this.state.undoEntries = [];
        this._log('Scan started: ' + this.state.queue.length + ' entries across ' + playlists.length +
            ' playlist(s) | mode: ' + mode +
            ' | matching: ' + this.state.fields.join(' + ') +
            ' | dry run: ' + (properties.repair_dry_run.enabled ? 'yes' : 'no'));
        _ttSafe('Playlist Repair: scanning ' + this.state.queue.length + ' entries...');
        this._processBatch();
    },

    /** Processes one chunk of the scan queue, then schedules the next chunk. */
    _processBatch() {
        if (!this.state.scanning) return;
        const q = this.state.queue;
        const end = Math.min(this.state.cursor + REPAIR_BATCH_SIZE, q.length);
        for (let i = this.state.cursor; i < end; i++) {
            this.state.results.push(this._processTrack(q[i]));
        }
        this.state.cursor = end;
        _ttSafe('Playlist Repair: ' + end + ' / ' + q.length + ' scanned');
        if (end < q.length) {
            this.state.timer = window.SetTimeout(() => {
                this.state.timer = null;
                this._processBatch();
            }, REPAIR_BATCH_DELAY);
        } else {
            this._finish();
        }
    },

    /**
     * Checks one playlist entry: ok / fixed / notfound / ambiguous / skipped /
     * error for repairs, ok / dead for dead-link removal.
     */
    _processTrack(item) {
        try {
            const path = item.handle.Path;
            if (this.fileExists(path)) {
                return { pl: item.pl, index: item.index, status: 'ok', path: path, handle: item.handle };
            }
            if (this.state.mode === 'remove') {
                return { pl: item.pl, index: item.index, status: 'dead', path: path, handle: item.handle };
            }
            const meta = this.extractMeta(item.handle, this.state.fields);
            if (!meta) {
                return { pl: item.pl, index: item.index, status: 'skipped', path: path, handle: item.handle };
            }
            const match = this.findMatch(meta, this.state.fields, this.state.library);
            if (!match) {
                return { pl: item.pl, index: item.index, status: 'notfound', path: path, handle: item.handle };
            }
            if (match.confidence < 0.5) {
                return { pl: item.pl, index: item.index, status: 'ambiguous', path: path, newPath: match.handle.Path, handle: item.handle, matchHandle: match.handle };
            }
            return { pl: item.pl, index: item.index, status: 'fixed', path: path, newPath: match.handle.Path, handle: item.handle, matchHandle: match.handle };
        } catch (e) {
            this._log('Error processing item ' + item.index + ': ' + e.message);
            return { pl: item.pl, index: item.index, status: 'error', path: '', handle: item.handle };
        }
    },

    /** Completes the scan and hands over to the mode-specific handler. */
    _finish() {
        this.state.scanning = false;
        this.state.library = null;
        if (this.state.mode === 'remove') this._finishRemove();
        else this._finishRepair();
    },

    /** Reports the repair scan and applies repairs unless this is a dry run. */
    _finishRepair() {
        const r = this.state.results;
        const count = (s) => r.filter(x => x.status === s).length;
        const fixed = r.filter(x => x.status === 'fixed');
        const dryRun = properties.repair_dry_run.enabled;

        // _applyRepairs skips entries whose playlist changed after the scan, so keep
        // the real count to report how many were actually applied.
        const applied = (!dryRun && fixed.length > 0) ? this._applyRepairs(fixed) : 0;

        let report = 'Playlist Repair Report\n';
        report += 'Scanned: ' + (this.state.scope === 'all'
            ? 'all playlists (' + this.uniquePlaylists(r) + ')'
            : 'active playlist') + '\n';
        report += 'Matching fields: ' + this.state.fields.join(' + ') + '\n';
        report += 'Mode: ' + (dryRun ? 'Dry Run (preview only)' : 'Repair (applied)') + '\n';
        report += 'Total: ' + r.length + ' | OK: ' + count('ok') +
            ' | Repairable: ' + fixed.length +
            ' | Not found: ' + count('notfound') +
            ' | Ambiguous: ' + count('ambiguous') +
            ' | Skipped: ' + count('skipped') +
            ' | Errors: ' + count('error') + '\n';
        if (!dryRun && fixed.length > 0) {
            report += 'Applied: ' + applied + ' of ' + fixed.length + ' repairable entries' +
                (applied < fixed.length
                    ? ' (the rest were skipped because their playlist changed after the scan)'
                    : '') + '\n';
        }
        if (this.state.skipped.length) {
            report += this.reportSkipped() + '\n';
        }
        const changes = fixed.concat(r.filter(x => x.status === 'ambiguous'));
        if (changes.length > 0) {
            report += '\nProposed' + (dryRun ? '' : ' and applied') + ' changes:\n';
            const show = Math.min(changes.length, 40);
            for (let i = 0; i < show; i++) {
                const ch = changes[i];
                report += (this.state.scope === 'all' ? this.labelPlaylist(ch.pl) + ' ' : '') +
                    '[' + (ch.index + 1) + '] ' + ch.path + '\n  -> ' + (ch.newPath || '(ambiguous - not auto-applied)') + '\n';
            }
            if (changes.length > show) report += '... and ' + (changes.length - show) + ' more\n';
            // Only offer the undo when something was actually changed - every entry
            // may have been skipped because its playlist moved on.
            if (!dryRun && applied > 0) report += '\nUse "Undo Last Repair" to revert the applied changes.';
        }
        this._log('Scan finished: ' + report.replace(/\n/g, ' | '));
        _ttSafe('Playlist Repair: done (' + fixed.length + ' repairable)');
        fb.ShowPopupMessage(report, 'Playlist Repair');
    },

    /**
     * Reports the dead-link scan, asks for confirmation, then removes the dead
     * entries. The confirmation is the only gate: a dead entry carries no
     * metadata match, so the dry-run property does not apply here.
     */
    _finishRemove() {
        const r = this.state.results;
        const dead = r.filter(x => x.status === 'dead');
        const groups = this.groupByPlaylist(dead);
        let report = 'Dead-Link Removal\n';
        report += 'Scanned: ' + r.length + ' entries in ' + this.uniquePlaylists(r) + ' playlist(s)\n';
        report += 'Dead links found: ' + dead.length + '\n';
        if (this.state.skipped.length) report += this.reportSkipped() + '\n';
        this._log('Dead-link scan finished: ' + report.replace(/\n/g, ' | '));
        if (!dead.length) {
            _ttSafe('Playlist Repair: no dead links found');
            fb.ShowPopupMessage(report + '\nNothing to remove.', 'Playlist Repair');
            return;
        }
        const show = Math.min(groups.length, 10);
        let preview = '';
        for (let i = 0; i < show; i++) {
            preview += this.labelPlaylist(groups[i].pl) + ': ' + groups[i].items.length + '\n';
        }
        if (groups.length > show) preview += '... and ' + (groups.length - show) + ' more playlist(s)\n';
        let answer = 0;
        try {
            answer = utils.MessageBox(
                dead.length + ' dead link' + (dead.length === 1 ? '' : 's') + ' found in ' +
                groups.length + ' playlist(s):\n\n' + preview +
                '\nRemove them?\n\n"Undo Dead-Link Removal" in the Playlist Repair menu restores the removed entries.',
                'Playlist Repair', MSGBOX_YESNO, MSGBOX_ICON_WARNING, MSGBOX_DEFAULT_SECOND, '', window.ID);
        } catch (e) {
            // Without the confirmation nothing may be removed, but the scan
            // result must not be lost either.
            fb.ShowPopupMessage(report + '\nCould not ask for confirmation - nothing was removed.',
                'Playlist Repair');
            return;
        }
        if (answer !== DIALOG_RESULT_YES) {
            _ttSafe('Playlist Repair: removal canceled');
            fb.ShowPopupMessage(report + '\nCanceled - nothing was removed.', 'Playlist Repair');
            return;
        }
        const result = this.applyRemovals(dead);
        report += 'Removed: ' + result.total + '\n';
        report += '\nPer playlist:\n';
        for (let i = 0; i < groups.length; i++) {
            report += this.labelPlaylist(groups[i].pl) + ': ' +
                (result.byPlaylist[groups[i].pl] || 0) + ' removed\n';
        }
        if (result.skipped.length) {
            report += '\nSkipped because they changed after the scan: ' +
                result.skipped.map(pl => this.labelPlaylist(pl)).join(', ') + '\n';
        }
        if (result.total > 0) report += '\nUse "Undo Dead-Link Removal" to restore them.';
        _ttSafe('Playlist Repair: removed ' + result.total + ' dead links');
        fb.ShowPopupMessage(report, 'Playlist Repair');
    },

    /** Groups result/undo entries by playlist index, preserving first-seen order. */
    groupByPlaylist(items) {
        const map = new Map();
        for (let i = 0; i < items.length; i++) {
            const pl = items[i].pl;
            if (!map.has(pl)) map.set(pl, []);
            map.get(pl).push(items[i]);
        }
        const groups = [];
        map.forEach((list, pl) => groups.push({ pl: pl, items: list }));
        return groups;
    },

    /** Number of distinct playlists represented in a result set. */
    uniquePlaylists(items) {
        const seen = new Set();
        for (let i = 0; i < items.length; i++) seen.add(items[i].pl);
        return seen.size;
    },

    /** True when a playlist still has the entry count it had when the scan started. */
    _playlistCountUnchanged(pl) {
        if (pl < 0 || pl >= plman.PlaylistCount) return false;
        const expected = this.state.scanCounts[pl];
        if (expected === undefined || expected < 0) return false;
        try { return plman.PlaylistItemCount(pl) === expected; } catch (e) { return false; }
    },

    /**
     * True when a playlist still matches the snapshot taken at scan start: same
     * count and the same handles in the same order. The apply steps address entries
     * by scan-time index, so anything else must be left alone instead of edited at
     * the wrong positions.
     * @param {number} pl Playlist index
     * @returns {boolean}
     */
    _playlistMatchesScan(pl) {
        if (!this._playlistCountUnchanged(pl)) return false;
        let items = null;
        try { items = plman.GetPlaylistItems(pl); } catch (e) { return false; }
        if (!items) return false;
        const recorded = {};
        for (let i = 0; i < this.state.results.length; i++) {
            const r = this.state.results[i];
            if (r.pl === pl) recorded[r.index] = r.handle;
        }
        for (let i = 0; i < items.Count; i++) {
            const rec = recorded[i];
            if (!rec || items[i].Path !== rec.Path || items[i].SubSong !== rec.SubSong) return false;
        }
        return true;
    },

    /** '#N Name' label for a playlist, used by the reports. */
    labelPlaylist(pl) {
        let name = '';
        try { name = plman.GetPlaylistName(pl); } catch (e) { name = ''; }
        return '#' + (pl + 1) + (name ? ' ' + name : '');
    },

    /** 'Playlists not scanned: ...' line listing the skipped playlists and why. */
    reportSkipped() {
        const parts = [];
        for (let i = 0; i < this.state.skipped.length; i++) {
            parts.push(this.labelPlaylist(this.state.skipped[i][0]) + ' (' + this.state.skipped[i][1] + ')');
        }
        if (!parts.length) return '';
        return 'Playlists not scanned: ' + parts.join(', ');
    },

    /**
     * Replaces broken playlist entries with the matched library handles.
     * Each broken entry is swapped in-place (plman.ReplacePlaylistItem), so
     * the working track takes the broken one's exact position and the
     * dead entry is gone - no duplicates, no index shifting.
     */
    _applyRepairs(fixed) {
        this.state.undoMode = 'repair';
        this.state.undoEntries = [];
        const groups = this.groupByPlaylist(fixed);
        let applied = 0;
        for (let g = 0; g < groups.length; g++) {
            const pl = groups[g].pl;
            const items = groups[g].items;
            this._log('Repairing ' + this.labelPlaylist(pl) + ': ' + items.length + ' entries');
            // Re-read the playlist once and check every entry against the handle the
            // scan recorded for that index before swapping it: a playlist that changed
            // since the scan would otherwise get the replacement in the wrong slot.
            let current = null;
            try { current = plman.GetPlaylistItems(pl); } catch (e) { current = null; }
            if (!current) {
                this._log('Skipped ' + this.labelPlaylist(pl) + ': playlist is no longer readable');
                continue;
            }
            try { plman.UndoBackup(pl); } catch (e) { this._log('UndoBackup failed: ' + e.message); }
            // In-place swap: indexes never shift, so order does not matter.
            const sorted = items.slice().sort((a, b) => b.index - a.index);
            for (let i = 0; i < sorted.length; i++) {
                const idx = sorted[i].index;
                const cur = current[idx];
                if (!cur || !sorted[i].handle || cur.Path !== sorted[i].handle.Path ||
                    cur.SubSong !== sorted[i].handle.SubSong) {
                    this._log('Skipped stale entry at ' + this.labelPlaylist(pl) + ' index ' + idx +
                        ': the playlist changed after the scan');
                    continue;
                }
                try {
                    plman.ReplacePlaylistItem(pl, idx, sorted[i].matchHandle); // swap in the MATCHED library handle, in-place
                    this.state.undoEntries.push({ pl: pl, index: idx, handle: sorted[i].handle });
                    applied++;
                } catch (e) {
                    this._log('Replace failed at ' + this.labelPlaylist(pl) + ' index ' + idx + ': ' + e.message);
                }
            }
        }
        this._log('Applied ' + applied + ' repairs across ' + groups.length + ' playlist(s)');
        return applied;
    },

    /**
     * Removes the dead entries from their playlists. Each playlist is rebuilt
     * from its surviving handles, which removes exactly the dead entries and
     * keeps every other entry where it was. The UndoBackup before the rebuild is
     * what makes a failure between the clear and the insert recoverable - there
     * is no atomic multi-call replacement for individual items.
     * A playlist that no longer matches the scan snapshot is skipped: rebuilding it
     * from stale indices would drop live tracks and keep dead ones.
     * @param {Array<object>} dead Result entries with status 'dead'.
     * @returns {{total:number, byPlaylist:Object, skipped:Array<number>}}
     */
    applyRemovals(dead) {
        this.state.undoMode = 'remove';
        this.state.undoEntries = [];
        const results = this.state.results;
        const groups = this.groupByPlaylist(dead);
        const byPlaylist = {};
        const skipped = [];
        let removed = 0;
        for (let g = 0; g < groups.length; g++) {
            const pl = groups[g].pl;
            byPlaylist[pl] = 0;
            if (!this._playlistMatchesScan(pl)) {
                skipped.push(pl);
                this._log('Skipped ' + this.labelPlaylist(pl) + ': it changed after the scan');
                continue;
            }
            const deadIndexes = {};
            for (let i = 0; i < groups[g].items.length; i++) deadIndexes[groups[g].items[i].index] = true;
            const survivors = new FbMetadbHandleList();
            for (let i = 0; i < results.length; i++) {
                const res = results[i];
                if (res.pl !== pl || res.status !== 'ok' || deadIndexes[res.index]) continue;
                survivors.Add(res.handle);
            }
            this._log('Removing ' + groups[g].items.length + ' dead entries from ' + this.labelPlaylist(pl));
            try { plman.UndoBackup(pl); } catch (e) { this._log('UndoBackup failed: ' + e.message); }
            try {
                plman.ClearPlaylist(pl);
                if (survivors.Count > 0) plman.InsertPlaylistItems(pl, 0, survivors, false);
                for (let i = 0; i < groups[g].items.length; i++) {
                    this.state.undoEntries.push({ pl: pl, index: groups[g].items[i].index, handle: groups[g].items[i].handle });
                    removed++;
                    byPlaylist[pl]++;
                }
            } catch (e) {
                this._log('Removal failed in ' + this.labelPlaylist(pl) + ': ' + e.message);
            }
        }
        return { total: removed, byPlaylist: byPlaylist, skipped: skipped };
    },

    /** Restores the entries reverted by "Undo Last Repair" / "Undo Dead-Link Removal". */
    undo() {
        if (this.state.scanning) {
            fb.ShowPopupMessage('Wait for the running scan to finish first.', 'Playlist Repair');
            return;
        }
        if (!this.state.undoEntries.length) {
            fb.ShowPopupMessage('No repair has been applied yet (nothing to undo).', 'Playlist Repair');
            return;
        }
        const removal = this.state.undoMode === 'remove';
        const groups = this.groupByPlaylist(this.state.undoEntries);
        let restored = 0;
        const missing = [];
        const stale = [];
        for (let g = 0; g < groups.length; g++) {
            const pl = groups[g].pl;
            if (pl < 0 || pl >= plman.PlaylistCount) {
                missing.push(pl);
                continue;
            }
            // A repair undo restores the original handle in place, so it relies on the
            // scan-time indices still describing the playlist. A removal undo inserts
            // into the rebuilt playlist, whose count is expected to differ.
            if (!removal && !this._playlistCountUnchanged(pl)) {
                stale.push(pl);
                continue;
            }
            const entries = groups[g].items;
            try { plman.UndoBackup(pl); } catch (e) { this._log('UndoBackup failed: ' + e.message); }
            if (removal) {
                // Ascending order: each insert shifts the remaining items right,
                // so every removed entry comes back at its original index.
                entries.sort((a, b) => a.index - b.index);
                for (let i = 0; i < entries.length; i++) {
                    try {
                        const base = Math.max(0, Math.min(entries[i].index, plman.PlaylistItemCount(pl)));
                        plman.InsertPlaylistItems(pl, base, new FbMetadbHandleList(entries[i].handle), false);
                        restored++;
                    } catch (e) {
                        this._log('Undo insert failed at ' + this.labelPlaylist(pl) + ' index ' + entries[i].index + ': ' + e.message);
                    }
                }
            } else {
                entries.sort((a, b) => b.index - a.index);
                for (let i = 0; i < entries.length; i++) {
                    try {
                        plman.ReplacePlaylistItem(pl, entries[i].index, entries[i].handle); // restore broken handle, in-place
                        restored++;
                    } catch (e) {
                        this._log('Undo failed at ' + this.labelPlaylist(pl) + ' index ' + entries[i].index + ': ' + e.message);
                    }
                }
            }
        }
        this._log('Undo: restored ' + restored + ' entries.');
        this.state.undoEntries = [];
        if (missing.length || stale.length) {
            let msg = 'Undo restored ' + restored + ' entries.';
            if (missing.length) {
                msg += '\n\nThese playlists no longer exist: ' +
                    missing.map(p => '#' + (p + 1)).join(', ');
            }
            if (stale.length) {
                msg += '\n\nSkipped because they changed since the repair: ' +
                    stale.map(p => '#' + (p + 1)).join(', ');
            }
            fb.ShowPopupMessage(msg, 'Playlist Repair');
            return;
        }
        _ttSafe('Playlist Repair: undo complete');
    }
};

// Main menu 

const AIO_MENU_BASE = 1;
const AIO_MENU_STRIDE = 200;
const AIO_MENU_ANCHOR_FLAGS = 0x0020 | 0x0008;

const AIO_MENU_ROOTS = [
    { root: 'file', label: 'File' },
    { root: 'edit', label: 'Edit' },
    { root: 'View', label: 'View' },
    { root: 'playback', label: 'Playback' },
    { root: 'library', label: 'Library' },
    { root: 'help', label: 'Help' }
];

function showAllInOneMenu(btn) {
    const base = window.CreatePopupMenu();
    const managers = [];

    for (let i = 0; i < AIO_MENU_ROOTS.length; i++) {
        const entry = AIO_MENU_ROOTS[i];
        const child = window.CreatePopupMenu();
        const mgr = fb.CreateMainMenuManager();
        mgr.Init(entry.root);
        mgr.BuildMenu(child, AIO_MENU_BASE + (i * AIO_MENU_STRIDE), AIO_MENU_STRIDE);
        child.AppendTo(base, MF_STRING, entry.label);
        managers.push(mgr);
    }

    base.AppendMenuSeparator();

    // The Now Playing context menu is a context manager, not a main-menu manager.
    const npChild = window.CreatePopupMenu();
    const npMgr = fb.CreateContextMenuManager();
    npMgr.InitNowPlaying();
    const npBase = AIO_MENU_BASE + (AIO_MENU_ROOTS.length * AIO_MENU_STRIDE);
    npMgr.BuildMenu(npChild, npBase);
    npChild.AppendTo(base, MF_STRING, 'Now Playing');

    // Anchor on the button's top-right corner; AIO_MENU_ANCHOR_FLAGS puts the menu's
    // bottom-right there, so the popup opens upwards and stays on screen. Windows
    // still flips it if the panel sits near the top edge. Coordinates are panel-
    // relative, matching every other menu this panel opens.
    const ax = btn ? (btn.x + btn.w) : 0;
    const ay = btn ? btn.y : 0;
    const ret = base.TrackPopupMenu(ax, ay, btn ? AIO_MENU_ANCHOR_FLAGS : 0);
    if (ret <= 0) return;   // dismissed

    // Dispatch by id block. A loop rather than the sample's if/else chain so that
    // adding a root above cannot desynchronise the ranges.
    for (let i = 0; i < managers.length; i++) {
        const lo = AIO_MENU_BASE + (i * AIO_MENU_STRIDE);
        if (ret >= lo && ret < lo + AIO_MENU_STRIDE) {
            managers[i].ExecuteByID(ret - lo);
            return;
        }
    }
    if (ret >= npBase) npMgr.ExecuteByID(ret - npBase);
}

// ============================================================================
// Tooltip definitions for buttons
// ============================================================================
const BUTTON_TOOLTIPS = {
    love: "Love/Unlove track (Last.fm)",
    stop: "Stop playback \n(right-click: toggle Stop After Current)",
    previous: "",
    play: "",
    next: "",
    shuffle: "",
    add_queue: "Add to playback queue \nShift+Click: append to top \nRight-click: randomized append \nMiddle-click: flush queue",
    lastfm: "Open user page on Last.fm \n(Middle+Click: Open artist page)",
    scrobble: "Toggle scrobbling on/off",
    youtube: "Search track on YouTube",
    volume: "Toggle mute",
    search: "Open library search",
    consol: "Show console",
    profile: "Open foobar2000 profile folder",
    settings: "Open preferences",
    menu: "Foobar menu"
};

// Members of the single centered control row. getControlBarGroupWidth() and
// buttons.update() walk the same list, so the row can never be centered against a
// width the painted buttons do not occupy.
const CONTROL_BAR_KEYS = [
    { id: 'love', prop: 'btn_love' }, { id: 'stop', prop: 'btn_stop' }, { id: 'previous', prop: 'btn_prev' },
    { id: 'play', prop: 'btn_play' }, { id: 'next', prop: 'btn_next' }, { id: 'shuffle', prop: 'btn_shuffle' },
    { id: 'add_queue', prop: 'btn_add_queue' }
];

/**
 * Resolves the volume dB text rectangle from the final volume zone (10.8).
 *
 * The label sits left of the slider, or after it in the Add Queue layout when it fits (8.5).
 * Geometry lives on layoutZones.volumeDb so on_paint draws and the mouse handlers hit-test the
 * same rectangle - on_paint must not build objects, so this runs from buttons.update() instead.
 * Set to null while the label is hidden so paint and click agree on visibility.
 */
function updateVolumeDbZone() {
    layoutZones.volumeDb = null;
    if (!properties.vol.enabled || !properties.show_vol_db.enabled || !layoutZones.volume) return;
    const adjacentDb = properties.volume_position_mode.value === VOLUME_POS_ADD_QUEUE
        && properties.btn_add_queue.enabled;
    const dbAfterX = layoutZones.volume.x + layoutZones.volume.w + _scale(4);
    const dbFitsRight = dbAfterX + _scale(40) <= panel.w - getMargin();
    const dbX = adjacentDb
        ? (dbFitsRight ? dbAfterX : Math.max(getMargin(), layoutZones.volume.x - _scale(84)))
        : layoutZones.volume.x - _scale(55);
    layoutZones.volumeDb = {
        x: dbX,
        y: layoutZones.volume.y - _scale(6),
        w: _scale(40),
        h: _scale(16)
    };
}

/**
 * True when (x, y) is over the clickable volume dB label (10.8). The label toggles mute on
 * click and reveals the auto-hiding volume UI on hover, like the slider next to it.
 * @param {number} x Pointer x
 * @param {number} y Pointer y
 * @returns {boolean} True when the label is visible and hit
 */
function isVolumeDbHit(x, y) {
    const z = layoutZones.volumeDb;
    return !!z && x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h;
}

// ============================================================================
// BUTTON UPDATE WITH ADAPTIVE COLORS AND TOOLTIPS
// ============================================================================
buttons.update = () => {
    // make room in the glyph cache BEFORE building this pass, never during it.
    // Evicting mid-pass would dispose bitmaps that buttons created earlier in this
    // same pass still reference, so the next paint would draw released images.
    //
    // this now evicts a single oldest entry per slot needed rather than dropping
    // the entire cache. A pass creates ~24 glyphs, so a full flush here threw away
    // every still-valid bitmap (and reallocated all of them) on any pass that started
    // at or above the cap - which the per-track art accent made routine. Headroom is
    // reserved for one full pass so the in-function guard never has to evict here.
    while (_chrImgCacheCount + GLYPHS_PER_PASS > CHR_IMG_CACHE_LIMIT) {
        if (!evictOldestChrImg()) break;
    }
    const eff = getEffectiveColorsCached();
    const useTextColor = eff.useTextColor;
    const useTextColorHl = eff.useTextColorHl;
    const useBackColor = eff.useBackColor;
    const btnSize = getButtonSize();

    buttons.buttons = {};

    // Use the control bar Y from layout zones for unified alignment
    const controlBarY = layoutZones.controlBar ? layoutZones.controlBar.y : Math.round((panel.h - btnSize) / 2);

    // Rating mode controls whether the stars hang off the row at all, and on which side.
    const ratingPosMode = properties.rating_position_mode.value;
    const showRating = properties.show_rating.enabled;
    const ratingH = showRating ? _scale(14) : 0;
    const ratingW = ratingH * 5;

    // Optional elements participate in the centered control flow.
    const ratingBeforeButtons = ratingPosMode === RATING_POS_BEFORE_BUTTONS && showRating;
    const ratingAfterButtons = ratingPosMode === RATING_POS_AFTER_BUTTONS && showRating;
    const timeBeforeLove = properties.seekbar_time_mode.value === SEEKBAR_TIME_BEFORE_LOVE
        && properties.show_playback_time.enabled;
    const volumeNextToQueue = properties.volume_position_mode.value === VOLUME_POS_ADD_QUEUE
        && properties.vol.enabled
        && properties.btn_add_queue.enabled;
    const ratingGap = _scale(4);
    const timeW = timeBeforeLove && layoutZones.time ? layoutZones.time.w : _scale(60);
    // Nothing outside the core row affects its center: the before-Love time, the adjacent
    // volume and the rating stars are all placed relative to the row once it is fixed.
    const volW = _scale(80);
    const volDbW = volumeNextToQueue && properties.show_vol_db.enabled ? _scale(84) : 0;
    const volGroupW = volumeNextToQueue ? volW + ratingGap + volDbW : 0;

    const y = controlBarY;
    // The zone already carries the container-centered left edge, so the widgets can never
    // drift from the rectangle on_paint() and the mouse hit-testing use.
    let cur_x = layoutZones.controlBar ? layoutZones.controlBar.x : getControlBarX();
    // The row's own left edge: accessories are placed relative to it and never advance it,
    // so the core buttons keep the center the zone gave them.
    const rowLeft = cur_x;
    // Raw saved value: "1" loved, anything else (the "0" of an un-loved track
    // included) not loved - presence of the tag says nothing on its own.
    let lv = getTrackTextCache().lov;

    // Determine love color
    const loveColor = properties.show_love_color.enabled ? properties.love_color.value : useTextColor;
    // Shuffle active color : resolved by getShuffleActiveColor() - the album-art accent
    // chain, never the Hover & Accent Color source.
    const shuffleActiveColor = getShuffleActiveColor();
    // the accent is drawn only while shuffle is really active. Previously the ternary was
    // inverted (neutral while on, accent while off) and the hover image always used the accent,
    // which lit an inactive button as soon as the pointer touched it.
    const shuffleOn = isShuffleOrder(plman.PlaybackOrder);
    
    // 14.9: the hover color source is user-selected - theme highlight (default) or the
    // album-art accent.
    const btnHoverColor = getHoverColor();

    // Left accessories stack right-to-left off the row: the rating stars sit against the
    // first button and the before-Love time label sits left of them, so the label reads
    // before the stars, which read before the buttons. Neither advances cur_x, so toggling
    // either option cannot move the buttons. When the pair cannot fit beside the row the
    // stars cross to the right of it rather than being clipped off the panel edge or
    // stacked onto the label.
    const timeChainW = timeBeforeLove ? timeW + ratingGap : 0;
    const starsOnLeft = ratingBeforeButtons && (rowLeft - ratingGap - ratingW - timeChainW) >= 0;
    let accessoryLeft = rowLeft;
    if (starsOnLeft) {
        const ratingX = accessoryLeft - ratingGap - ratingW;
        layoutZones.rating.x = ratingX;
        layoutZones.rating.y = controlBarY + (btnSize - ratingH) / 2;
        layoutZones.rating.w = ratingW;
        layoutZones.rating.h = ratingH;
        rating.x = ratingX;
        rating.y = layoutZones.rating.y;
        rating.w = ratingW;
        rating.h = ratingH;
        accessoryLeft = ratingX;
    }

    if (timeBeforeLove) {
        const timeY = controlBarY + Math.round((btnSize - layoutZones.time.h) / 2);
        layoutZones.time.x = Math.max(0, accessoryLeft - ratingGap - timeW);
        layoutZones.time.y = timeY;
        layoutZones.time.w = timeW;
        layoutZones.time.h = Math.max(layoutZones.time.h, _scale(18));
    }

    // The stars only stay on their own side while the pair clears the panel's left edge.
    const ratingAfterRow = ratingAfterButtons || (ratingBeforeButtons && !starsOnLeft);

    if (properties.btn_love.enabled) {
        buttons.buttons.love = new _button(cur_x, y, btnSize, btnSize, {
            normal : lv === '1' ? _chrToImgCached(chara.heart_on, loveColor, fluent_font) : _chrToImgCached(chara.heart_off, useTextColor, fluent_font),
            hover : lv === '1' ? _chrToImgCached(chara.heart_break, colors.red, fluent_font_hover) : _chrToImgCached(chara.heart_on, loveColor, fluent_font_hover)}, () => {
            let newLoved = -1;
            try {
                const curVal = getTF('$if2(%' + LastFM.Scrobbler.config.syncLovedTag + '%,0)').EvalWithMetadb(panel.metadb);
                newLoved = (curVal === "1") ? 0 : 1;
            } catch (e) {}
            LastFM.Scrobbler.toggleLove();
            buttons.update();
            window.Repaint();
            if (panel.metadb && newLoved !== -1) {
                try { loveToggleChannel.postMessage({ type: 'sync-love', path: panel.metadb.Path, subsong: panel.metadb.SubSong, loved: newLoved }); } catch (e) {}
            }
        }, BUTTON_TOOLTIPS.love);
        cur_x += btnSize;
    }
    if (properties.btn_stop.enabled) {
        // Armed ("stop after current") swaps in the filled glyph AND the red color; the hover
        // image keeps the enlarged font and the default hover color. Right-clicking the button
        // toggles fb.StopAfterCurrent and calls buttons.update(), which rebuilds both images.
        const stopArmed = fb.StopAfterCurrent;
        const stopChar = stopArmed ? chara.stop_active : chara.stop;
        buttons.buttons.stop = new _button(cur_x, y, btnSize, btnSize, {
            normal : _chrToImgCached(stopChar, stopArmed ? colors.red : useTextColor, fluent_font),
            hover : _chrToImgCached(stopChar, btnHoverColor, fluent_font_hover)
        }, () => { fb.Stop(); }, BUTTON_TOOLTIPS.stop);
        cur_x += btnSize;
    }
    if (properties.btn_prev.enabled) { buttons.buttons.previous = new _button(cur_x, y, btnSize, btnSize, {normal : _chrToImgCached(chara.prev, useTextColor, fluent_font), hover : _chrToImgCached(chara.prev, btnHoverColor, fluent_font_hover)}, () => { fb.Prev(); }, BUTTON_TOOLTIPS.previous); cur_x += btnSize; }
    if (properties.btn_play.enabled) { buttons.buttons.play = new _button(cur_x, y, btnSize, btnSize, {normal : !fb.IsPlaying || fb.IsPaused ? _chrToImgCached(chara.play, useTextColor, fluent_font) : _chrToImgCached(chara.pause, useTextColor, fluent_font), hover : !fb.IsPlaying || fb.IsPaused ? _chrToImgCached(chara.play, btnHoverColor, fluent_font_hover) : _chrToImgCached(chara.pause, btnHoverColor, fluent_font_hover)}, () => { fb.PlayOrPause(); }, BUTTON_TOOLTIPS.play); cur_x += btnSize; }
    if (properties.btn_next.enabled) { buttons.buttons.next = new _button(cur_x, y, btnSize, btnSize, {normal : _chrToImgCached(chara.next, useTextColor, fluent_font), hover : _chrToImgCached(chara.next, btnHoverColor, fluent_font_hover)}, () => { fb.Next(); }, BUTTON_TOOLTIPS.next); cur_x += btnSize; }
    if (properties.btn_shuffle.enabled) { buttons.buttons.shuffle = new _button(cur_x, y, btnSize, btnSize, {normal : _chrToImgCached(chara.shuffle, useTextColor, fluent_font), hover : _chrToImgCached(chara.shuffle, btnHoverColor, fluent_font_hover)}, () => { plman.PlaybackOrder = isShuffleOrder(plman.PlaybackOrder) ? 0 : 4; }, BUTTON_TOOLTIPS.shuffle); cur_x += btnSize; }
    if (properties.btn_add_queue.enabled) { buttons.buttons.add_queue = new _button(cur_x, y, btnSize, btnSize, {normal : _chrToImgCached(chara.add_queue, useTextColor, fluent_font), hover : _chrToImgCached(chara.add_queue, btnHoverColor, fluent_font_hover)}, () => {
        const selected_items = plman.GetPlaylistSelectedItems(plman.ActivePlaylist);
        if (selected_items.Count !== 0) {
            if (utils.IsKeyPressed(VK_SHIFT)) {
                queueSelectedTracksAppendToTop();
            } else {
                fb.RunContextCommandWithMetadb("Add to playback queue", selected_items);
            }
        }
        invalidateQueueCount();
    }, BUTTON_TOOLTIPS.add_queue); cur_x += btnSize; }
    
    // Fill the stable right accessory area immediately after Add Queue.
    if (volumeNextToQueue) {
        layoutZones.volume.x = Math.min(panel.w - getMargin() - volW, cur_x + ratingGap + _scale(18));
        layoutZones.volume.y = controlBarY + Math.round((btnSize - layoutZones.volume.h) / 2);
        layoutZones.volume.w = volW;
        layoutZones.volume.h = _scale(4);
        volume.x = layoutZones.volume.x;
        volume.y = layoutZones.volume.y;
        volume.w = volW;
        volume.h = layoutZones.volume.h;
        cur_x += volGroupW;
    }

    // Position rating after the last visible playback control: also relative to the row,
    // and clamped inside the right margin like the adjacent volume slider.
    if (ratingAfterRow) {
        const ratingX = Math.min(panel.w - getMargin() - ratingW, cur_x + ratingGap);
        layoutZones.rating.x = ratingX;
        layoutZones.rating.y = controlBarY + (btnSize - ratingH) / 2;
        layoutZones.rating.w = ratingW;
        layoutZones.rating.h = ratingH;
        rating.x = ratingX;
        rating.y = layoutZones.rating.y;
        rating.w = ratingW;
        rating.h = ratingH;
    }
    
    // Control bar Right-side buttons use their own Y position from layout zones
    const yy = layoutZones.rightButtons ? layoutZones.rightButtons.y : controlBarY;
    const right_keys = [

        { id: 'lastfm', prop: 'btn_lastfm', cmd: () => { 
            if (isLastFmConnected() && LastFM.config.username) {
                _runUrl('https://www.last.fm/user/' + LastFM.config.username);
            } else {
                startLastFmAuthWizard();
            }
        } },
        { id: 'youtube', prop: 'btn_youtube', cmd: () => { _runUrl('https://www.youtube.com/results?search_query=' + encodeURIComponent(tfo.artist.Eval() + " " + tfo.title.Eval())); } },
        { id: 'volume', prop: 'btn_volume', cmd: () => { fb.VolumeMute(); } },
        { id: 'search', prop: 'btn_search', cmd: () => { fb.RunMainMenuCommand('Library/Search'); } },
        { id: 'consol', prop: 'btn_consol', cmd: () => { fb.ShowConsole(); } },
        { id: 'profile', prop: 'btn_profile', cmd: () => { utils.Run('explorer.exe', fb.ProfilePath, '', '', ShowWindow.Normal); } },
        { id: 'settings', prop: 'btn_settings', cmd: () => { fb.ShowPreferences(); } },
        { id: 'menu', prop: 'btn_menu', cmd: () => { showAllInOneMenu(buttons.buttons.menu); } }
    ];
    // Scrobble button is hidden until Last.fm is connected
    const visible_right = right_keys.filter(k => {
        if (k.id === 'scrobble' && !isLastFmConnected()) return false;
        return properties[k.prop].enabled;
    });
    const right_btns_width = btnSize * visible_right.length;
    const m = getMargin();
    let r_x = ww - right_btns_width - m;

    visible_right.forEach(k => {
        let charKey = chara[k.id];
        if (k.id === 'scrobble') {
            charKey = LastFM.Scrobbler.config.scrobbleEnabled ? chara.scrobble_on : chara.scrobble_off;
        } else if (k.id === 'volume') {
            charKey = (fb.Volume === -100 ? chara.vol0 : fb.Volume > -4 ? chara.vol3 : fb.Volume > -15 ? chara.vol2 : fb.Volume > -30 ? chara.vol1 : chara.vol0);
        }
        if (k.id === 'lastfm' && g_lastfm_svg) {
            buttons.buttons[k.id] = new _button(r_x, yy, btnSize, btnSize, {
                normal: g_lastfm_svg,
                hover: g_lastfm_svg_hover
            }, k.cmd, BUTTON_TOOLTIPS[k.id]);
        } else {
            const normalColor = (k.id === 'scrobble' && !LastFM.Scrobbler.config.scrobbleEnabled) ? colors.red : useTextColor;
            const hoverColor = (k.id === 'scrobble' && !LastFM.Scrobbler.config.scrobbleEnabled) ? colors.red : btnHoverColor;
            buttons.buttons[k.id] = new _button(r_x, yy, btnSize, btnSize, {normal : _chrToImgCached(charKey, normalColor, fluent_font), hover : _chrToImgCached(charKey, hoverColor, fluent_font_hover)}, k.cmd, BUTTON_TOOLTIPS[k.id]);
        }
        
        // Add Last.fm status indicator
        if (k.id === 'lastfm') {
            buttons.buttons.lastfm._lastfmStatus = getLastFmStatus();
        }
        
        r_x += btnSize;
    });

    // The volume zone is final once the button row is laid out, so the dB label's own
    // rectangle is resolved here too (10.8).
    updateVolumeDbZone();
}

// ============================================================================
// CALLBACKS: SIZE
// ============================================================================
function on_size(width, height) {
    // The host passes (width, height); internal callers (menu handlers,
    // property toggles) invoke on_size() with no arguments - fall back to
    // window dimensions so panel.w/h never become undefined/NaN (which
    // crashed _drawImage with GdiPlus "ValueOverflow").
    if (typeof width !== 'number' || typeof height !== 'number') {
        width = window.Width;
        height = window.Height;
    }
    // Invalidate blur upscaled cache if panel size changed
    if (panel.w !== width || panel.h !== height) {
        blur_img_upscaled = null;
        blur_img_upscaled_key = '';
    }
    panel.w = width;
    panel.h = height;

    ww = width;
    wh = height;

    // Apply configurable panel height constraints (feature advertised in 3.9)
    // min <= max is enforced here, not at each input: the two menu handlers clamp
    // independently, so an inverted pair (min 200 / max 50) would otherwise leave the
    // panel unresizable. This also repairs any bad pair already in the property store.
    const minH = Math.max(MIN_PANEL_HEIGHT, Math.min(MAX_PANEL_HEIGHT, properties.panel_min_height.value));
    window.MinHeight = minH;
    window.MaxHeight = Math.max(minH, Math.min(MAX_PANEL_HEIGHT, properties.panel_max_height.value));

    const btnSize = getButtonSize();
    const sbHeight = getSeekbarHeight();

    // Compute layout zones
    layoutZones = computeLayoutZones();

    // Position seekbar from layout zones
    if (layoutZones.seekbar) {
        seekbar.x = layoutZones.seekbar.x;
        seekbar.y = layoutZones.seekbar.y;
        seekbar.w = layoutZones.seekbar.w;
        seekbar.h = layoutZones.seekbar.h;
    }

    // Position the edge progress bar from its own layout zone
    if (layoutZones.progressbar) {
        progressbar.x = layoutZones.progressbar.x;
        progressbar.y = layoutZones.progressbar.y;
        progressbar.w = layoutZones.progressbar.w;
        progressbar.h = layoutZones.progressbar.h;
    }

    // Position rating from layout zones
    if (layoutZones.rating && !layoutZones.rating._dynamic) {
        rating.x = layoutZones.rating.x;
        rating.y = layoutZones.rating.y;
    }

    // Position volume from layout zones
    if (layoutZones.volume) {
        volume.x = layoutZones.volume.x;
        volume.y = layoutZones.volume.y;
        volume.w = layoutZones.volume.w;
        volume.h = layoutZones.volume.h;
        volume._vertical = layoutZones.volume._vertical;
    }

    // Position the embedded waveform module (rebuffer on resize / show changes)
    syncWaveform();

    // Sync spectrum zone and Worker band count
    g_spectrumZone = layoutZones.spectrum || null;
    if (properties.spectrum_enabled.enabled) {
        syncSpectrum();
    }

    // Granular fonts (FontSetting wraps the stored "Name|Size|Style" string, with nxt_italic override for next info)
    const nxtParts = fontSettingFor('font_next').parts();
    panel.fonts.title = fontSettingFor('font_title').get();
    panel.fonts.normal = fontSettingFor('font_artist').get();
    panel.fonts.next = fontSettingFor('font_next').get();
    // Apply italic override for next track info when enabled
    if (properties.nxt_italic.enabled && !(nxtParts.style & 2)) {
        const italic = nextItalicFont(nxtParts);
        if (italic) panel.fonts.next = italic;
    }
    // Store resolved fonts for remaining components
    panel.fonts.playback_time = fontSettingFor('font_playback_time').get();
    panel.fonts.volume_db = fontSettingFor('font_volume_db').get();
    panel.fonts.date = fontSettingFor('font_date').get();

    // Warm both capsule stroke styles here so the first paint after a load never has to build
    // them. They are host resources and must not be created from a paint callback; they depend on
    // nothing but the host version, so on_size (a resize, not a frame) is the right place.
    getCapsuleStroke(true);
    getCapsuleStroke(false);

    buttons.update();
    // Retarget the auto-hide fade. on_size also runs at panel load, so a panel that
    // starts with an auto-hide option enabled fades that surface out without waiting
    // for the first pointer move (13.6).
    updateAutoHideFade();
}

// ============================================================================
// ALBUM ART MASK CACHE
// ============================================================================

// Cached masked album art (Circular / Rounded layouts). Building the masked
// image allocates several GDI objects (clone, resize, mask bitmap), so it is
// done once per art/layout/size/padding combination and reused on every
// subsequent paint frame. `g_art_gen` is bumped whenever new artwork arrives
// so two different images with identical dimensions never share a stale mask.
let g_art_masked = null;
let g_art_masked_key = '';
let g_art_gen = 0;

/**
 * Returns the cached masked album art image for the given padded size,
 * rebuilding it only when the source art, layout mode, or size changed.
 * @param {number} paddedSize - Target square size in pixels
 * @returns {object|null} Masked GDI image, or null when no art is available
 */
function getMaskedArtImage(paddedSize) {
    if (!g_img || paddedSize <= 0) return null;
    const layout = properties.art_layout.value;
    const key = g_art_gen + '|' + layout + '|' + paddedSize;
    if (g_art_masked && g_art_masked_key === key) return g_art_masked;

    let square_img = g_img;
    // Center-crop to square to avoid stretching/distortion
    const srcSize = Math.min(g_img.Width, g_img.Height);
    const srcX = (g_img.Width - srcSize) / 2;
    const srcY = (g_img.Height - srcSize) / 2;
    if (srcX > 0 || srcY > 0) {
        square_img = g_img.Clone(srcX, srcY, srcSize, srcSize);
    }
    // Resize() returns a new bitmap, so the crop clone is finished with here
    // (when no crop was needed this is g_img itself, which must not be released).
    const croppedSquare = square_img === g_img ? null : square_img;
    square_img = square_img.Resize(paddedSize, paddedSize, 2);
    const arc = Math.floor(Math.max(1, Math.min(8, paddedSize / 8)));
    // Create mask image: black shape (keep) on white background (transparent)
    const mask_bmp = gdi.CreateImage(paddedSize, paddedSize);
    const mask_gr = mask_bmp.GetGraphics();
    try {
        mask_gr.SetSmoothingMode(2);
        const black = _RGB(0, 0, 0);
        const white = _RGB(255, 255, 255);
        // Fill entire mask with white (transparent/removed)
        mask_gr.FillSolidRect(0, 0, paddedSize, paddedSize, white);
        // Draw the shape in black (opaque/kept)
        if (layout === 1) {
            // Circular album art shape
            mask_gr.FillEllipse(0, 0, paddedSize, paddedSize, black);
        } else {
            // Rounded rectangle album art shape
            mask_gr.FillRoundRect(0, 0, paddedSize, paddedSize, arc, arc, black);
        }
    } finally {
        mask_bmp.ReleaseGraphics(mask_gr);
    }
    // ApplyMask masks square_img IN PLACE and returns a success boolean - it does not return a
    // new bitmap. Storing its return value as the image put the boolean `true` into g_art_masked,
    // which then reached _drawImage as an image. See 2ndPlaylist.js applyMask() for the same call.
    square_img.ApplyMask(mask_bmp);
    // The mask bitmap and the pre-resize crop are finished with. JSplitter has no image release
    // API, so letting the last reference go is what reclaims them - g_art_masked holds the only
    // live reference to the masked result, the rest go out of scope here.
    g_art_masked = square_img;
    g_art_masked_key = key;
    return g_art_masked;
}

// ============================================================================
// SPECTRUM INFO PILL (13.9)
// ============================================================================
// While the Spectrum Analyzer is enabled the track info sits over a colorful,
// moving strip, so the title / artist / date each get a rounded chip behind them.
// The chip is translucent and follows the panel theme (dark chip on a dark
// background, light chip on a light one), matching the overlay tint rule the
// spectrum strip itself uses.
const SPECTRUM_PILL_PADDING_X = 6;
const SPECTRUM_PILL_PADDING_Y = 2;
const SPECTRUM_PILL_CORNER = 8;
const SPECTRUM_PILL_ALPHA = 128;

// Measured text sizes, keyed by text + font. The chip hugs the text, so its
// size depends on the string; measuring once per pair keeps the paint frame
// free of repeated text measurements.
const g_pillMeasureCache = new Map();
const PILL_MEASURE_CACHE_LIMIT = 128;
// Stack-blurred text cache (14.8). Keyed per text/font/color/rect/radius so each
// distinct info line is blurred once per change instead of every frame.
const STACK_BLUR_RADIUS = 6;
// Fake-shadow offset in pixels: small enough that the sharp text covers most of it,
// large enough that the blurred halo peeks out at the bottom/right edges.
const TEXT_BLUR_SHADOW_X = 1;
const TEXT_BLUR_SHADOW_Y = 1;
const BLUR_TEXT_CACHE_LIMIT = 32;
const g_blurTextCache = new Map();

/**
 * Measures a string with the paint graphics, caching the result per text/font pair.
 * @param {object} gr Paint graphics
 * @param {string} text Text to measure
 * @param {object} font Font the text is drawn with
 * @returns {number} Width in pixels, 0 when the text or font is missing
 */
function measureTextWidth(gr, text, font) {
    if (!text || !font) return 0;
    const key = text + '\u0000' + font.Name + '@' + font.Size + '#' + font.Style;
    let width = g_pillMeasureCache.get(key);
    if (width === undefined) {
        try { width = gr.CalcTextWidth(text, font); } catch (e) { width = 0; }
        if (g_pillMeasureCache.size >= PILL_MEASURE_CACHE_LIMIT) {
            const oldest = g_pillMeasureCache.keys().next();
            if (!oldest.done) g_pillMeasureCache.delete(oldest.value);
        }
        g_pillMeasureCache.set(key, width);
    }
    return width;
}

/**
 * Measures the height of a single text line with the paint graphics.
 * @param {object} gr Paint graphics
 * @param {string} text Text to measure
 * @param {object} font Font the text is drawn with
 * @returns {number} Height in pixels, 0 when it cannot be measured
 */
function measureTextHeight(gr, text, font) {
    if (!text || !font) return 0;
    try { return gr.CalcTextHeight(text, font); } catch (e) { return 0; }
}

/**
 * Returns a dark shadow color for light text, a light shadow color for dark
 * text, so the blurred halo stays visible against both bright and dark panels.
 * @param {number} color ARGB text color
 * @returns {number} ARGB shadow color
 */
function getBlurShadowColor(color) {
    return getLuma601(color) / 255 > 0.5 ? _RGBA(0, 0, 0, 160) : _RGBA(255, 255, 255, 160);
}

/**
 * Draws text with a stack-blur fake shadow behind it: a blurred copy of the text
 * is drawn offset at (x+1, y+1) in a contrasting shadow color, then the sharp
 * text is drawn on top at (x, y) so it stays fully legible while the blurred halo
 * peeks out at the edges. Mirrors samples/basic/StackBlur (text).js: render text
 * to an offscreen image, call StackBlur, blit it, then draw sharp text over it.
 * @param {object} gr Paint graphics
 * @param {string} text Text to draw
 * @param {object} font Font the text is drawn with
 * @param {number} color ARGB color of the text
 * @param {number} x Text rectangle left edge
 * @param {number} y Text rectangle top edge
 * @param {number} w Text rectangle width
 * @param {number} h Text rectangle height
 * @param {number} flags DT_* draw flags
 * @returns {void}
 */
function drawBlurredText(gr, text, font, color, x, y, w, h, flags) {
    if (!text || !font || w <= 0 || h <= 0) return;
    if (!properties.info_text_blur.enabled) {
        gr.DrawText(text, font, color, x, y, w, h, flags);
        return;
    }
    const key = text + '\u0000' + font.Name + '@' + font.Size + '#' + font.Style +
        '\u0000' + color + '\u0000' + w + '\u0000' + h + '\u0000' + flags + '\u0000' + STACK_BLUR_RADIUS;
    let img = g_blurTextCache.get(key);
    if (!img) {
        if (g_blurTextCache.size >= BLUR_TEXT_CACHE_LIMIT) {
            const oldest = g_blurTextCache.keys().next();
            if (!oldest.done) g_blurTextCache.delete(oldest.value);
        }
        try {
            img = gdi.CreateImage(w, h);
            const g = img.GetGraphics();
            g.SetTextRenderingHint(4);
            g.DrawText(text, font, getBlurShadowColor(color), 0, 0, w, h, flags);
            img.ReleaseGraphics(g);
            img.StackBlur(STACK_BLUR_RADIUS);
        } catch (e) {
            img = null;
        }
        if (!img) return;
        g_blurTextCache.set(key, img);
    }
    // Blurred contrasting shadow behind the text.
    _drawImage(gr, img, x + TEXT_BLUR_SHADOW_X, y + TEXT_BLUR_SHADOW_Y, w, h);
    // Sharp text on top for legibility.
    gr.DrawText(text, font, color, x, y, w, h, flags);
}

/**
 * Color of the chip behind a track-info line: a dark tint on a dark panel, a
 * light tint on a light one, so the chip reads as a surface rather than as a
 * colored blob on either theme.
 * @returns {number} ARGB color
 */
function getInfoPillColor() {
    return window.IsDark
        ? _RGBA(0, 0, 0, SPECTRUM_PILL_ALPHA)
        : _RGBA(255, 255, 255, SPECTRUM_PILL_ALPHA);
}

/**
 * Draws the translucent rounded chip behind one track-info line. The chip hugs
 * the text, so the artist and the date get their own chip instead of sharing
 * one long background.
 * @param {object} gr Paint graphics
 * @param {string} text Text the chip is drawn behind
 * @param {object} font Font the text is drawn with
 * @param {number} x Text rectangle left edge
 * @param {number} y Text rectangle top edge
 * @param {number} w Text rectangle width (also the maximum chip width)
 * @param {number} h Text rectangle height
 * @param {number} [align=DT_LEFT] Alignment of the text inside the rectangle
 * @param {boolean} [vcenter=true] True when the text is drawn vertically centered in the
 *   rectangle (DT_VCENTER), false when it sits at the top of it
 * @returns {void}
 */
function drawInfoPill(gr, text, font, x, y, w, h, align, vcenter) {
    const textW = Math.min(measureTextWidth(gr, text, font), w);
    if (textW <= 0) return;
    const textH = measureTextHeight(gr, text, font) || h;
    const pillW = textW + SPECTRUM_PILL_PADDING_X * 2;
    const pillH = textH + SPECTRUM_PILL_PADDING_Y * 2;
    let pillX;
    if (align === DT_CENTER) {
        pillX = Math.round(x + (w - textW) / 2) - SPECTRUM_PILL_PADDING_X;
    } else if (align === DT_RIGHT) {
        pillX = Math.round(x + w - textW) - SPECTRUM_PILL_PADDING_X;
    } else {
        // The text itself stays at x, so the pill only overhangs on the left.
        pillX = x - SPECTRUM_PILL_PADDING_X;
    }
    if (pillX < 0) pillX = 0;
    // Vertically the chip follows the text: centered on the line when the text is
    // drawn vertically centered, aligned to the top of the line otherwise.
    const pillY = (vcenter === false)
        ? y
        : Math.round(y + (h - textH) / 2) - SPECTRUM_PILL_PADDING_Y;
    const arc = Math.min(SPECTRUM_PILL_CORNER, Math.floor(Math.min(pillW, pillH) / 2));
    gr.FillRoundRect(pillX, pillY, pillW, pillH, arc, arc, getInfoPillColor());
}


// ============================================================================
// CALLBACKS: PAINT
// ============================================================================

/**
 * Stops the waveform refresh timer while the panel is hidden and restarts it when shown.
 * @param {boolean} is_visible - New panel visibility state
 */
function on_visibility_changed(is_visible) {
    AirWaveform.onVisibilityChanged(is_visible);
    if (properties.spectrum_enabled.enabled) {
        setSpectrumPlaying(fb.IsPlaying && !fb.IsPaused && is_visible);
    }
    window.Repaint();
}

function on_paint(gr) {
    if (!window.IsVisible) return;

    // Grayscale antialiasing for every label in the panel (TextRenderingHint.AntiAlias). Under
    // Direct2D the default ClearType subpixel rendering fringes badly over the panel's
    // translucent layers - the blur image, the accent tint and the translucent chips the
    // seekbar and knob draw. Set once per frame rather than per label.
    gr.SetTextRenderingHint(4);

    const eff = getEffectiveColorsCached();
    const useTextColor = eff.useTextColor;
    const useTextColorHl = eff.useTextColorHl;
    const useBackColor = eff.useBackColor;

    // Resolve the seekbar's backdrop-dependent colors before anything paints them.
    updateSeekbarContrast(useBackColor, useTextColor);

    // A transparent panel must not be filled, or the host shows this color instead
    // of whatever is behind the panel.
    if (!window.IsTransparent) gr.FillSolidRect(0, 0, panel.w, panel.h, useBackColor);

    // Background overlay / tint (3.4, unified 12.8): one dark-in-dark-mode / light-in-light-mode
    // translucent fill shared by the blur and accent backgrounds, replacing the former separate
    // Overlay / Tint Overlay pair. 0 = off. Clamped here as well as on save.
    const bgOverlayAlpha = Math.max(MIN_OVERLAY_OPACITY, Math.min(MAX_OVERLAY_OPACITY, properties.overlay_opacity.value | 0));
    if (properties.blur.enabled && blur_img && panel.w > 0 && panel.h > 0) {
        // Use cached upscaled blur image to avoid full-panel stretch blit every frame
        const cacheKey = panel.w + '|' + panel.h + '|' + (blur_img ? blur_img.Width + 'x' + blur_img.Height : 'none');
        if (cacheKey !== blur_img_upscaled_key) {
            blur_img_upscaled = blur_img.Resize(panel.w, panel.h, 2);
            blur_img_upscaled_key = cacheKey;
        }
        _drawImage(gr, blur_img_upscaled, 0, 0, panel.w, panel.h, image.crop);
        if (bgOverlayAlpha > 0) {
            gr.FillSolidRect(0, 0, panel.w, panel.h, window.IsDark ? _RGBA(0, 0, 0, bgOverlayAlpha) : _RGBA(255, 255, 255, bgOverlayAlpha));
        }
    } else if (properties.background_mode.value === 2 && bgOverlayAlpha > 0) {
        gr.FillSolidRect(0, 0, panel.w, panel.h, window.IsDark ? _RGBA(0, 0, 0, bgOverlayAlpha) : _RGBA(255, 255, 255, bgOverlayAlpha));
    }

    // Auto-hide fade (13.6): opacity per surface, driven by updateAutoHideFade(). The
    // hit-testing zones are untouched, so a hidden surface still reveals as soon as the
    // pointer reaches it. With both options off every alpha is pinned to 255 and the
    // color scaling below is a pass-through.
    const seekbarAlpha = g_hide_alpha.seekbar;
    const waveAlpha = g_hide_alpha.waveform;
    const progressbarAlpha = g_hide_alpha.progressbar;
    const ratingAlpha = g_hide_alpha.rating;
    const seekbarVisible = seekbarAlpha > 0;
    const progressbarVisible = progressbarAlpha > 0;

    // Waveform seekbar (embedded Air Waveform, centered band) - drawn behind the
    // control chrome so buttons / text / seekbar remain fully clickable on top.
    // The Spectrum Analyzer strip is sandwiched between the waveform's two layers, so it
    // tints the unplayed half while the played half still reads on top (12.6). "Draw
    // Waveform in Front" lifts the whole band above the spectrum instead.
    const waveVisible = properties.waveform_show.enabled && !!layoutZones.waveform && waveAlpha > 0;
    const spectrumVisible = properties.spectrum_enabled.enabled && g_spectrumZone && g_spectrumFrame;
    const waveInFront = properties.spectrum_waveform_front.enabled;
    if (waveVisible) {
        if (waveInFront) {
            if (spectrumVisible) drawSpectrum(gr, g_spectrumZone);
            AirWaveform.paint(gr, useBackColor, g_waveformTransparent, 'unplayed', waveAlpha);
            AirWaveform.paint(gr, useBackColor, g_waveformTransparent, 'played', waveAlpha);
        } else {
            AirWaveform.paint(gr, useBackColor, g_waveformTransparent, 'unplayed', waveAlpha);
            if (spectrumVisible) drawSpectrum(gr, g_spectrumZone);
            AirWaveform.paint(gr, useBackColor, g_waveformTransparent, 'played', waveAlpha);
        }
    } else if (spectrumVisible) {
        // Spectrum Analyzer (Worker-based FFT) - additional visualization strip
        // drawn above background elements but behind the control chrome.
        drawSpectrum(gr, g_spectrumZone);
    }

    buttons.paint(gr);

    // Playback time display (with show/hide option) - positioned from layout zones
    if (properties.show_playback_time.enabled && fb.IsPlaying && layoutZones.time) {
        const timeText = getPlaybackTimeText();
        const timeCol = g_time_hover ? getHoverColor() : useTextColor;
        gr.DrawText(timeText, panel.fonts.playback_time, timeCol, layoutZones.time.x, layoutZones.time.y, layoutZones.time.w, layoutZones.time.h, DT_VCENTER | DT_LEFT | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
    }

    // Queue count badge on add_queue button
    if (properties.show_queue_badge.enabled && properties.btn_add_queue.enabled && buttons.buttons.add_queue) {
        const queueCount = getQueueCount();
        if (queueCount > 0) {
            const badgeSize = _scale(14);
            const badgeX = buttons.buttons.add_queue.x + buttons.buttons.add_queue.w - _scale(4);
            const badgeY = buttons.buttons.add_queue.y + (buttons.buttons.add_queue.h - badgeSize) / 2;
            gr.SetSmoothingMode(2);
            gr.FillEllipse(badgeX, badgeY, badgeSize, badgeSize, getHoverColor());
            const badgeText = queueCount > 99 ? "99+" : queueCount.toString();
            const badgeFont = badge_font;
            gr.DrawText(badgeText, badgeFont, _RGB(255, 255, 255), badgeX, badgeY, badgeSize, badgeSize, DT_CENTER | DT_VCENTER | DT_SINGLELINE);
        }
    }

    // Last.fm status indicator
    if (properties.show_lfm_status.enabled && properties.btn_lastfm.enabled && buttons.buttons.lastfm) {
        const status = buttons.buttons.lastfm._lastfmStatus;
        const statusColor = LFM_STATUS_COLORS[status];
        const indicatorSize = _scale(4);
        const indicatorX = buttons.buttons.lastfm.x + buttons.buttons.lastfm.w - _scale(6);
        const indicatorY = buttons.buttons.lastfm.y + _scale(4);
        gr.SetSmoothingMode(2);
        gr.FillEllipse(indicatorX, indicatorY, indicatorSize, indicatorSize, statusColor);
    }

    // Shuffle active dot (9.5): opt-in cue that does not rely on color alone. Redundant with the
    // glyph accent, and drawn after buttons.paint() so it layers on top as a badge - the same
    // treatment the queue counter badge and the Last.fm dot above get. Geometry is relative to the
    // button so it stays proportional down to the 20px minimum button size. Since 14.9 the dot
    // follows the Hover & Accent Color option, unlike the glyph (getShuffleActiveColor).
    if (properties.shuffle_dot.enabled && properties.btn_shuffle.enabled
        && buttons.buttons.shuffle && isShuffleOrder(plman.PlaybackOrder)) {
        const btn = buttons.buttons.shuffle;
        const dotSize = Math.max(SHUFFLE_DOT_MIN_SIZE, Math.round(btn.w * SHUFFLE_DOT_SIZE_RATIO));
        const dotInset = Math.max(SHUFFLE_DOT_MIN_INSET, Math.round(btn.w * SHUFFLE_DOT_INSET_RATIO));
        gr.SetSmoothingMode(2);
        // gr.FillEllipse(btn.x + btn.w - dotInset - dotSize, btn.y + dotInset, dotSize, dotSize, getHoverColor());
        gr.FillEllipse(btn.x + btn.w - dotInset - dotSize, btn.y + dotInset, dotSize, dotSize, useTextColor);
    }

    // Seekbar background (suppressed when the waveform replaces the seekbar, and while
    // Auto-Hide (13.5) keeps the track covered until the pointer reaches it)
    if (isClassicSeekbarMode() && layoutZones.seekbar && seekbarVisible) {
        const sbH = layoutZones.seekbar.h;
        const sbBgCol = scaleColorAlpha(g_seekbar_track_color, seekbarAlpha);
        if (properties.seekbar_rounded.enabled) {
            drawCapsuleFill(gr, layoutZones.seekbar.x, layoutZones.seekbar.y,
                layoutZones.seekbar.w, sbH, layoutZones.seekbar.w, sbBgCol);
        } else {
            gr.FillSolidRect(layoutZones.seekbar.x, layoutZones.seekbar.y, layoutZones.seekbar.w, sbH, sbBgCol);
        }
    }

    if (fb.IsPlaying) {
        // Rating stars with show/hide option - positioned from layout zones.
        // ratingAlpha > 0 is the Auto-Hide Ratings fade gate (13.6).
        if (properties.show_rating.enabled && ratingAlpha > 0) {
            rating.idle_color = withAlpha(useTextColor, STAR_IDLE_ALPHA);
            rating.paint(gr, ratingAlpha);
        }

        // Album art from layout zones
        if (properties.art.enabled && layoutZones.art) {
            if (g_img) {
                const artSize = getArtSize();
                const padding = Math.min(properties.art_padding.value, Math.floor(artSize / 2));
                const paddedSize = artSize - (padding * 2);
                if (properties.art_layout.value !== 0) {
                    // Cached masked art (7.1): built once per art/layout/size
                    // combination instead of allocating Clone/Resize/mask GDI
                    // objects on every paint frame.
                    const masked_img = getMaskedArtImage(paddedSize);
                    if (masked_img) {
                        _drawImage(gr, masked_img, layoutZones.art.x, layoutZones.art.y, paddedSize, paddedSize, image.stretch);
                    }
                } else {
                    _drawImage(gr, g_img, layoutZones.art.x, layoutZones.art.y, paddedSize, paddedSize, image.crop_top);
                }

                // Border / outline (12.5): stroked around the artwork edge and matching the
                // current shape, drawn before the hover ring so the ring still layers on top.
                if (properties.art_border.enabled) {
                    const bw = _scale(2);
                    const half = bw / 2;
                    const borderCol = properties.art_border_color.value !== -1
                        ? properties.art_border_color.value
                        //accent border
                        // : getAccentColor();
                        : withAlpha(useTextColor, 110)
                    gr.SetSmoothingMode(2);
                    if (properties.art_layout.value === 1) {
                        gr.DrawEllipse(layoutZones.art.x - half, layoutZones.art.y - half, paddedSize + bw, paddedSize + bw, bw, borderCol);
                    } else {
                        const arc = properties.art_layout.value === 2 ? Math.floor(Math.max(1, Math.min(8, paddedSize / 8))) : 0;
                        gr.DrawRoundRect(layoutZones.art.x - half, layoutZones.art.y - half, paddedSize + bw, paddedSize + bw, arc + half, arc + half, bw, borderCol);
                    }
                }
                // Hover indicator: glow ring + subtle accent overlay
                if (g_art_hover) {
                    gr.SetSmoothingMode(2);
                    const glowCol = withAlpha(getAccentColor(), 90);
                    const ringPad = _scale(2);
                    if (properties.art_layout.value === 1) {
                        gr.DrawEllipse(layoutZones.art.x - ringPad, layoutZones.art.y - ringPad, paddedSize + ringPad * 2, paddedSize + ringPad * 2, _scale(2), glowCol);
                    } else {
                        const arc = properties.art_layout.value === 2 ? Math.floor(Math.max(1, Math.min(8, paddedSize / 8))) : 0;
                        gr.DrawRoundRect(layoutZones.art.x - ringPad, layoutZones.art.y - ringPad, paddedSize + ringPad * 2, paddedSize + ringPad * 2, arc + ringPad, arc + ringPad, _scale(2), glowCol);
                    }
                    gr.FillSolidRect(layoutZones.art.x, layoutZones.art.y, paddedSize, paddedSize, withAlpha(getAccentColor(), 28));
                }
            }
        }

        // Info display with mode selection - positioned from layout zones. Drawn AFTER the
        // album art so the center-bottom text (mode 3) cannot be covered by full-height art;
        // the other modes never overlap the art, so their output is unchanged.
        if (layoutZones.info) {
            const infoLeft = layoutZones.info.x;
            const infoTop = layoutZones.info.y;
            const infoW = layoutZones.info.w;
            const infoAlign = (properties.info_position_mode.value | 0) === 3 ? DT_CENTER : 0;
            // 14.9: title and artist lines are individually hideable; zeroing their slot
            // heights keeps the date/extra stacking (and the artist slot) correct.
            const showTitle = properties.info_show_title.enabled;
            const showArtist = properties.info_show_artist.enabled;
            const titleH = showTitle ? _scale(properties.title_height.value) : 0;
            const artistH = showArtist ? _scale(properties.artist_height.value) : 0;
            const dateH = properties.info_show_date.enabled ? _scale(12) : 0;
            const extraH = properties.info_show_extra.enabled ? _scale(12) : 0;
            // One cached read for the whole block (8.7) - these used to be up to
            // four TitleFormat evaluations per paint frame.
            const ttc = getTrackTextCache();
            const titleText = ttc.title;
            const artistText = ttc.artist;
            const dateText = dateH ? ttc.date : '';
            const extraText = extraH ? ttc.extra : '';
            const artistCol = (g_artist_hover) ? getHoverColor() : useTextColor;
            // Pills behind the info lines (13.9): only while the Spectrum Analyzer is
            // on, because that is the only surface the text has to compete with.
            const pillOn = properties.spectrum_enabled.enabled && properties.spectrum_info_pill.enabled;

            if (infoAlign) {
                // Center Bottom renders artist, title, the date and the extra text (when shown) as ONE line.
                const segments = [];
                if (showArtist) segments.push(artistText);
                if (showTitle) segments.push(titleText);
                if (dateText) segments.push(dateText);
                if (extraText) segments.push(extraText);
                const oneLine = segments.join(' - ');
                if (pillOn && oneLine) {
                    drawInfoPill(gr, oneLine, panel.fonts.title, infoLeft, infoTop + _scale(4), infoW, layoutZones.info.h, DT_CENTER);
                }
                if (oneLine) {
                    drawBlurredText(gr, oneLine, panel.fonts.title, artistCol, infoLeft, infoTop + _scale(4), infoW, layoutZones.info.h, DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
                }
            } else {
                // Title + artist (separate lines)
                // title text width
                const titleW = properties.rating_auto_hide.enabled ? Math.round(ww * 0.25) : Math.round(ww * 0.15) ;
                const artistW = Math.round(ww * 0.15);
                if (pillOn) {
                    if (showTitle) drawInfoPill(gr, titleText, panel.fonts.title, infoLeft, infoTop, titleW, titleH, DT_LEFT, false);
                    if (showArtist) drawInfoPill(gr, artistText, panel.fonts.normal, infoLeft, infoTop + titleH, artistW, artistH, DT_LEFT);
                }
                if (showTitle) {
                    drawBlurredText(gr, titleText, panel.fonts.title, useTextColor, infoLeft, infoTop, titleW, titleH, DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
                }
                if (showArtist) {
                    drawBlurredText(gr, artistText, panel.fonts.normal, artistCol, infoLeft, infoTop + titleH, artistW, artistH, DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
                }
            }
            if (dateText && !infoAlign) {
                const dateY = infoTop + titleH + artistH + _scale(8);
                if (pillOn) {
                    drawInfoPill(gr, dateText, panel.fonts.date, infoLeft, dateY, infoW, dateH, DT_LEFT, false);
                }
                drawBlurredText(gr, dateText, panel.fonts.date, useTextColor, infoLeft, dateY, infoW, dateH, DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
            }
            if (extraText && !infoAlign) {
                // Own leading keeps the extra line clear of the date text.
                drawBlurredText(gr, extraText, panel.fonts.date, useTextColor, infoLeft, infoTop + titleH + artistH + dateH + _scale(8) + EXTRA_TEXT_LEADING, infoW, extraH, DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX);
            }
        }

        // Next track info from layout zones
        if (properties.nxt.enabled && layoutZones.next) {
            let flags = DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX;
            if (layoutZones.next._centerAligned) flags |= DT_CENTER;
            else if (layoutZones.next._rightAligned) flags |= DT_RIGHT;
            else flags |= DT_LEFT;
            gr.DrawText(nextTrackInfo, panel.fonts.next, useTextColor, layoutZones.next.x, layoutZones.next.y, layoutZones.next.w, layoutZones.next.h, flags);
        }

        // Seekbar progress with color mode, gradient support, and centered knob
        gr.SetSmoothingMode(2);
        if (fb.PlaybackLength > 0 && layoutZones.seekbar) {
            const pos = seekbar.pos();
            if (isClassicSeekbarMode() && seekbarVisible) {
                // Hover (or an in-flight drag) switches the fill to the panel accent and reveals the
                // knob. seekbar_hover is cleared as soon as the pointer leaves the 4-20px track,
                // which a scrub easily does, so the drag keeps the hover look alive.
                const seekbarHoverActive = seekbar_hover || seekbar.drag;
                const sbProgressColor = scaleColorAlpha(
                    getSeekbarFillColor(useTextColor, useTextColorHl, seekbarHoverActive), seekbarAlpha);
                const knobCol = properties.seekbar_knob_color.value !== -1
                    ? scaleColorAlpha(properties.seekbar_knob_color.value, seekbarAlpha)
                    : sbProgressColor;
                const safePos = Math.max(0, Math.min(pos, layoutZones.seekbar.w));
                const sbH = layoutZones.seekbar.h;
                const knobSize = _scale(12);
                // Center the knob vertically on the seekbar
                const knobY = layoutZones.seekbar.y + (sbH - knobSize) / 2;
                const useGradient = properties.seekbar_gradient_enable.enabled && safePos > 1;
                // sbProgressColor and the track color are already faded; only raw stored
                // colors (and the art accent picked fresh) take the fade here (13.6).
                const gradientStart = properties.seekbar_gradient_start_color.value !== -1
                    ? scaleColorAlpha(properties.seekbar_gradient_start_color.value, seekbarAlpha)
                    : sbProgressColor;
                const gradientEnd = properties.seekbar_gradient_end_color.value !== -1
                    ? scaleColorAlpha(properties.seekbar_gradient_end_color.value, seekbarAlpha)
                    : (art_accent ? scaleColorAlpha(art_accent, seekbarAlpha) : sbProgressColor);

                // Progress preview bar: secondary highlight from start to hover position
                if (seekbarHoverActive && seekbar_hover_pos > layoutZones.seekbar.x) {
                    const previewWidth = Math.min(
                        seekbar_hover_pos - layoutZones.seekbar.x,
                        layoutZones.seekbar.w
                    );
                    if (previewWidth > 0) {
                        const previewColor = scaleColorAlpha(withAlpha(useTextColor, 102), seekbarAlpha);
                        if (properties.seekbar_rounded.enabled) {
                            drawCapsuleFill(gr, layoutZones.seekbar.x, layoutZones.seekbar.y,
                                layoutZones.seekbar.w, sbH, previewWidth, previewColor);
                        } else {
                            gr.FillSolidRect(layoutZones.seekbar.x, layoutZones.seekbar.y, previewWidth, sbH, previewColor);
                        }
                    }
                }

                // Every fill is one brush pinned to the track, rounded or flat. The flat case used to
                // band the gradient by hand in 4px steps, which issued up to trackWidth/4 FillSolidRect
                // calls - and a brush each - on every painted frame.
                let sbFillPaint = sbProgressColor;
                if (useGradient) {
                    const gradientBrush = getTrackGradientBrush(gradientStart, gradientEnd,
                        layoutZones.seekbar.x, layoutZones.seekbar.y + sbH / 2, layoutZones.seekbar.w);
                    if (gradientBrush) sbFillPaint = gradientBrush;
                }
                // The flat edge bar always takes the plain rectangle, even with
                // Rounded Seekbar left on - it is a strip, not a capsule.
                if (properties.seekbar_rounded.enabled) {
                    drawCapsuleFill(gr, layoutZones.seekbar.x, layoutZones.seekbar.y,
                        layoutZones.seekbar.w, sbH, safePos, sbFillPaint);
                } else if (safePos > 0) {
                    // The brush is pinned to the whole track, so filling only the played width
                    // shows the leading part of the gradient - the same mapping the rounded path gets.
                    gr.FillSolidRect(layoutZones.seekbar.x, layoutZones.seekbar.y, safePos, sbH, sbFillPaint);
                }

                // Spotify-style: knob with white circular border, revealed on hover (or drag);
                // "Always Show Knob" (13.5) keeps it on the track permanently.
                if (seekbarHoverActive || properties.seekbar_knob_always.enabled) {
                    const knobBorderSize = _scale(2);
                    // const knobBorderCol = scaleColorAlpha(
                    //     isColorLight(useBackColor) ? _RGBA(0, 0, 0, 100) : _RGBA(255, 255, 255, 200), seekbarAlpha);
                    const knobBorderCol = useTextColor;
                    gr.FillEllipse(
                        layoutZones.seekbar.x + safePos - knobSize / 2 - knobBorderSize,
                        knobY - knobBorderSize,
                        knobSize + knobBorderSize * 2,
                        knobSize + knobBorderSize * 2,
                        knobBorderCol
                    );
                    gr.FillEllipse(layoutZones.seekbar.x + safePos - knobSize / 2, knobY, knobSize, knobSize, knobCol);
                }

                drawSeekbarTimeAtEnd(gr, layoutZones.seekbar, useTextColor, [
                    useBackColor,
                    g_seekbar_track_color,
                    sbProgressColor,
                    gradientStart,
                    gradientEnd
                ]);
            }
        }
        // Time labels remain relative to whichever seekbar surface is active, and hide
        // with it while Auto-Hide (13.5) is on so no label floats over an empty band.
        if (properties.show_playback_time.enabled && fb.IsPlaying) {
            if (waveVisible) {
                drawSeekbarTimeAtEnd(gr, layoutZones.waveform, useTextColor, [
                    useBackColor,
                    g_waveformTransparent ? useBackColor : g_seekbar_track_color,
                    getConfiguredSeekbarColor(useTextColor)
                ]);
            }
            const splitSurfaceVisible = properties.waveform_show.enabled ? waveVisible : seekbarVisible;
            if (splitSurfaceVisible) {
                const splitTimeCol = g_time_hover ? getHoverColor() : useTextColor;
                drawSeekbarSplitTime(gr, layoutZones.timeLeft, layoutZones.timeRight, splitTimeCol);
            }
        }

        // ---- Edge progress bar (12.1) ----
        // A flat, full-width strip at the top or bottom panel edge. Independent of the
        // seekbar and waveform toggles, so it is drawn and seeks on its own. Plain
        // rectangles only: no knob, no rounded track and no gradient - it is a strip, not
        // a capsule. Since 15.0 it shows the seekbar's hover preview while hovered/dragged.
        if (isProgressBarEnabled() && layoutZones.progressbar && progressbarVisible) {
            const zone = layoutZones.progressbar;
            const active = progressbar_hover || progressbar.drag;
            const pbPos = Math.max(0, Math.min(progressbar.pos(), zone.w));
            let pbFill;
            // The Progress Bar follows Seekbar Color Mode (15.8): the shared getSeekbarFillColor
            // resolution, including the v15.7 rule that Accent / Theme Highlight hold their
            // color while hovered or dragged while Text mode brightens to the highlight.
            pbFill = scaleColorAlpha(getSeekbarFillColor(useTextColor, useTextColorHl, active), progressbarAlpha);
            // Preview bar (15.0): the seekbar's secondary highlight from the zone's left
            // edge to the hovered x - same translucent white, flat because the strip has
            // no rounded style. While dragging it follows the pending drag position so it
            // always matches what an release would seek to.
            if (active) {
                const previewX = progressbar.drag
                    ? Math.round(progressbar.drag_seek * zone.w)
                    : progressbar_hover_pos;
                if (previewX > zone.x) {
                    const previewWidth = Math.min(previewX - zone.x, zone.w);
                    const previewColor = scaleColorAlpha(withAlpha(useTextColor, 102), progressbarAlpha);
                    gr.FillSolidRect(zone.x, zone.y, previewWidth, zone.h, previewColor);
                }
            }
            gr.FillSolidRect(zone.x, zone.y, zone.w, zone.h, scaleColorAlpha(g_seekbar_track_color, progressbarAlpha));
            if (pbPos > 0) {
                gr.FillSolidRect(zone.x, zone.y, pbPos, zone.h, pbFill);
            }
            drawSeekbarTimeAtEnd(gr, zone, useTextColor, [
                useBackColor,
                g_seekbar_track_color,
                pbFill
            ]);
        }

    }

    // Volume slider (horizontal; fixed-right or adjacent placement)
    // volAlwaysShow is the inverse of Volume Auto-Hide: unchecking Auto-Hide is what "always
    // show" means. There is no separate vol_always_show property.
    const volAutoHide = properties.volume_auto_hide.enabled;
    const volAlwaysShow = !volAutoHide;
    const volIsVisible = volAlwaysShow || vol_alpha > 0;
    
    if (properties.vol.enabled && volIsVisible && layoutZones.volume) {
        const va = volAlwaysShow ? 255 : vol_alpha;
        const vo = volAlwaysShow ? 0 : vol_y_offset;
        const vColor = withAlpha(useTextColor, va);
        // The volume slider track follows the seekbar track (50% of the chosen Color Mode
        // color). It still fades with auto-hide.
        const vBg = scaleColorAlpha(g_seekbar_track_color, va);

        // Horizontal slider on the right side
        // A non-finite fb.Volume would make volPct NaN, and Math.max/min do not neutralise NaN,
        // so a NaN width would reach the fill and fail the same way (8.10).
        const volPct = !isFinite(fb.Volume) || fb.Volume <= -100 ? 0 : vol2pos(fb.Volume);
        const volX = layoutZones.volume.x, volY = layoutZones.volume.y + vo;
        const volW = layoutZones.volume.w, volH = layoutZones.volume.h;
        const volFillW = Math.round(Math.max(0, Math.min(1, volPct)) * volW);
        const volFillCol = g_volume_hover ? getHoverColor() : vColor;
        drawCapsuleFill(gr, volX, volY, volW, volH, volW, vBg);
        if (volFillW > 0) {
            drawCapsuleFill(gr, volX, volY, volW, volH, volFillW, volFillCol);
        }
        // Volume dB text (positioned to the left of the slider, vertically centered)
        if (properties.show_vol_db.enabled && layoutZones.volumeDb) {
            const dbZone = layoutZones.volumeDb;
            const dbCol = g_volumedb_hover ? getHoverColor() : vColor;
            gr.DrawText(fb.Volume.toFixed(2) + ' dB', panel.fonts.volume_db, dbCol,
                dbZone.x, dbZone.y + vo,
                dbZone.w, dbZone.h, DT_RIGHT | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
        }
    }

    // Acknowledge spectrum frame to release it back to the Worker pool. This must
    // happen after the frame has been drawn, so the Worker can produce the next one.
    if (properties.spectrum_enabled.enabled && g_spectrumAwaitingAck) {
        g_spectrumAwaitingAck = false;
        const returned = g_spectrumFrameReturn;
        g_spectrumFrameReturn = null;
        if (g_spectrumWorker) {
            if (returned) g_spectrumWorker.postMessage({ type: 'next', frame: returned }, [returned.buffer]);
            else g_spectrumWorker.postMessage({ type: 'next', frame: null });
        }
    }
}

// ============================================================================
// CALLBACKS: PLAYBACK EVENTS
// ============================================================================
/**
 * Library / Playback Statistics metadata change notification.
 * @param {?FbMetadbHandleList} handle_list - Handles whose metadata changed
 * @param {boolean} fromhook - True when delivered by a component hook
 *     (e.g. foo_playcount). 7.12 fix: hook notifications mean the statistics
 *     snapshot is ALREADY fresh, so the hook path re-evaluates %rating% only —
 *     it never calls RefreshStats(), which would re-fire the hook and loop
 *     forever (the 8.1 freeze). It is also restricted to changes that actually
 *     involve the displayed track, so library-wide tag edits stay free.
 */
function on_metadb_changed(handle_list, fromhook) {
    // Cached title/artist/album/date/length may be stale after a tag edit
    invalidateTrackTextCache();
    if (fromhook) {
        if (handle_list && handle_list.Count > 0 && panel.metadb) {
            let touchesDisplayed = false;
            for (let i = 0; i < handle_list.Count; i++) {
                try {
                    if (handle_list[i].Compare(panel.metadb)) { touchesDisplayed = true; break; }
                } catch (e) { /* ignore */ }
            }
            if (!touchesDisplayed) return;
        }
        rating.metadb_changed(false); // hook = fresh snapshot, never RefreshStats
        return;
    }
    // Non-hook change (selection/focus/playlist switch): a live read is wanted.
    rating.metadb_changed(true);
}

function perform_skip(reason) {
    fb.Next();
    const msg = "Auto-Skip: " + reason;
    _ttSafe(msg);
    window.SetTimeout(() => { if (tooltip.Text === msg) _ttSafe(""); }, 2000);
}

function check_skip_conditions() {
    const order = plman.PlaybackOrder;
    const filter = properties.skip_order_filter.value;
    if (filter === 1) {
        // Shuffle family: orders 3-6.
        if (order < 3 || order > 6) return false;
    } else if (filter === 2) {
        // Repeat playlist: order 1.
        if (order !== 1) return false;
    } else if (filter === 3) {
        // Repeat one: order 2.
        if (order !== 2) return false;
    }
    return true;
}

function on_playback_new_track() {
    invalidateTrackTextCache();
    updateNextTrackInfo();
    update_album_art(fb.GetNowPlaying());
    // Re-enable waveform module for new track
    if (properties.waveform_show.enabled && fb.IsPlaying && !fb.IsPaused) {
        AirWaveform.setEnabled(true);
    }
    AirWaveform.onNewTrack();

    // Sync spectrum analyzer: refresh accent colors and mark as playing
    if (properties.spectrum_enabled.enabled) {
        setSpectrumPlaying(true);
        rebuildSpectrumBrushes();
    }

    const handle = fb.GetNowPlaying();
    if (!handle) return;

    LastFM.Scrobbler.state.curHandle = handle;
    LastFM.Scrobbler.state.timePlayed = 0;
    LastFM.Scrobbler.state.hasScrobbled = false;
    LastFM.Scrobbler.state.hasUpdatedNowPlaying = false;
    LastFM.Scrobbler.state.lastOfflineSubmitMinute = -1;
    // Evaluate the scrobble skip query once per track (7.9): a track either
    // matches the query or not for its whole duration, so the result is cached
    // here instead of re-running fb.GetQueryItems every on_playback_time tick.
    LastFM.Scrobbler.state.skipQueryMatch = LastFM.Scrobbler.evalSkipQuery(handle);
    ListenBrainz.state.curHandle = handle;
    ListenBrainz.state.timePlayed = 0;
    ListenBrainz.state.hasScrobbled = false;
    ListenBrainz.state.lastOfflineSubmitMinute = -1;
    ListenBrainz.state.skipQueryMatch = ListenBrainz.evalSkipQuery(handle);

    if (LastFM.config.sessionKey) {
        // A track excluded by the scrobble skip query is never scrobbled, so it is
        // not announced as "now playing" either (validatePlayback applies the same
        // filter before scrobbling).
        if (!LastFM.Scrobbler.state.skipQueryMatch) LastFM.Scrobbler.doUpdateNowPlaying(handle);
        // Metadata sync is opt-in (Sync.AutoSyncOnTrackStart, default OFF): it
        // triggers an API fetch + tag write per track start when enabled.
        // Batch Sync is the primary manual sync path, and the loved tag
        // updates immediately on love-button toggle.
        if (properties.sync_auto.enabled) {
            LastFM.Scrobbler.syncMetadata(handle);
        }
    }

    panel.item_focus_change();
    buttons.update();

    if (properties.auto_skip.enabled && check_skip_conditions()) {
        const ratingVal = parseInt(getTF('%rating%').EvalWithMetadb(handle)) || 0;
        if (ratingVal > 0 && ratingVal < properties.skip_threshold.value) {
            perform_skip("Rating below " + properties.skip_threshold.value);
            return;
        }
    }

    if (properties.custom_skip_query_enabled.enabled && check_skip_conditions()) {
        const query = properties.custom_skip_query.value;
        if (query) {
            try {
                const handleList = new FbMetadbHandleList(handle);
                const results = fb.GetQueryItems(handleList, query);
                if (results.Count > 0) {
                    perform_skip("Matches custom query");
                    return;
                }
            } catch (e) {
                LastFM._log("Error evaluating custom skip query: " + e.message);
            }
        }
    }
}

function on_get_album_art_done(handle, art_id, image, image_path) {
    if (handle && g_metadb && handle.Compare(g_metadb)) {
        g_img_full_res = image;
        g_img_path = image_path;
        if (g_img_full_res) {
            if (g_img_full_res.Width > MAX_ART_SCALE_WIDTH) {
                const r = MAX_ART_SCALE_WIDTH / g_img_full_res.Width;
                g_img = g_img_full_res.Resize(MAX_ART_SCALE_WIDTH, g_img_full_res.Height * r, 2);
            } else {
                g_img = g_img_full_res;
            }
            g_art_gen++; // invalidate the cached masked-art image
            // Keep an un-blurred source so the blur can be (re)generated on demand
            // without re-fetching the artwork, improving track-change performance.
            blur_src_img = g_img.Clone(0, 0, g_img.Width, g_img.Height);
            // Drop the previous track's blur immediately: updateBlur() below is
            // debounced 200ms, and the Repaint() at the end of this function would
            // otherwise blit the OLD track's blur behind the new artwork for that
            // whole window (worse while skipping tracks quickly). updateBlur()
            // still has the un-blurred source it needs to rebuild it.
            blur_img = null;
            blur_img_upscaled = null;
            blur_img_upscaled_key = '';
            updateBlur();
            // Apply the album-art theme colour scheme (10.8). The panel-scaled copy is used
            // instead of the full-resolution original: the palette stage only needs colour
            // families, and a ~200px wide source keeps the per-track K-means pass cheap.
            // The flag says whether any role changed; those colours are baked into the
            // memoized button glyphs, so a change has to rebuild them.
            const schemeChanged = setArtScheme(g_img);
            if (schemeChanged) buttons.update();
            // Refresh spectrum analyzer brushes if using album-art accent color. The accent
            // is one of the scheme roles, so the same signature covers it.
            if (properties.spectrum_enabled.enabled && (properties.spectrum_color.value === 'art' || properties.spectrum_color.value === 'text')) {
                rebuildSpectrumBrushes();
            }
            // release the full-resolution original now that it has served its only
            // purpose. Since 9.6 the picture viewer takes the track handle, so nothing
            // reads g_img_full_res any more - keeping it pinned a multi-megabyte bitmap
            // for the whole track, which is the opposite of what the 8.7 leak work aimed
            // for. The previous `image = null` was a no-op: `image` is a by-value
            // parameter, so assigning to it freed nothing and only misled the reader.
            // g_img ALIASES g_img_full_res when the art was already small enough, so the
            // alias check is what keeps the displayed image alive.
            g_img_full_res = null;
        } else {
            // No artwork for this track. Release the previous track's images
            // instead of leaving g_img pointing at a released bitmap (on_paint
            // would keep drawing the old track's art, and after disposal at a
            // disposed one).
            g_img = null;
            blur_src_img = null;
            blur_img = null;
            blur_img_upscaled = null;
            blur_img_upscaled_key = '';
            g_art_gen++;
            // Same staleness applies to the art scheme: it was derived from this track's
            // art, and nothing else in this branch clears it, so the previous track's
            // colours stayed for the whole of the next one.
            if (setArtScheme(null)) buttons.update();
            // Spectrum: no artwork means no art accent, so fall back to fixed color
            if (properties.spectrum_enabled.enabled && (properties.spectrum_color.value === 'art' || properties.spectrum_color.value === 'text')) {
                rebuildSpectrumBrushes();
            }
        }
        // prevFull/prevScaled/prevBlurSrc used to be captured here so an explicit release could
        // free the outgoing track's images. JSplitter has no image release API, so they were pure
        // overhead: dropping the last reference is what reclaims them.
        g_art_masked = null;
        g_art_masked_key = '';
        window.Repaint();
    }
}

// Generates the blurred background from the cached source image, debounced so
// rapid changes (e.g. track switches, intensity slider) don't stack expensive
// StackBlur calls. The album art is downscaled before blurring: StackBlur cost
// is O(n) in pixel count, so a quarter-size image is 16x faster while the
// upscaled result is visually equivalent (the dominant colors and blur
// character are preserved by the downscale).
// Adaptive downscale: larger panels use smaller downscale to reduce computation
function getBlurDownscale() {
    const area = panel.w * panel.h;
    if (area > 4000000) return 0.125;      // > 2000x2000: 64x fewer pixels
    if (area > 1000000) return 0.15;       // > 1000x1000: ~44x fewer pixels
    return 0.25;                            // default: 16x fewer pixels
}
let blurDebounceTimer = null;
function updateBlur() {
    if (blurDebounceTimer) window.ClearTimeout(blurDebounceTimer);
    blurDebounceTimer = window.SetTimeout(() => {
        blurDebounceTimer = null;
        if (blur_src_img) {
            const downscale = getBlurDownscale();
            const targetW = Math.max(1, Math.round(panel.w * downscale));
            const targetH = Math.max(1, Math.round(panel.h * downscale));

            let cropW = blur_src_img.Width;
            let cropH = blur_src_img.Height;
            if (panel.w > 0 && panel.h > 0) {
                const aspectRatio = panel.w / panel.h;
                if (cropW / cropH > aspectRatio) {
                    cropW = Math.round(cropH * aspectRatio);
                } else {
                    cropH = Math.round(cropW / aspectRatio);
                }
            }
            cropW = Math.max(1, Math.min(cropW, blur_src_img.Width));
            cropH = Math.max(1, Math.min(cropH, blur_src_img.Height));
            const cropX = Math.round((blur_src_img.Width - cropW) / 2);
            const cropY = Math.round((blur_src_img.Height - cropH) / 2);
            const cropped = blur_src_img.Clone(cropX, cropY, cropW, cropH);

            const w = Math.min(cropped.Width, targetW);
            const h = Math.min(cropped.Height, targetH);
            const small = cropped.Resize(w, h, 2);
            // `cropped` was only an intermediate for the downscale, so letting it go out of
            // scope here reclaims the full-size clone instead of holding one per regeneration.
            small.StackBlur(Math.max(1, Math.round(getBlurRadius() * downscale)));
            // Replace the images this one supersedes.
            blur_img = small;
            // Invalidate upscaled cache when blur_img changes
            blur_img_upscaled = null;
            blur_img_upscaled_key = '';
            if (properties.blur.enabled) window.Repaint();
        }
    }, 200);
}

function update_album_art(metadb) {
    g_metadb = metadb;
    // A pending request belongs to the previous track and GetAlbumArtAsync throws on a null
    // handle, so drop the timer rather than letting it fire after a stop or track change.
    if (artDebounceTimer) {
        window.ClearTimeout(artDebounceTimer);
        artDebounceTimer = null;
    }
    if (!g_metadb) return;

    artDebounceTimer = window.SetTimeout(() => {
        // Cleared before the call, so a throw cannot leave a stale id behind.
        artDebounceTimer = null;
        // Capture the handle this request is for: the promise resolves later, and
        // g_metadb may already point at the next track by then. Passing the captured
        // handle lets the Compare() guard in on_get_album_art_done() reject artwork
        // that arrives after a track change instead of applying it to the new track.
        const requestHandle = g_metadb;
        if (!requestHandle) return;
        utils.GetAlbumArtAsyncV2(window.ID, requestHandle, 0).then((res) => {
            // ArtPromiseResult = { image, path }; hand the same arguments the V1
            // callback used to receive so the rest of this handler is untouched.
            on_get_album_art_done(requestHandle, 0, res.image, res.path);
        }).catch((e) => {
            if (debugMode) console.log('[Fluent] Album art request failed: ' + (e && e.message ? e.message : e));
        });
    }, 500);
}

function on_playback_time() {
    AirWaveform.onPlaybackTime();
    if (fb.IsPlaying && LastFM.Scrobbler.state.curHandle) {
        LastFM.Scrobbler.state.timePlayed = fb.PlaybackTime;
        LastFM.Scrobbler.validatePlayback();

        // Submit offline cache every 60 seconds of playback
        const currentMinute = Math.floor(LastFM.Scrobbler.state.timePlayed / 60);
        if (currentMinute > LastFM.Scrobbler.state.lastOfflineSubmitMinute) {
            LastFM.Scrobbler.state.lastOfflineSubmitMinute = currentMinute;
            LastFM.Scrobbler.submitOfflineCache();
        }
    }

    // ListenBrainz tracks playback independently of Last.fm being configured.
    if (fb.IsPlaying && ListenBrainz.state.curHandle) {
        ListenBrainz.state.timePlayed = fb.PlaybackTime;
        ListenBrainz.validatePlayback();
        const lbMinute = Math.floor(ListenBrainz.state.timePlayed / 60);
        if (lbMinute > ListenBrainz.state.lastOfflineSubmitMinute) {
            ListenBrainz.state.lastOfflineSubmitMinute = lbMinute;
            ListenBrainz.submitOfflineCache();
        }
    }

    if (properties.preview_mode.enabled && fb.IsPlaying && fb.PlaybackLength > 0) {
        let shouldSkip = false;
        if (properties.preview_unit.value === 0) {
            if (fb.PlaybackTime >= properties.preview_val.value) shouldSkip = true;
        } else {
            if (fb.PlaybackTime >= (fb.PlaybackLength * (properties.preview_val.value / 100))) shouldSkip = true;
        }
        if (shouldSkip) { fb.Next(); return; }
    }
    // Repaint only the active playback-time display zone(s).
    // the zone list is now built from the ACTIVE placement mode instead of
    // always offering all three plus the seekbar/waveform anchor. Two problems with
    // the old list: modes 1-3 never draw layoutZones.time (it is only populated for
    // DEFAULT and BEFORE_LOVE), so those repaints were pure waste; and in mode END
    // the "anchor" is the whole waveform band, so every playback tick forced a
    // full-band repaint - the exact per-second GDI cost the 7.9 band-scoped work
    // removed. The band is now only repainted for the label, not the whole surface.
    if (properties.show_playback_time.enabled) {
        const timeMode = properties.seekbar_time_mode.value;
        const zonesToRepaint = [];
        if (timeMode === SEEKBAR_TIME_DEFAULT || timeMode === SEEKBAR_TIME_BEFORE_LOVE) {
            zonesToRepaint.push(layoutZones.time);
        } else if (timeMode === SEEKBAR_TIME_SPLIT) {
            zonesToRepaint.push(layoutZones.timeLeft, layoutZones.timeRight);
        } else {
            // Combined-at-End: the label is right-aligned inside the active seekbar
            // surface, so clip to that strip instead of the full band height. With both
            // seekbars disabled there is no surface (and no label) to repaint.
            const anchor = properties.waveform_show.enabled ? layoutZones.waveform
                : (properties.sbar.enabled ? layoutZones.seekbar : null);
            if (anchor) zonesToRepaint.push({ x: anchor.x, y: anchor.y, w: anchor.w, h: anchor.h });
        }
        for (const zone of zonesToRepaint) {
            if (zone) window.RepaintRect(zone.x, zone.y, zone.w, zone.h);
        }
    }

    // The edge progress bar repaints its own strip on each playback tick. The vendor sample
    // (samples/complete/js/seekbar.js) happens to run a 150ms interval that also refreshes
    // this rect, but that is an implementation detail rather than documented API and the
    // samples directory is overwritten on every component update - so this file does not
    // depend on it for the bar's motion.
    if (isProgressBarEnabled() && fb.IsPlaying && layoutZones.progressbar) {
        const bar = layoutZones.progressbar;
        window.RepaintRect(bar.x, bar.y, bar.w, bar.h);
    }
}

function on_playback_edited() {
    invalidateTrackTextCache();
    buttons.update();
    window.Repaint();
}

function on_playback_seek() {
    seekbar.playback_seek();
}

function on_playback_stop(reason) {
    invalidateTrackTextCache();
    if (artDebounceTimer) {
        window.ClearTimeout(artDebounceTimer);
        artDebounceTimer = null;
    }
    AirWaveform.onStop();
    // Sync spectrum analyzer: a track change stops the outgoing track and starts the next one,
    // so keep running through it. Only a real stop (not StartingAnotherTrack) parks the analysis.
    if (properties.spectrum_enabled.enabled && reason !== 2) {
        setSpectrumPlaying(false);
    }
    // Re-evaluate waveform enablement (stops the band on stop; playback state
    // is part of the sync key so the module is disabled until playback resumes)
    syncWaveform();
    LastFM.Scrobbler.state.curHandle = null;
    LastFM.Scrobbler.state.timePlayed = 0;
    ListenBrainz.state.curHandle = null;
    ListenBrainz.state.timePlayed = 0;

    // Disable background blur on stop: clear references so the next paint frame shows the
    // solid background instead of the old track's blur.
    // properties.blur.enabled is intentionally left untouched — update_album_art() will
    // rebuild blur_img / blur_src_img when the next track loads.
    blur_img = null;
    blur_img_upscaled = null;
    blur_img_upscaled_key = '';

    buttons.update();
    window.Repaint();

    if (reason != 2) {
        panel.item_focus_change();
    }
}

function on_playback_pause() {
    // Re-evaluate waveform enablement: unpausing after a resize while paused
    // previously left the module disabled (setEnabled was only called from
    // on_size / on_playback_new_track), leaving the band blank permanently.
    syncWaveform();
    // on_playback_pause fires for both edges; IsPaused picks the resume one. A track
    // that started while paused has no waveform yet, and setEnabled() cannot help
    // because it is already enabled - so re-arm generation explicitly.
    if (!fb.IsPaused) AirWaveform.onResume();
    // Sync spectrum analyzer: a pause transition flips the playing flag. Paused tracks
    // keep their last frame on screen (matching the waveform band's behavior); only
    // the moving analysis stops, and the Worker parks once the display decays.
    if (properties.spectrum_enabled.enabled) {
        setSpectrumPlaying(!fb.IsPaused);
    }
    buttons.update();
    window.Repaint();
}

function on_playback_starting() {
    invalidateTrackTextCache();
    syncWaveform();
    // Sync spectrum analyzer: playback starting means playing is about to become true
    if (properties.spectrum_enabled.enabled) {
        setSpectrumPlaying(true);
    }
    buttons.update();
    window.Repaint();
}

function on_playback_dynamic_info_track() {
    // Streaming radio updates its title/artist on this event, and the cached
    // per-track text would otherwise stay frozen on the first value.
    invalidateTrackTextCache();
    panel.item_focus_change();
}

function on_playback_order_changed() {
    updateNextTrackInfo();
    buttons.update();
    window.Repaint();
}

function on_playlists_changed() {
    window.Repaint();
}

function on_item_focus_change() {
    panel.item_focus_change();
}

function on_colours_changed() {
    updateColors();
    buttons.update();
    // The Fixed Color spectrum mode defaults to the theme highlight, so the spectrum
    // brushes must rebuild on a theme / DUI-CUI color change too (15.3).
    rebuildSpectrumBrushes();
    // The seekbar gradient brush is built from the fill colors, so a theme or accent change
    // has to drop it; getTrackGradientBrush() rebuilds it on the next painted frame.
    g_track_gradient_brush = null;
    g_track_gradient_key = '';
}

function on_volume_change() {
    buttons.update();
    volume.volume_change();
    trigger_vol_animation();
    window.Repaint();
}

// ============================================================================
// CALLBACKS: MOUSE EVENTS
// ============================================================================
function on_mouse_wheel(step, x, y, mask) {
    // Route wheel (with Ctrl/Shift/Alt zoom support) to the waveform when over it
    if (properties.waveform_show.enabled && AirWaveform.onWheel(step, x, y)) return;
    if (!volume.wheel(step)) {
        let easy_vol = vol2pos(fb.Volume);
        easy_vol += step / 20;
        fb.Volume = pos2vol(easy_vol);
    }
    trigger_vol_animation();
}

function trigger_vol_animation() {
    if (vol_hide_timeout) window.ClearTimeout(vol_hide_timeout);
    if (vol_fade_timer) window.ClearInterval(vol_fade_timer);

    const volAutoHide = properties.volume_auto_hide.enabled;

    // Auto-hide off means the slider is always visible, so snap to full opacity and skip
    // the fade. (8.11: the separate always_show check is gone - it was equivalent to !volAutoHide.)
    if (!volAutoHide) {
        vol_alpha = 255;
        vol_y_offset = 0;
        window.Repaint();
        return;
    }

    // the fade steps and timings now use the VOL_* constants declared for them,
    // instead of repeating the same six magic numbers in both directions.
    vol_fade_timer = window.SetInterval(() => {
        let changed = false;
        if (vol_alpha < 255) { vol_alpha = Math.min(255, vol_alpha + VOL_FADE_INCREMENT); changed = true; }
        if (vol_y_offset > 0) { vol_y_offset = Math.max(0, vol_y_offset - 1); changed = true; }
        if (changed) window.Repaint();
        else {
            window.ClearInterval(vol_fade_timer);
            vol_fade_timer = null;
            vol_hide_timeout = window.SetTimeout(hide_vol_animation, VOL_HIDE_DELAY);
        }
    }, VOL_ANIMATION_INTERVAL);
}

function hide_vol_animation() {
    // Nothing to fade when Auto-Hide is off - that is now the "always show" state.
    if (!properties.volume_auto_hide.enabled) return;

    if (vol_fade_timer) window.ClearInterval(vol_fade_timer);
    vol_fade_timer = window.SetInterval(() => {
        let changed = false;
        if (vol_alpha > 0) { vol_alpha = Math.max(0, vol_alpha - VOL_FADE_DECREMENT); changed = true; }
        if (vol_y_offset < VOL_MAX_OFFSET) { vol_y_offset = Math.min(VOL_MAX_OFFSET, vol_y_offset + 0.5); changed = true; }
        if (changed) window.Repaint();
        else {
            window.ClearInterval(vol_fade_timer);
            vol_fade_timer = null;
        }
    }, VOL_ANIMATION_INTERVAL);
}

/**
 * Multiplies the alpha channel of an ARGB color (13.6). Used to fade the auto-hide
 * surfaces; a 255 pass-through returns the input untouched.
 * @param {number} color ARGB color
 * @param {number} alpha 0-255 fade factor
 * @returns {number} ARGB color at the given alpha
 */
function scaleColorAlpha(color, alpha) {
    if (alpha >= 255) return color;
    return (((Math.round(((color >>> 24) & 0xFF) * alpha / 255)) << 24) | (color & 0x00FFFFFF)) >>> 0;
}

const AUTOHIDE_SURFACES = ['seekbar', 'waveform', 'progressbar', 'rating'];

/**
 * Repaints the zone one auto-hidden surface occupies (13.6).
 * @param {string} name Surface key of AUTOHIDE_SURFACES
 * @returns {void}
 */
function repaintAutoHideSurface(name) {
    if (name === 'seekbar') { _repaintSeekbarHoverRect(); return; }
    if (name === 'progressbar') { _repaintProgressBarRect(); return; }
    if (name === 'waveform') {
        if (layoutZones.waveform) {
            window.RepaintRect(layoutZones.waveform.x, layoutZones.waveform.y, layoutZones.waveform.w, layoutZones.waveform.h);
        }
        return;
    }
    if (name === 'rating' && rating.w > 0 && rating.h > 0 && rating.x > 0) {
        window.RepaintRect(rating.x, rating.y, rating.w, rating.h);
    }
}

function stopAutoHideFade() {
    if (g_hide_fade_timer) { window.ClearInterval(g_hide_fade_timer); g_hide_fade_timer = null; }
    if (g_hide_delay_timer) { window.ClearTimeout(g_hide_delay_timer); g_hide_delay_timer = null; }
}

/**
 * Starts the per-timer fade that steers every surface alpha toward its target (13.6).
 * No-op while a loop is already running; the loop reads the targets live, so retargeting
 * never needs to restart it.
 * @returns {void}
 */
function startAutoHideFadeLoop() {
    if (g_hide_fade_timer) return;
    const tgt = g_hide_target;
    g_hide_fade_timer = window.SetInterval(() => {
        let moved = false;
        for (const name of AUTOHIDE_SURFACES) {
            const a = g_hide_alpha[name];
            const t = tgt[name];
            if (a === t) continue;
            const step = a < t ? AUTOHIDE_FADE_INCREMENT : -AUTOHIDE_FADE_DECREMENT;
            g_hide_alpha[name] = Math.max(0, Math.min(255, a + step));
            repaintAutoHideSurface(name);
            moved = true;
        }
        if (!moved) stopAutoHideFade();
    }, AUTOHIDE_FADE_INTERVAL);
}

/**
 * Recomputes every auto-hide fade target from the current hover/drag state and steers
 * the alphas toward them (13.6). Called after any hover-state change, on mouse leave,
 * from the two auto-hide menu toggles and from on_size - so a panel that loads with
 * auto-hide enabled fades its surfaces out without waiting for the first pointer move.
 * Turning an option OFF snaps its surfaces straight back to full opacity, the same snap
 * trigger_vol_animation() uses for the volume slider; only fade-out and the animated
 * reveal run through the timer.
 *
 * A pure fade-out (the pointer left the panel) lingers at full opacity for
 * AUTOHIDE_HIDE_DELAY before the fade starts, mirroring the volume slider's hold.
 * Fade-ins and mixed transitions - e.g. the pointer crossing from the seekbar to the
 * rating stars - run immediately so hover stays responsive. Re-entering during the
 * hold cancels the pending fade-out.
 * @returns {void}
 */
function updateAutoHideFade() {
    const seekAuto = properties.seekbar_auto_hide.enabled;
    const rateAuto = properties.rating_auto_hide.enabled;
    const tgt = g_hide_target;
    tgt.seekbar = (!seekAuto || seekbar_hover || seekbar.drag) ? 255 : 0;
    tgt.waveform = (!seekAuto || g_waveHover || AirWaveform.isDragging()) ? 255 : 0;
    tgt.progressbar = (!seekAuto || progressbar_hover || progressbar.drag) ? 255 : 0;
    tgt.rating = (!rateAuto || rating.hover) ? 255 : 0;
    if (!seekAuto) { g_hide_alpha.seekbar = 255; g_hide_alpha.waveform = 255; g_hide_alpha.progressbar = 255; }
    if (!rateAuto) g_hide_alpha.rating = 255;
    if (!seekAuto && !rateAuto) { stopAutoHideFade(); return; }
    if (g_hide_fade_timer) return;   // already stepping; the loop reads the new targets live
    const pending = AUTOHIDE_SURFACES.filter(n => g_hide_alpha[n] !== tgt[n]);
    if (!pending.length) return;
    if (g_hide_delay_timer) { window.ClearTimeout(g_hide_delay_timer); g_hide_delay_timer = null; }
    if (!pending.every(n => g_hide_alpha[n] > tgt[n])) { startAutoHideFadeLoop(); return; }
    g_hide_delay_timer = window.SetTimeout(() => {
        g_hide_delay_timer = null;
        startAutoHideFadeLoop();
    }, AUTOHIDE_HIDE_DELAY);
}

/**
 * Replaces the alpha channel of an ARGB color (alpha 0-255). Not the same operation as
 * scaleColorAlpha(), which multiplies the existing alpha - use that for fading surfaces.
 * @param {number} color ARGB color
 * @param {number} alpha 0-255 replacement alpha
 * @returns {number} ARGB color at the given alpha
 */
function withAlpha(color, alpha) {
    return (alpha << 24) | (color & 0x00FFFFFF);
}

let g_waveHover = false; // true while the pointer is over the waveform band

let g_artistTextWKey = null;
let g_artistTextWVal = 0;
/**
 * Cached pixel width of the current artist name (7.9). on_mouse_move() measured
 * the string with GDI (_textWidth) on every pointer move; the width only
 * changes when the artist name or the normal font's family/size changes.
 * @param {string} [artistName] - Pre-evaluated artist name (avoids re-eval)
 * @returns {number} Text width in pixels
 */
function getArtistTextW(artistName) {
    if (artistName === undefined) artistName = getTrackTextCache().artist;
    const font = panel.fonts.normal;
    const key = artistName + '|' + (font ? (font.Name + '@' + font.Size) : '');
    if (key !== g_artistTextWKey) {
        g_artistTextWKey = key;
        g_artistTextWVal = _textWidth(artistName, font);
    }
    return g_artistTextWVal;
}

function on_mouse_move(x, y) {
    // While dragging the waveform (seek), keep routing even if the pointer
    // briefly leaves the band; otherwise route when it is over the band.
    if (properties.waveform_show.enabled && AirWaveform.onMouseMove(x, y)) {
        window.SetCursor(IDC_HAND);
        g_waveHover = true;
        // Hover time tooltip (works while paused and during drag-seek preview)
        const hoverTime = AirWaveform.timeAt(x, y);
        if (hoverTime !== null) {
            _setTooltip(formatTime(hoverTime) + ' / ' + getTrackTextCache().length);
        } else {
            _ttSafe('');
        }
        updateAutoHideFade();
        return;
    }
    // Band-exit transition: the pointer left the seekbar band but is still
    // inside the panel (on_mouse_leave only fires when leaving the whole
    // window), so dismiss the tooltip here or it would persist indefinitely.
    if (g_waveHover) {
        g_waveHover = false;
        _ttSafe('');
        updateAutoHideFade();
    }
    let newCursor = IDC_ARROW;
    let overUI = false;

    // Track album art hover state
    const wasArtHover = g_art_hover;
    g_art_hover = false;
    if (properties.art.enabled && g_img && layoutZones.art) {
        const artSize = getArtSize();
        const padding = Math.min(properties.art_padding.value, Math.floor(artSize / 2));
        const paddedSize = artSize - (padding * 2);
        if (x >= layoutZones.art.x && x <= layoutZones.art.x + paddedSize &&
            y >= layoutZones.art.y && y <= layoutZones.art.y + paddedSize) {
            g_art_hover = true;
        }
    }
    if (wasArtHover !== g_art_hover && layoutZones.art) {
        window.RepaintRect(layoutZones.art.x - _scale(4), layoutZones.art.y - _scale(4), layoutZones.art.w + _scale(8), layoutZones.art.h + _scale(8));
    }

    // Track seekbar hover state (suppressed when the waveform replaces the seekbar)
    const wasSeekbarHover = seekbar_hover;
    const prevSeekbarHoverPos = seekbar_hover_pos;
    seekbar_hover = false;
    if (isClassicSeekbarMode() && layoutZones.seekbar) {
        if (x >= layoutZones.seekbar.x && x <= layoutZones.seekbar.x + layoutZones.seekbar.w &&
            y >= layoutZones.seekbar.y && y <= layoutZones.seekbar.y + layoutZones.seekbar.h) {
            seekbar_hover = true;
            seekbar_hover_pos = x;
        }
    }
    // Repaint on enter/leave AND whenever the hovered position actually moved.
    // seekbar_hover_pos sizes the preview highlight in on_paint, so that highlight
    // tracks the pointer: without this per-move repaint it freezes at its entry width.
    if (layoutZones.seekbar && (wasSeekbarHover !== seekbar_hover
        || (seekbar_hover && prevSeekbarHoverPos !== seekbar_hover_pos))) {
        _repaintSeekbarHoverRect();
    }

    // Track edge progress bar hover state. It has no preview highlight or knob, so only
    // enter/leave needs a repaint.
    const wasProgressBarHover = progressbar_hover;
    const prevProgressBarHoverPos = progressbar_hover_pos;
    progressbar_hover = false;
    if (isProgressBarEnabled() && layoutZones.progressbar) {
        if (x >= layoutZones.progressbar.x && x <= layoutZones.progressbar.x + layoutZones.progressbar.w &&
            y >= layoutZones.progressbar.y && y <= layoutZones.progressbar.y + layoutZones.progressbar.h) {
            progressbar_hover = true;
            progressbar_hover_pos = x;
        }
    }
    // Repaint on enter/leave AND whenever the hovered position actually moved, so the
    // preview bar tracks the cursor (mirrors the classic seekbar's hover handling).
    if (wasProgressBarHover !== progressbar_hover
        || (progressbar_hover && prevProgressBarHoverPos !== progressbar_hover_pos)) {
        _repaintProgressBarRect();
    }

    // The dB label belongs to the volume UI (10.8): hovering it reveals a fading volume control
    // and gets the hand cursor, exactly like the slider it sits next to.
    const volHover = volume.move(x, y) || isVolumeDbHit(x, y);
    // rating.move() is evaluated unconditionally (13.6): short-circuiting it behind
    // buttons.move() left rating.hover stale whenever a button sat under the pointer,
    // which the Auto-Hide Ratings fade visibility depends on.
    const overButtons = buttons.move(x, y);
    const overRating = rating.move(x, y);
    const overSeekbar = isClassicSeekbarMode() && seekbar.move(x, y);
    if (overButtons || overRating || overSeekbar || volHover) {
        overUI = true;
        if (volHover) trigger_vol_animation();
    }
    // The edge progress bar has its own widget, so route it after the classic one and never
    // let a busy control bar swallow the whole edge strip.
    if (isProgressBarEnabled() && progressbar.move(x, y)) {
        overUI = true;
    }

    // Hover tooltip: the edge progress bar shows the time under the pointer and the track
    // length, mirroring the waveform band. It has no knob and no preview bar, so the tooltip
    // is the hover feedback. Written after seekbar.move()/progressbar.move(), which own the
    // same tooltip for the classic track and would otherwise overwrite this text.
    if (progressbar_hover && fb.PlaybackLength > 0 && layoutZones.progressbar.w > 0) {
        const frac = Math.max(0, Math.min(1, (x - layoutZones.progressbar.x) / layoutZones.progressbar.w));
        _setTooltip(formatTime(frac * fb.PlaybackLength) + ' / ' + getTrackTextCache().length);
    } else if (!seekbar_hover && !progressbar_hover && !overUI) {
        // Only clear when no tooltip-owning widget is hovered (13.6 fix): this used to
        // fire while over a button, the stars or the volume slider, wiping the tooltip
        // they had just set a few lines earlier - the "tooltip flashes and disappears"
        // bug that has been present since dc7c6b9.
        _ttSafe('');
    }

    // Check if hovering over artist name (clickable area to search library) - with toggle
    // 14.9: skipped while the artist line is hidden, and the slot follows Show Title.
    if (!overUI && fb.IsPlaying && layoutZones.info && properties.info_show_artist.enabled) {
        const artistName = getTrackTextCache().artist;
        const textX = layoutZones.info.x;
        const textBoundingW = layoutZones.info.w;
        const textW = Math.min(textBoundingW, getArtistTextW(artistName));
        const textY = layoutZones.info.y + (properties.info_show_title.enabled ? _scale(properties.title_height.value) : 0);
        const textH = _scale(properties.artist_height.value);
        if (x >= textX && x <= textX + textW && y >= textY && y <= textY + textH) {
            overUI = true;
            g_artist_hover = true;
        } else {
            g_artist_hover = false;
        }
    } else {
        g_artist_hover = false;
    }

    const wasVolHover = g_volume_hover;
    g_volume_hover = volHover;
    if (wasVolHover !== g_volume_hover && layoutZones.volume) {
        window.RepaintRect(layoutZones.volume.x, layoutZones.volume.y, layoutZones.volume.w, layoutZones.volume.h);
    }

    const wasDbHover = g_volumedb_hover;
    g_volumedb_hover = isVolumeDbHit(x, y);
    if (wasDbHover !== g_volumedb_hover && layoutZones.volumeDb) {
        window.RepaintRect(layoutZones.volumeDb.x, layoutZones.volumeDb.y, layoutZones.volumeDb.w, layoutZones.volumeDb.h);
    }

    const wasTimeHover = g_time_hover;
    if (properties.show_playback_time.enabled && fb.IsPlaying) {
        const timeMode = properties.seekbar_time_mode.value;
        const pointInZone = (zone) => zone && x >= zone.x && x <= zone.x + zone.w && y >= zone.y && y <= zone.y + zone.h;
        if (timeMode === SEEKBAR_TIME_DEFAULT || timeMode === SEEKBAR_TIME_BEFORE_LOVE) {
            g_time_hover = pointInZone(layoutZones.time);
        } else if (timeMode === SEEKBAR_TIME_SPLIT) {
            g_time_hover = pointInZone(layoutZones.timeLeft) || pointInZone(layoutZones.timeRight);
        } else {
            g_time_hover = false;
        }
    } else {
        g_time_hover = false;
    }
    if (wasTimeHover !== g_time_hover) {
        const timeMode = properties.seekbar_time_mode.value;
        if (timeMode === SEEKBAR_TIME_DEFAULT || timeMode === SEEKBAR_TIME_BEFORE_LOVE) {
            if (layoutZones.time) window.RepaintRect(layoutZones.time.x, layoutZones.time.y, layoutZones.time.w, layoutZones.time.h);
        } else if (timeMode === SEEKBAR_TIME_SPLIT) {
            if (layoutZones.timeLeft) window.RepaintRect(layoutZones.timeLeft.x, layoutZones.timeLeft.y, layoutZones.timeLeft.w, layoutZones.timeLeft.h);
            if (layoutZones.timeRight) window.RepaintRect(layoutZones.timeRight.x, layoutZones.timeRight.y, layoutZones.timeRight.w, layoutZones.timeRight.h);
        }
    }

    // Retarget the auto-hide fade from the final hover states of this move (13.6).
    updateAutoHideFade();

    if (overUI) {
        newCursor = IDC_HAND;
    }

    window.SetCursor(newCursor);
    const wasHot = g_hot;
    g_hot = (newCursor !== IDC_ARROW);
    if (wasHot !== g_hot) window.Repaint();

    if (overUI) return;
}

function on_mouse_leave() {
    if (g_hot) {
        g_hot = false;
        window.Repaint();
    }
    buttons.leave();
    rating.leave();
    g_artist_hover = false;
    g_volume_hover = false;
    g_volumedb_hover = false;
    g_time_hover = false;
    if (g_art_hover) {
        g_art_hover = false;
        if (layoutZones.art) {
            window.RepaintRect(layoutZones.art.x - _scale(4), layoutZones.art.y - _scale(4), layoutZones.art.w + _scale(8), layoutZones.art.h + _scale(8));
        }
    }
    if (seekbar_hover || progressbar_hover) {
        // on_mouse_leave fires only when the pointer exits the whole panel, so the hover
        // time tooltip has to be cleared here or it lingers on empty space.
        if (seekbar_hover) _repaintSeekbarHoverRect();
        if (progressbar_hover) _repaintProgressBarRect();
        seekbar_hover = false;
        progressbar_hover = false;
        progressbar_hover_pos = 0;
        _ttSafe('');
    }
    // g_waveHover is reset here too: on_mouse_leave is the only path that fires when the
    // pointer exits the whole panel, so without it Auto-Hide would keep the band revealed.
    g_waveHover = false;
    if (properties.waveform_show.enabled) _ttSafe('');
    // Fade every auto-hidden surface out now that no hover can hold it open (13.6).
    updateAutoHideFade();
}

function on_mouse_lbtn_down(x, y) {
    if (properties.waveform_show.enabled && AirWaveform.onLeftDown(x, y)) {
        // A drag holds the band open, so retarget the fade before the early return (13.6).
        updateAutoHideFade();
        return;
    }

    if (volume.lbtn_down(x, y)) {
        trigger_vol_animation();
    }

    // Consulted first: the classic seekbar's own click handler already computes the seek
    // position, so it doubles as the handler for a click landing on a bar we share a rect with.
    if (isClassicSeekbarMode() && seekbar.lbtn_down(x, y) && fb.PlaybackLength > 0) {
        // Capture the initial click immediately; a click without a mouse-move
        // must not release using the previous drag_seek value.
        const localX = Math.max(0, Math.min(seekbar.w, x - seekbar.x));
        seekbar.drag = true;
        seekbar.drag_seek = seekbar.w > 0 ? localX / seekbar.w : 0;
        seekbar.playback_seek();
        // The click can land in _seekbar's 200px trace margin, where seekbar_hover is
        // false, so the hover reveal (knob + accent fill) needs its own repaint.
        _repaintSeekbarHoverRect();
    }

    // The edge progress bar is a second widget, so it is routed independently and works
    // whether or not the classic seekbar or the waveform is showing.
    if (isProgressBarEnabled() && progressbar.lbtn_down(x, y) && fb.PlaybackLength > 0) {
        const localX = Math.max(0, Math.min(progressbar.w, x - progressbar.x));
        progressbar.drag = true;
        progressbar.drag_seek = progressbar.w > 0 ? localX / progressbar.w : 0;
        // Overridden playback_seek() repaints the clamped strip the bar actually occupies.
        progressbar.playback_seek();
    }

    // Any drag started here holds its surface open against the auto-hide fade (13.6).
    updateAutoHideFade();
}

function on_mouse_lbtn_dblclk(x, y) {
    // Album art double-click - open in the foobar2000 picture viewer
    if (properties.art.enabled && g_img && layoutZones.art) {
        const artSize = getArtSize();
        const padding = Math.min(properties.art_padding.value, Math.floor(artSize / 2));
        const paddedSize = artSize - (padding * 2);
        if (x >= layoutZones.art.x && x <= layoutZones.art.x + paddedSize && y >= layoutZones.art.y && y <= layoutZones.art.y + paddedSize) {
            // g_metadb is the track the displayed art belongs to (on_playback_stop
            // leaves g_img in place, so fb.GetFocusItem() would be a different track).
            // The viewer resolves the artwork itself, so no temp JPEG is written.
            //
            // g_metadb is only ever null when update_album_art() was handed a null
            // handle, which does NOT clear g_img - so the visible art can be the previous
            // track's while g_metadb is null. Passing that null threw and the catch then
            // opened the PREVIOUS track's path, which is exactly the wrong-track bug 9.6
            // set out to fix. Both forms are now gated on a non-null g_metadb.
            if (!g_metadb) {
                LastFM._log('ShowPictureViewer: no track handle for the displayed artwork.');
                return;
            }
            try {
                // The art id is the literal 0 (= AlbumArtId.front), NOT the named
                // constant. This script includes only samples/complete/js/{helpers,
                // seekbar,volume}.js, and none of those three pulls in docs/Flags.js,
                // so AlbumArtId is simply not in scope here. 9.8 substituted the named
                // constant and every double-click died on a ReferenceError that this
                // catch swallowed - the panel then did nothing visible, because the
                // g_img_path fallback below only has a value for EXTERNAL art files
                // (for embedded art it is the audio track path).
                fb.ShowPictureViewer(g_metadb, 0);
            } catch (e) {
                LastFM._log('ShowPictureViewer(handle): ' + e);
                // Art is fetched with the default need_stub, so a track without artwork
                // shows the Preferences stub image; the handle form throws for that, the
                // path form still works. g_img_path belongs to g_metadb's fetch, so it is
                // only offered once that handle is known to be valid.
                const path = g_img_path;
                if (path && path.indexOf('://') === -1 && utils.IsFile(path)) {
                    try { fb.ShowPictureViewer(path); } catch (e2) { LastFM._log('ShowPictureViewer(path): ' + e2); }
                }
            }
            return;
        }
    }
    // Anything over a control already handled its own click; double-clicking a button, the
    // seekbar or the volume must not also jump the playlist to the playing item.
    // if (isOverInteractiveControl_(x, y)) return;
    fb.RunMainMenuCommand('View/Show now playing in playlist');
}

// function isOverInteractiveControl_(x, y) {
//     const inZone = (z) => !!z && x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h;
//     const zones = [layoutZones.seekbar, layoutZones.progressbar, layoutZones.waveform, layoutZones.volume, layoutZones.volumeDb, layoutZones.rating,
//         layoutZones.time, layoutZones.timeLeft, layoutZones.timeRight,
//         layoutZones.controlBar, layoutZones.rightButtons];
//     for (let i = 0; i < zones.length; i++) {
//         if (inZone(zones[i])) return true;
//     }
//     const traceable = getTraceableButtons();
//     for (let i = 0; i < traceable.length; i++) {
//         if (traceable[i].trace(x, y)) return true;
//     }
//     return !!(rating && rating.trace && rating.trace(x, y));
// }

function on_mouse_lbtn_up(x, y) {
    // Finish waveform drag-seek first; playback-time labels must not steal seeks.
    if (properties.waveform_show.enabled && AirWaveform.onLeftUp(x, y)) {
        // The drag flag is cleared now, so a release off the band can fade it out (13.6).
        updateAutoHideFade();
        return;
    }

    // The classic seekbar owns its entire drag region and must receive release
    // before any playback-time click handling.
    if (isClassicSeekbarMode()) {
        // lbtn_up() clears seekbar.drag itself, so read it first: ending a drag that began
        // outside the track hides the knob, which needs a repaint of its own (while paused
        // the seekbar's 150ms refresh interval is a no-op).
        const wasDragging = seekbar.drag;
        if (seekbar.lbtn_up(x, y)) {
            if (wasDragging) _repaintSeekbarHoverRect();
            updateAutoHideFade();
            return;
        }
    }

    // The edge progress bar gets its own release, so a drag started on it still commits
    // when the pointer is released anywhere on the panel.
    if (isProgressBarEnabled()) {
        const wasDragging = progressbar.drag;
        if (progressbar.lbtn_up(x, y)) {
            if (wasDragging) _repaintProgressBarRect();
            updateAutoHideFade();
            return;
        }
    }
    if ([buttons, rating, volume].some(el => el.lbtn_up(x, y))) return;

    // Clicking the volume dB text toggles mute (10.8) - the same command as the Volume button.
    if (isVolumeDbHit(x, y)) {
        fb.VolumeMute();
        return;
    }

    // Click the visible playback-time element to cycle elapsed / remaining / percent.
    if (properties.show_playback_time.enabled && fb.IsPlaying) {
        const timeMode = properties.seekbar_time_mode.value;
        const pointInZone = zone => zone && x >= zone.x && x <= zone.x + zone.w
            && y >= zone.y && y <= zone.y + zone.h;
        let hitTime = timeMode === SEEKBAR_TIME_DEFAULT && pointInZone(layoutZones.time);
        if (timeMode === SEEKBAR_TIME_BEFORE_LOVE) {
            hitTime = pointInZone(layoutZones.time);
        } else if (timeMode === SEEKBAR_TIME_SPLIT) {
            hitTime = pointInZone(layoutZones.timeLeft) || pointInZone(layoutZones.timeRight);
        }
        if (hitTime) {
            time_display_mode = (time_display_mode + 1) % 3;
            const zonesToRepaint = [layoutZones.time, layoutZones.timeLeft, layoutZones.timeRight];
            for (const zone of zonesToRepaint) {
                if (zone) window.RepaintRect(zone.x, zone.y, zone.w, zone.h);
            }
            return;
        }
    }

    // Search artist in library - with toggle
    // 14.9: skipped while the artist line is hidden, and the slot follows Show Title.
    if (fb.IsPlaying && layoutZones.info && properties.info_show_artist.enabled) {
        const artistName = getTrackTextCache().artist; // 9.8: cached, was tfo.artist.Eval()
        const textX = layoutZones.info.x;
        const textBoundingW = layoutZones.info.w;
        const textW = Math.min(textBoundingW, getArtistTextW(artistName));
        const textY = layoutZones.info.y + (properties.info_show_title.enabled ? _scale(properties.title_height.value) : 0);
        const textH = _scale(properties.artist_height.value);
        if (x >= textX && x <= textX + textW && y >= textY && y <= textY + textH) {
             fb.ShowLibrarySearchUI(artistName);
        }
    }
}

function on_mouse_mbtn_up(x, y) {
    if (properties.btn_add_queue.enabled && buttons.buttons.add_queue && buttons.buttons.add_queue.trace(x, y)) {
        fb.RunMainMenuCommand("Flush playback queue");
        return true;
    }
    // Middle-click on Last.fm button opens user profile
    if (properties.btn_lastfm.enabled && buttons.buttons.lastfm && buttons.buttons.lastfm.trace(x, y)) {
        _runUrl('https://www.last.fm/music/' + encodeURIComponent(tfo.artist.Eval()));
        return true;
    }
}

// ============================================================================
// ============================================================================
function on_mouse_rbtn_up(x, y) {
    if (properties.btn_stop.enabled && buttons.buttons.stop && buttons.buttons.stop.trace(x, y)) {
        fb.StopAfterCurrent = !fb.StopAfterCurrent;
        buttons.update();
        return true;
    }

    if (properties.btn_add_queue.enabled && buttons.buttons.add_queue && buttons.buttons.add_queue.trace(x, y)) {
        if (utils.IsKeyPressed(VK_SHIFT)) {
            fb.RunMainMenuCommand("Flush playback queue");
        } else {
            queueSelectedTracksRandomizedAppend();
        }
        return true;
    }

    if (properties.btn_search.enabled && buttons.buttons.search && buttons.buttons.search.trace(x, y)) {
        plman.SetActivePlaylistContext();
        fb.RunMainMenuCommand('Edit/Search');
        return true;
    }

    if (rating.trace(x, y)) {
        return panel.rbtn_up(x, y, rating);
    }

    // Capture selection at menu creation time (focus change during menu interaction can clear it)
    const capturedSelectedItems = plman.GetPlaylistSelectedItems(plman.ActivePlaylist);

    // Context menu
    let m = window.CreatePopupMenu();
    let m_btns = window.CreatePopupMenu();
    let c = fb.CreateContextMenuManager();

    if (fb.IsPlaying) {
    let s = window.CreatePopupMenu();
        c.InitNowPlaying();
        c.BuildMenu(s, 1);
        s.AppendTo(m, MF_STRING, 'Now playing');
        m.AppendMenuSeparator();
    }

    // ============ PANEL SETTINGS ============
    const m_panelSettings = window.CreatePopupMenu();

    // --- Album Art & Background ---
    m_panelSettings.AppendMenuItem(properties.art.enabled ? MF_CHECKED : MF_STRING, 10000, 'Album Art');
    if (properties.art.enabled) {
        const m_art_layout = window.CreatePopupMenu();
        m_art_layout.AppendMenuItem(MF_STRING, 10100, 'Rectangle');
        m_art_layout.AppendMenuItem(MF_STRING, 10101, 'Circular');
        m_art_layout.AppendMenuItem(MF_STRING, 10102, 'Rounded Rectangle');
        m_art_layout.CheckMenuRadioItem(10100, 10102, 10100 + properties.art_layout.value);
        m_art_layout.AppendTo(m_panelSettings, MF_STRING, '  \u21b3 Layout');
        m_panelSettings.AppendMenuItem(MF_STRING, 10016, '  \u21b3 Border');
        m_panelSettings.CheckMenuItem(10016, properties.art_border.enabled);
        m_panelSettings.AppendMenuItem(properties.art_border.enabled ? MF_STRING : MF_GRAYED, 10017, '  \u21b3 Border Color...');
    }
    // ============ UI ELEMENTS ============
    m_panelSettings.AppendMenuSeparator();
    m_panelSettings.AppendMenuItem(MF_STRING, 10001, 'Volume slider');
    m_panelSettings.CheckMenuItem(10001, properties.vol.enabled);
    {
        const m_volPosition = window.CreatePopupMenu();
        const volGray = !properties.vol.enabled;
        m_volPosition.AppendMenuItem(volGray ? MF_GRAYED : MF_STRING, 12010, 'Fixed Right Side');
        m_volPosition.AppendMenuItem(volGray ? MF_GRAYED : MF_STRING, 12011, 'Next to Add Queue Button');
        m_volPosition.CheckMenuRadioItem(12010, 12011, 12010 + properties.volume_position_mode.value);
        m_volPosition.AppendTo(m_panelSettings, MF_STRING, '  \u21b3 Position');
    }    
    m_panelSettings.AppendMenuItem(MF_STRING, 12000, '  \u21b3 Volume Auto-Hide');
    m_panelSettings.CheckMenuItem(12000, properties.volume_auto_hide.enabled);
    m_panelSettings.AppendMenuItem(MF_STRING, 10402, '  \u21b3 Volume dB text');
    m_panelSettings.CheckMenuItem(10402, properties.show_vol_db.enabled);

    m_panelSettings.AppendMenuSeparator();

    m_panelSettings.AppendMenuItem(MF_STRING, 10004, 'Next track info');
    m_panelSettings.CheckMenuItem(10004, properties.nxt.enabled);
    {
        const m_nxtPos = window.CreatePopupMenu();
        const nxtGray = !properties.nxt.enabled;
        m_nxtPos.AppendMenuItem(nxtGray ? MF_GRAYED : MF_STRING, 10200, 'Left Side');
        m_nxtPos.AppendMenuItem(nxtGray ? MF_GRAYED : MF_STRING, 10201, 'Right Side (Default)');
        m_nxtPos.AppendMenuItem(nxtGray ? MF_GRAYED : MF_STRING, 10202, 'Center Bottom');
        m_nxtPos.AppendMenuItem(nxtGray ? MF_GRAYED : MF_STRING, 10203, 'Right Bottom');
        const rawNxtPos = properties.nxt_pos.value | 0;
        const nxtPos = rawNxtPos >= NEXT_POS_DEFAULT && rawNxtPos <= NEXT_POS_RIGHT_BOTTOM
            ? rawNxtPos : NEXT_POS_RIGHT;
        m_nxtPos.CheckMenuRadioItem(10200, 10203, 10200 + nxtPos);
        m_nxtPos.AppendTo(m_panelSettings, MF_STRING, '  \u21b3 Position');
    }

    m_panelSettings.AppendMenuSeparator();
    
    m_panelSettings.AppendMenuItem(MF_STRING, 10400, 'Rating stars');
    m_panelSettings.CheckMenuItem(10400, properties.show_rating.enabled);
    {
        const m_ratingPos = window.CreatePopupMenu();
        const ratingGray = !properties.show_rating.enabled;
        m_ratingPos.AppendMenuItem(ratingGray ? MF_GRAYED : MF_STRING, 310, 'Default (below time)');
        m_ratingPos.AppendMenuItem(ratingGray ? MF_GRAYED : MF_STRING, 311, 'After track title');
        m_ratingPos.AppendMenuItem(ratingGray ? MF_GRAYED : MF_STRING, 312, 'Before play buttons');
        m_ratingPos.AppendMenuItem(ratingGray ? MF_GRAYED : MF_STRING, 313, 'After play buttons');
        m_ratingPos.CheckMenuRadioItem(310, 313, 310 + properties.rating_position_mode.value);
        m_ratingPos.AppendTo(m_panelSettings, MF_STRING, '  \u21b3 Position');
    }

    m_panelSettings.AppendMenuItem(properties.show_rating.enabled ? MF_STRING : MF_GRAYED, 10409, '  ↳ Ratings Auto-Hide');
    m_panelSettings.CheckMenuItem(10409, properties.rating_auto_hide.enabled);

    m_panelSettings.AppendMenuSeparator();

    m_panelSettings.AppendMenuItem(MF_STRING, 10401, 'Playback time display');
    m_panelSettings.CheckMenuItem(10401, properties.show_playback_time.enabled);
    {
        const m_timePlacement = window.CreatePopupMenu();
        const timeGray = !properties.show_playback_time.enabled;
        // The two seekbar-anchored placements need a visible seekbar surface.
        // The split flanking labels need a classic seekbar or a waveform band to flank.
        // The edge progress bar spans the full width, so it has no room for them either.
        const seekbarTimeGray = timeGray || (!properties.sbar.enabled && !properties.waveform_show.enabled);
        m_timePlacement.AppendMenuItem(timeGray ? MF_GRAYED : MF_STRING, 10940, 'Separate (Time Y Position)');
        m_timePlacement.AppendMenuItem(timeGray ? MF_GRAYED : MF_STRING, 10943, 'Before Love Button');
        m_timePlacement.AppendMenuItem(seekbarTimeGray ? MF_GRAYED : MF_STRING, 10942, 'Seekbar: Time Left / Duration Right');
        m_timePlacement.AppendMenuItem(seekbarTimeGray ? MF_GRAYED : MF_STRING, 10941, 'Seekbar: Combined at End');
        m_timePlacement.CheckMenuItem(10940, properties.seekbar_time_mode.value === 0);
        m_timePlacement.CheckMenuItem(10943, properties.seekbar_time_mode.value === 3);
        m_timePlacement.CheckMenuItem(10942, properties.seekbar_time_mode.value === 2);
        m_timePlacement.CheckMenuItem(10941, properties.seekbar_time_mode.value === 1);
        m_timePlacement.AppendTo(m_panelSettings, MF_STRING, '  \u21b3 Position');
    }

    // --- Display & Info ---
    m_panelSettings.AppendMenuSeparator();
    m_panelSettings.AppendMenuItem(MF_STRING, 10736, 'Show Title');
    m_panelSettings.CheckMenuItem(10736, properties.info_show_title.enabled);
    m_panelSettings.AppendMenuItem(MF_STRING, 10737, 'Show Artist');
    m_panelSettings.CheckMenuItem(10737, properties.info_show_artist.enabled);
    m_panelSettings.AppendMenuItem(MF_STRING, 10716, 'Show Date');
    m_panelSettings.CheckMenuItem(10716, properties.info_show_date.enabled);
    m_panelSettings.AppendMenuItem(MF_STRING, 10734, 'Show Extra Text');
    m_panelSettings.CheckMenuItem(10734, properties.info_show_extra.enabled);
    
    m_panelSettings.AppendMenuSeparator();
    {
        const m_infoPos = window.CreatePopupMenu();
        m_infoPos.AppendMenuItem(MF_STRING, 10713, 'Top');
        m_infoPos.AppendMenuItem(MF_STRING, 10714, 'Center');
        m_infoPos.AppendMenuItem(MF_STRING, 10717, 'Center Bottom');
        // Ids are not contiguous (10716 = Show Date lives in the parent menu, 10715 was the
        // removed Bottom option), so the check id is mapped explicitly and clamped to the
        // surviving options - a stale stored value must not select an absent item.
        const infoPosCheck = properties.info_position_mode.value | 0;
        m_infoPos.CheckMenuRadioItem(10713, 10717, infoPosCheck === 3 ? 10717 : 10713 + Math.min(Math.max(infoPosCheck, 0), 1));
        m_infoPos.AppendTo(m_panelSettings, MF_STRING, 'Track Info Position');
    }

    m_panelSettings.AppendMenuSeparator();

    m_panelSettings.AppendMenuItem(MF_STRING, 10730, 'Customize Title Format...');
    m_panelSettings.AppendMenuItem(MF_STRING, 10731, 'Customize Artist Format...');
    m_panelSettings.AppendMenuItem(MF_STRING, 10732, 'Customize Date Format...');
    m_panelSettings.AppendMenuItem(MF_STRING, 10735, 'Customize Extra Text Format...');
    m_panelSettings.AppendMenuItem(MF_STRING, 10733, 'Customize Next Track Title Format...');

    m_panelSettings.AppendTo(m, MF_STRING, 'Panel Settings');

    // ============ BUTTONS MENU ============
    m_btns.AppendMenuItem(MF_STRING, 30000, 'Love'); m_btns.CheckMenuItem(30000, properties.btn_love.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30001, 'Stop'); m_btns.CheckMenuItem(30001, properties.btn_stop.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30002, 'Prev'); m_btns.CheckMenuItem(30002, properties.btn_prev.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30003, 'Play'); m_btns.CheckMenuItem(30003, properties.btn_play.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30004, 'Next'); m_btns.CheckMenuItem(30004, properties.btn_next.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30005, 'Shuffle'); m_btns.CheckMenuItem(30005, properties.btn_shuffle.enabled);
    m_btns.AppendMenuItem(MF_STRING, 10512, 'Shuffle Active Dot');
    m_btns.CheckMenuItem(10512, properties.shuffle_dot.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30006, 'Add Queue'); m_btns.CheckMenuItem(30006, properties.btn_add_queue.enabled);
    m_btns.AppendMenuSeparator();

    m_btns.AppendMenuItem(MF_STRING, 30007, 'Last.fm'); m_btns.CheckMenuItem(30007, properties.btn_lastfm.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30009, 'YouTube'); m_btns.CheckMenuItem(30009, properties.btn_youtube.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30010, 'Volume'); m_btns.CheckMenuItem(30010, properties.btn_volume.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30011, 'Search Window'); m_btns.CheckMenuItem(30011, properties.btn_search.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30012, 'Console'); m_btns.CheckMenuItem(30012, properties.btn_consol.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30016, 'Profile Folder'); m_btns.CheckMenuItem(30016, properties.btn_profile.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30013, 'Settings'); m_btns.CheckMenuItem(30013, properties.btn_settings.enabled);
    m_btns.AppendMenuItem(MF_STRING, 30015, 'Main Menu'); m_btns.CheckMenuItem(30015, properties.btn_menu.enabled);
    
    m_btns.AppendMenuSeparator();
    m_btns.AppendMenuItem(MF_STRING, 10404, 'Tooltips');
    m_btns.CheckMenuItem(10404, properties.show_tooltips.enabled);
    m_btns.AppendMenuItem(MF_STRING, 10405, 'Last.fm Status Indicator');
    m_btns.CheckMenuItem(10405, properties.show_lfm_status.enabled);
    m_btns.AppendMenuItem(MF_STRING, 10406, 'Queue Counter Badge');
    m_btns.CheckMenuItem(10406, properties.show_queue_badge.enabled);
    // m_btns.AppendMenuItem(properties.show_queue_badge.enabled ? MF_STRING : MF_GRAYED, 10408, '  ↳ Badge Accent Color');
    // m_btns.CheckMenuItem(10408, properties.queue_badge_accent.enabled);

    m_btns.AppendMenuSeparator();
    m_btns.AppendMenuItem(MF_STRING, 30014, 'Circle Background on Hover');
    m_btns.CheckMenuItem(30014, properties.btn_hover_circle.enabled);
    m_btns.AppendTo(m, MF_STRING, 'Buttons');
    
    m.AppendMenuSeparator();

    // ============ SEEKBAR MENU ============
    // Shared by the seekbar and the waveform surfaces, so both menus show the same value.
    const sbPosDisplay = (properties.seekbar_position.value === 1) ? 100 : properties.seekbar_position.value;
    const m_seekbarSettings = window.CreatePopupMenu();
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10003, 'Enable Progress Seekbar');
    m_seekbarSettings.CheckMenuItem(10003, properties.sbar.enabled);

    m_seekbarSettings.AppendMenuSeparator();

    {
        const m_sbColorMode = window.CreatePopupMenu();
        appendSeekbarColorModeItems(m_sbColorMode);
        m_sbColorMode.AppendTo(m_seekbarSettings, MF_STRING, 'Seekbar Color Mode');
    }
    
    // --- Seekbar Appearance (from Layout) ---
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10934, 'Always Show Knob');
    m_seekbarSettings.CheckMenuItem(10934, properties.seekbar_knob_always.enabled);
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10620, 'Rounded Seekbar');
    m_seekbarSettings.CheckMenuItem(10620, properties.seekbar_rounded.enabled);    
    
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10935, 'Seekbar Auto-Hide');
    m_seekbarSettings.CheckMenuItem(10935, properties.seekbar_auto_hide.enabled);

    m_seekbarSettings.AppendMenuSeparator();
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10810, 'Seekbar / Waveform Position (' + sbPosDisplay + '%)...');
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10602, 'Seekbar Height (' + properties.seekbar_height.value + ')...');
    {
        const m_sbWidth = window.CreatePopupMenu();
        m_sbWidth.AppendMenuItem(MF_STRING, 10900, 'Full');
        m_sbWidth.AppendMenuItem(MF_STRING, 10901, 'Medium (60%)');
        m_sbWidth.AppendMenuItem(MF_STRING, 10902, 'Short (30%)');
        m_sbWidth.CheckMenuRadioItem(10900, 10902, 10900 + properties.seekbar_width_mode.value);
        m_sbWidth.AppendTo(m_seekbarSettings, MF_STRING, 'Seekbar Width');
    }

    m_seekbarSettings.AppendMenuSeparator();
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10930, 'Gradient Seekbar');
    m_seekbarSettings.CheckMenuItem(10930, properties.seekbar_gradient_enable.enabled);
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10932, 'Set Gradient Start Color...');
    m_seekbarSettings.AppendMenuItem(MF_STRING, 10931, 'Set Gradient End Color...');

    m_seekbarSettings.AppendTo(m, MF_STRING, 'Seekbar');

    // ============ PROGRESS BAR MENU ============
    // Flat edge progress bar pinned to the top or bottom panel edge. Independent of the
    // classic seekbar and the waveform: all three can be combined freely.
    const m_progressbar = window.CreatePopupMenu();
    const pbEnabled = properties.progressbar.enabled;
    const pbFlags = pbEnabled ? MF_STRING : MF_GRAYED;
    m_progressbar.AppendMenuItem(MF_STRING, 10018, 'Enable Progress Bar');
    m_progressbar.CheckMenuItem(10018, pbEnabled);

    m_progressbar.AppendMenuSeparator();
    // {
    //     const m_pbPos = window.CreatePopupMenu();
    //     m_pbPos.AppendMenuItem(pbFlags, 10013, 'Top');
    //     m_pbPos.AppendMenuItem(pbFlags, 10014, 'Bottom');
    //     m_pbPos.CheckMenuRadioItem(10013, 10014, 10013 + Math.min(Math.max(properties.progressbar_position.value | 0, 0), 1));
    //     m_pbPos.AppendTo(m_progressbar, MF_STRING, 'Position');
    // }
    m_progressbar.AppendMenuItem(pbFlags, 10013, 'Top Progress bar');
    m_progressbar.AppendMenuItem(pbFlags, 10014, 'Bottom Progress bar');
    m_progressbar.CheckMenuRadioItem(10013, 10014, 10013 + Math.min(Math.max(properties.progressbar_position.value | 0, 0), 1));
        
    m_progressbar.AppendMenuSeparator();
    m_progressbar.AppendMenuItem(pbFlags, 10640, 'Bar Height (' + properties.progressbar_height.value + ')...');
    m_progressbar.AppendMenuSeparator();
    m_progressbar.AppendMenuItem(MF_STRING, 10910, 'Text Color');
    m_progressbar.AppendMenuItem(MF_STRING, 10911, 'Accent Color');
    m_progressbar.AppendMenuItem(MF_STRING, 10912, 'Theme Highlight');
    m_progressbar.CheckMenuRadioItem(10910, 10912, 10910 + Math.min(properties.seekbar_color_mode.value, 2));
    m_progressbar.AppendTo(m, MF_STRING, 'Progress Bar');

    // ============ WAVEFORM MENU ============
    // The host owns this submenu: it prepends the enable toggle, the band options and the
    // two settings the seekbar menu shares with it, then the Air Waveform module fills in
    // the rest (layout, style, colors, presets, system).
    const m_waveform = window.CreatePopupMenu();
    m_waveform.AppendMenuItem(MF_STRING, 10007, 'Enable Waveform');
    m_waveform.CheckMenuItem(10007, properties.waveform_show.enabled);

    // m_waveform.AppendMenuSeparator();
if (properties.waveform_show.enabled) {
    const waveItemFlags = properties.waveform_show.enabled ? MF_STRING : MF_GRAYED;
    m_waveform.AppendMenuItem(waveItemFlags, 10008, 'Waveform Band Height (' + properties.waveform_height_pct.value + '%)...');
    m_waveform.AppendMenuItem(waveItemFlags, 10009, 'Waveform Band Width (' + properties.waveform_width_pct.value + '% of seekbar width)...');
    m_waveform.AppendMenuItem(waveItemFlags, 10011, 'Grayscale Waveform When Paused');
    m_waveform.CheckMenuItem(10011, properties.waveform_gray_pause.enabled);

    m_waveform.AppendMenuSeparator();

    m_waveform.AppendMenuItem(MF_STRING, 10810, 'Seekbar / Waveform Position (' + sbPosDisplay + '%)...');
    m_waveform.AppendMenuItem(MF_STRING, 10935, 'Auto-Hide (Fade on Hover)');
    m_waveform.CheckMenuItem(10935, properties.seekbar_auto_hide.enabled);

    m_waveform.AppendMenuSeparator();

    AirWaveform.appendItems(m_waveform);
}
    m_waveform.AppendTo(m, MF_STRING, 'Waveform');

    // ============ SPECTRUM MENU ============
    const m_spectrum = window.CreatePopupMenu();
    m_spectrum.AppendMenuItem(MF_STRING, 11000, 'Enable Spectrum');
    m_spectrum.CheckMenuItem(11000, properties.spectrum_enabled.enabled);

    if (properties.spectrum_enabled.enabled) {
        m_spectrum.AppendMenuItem(MF_STRING, 11001, '  Height (' + properties.spectrum_height.value + ')...');

        m_spectrum.AppendMenuSeparator();

        // Color submenu
        const m_spectrumColor = window.CreatePopupMenu();
        m_spectrumColor.AppendMenuItem(MF_STRING, 11200, 'Fixed Color');
        m_spectrumColor.AppendMenuItem(MF_STRING, 11201, 'Album Art Accent');
        m_spectrumColor.AppendMenuItem(MF_STRING, 11202, 'Text Color');
        const spectrumColorMode = properties.spectrum_color.value;
        const spectrumColorCheck = spectrumColorMode === 'art' ? 11201 : (spectrumColorMode === 'text' ? 11202 : 11200);
        m_spectrumColor.CheckMenuRadioItem(11200, 11202, spectrumColorCheck);
        m_spectrumColor.AppendMenuSeparator();
        m_spectrumColor.AppendMenuItem(MF_STRING, 11203, '  Set Custom Color...');
        m_spectrumColor.AppendTo(m_spectrum, MF_STRING, '  Color');

        // Style submenu
        const m_spectrumStyle = window.CreatePopupMenu();
        m_spectrumStyle.AppendMenuItem(MF_STRING, 11300, 'Blocks');
        m_spectrumStyle.AppendMenuItem(MF_STRING, 11301, 'Stacked Blocks');
        m_spectrumStyle.AppendMenuItem(MF_STRING, 11302, 'Outline');
        const styleVals = ['block', 'stacked', 'outline'];
        const styleIdx = styleVals.indexOf(properties.spectrum_style.value);
        m_spectrumStyle.CheckMenuRadioItem(11300, 11302, 11300 + Math.max(0, styleIdx));
        m_spectrumStyle.AppendTo(m_spectrum, MF_STRING, '  Bar Style');

        // Growth submenu
        const m_spectrumGrowth = window.CreatePopupMenu();
        m_spectrumGrowth.AppendMenuItem(MF_STRING, 11400, 'Grow from bottom');
        m_spectrumGrowth.AppendMenuItem(MF_STRING, 11401, 'Grow from center');
        m_spectrumGrowth.CheckMenuRadioItem(11400, 11401, 11400 + (properties.spectrum_growth.value === 'center' ? 1 : 0));
        m_spectrumGrowth.AppendTo(m_spectrum, MF_STRING, '  Growth Direction');

        // Mode submenu
        const m_spectrumMode = window.CreatePopupMenu();
        m_spectrumMode.AppendMenuItem(MF_STRING, 11500, 'Bars');
        m_spectrumMode.AppendMenuItem(MF_STRING, 11501, 'Waveform (filled)');
        m_spectrumMode.AppendMenuItem(MF_STRING, 11502, 'Wave Outline');
        const modeVals = ['bars', 'wave', 'wave_outline'];
        const modeIdx = modeVals.indexOf(properties.spectrum_mode.value);
        m_spectrumMode.CheckMenuRadioItem(11500, 11502, 11500 + Math.max(0, modeIdx));
        m_spectrumMode.AppendTo(m_spectrum, MF_STRING, '  Visualization Mode');

        // Peaks
        m_spectrum.AppendMenuItem(MF_STRING, 11002, 'Show Peak Markers');
        m_spectrum.CheckMenuItem(11002, properties.spectrum_peaks.value === 'on');

        // Z-order relative to the waveform band (12.5, corrected 12.6)
        m_spectrum.AppendMenuItem(MF_STRING, 11003, 'Draw Waveform in Front');
        m_spectrum.CheckMenuItem(11003, properties.spectrum_waveform_front.enabled);

        // Tint (12.6, strip-scoped since 12.8): the background overlay moved to the
        // Background menu, so this one is for the spectrum strip only.
        m_spectrum.AppendMenuItem(MF_STRING, 11004, '  Tint Opacity (' + properties.spectrum_overlay_opacity.value + ')...');

        // Rounded background pills behind the title/artist/date (13.9)
        m_spectrum.AppendMenuItem(MF_STRING, 11005, 'Info Background Pills');
        m_spectrum.CheckMenuItem(11005, properties.spectrum_info_pill.enabled);
    }

    m_spectrum.AppendTo(m, MF_STRING, 'Spectrum');

    m.AppendMenuSeparator();

    // ============ BACKGROUND MENU ============
    const m_background = window.CreatePopupMenu();
    m_background.AppendMenuItem(MF_STRING, 14000, 'Default');
    m_background.AppendMenuItem(MF_STRING, 14001, 'Album art blur');
    m_background.AppendMenuItem(MF_STRING, 14002, 'Album art colors');
    m_background.AppendMenuItem(MF_STRING, 14003, 'Custom color');
    m_background.CheckMenuRadioItem(14000, 14003, 14000 + properties.background_mode.value);
    m_background.AppendMenuSeparator();
    m_background.AppendMenuItem(properties.background_mode.value === 1 ? MF_STRING : MF_GRAYED, 10700, 'Blur Intensity (' + properties.blur_intensity.value + ')...');
    m_background.AppendMenuItem(MF_STRING, 10701, 'Overlay Opacity (' + properties.overlay_opacity.value + ')...');
    m_background.AppendTo(m, MF_STRING, 'Background');

    // ============ COLORS ============
    const m_colorSettings = window.CreatePopupMenu();
    m_colorSettings.AppendMenuItem(MF_STRING, 80004, 'Custom Text Color...');
    m_colorSettings.AppendMenuItem(MF_STRING, 10407, 'Artist Hover Color...');
    m_colorSettings.AppendMenuItem(MF_STRING, 10005, 'Rating Color...');
    m_colorSettings.AppendMenuItem(MF_STRING, 10500, 'Show Love Button Heart Color');
    m_colorSettings.CheckMenuItem(10500, properties.show_love_color.enabled);
    m_colorSettings.AppendMenuItem(MF_STRING, 10501, 'Set Love Button Color...');

    m_colorSettings.AppendMenuSeparator();
    // 14.9: source for the hover/highlight color (button hover, playback-time hover,
    // shuffle active dot). Radio group, theme highlight is the default.
    m_colorSettings.AppendMenuItem(MF_STRING, 80007, 'Hover & Accent Color: Theme Highlight');
    m_colorSettings.AppendMenuItem(MF_STRING, 80008, 'Hover & Accent Color: Album Art Accent');
    m_colorSettings.CheckMenuRadioItem(80007, 80008, (properties.accent_hover_source.value | 0) === 1 ? 80008 : 80007);
    m_colorSettings.AppendMenuSeparator();
    m_colorSettings.AppendMenuItem(MF_STRING, 80005, 'Reset Accent Colors');
    m_colorSettings.AppendMenuItem(MF_STRING, 80006, 'Stack Blur Text');
    m_colorSettings.CheckMenuItem(80006, properties.info_text_blur.enabled);
    m_colorSettings.AppendTo(m, MF_STRING, 'Colors');
    
    // ============ TEXT & FONTS MENU ============
    const fontLabel = (propKey, base) => {
        const p = fontSettingFor(propKey).parts();
        return base + '...  (' + p.name + ' ' + p.size + ')';
    };
    {
        const m_panelFonts = window.CreatePopupMenu();
        m_panelFonts.AppendMenuItem(MF_STRING, 61000, fontLabel('font_artist', 'Artist Name Font'));
        m_panelFonts.AppendMenuItem(MF_STRING, 61001, fontLabel('font_title', 'Track Title Font'));
        m_panelFonts.AppendMenuItem(MF_STRING, 61002, fontLabel('font_next', 'Next Track Info Font'));
        m_panelFonts.AppendMenuItem(MF_STRING, 61003, fontLabel('font_playback_time', 'Playback Time Font'));
        m_panelFonts.AppendMenuItem(MF_STRING, 61004, fontLabel('font_volume_db', 'Volume dB Font'));
        m_panelFonts.AppendMenuSeparator();
        m_panelFonts.AppendMenuItem(MF_STRING, 61010, 'Reset Fonts to Default');
        m_panelFonts.AppendMenuItem(MF_STRING, 60003, 'Next Track Info: Italic');
        m_panelFonts.CheckMenuItem(60003, properties.nxt_italic.enabled);
        m_panelFonts.AppendTo(m, MF_STRING, 'Fonts');
    }

    m.AppendMenuSeparator();

    // ============ LAYOUT & POSITIONING ============
    const m_layoutSettings = window.CreatePopupMenu();
    m_layoutSettings.AppendMenuItem(MF_STRING, 10630, 'Control bar Buttons Y Position (' + properties.buttons_y_pct.value + '%)...');
    m_layoutSettings.AppendMenuItem(MF_STRING, 10635, 'Control bar Right Buttons Y Position (' + properties.right_buttons_y_pct.value + '%)...');
    {
        // Optional full-width centering of the control bar, independent of the album art.
        // The two radio items are contiguous (10750/10751) for CheckMenuRadioItem.
        const m_align = window.CreatePopupMenu();
        m_align.AppendMenuItem(MF_STRING, 10750, 'Beside album art');
        m_align.AppendMenuItem(MF_STRING, 10751, 'Centered (full width)');
        m_align.CheckMenuRadioItem(10750, 10751, 10750 + (properties.control_bar_align.value | 0));
        m_align.AppendTo(m_layoutSettings, MF_STRING, 'Control bar Alignment');
    }
    m_layoutSettings.AppendMenuItem(MF_STRING, 10637, 'Center control bar vertically');
    m_layoutSettings.CheckMenuItem(10637, properties.control_bar_vertical_center.enabled);
    m_layoutSettings.AppendMenuSeparator();
    m_layoutSettings.AppendMenuItem(MF_STRING, 10600, 'Button Size (' + properties.button_size.value + ')...');
    m_layoutSettings.AppendMenuItem(MF_STRING, 10601, 'Panel Margin (' + properties.panel_margin.value + ')...');
    m_layoutSettings.AppendMenuItem(MF_STRING, 10603, 'Album Art Size (' + properties.art_size_pct.value + '%)...');
    m_layoutSettings.AppendMenuItem(MF_STRING, 10605, 'Album Art Padding (' + properties.art_padding.value + 'px)...');
    m_layoutSettings.AppendMenuItem(!properties.show_rating.enabled ? MF_GRAYED : MF_STRING, 10631, 'Rating Y Position (' + properties.rating_y_pct.value + '%)...');
    m_layoutSettings.AppendMenuItem(MF_STRING, 10606, 'Panel Min Height (' + properties.panel_min_height.value + ')...');
    m_layoutSettings.AppendMenuItem(MF_STRING, 10607, 'Panel Max Height (' + properties.panel_max_height.value + ')...');
    m_layoutSettings.AppendMenuItem(!properties.show_playback_time.enabled ? MF_GRAYED : MF_STRING, 10632, 'Playback Time Y Position (' + properties.time_y_pct.value + '%)...');
    m_layoutSettings.AppendMenuItem(MF_STRING, 10633, 'Title Text Height (' + properties.title_height.value + 'px)...');
    m_layoutSettings.AppendMenuItem(MF_STRING, 10634, 'Artist Text Height (' + properties.artist_height.value + 'px)...');
    m_layoutSettings.AppendMenuItem(!properties.vol.enabled || properties.volume_position_mode.value !== VOLUME_POS_FIXED ? MF_GRAYED : MF_STRING,
        10636, 'Volume Y Position (' + properties.volume_y_pct.value + '%)...');
    m_layoutSettings.AppendMenuItem(!properties.nxt.enabled ? MF_GRAYED : MF_STRING, 10638, 'Next Track Info Y Position (' + properties.next_y_pct.value + '%)...');
    m_layoutSettings.AppendTo(m, MF_STRING, 'Layout');

    // ============ HOST WINDOW (fb.Window, DUI only) ============
    // Menu ids 20001/20002 (the 20000 band is otherwise unused in this panel).
    {
        const m_window = window.CreatePopupMenu();
        const dui = isDefaultUI();
        m_window.AppendMenuItem(dui ? MF_STRING : MF_GRAYED, 20001, 'Hide Main Menu');
        m_window.CheckMenuItem(20001, readWindowFlag('MainMenuHidden'));
        m_window.AppendMenuItem(dui ? MF_STRING : MF_GRAYED, 20002, 'Hide Status Bar');
        m_window.CheckMenuItem(20002, readWindowFlag('StatusBarHidden'));
        m_window.AppendTo(m, MF_STRING, 'Window');
    }

    m.AppendMenuSeparator();
    // ============ AUTO-SKIP (top level) ============
    const m_skip = window.CreatePopupMenu();
    m_skip.AppendMenuItem(MF_STRING, 40000, 'Enable Auto-Skip (Low Rating)');
    m_skip.CheckMenuItem(40000, properties.auto_skip.enabled);
    m_skip.AppendMenuItem(properties.auto_skip.enabled ? MF_STRING : MF_GRAYED, 40001, 'Set Skip Threshold (' + properties.skip_threshold.value + ')...');
    m_skip.AppendMenuSeparator();
    m_skip.AppendMenuItem(MF_STRING, 40004, 'Enable Auto-Skip (Custom Query)');
    m_skip.CheckMenuItem(40004, properties.custom_skip_query_enabled.enabled);
    m_skip.AppendMenuItem(properties.custom_skip_query_enabled.enabled ? MF_STRING : MF_GRAYED, 40005, 'Set Custom Skip Query (' + (properties.custom_skip_query.value || 'None') + ')...');
    m_skip.AppendMenuSeparator();
    m_skip.AppendMenuItem(MF_STRING, 40010, 'Skip Mode: Always');
    m_skip.AppendMenuItem(MF_STRING, 40011, 'Skip Mode: Shuffle/Random Only');
    m_skip.CheckMenuRadioItem(40010, 40011, 40010 + properties.skip_order_filter.value);
    m_skip.AppendMenuSeparator();
    const m_preview = window.CreatePopupMenu();
    m_preview.AppendMenuItem(MF_STRING, 41000, 'Enable Track Preview Mode');
    m_preview.CheckMenuItem(41000, properties.preview_mode.enabled);
    m_preview.AppendMenuItem(properties.preview_mode.enabled ? MF_STRING : MF_GRAYED, 41001, 'Set Preview Duration (' + properties.preview_val.value + (properties.preview_unit.value === 0 ? 's' : '%') + ')...');
    m_preview.AppendMenuItem(properties.preview_mode.enabled ? MF_STRING : MF_GRAYED, 41002, 'Unit: Seconds');
    m_preview.AppendMenuItem(properties.preview_mode.enabled ? MF_STRING : MF_GRAYED, 41003, 'Unit: Percentage');
    m_preview.CheckMenuRadioItem(41002, 41003, 41002 + properties.preview_unit.value);
    m_preview.AppendTo(m_skip, MF_STRING, 'Track Preview');
    m_skip.AppendTo(m, MF_STRING, 'Auto-Skip');

    // ============ PLAYLIST REPAIR (top level) ============
    const m_repair = window.CreatePopupMenu();
    const repairAction = properties.repair_dry_run.enabled ? 'Dry Run' : 'Apply Repairs';
    m_repair.AppendMenuItem(MF_STRING, 45000, 'Scan Active Playlist (' + repairAction + ')...');
    m_repair.AppendMenuItem(MF_STRING, 45007, 'Scan All Playlists (' + repairAction + ')...');
    m_repair.AppendMenuItem(MF_STRING, 45008, 'Remove Dead Links in All Playlists...');
    m_repair.AppendMenuItem(PlaylistRepair.state.undoEntries.length ? MF_STRING : MF_GRAYED, 45001,
        PlaylistRepair.state.undoEntries.length
            ? 'Undo ' + (PlaylistRepair.state.undoMode === 'remove' ? 'Dead-Link Removal' : 'Last Repair')
            : 'Undo Last Repair');
    m_repair.AppendMenuItem(MF_STRING, 45002, 'Dry Run (Preview Only)');
    m_repair.CheckMenuItem(45002, properties.repair_dry_run.enabled);
    m_repair.AppendMenuSeparator();
    m_repair.AppendMenuItem(MF_STRING, 45006, 'Match Fields (' + properties.repair_custom_pattern.value + ')...');
    m_repair.AppendTo(m, MF_STRING, 'Playlist Repair');

    // ============ GENERATE PLAYLIST (top level) ============
    const m_gen = window.CreatePopupMenu();
    m_gen.AppendMenuItem(MF_STRING, 50001, 'Rating 3 to 5 (from Library)');
    m_gen.AppendMenuItem(MF_STRING, 50002, 'Rating is 4 (from Library)');
    m_gen.AppendMenuItem(MF_STRING, 50003, 'Rating is 5 (from Library)');
    m_gen.AppendMenuSeparator();
    m_gen.AppendMenuItem(MF_STRING, 50009, 'Rating 3 to 5 (from Current Playlist)');
    m_gen.AppendMenuItem(MF_STRING, 50010, 'Rating is 4 (from Current Playlist)');
    m_gen.AppendMenuItem(MF_STRING, 50011, 'Rating is 5 (from Current Playlist)');
    m_gen.AppendMenuSeparator();
    m_gen.AppendMenuItem(MF_STRING, 50004, 'Recently Added');
    m_gen.AppendMenuItem(MF_STRING, 50005, 'Loved Tracks');
    m_gen.AppendMenuItem(MF_STRING, 50006, 'Played This Week');
    m_gen.AppendMenuItem(MF_STRING, 50007, 'Never Played');
    m_gen.AppendMenuItem(MF_STRING, 50008, 'Unrated Tracks');
    m_gen.AppendTo(m, MF_STRING, 'Generate Playlist');

    m.AppendMenuSeparator();

    // ============ LAST.FM ============
    const m_lastfm = window.CreatePopupMenu();
    // const m_config = window.CreatePopupMenu();
    // m_config.AppendMenuSeparator();

    // m_lastfm.AppendTo(m_lastfm, MF_STRING, 'Configuration');
    // m_lastfm.AppendMenuSeparator();
    // const m_auth = window.CreatePopupMenu();
    m_lastfm.AppendMenuItem(MF_STRING, 70210, 'Begin Authentication Wizard...');
    m_lastfm.AppendMenuSeparator();
    // m_lastfm.AppendMenuItem(LastFM.config.sessionKey ? MF_CHECKED : MF_STRING, 70202, 'Session: ' + (LastFM.config.sessionKey ? 'Connected' : 'Not Authenticated'));
    m_lastfm.AppendMenuItem(MF_GRAYED, 70202, 'Session: ' + (LastFM.config.sessionKey ? 'Connected' : 'Not Authenticated'));
    // m_lastfm.AppendTo(m_lastfm, MF_STRING, 'Authentication');
    m_lastfm.AppendMenuSeparator();

    m_lastfm.AppendMenuItem(LastFM.Scrobbler.config.scrobbleEnabled ? MF_CHECKED : MF_STRING, 70300, 'Enable Scrobbling');
    m_lastfm.AppendMenuItem(LastFM.Scrobbler.config.updateNowPlaying ? MF_CHECKED : MF_STRING, 70301, 'Update "Now Playing" Status');
    m_lastfm.AppendMenuSeparator();
    m_lastfm.AppendMenuItem(MF_STRING, 70302, 'Set Scrobble Threshold (' + LastFM.Scrobbler.config.scrobbleThreshold + '%)...');
    m_lastfm.AppendMenuItem(MF_STRING, 70303, 'Set Skip Rules Query...');
    m_lastfm.AppendMenuSeparator();

    const m_batch = window.CreatePopupMenu();
    m_batch.AppendMenuItem(MF_STRING, 70100, 'Selected Tracks');
    m_batch.AppendMenuItem(MF_STRING, 70101, 'Active Playlist');
    m_batch.AppendMenuItem(MF_STRING, 70102, 'Entire Library');
    m_batch.AppendTo(m_lastfm, MF_STRING, 'Batch Sync Playcounts / Last Played');
    m_lastfm.AppendMenuItem(MF_STRING, 70110, 'Build/Refresh Scrobble History Cache');
    m_lastfm.AppendMenuSeparator();

    m_lastfm.AppendMenuItem(MF_STRING, 70503, 'View Offline Cache (' + LastFM.Scrobbler.state.scrobbleCache.length + ' items)');
    m_lastfm.AppendMenuItem(MF_STRING, 70504, 'Clear Offline Cache');
    m_lastfm.AppendMenuSeparator();
    const m_tags = window.CreatePopupMenu();
    m_tags.AppendMenuItem(MF_STRING, 70400, 'Playcount Tag: ' + LastFM.Scrobbler.config.syncPlaycountTag);
    m_tags.AppendMenuItem(MF_STRING, 70401, 'Loved Status Tag: ' + LastFM.Scrobbler.config.syncLovedTag);
    m_tags.AppendMenuItem(MF_STRING, 70402, 'First Played Tag: ' + LastFM.Scrobbler.config.syncFirstPlayedTag);
    m_tags.AppendMenuItem(MF_STRING, 70403, 'Last Played Tag: ' + LastFM.Scrobbler.config.syncLastPlayedTag);
    m_tags.AppendTo(m_lastfm, MF_STRING, 'Tag Names');
    if (debugMode) {
        m_lastfm.AppendMenuSeparator();
        m_lastfm.AppendMenuItem(MF_STRING, 70601, 'Show Last Response');
        m_lastfm.AppendMenuItem(MF_STRING, 70602, 'Clear Console');
    }
    m_lastfm.AppendMenuSeparator();
    m_lastfm.AppendMenuItem(debugMode ? MF_CHECKED : MF_STRING, 9003, 'Debug Mode');
    m_lastfm.AppendTo(m, MF_STRING, 'Last.fm');

    // ============ LISTENBRAINZ ============
    const m_listenbrainz = window.CreatePopupMenu();
    m_listenbrainz.AppendMenuItem(ListenBrainz.config.enabled ? MF_CHECKED : MF_STRING, 71010, 'Enable Scrobbling');
    m_listenbrainz.AppendMenuSeparator();
    m_listenbrainz.AppendMenuItem(MF_STRING, 71011, 'Set User Token...');
    m_listenbrainz.AppendMenuItem(MF_STRING, 71016, 'Validate Token');
    m_listenbrainz.AppendMenuItem(MF_STRING, 71012, 'Set Scrobble Threshold (' + ListenBrainz.config.scrobbleThreshold + '%)...');
    m_listenbrainz.AppendMenuItem(MF_STRING, 71013, 'Set Skip Rules Query...');
    m_listenbrainz.AppendMenuSeparator();
    m_listenbrainz.AppendMenuItem(MF_STRING, 71014, 'View Offline Cache (' + ListenBrainz.state.scrobbleCache.length + ' items)');
    m_listenbrainz.AppendMenuItem(MF_STRING, 71015, 'Clear Offline Cache');
    m_listenbrainz.AppendTo(m, MF_STRING, 'ListenBrainz');

    // ============ BOTTOM ============
    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, 10010, 'Configure');

    const idx = m.TrackPopupMenu(x, y);
    // AirWaveform submenu commands (ids 2-123)
    if (AirWaveform.handleCommand(idx)) return true;

    if (idx === 30014) {
        properties.btn_hover_circle.toggle();
        window.Repaint();
    } else if (idx >= 30000 && idx <= 30016) {
        let propName = null;
        switch (idx) {
            case 30000: propName = 'btn_love'; break;
            case 30001: propName = 'btn_stop'; break;
            case 30002: propName = 'btn_prev'; break;
            case 30003: propName = 'btn_play'; break;
            case 30004: propName = 'btn_next'; break;
            case 30005: propName = 'btn_shuffle'; break;
            case 30006: propName = 'btn_add_queue'; break;
            case 30007: propName = 'btn_lastfm'; break;
            case 30009: propName = 'btn_youtube'; break;
            case 30010: propName = 'btn_volume'; break;
            case 30011: propName = 'btn_search'; break;
            case 30012: propName = 'btn_consol'; break;
            case 30016: propName = 'btn_profile'; break;
            case 30013: propName = 'btn_settings'; break;
            case 30015: propName = 'btn_menu'; break;  
        }
        if (propName && properties[propName]) {
            properties[propName].toggle();
            on_size();
            window.Repaint();
        }
    } else if (idx === 10016) {
        properties.art_border.toggle();
        window.Repaint();
    } else if (idx === 10017 && properties.art_border.enabled) {
        const cur = properties.art_border_color.value !== -1
            ? properties.art_border_color.value
            : getAccentColor();
        const val = utils.ColourPicker(window.ID, cur);
        if (val !== null && val !== undefined) {
            properties.art_border_color.value = val;
            window.Repaint();
        }
    } else if (idx >= 10100 && idx <= 10102) {
        properties.art_layout.value = idx - 10100;
        window.Repaint();
    } else if (idx >= 10200 && idx <= 10203 && properties.nxt.enabled) {
        properties.nxt_pos.value = idx - 10200;
        on_size();
        window.Repaint();
    } else if (idx === 40000) {
        properties.auto_skip.toggle();
        window.Repaint();
    } else if (idx === 40001) {
        const val = utils.InputBox(window.ID, "Enter rating threshold (tracks with rating below this will be skipped):", "Auto-Skip Settings", properties.skip_threshold.value, false);
        if (val !== null) {
            properties.skip_threshold.value = Math.max(1, Math.min(5, parseInt(val) || 3));
        }
    } else if (idx === 40004) {
        properties.custom_skip_query_enabled.toggle();
        window.Repaint();
    } else if (idx === 40005) {
        const val = utils.InputBox(window.ID, "Enter custom query (e.g., %rating% IS 1):", "Auto-Skip Custom Query", properties.custom_skip_query.value, false);
        if (val !== null) {
            properties.custom_skip_query.value = val;
            if (properties.custom_skip_query_enabled.enabled) on_playback_new_track();
        }
    } else if (idx === 40010 || idx === 40011) {
        properties.skip_order_filter.value = idx - 40010;
    } else if (idx === 41000) {
        properties.preview_mode.toggle();
    } else if (idx === 41001) {
        const val = utils.InputBox(window.ID, "Enter preview duration (" + (properties.preview_unit.value === 0 ? "seconds" : "percentage") + "):", "Preview Mode Settings", properties.preview_val.value, false);
        if (val !== null) properties.preview_val.value = Math.max(1, parseInt(val) || 30);
    } else if (idx === 41002 || idx === 41003) {
        properties.preview_unit.value = idx - 41002;
    } else if (idx >= 50001 && idx <= 50008) {
        // Generate playlist from library
        const names = ['Rating 3-5', 'Rating 4', 'Rating 5', 'Recently Added', 'Loved', 'Played This Week', 'Never Played', 'Unrated'];
        const queries = [
            '%rating% GREATER 2', '%rating% IS 4', '%rating% IS 5',
            '%added% DURING LAST 8 WEEKS SORT DESCENDING BY %added%', '%loved% IS 1 OR %FCL_LOVED% PRESENT',
            '%FCL_LAST_PLAYED% DURING LAST 7 DAYS', '%play_count% MISSING', '%rating% MISSING'
        ];
        const name = names[idx - 50001];
        const query = queries[idx - 50001];
        plman.CreateAutoPlaylist(plman.PlaylistCount, name, query, "", 0);
        plman.ActivePlaylist = plman.PlaylistCount - 1;
    } else if (idx >= 50009 && idx <= 50011) {
        // Generate playlist from current playlist
        const names = ['Rating 3-5', 'Rating is 4', 'Rating is 5'];
        const queries = ['%rating% GREATER 2', '%rating% IS 4', '%rating% IS 5'];
        const name = 'Current: ' + names[idx - 50009];
        const query = queries[idx - 50009];

        // Get current playlist items
        const currentPlaylist = plman.GetPlaylistItems(plman.ActivePlaylist);
        if (currentPlaylist && currentPlaylist.Count > 0) {
            // Filter using query
            const filtered = fb.GetQueryItems(currentPlaylist, query);
            if (filtered && filtered.Count > 0) {
                // Create new playlist with filtered results
                plman.CreateAutoPlaylist(plman.PlaylistCount, name, query + ' FROM Current', "", 0);
                plman.ActivePlaylist = plman.PlaylistCount - 1;
            } else {
                fb.ShowPopupMessage("No tracks match the filter criteria.", "Generate Playlist");
            }
        } else {
            fb.ShowPopupMessage("Current playlist is empty.", "Generate Playlist");
        }
    } else if (idx === 61010) {
        // Reset all fonts to defaults
        const fontDefaults = {
            font_artist: 'Segoe UI|12|0',
            font_title: 'Segoe UI Semibold|14|0',
            font_next: 'Segoe UI|12|0',
            font_playback_time: 'Segoe UI|12|0',
            font_volume_db: 'Segoe UI|12|0'
        };
        for (const k in fontDefaults) {
            if (properties[k]) properties[k].value = fontDefaults[k];
        }
        on_size();
        window.Repaint();
    } else if (idx >= 61000 && idx <= 61004) {
        const fontProps = ['font_artist', 'font_title', 'font_next', 'font_playback_time', 'font_volume_db'];
        const fp = fontProps[idx - 61000];
        if (properties[fp] && typeof properties[fp].value === 'string') {
            // Shared instance: pick() mutates .value, and reusing it means the next get()
            // reuses the cached font when the pick was canceled.
            const fs = fontSettingFor(fp);
            if (fs.pick()) {
                properties[fp].value = fs.value;
                on_size();
                window.Repaint();
            }
        }
    } else if (idx === 60003) {
        properties.nxt_italic.toggle();
        on_size();
    } else if (idx === 10400) {
        properties.show_rating.toggle();
        // The stars' rectangle is dynamic and assigned by buttons.update(), which
        // on_size() runs, so hiding or showing them must go through a re-layout.
        on_size();
        window.Repaint();
    } else if (idx === 10401) {
        properties.show_playback_time.toggle();
        on_size();
        window.Repaint();
    } else if (idx === 10402) {
        properties.show_vol_db.toggle();
        on_size();
        window.Repaint();
    } else if (idx === 10404) {
        properties.show_tooltips.toggle();
        if (!properties.show_tooltips.enabled) {
            _ttSafe('');
        }
        window.Repaint();
    } else if (idx === 10405) {
        properties.show_lfm_status.toggle();
        window.Repaint();
    } else if (idx === 10406) {
        properties.show_queue_badge.toggle();
        window.Repaint();
    } else if (idx === 10408) {
        properties.queue_badge_accent.toggle();
        window.Repaint();
    } else if (idx === 10409) {
        properties.rating_auto_hide.toggle();
        updateAutoHideFade();
        window.Repaint();
    } else if (idx === 10500) {
        properties.show_love_color.toggle();
        buttons.update();
        window.Repaint();
    } else if (idx === 10501) {
        const cur = properties.love_color.value;
        const val = utils.ColourPicker(window.ID, cur);
        if (val !== null && val !== undefined) {
            properties.love_color.value = val;
            buttons.update();
            window.Repaint();
        }
    } else if (idx === 10512) {
        properties.shuffle_dot.toggle();
        window.Repaint();
    } else if (idx === 10600) {
        const val = utils.InputBox(window.ID, "Enter button size (20-64):", "Layout", properties.button_size.value, false);
        if (val !== null) {
            properties.button_size.value = Math.max(MIN_BUTTON_SIZE, Math.min(MAX_BUTTON_SIZE, parseInt(val) || 32));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10601) {
        const val = utils.InputBox(window.ID, "Enter panel margin (2-30):", "Layout", properties.panel_margin.value, false);
        if (val !== null) {
            properties.panel_margin.value = Math.max(MIN_PANEL_MARGIN, Math.min(MAX_PANEL_MARGIN, parseInt(val) || 10));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10602) {
        const val = utils.InputBox(window.ID, "Enter seekbar height/thickness (4-20):", "Layout", properties.seekbar_height.value, false);
        if (val !== null) {
            properties.seekbar_height.value = Math.max(MIN_SEEKBAR_HEIGHT, Math.min(MAX_SEEKBAR_HEIGHT, parseInt(val) || 12));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10603) {
        const val = utils.InputBox(window.ID, "Enter album art size percentage of panel height (50-200):", "Layout", properties.art_size_pct.value, false);
        if (val !== null) {
            properties.art_size_pct.value = Math.max(MIN_ART_PCT, Math.min(MAX_ART_PCT, parseInt(val) || 100));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10605) {
        const val = utils.InputBox(window.ID, "Enter album art padding (0-50):", "Layout", properties.art_padding.value, false);
        if (val !== null) {
            properties.art_padding.value = Math.max(MIN_ART_PADDING, Math.min(MAX_ART_PADDING, parseInt(val) || 0));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10620) {
        properties.seekbar_rounded.toggle();
        window.Repaint();
    } else if (idx === 10621) {
        const cur = getStoredOrAccentColor(properties.seekbar_knob_color.value, g_theme_highlight);
        const val = utils.ColourPicker(window.ID, cur);
        if (val !== null && val !== undefined) {
            properties.seekbar_knob_color.value = val;
        }
    } else if (idx === 10630) {
        const val = utils.InputBox(window.ID, "Enter playback buttons Y position as % of content area (0-100):", "Layout", properties.buttons_y_pct.value, false);
        if (val !== null) {
            properties.buttons_y_pct.value = Math.max(MIN_Y_PCT, Math.min(MAX_Y_PCT, parseInt(val) || 50));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10635) {
        const val = utils.InputBox(window.ID, "Enter right buttons Y position as % of content area (0-100):", "Layout", properties.right_buttons_y_pct.value, false);
        if (val !== null) {
            properties.right_buttons_y_pct.value = Math.max(MIN_Y_PCT, Math.min(MAX_Y_PCT, parseInt(val) || 50));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10637) {
        properties.control_bar_vertical_center.toggle();
        on_size();
        window.Repaint();
    } else if (idx === 10750 || idx === 10751) {
        properties.control_bar_align.value = idx === 10750 ? CONTROL_BAR_ALIGN_ART : CONTROL_BAR_ALIGN_PANEL;
        on_size();
        window.Repaint();
    } else if (idx === 10631 && properties.show_rating.enabled) {
        const val = utils.InputBox(window.ID, "Enter rating Y position as % of content area (0-100):", "Layout", properties.rating_y_pct.value, false);
        if (val !== null) {
            properties.rating_y_pct.value = Math.max(MIN_Y_PCT, Math.min(MAX_Y_PCT, parseInt(val) || 50));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10632 && properties.show_playback_time.enabled) {
        const val = utils.InputBox(window.ID, "Enter playback time Y position as % of content area (0-100):", "Layout", properties.time_y_pct.value, false);
        if (val !== null) {
            properties.time_y_pct.value = Math.max(MIN_Y_PCT, Math.min(MAX_Y_PCT, parseInt(val) || 50));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10633) {
        const val = utils.InputBox(window.ID, "Enter title text height in pixels (8-40):", "Layout", properties.title_height.value, false);
        if (val !== null) {
            properties.title_height.value = Math.max(MIN_TEXT_HEIGHT, Math.min(MAX_TEXT_HEIGHT, parseInt(val) || 20));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10634) {
        const val = utils.InputBox(window.ID, "Enter artist text height in pixels (8-40):", "Layout", properties.artist_height.value, false);
        if (val !== null) {
            properties.artist_height.value = Math.max(MIN_TEXT_HEIGHT, Math.min(MAX_TEXT_HEIGHT, parseInt(val) || 16));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10636 && properties.vol.enabled) {
        const val = utils.InputBox(window.ID, "Enter volume Y position as % of content area (0-100):", "Layout", properties.volume_y_pct.value, false);
        if (val !== null) {
            properties.volume_y_pct.value = Math.max(MIN_Y_PCT, Math.min(MAX_Y_PCT, parseInt(val) || 50));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10638 && properties.nxt.enabled) {
        const val = utils.InputBox(window.ID, "Enter next track info Y position as % of content area (0-100):", "Layout", properties.next_y_pct.value, false);
        if (val !== null) {
            properties.next_y_pct.value = Math.max(MIN_Y_PCT, Math.min(MAX_Y_PCT, parseInt(val) || 50));
            on_size();
            window.Repaint();
        }
    } else if (idx === 10606) {
        const val = utils.InputBox(window.ID, "Enter panel minimum height (50-200):", "Layout", properties.panel_min_height.value, false);
        if (val !== null) {
            properties.panel_min_height.value = clampPanelHeight(val, MIN_PANEL_HEIGHT);
            on_size();
            window.Repaint();
        }
    } else if (idx === 10607) {
        const val = utils.InputBox(window.ID, "Enter panel maximum height (50-200):", "Layout", properties.panel_max_height.value, false);
        if (val !== null) {
            properties.panel_max_height.value = clampPanelHeight(val, MIN_PANEL_HEIGHT);
            on_size();
            window.Repaint();
        }
    } else if (idx === 10810) {
        const val = utils.InputBox(window.ID, "Enter seekbar position as percentage of panel height (0=top, 100=bottom):", "Seekbar Position", properties.seekbar_position.value, false);
        if (val !== null) {
            properties.seekbar_position.value = Math.max(MIN_Y_PCT, Math.min(MAX_Y_PCT, parseInt(val) || 0));
            on_size();
            window.Repaint();
        }
    } else if (idx >= 10900 && idx <= 10902) {
        // Seekbar width mode
        properties.seekbar_width_mode.value = idx - 10900;
        on_size();
        window.Repaint();
    } else if (idx >= 10910 && idx <= 10912) {
        // Seekbar color mode: 0=text, 1=accent, 2=theme highlight (13.6: Album Art
        // Accent merged into Accent Color; value 2 reused for Theme Highlight in 15.4)
        properties.seekbar_color_mode.value = idx - 10910;
        window.Repaint();
    } else if (idx >= 10940 && idx <= 10943 && properties.show_playback_time.enabled) {
        // Playback-time placement: 0=separate, 1=combined end, 2=split sides,
        // 3=before Love. Map the non-contiguous menu IDs to this stable order.
        const timeModeByMenuId = { 10940: 0, 10941: 1, 10942: 2, 10943: 3 };
        properties.seekbar_time_mode.value = timeModeByMenuId[idx];
        on_size();
        window.Repaint();
    } else if (idx === 10930) {
        properties.seekbar_gradient_enable.toggle();
        window.Repaint();
    } else if (idx === 10934) {
        properties.seekbar_knob_always.toggle();
        window.Repaint();
    } else if (idx === 10935) {
        // Auto-Hide only gates paint/opacity; the zones stay hot, so the next hover
        // reveals each surface. Turning it off snaps back to full opacity (13.6).
        properties.seekbar_auto_hide.toggle();
        updateAutoHideFade();
        window.Repaint();
    } else if (idx === 10932) {
        const cur = getStoredOrAccentColor(properties.seekbar_gradient_start_color.value, g_theme_text);
        const val = utils.ColourPicker(window.ID, cur);
        if (val !== null && val !== undefined) {
            properties.seekbar_gradient_start_color.value = val;
            window.Repaint();
        }
    } else if (idx === 10931) {
        const cur = getStoredOrAccentColor(properties.seekbar_gradient_end_color.value, g_theme_text);
        const val = utils.ColourPicker(window.ID, cur);
        if (val !== null && val !== undefined) {
            properties.seekbar_gradient_end_color.value = val;
            window.Repaint();
        }
    } else if (idx === 310 && properties.show_rating.enabled) {
        properties.rating_position_mode.value = 0;
        on_size();
        window.Repaint();
    } else if (idx === 311 && properties.show_rating.enabled) {
        properties.rating_position_mode.value = 1;
        on_size();
        window.Repaint();
    } else if (idx === 312 && properties.show_rating.enabled) {
        properties.rating_position_mode.value = 2;
        on_size();
        window.Repaint();
    } else if (idx === 313 && properties.show_rating.enabled) {
        properties.rating_position_mode.value = 3;
        on_size();
        window.Repaint();
    } else if (idx === 12000) {
        // Unchecking Auto-Hide IS "always show"; there is no separate option for it.
        // trigger_vol_animation() snaps the slider back to full opacity if it was faded.
        properties.volume_auto_hide.toggle();
        trigger_vol_animation();
        window.Repaint();
    } else if ((idx === 12010 || idx === 12011) && properties.vol.enabled) {
        properties.volume_position_mode.value = idx - 12010;
        on_size();
        window.Repaint();
    } else if (idx === 45000) {
        PlaylistRepair.startScan('active', 'repair');
    } else if (idx === 45007) {
        PlaylistRepair.startScan('all', 'repair');
    } else if (idx === 45008) {
        PlaylistRepair.startScan('all', 'remove');
    } else if (idx === 45001) {
        PlaylistRepair.undo();
    } else if (idx === 45002) {
        properties.repair_dry_run.toggle();
        window.Repaint();
    } else if (idx === 45006) {
        const val = utils.InputBox(window.ID, 'Enter pipe-separated TitleFormat fields for matching (e.g. %artist%|%title%|%date%):', 'Playlist Repair - Match Fields', properties.repair_custom_pattern.value, false);
        if (val !== null && val.trim()) {
            properties.repair_custom_pattern.value = val.trim();
        }
    } else if (idx === 10700 && properties.background_mode.value === 1) {
        const val = utils.InputBox(window.ID, "Enter blur intensity (1-50):", "Display", properties.blur_intensity.value, false);
        if (val !== null) {
            properties.blur_intensity.value = Math.max(MIN_BLUR_INTENSITY, Math.min(MAX_BLUR_INTENSITY, parseInt(val) || 24));
            syncRuntimeGlobals();
            if (blur_src_img) {
                updateBlur();
            } else {
                window.Repaint();
            }
        }
    } else if (idx === 10701) {
        // Shared background overlay/tint for blur and accent (12.8), so no mode gate.
        const val = utils.InputBox(window.ID, "Enter background overlay opacity (0-255, 0=off):", "Background", properties.overlay_opacity.value, false);
        if (val !== null) {
            properties.overlay_opacity.value = Math.max(MIN_OVERLAY_OPACITY, Math.min(MAX_OVERLAY_OPACITY, parseInt(val) || 0));
            syncRuntimeGlobals();
            // The overlay changes the surface the art text sits on, so the glyphs may need
            // to switch between the scheme's text role and adaptive black/white.
            buttons.update();
            window.Repaint();
        }
    } else if (idx === 10713 || idx === 10714) {
        properties.info_position_mode.value = idx - 10713;
        on_size();
        window.Repaint();
    } else if (idx === 10717) {
        properties.info_position_mode.value = 3;
        on_size();
        window.Repaint();
    } else if (idx === 10733) {
        const val = utils.InputBox(window.ID, "Enter next track title format:", "Next Track Title Format", properties.next_title_format.value, false);
        if (val !== null) properties.next_title_format.value = val.trim() || DEFAULT_NEXT_TITLE_FORMAT;
        updateNextTrackInfo();
    } else if (idx === 10716) {
        properties.info_show_date.toggle();
        on_size();
        window.Repaint();
    } else if (idx === 10734) {
        properties.info_show_extra.toggle();
        on_size();
        window.Repaint();
    } else if (idx === 10736) {
        properties.info_show_title.toggle();
        on_size();
        window.Repaint();
    } else if (idx === 10737) {
        properties.info_show_artist.toggle();
        on_size();
        window.Repaint();
    } else if (idx === 10730) {
        const val = utils.InputBox(window.ID, "Enter title format:", "Title Format", properties.info_title_format.value, false);
        if (val !== null) properties.info_title_format.value = val.trim() || '%title%';
        invalidateTrackTextCache();
        window.Repaint();
    } else if (idx === 10731) {
        const val = utils.InputBox(window.ID, "Enter artist format:", "Artist Format", properties.info_artist_format.value, false);
        if (val !== null) properties.info_artist_format.value = val.trim() || '%artist%';
        invalidateTrackTextCache();
        window.Repaint();
    } else if (idx === 10732) {
        const val = utils.InputBox(window.ID, "Enter date format:", "Date Format", properties.info_date_format.value, false);
        if (val !== null) properties.info_date_format.value = val.trim() || '%date%';
        invalidateTrackTextCache();
        window.Repaint();
    } else if (idx === 10735) {
        const val = utils.InputBox(window.ID, "Enter extra text format:", "Extra Text Format", properties.info_extra_format.value, false);
        if (val !== null) properties.info_extra_format.value = val.trim() || '%codec%';
        invalidateTrackTextCache();
        window.Repaint();
    } else if (idx === 9003) {
        debugMode = !debugMode;
        window.SetProperty("Debug: Mode", debugMode);
    } else if (idx >= 80000 && idx <= 80008) {
        // Accent color menu handling
        switch (idx) {

            case 80004: { // Custom text color
                const cur = properties.accent_custom_text.value !== -1 ? properties.accent_custom_text.value : g_theme_text;
                const val = utils.ColourPicker(window.ID, cur);
                if (val !== null && val !== undefined) {
                    properties.accent_custom_text.value = val;
                    buttons.update();
                    rebuildSpectrumBrushes();
                    window.Repaint();
                }
                break;
            }
            case 80005: // Reset accent colors
                properties.background_mode.value = 0;
                properties.accent_custom_bg.value = -1;
                properties.accent_custom_text.value = -1;
                buttons.update();
                rebuildSpectrumBrushes();
                window.Repaint();
                break;
            case 80006: // Stack Blur Text
                properties.info_text_blur.toggle();
                window.Repaint();
                break;
            case 80007: // Hover & Accent Color: theme highlight (default)
                properties.accent_hover_source.value = 0;
                buttons.update();
                window.Repaint();
                break;
            case 80008: // Hover & Accent Color: album-art accent
                properties.accent_hover_source.value = 1;
                buttons.update();
                window.Repaint();
                break;
        }
    } else switch (idx) {
    case 0:
        break;
    case 10000:
        properties.art.toggle();
        on_size();
        window.Repaint();
        break;
    case 10001:
        properties.vol.toggle();
        on_size();
        window.Repaint();
        break;
    case 14000:
        properties.background_mode.value = 0;
        properties.blur.enabled = false;
        buttons.update();
        rebuildSpectrumBrushes();
        window.Repaint();
        break;

    case 14001:
        properties.background_mode.value = 1;
        properties.blur.enabled = true;
        buttons.update();
        rebuildSpectrumBrushes();
        window.Repaint();
        break;

    case 14002:
        properties.background_mode.value = 2;
        properties.blur.enabled = false;
        buttons.update();
        rebuildSpectrumBrushes();
        window.Repaint();
        break;
    case 14003: {
        // Selecting Custom always opens the picker (prefilled with the stored color),
        // and canceling keeps the current mode so the radio never lands on an
        // uncolored "Custom".
        const cur = properties.accent_custom_bg.value !== -1 ? properties.accent_custom_bg.value : g_theme_back;
        const picked = utils.ColourPicker(window.ID, cur);
        if (picked === null || picked === undefined) break;
        properties.accent_custom_bg.value = picked;
        properties.background_mode.value = 3;
        properties.blur.enabled = false;
        buttons.update();
        rebuildSpectrumBrushes();
        window.Repaint();
        break;
    }
    case 10003:
        // "Enable Progress Seekbar": the classic seekbar and the waveform share one slot,
        // so turning the seekbar on turns the waveform off.
        properties.sbar.enabled = !properties.sbar.enabled;
        if (properties.sbar.enabled) properties.waveform_show.enabled = false;
        on_size();
        syncWaveform();
        window.Repaint();
        break;
    case 10007:
        // "Enable Waveform": the same mutual exclusion, the other way round.
        properties.waveform_show.enabled = !properties.waveform_show.enabled;
        if (properties.waveform_show.enabled) properties.sbar.enabled = false;
        on_size();
        syncWaveform();
        window.Repaint();
        break;
    // The edge progress bar is a separate surface (12.1), so it is deliberately not touched
    // by the seekbar / waveform toggles above: the two can be combined.
    case 10018:
        // "Enable Progress Bar": toggles the flat edge progress bar on or off.
        properties.progressbar.enabled = !properties.progressbar.enabled;
        on_size();
        window.Repaint();
        break;
    case 10013:
    case 10014:
        properties.progressbar.enabled = true;
        properties.progressbar_position.value = idx - 10013;
        on_size();
        window.Repaint();
        break;
    case 10640: {
        const val = utils.InputBox(window.ID, 'Enter progress bar height/thickness (2-20):', 'Progress Bar', properties.progressbar_height.value, false);
        if (val !== null) {
            properties.progressbar_height.value = Math.max(MIN_PROGRESSBAR_HEIGHT, Math.min(MAX_PROGRESSBAR_HEIGHT, parseInt(val) || 6));
            on_size();
            window.Repaint();
        }
        break;
    }
    case 10008: {
        const val = utils.InputBox(window.ID, 'Enter waveform band height as % of content area (10-100):', 'Waveform', properties.waveform_height_pct.value, false);
        if (val !== null) {
            properties.waveform_height_pct.value = Math.max(10, Math.min(100, parseInt(val) || 40));
            on_size();
            syncWaveform();
            window.Repaint();
        }
        break;
    }
     case 10009: {
        const val = utils.InputBox(window.ID, 'Enter waveform band width as % of the seekbar width (10-100, 100 = same as seekbar):', 'Waveform', properties.waveform_width_pct.value, false);
        if (val !== null) {
            properties.waveform_width_pct.value = Math.max(10, Math.min(100, parseInt(val) || 100));
            on_size();
            syncWaveform();
            window.Repaint();
        }
        break;
    }
    case 10011:
        properties.waveform_gray_pause.toggle();
        // Force the module to re-evaluate its palette on the next painted frame
        AirWaveform.refreshPalette();
        window.Repaint();
        break;
    case 10004:
        properties.nxt.toggle();
        on_size();
        // re-resolve on re-enable. updateNextTrackInfo() now early-returns
        // while the option is off, so nextTrackInfo would otherwise stay blank
        // until the next track change.
        updateNextTrackInfo();
        window.Repaint();
        break;
    case 10005: {
        // ColourPicker returns the default color when the dialog is dismissed, so
        // this guard only skips a redundant write; it also protects against a host
        // that returns null/undefined, which would corrupt the stored color.
        const cur = properties.rate.value;
        const val = utils.ColourPicker(window.ID, cur);
        if (val !== null && val !== undefined) {
            properties.rate.value = val;
            updateColors();
            buttons.update();
            window.Repaint();
        }
        break;
    }
    case 10010:
        window.ShowConfigureV2();
        break;
    case 20001:
        toggleWindowFlag('hide_main_menu');
        break;
    case 20002:
        toggleWindowFlag('hide_status_bar');
        break;
    case 70100:
        LastFM.Scrobbler.startBatchSync(capturedSelectedItems);
        break;
    case 70101:
        LastFM.Scrobbler.startBatchSync(plman.GetPlaylistItems(plman.ActivePlaylist));
        break;
    case 70102:
        LastFM.Scrobbler.startBatchSync(fb.GetLibraryItems());
        break;
    case 70110:
        LastFM.Scrobbler.startScrobbleCacheRefresh();
        break;
    case 70210:
        startLastFmAuthWizard();
        break;
    case 70300:
        LastFM.Scrobbler.config.scrobbleEnabled = !LastFM.Scrobbler.config.scrobbleEnabled;
        window.SetProperty('Scrobble.Enabled', LastFM.Scrobbler.config.scrobbleEnabled);
        break;
    case 70301:
        LastFM.Scrobbler.config.updateNowPlaying = !LastFM.Scrobbler.config.updateNowPlaying;
        window.SetProperty('Scrobble.UpdateNowPlaying', LastFM.Scrobbler.config.updateNowPlaying);
        break;
    case 70302:
        const val = utils.InputBox(window.ID, "Enter scrobble threshold percentage (10-100):", "Settings", LastFM.Scrobbler.config.scrobbleThreshold);
        if (val) {
            // Clamp both ends, matching init(): a bottom-only clamp let 500 persist
            // and stay in effect until the next panel reload.
            LastFM.Scrobbler.config.scrobbleThreshold = Math.max(10, Math.min(100, parseInt(val) || 50));
            window.SetProperty('Scrobble.ThresholdPct', LastFM.Scrobbler.config.scrobbleThreshold);
        }
        break;
    case 70303:
        const q = utils.InputBox(window.ID, "Enter TitleFormat query to skip scrobbling. Tracks matching this will be ignored:", "Scrobble Rules", LastFM.Scrobbler.config.skipQuery);
        if (q !== null) {
            LastFM.Scrobbler.config.skipQuery = q;
            window.SetProperty('Scrobble.SkipQuery', q);
        }
        break;
    case 70400:
        const pcT = utils.InputBox(window.ID, "Enter tag name for Playcount:", "Sync Settings", LastFM.Scrobbler.config.syncPlaycountTag);
        if (pcT) {
            LastFM.Scrobbler.config.syncPlaycountTag = pcT.toUpperCase();
            window.SetProperty('Sync.PlaycountTag', LastFM.Scrobbler.config.syncPlaycountTag);
        }
        break;
    case 70401:
        const lvT = utils.InputBox(window.ID, "Enter tag name for Loved status:", "Sync Settings", LastFM.Scrobbler.config.syncLovedTag);
        if (lvT) {
            LastFM.Scrobbler.config.syncLovedTag = lvT.toUpperCase();
            window.SetProperty('Sync.LovedTag', LastFM.Scrobbler.config.syncLovedTag);
            // The heart is read from the configured tag, so the cached value is stale.
            invalidateTrackTextCache();
            window.Repaint();
        }
        break;
    case 70402:
        const fpT = utils.InputBox(window.ID, "Enter tag name for First Played:", "Sync Settings", LastFM.Scrobbler.config.syncFirstPlayedTag);
        if (fpT) {
            LastFM.Scrobbler.config.syncFirstPlayedTag = fpT.toUpperCase();
            window.SetProperty('Sync.FirstPlayedTag', LastFM.Scrobbler.config.syncFirstPlayedTag);
        }
        break;
    case 70403:
        const lpT = utils.InputBox(window.ID, "Enter tag name for Last Played:", "Sync Settings", LastFM.Scrobbler.config.syncLastPlayedTag);
        if (lpT) {
            LastFM.Scrobbler.config.syncLastPlayedTag = lpT.toUpperCase();
            window.SetProperty('Sync.LastPlayedTag', LastFM.Scrobbler.config.syncLastPlayedTag);
        }
        break;
    case 70503:
        fb.ShowPopupMessage(JSON.stringify(LastFM.Scrobbler.state.scrobbleCache, null, 2), "Offline Cache");
        break;
    case 70504:
        LastFM.Scrobbler.state.scrobbleCache = [];
        window.SetProperty('Internal.OfflineCache', '[]');
        break;
    case 70601:
        fb.ShowPopupMessage("Check the console (Ctrl+Shift+C) for the last response text.", "Debug Info");
        break;
    case 70602:
        console.ClearBacklog();
        break;
    case 71010:
        ListenBrainz.config.enabled = !ListenBrainz.config.enabled;
        window.SetProperty('ListenBrainz.Enabled', ListenBrainz.config.enabled);
        break;
    case 71011: {
        const t = utils.InputBox(window.ID, 'Enter your ListenBrainz user token (from https://listenbrainz.org/settings/):', 'ListenBrainz Token', ListenBrainz.config.token);
        if (t !== null) {
            ListenBrainz.config.token = t;
            window.SetProperty('ListenBrainz.Token', t);
        }
        break;
    }
    case 71012: {
        const val = utils.InputBox(window.ID, 'Enter scrobble threshold percentage (10-100):', 'ListenBrainz Settings', ListenBrainz.config.scrobbleThreshold);
        if (val !== null) {
            ListenBrainz.config.scrobbleThreshold = Math.max(10, Math.min(100, parseInt(val) || 50));
            window.SetProperty('ListenBrainz.ThresholdPct', ListenBrainz.config.scrobbleThreshold);
        }
        break;
    }
    case 71013: {
        const q = utils.InputBox(window.ID, 'Enter TitleFormat query to skip scrobbling. Tracks matching this will be ignored:', 'ListenBrainz Skip Rules', ListenBrainz.config.skipQuery);
        if (q !== null) {
            ListenBrainz.config.skipQuery = q;
            window.SetProperty('ListenBrainz.SkipQuery', q);
        }
        break;
    }
    case 71014:
        fb.ShowPopupMessage(JSON.stringify(ListenBrainz.state.scrobbleCache, null, 2), 'Offline Cache');
        break;
    case 71015:
        ListenBrainz.state.scrobbleCache = [];
        window.SetProperty('Internal.ListenBrainzCache', '[]');
        break;
    case 71016: {
        const token = ListenBrainz.config.token;
        if (!token) {
            fb.ShowPopupMessage('Set a ListenBrainz user token first.', 'ListenBrainz Token');
            break;
        }
        let task;
        try {
            task = http.RequestAsync('https://api.listenbrainz.org/1/validate-token', {
                Method: 'GET',
                Headers: { 'Authorization': 'Token ' + token },
                Timeout: 30000,
            });
        } catch (e) {
            fb.ShowPopupMessage('Token check failed to start: ' + (e && e.message ? e.message : e), 'ListenBrainz Token');
            break;
        }
        task.Result.then((response) => {
            const body = typeof response.Body === 'string' ? response.Body : '';
            let json = null;
            try { json = JSON.parse(body); } catch (e) { /* handled below */ }
            if (json && json.valid === true) {
                fb.ShowPopupMessage('Token is valid for user: ' + (json.user_name || '(unknown)'), 'ListenBrainz Token');
            } else if (json && json.valid === false) {
                fb.ShowPopupMessage('Token is invalid: ' + (json.message || 'rejected by ListenBrainz'), 'ListenBrainz Token');
            } else {
                fb.ShowPopupMessage('Unexpected response (HTTP ' + response.Status + '): ' + body.substring(0, 200), 'ListenBrainz Token');
            }
        }, (err) => {
            if (err && err.name === 'AbortError') return;
            fb.ShowPopupMessage('Token check failed: ' + (err && err.message ? err.message : err), 'ListenBrainz Token');
        });
        break;
    }
    case 11000:
        properties.spectrum_enabled.toggle();
        window.SetProperty('FLUENT.SPECTRUM.ENABLED', properties.spectrum_enabled.enabled);
        on_size();
        initSpectrum();
        window.Repaint();
        break;
    case 11001: {
        const val = utils.InputBox(window.ID, "Enter spectrum height (20-200):", "Spectrum Settings", properties.spectrum_height.value, false);
        if (val !== null) {
            properties.spectrum_height.value = Math.max(20, Math.min(200, parseInt(val) || 80));
            window.SetProperty('FLUENT.SPECTRUM.HEIGHT', properties.spectrum_height.value);
            on_size();
            window.Repaint();
        }
        break;
    }
    case 11002:
        properties.spectrum_peaks.value = properties.spectrum_peaks.value === 'on' ? 'off' : 'on';
        window.SetProperty('FLUENT.SPECTRUM.PEAKS', properties.spectrum_peaks.value);
        window.Repaint();
        break;
    case 11003:
        properties.spectrum_waveform_front.toggle();
        window.Repaint();
        break;
    case 11005:
        properties.spectrum_info_pill.toggle();
        window.Repaint();
        break;
    case 11004: {
        const val = utils.InputBox(window.ID, "Enter spectrum tint opacity (0-255, 0=off):", "Spectrum Settings", properties.spectrum_overlay_opacity.value, false);
        if (val !== null) {
            properties.spectrum_overlay_opacity.value = Math.max(MIN_OVERLAY_OPACITY, Math.min(MAX_OVERLAY_OPACITY, parseInt(val) || 0));
            window.SetProperty('FLUENT.SPECTRUM.OVERLAY_OPACITY', properties.spectrum_overlay_opacity.value);
            window.Repaint();
        }
        break;
    }
    case 11200:
        properties.spectrum_color.value = 'fixed';
        window.SetProperty('FLUENT.SPECTRUM.COLOUR', 'fixed');
        rebuildSpectrumBrushes();
        window.Repaint();
        break;
    case 11201:
        properties.spectrum_color.value = 'art';
        window.SetProperty('FLUENT.SPECTRUM.COLOUR', 'art');
        rebuildSpectrumBrushes();
        window.Repaint();
        break;
    case 11202:
        properties.spectrum_color.value = 'text';
        window.SetProperty('FLUENT.SPECTRUM.COLOUR', 'text');
        rebuildSpectrumBrushes();
        window.Repaint();
        break;
    case 11203: {
        const cur = properties.spectrum_fixed_color.value !== -1 ? properties.spectrum_fixed_color.value : SPECTRUM_FIXED_DEFAULT;
        const val = utils.ColourPicker(window.ID, cur);
        if (val !== null && val !== undefined) {
            properties.spectrum_fixed_color.value = val;
            window.SetProperty('FLUENT.SPECTRUM.FIXED_COLOUR', val);
            rebuildSpectrumBrushes();
            window.Repaint();
        }
        break;
    }
    case 11300:
        properties.spectrum_style.value = 'block';
        window.SetProperty('FLUENT.SPECTRUM.STYLE', 'block');
        updateSpectrumRenderStyle();
        window.Repaint();
        break;
    case 11301:
        properties.spectrum_style.value = 'stacked';
        window.SetProperty('FLUENT.SPECTRUM.STYLE', 'stacked');
        updateSpectrumRenderStyle();
        window.Repaint();
        break;
    case 11302:
        properties.spectrum_style.value = 'outline';
        window.SetProperty('FLUENT.SPECTRUM.STYLE', 'outline');
        updateSpectrumRenderStyle();
        window.Repaint();
        break;
    case 11400:
        properties.spectrum_growth.value = 'bottom';
        window.SetProperty('FLUENT.SPECTRUM.GROWTH', 'bottom');
        updateSpectrumRenderStyle();
        window.Repaint();
        break;
    case 11401:
        properties.spectrum_growth.value = 'center';
        window.SetProperty('FLUENT.SPECTRUM.GROWTH', 'center');
        updateSpectrumRenderStyle();
        window.Repaint();
        break;
    case 11500:
        properties.spectrum_mode.value = 'bars';
        window.SetProperty('FLUENT.SPECTRUM.MODE', 'bars');
        updateSpectrumRenderStyle();
        window.Repaint();
        break;
    case 11501:
        properties.spectrum_mode.value = 'wave';
        window.SetProperty('FLUENT.SPECTRUM.MODE', 'wave');
        updateSpectrumRenderStyle();
        window.Repaint();
        break;
    case 11502:
        properties.spectrum_mode.value = 'wave_outline';
        window.SetProperty('FLUENT.SPECTRUM.MODE', 'wave_outline');
        updateSpectrumRenderStyle();
        window.Repaint();
        break;
    default:
        c.ExecuteByID(idx - 1);
        break;
    }
    return true;
}

function updateColors() {
    rating.color = properties.rate.value;
    if (isDefaultUI()) {
        g_theme_text = window.GetColourDUI(ColourTypeDUI.text);
        g_theme_highlight = window.GetColourDUI(ColourTypeDUI.highlight);
        g_theme_back = window.GetColourDUI(ColourTypeDUI.background);
    } else {
        g_theme_text = window.GetColourCUI(ColourTypeCUI.text);
        g_theme_highlight = window.GetColourCUI(ColourTypeCUI.selection_background);
        g_theme_back = window.GetColourCUI(ColourTypeCUI.background);
    }
    rebuild_lastfm_svg();
}

function rebuild_lastfm_svg() {
    const fill = window.IsDark ? '#ffffffaa' : '#000000dd';
    g_lastfm_svg = d2d.LoadSVG(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32px" height="32px">' +
        '<path fill="' + fill + '" d="' + LASTFM_SVG_PATH + '"/></svg>'
    );
    g_lastfm_svg_hover = d2d.LoadSVG(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32px" height="32px">' +
        '<path fill="rgb(255, 0, 0)" d="' + LASTFM_SVG_PATH + '"/></svg>'
    );
}

function vol2pos(v) {
    return (Math.pow(10, v / 50) - 0.01) / 0.99;
}

function pos2vol(pos) {
    return 50 * Math.log(0.99 * pos + 0.01) / Math.LN10;
}

/**
 * Updates the next track info text based on queue and playback order
 * @returns {void}
 */
function updateNextTrackInfo() {
    // the text is painted in exactly one place (on_paint), under
    // properties.nxt.enabled. When it is hidden there is nothing to resolve, so
    // bail before the queue read and, crucially, before the playlist branch
    // below materializes the ENTIRE playlist via plman.GetPlaylistItems() just
    // to read the one handle after the playing item.
    if (!properties.nxt.enabled) {
        nextTrackInfo = '';
        return;
    }
    // The next-track text is derived from the queue, so the badge count is stale too
    invalidateQueueCount();
    let nextTrack = null;
    const queueHandles = plman.GetPlaybackQueueHandles();

    if (queueHandles.Count > 0) {
        nextTrack = queueHandles[0];
    } else {
        const currentPlaylistIndex = plman.PlayingPlaylist;
        if (currentPlaylistIndex !== -1 && plman.PlaylistItemCount(currentPlaylistIndex) > 0) {
            const playingItemLocation = plman.GetPlayingItemLocation();
            if (playingItemLocation.IsValid) {
                const currentIndex = playingItemLocation.PlaylistItemIndex;
                const playlistLength = plman.PlaylistItemCount(currentPlaylistIndex);

                if (currentIndex < playlistLength - 1) {
                    const playlistItems = plman.GetPlaylistItems(currentPlaylistIndex);
                    if (playlistItems && playlistItems.Count > currentIndex + 1) {
                        nextTrack = playlistItems[currentIndex + 1];
                    }
                }
            }
        }
    }

    if (nextTrack) {
        // Custom title format: evaluate it against the next track and keep the fixed
        // "Next: " prefix. An empty or invalid format falls back to the default layout.
        const fmt = properties.next_title_format.value || DEFAULT_NEXT_TITLE_FORMAT;
        let line = '';
        try {
            line = getTF(fmt).EvalWithMetadb(nextTrack) || '';
        } catch (e) {
            line = '';
        }
        if (!line && fmt !== DEFAULT_NEXT_TITLE_FORMAT) {
            try {
                line = getTF(DEFAULT_NEXT_TITLE_FORMAT).EvalWithMetadb(nextTrack) || '';
            } catch (e) {
                line = '';
            }
        }
        nextTrackInfo = line ? `Next: ${line}` : '';
    } else {
        // The next-track row stays empty when playback has no next item.
        nextTrackInfo = "";
    }

    // Band-scoped repaint (7.9): the next-track text only occupies layoutZones.next.
    if (layoutZones.next) {
        window.RepaintRect(layoutZones.next.x, layoutZones.next.y, layoutZones.next.w, layoutZones.next.h);
    }
}

function on_playback_queue_changed() {
    // The event fires per queue mutation, so appending N tracks used to queue N timers,
    // each of which re-read the queue via plman.GetPlaylistItems(). Debounce onto one slot.
    if (g_queueChangedTimer) window.ClearTimeout(g_queueChangedTimer);
    g_queueChangedTimer = window.SetTimeout(function() {
        g_queueChangedTimer = null;
        updateNextTrackInfo();
    }, 50);
}

function queueSelectedTracksRandomizedAppend() {
    const activePlaylistIndex = plman.ActivePlaylist;
    const selectedHandles = plman.GetPlaylistSelectedItems(activePlaylistIndex);

    if (!selectedHandles || selectedHandles.Count === 0) {
        fb.ShowPopupMessage("No tracks selected. Please select one or more tracks in your playlist.");
        return;
    }

    let handlesArr = selectedHandles.Convert();

    for (let i = handlesArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = handlesArr[i];
        handlesArr[i] = handlesArr[j];
        handlesArr[j] = temp;
    }

    for (let i = 0; i < handlesArr.length; i++) {
        plman.AddItemToPlaybackQueue(handlesArr[i]);
    }
    invalidateQueueCount();
}

function queueSelectedTracksAppendToTop() {
    const activePlaylistIndex = plman.ActivePlaylist;
    const selectedHandles = plman.GetPlaylistSelectedItems(activePlaylistIndex);

    if (!selectedHandles || selectedHandles.Count === 0) {
        fb.ShowPopupMessage("No tracks selected. Please select one or more tracks in your playlist.");
        return;
    }

    const playlistItems = plman.GetPlaylistItems(activePlaylistIndex);
    const queue = plman.GetPlaybackQueueHandles();

    let newQueue = [];
    for (let i = 0; i < selectedHandles.Count; i++) {
        newQueue.push(selectedHandles[i]);
    }
    for (let i = 0; i < queue.Count; i++) {
        if (selectedHandles.Find(queue[i]) === -1) {
            newQueue.push(queue[i]);
        }
    }

    for (let i = queue.Count - 1; i >= 0; i--) {
        plman.RemoveItemFromPlaybackQueue(i);
    }

    for (let i = 0; i < newQueue.length; i++) {
        plman.AddItemToPlaybackQueue(newQueue[i]);
    }
    invalidateQueueCount();
}
function on_script_unload() {
    if (vol_fade_timer) window.ClearInterval(vol_fade_timer);
    if (vol_hide_timeout) window.ClearTimeout(vol_hide_timeout);
    if (artDebounceTimer) window.ClearTimeout(artDebounceTimer);
    if (blurDebounceTimer) window.ClearTimeout(blurDebounceTimer);
    stopAuthSessionPolling();
    if (PlaylistRepair.state.timer) window.ClearTimeout(PlaylistRepair.state.timer);
    if (LastFM.Scrobbler.state.cacheTimer) window.ClearTimeout(LastFM.Scrobbler.state.cacheTimer);
    if (g_queueCountTimer) window.ClearTimeout(g_queueCountTimer);
    if (g_queueChangedTimer) window.ClearTimeout(g_queueChangedTimer);
    // Release cached glyph bitmaps (8.7) - they are otherwise never disposed
    disposeChrImgCache();
    // Release the cached text measurements behind the info pills (13.9).
    g_pillMeasureCache.clear();
    // Release the cached stack-blurred text images (14.8).
    g_blurTextCache.clear();
    // Release the text-measurement scratch surface; its graphics has been held since load.
    try { _bmp.ReleaseGraphics(_gr); } catch (e) {}
    // Tear down the embedded waveform module (timers + image references)
    AirWaveform.unload();
    // Tear down the spectrum analyzer Worker
    cleanupSpectrum();
    // Clear image references. JSplitter exposes no image release API, so dropping the last
    // reference is what reclaims the surfaces.
    g_img = null;
    g_img_full_res = null;
    blur_img = null;
    blur_img_upscaled = null;
    blur_img_upscaled_key = '';
    blur_src_img = null;
    g_art_masked = null;
    g_art_masked_key = '';
    g_lastfm_svg = null;
    g_lastfm_svg_hover = null;
    art_accent = null;
    art_scheme = null;
    art_scheme_key = '';
    // Drop the Direct2D fill resources: the stroke styles outlive a theme change, but the
    // gradient brush carries the colors it was built from and must not survive one.
    g_stroke_flat = null;
    g_stroke_round = null;
    g_track_gradient_brush = null;
    g_track_gradient_key = '';
    // Drop the cached GDI fonts. There is no font release API, so nulling the last reference
    // is what reclaims them - otherwise a Configure-apply reload leaves a full set behind.
    for (const key in g_fontSettings) {
        if (Object.prototype.hasOwnProperty.call(g_fontSettings, key)) {
            g_fontSettings[key]._gdi = null;
        }
    }
    g_nextItalicFont = null;
    g_nextItalicKey = '';
    rating.font = null;
    try { loveToggleChannel.close(); } catch (e) {}
    try { tooltip.Deactivate(); } catch (e) {}
}

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initializes the spectrum analyzer: launches the Worker and syncs the band count.
 * The Worker is created after DrawMode is set to 1, and after layout zones are
 * computed so the initial band count is correct.
 */
function initSpectrum() {
    if (!properties.spectrum_enabled.enabled) {
        cleanupSpectrum();
        return;
    }
    updateSpectrumRenderStyle();
    // Brushes must exist the moment the analyzer is enabled. rebuildSpectrumBrushes() is
    // otherwise only reached from on_playback_new_track and the album-art callback - and the
    // latter only runs when the artwork actually CHANGES. Toggling the analyzer on while a
    // track is already playing fires neither, so the brushes stayed null and the strip drew
    // nothing until a reload or a track change happened to build them (12.9).
    rebuildSpectrumBrushes();
    if (typeof Worker !== 'undefined') {
        startSpectrumWorker();
        syncSpectrum();
    }
    // Seed a zeroed frame so the strip has valid geometry before the Worker posts its first
    // frame. The Worker parks without posting while playback is stopped and the display has
    // decayed, so without this the zone gate never opens and enabling while stopped appears
    // to do nothing (12.9).
    if (!g_spectrumFrame) {
        g_spectrumFrame = new Float32Array(g_spectrumBands * 2);
    }
    if (g_spectrumWorker) {
        postSpectrumState();
    }
}

updateColors();
// Re-assert this panel's fb.Window visibility request: the host drops it on every reload,
// so the stored main-menu / status-bar preference has to be pushed again here.
applyWindowChrome();
// Deferred to the startup block rather than raised at load: the dialog is owned by this
// panel's window, so window.ID must exist first - the same reason the FFmpeg prompt is
// wrapped in try/catch below.
if (!HAS_FLUENT_ICONS) {
    try {
        utils.MessageBox(
            'Segoe Fluent Icons is not installed, so the panel icons and the rating stars ' +
            'cannot be drawn.\n\nDownload it from Microsoft with the Help button below (or from ' +
            'https://aka.ms/SegoeFluentIcons), unzip the archive, then right-click ' +
            '"Segoe Fluent Icons.ttf" and choose Install.\n\nRestart foobar2000 afterwards - ' +
            'the running process cannot see a newly installed font.',
            'Fluent Control Panel', 0, 48, 0, 'https://aka.ms/SegoeFluentIcons', window.ID);
    } catch (e) {}
}
// One-time migration: old accent background / adaptive text flags -> background_mode
// const oldUseBg = window.GetProperty('FLUENT.ACCENT.USE_BG', undefined);
// if (oldUseBg !== undefined) {
//     window.SetProperty('FLUENT.BACKGROUND.MODE', oldUseBg ? 2 : 1);
//     window.SetProperty('FLUENT.ACCENT.USE_BG', undefined);
// }
window.SetProperty('FLUENT.ACCENT.USE_TEXT', undefined);
window.SetProperty('FLUENT.ACCENT.AUTO_ADAPTIVE', undefined);
window.SetProperty('FLUENT.ACCENT.ENABLE', undefined);
// The shuffle active color override is gone; the shuffle button always uses the album-art
// accent now, so drop the stale manual color and its enable flag.
window.SetProperty('FLUENT.SHUFFLE.SHOW_COLOR', undefined);
window.SetProperty('FLUENT.SHUFFLE.COLOR', undefined);
// The Simple/Advanced/Custom matching presets are replaced by the single custom
// pattern, which defaults to the old Simple fields, so the old selector is dropped.
window.SetProperty('FLUENT.REPAIR.MATCH_MODE', undefined);
// The Progress Bar follows Seekbar Color Mode now; its separate accent toggle is gone (15.8).
window.SetProperty('FLUENT.PROGRESSBAR.ACCENT', undefined);
// One-time migration: the "Bottom" track-info position is gone. Center Bottom keeps the
// block at the bottom where the user put it; its menu checkmark clamps a stale value too.
if ((properties.info_position_mode.value | 0) === 2) {
    properties.info_position_mode.value = 3;
}
// One-time migration (15.2): the spectrum growth value used to be stored as 'centre'.
if (properties.spectrum_growth.value === 'centre') {
    properties.spectrum_growth.value = 'center';
}
// One-time migration (15.3): a Fixed Color still holding the old hardcoded blue default is
// treated as "never customized", so it now follows the theme highlight instead.
if (properties.spectrum_fixed_color.value === SPECTRUM_FIXED_DEFAULT) {
    properties.spectrum_fixed_color.value = -1;
}
// Enforce auto-state from background_mode
properties.blur.enabled = properties.background_mode.value === 1;
panel.item_focus_change();
if (fb.IsPlaying) update_album_art(fb.GetNowPlaying());

updateNextTrackInfo();

LastFM.Scrobbler.init();
LastFM.updateConfig();
ListenBrainz.init();

// Initialize cached runtime globals
syncRuntimeGlobals();

// Embedded Air Waveform module: boot the FFmpeg waveform engine and sync it
// with the current panel state (centered band when enabled)
AirWaveform.init();
syncWaveform();

// Spectrum Analyzer: initialize Worker and band count
initSpectrum();

// Override buttons.move to track hover state for circle backgrounds
const _origButtonsMove = buttons.move;
let _hoveredButton = null;
let _prevHoveredButton = null;
// Cache traceable buttons to avoid iterating all properties on every mousemove.
// The cache is invalidated when buttons.update() is called.
let _traceableButtons = null;
function getTraceableButtons() {
    if (_traceableButtons) return _traceableButtons;
    const arr = [];
    for (let key in buttons.buttons) {
        const btn = buttons.buttons[key];
        if (btn && btn.trace) arr.push(btn);
    }
    _traceableButtons = arr;
    return arr;
}
// Wrap buttons.update to invalidate traceable buttons cache
const _origButtonsUpdate = buttons.update;
buttons.update = function() {
    _origButtonsUpdate();
    _traceableButtons = null;
};
buttons.move = function(x, y) {
    const prevHovered = _hoveredButton;
    const result = _origButtonsMove.call(this, x, y);
    // Find which button is hovered by checking cached traceable buttons
    let found = null;
    const traceable = getTraceableButtons();
    for (let i = 0; i < traceable.length; i++) {
        const btn = traceable[i];
        if (btn.trace(x, y)) {
            found = btn;
            break;
        }
    }
    _hoveredButton = found;
    // If hover target changed, repaint both old and new button areas to clear/draw circles
    if (prevHovered !== _hoveredButton) {
        const pad = _scale(2);
        if (prevHovered) {
            window.RepaintRect(prevHovered.x - pad, prevHovered.y - pad, prevHovered.w + pad * 2, prevHovered.h + pad * 2);
        }
        if (_hoveredButton) {
            window.RepaintRect(_hoveredButton.x - pad, _hoveredButton.y - pad, _hoveredButton.w + pad * 2, _hoveredButton.h + pad * 2);
        }
    }
    return result;
};

// Override buttons.leave to clear hover state
const _origButtonsLeave = buttons.leave;
buttons.leave = function() {
    _prevHoveredButton = _hoveredButton;
    _hoveredButton = null;
    _origButtonsLeave.call(this);
    // Repaint the area where the previous hover circle was to clear remnants
    if (_prevHoveredButton) {
        const pad = _scale(2);
        window.RepaintRect(_prevHoveredButton.x - pad, _prevHoveredButton.y - pad, _prevHoveredButton.w + pad * 2, _prevHoveredButton.h + pad * 2);
        _prevHoveredButton = null;
    }
};

// Override buttons.paint to add hover circle support (even smaller in 3.5)
const _origButtonsPaint = buttons.paint;
    buttons.paint = function(gr) {
    // Draw circle backgrounds behind hovered buttons if option is enabled
    if (properties.btn_hover_circle.enabled && _hoveredButton) {
        const eff = getEffectiveColorsCached();
        // The art scheme's focus role colours the ring. A ring that reads as the
        // surface behind it is no cue at all, so keep the text colour when the art focus is
        // too close to the surface on_paint resolved for this frame.
        const focus = getArtFocus();
        const ring = focus !== null && hasEnoughContrast(focus, g_seekbar_backdrop, SEEKBAR_TRACK_MIN_CONTRAST)
            ? focus
            : eff.useTextColor;
        const circleColor = withAlpha(ring, HOVER_CIRCLE_ALPHA);
        gr.SetSmoothingMode(2);
        // Smaller circle: 1px padding
        const pad = _scale(1);
        gr.FillEllipse(_hoveredButton.x - pad, _hoveredButton.y - pad, _hoveredButton.w + pad * 2, _hoveredButton.h + pad * 2, circleColor);
    }
    _origButtonsPaint.call(this, gr);
};

fb.OnVolumeChange = on_volume_change;
