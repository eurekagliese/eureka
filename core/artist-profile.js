'use strict';
window.DefineScript('Artist Profile', { author: 'eurekagliese', version: '32.3' });

/** 
 * Artist Profile for foobar2000 (Spider Monkey Panel / JSplitter)
 * Features:
 * - Artist images from Apple Music, Deezer, AudioDB, Fanart.tv, Last.fm, and local sources
 * - Biographies, genres, and similar artists metadata from Deezer, Wikipedia, and Last.fm
 * - Top tracks and albums with library awareness, playback actions, and shared top-track ★ badges for the 2ndPlaylist panel.
 * - Automatic gallery cycling with a configurable slideshow duration and set a default image or blacklist images
 * - Clickable filmstrip with flexible positioning and thumbnail styles
 * - Customizable fonts and layouts
 * - Artist Country flags from metadata
 * - Gallery with image-scaling modes
 * - Top tracks with library detection, play, add-to-queue, and YouTube search
 * - Top-track layouts: unified/merged, vertical stack, or horizontal split
 * - Top albums with Deezer or Last.fm artwork; click to find an album in your library
 * - Write genre tags to tracks 
 * - Click genres to create autoplaylists; click artists to switch profiles
 * - Create an artist sampler or a playlist of unique artists from a playlist or library
 * - Multi-artist support and persistent artist redirects
 * - Dark, light, and system themes with configurable alignment
 * - Local caching and background metadata parsing
 * 
 * Changelog:
 * 32.3
 * - Fix: Download Theme Assets no longer fails with an assets folder creation error.
 * 32.2
 * - Feature: Download Theme Assets is now available from the System menu, installing the kanji table and country flags without PowerShell.
 * - Fix: hidden biography auto-scroll, gallery slideshow and flag refreshes now pause and resume when the panel is shown again.
 * - Fix: font and confirmation dialogs now open attached to the panel.
 * 32.1
 * - Fix: the tooltip is dismissed when the panel unloads.
 * 32.0
 * - Change: theme assets installed from Artist Profile take effect immediately without reloading the panel.
 * 31.9
 * - Feature: the hover text on the artist name, genre tags, top albums and similar artists can use the album-art accent color, with a new toggle under UI.
 * 31.8
 * - Fix: the loading indicator stays on through retries and image downloads, and turns off when loading ends.
 * 31.7
 * - Change: the loading indicator now shows while the panel still fetches data for the current artist, in every mode.
 * 31.6
 * - Fix: returning to an artist no longer loses its cached metadata and images, and an interrupted fetch retries when you come back.
 * 31.5
 * - Fix: the panel now reacts to the visibility state passed by JSplitter.
 * - Fix: the component version check no longer accepts non-numeric version strings.
 * 31.4
 * - Fix: Open Artist Folder now selects the image for paths with spaces.
 * 31.3
 * - Simplified the image backup handling of Refresh Artist Data so old images are moved back in one step.
 * 31.2
 * - Made Refresh Artist Data put back the cached images of any source that does not deliver new images, so an unreachable source no longer leaves the artist with fewer or no images.
 * 31.1
 * - Fixed Refresh Artist Data doing nothing, made Update Artist Images refresh every source, and used TheAudioDB's MusicBrainz ID for fanart.tv when MusicBrainz has no match.
 * 31.0
 * - Removed the TheAudioDB API key option; the free public key is always used.
 * 30.9
 * - Made TheAudioDB use its free public key by default and fixed fanart.tv keys not working.
 * 30.8
 * - Added TheAudioDB and fanart.tv artist images, each with its own switch in the Image Sources menu.
 * 30.7
 * - Toggling a metadata source now only refreshes that metadata from the cache and keeps the images in place.
 * 30.6
 * - Added MusicBrainz artist metadata (country, founded, genres) and toggles for metadata and image sources.
 * 30.5
 * - Fixed the album-art blurred background staying empty on a new track until the track was played again.
 * 30.4
 * - The "Show Biography Sources" option now removes the source labels under the biography.
 * 30.3
 * - Fixed the source labels: the Wikipedia and theaudiodb.com biographies no longer show "Source: Last.fm".
 * 30.2
 * - Fixed the Wikipedia and theaudiodb.com biographies: Wikipedia now answers the panel's requests.
 * 30.1
 * - Fixed the Wikipedia biography again: the request URL was rejected and "Refresh Biography" could skip it.
 * - Added theaudiodb.com as a fourth biography source, with a menu entry for its API key.
 * 30.0
 * - Added a "Biography Sources" submenu (Deezer, Last.fm, Wikipedia) to switch each source on or off; an unchecked source is not fetched.
 * 29.9
 * - Fixed the Wikipedia biography, which never loaded; it is now fetched and shown under its ❖ WIKIPEDIA label.
 * 29.8
 * - Added "Refresh Biography" option in context menu (refreshes Deezer + Last.fm biography only).
 * - Fixed crash when right-clicking with "Full Panel (Cover)" option enabled.
 * - Added "Show Biography Sources" toggle to enable/disable source labels (❖ DEEZER, ❖ LAST.FM, ❖ WIKIPEDIA) below biography text.
 * - Fixed Wikipedia biography source not showing by adding support for bioWikipedia in rebuildCombinedBio().
 * 29.5
 * - Fixed CheckMenuRadioItem index out of bounds crash when Full Panel (Cover) mode is active; added Refresh Biography menu item above Refresh Artist Data; added Show Biography Sources toggle; fixed Wikipedia biography source display.
 * - Album art now shows immediately as the placeholder and remains in the gallery as the last image.
 * - Apple and Deezer images now load ahead of Last.fm pages and images.
 * - Added a Full Panel (Cover) image scaling mode that fills the whole panel.
 * 29.4
 * - Album art placeholders now ignore stale results after switching artists or tracks.
 * 29.3
 * - Network requests and image downloads now use the JSplitter 4.4.8 HTTP API, and pending requests are cancelled when the panel refreshes or unloads.
 * 29.2
 * - Artist details and pending updates now resume immediately when the panel becomes visible again; requires JSplitter 4.4.8 or later.
 * 29.1
 * - Middle-click the artist name to open the artist page on Last.fm.
 * 29.0
 * - Added Latest release line above Popular this week in Top Tracks, scraped from the Last.fm artist page (no API key needed).
 * 28.9
 * - Top Albums now loads without an API key, from the artist page with a Deezer fallback.
 * 28.8
 * - Biography and genre tags now come from the Last.fm artist page when no API key is set, and the missing-key banner and warnings are gone.
 * 28.7
 * - Feature (Image Scaling): removed the blurred album-art background behind Fit + Blurred Letterbox, so the letterboxed image blends directly into the panel background.
 * - Feature (Gallery): added a "Show Image Source Badge" option (on by default).
 * 28.6
 * - Feature (Image Scaling): added a dim overlay over the Fit + Blurred Letterbox blur background (toggle + opacity under UI > Visuals).
 * - Feature (Flag): the country flag now zooms slightly on hover.
 * 28.5
 * - Removed unused LASTFM_MAX_IMAGES_PER_ARTIST hard-cap constant and stale comment references.
 * 28.4
 * - Per-Artist Image Limit now controls Last.fm image count (hard cap of 5 removed); Update Artist Images (Last.fm only) bypasses per-download cap checks; fixed misleading skip log message.
 * 28.3
 * - Automatic Last.fm image scraping now skips when images already exist on disk
 * - New "Update Artist Images (Last.fm only)" menu option re-scrapes without purging cache.
 * 28.2
 * - Automatic Last.fm image scraping now skips artists whose last scrape found no usable images; Refresh Artist Data always re-scrapes.
 * 28.1
 * - Status toasts now surface Last.fm blocks and rate limits immediately on first refusal, and call out an invalid API key instead of a generic server error.
 * - Last.fm JSON API errors 4/10/26 (auth/key) are no longer retried; 11/16 (service/temporary) still back off.
 * - Last.fm debug logs now carry a "Last.fm: " prefix for easier console filtering.
 * 28.0
 * - Layout sizes now scale with host DPI via `_scale()` helper.
 * 27.9
 * - Fix: corrected overlay rendering, stopped slideshow timers on unload, refreshed Deezer data, limited image retries and fixed Top Tracks clicks.
 * 27.7
 * - Fix: Last.fm galleries now use artist photos from /+images, rank them by artist name and skip placeholders.
 * - Fix: reduced repeated Last.fm scraping and paused requests when bot-blocked.
 * - Feature: added an option to clear and reload the current artist’s cached images.
 * - Chore: removed unused Last.fm API image downloads.
 * 27.6
 * - Feature: Apple Music portraits are now prioritized in galleries, with accurate source badges.
 * - Fix: corrected image download folders and applied the download limit only to Last.fm images.
 * 27.5
 * - Feature (Gallery): added an option to scan the current track's folder (one folder deep) for image files and append them to the gallery/filmstrip after the downloaded art; the main image and blur source are unchanged.
 * 27.4
 * - Feature (Image Scaling): added an option to always use the current track's album art as the blurred background source instead of the artist gallery image.
 * 27.3
 * - Fix (Images): challenge retries now back off over several minutes with their own budget, the gallery is still fetched when the artist page exhausts its retries, and the new last.fm placeholder silhouette is skipped.
 * 27.2
 * - Fix (Images): last.fm bot-challenge pages are now detected and retried with backoff instead of silently yielding no images, last.fm requests are paced, and the gallery loads after the artist page.
 * 27.1
 * - Fix (Top Tracks): artists with no top tracks no longer add empty entries to the shared index, and stale empty entries are compacted on write.
 * - Fix: the required JSplitter version is now 4.2.0, matching the APIs this panel uses.
 * 27.0
 * - Chore: Removed the solid-brush cache; drawing now passes colors directly.
 * 26.9
 * - Fix (Deezer): Prevented artist info from being saved to the wrong artist after switching.
 * - Fix (Gallery): Fixed file-picker arguments to ensure correct dialog titles and filters.
 * - Fix (Layout): Fixed scroll range issues in minimalist mode for similar-artists.
 * - Fix (Version): Improved JSplitter compatibility check to correctly handle missing patch versions.
 * - Fix (Tagger): Batch-tag prompt now reports the accurate number of tagged tracks.
 * - Fix (Images): Prevented full cache scans when the artist name is empty.
 * - Change: Added error logging for gallery image loads to prevent crashes.
 * - Perf: Optimized brush reuse and gallery image rectangle computations.
 * - Chore: Removed dead state, redundant cache clears, and unreachable code.
 * 26.8
 * - Feature (Gallery): Slideshow now pauses during playback pause.
 * - Feature (Image Scaling): Added a 500px option to Preset Height.
 * 26.7
 * - Change (Flag): Simplified country detection by removing genre tags and scraped birthdays.
 * - Perf (Network): Optimized biography loading to remove the one-second delay.
 * 26.6
 * - Fix (Network): Paced Last.fm API calls and implemented exponential backoff for throttled responses.
 * - Fix (Network): Made HTTP retries per-request to prevent budget sharing between artists.
 * 26.5
 * - Fix: Blacklisting now targets the current image and immediately clears its cache/downloads.
 * - Change: Gallery now maintains position after an image is blacklisted.
 * - New: Added "Undo Last Blacklist" (Ctrl+Z) to restore removed images.
 * - New: Added "Preset Height" (300, 400, 600, 800px) and custom values to Image Scaling.
 * 26.4
 * - Change: an outdated JSplitter is now reported with a dialog, instead of an in-panel notice.
 * 26.3
 * - Chore: the JSplitter check is silent on load again, and stale internal notes were trimmed.
 * 26.2
 * - Unsupported-JSplitter notice now probes for a required API rather than a version number, and always paints.
 * 26.1
 * - Fix: failed requests no longer block the entire HTTP queue.
 * - Fix: Deezer biography replies can no longer be saved under the wrong artist.
 * - Fix: invalid or truncated JSON caches no longer break map loading.
 * - Fix: invalid concurrency settings can no longer stall the request queue; invalid image limits are ignored.
 * - Fix: the smooth-scroll timer now stops when scrolling ends, avoiding unnecessary repaints.
 * - Perf: biography highlighting now processes only visible lines; the artist-data cache also evicts old JSON data.
 * - Fix: Last.fm replies are matched to their task type, preventing artist switches from saving empty data.
 * 26.0
 * - Change (Startup): an outdated JSplitter is now reported in-panel with a link to the releases page, instead of a dialog.
 * 25.9
 * - Fix (Top Tracks): the parse Worker clamps its handle-list reads, and a failing Worker message no longer kills the message loop for all later parses.
 * 25.8
 * - Fix (Top Tracks): library matching moved to the parse Worker and the per-title fallback query deleted, so switching artist no longer freezes foobar2000 with whole-library scans.
 * - Chore (Top Tracks): the ★ index no longer announces changes over a BroadcastChannel; the consumer's file-stamp poll is the single delivery path.
 * 25.7
 * - Feature (Top Tracks): the shared ★ index also announces per-artist updates over a BroadcastChannel, so 2nd Playlist badges appear immediately instead of after up to 5 s.
 * - Fix (Top Albums): the library search is now scoped with the album's own artist, so a common album title no longer matches every artist in the library.
 * 25.6
 * - Feature (Top Albums): covers zoom slightly on hover and the album name turns accent-colored.
 * - Feature (Top Albums): single-clicking a cover or its name opens a library search for that album, like the artist name.
 * - Fix (Top Albums): the three album layouts now share one geometry resolver, so drawing, hover and click targets cannot drift apart.
 * 25.5
 * - UI (Menu): "Set Current Image as Default" is now offered only when right-clicking an image, like "Blacklist Image".
 * 25.4
 * - Fix (Write Genre/Country Tags): "Unsupported value" on multi-artist tracks; tag lookups now use the primary artist and only tracks that receive a value are sent.
 * 25.3
 * - Performance (New artists): the media library is enumerated once per session (invalidated on library changes) instead of on every artist change, and the per-title full-library fallback query is skipped for artists you do not own, removing the new-artist UI freeze and disk churn.
 * - Performance (New artists): identical artist/Deezer cache rewrites are skipped and Deezer reads are memoized, cutting redundant disk writes and reads during a scrape.
 * 25.2
 * - Performance (New artists): top-track matching now uses one library query and one batched title check per artist, preventing freezes when metadata is missing.
 * - Performance (Album art): image downloads no longer reload and rebuild the entire gallery. Reloads are combined, and existing thumbnails are reused.
 * - Performance (Biography): biographies are re-wrapped only when the text, font, or width changes.
 * - Performance (Network): increased concurrent HTTP requests from 4 to 6 and added the `LastFM.MaxConcurrentHttpRequests` setting.
 * 25.1
 * - Fix (Top Tracks): the YouTube search icon no longer requires the Segoe MDL2 Assets font.
 * - Performance (Startup): artist cache files are now parsed in the background instead of blocking the UI.
 * - Performance (Startup): stopped rewriting unchanged artist blacklist files during startup.
 * - Performance (Startup): country flags are resolved more efficiently.
 * - Performance (Startup): removed a duplicate gallery load that repeated folder scans and thumbnail decoding.
 * - Performance (Startup): avoided rewriting up-to-date artist data and repeated cache-directory checks.
 * - Performance (Startup): built the `%title%` format once and fixed artist cache entries so the memory limit works correctly.
 * - Fix (Cache): corrupt or incomplete artist caches now use the API instead of leaving the panel blank.
 * 25.0
 * - Fix (Top Tracks): the YouTube search icon now uses the Segoe MDL2 Assets font, so it renders instead of as a missing glyph.
 * - UI (Menu): "Set Current Image as Default" moved to the top level, directly above "Blacklist Image".
 * - Feature: added a JSplitter 4.2.1 minimum-version check; an outdated component shows a one-time notice, and the running version is listed under System.
 * 24.9
 * - Fix (Images): blacklisting or deleting an image now actually re-triggers a scrape, so the gallery is refilled.
 * - Fix (Filmstrip): a corrupt cached image is now detected and re-downloaded (the retry was unreachable).
 * - Fix (Filmstrip): thumbnails are cached downscaled to the drawn size instead of at full resolution.
 * - Fix (Slideshow): the gallery auto-cycle now starts on load instead of waiting for a menu toggle.
 * - Fix (Biography): the previous artist's text no longer bleeds into a new artist with no cache or API key.
 * - Fix (Biography): text selection offsets now survive paragraph breaks, so Ctrl+C copies the highlighted span.
 * - Fix (Layout): Compact UI Spacing now applies at load instead of only after a Layout Style toggle.
 * - Fix (Flag): the deferred biography flag lookup no longer caches a country for the previously shown artist.
 * - Fix (Scroll): the Top Albums scroll range matches the drawn height when names sit beside narrow artwork.
 * - Fix (Resize): on_size now tolerates a call without arguments.
 * - Fix (Resilience): pending parse requests are released when the Worker errors or a message cannot be cloned.
 * - Fix (Cache): the shared ★ index is flushed on unload so an update is never lost to the 400 ms debounce.
 * - Fix (Cache): write failures are now reported (utils.WriteTextFile returns false rather than throwing).
 * - Performance: Top Tracks/Top Albums geometry is resolved once per frame; artist identity is memoized.
 * - Performance: the per-artist image count is snapshotted instead of re-globbed for every candidate image.
 * - Performance: solid-color brushes are cached instead of being rebuilt on every shape call.
 * - Chore: removed the unreachable Global Image Limit, Image Height Limit %, Use Album Art as Primary,
 *   Similar Artists, Auto-cycle and Auto-scroll Loop menu handlers; their saved settings still apply on load.
 * - Chore: removed the duplicate main-thread HTML parsing fallback; all scraping runs in the parse Worker.
 * 24.8
 * - Fix (Blacklist): "Blacklist Image" is now offered only when the artist image itself is right-clicked, and moved to the top of the context menu.
 * - Change (Blacklist): the action now always targets the first image in the gallery sequence.
 * - Feature (Genre tags): tags are normalized to consistent casing ("metal" -> "Metal"); deliberately cased Last.fm tags such as "UK Garage" are preserved.
 * 24.7
 * - UI (Menu): moved artist redirect and clear-redirect actions into the Metadata submenu.
 * - Removed: deleted the Artist History submenu and its related state and menu IDs.
 * - UI (Menu): redesigned the Fonts submenu so each item shows its font and added Reset Fonts to Default. Reset now updates all fonts in one layout pass.
 * 24.6
 * - Fix (Top Tracks): Deezer tracks are now matched against the media library and show Play / Add-to-Queue buttons when available.
 * - Change: centralized and debounced library matching to avoid repeated work during data updates.
 * 24.5
 * - Feature (Top Albums): side-by-side album layouts now use a responsive grid of up to 3 covers per row.
 * - Fix (Layout): removed the divider and extra spacing from side-by-side album layouts.
 * - Change (Artist name): single-clicking the artist name now opens the foobar2000 library search.
 * - Removed: double-click Last.fm links and middle-click artist playlists from the artist name.
 * 24.4
 * - Feature (Top Albums): added Below, Left of Top Tracks and Right of Top Tracks positions.
 * - Feature (Top Tracks): library matching now supports trailing album, live or remaster qualifiers while avoiding partial matches.
 * - Feature (Biography): biography source labels now appear below the text they describe.
 * - Fix (Layout): unified Top Tracks / Top Albums sizing and hit testing to keep scrolling and interaction aligned.
 * - Fix (Layout): Top Albums now displays independently of Top Tracks.
 * - Fix (Interaction): cleared biography selections when the biography is rebuilt.
 * 24.3
 * - Fix: various minor bug fixes.
 * - Fix (Filmstrip): circular thumbnail caches now use the source image, preventing incorrect image reuse.
 * - Fix (Layout): moved repaint responsibility out of updateBlurredImage().
 * - Performance: cached fonts, bitmap brushes and measurement surfaces to reduce repeated work.
 * - Performance: changed biography character hit testing from linear scanning to binary search.
 * - Chore: replaced direct ActiveXObject usage with utility APIs.
 * - Chore: included Flags.js and Helpers.js before the first statement.
 * - Chore: merged the duplicate 23.9 changelog entries.
 * 24.2
 * - Performance (Startup): load the shared Top Tracks index only when needed.
 * 24.1
 * - UI (Auto-Scrape): keep the panel blank during scraping, show full-task progress and add a Stop button.
 * 24.0
 * - Performance: moved HTML parsing and metadata extraction to a Worker when available, reducing UI stalls during auto-scraping.
 * 23.9
 * - Fix (Persistence): restored the complete shared Top Tracks index across restarts and republished cached artists.
 * - Removed: removed cross-panel NotifyOthers messaging; updates now use the Playback Statistics database path.
 * 23.8
 * - Feature (Image Scaling): added Fit + Blurred Letterbox mode with a blurred version of the image behind the letterboxed image.
 * 23.7
 * - Feature (Gallery): added options to set or clear the current image as the artist’s default image.
 * 23.6
 * - Fix (Layout): prevented the artist name from shifting when the bottom filmstrip is enabled but has no images.
 * - Feature (UX): added empty states and loading messages for Top Tracks and Biography, including API-key guidance and a dismissible reminder.
 * 23.5
 * - Fix (Interaction): corrected the multi-artist chevron hit area when the filmstrip is at the top or bottom.
 * 23.4
 * - Fix (Interaction): corrected country-flag clicking, hovering and middle-clicking when the filmstrip is at the top or bottom.
 * - UI: moved Visual Effects options directly into the UI menu and removed the duplicate top-level blurred-background option.
 * 23.3
 * - Fix (Top Tracks): removed the inline Deezer source marker from the Unified/Merged layout.
 * 23.2
 * - Feature (UI): changed the default Header Text Alignment from Follow Text Alignment to Center; existing settings are preserved.
 * 23.1
 * - Fix (Interaction): removed the ineffective double-click flag handler; double-clicking is now ignored.
 * - Feature (Flag): the flag area remains clickable even when no flag is displayed, allowing manual country entry.
 * - Fix (Layout): removed duplicate image-height calculations.
 * - Fix (Top Albums): cache reloads now retain up to 5 albums.
 * - Chore: removed unused code and corrected the gallery-limit fallback from 4 to 10.
 * 23.0
 * - Feature (Content limits): increased the maximum Top Albums limit from 3 to 5; default remains 3.
 * - Feature (UI): changed the default Text Alignment from Center to Left; existing settings are preserved.
 * - Feature (Top Tracks): track text is always left-aligned.
 * - Fix (Interaction): double-clicking the country flag opens the country-code override, like a single click.
 * - Fix (Filmstrip): corrected thumbnail scrolling when wrapping between the first and last gallery images.
 * 22.1
 * - Fix (Filmstrip): side filmstrips are now limited to the gallery image height.
 * - Feature (UI): added Header Text Alignment for the flag, artist name, genres and artist metadata.
 * - Feature (Top Albums): added an option to center album-art columns.
 * - Feature (Content limits): added Top Tracks Limit (1–20) and Top Albums Limit (1–3).
 * - UI: moved Metadata Display from the UI menu to the top-level context menu.
 * 22.0
 * - Feature (Top Tracks): added Unified/Merged, Vertical Stack and Horizontal Split layouts.
 * - Feature (Gallery): added slideshow controls and duration settings.
 * - Feature (UI): added Left, Center and Right Text Alignment options.
 * - Fix (Filmstrip): side thumbnails are now limited to the main image height.
 * - Fix (Top Tracks): library matching is now case-insensitive, with title-scan fallback.
 * - Fix (Layout): top-aligned the artist name within its row.
 * - UI: reorganized Fixed Image Height, Image Scaling and Layout Style menu options.
 * 21.0
 * - UI: removed the on-panel Refresh Artist Data button. Refresh remains available in the context menu.
 * 20.9
 * - Feature (Top Albums): display up to 3 top albums.
 * - Feature (Top Albums): added a Show Top Albums toggle that also disables API requests when off.
 * - Feature (Top Albums): added an option to place album names beside the artwork.
 * - Fix (Top Albums): corrected album artist data displayed as “[object Object]”.
 * - Fix (Top Albums): cached album lists with fewer than 3 entries are now backfilled.
 * 20.8
 * - Feature (Last.fm): added a Top Album section below Top Tracks, including cached album art and a loading placeholder.
 * 20.7
 * - Fix (Filmstrip): partially visible side thumbnails are now drawn and clipped correctly while scrolling.
 * - Feature (Last.fm): increased the Top Tracks limit from 5 to 10.
 * - UI: Refresh Artist Data and Image Scaling buttons now remain side-by-side.
 * - Chore: removed the Purge Entire Local Cache menu option.
 * - Fix (Navigation): double-clicking gallery arrows no longer opens the picture viewer.
 * - Chore (Deezer): stopped storing birthday, age, founded and years-active data.
 * 20.6
 * - Feature (Filmstrip): hovered thumbnails now zoom slightly around their centers without changing hit areas.
 * - Fix (Layout): prevented the Refresh Artist Data button from overlapping Image Scaling.
 * 20.5
 * - Fix: synchronized top-track normalization for special-character titles with 2nd Playlist.
 * 20.4
 * - Performance: debounced Top Tracks index writes and notifications to prevent UI slowdowns during scrape bursts.
 * 20.3
 * - Fix (Filmstrip): aligned the artist name and country flag when the filmstrip is at the bottom.
 * - Feature: added a shared aggregated Top Tracks index for use by 2nd Playlist.
 * - Chore: added shared artist and track-name normalizers for consistent matching.
 * 20.1
 * - Fix (Image limit): Last.fm gallery loading now respects the configured image limit.
 * - Fix (Filmstrip): thumbnail size and strip thickness now respect the configured Thumb Size.
 * - Fix (Artist link): aligned the artist link hit area, cursor and highlight with the displayed name.
 * - Feature (Filmstrip): added Thumbnail Fill (Crop to Fill).
 * - Fix (Refresh Artist Data): fully clears cached Deezer and Last.fm data, images and downloads.
 * - Fix (Deezer download): corrected image registration, deduplication and retry handling.
 * - Performance: circular thumbnails now crop correctly without unnecessary image resizing.
 * 20.0
 * - Fix (Image fetching): enforced the per-artist image limit across all download and scrape paths.
 * - Fix (Recursion): removed the filmstrip sizing recursion that caused “too much recursion” errors.
 * - Feature (Filmstrip): added Fill Full Width (Top/Bottom), enabled by default.
 * - Fix (Circular filmstrip): replaced square borders with circular thumbnail and focus rings.
 * 19.9
 * - Fix (Filmstrip sizing): configured Thumb Size is now enforced as the maximum thumbnail size.
 * - Fix (Default image count): increased the default Last.fm gallery limit from 5 to 10.
 * 19.8
 * - Fix (Scrape cap): limited Last.fm scraping to 10 images per artist and stopped requesting extra pages after reaching the limit.
 * - Feature (Filmstrip): thumbnails now scale to fill the available filmstrip band.
 * - Fix (Circular masks): improved circular thumbnail rendering at all sizes.
 * - Fix (Hit detection): clicking filmstrip thumbnails now navigates the gallery instead of opening the picture viewer.
 * 19.7
 * - Fix: replaced the deprecated Last.fm image API with gallery-page scraping to retrieve multiple artist images.
 * - Fix: normalized Last.fm image URLs so duplicate size variants are avoided.
 * - Chore: removed obsolete gallery API and image-variant fallback code.
 * 19.6
 * - Fix: corrected cached-image detection so existing images no longer trigger unnecessary re-scraping.
 * 19.5
 * - Fix: Refresh Artist Data now fetches the configured minimum number of images.
 * - Feature: increasing the image limit now automatically starts a new image fetch.
 * - Feature (Filmstrip): added circular thumbnails and configurable Overlay positioning.
 * - Feature (Menu): reorganized Filmstrip, image-limit and metadata settings; Fonts now shows the active font.
 * - Feature: added a movable, auto-hiding Refresh Artist Data button beside Image Scaling.
 * 19.4
 * - Feature: Added a gallery Filmstrip / thumbnail preview. Shows clickable thumbnails of every gallery image, synced to the active image.
 * - Feature: Filmstrip positioning via Gallery > Filmstrip: Off, Top, Bottom, Left, Right, and Overlay (on top of the active image).
 * - Feature: Configurable thumbnail size (Gallery > Filmstrip > Thumb Size, 32-160px). The strip auto-scrolls when it overflows (mouse wheel over the strip).
 * - Improvement: Clicking a filmstrip thumbnail navigates the gallery with the existing cross-fade; active/hovered thumbnails are highlighted; a small D/L badge marks mixed Deezer/Last.fm sources.
 * 19.3
 * - Feature: The Deezer gallery corner badge and the Image Scaling button now auto-hide. They fade in on panel hover and fade out after ~1.5s idle (or on mouse leave). Toggle via Gallery > Auto-hide Gallery Controls.
 * - Improvement: Gallery nav arrows/counter now share the same auto-hide fade as the other gallery controls (consistent reveal/fade).
 * - Improvement: Ignored "blind" clicks on the Image Scaling button while it is still fading out (alpha below threshold).
 * - Improvement: The Deezer corner badge is now only shown when the gallery mixes sources (a Last.fm image is also present), avoiding a redundant label.
 * - Refactor: Collapsed the four duplicated image-scaling draw branches into a single drawGalleryImage() dispatcher.
 * 19.2
 * - Fix: Replaced the red Biography source badge with small, dimmed "Source: Deezer / Last.fm" text.
 * 19.1
 * - Feature: Display Deezer and Last.fm data simultaneously (removed the Data Source selection menu).
 * - Feature: Gallery now always shows images from both Deezer and Last.fm.
 * - Feature: Biography shows Deezer bio first (clearly badged) followed immediately by the Last.fm bio.
 * 19.0
 * - Chore: Removed Wikipedia as a data source (option, supplementary fallback, and module).
 * - Feature: Added a "Deezer" corner badge on images sourced from Deezer in the gallery.
 * - Fix: Corrected Data Source menu item IDs so the selected source matches the active source.
 * 18.9
 * - Fix: Removed dead/duplicated System theme branch in updateColors() (copy-paste dead code).
 * - Fix: Fetch-timeout retry now triggers for Deezer "Fetching…" states, not only Last.fm.
 * - Fix: Image-scrape placeholder check now reuses the PLACEHOLDER_HASHES constant instead of an inline duplicate.
 * - Fix: decodeHtml() now handles &apos; and common accented named entities (e.g. &eacute;).
 * - Chore: Routed all unconditional console.log calls through the debugMode-gated debugLog() helper.
 * 18.8
 * - Feature: Image Scaling button now uses a Segoe UI Symbol picture icon instead of a hand-drawn glyph.
 * - Feature: The scaling-mode toast now uses a rounded pill background.
 * 18.7
 * - Feature: Image Scaling button now cycles the scaling mode on click (instead of opening the menu).
 * - Feature: Image Scaling button is now circular with a clearer picture icon.
 * - Feature: Image Scaling button position is configurable (Top Left / Top Right / Bottom Left / Bottom Right) via Gallery menu.
 * - Feature: A transient toast now shows the active Image Scaling mode after a change (button or menu).
 * 18.6
 * - Feature: Data Source (Last.fm / Deezer.com / Wikipedia) is now a radio menu inside the Gallery menu.
 * - Feature: Added optional bottom-right button that opens the Image Scaling menu (toggleable via Gallery > Show Image Scaling Button).
 * - Feature: Fonts menu now shows the currently used Artist Name font at the top.
 * 18.5
 * - Feature: Wikipedia infobox parsing now extracts genres, origin, and years active from full article HTML.
 * - Fix: Fixed JSON cache serialization bug where GDI Image objects couldn't be serialized.
 * - Fix: Fixed HTML entity decoding bug in Wikipedia infobox parser (ampersands, quotes, etc.).
 * 18.0
 * - Feature: Wikipedia is now a separate data source (like Deezer/Last.fm) with priority fallback.
 * - Feature: Wikipedia biography and image are used as primary when selected, with automatic fallback to Last.fm/Deezer.
 * - Feature: Image gallery includes Wikipedia image with priority-based assembly (up to 5 images: 1 Wiki + 1 Deezer + 3 Last.fm).
 * - Feature: Data source toggle now includes Wikipedia as a third option alongside Last.fm and Deezer.
 * 17.0
 * - Feature: Added Wikipedia as supplementary data source for biography and image, with toggle in context menu.
 * - Feature: Wikipedia fills gaps where Last.fm/Deezer bio or image is missing, falling back to primary data source.
 * - Feature: Separate Wikipedia data/image cache directories with persistent caching.
 * 16.0
 * - Feature: Added Deezer.com web scraping integration for artist image, biography, top track, and similar artists.
 * - Feature: Robust name matching with case-insensitive and variation handling for Deezer artist lookup.
 * - Feature: Data source toggle (Last.fm / Deezer) with visual indicator badge.
 * - Feature: Persistent Deezer artist ID cache and separate Deezer data/image cache directories.
 * - Feature: Deezer API rate limiting with automatic fallback to Last.fm data on failure.
 */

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

window.DrawMode = 1;
window.DlgCode = DLGC_WANTALLKEYS;

let debugMode = window.GetProperty('Debug: Mode', false);
let showBioSources = window.GetProperty('LastFM.ShowBioSources', true);
// Per-source metadata switches, set in the context menu under "Metadata Sources". A source that
// is switched off is never requested, and any text or metadata it left in memory is not shown.
let bioSourceDeezer = window.GetProperty('LastFM.BioSource.Deezer', true);
let bioSourceLastfm = window.GetProperty('LastFM.BioSource.Lastfm', true);
let bioSourceWikipedia = window.GetProperty('LastFM.BioSource.Wikipedia', true);
let bioSourceAudioDb = window.GetProperty('LastFM.BioSource.AudioDb', true);
let musicBrainzSource = window.GetProperty('LastFM.BioSource.MusicBrainz', true);
// Per-source image switches, set in the context menu under "Image Sources".
let deezerImageEnabled = window.GetProperty('LastFM.ImageSource.Deezer', true);
let lastfmImageEnabled = window.GetProperty('LastFM.ImageSource.Lastfm', true);
let audioDbImageEnabled = window.GetProperty('LastFM.ImageSource.AudioDb', true);
// fanart.tv requires a free personal API key, so its image source starts switched off until one is set.
let fanartImageEnabled = window.GetProperty('LastFM.ImageSource.Fanart', false);
// theaudiodb.com uses the free public test key "123", which needs no sign-up.
const AUDIODB_API_KEY = '123';
let fanartTvApiKey = window.GetProperty('LastFM.FanartTvApiKey', '');

const countryToCode = {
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

// Lookup table derived from countryToCode, built once at load.
//
// _resolveFlagCode() used to walk countryToCode
// directly, calling .toLowerCase() on every key and allocating fresh Object.keys()/Object.values()
// arrays on every call. updateFlag() runs up to ~20 checkAndLoad() calls and is itself invoked two
// to three times per artist change (once before the cache is applied, once in the deferred block,
// once from the Worker scrape handler), so that was thousands of string allocations per artist.
// The map makes the lookup O(1) with zero allocation. Behavior is identical.
const COUNTRY_NAME_MAP = new Map();
for (const key in countryToCode) COUNTRY_NAME_MAP.set(key.toLowerCase(), countryToCode[key]);

// Pre-compiled regex for country detection in biography to improve performance
// This regex is used to find country names within the artist's biography text.
const countryNames = Object.keys(countryToCode).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const countryRegex = new RegExp('\\b(' + countryNames.join('|') + ')\\b', 'i');
// Stock "no artist image" art the Last.fm image service hands out. Each one is served under its own
// hash (the generic star 2a96cbd8…, the vinyl record c6f59c1e…, the musical note 4128a6eb…), so a
// naive download stores a placeholder as if it were a real photo. Keep this list authoritative: it is
// consulted when downloading, when counting the per-artist budget, and when the gallery is assembled.
const PLACEHOLDER_HASHES = ['2a96cbd8b46e442fc41c2b86b821562f', '818148c79c454e999f36f69527f4d041', '5c2199f7d02b4d7f9554a6c4c925d7b5', 'c6f59c1e5e7240a4c0d427abd71f3dbb', '4128a6eb29f94943c9d206c08e625904'];

const BIO_HEADER_PREFIX = '❖ ';
const BIO_HEADER_DEEZER = '❖ DEEZER';
const BIO_HEADER_LASTFM = '❖ LAST.FM';
const BIO_HEADER_WIKIPEDIA = '❖ WIKIPEDIA';
const BIO_HEADER_AUDIODB = '❖ THEAUDIODB';
// The only place that turns a source marker into the name shown as "Source: ...". Add a new
// biography source here and its label works on screen without any other change.
const BIO_SOURCE_LABELS = [
    [BIO_HEADER_DEEZER, 'Deezer'],
    [BIO_HEADER_LASTFM, 'Last.fm'],
    [BIO_HEADER_WIKIPEDIA, 'Wikipedia'],
    [BIO_HEADER_AUDIODB, 'TheAudioDB']
];
const DROPDOWN_ICON_WIDTH = _scale(19);
const DROPDOWN_ICON_HEIGHT = _scale(19);

// --- Worker-based HTML parsing (pure-string regex offload) ---
const WORKER_SOURCE = String.raw`
'use strict';

// Stock "no artist image" art the Last.fm image service hands out, served under its own hash. The
// Worker drops these from gallery candidates; keep this list in step with the panel-side one.
const PLACEHOLDER_HASHES = ['2a96cbd8b46e442fc41c2b86b821562f', '818148c79c454e999f36f69527f4d041', '5c2199f7d02b4d7f9554a6c4c925d7b5', 'c6f59c1e5e7240a4c0d427abd71f3dbb', '4128a6eb29f94943c9d206c08e625904'];

// --- Top Tracks library matching (25.8) ---
// This Worker owns the media-library snapshot and the per-artist title index used to resolve the
// Play / Queue buttons on Top Tracks rows. It used to run on the panel thread, where a single
// artist switch issued up to 16 whole-library fb.GetQueryItems() scans and froze foobar2000.
// The relevant calls are all @worker-only (docs/js/foo_uie_jsplitter.js:1052-1054 for GetQueryItems,
// :6045 for EvalWithMetadbs) and are absent from the main-thread bridge enumeration in
// docs/js/worker.js:450-507, so they genuinely execute here rather than on the main thread.
//
// fb.GetLibraryItems() IS @mainthread, so its once-per-session enumeration still blocks the main
// thread — there is no alternative API. It is amortised because the panel invalidates it only
// when the library actually changes (see invalidateLibrarySnapshot()).
const TF_TITLE = fb.TitleFormat('%title%');
let libSnapshot = null;

/**
 * Loose title key used by the second matching tier: whitespace-collapsed, curly quotes folded to
 * ASCII, and trailing qualifiers ("Song (Live at Leeds)", "Song - 2011 Remaster") removed.
 * Reduces in a loop so stacked qualifiers collapse fully, and never to empty — a title that is
 * ONLY a qualifier, e.g. "(Anniversary)", is left as-is rather than matching everything.
 * Deliberately does NOT do substring or prefix matching: "Love" must never match
 * "Love Is a Losing Game", because a false positive makes the Play / Queue buttons act on a
 * different file.
 * @param {?string} s Raw title
 * @returns {string} Normalized comparison key
 */
function looseTitle(s) {
    const raw = (s || '').trim().toLowerCase();
    if (!raw) return '';
    // Curly quotes are the one variance foobar2000's IS comparison tolerated that the old
    // normalizeTitleForMatch() did not cover, and they were the entire reason the per-title
    // full-library fallback query existed.
    let t = raw.replace(/[\u2018\u2019\u02bc\u00b4]/g, "'").replace(/[\u201c\u201d]/g, '"');
    t = t.replace(/\s+/g, ' ');
    let prev;
    do {
        prev = t;
        t = t.replace(/\s*(?:\([^()]*\)|\[[^[\]]*\])\s*$/, '')
             .replace(/\s+-\s+[^-]*$/, '')
             .replace(/[\s\-–—:]+$/, '');
    } while (t && t !== prev);
    return t || raw;
}

/**
 * Resolves Top Tracks titles against the media library for one artist and returns a
 * handle-or-null array index-parallel with the titles array.
 *
 * ONE whole-library query per artist, not one per row: the old per-title
 * 'artist IS "X" AND title IS "Y"' fallback query was provably redundant — its result set is a
 * strict subset of the 'artist IS "X"' handle list, which is exactly what gets loaded here — and
 * it ran on the panel thread once per unmatched row, which is what froze the UI on every artist
 * switch.
 * @param {?string} artistName Artist whose library tracks should be indexed
 * @param {Array<string>} titles Top-track titles to resolve, in caller order
 * @returns {Array} Matching handle or null, per input title
 */
function matchLibraryTitles(artistName, titles) {
    const out = new Array(titles.length).fill(null);
    if (!artistName || !titles.length) return out;
    if (!libSnapshot) libSnapshot = fb.GetLibraryItems();
    if (!libSnapshot || libSnapshot.Count === 0) return out;
    let handles;
    try {
        handles = fb.GetQueryItems(libSnapshot, 'artist IS "' + artistName.replace(/"/g, '') + '"');
    } catch (e) {
        // The artist name is spliced in with only double quotes stripped, so an unescaped one can
        // still make the query unparseable. Degrade to "nothing matched".
        return out;
    }
    if (!handles || handles.Count === 0) return out;
    const rawTitles = TF_TITLE.EvalWithMetadbs(handles) || [];
    const exact = new Map();
    const loose = new Map();
    // EvalWithMetadbs is documented as order-preserving and returns one string per handle, so
    // rawTitles.length === handles.Count in practice. Clamp anyway: handles is a host
    // FbMetadbHandleList, and an out-of-range read of one THROWS rather than returning undefined.
    const count = Math.min(rawTitles.length, handles.Count);
    for (let i = 0; i < count; i++) {
        const candidate = rawTitles[i].trim();
        const key = candidate.toLowerCase();
        // First hit in library order wins within each tier, preserving the previous behavior.
        if (!exact.has(key)) exact.set(key, handles[i]);
        const looseKey = looseTitle(candidate);
        if (looseKey && !loose.has(looseKey)) loose.set(looseKey, handles[i]);
    }
    for (let i = 0; i < titles.length; i++) {
        const title = titles[i];
        if (!title) continue;
        // An exact match always wins over a loose one across the whole candidate set, so a library
        // holding both "FANTASIA" and "FANTASIA (Remastered)" resolves to the exact one.
        out[i] = exact.get(title.toLowerCase()) || loose.get(looseTitle(title)) || null;
    }
    return out;
}

function decodeHtml(text) {
    if (!text) return '';
    const namedEntities = {
        '&apos;': "'", '&eacute;': 'é', '&Eacute;': 'É', '&agrave;': 'à', '&Agrave;': 'À',
        '&acirc;': 'â', '&Acirc;': 'Â', '&ccedil;': 'ç', '&Ccedil;': 'Ç', '&egrave;': 'è',
        '&Egrave;': 'È', '&ecirc;': 'ê', '&Ecirc;': 'Ê', '&igrave;': 'ì', '&Igrave;': 'Ì',
        '&icirc;': 'î', '&Icirc;': 'Î', '&ograve;': 'ò', '&Ograve;': 'Ò', '&ocirc;': 'ô',
        '&Ocirc;': 'Ô', '&ugrave;': 'ù', '&Ugrave;': 'Ù', '&ucirc;': 'û', '&Ucirc;': 'Û',
        '&uuml;': 'ü', '&Uuml;': 'Ü', '&ouml;': 'ö', '&Ouml;': 'Ö', '&aacute;': 'á',
        '&Aacute;': 'Á', '&iacute;': 'í', '&Iacute;': 'Í', '&oacute;': 'ó', '&Oacute;': 'Ó',
        '&uacute;': 'ú', '&Uacute;': 'Ú', '&ntilde;': 'ñ', '&Ntilde;': 'Ñ', '&szlig;': 'ß'
    };
    let out = text;
    for (const e in namedEntities) out = out.split(e).join(namedEntities[e]);
    // Last.fm's own HTML mixes decimal entities with hex ones (apostrophes in biographies come
    // back as &#x27;), so both forms have to be decoded or the biography renders them verbatim.
    return out.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<')
               .replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&apos;/g, "'")
               .replace(/&#(\d+);/g, (m, d) => String.fromCharCode(d))
               .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCharCode(parseInt(h, 16)))
               .replace(/&nbsp;/g, ' ');
}

/**
 * Extracts the artist-photo candidates from a Last.fm /+images page, in document order, together with
 * each upload's alt text. alt is the only relevance signal the page exposes — the grid is made of
 * user uploads, so it mixes real portraits with photographer credits, memes and other artists — and
 * the panel ranks on it (see rankLastfmGalleryItems). Placeholder art is dropped here.
 * @param {string} html Raw /+images page HTML
 * @returns {Array<{hash: string, alt: string}>} Candidates, document order preserved
 */
function extractLastfmGalleryItems(html) {
    const items = [];
    if (!html) return items;
    const imgRe = /<img[^>]*>/gi;
    let m;
    while ((m = imgRe.exec(html))) {
        const tag = m[0];
        const src = (tag.match(/src="([^"]*)"/i) || [])[1];
        if (!src || src.indexOf('/i/u/') === -1) continue;
        const hash = (src.match(/\/([a-f0-9]{32})(?:\.[a-z0-9]+)?(?:$|\?)/i) || [])[1];
        if (!hash || PLACEHOLDER_HASHES.indexOf(hash) !== -1) continue;
        let alt = decodeHtml((tag.match(/alt="([^"]*)"/i) || [])[1] || '').replace(/\s+/g, ' ').trim();
        // Last.fm renders alt="None" for an upload with no description (a Python None leaking into the
        // template). Normalize it to empty so the ranker can tell "no alt" apart from a real credit.
        if (alt.toLowerCase() === 'none') alt = '';
        items.push({ hash: hash, alt: alt });
    }
    return items;
}

/**
 * Extracts the biography teaser from a Last.fm artist page. The page ships the same wiki text
 * three times — a 4-line variant for xs, a 6-line one for sm/md and another 6-line one for lg —
 * each truncated server-side and followed by a "read more" link. The longest of the three is the
 * most the page can give without also requesting /+wiki.
 * @param {string} html Raw artist page HTML
 * @returns {?string} Cleaned biography text, or null when the artist has no wiki
 */
function extractLastfmWikiBio(html) {
    if (!html) return null;
    // Bounded: the wiki column sits in the header, so nothing further down the page matters.
    const head = html.substring(0, 200000);
    let best = '';
    let bestTruncated = false;
    let idx = 0;
    while ((idx = head.indexOf('wiki-block-inner-2', idx)) !== -1) {
        const open = head.indexOf('>', idx);
        if (open === -1) break;
        const close = head.indexOf('</div>', open);
        if (close === -1) break;
        // The opening tag carries the wiki-truncate-N-lines class, which says the text really was
        // cut server-side (as opposed to a short wiki that happens to end mid-word).
        const truncated = head.substring(idx, open).indexOf('wiki-truncate') !== -1;
        const text = decodeHtml(head.substring(open + 1, close).replace(/<[^>]*>?/gm, ' '))
            .replace(/\s+/g, ' ').trim().replace(/\s*read more\s*$/i, '').trim();
        if (text.length > best.length) { best = text; bestTruncated = truncated; }
        idx = close;
    }
    if (!best) return null;
    // A truncated teaser otherwise ends on a sliced-off word ("...In 2009 he s."). Cut back to the
    // last complete sentence and mark the cut so the paragraph reads as abridged on purpose.
    if (bestTruncated) {
        const lastStop = Math.max(best.lastIndexOf('. '), best.lastIndexOf('! '), best.lastIndexOf('? '));
        if (lastStop > best.length * 0.5) best = best.substring(0, lastStop + 1).trim() + ' \u2026';
        else best = best + ' \u2026';
    }
    return best;
}

/**
 * Extracts the artist's tags from the catalogue-tags section of the Last.fm artist page.
 * @param {string} html Raw artist page HTML
 * @returns {Array<string>} Up to five tag names, document order preserved
 */
function extractLastfmTags(html) {
    const tags = [];
    if (!html) return tags;
    const start = html.indexOf('catalogue-tags');
    if (start === -1) return tags;
    const chunk = html.substring(start, start + 8000);
    const tagRe = /<a[^>]*href="\/tag\/([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let m;
    while ((m = tagRe.exec(chunk)) && tags.length < 5) {
        let name = decodeHtml(m[2].replace(/<[^>]*>?/gm, ' ')).replace(/\s+/g, ' ').trim();
        // The anchor text is the display name ("alternative rock"); the href slug ("alternative+rock")
        // is only a fallback for a malformed anchor.
        if (!name) name = decodeHtml(m[1]).replace(/\+/g, ' ');
        if (name && tags.indexOf(name) === -1) tags.push(name);
    }
    return tags;
}

/**
 * Extracts the artist's top albums from the #top-albums section of the Last.fm artist page. The
 * section is server-rendered in Last.fm's own popularity order, so a keyless panel gets the same
 * ranking artist.getTopAlbums would return. The page only renders four entries, and a challenge
 * page has none at all (the caller falls back to Deezer then).
 * @param {string} html Raw artist page HTML
 * @returns {Array<{name: string, artUrl: string}>} Up to five albums, page order preserved
 */
function extractLastfmTopAlbums(html) {
    const albums = [];
    if (!html) return albums;
    const start = html.indexOf('artist-top-albums');
    if (start === -1) return albums;
    // Bounded: this section is well past the 200 KB mark on a full page, but it never runs long.
    const chunk = html.substring(start, start + 60000);
    const parts = chunk.split('artist-top-albums-item-wrap');
    for (let i = 1; i < parts.length && albums.length < 5; i++) {
        const part = parts[i].substring(0, 6000);
        const nameM = part.match(/artist-top-albums-item-name[\s\S]{0,400}?<a[^>]*>([\s\S]*?)<\/a>/);
        if (!nameM) continue;
        const name = decodeHtml(nameM[1].replace(/<[^>]*>?/gm, ' ')).replace(/\s+/g, ' ').trim();
        if (!name) continue;
        const imgM = part.match(/artist-top-albums-item-image[\s\S]{0,1200}?<img[^>]*?src="([^"]+)"/);
        albums.push({ name: name, artUrl: imgM ? decodeHtml(imgM[1]) : '' });
    }
    return albums;
}

function parseLastfmWeb(html) {
    const result = { founded: null, years: null, age: null, birthday: null, popularWeek: null, latestRelease: null, imageUrl: null, bio: null, tags: [], albums: [] };
    if (!html) return result;
    const metaIdx = html.indexOf('catalogue-metadata');
    const metaChunk = (metaIdx !== -1) ? html.substring(metaIdx, metaIdx + 10000) : html;
    const fMatch = metaChunk.match(/<dt[^>]*>(Founded In|Born In|Born|Birthday)<\/dt>[\s\S]*?<dd[^>]*>([\s\S]*?)<\/dd>/i)
                || metaChunk.match(/<dt[^>]*>(Founded|Born)<\/dt>[\s\S]*?<dd[^>]*>([\s\S]*?)<\/dd>/i);
    const yMatch = metaChunk.match(/<dt[^>]*>Years Active<\/dt>[\s\S]*?<dd[^>]*>([\s\S]*?)<\/dd>/i);
    const aMatch = metaChunk.match(/<dt[^>]*>Age<\/dt>[\s\S]*?<dd[^>]*>([\s\S]*?)<\/dd>/i);
    if (fMatch) {
        const val = decodeHtml(fMatch[2].replace(/<[^>]*>?/gm, '').replace(/\s+/g, ' ').trim());
        const labelText = fMatch[1].toLowerCase();
        if (labelText.indexOf('born') !== -1 || labelText.indexOf('birth') !== -1) {
            const ageInFound = val.match(/\(age\s+(\d+)\)/i);
            if (ageInFound) { result.age = ageInFound[1]; result.birthday = val.replace(ageInFound[0], '').trim(); }
            else { result.birthday = val; }
        } else { result.founded = val; }
    }
    if (yMatch) result.years = decodeHtml(yMatch[1].replace(/<[^>]*>?/gm, '').replace(/\s+/g, ' ').trim());
    if (aMatch) result.age = decodeHtml(aMatch[1].replace(/<[^>]*>?/gm, '').replace(/\s+/g, ' ').trim());
    const pwMatch = html.match(/Popular this week[\s\S]*?class="artist-header-featured-items-item-name"[^>]*>([\s\S]*?)<\/h3>/i);
    if (pwMatch) result.popularWeek = decodeHtml(pwMatch[1].replace(/<[^>]*>?/gm, '').trim());
    const headChunk = html.substring(0, 150000);
    result.imageUrl = (headChunk.match(/<meta.*?property="og:image".*?content="(.*?)".*?>/i) ||
                       headChunk.match(/<meta.*?content="(.*?)".*?property="og:image".*?>/i) ||
                       headChunk.match(/<meta.*?name="twitter:image".*?content="(.*?)".*?>/i) ||
                       headChunk.match(/<link.*?rel="image_src".*?href="(.*?)".*?>/i) || [])[1] || null;
    if (result.imageUrl) result.imageUrl = result.imageUrl.replace(/&amp;/g, '&').replace(/\/i\/u\/[^\/]+\//i, '/i/u/_/');
    // Biography and tags ride along on the same page response, so they cost no extra request. The
    // panel only stores them when no API key is configured (with a key, the API owns both).
    result.bio = extractLastfmWikiBio(html);
    result.tags = extractLastfmTags(html);
    result.albums = extractLastfmTopAlbums(html);
    result.latestRelease = result.albums && result.albums[0] ? result.albums[0] : null;
    // Deliberately no image-hash scan of this page. It used to harvest every /i/u/…/<hash> URL in
    // document order, which on a real artist page means the similar-artist avatars, the top-track and
    // top-album covers and header art — and because those filled the per-artist cap first, the
    // /+images page (the artist's own uploads) was rarely reached. og:image above is the one image
    // this page is trusted for; the gallery comes from /+images.
    return result;
}

function parseDeezerBio(html) {
    let bio = null;
    if (!html) return { bio: null };
    const bioMatch = html.match(/<div[^>]*id="naboo_artist_biography_resume_premium"[^>]*>[\s\S]*?<span[^>]*itemprop="description"[^>]*>([\s\S]*?)<\/span>/i)
                 || html.match(/<meta[^>]*name="twitter:description"[^>]*content="([^"]*)"[^>]*>/i)
                 || html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"[^>]*>/i);
    if (bioMatch && bioMatch[1]) bio = decodeHtml(bioMatch[1].replace(/<[^>]*>?/gm, '').trim());
    return { bio };
}

function parseAppleArtist(html) {
    if (!html) return { imageUrl: null };
    // The portrait lives in the server-rendered <head> as og:image (with twitter:image as a second
    // source). The cap keeps the regexes off the potentially megabyte-sized rest of the page.
    const head = html.substring(0, 200000);
    const m = head.match(/<meta[^>]*?(?:property|name)="(?:og:image|twitter:image)"[^>]*?content="([^"]+)"/i)
           || head.match(/<meta[^>]*?content="([^"]+)"[^>]*?(?:property|name)="(?:og:image|twitter:image)"/i);
    return { imageUrl: m ? decodeHtml(m[1]) : null };
}

// --- Wikipedia biography fallback ---
// The panel batches every candidate title into one query; this resolves the returned pages in
// candidate order and accepts only a non-disambiguation music biography with an intro extract.
const WIKIPEDIA_MUSIC_RE = /\b(?:band|musician|singer|songwriter|rapper|vocalist|guitarist|drummer|bassist|keyboardist|pianist|composer|record producer|producer|dj|disc jockey|duo|trio|group|ensemble|orchestra|choir|music|musical|album|single|song|discography|recording artist|rock|pop|jazz|blues|metal|folk|country|hip hop|rap|electronic|classical|reggae|soul|funk|disco|punk|alternative|indie|r&b)\b/i;

function wikiTitleKey(title) {
    return String(title || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}

function cleanWikipediaText(text) {
    if (!text) return '';
    let out = String(text).replace(/<[^>]*>/g, ' ');
    out = decodeHtml(out);
    out = out.replace(/\s*\[\d+\]/g, '').replace(/\[\d+\]/g, '');
    out = out.replace(/[ \t\f\v]+/g, ' ').replace(/\s*\r?\n\s*/g, '\n').trim();
    return out.replace(/\n{3,}/g, '\n\n');
}

function parseWikipedia(responseText, artistName, titles) {
    const notFound = { found: false, notFound: true };
    let json;
    try {
        json = JSON.parse(responseText || '');
    } catch (e) {
        return { found: false, notFound: false, error: 'invalid JSON' };
    }
    if (!json || !json.query || !json.query.pages) return notFound;
    const pages = json.query.pages;
    const pageList = Array.isArray(pages) ? pages : Object.keys(pages).map(k => pages[k]);
    const pageByKey = new Map();
    for (const p of pageList) {
        if (!p || !p.title) continue;
        pageByKey.set(wikiTitleKey(p.title), p);
    }
    const normalized = json.query.normalized || [];
    const redirects = json.query.redirects || [];
    function followAlias(t, map) {
        const seen = new Set();
        while (true) {
            const key = wikiTitleKey(t);
            if (seen.has(key)) break;
            seen.add(key);
            let next = '';
            for (const item of map) {
                if (item && item.from && wikiTitleKey(item.from) === key) { next = item.to; break; }
            }
            if (!next || wikiTitleKey(next) === key) break;
            t = next;
        }
        return t;
    }
    function resolveTitle(t) {
        let cur = followAlias(t, normalized);
        cur = followAlias(cur, redirects);
        return followAlias(cur, normalized);
    }
    const candidates = (Array.isArray(titles) && titles.length) ? titles : [artistName || ''];
    for (const candidate of candidates) {
        if (!candidate) continue;
        const target = resolveTitle(candidate);
        const page = pageByKey.get(wikiTitleKey(target)) || pageByKey.get(wikiTitleKey(candidate));
        if (!page) continue;
        if (page.missing !== undefined || page.pageid === undefined) continue;
        if (page.pageprops && Object.prototype.hasOwnProperty.call(page.pageprops, 'disambiguation')) continue;
        const description = cleanWikipediaText(page.description || '');
        const extract = cleanWikipediaText(page.extract || '');
        if (!extract) continue;
        if (!WIKIPEDIA_MUSIC_RE.test(description + ' ' + extract)) continue;
        return { found: true, notFound: false, title: page.title || target, description: description, extract: extract };
    }
    return notFound;
}

// --- TheAudioDB biography ---
// search.php answers with every artist whose name matches the term. The panel keeps the entry whose
// name (or alternate name) equals the playing artist, so a same-named act cannot supply another
// artist's biography. TheAudioDB often stores a localized name ("竹内まりや" for Mariya Takeuchi), so
// the alternate name is checked too before falling back to the first entry that has a biography.
function parseAudioDb(responseText, artistName) {
    const notFound = { found: false, notFound: true };
    let json;
    try {
        json = JSON.parse(responseText || '');
    } catch (e) {
        return { found: false, notFound: false, error: 'invalid JSON' };
    }
    if (!json || !Array.isArray(json.artists) || !json.artists.length) return notFound;
    const want = String(artistName || '').trim().toLowerCase();
    const items = json.artists.filter(a => a && typeof a === 'object');
    const bioOf = a => cleanWikipediaText(a.strBiographyEN || a.strBiography || '');
    const thumbOf = a => String(a.strArtistThumb || '').trim();
    const fanartOf = a => String(a.strArtistFanart || a.strArtistFanart2 || a.strArtistFanart3 || '').trim();
    // A match is kept when it has a biography or at least one artist image, so an artist with
    // images but no biography still supplies them.
    const hasContent = a => !!(bioOf(a) || thumbOf(a) || fanartOf(a));
    const pick = items.find(a => String(a.strArtist || '').trim().toLowerCase() === want && hasContent(a))
              || items.find(a => String(a.strArtistAlternate || '').trim().toLowerCase() === want && hasContent(a))
              || items.find(a => hasContent(a));
    if (!pick) return notFound;
    return { found: true, notFound: false, title: pick.strArtist || '', extract: bioOf(pick), thumb: thumbOf(pick), fanart: fanartOf(pick), mbid: String(pick.strMusicBrainzID || '').trim() };
}

// --- MusicBrainz artist metadata ---
// The artist search endpoint answers with every matching artist; the panel keeps the entry whose
// name matches the playing artist and reads country, area, life-span (founded/years active) and
// genres/tags. Tags are combined and ranked by count, so the most used genre comes first.
function parseMusicBrainz(responseText, artistName) {
    const notFound = { found: false, notFound: true };
    let json;
    try {
        json = JSON.parse(responseText || '');
    } catch (e) {
        return { found: false, notFound: false, error: 'invalid JSON' };
    }
    if (!json || !Array.isArray(json.artists) || !json.artists.length) return notFound;
    const norm = function (s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); };
    const want = norm(artistName);
    const items = json.artists.filter(function (a) { return a && a.name; });
    const pick = items.find(function (a) { return norm(a.name) === want; })
              || items.find(function (a) { return norm(a['sort-name']) === want; })
              || items[0];
    if (!pick) return notFound;
    const life = pick['life-span'] || {};
    const yearOf = function (d) { const m = String(d || '').match(/(\d{4})/); return m ? m[1] : ''; };
    const begin = yearOf(life.begin);
    const end = yearOf(life.end);
    const area = (pick.area && pick.area.name) ? String(pick.area.name) : '';
    const country = pick.country ? String(pick.country) : '';
    const rawTags = [].concat(
        Array.isArray(pick.genres) ? pick.genres : [],
        Array.isArray(pick.tags) ? pick.tags : []
    );
    const seen = new Set();
    const tags = [];
    rawTags.slice().sort(function (a, b) { return ((b && b.count) || 0) - ((a && a.count) || 0); }).forEach(function (t) {
        const name = typeof t === 'string' ? t : (t && t.name);
        if (!name) return;
        const key = String(name).toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        tags.push(String(name));
    });
    const founded = area || begin;
    const years = begin ? (begin + (end ? '\u2013' + end : (life.ended ? '' : '\u2013present'))) : '';
    return { found: true, notFound: false, name: pick.name || '', country: country, area: area, begin: begin, end: end, founded: founded, years: years, tags: tags.slice(0, 5), id: pick.id ? String(pick.id) : '' };
}

// --- fanart.tv artist images ---
// The music artist endpoint is keyed by MusicBrainz ID and lists image types in arrays. The most
// liked artistthumb and artistbackground are kept; a missing type is left empty.
function parseFanartTv(responseText) {
    const notFound = { found: false, notFound: true };
    let json;
    try {
        json = JSON.parse(responseText || '');
    } catch (e) {
        return { found: false, notFound: false, error: 'invalid JSON' };
    }
    if (!json || typeof json !== 'object') return notFound;
    function bestUrl(list) {
        if (!Array.isArray(list)) return '';
        const items = list.filter(function (i) { return i && i.url; });
        items.sort(function (a, b) { return (Number(b.likes) || 0) - (Number(a.likes) || 0); });
        return items.length ? String(items[0].url) : '';
    }
    const thumb = bestUrl(json.artistthumb);
    const background = bestUrl(json.artistbackground);
    if (!thumb && !background) return notFound;
    return { found: true, notFound: false, thumb: thumb, background: background };
}

onmessage = function (event) {
    const msg = event.data;
    let result;
    // One malformed message must not take down this Worker's message loop. An exception escaping
    // onmessage would silently kill every LATER parse and cache read too, not just the message that
    // failed, so a single bad reply would leave the panel permanently broken instead of degrading.
    try {
        switch (msg.type) {
            case 'parse-lastfm-web': result = parseLastfmWeb(msg.html); break;
            case 'parse-lastfm-gallery': result = { items: extractLastfmGalleryItems(msg.html) }; break;
            case 'parse-deezer-bio': result = parseDeezerBio(msg.html); break;
            case 'parse-apple-artist': result = parseAppleArtist(msg.html); break;
            case 'parse-wikipedia': result = parseWikipedia(msg.text, msg.artist, msg.titles); break;
            case 'parse-audiodb': result = parseAudioDb(msg.text, msg.artist); break;
            case 'parse-musicbrainz': result = parseMusicBrainz(msg.text, msg.artist); break;
            case 'parse-fanart': result = parseFanartTv(msg.text); break;
            // Top Tracks library matching (25.8). Runs here, off the main thread, because
            // fb.GetQueryItems and EvalWithMetadbs are @worker-only. FbMetadbHandle is cloneable, so the
            // handle-or-null array structured-clones back without a transfer list.
            case 'library-match': result = { matches: matchLibraryTitles(msg.artist, msg.titles || []) }; break;
            // The library changed. Drops the cached snapshot so the next library-match re-enumerates.
            // No reply is expected or sent.
            case 'library-invalidate': libSnapshot = null; return;
            // Per-artist JSON cache read + parse. utils.IsFile and utils.ReadTextFile are both @worker and
            // msg.path is absolute (built from fb.ProfilePath), so the relative-path resolution rules do
            // not apply. Doing this here keeps a 50-200 KB JSON.parse off the panel UI thread. The parsed
            // object is a plain JSON tree, so it structured-clones back without a transfer list; a read
            // failure or a parse failure is reported as found:false rather than thrown.
            case 'read-cache': {
                let data = null;
                if (utils.IsFile(msg.path)) {
                    try { data = JSON.parse(utils.ReadTextFile(msg.path)); } catch (e) { data = null; }
                }
                result = { found: !!data, data: data };
                break;
            }
            default: return;
        }
    } catch (e) {
        // Reported, not swallowed: the panel logs result.error so the failure is visible in the
        // JSplitter console instead of looking like a silently missing update.
        result = { error: String(e && e.message ? e.message : e) };
    }
    result.requestId = msg.requestId;
    result.type = msg.type;
    postMessage(result);
};
`;

// --- Worker instantiation and parse state ---
// The parse Worker is the only HTML-parsing path (JSplitter 4.2.2 always provides `Worker`).
// Staleness is handled without a generation counter: every request stores `isCurrent` at dispatch
// time and results are matched back through `pendingParseRequests` by requestId, so a late reply for
// a previous artist is discarded by the `reqArtist === artist` comparison in the handlers.
// The parse Worker is the ONLY HTML-parsing path; if it fails to construct, parsing degrades
// gracefully (g_parseWorkerFailed) instead of throwing on every response.
//
// It is also the per-artist JSON cache reader (see 'read-cache' in WORKER_SOURCE). That is a second
// reason this Worker must be created at module scope rather than lazily: updateArtist() needs the
// cache before it can decide whether to hit the network, so deferring creation would add a blocking
// fallback on the very first artist.
let g_parseWorker = null;
let g_parseWorkerFailed = false;
let pendingParseRequests = new Map();

// --- Per-artist JSON cache reads (dispatched to the same parse Worker) ---
// A Last.fm artist cache file is a 50-200 KB JSON blob. Reading and JSON.parse-ing it inline in
// updateArtist() blocked the UI thread on every artist change, so the read is handed to the parse
// Worker and the parsed plain object is structured-cloned back into artistDataCache.
//
// This is deliberately NOT Worker.RunAsync(): that helper spins up a fresh Worker realm (with its own
// heap budget) per call and is documented for coarse one-shot jobs, not per-track-change work.
//
// Separate from pendingParseRequests on purpose — the scrape-result handler ends with an
// unconditional saveArtistDataCache(), which must never run for a read.
//
// Two indices are needed because the two sides of the round trip look up by different keys:
// updateArtist() asks "is a read in flight for this artist?" (cacheKey) while onmessage asks
// "which artist does this requestId belong to?" (requestId).
let cacheReadSeq = 0;
const pendingCacheReads = new Map();     // cacheKey -> { requestId, artistName, deadline }
const cacheReadById = new Map();         // requestId -> cacheKey
// How long updateArtist() waits for an in-flight read before falling back to the no-cache path, and
// how often it re-checks while waiting. The poll delay is non-zero on purpose: the prefetch is
// dispatched in the same tick as updateArtist() (handleArtistChange() calls both back to back), so
// the first call essentially always takes the wait branch. A 0 ms re-entry would burn one event-loop
// turn per spin for the whole read duration; 20 ms needs a handful of turns instead.
const CACHE_READ_WAIT_MS = 250;
const CACHE_READ_POLL_MS = 20;

// --- Top Tracks library matching (dispatched to the same parse Worker) ---
// A third request class on this Worker, separate from pendingParseRequests and pendingCacheReads
// because its results must never reach the scrape handler's unconditional saveArtistDataCache().
// resolveTopTrackHandles() dispatches the request; applyLibraryMatchResult() consumes the reply and
// stores handles on the rows it captured.
let libraryMatchSeq = 0;
/** requestId -> { artist, rows, indices } for an in-flight library match. */
const pendingLibraryMatches = new Map();

/**
 * Reads and parses one artist's JSON cache file on the panel thread. Fallback for hosts where the
 * parse Worker could not be constructed, so a cached artist still loads without the Worker.
 * @param {string} artistName Artist the cache belongs to
 * @returns {Object|null} Parsed cache object, or null when absent/corrupt
 */
function readArtistCacheSync(artistName) {
    const path = getArtistDataPath(artistName);
    if (!utils.IsFile(path)) return null;
    try {
        return JSON.parse(utils.ReadTextFile(path));
    } catch (e) {
        debugLog('Error reading or parsing cached data for ' + artistName + ': ' + e + '. Will fetch from API.');
        return null;
    }
}

/**
 * Starts the Worker-side read of an artist's JSON cache into artistDataCache. Called from
 * handleArtistChange() before the focus/playback debounce, so the read normally completes before
 * updateArtist() ever looks for it. No-op when the cache is already in memory or a read for the same
 * artist is already in flight.
 * @param {string} artistName Artist whose cache should be read
 */
function prefetchArtistCache(artistName) {
    if (!artistName || g_parseWorkerFailed) return;
    const identity = getArtistIdentity(artistName);
    if (artistDataCache[identity.cacheKey]) return;
    if (pendingCacheReads.has(identity.cacheKey)) return;
    if (!g_parseWorker) {
        // Degraded mode: no parse Worker, so keep the inline read so cached artists still display.
        const data = readArtistCacheSync(artistName);
        if (data) {
            touchArtistDataCache(identity.cacheKey);
            artistDataCache[identity.cacheKey] = data;
        }
        return;
    }
    const requestId = 'c' + (++cacheReadSeq);
    pendingCacheReads.set(identity.cacheKey, { requestId: requestId, artistName: artistName, deadline: 0 });
    cacheReadById.set(requestId, identity.cacheKey);
    try {
        g_parseWorker.postMessage({ type: 'read-cache', requestId: requestId, path: identity.dataPath });
    } catch (e) {
        // postMessage throws synchronously on failure and transfers nothing. Drop the entry here or it
        // would stay pending forever, making updateArtist() wait out its deadline on every visit.
        pendingCacheReads.delete(identity.cacheKey);
        cacheReadById.delete(requestId);
        debugLog('Cache read dispatch failed for ' + artistName + ': ' + e);
    }
}

/**
 * Drops a pending read and returns true when its wait budget is exhausted. Clearing the entry is
 * what lets the inline fallback in updateArtist() consult the on-disk cache again: while any entry
 * exists for the artist that fallback is skipped, so a wedged read would otherwise disable the cache
 * for that artist for the rest of the session.
 * @param {string} artistName Artist whose pending read is being given up on
 * @returns {boolean} True when the entry was found and removed
 */
function expirePendingCacheRead(artistName) {
    const entry = getPendingCacheRead(artistName);
    if (!entry) return false;
    cacheReadById.delete(entry.requestId);
    pendingCacheReads.delete(getArtistIdentity(artistName).cacheKey);
    debugLog('Cache read: wait budget exhausted for ' + entry.artistName + ', continuing without it.');
    return true;
}

/**
 * @param {string} artistName Artist to look up
 * @returns {Object|undefined} The pending read entry, or undefined when no read is in flight
 */
function getPendingCacheRead(artistName) {
    if (!artistName) return undefined;
    return pendingCacheReads.get(getArtistIdentity(artistName).cacheKey);
}

/**
 * Stores a Worker cache-read reply in artistDataCache.
 * @param {Object} result Worker reply carrying requestId / found / data
 */
function applyCacheReadResult(result) {
    const cacheKey = cacheReadById.get(result.requestId);
    if (cacheKey === undefined) return;
    cacheReadById.delete(result.requestId);
    const entry = pendingCacheReads.get(cacheKey);
    if (!entry) return;
    pendingCacheReads.delete(cacheKey);
    if (!result.found || !result.data) {
        debugLog('Cache read (Worker): no usable cache for ' + entry.artistName + '.');
        return;
    }
    // Never clobber in-memory data with the on-disk snapshot. A reply can land after the wait budget
    // expired, or during a forceRefresh (which skips the wait), by which time an API response or a
    // scrape may have written fresher data — and the next saveArtistDataCache() would then persist
    // the stale snapshot back to disk. The pristine stub that getArtistDataCacheEntry() seeds is
    // { artistInfo: null, topTracks: null }, i.e. every top-level value null, so testing for ANY
    // non-null value distinguishes "nothing here yet" from "something landed while we were reading"
    // without having to enumerate which fields the various writers happen to populate.
    const existing = artistDataCache[cacheKey];
    if (existing && Object.keys(existing).some(k => existing[k] != null)) {
        debugLog('Cache read (Worker): discarded for ' + entry.artistName + ', fresher data already in memory.');
        return;
    }
    // touchArtistDataCache registers the key in the LRU order list and only acts when the key is
    // absent, so it must run BEFORE the assignment — calling it after is a silent no-op and the
    // documented ARTIST_DATA_CACHE_MAX eviction would never evict this entry.
    touchArtistDataCache(cacheKey);
    artistDataCache[cacheKey] = result.data;
    debugLog('Cache read (Worker): loaded ' + entry.artistName + '.');
    // Pre-warming the cache for an artist the user has already navigated away from needs no repaint.
    if (entry.artistName === artist) window.Repaint();
}

/**
 * Ensures the per-artist JSON cache directory exists, at most once per session. This used to be a
 * utils.IsDirectory() call on every updateArtist(), unlike every other cache directory which is
 * created once at module scope.
 */
let artistDataCacheDirEnsured = false;
function ensureArtistDataCacheDir() {
    if (artistDataCacheDirEnsured) return;
    artistDataCacheDirEnsured = true;
    if (!utils.IsDirectory(ARTIST_DATA_CACHE_DIR)) {
        utils.CreateFolder(ARTIST_DATA_CACHE_DIR);
        debugLog("Created artist data cache directory: " + ARTIST_DATA_CACHE_DIR);
    }
}

function initParseWorker() {
    if (typeof Worker === 'undefined') {
        g_parseWorkerFailed = true;
        debugLog('Worker unavailable: HTML scraping disabled for this session.');
        return;
    }
    try {
        g_parseWorker = new Worker(WORKER_SOURCE, 'artist-info-parser');
        g_parseWorker.onmessage = function (event) {
            const result = event.data;
            // Library matches are handled separately and return early, for the same reason as the
            // cache reads below: they have their own id space and must not fall through into the
            // scrape handler, whose tail ends in an unconditional saveArtistDataCache().
            if (result.type === 'library-match') {
                // The Worker catches a handler failure and replies with { error } rather than letting
                // it kill the Worker, so log it here instead of silently dropping the update.
                if (result.error) debugLog('Worker library-match failed: ' + result.error);
                applyLibraryMatchResult(result);
                return;
            }
            // Cache reads are handled separately and return early: they are keyed by their own id
            // space, and falling through would make this handler's unconditional
            // saveArtistDataCache() rewrite the file it just read.
            if (result.type === 'read-cache') {
                // A Worker-side failure arrives as { error }; applyCacheReadResult() then treats it as
                // "no usable cache", which is the correct degradation (the panel falls back to the
                // inline read), so only log it.
                if (result.error) debugLog('Worker cache read failed: ' + result.error);
                applyCacheReadResult(result);
                return;
            }
            const pending = pendingParseRequests.get(result.requestId);
            if (!pending) return;
            pendingParseRequests.delete(result.requestId);
            const { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType } = pending;
            try {
                if (result.error) {
                    // The Worker converts a handler failure into an { error } reply so the Worker
                    // survives. Record it and fall through to the tail save, which is still correct:
                    // it persists whatever else this scrape produced.
                    debugLog('Worker parse result failed for ' + reqArtist + ': ' + result.error);
                    // A parse failure is not an answer: skip the MusicBrainz cache write (including
                    // the tail save below) so the artist is requested again on the next load.
                    if (result.type === 'parse-musicbrainz' || result.type === 'parse-fanart') return;
                } else if (result.type === 'parse-lastfm-gallery') {
                    // Rank before downloading: the grid is user-uploaded content, so its alt text is
                    // the only way to put actual photos of this artist ahead of memes, credits and
                    // unrelated pictures. Nothing is discarded — see rankLastfmGalleryItems.
                    const items = lastfmImageEnabled ? rankLastfmGalleryItems(result.items || [], reqArtist) : [];
                    const pageNo = taskEntry.page || 1;
                    debugLog('Last.fm: Gallery scrape page ' + pageNo + ' (Worker): ' + items.length + ' candidate images.');
                    let queued = 0;
                    for (const item of items) {
                        if (getArtistImageBudgetUsed(reqArtist) >= getLastfmImageCap(reqArtist)) break;
                        if (deadLastfmHashes.has(reqArtist.toLowerCase() + '|' + item.hash)) continue;
                        const url = 'https://lastfm.freetls.fastly.net/i/u/_/' + item.hash + '.jpg';
                        downloadArtistImage(url, reqArtist);
                        queued++;
                    }
                    debugLog('Last.fm: Gallery scrape page ' + pageNo + ' (Worker): queued ' + queued + ' images.');
                    // Only chain when the page actually produced candidates: an empty result means a
                    // challenge slipped through or the artist has no photos, and pages 2-3 would
                    // just burn requests for nothing.
                    if (items.length > 0 && pageNo < 3 && getArtistImageBudgetUsed(reqArtist) < getLastfmImageCap(reqArtist)) {
                        const nextUrl = 'https://www.last.fm/music/' + encodeArtist(reqArtist) + '/+images?page=' + (pageNo + 1);
                        queueHttpRequest(0, nextUrl, getHeaders(), '', { artist: reqArtist, type: 'gallery_scrape', page: pageNo + 1 }, false);
                        debugLog('Last.fm: Gallery scrape (Worker): chaining page ' + (pageNo + 1) + ' (still below cap).');
                    }
                    // Track scrape session: one pending request just completed; chain more if another gallery page was queued.
                    const session = scrapeSessions.get(reqArtist.toLowerCase());
                    if (session) {
                        session.pending--;
                        if (items.length > 0) session.hasImages = true;
                        const chained = items.length > 0 && pageNo < 3 && getArtistImageBudgetUsed(reqArtist) < getLastfmImageCap(reqArtist);
                        if (chained) session.pending++;
                        if (session.pending <= 0) {
                            if (!session.hasImages) exhaustedArtists.set(reqArtist.toLowerCase(), Date.now());
                            scrapeSessions.delete(reqArtist.toLowerCase());
                        }
                    }
                } else if (result.type === 'parse-lastfm-web') {
                    // Keyless mode: fill the biography and genre tags from the artist page itself,
                    // which is fetched for metadata and og:image anyway. The data is stored in
                    // artistInfo using the API's own shape, so the cache-hit path and the "Write
                    // Genre Tags to Tracks" batch tagger treat it like any API payload. With an API
                    // key the API owns both fields, so nothing is written here.
                    if (bioSourceLastfm && !isApiKeyConfigured()) {
                        const entry = getArtistDataCacheEntry(reqArtistCacheKey);
                        if (!entry.scraped) entry.scraped = { founded: '', years: '' };
                        // The page was actually parsed (challenge pages never reach this handler), so
                        // remember that this artist's text has been checked. Without the stamp an
                        // artist with no wiki and no tags would be re-requested on every visit.
                        entry.scraped.textAt = Date.now();
                        const scrapedBio = result.bio || '';
                        const scrapedTags = (result.tags || [])
                            .map(t => normalizeGenreTag(t))
                            .filter(t => t.length > 0)
                            .slice(0, 5);
                        if (scrapedBio || scrapedTags.length) {
                            if (!entry.artistInfo) {
                                entry.artistInfo = { name: reqArtist, bio: { summary: '', content: '' }, tags: { tag: [] } };
                            }
                            const info = entry.artistInfo;
                            const hasBio = !!(info.bio && (info.bio.summary || info.bio.content));
                            const hasTags = !!(info.tags && info.tags.tag && info.tags.tag.length);
                            if (scrapedBio && !hasBio) info.bio = { summary: scrapedBio, content: scrapedBio };
                            if (scrapedTags.length && !hasTags) info.tags = { tag: scrapedTags.map(n => ({ name: n })) };
                            if (isCurrent) {
                                if (scrapedBio && !hasBio && bioSourceLastfm) bioLastfm = scrapedBio;
                                if (scrapedTags.length && !hasTags) tags = scrapedTags;
                                debugLog('Last.fm (Worker): biography/tags scraped for ' + reqArtist + ' (bio ' + scrapedBio.length + ' chars, ' + scrapedTags.length + ' tags).');
                                updateFlag(followSelection ? fb.GetFocusItem() : fb.GetNowPlaying());
                                rebuildCombinedBio();
                                updateTotalHeight();
                                updateHeaderLayout();
                                window.Repaint();
                            }
                        }
                        // Top Albums from the same page: server-rendered in Last.fm's own popularity
                        // order, so it matches what artist.getTopAlbums returns. Deezer is only asked
                        // when the page carried no album section (blocked/limited page). The album list
                        // is persisted in the API cache shape so the cache restore path, the album-art
                        // picker, hover zoom and click-to-search all work without special cases.
                        const scrapedAlbums = (result.albums || []).filter(a => a && a.name);
                        entry.scraped.albumsChecked = Date.now();
                        if (scrapedAlbums.length) {
                            // Keep an API list (source 'api', or a pre-source legacy cache) and let a
                            // previous page scrape be refreshed; Deezer is always replaceable.
                            const cachedAlbumList = entry.topAlbums && entry.topAlbums.album
                                ? (Array.isArray(entry.topAlbums.album) ? entry.topAlbums.album : [entry.topAlbums.album])
                                : [];
                            const cachedSource = cachedAlbumList.length ? (cachedAlbumList[0].source || 'api') : '';
                            if (cachedSource !== 'api') {
                                entry.topAlbums = {
                                    album: scrapedAlbums.slice(0, 5).map(a => ({
                                        name: a.name,
                                        artist: reqArtist,
                                        image: a.artUrl ? [{ '#text': a.artUrl, size: 'extralarge' }] : [],
                                        source: 'lastfm'
                                    }))
                                };
                            }
                            if (isCurrent) {
                                applyScrapedTopAlbums(scrapedAlbums);
                                window.Repaint();
                            }
                        } else if (isCurrent && (!entry.topAlbums || !entry.topAlbums.album || !entry.topAlbums.album.length)) {
                            requestDeezerTopAlbums(reqArtist);
                        }
                    }
                    if (bioSourceLastfm && (result.founded || result.years || result.age || result.birthday || result.popularWeek || (result.albums && result.albums.length))) {
                        const entry = getArtistDataCacheEntry(reqArtistCacheKey);
                        if (!entry.scraped) entry.scraped = { founded: '', years: '' };
                        if (result.founded) {
                            if (isCurrent) { foundedIn = result.founded; birthday = ''; age = ''; }
                            entry.scraped.founded = result.founded;
                            entry.scraped.birthday = '';
                            entry.scraped.age = '';
                        }
                        if (result.birthday) {
                            if (isCurrent) { birthday = result.birthday; age = ''; foundedIn = ''; }
                            entry.scraped.birthday = result.birthday;
                            entry.scraped.founded = '';
                            entry.scraped.age = result.age || '';
                        }
                        if (result.age) {
                            if (isCurrent) age = result.age;
                            entry.scraped.age = result.age;
                        }
                        if (result.years) {
                            debugLog('Found meta (Worker): Years Active -> ' + result.years);
                            entry.scraped.years = result.years;
                            if (isCurrent) yearsActive = result.years;
                        }
                        if (result.popularWeek) {
                            entry.scraped.popularWeek = result.popularWeek;
                        }
                        if (result.albums && result.albums.length) {
                            entry.scraped.latestRelease = { name: result.albums[0].name, artUrl: result.albums[0].artUrl || '' };
                        }
                        if (isCurrent) {
                            updateFlag(followSelection ? fb.GetFocusItem() : fb.GetNowPlaying());
                            updateTotalHeight();
                            updateHeaderLayout();
                            window.Repaint();
                        }
                    }
                    const needsImages = !taskEntry.metadataOnly && lastfmImageEnabled && (!textMode || blurInTextMode);
                    if (needsImages && result.imageUrl) {
                        let imgUrl = result.imageUrl;
                        if (imgUrl.startsWith('//')) imgUrl = 'https:' + imgUrl;
                        if (!PLACEHOLDER_HASHES.some(p => imgUrl.indexOf(p) !== -1)) {
                            downloadArtistImage(imgUrl, reqArtist);
                            debugLog('Last.fm: Scraped image (Worker) available. Starting download.');
                        } else {
                            debugLog('Last.fm: Scraped image (Worker) is a Last.fm placeholder. Skipping.');
                        }
                    }
                    // The main page is deliberately NOT scanned for image hashes. Everything it carries
                    // other than og:image is similar-artist avatars, top-track/top-album covers or
                    // header art, and those filled the per-artist cap before the /+images page — the
                    // one page holding the artist's own uploads — was ever reached.
                    //
                    // Gallery page 1 is chained here instead of being fired by triggerScraping():
                    // the artist page must actually be answered first (burst traffic to
                    // www.last.fm triggers the edge bot challenge), and the paced www.last.fm
                    // bucket spaces the two requests apart. Stop once the per-artist cap is
                    // full; pages 2-3 chain from the gallery_scrape handler as before.
                    if (needsImages && taskType === 'web' && getArtistImageBudgetUsed(reqArtist) < getLastfmImageCap(reqArtist)) {
                        const galleryUrl = 'https://www.last.fm/music/' + encodeArtist(reqArtist) + '/+images';
                        queueHttpRequest(0, galleryUrl, getHeaders(), '', { artist: reqArtist, type: 'gallery_scrape', page: 1 }, taskEntry.priority);
                        debugLog('Last.fm: Gallery scrape: queued page 1 after the artist page responded (Worker).');
                    }
                    // Track scrape session: one pending request just completed; chain more if a gallery page was queued.
                    const session = scrapeSessions.get(reqArtist.toLowerCase());
                    if (session) {
                        session.pending--;
                        if (needsImages && result.imageUrl && !PLACEHOLDER_HASHES.some(p => result.imageUrl.indexOf(p) !== -1)) {
                            session.hasImages = true;
                        }
                        const chained = needsImages && taskType === 'web' && getArtistImageBudgetUsed(reqArtist) < getLastfmImageCap(reqArtist);
                        if (chained) session.pending++;
                        if (session.pending <= 0) {
                            if (!session.hasImages) exhaustedArtists.set(reqArtist.toLowerCase(), Date.now());
                            scrapeSessions.delete(reqArtist.toLowerCase());
                        }
                    }
                } else if (result.type === 'parse-deezer-bio') {
                    if (result.bio) {
                        // deezerData is the *displayed* artist's shared state. Writing to it (and
                        // persisting it) before the isCurrent test let a reply that arrived after
                        // the panel switched artists store one artist's biography inside another's
                        // on-disk cache - persistent, and wrong after a restart. The cache write is
                        // scoped to a copy of THIS artist's own cached data with only this reply's
                        // bio mixed in; the shared global is still only touched for the current artist.
                        const merged = Object.assign({}, loadDeezerCache(reqArtist) || {}, { bio: result.bio });
                        saveDeezerCache(reqArtist, merged);
                        if (isCurrent) {
                            deezerData.bio = result.bio;
                            bioDeezer = result.bio;
                            rebuildCombinedBio();
                            updateTotalHeight();
                            window.Repaint();
                            debugLog('Deezer (Worker): Successfully extracted biography for ' + reqArtist);
                        }
                    } else {
                        debugLog('Deezer (Worker): No biography found on artist page for ' + reqArtist);
                    }
                } else if (result.type === 'parse-wikipedia') {
                    // The article's lead section is the biography. A negative answer is cached too, so
                    // an artist Wikipedia has no music article for is not re-requested on every visit.
                    const entry = getArtistDataCacheEntry(reqArtistCacheKey);
                    entry.wikiBioAt = Date.now();
                    entry.wikiBio = (result.found && result.extract) ? result.extract : '';
                    entry.wikiBioTitle = result.found ? (result.title || '') : '';
                    if (isCurrent) {
                        bioWikipedia = entry.wikiBio;
                        rebuildCombinedBio();
                        updateTotalHeight();
                        updateHeaderLayout();
                        window.Repaint();
                    }
                    if (entry.wikiBio) debugLog('Wikipedia (Worker): biography for ' + reqArtist + ' (' + entry.wikiBio.length + ' chars).');
                    else debugLog('Wikipedia: no music biography for ' + reqArtist + '.');
                } else if (result.type === 'parse-audiodb') {
                    // Same shape as the Wikipedia branch: the text goes into the artist's JSON cache and
                    // only the artist on screen is redrawn. The image URLs are stored beside it and
                    // downloaded when the TheAudioDB image source is switched on.
                    const entry = getArtistDataCacheEntry(reqArtistCacheKey);
                    entry.audioDbBioAt = Date.now();
                    entry.audioDbBio = (result.found && result.extract) ? result.extract : '';
                    entry.audioDbBioTitle = result.found ? (result.title || '') : '';
                    entry.audioDbImagesAt = Date.now();
                    entry.audioDbThumb = (result.found && result.thumb) ? result.thumb : '';
                    entry.audioDbFanart = (result.found && result.fanart) ? result.fanart : '';
                    entry.audioDbMbid = (result.found && result.mbid) ? result.mbid : '';
                    downloadAudioDbImages(reqArtist, entry);
                    // fanart.tv is keyed by MusicBrainz ID: when MusicBrainz has no match, use TheAudioDB's ID.
                    if (fanartImageEnabled && !entry.mbId && entry.audioDbMbid) requestFanartImages(reqArtist);
                    if (isCurrent && bioSourceAudioDb) {
                        bioAudioDb = entry.audioDbBio;
                        rebuildCombinedBio();
                        updateTotalHeight();
                        updateHeaderLayout();
                        window.Repaint();
                    }
                    if (entry.audioDbBio) debugLog('TheAudioDB (Worker): biography for ' + reqArtist + ' (' + entry.audioDbBio.length + ' chars).');
                    else debugLog('TheAudioDB: no biography for ' + reqArtist + '.');
                } else if (result.type === 'parse-musicbrainz') {
                    const entry = getArtistDataCacheEntry(reqArtistCacheKey);
                    entry.mbInfoAt = Date.now();
                    entry.mbId = result.found ? (result.id || '') : '';
                    entry.mbCountry = result.found ? (result.country || '') : '';
                    entry.mbArea = result.found ? (result.area || '') : '';
                    entry.mbFounded = result.found ? (result.founded || '') : '';
                    entry.mbYears = result.found ? (result.years || '') : '';
                    entry.mbTags = (result.found && Array.isArray(result.tags)) ? result.tags : [];
                    if (isCurrent && musicBrainzSource) {
                        mbCountry = entry.mbCountry;
                        if (!foundedIn && entry.mbFounded) foundedIn = entry.mbFounded;
                        if (!yearsActive && entry.mbYears) yearsActive = entry.mbYears;
                        if (!tags.length && entry.mbTags.length) {
                            tags = entry.mbTags.map(t => normalizeGenreTag(t)).filter(t => t.length > 0).slice(0, 5);
                        }
                        updateFlag(followSelection ? fb.GetFocusItem() : fb.GetNowPlaying());
                        updateTotalHeight();
                        updateHeaderLayout();
                        window.Repaint();
                    }
                    debugLog(result.found ? ('MusicBrainz (Worker): metadata for ' + reqArtist + ' loaded.') : ('MusicBrainz: no artist match for ' + reqArtist + '.'));
                    // fanart.tv is keyed by the MusicBrainz ID, so ask for its images now that the ID is known.
                    if (fanartImageEnabled && entry.mbId) requestFanartImages(reqArtist);
                } else if (result.type === 'parse-fanart') {
                    const entry = getArtistDataCacheEntry(reqArtistCacheKey);
                    entry.fanartAt = Date.now();
                    entry.fanartThumb = (result.found && result.thumb) ? result.thumb : '';
                    entry.fanartBg = (result.found && result.background) ? result.background : '';
                    downloadFanartImages(reqArtist, entry);
                    debugLog(result.found ? ('fanart.tv (Worker): images for ' + reqArtist + ' found.') : ('fanart.tv: no images for ' + reqArtist + '.'));
                } else if (result.type === 'parse-apple-artist') {
                    // The page's og:image is the artist portrait. A missing one is normal for artists
                    // Apple has no artist image for, and just leaves the other sources in charge.
                    if (result.imageUrl) {
                        applyAppleArtistPage(reqArtist, result.imageUrl);
                    } else {
                        debugLog('Apple (Worker): no og:image on the artist page for ' + reqArtist);
                        markAppleNotFound(reqArtist);
                    }
                }
            } catch (e) {
                debugLog('Worker parse result error: ' + e);
            }
            saveArtistDataCache(reqArtist, reqArtistCacheKey);
        };
        g_parseWorker.onerror = function (e) {
            debugLog('Worker error: ' + (e.message || e));
            // The Worker died mid-flight, so every outstanding parse request will never get a
            // reply — drop them rather than leaking one map entry per dispatched request.
            pendingParseRequests.clear();
            // Same for in-flight cache reads: leaving them pending would make every subsequent
            // updateArtist() burn its full CACHE_READ_WAIT_MS waiting for a reply that can never come.
            pendingCacheReads.clear();
            cacheReadById.clear();
            // In-flight library matches too: their replies will never arrive, and the rows simply
            // keep handle:null until the next resolveTopTrackHandles() pass re-dispatches.
            pendingLibraryMatches.clear();
            scrapeSessions.clear();
        };
        // An unclonable payload never reaches onmessage, so without this the corresponding
        // pendingParseRequests entry would stay in the map forever with no diagnostic.
        g_parseWorker.onmessageerror = function (e) {
            debugLog('Worker messageerror: ' + (e.message || e));
            pendingParseRequests.clear();
            pendingCacheReads.clear();
            cacheReadById.clear();
            pendingLibraryMatches.clear();
            scrapeSessions.clear();
        };
    } catch (e) {
        debugLog('Worker init failed: ' + e.message);
        g_parseWorker = null;
        g_parseWorkerFailed = true;
    }
}

initParseWorker();

// Navigation and Action Key Constants
const VK_PRIOR  = 0x21; // Page Up
const VK_NEXT   = 0x22; // Page Down


// Global TitleFormat cache to prevent overhead during rapid selection changes
const tf_artist_sep = fb.TitleFormat("$meta_sep(artist,'|')");
const tf_country = fb.TitleFormat('[$meta(country,0)]');
const tf_locale = fb.TitleFormat('[$meta(locale last.fm,$sub($meta_num(locale last.fm),1))]');

// --- Top Tracks library matching (25.8) ---
// The whole per-artist library index — the session-wide fb.GetLibraryItems() snapshot, the
// `artist IS "X"` query, the batched %title% evaluation and the title matcher — now lives in the
// parse Worker (see WORKER_SOURCE). It used to run here, and one artist switch issued up to 16
// whole-library fb.GetQueryItems() scans on foobar2000's main thread, which is a hard application
// freeze. Nothing library-related runs on the panel thread any more.
//
// The three library-change callbacks below keep the Worker's cached snapshot fresh. They are
// fire-and-forget and idempotent, so a burst of library events collapses into a single
// re-enumeration performed lazily on the next artist switch rather than once per event.
function invalidateLibrarySnapshot() {
    if (!g_parseWorker) return;
    try { g_parseWorker.postMessage({ type: 'library-invalidate' }); } catch (e) { /* non-fatal */ }
}
function on_library_items_added() { invalidateLibrarySnapshot(); }
function on_library_items_removed() { invalidateLibrarySnapshot(); }
function on_library_items_changed() { invalidateLibrarySnapshot(); }

// --- Configuration ---
// Obtain an API Key at: https://www.last.fm/api/account/create
let apiKey = window.GetProperty('LastFM.APIKey', 'YOUR_API_KEY_HERE'); //
// Whether the user has replaced the placeholder Last.fm API key. Shared by the fetch
// path (updateArtist) and the UI/placeholder layer so both agree on one definition.
function isApiKeyConfigured() {
    return !!(apiKey && apiKey !== 'YOUR_API_KEY_HERE');
}
// Base directory for all Last.fm related cache files (images and data).
const CACHE_DIR = fb.ProfilePath + 'cache\\lastfm_artists\\';
// Subdirectory specifically for JSON artist data to separate it from images.
const ARTIST_DATA_CACHE_DIR = CACHE_DIR + 'data\\';
// Subdirectory for artist images (folder-per-artist structure)
const IMAGE_CACHE_DIR = CACHE_DIR + 'images\\';
// Subdirectory for top-album art images (cached per album-art URL hash)
const TOP_ALBUM_ART_DIR = CACHE_DIR + 'albumart\\';
let padding = 25; // Dynamic padding
let rowH = 26;    // Dynamic row height
let metaStep = 20; // Dynamic spacing for metadata

// Ensure cache directories exist
if (!utils.IsDirectory(CACHE_DIR)) {
    utils.CreateFolder(CACHE_DIR);
    debugLog("Created cache directory: " + CACHE_DIR);
}
//
const COUNTRY_CODES_PATH = CACHE_DIR + 'artist_country_codes.json';
let artistCountryCodes = {};
const REDIRECTS_PATH = CACHE_DIR + 'artist_redirects.json';
let artistRedirects = {};
let flagExistenceCache = new Map(); // Performance: Cache disk check results for flags

// --- Theme assets (country flags + kanji reading table) ---
// The archive published with each release contains a top-level assets/ folder, so
// extracting it into the profile maps straight onto the paths the panels read.
const ASSETS_URL = 'https://github.com/eurekagliese/eureka/releases/download/theme/assets.zip';
const ASSETS_DIR = fb.ProfilePath + 'assets';
const ASSETS_KANJI_FILE = ASSETS_DIR + '\\KanjiRomaji.json';
const ASSETS_FLAG_FILE = ASSETS_DIR + '\\flags\\us.png';
const ASSETS_CACHE_DIR = fb.ProfilePath + 'cache';
const ASSETS_ZIP_PATH = ASSETS_CACHE_DIR + '\\assets.zip';
const ASSETS_STAGE_DIR = ASSETS_CACHE_DIR + 'assets-staging';
const ASSETS_DOWNLOAD_TIMEOUT_MS = 120000;

let assetsPrompted = false;
let assetsPromptPending = false;
let assetsBusy = false;
let assetsDownloadTask = null;
let assetsExtractTask = null;
let assetsArchive = null;
let assetsRunToken = 0;
let themeAssetsRefreshPending = false;

// Broadcast so already-loaded panels drop negative flag caches and reload the kanji
// table without being reopened. The local panel calls applyThemeAssetsUpdate_()
// directly as well, because a channel does not deliver its own message back.
let themeAssetsChannel = null;
if (typeof BroadcastChannel !== 'undefined') {
    try {
        themeAssetsChannel = new BroadcastChannel('jsplitter-theme-assets');
        themeAssetsChannel.onmessage = (event) => {
            const msg = event.data;
            if (!msg || msg.type !== 'assets-updated') return;
            applyThemeAssetsUpdate_();
        };
    } catch (e) { themeAssetsChannel = null; }
}

/**
 * Picks up freshly installed theme assets in this panel: drops cached flag misses
 * and refreshes the current flag, or defers that refresh until the panel is shown.
 * @returns {void}
 */
function applyThemeAssetsUpdate_() {
    flagExistenceCache.clear();
    if (!window.IsVisible) {
        themeAssetsRefreshPending = true;
        return;
    }
    themeAssetsRefreshPending = false;
    try { updateFlag(followSelection ? fb.GetFocusItem() : fb.GetNowPlaying()); } catch (e) {}
    window.Repaint();
}

/**
 * True when the given path is an existing file.
 * @param {string} path Absolute file path
 * @returns {boolean} True when the file exists
 */
function assetFileExists_(path) {
    try { if (utils.IsFile(path)) return true; } catch (e) { /* fall through */ }
    try { return !!utils.FileExists(path); } catch (e) { return false; }
}

/**
 * True when the theme assets appear to be installed.
 * @returns {boolean} True when both representative asset files exist
 */
function assetsInstalled_() {
    return assetFileExists_(ASSETS_KANJI_FILE) && assetFileExists_(ASSETS_FLAG_FILE);
}

/**
 * True when this JSplitter build exposes the download and ZIP APIs the installer needs.
 * @returns {boolean} True when assets can be installed
 */
function themeAssetsSupported_() {
    return typeof http !== 'undefined' && typeof http.DownloadAsync === 'function' &&
        typeof zip !== 'undefined' && typeof zip.Open === 'function';
}

/**
 * Removes a file or folder without throwing when it is already gone.
 * @param {string} path Absolute path to remove
 * @returns {void}
 */
function removePathQuietly_(path) {
    try {
        if (utils.FileExists(path) || utils.IsDirectory(path)) utils.RemovePath(path);
    } catch (e) { /* ignore */ }
}

/**
 * Closes the currently open assets archive, if any.
 * @returns {void}
 */
function closeAssetsArchive_() {
    if (!assetsArchive) return;
    try { assetsArchive.Close(); } catch (e) { /* already closed */ }
    assetsArchive = null;
}

/**
 * Releases the open archive and removes the temporary download and staging paths.
 * @returns {void}
 */
function cleanupAssetsTemp_() {
    closeAssetsArchive_();
    removePathQuietly_(ASSETS_STAGE_DIR);
    removePathQuietly_(ASSETS_ZIP_PATH);
}

/**
 * Tells other panels that the theme assets were installed.
 * @returns {void}
 */
function broadcastAssetsUpdated_() {
    if (!themeAssetsChannel) return;
    try { themeAssetsChannel.postMessage({ type: 'assets-updated' }); } catch (e) { /* channel closed */ }
}

/**
 * Starts the download of the assets archive. Extraction follows from the download
 * Promise using the native ZIP API.
 * @returns {void}
 */
function startAssetsDownload_() {
    if (assetsBusy) return;
    if (!themeAssetsSupported_()) {
        fb.ShowPopupMessage('Theme assets cannot be installed because this JSplitter version does not support the required download and extraction APIs.', 'Theme Assets');
        return;
    }
    assetsBusy = true;
    try { if (!utils.IsDirectory(ASSETS_CACHE_DIR)) utils.CreateFolder(ASSETS_CACHE_DIR); } catch (e) { /* DownloadAsync will report it */ }

    let task = null;
    try {
        task = http.DownloadAsync(ASSETS_URL, ASSETS_ZIP_PATH, { Timeout: ASSETS_DOWNLOAD_TIMEOUT_MS });
    } catch (e) {
        assetsBusy = false;
        fb.ShowPopupMessage('Theme assets could not be downloaded.\n\n' + (e && e.message ? e.message : String(e)), 'Theme Assets');
        return;
    }
    assetsDownloadTask = task;
    const token = assetsRunToken;
    task.Result.then(function () {
        assetsDownloadTask = null;
        if (token !== assetsRunToken) { removePathQuietly_(ASSETS_ZIP_PATH); return; }
        startAssetsExtract_(token);
    }, function (err) {
        assetsDownloadTask = null;
        if (token !== assetsRunToken) { removePathQuietly_(ASSETS_ZIP_PATH); return; }
        assetsBusy = false;
        cleanupAssetsTemp_();
        fb.ShowPopupMessage('Theme assets could not be downloaded.\n\n' + (err && err.message ? err.message : String(err)), 'Theme Assets');
    });
}

/**
 * Extracts the downloaded archive into a staging folder, validates it and overlays
 * assets/ onto the profile. The archive and staging folder are removed in all cases,
 * so a failed extraction leaves the installed assets untouched.
 * @param {number} token Run token that invalidates the job after unload
 * @returns {void}
 */
function startAssetsExtract_(token) {
    let archive = null;
    try {
        removePathQuietly_(ASSETS_STAGE_DIR);
        if (!utils.IsDirectory(ASSETS_CACHE_DIR)) utils.CreateFolder(ASSETS_CACHE_DIR);
        utils.CreateFolder(ASSETS_STAGE_DIR);
        if (!utils.IsDirectory(ASSETS_STAGE_DIR)) throw new Error('The staging folder could not be created.');
        archive = zip.Open(ASSETS_ZIP_PATH);
        assetsArchive = archive;
        const kanji = archive.GetEntry('assets/KanjiRomaji.json');
        const flag = archive.GetEntry('assets/flags/us.png');
        if (!kanji || kanji.IsDirectory || !flag || flag.IsDirectory) {
            throw new Error('The archive does not contain assets/KanjiRomaji.json and assets/flags/us.png.');
        }
        const task = archive.ExtractAsync(ASSETS_STAGE_DIR, 'assets/', { Overwrite: true });
        assetsExtractTask = task;
        task.Result.then(function () {
            assetsExtractTask = null;
            if (token !== assetsRunToken) { cleanupAssetsTemp_(); return; }
            try {
                const staged = ASSETS_STAGE_DIR + '\\assets';
                if (!assetFileExists_(staged + '\\KanjiRomaji.json') || !assetFileExists_(staged + '\\flags\\us.png')) {
                    throw new Error('The archive does not contain the expected theme asset files.');
                }
                if (!utils.IsDirectory(ASSETS_DIR)) utils.CreateFolder(ASSETS_DIR);
                if (!utils.IsDirectory(ASSETS_DIR)) {
                    throw new Error('The assets folder could not be created.');
                }
                if (!utils.CopyFolder(staged, ASSETS_DIR, true, true) || !assetsInstalled_()) {
                    throw new Error('The theme assets could not be copied into the profile.');
                }
                cleanupAssetsTemp_();
                assetsBusy = false;
                broadcastAssetsUpdated_();
                applyThemeAssetsUpdate_();
                fb.ShowPopupMessage('Theme assets were installed to:\n' + ASSETS_DIR +
                    '\n\nCountry flags and the kanji reading table are now available.', 'Theme Assets');
            } catch (e) {
                cleanupAssetsTemp_();
                assetsBusy = false;
                fb.ShowPopupMessage('Theme assets could not be installed.\n\n' + (e && e.message ? e.message : String(e)), 'Theme Assets');
            }
        }, function (err) {
            assetsExtractTask = null;
            const cancelled = token !== assetsRunToken || (err && err.name === 'AbortError');
            cleanupAssetsTemp_();
            assetsBusy = false;
            if (cancelled) return;
            fb.ShowPopupMessage('Theme assets could not be installed.\n\n' + (err && err.message ? err.message : String(err)), 'Theme Assets');
        });
    } catch (e) {
        cleanupAssetsTemp_();
        assetsBusy = false;
        if (token !== assetsRunToken) return;
        fb.ShowPopupMessage('Theme assets could not be installed.\n\n' + (e && e.message ? e.message : String(e)), 'Theme Assets');
    }
}

/**
 * Asks for permission to download and install the theme assets, then starts the
 * install only on an explicit Yes. Default button is No.
 * @param {boolean} auto True for the once-per-load prompt
 * @returns {void}
 */
function requestAssetsInstall_(auto) {
    if (assetsBusy) return;
    if (!themeAssetsSupported_()) {
        if (!auto) {
            fb.ShowPopupMessage('Theme assets cannot be installed because this JSplitter version does not support the required download and extraction APIs.', 'Theme Assets');
        }
        return;
    }

    const missing = !assetsInstalled_();
    let answer = 0;
    try {
        answer = utils.MessageBox(
            (missing ? 'Theme assets are missing.' : 'Theme assets are already installed.') +
            '\n\nThe panel can download them from:\n\n' + ASSETS_URL +
            '\n\nand extract them to:\n\n' + ASSETS_DIR +
            '\n\nDownload and install them now?',
            'Theme Assets', MessageBoxButtons.YesNo, MessageBoxIcon.Warning, MessageBoxDefaultButton.Button2, '', window.ID);
    } catch (e) {
        return;
    }
    if (answer !== DialogResult.Yes) return;
    startAssetsDownload_();
}

/**
 * Once-per-load check for missing theme assets. Never prompts when they exist or
 * after the question was already shown this load. If the panel is hidden, the
 * prompt waits until it becomes visible.
 * @returns {void}
 */
function checkThemeAssetsOnLoad_() {
    if (assetsPrompted) return;
    assetsPrompted = true;
    if (assetsBusy || assetsInstalled_()) return;
    if (!window.IsVisible) {
        assetsPromptPending = true;
        return;
    }
    requestAssetsInstall_(true);
}

/**
 * Reads a JSON cache file that must contain an object.
 *
 * The try/catch around these loaders only catches *syntax* errors, and JSON.parse('null')
 * succeeds - so a cache file holding `null` (truncated write, hand edit) assigned null to a map
 * that is then indexed, throwing far away from the read. ensureTopTracksAggregateLoaded() already
 * guards its shape explicitly; this applies the same rule to the rest.
 * @param {string} path Absolute file path
 * @returns {Object} Parsed object, or {} when absent, unparseable or not a plain object
 */
function readJsonObject(path) {
    if (!utils.FileExists(path)) return {};
    try {
        const parsed = JSON.parse(utils.ReadTextFile(path));
        return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (e) {
        return {};
    }
}

function loadRedirects() {
    artistRedirects = readJsonObject(REDIRECTS_PATH);
}
loadRedirects();

function saveRedirects() {
    // No folder check needed: CACHE_DIR is created at module load, so REDIRECTS_PATH's parent always exists.
    saveSortedJSON(REDIRECTS_PATH, artistRedirects);
}

/**
 * Writes a JSON cache file (pretty-printed, UTF-8 with BOM).
 * utils.WriteTextFile() reports failures through its boolean return value and never throws
 * (docs/js/foo_uie_jsplitter.js:3881), so the result must be checked — the try/catch wrappers this
 * replaces could never fire, and write failures were silently swallowed.
 * @param {string} path Absolute file path
 * @param {*} obj JSON-serializable value
 */
function saveJSON(path, obj) {
    if (!utils.WriteTextFile(path, JSON.stringify(obj, null, 3), true)) {
        debugLog('Failed to write ' + path);
    }
}

/**
 * saveJSON() with deterministically ordered keys so repeated writes produce a stable file and
 * diffs stay readable.
 * @param {string} path Absolute file path
 * @param {Object} obj Plain object to write
 */
function saveSortedJSON(path, obj) {
    const sorted = {};
    Object.keys(obj).sort().forEach(k => sorted[k] = obj[k]);
    saveJSON(path, sorted);
}

function loadCountryCodes() {
    artistCountryCodes = readJsonObject(COUNTRY_CODES_PATH);
}
loadCountryCodes();

const ART_METADATA_BLACKLIST_PATH = CACHE_DIR + 'artist_metadata_blacklist.json';
const BLACKLIST_PATH = CACHE_DIR + 'artist_blacklist.json';
const IMAGE_LIMITS_PATH = CACHE_DIR + 'artist_image_limits.json';
const DEFAULT_IMAGES_PATH = CACHE_DIR + 'artist_default_images.json';

let artistMetadataBlacklist = {};
let artistImageLimits = {};
let artistDefaultImages = {}; // Per-artist default image: artist(lower) -> imageId (file name without .jpg)

function loadImageLimits() {
    artistImageLimits = readJsonObject(IMAGE_LIMITS_PATH);
}
loadImageLimits();

function saveImageLimits() { saveJSON(IMAGE_LIMITS_PATH, artistImageLimits); }

let blacklist = {};

function loadBlacklist() {
    blacklist = readJsonObject(BLACKLIST_PATH);
}

function loadArtistMetadataBlacklist() {
    artistMetadataBlacklist = readJsonObject(ART_METADATA_BLACKLIST_PATH);
}

function saveArtistMetadataBlacklist() {
    saveSortedJSON(ART_METADATA_BLACKLIST_PATH, artistMetadataBlacklist);
}
function saveBlacklist() {
    saveSortedJSON(BLACKLIST_PATH, blacklist);
}

// Session-only, because blacklisting also deletes the cached file: a restored Last.fm image comes back
// as a fresh download, so there is nothing durable to persist. The artist is stored verbatim, matching
// the raw-keyed reads of `blacklist` elsewhere.
const MAX_BLACKLIST_UNDO = 20;
let blacklistUndoStack = []; // { artist, imageId }, most recent last

function pushBlacklistUndo(artistName, imageId) {
    blacklistUndoStack.push({ artist: artistName, imageId: imageId });
    while (blacklistUndoStack.length > MAX_BLACKLIST_UNDO) blacklistUndoStack.shift();
}

function loadDefaultImages() {
    artistDefaultImages = readJsonObject(DEFAULT_IMAGES_PATH);
}
function saveDefaultImages() {
    saveSortedJSON(DEFAULT_IMAGES_PATH, artistDefaultImages);
}

loadBlacklist();

function saveCountryCodes() {
    saveSortedJSON(COUNTRY_CODES_PATH, artistCountryCodes);
}
loadArtistMetadataBlacklist();
loadDefaultImages();

let enableAutoScroll = window.GetProperty('LastFM.EnableAutoScroll', false);
let autoScrollLoop = window.GetProperty('LastFM.AutoScrollLoop', true); // Read-only: the menu toggle (case 607) was removed in 24.9
let autoScrollSpeed = window.GetProperty('LastFM.AutoScrollSpeed', 0.5);
let autoScrollDelay = window.GetProperty('LastFM.AutoScrollDelay', 5);
let imageTopPadding = window.GetProperty('LastFM.ImageTopPadding', 0);
let showScrollProgress = window.GetProperty('LastFM.ShowScrollProgress', true);
let minimalistMode = window.GetProperty('LastFM.MinimalistMode', false);
let blurInTextMode = window.GetProperty('LastFM.BlurInTextMode', false);
let colorLoadingBarTrack = window.GetProperty('LastFM.Color.LoadingBarTrack', -1);
let usePlaceholderArt = window.GetProperty('LastFM.UsePlaceholderArt', true);
let colorLoadingBarSegment = window.GetProperty('LastFM.Color.LoadingBarSegment', -1);
let colorScrollProgress = window.GetProperty('LastFM.Color.ScrollProgress', -1);

// --- State Variables & UI Elements ---
let ww = 0, wh = 0; //
let artist = "";
let bioText = "";
let bioDeezer = "";
let bioLastfm = "";
let bioLastfmPlaceholder = false;
let bioWikipedia = "";
let bioAudioDb = "";
let mbCountry = "";
let tags = [];
let topTracks = [];
let topAlbums = []; // Top albums (up to 5): [{ name, artist, artUrl, source }] (Last.fm API, artist page, or Deezer)
let topAlbumArtImgs = {}; // artUrl -> loaded gdi.Image of the top-album art (null until downloaded/loaded)
let similarArtists = []; // New: Array to store similar artists
let artistImg = null;
let bioLines = [];
let placeholderTimer = null;
let placeholderArtRequestId = 0; // Generation token so stale album-art results are ignored.
let retryCount = 0; // New: Track retry attempts per artist

const MAX_RETRIES = 3;
let bioFontSize = window.GetProperty('LastFM.BioFontSize', 12);
let fontName = window.GetProperty('LastFM.Font.Name', 'Segoe UI Semibold|28|0');
let fontLabel = window.GetProperty('LastFM.Font.Label', 'Segoe UI Semibold|15|0');
let fontIcon = window.GetProperty('LastFM.Font.Icon', 'Segoe UI Symbol|14|0');
let fontIconBold = window.GetProperty('LastFM.Font.IconBold', 'Segoe UI Symbol|14|1');
let fontDropdownIcon = window.GetProperty('LastFM.Font.DropdownIcon', 'Segoe UI Symbol|20|0');
let fontBody = window.GetProperty('LastFM.Font.Body', '');
let fontTags = window.GetProperty('LastFM.Font.Tags', 'Segoe UI|11|2');

if (!fontBody) {
    fontBody = 'Segoe UI|' + bioFontSize + '|0';
    window.SetProperty('LastFM.Font.Body', fontBody);
}

// Font menu label, mirroring the Fonts menu in fluent-control-panel: each item carries its own
// font, so the menu needs no grayed "Current Font" header and the parent label stays plain.
function fontMenuLabel(base, spec) {
    const p = (spec || '').split('|');
    return base + '...  (' + (p[0] || 'Segoe UI') + (p[1] ? ' ' + p[1] : '') + ')';
}

// Defaults for the "Reset Fonts to Default" action (24.7). These mirror the property defaults
// above, including the Body default derived from bioFontSize.
const FONT_DEFAULT_SPECS = {
    name: 'Segoe UI Semibold|28|0',
    label: 'Segoe UI Semibold|15|0',
    body: 'Segoe UI|' + bioFontSize + '|0',
    tags: 'Segoe UI|11|2',
    icon: 'Segoe UI Symbol|14|0',
    iconBold: 'Segoe UI Symbol|14|1',
    dropdownIcon: 'Segoe UI Symbol|20|0'
};
const FONT_PROPERTY_KEYS = {
    name: 'LastFM.Font.Name',
    label: 'LastFM.Font.Label',
    body: 'LastFM.Font.Body',
    tags: 'LastFM.Font.Tags',
    icon: 'LastFM.Font.Icon',
    iconBold: 'LastFM.Font.IconBold',
    dropdownIcon: 'LastFM.Font.DropdownIcon'
};

let currentImageLoadId = 0; // New: Tracking ID for image load requests //
let focusTimer = null; // New: To debounce rapid selection changes
let multiArtists = []; // New: To track multiple artists in a tag
let currentFetchId = 0; // New: Tracking ID for fetch timeouts
let httpRequestQueue = [];
let activeHttpRequests = 0;
// Concurrent HTTP request ceiling. A brand-new artist issues roughly 8-10 requests (4 Last.fm API,
// Deezer search, Deezer bio, artist page, up to 3 gallery pages), so the previous hardcoded 4
// serialised most of them and inflated the time until metadata appeared. Raised to 6 and made
// user-configurable, like maxConcurrentImageDownloads. (25.2)
// Clamped on read: there is no menu item for this, so a hand-edited 0 or negative value made
// the processHttpQueue() guard true on entry, the queue never drained, and the panel silently
// loaded nothing at all with no error anywhere.
let maxConcurrentHttp = (function () {
    const v = Number(window.GetProperty('LastFM.MaxConcurrentHttpRequests', 6));
    return Number.isFinite(v) && v >= 1 ? Math.min(16, Math.floor(v)) : 6;
})();
// Last.fm API pacing. Free keys are throttled at roughly one request per
// second and a new artist issues four API calls, so ws.audioscrobbler.com
// gets its own token bucket (see createHostRateLimiter) while every other
// host keeps the concurrency pool above.
let lastfmApiRatePerSec = (function () {
    const v = Number(window.GetProperty('LastFM.ApiRequestsPerSec', 1));
    return Number.isFinite(v) && v >= 0.25 ? Math.min(10, v) : 1;
})();
const LASTFM_API_HOST = 'ws.audioscrobbler.com';
// www.last.fm edge pages intermittently answer bursts with a Fastly JS bot challenge
// (HTTP 200 + a ~3 KB body), so site pages get their own slower token bucket instead
// of sharing the raw concurrency pool with the other hosts.
const LASTFM_WEB_HOST = 'www.last.fm';
let lastfmWebRatePerSec = (function () {
    const v = Number(window.GetProperty('LastFM.WebRequestsPerSec', 0.5));
    return Number.isFinite(v) && v >= 0.1 ? Math.min(10, v) : 0.5;
})();
// Apple's search API allows about 20 calls per minute, so it gets its own bucket like the
// Last.fm API. The artist page has no published limit and is requested at most once per
// artist (the resolved id is cached), so a moderate pace is enough there.
const APPLE_API_HOST = 'itunes.apple.com';
const APPLE_WEB_HOST = 'music.apple.com';
let appleApiRatePerSec = (function () {
    const v = Number(window.GetProperty('LastFM.AppleRequestsPerSec', 0.34));
    return Number.isFinite(v) && v >= 0.05 ? Math.min(5, v) : 0.34;
})();
let appleWebRatePerSec = (function () {
    const v = Number(window.GetProperty('LastFM.AppleWebRequestsPerSec', 1));
    return Number.isFinite(v) && v >= 0.1 ? Math.min(10, v) : 1;
})();
// Wikipedia's API is generous but the biography fallback is one batched request per artist; a
// dedicated ~1 request/second bucket keeps it from ever crowding the primary sources.
const WIKIPEDIA_HOST = 'en.wikipedia.org';
// theaudiodb.com: free artist metadata, one search request per artist for the biography.
const AUDIODB_HOST = 'www.theaudiodb.com';
const MUSICBRAINZ_HOST = 'musicbrainz.org';
const FANART_HOST = 'webservice.fanart.tv';
// Wikipedia and TheAudioDB are APIs, not web pages, so they get a truthful panel User-Agent instead
// of the browser one used for last.fm pages. Wikimedia answers the browser User-Agent with HTTP 429
// ("We suspect this request is automated: if so, please respect our robot policy"), which is what
// kept the Wikipedia biography empty; the same URL with this User-Agent answers 200. TheAudioDB gets
// the same header for the same reason.
const BIO_API_USER_AGENT = 'ArtistProfileFoobar/30.2 (foobar2000 JSplitter panel)';
// Reactive backoff for throttled (HTTP 429/503, Last.fm JSON error 29) or
// transport-failed requests.
const MAX_HTTP_RETRIES = 5;
const HTTP_BACKOFF_BASE_MS = 1000;
const HTTP_BACKOFF_CAP_MS = 60000;
// Bot-challenge episodes are not transient: the edge either answers with the ~3 KB challenge body or,
// once the client is flagged outright, with a hard 403/406, and neither clears up by retrying. The
// challenge budget is therefore deliberately small — a couple of probes per request — and the host
// breaker below takes over from there. Challenges keep their own counter and slower ramp so a
// challenge streak cannot starve the throttle/transport budget.
const CHALLENGE_MAX_RETRIES = 2;
const CHALLENGE_BACKOFF_BASE_MS = 15000;

// --- www.last.fm block breaker ---
// A flagged client is challenged on every HTML page it requests. Without a breaker the panel
// re-queued the artist page plus up to three /+images pages on every artist switch, each one retried
// a few times, indefinitely — minutes of doomed work per artist and a gallery that never fills.
// The streak counts DISTINCT pages refused, not raw responses: a retry of a page already counted is
// the same incident, so the threshold is not silently satisfied by one request's retry ladder. Two
// different pages refused back-to-back (the artist page and the gallery page it chains) is the
// signature of a flagged client. At that point the host is parked for LASTFM_BLOCK_COOLDOWN_MS and
// queueHttpRequest() drops its page tasks at the door. The image CDN (lastfm.freetls.fastly.net) and
// the API (ws.audioscrobbler.com) are never blocked and keep working, so Apple/Deezer/Last.fm-API
// data is unaffected throughout.
const LASTFM_BLOCK_THRESHOLD = 2;
const LASTFM_BLOCK_COOLDOWN_MS = 30 * 60 * 1000;
let lastfmBlockStreak = 0;
let lastfmBlockedUntil = 0;
let lastfmBlockUrls = new Set(); // distinct URLs blocked in the current streak

// Hashes whose download failed this session. Deleted/removed uploads 404 rather than serving a
// placeholder, so without this a re-scrape re-requests the same dead file forever.
const deadLastfmHashes = new Set();

// Per-artist throttle for *automatic* re-scrapes. An artist with genuinely no usable images, or one
// whose scrape was beaten by the breaker, used to be re-scraped on every single visit. The
// user-initiated paths (Refresh Artist Data, image-limit changes, blacklisting a picture) bypass it.
const SCRAPE_RETRY_COOLDOWN_MS = 10 * 60 * 1000;
const scrapeAttemptTimes = new Map();
// Automatic scrape exhaustion: once a Last.fm scrape finds zero usable images for an artist,
// skip automatic re-scrapes for 24 hours. User-initiated Refresh Artist Data always bypasses.
const EXHAUSTION_EXPIRY_MS = 24 * 60 * 60 * 1000;
let exhaustedArtists = new Map(); // artistKey (lowercase) -> timestamp of exhaustion
let scrapeSessions = new Map();   // artistKey -> { pending: number, hasImages: boolean }
let httpRetryTimers = [];
let scrollY = 0;
let isLoadingMetadata = false;
let showLoadingSpinner = window.GetProperty('LastFM.ShowLoadingSpinner', true); //
let hoverAccentEnabled = window.GetProperty('LastFM.HoverAccentColor', true); //
let albumArtAccent = null; // Opaque RGB accent of the current track's album art, or null.
let albumArtAccentRequestId = 0;
let loadingAngle = 0;
let loadingTimer = null;
let autoScrapeHandles = null; // Snapshot of tracks for batch update during auto-scrape
let isDragging = false;
let autoScrapeQueue = [];
let isAutoScraping = false;
let autoScrapeDelay = window.GetProperty('LastFM.AutoScrapeDelay', 5); // seconds
let autoScrapeCurrent = 0; // New: Current item being processed in auto-scrape
let autoScrapeTotal = 0; // New: Total items in auto-scrape queue
let autoScrapeTimer = null;
let autoScrapeStopButtonRect = { x: 0, y: 0, w: 0, h: 0 };
let isAutoScrapeStopButtonHovered = false;
const AUTO_SCRAPE_BAR_HEIGHT = 10;
const AUTO_SCRAPE_STOP_BUTTON_WIDTH = 58;
const AUTO_SCRAPE_STOP_BUTTON_GAP = 8;
const AUTO_SCRAPE_CONTROL_MARGIN = 10;
let maxConcurrentImageDownloads = window.GetProperty('LastFM.MaxConcurrentImageDownloads', 3); // New: Limit concurrent image downloads

let dragLastY = 0;
let dragStartMouseY = 0; // Y where the current scroll-drag started (fixed in 23.1)
let dragStartScrollY = 0;
let targetScrollY = 0;
let scrollVelocity = 0;
let smoothScrollTimer = null;
let animatedImgH = -1; // New: Current animated height for image area
let imgAnimTimer = null; // New: Timer for image height animation
let loadingBarPos = window.GetProperty('LastFM.LoadingBarPos', 2); // 0: Top, 1: Above Name, 2: Below Image, 3: Bottom
let birthday = ""; // New: Artist birthday //
let age = ""; // New: Artist age
let foundedIn = "";
let yearsActive = "";
let totalContentH = 0;
let blurredArtistImg = null; // New: For blurred background image
let placeholderImg = null; // Declare placeholder image globally
const ALBUM_ART_GALLERY_PATH = '__album_art__'; // Virtual gallery entry for the current track's album art
let albumArtGallerySelected = false; // True once the user explicitly navigates to the album-art entry
let hoverTrackIdx = -1; //
let hoverAlbumIdx = -1; // 25.6: hovered Top Albums cover (draws the zoom + accent title)
let hoverSimilarIdx = -1;
let hoverBtnType = -1; // 1: Play, 2: Add
let m_x = -1, m_y = -1; // New: Mouse position tracking
let galleryIndex = 0; // New: Current index in image gallery
let artistImagePaths = []; // New: List of local image paths for the gallery
let artistImageSources = []; // New: Parallel to artistImagePaths; 'apple' | 'deezer' | 'lastfm' | 'local' for the current image source
let useTrackLocalImages = window.GetProperty('LastFM.UseTrackLocalImages', true); // Scan the current track's folder (one level deep) for local images and use them as gallery images, ahead of downloaded art
let currentTrackDir = null;          // Parent folder of the current track (trailing '\'); NULL for streams/ non-file handles
let lastTrackDirKey = null;          // Memoization key for scanLocalTrackImages()
let localImageScanCache = [];        // Paths from the last scan of currentTrackDir
let hoverNavBtn = -1; // -1: none, 0: prev, 1: next, 3: dropdown
let trackListStartY = 0; // Y-coordinate where top tracks start rendering
let bioStartY = 0; //
let similarArtistsStartY = 0;
let tagRects = []; // New: Cache for tag bounding boxes to optimize hit-testing
let tagsStartY = 0;
let isInitialized = false; // New: Flag to defer startup processing
let headerLayout = {
    nameWidth: 0,
    totalHeaderW: 0,
    nameX: 0
};
// Global fallback for artists with no per-artist limit (artist_image_limits.json). Read-only: the
// "Global Image Limit" prompt is gone, but existing users' stored value still applies.
let galleryLimit = window.GetProperty('LastFM.GalleryLimit', 5); // 0 for unlimited, 1-20 for per-artist limit
let themeMode = Number(window.GetProperty('LastFM.ThemeMode', 2)); // 0: Dark, 1: Light, 2: System
let selectionStart = -1;
let selectionEnd = -1;
let isSelectingText = false;
let galleryAutoCycleInterval = window.GetProperty('LastFM.GalleryAutoCycleInterval', 10); // 0 for disabled, in seconds
let enableSlideshow = window.GetProperty('LastFM.EnableSlideshow', true); // Toggle for the image gallery slideshow (auto-cycle)
let autoScrollStartTime = 0;
//
// Caching for artist data (JSON), keyed by CRC32 of the artist name.
// Bounded: a long session that scrolls a playlist accumulates one full API JSON blob per artist,
// so the oldest entries are evicted once the cap is reached (see touchArtistDataCache).
const ARTIST_DATA_CACHE_MAX = 64;
const artistDataCacheOrder = [];
let artistDataCache = {};
/**
 * Last JSON string successfully written to disk per cacheKey. A new artist produces several responses
 * (info / tracks / albums / similar / Deezer) that each call saveArtistDataCache(), and rewriting an
 * unchanged (monotonically growing) file is pure disk churn — the reported high-I/O symptom (25.3).
 * Skipping the write is safe: a consumer only needs to see the file change when the content changes.
 */
const artistDataCacheWritten = new Map();
/**
 * Registers an artist cache entry and evicts the oldest one past ARTIST_DATA_CACHE_MAX.
 * Must be called for every artistDataCache[key] assignment.
 * @param {string|number} cacheKey CRC32 key used in artistDataCache
 */
function touchArtistDataCache(cacheKey) {
    if (Object.prototype.hasOwnProperty.call(artistDataCache, cacheKey)) return;
    artistDataCache[cacheKey] = undefined;
    artistDataCacheOrder.push(cacheKey);
    while (artistDataCacheOrder.length > ARTIST_DATA_CACHE_MAX) {
        const evicted = artistDataCacheOrder.shift();
        delete artistDataCache[evicted];
        // The written-JSON shadow has to be evicted with the entry it belongs to. It was only
        // cleared on a forced refresh or unload, so it grew by one 50-200 KB string per artist
        // ever visited - against the 1024 MB main-thread heap shared by every panel.
        artistDataCacheWritten.delete(evicted);
    }
}

/**
 * Returns the artistDataCache entry for a CRC32 key, creating an empty stub if absent.
 * Every cache-key assignment goes through here so the eviction order stays complete.
 * @param {string|number} cacheKey CRC32 key used in artistDataCache
 * @param {Object} [seed] Fields to initialize a newly created entry with
 * @returns {Object} The (existing or newly created) cache entry
 */
function getArtistDataCacheEntry(cacheKey, seed) {
    let entry = artistDataCache[cacheKey];
    if (!entry) {
        entry = seed || { artistInfo: null, topTracks: null };
        // touchArtistDataCache() early-returns when the key is already present, so it must run BEFORE
        // the assignment. Called after, it was a silent no-op and the key never entered
        // artistDataCacheOrder, so ARTIST_DATA_CACHE_MAX never evicted anything (25.1).
        touchArtistDataCache(cacheKey);
        artistDataCache[cacheKey] = entry;
    }
    return entry;
}

/**
 * Drops an artist's cache entry and its eviction-order slot.
 * @param {string|number} cacheKey CRC32 key used in artistDataCache
 */
function dropArtistDataCache(cacheKey) {
    if (!artistDataCache[cacheKey]) return;
    delete artistDataCache[cacheKey];
    artistDataCacheWritten.delete(cacheKey);
    const idx = artistDataCacheOrder.indexOf(cacheKey);
    if (idx !== -1) artistDataCacheOrder.splice(idx, 1);
}
// --- Shared "Artist Top Tracks" ★ index (consumed by 2nd Playlist) ---
// A single consolidated JSON object keyed by canonical artist name -> array of canonical track
// names. 2nd Playlist reads this one small file instead of globbing/parsing every per-artist JSON.
//
// The FILE is the sole delivery path for cross-panel propagation: 2nd Playlist's file size +
    // last-modified stamp poll (its pollTopTracksAggregate) reconciles every change. Do not add a
    // BroadcastChannel announcement — it was tried in 25.8 and removed, because the data changes
    // on the order of days and the latency it bought was worth nothing.
// Because the stamp poll is the only path, a write must actually change the file — an unchanged
// size/mtime pair means a missed update on the consumer side.
// Normalization is identical on both sides so library rows match reliably.
const TOP_TRACKS_INDEX_PATH = CACHE_DIR + '_top_tracks_index.json';
let topTracksAggregate = null;
let topTracksAggregateLoaded = false;
function ensureTopTracksAggregateLoaded() {
    if (topTracksAggregateLoaded) return;
    topTracksAggregateLoaded = true;
    try {
        if (utils.IsFile(TOP_TRACKS_INDEX_PATH)) {
            // utils.WriteTextFile defaults write_bom to true; utils.ReadTextFile strips a matching
            // UTF BOM (docs/js/foo_uie_jsplitter.js:3444), so both panels read this file cleanly.
            const data = JSON.parse(utils.ReadTextFile(TOP_TRACKS_INDEX_PATH));
            if (data && typeof data === 'object') topTracksAggregate = data;
        }
    } catch (e) { /* non-fatal */ }
}
// The aggregate is updated in memory immediately, but the disk write is DEBOUNCED: auto-scrape
// updates many artists back-to-back, and writing the whole growing file once per artist is
// cumulative O(n²) work that stalls the UI. Coalescing to one write per burst keeps the producer
// responsive. utils.WriteTextFile returns false on failure rather than throwing, and the write is
// non-fatal either way — consumers fall back to the per-artist JSON files.
let topTracksPublishTimer = null;
let topTracksPublishDirty = false;
const TOP_TRACKS_PUBLISH_DELAY = 400;

/**
 * Writes the pending ★ index to disk, if a flush is actually due.
 * Split out from the timer so on_script_unload can drain a pending write synchronously instead of
 * losing it.
 */
function writeTopTracksIndexNow() {
    if (!topTracksPublishDirty) return;
    topTracksPublishDirty = false;
    // Compact entries written before the empty-list guard above: consumers skip them anyway, so
    // dropping them only shrinks the file every panel reads whole. Iterating and deleting the
    // current key during for...in is well-defined, and a never-loaded aggregate is null-safe here.
    if (topTracksAggregate) {
        for (const k in topTracksAggregate) {
            if (!Array.isArray(topTracksAggregate[k]) || !topTracksAggregate[k].length) {
                delete topTracksAggregate[k];
            }
        }
    }
    if (!utils.WriteTextFile(TOP_TRACKS_INDEX_PATH, JSON.stringify(topTracksAggregate || {}))) {
        debugLog('Failed to write ' + TOP_TRACKS_INDEX_PATH);
    }
}
/**
 * Schedules the (debounced) flush of the ★ index to disk once a scrape/update burst settles.
 */
function flushTopTracksIndex() {
    if (topTracksPublishTimer) window.ClearTimeout(topTracksPublishTimer);
    topTracksPublishTimer = window.SetTimeout(() => {
        topTracksPublishTimer = null;
        writeTopTracksIndexNow();
    }, TOP_TRACKS_PUBLISH_DELAY);
}

/**
 * Canonical artist key. Kept byte-identical to the helper in 2ndPlaylist.js so both
 * panels normalize the same way: primary artist (first multi-value token),
 * "feat./ft./featuring/with/pres./vs." stripped, lowercase, punctuation collapsed,
 * & folded to "and".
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
 * Canonical title key. Kept byte-identical to the helper in 2ndPlaylist.js.
 * Lowercases, strips parentheticals, and collapses punctuation to single spaces.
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

// Canonical spellings for Last.fm tags that are acronyms or abbreviations. Last.fm returns these
// fully lowercased ("edm", "r&b", "uk garage"); plain Title Case would mangle them into
// "Edm", "R&b", "Uk Garage".
const GENRE_TAG_CANONICAL = {
    'metal': 'Metal', // explicitly requested mapping
    'edm': 'EDM',
    'r&b': 'R&B',
    'rnb': 'R&B',
    'uk': 'UK',
    'us': 'US',
    'usa': 'USA',
    'dj': 'DJ',
    'mc': 'MC',
    'lp': 'LP',
    'ep': 'EP',
    'dnb': 'DNB',
    'idm': 'IDM',
    'nbm': 'NBM',
    'tv': 'TV',
    'mtv': 'MTV'
};

/**
 * Normalizes a Last.fm genre tag for display and for writing to track metadata.
 * Tags that already carry an uppercase character keep their Last.fm casing ("UK Garage",
 * "Progressive Rock", "R&B"). Fully-lowercase tags are normalized word by word: each token resolves
 * through GENRE_TAG_CANONICAL first ("uk garage" -> "UK Garage", "r&b" -> "R&B"), otherwise its
 * first character is raised ("metal" -> "Metal", "nu metal" -> "Nu Metal"). Hyphens and apostrophes
 * inside a word are left alone ("singer-songwriter" -> "Singer-Songwriter", "don't" -> "Don't").
 * @param {string} tag - Raw tag from the Last.fm API or the JSON cache
 * @returns {string} Normalized tag; '' for non-string or empty input
 */
function normalizeGenreTag(tag) {
    if (typeof tag !== 'string') return '';
    const t = tag.trim();
    if (!t) return '';
    if (t !== t.toLowerCase()) return t; // deliberate casing, leave untouched
    return t.replace(/\S+/g, w => GENRE_TAG_CANONICAL[w.toLowerCase()] || (w.charAt(0).toUpperCase() + w.slice(1)));
}

/**
 * Writes the per-artist metadata cache (compact JSON — one file per artist, so size matters).
 * Returns true when the write succeeded; utils.WriteTextFile never throws, so an ignored
 * boolean here means a silently dropped cache.
 * @param {string} artistName Artist the cache belongs to
 * @param {string|number} cacheKey CRC32 key used in artistDataCache
 * @returns {boolean} true on success
 */
function saveArtistDataCache(artistName, cacheKey) {
    const entry = artistDataCache[cacheKey];
    if (!entry) return false;
    const path = getArtistDataPath(artistName);
    const serialized = JSON.stringify(entry);
    // Skip the disk write when the entry is byte-identical to the last persisted snapshot (25.3).
    // Returning true keeps the caller's contract ("the cache is on disk") — it just already is.
    if (artistDataCacheWritten.get(cacheKey) === serialized) return true;
    if (!utils.WriteTextFile(path, serialized, true)) {
        debugLog('Failed to write artist cache: ' + path);
        return false;
    }
    artistDataCacheWritten.set(cacheKey, serialized);
    return true;
}

/**
 * Publishes (updates) this artist's entry in the shared aggregated ★ index, which consumer panels
 * pick up through their file size/timestamp stamp poll. The write is non-fatal: consumers fall back
 * to the per-artist JSON files.
 *
 * When this artist's entry already matches what the aggregate holds, nothing is marked dirty and no
 * write is scheduled at all. Cache hits are the common path after a restart, and rewriting an
 * unchanged (and monotonically growing) file once per artist navigation is pure cost — while
 * skipping it is safe, because a consumer only needs to see a change when the content really changed.
 * @param {string|number} cacheKey - CRC32 key used in artistDataCache
 */
function publishTopTracksIndexEntry(cacheKey) {
    ensureTopTracksAggregateLoaded();
    const cached = artistDataCache[cacheKey];
    const artistInfoName = cached && cached.artistInfo && cached.artistInfo.name;
    if (!artistInfoName) return;
    const tracks = (cached && cached.topTracks && cached.topTracks.track) || [];
    if (typeof topTracksAggregate !== 'object' || topTracksAggregate === null) topTracksAggregate = {};
    const key = topTrackArtistKey(artistInfoName);
    const next = tracks.map(t => topTrackTitleKey(t && t.name ? t.name : t));
    // An artist with no top tracks must not create an entry: consumers skip empty lists, so such a
    // key is dead weight that every panel still carries in the file it reads whole.
    if (!next.length) return;
    const existing = topTracksAggregate[key];
    if (Array.isArray(existing) && existing.length === next.length && next.every((v, i) => v === existing[i])) return;
    topTracksAggregate[key] = next;
    topTracksPublishDirty = true;
    flushTopTracksIndex();
}

let flagImg = null;
let flagW = 0;
let flagH = 22;
// Hover zoom for the flag (28.6). The flag is small, so the factor is generous; the drawn rect
// grows around its own center and the isOverFlag() hit area is left untouched, so the
// click-to-edit and middle-click targets cannot drift the way drawn/hit geometry has before.
const FLAG_HOVER_ZOOM = 1.1;
let bioFlagTimer = null; // Pending deferred biography-analysis flag lookup (see updateFlag priority 4)
let followSelection = window.GetProperty('LastFM.FollowSelection', false);
let imageMode = window.GetProperty('LastFM.ImageMode', 2); // 0: Fit, 1: Fill (Center), 2: Fill (Top) //
let showScalingButton = window.GetProperty('LastFM.ShowImageScalingButton', false); // New: Toggle for bottom-right Image Scaling button
let hoverScalingBtn = false; // New: Hover state for the bottom-right Image Scaling button
let scalingBtnRect = { x: 0, y: 0, w: 0, h: 0 }; // New: Hit-test rect for the Image Scaling button
let scalingBtnPos = window.GetProperty('LastFM.ScalingButtonPos', 3); // New: 0:TL, 1:TR, 2:BL, 3:BR
let scalingToastText = ""; // New: Transient label (scaling-mode name, or a short status notice)
let scalingToastStart = 0; // New: Timestamp when the toast was shown
let scalingToastTimer = null; // New: Fade/repaint timer for the toast
let scalingToastDuration = 1500; // New: How long the current toast stays up, in ms
const SCALING_TOAST_MS = 1500; // New: Toast duration in milliseconds
const STATUS_TOAST_MS = 5000;  // New: Longer duration for status notices (readable at a glance)
// One-click heights for the "Preset Height" submenu; anything else goes through "Custom...".
const FIXED_HEIGHT_PRESETS = [300, 400, 500, 600, 800];
let autoHideControls = window.GetProperty('LastFM.AutoHideGalleryControls', true); // New: Fade gallery controls (Deezer badge + scaling button) when idle
let controlFadeAlpha = autoHideControls ? 0 : 255; // New: Current opacity (0-255) for auto-hidden gallery controls
let lastPanelActivity = 0; // New: Timestamp of last mouse activity inside the panel
let uiFadeTimer = null; // New: Ramp timer for controlFadeAlpha
const AUTO_HIDE_IDLE_MS = 1500; // New: Idle delay before gallery controls fade out

// Scales a base alpha by the current fade multiplier (0-255).
function fadeAlpha(base) { return Math.round(base * controlFadeAlpha / 255); }
// Builds an RGBA color from a packed RGB plus a fade-scaled alpha.
function controlColor(c, baseAlpha) { return RGBA((c >> 16) & 255, (c >> 8) & 255, c & 255, fadeAlpha(baseAlpha)); }

let compactMode = window.GetProperty('LastFM.CompactMode', false);
let deactivateOnInvisibility = window.GetProperty('LastFM.DeactivateOnInvisibility', true);
let textMode = window.GetProperty('LastFM.TextMode', false);
let swapTracksAndBio = window.GetProperty('LastFM.SwapTracksAndBio', false);
let pendingUpdate = null;
let enableGallery = window.GetProperty('LastFM.EnableGallery', true); // New: Toggle for gallery feature
let enableImageCrossfade = window.GetProperty('LastFM.EnableImageCrossfade', true); // New: Toggle for image cross-fade
let showImageSourceBadge = window.GetProperty('LastFM.ShowImageSourceBadge', true); // Toggle for the Apple/Deezer/Last.fm corner badge in the gallery
let fixedImageHeight = window.GetProperty('LastFM.FixedImageHeight', true);
let imageDownloadQueue = []; // New: Queue for image downloads
let activeImageDownloads = {}; // New: Map of path -> artistName for active image downloads
let imageHeightFixedVal = window.GetProperty('LastFM.ImageHeightFixedVal', 500);
// Max height for fill mode as a percentage. Read-only: the "Image Height Limit %" prompt is gone,
// but existing users' stored value still applies.
let imageFillMaxHeightPct = window.GetProperty('LastFM.ImageFillMaxHeightPct', 50); //
let enableBlurredBackground = window.GetProperty('LastFM.EnableBlurredBackground', true); // New: Toggle for blurred background
let useAlbumArtBlurSource = window.GetProperty('LastFM.UseAlbumArtAsBlurSource', true); // Prefer album art over the artist gallery image as the blur source
let enableBackgroundOverlay = window.GetProperty('LastFM.EnableBackgroundOverlay', true); // New: Toggle for background overlay
let backgroundOverlayOpacity = window.GetProperty('LastFM.BackgroundOverlayOpacity', 120); // New: Opacity for background overlay (0-255)
let blurredBackgroundOpacity = window.GetProperty('LastFM.BlurredBackgroundOpacity', 155); // New: Opacity for blurred background (0-255)
let blurredBackgroundRadius = window.GetProperty('LastFM.BlurredBackgroundRadius', 50); // New: Blur radius (2-254)
let showGenreTags = window.GetProperty('LastFM.ShowGenreTags', true); // New: Toggle for genre tags
let showFoundedIn = window.GetProperty('LastFM.ShowFoundedIn', true); // New: Toggle for founded in
let showBirthday = window.GetProperty('LastFM.ShowBirthday', true); // New: Toggle for birthday
let showAge = window.GetProperty('LastFM.ShowAge', true); // New: Toggle for age
let showYearsActive = window.GetProperty('LastFM.ShowYearsActive', true); // New: Toggle for years active //
let showTopTracks = window.GetProperty('LastFM.ShowTopTracks', true); // New: Toggle for top tracks
let topTracksLayout = window.GetProperty('LastFM.TopTracksLayout', 0); // 0: Unified/Merged, 1: Vertical Stack, 2: Horizontal Split
let textAlign = window.GetProperty('LastFM.TextAlign', 0); // 0: Left, 1: Center, 2: Right
// GDI draw-text horizontal alignment flag (DT_LEFT=0, DT_CENTER=1, DT_RIGHT=2).
function textAlignFlag() { return (textAlign === 1) ? 1 : (textAlign === 2 ? 2 : 0); }
// Dedicated alignment (23.0) for the header metadata block (flag, artist name, genre tags and
// the Founded/Age/Years Active lines). -1 follows the general Text Alignment setting.
let headerAlign = window.GetProperty('LastFM.HeaderAlign', 1); // Default: Center (23.2). -1: Follow Text Alignment, 0: Left, 1: Center, 2: Right
// GDI draw-text horizontal alignment flag for the header block.
function headerAlignFlag() { return (headerAlign === -1) ? textAlignFlag() : headerAlign; }
let showTopAlbums = window.GetProperty('LastFM.ShowTopAlbums', true); // Toggle for the top albums section
let topAlbumNamesRight = window.GetProperty('LastFM.TopAlbumNamesRight', false); // false: name below art; true: name to the right of art
let topAlbumCenter = window.GetProperty('LastFM.TopAlbumCenter', false); // Center the top album art block within the albums column / available width (23.0, re-scoped to the column in 24.4)
let topAlbumsPosition = window.GetProperty('LastFM.TopAlbumsPosition', 0); // 0: Below Top Tracks, 1: Left of Top Tracks, 2: Right of Top Tracks (24.4)
let topTracksLimit = window.GetProperty('LastFM.TopTracksLimit', 10); // Max top tracks displayed (1-20) (23.0)
let topAlbumsLimit = window.GetProperty('LastFM.TopAlbumsLimit', 3); // Max top albums displayed (1-3) (23.0)
let showSimilarArtists = window.GetProperty('LastFM.ShowSimilarArtists', true); // Read-only: the menu toggle (case 37) was removed in 24.9
let showFullBiography = window.GetProperty('LastFM.ShowFullBiography', true); // New: Toggle for full biography content
let galleryCycleTimer = null;
let galleryFadeTimer = null; // New: Timer for cross-fade animation
let galleryFadeOpacity = 1.0; // New: Current opacity for fading image
let galleryTransitioningImg = null; // New: Holds the image currently fading out

// --- Filmstrip / Thumbnail Preview (Gallery) ---
// 0: Off, 1: Top, 2: Bottom, 3: Left, 4: Right, 5: Overlay (on top of the active gallery image)
let filmstripMode = window.GetProperty('LastFM.FilmstripMode', 2);
let filmstripShape = window.GetProperty('LastFM.FilmstripShape', 0); // 0: Square, 1: Circular thumbnails
// Overlay edge when filmstripMode === FILMSTRIP_MODE_OVERLAY: 0: Top, 1: Bottom, 2: Left, 3: Right
let filmstripOverlayPos = window.GetProperty('LastFM.FilmstripOverlayPos', 1);
let filmstripThumbSize = window.GetProperty('LastFM.FilmstripThumbSize', 64); // Thumbnail box size in px (clamped 32-160)
// When true (Top/Bottom/Overlay-horizontal modes only), thumbnails scale up responsively to span the band
// but never exceed filmstripThumbSize. When false, thumbnails are always exactly the configured Thumb Size.
let filmstripFillWidth = window.GetProperty('LastFM.FilmstripFillWidth', false);
// When true, each square/circular thumbnail covers (center-crops) its SxS box instead of letterboxing.
let filmstripFill = window.GetProperty('LastFM.FilmstripFill', true);
let filmstripScroll = 0; // Pixel scroll offset for the filmstrip (horizontal for Top/Bottom/Overlay, vertical for Left/Right)
let filmstripRect = { x: 0, y: 0, w: 0, h: 0 }; // Fixed panel-space rect of the filmstrip (no scrollY)
let hoverFilmstripIdx = -1; // Hovered thumbnail index in the filmstrip
let isOverFilmstrip = false; // True while a filmstrip click/drag is in progress
const thumbCache = new Map(); // path -> gdi.Image, lazily loaded thumbnails for the filmstrip
const FILMSTRIP_GAP = 6; // Gap between thumbnails and strip padding
const FILMSTRIP_HOVER_ZOOM = 1.18; // Hover zoom factor for filmstrip thumbnails
const FILMSTRIP_MODE_OFF = 0, FILMSTRIP_MODE_TOP = 1, FILMSTRIP_MODE_BOTTOM = 2, FILMSTRIP_MODE_LEFT = 3, FILMSTRIP_MODE_RIGHT = 4, FILMSTRIP_MODE_OVERLAY = 5;

// --- Data Source Integration State Variables ---
let deezerArtistIdCache = {}; // Persistent cache: artistName -> deezerId
const DEEZER_CACHE_DIR = fb.ProfilePath + 'cache\\deezer_artists\\';
const DEEZER_DATA_CACHE_DIR = DEEZER_CACHE_DIR + 'data\\';
const DEEZER_IMAGE_CACHE_DIR = DEEZER_CACHE_DIR + 'images\\';
const DEEZER_ID_CACHE_PATH = DEEZER_CACHE_DIR + 'deezer_ids.json';
let deezerData = {
    artistImg: null,
    bio: '',
    topTrack: '',
    topTracks: [],
    albums: [],
    similarArtists: []
};

function loadDeezerIdCache() {
    deezerArtistIdCache = readJsonObject(DEEZER_ID_CACHE_PATH);
}
loadDeezerIdCache();

function saveDeezerIdCache() {
    saveSortedJSON(DEEZER_ID_CACHE_PATH, deezerArtistIdCache);
}

// Ensure Deezer cache directories exist
if (!utils.IsDirectory(DEEZER_CACHE_DIR)) {
    utils.CreateFolder(DEEZER_CACHE_DIR);
    debugLog("Created Deezer cache directory: " + DEEZER_CACHE_DIR);
}
if (!utils.IsDirectory(DEEZER_DATA_CACHE_DIR)) {
    utils.CreateFolder(DEEZER_DATA_CACHE_DIR);
}
if (!utils.IsDirectory(DEEZER_IMAGE_CACHE_DIR)) {
    utils.CreateFolder(DEEZER_IMAGE_CACHE_DIR);
}

// --- Apple Music portrait source ---
// Apple is the PRIMARY gallery image whenever a portrait resolves. Unlike Deezer, Apple has no
// keyless "artist by name" metadata API: the iTunes Search API returns only the numeric artistId
// (and no artwork at all), so the portrait comes from the artist page's og:image, which Apple's
// image service will re-render at any requested size. That makes this a two-request chain (search
// then page) followed by the image download, all cached on disk exactly like a Deezer portrait.
//
// Verified behavior this relies on:
//   * the page URL slug is ignored, so only {cc} and {artistId} matter;
//   * the search API is capped at roughly 20 calls/minute, hence its own rate limiter;
//   * the og:image size segment can be rewritten, and '{W}x{H}bb' yields the square photo while
//     'cw' returns the app's circular avatar;
//   * artists missing from the US storefront are found in the JP one, so the storefront is tried
//     in that order and the successful one is cached alongside the id.
let appleArtistIdCache = {}; // Persistent cache: artist(lower) -> { id, cc }
const APPLE_CACHE_DIR = fb.ProfilePath + 'cache\\apple_artists\\';
const APPLE_DATA_CACHE_DIR = APPLE_CACHE_DIR + 'data\\';
const APPLE_IMAGE_CACHE_DIR = APPLE_CACHE_DIR + 'images\\';
const APPLE_ID_CACHE_PATH = APPLE_CACHE_DIR + 'apple_ids.json';
// How long an "Apple has no artist image for this name" result is trusted before the search is
// retried. Without it, every single visit to such an artist re-issued two search requests.
const APPLE_NOT_FOUND_TTL_MS = 30 * 24 * 60 * 60 * 1000;
let applePortraitEnabled = window.GetProperty('LastFM.ApplePortraitEnabled', true);

function loadAppleIdCache() {
    appleArtistIdCache = readJsonObject(APPLE_ID_CACHE_PATH);
}
loadAppleIdCache();

function saveAppleIdCache() {
    saveSortedJSON(APPLE_ID_CACHE_PATH, appleArtistIdCache);
}

// Ensure Apple cache directories exist
if (!utils.IsDirectory(APPLE_CACHE_DIR)) {
    utils.CreateFolder(APPLE_CACHE_DIR);
    debugLog("Created Apple cache directory: " + APPLE_CACHE_DIR);
}
if (!utils.IsDirectory(APPLE_DATA_CACHE_DIR)) {
    utils.CreateFolder(APPLE_DATA_CACHE_DIR);
}
if (!utils.IsDirectory(APPLE_IMAGE_CACHE_DIR)) {
    utils.CreateFolder(APPLE_IMAGE_CACHE_DIR);
}

// --- TheAudioDB and fanart.tv image caches ---
// Both sources use one folder per artist, like the Apple and Deezer image caches.
const AUDIODB_CACHE_DIR = fb.ProfilePath + 'cache\\audiodb_artists\\';
const AUDIODB_IMAGE_CACHE_DIR = AUDIODB_CACHE_DIR + 'images\\';
const FANART_CACHE_DIR = fb.ProfilePath + 'cache\\fanart_artists\\';
const FANART_IMAGE_CACHE_DIR = FANART_CACHE_DIR + 'images\\';
if (!utils.IsDirectory(AUDIODB_CACHE_DIR)) {
    try { utils.CreateFolder(AUDIODB_CACHE_DIR); } catch (e) {}
}
if (!utils.IsDirectory(AUDIODB_IMAGE_CACHE_DIR)) {
    try { utils.CreateFolder(AUDIODB_IMAGE_CACHE_DIR); } catch (e) {}
}
if (!utils.IsDirectory(FANART_CACHE_DIR)) {
    try { utils.CreateFolder(FANART_CACHE_DIR); } catch (e) {}
}
if (!utils.IsDirectory(FANART_IMAGE_CACHE_DIR)) {
    try { utils.CreateFolder(FANART_IMAGE_CACHE_DIR); } catch (e) {}
}

// --- Wikipedia biography fallback cache ---
// Only successful biographies and definitive not-found results are persisted, so a visit never
// repeats the batched lookup once an artist has been checked.
const WIKIPEDIA_CACHE_DIR = fb.ProfilePath + 'cache\\wikipedia_artists\\';
const WIKIPEDIA_DATA_CACHE_DIR = WIKIPEDIA_CACHE_DIR + 'data\\';
if (!utils.IsDirectory(WIKIPEDIA_CACHE_DIR)) {
    utils.CreateFolder(WIKIPEDIA_CACHE_DIR);
}
if (!utils.IsDirectory(WIKIPEDIA_DATA_CACHE_DIR)) {
    utils.CreateFolder(WIKIPEDIA_DATA_CACHE_DIR);
}

// Helper to get Deezer data cache path for an artist
function getDeezerDataPath(artistName) {
    return getArtistIdentity(artistName).deezerDataPath;
}

// Helper to get Deezer image folder path for an artist
function getDeezerImageFolderPath(artistName) {
    return getArtistIdentity(artistName).deezerImageFolder;
}

// Helper to get Apple data cache path for an artist
function getAppleDataPath(artistName) {
    return getArtistIdentity(artistName).appleDataPath;
}

// Helper to get Apple image folder path for an artist
function getAppleImageFolderPath(artistName) {
    return getArtistIdentity(artistName).appleImageFolder;
}

// Helper to get TheAudioDB image folder path for an artist
function getAudioDbImageFolderPath(artistName) {
    return getArtistIdentity(artistName).audioDbImageFolder;
}

// Helper to get fanart.tv image folder path for an artist
function getFanartImageFolderPath(artistName) {
    return getArtistIdentity(artistName).fanartImageFolder;
}

//
// Physics constants for smooth scrolling
const friction = 0.85; // How quickly velocity decays (0.0 to 1.0)
const snapSpeed = 0.2; // How quickly scrollY snaps to targetScrollY when velocity is low

// Tracking in-flight HTTP requests.
// Responses are routed by activeHttpTasks[requestId].taskData.type, never by a module-level
// "current info task" id: such a global is overwritten on every dequeue, so an artist switch
// mid-flight made the outgoing artist's reply match no branch and fall through to
// saveArtistDataCache() with the null seed from getArtistDataCacheEntry() - overwriting a
// previously complete on-disk cache with empty data.
let activeHttpTasks = new Map(); // requestId -> { requestId, task, taskData, cancelled }
let nextHttpRequestId = 0;

const fonts = {
    name: null,
    label: null,
    icon: null,
    iconBold: null,
    dropdownIcon: null,
    body: null,
    tags: null
};

// Declared here rather than next to getScalingIconFont() so buildFonts() can call it: a top-level
// call above these declarations would put them in their temporal dead zone.
let scalingIconFont = null; // Cached, larger icon font for the Image Scaling button
let scalingIconFontAttempted = false;

// Per-slot "already tried" flags. `gdi.Font` returns null when the font is missing OR when the Windows
// font-object limit is hit (`docs/js/foo_uie_jsplitter.js:1161`). Gating on truthiness instead would
// re-attempt the failed creation on every single repaint — getBodyFont() alone is called ~25x per
// on_paint, so that would be ~25 doomed font allocations per frame with no error surface. Remembering
// the attempt makes the failure a one-time event instead of a silent per-frame storm.
const fontsAttempted = {
    name: false,
    label: false,
    icon: false,
    iconBold: false,
    dropdownIcon: false,
    body: false,
    tags: false
};

// Shared 1x1 offscreen surface used only for text measurement (EstimateLineWrap / CalcTextWidth),
// which is needed from on_size and from mouse hit-testing as well as from on_paint.
//
// ReleaseGraphics is intentionally NOT called here: the graphics handle is held for the panel's
// lifetime, which is safe only because this bitmap is a private scratch surface that no other code ever
// uses. The ReleaseGraphics rule exists to stop bitmap methods being called on a locked bitmap, and
// no method is ever called on this one. Re-acquiring per call would work too but allocates twice as often.
let measureImg = null;
let measureGr = null;
function getMeasureGr() {
    if (measureGr === null) {
        measureImg = gdi.CreateImage(1, 1);
        measureGr = measureImg.GetGraphics();
    }
    return measureGr;
}

function parseFontString(str) {
    if (!str) return null;
    const parts = str.split('|');
    const name = parts[0] || 'Segoe UI';
    const size = parseInt(parts[1]) || 12;
    const style = parseInt(parts[2]) || 0;
    return gdi.Font(name, size, style);
}

// Lazily creates and caches one font slot. The result (including a null failure) is remembered.
function ensureFont(slot, spec) {
    if (fontsAttempted[slot]) return fonts[slot];
    fontsAttempted[slot] = true;
    fonts[slot] = parseFontString(spec);
    if (!fonts[slot]) debugLog('Font unavailable, text using it will not render: ' + spec);
    return fonts[slot];
}

// Invalidates a slot so the next access rebuilds it (used after a FontPicker change).
function invalidateFont(slot) {
    fonts[slot] = null;
    fontsAttempted[slot] = false;
}

// Creates every font up front, off the paint path. Font object counts are hard-limited by Windows,
// so they are created exactly once and reused; a failure is reported once via debugLog.
function buildFonts() {
    ensureFont('name', fontName);
    ensureFont('label', fontLabel);
    ensureFont('icon', fontIcon);
    ensureFont('iconBold', fontIconBold);
    ensureFont('dropdownIcon', fontDropdownIcon);
    ensureFont('body', fontBody);
    ensureFont('tags', fontTags);
    getScalingIconFont();
}

function getNameFont() {
    return ensureFont('name', fontName);
}

function getLabelFont() {
    return ensureFont('label', fontLabel);
}

function getIconFont() {
    return ensureFont('icon', fontIcon);
}

function getIconBoldFont() {
    return ensureFont('iconBold', fontIconBold);
}

function getDropdownIconFont() {
    return ensureFont('dropdownIcon', fontDropdownIcon);
}

function getBodyFont() {
    return ensureFont('body', fontBody);
}

function getTagsFont() {
    return ensureFont('tags', fontTags);
}

// Create every font once, off the paint path. Font objects are hard-limited by Windows, so they are
// built here and reused rather than created lazily while on_paint is running.
//
// This call must stay BELOW the `fonts` / `fontsAttempted` const declarations and after the
// `fontBody` default above: it is a top-level statement, so running it earlier puts those consts in
// their temporal dead zone (ensureFont touches both).
buildFonts();

function setFontProperty(propKey, value, fontSlot, needsLayout) {
    window.SetProperty(propKey, value);
    invalidateFont(fontSlot);
    if (needsLayout) {
        formatBio();
        updateTotalHeight();
    }
    window.Repaint();
}

// Restores every font to its default in one pass. Batched deliberately: calling setFontProperty()
// per slot would redo formatBio()/updateTotalHeight()/Repaint() seven times for one user action.
// invalidateFont() clears each slot's cached font and its attempted flag, so the fonts are rebuilt
// on next access by ensureFont(); no explicit rebuild is needed.
function resetFontsToDefault() {
    fontName = FONT_DEFAULT_SPECS.name;
    fontLabel = FONT_DEFAULT_SPECS.label;
    fontBody = FONT_DEFAULT_SPECS.body;
    fontTags = FONT_DEFAULT_SPECS.tags;
    fontIcon = FONT_DEFAULT_SPECS.icon;
    fontIconBold = FONT_DEFAULT_SPECS.iconBold;
    fontDropdownIcon = FONT_DEFAULT_SPECS.dropdownIcon;
    for (const slot in FONT_DEFAULT_SPECS) {
        window.SetProperty(FONT_PROPERTY_KEYS[slot], FONT_DEFAULT_SPECS[slot]);
        invalidateFont(slot);
    }
    formatBio();
    updateTotalHeight();
    window.Repaint();
}

function updateFontName() {
    const f = utils.FontPicker(getNameFont(), window.ID);
    if (f) {
        fontName = f.Name + '|' + f.Size + '|' + f.Style;
        setFontProperty('LastFM.Font.Name', fontName, 'name', true);
    }
}

function updateFontLabel() {
    const f = utils.FontPicker(getLabelFont(), window.ID);
    if (f) {
        fontLabel = f.Name + '|' + f.Size + '|' + f.Style;
        setFontProperty('LastFM.Font.Label', fontLabel, 'label', true);
    }
}

function updateFontIcon() {
    const f = utils.FontPicker(getIconFont(), window.ID);
    if (f) {
        fontIcon = f.Name + '|' + f.Size + '|' + f.Style;
        setFontProperty('LastFM.Font.Icon', fontIcon, 'icon', false);
    }
}

function updateFontIconBold() {
    const f = utils.FontPicker(getIconBoldFont(), window.ID);
    if (f) {
        fontIconBold = f.Name + '|' + f.Size + '|' + f.Style;
        setFontProperty('LastFM.Font.IconBold', fontIconBold, 'iconBold', false);
    }
}

function updateFontDropdownIcon() {
    const f = utils.FontPicker(getDropdownIconFont(), window.ID);
    if (f) {
        fontDropdownIcon = f.Name + '|' + f.Size + '|' + f.Style;
        setFontProperty('LastFM.Font.DropdownIcon', fontDropdownIcon, 'dropdownIcon', false);
    }
}

function updateFontBody() {
    const f = utils.FontPicker(getBodyFont(), window.ID);
    if (f) {
        fontBody = f.Name + '|' + f.Size + '|' + f.Style;
        setFontProperty('LastFM.Font.Body', fontBody, 'body', true);
    }
}

function updateFontTags() {
    const f = utils.FontPicker(getTagsFont(), window.ID);
    if (f) {
        fontTags = f.Name + '|' + f.Size + '|' + f.Style;
        setFontProperty('LastFM.Font.Tags', fontTags, 'tags', true);
    }
}

// Theme colors, updated based on selected theme mode.
let theme = { bg: 0, text: 0, textDim: 0, accent: 0, line: 0 };

// Updates the theme colors based on the `themeMode` setting.
function updateColors() {
    const isDUI = (window.InstanceType === 1);
    const sysBg = isDUI ? window.GetColourDUI(1) : window.GetColourCUI(3);
    const sysTxt = isDUI ? window.GetColourDUI(0) : window.GetColourCUI(0);
    const sysAccent = isDUI ? window.GetColourDUI(2) : window.GetColourCUI(4);

    if (themeMode === 2) { // System
        theme.bg = sysBg;
        theme.text = sysTxt;
        theme.accent = sysAccent;
        
        const isBgDark = (0.299 * ((theme.bg >> 16) & 0xFF) + 0.587 * ((theme.bg >> 8) & 0xFF) + 0.114 * (theme.bg & 0xFF) < 128);
        if (isBgDark) {
            theme.textDim = RGB(140, 140, 140);
            theme.line = RGB(40, 40, 40);
        } else {
            theme.textDim = RGB(100, 100, 100);
            theme.line = RGB(210, 210, 210);
        }
        return;
    }

    if (themeMode === 1) { // Light Preset
        theme.bg = RGB(245, 245, 245);
        theme.text = RGB(30, 30, 30);
        theme.textDim = RGB(100, 100, 100);
        theme.accent = RGB(185, 30, 30);
        theme.line = RGB(210, 210, 210);
    } else { // Dark Preset (Default)
        theme.bg = RGB(15, 15, 15);
        theme.text = RGB(245, 245, 245);
        theme.textDim = RGB(140, 140, 140);
        theme.accent = RGB(185, 30, 30);
        theme.line = RGB(40, 40, 40);
    }
}

// Initialize colors on script load.
updateColors();

// Apply the persisted Compact UI Spacing once at load. updateTotalHeight() used to do this lazily
// behind a `!getBodyFont()` check, but buildFonts() already runs at module scope so that branch was
// unreachable — meaning compactMode only ever took effect after a Layout Style menu toggle.
updateLayout();

// Function to update global layout variables based on Compact Mode.
function updateLayout() {
    padding = compactMode ? 15 : 25;
    rowH = compactMode ? 22 : 26;
    metaStep = compactMode ? 16 : 20;
}

// Logs a message to the console if `debugMode` is enabled.
function debugLog(msg) {
    if (window.GetProperty('Debug: Mode', false)) console.log("[Artist Profile] " + msg);
}

function queueHttpRequest(type, url, headers, postData, taskData, priority = false) {
    // Parked host: while the block breaker is tripped, www.last.fm page tasks are dropped at the
    // door. This is the single choke point, so it covers the initial artist page, the chained
    // /+images pages, the challenge fallback and retries alike — none of which can succeed while
    // the edge is flagging this client.
    if (hostOf(url) === LASTFM_WEB_HOST && lastfmWebBlocked()) {
        debugLog('Dropping www.last.fm request while the host is parked: ' + url);
        checkLoadingState();
        return;
    }
    const task = { type, url, headers, postData, taskData, priority: !!priority };
    if (priority) {
        // Priority tasks stay ahead of normal ones, but keep FIFO order within the priority tier.
        let i = 0;
        while (i < httpRequestQueue.length && httpRequestQueue[i].priority) i++;
        httpRequestQueue.splice(i, 0, task);
    } else {
        httpRequestQueue.push(task);
    }
    processHttpQueue();
    checkLoadingState();
}

/**
 * Checks whether an HTTP task for an artist is in flight (not cancelled), queued or waiting for retry.
 * @param {string} artistName Artist name to match (case-insensitive)
 * @param {string} [type] Task type, e.g. 'info' or 'web'; omit to match every type
 * @returns {boolean} True when such a task is pending
 */
function isArtistTaskInFlight(artistName, type) {
    const key = String(artistName || '').toLowerCase();
    if (!key) return false;
    const matches = (artistValue, taskType) =>
        String(artistValue || '').toLowerCase() === key && (!type || taskType === type);
    for (const record of activeHttpTasks.values()) {
        if (!record.cancelled && record.taskData && matches(record.taskData.artist, record.taskData.type)) return true;
    }
    for (let i = 0; i < httpRequestQueue.length; i++) {
        const td = httpRequestQueue[i].taskData;
        if (td && matches(td.artist, td.type)) return true;
    }
    for (let i = 0; i < httpRetryTimers.length; i++) {
        if (matches(httpRetryTimers[i].artist, httpRetryTimers[i].type)) return true;
    }
    return false;
}

/**
 * Token-bucket rate limiter for a single host, adapted to the Promise-based
 * http.RequestAsync model. tryAcquire() consumes a token when one is available; wakeWhenReady(cb)
 * runs cb once at least one token is available. Tokens refill continuously at `ratePerSec`;
 * `burst` caps the bucket so the first request of a burst still dispatches immediately.
 * @param {number} ratePerSec Sustained tokens per second
 * @param {number} burst Bucket capacity
 * @returns {{tryAcquire: function, wakeWhenReady: function, clear: function}}
 */
function createHostRateLimiter(ratePerSec, burst = 1) {
    const capacity = Math.max(1, burst);
    let tokens = capacity;
    let lastRefill = Date.now();
    let wakeCallbacks = [];
    let timer = null;

    function refillTokens() {
        const now = Date.now();
        tokens = Math.min(capacity, tokens + (now - lastRefill) * ratePerSec / 1000);
        lastRefill = now;
    }

    function armTimer() {
        if (timer !== null || wakeCallbacks.length === 0) return;
        const delay = tokens >= 1 ? 1 : Math.max(1, Math.ceil((1 - tokens) * 1000 / ratePerSec));
        timer = window.SetTimeout(function () {
            timer = null;
            refillTokens();
            if (tokens >= 1) {
                const ready = wakeCallbacks;
                wakeCallbacks = [];
                for (let i = 0; i < ready.length; i++) ready[i]();
            } else {
                armTimer();
            }
        }, delay);
    }

    return {
        /** Consumes one token if the host is ready to send a request now. */
        tryAcquire: function () {
            refillTokens();
            if (tokens >= 1) {
                tokens -= 1;
                return true;
            }
            return false;
        },
        /** Runs callback once the bucket has a token available (does not consume it). */
        wakeWhenReady: function (callback) {
            if (wakeCallbacks.indexOf(callback) === -1) wakeCallbacks.push(callback);
            refillTokens();
            armTimer();
        },
        clear: function () {
            if (timer !== null) window.ClearTimeout(timer);
            timer = null;
            wakeCallbacks = [];
            tokens = capacity;
            lastRefill = Date.now();
        }
    };
}

// Free Last.fm API keys are throttled at roughly one request per second, and
// a new artist issues four API calls, so ws.audioscrobbler.com gets its own
// bucket. www.last.fm pages get one too: bursting requests at the site pages
// triggers the edge bot challenge (see isChallengeHtml), so its bucket is
// slower — the first request of a visit goes out immediately and follow-ups
// wait ~1/rate seconds per token. The image CDN is only hit through
// http.DownloadAsync and has never been challenged, so it stays unpaced.
const lastfmApiLimiter = createHostRateLimiter(lastfmApiRatePerSec);
const lastfmWebLimiter = createHostRateLimiter(lastfmWebRatePerSec);
const appleApiLimiter = createHostRateLimiter(appleApiRatePerSec);
const appleWebLimiter = createHostRateLimiter(appleWebRatePerSec);
const wikipediaApiLimiter = createHostRateLimiter(1);
const audioDbApiLimiter = createHostRateLimiter(1);
const musicBrainzLimiter = createHostRateLimiter(1);
const fanartLimiter = createHostRateLimiter(1);

function hostOf(url) {
    const m = String(url).match(/^https?:\/\/([^/?#]+)/i);
    return m ? m[1].toLowerCase() : '';
}

function rateLimiterForUrl(url) {
    const host = hostOf(url);
    if (host === LASTFM_API_HOST) return lastfmApiLimiter;
    if (host === LASTFM_WEB_HOST) return lastfmWebLimiter;
    if (host === APPLE_API_HOST) return appleApiLimiter;
    if (host === APPLE_WEB_HOST) return appleWebLimiter;
    if (host === WIKIPEDIA_HOST) return wikipediaApiLimiter;
    if (host === MUSICBRAINZ_HOST) return musicBrainzLimiter;
    if (host === FANART_HOST) return fanartLimiter;
    return host === AUDIODB_HOST ? audioDbApiLimiter : null;
}

function processHttpQueue() {
    if (activeHttpRequests >= maxConcurrentHttp || httpRequestQueue.length === 0) return;

    // Look past tasks whose host is still paced (or parked awaiting a backoff): one slow Last.fm
    // lane must not hold Apple/Deezer requests sitting behind it. Within a ready host, FIFO order
    // is preserved, and priority tasks still sit ahead of normal ones.
    for (let i = 0; i < httpRequestQueue.length; i++) {
        const limiter = rateLimiterForUrl(httpRequestQueue[i].url);
        if (!limiter) {
            dispatchQueuedTask(i);
            return;
        }
        if (limiter.tryAcquire()) {
            dispatchQueuedTask(i);
            return;
        }
        limiter.wakeWhenReady(processHttpQueue);
    }
}

const HTTP_REQUEST_TIMEOUT_MS = 30000;

function dispatchQueuedTask(index) {
    if (activeHttpRequests >= maxConcurrentHttp || httpRequestQueue.length === 0) return;

    const task = httpRequestQueue.splice(typeof index === 'number' && index >= 0 && index < httpRequestQueue.length ? index : 0, 1)[0];
    activeHttpRequests++;
    const requestId = ++nextHttpRequestId;
    const taskData = task.taskData;
    // Kept on the task data so scheduleHttpRetry() can re-queue a throttled
    // or failed request verbatim instead of reconstructing the URL.
    taskData.url = task.url;
    taskData.headers = task.headers;
    taskData.postData = task.postData;
    taskData.priority = task.priority;

    const options = {
        Method: task.type === 1 ? 'POST' : 'GET',
        Timeout: HTTP_REQUEST_TIMEOUT_MS
    };
    if (task.headers && Object.keys(task.headers).length > 0) options.Headers = task.headers;
    if (task.postData) options.Body = task.postData;

    let httpTask;
    try {
        httpTask = http.RequestAsync(task.url, options);
    } catch (e) {
        // http.RequestAsync is documented to throw when called before foobar2000 is fully
        // initialised. Unguarded, that permanently leaked a concurrency slot and dropped the task,
        // so once maxConcurrentHttp throws the guard above returns on every call and the entire
        // HTTP queue is dead for the session - no artist, bio, track list or image ever loads, and
        // the exception surfaces wherever the caller happened to be. Give the slot back and keep
        // draining.
        activeHttpRequests = Math.max(0, activeHttpRequests - 1);
        debugLog('HTTP request could not start (' + task.type + '): ' + e);
        processHttpQueue();
        return;
    }
    activeHttpTasks.set(requestId, { requestId: requestId, task: httpTask, taskData: taskData, cancelled: false });
    processHttpQueue();

    httpTask.Result.then(function (response) {
        const ok = response.Status >= 200 && response.Status < 300;
        const body = typeof response.Body === 'string' ? response.Body : '';
        finishHttpRequest(requestId, ok, body, response.Status, response.Headers || {});
    }, function (err) {
        const status = (err && typeof err.Status === 'number') ? err.Status : 0;
        finishHttpRequest(requestId, false, '', status, {});
    });
}

/** Marks an active HTTP request as cancelled and asks the native task to abort. */
function cancelHttpTask(record) {
    if (!record || record.cancelled) return;
    record.cancelled = true;
    if (record.task) {
        try { record.task.Abort(); } catch (e) { /* already settled */ }
    }
}

/** Cancels queued work and aborts in-flight HTTP requests belonging to one artist. */
function cancelPendingHttpRequestsForArtist(artistName) {
    if (!artistName) return;
    for (const record of activeHttpTasks.values()) {
        if (record.taskData && record.taskData.artist === artistName) cancelHttpTask(record);
    }
}

/**
 * Drops queued HTTP tasks of every artist except keepArtist (an artist change), and releases the
 * per-artist bookkeeping of the dropped tasks. Without this, a dropped Wikipedia/TheAudioDB/
 * MusicBrainz/fanart/deezer_albums request stayed marked as pending and a dropped scrape stayed in
 * its retry cooldown, so returning to that artist never fetched the missing data again.
 * @param {string} keepArtist Artist whose queued tasks stay in the queue
 */
function dropQueuedHttpRequestsForOtherArtists(keepArtist) {
    const dropped = [];
    const kept = [];
    for (let i = 0; i < httpRequestQueue.length; i++) {
        const t = httpRequestQueue[i];
        if (t.taskData && t.taskData.artist === keepArtist) kept.push(t);
        else dropped.push(t);
    }
    httpRequestQueue = kept;
    for (let i = 0; i < dropped.length; i++) {
        const td = dropped[i].taskData;
        if (!td || !td.artist) continue;
        const key = String(td.artist).toLowerCase();
        if (td.type === 'wikipedia_bio') wikipediaBioPending.delete(key);
        else if (td.type === 'audiodb_bio') audioDbBioPending.delete(key);
        else if (td.type === 'musicbrainz_meta') musicBrainzPending.delete(key);
        else if (td.type === 'fanart_images') fanartPending.delete(key);
        else if (td.type === 'deezer_albums') deezerAlbumsPending.delete(key);
        else if (td.type === 'web' || td.type === 'gallery_scrape') {
            scrapeSessions.delete(key);
            resetScrapeCooldown(td.artist);
        }
    }
}

function parseRetryAfterSeconds(responseHeaders) {
    if (!responseHeaders) return 0;
    if (typeof responseHeaders === 'string') {
        const m = responseHeaders.match(/retry-after["']?\s*[:=]\s*["']?\s*(\d+)/i);
        return m ? parseInt(m[1], 10) : 0;
    }
    if (typeof responseHeaders === 'object') {
        for (const name in responseHeaders) {
            if (!Object.prototype.hasOwnProperty.call(responseHeaders, name)) continue;
            if (String(name).toLowerCase() !== 'retry-after') continue;
            const value = responseHeaders[name];
            const raw = Array.isArray(value) ? value[0] : value;
            const m = String(raw).match(/(\d+)/);
            return m ? parseInt(m[1], 10) : 0;
        }
    }
    return 0;
}

// Exponential backoff with ±20% jitter; an explicit Retry-After always wins.
function httpBackoffMs(attempt, retryAfterSec) {
    if (retryAfterSec > 0) return Math.min(retryAfterSec * 1000, HTTP_BACKOFF_CAP_MS);
    const exp = Math.min(HTTP_BACKOFF_BASE_MS * Math.pow(2, attempt - 1), HTTP_BACKOFF_CAP_MS);
    return exp * (0.8 + Math.random() * 0.4);
}

/**
 * Detects the Fastly bot-challenge page last.fm serves with HTTP 200 and a ~3 KB
 * body that loads the /_fs-ch- challenge scripts instead of the real page. The
 * status code alone never flags it, so without this check the Worker parses the
 * challenge as real content and silently comes back with zero image hashes and no
 * og:image.
 * @param {string} responseText Raw response body
 * @returns {boolean} True when the body is a challenge page
 */
// Fastly challenge stubs are tiny (~3 KB) and load the /_fs-ch- scripts; normal pages can also
// reference /_fs-ch- (e.g. inline script URLs), so require it together with a small body to avoid
// misdetecting real artist/gallery pages as challenges. <title>Client Challenge</title> is definitive
// on its own.
const CHALLENGE_MAX_BODY_BYTES = 8192;
function isChallengeHtml(responseText) {
    if (!responseText) return false;
    if (responseText.indexOf('<title>Client Challenge</title>') !== -1) return true;
    return responseText.indexOf('/_fs-ch-') !== -1 && responseText.length <= CHALLENGE_MAX_BODY_BYTES;
}

function isHttpRetryable(success, status, responseText) {
    // A hard edge block (403/406) is not a transient failure — the client has been flagged, and
    // retrying only extends the block. Retries stay reserved for throttling and transport errors.
    if (status === 403 || status === 406) return false;
    if (!success || status === 429 || status === 503) return true;
    // Challenge pages arrive with status 200, so the body decides instead.
    if (isChallengeHtml(responseText)) return true;
    // Last.fm JSON API errors: permanent key/auth errors must not be retried.
    // 4 Auth failed, 10 Invalid API key, 26 Suspended API key — permanent until the user fixes
    // their key. 11 Service Offline and 16 Temporary error — transient. 29 Rate limit is handled
    // at the JSON parse site below.
    const code = parseLastfmJsonError(responseText);
    if (code === 4 || code === 10 || code === 26) return false;
    if (code === 11 || code === 16) return true;
    return false;
}

// Parses a Last.fm JSON API error code from the response body, or null when the body is not a
// Last.fm error envelope.
function parseLastfmJsonError(responseText) {
    if (!responseText) return null;
    try {
        const json = JSON.parse(responseText);
        if (json && typeof json.error === 'number') return json.error;
    } catch (e) { /* not JSON */ }
    return null;
}

/** True while the www.last.fm block breaker is parked (see LASTFM_BLOCK_COOLDOWN_MS). */
function lastfmWebBlocked() {
    return Date.now() < lastfmBlockedUntil;
}

/**
 * Records one www.last.fm page refusal (a challenge body, or a hard 403/406). A retry of a page that
 * was already counted is the same incident and does not advance the streak; two distinct pages refused
 * back-to-back trip the breaker, which stops further page requests for a cooldown — see
 * queueHttpRequest. Exactly one status toast is raised, at the moment the breaker trips, so the state
 * is visible without the panel appearing to spin forever on a gallery that can never fill.
 * @param {string} what Short description of the refusal, for the log
 * @param {string} url The page that was refused
 */
// When the cooldown has lapsed, reset the observation window so a single challenged request
// right after parking does not immediately re-trip the breaker.
function noteLastfmWebBlock(what, url) {
    if (!url) return;
    if (!lastfmWebBlocked() && lastfmBlockUrls.size) {
        // Cooldown expired: start a fresh incident window.
        lastfmBlockUrls.clear();
        lastfmBlockStreak = 0;
    }
    if (lastfmBlockUrls.has(url)) return; // same page as before: not a new incident
    lastfmBlockUrls.add(url);
    lastfmBlockStreak = lastfmBlockUrls.size;
    // Surface the first hard refusal immediately so the user knows scraping is blocked before the
    // breaker's two-page threshold trips. Challenges are expected and retried, so only 403/406 toasts.
    if (lastfmBlockStreak === 1 && what.indexOf('HTTP') === 0) {
        showStatusToast('Last.fm blocked a page request — ' + what);
    }
    if (lastfmBlockStreak < LASTFM_BLOCK_THRESHOLD || lastfmWebBlocked()) return;
    lastfmBlockedUntil = Date.now() + LASTFM_BLOCK_COOLDOWN_MS;
    const mins = Math.round(LASTFM_BLOCK_COOLDOWN_MS / 60000);
    debugLog('www.last.fm refused ' + lastfmBlockStreak + ' different pages in a row (' + what + '); pausing Last.fm page scraping for ' + mins + ' min. Apple, Deezer and cached images are unaffected.');
    showStatusToast('Last.fm image scraping paused - the site is blocking requests');
}

/** A real www.last.fm page came back, so the block streak is over. */
function noteLastfmWebSuccess() {
    if (lastfmBlockStreak === 0 && lastfmBlockUrls.size === 0) return;
    debugLog('www.last.fm answered normally; clearing the block streak.');
    lastfmBlockStreak = 0;
    lastfmBlockUrls.clear();
}

/**
 * True when this artist was scraped recently enough that another automatic attempt is pointless —
 * an artist with no usable images (or a blocked scrape) would otherwise be re-scraped on every single
 * visit. User-initiated paths pass force = true to triggerScraping instead.
 * @param {string} artistName Artist name
 * @returns {boolean} True while the artist is inside the retry cooldown
 */
function scrapeCoolingDown(artistName) {
    if (!artistName) return false;
    const last = scrapeAttemptTimes.get(artistName.toLowerCase()) || 0;
    return (Date.now() - last) < SCRAPE_RETRY_COOLDOWN_MS;
}

/** Records a scrape attempt for the per-artist cooldown, keeping the map bounded. */
function noteScrapeAttempt(artistName) {
    if (!artistName) return;
    const key = artistName.toLowerCase();
    scrapeAttemptTimes.delete(key); // re-insert so insertion order tracks recency
    scrapeAttemptTimes.set(key, Date.now());
    while (scrapeAttemptTimes.size > 256) {
        scrapeAttemptTimes.delete(scrapeAttemptTimes.keys().next().value);
    }
}

/** Forgets the retry cooldown for an artist, so the next automatic scrape runs immediately. */
function resetScrapeCooldown(artistName) {
    if (artistName) scrapeAttemptTimes.delete(artistName.toLowerCase());
}

/**
 * Re-queues a throttled, transport-failed or bot-challenged request after backoff.
 * The attempt budget lives on the task data itself, so retries survive the active task
 * record being removed and never consume another artist's budget. Challenge attempts
 * are counted separately so a challenge streak cannot starve throttle/transport
 * retries (and vice versa).
 * @param {Object} taskEntry Task data captured at dispatch time
 * @param {number} status HTTP status (or 29 for a Last.fm JSON rate-limit error)
 * @param {string} responseHeaders Raw response headers
 * @param {boolean} isChallenge True when retrying a bot-challenge page
 * @returns {boolean} True when a retry was scheduled
 */
function scheduleHttpRetry(taskEntry, status, responseHeaders, isChallenge = false) {
    if (!taskEntry || !taskEntry.url) return false;
    const counterKey = isChallenge ? 'challengeAttempts' : 'attempts';
    const budget = isChallenge ? CHALLENGE_MAX_RETRIES : MAX_HTTP_RETRIES;
    const attempt = (taskEntry[counterKey] || 0) + 1;
    if (attempt > budget) {
        debugLog('HTTP retry budget exhausted for ' + taskEntry.type + ' (' + taskEntry.url + ')');
        return false;
    }
    taskEntry[counterKey] = attempt;
    const delay = isChallenge
        ? Math.round(Math.min(CHALLENGE_BACKOFF_BASE_MS * Math.pow(2, attempt - 1), HTTP_BACKOFF_CAP_MS) * (0.8 + Math.random() * 0.4))
        : Math.round(httpBackoffMs(attempt, parseRetryAfterSeconds(responseHeaders)));
    debugLog('Retrying ' + taskEntry.type + ' in ' + delay + ' ms (' + (isChallenge ? 'challenge ' : '') + 'attempt ' + attempt + ', status ' + status + ')');
    const retryEntry = { timer: 0, artist: taskEntry.artist || '', type: taskEntry.type || '' };
    retryEntry.timer = window.SetTimeout(() => {
        httpRetryTimers = httpRetryTimers.filter(t => t !== retryEntry);
        queueHttpRequest(taskEntry.type, taskEntry.url, taskEntry.headers, taskEntry.postData || "", taskEntry, taskEntry.priority);
    }, delay);
    httpRetryTimers.push(retryEntry);
    return true;
}

/** Cancels scheduled backoff retries belonging to one artist (used by artist data refresh). */
function cancelHttpRetriesForArtist(artistName) {
    if (!artistName) return;
    const key = artistName.toLowerCase();
    const remaining = [];
    for (let i = 0; i < httpRetryTimers.length; i++) {
        const entry = httpRetryTimers[i];
        if (entry.artist && entry.artist.toLowerCase() === key) {
            window.ClearTimeout(entry.timer);
            debugLog('Cancelled pending HTTP retry for ' + artistName);
        } else {
            remaining.push(entry);
        }
    }
    httpRetryTimers = remaining;
}

function getArtistImageLimit(name) {
    if (!name) return galleryLimit;
    const custom = artistImageLimits[name.toLowerCase()];
    // Clamp the stored override. A stored 0 made every budget check pass (>= 0), so that artist
    // could never fetch an image; a non-numeric value made the cap NaN, and every `x >= NaN` test
    // is false, so the cap never fired and each gallery page queued every candidate hash.
    const n = Number(custom);
    return (custom !== undefined && Number.isFinite(n) && n > 0) ? Math.floor(n) : galleryLimit;
}

function setArtistImageLimit(name, val) {
    if (!name) return;
    if (val === galleryLimit) delete artistImageLimits[name.toLowerCase()];
    else artistImageLimits[name.toLowerCase()] = val;
    saveImageLimits();
}

// Effective Last.fm scrape cap for an artist: the user/global limit, never above the hard ceiling.
function getLastfmImageCap(name) {
    return getArtistImageLimit(name);
}

/**
 * True when an upload's alt text looks like it names this artist. Two guards, both needed:
 *  1. The name must appear at a TOKEN START. Plain "does the alt contain the name" is not enough:
 *     "Black Sabbath" contains "abba", so an artist called ABBA would adopt every Sabbath avatar on
 *     its page. Real alts put the name at a token start ("Radiohead 2025", "radiohead.jpeg",
 *     "radiohead-at-oxford"), so this loses nothing real.
 *  2. If that fails, a run of WHOLE words whose concatenation equals the name still counts, covering
 *     alts that split the name differently ("Radio Head" for "Radiohead", "AC DC" for "AC/DC").
 * @param {string} alt Upload alt text (raw)
 * @param {string} want Artist name, already through normalizeArtistName
 * @returns {boolean} True when the alt names the artist
 */
function lastfmAltMatchesArtist(alt, want) {
    const altNorm = normalizeArtistName(alt);
    if (!altNorm || !want) return false;
    const escapedWant = want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp('(^|[^a-z0-9])' + escapedWant).test(altNorm)) return true;
    const squash = want.replace(/[\s'-]/g, '');
    if (squash.length < 3) return false;
    const words = altNorm.split(/[\s'-]+/).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
        let acc = '';
        for (let j = i; j < words.length && acc.length < squash.length; j++) {
            acc += words[j];
            if (acc === squash) return true;
        }
    }
    return false;
}

/**
 * Orders /+images candidates by how likely each one is to be a photo of THIS artist.
 * Last.fm artist photos are user uploads, so the grid mixes real portraits with memes, photographer
 * credits and unrelated pictures (the similar-artists rail contributes "Avatar for <other artist>"
 * images); the upload's alt text is the only relevance signal the page gives. Three tiers, most
 * relevant first:
 *   0 - alt names the artist ("Radiohead 2025", "radiohead.jpeg", "Radio Head") — see
 *       lastfmAltMatchesArtist
 *   1 - no usable alt ("None"/empty), which is also how many legitimate uploads look
 *   2 - alt names something else (a credit, a meme, "<3", another artist)
 * Nothing is dropped: an artist whose uploads are all credited to a photographer would otherwise get
 * an empty gallery. The sort is stable, so Last.fm's own order (its preferred image first) still
 * decides within a tier.
 * @param {Array<{hash: string, alt: string}>} items Candidates from the Worker
 * @param {string} artistName Artist the page belongs to
 * @returns {Array<{hash: string, alt: string}>} Reordered candidates
 */
function rankLastfmGalleryItems(items, artistName) {
    if (!items || items.length < 2) return items || [];
    const want = normalizeArtistName(artistName);
    const ranked = items.map((item, index) => {
        const rawAlt = (item.alt || '').trim();
        // "None" is how Last.fm's template renders "no alt". The Worker already folds it to empty;
        // treat it the same here too, so the ranker is correct independently of the parser.
        const emptyAlt = !rawAlt || rawAlt.toLowerCase() === 'none';
        let tier = 2;
        if (emptyAlt) tier = 1;
        else if (lastfmAltMatchesArtist(rawAlt, want)) tier = 0;
        return { item: item, index: index, tier: tier };
    });
    ranked.sort((a, b) => (a.tier - b.tier) || (a.index - b.index));
    return ranked.map(function (entry) { return entry.item; });
}

// --- Derived per-artist identity (CRC32 key, sanitized name, cache paths) ---
// utils.ReplaceIllegalChars() and utils.CRC32() are host bridge calls, and the paths built from them
// were recomputed on nearly every call — including the paint path (getTopTracksSectionHeight,
// drawTopTracks) and once per candidate image inside the scrape loops. A bounded name-keyed memo
// reduces all of them to one computation per artist.
const ARTIST_IDENTITY_CACHE_MAX = 128;
const artistIdentityOrder = [];
const artistIdentityCache = new Map();

/**
 * Returns the memoized derived identity for an artist name.
 * The empty name maps to an all-empty identity so callers can use it unconditionally.
 * @param {string} artistName Artist name (may be empty)
 * @returns {{safeName: string, cacheKey: (number|string), prefix: string, dataPath: string,
 *            imageFolder: string, deezerDataPath: string, deezerImageFolder: string,
 *            appleDataPath: string, appleImageFolder: string, audioDbImageFolder: string,
 *            fanartImageFolder: string}}
 */
function getArtistIdentity(artistName) {
    if (!artistName) {
        return { safeName: '', cacheKey: '', prefix: '', dataPath: '', imageFolder: IMAGE_CACHE_DIR, deezerDataPath: '', deezerImageFolder: DEEZER_IMAGE_CACHE_DIR, appleDataPath: '', appleImageFolder: APPLE_IMAGE_CACHE_DIR, audioDbImageFolder: AUDIODB_IMAGE_CACHE_DIR, fanartImageFolder: FANART_IMAGE_CACHE_DIR };
    }
    let id = artistIdentityCache.get(artistName);
    if (id) return id;
    const safeName = utils.ReplaceIllegalChars(artistName, true);
    const cacheKey = utils.CRC32(artistName);
    const prefix = safeName + "_" + cacheKey;
    id = {
        safeName: safeName,
        cacheKey: cacheKey,
        prefix: prefix,
        dataPath: ARTIST_DATA_CACHE_DIR + prefix + ".json",
        imageFolder: IMAGE_CACHE_DIR + prefix + "\\",
        deezerDataPath: DEEZER_DATA_CACHE_DIR + prefix + "_deezer.json",
        deezerImageFolder: DEEZER_IMAGE_CACHE_DIR + prefix + "\\",
        appleDataPath: APPLE_DATA_CACHE_DIR + prefix + "_apple.json",
        appleImageFolder: APPLE_IMAGE_CACHE_DIR + prefix + "\\",
        audioDbImageFolder: AUDIODB_IMAGE_CACHE_DIR + prefix + "\\",
        fanartImageFolder: FANART_IMAGE_CACHE_DIR + prefix + "\\"
    };
    artistIdentityCache.set(artistName, id);
    artistIdentityOrder.push(artistName);
    while (artistIdentityOrder.length > ARTIST_IDENTITY_CACHE_MAX) {
        artistIdentityCache.delete(artistIdentityOrder.shift());
    }
    return id;
}

// New: Helper to resolve JSON data path with name prefix
function getArtistDataPath(artistName) {
    return getArtistIdentity(artistName).dataPath;
}

function getEffectiveTopPadding() {
    return (imageMode === 1 || imageMode === 2 || imageMode === 5) ? 0 : imageTopPadding;
}

// New: Helper to get artist-specific image folder path
function getImageArtistFolderPath(artistName) {
    return getArtistIdentity(artistName).imageFolder;
}

// --- On-disk image count snapshot (C2) ---
// getArtistImageBudgetUsed() used to run utils.Glob + utils.IsDirectory on every call, and it is
// called once per candidate image hash inside the scrape loops AND once per downloadArtistImage()
// call — up to ~10 directory enumerations per scrape page, on the panel thread. The on-disk part is
// now counted once per artist and kept until invalidated; only the in-flight and queued counts are
// recomputed per call.
//
// Keyed by artist rather than holding a single current artist, because an auto-scrape burst
// interleaves requests for the incoming artist with late callbacks for the outgoing one — a
// single-entry cache would re-enumerate the folder on every one of those alternations.
const IMAGE_COUNT_SNAPSHOT_MAX = 32;
const imageCountSnapshot = new Map(); // artistName -> { lfm, deezer }
let activeImageDownloadCount = 0; // maintained size of activeImageDownloads

/**
 * Returns the memoized on-disk image counts for an artist, enumerating each image folder at most
 * once per artist until the entry is invalidated.
 * @param {string} artistName Artist name
 * @returns {{lfm: number, deezer: number}} On-disk counts
 */
function getImageCountSnapshot(artistName) {
    let snap = imageCountSnapshot.get(artistName);
    if (snap) return snap;
    let lfm = 0;
    const lfmFolder = getImageArtistFolderPath(artistName);
    if (utils.IsDirectory(lfmFolder)) {
        const lfmFiles = utils.Glob(lfmFolder + "*.jpg");
        for (let i = 0; i < lfmFiles.length; i++) {
            const imageId = lfmFiles[i].substring(lfmFiles[i].lastIndexOf('\\') + 1).replace('.jpg', '');
            if (imageId.indexOf('deezer_') === 0) continue;
            // Placeholder art is not a real photo, so it must not consume a gallery slot: an artist
            // whose folder held only a placeholder used to look full and was never re-scraped.
            if (PLACEHOLDER_HASHES.indexOf(imageId) !== -1) continue;
            lfm++;
        }
    }
    let deezer = 0;
    const deezerFolder = getDeezerImageFolderPath(artistName);
    if (utils.IsDirectory(deezerFolder)) deezer = utils.Glob(deezerFolder + "*.jpg").length;
    snap = { lfm: lfm, deezer: deezer };
    imageCountSnapshot.set(artistName, snap);
    while (imageCountSnapshot.size > IMAGE_COUNT_SNAPSHOT_MAX) {
        imageCountSnapshot.delete(imageCountSnapshot.keys().next().value);
    }
    return snap;
}

/**
 * Returns the number of Last.fm images on disk for an artist (Deezer-prefixed files excluded).
 * @param {string} artistName Artist name
 * @returns {number} Last.fm image count on disk
 */
function getLastfmImagesOnDisk(artistName) {
    return getImageCountSnapshot(artistName).lfm;
}

/**
 * Returns the number of Deezer images on disk for an artist.
 * @param {string} artistName Artist name
 * @returns {number} Deezer image count on disk
 */
function getDeezerImagesOnDisk(artistName) {
    return getImageCountSnapshot(artistName).deezer;
}

/**
 * Invalidates the on-disk image count snapshot for one artist, or for every artist when no name is
 * given. Must be called whenever images are added to or removed from disk (completed downloads,
 * deletions, force refresh), otherwise the budget check counts stale files.
 * @param {string} [artistName] Artist whose entry should be dropped; omit to clear all
 */
function invalidateImageCountSnapshot(artistName) {
    if (artistName === undefined) imageCountSnapshot.clear();
    else imageCountSnapshot.delete(artistName);
}

// Counts current artist images (on disk + currently downloading) for display purposes.
// includeDeezer: when false, only counts Last.fm images (used for Last.fm gallery scraping)
function getArtistImageCount(artistName, includeDeezer = true) {
    let count = getLastfmImagesOnDisk(artistName);
    if (includeDeezer) count += getDeezerImagesOnDisk(artistName);

    const lfmFolder = getImageArtistFolderPath(artistName);
    const deezerFolder = getDeezerImageFolderPath(artistName);
    for (const dlPath in activeImageDownloads) {
        const isLfm = dlPath.indexOf(lfmFolder) === 0;
        const isDeezer = dlPath.indexOf(deezerFolder) === 0;
        if (includeDeezer) {
            if (isLfm || isDeezer) count++;
        } else if (isLfm) {
            count++;
        }
    }
    return count;
}

// Counts Last.fm images that are *claimed* for this artist: already on disk, currently being
// downloaded, or sitting in the queued-download list. Unlike getArtistImageCount() this also counts
// queued downloads, so the image-fetch loops can never overshoot the per-artist cap by flooding the
// queue while concurrent downloads are still in flight. QUEUED entries carry .path = artistFolder +
// "<id>.jpg", stored by downloadArtistImage(); we match them against the Last.fm folder and skip any
// Deezer-prefixed ids, mirroring getArtistImageCount()'s includeDeezer=false semantics.
function getArtistImageBudgetUsed(artistName) {
    if (!artistName) return 0;
    let count = getLastfmImagesOnDisk(artistName); // on disk
    const lfmFolder = getImageArtistFolderPath(artistName);
    // in flight
    for (const dlPath in activeImageDownloads) {
        if (dlPath.indexOf(lfmFolder) === 0) count++;
    }
    // queued
    const seenPaths = new Set();
    for (let i = 0; i < imageDownloadQueue.length; i++) {
        const q = imageDownloadQueue[i];
        if (q.artistName !== artistName) continue;
        if (q.path.indexOf(lfmFolder) !== 0) continue; // only count queued Last.fm-folder images
        const imgId = q.path.substring(q.path.lastIndexOf('\\') + 1).replace('.jpg', '');
        if (imgId.indexOf('deezer_') === 0) continue;
        if (seenPaths.has(q.path)) continue;
        seenPaths.add(q.path);
        count++;
    }
    return count;
}

// Helper to handle band names with '+' (like +44) for Last.fm routing
function encodeArtist(name) {
    return encodeURIComponent(name).replace(/%2B/g, '%252B');
}

// --- Deezer Name Matching Module ---
// Normalizes an artist name for matching by stripping accents, parentheticals, and common prefixes/suffixes.
function normalizeArtistName(name) {
    if (!name) return '';
    let n = name.trim();
    // Remove parenthetical content like "(band)", "(singer)", "(rapper)"
    n = n.replace(/\([^)]*\)/g, '');
    // Remove common prefixes/suffixes
    n = n.replace(/\b(the|a|an)\s+/gi, '').trim();
    // Remove special characters except spaces, hyphens, apostrophes
    n = n.replace(/[^\w\s'-]/g, '');
    // Normalize unicode (strip accents/diacritics)
    try { n = n.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch(e) {}
    // Collapse whitespace
    n = n.replace(/\s+/g, ' ').trim().toLowerCase();
    return n;
}

// Computes Levenshtein distance between two strings for fuzzy matching
function levenshteinDistance(a, b) {
    const m = a.length, n = b.length;
    const dp = [];
    for (let i = 0; i <= m; i++) { dp[i] = [i]; }
    for (let j = 0; j <= n; j++) { dp[0][j] = j; }
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const cost = a[i-1] === b[j-1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + cost);
        }
    }
    return dp[m][n];
}

// Matches a local artist name to a Deezer artist ID by searching the Deezer API.
// Uses the cached ID if available, otherwise performs a search.
function matchDeezerArtist(artistName, priority = false) {
    if (!artistName) return null;
    const aLower = artistName.toLowerCase();
    
    // Check cache first
    if (deezerArtistIdCache[aLower]) {
        debugLog("Deezer: Found cached ID " + deezerArtistIdCache[aLower] + " for " + artistName);
        return deezerArtistIdCache[aLower];
    }
    
    // Return a promise-like result; actual ID resolution happens via HTTP
    const normalized = normalizeArtistName(artistName);
    if (!normalized) return null;
    
    // Queue search request; the result is processed when the request settles
    const searchUrl = 'https://api.deezer.com/search/artist?q=' + encodeURIComponent(normalized) + '&limit=5&output=json';
    queueHttpRequest(0, searchUrl, getDeezerHeaders(), "", { artist: artistName, type: 'deezer_search' }, priority);
    return -1; // -1 means pending
}

function getDeezerHeaders() {
    return {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "application/json",
        "Accept-Language": "en-US,en;q=0.9"
    };
}

// HTML entity decoding and Last.fm image-hash extraction live only inside WORKER_SOURCE;
// all scraping runs in the parse Worker.

// Resolves a country name or code to a standardized two-letter country code.
function _resolveFlagCode(name) {
    if (!name) return '';
    const n = name.trim().toLowerCase();
    if (n.length === 2) return n;
    // Fallback: return the name itself to support full-name matches in the folder
    return COUNTRY_NAME_MAP.get(n) || n;
}

/** Performance optimized file check */
function checkFlagExists(path) {
    if (flagExistenceCache.has(path)) return flagExistenceCache.get(path);
    const exists = utils.FileExists(path);
    flagExistenceCache.set(path, exists);
    return exists;
}

// Updates the country flag image based on various metadata sources.
function updateFlag(handle) {
    flagImg = null;
    flagW = 0;
    // Cancel a still-pending biography-analysis fallback from the previous artist, so it cannot
    // fire later and write this artist's country code under the previous artist's key.
    if (bioFlagTimer) { window.ClearTimeout(bioFlagTimer); bioFlagTimer = null; }
    if (!artist || textMode) return;
    // Skip flag loading when panel is hidden and deactivation is enabled
    if (deactivateOnInvisibility && !window.IsVisible) return;
    debugLog(`Starting flag update for artist: ${artist}`);

    const aLower = artist.toLowerCase();
    // Artists (and biography text) the analysis below was scheduled for, so the delayed callback can
    // verify it is still relevant instead of acting on the previous artist.
    const scheduledArtist = artist;
    const scheduledBio = bioText;

    // 0. Check persistent artist cache
    if (artistCountryCodes[aLower]) {
        const code = artistCountryCodes[aLower].toLowerCase();
        const path = fb.ProfilePath + 'assets\\flags\\' + code + '.png';
        debugLog(`Checking persistent artist cache for ${aLower}. Code: ${code}, Path: ${path}`);
        if (checkFlagExists(path)) {
            flagImg = gdi.Image(path);
            if (flagImg) {
                flagW = Math.round(flagH * flagImg.Width / flagImg.Height);
                debugLog(`Flag found in persistent cache for ${aLower}: ${code}`);
                return;
            }
        }
    } //

    // Helper function to check if a flag image exists for a given name/code and load it.
    const checkAndLoad = (name) => {
        if (!name) return false; // Skip if name is empty.
        
        const n = name.trim().toLowerCase();
        debugLog(`_resolveFlagCode called for name: "${name}"`);
        let code = _resolveFlagCode(n);

        if (!code) return false;
        const path = fb.ProfilePath + 'assets\\flags\\' + code.toLowerCase() + '.png';
        if (checkFlagExists(path)) {
            flagImg = gdi.Image(path);
            if (flagImg) {
                flagW = Math.round(flagH * flagImg.Width / flagImg.Height);
                debugLog(`Successfully loaded flag for "${name}" (code: ${code}) from: ${path}`);
                // Update persistent cache if new or changed
                if (artistCountryCodes[aLower] !== code.toUpperCase()) {
                    artistCountryCodes[aLower] = code.toUpperCase();
                    saveCountryCodes();
                }
                return true;
            }
            debugLog(`Failed to load flag image from path: ${path}`);
        }
        debugLog(`Flag image not found at path: ${path}`);
        return false;
    }; //

    // Priority 1: Local file metadata
    if (handle) {
        debugLog("Checking local file metadata for flag.");
        const v_country = tf_country.EvalWithMetadb(handle);
        const v_locale = tf_locale.EvalWithMetadb(handle);

        if (v_country) {
            debugLog(`Found country tag: "${v_country}"`);
            if (checkAndLoad(v_country)) return;
            const parts = v_country.split(/[;/,]/).map(s => s.trim()).filter(Boolean);
            for (const part of parts) {
                if (checkAndLoad(part)) return;
            }
        }
        if (v_locale) {
            debugLog(`Found locale last.fm tag: "${v_locale}"`);
            if (checkAndLoad(v_locale)) return;
            const parts = v_locale.split(/[;/,]/).map(s => s.trim()).filter(Boolean);
            for (const part of parts) {
                if (checkAndLoad(part)) return;
            }
        }
    } //

    // Priority 2: Scraped Last.fm location data (Founded In)
    if (!flagImg) {
        debugLog("Checking scraped Last.fm location data for flag.");
        if (foundedIn) {
            debugLog(`Found 'Founded In': "${foundedIn}"`);
            if (checkAndLoad(foundedIn)) return;
            const parts = foundedIn.split(/[;/,]/).map(s => s.trim()).filter(Boolean);
            for (const part of parts) {
                if (checkAndLoad(part)) return;
            }
        }
    } //

    // Priority 2b: MusicBrainz country
    if (!flagImg && musicBrainzSource && mbCountry) {
        debugLog("Checking MusicBrainz country for flag: " + mbCountry);
        if (checkAndLoad(mbCountry)) return;
    }

    // Priority 3: Biography Analysis (low priority, delayed)
    if (!flagImg && bioText) {
        debugLog("Deferring biography analysis for flag detection (low priority).");
        bioFlagTimer = window.SetTimeout(() => {
            bioFlagTimer = null;
            // Bail out if the panel moved on: a different artist or a rebuilt biography means this
            // analysis is stale, and acting on it would cache the wrong country for this artist.
            if (artist !== scheduledArtist || bioText !== scheduledBio || textMode) {
                debugLog("Skipping deferred biography flag analysis: artist or biography changed.");
                return;
            }
            // Re-check flagImg in case a higher priority task found it during the delay
            if (flagImg) {
                debugLog("Flag already found by higher priority task, skipping bio analysis.");
                return;
            }
            const bioSnippet = scheduledBio.slice(0, 1000); // Focus on the first 1000 characters of the bio
            const match = bioSnippet.match(countryRegex);
            if (match) {
                debugLog(`Flag found in biography analysis: "${match[1]}"`);
                checkAndLoad(match[1]);
                window.Repaint(); // Repaint after delayed flag update
            } else {
                debugLog("No flag found in biography analysis.");
            }
        }, 2000); // Increased to 2s to reduce disk hits during rapid navigation
    }
}

const LOCAL_IMAGE_EXTS = ['jpg', 'jpeg', 'png', 'bmp'];
const LOCAL_IMAGE_PRIORITY = ['cover', 'folder', 'front', 'albumart', 'album'];

// Scans the track directory (and one folder deep only) for image files, returning deduplicated,
// basename-priority-sorted absolute paths. Memoized by directory. JSplitter's utils.Glob `*` can
// match across path separators, so depth is enforced by counting path components after the directory
// rather than relying on the glob pattern alone.
function scanLocalTrackImages(trackDir) {
    if (!trackDir || !useTrackLocalImages) return [];
    if (lastTrackDirKey === trackDir && localImageScanCache) return localImageScanCache;
    if (!utils.IsDirectory(trackDir)) {
        lastTrackDirKey = trackDir;
        localImageScanCache = [];
        return [];
    }
    const lower = trackDir.toLowerCase();
    const withinOneDeep = (p) => {
        const rel = p.substring(trackDir.length);
        return rel.split('\\').filter(Boolean).length <= 2;
    };
    const seen = new Set();
    const found = [];
    for (const ext of LOCAL_IMAGE_EXTS) {
        const batches = [utils.Glob(trackDir + '*.' + ext), utils.Glob(trackDir + '*\\*.' + ext)];
        for (let b = 0; b < batches.length; b++) {
            const files = batches[b];
            for (let i = 0; i < files.length; i++) {
                const p = files[i];
                if (p.toLowerCase().indexOf(lower) !== 0 || !withinOneDeep(p)) continue;
                const norm = p.toLowerCase();
                if (seen.has(norm)) continue;
                seen.add(norm);
                found.push(p);
            }
        }
    }
    found.sort((a, b) => {
        const ba = a.substring(a.lastIndexOf('\\') + 1).replace(/\.[^.]+$/, '').toLowerCase();
        const bb = b.substring(b.lastIndexOf('\\') + 1).replace(/\.[^.]+$/, '').toLowerCase();
        const ia = LOCAL_IMAGE_PRIORITY.indexOf(ba);
        const ib = LOCAL_IMAGE_PRIORITY.indexOf(bb);
        if (ia !== ib) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        return ba.localeCompare(bb);
    });
    lastTrackDirKey = trackDir;
    localImageScanCache = found;
    return found;
}

// Loads local artist images into the gallery, filtering out blacklisted ones.
// Priority-based assembly: 1 Apple Music portrait + 1 Deezer image + Last.fm images up to the
// configured per-artist limit (default 10).
// artistImageSources is kept index-aligned with artistImagePaths
// ('apple' | 'deezer' | 'lastfm' | 'local').
// Display names for the online image sources, used by the on-image source badge in on_paint().
const ONLINE_SOURCE_LABELS = { apple: 'Apple Music', deezer: 'Deezer', lastfm: 'Last.fm', audiodb: 'TheAudioDB', fanart: 'fanart.tv' };

/**
 * True when the gallery holds images from more than one online source, which is the only case where
 * the source of the image on screen is not self-evident and the badge is worth drawing.
 * Allocation-free and short-circuits, because on_paint() calls it on every frame.
 * @returns {boolean} True when at least two distinct non-local sources are present
 */
function hasMixedOnlineSources() {
    let seen = '';
    for (let i = 0; i < artistImageSources.length; i++) {
        const src = artistImageSources[i];
        if (src === 'local' || src === 'albumart') continue;
        if (!seen) { seen = src; continue; }
        if (src !== seen) return true;
    }
    return false;
}

/** True when a gallery path is the virtual album-art entry rather than a file on disk. */
function isAlbumArtGalleryEntry(path) {
    return path === ALBUM_ART_GALLERY_PATH;
}

/** Number of real file-backed gallery entries, excluding the virtual album-art entry. */
function realArtistImageCount() {
    let count = 0;
    for (let i = 0; i < artistImagePaths.length; i++) {
        if (!isAlbumArtGalleryEntry(artistImagePaths[i])) count++;
    }
    return count;
}

/**
 * Keeps the virtual album-art entry aligned with the placeholder state: appended LAST while the
 * album art placeholder is available, removed otherwise. Returns true when the entries changed.
 * @returns {boolean} True when the gallery arrays changed
 */
function syncAlbumArtGalleryEntry() {
    const wantEntry = !!artist && !textMode && usePlaceholderArt && !!placeholderImg;
    const idx = artistImagePaths.indexOf(ALBUM_ART_GALLERY_PATH);
    if (!wantEntry) {
        if (idx === -1) return false;
        artistImagePaths.splice(idx, 1);
        artistImageSources.splice(idx, 1);
        thumbCache.delete(ALBUM_ART_GALLERY_PATH);
        if (galleryIndex === idx) {
            galleryIndex = 0;
            albumArtGallerySelected = false;
        } else if (galleryIndex > idx) {
            galleryIndex--;
        }
        return true;
    }
    if (idx !== -1) return false;
    artistImagePaths.push(ALBUM_ART_GALLERY_PATH);
    artistImageSources.push('albumart');
    return true;
}

/**
 * Collects one image per ordered file-name prefix from a source image folder, skipping blacklisted ids.
 * @param {string} folder Per-artist source image folder
 * @param {string[]} prefixes File-name prefixes in gallery priority order
 * @param {string[]} artistBlacklist Blacklisted image ids for this artist
 * @returns {string[]} Image paths in priority order
 */
function collectSourceImages(folder, prefixes, artistBlacklist) {
    if (!utils.IsDirectory(folder)) return [];
    const all = utils.Glob(folder + "*.jpg");
    const out = [];
    for (let p = 0; p < prefixes.length; p++) {
        for (let i = 0; i < all.length; i++) {
            const fileName = all[i].substring(all[i].lastIndexOf('\\') + 1);
            if (fileName.indexOf(prefixes[p]) !== 0) continue;
            const imageId = fileName.replace('.jpg', '');
            if (artistBlacklist.indexOf(imageId) !== -1) continue;
            out.push(all[i]);
            break;
        }
    }
    return out;
}

function loadGallery() {
    const wasAlbumArtSelected = albumArtGallerySelected;
    artistImagePaths = [];
    artistImageSources = [];
    // Skip gallery loading when panel is hidden and deactivation is enabled
    if (!artist || (deactivateOnInvisibility && !window.IsVisible)) return;
    const artistBlacklist = blacklist[artist] || [];

    // Restore any images left in a refresh backup folder by an interrupted Refresh Artist Data.
    recoverStaleRefreshBackups(artist);

    const appleFolder = getAppleImageFolderPath(artist);
    const deezerFolder = getDeezerImageFolderPath(artist);
    const lfmFolder = getImageArtistFolderPath(artist);

    // Collect the Apple Music portrait (prefixed with apple_). One per artist, and only the first
    // non-blacklisted file, mirroring the Deezer block below.
    let appleFile = null;
    if (applePortraitEnabled && utils.IsDirectory(appleFolder)) {
        const allAppleFiles = utils.Glob(appleFolder + "*.jpg");
        for (let i = 0; i < allAppleFiles.length; i++) {
            const fileName = allAppleFiles[i].substring(allAppleFiles[i].lastIndexOf('\\') + 1);
            const imageId = fileName.replace('.jpg', '');
            if (artistBlacklist.indexOf(imageId) !== -1) continue;
            appleFile = allAppleFiles[i];
            break; // Only take the first Apple portrait
        }
    }

    // Collect Deezer images (prefixed with deezer_)
    let deezerFiles = [];
    if (deezerImageEnabled && utils.IsDirectory(deezerFolder)) {
        const allDeezerFiles = utils.Glob(deezerFolder + "*.jpg");
        for (let i = 0; i < allDeezerFiles.length; i++) {
            const fileName = allDeezerFiles[i].substring(allDeezerFiles[i].lastIndexOf('\\') + 1);
            const imageId = fileName.replace('.jpg', '');
            if (artistBlacklist.indexOf(imageId) !== -1) continue;
            deezerFiles.push(allDeezerFiles[i]);
            break; // Only take the first Deezer image
        }
    }

    // TheAudioDB (thumb + fanart) and fanart.tv (thumb + background), each in its own priority order.
    const audioDbFiles = audioDbImageEnabled
        ? collectSourceImages(getAudioDbImageFolderPath(artist), ['audiodb_thumb_', 'audiodb_fanart_'], artistBlacklist)
        : [];
    const fanartFiles = fanartImageEnabled
        ? collectSourceImages(getFanartImageFolderPath(artist), ['fanart_thumb_', 'fanart_bg_'], artistBlacklist)
        : [];

    // Collect Last.fm images up to the effective per-artist limit (default 10). The single Deezer
    // image counts separately below, so Last.fm images can reach the full configured cap.
    let lfmFiles = [];
    if (lastfmImageEnabled && utils.IsDirectory(lfmFolder)) {
        lfmFiles = utils.Glob(lfmFolder + "*.jpg");
    }
    // Purge any placeholder art an earlier build cached as a real photo. It is hidden from the
    // gallery immediately, and deleting it also frees the gallery slot it was consuming in the
    // per-artist budget (a folder holding only a placeholder used to look full and never re-scraped).
    let placeholdersRemoved = 0;
    lfmFiles = lfmFiles.filter(function (filePath) {
        const id = filePath.substring(filePath.lastIndexOf('\\') + 1).replace('.jpg', '');
        if (PLACEHOLDER_HASHES.indexOf(id) === -1) return true;
        utils.RemovePath(filePath);
        placeholdersRemoved++;
        return false;
    });
    if (placeholdersRemoved > 0) {
        invalidateImageCountSnapshot(artist);
        debugLog('Removed ' + placeholdersRemoved + ' placeholder image(s) from the ' + artist + ' gallery.');
    }

    const lfmCap = getLastfmImageCap(artist);
    const filteredLfm = [];
    const seen = new Set();
    for (let i = 0; i < lfmFiles.length; i++) {
        if (filteredLfm.length >= lfmCap) break; // Honor the configured per-artist limit
        const fileName = lfmFiles[i].substring(lfmFiles[i].lastIndexOf('\\') + 1);
        const imageId = fileName.replace('.jpg', '');
        if (artistBlacklist.indexOf(imageId) !== -1) continue;
        if (imageId.indexOf('deezer_') === 0) continue; // Skip Deezer-prefixed images in LFM folder
        if (seen.has(lfmFiles[i])) continue;
        seen.add(lfmFiles[i]);
        filteredLfm.push(lfmFiles[i]);
    }

    // Priority-based gallery assembly: the Apple Music portrait is the primary image, then Deezer,
    // TheAudioDB, fanart.tv and Last.fm. An artist missing a source falls back to the next one
    // automatically.
    if (appleFile) {
        artistImagePaths.push(appleFile);
        artistImageSources.push('apple');
    }
    if (deezerFiles.length > 0) {
        artistImagePaths.push(deezerFiles[0]);
        artistImageSources.push('deezer');
    }
    for (let i = 0; i < audioDbFiles.length; i++) {
        artistImagePaths.push(audioDbFiles[i]);
        artistImageSources.push('audiodb');
    }
    for (let i = 0; i < fanartFiles.length; i++) {
        artistImagePaths.push(fanartFiles[i]);
        artistImageSources.push('fanart');
    }
    for (let i = 0; i < filteredLfm.length; i++) {
        artistImagePaths.push(filteredLfm[i]);
        artistImageSources.push('lastfm');
    }

    // Local track-folder images (opt-in), appended AFTER the downloaded art as supplementary
    // gallery/filmstrip images. The main image and blur source stay the first online image
    // (unchanged); clicking a local filmstrip thumbnail makes it primary via the normal
    // galleryIndex -> artistImagePaths[i] path. Local images are NOT subject to the Last.fm
    // image cap (they are not downloads).
    if (useTrackLocalImages && currentTrackDir) {
        const localFiles = scanLocalTrackImages(currentTrackDir);
        if (localFiles.length) {
            artistImagePaths = artistImagePaths.concat(localFiles);
            artistImageSources = artistImageSources.concat(new Array(localFiles.length).fill('local'));
        }
    }

    // Per-artist default image: if the user pinned one (artist_default_images.json), promote it
    // to the first gallery slot so it is the first image shown whenever this artist's page loads.
    const defaultImageId = artistDefaultImages[artist.toLowerCase()];
    if (defaultImageId) {
        const defIdx = artistImagePaths.findIndex(p => {
            const fn = p.substring(p.lastIndexOf('\\') + 1);
            return fn.replace('.jpg', '') === defaultImageId;
        });
        if (defIdx > 0) {
            const defPath = artistImagePaths.splice(defIdx, 1)[0];
            const defSrc = artistImageSources.splice(defIdx, 1)[0];
            artistImagePaths.unshift(defPath);
            artistImageSources.unshift(defSrc);
            debugLog('Promoted default image ' + defaultImageId + ' to first gallery slot for ' + artist);
        }
    }

    // Album art stays in the gallery as the very last entry while the placeholder is available.
    if (!textMode && usePlaceholderArt && placeholderImg) {
        artistImagePaths.push(ALBUM_ART_GALLERY_PATH);
        artistImageSources.push('albumart');
        if (wasAlbumArtSelected) galleryIndex = artistImagePaths.length - 1;
    }

    if (galleryIndex >= artistImagePaths.length) {
        galleryIndex = 0;
        if (artistImagePaths.length === 0) artistImg = null;
        albumArtGallerySelected = false;
    }
    // Keep the album-art flag coherent if its entry disappeared while selected.
    if (albumArtGallerySelected && !isAlbumArtGalleryEntry(artistImagePaths[galleryIndex] || '')) {
        albumArtGallerySelected = false;
    }
    debugLog("Gallery loaded: " + artistImagePaths.length + " images found (Apple: " + (appleFile ? 1 : 0) + ", Deezer: " + deezerFiles.length + ", TheAudioDB: " + audioDbFiles.length + ", fanart.tv: " + fanartFiles.length + ", Last.fm: " + filteredLfm.length + ", local: " + artistImageSources.filter(s => s === 'local').length + ").");
    loadFilmstripThumbs();
}

// Coalescing wrapper for loadGallery(), for the burst callers: image-download completions, the Deezer
// scrape, and loadArtistImage(). A new artist downloads several images within a few seconds, and each
// completion used to run loadGallery() — 2 folder enumerations plus a full filmstrip rebuild — so the
// work was quadratic in the image count. Coalescing (rather than debouncing) bounds the reload rate to
// one per interval without letting a continuous burst postpone the reload indefinitely.
//
// Callers that read artistImagePaths synchronously in the same turn — updateArtist and the menu
// actions — keep calling loadGallery() directly. (25.2)
let galleryReloadTimer = null;
const GALLERY_RELOAD_COALESCE_MS = 300;

function scheduleGalleryReload() {
    if (galleryReloadTimer !== null) return;
    galleryReloadTimer = window.SetTimeout(() => {
        galleryReloadTimer = null;
        if (textMode) return;
        loadGallery();
        window.Repaint();
    }, GALLERY_RELOAD_COALESCE_MS);
}

// Lazily loads (and caches) filmstrip thumbnails for the current gallery image set.
// Drawing falls back to a placeholder box until each thumbnail is ready.
//
// Thumbnails are DOWNSCALED to roughly the rendered thumb size instead of caching the source
// image: gdi.LoadImageAsyncV2() has no size parameter, so the previous code held up to
// the per-artist image limit full-resolution GdiBitmaps for a strip that draws them at
// filmstripThumbSize (max 160 px). thumbCacheSize records the size the entries were built for so
// a thumb-size change can be detected and the cache rebuilt.
let thumbCacheSize = 0;

/**
 * Target pixel size for a filmstrip thumbnail: the configured thumb size scaled by the hover zoom,
 * plus a small margin, floored at 32 px. Matches what drawFilmstrip() can actually ask for.
 * @returns {number} Target edge length in pixels
 */
function getFilmstripThumbCacheSize() {
    const base = getFilmstripThumbSize() * FILMSTRIP_HOVER_ZOOM + 4;
    return Math.max(32, Math.ceil(base));
}

/**
 * Scales a loaded source bitmap down to the thumbnail cache size, preserving aspect ratio.
 * Images already at or below the target are kept as-is.
 * @param {GdiBitmap} img Loaded source bitmap
 * @param {number} target Target edge length in pixels
 * @returns {GdiBitmap} The (possibly resized) bitmap
 */
function downscaleThumb(img, target) {
    try {
        if (img.Width <= target && img.Height <= target) return img;
        const ratio = Math.min(target / img.Width, target / img.Height);
        const w = Math.max(1, Math.round(img.Width * ratio));
        const h = Math.max(1, Math.round(img.Height * ratio));
        if (w >= img.Width && h >= img.Height) return img;
        return img.Resize(w, h, 0);
    } catch (e) {
        debugLog('Thumbnail downscale failed: ' + e);
        return img;
    }
}

function loadFilmstripThumbs() {
    if (filmstripMode === FILMSTRIP_MODE_OFF || artistImagePaths.length === 0) {
        thumbCache.clear();
        thumbCacheSize = 0;
        clearCircularThumbs();
        return;
    }
    const target = getFilmstripThumbCacheSize();
    if (target !== thumbCacheSize) {
        // Cached thumbs were built for a different size, so they cannot be reused. This is the only
        // case that warrants dropping everything.
        thumbCache.clear();
        thumbCacheSize = target;
        clearCircularThumbs();
    } else {
        // Otherwise evict only the paths the new gallery no longer contains (blacklisted, deleted or
        // capped out). The previous version cleared the whole cache unconditionally, and loadGallery()
        // ran once per completed image download, so a burst of N downloads re-decoded all N images N
        // times over. (25.2)
        const wanted = new Set(artistImagePaths);
        for (const path of thumbCache.keys()) {
            if (!wanted.has(path)) thumbCache.delete(path);
        }
    }
    for (let i = 0; i < artistImagePaths.length; i++) {
        const path = artistImagePaths[i];
        if (!path || thumbCache.has(path)) continue;
        if (isAlbumArtGalleryEntry(path)) {
            if (placeholderImg) thumbCache.set(path, downscaleThumb(placeholderImg, target));
            continue;
        }
        // A duplicate in-flight request for the same path is harmless: the resolve is idempotent.
        gdi.LoadImageAsyncV2(window.ID, path).then(img => {
            if (img) {
                thumbCache.set(path, downscaleThumb(img, target));
                window.Repaint();
            }
        }).catch(e => debugLog("Error loading image: " + e));
    }
}

// Returns the cached filmstrip thumbnail for a gallery path, or null if not yet loaded.
function getFilmstripThumb(path) {
    if (thumbCache.has(path)) return thumbCache.get(path);
    if (isAlbumArtGalleryEntry(path)) return placeholderImg;
    return null;
}

// Draws a filmstrip thumbnail masked into a circle, applied to EVERY thumbnail when the
// circular shape is enabled. Uses a bitmap brush + ellipse fill (the same robust technique as
// 2ndPlaylist.js paintShapedImage / createShapedArtBrush) so the circular shape is correct at any
// size and is not affected by the dynamic filmstrip thumb sizing from getFilmstripThumbSize().
// The base square thumbnail is cover-fit into an S x S bitmap, then an ellipse is filled with a
// bitmap brush translated to the destination. Anti-alias is enabled for a clean edge and reset after.
//
// Cache is keyed by the identity of the source bitmap (a WeakMap), NOT by its pixel dimensions:
// two different gallery images frequently share identical dimensions, and a dimension key made the
// second thumbnail render the first thumbnail's art.
let circCoverCache = new WeakMap(); // GdiBitmap -> Map(S -> S x S cover-fit bitmap)
let circBrushCache = new WeakMap(); // GdiBitmap cover -> GdiBrush

// WeakMap has no clear(), so dropping the cached covers means installing a fresh one. Reassign rather
// than mutate so the old entries become unreachable and are collected with their source bitmaps.
function clearCircularThumbs() {
    circCoverCache = new WeakMap();
    circBrushCache = new WeakMap();
}

function getCircularCover(base, S) {
    if (!base || !base.Width) return null;
    let bySize = circCoverCache.get(base);
    if (!bySize) {
        bySize = new Map();
        circCoverCache.set(base, bySize);
    } else {
        const hit = bySize.get(S);
        if (hit) return hit;
    }
    const tmp = gdi.CreateImage(S, S);
    if (!tmp) return null;
    const g = tmp.GetGraphics();
    try {
        // Cover-fit the source into the SxS bitmap (center-crop) instead of stretching it, so portrait and
        // landscape photos both fill the circle without aspect-ratio distortion.
        const scale = Math.max(S / base.Width, S / base.Height);
        const srcW = S / scale;
        const srcH = S / scale;
        const sx = (base.Width - srcW) / 2;
        const sy = (base.Height - srcH) / 2;
        g.DrawImage(base, 0, 0, S, S, sx, sy, srcW, srcH);
    } finally {
        // ReleaseGraphics is the only release protocol for a GDI image, so a throw from DrawImage
        // must not leave tmp locked for good - a locked bitmap cannot be reclaimed at all.
        tmp.ReleaseGraphics(g);
    }
    if (bySize.size > 32) bySize.clear();
    bySize.set(S, tmp);
    return tmp;
}

// One reusable bitmap brush per cover bitmap. Creating a GdiBrush inside the paint path allocated a new
// brush for every thumbnail on every frame, which is the brush equivalent of passing a bare color to a
// draw call. The brush transform is reset before each use because it is mutated per draw position.
function getCircularBrush(cover) {
    let brush = circBrushCache.get(cover);
    if (!brush) {
        brush = gdi.Brush(BrushType.Bitmap, cover);
        circBrushCache.set(cover, brush);
    }
    return brush;
}
function drawCircularThumb(gr, base, bx, by, S) {
    if (!base) return;
    const cover = getCircularCover(base, S);
    if (!cover) return;
    try {
        const brush = getCircularBrush(cover);
        brush.ResetTransform();
        brush.Translate(bx, by);
        gr.SetSmoothingMode(SmoothingMode.AntiAlias);
        gr.FillEllipse(bx, by, S, S, brush);
    } catch (e) {
        // Fallback: draw the square cover if brush masking is unavailable.
        _drawImage(gr, cover, bx, by, S, S, 255);
    } finally {
        gr.SetSmoothingMode(SmoothingMode.None);
    }
}

// Main function to update artist information and UI.
function updateArtist(newArtist, forceRefresh = false, handle = null, imageRefresh = false, forceImageFetch = false) {
    // Early return for hidden panel to prevent disk I/O and network requests
    if (deactivateOnInvisibility && !window.IsVisible) {
        pendingUpdate = { artist: newArtist, handle: handle };
        return;
    }

    const artistChanged = (newArtist !== artist);
    
    if (!newArtist || newArtist === "" || newArtist === "?") {
        // Clearing the artist must also invalidate any cache wait scheduled for the artist we are
        // leaving, otherwise its re-entry would pass the generation check and set `artist` back.
        currentFetchId++;
        artist = "";
        clearPlaceholderArt();
        bioText = (handle && handle.Path.indexOf('http') === 0) ? "Waiting for stream metadata..." : "";
        bioDeezer = ""; bioLastfm = ""; bioWikipedia = ""; bioAudioDb = "";
        updateTotalHeight();
        checkLoadingState();
        window.Repaint();
        return;
    }

    // imageRefresh belongs in this guard: blacklistCurrentImage(), deleteCurrentImage() and the
    // "Clear Blacklist" menu action all ask for an image-only refresh of the *current* artist, so
    // omitting it made their updateArtist() call a no-op and left the replacement-image scrape
    // in blacklistCurrentImage() unreachable.
    if (!forceRefresh && !artistChanged && !imageRefresh && !forceImageFetch) return;

    // The per-artist JSON cache is read and parsed in the parse Worker, so the panel thread never
    // blocks on a 50-200 KB blob. handleArtistChange() dispatches that read immediately before
    // calling this function, so a reply cannot have arrived yet and the wait below normally
    // engages once per artist per session and resolves on the next poll. Waiting is still the right
    // behavior: reporting a cache miss for an artist whose data is already on disk would fire a
    // redundant network fetch and then be overwritten by the late reply.
    // The wait sits before any state mutation so the re-entry cannot double-reset, and is bounded
    // twice over: by the deadline below and by the generation token. forceRefresh skips it, since it
    // ignores the cache anyway.
    //
    // Accepted trade-off: because the wait precedes `artist = newArtist`, a genuine artist change
    // keeps painting the OUTGOING artist for one poll interval (measured in the tens of ms, and
    // shorter than the 200 ms focus debounce this panel already sits behind) instead of switching
    // instantly. Swapping the alternative — clearing state immediately and showing "Fetching info…"
// // — would trade a cached artist flashing an empty panel, which is what the wait exists to prevent.
    //
    // `updateId` is this call's generation token and is reused by the fetch watchdog further down, so
    // each call bumps currentFetchId exactly once. It is the correct staleness guard for the re-entry:
    // `artist === newArtist` cannot be used, because at this point `artist` still holds the PREVIOUS
    // artist for a genuine change, so that test is false precisely in the case we need to re-enter.
    // Events that clear `artist` without going through updateArtist() (playback stop, an empty focus
    // item) must bump currentFetchId too, or a wait in flight would resurrect the old artist.
    const updateId = ++currentFetchId;
    if (!forceRefresh) {
        const pendingRead = getPendingCacheRead(newArtist);
        if (pendingRead && !artistDataCache[getArtistIdentity(newArtist).cacheKey]) {
            if (!pendingRead.deadline) pendingRead.deadline = Date.now() + CACHE_READ_WAIT_MS;
            if (Date.now() < pendingRead.deadline) {
                window.SetTimeout(() => {
                    if (updateId === currentFetchId) {
                        updateArtist(newArtist, forceRefresh, handle, imageRefresh, forceImageFetch);
                    }
                }, CACHE_READ_POLL_MS);
                return;
            }
            // Wait expired (Worker wedged, or the file is enormous): drop the entry so the inline
            // fallback below can still read the cache from disk, then take the cache-miss path.
            expirePendingCacheRead(newArtist);
        }
    }

    if (newArtist && artistMetadataBlacklist[newArtist.toLowerCase()]) {
        artist = newArtist;
        debugLog("Artist " + artist + " is blacklisted. Skipping fetch.");
        bioText = "Artist '" + artist + "' is blacklisted from metadata display.";
        bioDeezer = ""; bioLastfm = ""; bioWikipedia = ""; bioAudioDb = "";
        tags = []; topTracks = []; similarArtists = []; artistImg = null;
        topAlbums = []; topAlbumArtImgs = {};
        galleryTransitioningImg = null; clearPlaceholderArt(); blurredArtistImg = null; lastBlurredSource = null;
        birthday = ""; age = ""; foundedIn = ""; yearsActive = ""; mbCountry = "";
        formatBio();
        updateTotalHeight();
        checkLoadingState();
        window.Repaint();
        return;
    }

    autoScrollStartTime = Date.now() + (autoScrollDelay * 1000);

    // API key is optional: without it the Last.fm API calls (top-tracks/similar/albums) are
    // skipped, while images, metadata, biography and tags are all scraped from the artist pages.
    const hasApiKey = isApiKeyConfigured();
//
    artist = newArtist;
    if (artistChanged || imageRefresh) {
        if (artistChanged) retryCount = 0;
        if (artistImg && !textMode) {
            if (enableImageCrossfade) { // Only start cross-fade if enabled
                galleryTransitioningImg = artistImg;
                startGalleryFade();
            } else { // If cross-fade is disabled, clear transitioning image immediately
                galleryTransitioningImg = null;
            }
        }
        artistImg = null;
        // The album-art placeholder belongs to the current track, not the viewed artist, so keep
        // it across an artist switch instead of clearing the fetch that just started. Auto-scrape
        // deliberately skips placeholders to stay fast.
        if (isAutoScraping) {
            clearPlaceholderArt();
        } else {
            albumArtGallerySelected = false;
        }
        blurredArtistImg = null;
        lastBlurredSource = null;
        galleryIndex = 0;
        artistImagePaths = [];
        artistImageSources = [];
        // Keep the current track's album art in the gallery as the last entry while it is available.
        if (!isAutoScraping && !textMode && syncAlbumArtGalleryEntry()) {
            thumbCache.delete(ALBUM_ART_GALLERY_PATH);
            loadFilmstripThumbs();
        }
        // Rebuild the blurred background for the new artist right away (e.g. from the album-art
        // placeholder) so it is not left blank until some later image load.
        updateBlurredImage();
        // Nothing on disk changed, but the artist did — drop its cached
        // image count so a force refresh is not masked by a pre-refresh
        // count. The identity cache needs no reset: getArtistIdentity is
        // a pure function of the name, so no entry can go stale.
        invalidateImageCountSnapshot(artist);
    }

    scrollY = 0; // Reset current scroll position
    scrollVelocity = 0; // Reset scroll velocity
    targetScrollY = 0;
    birthday = "";
    age = "";
    foundedIn = "";
    yearsActive = "";
    mbCountry = "";
    similarArtistsStartY = 0;
    bioLines = [];
    // bioLines is being emptied behind formatBio()'s back, so its memo is now stale. Without this,
    // navigating away and back to an artist with a byte-identical biography would hit the memo and
    // leave nothing to draw (25.2).
    invalidateBioFormat();
    // Clear bioText too. Otherwise the *previous* artist's biography stayed on screen until the
    // first rebuildCombinedBio() for the new artist, and a formatBio() from on_size or a font change
    // re-rendered it under the new artist's name.
    bioText = "";
    bioDeezer = "";
    bioLastfm = "";
    bioWikipedia = "";
    bioAudioDb = "";
    deezerData = { artistImg: null, bio: '', topTrack: '', topTracks: [], albums: [], similarArtists: [] };
    tags = [];
    topTracks = [];
    topAlbums = [];
    topAlbumArtImgs = {};
    similarArtists = [];
    selectionStart = -1;
    selectionEnd = -1;
    // drop the Top Albums hover. topAlbums is emptied above, so a stale index would zoom
    // whichever album later lands at that position for the NEW artist until the pointer moves.
    hoverAlbumIdx = -1;

    if (forceRefresh || artistChanged) { // Clear pending requests for previous artist
        dropQueuedHttpRequestsForOtherArtists(newArtist);
    }

    // Reuses the generation token taken above so the wait and the watchdog share one bump per call.
    const fetchId = updateId;
    window.SetTimeout(() => {
        if (fetchId === currentFetchId && artist === newArtist && bioText.indexOf("Fetching") === 0) {
            debugLog("Fetch timeout reached for " + newArtist);
            if (retryCount < MAX_RETRIES) {
                retryCount++;
                debugLog("Timeout retry (" + retryCount + ")...");
                updateArtist(newArtist, true);
            } else {
                bioLastfm = '';
                bioText = "Information not found on Last.fm or Deezer, or request timed out.";
                rebuildCombinedBio();
                updateTotalHeight();
                if (isAutoScraping) { // New: Update auto-scrape progress on error
                    autoScrapeCurrent++;
                    processNextAutoScrape();
                }
                checkLoadingState();
                window.Repaint();
            }
        }
    }, 10000);
//
    // Update country flag based on the new artist's metadata.
    if (!textMode) updateFlag(handle); // Only update flag if not in text mode
    
    // Generate a unique cache key for the artist and construct the path for cached data.
    const artistCacheKey = getArtistIdentity(artist).cacheKey;
    // The JSON cache itself is read and parsed by the parse Worker (prefetchArtistCache); if the
    // Worker is unavailable the prefetch already fell back to readArtistCacheSync(). Either way the
    // result is waiting in artistDataCache, so this path only needs the key.
    let cachedJson = forceRefresh ? null : artistDataCache[artistCacheKey];
    // Call sites that do not go through handleArtistChange() (similar-artist clicks, the multi-artist
    // dropdown, auto-scrape, menu actions) have no Worker read in flight, and the navigation path
    // reaches this too once its wait budget runs out and expirePendingCacheRead() clears the entry.
    // Read inline as a last resort so their behavior matches the pre-25.1 code exactly.
    if (!forceRefresh && !cachedJson && !getPendingCacheRead(artist)) {
        const inlineData = readArtistCacheSync(artist);
        if (inlineData) {
            touchArtistDataCache(artistCacheKey);
            artistDataCache[artistCacheKey] = inlineData;
            cachedJson = inlineData;
        }
    }
    // Whether the cached entry is actually usable. Presence alone is not enough: getArtistDataCacheEntry()
    // seeds a truthy { artistInfo: null, topTracks: null } stub, and a partially failed fetch leaves
    // artistInfo set with topTracks still null. Both used to be recognized because the on-disk guard
    // was utils.IsFile(), which is false until the cache has actually been saved — checking
    // completeness explicitly is what makes the API fallbacks below fire for those cases again.
    const hasUsableCache = !!(cachedJson && cachedJson.artistInfo && cachedJson.topTracks);
    // FIX: Images are stored per-artist under IMAGE_CACHE_DIR/<safeName>_<crc32>\, NOT directly
    // under CACHE_DIR. The previous glob (CACHE_DIR + prefix + "*.jpg") always returned empty,
    // so cached-image detection never worked. Use the real folder and exclude Deezer-prefixed files
    // to stay consistent with getArtistImageCount() / loadGallery() semantics.
    const cachedImagesRaw = utils.Glob(getImageArtistFolderPath(artist) + "*.jpg");
    const cachedImages = cachedImagesRaw.filter(p => {
        const id = p.substring(p.lastIndexOf('\\') + 1).replace('.jpg', '');
        return id.indexOf('deezer_') !== 0;
    });
    const needsImages = !textMode || blurInTextMode;

    // Read the Deezer blob once per updateArtist() and share it between the cache-hit branch and the
    // "always fetch alongside Last.fm" branch further down. Read before the branch so both see the
    // same object regardless of which one runs.
    const deezerCache = loadDeezerCache(artist);

    // Ensure the artist data cache directory exists (once per session, not per artist).
    ensureArtistDataCacheDir();
    let galleryLoadedForUpdate = false;
    let deezerCacheRestored = false;
    // Try to load from JSON cache first (unless full force refresh or text mode) //
    if (!forceRefresh && cachedJson) {
        // The catch is NOT only about JSON.parse (that moved to the Worker): it guards the shape of
        // the cache object itself. A cache written for an artist with no biography has artistInfo but
        // no `bio` key at all, which dereferences to undefined below. Any such error must fall through
        // to the API calls rather than escaping updateArtist(), which on_paint() also calls.
        try {
            // artistInfo alone is enough to render: a keyless cache holds scraped biography/tags but
            // no topTracks, and it must still be shown instead of re-scraped on every visit. A page
            // scrape can also produce only Top Albums (artist without wiki or tags), so a cached
            // album list is likewise enough to render from cache.
            const cachedInfo = cachedJson.artistInfo;
            const cachedTracks = cachedJson.topTracks && cachedJson.topTracks.track;
            const cachedSimilar = cachedJson.similarArtists && cachedJson.similarArtists.artist;
            const cachedMbTags = Array.isArray(cachedJson.mbTags) ? cachedJson.mbTags : [];
            const cachedScraped = cachedJson.scraped || {};
            // Any cached metadata is enough to restore, not only the Last.fm API fields: an artist
            // whose Last.fm page failed or whose fetch was cut short can still have a cached
            // biography (Deezer/Wikipedia/TheAudioDB), MusicBrainz data or Top Tracks. Requiring
            // artistInfo or topAlbums alone made the panel show nothing on the next visit.
            const hasCachedMetadata = !!(cachedInfo ||
                (cachedJson.topAlbums && cachedJson.topAlbums.album) ||
                (cachedTracks && cachedTracks.length) ||
                (cachedSimilar && cachedSimilar.length) ||
                cachedJson.wikiBio || cachedJson.audioDbBio ||
                cachedJson.mbCountry || cachedJson.mbFounded || cachedJson.mbYears ||
                cachedMbTags.length ||
                cachedScraped.founded || cachedScraped.years || cachedScraped.birthday || cachedScraped.age);
            if (hasCachedMetadata) {
                debugLog("Loading artist from cache: " + artist);
                // Keep the shared ★ aggregate in sync even when no API re-fetch happens:
                // cache loads are the common path after a restart, and without this the
                // aggregate (and the 2nd Playlist indicator) would miss cached artists.
                publishTopTracksIndexEntry(artistCacheKey);
                // Populate UI elements with cached data.
                restoreArtistMetadataFromCache(cachedJson);

                // Defer heavy disk I/O and layout to keep UI responsive
                window.SetTimeout(() => {
                    if (newArtist !== artist) return;
                    // loadGallery() is deliberately NOT called here. The synchronous call further down
                    // already populated artistImagePaths earlier in this same tick, and a second call
                    // would redo 2x IsDirectory + 2x Glob and then re-run loadFilmstripThumbs(), which
                    // clears thumbCache and re-issues gdi.LoadImageAsyncV2 for every gallery image —
                    // throwing away the first call's in-flight and already-resolved decodes (25.1).
                    updateFlag(handle);
                    rebuildCombinedBio();
                    resolveTopTrackHandles();
                    updateTotalHeight();
                    updateHeaderLayout();
                    window.Repaint();
                }, 10);
                if (enableAutoScroll) startAutoScrollTask();

                // Re-scrape if images are missing, refresh requested, the "scraped" metadata is
                // empty/missing, or a keyless panel still lacks this artist's biography/tags.
                const hasMetadata = cachedJson.scraped && (cachedJson.scraped.founded || cachedJson.scraped.years || cachedJson.scraped.birthday); // Check if scraped metadata exists
                if (needsImages) {
                    if (!textMode) {
                        loadGallery(); // Populate gallery paths synchronously so the primary image matches the gallery sequence.
                        galleryLoadedForUpdate = true;
                    }
                    if (cachedImages.length === 0 || imageRefresh || !hasMetadata || artistTextMissing(newArtist)) {
                        debugLog("Metadata/Images missing or refresh requested. Triggering scraping tasks.");
                        triggerScraping(newArtist, false);
                    }
                }

                window.Repaint();
                // Last.fm data loaded from cache; also load Deezer cache for the combined display.
                if (deezerCache) {
                    deezerCacheRestored = true;
                    deezerData = deezerCache;
                    bioDeezer = bioSourceDeezer ? (deezerData.bio || '') : '';
                    if (bioSourceDeezer && deezerData.topTracks && deezerData.topTracks.length) mergeDeezerTopTracks();
                    if (bioSourceDeezer && deezerData.similarArtists && deezerData.similarArtists.length) mergeDeezerSimilar();
                    // Keyless Top Albums fallback: only fills the section when the page (and API) had
                    // nothing, which is exactly the case this Deezer list was fetched for.
                    if (bioSourceDeezer) applyDeezerTopAlbums();
                    rebuildCombinedBio();
                    updateTotalHeight();
                    updateHeaderLayout();
                    window.Repaint();
                    // Belt-and-braces: the deferred block earlier in this cache path already
                    // re-matches, but it early-returns when the artist changed, and the Deezer rows
                    // would then never be matched (24.6).
                    scheduleResolveTopTrackHandles(newArtist);
                    // No loadGallery() here (25.1): the synchronous call a few lines above already
                    // populated artistImagePaths in this same tick and nothing touches disk in
                    // between, so a third enumeration would only discard and rebuild the filmstrip.
                }
                // Fall through to fetch Deezer (and Last.fm if not cached) below.
            } // If cached JSON is incomplete or invalid, fall through to API calls.
        } catch (e) {
            debugLog(`Error reading or parsing cached data for ${artist}: ${e}. Will fetch from API.`);
            // Fall through to API calls if the cache is corrupt or malformed.
        }
    } // if (!forceRefresh && cachedJson)

    // Display the images already saved on disk for this artist: the gallery from every source
    // folder is loaded, and the first real image is shown. This also runs on a normal artist change
    // when the artist JSON cache has no metadata (for example when the Last.fm page failed, the
    // images came from another source, or the fetch was cut short by switching artist): otherwise
    // returning to that artist showed no images at all.
    if (!textMode && needsImages && (forceRefresh || artistChanged || imageRefresh)) {
        if (!galleryLoadedForUpdate) loadGallery();
        const primaryPath = artistImagePaths.find(p => !isAlbumArtGalleryEntry(p)) || cachedImages[0];
        if (primaryPath) {
            const primaryIndex = artistImagePaths.indexOf(primaryPath);
            galleryIndex = primaryIndex >= 0 ? primaryIndex : 0;
            const loadId = ++currentImageLoadId; // Assign a new ID for this load request
            window.SetTimeout(() => {
                if (newArtist !== artist) return; // Ensure we're still on the same artist
                gdi.LoadImageAsyncV2(window.ID, primaryPath).then(image => {
                    if (newArtist === artist) {
                        if (image) {
                            debugLog("Successfully loaded cached image for " + newArtist + " (ID: " + loadId + ").");
                            setImageAndRefresh(image, loadId);
                        } else {
                            // The cached file could not be decoded. There is deliberately no
                            // "re-download from the URL in the cached API data" fallback here:
                            // artist.getInfo no longer returns artist artwork (every size is the
                            // generic placeholder) and the panel prunes that field before it ever
                            // reaches the cache, so the fallback could never fire. The scrape path
                            // re-fetches the picture instead.
                            debugLog("Cached image could not be decoded for " + newArtist + "; deferring to the next scrape.");
                        }
                    }
                }).catch(e => {
                    debugLog("Error loading cached image: " + e);
                    updateBlurredImage();
                    updateTotalHeight();
                    window.Repaint();
                });
            }, 10); // Defer image loading to avoid blocking UI.
        }
    }

    // --- Deezer data: always fetched/displayed alongside Last.fm (no source selection needed) ---
    // Read once: the cache-hit branch above and this branch used to each call loadDeezerCache(),
    // reading and JSON.parse-ing the same Deezer blob twice per artist change (25.1).
    if ((bioSourceDeezer || deezerImageEnabled) && (!deezerCache || forceRefresh)) {
        const cachedDeezerId = matchDeezerArtist(artist, true);
        if (cachedDeezerId && cachedDeezerId !== -1) {
            fetchDeezerData(artist, cachedDeezerId, true, forceRefresh);
        }
    }
    // Deezer data cached on disk when the artist JSON cache had no metadata to restore above: show
    // the cached Deezer biography, tracks, similar artists and albums instead of skipping them
    // (fetchDeezerData() also skips itself while a cached biography exists).
    if (!forceRefresh && bioSourceDeezer && deezerCache && !deezerCacheRestored) {
        deezerCacheRestored = true;
        deezerData = deezerCache;
        bioDeezer = deezerData.bio || '';
        if (deezerData.topTracks && deezerData.topTracks.length) mergeDeezerTopTracks();
        if (deezerData.similarArtists && deezerData.similarArtists.length) mergeDeezerSimilar();
        if (deezerData.albums && deezerData.albums.length && !topAlbums.length) applyDeezerTopAlbums();
        rebuildCombinedBio();
        scheduleResolveTopTrackHandles(newArtist);
        updateTotalHeight();
        updateHeaderLayout();
        window.Repaint();
    }

    // --- Apple Music portrait: the PRIMARY gallery image (27.6) ---
    // Fetched alongside the other sources rather than gated on them: it is the image shown first, so
    // it must not wait for Last.fm. Gated on the same needs-image rule as every other download.
    if (applePortraitEnabled && (!textMode || blurInTextMode)) {
        fetchApplePortrait(artist, forceRefresh);
    }

    // --- Last.fm data: fetch via API unless already cached (only when an API key is set) ---
    // The guard is cache *content*, not file existence. A corrupt or unreadable cache file now
    // correctly falls through to the API instead of suppressing the fetch and leaving the panel
    // permanently blank (25.1).
    if (bioSourceLastfm && hasApiKey && (forceRefresh || !hasUsableCache)) {
        debugLog("Fetching artist data from Last.fm API: " + artist + (forceRefresh ? " (Forced)" : ""));
        if (!bioDeezer && !bioLastfm) {
            bioText = "Fetching info...";
            rebuildCombinedBio();
            checkLoadingState();
        }
        // Queued in FIFO order on the paced API lane now that dispatch goes by host readiness:
        // artist.getInfo goes first and takes the burst token, and the following calls wait in
        // order. These stay non-priority so Apple/Deezer requests already unshifted run first.
        const infoUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getInfo';
        queueHttpRequest(0, infoUrl, getHeaders(), "", { artist: artist, type: 'info' }, false);
        const similarUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getSimilar&limit=5';
        queueHttpRequest(0, similarUrl, getHeaders(), "", { artist: artist, type: 'similar' }, false);
        const albumsUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getTopAlbums&limit=5';
        queueHttpRequest(0, albumsUrl, getHeaders(), "", { artist: artist, type: 'albums' }, false);
        const tracksUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getTopTracks&limit=10';
        queueHttpRequest(0, tracksUrl, getHeaders(), "", { artist: artist, type: 'tracks' }, false);
    }
    // Backfill: caches created before the TOP ALBUMS feature have no topAlbums entry (or fewer
    // than 3 albums); fetch the top albums for them too (without disturbing the rest of the data).
    if (bioSourceLastfm && hasApiKey && !forceRefresh && showTopAlbums && hasUsableCache) {
        const cachedAlbums = cachedJson.topAlbums;
        const cachedCount = cachedAlbums && cachedAlbums.album ? (Array.isArray(cachedAlbums.album) ? cachedAlbums.album.length : 1) : 0;
        if (cachedCount < topAlbumsLimit) {
            const albumsUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getTopAlbums&limit=5';
            queueHttpRequest(0, albumsUrl, getHeaders(), "", { artist: artist, type: 'albums' }, false);
        }
    }
    // Always scrape images, metadata, biography and tags from the artist pages (no API key required).
    // Automatic path: honors the per-artist retry cooldown (forceRefreshArtistData clears it) and
    // stays behind the Apple/Deezer work queued above because Last.fm pages are the slow/blocked lane.
    if (!textMode) triggerScraping(artist, false);
    // Wikipedia biography: supplementary third source, one batched request per artist and cached
    // afterwards. Not gated on textMode, because the biography is shown in text mode too.
    requestWikipediaBio(artist, forceRefresh, forceRefresh);
    // TheAudioDB biography: fourth source, one search request per artist and cached afterwards.
    requestAudioDbBio(artist, forceRefresh, forceRefresh);
    // MusicBrainz metadata: country, founded/area, years active and genres.
    requestMusicBrainz(artist, forceRefresh, forceRefresh);
    // fanart.tv artist images: uses the MusicBrainz ID resolved by the request above.
    if (fanartImageEnabled && (!textMode || blurInTextMode)) {
        requestFanartImages(artist, forceRefresh, forceRefresh);
    }

    // --- Dynamic image fetch: when the per-artist/global limit is raised above the current
    // count, re-scrape image candidates up to the new limit without disturbing cached bio/data. ---
    if (forceImageFetch && getArtistImageCount(artist, false) < getArtistImageLimit(artist)) {
        debugLog("Image limit increased; fetching additional images up to " + getArtistImageLimit(artist) + " for " + artist);
        // User-initiated: the raised limit must be honored immediately.
        if (!textMode) triggerScraping(artist, true, true);
    }
    checkLoadingState();
}

function getHeaders() {
    return {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Referer": "https://www.last.fm",
        "Accept-Language": "en-US,en;q=0.9"
    }; //
}

/**
 * Whether a keyless panel still needs this artist's page-derived data. True until the page has been
 * parsed once for biography/tags (scraped.textAt) and, when Top Albums is shown, for albums
 * (scraped.albumsChecked), so an artist with no wiki or no albums is not re-requested on every visit.
 * Panels with an API key never need the page for this data.
 * @param {string} artistName Artist to check
 * @returns {boolean} True when the page should be fetched (or kept) for text/albums
 */
function artistTextMissing(artistName) {
    if (!artistName || isApiKeyConfigured() || !bioSourceLastfm) return false;
    const entry = artistDataCache[getArtistIdentity(artistName).cacheKey];
    const scraped = (entry && entry.scraped) || {};
    if (!scraped.textAt) {
        const info = entry && entry.artistInfo;
        const hasBio = !!(info && info.bio && (info.bio.summary || info.bio.content));
        const hasTags = !!(info && info.tags && info.tags.tag && info.tags.tag.length);
        if (!hasBio || !hasTags) return true;
    }
    if (showTopAlbums) {
        const hasAlbums = !!(entry && entry.topAlbums && entry.topAlbums.album && entry.topAlbums.album.length);
        if (!hasAlbums && !scraped.albumsChecked) return true;
    }
    return false;
}

// Initiates web scraping tasks for the artist's Last.fm page and image gallery.
// @param {string} artistName Artist to scrape
// @param {boolean} priority Jump the HTTP queue (user-initiated refreshes only; automatic loads
//                          stay behind the Apple/Deezer work queued ahead of them)
// @param {boolean} force Bypass the per-artist retry cooldown; set by user-initiated paths only
function triggerScraping(artistName, priority = false, force = false, metadataOnly = false) {
    const artistKey = (artistName || '').toLowerCase();
    const wantImages = !metadataOnly && lastfmImageEnabled && (!textMode || blurInTextMode);
    // Keyless panels also read the biography, tags and Top Albums off the artist page, and that need
    // is not image-related: it has to survive the image-cap and exhaustion skips below. The
    // per-artist cooldown still applies, so this cannot turn into a request storm.
    const needText = bioSourceLastfm && artistTextMissing(artistName);
    if (!wantImages && !needText) {
        debugLog('Last.fm: image and page metadata sources are switched off; skipping scrape for ' + artistName + '.');
        return;
    }
    // Exhaustion: once a scrape found zero usable images, skip automatic re-scrapes for 24h.
    // User-initiated paths (force = true) bypass this.
    if (!force && !needText && wantImages && exhaustedArtists.has(artistKey)) {
        const since = Date.now() - exhaustedArtists.get(artistKey);
        if (since < EXHAUSTION_EXPIRY_MS) {
            debugLog("Skipping scrape for " + artistName + " (no usable images found previously; retry in " + Math.round((EXHAUSTION_EXPIRY_MS - since) / 60000) + " min).");
            return;
        }
        exhaustedArtists.delete(artistKey);
    }
    // Automatic re-scrapes are skipped when Last.fm images already reach the per-artist cap: no
    // need to re-fetch an artist whose gallery is already full. A keyless panel still needs one
    // page fetch for text, so that need overrides the cap as well.
    if (!force && !needText && wantImages && getArtistImageBudgetUsed(artistName) >= getLastfmImageCap(artistName)) {
        debugLog("Skipping scrape for " + artistName + " (Last.fm image cap already reached; use 'Update Artist Images' to fetch more).");
        return;
    }
    // Automatic re-scrapes are throttled per artist. Without this, an artist that produced no usable
    // images — or whose scrape was beaten by the www.last.fm breaker — was re-scraped on every single
    // visit, so switching back and forth across a few such artists kept the request storm alive.
    if (!force && scrapeCoolingDown(artistName)) {
        debugLog("Skipping scrape for " + artistName + " (attempted within the last " + Math.round(SCRAPE_RETRY_COOLDOWN_MS / 60000) + " min).");
        return;
    }
    if (isArtistTaskInFlight(artistName, 'web')) {
        debugLog("Last.fm: scrape already pending for " + artistName + ".");
        return;
    }
    noteScrapeAttempt(artistName);
    debugLog("Last.fm: Triggering image scraping tasks for: " + artistName);
    const headers = getHeaders();
    const webUrl = 'https://www.last.fm/music/' + encodeArtist(artistName);
    // Track this scrape session so we can mark the artist exhausted if no usable images are found.
    scrapeSessions.set(artistKey, { pending: 1, hasImages: false });
    // Request the main artist page HTML for metadata and primary image. //
    queueHttpRequest(0, webUrl, headers, "", { artist: artistName, type: 'web', metadataOnly: metadataOnly }, priority);
    
    // The multi-image gallery set (needed to reach the configured limit — the og:image
    // scrape and getInfo size variants each contribute at most one distinct hash) is
    // chained from the main-page parse handler instead of being fired here: sending both
    // www.last.fm requests back-to-back made the edge answer the second one with its bot
    // challenge. Chaining after the artist page has actually been answered, plus the paced
    // www.last.fm bucket, serializes the two requests. Decoupled from the `enableGallery`
    // *display* toggle so the limit is honored even when the gallery UI is hidden.
}

// --- Wikipedia biography (supplementary third source) ---
// One batched MediaWiki API query resolves the plain artist name together with the usual music
// qualifiers, and the parse Worker picks the first non-disambiguation music article out of the
// reply. The result — including a negative one — is stored in the artist's JSON cache, so a cached
// artist costs no request at all.
const WIKIPEDIA_BIO_PENDING_MS = 60000;
// A negative answer (no article found) is retried after this long; a positive one is kept forever.
const WIKIPEDIA_BIO_RETRY_MS = 7 * 24 * 60 * 60 * 1000;
const wikipediaBioPending = new Map(); // artistKey -> dispatch time, so a dropped task cannot block the artist forever

/**
 * Builds the title candidates sent to the Wikipedia API, most likely first. The plain artist name
 * comes first, so a band gets its own article; the qualifiers cover the common collisions with
 * people and places of the same name.
 * @param {string} artistName Artist to look up
 * @returns {Array<string>} Candidate article titles
 */
function wikipediaBioCandidates(artistName) {
    const name = String(artistName || '').trim();
    if (!name) return [];
    return [
        name,
        name + ' (band)',
        name + ' (musician)',
        name + ' (singer)',
        name + ' (rapper)',
        name + ' (duo)',
        name + ' (DJ)',
        name + ' (record producer)'
    ];
}

/**
 * Builds the batched API URL. exintro + explaintext returns the plain-text lead section only, and
 * exlimit=max is required for more than the first title to carry an extract.
 * @param {Array<string>} titles Candidate article titles
 * @returns {string} Request URL
 */
function wikipediaBioUrl(titles) {
    return 'https://' + WIKIPEDIA_HOST + '/w/api.php?action=query&format=json&formatversion=2' +
           '&redirects=1&prop=extracts%7Cdescription%7Cpageprops&exintro=1&explaintext=1&exlimit=max' +
           '&titles=' + titles.map(t => encodeURIComponent(t)).join('%7C');
}

/**
 * Queues the one-shot Wikipedia biography lookup for an artist. A cached attempt (even a negative
 * one) is reused unless `force` is set.
 * @param {string} artistName Artist to look up
 * @param {boolean} force Re-request even when the cache already holds an answer
 * @param {boolean} priority Jump the HTTP queue (user-initiated refresh)
 */
function requestWikipediaBio(artistName, force = false, priority = false) {
    if (!artistName) return;
    if (!bioSourceWikipedia) { debugLog('Wikipedia: source switched off, no request for ' + artistName + '.'); return; }
    const artistKey = artistName.toLowerCase();
    // A forced refresh drops the marker first: a request that was cancelled by an artist switch
    // would otherwise swallow the refresh for the whole guard window.
    if (force) wikipediaBioPending.delete(artistKey);
    const dispatchedAt = wikipediaBioPending.get(artistKey);
    if (dispatchedAt && Date.now() - dispatchedAt < WIKIPEDIA_BIO_PENDING_MS) { debugLog('Wikipedia: request already pending for ' + artistName + '.'); return; }
    const entry = getArtistDataCacheEntry(getArtistIdentity(artistName).cacheKey);
    if (!force && entry.wikiBioAt !== undefined) {
        const negativeStale = !entry.wikiBio && (Date.now() - entry.wikiBioAt) > WIKIPEDIA_BIO_RETRY_MS;
        if (!negativeStale) { debugLog('Wikipedia: cached answer reused for ' + artistName + '.'); return; } // Cached answer (or a recent "none found") is reused
    }
    const titles = wikipediaBioCandidates(artistName);
    if (!titles.length) return;
    wikipediaBioPending.set(artistKey, Date.now());
    const headers = { "User-Agent": BIO_API_USER_AGENT, "Api-User-Agent": BIO_API_USER_AGENT, "Accept": "application/json" };
    debugLog('Wikipedia: requesting biography for ' + artistName + '.');
    queueHttpRequest(0, wikipediaBioUrl(titles), headers, "",
        { artist: artistName, type: 'wikipedia_bio', titles: titles }, priority);
}

// --- TheAudioDB biography (fourth source) ---
// One search request per artist; the answer, including a negative one, is stored in the artist's
// JSON cache, so a cached artist costs no request at all.
const AUDIODB_BIO_PENDING_MS = 60000;
const audioDbBioPending = new Map(); // artistKey -> dispatch time

/**
 * Builds the artist search URL.
 * @param {string} artistName Artist to look up
 * @returns {string} Request URL
 */
function audioDbBioUrl(artistName) {
    return 'https://' + AUDIODB_HOST + '/api/v1/json/' + AUDIODB_API_KEY +
           '/search.php?s=' + encodeURIComponent(String(artistName || '').trim());
}

/**
 * Queues the one-shot TheAudioDB biography lookup for an artist.
 * @param {string} artistName Artist to look up
 * @param {boolean} force Re-request even when the cache already holds an answer
 * @param {boolean} priority Jump the HTTP queue (user-initiated refresh)
 */
function requestAudioDbBio(artistName, force = false, priority = false) {
    if (!artistName) return;
    if (!bioSourceAudioDb && !audioDbImageEnabled) { debugLog('TheAudioDB: source switched off, no request for ' + artistName + '.'); return; }
    const artistKey = artistName.toLowerCase();
    if (force) audioDbBioPending.delete(artistKey);
    const dispatchedAt = audioDbBioPending.get(artistKey);
    if (dispatchedAt && Date.now() - dispatchedAt < AUDIODB_BIO_PENDING_MS) { debugLog('TheAudioDB: request already pending for ' + artistName + '.'); return; }
    const entry = getArtistDataCacheEntry(getArtistIdentity(artistName).cacheKey);
    if (!force && entry.audioDbBioAt !== undefined) {
        const negativeStale = !entry.audioDbBio && (Date.now() - entry.audioDbBioAt) > WIKIPEDIA_BIO_RETRY_MS;
        // A cache written before the image URLs were stored is re-requested when the image source is on.
        const imagesMissing = audioDbImageEnabled && entry.audioDbImagesAt === undefined;
        if (!negativeStale && !imagesMissing) {
            downloadAudioDbImages(artistName, entry);
            debugLog('TheAudioDB: cached answer reused for ' + artistName + '.');
            return;
        }
    }
    audioDbBioPending.set(artistKey, Date.now());
    const headers = { "User-Agent": BIO_API_USER_AGENT, "Accept": "application/json" };
    debugLog('TheAudioDB: requesting biography for ' + artistName + '.');
    queueHttpRequest(0, audioDbBioUrl(artistName), headers, "", { artist: artistName, type: 'audiodb_bio' }, priority);
}

// --- MusicBrainz metadata source ---
// One artist search request per artist; the answer, including a negative one, is stored in the
// artist's JSON cache, so a cached artist costs no request at all.
const MUSICBRAINZ_PENDING_MS = 60000;
const musicBrainzPending = new Map(); // artistKey -> dispatch time

function musicBrainzUrl(artistName) {
    const q = 'artist:"' + String(artistName || '').trim().replace(/"/g, '') + '"';
    return 'https://' + MUSICBRAINZ_HOST + '/ws/2/artist?query=' + encodeURIComponent(q) +
           '&fmt=json&limit=5&inc=genres+tags';
}

/**
 * Queues the MusicBrainz artist metadata lookup (country, area, life-span, genres).
 * @param {string} artistName Artist to look up
 * @param {boolean} force Re-request even when the cache already holds an answer
 * @param {boolean} priority Jump the HTTP queue (user-initiated refresh)
 */
function requestMusicBrainz(artistName, force = false, priority = false) {
    if (!artistName) return;
    // fanart.tv also needs the MusicBrainz ID, so the lookup runs for it even when the metadata
    // source is switched off.
    if (!musicBrainzSource && !fanartImageEnabled) { debugLog('MusicBrainz: source switched off, no request for ' + artistName + '.'); return; }
    const artistKey = artistName.toLowerCase();
    if (force) musicBrainzPending.delete(artistKey);
    const dispatchedAt = musicBrainzPending.get(artistKey);
    if (dispatchedAt && Date.now() - dispatchedAt < MUSICBRAINZ_PENDING_MS) { debugLog('MusicBrainz: request already pending for ' + artistName + '.'); return; }
    const entry = getArtistDataCacheEntry(getArtistIdentity(artistName).cacheKey);
    if (!force && entry.mbInfoAt !== undefined) {
        const hasData = !!(entry.mbCountry || entry.mbFounded || (entry.mbTags && entry.mbTags.length));
        const negativeStale = !hasData && (Date.now() - entry.mbInfoAt) > WIKIPEDIA_BIO_RETRY_MS;
        // A cache written before the MusicBrainz ID was stored is re-requested when fanart.tv needs it.
        const mbidMissing = fanartImageEnabled && entry.mbId === undefined;
        if (!negativeStale && !mbidMissing) { debugLog('MusicBrainz: cached answer reused for ' + artistName + '.'); return; }
    }
    musicBrainzPending.set(artistKey, Date.now());
    const headers = { "User-Agent": BIO_API_USER_AGENT, "Accept": "application/json" };
    debugLog('MusicBrainz: requesting metadata for ' + artistName + '.');
    queueHttpRequest(0, musicBrainzUrl(artistName), headers, "",
        { artist: artistName, type: 'musicbrainz_meta' }, priority);
}

// --- fanart.tv artist images ---
// One request per artist, keyed by the MusicBrainz ID. The URLs, including a negative answer, are
// stored in the artist's JSON cache.
const FANART_PENDING_MS = 60000;
const fanartPending = new Map(); // artistKey -> dispatch time

function fanartUrl(mbid, keyParam) {
    // Personal keys from fanart.tv must be sent as client_key; project keys use api_key.
    return 'https://' + FANART_HOST + '/v3.2/music/' + encodeURIComponent(mbid) +
           '?' + (keyParam || 'client_key') + '=' + encodeURIComponent(fanartTvApiKey);
}

/**
 * Queues the fanart.tv image lookup (artistthumb, artistbackground) for an artist.
 * Without a cached MusicBrainz ID it asks MusicBrainz first; the MusicBrainz reply handler calls
 * this function again once the ID is stored.
 * @param {string} artistName Artist to look up
 * @param {boolean} force Re-request even when the cache already holds an answer
 * @param {boolean} priority Jump the HTTP queue (user-initiated refresh)
 */
function requestFanartImages(artistName, force = false, priority = false) {
    if (!artistName) return;
    if (!fanartImageEnabled) { debugLog('fanart.tv: source switched off, no request for ' + artistName + '.'); return; }
    if (textMode && !blurInTextMode) return;
    if (!fanartTvApiKey) { debugLog('fanart.tv: no API key set, no request for ' + artistName + '.'); return; }
    const artistKey = artistName.toLowerCase();
    if (force) fanartPending.delete(artistKey);
    const dispatchedAt = fanartPending.get(artistKey);
    if (dispatchedAt && Date.now() - dispatchedAt < FANART_PENDING_MS) { debugLog('fanart.tv: request already pending for ' + artistName + '.'); return; }
    const entry = getArtistDataCacheEntry(getArtistIdentity(artistName).cacheKey);
    if (!force && entry.fanartAt !== undefined) {
        const hasUrls = !!(entry.fanartThumb || entry.fanartBg);
        const negativeStale = !hasUrls && (Date.now() - entry.fanartAt) > WIKIPEDIA_BIO_RETRY_MS;
        if (!negativeStale) {
            downloadFanartImages(artistName, entry);
            debugLog('fanart.tv: cached answer reused for ' + artistName + '.');
            return;
        }
    }
    const mbid = entry.mbId || entry.audioDbMbid;
    if (!mbid) {
        requestMusicBrainz(artistName, false, priority);
        return;
    }
    fanartPending.set(artistKey, Date.now());
    const headers = { "User-Agent": BIO_API_USER_AGENT, "Accept": "application/json" };
    debugLog('fanart.tv: requesting images for ' + artistName + ' (MBID ' + mbid + ').');
    queueHttpRequest(0, fanartUrl(mbid, 'client_key'), headers, "",
        { artist: artistName, type: 'fanart_images', fanartKey: 'client_key', mbid: mbid }, priority);
}

// Initiates Deezer data fetching for an artist (image, bio, top track, similar artists)
// `force` bypasses the cached-data early return so an explicit Refresh Artist Data actually
// re-fetches Deezer instead of serving a stale blob.
function fetchDeezerData(artistName, deezerId, priority = false, force = false, metadataOnly = false) {
    if (!artistName || !deezerId) return;
    if (!bioSourceDeezer && !deezerImageEnabled) return;
    const existingData = loadDeezerCache(artistName);
    if (existingData && existingData.bio && !force && (!deezerImageEnabled || bioSourceDeezer)) {
        debugLog("Deezer: Data already cached for " + artistName + ", skipping fetch.");
        return;
    }
    debugLog("Deezer: Fetching data for " + artistName + " (ID: " + deezerId + ")");

    // Queue Deezer API requests with rate limiting
    const headers = getDeezerHeaders();

    // Artist info (image, fans count, etc.)
    if (deezerImageEnabled && !metadataOnly) {
        const infoUrl = 'https://api.deezer.com/artist/' + deezerId;
        queueHttpRequest(0, infoUrl, headers, "", { artist: artistName, type: 'deezer_info', deezerId: deezerId }, priority);
    }

    if (bioSourceDeezer) {
        // Top tracks
        const topUrl = 'https://api.deezer.com/artist/' + deezerId + '/top?limit=5';
        queueHttpRequest(0, topUrl, headers, "", { artist: artistName, type: 'deezer_top', deezerId: deezerId }, priority);

        // Similar/related artists
        const relatedUrl = 'https://api.deezer.com/artist/' + deezerId + '/related?limit=5';
        queueHttpRequest(0, relatedUrl, headers, "", { artist: artistName, type: 'deezer_related', deezerId: deezerId }, priority);

        // Biography via HTML scraping of Deezer artist page. Skipped when the source is switched off.
        const bioUrl = 'https://www.deezer.com/en/artist/' + deezerId;
        queueHttpRequest(0, bioUrl, getDeezerHeaders(), "", { artist: artistName, type: 'deezer_bio', deezerId: deezerId }, priority);
    }
}

// --- Apple Music portrait source ---
// The iTunes Search API takes a free-text term and returns artist entities with an artistId but no
// artwork at all, so the portrait comes from the artist page. Apple ignores the page URL slug, so a
// literal 'a' is used and only the storefront and the id matter.
function appleSearchUrl(artistName, cc) {
    // The RAW name is the search term, unlike the Deezer search: normalizeArtistName() deletes rather
    // than folds non-ASCII characters ("Altın Gün" becomes "altn gn"), which would degrade the query
    // exactly for the non-English artists Apple's JP storefront fallback exists for. Apple's own
    // search handles accents and punctuation, and the *scoring* below still compares normalized
    // names on both sides, so the raw term costs nothing in match quality.
    const q = String(artistName || '').trim() || artistName;
    return 'https://itunes.apple.com/search?term=' + encodeURIComponent(q) +
           '&media=music&entity=musicArtist&limit=5&country=' + (cc || 'us');
}

function getAppleHeaders() {
    return {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9"
    };
}

/**
 * Rewrites an Apple artwork URL into the square 1000x1000 portrait.
 * Verified against the live image service: the '{W}x{H}bb' form yields the full square photo, while
 * 'cw' returns the circular avatar the app shows on a light background.
 * @param {string} ogUrl og:image / twitter:image URL from the artist page
 * @returns {string} Portrait URL, or '' when there is no URL to rewrite
 */
function applePortraitUrl(ogUrl) {
    if (!ogUrl) return '';
    return String(ogUrl).replace(/\/\d+x\d+[a-z]*\.[a-z]{3,4}$/i, '/1000x1000bb.jpg');
}

// Per-artist Apple data file: {fileId, imageUrl} once a portrait resolves, or {notFound: true, ts}
// while a negative result is still trusted. Memoized like the Deezer cache so one updateArtist()
// pass does not re-read the same small JSON on every branch.
const appleDataMemo = new Map();

function loadAppleData(artistName) {
    if (appleDataMemo.has(artistName)) return appleDataMemo.get(artistName);
    let data = null;
    const path = getAppleDataPath(artistName);
    if (utils.IsFile(path)) {
        try { data = JSON.parse(utils.ReadTextFile(path)); } catch (e) { debugLog("Apple: error loading data: " + e); }
    }
    appleDataMemo.set(artistName, data);
    return data;
}

function saveAppleData(artistName, data) {
    const path = getAppleDataPath(artistName);
    if (!utils.WriteTextFile(path, JSON.stringify(data, null, 3), true)) {
        debugLog("Apple: error saving data: " + path);
    }
    appleDataMemo.set(artistName, data);
}

function markAppleNotFound(artistName) {
    saveAppleData(artistName, { notFound: true, ts: Date.now() });
}

/**
 * Downloads one Apple portrait into this artist's Apple image folder.
 * Mirrors the Deezer portrait path: blacklist-aware, file/duplicate-aware, and queued behind the
 * concurrency cap like any other image.
 */
function downloadApplePortrait(url, artistName, fileId) {
    if (!applePortraitEnabled || !url || !fileId) return;
    if (textMode && !blurInTextMode) return;
    const folder = getAppleImageFolderPath(artistName);
    const path = folder + fileId + '.jpg';
    // A blacklisted portrait must never come back, even while its data file still names it (the
    // data file outlives the blacklist action, and undoLastBlacklist re-downloads from it).
    if ((blacklist[artistName] || []).indexOf(fileId) !== -1) {
        debugLog("Apple: skipping blacklisted portrait " + fileId + " for " + artistName);
        return;
    }
    if (utils.IsFile(path) || activeImageDownloads[path]) return;
    if (!utils.IsDirectory(folder)) {
        try { utils.CreateFolder(folder); } catch (e) {}
    }
    if (activeImageDownloadCount >= maxConcurrentImageDownloads) {
        queueImageDownload(url, path, artistName, true);
        return;
    }
    startTrackedImageDownload(url, path, artistName);
    invalidateImageCountSnapshot(artistName); // a new download will land on disk
}

/**
 * Downloads one source image into a per-source image folder, with the same blacklist, duplicate
 * and concurrency rules as the Apple portrait.
 * @param {string} url Source image URL
 * @param {string} artistName Artist the image belongs to
 * @param {string} fileId File name without extension
 * @param {string} folder Per-artist source image folder
 * @param {string} label Source name for the debug log
 */
function downloadSourceImage(url, artistName, fileId, folder, label) {
    if (!url || !fileId) return;
    if (textMode && !blurInTextMode) return;
    const path = folder + fileId + '.jpg';
    if ((blacklist[artistName] || []).indexOf(fileId) !== -1) {
        debugLog(label + ': skipping blacklisted image ' + fileId + ' for ' + artistName);
        return;
    }
    if (utils.IsFile(path) || activeImageDownloads[path]) return;
    if (!utils.IsDirectory(folder)) {
        try { utils.CreateFolder(folder); } catch (e) {}
    }
    if (activeImageDownloadCount >= maxConcurrentImageDownloads) {
        queueImageDownload(url, path, artistName, true);
        return;
    }
    startTrackedImageDownload(url, path, artistName);
    invalidateImageCountSnapshot(artistName);
}

function sourceImageId(prefix, url) {
    return prefix + '_' + utils.MD5(url).slice(0, 8);
}

/** Downloads the cached TheAudioDB thumb and fanart when the image source is switched on. */
function downloadAudioDbImages(artistName, entry) {
    if (!audioDbImageEnabled || !entry) return;
    const folder = getAudioDbImageFolderPath(artistName);
    if (entry.audioDbThumb) downloadSourceImage(entry.audioDbThumb, artistName, sourceImageId('audiodb_thumb', entry.audioDbThumb), folder, 'TheAudioDB');
    if (entry.audioDbFanart) downloadSourceImage(entry.audioDbFanart, artistName, sourceImageId('audiodb_fanart', entry.audioDbFanart), folder, 'TheAudioDB');
}

/** Downloads the cached fanart.tv thumb and background when the image source is switched on. */
function downloadFanartImages(artistName, entry) {
    if (!fanartImageEnabled || !entry) return;
    const folder = getFanartImageFolderPath(artistName);
    if (entry.fanartThumb) downloadSourceImage(entry.fanartThumb, artistName, sourceImageId('fanart_thumb', entry.fanartThumb), folder, 'fanart.tv');
    if (entry.fanartBg) downloadSourceImage(entry.fanartBg, artistName, sourceImageId('fanart_bg', entry.fanartBg), folder, 'fanart.tv');
}

function queueApplePageRequest(artistName, artistId, cc) {
    const url = 'https://music.apple.com/' + (cc || 'us') + '/artist/a/' + artistId;
    queueHttpRequest(0, url, getAppleHeaders(), "", { artist: artistName, type: 'apple_page', cc: cc || 'us' }, true);
}

/**
 * Ensures the Apple portrait for an artist is on disk, issuing the search (or straight to the page
 * when the artist id is already cached) only when it actually needs to.
 * Called from updateArtist() after the Deezer fetch. Everything here is best-effort: when Apple has
 * no portrait the other sources are simply left in charge.
 * @param {string} artistName Artist name (may be empty)
 * @param {boolean} forceRefresh True on an explicit Refresh Artist Data
 */
function fetchApplePortrait(artistName, forceRefresh) {
    if (!artistName || !applePortraitEnabled) return;
    if (forceRefresh) appleDataMemo.delete(artistName);
    const cached = loadAppleData(artistName);
    if (cached) {
        if (cached.notFound) {
            // A negative result is trusted for a month; before that, skip the search entirely.
            if (Date.now() - (cached.ts || 0) < APPLE_NOT_FOUND_TTL_MS) return;
        } else if (cached.fileId) {
            const path = getAppleImageFolderPath(artistName) + cached.fileId + '.jpg';
            if (utils.IsFile(path)) return;
            if (cached.imageUrl) {
                // Data survived but the file did not (hand-cleaned folder, or the blacklist was
                // undone while the file was still gone): re-fetch the recorded URL directly and
                // skip the whole search + page round trip.
                downloadApplePortrait(cached.imageUrl, artistName, cached.fileId);
                return;
            }
        }
    }
    const known = appleArtistIdCache[artistName.toLowerCase()];
    if (known && known.id) {
        queueApplePageRequest(artistName, known.id, known.cc);
        return;
    }
    queueHttpRequest(0, appleSearchUrl(artistName, 'us'), getAppleHeaders(), "", { artist: artistName, type: 'apple_search', cc: 'us' }, true);
}

/**
 * Scores iTunes search results the same way the Deezer matcher does, then falls back from the US to
 * the JP storefront before giving up.
 * Unlike Deezer there is no popularity tiebreak (the API returns no fan count), so ties keep the
 * API's own relevance ordering.
 * @param {string} artistName Artist the reply belongs to
 * @param {string} response_text Raw JSON reply
 * @param {string} cc Storefront that produced this reply
 */
function processAppleSearch(artistName, response_text, cc) {
    let json = null;
    try { json = JSON.parse(response_text); } catch (e) { debugLog("Apple: invalid search JSON: " + e); return; }
    const results = (json && json.results) ? json.results : [];
    const normalized = normalizeArtistName(artistName);
    let best = null;
    let bestScore = 0;
    for (let i = 0; i < results.length; i++) {
        const r = results[i];
        if (!r || !r.artistId) continue;
        const rn = normalizeArtistName(r.artistName || '');
        let score = 0;
        if (rn && rn === normalized) score = 1.0;
        else if (rn && normalized && (rn.indexOf(normalized) !== -1 || normalized.indexOf(rn) !== -1)) score = 0.8;
        else if (rn && normalized) {
            const dist = levenshteinDistance(normalized, rn);
            const maxLen = Math.max(normalized.length, rn.length);
            if (maxLen > 0 && dist / maxLen < 0.3) score = 0.6;
        }
        if (score > bestScore) { bestScore = score; best = r; }
    }
    if (best && bestScore >= 0.5) {
        debugLog("Apple: matched '" + artistName + "' to '" + best.artistName + "' (id " + best.artistId + ", storefront " + cc + ", score " + bestScore.toFixed(2) + ").");
        appleArtistIdCache[artistName.toLowerCase()] = { id: String(best.artistId), cc: cc };
        saveAppleIdCache();
        queueApplePageRequest(artistName, String(best.artistId), cc);
        return;
    }
    if (cc === 'us') {
        // Acts carried only by the Japanese storefront are found there. Only these two storefronts
        // are tried, so an artist exclusive to a third one is still missed; the id cache keeps the
        // second search to one per artist.
        debugLog("Apple: no US match for '" + artistName + "' (best " + bestScore.toFixed(2) + "), trying the JP storefront.");
        queueHttpRequest(0, appleSearchUrl(artistName, 'jp'), getAppleHeaders(), "", { artist: artistName, type: 'apple_search', cc: 'jp' }, true);
        return;
    }
    debugLog("Apple: no match for '" + artistName + "' in the US or JP storefront; leaving the other sources in charge.");
    markAppleNotFound(artistName);
}

/**
 * Applies the og:image read from the artist page.
 * The URL is persisted before the download so a later blacklist-undo (or a corrupt-file retry
 * after a restart) can re-fetch the exact portrait without repeating the search + page round trip.
 * @param {string} artistName Artist the page belongs to
 * @param {string} ogUrl Raw og:image URL
 */
function applyAppleArtistPage(artistName, ogUrl) {
    const url = applePortraitUrl(ogUrl);
    // Only Apple's own image service is accepted. og:image can also carry a generic Apple Music
    // card/logo for an artist without a portrait, and downloading that would put a placeholder into
    // the gallery as if it were the primary image.
    if (!url || !/mzstatic\.com\/image\/thumb\//i.test(url)) {
        debugLog("Apple: unusable og:image for " + artistName + " (" + ogUrl + ").");
        markAppleNotFound(artistName);
        return;
    }
    const fileId = 'apple_' + utils.MD5(url).slice(0, 8);
    saveAppleData(artistName, { fileId: fileId, imageUrl: url });
    downloadApplePortrait(url, artistName, fileId);
}

// Processes Deezer search results to find the best artist ID match
function processDeezerSearch(artistName, response_text) {
    try {
        const json = JSON.parse(response_text);
        if (!json || !json.data || json.data.length === 0) {
            debugLog("Deezer: No search results for " + artistName);
            return null;
        }

        const normalized = normalizeArtistName(artistName);
        let bestMatch = null;
        let bestScore = 0;

        for (const result of json.data) {
            const resultName = result.name || '';
            const resultNormalized = normalizeArtistName(resultName);
            
            // Score calculation
            let score = 0;
            if (resultNormalized === normalized) {
                score = 1.0; // Exact match after normalization
            } else if (resultNormalized.indexOf(normalized) !== -1 || normalized.indexOf(resultNormalized) !== -1) {
                score = 0.8; // Contains match
            } else {
                const dist = levenshteinDistance(normalized, resultNormalized);
                const maxLen = Math.max(normalized.length, resultNormalized.length);
                if (maxLen > 0 && dist / maxLen < 0.3) {
                    score = 0.6; // Fuzzy match
                }
            }

            // Boost score for artists with more fans (more likely to be the correct one)
            if (result.nb_fan) {
                score += Math.min(result.nb_fan / 1000000, 0.1);
            }

            if (score > bestScore) {
                bestScore = score;
                bestMatch = result;
            }
        }

        if (bestMatch && bestScore >= 0.5) {
            const id = bestMatch.id;
            debugLog("Deezer: Matched " + artistName + " -> " + bestMatch.name + " (ID: " + id + ", score: " + bestScore.toFixed(2) + ")");
            // Cache the ID
            deezerArtistIdCache[artistName.toLowerCase()] = id;
            saveDeezerIdCache();
            const alreadyCached = loadDeezerCache(artistName);
            if (alreadyCached && alreadyCached.bio) {
                debugLog("Deezer: Data already cached for " + artistName + ", skipping fetch.");
                return id;
            }
            // Now fetch all Deezer data for this artist
            fetchDeezerData(artistName, id, true);
            // A keyless panel without page albums falls back to Deezer's album list; the id is now
            // resolved, so this queues the one extra request the fallback needs.
            if (bioSourceDeezer) requestDeezerTopAlbums(artistName);
            return id;
        } else {
            debugLog("Deezer: No good match for " + artistName + " (best score: " + bestScore.toFixed(2) + ")");
            return null;
        }
    } catch (e) {
        debugLog("Deezer: Error parsing search results: " + e);
        return null;
    }
}

/**
 * Read-through memo for the Deezer per-artist JSON. updateArtist(), fetchDeezerData() and the
 * "already cached" check read the same file up to three times per artist; memoizing collapses that to
 * one disk read (25.3). Cleared on save and on force-refresh.
 */
const deezerCacheMemo = new Map();

// Saves Deezer data to disk cache
function saveDeezerCache(artistName, data) {
    const path = getDeezerDataPath(artistName);
    if (!utils.WriteTextFile(path, JSON.stringify(data, null, 3), true)) {
        debugLog("Deezer: Error saving cache: " + path);
    }
    // Keep the read-through memo in sync so the next loadDeezerCache() is a map hit, not a disk read.
    deezerCacheMemo.set(artistName, data);
}

// Loads Deezer data from disk cache (memoized per artist — see deezerCacheMemo).
function loadDeezerCache(artistName) {
    if (deezerCacheMemo.has(artistName)) return deezerCacheMemo.get(artistName);
    let data = null;
    const path = getDeezerDataPath(artistName);
    if (utils.IsFile(path)) {
        try {
            data = JSON.parse(utils.ReadTextFile(path));
        } catch (e) {
            debugLog("Deezer: Error loading cache: " + e);
        }
    }
    deezerCacheMemo.set(artistName, data);
    return data;
}

// True while an HTTP task, retry timer, or artist image download for this artist is pending.
function hasPendingFetchForArtist(artistName) {
    if (!artistName) return false;
    if (isArtistTaskInFlight(artistName)) return true;
    const key = String(artistName).toLowerCase();
    for (const p in activeImageDownloads) {
        const entry = activeImageDownloads[p];
        if (entry && !entry.released && String(entry.artist || '').toLowerCase() === key) return true;
    }
    for (let i = 0; i < imageDownloadQueue.length; i++) {
        if (String(imageDownloadQueue[i].artistName || '').toLowerCase() === key) return true;
    }
    return false;
}

function checkLoadingState() {
    const needsSpinner = showLoadingSpinner && !isAutoScraping && hasPendingFetchForArtist(artist);
    if (needsSpinner) {
        if (!loadingTimer) {
            isLoadingMetadata = true;
            loadingTimer = window.SetInterval(() => {
                loadingAngle = (loadingAngle + 15) % 360;
                window.Repaint(); // Repaint entire panel for animated dots
            }, 30);
        }
        return;
    }
    if (loadingTimer) {
        window.ClearInterval(loadingTimer);
        loadingTimer = null;
        isLoadingMetadata = false;
        window.Repaint();
    }
}

function finishHttpRequest(requestId, success, response_text, status, response_headers) {
    activeHttpRequests = Math.max(0, activeHttpRequests - 1);
    const record = activeHttpTasks.get(requestId);
    if (!record) return; // Ignore stale or unknown tasks //
    activeHttpTasks.delete(requestId);
    processHttpQueue();
    if (record.cancelled) {
        debugLog("HTTP Request Cancelled: ID " + requestId + " for " + (record.taskData && record.taskData.artist));
        // A cancelled request never answers, so its in-flight marker has to go now: otherwise the
        // guard would block the next lookup (including a forced refresh) for its whole window.
        if (record.taskData) {
            const cancelledKey = String(record.taskData.artist || '').toLowerCase();
            if (record.taskData.type === 'wikipedia_bio') wikipediaBioPending.delete(cancelledKey);
            if (record.taskData.type === 'audiodb_bio') audioDbBioPending.delete(cancelledKey);
            if (record.taskData.type === 'musicbrainz_meta') musicBrainzPending.delete(cancelledKey);
            if (record.taskData.type === 'fanart_images') fanartPending.delete(cancelledKey);
        }
        checkLoadingState();
        return;
    }
    const taskEntry = record.taskData;
    const reqArtist = taskEntry.artist;
    const reqArtistCacheKey = getArtistIdentity(reqArtist).cacheKey;
    const taskType = taskEntry.type;

    debugLog("HTTP Request Done: ID " + requestId + " Status: " + status + " for " + reqArtist);

    window.SetTimeout(() => {
        checkLoadingState();
        // Skip heavy processing if panel is hidden and deactivation is enabled
        if (deactivateOnInvisibility && !window.IsVisible) {
            debugLog("Panel hidden. Deferring response processing for " + reqArtist);
            // Do not hold the Deezer albums in-flight marker across the deferral, or a later
            // fallback for this artist would be blocked for the rest of the session.
            if (taskType === 'deezer_albums') deezerAlbumsPending.delete(reqArtist.toLowerCase());
            pendingUpdate = { artist: reqArtist, handle: followSelection ? fb.GetFocusItem() : fb.GetNowPlaying() }; //
            return;
        }
        // Check if the response is for the currently displayed artist.
        const isCurrent = (reqArtist === artist);
        // Throttled (429/503), transport-failed, or bot-challenge responses back
        // off and retry the same task before any other handling. The
        // artist-level retry below remains the fallback once the
        // per-request budget is exhausted.
        const challengePage = isChallengeHtml(response_text);
        if (challengePage) debugLog('Bot-challenge page received for ' + taskEntry.type + ' (HTTP ' + status + ').');
        // Breaker accounting for www.last.fm pages: a challenge body or a hard 403/406 is a block, any
        // real page clears the streak. Once the breaker trips, queueHttpRequest() stops sending page
        // requests at all (including the retries and the gallery fallback below), so the panel cannot
        // sit here retrying a host that is refusing it.
        if (hostOf(taskEntry.url) === LASTFM_WEB_HOST) {
            if (challengePage || status === 403 || status === 406) {
                noteLastfmWebBlock(challengePage ? 'challenge page' : 'HTTP ' + status, taskEntry.url);
            } else if (success && response_text) {
                noteLastfmWebSuccess();
            }
        }
        if (isHttpRetryable(success, status, response_text) && scheduleHttpRetry(taskEntry, status, response_headers, challengePage)) {
            return;
        }
        // Not retried: surface why, when actionable. 429/503 retries exhausted (D); a hard block on
        // the Last.fm API itself means an invalid or suspended key (C). www.last.fm 403/406 is already
        // toasted by noteLastfmWebBlock on first refusal, so only the API host is handled here.
        if (status === 429 || status === 503) {
            // showStatusToast('Last.fm: rate-limiting your IP — try again later');
        } else if (status === 403 || status === 406) {
            if (hostOf(taskEntry.url) === LASTFM_API_HOST) {
                // showStatusToast('Last.fm: Invalid API key — check Settings');
                // console.log('Last.fm: API key invalid or suspended (HTTP ' + status + ') for ' + taskEntry.url);
            }
        }
        // Retries exhausted on a challenge page: parsing it would produce nothing, so
        // skip it. The gallery is still worth one attempt as a fallback — main-page and
        // gallery challenge outcomes are independent, so this request can pass even
        // though the artist page never did.
        if (challengePage) {
            const artistKey = reqArtist.toLowerCase();
            const session = scrapeSessions.get(artistKey);
            const galleryQueued = taskType === 'web' && (!textMode || blurInTextMode) && getArtistImageBudgetUsed(reqArtist) < getLastfmImageCap(reqArtist);
            if (session) {
                session.pending--; // web request done, no images from challenge page
                if (galleryQueued) session.pending++; // gallery fallback replaces it
                if (session.pending <= 0) {
                    if (!session.hasImages) exhaustedArtists.set(artistKey, Date.now());
                    scrapeSessions.delete(artistKey);
                }
            }
            debugLog('Last.fm: Bot challenge persisted for ' + taskEntry.type + ' after retries; skipping response.');
            if (galleryQueued) {
                const galleryUrl = 'https://www.last.fm/music/' + encodeArtist(reqArtist) + '/+images';
                queueHttpRequest(0, galleryUrl, getHeaders(), '', { artist: reqArtist, type: 'gallery_scrape', page: 1 }, false);
                debugLog('Last.fm: Gallery scrape: queued page 1 as fallback after the artist page exhausted its challenge retries.');
            }
            // Keyless Top Albums cannot come from the blocked page: use the Deezer fallback.
            if (taskType === 'web' && isCurrent) requestDeezerTopAlbums(reqArtist);
            return;
        }
        // fanart.tv personal keys use client_key; a project key is tried once with api_key.
        if (taskType === 'fanart_images' && taskEntry.fanartKey !== 'api_key' && /invalid API key/i.test(response_text || '')) {
            debugLog('fanart.tv: client_key was refused, retrying with api_key for ' + reqArtist + '.');
            queueHttpRequest(0, fanartUrl(taskEntry.mbid, 'api_key'),
                { "User-Agent": BIO_API_USER_AGENT, "Accept": "application/json" }, "",
                { artist: reqArtist, type: 'fanart_images', fanartKey: 'api_key', mbid: taskEntry.mbid }, true);
            return;
        }
        if (!success || !response_text) {
            const artistKey = reqArtist.toLowerCase();
            const session = scrapeSessions.get(artistKey);
            if (session && (taskType === 'web' || taskType === 'gallery_scrape')) {
                session.pending--;
                if (session.pending <= 0) {
                    if (!session.hasImages) exhaustedArtists.set(artistKey, Date.now());
                    scrapeSessions.delete(artistKey);
                }
            }
            debugLog("HTTP Request FAILED: ID " + requestId + " Status: " + status + " for " + taskType);
            if (taskType === 'deezer_albums') deezerAlbumsPending.delete(artistKey);
            if (taskType === 'wikipedia_bio') wikipediaBioPending.delete(artistKey);
            if (taskType === 'audiodb_bio') audioDbBioPending.delete(artistKey);
            if (taskType === 'musicbrainz_meta') musicBrainzPending.delete(artistKey);
            if (taskType === 'fanart_images') fanartPending.delete(artistKey);
            if (taskType === 'wikipedia_bio') debugLog('Wikipedia: request failed (HTTP ' + status + ') for ' + reqArtist + '.');
            if (taskType === 'audiodb_bio') debugLog('TheAudioDB: request failed (HTTP ' + status + ') for ' + reqArtist + '.');
            if (taskType === 'musicbrainz_meta') debugLog('MusicBrainz: request failed (HTTP ' + status + ') for ' + reqArtist + '.');
            if (taskType === 'fanart_images') debugLog('fanart.tv: request failed (HTTP ' + status + ') for ' + reqArtist + '.');
            // Keyless Top Albums fallback: the page will not answer, so try Deezer instead.
            if (taskType === 'web' && isCurrent) requestDeezerTopAlbums(reqArtist);
            if (taskType === 'apple_page') {
                // The cached artist id no longer resolves (renamed, merged or delisted artist).
                // Dropping it lets the next visit re-run the search, which either finds the new id
                // or records a negative result — instead of repeating a dead page request forever.
                const appleKey = reqArtist.toLowerCase();
                if (appleArtistIdCache[appleKey]) {
                    delete appleArtistIdCache[appleKey];
                    saveAppleIdCache();
                    debugLog("Apple: dropped cached artist id for " + reqArtist + " after a failed artist page.");
                }
                return;
            }
            if (isCurrent && taskType === 'info') {
                if (retryCount < MAX_RETRIES) {
                    retryCount++;
                    debugLog("Technical error (" + status + "). Retrying... (" + retryCount + ")");
                    window.SetTimeout(() => { updateArtist(reqArtist, true); }, 1000);
                    return;
                }
                bioText = "Server Error (" + status + "). Try refreshing.";
                formatBio();
                window.Repaint();
            } //
            return;
        }

// Handle Last.fm /+images listing page HTML to gather multiple artist-image URLs.
        // The artist.getImages API is deprecated/de-listed, so we scrape the server-rendered
        // image hashes instead. downloadArtistImage() self-throttles to the per-artist limit and
        // skips placeholders/blacklist/duplicates. Parsing happens in the parse Worker; the
        // handler in initParseWorker() queues the downloads and chains the next page.
        if (taskType === 'gallery_scrape') {
            if (!g_parseWorker) { debugLog('Skipping gallery scrape parse: no parse Worker.'); return; }
            pendingParseRequests.set(requestId, { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType });
            g_parseWorker.postMessage({ type: 'parse-lastfm-gallery', requestId, html: response_text });
            return;
        }

        // Handle Deezer biography from HTML scraping (parsed in the Worker).
        if (taskType === 'deezer_bio') {
            if (!g_parseWorker) { debugLog('Skipping Deezer bio parse: no parse Worker.'); return; }
            pendingParseRequests.set(requestId, { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType });
            g_parseWorker.postMessage({ type: 'parse-deezer-bio', requestId, html: response_text });
            return;
        }

        // Handle the Apple Music artist page (parsed in the Worker). Kept ahead of the generic HTML
        // branch below so the reply is never mistaken for a Last.fm artist page.
        if (taskType === 'apple_page') {
            if (!g_parseWorker) { debugLog('Skipping Apple artist page parse: no parse Worker.'); return; }
            pendingParseRequests.set(requestId, { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType });
            g_parseWorker.postMessage({ type: 'parse-apple-artist', requestId, html: response_text });
            return;
        }

        // Wikipedia biography reply (JSON from the MediaWiki API, parsed in the Worker). Kept ahead
        // of the generic HTML branch so a JSON body is never routed through the Last.fm page parser.
        if (taskType === 'wikipedia_bio') {
            wikipediaBioPending.delete(reqArtist.toLowerCase());
            if (!g_parseWorker) { debugLog('Skipping Wikipedia bio parse: no parse Worker.'); return; }
            pendingParseRequests.set(requestId, { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType });
            g_parseWorker.postMessage({
                type: 'parse-wikipedia',
                requestId: requestId,
                text: response_text,
                artist: reqArtist,
                titles: taskEntry.titles || [reqArtist]
            });
            return;
        }

        // TheAudioDB artist search reply (JSON, parsed in the Worker like the Wikipedia reply).
        if (taskType === 'audiodb_bio') {
            audioDbBioPending.delete(reqArtist.toLowerCase());
            if (!g_parseWorker) { debugLog('Skipping TheAudioDB bio parse: no parse Worker.'); return; }
            pendingParseRequests.set(requestId, { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType });
            g_parseWorker.postMessage({ type: 'parse-audiodb', requestId: requestId, text: response_text, artist: reqArtist });
            return;
        }

        // MusicBrainz artist search reply (JSON, parsed in the Worker).
        if (taskType === 'musicbrainz_meta') {
            musicBrainzPending.delete(reqArtist.toLowerCase());
            if (!g_parseWorker) { debugLog('Skipping MusicBrainz parse: no parse Worker.'); return; }
            pendingParseRequests.set(requestId, { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType });
            g_parseWorker.postMessage({ type: 'parse-musicbrainz', requestId: requestId, text: response_text, artist: reqArtist });
            return;
        }

        // fanart.tv artist images reply (JSON, parsed in the Worker).
        if (taskType === 'fanart_images') {
            fanartPending.delete(reqArtist.toLowerCase());
            if (!g_parseWorker) { debugLog('Skipping fanart.tv parse: no parse Worker.'); return; }
            pendingParseRequests.set(requestId, { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType });
            g_parseWorker.postMessage({ type: 'parse-fanart', requestId: requestId, text: response_text });
            return;
        }

        // Handle Apple Music search results (JSON, small enough for the panel thread like Deezer's).
        // Kept ahead of the generic HTML branch so a search reply is never routed through the Last.fm
        // page parser. Processed regardless of isCurrent: the reply only warms the id cache and this
        // artist's own data file, so discarding it after an artist switch would waste a request
        // against Apple's roughly 20/minute search budget.
        if (taskType === 'apple_search') {
            window.SetTimeout(() => {
                processAppleSearch(reqArtist, response_text, taskEntry.cc || 'us');
            }, 0);
            return;
        }

        // Handle HTML response from the main artist page for metadata and primary image.
        // Parsing happens in the parse Worker; the handler in initParseWorker() applies the
        // scraped metadata, queues image downloads and saves the artist cache.
        if (response_text.trim().indexOf('<') === 0) {
            if (!g_parseWorker) { debugLog('Skipping artist page parse: no parse Worker.'); return; }
            pendingParseRequests.set(requestId, { taskEntry, isCurrent, reqArtist, reqArtistCacheKey, taskType });
            g_parseWorker.postMessage({ type: 'parse-lastfm-web', requestId, html: response_text });
            return;
        } // End of HTML response handling.

        // Handle Deezer API JSON responses
        if (taskType === 'deezer_search') {
            window.SetTimeout(() => {
                if (isCurrent || !artist) {
                    processDeezerSearch(reqArtist, response_text);
                }
            }, 0);
            return;
        }
        
        if (taskType === 'deezer_info') {
            window.SetTimeout(() => {
                try {
                    const json = JSON.parse(response_text);
                    if (json && json.id) {
                        // Deezer API does NOT return a 'bio' field - bio comes from deezer_bio HTML scrape
                        if (deezerImageEnabled && json.picture_xl) {
                            const imgUrl = json.picture_xl;
                            const deezerFolder = getDeezerImageFolderPath(reqArtist);
                            if (!utils.IsDirectory(deezerFolder)) {
                                try { utils.CreateFolder(deezerFolder); } catch(e) {}
                            }
                            const imageId = 'deezer_' + utils.MD5(imgUrl).slice(0, 8);
                            const deezerImgPath = deezerFolder + imageId + '.jpg';

                            if (!utils.IsFile(deezerImgPath)) {
                                // Register the in-flight download so its completion handler loads it when
                                // it finishes (and can re-download if the file ends up corrupt).
                                if (activeImageDownloadCount >= maxConcurrentImageDownloads) {
                                    queueImageDownload(imgUrl, deezerImgPath, reqArtist, true);
                                } else {
                                    startTrackedImageDownload(imgUrl, deezerImgPath, reqArtist);
                                }
                                invalidateImageCountSnapshot(reqArtist); // a new download will land on disk
                            } else {
                                const loadId = currentImageLoadId;
                                gdi.LoadImageAsyncV2(window.ID, deezerImgPath).then(img => {
                                    if (reqArtist === artist && img) {
                                        deezerData.artistImg = img;
                                        if (!textMode) scheduleGalleryReload(); // Coalesced (25.2)
                                        setImageAndRefresh(img, loadId);
                                    }
                                }).catch(e => debugLog("Error loading image: " + e));
                            }
                        }
                        // No cache write here: the only deezerData mutation above is
                        // artistImg (a GdiBitmap JSON.stringify cannot persist), so
                        // saving the shared global would just store the displayed
                        // artist's unrelated state under reqArtist. The portrait is
                        // reloaded from the Deezer image folder on disk.
                        if (isCurrent) {
                            rebuildCombinedBio();
                            updateTotalHeight();
                            window.Repaint();
                        }
                    }
                } catch (e) {
                    debugLog("Deezer: Error processing info response: " + e);
                }
            }, 0);
            return;
        }
        
        if (taskType === 'deezer_top') {
            window.SetTimeout(() => {
                try {
                    const json = JSON.parse(response_text);
                    if (json && json.data) {
                        const tracks = json.data.map(t => ({ name: t.title, handle: null, inLibrary: false }));
                        // Merge into THIS artist's own cached copy. deezerData is the
                        // displayed artist's shared state; a reply landing after an
                        // artist switch would otherwise write one artist's data into
                        // another's cache and alias the memo entry to the live global
                        // (26.1 fixed only the bio path).
                        const cached = loadDeezerCache(reqArtist) || {};
                        saveDeezerCache(reqArtist, Object.assign({}, cached, {
                            topTracks: tracks,
                            topTrack: tracks.length > 0 ? tracks[0].name : cached.topTrack
                        }));
                        if (isCurrent) {
                            deezerData.topTracks = tracks;
                            if (tracks.length > 0) deezerData.topTrack = tracks[0].name;
                            mergeDeezerTopTracks();
                            updateTotalHeight();
                            window.Repaint();
                            // The Deezer scrape is a separate, slower request and usually lands after the
                            // Last.fm re-match has already fired, so its new rows need their own pass (24.6).
                            scheduleResolveTopTrackHandles(reqArtist);
                        }
                    }
                } catch (e) {
                    debugLog("Deezer: Error processing top tracks: " + e);
                }
            }, 0);
            return;
        }
        
        if (taskType === 'deezer_albums') {
            window.SetTimeout(() => {
                deezerAlbumsPending.delete(reqArtist.toLowerCase());
                try {
                    const json = JSON.parse(response_text);
                    const raw = (json && Array.isArray(json.data)) ? json.data : [];
                    // Keep full-length releases only (Deezer mixes singles, EPs and compilations in),
                    // then rank by Deezer's own fan count so the five shown are the artist's biggest.
                    const albums = raw
                        .filter(a => a && a.record_type === 'album' && a.title)
                        .sort((a, b) => (b.fans || 0) - (a.fans || 0))
                        .slice(0, 5)
                        .map(a => ({
                            name: a.title,
                            artist: reqArtist,
                            artUrl: a.cover_big || a.cover_medium || '',
                            source: 'deezer'
                        }));
                    // Always persist the array (even empty) so a failed/empty album list is not
                    // re-requested on every visit.
                    const cached = loadDeezerCache(reqArtist) || {};
                    saveDeezerCache(reqArtist, Object.assign({}, cached, { albums: albums }));
                    if (isCurrent) {
                        deezerData.albums = albums;
                        applyDeezerTopAlbums();
                        window.Repaint();
                    }
                } catch (e) {
                    debugLog("Deezer: Error processing albums: " + e);
                }
            }, 0);
            return;
        }

        if (taskType === 'deezer_related') {
            window.SetTimeout(() => {
                try {
                    const json = JSON.parse(response_text);
                    if (json && json.data) {
                        const similar = json.data.map(a => ({ 
                            name: a.name, 
                            url: a.link || 'https://www.deezer.com/en/artist/' + a.id 
                        }));
                        // Merge into THIS artist's own cached copy (see deezer_top above).
                        const cached = loadDeezerCache(reqArtist) || {};
                        saveDeezerCache(reqArtist, Object.assign({}, cached, { similarArtists: similar }));
                        if (isCurrent) {
                            deezerData.similarArtists = similar;
                            mergeDeezerSimilar();
                            updateTotalHeight();
                            window.Repaint();
                        }
                    }
                } catch (e) {
                    debugLog("Deezer: Error processing related artists: " + e);
                }
            }, 0);
            return;
        }

        // Handle JSON response from the Last.fm API (artist.getInfo and artist.getTopTracks).
        try {
            // Initialize cache entry if it doesn't exist. //
            getArtistDataCacheEntry(reqArtistCacheKey, { artistInfo: null, topTracks: null, scraped: { founded: "", years: "" } });
            const json = JSON.parse(response_text);
            if (!bioSourceLastfm) {
                debugLog('Last.fm: metadata source switched off; ignoring response for ' + reqArtist + '.');
                if (isAutoScraping && taskType === 'info') { autoScrapeCurrent++; processNextAutoScrape(); }
                window.Repaint();
                return;
            }
            // Last.fm also reports rate limiting as JSON error 29
            // with an HTTP 200 status.
            if (json && json.error === 29) {
                scheduleHttpRetry(taskEntry, 29, response_headers);
                return;
            }
            // Process artist info response.
            
            if (taskType === 'info') {
                if (json.artist) {
                    const bioObj = json.artist.bio;
                    const rawBio = bioObj ? (showFullBiography ? (bioObj.content || bioObj.summary) : (bioObj.summary || bioObj.content)) : "";
                     let newBio = (rawBio || "").replace(/<[^>]*>?/gm, '').replace(/Read more on Last.fm/g, '').replace(/User-contributed text is available under the Creative Commons By-SA License; additional terms may apply\./g, '').trim();

                    if (!newBio) {
                        const funnyBios = [
                            "This artist is so underground, even Last.fm's shovels couldn't find a bio.",
                            "Biography missing. Legend has it they were raised by musical wolves.",
                            "No bio found. They probably prefer to let the music do the talking",
                            "Last.fm is currently experiencing a biographical blackout for this artist."
                        ];
                        newBio = funnyBios[Math.floor(Math.random() * funnyBios.length)];
                    }
                    
                    // Defensive tag extraction from API response
                    const rawApiTags = json.artist.tags && json.artist.tags.tag ? (Array.isArray(json.artist.tags.tag) ? json.artist.tags.tag : [json.artist.tags.tag]) : [];
                    const newTags = rawApiTags.map(t => normalizeGenreTag(
                        typeof t === 'string' ? t : (t && typeof t.name === 'string' ? t.name : "")
                    )).filter(t => t.length > 0).slice(0, 5);
                    
                    if (isCurrent) {
                        bioLastfm = bioSourceLastfm ? newBio : "";
                        tags = newTags;
                        updateFlag(followSelection ? fb.GetFocusItem() : fb.GetNowPlaying());
                        debugLog("Updating bio and tags from API JSON for " + reqArtist);
                        rebuildCombinedBio();
                        updateHeaderLayout();
                        if (enableAutoScroll) startAutoScrollTask();
                    }

                    if (!json.artist.tags) json.artist.tags = { tag: [] };
                    
                    // artist.getInfo no longer serves artist artwork: every size comes back as the
                    // generic placeholder (2a96cbd8…), which is filtered out here so the cached payload
                    // never holds a fake URL. The `image` field is kept for cache-shape compatibility
                    // but is not a source of gallery images — those come from the /+images scrape.
                    const prunedArtist = {
                        name: json.artist.name,
                        bio: json.artist.bio,
                        tags: { tag: newTags.map(t => ({ name: t })) },
                        image: json.artist.image ? json.artist.image.filter(img =>
                            img['#text'] && img['#text'].indexOf('2a96cbd8b46e442fc41c2b86b821562f') === -1 && !img['#text'].endsWith('/noimage/')
                        ) : []
                    }; //
                    // The old "download every size variant the API returned" loop lived here. It could
                    // never run (the filter above empties the array) and, if Last.fm ever restores artist
                    // artwork, the scrape path is what should pick it up — not a stale cached URL.

                    artistDataCache[reqArtistCacheKey].artistInfo = prunedArtist;
                } else { // If API returns success but no artist data (e.g., artist not found).
                    debugLog("API Info response handled, but 'artist' field is missing.");
                    // Permanent Last.fm API errors (bad key, auth failure, suspended key) must not
                    // be retried via the per-artist retry ladder — they never succeed until the user
                    // fixes their key. Surface an actionable message instead.
                    if (json && json.error && (json.error === 4 || json.error === 10 || json.error === 26)) {
                        debugLog('Last.fm: API error ' + json.error + ' for ' + reqArtist + ': ' + (json.message || ''));
                        if (isCurrent) {
                            bioLastfm = '';
                            bioText = "Last.fm API error " + json.error + " — check your API key.";
                            rebuildCombinedBio();
                        }
                        if (isAutoScraping) {
                            autoScrapeCurrent++;
                            processNextAutoScrape();
                        }
                        window.Repaint();
                        return;
                    }
                    if (retryCount < MAX_RETRIES && isCurrent) {
                        retryCount++;
                        debugLog("Data missing. Attempting retry... (" + retryCount + ")");
                        window.SetTimeout(() => { updateArtist(reqArtist, true); }, 1000);
                        return;
                    }
                    if (isCurrent) { bioLastfm = ''; bioText = json.message || "No information found for this artist."; rebuildCombinedBio(); }
                    // Update UI to show the error message.
                    if (isAutoScraping) { // New: Update auto-scrape progress on error
                        autoScrapeCurrent++;
                        processNextAutoScrape();
                    }
                    window.Repaint(); //
                }
            }
            else if (taskType === 'tracks' && json.toptracks) {
                if (isCurrent) {
                    topTracks = json.toptracks.track ? json.toptracks.track.map(t => ({
                        name: t.name,
                        handle: null,
                        inLibrary: false,
                        source: 'lastfm'
                    })) : [];
                    mergeDeezerTopTracks();
                    updateTotalHeight();
                    scheduleResolveTopTrackHandles(reqArtist);
                }
                // Prune top tracks (we only need the track names for the display)
                artistDataCache[reqArtistCacheKey].topTracks = {
                    track: json.toptracks.track ? json.toptracks.track.map(t => ({ name: t.name })) : []
                };
                debugLog("Updating top tracks from API JSON.");
            } else if (taskType === 'albums' && json.topalbums) {
                const albums = json.topalbums.album ? (Array.isArray(json.topalbums.album) ? json.topalbums.album : [json.topalbums.album]) : [];
                // Last.fm getTopAlbums returns album.artist as an object ({name, mbid, url}) —
                // normalize it to a plain string to avoid "[object Object]" in the display.
                const albumDataList = albums.filter(a => a && a.name).slice(0, 5).map(a => ({
                    name: a.name,
                    artist: (typeof a.artist === 'string' ? a.artist : (a.artist && a.artist.name)) || reqArtist,
                    artUrl: pickTopAlbumArtUrl(a.image) || '',
                    source: 'api'
                }));
                if (albumDataList.length) {
                    if (isCurrent) {
                        topAlbums = albumDataList;
                        topAlbumArtImgs = {};
                        loadTopAlbumArt();
                        updateTotalHeight();
                    }
                    // Prune to the fields needed for cache restore (name, artist, one art URL each).
                    artistDataCache[reqArtistCacheKey].topAlbums = {
                        album: albumDataList.map(al => ({
                            name: al.name,
                            artist: al.artist,
                            image: al.artUrl ? [{ '#text': al.artUrl, size: 'extralarge' }] : [],
                            source: 'api'
                        }))
                    };
                    debugLog("Updating top albums from API JSON: " + albumDataList.map(al => al.name).join(', '));
                }
            } else if (taskType === 'similar' && json.similarartists) { // New: Handle similar artists response
                const artists = json.similarartists.artist ? json.similarartists.artist.map(a => ({
                    name: a.name,
                    url: a.url
                })) : [];
                if (isCurrent) { similarArtists = artists; mergeDeezerSimilar(); updateTotalHeight(); }
                artistDataCache[reqArtistCacheKey].similarArtists = {
                    artist: json.similarartists.artist ? json.similarartists.artist.map(a => ({ name: a.name, url: a.url })) : []
                };
            }

            // Save JSON data to file cache
            if (saveArtistDataCache(reqArtist, reqArtistCacheKey)) {
                // Publish (or update) the shared aggregated ★ index so consumer panels pick it up.
                publishTopTracksIndexEntry(reqArtistCacheKey);
            }
        } catch (e) { debugLog("Last.fm Error: " + e); }
        if (isAutoScraping && taskType === 'info') { // New: Update auto-scrape progress after info fetch
            autoScrapeCurrent++;
            processNextAutoScrape();
        }
        window.Repaint();
    }, 0);
}

// --- Top Album helpers -------------------------------------------------------
// In-flight top-album art downloads: local path -> { artist, artUrl, task }.
const albumArtDownloads = {};

/**
 * Picks the best album-art URL from a Last.fm image size array.
 * Prefers 'extralarge', then 'large', then the largest available, skipping known placeholders.
 * @param {Array} images Last.fm `image` array entries ({ '#text', size })
 * @returns {string} The chosen URL, or '' when none is usable.
 */
function pickTopAlbumArtUrl(images) {
    if (!images) return '';
    const list = Array.isArray(images) ? images : [images];
    const usable = list.filter(img => img && img['#text'] &&
        img['#text'].indexOf('2a96cbd8b46e442fc41c2b86b821562f') === -1 && !img['#text'].endsWith('/noimage/'));
    if (!usable.length) return '';
    for (const size of ['extralarge', 'large', 'mega']) {
        const hit = usable.find(img => img.size === size);
        if (hit) return hit['#text'];
    }
    return usable[usable.length - 1]['#text'];
}

// The album-art cache folder only needs creating once per session; probing it on every
// loadTopAlbumArt() call was a redundant filesystem hit per album per artist change.
let topAlbumArtDirReady = false;

function ensureTopAlbumArtDir() {
    if (topAlbumArtDirReady) return;
    if (!utils.IsDirectory(TOP_ALBUM_ART_DIR)) {
        try { utils.CreateFolder(TOP_ALBUM_ART_DIR); } catch (e) {}
    }
    topAlbumArtDirReady = true;
}

/**
 * Loads the top-album art for all current top albums into `topAlbumArtImgs`.
 * Uses local cache files when present, otherwise queues async downloads.
 */
function loadTopAlbumArt() {
    if (!topAlbums.length) return;
    ensureTopAlbumArtDir();
    topAlbums.forEach(al => {
        if (!al.artUrl || topAlbumArtImgs[al.artUrl]) return;
        const ext = (al.artUrl.match(/\.(png|gif|bmp)$/i) || ['.jpg'])[0];
        // MD5() already returns a 32-character hex digest; the extra slice was a no-op.
        const path = TOP_ALBUM_ART_DIR + utils.MD5(al.artUrl) + ext;
        if (utils.IsFile(path)) {
            gdi.LoadImageAsyncV2(window.ID, path).then(img => {
                if (img) { topAlbumArtImgs[al.artUrl] = img; window.Repaint(); }
            }).catch(e => debugLog("Error loading top-album art: " + e));
        } else if (!albumArtDownloads[path]) {
            startAlbumArtDownload(al.artUrl, path, artist);
        }
    });
}

// Downloads an artist image from a given URL and saves it to the cache.
// `force` bypasses the per-artist image-limit throttle (used for corrupt-file retries and explicit user adds).
function downloadArtistImage(url, targetArtist, force = false) {
    if (textMode) return;
    if (!lastfmImageEnabled) return;
    // Normalize any Last.fm size-variant URL (e.g. /i/u/300x300/<hash>, /i/u/ar0/<hash>) to the
    // canonical /i/u/_/<hash> form so different sizes collapse to one file and dedupe correctly.
    // Also strips query strings. Must happen before the throttle/hash logic below.
    url = String(url).replace(/\/i\/u\/[^\/]+\//i, '/i/u/_/').split('?')[0];

    // Respect the configured minimum image threshold: never fetch more than the
    // per-artist limit (Deezer images are counted separately via includeDeezer=false).
    if (!force && getArtistImageBudgetUsed(targetArtist) >= getLastfmImageCap(targetArtist)) {
        debugLog("Skipping download: " + targetArtist + " already has the minimum image count (" + getLastfmImageCap(targetArtist) + ").");
        return;
    }

    // Extract 32-char hash if present in Last.fm URL to avoid duplicate files for different URL sizes
    const hashMatch = url.match(/\/([a-f0-9]{32})(?:\.[a-z0-9]+)?(?:$|\?)/i) || url.match(/\/u\/[^\/]+\/([a-f0-9]{32})/i); //
    const imageId = hashMatch ? hashMatch[1] : utils.MD5(url).slice(0, 8);
    
    // Skip known placeholders
    if (PLACEHOLDER_HASHES.indexOf(imageId) !== -1) {
        debugLog("Skipping download: Image " + imageId + " is a known Last.fm placeholder.");
        return;
    }

    // Check if the image is blacklisted for this artist.
    const artistBlacklist = blacklist[targetArtist] || [];
    if (artistBlacklist.indexOf(imageId) !== -1) {
        debugLog("Skipping download: Image " + imageId + " is blacklisted for " + targetArtist);
        return;
    }

    // Construct the local path for the image - use artist-specific folder
    const artistFolder = getImageArtistFolderPath(targetArtist);
    // Ensure the artist folder exists
    if (!utils.IsDirectory(artistFolder)) {
        try { utils.CreateFolder(artistFolder); } catch(e) {}
    }
    const path = artistFolder + imageId + ".jpg"; // Just use hash as filename in artist folder
    if (utils.IsFile(path)) {
        debugLog("Image for " + targetArtist + " found in local cache.");
        const loadId = ++currentImageLoadId; // Assign a new ID for this load request
        gdi.LoadImageAsyncV2(window.ID, path).then(image => {
            if (targetArtist === artist) { // Only update if still the current artist
                if (!textMode) scheduleGalleryReload(); // Coalesced (25.2)
                if (image) setImageAndRefresh(image, loadId);
            }
        }).catch(e => {
            debugLog("Error loading cached image: " + e);
        });
    } else if (activeImageDownloads[path]) { // New: Check activeImageDownloads
        debugLog("Download for " + targetArtist + " is already in progress. Skipping redundant request.");
    } else if (activeImageDownloadCount >= maxConcurrentImageDownloads) { // New: Check concurrency limit
        debugLog("Image download limit reached. Queuing download for " + targetArtist + " image.");
        queueImageDownload(url, path, targetArtist, false); // Last.fm downloads stay behind Apple/Deezer
    } else { // New: Start download if below limit
        debugLog("Starting background download for " + targetArtist + " image.");
        // Track the source URL so the completion handler can re-download a corrupt file. Deezer
        // downloads register their own separate map entry, so this always has a Last.fm URL.
        startTrackedImageDownload(url, path, targetArtist);
    }
}

/**
 * Starts an http.DownloadAsync for top-album art and loads it into the Top Albums section.
 * @param {string} artUrl Source image URL
 * @param {string} path Destination path
 * @param {string} ownerArtist Artist the album list belongs to
 */
function startAlbumArtDownload(artUrl, path, ownerArtist) {
    const entry = { artist: ownerArtist, artUrl: artUrl, task: null };
    albumArtDownloads[path] = entry;
    let task;
    try {
        task = http.DownloadAsync(artUrl, path, { Timeout: 60000 });
    } catch (e) {
        delete albumArtDownloads[path];
        debugLog("Top-album art download could not start: " + e);
        return;
    }
    entry.task = task;
    task.Result.then(function () {
        if (albumArtDownloads[path] === entry) delete albumArtDownloads[path];
        if (entry.artist === artist) {
            gdi.LoadImageAsyncV2(window.ID, path).then(img => {
                if (img && entry.artist === artist && entry.artUrl) {
                    topAlbumArtImgs[entry.artUrl] = img;
                    window.Repaint();
                }
            }).catch(e => debugLog("Error loading downloaded top-album art: " + e));
        }
    }, function (err) {
        if (albumArtDownloads[path] === entry) delete albumArtDownloads[path];
        if (err && err.name === 'AbortError') {
            // Cancelling mid-write can leave a partial file; drop it so the next load re-downloads.
            try { if (utils.IsFile(path)) utils.RemovePath(path); } catch (e) { /* ignore */ }
            return;
        }
        debugLog("Top-album art download FAILED: " + (err && err.message ? err.message : err));
    });
}

/**
 * Starts an http.DownloadAsync for an artist image and records it as active.
 * Keeps the activeImageDownloadCount counter in sync with activeImageDownloads.
 * @param {string} url Source URL
 * @param {string} path Destination path
 * @param {string} artistName Artist the image belongs to
 */
function startTrackedImageDownload(url, path, artistName) {
    activeImageDownloads[path] = { artist: artistName, url: url, task: null, released: false };
    activeImageDownloadCount++;
    checkLoadingState();
    let task;
    try {
        task = http.DownloadAsync(url, path, { Timeout: 60000 });
    } catch (e) {
        debugLog("Image download could not start for " + artistName + ": " + e);
        releaseTrackedImageDownload(path, false);
        processImageDownloadQueue();
        return;
    }
    activeImageDownloads[path].task = task;
    const entry = activeImageDownloads[path];
    task.Result.then(function () {
        finishImageDownload(path, entry, true, '');
    }, function (err) {
        if (err && err.name === 'AbortError') {
            // Cancelling mid-write can leave a partial file; drop it so the next load re-downloads.
            try { if (utils.IsFile(path)) utils.RemovePath(path); } catch (e) { /* ignore */ }
            finishImageDownload(path, entry, false, 'Aborted');
            return;
        }
        const errorText = err && err.message ? err.message : String(err);
        finishImageDownload(path, entry, false, errorText);
    });
}

/**
 * Removes an entry from activeImageDownloads and keeps the counter in sync.
 * @param {string} path Destination path of the download
 * @param {boolean} [cancel=true] Abort the underlying task when the download is cancelled early
 */
function releaseTrackedImageDownload(path, cancel = true) {
    const entry = activeImageDownloads[path];
    if (!entry) return;
    delete activeImageDownloads[path];
    activeImageDownloadCount = Math.max(0, activeImageDownloadCount - 1);
    entry.released = true;
    if (cancel && entry.task) {
        try { entry.task.Abort(); } catch (e) { /* already settled */ }
    }
    checkLoadingState();
}

/**
 * Handles a settled artist-image download: loads the image, retries corrupt files, records
 * failed Last.fm hashes, and releases the active-download slot.
 * @param {string} path Destination path
 * @param {Object} downloadEntry Entry captured when the download started
 * @param {boolean} success True when the download succeeded
 * @param {string} errorText Failure text
 */
function finishImageDownload(path, downloadEntry, success, errorText) {
    if (activeImageDownloads[path] !== downloadEntry) {
        // The download was released early (blacklist, refresh, remove images).
        processImageDownloadQueue();
        return;
    }
    const downloadArtist = downloadEntry.artist;
    // Any completed (or failed) download changes what is on disk, for this artist even when it is
    // no longer the displayed one — invalidate outside the `downloadArtist === artist` guard below so
    // a late download cannot leave a stale count behind for an auto-scrape burst.
    invalidateImageCountSnapshot(downloadArtist);
    if (success && downloadArtist === artist) {
        debugLog("Download finished. Loading image from disk: " + path);
        const loadId = ++currentImageLoadId; // Assign a new ID for this load request
        gdi.LoadImageAsyncV2(window.ID, path).then(image => {
            if (downloadArtist === artist) { // Only update if still the current artist
                // Coalesced (25.2): this fires once per completed download, so a burst of images used
                // to re-enumerate the gallery and rebuild the whole filmstrip for every single one.
                if (!textMode) scheduleGalleryReload();
                if (image) setImageAndRefresh(image, loadId);
            }
        }).catch(e => {
            // If the cached image file is corrupt, delete it and re-download from the recorded URL.
            debugLog("Corrupt downloaded image: " + path + ". Deleting and re-downloading. (" + e + ")");
            utils.RemovePath(path);
            invalidateImageCountSnapshot(downloadEntry.artist); // the corrupt file is gone from disk
            if (downloadEntry.url) {
                // Re-download into the SOURCE folder the file came from. downloadArtistImage()
                // always writes to the Last.fm folder, so using it for a Deezer or Apple portrait
                // re-fetched the image into the wrong source: the intended slot stayed empty and
                // the Last.fm gallery gained a stray image that the blacklist never knew about.
                if (path.indexOf(getImageArtistFolderPath(downloadEntry.artist)) === 0) {
                    // force=true bypasses the budget check because we just freed the slot this image held.
                    downloadArtistImage(downloadEntry.url, downloadEntry.artist, true);
                } else {
                    // Deezer/Apple corrupt-file retry: respect the concurrent-download cap instead of
                    // unconditionally incrementing activeImageDownloadCount (the Last.fm path already
                    // does this via downloadArtistImage()). Queue when the cap is reached.
                    if (activeImageDownloadCount >= maxConcurrentImageDownloads) {
                        queueImageDownload(downloadEntry.url, path, downloadEntry.artist, true);
                    } else {
                        startTrackedImageDownload(downloadEntry.url, path, downloadEntry.artist);
                    }
                }
            }
        });
    } else if (!success) {
        debugLog("Download FAILED for " + downloadArtist + ". Error: " + errorText); //
        // Remember Last.fm hashes that failed, so a later scrape in this session does not ask for the
        // same dead file again (removed/deleted uploads answer 404 rather than serving a placeholder).
        // Cleared by Refresh Artist Data and by "Remove All Cached Images".
        if (downloadArtist) {
            const lfmFolder = getImageArtistFolderPath(downloadArtist);
            if (path.indexOf(lfmFolder) === 0) {
                const failedId = path.substring(path.lastIndexOf('\\') + 1).replace('.jpg', '');
                if (failedId.length === 32) deadLastfmHashes.add(downloadArtist.toLowerCase() + '|' + failedId);
            }
        }
    } //
    // Remove the download from the active downloads map.
    releaseTrackedImageDownload(path, false);
    processImageDownloadQueue(); // New: Process next item in queue
    checkLoadingState();
}

/**
 * Queues an image download. Apple/Deezer portraits are placed ahead of queued Last.fm gallery
 * images while preserving arrival order within each priority class.
 * @param {string} url Source URL
 * @param {string} path Destination path
 * @param {string} artistName Artist the image belongs to
 * @param {boolean} priority True for Apple/Deezer portraits
 */
function queueImageDownload(url, path, artistName, priority = false) {
    const entry = { url: url, path: path, artistName: artistName, priority: !!priority };
    if (!priority) {
        imageDownloadQueue.push(entry);
    } else {
        let i = 0;
        while (i < imageDownloadQueue.length && imageDownloadQueue[i].priority) i++;
        imageDownloadQueue.splice(i, 0, entry);
    }
    checkLoadingState();
}

// New: Function to process the image download queue
function processImageDownloadQueue() {
    while (imageDownloadQueue.length > 0 && activeImageDownloadCount < maxConcurrentImageDownloads) {
        const nextDownload = imageDownloadQueue.shift(); // Get next item from queue
        // Defensive guard: never keep draining the queue once a Last.fm artist has reached its cap.
        // The scrape loops already gate on getArtistImageBudgetUsed(), but if the queue was ever filled
        // before that enforcement existed, this prevents committed (on-disk + in-flight + queued) images
        // from overshooting the per-artist limit. Scoped to Last.fm paths: the per-artist cap counts
        // only the Last.fm folder, so applying it here would silently drop a queued Deezer or Apple
        // portrait for an artist that happens to already sit at its Last.fm image limit.
        if (nextDownload.path.indexOf(getImageArtistFolderPath(nextDownload.artistName)) === 0 &&
            getArtistImageBudgetUsed(nextDownload.artistName) >= getLastfmImageCap(nextDownload.artistName)) {
            debugLog("Skipping queued download (already at cap) for " + nextDownload.artistName + " image.");
            continue;
        }
        debugLog("Last.fm: Starting queued image download for " + nextDownload.artistName + " image.");
        startTrackedImageDownload(nextDownload.url, nextDownload.path, nextDownload.artistName);
    }
    checkLoadingState();
}

// Applies an album art result as the placeholder image. The caller has already checked that the
// request is still current.
function applyPlaceholderArt(image) {
    // Skip placeholder processing when panel is hidden and deactivation is enabled
    if (deactivateOnInvisibility && !window.IsVisible) return;
    if (!textMode) {
        const wasOnAlbumArt = albumArtGallerySelected || isAlbumArtGalleryEntry(artistImagePaths[galleryIndex] || '');
        placeholderImg = image; // Set the fetched album art as the placeholder image, only if not in text mode
        const entryChanged = syncAlbumArtGalleryEntry();
        // Refresh the filmstrip thumbnail (album art is drawn from memory, not a file on disk).
        thumbCache.delete(ALBUM_ART_GALLERY_PATH);
        loadFilmstripThumbs();
        // If the currently viewed album art vanished (new track has no art), fall back to a real image.
        if (!image && wasOnAlbumArt && artistImagePaths.length > 0) {
            displayGalleryEntry(galleryIndex, true);
            return;
        }
        if (!artistImg || entryChanged) {
            updateTotalHeight();
            updateHeaderLayout();
        }
    }
    updateBlurredImage();
    window.Repaint();
}

// Reads the album-art accent from an image. Uses the same host color scheme role as Fluent
// Control Panel (playingBackgroundColor), stripped to an opaque RGB.
function readAlbumArtAccent(image) {
    if (!image || typeof image.GetThemeColourSchemeJSON !== 'function') return null;
    let parsed = null;
    try { parsed = JSON.parse(image.GetThemeColourSchemeJSON(15)); } catch (e) { return null; }
    if (!parsed || parsed.playingBackgroundColor === undefined || parsed.playingBackgroundColor === null) return null;
    return 0xFF000000 | (parsed.playingBackgroundColor & 0x00FFFFFF);
}

// Fetches the current track's album art and keeps only its accent for hover text.
function requestAlbumArtAccent(metadb) {
    const requestId = ++albumArtAccentRequestId;
    albumArtAccent = null;
    if (!hoverAccentEnabled || !metadb || typeof metadb.Path !== 'string') return;
    try {
        utils.GetAlbumArtAsyncV2(window.ID, metadb, AlbumArtId.front).then(function (res) {
            if (requestId !== albumArtAccentRequestId) return;
            albumArtAccent = res ? readAlbumArtAccent(res.image) : null;
            window.Repaint();
        }).catch(function (e) {
            debugLog("Album art accent failed: " + (e && e.message ? e.message : e));
        });
    } catch (e) {
        debugLog("Album art accent request suppressed.");
    }
}

// Clears the album-art accent and drops any pending request.
function clearAlbumArtAccent() {
    albumArtAccentRequestId++;
    albumArtAccent = null;
}

// Hover color for text: the album-art accent when enabled and readable on the panel background,
// otherwise the theme accent.
function getHoverAccentColor() {
    if (hoverAccentEnabled && albumArtAccent !== null) {
        const luma = (c) => 0.299 * ((c >> 16) & 0xFF) + 0.587 * ((c >> 8) & 0xFF) + 0.114 * (c & 0xFF);
        if (Math.abs(luma(albumArtAccent) - luma(theme.bg)) >= 80) return albumArtAccent;
    }
    return theme.accent;
}

// Clears the album-art placeholder and invalidates any pending request for it.
function clearPlaceholderArt() {
    placeholderArtRequestId++;
    placeholderImg = null;
    albumArtGallerySelected = false;
    const idx = artistImagePaths.indexOf(ALBUM_ART_GALLERY_PATH);
    if (idx !== -1) {
        artistImagePaths.splice(idx, 1);
        artistImageSources.splice(idx, 1);
        thumbCache.delete(ALBUM_ART_GALLERY_PATH);
        if (galleryIndex === idx) galleryIndex = 0;
        else if (galleryIndex > idx) galleryIndex--;
    }
}

// Memo key for formatBio(). Rebuilding the wrap is expensive — EstimateLineWrap over the whole
// biography plus an indexOf scan per wrapped line — and it is reached from rebuildCombinedBio() and
// about a dozen other call sites, so the same text was re-wrapped many times per artist. Keyed on the
// text itself plus the two inputs that change the result: the body font spec and the wrap width.
let bioFormatKey = '';

/**
 * Drops the formatBio() memo. Required whenever bioLines is assigned outside formatBio(), otherwise
 * returning to an artist whose biography is byte-identical to a previous visit would hit the memo and
 * leave the panel with no wrapped lines to draw.
 */
function invalidateBioFormat() {
    bioFormatKey = '';
}

// Returns the "Source: ..." text for a marker line, or '' for a normal line of biography text.
function bioSourceLabel(lineText) {
    if (lineText.indexOf(BIO_HEADER_PREFIX) !== 0) return '';
    for (let i = 0; i < BIO_SOURCE_LABELS.length; i++) {
        if (lineText.indexOf(BIO_SOURCE_LABELS[i][0]) === 0) return 'Source: ' + BIO_SOURCE_LABELS[i][1];
    }
    return '';
}

function formatBio() {
    if (!bioText) {
        invalidateBioFormat();
        return;
    }
    const wrapWidth = ww - padding * 2;
    // Keyed on the full text (not its length) plus the two inputs that change the result: the body font
    // spec and the wrap width.
    const inputKey = fontBody + '|' + wrapWidth + '|' + bioText;
    if (inputKey === bioFormatKey) return;
    const g = getMeasureGr();
    const rawLines = g.EstimateLineWrap(bioText, getBodyFont(), wrapWidth);

    bioLines = [];
    let currentPos = 0;

    for (let i = 0; i < rawLines.length; i += 2) {
        const lineText = rawLines[i];
        // O(bioLength) scan per line, so O(lines x length) overall. Left as-is deliberately: the memo
        // above already reduces this to once per distinct biography, EstimateLineWrap dominates it,
        // and bioLines[].index drives Ctrl+C from the bio, so an off-by-one here would silently copy
        // the wrong span. (25.2)
        let startIndex = bioText.indexOf(lineText, currentPos);
        if (startIndex === -1) startIndex = currentPos;

        bioLines.push({
            text: lineText,
            measuredWidth: rawLines[i+1],
            index: startIndex,
            sourceLabel: bioSourceLabel(lineText)
        });
        currentPos = startIndex + lineText.length;
    }
    bioFormatKey = inputKey;
    // debugLog("Bio formatted into " + bioLines.length + " lines.");
    updateTotalHeight();
    updateHeaderLayout();
}

// Combines the biographies of all switched-on sources into the render-ready `bioText`, in a fixed
// order. Each source marker TRAILS its paragraph (24.4) rather than heading it, so the attribution
// reads as a credit under the text it applies to. "Show Biography Sources" removes the markers.
function rebuildCombinedBio() {
    // A source switched off in the context menu contributes nothing, even when its text is cached.
    const parts = [];
    const add = (text, marker) => { if (text) parts.push(showBioSources ? text + "\n" + marker : text); };
    add(bioSourceDeezer ? bioDeezer : '', BIO_HEADER_DEEZER);
    add(bioSourceLastfm ? bioLastfm : '', BIO_HEADER_LASTFM);
    add(bioSourceWikipedia ? bioWikipedia : '', BIO_HEADER_WIKIPEDIA);
    add(bioSourceAudioDb ? bioAudioDb : '', BIO_HEADER_AUDIODB);
    bioText = parts.join("\n\n");
    // Moving the markers reorders bioText, so every existing selection offset is now stale.
    // Without this reset, a live selection would highlight — and Ctrl+C would copy — the wrong
    // span, since this runs from 9 call sites including late async responses.
    selectionStart = -1;
    selectionEnd = -1;
    formatBio();
}

// Restores the source-derived metadata of the current artist from its parsed artist JSON cache,
// following the current source switches. Shared by the cache-hit path in updateArtist() and by
// reapplyArtistMetadataFromCache(), so a toggle shows exactly what a normal cache load shows.
// The caller has already cleared the fields this function fills.
function restoreArtistMetadataFromCache(cachedJson) {
    if (!cachedJson) return;
    const cachedInfo = cachedJson.artistInfo;
    const cachedBio = cachedInfo && cachedInfo.bio && (cachedInfo.bio.summary || cachedInfo.bio.content);
    bioLastfm = (bioSourceLastfm && cachedBio) ? cachedBio.replace(/<[^>]*>?/gm, '').replace(/Read more on Last.fm/g, '').trim() : "";
    bioWikipedia = cachedJson.wikiBio || "";
    bioAudioDb = cachedJson.audioDbBio || "";
    if (bioSourceLastfm && cachedJson.scraped) {
        birthday = cachedJson.scraped.birthday || "";
        age = cachedJson.scraped.age || "";
        foundedIn = cachedJson.scraped.founded || "";
        yearsActive = cachedJson.scraped.years || "";
    }
    const rawCachedTags = (bioSourceLastfm && cachedInfo && cachedInfo.tags && cachedInfo.tags.tag) ? (Array.isArray(cachedInfo.tags.tag) ? cachedInfo.tags.tag : [cachedInfo.tags.tag]) : [];
    tags = rawCachedTags.map(t => normalizeGenreTag(
        typeof t === 'string' ? t : (t && typeof t.name === 'string' ? t.name : "")
    )).filter(t => t.length > 0).slice(0, 5);
    topTracks = (bioSourceLastfm && cachedJson.topTracks && cachedJson.topTracks.track) ? cachedJson.topTracks.track.map(t => ({
        name: typeof t === 'string' ? t : t.name,
        handle: null,
        inLibrary: false,
        source: 'lastfm'
    })) : [];
    // Restore the top albums (titles + art URLs) from cache and load their art images.
    if (cachedJson.topAlbums && cachedJson.topAlbums.album) {
        const cachedAlbums = Array.isArray(cachedJson.topAlbums.album) ? cachedJson.topAlbums.album : [cachedJson.topAlbums.album];
        const firstSource = (cachedAlbums[0] && cachedAlbums[0].source) || 'api';
        const albumSourceOn = firstSource === 'deezer' ? bioSourceDeezer : bioSourceLastfm;
        if (albumSourceOn) {
            topAlbums = cachedAlbums.filter(a => a && a.name).slice(0, 5).map(a => ({
                name: a.name,
                artist: (typeof a.artist === 'string' ? a.artist : (a.artist && a.artist.name)) || artist,
                artUrl: pickTopAlbumArtUrl(a.image) || '',
                // Absent source means a cache written before the keyless sources existed,
                // i.e. an API list — the one list a page scrape must not replace.
                source: a.source || 'api'
            }));
            if (topAlbums.length) loadTopAlbumArt();
        }
    }
    similarArtists = (bioSourceLastfm && cachedJson.similarArtists && cachedJson.similarArtists.artist) ? cachedJson.similarArtists.artist.map(a => ({ name: a.name, url: a.url })) : [];
    mbCountry = musicBrainzSource ? (cachedJson.mbCountry || "") : "";
    if (musicBrainzSource) {
        if (!foundedIn && cachedJson.mbFounded) foundedIn = cachedJson.mbFounded;
        if (!yearsActive && cachedJson.mbYears) yearsActive = cachedJson.mbYears;
        if (!tags.length && Array.isArray(cachedJson.mbTags) && cachedJson.mbTags.length) {
            tags = cachedJson.mbTags.map(t => normalizeGenreTag(t)).filter(t => t.length > 0).slice(0, 5);
        }
    }
}

// Applies a change made with the "Metadata Sources" switches. The combined text is rebuilt at once,
// and the metadata is restored from cache under the new switches; only missing data is requested.
function applyBioSourceChange() {
    if (!artist) {
        rebuildCombinedBio();
        updateTotalHeight();
        window.Repaint();
        return;
    }
    reapplyArtistMetadataFromCache();
}

// Clears the source-derived metadata of the displayed artist and reapplies it from the artist JSON
// cache under the current switches, then requests only the data that is missing for an enabled
// source. Images, the gallery and image downloads are left alone: the Metadata Sources toggles used
// to call updateArtist(..., imageRefresh = true), which cleared and re-fetched images and queued
// duplicate requests.
function reapplyArtistMetadataFromCache() {
    if (!artist) return;
    const artistCacheKey = getArtistIdentity(artist).cacheKey;
    let cachedJson = artistDataCache[artistCacheKey];
    if (!cachedJson) {
        cachedJson = readArtistCacheSync(artist);
        if (cachedJson) {
            touchArtistDataCache(artistCacheKey);
            artistDataCache[artistCacheKey] = cachedJson;
        }
    }
    const deezerCache = loadDeezerCache(artist);

    // Clear every metadata field a source can fill, then restore the enabled ones below.
    bioLastfm = "";
    bioDeezer = "";
    bioWikipedia = "";
    bioAudioDb = "";
    birthday = "";
    age = "";
    foundedIn = "";
    yearsActive = "";
    mbCountry = "";
    tags = [];
    topTracks = [];
    topAlbums = [];
    topAlbumArtImgs = {};
    similarArtists = [];
    hoverAlbumIdx = -1;
    deezerData = { artistImg: null, bio: '', topTrack: '', topTracks: [], albums: [], similarArtists: [] };

    restoreArtistMetadataFromCache(cachedJson);
    if (bioSourceDeezer && deezerCache) {
        deezerData = deezerCache;
        bioDeezer = deezerData.bio || '';
        if (deezerData.topTracks && deezerData.topTracks.length) mergeDeezerTopTracks();
        if (deezerData.similarArtists && deezerData.similarArtists.length) mergeDeezerSimilar();
        applyDeezerTopAlbums();
    }

    updateFlag(followSelection ? fb.GetFocusItem() : fb.GetNowPlaying());
    rebuildCombinedBio();
    scheduleResolveTopTrackHandles(artist);
    updateTotalHeight();
    updateHeaderLayout();
    window.Repaint();

    // Request only the data that is missing for an enabled source. The biography helpers are
    // cache-aware and skip the request when the cache already holds an answer or one is pending;
    // the Last.fm, scraped-page and Deezer paths are metadata-only so they never touch images.
    if (bioSourceLastfm) {
        const hasUsableCache = !!(cachedJson && cachedJson.artistInfo && cachedJson.topTracks);
        if (isApiKeyConfigured()) {
            const apiTaskPending = ['info', 'similar', 'albums', 'tracks'].some(t => isArtistTaskInFlight(artist, t));
            if (!hasUsableCache && !apiTaskPending) {
                const infoUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getInfo';
                queueHttpRequest(0, infoUrl, getHeaders(), "", { artist: artist, type: 'info' }, true);
                const similarUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getSimilar&limit=5';
                queueHttpRequest(0, similarUrl, getHeaders(), "", { artist: artist, type: 'similar' }, true);
                const albumsUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getTopAlbums&limit=5';
                queueHttpRequest(0, albumsUrl, getHeaders(), "", { artist: artist, type: 'albums' }, true);
                const tracksUrl = 'https://ws.audioscrobbler.com/2.0/?format=json&api_key=' + apiKey + '&artist=' + encodeArtist(artist) + '&method=artist.getTopTracks&limit=10';
                queueHttpRequest(0, tracksUrl, getHeaders(), "", { artist: artist, type: 'tracks' }, true);
            }
        } else {
            // triggerScraping() checks artistTextMissing(), the cooldown and pending requests itself.
            triggerScraping(artist, true, false, true);
        }
    }
    if (bioSourceDeezer && !isArtistTaskInFlight(artist, 'deezer_bio')) {
        // fetchDeezerData() skips itself when the cache already holds the biography.
        const deezerId = matchDeezerArtist(artist, true);
        if (deezerId && deezerId !== -1) fetchDeezerData(artist, deezerId, true, false, true);
    }
    if (bioSourceWikipedia) requestWikipediaBio(artist, false, true);
    if (bioSourceAudioDb) requestAudioDbBio(artist, false, true);
    if (musicBrainzSource) requestMusicBrainz(artist, false, true);
}

// Applies a change made with the "Image Sources" switches. The gallery is rebuilt from disk and
// the panel reloads the current artist without keeping the old gallery on screen.
function applyImageSourceChange() {
    lastTrackDirKey = null;
    if (artist) updateArtist(artist, false, null, true);
    else window.Repaint();
}

// Merges Deezer top tracks into the combined `topTracks` list (de-duplicated by name).
function mergeDeezerTopTracks() {
    if (!bioSourceDeezer) return;
    if (!deezerData.topTracks || !deezerData.topTracks.length) return;
    const existing = new Set(topTracks.map(t => (t.name || '').toLowerCase()));
    deezerData.topTracks.forEach(t => {
        if (!existing.has((t.name || '').toLowerCase())) {
            topTracks.push({ name: t.name, handle: null, inLibrary: false, source: 'deezer' });
            existing.add((t.name || '').toLowerCase());
        }
    });
}

// Merges Deezer similar artists into the combined `similarArtists` list (de-duplicated by name).
function mergeDeezerSimilar() {
    if (!bioSourceDeezer) return;
    if (!deezerData.similarArtists || !deezerData.similarArtists.length) return;
    const existing = new Set(similarArtists.map(a => (a.name || '').toLowerCase()));
    deezerData.similarArtists.forEach(a => {
        if (!existing.has((a.name || '').toLowerCase())) {
            similarArtists.push({ name: a.name, url: a.url });
            existing.add((a.name || '').toLowerCase());
        }
    });
}

// --- Top Albums sources -------------------------------------------------------
// Keyless panels have no artist.getTopAlbums. The artist page (already fetched for the biography and
// tags) carries Last.fm's own popularity ranking, and Deezer is asked only when that page had no
// album section. With an API key the API owns this section, so none of these helpers run.

// Artists with a Deezer albums request in flight (lowercase name), so the page fallback and a cache
// restore in the same pass cannot queue the same request twice.
const deezerAlbumsPending = new Set();

/**
 * Shows top albums scraped from the Last.fm artist page. A Deezer list is replaced and a previous
 * page-scraped list is refreshed, but an API/cached Last.fm list is never overridden.
 * @param {Array<{name: string, artUrl: string}>} albums Page albums in Last.fm order
 */
function applyScrapedTopAlbums(albums) {
    if (!bioSourceLastfm || isApiKeyConfigured() || !albums || !albums.length) return;
    const display = albums.filter(a => a && a.name).slice(0, 5);
    if (!display.length) return;
    if (topAlbums.length && topAlbums[0].source === 'api') return;
    topAlbums = display.map(a => ({
        name: a.name,
        artist: artist,
        artUrl: a.artUrl || '',
        source: 'lastfm'
    }));
    topAlbumArtImgs = {};
    loadTopAlbumArt();
    updateTotalHeight();
}

/**
 * Shows the Deezer album fallback for the displayed artist when nothing better is on screen. A
 * page-scraped or API album list is left untouched.
 */
function applyDeezerTopAlbums() {
    if (!bioSourceDeezer || isApiKeyConfigured()) return;
    if (!deezerData.albums || !deezerData.albums.length) return;
    if (topAlbums.length && topAlbums[0].source !== 'deezer') return;
    topAlbums = deezerData.albums.slice(0, 5).map(a => ({
        name: a.name,
        artist: a.artist || artist,
        artUrl: a.artUrl || '',
        source: 'deezer'
    }));
    topAlbumArtImgs = {};
    loadTopAlbumArt();
    updateTotalHeight();
}

/**
 * Queues the Deezer top-albums fallback: keyless only, one request per artist, skipped once an album
 * list (even an empty one) has been cached. Resolves the Deezer id first when it is still unknown.
 * @param {string} artistName Artist to fetch albums for
 * @param {boolean} priority Jump the HTTP queue
 */
function requestDeezerTopAlbums(artistName, priority = false) {
    if (!artistName || !bioSourceDeezer || isApiKeyConfigured() || !showTopAlbums) return;
    // Nothing to fall back to when the page (or the API) already supplied a Last.fm album list:
    // this function must only run for artists whose album section is still empty.
    const entry = artistDataCache[getArtistIdentity(artistName).cacheKey];
    if (entry && entry.topAlbums && entry.topAlbums.album) return;
    if (artistName === artist && topAlbums.length && topAlbums[0].source !== 'deezer') return;
    const key = artistName.toLowerCase();
    if (deezerAlbumsPending.has(key)) return;
    const cached = loadDeezerCache(artistName);
    if (cached && Array.isArray(cached.albums)) {
        // Deezer already answered for this artist: use the cached list instead of re-requesting.
        if (artistName === artist) {
            deezerData.albums = cached.albums;
            applyDeezerTopAlbums();
            window.Repaint();
        }
        return;
    }
    let id = deezerArtistIdCache[key];
    if (!id) {
        id = matchDeezerArtist(artistName);
        // -1: the Deezer search is queued; processDeezerSearch() calls back into this function.
        if (id === -1) return;
    }
    if (!id) return;
    deezerAlbumsPending.add(key);
    const url = 'https://api.deezer.com/artist/' + id + '/albums?limit=100';
    queueHttpRequest(0, url, getDeezerHeaders(), "", { artist: artistName, type: 'deezer_albums', deezerId: id }, priority);
    debugLog("Deezer: Queued top-albums fallback for " + artistName + ".");
}

function stopPlaceholderTimer() {
    placeholderArtRequestId++;
    if (placeholderTimer) { window.ClearTimeout(placeholderTimer); placeholderTimer = null; }
}

// Calculates the total height required for all content, used for scrollbar range.
// Also the single funnel for invalidating the memoized Top Tracks / Top Albums layout: every
// mutation of ww/wh/topTracks/topAlbums/padding/rowH reaches the cached resolvers through here, so
// bumping the epoch here keeps the memo and the scroll range from ever disagreeing.
function updateTotalHeight() {
    invalidateTopLayout();

    // Start with initial height based on whether an image is present.
    let h = padding;

    // Calculate image height (single call per pass; drives the image-height animation state)
    const imgH = getActualImageHeight();

    if (!textMode) {
        const hasImg = artistImg || galleryTransitioningImg || placeholderImg || fixedImageHeight;
        h = imgH + getEffectiveTopPadding() + (hasImg ? 0 : padding) + padding;
        // Account for a top/bottom-docked filmstrip band (Left/Right/Overlay don't add to content height).
        // Full Panel draws its filmstrip inside the viewport, so it adds no extra height either.
        if (imageMode !== 5 && (filmstripMode === FILMSTRIP_MODE_TOP || filmstripMode === FILMSTRIP_MODE_BOTTOM)) {
            h += getFilmstripThickness();
        }
    }
    h += 45; // Name
    let metaLinesCount = 0;
    if (tags.length && showGenreTags) h += 25;
    if (birthday && showBirthday) { h += 20; metaLinesCount++; }
    if (age && showAge) { h += 20; metaLinesCount++; }
    if (foundedIn && showFoundedIn) { h += 20; metaLinesCount++; }
    if (yearsActive && showYearsActive) { h += 20; metaLinesCount++; }

    // Conditional padding after tags/meta
    if ((tags.length && showGenreTags) || metaLinesCount > 0) h += 20;

    // Top Tracks and Top Albums share one layout resolver so the rendered height and the
    // scroll range cannot disagree (24.4). In the stacked layout the heights sum; side by side
    // the block is as tall as the taller column.
    const topLayout = getTopSectionsLayout();
    h += topLayout.totalH;

    if (bioLines.length) {
        h += 50 + (bioLines.length * rowH) + padding;
    } else if (!textMode) {
        // Empty-state height: header (50, flat — same approximation as the non-empty
        // branch) + one placeholder hint line (rowH) + trailing padding, matching
        // drawBio's empty branch so the scroll range stays correct.
        h += 50 + rowH + padding;
    }

    if (minimalistMode) {
        // Minimalist mode draws only the name and the image; nothing below
        // contributes to the scroll range.
        totalContentH = Math.max(wh, getActualImageHeight() + 100);
        return;
    }

    if (similarArtists.length && showSimilarArtists) h += 50 + (similarArtists.length * rowH) + padding; 

    totalContentH = h; // Store the final calculated content height.
}
// Opens the artist's image cache folder in Windows Explorer.
// If a primary image exists, it selects that image; otherwise, it opens the folder.
function browseArtistFolder() {
    if (!artist) return;
    const artistFolder = getImageArtistFolderPath(artist);
    // Check if artist has a dedicated folder (new structure)
    if (utils.IsDirectory(artistFolder)) {
        const images = utils.Glob(artistFolder + "*.jpg");
        if (images.length > 0) {
            utils.Run("explorer.exe", '/select,"' + images[0] + '"', "", "", ShowWindow.Normal);
        } else {
            utils.Run("explorer.exe", artistFolder, "", "", ShowWindow.Normal);
        }
    } else {
        // Fallback to legacy flat structure
        const legacyPath = CACHE_DIR + getArtistIdentity(artist).prefix + ".jpg";
        if (utils.IsFile(legacyPath)) {
            utils.Run("explorer.exe", '/select,"' + legacyPath + '"', "", "", ShowWindow.Normal);
        } else {
            utils.Run("explorer.exe", CACHE_DIR, "", "", ShowWindow.Normal);
        }
    }
}

// Returns the thickness (height for Top/Bottom/Overlay, width for Left/Right) of the filmstrip band, or 0 when off.
function getFilmstripThickness() {
    if (filmstripMode === FILMSTRIP_MODE_OFF) return 0;
    const n = artistImagePaths.length;
    // Vertical bands (Left/Right) use a *fixed* width derived from the user's thumb size. This width
    // must NOT depend on the image height: the image height depends on the gallery width, which in turn
    // depends on this band width, so linking them would recurse forever (the "too much recursion" error
    // from getFilmstripThickness -> getActualImageHeight -> getTargetImageHeight -> getGalleryImageWidth ->
    // getFilmstripThickness). Vertical strips keep the configured thumb size and simply scroll when they
    // overflow (scroll handling already exists in drawer / wheel / ensureFilmstripThumbVisible).
    if (filmstripMode === FILMSTRIP_MODE_LEFT || filmstripMode === FILMSTRIP_MODE_RIGHT) {
        return filmstripThumbSize + FILMSTRIP_GAP * 2;
    }
    // Horizontal bands (Top/Bottom/Overlay) span the full panel width. With "Fill Band" ON the thumb size
    // scales responsively (up to the cap) so the band follows it; with "Fill Band" OFF thumbnails keep the
    // fixed configured Thumb Size and the band is sized for one full-size thumbnail (extra thumbs scroll).
    // Thumbnails never exceed filmstripThumbSize, so a single image no longer stretches the whole panel.
    const inner = ww - FILMSTRIP_GAP * 2;
    let S = filmstripThumbSize;
    if (filmstripFillWidth && n > 0 && inner > 0) {
        S = Math.max(32, Math.min(filmstripThumbSize, Math.floor((inner - (n - 1) * FILMSTRIP_GAP) / n)));
    }
    return S + FILMSTRIP_GAP * 2;
}

// Effective filmstrip band thickness capped to the main gallery image height (23.0). Left/Right
// strips are docked to the image band, so their width must never exceed that band's height, or
// the strip would be taller than the gallery image itself (inconsistent with Top/Bottom bands,
// which always fit inside the image band). The uncapped thickness stays recursion-free (it never
// depends on the image height); the cap is applied here where the image height is already known.
function getFilmstripThicknessCapped(imgH) {
    const t = getFilmstripThickness();
    if (imgH > 0 && isFilmstripVertical()) {
        const minBand = FILMSTRIP_GAP * 2 + 24; // keep a minimal usable band for very short images
        return Math.min(t, Math.max(imgH, minBand));
    }
    return t;
}

// True when the filmstrip occupies a vertical side band (Left/Right) that reduces the main image width.
function isFilmstripVertical() {
    return filmstripMode === FILMSTRIP_MODE_LEFT || filmstripMode === FILMSTRIP_MODE_RIGHT;
}

// Effective width available to the main gallery image (reduced by Left/Right filmstrip).
function getGalleryImageWidth() {
    if (imageMode === 5) return ww;
    return isFilmstripVertical() ? Math.max(50, ww - getFilmstripThickness()) : ww;
}

// Calculates the actual height of the artist image based on panel width and configured max height.
function getTargetImageHeight() {
    if (textMode) return 0;
    // Full Panel (Cover): fills the entire panel viewport regardless of fixed height, padding or
    // filmstrip width; metadata continues below and is reached by scrolling.
    if (imageMode === 5) return Math.max(50, wh);
    if (fixedImageHeight) return imageHeightFixedVal;
    const effW = getGalleryImageWidth();
    let img = artistImg || galleryTransitioningImg || placeholderImg;
    if (img) {
        const naturalRatioHeight = effW * (img.Height / img.Width);
        if (imageMode === 3) return naturalRatioHeight;

        const maxHeightFromPct = wh * (imageFillMaxHeightPct / 100);
 let targetHeight = Math.min(naturalRatioHeight, maxHeightFromPct);
        
        if (targetHeight === 0 && usePlaceholderArt && !textMode && placeholderImg) {
            // If artist image is not loaded but placeholder is available, use placeholder's calculated height
            targetHeight = Math.min(effW * (placeholderImg.Height / placeholderImg.Width), maxHeightFromPct);
        }
        
        if (targetHeight < 50) targetHeight = 50; // Minimum height for visibility

        // Smooth animation of image height
        if (animatedImgH === -1 || Math.abs(targetHeight - animatedImgH) > 0.5) {
            if (!imgAnimTimer) {
                imgAnimTimer = window.SetInterval(() => {
                    animatedImgH += (targetHeight - animatedImgH) * 0.15;
                    if (Math.abs(targetHeight - animatedImgH) < 0.5) {
                        animatedImgH = targetHeight;
                        window.ClearInterval(imgAnimTimer);
                        imgAnimTimer = null;
                        window.Repaint();
                        return; // Converged: no re-layout needed, the final height is already set.
                    }
                    updateTotalHeight(); // Re-calculate content height during animation
                    window.Repaint();
                }, 16);
            }
            return animatedImgH; // Return current animated height
        } else {
            animatedImgH = targetHeight;
            return animatedImgH;
        }
    }
    return fixedImageHeight ? imageHeightFixedVal : Math.min(getGalleryImageWidth() - padding * 2, 320);
}

function getActualImageHeight() { // Refactored for better clarity and to ensure consistent animation
    if (textMode) return 0;
    if (imageMode === 5) {
        const fullH = Math.max(50, wh);
        animatedImgH = fullH;
        return fullH;
    }
    const target = getTargetImageHeight();
    
    if (fixedImageHeight) return target; // Constant height, no animation

    if (animatedImgH === -1) animatedImgH = target;

    const diff = target - animatedImgH;
    if (Math.abs(diff) > 0.5) {
        if (!imgAnimTimer) {
            imgAnimTimer = window.SetInterval(() => {
                const curTarget = getTargetImageHeight();
                const innerDiff = curTarget - animatedImgH;
                if (Math.abs(innerDiff) < 0.5) {
                    animatedImgH = curTarget;
                    window.ClearInterval(imgAnimTimer);
                    imgAnimTimer = null;
                } else {
                    animatedImgH += innerDiff * 0.15;
                    updateTotalHeight();
                    window.Repaint();
                    return; // Height actually moved this tick; the scroll range must follow.
                }
                // Converged: the height is already final, so skip the full re-layout and just
                // repaint. This tick would recompute the whole Top Tracks / Top Albums layout only
                // to produce the same totalContentH, then the interval is cleared immediately.
                window.Repaint();
            }, 16);
        }
    } else {
        animatedImgH = target;
    }

    return animatedImgH;
}

// Computes the rect (panel-space, pre-scroll) that the main gallery image should occupy,
// accounting for the filmstrip band. The image scrolled position is applied by the caller via scrollY.
function getGalleryImageRect() {
    if (imageMode === 5) {
        // Full Panel (Cover): the full viewport, edge to edge.
        return { x: 0, y: 0, w: ww, h: Math.max(50, wh) };
    }
    const h = getActualImageHeight();
    const topPad = getEffectiveTopPadding();
    const thickness = getFilmstripThicknessCapped(h);

    switch (filmstripMode) {
        case FILMSTRIP_MODE_TOP:
            return { x: 0, y: topPad + thickness, w: ww, h: h };
        case FILMSTRIP_MODE_BOTTOM:
            return { x: 0, y: topPad, w: ww, h: h };
        case FILMSTRIP_MODE_LEFT:
            return { x: thickness, y: topPad, w: Math.max(50, ww - thickness), h: h };
        case FILMSTRIP_MODE_RIGHT:
            return { x: 0, y: topPad, w: Math.max(50, ww - thickness), h: h };
        case FILMSTRIP_MODE_OVERLAY:
        default:
            return { x: 0, y: topPad, w: ww, h: h };
    }
}

// Returns the rect (panel-space, scroll-aware) of the filmstrip band, given the gallery image geometry.
function getFilmstripBandRect(imgX, imgTop, imgW, imgH) {
    const t = getFilmstripThicknessCapped(imgH);
    const topPad = getEffectiveTopPadding();
    if (imageMode === 5) {
        // Full-panel image: dock the strip inside the panel edges so it is visible over the cover.
        switch (filmstripMode) {
            case FILMSTRIP_MODE_TOP: return { x: 0, y: -scrollY, w: ww, h: t };
            case FILMSTRIP_MODE_BOTTOM: return { x: 0, y: -scrollY + Math.max(0, wh - t), w: ww, h: t };
            case FILMSTRIP_MODE_LEFT: return { x: 0, y: -scrollY, w: t, h: Math.max(0, wh) };
            case FILMSTRIP_MODE_RIGHT: return { x: Math.max(0, ww - t), y: -scrollY, w: t, h: Math.max(0, wh) };
            case FILMSTRIP_MODE_OVERLAY:
            default:
                switch (filmstripOverlayPos) {
                    case 0: return { x: 0, y: -scrollY + 6, w: ww, h: t };
                    case 2: return { x: 6, y: -scrollY, w: t, h: Math.max(0, wh) };
                    case 3: return { x: Math.max(0, ww - t - 6), y: -scrollY, w: t, h: Math.max(0, wh) };
                    default: return { x: 0, y: -scrollY + Math.max(0, wh - t - 6), w: ww, h: t };
                }
        }
    }
    switch (filmstripMode) {
        case FILMSTRIP_MODE_TOP:
            return { x: 0, y: -scrollY + topPad, w: ww, h: t };
        case FILMSTRIP_MODE_BOTTOM:
            return { x: 0, y: imgTop + imgH, w: ww, h: t };
        case FILMSTRIP_MODE_LEFT:
            return { x: 0, y: imgTop, w: t, h: imgH };
        case FILMSTRIP_MODE_RIGHT:
            return { x: ww - t, y: imgTop, w: t, h: imgH };
        case FILMSTRIP_MODE_OVERLAY:
            // Dock the strip on the chosen edge *inside* the active image rect.
            switch (filmstripOverlayPos) {
                case 0: return { x: imgX, y: imgTop + 6, w: imgW, h: t };              // Top
                case 2: return { x: imgX + 6, y: imgTop, w: t, h: imgH };              // Left
                case 3: return { x: imgX + imgW - t - 6, y: imgTop, w: t, h: imgH };  // Right
                default: return { x: imgX, y: imgTop + imgH - t - 6, w: imgW, h: t };  // Bottom
            }
        default:
            return { x: 0, y: 0, w: 0, h: 0 };
    }
}

// True when the filmstrip runs horizontally (Top/Bottom or Overlay Top/Bottom).
function isFilmstripHorizontal() {
    if (filmstripMode === FILMSTRIP_MODE_OVERLAY) return (filmstripOverlayPos === 0 || filmstripOverlayPos === 1);
    return filmstripMode === FILMSTRIP_MODE_TOP || filmstripMode === FILMSTRIP_MODE_BOTTOM;
}

// Dynamic filmstrip thumbnail size. Vertical bands (Left/Right) keep the configured Thumb Size and
// scroll when they overflow. For horizontal bands, thumbnails are exactly the configured Thumb Size
// unless "Fill Band" is enabled, in which case they scale to span the band but never exceed the
// configured size. Returns the fixed cap when the band rect isn't known yet (layout pass). Stays
// consistent with getFilmstripThickness() so the band never overflows.
function getFilmstripThumbSize() {
    const n = artistImagePaths.length;
    if (n <= 0 || filmstripRect.w <= 0 || filmstripRect.h <= 0) return filmstripThumbSize;
    // Vertical bands (Left/Right) keep the fixed configured size and scroll when they overflow, so the
    // size never depends on the (recursion-prone) band height.
    if (!isFilmstripHorizontal()) {
        // Vertical bands (Left/Right): cap the thumb size to the band extent (band height = the
        // main gallery image height, band width = the capped thickness) so thumbnails can never
        // exceed the image band they are docked to. The band sizing itself stays recursion-free
        // (see getFilmstripThickness / getFilmstripThicknessCapped).
        const innerH = filmstripRect.h - FILMSTRIP_GAP * 2;
        const innerW = filmstripRect.w - FILMSTRIP_GAP * 2;
        const innerCap = Math.min(innerH, innerW);
        return (innerCap >= 24) ? Math.min(filmstripThumbSize, Math.floor(innerCap)) : filmstripThumbSize;
    }
    const bandInner = filmstripRect.w - FILMSTRIP_GAP * 2;
    if (bandInner <= 0) return filmstripThumbSize;
    // Without "Fill Band" the Thumb Size setting is the actual size (fixed, scrollable when overflowing).
    if (!filmstripFillWidth) return filmstripThumbSize;
    // With fill enabled, thumbs scale up responsively to span the band, but never exceed the configured
    // Thumb Size, so a single/few thumbnails no longer stretch to fill the whole panel width.
    const fill = (bandInner - (n - 1) * FILMSTRIP_GAP) / n;
    return Math.max(32, Math.min(filmstripThumbSize, Math.floor(fill)));
}

// Clamps the filmstrip scroll offset so it stays within the available range.

function clampFilmstripScroll() {
    if (filmstripRect.w <= 0 || filmstripRect.h <= 0) { filmstripScroll = 0; return; }
    const horizontal = isFilmstripHorizontal();
    const bandInner = (horizontal ? filmstripRect.w : filmstripRect.h) - FILMSTRIP_GAP * 2;
    const step = getFilmstripThumbSize() + FILMSTRIP_GAP;
    const totalExtent = artistImagePaths.length * step - FILMSTRIP_GAP;
    const maxNeg = Math.min(0, bandInner - totalExtent);
    if (filmstripScroll > 0) filmstripScroll = 0;
    if (filmstripScroll < maxNeg) filmstripScroll = maxNeg;
}

// Returns the pixel offset (in the strip's scroll axis) used to center the thumbnails
// when they don't fill the band. 0 when the strip overflows (scrollable).
function getFilmstripCenterOffset() {
    if (filmstripRect.w <= 0 || filmstripRect.h <= 0) return 0;
    const horizontal = isFilmstripHorizontal();
    const bandInner = (horizontal ? filmstripRect.w : filmstripRect.h) - FILMSTRIP_GAP * 2;
    const step = getFilmstripThumbSize() + FILMSTRIP_GAP;
    const totalExtent = artistImagePaths.length * step - FILMSTRIP_GAP;
    if (totalExtent >= bandInner) return 0; // overflows -> left/top aligned (scrollable)
    return Math.max(0, (bandInner - totalExtent) / 2);
}

// Draws the filmstrip thumbnails. The band rect (filmstripRect) must be set by the caller.
function drawFilmstrip(gr) {
    const r = filmstripRect;
    const horizontal = isFilmstripHorizontal();
    const S = getFilmstripThumbSize();
    // Rebuild the thumbnail cache if the configured thumb size grew past what was cached, so the
    // downscale target always covers what is actually drawn. Cheap: the comparison fails only when
    // the user changes Thumb Size, and loadFilmstripThumbs() is also invoked from that menu case.
    if (thumbCacheSize < getFilmstripThumbCacheSize()) loadFilmstripThumbs();
    const step = S + FILMSTRIP_GAP;
    const n = artistImagePaths.length;

    // Backing for overlay mode keeps thumbs legible over the active image.
    if (filmstripMode === FILMSTRIP_MODE_OVERLAY) {
        gr.FillSolidRect(r.x, r.y - 4, r.w, r.h + 8, RGBA(0, 0, 0, 120));
    }

    const centerOff = getFilmstripCenterOffset();
    for (let i = 0; i < n; i++) {
        let bx, by;
        if (horizontal) {
            bx = r.x + FILMSTRIP_GAP + centerOff + filmstripScroll + i * step;
            by = r.y + FILMSTRIP_GAP;
        } else {
            bx = r.x + FILMSTRIP_GAP;
            by = r.y + FILMSTRIP_GAP + centerOff + filmstripScroll + i * step;
        }

        // Draw every thumbnail that is at least partially visible in the band. The previous
        // "fits fully" check made partially scrolled-out thumbnails vanish entirely, which
        // broke the layout/alignment of Left/Right (vertical) strips while scrolling; the
        // overflow is simply clipped at the band/panel edge instead.
        if (horizontal) {
            if (bx + S <= r.x || bx >= r.x + r.w) continue;
        } else {
            if (by + S <= r.y || by >= r.y + r.h) continue;
        }


        // Hover zoom: the hovered thumbnail scales up around its center. The original box
        // remains the hit-test target (getFilmstripThumbAt) so the highlight stays stable.
        const isHovered = (i === hoverFilmstripIdx);
        const Sd = isHovered ? Math.round(S * FILMSTRIP_HOVER_ZOOM) : S;
        const zoomOff = isHovered ? Math.floor((Sd - S) / 2) : 0;
        const zx = bx - zoomOff;
        const zy = by - zoomOff;

        const path = artistImagePaths[i];
        const thumb = getFilmstripThumb(path);
        if (thumb) {
            if (filmstripShape === 1) {
                drawCircularThumb(gr, thumb, zx, zy, Sd);
            } else if (filmstripFill) {
                // "Fill" mode: center-crop the image so it covers the whole square thumbnail (no
                // letterbox side gaps for portrait-oriented artwork).
                drawCoverImage(gr, thumb, zx, zy, Sd, Sd, 255);
            } else {
                _drawImage(gr, thumb, zx, zy, Sd, Sd, 255);
            }
        } else {
            gr.FillSolidRect(zx, zy, Sd, Sd, theme.line);
        }

        // Border / active highlight — neutral dimmed gray for the focused thumbnail
        // (replaces the previous blue/System-accent highlight) for a more neutral look.
        // In circular mode NO square box is drawn (it would frame the circle); the focus/hover
        // indicator becomes a matching circular ring instead. Both follow the hover-zoomed rect.
        if (filmstripShape === 1) {
            gr.SetSmoothingMode(SmoothingMode.AntiAlias);
            if (i === galleryIndex || i === hoverFilmstripIdx) {
                gr.DrawEllipse(zx, zy, Sd, Sd, 2, theme.textDim);
            }
            gr.SetSmoothingMode(SmoothingMode.None);
        } else if (i === galleryIndex || i === hoverFilmstripIdx) {
            gr.DrawRect(zx, zy, Sd, Sd, 2, theme.textDim);
        } else {
            gr.DrawRect(zx, zy, Sd, Sd, 1, theme.line);
        }
    }
}

// Returns the filmstrip thumbnail index at (x, y), or -1 if none.
function getFilmstripThumbAt(x, y) {
    const r = filmstripRect;
    if (r.w <= 0 || r.h <= 0) return -1;
    if (x < r.x || x > r.x + r.w || y < r.y || y > r.y + r.h) return -1;
    const horizontal = isFilmstripHorizontal();
    const S = getFilmstripThumbSize();
    const step = S + FILMSTRIP_GAP;
    const n = artistImagePaths.length;
    const centerOff = getFilmstripCenterOffset();
    for (let i = 0; i < n; i++) {
        const bx = horizontal ? (r.x + FILMSTRIP_GAP + centerOff + filmstripScroll + i * step) : (r.x + FILMSTRIP_GAP);
        const by = horizontal ? (r.y + FILMSTRIP_GAP) : (r.y + FILMSTRIP_GAP + centerOff + filmstripScroll + i * step);
        if (x >= bx && x <= bx + S && y >= by && y <= by + S) return i;
    }
    return -1;
}

// Displays one gallery entry, either a file path or the virtual album-art entry. Keeps the
// cross-fade source and main-image geometry coherent for both kinds. Only an explicit user pick of
// the album-art entry sets albumArtGallerySelected, which pins it against arriving artist images.
function displayGalleryEntry(index, allowCrossfade, explicitSelection = false) {
    if (!artist || textMode || artistImagePaths.length === 0) return;
    const n = artistImagePaths.length;
    index = ((index % n) + n) % n;
    const path = artistImagePaths[index];
    const isAlbumArt = isAlbumArtGalleryEntry(path);
    if (isAlbumArt && !placeholderImg) return;
    const wasOnAlbumArt = albumArtGallerySelected || isAlbumArtGalleryEntry(artistImagePaths[galleryIndex] || '');
    albumArtGallerySelected = isAlbumArt && !!explicitSelection;
    galleryIndex = index;

    if (isAlbumArt) {
        if (allowCrossfade && enableImageCrossfade && artistImg) {
            galleryTransitioningImg = artistImg;
            startGalleryFade();
        } else {
            galleryTransitioningImg = null;
        }
        artistImg = null;
        updateBlurredImage();
        updateTotalHeight();
        ensureFilmstripThumbVisible();
        window.Repaint();
        return;
    }

    if (allowCrossfade && enableImageCrossfade && wasOnAlbumArt && !artistImg && placeholderImg) {
        galleryTransitioningImg = placeholderImg;
    } else if (artistImg) {
        galleryTransitioningImg = artistImg;
    } else {
        galleryTransitioningImg = null;
    }
    const loadId = ++currentImageLoadId;
    gdi.LoadImageAsyncV2(window.ID, path).then(image => {
        if (image) setImageAndRefresh(image, loadId);
    }).catch(e => debugLog("Error loading image: " + e));
    if (allowCrossfade && enableImageCrossfade) startGalleryFade();
    ensureFilmstripThumbVisible();
    window.Repaint();
}

// Jumps the gallery to a specific thumbnail index, with cross-fade and filmstrip auto-follow.
function navigateGalleryTo(idx) {
    if (artistImagePaths.length === 0 || textMode) return;
    const n = artistImagePaths.length;
    idx = ((idx % n) + n) % n;
    if (idx === galleryIndex) {
        if (isAlbumArtGalleryEntry(artistImagePaths[idx])) {
            if (albumArtGallerySelected || !placeholderImg) return;
        } else if (artistImg) {
            return;
        }
    }
    displayGalleryEntry(idx, true, true);
}

// Scrolls the filmstrip so the active thumbnail remains visible.
function ensureFilmstripThumbVisible() {
    if (filmstripMode === FILMSTRIP_MODE_OFF || artistImagePaths.length === 0) return;
    clampFilmstripScroll();
    const r = filmstripRect;
    if (r.w <= 0 || r.h <= 0) return;
    const horizontal = isFilmstripHorizontal();
    const S = getFilmstripThumbSize();
    const step = S + FILMSTRIP_GAP;
    const bandInner = (horizontal ? r.w : r.h) - FILMSTRIP_GAP * 2;
    const centerOff = getFilmstripCenterOffset();
    // boxStart/boxEnd are the active thumbnail's position in content space (without the
    // band's inner-edge FILMSTRIP_GAP offset). viewStart/viewEnd are the viewport's
    // bounds in the same content space: since filmstripScroll is added to thumbnail
    // positions in drawFilmstrip() (negative = scrolled right), the viewport's content-
    // space left edge is -filmstripScroll. This correctly detects off-screen thumbnails
    // when the gallery wraps from the last image back to the first.
    const boxStart = centerOff + galleryIndex * step;
    const boxEnd = boxStart + S;
    const viewStart = -filmstripScroll;
    const viewEnd = viewStart + bandInner;
    if (boxStart < viewStart) filmstripScroll = -boxStart;
    else if (boxEnd > viewEnd) filmstripScroll = -(boxEnd - bandInner);
    clampFilmstripScroll();
}

// Applies a new filmstrip mode and refreshes dependent state.
function setFilmstripMode(mode) {
    filmstripMode = mode;
    window.SetProperty('LastFM.FilmstripMode', mode);
    filmstripScroll = 0;
    loadFilmstripThumbs();
    updateTotalHeight();
    window.Repaint();
}

// Applies the thumbnail shape (0: square, 1: circular mask).
function setFilmstripShape(shape) {
    filmstripShape = shape ? 1 : 0;
    window.SetProperty('LastFM.FilmstripShape', filmstripShape);
    loadFilmstripThumbs();
    window.Repaint();
}

// Applies the overlay edge (0: top, 1: bottom, 2: left, 3: right) for Overlay filmstrip mode.
function setFilmstripOverlayPos(pos) {
    filmstripOverlayPos = Math.max(0, Math.min(3, pos));
    window.SetProperty('LastFM.FilmstripOverlayPos', filmstripOverlayPos);
    updateTotalHeight();
    window.Repaint();
}

// Checks if the mouse cursor is over the bottom-right Image Scaling button.
function isOverScalingButton(x, y) {
    if (!showScalingButton) return false;
    const r = scalingBtnRect;
    return r.w > 0 && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

// Determines which navigation button (if any) is currently under the mouse cursor.
function getNavButtonAt(x, y) {
    if (artist === "") return -1;
    
    const actualImageHeight = getActualImageHeight();
    const g = getGalleryImageRect();
    const imgStartY = -scrollY + g.y;

    if (enableGallery && artistImagePaths.length > 1 && !textMode && actualImageHeight > 0) {
        // 1. Gallery Buttons Hit Test (Sides of image)
        const btnW = 36, btnH = 36;
        const btnY = imgStartY + (actualImageHeight / 2) - (btnH / 2);

        if (y >= btnY && y <= btnY + btnH) {
            if (x >= g.x + 10 && x <= g.x + 10 + btnW) return 0; // Prev
            if (x >= g.x + g.w - 10 - btnW && x <= g.x + g.w - 10) return 1; // Next
        }
    }

    // Multi-Artist Dropdown Hit Test
    if (multiArtists.length > 1) {
        // Derive the name-row Y from getArtistNameRect() — the single source of truth
        // drawMetadata draws the chevron from — so the hit zone tracks the visible
        // dropdown for every filmstrip position, including Top/Bottom which offset the
        // name row by the band thickness (the old inline calc missed that offset and
        // drifted, so clicks landed above the chevron).
        const nameRect = getArtistNameRect();
        const ddX = ww - padding - DROPDOWN_ICON_WIDTH;
        const ddY = nameRect.y + (_scale(30) - DROPDOWN_ICON_HEIGHT) / 2;
        if (x >= ddX && x <= ddX + DROPDOWN_ICON_WIDTH && y >= ddY && y <= ddY + DROPDOWN_ICON_HEIGHT) return 3;
    }

    return -1;
}

function updateHeaderLayout() {
    const g = getMeasureGr();
    const iconSpace = (multiArtists.length > 1 ? DROPDOWN_ICON_WIDTH + _scale(8) : 0);
    headerLayout.nameWidth = Math.min(ww - padding * 2 - (flagImg ? flagW + 10 : 0) - iconSpace, g.CalcTextWidth(artist, getNameFont(), true));

    if (artist === "") headerLayout.nameWidth = 0;

    // Horizontal placement follows the user-configured text alignment (22.0).
    if (headerAlignFlag() === 0) { // Left
        headerLayout.nameX = padding + (flagImg ? flagW + 10 : 0);
    } else if (headerAlignFlag() === 2) { // Right
        headerLayout.nameX = ww - padding - headerLayout.nameWidth - iconSpace;
    } else { // Center
        headerLayout.totalHeaderW = (flagImg ? flagW + 10 : 0) + headerLayout.nameWidth;
        headerLayout.nameX = (ww - headerLayout.totalHeaderW) / 2;
        if (flagImg) headerLayout.nameX += flagW + 10;
    }
}
// Checks if the mouse cursor is over the flag icon.
function isOverFlag(x, y) {
    if (!artist || textMode) return false;
    // Use the same name-row baseline (getArtistNameRect) that drawMetadata draws from,
    // so the hit zone tracks the visible flag for every filmstrip position (including
    // Top/Bottom, whose band thickness offsets the name row) instead of drifting.
    const nameRect = getArtistNameRect();
    const flagY = nameRect.y + (40 - flagH) / 2;
    // When no flag image is loaded (no country detected) a fixed-size hit slot is still
    // reserved left of the artist name, so the manual country-code editor stays reachable.
    const hitW = flagImg ? flagW : Math.min(24, Math.max(12, headerLayout.nameX - 34));
    if (hitW <= 0) return false;
    const flagX = headerLayout.nameX - hitW - 10;
    return x >= flagX && x <= flagX + hitW && y >= flagY && y <= flagY + flagH;
}

/**
 * Opens the manual country-code override InputBox for the current artist's flag.
 * Single-click only (on_mouse_lbtn_up): the modal InputBox prevents a double-click
 * from ever reaching the panel, so there is no dblclk flag branch (23.1).
 */
function editFlagCountryCode() {
    const code = utils.InputBox(window.ID, "Enter 2-letter ISO country code (e.g., US, GB, JP):", "Manual Flag Override", artistCountryCodes[artist.toLowerCase()] || "", false);
    if (code !== null) {
        const cleanCode = code.trim().toUpperCase();
        if (cleanCode.length === 2 || cleanCode === "") {
            if (cleanCode === "") delete artistCountryCodes[artist.toLowerCase()];
            else artistCountryCodes[artist.toLowerCase()] = cleanCode;
            saveCountryCodes();
            updateFlag(followSelection ? fb.GetFocusItem() : fb.GetNowPlaying());
            window.Repaint();
        } else {
            fb.ShowPopupMessage("Please enter a valid 2-letter ISO code or leave blank to reset.", "Invalid Input");
        }
    }
}
//
// Checks if the mouse cursor is over the biography text area.
function isOverBiography(x, y) {
    const bioH = bioLines.length * rowH;
    return x >= padding && x <= ww - padding && y >= bioStartY && y <= bioStartY + bioH;
}

// Checks if the mouse cursor is over the artist image area.
function isOverArtistImage(x, y, rect) {
    if (!artistImg && !galleryTransitioningImg && !placeholderImg) return false;
    // Never treat a hit on the filmstrip band as a hit on the image: when the strip is docked at
    // the bottom (or overlaid / on a side) it overlaps the image's edge, and a double-click there
    // should navigate the gallery rather than open the picture viewer. Excluding the band makes hit
    // detection precise for every filmstrip position.
    if (filmstripRect.w > 0 && filmstripRect.h > 0 &&
        x >= filmstripRect.x && x <= filmstripRect.x + filmstripRect.w &&
        y >= filmstripRect.y && y <= filmstripRect.y + filmstripRect.h) {
        return false;
    }
    // rect lets a caller hit-testing several points against the same geometry
    // (on_mouse_move's before/after pointer check) compute the gallery rect
    // once per event instead of once per point.
    const g = rect || getGalleryImageRect();
    const imgY = -scrollY + g.y;
    return x >= g.x && x <= g.x + g.w && y >= imgY && y <= imgY + g.h;
}
//
// Returns the panel-space rect (scroll-aware) that the clickable artist-name text occupies, derived
// from the same gallery geometry used for drawing (getGalleryImageRect + actual image height). Using a
// single source of truth here keeps the hover highlight, the hand cursor and the double-click Last.fm
// link perfectly aligned, including when a Top/Bottom filmstrip offsets the name row.
function getArtistNameRect() {
    if (!artist) return { x: 0, y: 0, w: 0, h: 0 };
    const g = getGalleryImageRect();
    // A bottom-docked filmstrip reserves space below the image; the on_paint cursor
    // (and the flag drawn from it) is advanced by the band thickness, so the name
    // rect must include the same offset to stay adjacent to the flag.
    // Only reserve that thickness when the band is actually drawn (see the on_paint
    // guard at the filmstripRect assignment): with no gallery images the Bottom band
    // isn't painted, and getFilmstripThickness() still returns a non-zero value, so
    // adding it unconditionally would offset the name/flag/chevron below the on_paint
    // cursor — decoupling them from the visible layout.
    const bandDrawn = filmstripMode === FILMSTRIP_MODE_BOTTOM
        && enableGallery && !textMode && artistImagePaths.length > 0;
    const bottomStrip = bandDrawn && imageMode !== 5 ? getFilmstripThickness() : 0;
    const nameY = -scrollY + g.y + getActualImageHeight() + padding + bottomStrip;
    return { x: headerLayout.nameX, y: nameY, w: headerLayout.nameWidth + 5, h: 40 };
}

// Checks if the mouse cursor is over the artist name text area.
function isOverArtistName(x, y) {
    if (!artist) return false;
    const nr = getArtistNameRect();
    return nr.w > 0 && x >= nr.x && x <= nr.x + nr.w && y >= nr.y && y <= nr.y + nr.h;
}

// Calculates the character index in the biography text at a given mouse coordinate.
function getCharIndexAt(x, y) {
    if (!isOverBiography(x, y) || bioLines.length === 0) return -1;
    const lineIdx = Math.floor((y - bioStartY) / rowH);
    if (lineIdx < 0 || lineIdx >= bioLines.length) return -1;
    
    const lineText = bioLines[lineIdx].text;
    const g = getMeasureGr();
    // Use the line's resolved index into bioText, which formatBio() computed with indexOf() while
    // walking bioText. Re-summing the wrapped line lengths here (the previous behavior) lost every
    // character EstimateLineWrap() collapsed — the "\n\n" paragraph separator and the "\n" before each
    // ❖ source marker — so every line after the first paragraph was short by that many characters,
    // and Ctrl+C copied the wrong span from the Deezer/Last.fm sections.
    const offset = bioLines[lineIdx].index;

    // Binary search for the character boundary. Measuring every prefix in a loop was O(L^2) because
    // each CalcTextWidth re-measured a string that grows by one char, and this runs on every mouse-move.
    const font = getBodyFont();
    const limit = x - padding;
    let lo = 0;
    let hi = lineText.length;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (g.CalcTextWidth(lineText.substring(0, mid), font) < limit) lo = mid; else hi = mid - 1;
    }
    return offset + lo;
}

// Blacklists the image currently on screen, removes it from cache, and reloads the gallery.
function blacklistCurrentImage() {
    if (!artist || artistImagePaths.length === 0 || galleryIndex >= artistImagePaths.length) return;
    const targetPath = artistImagePaths[galleryIndex];
    if (isAlbumArtGalleryEntry(targetPath)) return; // virtual album-art entry has no cached file/id
    // Extract hash from filename (works for both new format "hash.jpg" and legacy "Artist_CRC_hash.jpg")
    const fileName = targetPath.substring(targetPath.lastIndexOf('\\') + 1);
    const targetImageId = fileName.replace('.jpg', '');

    if (!blacklist[artist]) blacklist[artist] = [];
    if (blacklist[artist].indexOf(targetImageId) === -1) {
        blacklist[artist].push(targetImageId);
        saveBlacklist();
        debugLog("Blacklisted image " + targetImageId + " for " + artist);
    }
    // Unconditional: undo must reverse the action just taken, even when the id was already listed
    // (a raw/lowercased key mismatch in an older blacklist file can produce that).
    pushBlacklistUndo(artist, targetImageId);

    // A download still in flight for this path lands *after* the removal below and resurrects the
    // file: invisible, because the gallery filters it, but still counted against the per-artist
    // budget. Cancel it and any queued equivalent, mirroring forceRefreshArtistData().
    if (activeImageDownloads[targetPath]) releaseTrackedImageDownload(targetPath);
    if (imageDownloadQueue.length > 0) {
        imageDownloadQueue = imageDownloadQueue.filter(q => q.path !== targetPath);
    }
    if (utils.FileExists(targetPath)) {
        utils.RemovePath(targetPath);
        debugLog("Removed blacklisted image from cache: " + targetPath);
    }
    removeRefreshBackupFileForImage(artist, targetImageId);
    invalidateImageCountSnapshot(artist); // an image was removed (or was about to be) from disk

    loadGallery();

    // If we have fewer images than the cap, scrape for a replacement.
    if (isAutoScraping) { // New: Don't trigger re-scrape during auto-scrape
        return;
    }

    if (realArtistImageCount() < getLastfmImageCap(artist)) {
        // triggerScraping() rather than updateArtist(): an image-only updateArtist() resets
        // galleryIndex to 0 (and clears artistImg, the paths and the scroll), which undoes the
        // "land on the next image" below. Every completed download reloads the gallery anyway.
        // User-initiated (blacklisting a picture), so the retry cooldown is bypassed.
        triggerScraping(artist, true, true);
    }

    if (artistImagePaths.length > 0) {
        galleryIndex %= artistImagePaths.length;
        displayGalleryEntry(galleryIndex, false);
    } else {
        artistImg = null;
        updateBlurredImage();
        updateTotalHeight();
        window.Repaint();
    }
}

/**
 * Undoes the most recent blacklist, restoring the image to the gallery when its source can be
 * reconstructed. There is no image manifest and the source URL is never persisted, so recovery is
 * per-kind: a 32-hex Last.fm id is a bare hash, a Deezer id is only reachable through the Deezer API,
 * and a custom/8-char-md5 id is gone for good.
 */
function undoLastBlacklist() {
    const entry = blacklistUndoStack.pop();
    if (!entry) return;
    const { artist: targetArtist, imageId } = entry;

    // Clear the entry before re-fetching: downloadArtistImage() re-checks the blacklist.
    const ids = blacklist[targetArtist];
    if (ids) {
        const at = ids.indexOf(imageId);
        if (at !== -1) ids.splice(at, 1);
        if (ids.length === 0) delete blacklist[targetArtist];
        saveBlacklist();
    }

    if (/^[a-f0-9]{32}$/i.test(imageId)) {
        // force=true: the artist is at its cap again, and the slot is the one just freed.
        downloadArtistImage('https://lastfm.freetls.fastly.net/i/u/_/' + imageId + '.jpg', targetArtist, true);
    } else if (imageId.indexOf('deezer_') === 0) {
        const deezerId = matchDeezerArtist(targetArtist);
        if (deezerId > 0) {
            // The deezer_info handler re-downloads picture_xl whenever the file is missing.
            queueHttpRequest(0, 'https://api.deezer.com/artist/' + deezerId, getDeezerHeaders(), "",
                { artist: targetArtist, type: 'deezer_info', deezerId: deezerId }, true);
        } else {
            fb.ShowPopupMessage("'" + imageId + "' is no longer blacklisted, but its Deezer image cannot be recovered automatically.\n\nReload this artist to fetch it again.",
                "Undo Blacklist");
        }
    } else if (imageId.indexOf('apple_') === 0) {
        // Apple: the exact portrait URL is persisted in this artist's Apple data file, so the image
        // can be re-downloaded without repeating the search + artist-page round trip.
        const appleData = loadAppleData(targetArtist);
        if (appleData && appleData.imageUrl) {
            downloadApplePortrait(appleData.imageUrl, targetArtist, imageId);
            if (targetArtist === artist && !utils.IsFile(getAppleImageFolderPath(targetArtist) + imageId + '.jpg')) {
                // The file is not on disk yet, so nothing to show until the download lands.
                debugLog("Apple: re-downloading blacklist-undone portrait for " + targetArtist + ".");
            }
        } else {
            // No persisted URL (the data file was purged): re-resolve from scratch. Clear the memo
            // so the search is actually re-issued instead of trusting a stale negative result.
            appleDataMemo.delete(targetArtist);
            queueHttpRequest(0, appleSearchUrl(targetArtist, 'us'), getAppleHeaders(), "",
                { artist: targetArtist, type: 'apple_search', cc: 'us' }, false);
        }
    } else if (imageId.indexOf('audiodb_') === 0) {
        if (audioDbImageEnabled) requestAudioDbBio(targetArtist, true);
        else fb.ShowPopupMessage("'" + imageId + "' is no longer blacklisted, but the TheAudioDB image source is switched off.\n\nSwitch it on to fetch the image again.", "Undo Blacklist");
    } else if (imageId.indexOf('fanart_') === 0) {
        if (fanartImageEnabled) requestFanartImages(targetArtist, true);
        else fb.ShowPopupMessage("'" + imageId + "' is no longer blacklisted, but the fanart.tv image source is switched off.\n\nSwitch it on to fetch the image again.", "Undo Blacklist");
    } else {
        fb.ShowPopupMessage("'" + imageId + "' is no longer blacklisted, but its file was deleted and cannot be re-downloaded.\n\nAdd it back with \"Set Custom Artist Image...\".",
            "Undo Blacklist");
    }

    if (targetArtist === artist) {
        loadGallery();
        window.Repaint();
    }
    debugLog("Undid blacklist of " + imageId + " for " + targetArtist);
}

// New: Function to delete the current image from the gallery
function deleteCurrentImage() {
    if (!artistImg || artistImagePaths.length === 0) return;
    const currentPath = artistImagePaths[galleryIndex];
    if (isAlbumArtGalleryEntry(currentPath)) return;
    if (utils.FileExists(currentPath)) {
        const deletedId = currentPath.substring(currentPath.lastIndexOf('\\') + 1).replace(/\.jpg$/i, '');
        utils.RemovePath(currentPath);
        removeRefreshBackupFileForImage(artist, deletedId);
        invalidateImageCountSnapshot(artist); // an image was removed from disk
        debugLog("Deleted image from disk: " + currentPath);
    }
    loadGallery();
    // imageRefresh only: previously this was a no-op because updateArtist()'s early-return guard
    // ignored the imageRefresh flag, so the panel never recovered from a deleted image.
    updateArtist(artist, false, null, true); // Re-load artist to refresh image display
}

// Pins the currently displayed gallery image as this artist's default image. Stored per artist in
// artist_default_images.json so it survives reloads; the image becomes the first one shown on load.
function setCurrentImageAsDefault() {
    if (!artist || !artistImg || artistImagePaths.length === 0) return;
    const currentPath = artistImagePaths[galleryIndex];
    if (isAlbumArtGalleryEntry(currentPath)) return;
    const fileName = currentPath.substring(currentPath.lastIndexOf('\\') + 1);
    const imageId = fileName.replace('.jpg', '');

    artistDefaultImages[artist.toLowerCase()] = imageId;
    saveDefaultImages();
    debugLog('Set default image ' + imageId + ' for ' + artist);

    // Rebuild the gallery so the chosen image is promoted to the first slot, then display it
    // immediately. The same ordering means it is the first image shown the next time this artist loads.
    loadGallery();
    galleryIndex = 0;
    if (artistImagePaths.length > 0) {
        if (isAlbumArtGalleryEntry(artistImagePaths[0])) {
            artistImg = null;
            updateBlurredImage();
            updateTotalHeight();
            window.Repaint();
        } else {
            displayGalleryEntry(0, false);
        }
    }
}

// Removes the per-artist default-image pin, restoring the normal priority ordering (Deezer first).
function clearArtistDefaultImage() {
    if (!artist) return;
    const key = artist.toLowerCase();
    if (artistDefaultImages[key]) {
        delete artistDefaultImages[key];
        saveDefaultImages();
        debugLog('Cleared default image for ' + artist);
    }
    loadGallery();
    galleryIndex = 0;
    if (artistImagePaths.length > 0) {
        if (isAlbumArtGalleryEntry(artistImagePaths[0])) {
            artistImg = null;
            updateBlurredImage();
            updateTotalHeight();
            window.Repaint();
        } else {
            displayGalleryEntry(0, false);
        }
    } else {
        artistImg = null;
        updateBlurredImage();
        updateTotalHeight();
        window.Repaint();
    }
}

// Handles double-click events on the panel.
function on_mouse_lbtn_dblclk(x, y) {
    // The gallery prev/next arrows are navigation-only: a double-click on them (they sit
    // inside the image hit area) must never fall through to the picture viewer.
    const dblNavBtn = getNavButtonAt(x, y);
    if (dblNavBtn === 0 || dblNavBtn === 1) return false;
    // Note (23.1): the country flag editor is intentionally single-click only
    // (on_mouse_lbtn_up). The modal InputBox swallows the second click of a
    // double-click, so no dblclk handling for the flag exists or is possible here.
    if (isOverArtistImage(x, y)) {
let path = (artistImagePaths.length > 0 && galleryIndex < artistImagePaths.length)
            ? artistImagePaths[galleryIndex]
            : CACHE_DIR + getArtistIdentity(artist).prefix + ".jpg";
            
        if (!isAlbumArtGalleryEntry(path) && utils.IsFile(path)) fb.ShowPictureViewer(path);
        return true;
    }
    // Note (24.5): double-clicking the artist name used to open the Last.fm artist page. That is
    // gone; a single click now searches the library (see on_mouse_lbtn_up), so there is nothing to
    // do here for the name — a double-click on it is a harmless no-op.
    return false; //
}

// Handles mouse left-button up events.
function on_mouse_lbtn_up(x, y) {
    if (isAutoScraping && isOverAutoScrapeStopButton(x, y)) {
        stopAutoScrape();
        return true;
    }

    if (enableAutoScroll) {
        enableAutoScroll = false;
        window.SetProperty('LastFM.EnableAutoScroll', false);
        window.Repaint();
    }

    // Cycle the Image Scaling mode on click (Fit -> Fill Center -> Fill Top -> Full Width -> Fit + Blurred Letterbox -> Full Panel -> Fit).
    // Ignore "blind" clicks while auto-hidden controls are still fading (barely visible).
    if (showScalingButton && (!autoHideControls || controlFadeAlpha >= 30) && isOverScalingButton(x, y)) {
        setImageMode((imageMode + 1) % 6);
        return true;
    }

    // Filmstrip thumbnail click (armed on lbtn_down to prevent drag/text-select).
    if (isOverFilmstrip) {
        const fsIdx = getFilmstripThumbAt(x, y);
        isOverFilmstrip = false;
        hoverFilmstripIdx = -1;
        if (fsIdx !== -1) {
            navigateGalleryTo(fsIdx);
            return true;
        }
        window.Repaint();
        return true;
    }

    // Handle Genre Tag Clicking for Autoplaylist
    const clickedTag = minimalistMode ? null : getTagAt(x, y);
    if (clickedTag) {
        plman.CreateAutoPlaylist(plman.PlaylistCount, "Genre: " + clickedTag, 'genre HAS "' + clickedTag + '"', "", 1);
        // New: Switch to the newly created autoplaylist
        plman.ActivePlaylist = plman.PlaylistCount - 1;
        // fb.ShowPopupMessage("Created autoplaylist for: " + clickedTag, "Last.fm Artist Display");
        return true; //
    }

    // Handle Flag Click for Custom Country Code
    if (isOverFlag(x, y)) {
        editFlagCountryCode();
        return true;
    } //

    // Single-click the artist name to search the media library for this artist (24.5). Replaces
    // the old double-click-to-Last.fm behavior and mirrors the artist click in
    // fluent-control-panel's on_mouse_lbtn_up. The name rect sits in the header row, above the
    // similar-artist and toast handlers below, so this cannot shadow them.
    if (artist && isOverArtistName(x, y)) {
        fb.ShowLibrarySearchUI(artist);
        return true;
    }

    // Single-click a Top Album (its cover or its title) to search the media library for that album
    // (25.6), matching the artist-name click above. The album NAME drives the query: the artwork is
    // almost always the artist image Last.fm returns per album, so searching on it would find the
    // wrong thing. The rectangles come from the same resolver the section was drawn from, so this
    // cannot shadow an unrelated handler in a neighboring section.
    const clickedAlbum = getTopAlbumItemAt(x, y);
    if (clickedAlbum) {
        const query = buildTopAlbumSearchQuery(clickedAlbum);
        // Still consumed even without a query: falling through would let a neighboring section
        // act on a click that visibly landed on an album cover.
        if (query) fb.ShowLibrarySearchUI(query);
        return true;
    }

    // Handle Similar Artist Clicks
    if (showSimilarArtists && similarArtists.length > 0) {
        if (x >= padding && x <= ww - padding && y >= similarArtistsStartY && y <= similarArtistsStartY + (similarArtists.length * rowH)) {
            const idx = Math.floor((y - similarArtistsStartY) / rowH);
            if (idx >= 0 && idx < similarArtists.length) {
                prefetchArtistCache(similarArtists[idx].name);
                updateArtist(similarArtists[idx].name, false);
                fetchPlaceholder(followSelection ? fb.GetFocusItem() : fb.GetNowPlaying(), 0);
                targetScrollY = scrollY = 0;
                window.Repaint();
                return true;
            }
        } //
    }

    if (hoverNavBtn !== -1 && !isDragging) {
        if (hoverNavBtn === 3) { showMultiArtistMenu(x, y); return true; } // Multi-artist dropdown
        
        navigateGallery(hoverNavBtn === 0 ? -1 : 1);
        return true;
    }

    if (showTopTracks && hoverTrackIdx !== -1 && hoverBtnType !== -1) {
        const t = topTracks[hoverTrackIdx];
        if (t.handle) {
            const playIdx = plman.FindOrCreatePlaylist('Last.fm Playback', false);
            const count = plman.PlaylistItemCount(playIdx);

            if (hoverBtnType === 1) { // Play
                plman.InsertPlaylistItems(playIdx, count, new FbMetadbHandleList(t.handle));
                plman.ActivePlaylist = playIdx;
                plman.ExecutePlaylistDefaultAction(playIdx, count);
            } else if (hoverBtnType === 2) { // Add to Last.fm Playback
                plman.InsertPlaylistItems(playIdx, count, new FbMetadbHandleList(t.handle));
                plman.AddItemToPlaybackQueue(t.handle);
            }
        }
        if (hoverBtnType === 4) { // YouTube Search //
            utils.Run("https://www.youtube.com/results?search_query=" + encodeURIComponent(artist + " " + t.name), "", "", "", ShowWindow.Normal);
        }
        return true;
    }

    if (isSelectingText) {
        isSelectingText = false;
        window.Repaint();
    }
    if (enableAutoScroll) autoScrollStartTime = Date.now() + (autoScrollDelay * 1000);
    if (isDragging) { //
        isDragging = false;
        window.SetCursor(IDC_ARROW);
        // The smoothScrollTimer will continue to apply the last scrollVelocity and then friction will slow it down.
        startSmoothScrollTimer(); // Ensure timer is still running to apply momentum
    }
}

function startAutoScrollTask() {
    autoScrollStartTime = Date.now() + (autoScrollDelay * 1000);
    if (enableAutoScroll && !smoothScrollTimer) startSmoothScrollTimer();
    window.Repaint();
}

// New: Function to start the cross-fade animation //
function startGalleryFade() {
    if (galleryFadeTimer) window.ClearInterval(galleryFadeTimer);
    galleryFadeOpacity = 0.0;
    galleryFadeTimer = window.SetInterval(() => { // Corrected: This was already handled
        galleryFadeOpacity += 0.1; // Adjust step for desired speed
        if (galleryFadeOpacity >= 1.0) {
            galleryFadeOpacity = 1.0;
            window.ClearInterval(galleryFadeTimer);
            galleryFadeTimer = null;
            galleryTransitioningImg = null;
        }
        window.Repaint();
    }, 16); // ~60 FPS //
}

// New: Displays popup menu to select which artist to scrape from multi-tag
function showMultiArtistMenu(x, y) {
    const m = window.CreatePopupMenu();
    multiArtists.forEach((a, i) => m.AppendMenuItem(a === artist ? MF_CHECKED : MF_STRING, i + 1, a));
    const ret = m.TrackPopupMenu(x, y);
    if (ret > 0) {
        prefetchArtistCache(multiArtists[ret - 1]);
        const handle = followSelection ? fb.GetFocusItem() : fb.GetNowPlaying();
        updateArtist(multiArtists[ret - 1], false, handle);
        fetchPlaceholder(handle, 0);
    }
}
//
// Handles mouse left-button down events.
function on_mouse_lbtn_down(x, y) {
    if (isAutoScraping && isOverAutoScrapeStopButton(x, y)) return;

    // Prioritize filmstrip thumbnails so clicking them never starts a drag or text selection.
    const fsIdx = getFilmstripThumbAt(x, y);
    if (fsIdx !== -1) {
        isOverFilmstrip = true;
        hoverFilmstripIdx = fsIdx;
        return;
    }

    const navBtn = getNavButtonAt(x, y);
    if (navBtn !== -1) {
        hoverNavBtn = navBtn;
        return; // Prioritize buttons and prevent dragging
    }

    if (isOverBiography(x, y) && !minimalistMode) {
        isSelectingText = true;
        selectionStart = getCharIndexAt(x, y);
        selectionEnd = selectionStart;
        window.Repaint();
    } else {
        isDragging = true; dragLastY = y; dragStartMouseY = y; dragStartScrollY = scrollY;
    }
}

// Requests album art for the placeholder using the Promise API and drops stale results.
function requestPlaceholderAlbumArt(metadb) {
    if (!metadb || typeof metadb.Path !== 'string') return;
    const requestId = ++placeholderArtRequestId;
    try {
        utils.GetAlbumArtAsyncV2(window.ID, metadb, AlbumArtId.front).then(function (res) {
            if (requestId !== placeholderArtRequestId) return;
            applyPlaceholderArt(res ? res.image : null);
        }).catch(function (e) {
            if (requestId !== placeholderArtRequestId) return;
            debugLog("Placeholder album art failed: " + (e && e.message ? e.message : e));
        });
    } catch (e) {
        debugLog("Placeholder album art request suppressed: Dead handle object.");
    }
}

// Fetches a placeholder album art image for the given metadb handle.
function fetchPlaceholder(metadb, delay = 0) {
    if (textMode || !metadb || (!usePlaceholderArt && !useAlbumArtBlurSource)) return;
    stopPlaceholderTimer();
    const scheduledRequestId = placeholderArtRequestId;

    if (delay > 0) {
        placeholderTimer = window.SetTimeout(() => {
            placeholderTimer = null;
            if (scheduledRequestId !== placeholderArtRequestId) return;
            requestPlaceholderAlbumArt(metadb);
        }, delay);
    } else {
        requestPlaceholderAlbumArt(metadb);
    }
}

function writeCountryToTags() {
    const ap = plman.ActivePlaylist;
    if (ap === -1) return;
    const handles = plman.GetPlaylistSelectedItems(ap);
    if (handles.Count === 0) return;

    // primary-artist key (see writeTagsToTrack). updateFlag() stores country codes under the
    // primary artist, so a joined "%artist%" value never matched them on multi-artist tracks.
    const tf_artist = fb.TitleFormat("$meta(artist,0)");
    // Subset handle list + matching JSON array: an empty {} update object is never emitted (25.4).
    const toWrite = new FbMetadbHandleList();
    const updateData = [];
    let updatedCount = 0;

    for (let i = 0; i < handles.Count; i++) {
        const trackArtist = tf_artist.EvalWithMetadb(handles[i]);
        if (!trackArtist) continue;
        
        const code = artistCountryCodes[trackArtist.toLowerCase()];
        if (!code) continue;
        toWrite.Add(handles[i]);
        updateData.push({ "COUNTRY": code });
        updatedCount++;
    }

    if (updatedCount > 0) {
        try {
            toWrite.UpdateFileInfoFromJSON(JSON.stringify(updateData));
        } catch (e) {
            fb.ShowPopupMessage("Could not write the country codes:\n\n" + e, "Last.fm Tagger");
            return;
        }
        debugLog("Wrote country codes for " + updatedCount + " tracks based on local database.");
    } else {
        fb.ShowPopupMessage("No cached country codes found for the artists of the selected tracks.", "Last.fm Tagger");
    }
}

let lastBlurredSource = null;
let lastBlurredRadius = -1;
function updateBlurredImage() {
    // If the panel-wide blurred background is disabled or panel dimensions are invalid, clear the
    // blurred image. Mode 4 (Fit + Blurred Letterbox) no longer keeps a blurred halo of its own
    // (28.7): the letterboxed image simply blends into the panel background.
    if (!enableBlurredBackground || ww <= 0 || wh <= 0) {
        lastBlurredSource = null;
        blurredArtistImg = null;
        return;
    }

    // Source selection. By default prefer the artist gallery image, then the transitioning image,
    // then the album-art placeholder. When "Use Album Art as Blur Source" is enabled, prefer the
    // album-art placeholder (placeholderImg) first, falling back to the gallery images so a blur
    // is still produced if album art has not loaded yet.
    let src;
    if (useAlbumArtBlurSource) {
        src = (placeholderImg && placeholderImg.Width > 0) ? placeholderImg
             : (artistImg && artistImg.Width > 0) ? artistImg
             : (galleryTransitioningImg && galleryTransitioningImg.Width > 0) ? galleryTransitioningImg
             : null;
    } else {
        src = (artistImg && artistImg.Width > 0) ? artistImg
             : (galleryTransitioningImg && galleryTransitioningImg.Width > 0) ? galleryTransitioningImg
             : (placeholderImg && placeholderImg.Width > 0) ? placeholderImg
             : null;
    }

    // Rebuild when the source or radius changed, or when the blur bitmap is missing (it may have
    // been cleared by an artist switch while the source object stayed the same).
    if (src === lastBlurredSource && blurredBackgroundRadius === lastBlurredRadius && (!src || blurredArtistImg !== null)) return;
    lastBlurredSource = src;
    lastBlurredRadius = blurredBackgroundRadius;

    if (src) {
        try {
            // Performance Optimization: Resize to a much smaller proxy image for blurring to save CPU/Memory
            const proxyW = 120;
            const proxyH = Math.round(src.Height * (proxyW / src.Width));
            let proxy = src.Resize(proxyW, proxyH, 1); // Linear resize is faster and sufficient for blur sources
            if (proxy) {
                proxy.StackBlur(blurredBackgroundRadius);
                blurredArtistImg = proxy;
            } //
        } catch (e) {
            debugLog("Error creating blurred background: " + e);
            blurredArtistImg = null;
        }
    } else { //
        blurredArtistImg = null;
    }
    // Deliberately does NOT call window.Repaint(): on_size() invokes this function synchronously, and
    // repainting from on_size is a documented no-no. Every caller that changes the blur source is
    // responsible for repainting itself.
}

// Callback function for panel resizing.
function on_size(w, h) {
    // on_size can be called internally with no arguments, and window.Width/Height are unreliable
    // during startup — so a bare assignment would leave ww/wh undefined and turn every later geometry
    // computation into NaN for the rest of the session.
    ww = (typeof w === 'number') ? w : window.Width;
    wh = (typeof h === 'number') ? h : window.Height;
    formatBio(); // Recalculate word wrap for the biography
    updateHeaderLayout();
    if (imageMode === 5) updateTotalHeight(); // Full Panel height follows the viewport
    updateBlurredImage(); // New: Re-create blurred image on resize //
}

function isPointInAutoScrapeStopButton(x, y) {
    const rect = autoScrapeStopButtonRect;
    return rect.w > 0 && x >= rect.x && x < rect.x + rect.w
        && y >= rect.y && y < rect.y + rect.h;
}

function isOverAutoScrapeStopButton(x, y) {
    return isAutoScraping && isPointInAutoScrapeStopButton(x, y);
}

function drawAutoScrapeProgress(gr) {
    if (!isAutoScraping || autoScrapeTotal <= 0) return;

    const controlY = wh - AUTO_SCRAPE_BAR_HEIGHT - AUTO_SCRAPE_CONTROL_MARGIN;
    const availableWidth = Math.max(0, ww - AUTO_SCRAPE_CONTROL_MARGIN * 2);
    const minimumProgressWidth = Math.min(24, Math.max(0, availableWidth - AUTO_SCRAPE_STOP_BUTTON_GAP - 28));
    const stopButtonWidth = Math.max(0, Math.min(
        AUTO_SCRAPE_STOP_BUTTON_WIDTH,
        availableWidth * 0.3,
        availableWidth - AUTO_SCRAPE_STOP_BUTTON_GAP - minimumProgressWidth
    ));
    const progressBarWidth = Math.max(0, availableWidth - stopButtonWidth - AUTO_SCRAPE_STOP_BUTTON_GAP);
    const controlsWidth = stopButtonWidth + AUTO_SCRAPE_STOP_BUTTON_GAP + progressBarWidth;
    const controlsX = Math.max(AUTO_SCRAPE_CONTROL_MARGIN, (ww - controlsWidth) / 2);
    const progressBarX = controlsX;
    const stopButtonX = progressBarX + progressBarWidth + AUTO_SCRAPE_STOP_BUTTON_GAP;

    autoScrapeStopButtonRect.x = stopButtonX;
    autoScrapeStopButtonRect.y = controlY;
    autoScrapeStopButtonRect.w = stopButtonWidth;
    autoScrapeStopButtonRect.h = AUTO_SCRAPE_BAR_HEIGHT;

    const progress = Math.max(0, Math.min(1, autoScrapeCurrent / autoScrapeTotal));
    gr.FillSolidRect(progressBarX, controlY, progressBarWidth, AUTO_SCRAPE_BAR_HEIGHT, theme.line);
    gr.FillSolidRect(progressBarX, controlY, progressBarWidth * progress, AUTO_SCRAPE_BAR_HEIGHT, theme.accent);

    const buttonColor = isAutoScrapeStopButtonHovered ? theme.accent : theme.line;
    const textColor = isAutoScrapeStopButtonHovered ? theme.bg : theme.text;
    gr.FillRoundRect(stopButtonX, controlY, stopButtonWidth, AUTO_SCRAPE_BAR_HEIGHT, 3, 3, buttonColor);
    gr.GdiDrawText('Stop', getBodyFont(), textColor, stopButtonX, controlY,
        stopButtonWidth, AUTO_SCRAPE_BAR_HEIGHT, DT_CENTER | DT_VCENTER | DT_NOPREFIX | DT_SINGLELINE);

    const progressLabel = `Scraping: ${autoScrapeCurrent}/${autoScrapeTotal}`;
    gr.GdiDrawText(progressLabel, getBodyFont(), theme.text, progressBarX,
        Math.max(0, controlY - 20), Math.max(stopButtonWidth, progressBarWidth), 20, DT_CENTER | DT_VCENTER | DT_NOPREFIX);
}

/**
 * Applies a deferred artist update once the panel is visible again. Shared by on_paint()
 * and on_visibility_changed() so a reveal does not have to wait for the next paint.
 */
function flushPendingUpdate() {
    if (pendingUpdate && window.IsVisible) {
        const u = pendingUpdate;
        pendingUpdate = null;
        updateArtist(u.artist, false, u.handle);
        fetchPlaceholder(u.handle, 0);
    }
}

function on_paint(gr) {
    // Resolve the memoized Top Tracks / Top Albums layout exactly once per painted frame. The epoch
    // is bumped by updateTotalHeight() for every state change; bumping it again here guarantees the
    // frame sees the current state even if a mutation reached the cache without calling through,
    // and keeps the whole frame on one consistent geometry.
    invalidateTopLayout();
    flushPendingUpdate();
//
    // 1. Background Layer
    gr.FillSolidRect(0, 0, ww, wh, theme.bg);

    if (isAutoScraping) {
        drawAutoScrapeProgress(gr);
        return;
    }

    if (!artist) {
        const msg = followSelection ? "Select a track to view artist data." : "Play a track to view artist data.";
        gr.GdiDrawText(msg, getLabelFont(), theme.textDim, 0, (wh - _scale(53)) / 2, ww, wh, 1 | 4 | 0x00000800);
        return;
    }

    // let y = -scrollY + imageTopPadding; //
    const canShowBlur = enableBlurredBackground && blurredArtistImg;
    const shouldDrawBlur = textMode ? (canShowBlur && blurInTextMode) : canShowBlur;
    if (shouldDrawBlur) gr.DrawImage(blurredArtistImg, 0, 0, ww, wh, 0, 0, blurredArtistImg.Width, blurredArtistImg.Height, 0, blurredBackgroundOpacity);

    const gImg = getGalleryImageRect();
    const filmThickness = getFilmstripThickness();
    const imgTop = -scrollY + gImg.y;
    let y = imgTop;

    let actualImageHeight = 0; // Initialize actualImageHeight here
    if (!textMode) { // Only draw images if not in text mode
        
        if (enableBackgroundOverlay) { //
            gr.FillSolidRect(0, 0, ww, wh, setAlpha(theme.bg, backgroundOverlayOpacity));
        }

        const hasImg = artistImg || galleryTransitioningImg || placeholderImg || fixedImageHeight;
        if (!hasImg) y += padding;
        actualImageHeight = getActualImageHeight();

        const alphaIn = Math.round(galleryFadeOpacity * 255);
        const alphaOut = Math.round((1.0 - galleryFadeOpacity) * 255);

        if (galleryTransitioningImg) {
            drawGalleryImage(gr, galleryTransitioningImg, gImg.x, y, gImg.w, actualImageHeight, alphaOut);
        }

        if (artistImg) {
            const finalAlpha = galleryTransitioningImg ? alphaIn : 255;
            drawGalleryImage(gr, artistImg, gImg.x, y, gImg.w, actualImageHeight, finalAlpha);
        } else if (placeholderImg) {
            const finalAlpha = galleryTransitioningImg ? alphaIn : 255;
            drawGalleryImage(gr, placeholderImg, gImg.x, y, gImg.w, actualImageHeight, finalAlpha);
        }

        y += actualImageHeight;
    }

    y += padding; 

    // Calculate image start Y relative to panel top, considering scroll
    const imageStartY = imgTop;
    const imageEndY = imageStartY + actualImageHeight; //

    // Filmstrip / thumbnail preview band (always visible; scrolls with the gallery block).
    filmstripRect = (filmstripMode !== FILMSTRIP_MODE_OFF && enableGallery && !textMode && artistImagePaths.length > 0)
        ? getFilmstripBandRect(gImg.x, imgTop, gImg.w, actualImageHeight)
        : { x: 0, y: 0, w: 0, h: 0 };
    if (filmstripRect.w > 0 && filmstripRect.h > 0) {
        clampFilmstripScroll();
        drawFilmstrip(gr);
        // Reserve vertical space for a bottom-docked band so metadata doesn't overlap it.
        if (filmstripMode === FILMSTRIP_MODE_BOTTOM && imageMode !== 5) y += filmThickness;
    }

    // Online image source indicator: corner text badge naming where the current gallery image came
    // from (Apple Music / Deezer / Last.fm).
    // Only shown when the gallery mixes online sources, otherwise the source is obvious.
    // Auto-hidden: only painted while controlFadeAlpha > 0 (revealed on hover, fades when idle).
    const currentSourceLabel = ONLINE_SOURCE_LABELS[artistImageSources[galleryIndex]];
    if (artistImg && showImageSourceBadge && currentSourceLabel && hasMixedOnlineSources() && (autoHideControls ? controlFadeAlpha > 0 : true)) {
        const badgeText = currentSourceLabel;
        const bFont = getBodyFont();
        const badgeW = gr.CalcTextWidth(badgeText, bFont) + _scale(9);
        const badgeH = bFont.Height + _scale(5);
        const badgeX = gImg.x + padding;
        const badgeY = imageEndY - badgeH - _scale(8); // Bottom-left of the image area
        // gr.FillSolidRect(badgeX, badgeY, badgeW, badgeH, RGBA(0, 0, 0, fadeAlpha(150)));
        // gr.DrawRect(badgeX, badgeY, badgeW, badgeH, 1, RGBA(255, 255, 255, fadeAlpha(80)));
        
        gr.FillSolidRect(badgeX, badgeY, badgeW, badgeH, setAlpha(theme.bg, fadeAlpha(150)));
        gr.DrawRect(badgeX, badgeY, badgeW, badgeH, 1, setAlpha(theme.textDim, fadeAlpha(150)));
        gr.GdiDrawText(badgeText, bFont, controlColor(theme.text, 255), badgeX + _scale(5), badgeY + _scale(3), badgeW - _scale(9), badgeH - _scale(5), 0);
    }

    if (enableGallery && (artistImg || placeholderImg) && artistImagePaths.length > 1 && isOverArtistImage(m_x, m_y) && (autoHideControls ? controlFadeAlpha > 0 : true)) {
        // Gallery navigation buttons
        const btnW = 36, btnH = 36;
        const btnY = imageStartY + (actualImageHeight / 2) - (btnH / 2);
        drawNavBtn(gr, gImg.x + 10, btnY, btnW, btnH, "\u25C0", hoverNavBtn === 0, controlFadeAlpha); // Left arrow
        drawNavBtn(gr, gImg.x + gImg.w - 10 - btnW, btnY, btnW, btnH, "\u25B6", hoverNavBtn === 1, controlFadeAlpha); // Right arrow

        // Image counter
        const counterText = `${galleryIndex + 1}/${artistImagePaths.length}`;
        const counterW = gr.CalcTextWidth(counterText, getBodyFont()) + _scale(8);
        const counterH = getBodyFont().Height + _scale(3);
        const counterX = gImg.x + gImg.w - padding - counterW;
        const counterY = imageEndY - counterH - _scale(8); // Bottom right of image
        gr.FillSolidRect(counterX, counterY, counterW, counterH, setAlpha(theme.bg, fadeAlpha(72)));
        gr.DrawRect(counterX, counterY, counterW, counterH, 1, setAlpha(theme.textDim, fadeAlpha(72)));
        gr.GdiDrawText(counterText, getBodyFont(), controlColor(theme.text, 255), counterX + _scale(4), counterY + _scale(2), counterW - _scale(8), counterH - _scale(3), 0);
    }
    y = drawMetadata(gr, y);

    if (!minimalistMode) {
    const topLayout = getTopSectionsLayout();
    if (swapTracksAndBio) {
        y = drawBio(gr, y);
        y = drawTopSections(gr, y, topLayout);
    } else {
        y = drawTopSections(gr, y, topLayout);
        y = drawBio(gr, y);
    }
    drawSimilar(gr, y); //
    }
    drawLoadingSpinner(gr);
    drawScrollProgress(gr);

    // Image Scaling toggle button (placement configurable via Gallery menu).
    // Auto-hidden: only painted while controlFadeAlpha > 0 (revealed on hover, fades when idle).
    if (showScalingButton && (autoHideControls ? controlFadeAlpha > 0 : true)) {
        const sbSize = _scale(27), m = padding;
        let bx, by;
        switch (scalingBtnPos) {
            case 0: bx = m; by = m; break;
            case 1: bx = ww - m - sbSize; by = m; break;
            case 2: bx = m; by = wh - m - sbSize - _scale(3); break;
            default: bx = ww - m - sbSize; by = wh - m - sbSize - _scale(3); break; // Bottom-right
        }
        scalingBtnRect = { x: bx, y: by, w: sbSize, h: sbSize };
        drawScalingBtn(gr, bx, by, sbSize, sbSize, hoverScalingBtn, controlFadeAlpha);
    } else {
        scalingBtnRect = { x: 0, y: 0, w: 0, h: 0 };
    }

    // Transient toast: the active Image Scaling mode, or a short status notice (e.g. Last.fm page
    // scraping paused by the block breaker). The text is used verbatim as the label.
    if (scalingToastText) {
        const toastMs = scalingToastDuration;
        const elapsed = Date.now() - scalingToastStart;
        if (elapsed <= toastMs) {
            const alpha = Math.min(1, elapsed / 150) * Math.min(1, (toastMs - elapsed) / 300);
            const a = Math.round(alpha * 220);
            const label = scalingToastText;
            const font = getLabelFont();
            const tw = gr.CalcTextWidth(label, font) + _scale(12);
            const th = font.Height + _scale(8);
            let tx = scalingBtnRect.w > 0 ? (scalingBtnRect.x + scalingBtnRect.w / 2 - tw / 2) : (ww / 2 - tw / 2);
            tx = Math.max(_scale(4), Math.min(ww - tw - _scale(4), tx));
            let ty = scalingBtnRect.w > 0 ? (scalingBtnRect.y - th - _scale(6)) : (wh - th - _scale(11));
            if (ty < _scale(4)) ty = scalingBtnRect.w > 0 ? (scalingBtnRect.y + scalingBtnRect.h + _scale(6)) : (wh - th - _scale(11));
            // Pill radius: keep the diameter strictly inside the box to avoid "Arc argument has invalid value".
            const arc = Math.max(1, Math.min(Math.floor((tw - 2) / 2), Math.floor((th - 2) / 2)));
            gr.FillRoundRect(tx, ty, tw, th, arc, arc, RGBA(0, 0, 0, a));
            gr.DrawRoundRect(tx, ty, tw, th, arc, arc, 1, RGBA(255, 255, 255, Math.round(a * 0.4))); // subtle border
            gr.GdiDrawText(label, font, RGBA(255, 255, 255, a), tx, ty, tw, th, 1 | 4 | 0x00000800 | 0x00000020);
        }
    }
}

function drawScrollProgress(gr) {
    if (!showScrollProgress || totalContentH <= wh || artist === "") return;
    const barH = 3;
    const maxScroll = totalContentH - wh;
    const progress = Math.min(1, scrollY / maxScroll);
    if (progress <= 0) return;
    
    const barColor = colorScrollProgress !== -1 ? colorScrollProgress : RGB(72, 72, 72);
    const finalColor = minimalistMode ? ((150 << 24) | (barColor & 0x00FFFFFF)) : barColor;
    gr.FillSolidRect(0, wh - barH, ww * progress, barH, finalColor);
}

// --- Top Tracks layout helpers ------------------------------------------------
// Monotonic counter bumped whenever anything the Top Tracks / Top Albums layout depends on
// changes. getTopSectionsLayout() and getTopTrackSections() are read several times per painted
// frame AND once more per mouse-move (getTopTrackRowAt), and each read used to rebuild the
// displayed-track/album slices and re-run the height math. Memoizing them against this epoch keeps
// one resolution per frame. updateTotalHeight() bumps the epoch itself, which is the single funnel
// every mutation of ww/wh/topTracks/topAlbums/padding/rowH goes through, so the cache cannot go
// stale relative to the scroll range.
let layoutEpoch = 0;

/** Invalidates the memoized Top Tracks / Top Albums layout. */
function invalidateTopLayout() {
    layoutEpoch++;
}

// Number of top tracks/albums actually displayed (user-configurable display limits, 23.0).
// Memoized because each call used to allocate a fresh slice(), and these are read from the height
// resolver, the draw path and the hit-test within a single frame.
let displayedTracksEpoch = -1;
let displayedTracksCache = [];
let displayedAlbumsEpoch = -1;
let displayedAlbumsCache = [];

function getDisplayedTopTracks() {
    if (displayedTracksEpoch === layoutEpoch) return displayedTracksCache;
    displayedTracksEpoch = layoutEpoch;
    displayedTracksCache = topTracks.slice(0, Math.max(1, topTracksLimit));
    return displayedTracksCache;
}

function getDisplayedTopAlbums() {
    if (displayedAlbumsEpoch === layoutEpoch) return displayedAlbumsCache;
    displayedAlbumsEpoch = layoutEpoch;
    displayedAlbumsCache = topAlbums.slice(0, Math.max(1, Math.min(topAlbumsLimit, 5)));
    return displayedAlbumsCache;
}

// --- Top Tracks / Top Albums shared layout (24.4) --------------------------------
// Single source of truth for the section geometry. The draw path, the height math in
// updateTotalHeight() and the hit-test in getTopTrackRowAt() all read from here so they
// cannot drift apart — this file has a long history of "scroll range stays correct" fixes.
const TOP_SECTIONS_GAP = 20;
// Share of the content width given to the albums column in the side-by-side layouts.
const TOP_ALBUMS_COLUMN_RATIO = 0.4;
// Below this content width the side-by-side layouts would squeeze track titles past
// readability, so they fall back to the stacked (Below) layout.
const SIDE_BY_SIDE_MIN_CONTENT_W = 520;

function getTopSectionsGap() { return TOP_SECTIONS_GAP; }
function topAlbumsSideActive() {
    return topAlbumsPosition !== 0 && showTopAlbums && topAlbums.length > 0
        && (ww - padding * 2) >= SIDE_BY_SIDE_MIN_CONTENT_W;
}

// Height of the whole Top Tracks section, mirroring drawTopTracks' y-advance exactly.
function getTopTracksSectionHeight() {
    if (!showTopTracks) return 0;
    const cache = artistDataCache[getArtistIdentity(artist).cacheKey];
    const hasPW = !!(cache && cache.scraped && cache.scraped.popularWeek);
    const hasLR = !!(cache && cache.scraped && cache.scraped.latestRelease);
    const headerStep = compactMode ? 30 : 35;
    let h;
    if (topTracks.length) {
        const secs = getTopTrackSections();
        if (topTracksLayout === 2 && secs.lfm.length && secs.dz.length) {
            h = headerStep + 20 + Math.max(secs.lfm.length, secs.dz.length) * rowH;
        } else if (topTracksLayout === 1 && secs.lfm.length && secs.dz.length) {
            h = headerStep + 20 + secs.lfm.length * rowH + 12 + 20 + secs.dz.length * rowH + 12;
        } else {
            h = headerStep + getDisplayedTopTracks().length * rowH;
        }
        h += 10;
    } else {
        // Empty state: header + one placeholder hint line (+ its trailing padding).
        h = headerStep + rowH + padding + 10;
    }
    if (hasLR) h += 25;
    if (hasPW) h += 25;
    return h + padding;
}

// Album grid for the side-by-side layouts (24.5). One album per row wasted a narrow column, so
// the grid packs 2-3 per row, sized from the column width.
const TOP_ALBUM_GRID_GAP = 10;
const TOP_ALBUM_GRID_MAX_COLS = 3;

// Column count for the side-by-side album grid: as many columns as fit at a readable art size,
// capped at 3. A 3-album set sits on one row in a normal side column and degrades to fewer
// columns (down to 1) as the panel narrows.
function getTopAlbumGridCols(availW, count) {
    const target = compactMode ? 80 : 110;
    const fit = Math.floor((availW + TOP_ALBUM_GRID_GAP) / (target + TOP_ALBUM_GRID_GAP));
    return Math.max(1, Math.min(count, fit, TOP_ALBUM_GRID_MAX_COLS));
}
function getTopAlbumGridArtSize(availW, cols) {
    return Math.max(40, Math.min(compactMode ? 80 : 120,
        Math.floor((availW - TOP_ALBUM_GRID_GAP * (cols - 1)) / cols)));
}

// Height of the whole Top Albums section for the given available width.
// `side` selects the side-by-side layouts: no divider, and a grid of covers.
function getTopAlbumsSectionHeight(availW, side) {
    if (!showTopAlbums || !topAlbums.length) return 0;
    const count = getDisplayedTopAlbums().length;
    // Must match drawTopAlbums' y-advance. In side mode the divider line and its gap are omitted
    // entirely (24.5), so the section starts straight at the header.
    let h = (side ? 0 : (compactMode ? 10 : 15)) + (compactMode ? 30 : 35); // divider gap + header
    if (topAlbumNamesRight) {
        // The row advance is artSize + 10 with artSize = min(configured, colW) in drawTopAlbums;
        // budget the clamped value so a narrow panel does not over-count the scroll range.
        const rowArt = Math.min(compactMode ? 60 : 100, availW);
        h += count * (rowArt + 10);
    } else if (side) {
        const cols = getTopAlbumGridCols(availW, count);
        h += Math.ceil(count / cols) * (getTopAlbumGridArtSize(availW, cols) + 4 + rowH * 2);
    } else {
        h += getTopAlbumArtSize(availW) + 4 + rowH * 2;
    }
    return h + padding;
}

/**
 * Resolves the column rectangles and heights for the Top Tracks and Top Albums sections.
 * In the stacked layout both columns span the full content width and the heights sum;
 * side by side they split the width and the block is as tall as the taller column.
 * @returns {{below: boolean, tracks: {x: number, w: number}, albums: {x: number, w: number},
 *            gap: number, tracksH: number, albumsH: number, totalH: number}}
 */
let topLayoutEpoch = -1;
let topLayoutCache = null;

function getTopSectionsLayout() {
    if (topLayoutEpoch === layoutEpoch && topLayoutCache) return topLayoutCache;
    topLayoutEpoch = layoutEpoch;
    topLayoutCache = resolveTopSectionsLayout();
    return topLayoutCache;
}

// Uncached geometry resolver; getTopSectionsLayout() memoizes this against layoutEpoch.
function resolveTopSectionsLayout() {
    const contentW = ww - padding * 2;
    const gap = getTopSectionsGap();
    if (!topAlbumsSideActive()) {
        const tracksH = getTopTracksSectionHeight();
        const albumsH = getTopAlbumsSectionHeight(contentW, false);
        return {
            below: true, gap,
            tracks: { x: padding, w: contentW },
            albums: { x: padding, w: contentW },
            tracksH, albumsH, totalH: tracksH + albumsH
        };
    }
    const albumsW = Math.floor(contentW * TOP_ALBUMS_COLUMN_RATIO);
    const tracksW = contentW - albumsW - gap;
    const albumsLeft = (topAlbumsPosition === 1);
    const tracksH = getTopTracksSectionHeight();
    const albumsH = getTopAlbumsSectionHeight(albumsW, true);
    return {
        below: false, gap,
        tracks: { x: albumsLeft ? padding + albumsW + gap : padding, w: tracksW },
        albums: { x: albumsLeft ? padding : padding + tracksW + gap, w: albumsW },
        tracksH, albumsH, totalH: Math.max(tracksH, albumsH)
    };
}

// Draws both sections and returns the new cursor y. Side-by-side starts both at the same y
// and advances by the taller column; stacked draws one after the other.
function drawTopSections(gr, y, layout) {
    if (!layout.below) {
        drawTopTracks(gr, y, layout.tracks);
        drawTopAlbums(gr, y, layout.albums, true);
        return y + layout.totalH;
    }
    y = drawTopTracks(gr, y, layout.tracks);
    return drawTopAlbums(gr, y, layout.albums, false);
}

let trackSectionsEpoch = -1;
let trackSectionsCache = null;

// Splits the merged topTracks list into Last.fm and Deezer entries, keeping the
// original (global) index with each entry so hover/click logic keeps working.
// Only the displayed entries (Top Tracks Limit) are included.
function getTopTrackSections() {
    if (trackSectionsEpoch === layoutEpoch && trackSectionsCache) return trackSectionsCache;
    const lfm = [], dz = [];
    getDisplayedTopTracks().forEach((t, i) => {
        if (t.source === 'deezer') dz.push({ t: t, gi: i });
        else lfm.push({ t: t, gi: i });
    });
    trackSectionsEpoch = layoutEpoch;
    trackSectionsCache = { lfm: lfm, dz: dz };
    return trackSectionsCache;
}

// Column geometry for the Horizontal Split layout. `availW` is the width available to the
// tracks section, which is narrower than the panel when Top Albums sits beside it (24.4).
function getTopTrackColumnGap() { return 20; }
function getTopTrackColumnWidth(availW) {
    return Math.floor((availW - getTopTrackColumnGap()) / 2);
}

// Returns the top-track row under (x, y) for every Top Tracks layout:
// { t, gi, rowX, rowW } or null. Mirrors the geometry used by drawTopTracks(), reading the
// same column rect from getTopSectionsLayout() so hover/click stay aligned in side-by-side mode.
function getTopTrackRowAt(x, y) {
    if (!showTopTracks || !topTracks.length || y < trackListStartY) return null;
    const sections = getTopTrackSections();
    const layout = getTopSectionsLayout();
    const colX = layout.tracks.x;
    const colW = layout.tracks.w;
    const colGap = getTopTrackColumnGap();
    const split = (topTracksLayout === 2 && sections.lfm.length && sections.dz.length);
    const stack = !split && (topTracksLayout === 1 && sections.lfm.length && sections.dz.length);

    if (split) {
        const sy = trackListStartY + 20; // skip the per-column source labels
        const rows = Math.max(sections.lfm.length, sections.dz.length);
        if (y < sy || y >= sy + rows * rowH) return null;
        const i = Math.floor((y - sy) / rowH);
        const subW = getTopTrackColumnWidth(colW);
        const leftEnd = colX + subW;
        const rightStart = leftEnd + colGap;
        if (x < leftEnd) {
            return (i < sections.lfm.length) ? { t: sections.lfm[i].t, gi: sections.lfm[i].gi, rowX: colX, rowW: subW } : null;
        }
        if (x >= rightStart) {
            return (i < sections.dz.length) ? { t: sections.dz[i].t, gi: sections.dz[i].gi, rowX: rightStart, rowW: subW } : null;
        }
        return null; // gap between the two columns belongs to neither
    }

    if (stack) {
        let sy = trackListStartY;
        const secs = [sections.lfm, sections.dz];
        for (let s = 0; s < secs.length; s++) {
            sy += 20; // section source label
            if (y >= sy && y < sy + secs[s].length * rowH && x >= colX && x <= colX + colW) {
                const i = Math.floor((y - sy) / rowH);
                return { t: secs[s][i].t, gi: secs[s][i].gi, rowX: colX, rowW: colW };
            }
            sy += secs[s].length * rowH + 12; // rows + divider gap
        }
        return null;
    }

    // Unified / merged layout (limited to the displayed entries, 23.0)
    const shown = getDisplayedTopTracks();
    if (y >= trackListStartY && y < trackListStartY + shown.length * rowH && x >= colX && x <= colX + colW) {
        const i = Math.floor((y - trackListStartY) / rowH);
        return { t: shown[i], gi: i, rowX: colX, rowW: colW };
    }
    return null;
}

function drawMetadata(gr, y) {
    // Artist Name and Refresh Button
    const nameRect = getArtistNameRect();

    if (flagImg && !textMode) {
        const flagX = headerLayout.nameX - flagW - _scale(8);
        const flagY = y + (40 - flagH) / 2;
        // Hover zoom (28.6): grow the drawn flag around its own center. Purely visual — the
        // isOverFlag() hit area stays at the base size, so editing and clicks keep their tolerance.
        // on_mouse_move() already repaints when overFlag changes, so no extra repaint wiring.
        const dw = isOverFlag(m_x, m_y) ? Math.round(flagW * FLAG_HOVER_ZOOM) : flagW;
        const dh = isOverFlag(m_x, m_y) ? Math.round(flagH * FLAG_HOVER_ZOOM) : flagH;
        gr.DrawImage(flagImg, flagX - (dw - flagW) / 2, flagY - (dh - flagH) / 2, dw, dh, 0, 0, flagImg.Width, flagImg.Height);
    }

    // Draw the name inside the exact same rect used for hit-testing (getArtistNameRect) so the hover
    // accent and the single-click library search always line up with the visible text. The name is
    // drawn TOP-aligned (no DT_VCENTER) so it sits flush with the top of its layout row.
    gr.GdiDrawText(artist, getNameFont(), (hoverNavBtn === -1 || hoverNavBtn === 3) && isOverArtistName(m_x, m_y) ? getHoverAccentColor() : theme.text, nameRect.x, nameRect.y, nameRect.w, nameRect.h, headerAlignFlag() | 0x00000800 | 0x00008000 | 0x00000020);

    if (multiArtists.length > 1) {
        const ddColor = hoverNavBtn === 3 ? theme.accent : theme.textDim;
        gr.GdiDrawText("\u25BE", getDropdownIconFont(), ddColor, ww - padding - DROPDOWN_ICON_WIDTH, y + (_scale(30) - DROPDOWN_ICON_HEIGHT) / 2, DROPDOWN_ICON_WIDTH, DROPDOWN_ICON_HEIGHT, 1 | 4 | 0x00000800);
    }

    y += _scale(34);
    const align = headerAlignFlag();
    // Tags
    if (tags.length && showGenreTags) {
        tagRects = [];
        tagsStartY = y;
        const separator = " \u2022 ";
        const sepW = gr.CalcTextWidth(separator, getTagsFont()); //
        const totalW = gr.CalcTextWidth(tags.join(separator), getTagsFont());
        let startX = (align === 1) ? ((ww - totalW) / 2) : (align === 2 ? (ww - padding - totalW) : padding);

        for (let i = 0; i < tags.length; i++) {
            const tag = tags[i];
            const tagW = gr.CalcTextWidth(tag, getTagsFont());
            tagRects.push({ name: tag, x: startX, w: tagW });
            const isHover = (m_x >= startX && m_x <= startX + tagW && m_y >= y && m_y <= y + _scale(15));
            gr.GdiDrawText(tag, getTagsFont(), isHover ? getHoverAccentColor() : theme.textDim, startX, y, tagW, _scale(15), align | 4 | 0x00000800);
            if (isHover) gr.DrawLine(startX, y + _scale(13), startX + tagW, y + _scale(13), _scale(1), getHoverAccentColor());

            startX += tagW;
            if (i < tags.length - 1) {
                gr.GdiDrawText(separator, getTagsFont(), theme.textDim, startX, y, sepW, _scale(15), align | 4 | 0x00000800);
                startX += sepW;
            }
        } //
        y += compactMode ? _scale(15) : _scale(19);
    }

    // Artist Meta (Scraped)
    if (birthday && showBirthday) {
        gr.GdiDrawText("Born: " + birthday, getBodyFont(), theme.textDim, padding, y, ww - padding * 2, _scale(15), align | 4 | 0x00000800);
        y += metaStep;
    }
    if (age && showAge) {
        gr.GdiDrawText("Age: " + age, getBodyFont(), theme.textDim, padding, y, ww - padding * 2, _scale(15), align | 4 | 0x00000800);
        y += metaStep;
    }
    if (foundedIn && showFoundedIn) {
        gr.GdiDrawText("Founded: " + foundedIn, getBodyFont(), theme.textDim, padding, y, ww - padding * 2, _scale(15), align | 4 | 0x00000800);
        y += metaStep;
    }
    if (yearsActive && showYearsActive) {
        gr.GdiDrawText("Years Active: " + yearsActive, getBodyFont(), theme.textDim, padding, y, ww - padding * 2, _scale(15), align | 4 | 0x00000800);
        y += metaStep;
    }
//
    if ((tags.length && showGenreTags) || (birthday && showBirthday) || (age && showAge) || (foundedIn && showFoundedIn) || (yearsActive && showYearsActive)) y += metaStep;

    return y;
}

function drawTopTracks(gr, y, col) {
    if (!showTopTracks) return y;
    const colX = col.x, colW = col.w;
    const headerStep = compactMode ? 30 : 35;
    const align = 0; // Top Tracks always use Left alignment (strict), independent of global textAlign
    const sections = getTopTrackSections();
    const split = (topTracksLayout === 2 && sections.lfm.length && sections.dz.length) ? sections : null;
    const stack = !split && (topTracksLayout === 1 && sections.lfm.length && sections.dz.length) ? sections : null;

    // Draws one track row at (rowX, yy) within the given row width. gi is the track's
    // global index in topTracks (used by the hover/click logic in on_mouse_move / on_mouse_lbtn_up).
    const drawRow = (t, gi, rowX, rowW, yy) => {
        const btnW = _scale(15), btnSpacing = _scale(4), indexW = _scale(17);
        let cx = rowX;
        if (t.handle) {
            const isHoverPlay = (hoverTrackIdx === gi && hoverBtnType === 1);
            const isHoverAdd = (hoverTrackIdx === gi && hoverBtnType === 2);
            gr.GdiDrawText("\u25B6", getBodyFont(), isHoverPlay ? theme.text : theme.textDim, cx, yy, btnW, rowH, 1 | 4 | 0x00000800);
            cx += btnW + btnSpacing;
            gr.GdiDrawText("+", getBodyFont(), isHoverAdd ? theme.text : theme.textDim, cx, yy, btnW, rowH, 1 | 4 | 0x00000800);
            cx += btnW + btnSpacing;
        } else {
            const isHoverYT = (hoverTrackIdx === gi && hoverBtnType === 4);
            // U+2315 is a Miscellaneous Technical codepoint, not a Private Use Area one, so the default
            // Segoe UI family chain covers it. That matters because the previous Segoe MDL2 Assets
            // U+E721 glyph required a dedicated PUA icon font, which is not guaranteed to be installed
            // and cost a ninth gdi.Font object. U+2315 is the same magnifier glyph the sibling
            // 2ndPlaylist.js draws through a 'Segoe UI' font.
            //
            // Residual limitation, accepted: getBodyFont() resolves the user-editable
            // LastFM.Font.Body slot, so a family with no U+2315 coverage renders tofu here. That is the
            // same limitation getIconFont() has, and the icon stays on the body font deliberately so it
            // inherits the row's size instead of depending on a separate icon slot.
            gr.GdiDrawText("\u2315", getBodyFont(), isHoverYT ? theme.text : theme.textDim, cx, yy, btnW, rowH, 1 | 4 | 0x00000800);
            cx += (btnW + btnSpacing) * 2;
        }
        gr.GdiDrawText((gi + 1) + ".", getBodyFont(), theme.textDim, cx + _scale(3), yy, indexW, rowH, 0 | 4 | 0x00000800);
        cx += indexW + btnSpacing;
        gr.GdiDrawText(t.name, getBodyFont(), theme.textDim, cx, yy - _scale(4), rowX + rowW - cx, rowH, align | 4 | 0x00000800 | 0x00008000 | 0x00000020);
    };

    gr.GdiDrawText("TOP TRACKS", getLabelFont(), theme.text, colX, y, colW, headerStep, align | 4 | 0x00000800);
    y += headerStep;
    trackListStartY = y;
    const colGap = getTopTrackColumnGap();

    // Inline empty state: shown when the section is enabled but has no tracks. Keyed on the
    // stable topTracks.length (the same condition updateTotalHeight uses) so the rendered
    // height and the scroll range always agree. The message reflects the loading state:
    // while a Last.fm fetch is in progress (bioText === "Fetching info…") show "Loading…",
    // otherwise the artist genuinely has no tracks in either source.
    if (!topTracks.length) {
        const hint = (bioText === "Fetching info...")
            ? "Loading top tracks…"
            : "No top tracks found for this artist.";
        gr.GdiDrawText(hint, getBodyFont(), theme.textDim, colX, y, colW, rowH, 0 | 4 | 0x00000800);
        y += rowH + padding;
    } else if (split) {
        // Horizontal Split: Last.fm left column, Deezer right column (within colX/colW).
        const subW = getTopTrackColumnWidth(colW);
        gr.GdiDrawText("LAST.FM", getTagsFont(), theme.textDim, colX, y, subW, _scale(14), align | 4 | 0x00000800);
        gr.GdiDrawText("DEEZER", getTagsFont(), theme.textDim, colX + subW + colGap, y, subW, _scale(14), align | 4 | 0x00000800);
        y += _scale(15);
        const rows = Math.max(split.lfm.length, split.dz.length);
        for (let i = 0; i < rows; i++) {
            if (i < split.lfm.length) drawRow(split.lfm[i].t, split.lfm[i].gi, colX, subW, y);
            if (i < split.dz.length) drawRow(split.dz[i].t, split.dz[i].gi, colX + subW + colGap, subW, y);
            y += rowH;
        }
    } else if (stack) {
        // Vertical Stack: Last.fm section above, clear divider, Deezer section below.
        const drawSection = (label, list) => {
            gr.GdiDrawText(label, getTagsFont(), theme.textDim, colX, y, colW, _scale(14), align | 4 | 0x00000800);
            y += _scale(15);
            list.forEach(e => { drawRow(e.t, e.gi, colX, colW, y); y += rowH; });
            gr.DrawLine(colX, y, colX + colW, y, _scale(1), theme.line);
            y += _scale(9);
        };
        if (stack.lfm.length) drawSection("LAST.FM", stack.lfm);
        if (stack.dz.length) drawSection("DEEZER", stack.dz);
    } else {
        // Unified / merged layout (default).
        getDisplayedTopTracks().forEach((t, i) => { drawRow(t, i, colX, colW, y); y += rowH; });
    }

    y += _scale(8);
    const cache = artistDataCache[getArtistIdentity(artist).cacheKey];
    if (cache && cache.scraped && cache.scraped.latestRelease) {
        gr.GdiDrawText("Latest release: " + cache.scraped.latestRelease.name, getTagsFont(), theme.textDim, colX, y, colW, _scale(15), align | 4 | 0x00000800 | 0x00008000);
        y += _scale(19);
    }
    if (cache && cache.scraped && cache.scraped.popularWeek) {
        gr.GdiDrawText("\u2197 Popular this week: " + cache.scraped.popularWeek, getTagsFont(), theme.textDim, colX, y, colW, _scale(15), align | 4 | 0x00000800 | 0x00008000);
        y += _scale(19);
    }
    y += padding;
    return y;
}
/**
 * Computes the album art square size for the "name below art" layout:
 * up to 5 columns sized to fit the available width (capped for narrow panels).
 * @param {number} availW Width available to the albums section
 * @returns {number} Art size in pixels
 */
function getTopAlbumArtSize(availW) {
    const count = Math.max(1, getDisplayedTopAlbums().length);
    const gap = 10;
    const avail = availW - gap * (count - 1);
    return Math.max(40, Math.min(compactMode ? 80 : 120, Math.floor(avail / count)));
}

// --- Top Albums item geometry (25.6) ---
// Single source of truth for where every displayed album sits, shared by the draw path
// (drawTopAlbums), the hover-zoom state and the click hit-test (getTopAlbumItemAt).
//
// The three Top Albums layouts each had their own inline position math inside drawTopAlbums.
// Adding hover zoom and a click target required that same math in on_mouse_move /
// on_mouse_lbtn_up, and duplicating it is precisely how the drawn and the clickable
// geometry drift apart — the failure mode this file has already fixed repeatedly for
// Top Tracks. So the position math is resolved ONCE per layout epoch and cached.
//
// Each entry is { x, y, w, h, name, title } where:
//   x, y  = top-left of the artwork square
//   w, h  = the artwork square's side (the hover zoom is drawn around this center)
//   title = optional { x, y, w, h } text box, included in the hit area so hovering the
//           album name keeps the zoom lit instead of making it flicker off below the art
// A null title means the layout draws no separate name box for that album.
//
// Memoized on layoutEpoch, which updateTotalHeight() bumps for every change to
// ww/wh/topTracks/topAlbums/padding/rowH — the same funnel the Top Tracks layout uses.
let albumRectsEpoch = -1;
let albumRectsCache = [];
// Absolute panel-space origin of the albums section, recorded by drawTopAlbums each frame.
let albumsStartY = -1;
// Column rect the section was last drawn into, also recorded by drawTopAlbums.
let albumsColX = 0;
let albumsColW = 0;
let albumsSideActive = false;

// Modest zoom factor for hovered album art. Covers sit close together (TOP_ALBUM_GRID_GAP
// between grid cells, 10 px between stacked covers), so a large factor would make neighbors
// overlap and look broken. The filmstrip uses 1.18 because its thumbs are far smaller.
const TOP_ALBUM_HOVER_ZOOM = 1.08;

/**
 * Resolves the artwork square (and optional title box) for every displayed album in the
 * currently active Top Albums layout. Mirrors the three branches of drawTopAlbums exactly:
 *   1. side-by-side + name below art -> responsive grid of up to TOP_ALBUM_GRID_MAX_COLS
 *   2. names on the right            -> vertical list, art left / text right
 *   3. stacked, name below art       -> single row sized to the full content width
 *
 * Coordinates are RELATIVE to the column origin; getTopAlbumItemAt() adds the panel-space
 * origin recorded by drawTopAlbums.
 *
 * The returned rectangles are UNCHANGED by hover: the zoom is drawn around the art center at
 * paint time only. That is deliberate — layout height (getTopAlbumsSectionHeight) and the
 * scroll range must not move when the pointer wanders across the section.
 *
 * @param {number} availW Width available to the albums column
 * @param {boolean} side True when the section occupies its own side-by-side column
 * @returns {Array<{x:number,y:number,w:number,h:number,name:string,artist:string,title:?Object}>}
 *          One entry per displayed album, in display order. `artist` is the album's own artist (not
 *          necessarily the panel's) so the click handler can scope a library search to it.
 */
function resolveTopAlbumItemRects(availW, side) {
    const rects = [];
    const albums = getDisplayedTopAlbums();
    const titleH = rowH * 2;

    if (side && !topAlbumNamesRight) {
        // Grid: up to TOP_ALBUM_GRID_MAX_COLS covers per row, art above name.
        const cols = getTopAlbumGridCols(availW, albums.length);
        const artSize = getTopAlbumGridArtSize(availW, cols);
        const cellW = artSize + TOP_ALBUM_GRID_GAP;
        const cellH = artSize + 4 + titleH;
        const blockW = cols * artSize + (cols - 1) * TOP_ALBUM_GRID_GAP;
        // "Center Top Album Images" centers the block within the ALBUMS COLUMN (24.4).
        const originX = topAlbumCenter ? Math.max(0, Math.floor((availW - blockW) / 2)) : 0;
        for (let i = 0; i < albums.length; i++) {
            const x = originX + (i % cols) * cellW;
            const y = Math.floor(i / cols) * cellH;
            rects.push({
                x: x, y: y, w: artSize, h: artSize, name: albums[i].name, artist: albums[i].artist,
                title: { x: x, y: y + artSize + 4, w: artSize, h: titleH }
            });
        }
    } else if (topAlbumNamesRight) {
        // Vertical list: art on the left, album name to the right.
        const artSize = Math.min(compactMode ? 60 : 100, availW);
        for (let i = 0; i < albums.length; i++) {
            const y = i * (artSize + 10);
            const textX = artSize + 10;
            rects.push({
                x: 0, y: y, w: artSize, h: artSize, name: albums[i].name, artist: albums[i].artist,
                title: { x: textX, y: y, w: Math.max(10, availW - textX), h: artSize }
            });
        }
    } else {
        // Single row of up to 5 columns: art square with the album name below it.
        const artSize = getTopAlbumArtSize(availW);
        const gap = 10;
        const rowW = albums.length * artSize + Math.max(0, albums.length - 1) * gap;
        // "Center Top Album Images" (23.0) centers the whole row within the available width.
        const originX = topAlbumCenter ? Math.max(0, Math.floor((availW - rowW) / 2)) : 0;
        for (let i = 0; i < albums.length; i++) {
            const x = originX + i * (artSize + gap);
            rects.push({
                x: x, y: 0, w: artSize, h: artSize, name: albums[i].name, artist: albums[i].artist,
                title: { x: x, y: artSize + 4, w: artSize, h: titleH }
            });
        }
    }
    return rects;
}

/**
 * The geometry for the Top Albums section as currently drawn, in column-relative coordinates.
 *
 * Unlike getTopSectionsLayout(), the section's absolute panel-space origin (albumsStartY) is only
 * known once drawTopAlbums has run this frame, so this reads the recorded value. The cached
 * array is returned directly rather than copied: callers only read it, and the hover zoom is
 * applied at paint time, never written back into these rectangles.
 *
 * @returns {Array<Object>} Display-order album rectangles, or an empty array when the section
 *          was not drawn (hidden, or no albums)
 */
function getTopAlbumItemRects() {
    if (albumRectsEpoch === layoutEpoch && albumRectsCache) return albumRectsCache;
    albumRectsEpoch = layoutEpoch;
    albumRectsCache = (albumsStartY >= 0) ? resolveTopAlbumItemRects(albumsColW, albumsSideActive) : [];
    return albumRectsCache;
}

/**
 * Returns the album under (x, y) — its artwork square or its name box — or null.
 * Mirrors getTopTrackRowAt(): hit-testing reads the same rectangles the section was drawn
 * from, so the clickable area can never drift from the visible one.
 * @param {number} x Panel x coordinate
 * @param {number} y Panel y coordinate
 * @returns {?{x:number,y:number,w:number,h:number,name:string,artist:string}} The hit album
 *          rectangle, carrying the album's own artist for the library-search query
 */
function getTopAlbumItemAt(x, y) {
    // minimalistMode is checked here rather than at each call site: in that mode on_paint()
    // never reaches drawTopSections(), so albumsStartY would keep its last value and the
    // rectangles would describe a section that is no longer on screen — a click would then
    // open a library search for an album the user cannot see.
    if (!showTopAlbums || !topAlbums.length || minimalistMode) return null;
    const rects = getTopAlbumItemRects();
    for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        const ox = albumsColX + r.x;
        const oy = albumsStartY + r.y;
        if (x >= ox && x <= ox + r.w && y >= oy && y <= oy + r.h) return r;
        if (r.title) {
            const t = r.title;
            const tx = albumsColX + t.x;
            const ty = albumsStartY + t.y;
            if (x >= tx && x <= tx + t.w && y >= ty && y <= ty + t.h) return r;
        }
    }
    return null;
}

/**
 * Builds the library-search query for a clicked Top Album.
 *
 * Scoped to the album's OWN artist (25.7) rather than searching the bare album name, which matched
 * every artist in the library for common titles ("Greatest Hits"). The album artist is used instead
 * of the panel's header artist so compilations and guest appearances resolve to the right album; it
 * is already normalized to a string falling back to the panel artist when Last.fm omits it.
 *
 * Double quotes are the only escaping done here, matching the Top Tracks library query in the
 * parse Worker's matchLibraryTitles() — an unescaped one makes
 * fb.GetQueryItems / fb.ShowLibrarySearchUI throw on the malformed query.
 * @param {?{name: string, artist: ?string}} album Hit rectangle from getTopAlbumItemAt()
 * @returns {?string} The query, or null when the album has no usable name or artist
 */
function buildTopAlbumSearchQuery(album) {
    if (!album || !album.name) return null;
    const albumArtist = album.artist || artist;
    if (!albumArtist) return null;
    return 'artist IS "' + albumArtist.replace(/"/g, '') + '" AND album IS "' + album.name.replace(/"/g, '') + '"';
}

// Draws the "TOP ALBUMS" section. In the stacked layout it renders below Top Tracks; in the
// side-by-side layouts it fills its own column as a grid of covers, with no divider line (24.5).
// `side` selects that column behavior.
function drawTopAlbums(gr, y, col, side) {
    if (showTopAlbums && topAlbums.length) {
        const colX = col.x, colW = col.w;
        const headerH = compactMode ? 25 : 30;
        if (!side) {
            gr.DrawLine(colX, y, colX + colW, y, 1, theme.line);
            y += compactMode ? 10 : 15;
        }
        gr.GdiDrawText("TOP ALBUMS", getLabelFont(), theme.text, colX, y, colW, headerH, textAlignFlag() | 4 | 0x00000800);
        y += compactMode ? 30 : 35;
        const albums = getDisplayedTopAlbums();
        const title = (al) => (al.artist && al.artist !== artist ? al.name + " — " + al.artist : al.name);

        // Record where the covers start and which column they were drawn into, so the hover
        // hit-test (getTopAlbumItemAt) can resolve the same rectangles this frame draws.
        // Done for every layout below — all three use it.
        albumsStartY = y;
        albumsColX = colX;
        albumsColW = colW;
        albumsSideActive = side;
        const rects = resolveTopAlbumItemRects(colW, side);

        rects.forEach((r, i) => {
            const al = albums[i];
            // Hover zoom (25.6): grow the cover around ITS OWN center so neighboring covers
            // never shift. Purely visual — the layout box and the section height are unchanged,
            // so the scroll range cannot move when the pointer crosses the section.
            const isHover = (hoverAlbumIdx === i);
            const grow = isHover ? (r.w * (TOP_ALBUM_HOVER_ZOOM - 1)) / 2 : 0;
            const ax = colX + r.x - grow;
            const ay = y + r.y - grow;
            const aSize = r.w + grow * 2;
            const img = topAlbumArtImgs[al.artUrl];
            if (img) {
                gr.DrawImage(img, ax, ay, aSize, aSize, 0, 0, img.Width, img.Height);
            } else {
                // Placeholder box while the art is loading/unavailable.
                gr.FillSolidRect(ax, ay, aSize, aSize, theme.line);
            }
            // Album name, up to 2 lines with ellipsis. Accent-colored on hover so the
            // clickable target is obvious, matching the artist-name hover treatment.
            const t = r.title;
            if (t) {
                gr.GdiDrawText(topAlbumNamesRight ? title(al) : al.name, getBodyFont(),
                    isHover ? getHoverAccentColor() : theme.text,
                    colX + t.x, y + t.y, t.w, t.h,
                    topAlbumNamesRight
                        ? (4 | 0x00000800 | 0x00008000 | 0x00000020)   // vertical center (names right)
                        : (0x10 | 0x00008000 | 0x00000004));             // ellipsis, up to 2 lines
            }
        });

        // Advance past the covers exactly as the previous per-layout branches did, so
        // getTopAlbumsSectionHeight() and the drawn height stay identical.
        if (side && !topAlbumNamesRight) {
            const cols = getTopAlbumGridCols(colW, albums.length);
            const cellH = getTopAlbumGridArtSize(colW, cols) + 4 + rowH * 2;
            y += Math.ceil(albums.length / cols) * cellH;
        } else if (topAlbumNamesRight) {
            y += albums.length * (Math.min(compactMode ? 60 : 100, colW) + 10);
        } else {
            y += getTopAlbumArtSize(colW) + 4 + rowH * 2;
        }
        y += padding;
    }
    return y;
}

// New: Helper function to draw biography section
function drawBio(gr, y) {
    // Draw biography section if `bioLines` are available.
    let currentY = y;
    if (bioLines.length) {
        const align = textAlignFlag();
        gr.DrawLine(padding, currentY, ww - padding, currentY, _scale(1), theme.line);
        currentY += compactMode ? _scale(8) : _scale(12);
        gr.GdiDrawText("BIOGRAPHY", getLabelFont(), theme.text, padding, currentY, ww - padding * 2, compactMode ? _scale(19) : _scale(23), align);
        // Set `bioStartY` for mouse interaction.
        currentY += compactMode ? _scale(23) : _scale(26);
        bioStartY = currentY;
        let ly = currentY;
        for (let i = 0; i < bioLines.length; i++) {
            if (bioLines[i].sourceLabel) {
                // Simple, small, dimmed source indicator instead of a filled badge.
                gr.GdiDrawText(bioLines[i].sourceLabel, getTagsFont(), theme.textDim, padding, ly, ww - padding * 2, rowH, align | 4 | 0x00000800);
                ly += rowH;
                continue;
            }

            // Text Selection Highlight. Inside the visibility cull below: this allocates two
            // substrings and performs two CalcTextWidth calls per line, and with "Show Full
            // Biography" on it was running for hundreds of lines scrolled far off-screen on every
            // frame. The cull is a pure y-range test, so hoisting it changes nothing that is drawn.
            if (ly + rowH > 0 && ly < wh + rowH) {
                if (selectionStart !== -1 && selectionEnd !== -1 && selectionStart !== selectionEnd) {
                    // Calculate the start and end of the selection within the current line.
                    const s = Math.min(selectionStart, selectionEnd);
                    const e = Math.max(selectionStart, selectionEnd);

                    const lineStart = bioLines[i].index;
                    const lineEnd = lineStart + bioLines[i].text.length;

                    if (e > lineStart && s < lineEnd) {
                        // Draw a highlight rectangle for the selected portion of the text.
                        const selInLineStart = Math.max(0, s - lineStart);
                        const selInLineEnd = Math.min(bioLines[i].text.length, e - lineStart);
                        const x1 = gr.CalcTextWidth(bioLines[i].text.substring(0, selInLineStart), getBodyFont());
                        const x2 = gr.CalcTextWidth(bioLines[i].text.substring(0, selInLineEnd), getBodyFont());
                        gr.FillSolidRect(padding + x1, ly, x2 - x1, rowH, theme.accent & 0x44FFFFFF);
                    }
                }
                gr.GdiDrawText(bioLines[i].text, getBodyFont(), theme.text, padding, ly, ww - padding * 2, rowH, align | 0 | 0x00000800);
            }
            ly += rowH;
        }
        y = ly + padding;
    } else if (!textMode) {
        // Inline empty state: biography section enabled but no lines. Keyed on the stable
        // bioLines.length (the same condition updateTotalHeight uses) so rendered height and
        // the scroll range always agree. Without an API key the artist page supplies the
        // biography, so an in-flight scrape reads as loading rather than as missing.
        const hint = scrapeSessions.has((artist || '').toLowerCase())
            ? "Loading biography…"
            : "No biography available for this artist.";
        const align = textAlignFlag();
        gr.DrawLine(padding, currentY, ww - padding, currentY, _scale(1), theme.line);
        currentY += compactMode ? _scale(8) : _scale(12);
        gr.GdiDrawText("BIOGRAPHY", getLabelFont(), theme.text, padding, currentY, ww - padding * 2, compactMode ? _scale(19) : _scale(23), align);
        currentY += compactMode ? _scale(23) : _scale(26);
        gr.GdiDrawText(hint, getBodyFont(), theme.textDim, padding, currentY, ww - padding * 2, rowH, align | 4 | 0x00000800);
        currentY += rowH + padding;
        y = currentY;
    }
    return y;
}
// New: Helper function to draw similar artists section
function drawSimilar(gr, y) {
    if (similarArtists.length && showSimilarArtists) {
        const align = textAlignFlag();
        gr.DrawLine(padding, y, ww - padding, y, _scale(1), theme.line);
        y += compactMode ? _scale(8) : _scale(12);
        gr.GdiDrawText("SIMILAR ARTISTS", getLabelFont(), theme.text, padding, y, ww - padding * 2, compactMode ? _scale(19) : _scale(23), align);
        y += compactMode ? _scale(23) : _scale(26);
        similarArtistsStartY = y;
        similarArtists.forEach((a, i) => {
            const isHover = (hoverSimilarIdx === i);
            gr.GdiDrawText(a.name, getBodyFont(), isHover ? getHoverAccentColor() : theme.textDim, padding, y, ww - padding * 2, rowH, align | 4 | 0x00000800 | 0x00008000 | 0x00000020);
            y += rowH;
        });
        y += padding; //
    }
    return y;
}
// Handles mouse wheel scrolling events.
function on_mouse_wheel(step) {
    // If dragging, mouse wheel should not interfere
    if (isDragging) return;

    // Scroll the filmstrip when the cursor is over it (instead of the page).
    if (filmstripRect.w > 0 && filmstripRect.h > 0 &&
        m_x >= filmstripRect.x && m_x <= filmstripRect.x + filmstripRect.w &&
        m_y >= filmstripRect.y && m_y <= filmstripRect.y + filmstripRect.h) {
        const delta = step * (getFilmstripThumbSize() + FILMSTRIP_GAP);
        filmstripScroll -= delta;
        clampFilmstripScroll();
        window.Repaint();
        return;
    }

    const maxScroll = Math.max(0, totalContentH - wh);
    const scrollStep = step * 120; // Adjust scroll sensitivity

    scrollVelocity += -scrollStep * 0.25; // Add impulse to velocity
    targetScrollY = Math.max(0, Math.min(maxScroll, targetScrollY - scrollStep));

    startSmoothScrollTimer();
}

// Initiates or continues the smooth scrolling animation.
function startSmoothScrollTimer() {
    if (smoothScrollTimer) return;
    if (deactivateOnInvisibility && !window.IsVisible) return;

    smoothScrollTimer = window.SetInterval(() => {
        if (!window.IsVisible) return;

        const maxScroll = Math.max(0, totalContentH - wh);

        // Apply physics
        scrollY += scrollVelocity;

        // Apply Auto-scroll (Teleprompter) logic
        if (enableAutoScroll && !isDragging && Date.now() > autoScrollStartTime && maxScroll > 0) {
            scrollY += autoScrollSpeed;
            if (scrollY > maxScroll + 20 && autoScrollLoop) {
                scrollY = 0;
                autoScrollStartTime = Date.now() + (autoScrollDelay * 1000);
            } else if (scrollY > maxScroll && !autoScrollLoop) {
                scrollY = maxScroll;
            }
            targetScrollY = scrollY;
            scrollVelocity = 0;
        }

        const over_top = -scrollY;
        let over_bottom = scrollY - maxScroll;

        if (over_top > 0 || over_bottom > 0) {
            // Edge resistance: allow slight movement for glow, then return fast
            const edge = over_top > 0 ? 0 : maxScroll;
            scrollVelocity *= 0.5; // Strong damping at boundaries
            scrollY = scrollY * 0.5 + edge * 0.5; // Snap back to boundary
            targetScrollY = edge;
        } else if (Math.abs(scrollVelocity) > 0.05) {
            // Natural glide friction
            scrollVelocity *= friction;
            targetScrollY = scrollY;
        } else {
            // Snap to target (keyboard/selection)
            scrollVelocity = 0;
            const diff = targetScrollY - scrollY;
            if (Math.abs(diff) < 0.01) {
                scrollY = targetScrollY;
            } else {
                scrollY += diff * snapSpeed;
            }
        }

        // Stop timer if animation is complete
        if (Math.abs(scrollVelocity) < 0.01 && Math.abs(targetScrollY - scrollY) < 0.01 && over_top <= 0 && over_bottom <= 0 && !enableAutoScroll) {
             scrollY = targetScrollY;
            window.ClearInterval(smoothScrollTimer);
            smoothScrollTimer = null;
        }
        // With Auto-scroll on, the condition above can never be true, so this 60 Hz interval
        // that calls Repaint() on every tick was never cleared - it kept running for the rest of
        // the session, even once the biography had reached the end and even when there was
        // nothing to scroll. Stop it once there is nowhere left to travel.
        if (smoothScrollTimer !== null && enableAutoScroll && maxScroll <= 0
            && !isDragging && Math.abs(scrollVelocity) < 0.01
            && Math.abs(targetScrollY - scrollY) < 0.01) {
            window.ClearInterval(smoothScrollTimer);
            smoothScrollTimer = null;
        }
        window.Repaint(); //
    }, 16); // ~60 FPS
}

// Callback function for when the focused track changes.
function on_item_focus_change() {
    isInitialized = true;
    if (!followSelection) return;
    if (focusTimer) window.ClearTimeout(focusTimer);
    focusTimer = window.SetTimeout(() => {
        handleArtistChange(fb.GetFocusItem());
        focusTimer = null;
    }, 1500); // Increased to reduce disk hits during rapid navigation
}

// New: Unified handler for track changes to support multi-artist tags
function handleArtistChange(metadb, forceName = null) {
    if (metadb) {
        // Use | as a safe internal separator for multi-value tags to preserve names with commas/ampersands
        let rawArtist = forceName || tf_artist_sep.EvalWithMetadb(metadb);
        if (!rawArtist || rawArtist === "?" || typeof metadb.Path !== 'string') {
             // Invalidate any in-flight updateArtist() cache wait for the artist we are leaving, so
             // its scheduled re-entry cannot resurrect that artist after `artist` is cleared here.
             currentFetchId++;
             artist = "";
             clearPlaceholderArt();
             clearAlbumArtAccent();
             bioText = (metadb && metadb.Path.indexOf('http') === 0) ? "Waiting for stream metadata..." : "";
             updateTotalHeight(); window.Repaint(); return;
        }

        const initialSplit = rawArtist.split('|');
        multiArtists = [];
        
        for (let i = 0; i < initialSplit.length; i++) {
            // Further split by common "featured" delimiters
            const featSplit = initialSplit[i].split(/\s+(?:feat\.|ft\.)\s+/i);
            for (let j = 0; j < featSplit.length; j++) {
                const name = featSplit[j].trim();
                if (name) multiArtists.push(name);
            }
        } //
        let primaryArtist = multiArtists.length > 0 ? multiArtists[0] : initialSplit[0];
        
        // Apply Redirect (if any)
        if (artistRedirects[primaryArtist.toLowerCase()]) {
            primaryArtist = artistRedirects[primaryArtist.toLowerCase()];
        }

        // Start the Worker-side read of this artist's JSON cache now, before updateArtist() needs it.
        // Both calls are in the same tick, so updateArtist() will normally take its bounded wait
        // branch and resume on a later poll once the reply lands. Dispatching here rather than inside
        // updateArtist() keeps the read off the per-call-site paths (auto-scrape, menu actions), which
        // still fall back to reading inline.
        const prevTrackDir = currentTrackDir;
        const artistChanged = (primaryArtist !== artist);
        currentTrackDir = (metadb && typeof metadb.Path === 'string' && metadb.Path.indexOf('http') !== 0)
            ? metadb.Path.substring(0, metadb.Path.lastIndexOf('\\')) + '\\'
            : null;
        const trackDirChanged = currentTrackDir !== prevTrackDir;

        prefetchArtistCache(primaryArtist);

        updateArtist(primaryArtist, false, metadb);
        fetchPlaceholder(metadb, 0); // Show album art immediately instead of waiting for cached art
        requestAlbumArtAccent(metadb);
        // Same-artist track change (e.g. a different album by the same artist): updateArtist()
        // early-returns (artistChanged is false) so loadGallery() is not re-run and the filmstrip's
        // local thumbnails would go stale. Re-scan the new track folder and rebuild the gallery here;
        // the main image is the first online image, so it does not need reloading. New artists run
        // loadGallery() inside updateArtist(), where currentTrackDir is already set.
        if (useTrackLocalImages && !artistChanged && trackDirChanged && !textMode) {
            lastTrackDirKey = null;
            loadGallery();
            window.Repaint();
        }
    } else {
        // Same reason as the other artist-clearing sites: invalidate a cache wait that may still be
        // scheduled for the outgoing artist. on_item_focus_change()'s shared 200 ms focusTimer can
        // deliver a null metadb while a 250 ms wait is still running.
        currentFetchId++;
        artist = ""; clearPlaceholderArt(); clearAlbumArtAccent(); multiArtists = []; //
        updateTotalHeight(); window.Repaint(); // Clear UI if no metadb
    }
}

function on_key_down(vkey) {
    const isCtrl = utils.IsKeyPressed(VK_CONTROL);
    const maxScroll = Math.max(0, totalContentH - wh);

    if (isCtrl && vkey === 0x43) { // Ctrl+C
        if (selectionStart !== -1 && selectionEnd !== -1 && selectionStart !== selectionEnd) {
            const s = Math.min(selectionStart, selectionEnd);
            const e = Math.max(selectionStart, selectionEnd);
            const selectedText = bioText.substring(s, e);
            if (selectedText) {
                utils.SetClipboardText(selectedText);
                debugLog("Copied selection to clipboard via keyboard.");
            }
        }
        return true;
    }

    if (isCtrl && vkey === 0x5A) { // Ctrl+Z
        undoLastBlacklist();
        return true;
    }

    switch (vkey) {
        case VK_LEFT: navigateGallery(-1); break;
        case VK_RIGHT: navigateGallery(1); break;
        case VK_UP: 
            targetScrollY = Math.max(0, targetScrollY - rowH * 2);
            startSmoothScrollTimer();
            break;
        case VK_DOWN:
            targetScrollY = Math.min(maxScroll, targetScrollY + rowH * 2);
            startSmoothScrollTimer();
            break;
        case VK_PRIOR: // Page Up
            targetScrollY = Math.max(0, targetScrollY - wh);
            startSmoothScrollTimer();
            break;
        case VK_NEXT: // Page Down
            targetScrollY = Math.min(maxScroll, targetScrollY + wh);
            startSmoothScrollTimer();
            break;
        case VK_HOME:
            targetScrollY = 0; startSmoothScrollTimer(); break;
        case VK_END:
            targetScrollY = maxScroll; startSmoothScrollTimer(); break;
    }
    return false;
}

// Callback function for when a new track starts playing.
function on_playback_new_track(metadb) {
    isInitialized = true;
    if (followSelection || !metadb) return;
    
    // Also debounce playback changes to prevent stutter when skipping tracks quickly
    if (focusTimer) window.ClearTimeout(focusTimer); // Clear existing timer
    focusTimer = window.SetTimeout(() => {
        handleArtistChange(metadb);
        focusTimer = null;
    }, 200); // Increased from 100ms
}

function on_playback_stop(reason) {
    if (!followSelection && reason !== 2) { // reason 2 = starting next track
        // Invalidate any in-flight updateArtist() cache wait, so its scheduled re-entry cannot
        // resurrect the artist that is being cleared here.
        currentFetchId++;
        artist = "";
        clearPlaceholderArt();
        clearAlbumArtAccent();
        stopPlaceholderTimer();
        selectionStart = -1; // Clear selection
        selectionEnd = -1;
        updateTotalHeight();
        window.Repaint();
        debugLog("Playback stopped. Clearing artist info.");
    } //
}

// Middle-click the artist name to open the artist page on Last.fm.
function on_mouse_mbtn_up(x, y) {
    if (artist && isOverArtistName(x, y)) {
        utils.Run("https://www.last.fm/music/" + encodeArtist(artist), "", "", "", ShowWindow.Normal);
        return true;
    }
    // Middle-click the flag to create an autoplaylist of every library artist with this country code.
    if (isOverFlag(x, y) && artist) {
        const aLower = artist.toLowerCase();
        const code = artistCountryCodes[aLower];
        if (code) {
            const lib = fb.GetLibraryItems();
            const matchingHandles = new FbMetadbHandleList();
            const tf_artist_first = fb.TitleFormat("$meta(artist,0)");
            const artists = tf_artist_first.EvalWithMetadbs(lib);
            
            for (let i = 0; i < lib.Count; i++) {
                if (artistCountryCodes[artists[i].toLowerCase()] === code) {
                    matchingHandles.Add(lib[i]);
                }
            }
            
            const plIdx = plman.CreatePlaylist(plman.PlaylistCount, "Artists from " + code);
            plman.InsertPlaylistItems(plIdx, 0, matchingHandles);
            plman.ActivePlaylist = plIdx;
        }
        return true; //
    }
    return false;
}

// New: Helper to identify which tag was clicked
function getTagAt(x, y) {
    if (!tags.length || !showGenreTags || y < tagsStartY || y > tagsStartY + 20 || tagRects.length === 0) return null;
    
    for (let i = 0; i < tagRects.length; i++) {
        const tr = tagRects[i];
        if (x >= tr.x && x <= tr.x + tr.w) {
            return tr.name;
        }
    }
    return null;
}

function generateArtistSampler(handles, sourceName) {
    if (!handles || handles.Count === 0) {
        fb.ShowPopupMessage("The source is empty.", "Sampler Error");
        return;
    }
    var tfo_primary = fb.TitleFormat("$if3($meta(artist,0),%artist%,'Unknown Artist')");
    handles.OrderByFormat(tfo_primary, 1);
    var primary_artists = tfo_primary.EvalWithMetadbs(handles);
    var filtered_list = new FbMetadbHandleList();
    var seen_artists = {};

    for (var i = 0; i < handles.Count; i++) {
        var artist_id = primary_artists[i].trim().toLowerCase();
        if (artist_id !== "" && !seen_artists[artist_id]) {
            filtered_list.Add(handles[i]);
            seen_artists[artist_id] = true;
        }
    }

    var pl_idx = plman.CreatePlaylist(plman.PlaylistCount, "Sampler: " + sourceName + " (" + filtered_list.Count + ")");
    plman.InsertPlaylistItems(pl_idx, 0, filtered_list);
    plman.ActivePlaylist = pl_idx;
}

// New: Modular function for the top-level "Metadata Display" menu (23.0; moved out of the UI menu).
// Controls which metadata/content sections are shown plus the Top Tracks / Top Albums limits.
function showMetadataDisplayMenu(parentMenu) {
    parentMenu.AppendMenuItem(showBirthday ? MF_CHECKED : MF_STRING, 21, "Show Birthday");
    parentMenu.AppendMenuItem(showAge ? MF_CHECKED : MF_STRING, 22, "Show Age");
    parentMenu.AppendMenuItem(showFoundedIn ? MF_CHECKED : MF_STRING, 17, "Show 'Founded In'");
    parentMenu.AppendMenuItem(showYearsActive ? MF_CHECKED : MF_STRING, 18, "Show 'Years Active'");
    parentMenu.AppendMenuItem(showGenreTags ? MF_CHECKED : MF_STRING, 16, "Show Genre Tags");
    parentMenu.AppendMenuItem(showTopTracks ? MF_CHECKED : MF_STRING, 19, "Show Top Tracks");
    parentMenu.AppendMenuItem(showTopAlbums ? MF_CHECKED : MF_STRING, 23, "Show Top Albums");
    parentMenu.AppendMenuItem(topAlbumNamesRight ? MF_CHECKED : MF_STRING, 25, "Top Album Names on Right");
    parentMenu.AppendMenuItem(topAlbumCenter ? MF_CHECKED : MF_STRING, 792, "Center Top Album Images");
    parentMenu.AppendMenuItem(MF_STRING, 790, "Top Tracks Limit (" + topTracksLimit + ")...");
    parentMenu.AppendMenuItem(MF_STRING, 791, "Top Albums Limit (" + topAlbumsLimit + ")...");
}

// New: Modular function for Visibility menu //
function showVisibilityMenu(parentMenu) {
    const m_theme = window.CreatePopupMenu();
    m_theme.AppendMenuItem(MF_STRING, 110, "Dark (Default)");
    m_theme.AppendMenuItem(MF_STRING, 111, "Light");
    m_theme.AppendMenuItem(MF_STRING, 112, "Follow foobar2000 Colors");
    m_theme.CheckMenuRadioItem(110, 112, 110 + themeMode);
    m_theme.AppendTo(parentMenu, MF_STRING, "Theme");
    parentMenu.AppendMenuItem(compactMode ? MF_CHECKED : MF_STRING, 107, "Compact UI Spacing");
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(enableAutoScroll ? MF_CHECKED : MF_STRING, 600, "Auto-scroll Biography");
    parentMenu.AppendMenuItem(showScrollProgress ? MF_CHECKED : MF_STRING, 605, "Show Scroll Progress Bar");
    parentMenu.AppendMenuItem(MF_STRING, 601, "Auto-scroll Speed (" + autoScrollSpeed.toFixed(1) + ")...");
    parentMenu.AppendMenuItem(MF_STRING, 602, "Auto-scroll Start Delay (" + autoScrollDelay + "s)...");
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(showFullBiography ? MF_CHECKED : MF_STRING, 33, "Biography: Show Full Content");
    parentMenu.AppendMenuItem(showBioSources ? MF_CHECKED : MF_STRING, 700, "Show Biography Sources");
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(showLoadingSpinner ? MF_CHECKED : MF_STRING, 113, "Show Loading Spinner");
    
    const m_pos = window.CreatePopupMenu();
    m_pos.AppendMenuItem(MF_STRING, 120, "Top");
    m_pos.AppendMenuItem(MF_STRING, 121, "Above Artist Name");
    m_pos.AppendMenuItem(MF_STRING, 122, "Below Artist Image");
    m_pos.AppendMenuItem(MF_STRING, 123, "Bottom of Panel");
    m_pos.CheckMenuRadioItem(120, 123, 120 + loadingBarPos);
    m_pos.AppendTo(parentMenu, showLoadingSpinner ? MF_STRING : MF_GRAYED, "Loading Indicator Position");
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(swapTracksAndBio ? MF_CHECKED : MF_STRING, 30, "Layout: Swap Tracks and Bio");
    // Top Tracks layout (22.0): merged / vertical stack / horizontal split.
    const m_ttl = window.CreatePopupMenu();
    m_ttl.AppendMenuItem(MF_STRING, 720, "Unified / Merged");
    m_ttl.AppendMenuItem(MF_STRING, 721, "Vertical Stack (Last.fm above Deezer)");
    m_ttl.AppendMenuItem(MF_STRING, 722, "Horizontal Split (Last.fm left, Deezer right)");
    m_ttl.CheckMenuRadioItem(720, 722, 720 + topTracksLayout);
    m_ttl.AppendTo(parentMenu, MF_STRING, "Top Tracks Layout");

    // Top Albums position (24.4): below the tracks, or side by side on either side.
    const m_tap = window.CreatePopupMenu();
    m_tap.AppendMenuItem(MF_STRING, 760, "Below Top Tracks");
    m_tap.AppendMenuItem(MF_STRING, 761, "Left of Top Tracks");
    m_tap.AppendMenuItem(MF_STRING, 762, "Right of Top Tracks");
    m_tap.CheckMenuRadioItem(760, 762, 760 + topAlbumsPosition);
    // Side-by-side needs room for both columns; below it, fall back to the stacked layout.
    m_tap.AppendTo(parentMenu, (ww - padding * 2) >= SIDE_BY_SIDE_MIN_CONTENT_W
        ? MF_STRING
        : MF_GRAYED, "Top Albums Position");

    const m_talign = window.CreatePopupMenu();
    m_talign.AppendMenuItem(MF_STRING, 730, "Left");
    m_talign.AppendMenuItem(MF_STRING, 731, "Center");
    m_talign.AppendMenuItem(MF_STRING, 732, "Right");
    m_talign.CheckMenuRadioItem(730, 732, 730 + textAlign);
    m_talign.AppendTo(parentMenu, MF_STRING, "Text Alignment");

    // Dedicated header text alignment (23.0): applies to the flag, artist name, genre tags and
    // the Founded/Age/Years Active metadata lines. "Follow Text Alignment" (-1) defers to the
    // general Text Alignment setting.
    const m_halign = window.CreatePopupMenu();
    m_halign.AppendMenuItem(MF_STRING, 733, "Follow Text Alignment");
    m_halign.AppendMenuItem(MF_STRING, 734, "Left");
    m_halign.AppendMenuItem(MF_STRING, 735, "Center");
    m_halign.AppendMenuItem(MF_STRING, 736, "Right");
    m_halign.CheckMenuRadioItem(733, 736, 733 + (headerAlign === -1 ? 0 : headerAlign + 1));
    m_halign.AppendTo(parentMenu, MF_STRING, "Header Text Alignment");

}

// New: Modular function for Image Gallery menu
function showGalleryMenu(parentMenu) {
    
}

// New: Modular function for Filmstrip menu (top-level)
function showFilmstripMenu(parentMenu) {
    const m_fs = window.CreatePopupMenu();
    m_fs.AppendMenuItem(MF_STRING, 670, "Off");
    m_fs.AppendMenuItem(MF_STRING, 671, "Top");
    m_fs.AppendMenuItem(MF_STRING, 672, "Bottom");
    m_fs.AppendMenuItem(MF_STRING, 673, "Left");
    m_fs.AppendMenuItem(MF_STRING, 674, "Right");
    m_fs.AppendMenuItem(MF_STRING, 675, "Overlay");
    m_fs.CheckMenuRadioItem(670, 675, 670 + filmstripMode);
    m_fs.AppendMenuItem(MF_STRING, 676, "Thumb Size (" + filmstripThumbSize + "px)...");
    m_fs.AppendMenuItem((filmstripFillWidth && filmstripMode !== FILMSTRIP_MODE_OFF) ? MF_CHECKED : MF_STRING, 690, "Fill Band Up to Thumb Size");
    m_fs.AppendMenuItem(filmstripFill ? MF_CHECKED : MF_STRING, 691, "Thumbnail Fill (Crop to Fill)");
    m_fs.AppendMenuSeparator();

    // Thumbnail shape (square vs circular mask)
    const m_shape = window.CreatePopupMenu();
    m_shape.AppendMenuItem(filmstripShape === 0 ? MF_CHECKED : MF_STRING, 680, "Square");
    m_shape.AppendMenuItem(filmstripShape === 1 ? MF_CHECKED : MF_STRING, 681, "Circular");
    m_shape.AppendTo(m_fs, MF_STRING, "Thumb Shape");

    // Overlay position (only relevant when Overlay mode is active)
    const m_overlay = window.CreatePopupMenu();
    m_overlay.AppendMenuItem(filmstripOverlayPos === 0 ? MF_CHECKED : MF_STRING, 685, "Top");
    m_overlay.AppendMenuItem(filmstripOverlayPos === 1 ? MF_CHECKED : MF_STRING, 686, "Bottom");
    m_overlay.AppendMenuItem(filmstripOverlayPos === 2 ? MF_CHECKED : MF_STRING, 687, "Left");
    m_overlay.AppendMenuItem(filmstripOverlayPos === 3 ? MF_CHECKED : MF_STRING, 688, "Right");
    m_overlay.AppendTo(m_fs, MF_STRING, "Overlay Position");

    m_fs.AppendTo(parentMenu, MF_STRING, "Filmstrip");
}

// New: Modular function for Visuals menu
function showVisualsMenu(parentMenu) {
    // Visual Effects items are flattened directly into the parent (UI) menu rather
    // than nested in a submenu.
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(enableBlurredBackground ? MF_CHECKED : MF_STRING, 9, "Enable Blurred Background");
    if (enableBlurredBackground) {
        parentMenu.AppendMenuItem(MF_STRING, 10, "  Set Opacity...");
        parentMenu.AppendMenuItem(MF_STRING, 14, "  Set Blur Intensity...");
    }
    if (enableBlurredBackground || imageMode === 4) {
        parentMenu.AppendMenuItem(useAlbumArtBlurSource ? MF_CHECKED : MF_STRING, 13, "  Use Album Art as Blur Source");
    }
    parentMenu.AppendMenuItem(enableBackgroundOverlay ? MF_CHECKED : MF_STRING, 11, "Enable Dark Overlay");
    if (enableBackgroundOverlay) {
        parentMenu.AppendMenuItem(MF_STRING, 12, "  Set Overlay Opacity...");
    }
    parentMenu.AppendMenuSeparator();

    const m_cust = window.CreatePopupMenu();
    m_cust.AppendMenuItem(MF_STRING, 610, "Loading Bar Track...");
    m_cust.AppendMenuItem(MF_STRING, 611, "Loading Bar Segment...");
    m_cust.AppendMenuItem(MF_STRING, 612, "Scroll Progress Bar...");
    m_cust.AppendTo(parentMenu, MF_STRING, "Custom Colors");
        
    parentMenu.AppendMenuItem(MF_STRING, 613, "Reset Custom UI Colors");
}

// New: Modular function for Metadata menu
// trackArtist / hasRedirect are needed for the artist-redirect pair, which moved here from the
// top level of the context menu (24.7). Mirrors showSystemMenu's signature.
function showMetadataMenu(parentMenu, hasSelection, isMetadataBlacklisted, trackArtist, hasRedirect) {

    parentMenu.AppendMenuItem(hasSelection ? MF_STRING : MF_GRAYED, 5, "Write Genre Tags to Tracks");
    parentMenu.AppendMenuItem(hasSelection ? MF_STRING : MF_GRAYED, 48, "Write Country Codes to Tracks");
    parentMenu.AppendMenuItem(hasSelection ? MF_STRING : MF_GRAYED, 49, "Enter Country Code Manually...");
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(MF_STRING, 700, "Create Artist Sampler Playlist (From Library)");
    parentMenu.AppendMenuItem(plman.ActivePlaylist !== -1 ? MF_STRING : MF_GRAYED, 701, "Create Artist Sampler Playlist (From Current Playlist)");
    // parentMenu.AppendMenuSeparator();
    // parentMenu.AppendMenuItem(isAutoScraping ? MF_CHECKED : MF_STRING, 102, "Batch scan Active Playlist");
    // if (isAutoScraping) parentMenu.AppendMenuItem(MF_STRING, 105, "Stop Scraping Task");
    // parentMenu.AppendMenuItem(MF_STRING, 103, "Set Scrape Delay (" + autoScrapeDelay + "s)...");
    parentMenu.AppendMenuSeparator();
    // Blacklist Artist Metadata lives here (relocated from the top-level menu).
    parentMenu.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 85, isMetadataBlacklisted ? "Remove Artist from Metadata Blacklist" : "Blacklist Artist Metadata");

    // Artist redirect pair, relocated from the top level of the context menu (24.7).
    // The ids are unchanged, so the case 40 / case 42 handlers in on_mouse_rbtn_up are unaffected.
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 40, "Redirect Artist Metadata...");
    if (hasRedirect) parentMenu.AppendMenuItem(MF_STRING, 42, "Clear Redirect for '" + trackArtist + "'");
}

// New: Modular function for System menu
function showSystemMenu(parentMenu, metadb, trackArtist, hasRedirect) {
    
    
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(followSelection ? MF_STRING : MF_CHECKED, 1, "Source: Prefer Now Playing");
    parentMenu.AppendMenuItem(followSelection ? MF_CHECKED : MF_STRING, 2, "Source: Follow Selected Track");
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(deactivateOnInvisibility ? MF_CHECKED : MF_STRING, 32, "Deactivate when Panel is Hidden");
    parentMenu.AppendMenuItem(debugMode ? MF_CHECKED : MF_STRING, 99, "Enable Debug Logging");
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 15, "Browse Cache Folder");
    parentMenu.AppendMenuSeparator();
    parentMenu.AppendMenuItem(MF_STRING, 10021, "Download Theme Assets...");

}

// Handles mouse right-button up events, displaying the context menu.
function on_mouse_rbtn_up(x, y) {
    const m = window.CreatePopupMenu();

    const metadb = followSelection ? fb.GetFocusItem() : fb.GetNowPlaying();
    const trackArtist = metadb ? tf_artist_sep.EvalWithMetadb(metadb).split('|')[0] : "";
    const hasRedirect = trackArtist && artistRedirects[trackArtist.toLowerCase()];
    const hasSelection = (plman.ActivePlaylist !== -1 && plman.GetPlaylistSelectedItems(plman.ActivePlaylist).Count > 0);
    const isMetadataBlacklisted = artist && artistMetadataBlacklist[artist.toLowerCase()];

    // Image-only actions (25.5). Both are offered ONLY when the right-click landed on the artist
    // image itself: isOverArtistImage() is scroll-aware and excludes the filmstrip band, so
    // right-clicking the biography, the artist name or a thumbnail surfaces neither.
    // "Set Current Image as Default" is enabled only when an image is actually shown (artistImg);
    // it is still the target of galleryIndex, i.e. the image the user is looking at.
    if (artist && artistImagePaths.length > 0 && isOverArtistImage(x, y)) {
        const onAlbumArtEntry = galleryIndex < artistImagePaths.length && isAlbumArtGalleryEntry(artistImagePaths[galleryIndex]);
        m.AppendMenuItem(!onAlbumArtEntry ? MF_STRING : MF_GRAYED, 34, "Blacklist current image");
        m.AppendMenuItem(artist && artistImg && !onAlbumArtEntry ? MF_STRING : MF_GRAYED, 44, "Delete Current Image");
        m.AppendMenuItem(artistImg && !onAlbumArtEntry ? MF_STRING : MF_GRAYED, 793, "Set current image as default");
        m.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 43, "Set Custom Artist Image...");
    m.AppendMenuSeparator();
    }
   
    const m_imgsrc = window.CreatePopupMenu();
    m_imgsrc.AppendMenuItem(applePortraitEnabled ? MF_CHECKED : MF_STRING, 616, "Apple Music (Primary)");
    m_imgsrc.AppendMenuItem(deezerImageEnabled ? MF_CHECKED : MF_STRING, 618, "Deezer");
    m_imgsrc.AppendMenuItem(lastfmImageEnabled ? MF_CHECKED : MF_STRING, 619, "Last.fm");
    m_imgsrc.AppendMenuItem(audioDbImageEnabled ? MF_CHECKED : MF_STRING, 620, "TheAudioDB");
    m_imgsrc.AppendMenuItem(fanartImageEnabled ? MF_CHECKED : MF_STRING, 621, "fanart.tv (Requires API Key)");
    m_imgsrc.AppendMenuItem(useTrackLocalImages ? MF_CHECKED : MF_STRING, 615, "Local Images from Track Folder");
    m_imgsrc.AppendMenuSeparator();
    m_imgsrc.AppendMenuItem(MF_STRING, 622, "fanart.tv API Key...");
    m_imgsrc.AppendTo(m, MF_STRING, "Image Sources");
    
    // One switch per metadata source: an unchecked source is not fetched and not shown.
    const m_biosrc = window.CreatePopupMenu();
    m_biosrc.AppendMenuItem(bioSourceDeezer ? MF_CHECKED : MF_STRING, 710, "Deezer");
    m_biosrc.AppendMenuItem(bioSourceLastfm ? MF_CHECKED : MF_STRING, 711, "Last.fm");
    m_biosrc.AppendMenuItem(bioSourceWikipedia ? MF_CHECKED : MF_STRING, 712, "Wikipedia");
    m_biosrc.AppendMenuItem(bioSourceAudioDb ? MF_CHECKED : MF_STRING, 713, "theaudiodb.com");
    m_biosrc.AppendMenuItem(musicBrainzSource ? MF_CHECKED : MF_STRING, 715, "MusicBrainz");
    m_biosrc.AppendMenuSeparator();
    m_biosrc.AppendMenuItem(MF_STRING, 101, "Last.fm API Key (Optional)...");
    m_biosrc.AppendTo(m, MF_STRING, "Metadata Sources");

        m.AppendMenuSeparator();

    const m_update = window.CreatePopupMenu();
    m_update.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 400, "Update Artist Images");
    m_update.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 601, "Refresh Biography");
    m_update.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 3, "Refresh Artist Data");
    m_update.AppendTo(m, MF_STRING, "Update Artist Data");

    const m_style = window.CreatePopupMenu();
    m_style.AppendMenuItem(MF_STRING, 106, "Full Layout (Images + Gallery)");
    m_style.AppendMenuItem(MF_STRING, 108, "Minimalist Mode (Name + Image)");
    m_style.AppendMenuItem(MF_STRING, 604, "Text Only (No Background)");
    m_style.AppendMenuItem(MF_STRING, 606, "Text with Blurred Background");
    m.AppendMenuSeparator();
        
    let checkIdx = 106;
    if (minimalistMode) checkIdx = 108;
    else if (textMode) checkIdx = blurInTextMode ? 606 : 604;
    m_style.CheckMenuRadioItem(106, 606, checkIdx);
  
    // Gallery menu 
    const m_gallery = window.CreatePopupMenu();
    m_gallery.AppendMenuItem(enableGallery ? MF_CHECKED : MF_STRING, 26, "Enable Image Gallery");
    m_gallery.AppendMenuSeparator();
    m_gallery.AppendMenuItem(enableSlideshow ? MF_CHECKED : MF_STRING, 780, "Enable Gallery Slideshow");
    m_gallery.AppendMenuSeparator();
    m_gallery.AppendMenuItem(enableImageCrossfade ? MF_CHECKED : MF_STRING, 47, "Enable Image Cross-fade");
    m_gallery.AppendMenuItem(showImageSourceBadge ? MF_CHECKED : MF_STRING, 795, "Show Image Source Badge");
    m_gallery.AppendMenuItem(MF_STRING, 46, "Slideshow Duration (" + galleryAutoCycleInterval + "s)...");
    m_gallery.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 58, "Per-Artist Image Limit...");
    m_gallery.AppendMenuSeparator();
    m_gallery.AppendMenuItem(MF_STRING, 57, "Set Top Padding (" + imageTopPadding + "px)...");
    if (imageMode === 1 || imageMode === 2 || imageMode === 5) m_gallery.AppendMenuItem(MF_GRAYED, 0, "   (Padding disabled in this mode)");

    if (enableGallery) {
        if (blacklist[artist] && blacklist[artist].length > 0) m_gallery.AppendMenuItem(MF_STRING, 35, "Clear Blacklist for " + artist);
        // Sits with the other blacklist entries rather than beside "Blacklist current image", which is
        // only offered when the cursor is still over the image — i.e. rarely after a blacklisting.
        if (blacklistUndoStack.length > 0) m_gallery.AppendMenuItem(MF_STRING, 36, "Undo Last Blacklist");
    }
    // Bulk reset for a gallery full of unwanted pictures. Wipes the cached images for THIS artist only
    // and re-scrapes; the cached biography / metadata stays, unlike Refresh Artist Data.
    m_gallery.AppendMenuItem(artist ? MF_STRING : MF_GRAYED, 617, "Remove All Cached Images (This Artist)");
    m_gallery.AppendMenuSeparator();
    
    // "Set Current Image as Default" is registered with the other image-only actions directly
    // above (25.5). "Clear Default Image" intentionally stays here.
    if (artist && artistDefaultImages[artist.toLowerCase()]) m_gallery.AppendMenuItem(MF_STRING, 794, "Clear Default Image");

    m_gallery.AppendMenuItem(showScalingButton ? MF_CHECKED : MF_STRING, 65, "Show Image Scaling Button");
    m_gallery.AppendMenuItem(autoHideControls ? MF_CHECKED : MF_STRING, 66, "Auto-hide Gallery Controls");

    m_gallery.AppendMenuSeparator();
    
    m_gallery.AppendMenuItem(MF_STRING, 50, "Fit (Letterbox)");
    m_gallery.AppendMenuItem(MF_STRING, 51, "Fill (Crop Center)");
    m_gallery.AppendMenuItem(MF_STRING, 52, "Fill (Crop Top)");
    m_gallery.AppendMenuItem(MF_STRING, 53, "Full Width (No crop)");
    m_gallery.AppendMenuItem(MF_STRING, 54, "Fit + Blurred Letterbox");
    m_gallery.AppendMenuItem(MF_STRING, 59, "Full Panel (Cover)");
    m_gallery.AppendMenuSeparator();
    const m_preset = window.CreatePopupMenu();
    for (let i = 0; i < FIXED_HEIGHT_PRESETS.length; i++) {
        const px = FIXED_HEIGHT_PRESETS[i];
        m_preset.AppendMenuItem((fixedImageHeight && imageHeightFixedVal === px) ? MF_CHECKED : MF_STRING, 800 + i, 'Fixed ' + px + 'px');
    }
    m_preset.AppendMenuSeparator();
    m_preset.AppendMenuItem(MF_STRING, 56, "Custom...");
    m_preset.AppendTo(m_gallery, MF_STRING, "Preset Height");
    // "Fixed Image Height" moved here from the Gallery menu (22.0).
    m_gallery.AppendMenuItem(fixedImageHeight ? MF_CHECKED : MF_STRING, 55, "Fixed Image Height");
    m_gallery.CheckMenuRadioItem(50, 54, imageMode <= 4 ? 50 + imageMode : 54);
    m_gallery.CheckMenuItem(59, imageMode === 5);
    // return m_gallery;

    m_gallery.AppendTo(m, MF_STRING, "Gallery");
    
    showFilmstripMenu(m);

    m.AppendMenuSeparator();

    const m_fonts = window.CreatePopupMenu();
    m_fonts.AppendMenuItem(MF_STRING, 750, fontMenuLabel("Artist Name", fontName));
    m_fonts.AppendMenuItem(MF_STRING, 751, fontMenuLabel("Section Label", fontLabel));
    m_fonts.AppendMenuItem(MF_STRING, 752, fontMenuLabel("Body Text", fontBody));
    m_fonts.AppendMenuItem(MF_STRING, 753, fontMenuLabel("Genre Tags", fontTags));
    m_fonts.AppendMenuItem(MF_STRING, 754, fontMenuLabel("Icon", fontIcon));
    m_fonts.AppendMenuItem(MF_STRING, 755, fontMenuLabel("Bold Icon", fontIconBold));
    m_fonts.AppendMenuItem(MF_STRING, 756, fontMenuLabel("Dropdown Icon", fontDropdownIcon));
    m_fonts.AppendMenuSeparator();
    m_fonts.AppendMenuItem(MF_STRING, 757, "Reset Fonts to Default");
    m_fonts.AppendTo(m, MF_STRING, "Fonts");

    // "Metadata Display" now lives at the top level of the context menu (23.0).
    const m_metaDisplay = window.CreatePopupMenu();
    showMetadataDisplayMenu(m_metaDisplay);
    m_metaDisplay.AppendTo(m, MF_STRING, "Display");

    const m_ui = window.CreatePopupMenu();
    showVisibilityMenu(m_ui);
    showVisualsMenu(m_ui);
    m_ui.AppendMenuItem(usePlaceholderArt ? MF_CHECKED : MF_STRING, 614, "Enable Album Art Placeholder");
    m_style.AppendTo(m_ui, MF_STRING, "Layout Style");
    m_ui.AppendTo(m, MF_STRING, "UI");
    
    const m_posbtn = window.CreatePopupMenu();
    m_posbtn.AppendMenuItem(MF_STRING, 660, "Top Left");
    m_posbtn.AppendMenuItem(MF_STRING, 661, "Top Right");
    m_posbtn.AppendMenuItem(MF_STRING, 662, "Bottom Left");
    m_posbtn.AppendMenuItem(MF_STRING, 663, "Bottom Right");
    m_posbtn.CheckMenuRadioItem(660, 663, 660 + scalingBtnPos);
    m_posbtn.AppendTo(m_ui, MF_STRING, "Button Position");

    m.AppendMenuSeparator();

    const m_tagging = window.CreatePopupMenu();
    showMetadataMenu(m_tagging, hasSelection, isMetadataBlacklisted, trackArtist, hasRedirect);
    m_tagging.AppendTo(m, MF_STRING, "Metadata");

    m.AppendMenuSeparator();

    const m_sys = window.CreatePopupMenu();
    showSystemMenu(m_sys, metadb, trackArtist, hasRedirect);
    m_sys.AppendTo(m, MF_STRING, "System");
    
    const ret = m.TrackPopupMenu(x, y);
    // Debug menu handlers
    if (ret === 9000) { window.EditScript(); return; }
    else if (ret === 9001) { window.Reload(false); return; }
    else if (ret === 9002) { window.Reload(true); return; }
    switch(ret) {
        case 1: followSelection = false; window.SetProperty('LastFM.FollowSelection', false); on_playback_new_track(fb.GetNowPlaying()); break;
        case 2: followSelection = true; window.SetProperty('LastFM.FollowSelection', true); on_item_focus_change(); break;
        case 3: if (artist) forceRefreshArtistData(artist); break;
        case 601: if (artist) refreshArtistBiography(artist); break;
        case 700: showBioSources = !showBioSources; window.SetProperty('LastFM.ShowBioSources', showBioSources); rebuildCombinedBio(); updateTotalHeight(); window.Repaint(); break;
        case 710: bioSourceDeezer = !bioSourceDeezer; window.SetProperty('LastFM.BioSource.Deezer', bioSourceDeezer); applyBioSourceChange(); break;
        case 711: bioSourceLastfm = !bioSourceLastfm; window.SetProperty('LastFM.BioSource.Lastfm', bioSourceLastfm); applyBioSourceChange(); break;
        case 712: bioSourceWikipedia = !bioSourceWikipedia; window.SetProperty('LastFM.BioSource.Wikipedia', bioSourceWikipedia); applyBioSourceChange(); break;
        case 713: bioSourceAudioDb = !bioSourceAudioDb; window.SetProperty('LastFM.BioSource.AudioDb', bioSourceAudioDb); applyBioSourceChange(); break;
        case 715: musicBrainzSource = !musicBrainzSource; window.SetProperty('LastFM.BioSource.MusicBrainz', musicBrainzSource); applyBioSourceChange(); break;
        case 400: // Image re-scan for every enabled source, cache-preserving
            if (artist) {
                if (!textMode) triggerScraping(artist, true, true);
                if (bioSourceAudioDb || audioDbImageEnabled) requestAudioDbBio(artist, true, true);
                if (fanartImageEnabled) {
                    requestMusicBrainz(artist, true, true);
                    requestFanartImages(artist, true, true);
                }
            }
            break;
        case 40: // Redirect Artist
            const customArtist = utils.InputBox(window.ID, "Enter artist name to scrape:", "Manual Metadata Search", artist, false);
            if (customArtist) {
            if (trackArtist && customArtist.toLowerCase() !== trackArtist.toLowerCase()) {
                const confirm = utils.MessageBox(
                    "Do you want to permanently redirect '" + trackArtist + "' to '" + customArtist + "'?",
                    "Artist Redirect",
                    MessageBoxButtons.YesNo,
                    MessageBoxIcon.Question,
                    MessageBoxDefaultButton.Button1,
                    "",
                    window.ID);
                if (confirm === DialogResult.Yes) { artistRedirects[trackArtist.toLowerCase()] = customArtist; saveRedirects(); } //
            } //
            updateArtist(customArtist, true);
            }
            break;
        case 5: writeTagsToTrack(); break; // Write Genre Tags to Track Metadata
        case 9: enableBlurredBackground = !enableBlurredBackground; window.SetProperty('LastFM.EnableBlurredBackground', enableBlurredBackground); updateBlurredImage(); window.Repaint(); break;
        case 11: enableBackgroundOverlay = !enableBackgroundOverlay; window.SetProperty('LastFM.EnableBackgroundOverlay', enableBackgroundOverlay); window.Repaint(); break;
        case 13:
            useAlbumArtBlurSource = !useAlbumArtBlurSource;
            window.SetProperty('LastFM.UseAlbumArtAsBlurSource', useAlbumArtBlurSource);
            if (useAlbumArtBlurSource) fetchPlaceholder(metadb, 0);
            updateBlurredImage();
            window.Repaint();
            break;
        case 15: browseArtistFolder(); break;
        case 10021: requestAssetsInstall_(false); break;
        case 16: showGenreTags = !showGenreTags; window.SetProperty('LastFM.ShowGenreTags', showGenreTags); updateTotalHeight(); window.Repaint(); break;
        case 17: showFoundedIn = !showFoundedIn; window.SetProperty('LastFM.ShowFoundedIn', showFoundedIn); updateTotalHeight(); window.Repaint(); break;
        case 18: showYearsActive = !showYearsActive; window.SetProperty('LastFM.ShowYearsActive', showYearsActive); updateTotalHeight(); window.Repaint(); break;
        case 19: showTopTracks = !showTopTracks; window.SetProperty('LastFM.ShowTopTracks', showTopTracks); updateTotalHeight(); window.Repaint(); break;
        case 23:
            showTopAlbums = !showTopAlbums;
            window.SetProperty('LastFM.ShowTopAlbums', showTopAlbums);
            // A keyless page parsed while this section was hidden still has a valid (or empty) album
            // list cached; when nothing is on screen, fetch the page now and fall back to Deezer.
            if (showTopAlbums && artist && !topAlbums.length && !isApiKeyConfigured()) {
                triggerScraping(artist, true);
                requestDeezerTopAlbums(artist);
            }
            updateTotalHeight();
            window.Repaint();
            break;
        case 25: topAlbumNamesRight = !topAlbumNamesRight; window.SetProperty('LastFM.TopAlbumNamesRight', topAlbumNamesRight); updateTotalHeight(); window.Repaint(); break;
        case 21: showBirthday = !showBirthday; window.SetProperty('LastFM.ShowBirthday', showBirthday); updateTotalHeight(); window.Repaint(); break;
        case 22: showAge = !showAge; window.SetProperty('LastFM.ShowAge', showAge); updateTotalHeight(); window.Repaint(); break;
        case 26: enableGallery = !enableGallery; window.SetProperty('LastFM.EnableGallery', enableGallery); updateTotalHeight(); window.Repaint(); break;
        case 30: swapTracksAndBio = !swapTracksAndBio; window.SetProperty('LastFM.SwapTracksAndBio', swapTracksAndBio); updateTotalHeight(); window.Repaint(); break; 
        case 108: minimalistMode = true; textMode = false; window.SetProperty('LastFM.MinimalistMode', true); window.SetProperty('LastFM.TextMode', false); updateTotalHeight(); window.Repaint(); break;
        case 85: // Toggle Artist Blacklist
            if (artist) {
                const lowA = artist.toLowerCase();
                if (artistMetadataBlacklist[lowA]) {
                    delete artistMetadataBlacklist[lowA];
                    saveArtistMetadataBlacklist();
                    updateArtist(artist, true);
                } else {
                    const confirm = utils.MessageBox("Are you sure you want to blacklist '" + artist + "'?\n\nMetadata and images for this artist will no longer be shown in this panel.", "Blacklist Artist", MessageBoxButtons.YesNo, MessageBoxIcon.Question, MessageBoxDefaultButton.Button1, "", window.ID);
                    if (confirm === DialogResult.Yes) {
                        artistMetadataBlacklist[lowA] = true;
                        saveArtistMetadataBlacklist();
                        updateArtist(artist, true);
                    }
                }
            }
            break;
        case 32: deactivateOnInvisibility = !deactivateOnInvisibility; window.SetProperty('LastFM.DeactivateOnInvisibility', deactivateOnInvisibility); break;
        case 33: showFullBiography = !showFullBiography; window.SetProperty('LastFM.ShowFullBiography', showFullBiography); updateArtist(artist, true); break;
        case 34: blacklistCurrentImage(); break;
        case 35: if (blacklist[artist]) { delete blacklist[artist]; saveBlacklist(); updateArtist(artist, false, null, true); } break;
        case 36: undoLastBlacklist(); break;
        case 42: if (trackArtist) { delete artistRedirects[trackArtist.toLowerCase()]; saveRedirects(); updateArtist(trackArtist, true); } break; // Clear Redirect
        case 48: writeCountryToTags(); break;
        case 49:
            const manualCode = utils.InputBox(window.ID, "Enter 2-letter ISO country code (e.g., US, GB, JP):", "Manual Country Entry", artistCountryCodes[artist.toLowerCase()] || "", false);
            if (manualCode !== null) {
                const cleanCode = manualCode.trim().toUpperCase();
                if (cleanCode.length === 2 || cleanCode === "") {
                    if (cleanCode === "") delete artistCountryCodes[artist.toLowerCase()];
                    else artistCountryCodes[artist.toLowerCase()] = cleanCode;
                    saveCountryCodes();
                    updateFlag(metadb);
                    writeCountryToTags(); // Write immediately to selected tracks
                    window.Repaint();
                } else {
                    fb.ShowPopupMessage("Please enter a valid 2-letter ISO code.", "Invalid Input");
                }
            }
            break;
        case 55: fixedImageHeight = !fixedImageHeight; window.SetProperty('LastFM.FixedImageHeight', fixedImageHeight); updateTotalHeight(); window.Repaint(); break;
        case 56:
            const hValFixed = utils.InputBox(window.ID, "Enter image height in pixels:", "UI Settings", imageHeightFixedVal, false);
            if (hValFixed !== null) applyFixedImageHeight(hValFixed);
            break;
        case 57:
            const padVal = utils.InputBox(window.ID, "Enter image top padding in pixels:", "UI Settings", imageTopPadding, false);
            if (padVal !== null) { imageTopPadding = Math.max(0, parseInt(padVal) || 0); window.SetProperty('LastFM.ImageTopPadding', imageTopPadding); updateTotalHeight(); window.Repaint(); }
            break;
        case 58:
            const artistLimit = utils.InputBox(window.ID, "Enter maximum images for '" + artist + "':", "Per-Artist Limit", getArtistImageLimit(artist), false);
            if (artistLimit !== null) { setArtistImageLimit(artist, parseInt(artistLimit) || galleryLimit); updateArtist(artist, false, null, true, true); }
            break;
        case 43: // Set Custom Artist Image
        const imgPath = utils.FilePicker("Select Artist Image", "", "Image Files|*.jpg;*.jpeg;*.png;*.gif;*.bmp;*.webp", 0, window.ID);
        if (imgPath) {
            try {
                const artistFolder = getImageArtistFolderPath(artist);
                if (!utils.IsDirectory(artistFolder)) {
                    utils.CreateFolder(artistFolder);
                }
                const imageId = "local_" + Date.now();
                const destPath = artistFolder + imageId + ".jpg";

                utils.CopyFile(imgPath, destPath);
                debugLog("Custom image copied to cache: " + destPath);

                albumArtGallerySelected = false;
                loadGallery();
                galleryIndex = artistImagePaths.indexOf(destPath);
                if (galleryIndex === -1) galleryIndex = 0;

                const loadId = ++currentImageLoadId;
                gdi.LoadImageAsyncV2(window.ID, destPath).then(image => {
                    if (image) setImageAndRefresh(image, loadId);
                }).catch(e => debugLog("Error loading image: " + e));

            } catch (e) {
                fb.ShowPopupMessage("Error adding custom image: " + e, "Last.fm Artist Display"); //
            }
        }
        break;
        case 44: deleteCurrentImage(); break; // Delete Current Image
        case 793: setCurrentImageAsDefault(); break;
        case 794: clearArtistDefaultImage(); break;
        case 46: 
            const cycleVal = utils.InputBox(window.ID, "Enter auto-cycle interval in seconds (0 to disable):", "Gallery Auto-Cycle", galleryAutoCycleInterval, false);
            if (cycleVal !== null) { galleryAutoCycleInterval = parseInt(cycleVal) || 0; window.SetProperty('LastFM.GalleryAutoCycleInterval', galleryAutoCycleInterval); startGalleryCycleTimer(); }
            break;
        case 700: generateArtistSampler(fb.GetLibraryItems(), "Media Library"); break;
        case 701: generateArtistSampler(plman.GetPlaylistItems(plman.ActivePlaylist), plman.GetPlaylistName(plman.ActivePlaylist)); break;
        case 99: debugMode = !debugMode; window.SetProperty('Debug: Mode', debugMode); window.Repaint(); break;
        case 101: 
            const newKey = utils.InputBox(window.ID, "Enter your Last.fm API Key:", "Last.fm Settings", apiKey === "YOUR_API_KEY_HERE" ? "" : apiKey, false); // Set Last.fm API Key
            if (newKey !== null) {
                apiKey = newKey;
                window.SetProperty('LastFM.APIKey', apiKey);
                window.Reload();
            }
            break;
        case 102: startAutoScrape(false); break;
       case 103:
            const scrapeVal = utils.InputBox(window.ID, "Enter delay between artists in seconds (1-60):", "Auto-Scrape Settings", autoScrapeDelay, false);
            if (scrapeVal !== null) { autoScrapeDelay = parseInt(scrapeVal) || 5; window.SetProperty('LastFM.AutoScrapeDelay', autoScrapeDelay); }
            break;
        case 600: enableAutoScroll = !enableAutoScroll; window.SetProperty('LastFM.EnableAutoScroll', enableAutoScroll); startAutoScrollTask(); break;
        case 601:
            const speedVal = utils.InputBox(window.ID, "Enter scroll speed (0.1 to 5.0 pixels/frame):", "Auto-scroll Speed", autoScrollSpeed, false);
            if (speedVal !== null) { autoScrollSpeed = parseFloat(speedVal) || 0.5; window.SetProperty('LastFM.AutoScrollSpeed', autoScrollSpeed); }
            break;
        case 602:
            const delayVal = utils.InputBox(window.ID, "Enter start delay in seconds:", "Auto-scroll Delay", autoScrollDelay, false);
            if (delayVal !== null) { autoScrollDelay = parseInt(delayVal) || 3; window.SetProperty('LastFM.AutoScrollDelay', autoScrollDelay); }
            break;
        case 106: textMode = false; minimalistMode = false; blurInTextMode = false; window.SetProperty('LastFM.TextMode', false); window.SetProperty('LastFM.MinimalistMode', false); window.SetProperty('LastFM.BlurInTextMode', false); updateLayout(); formatBio(); updateTotalHeight(); updateArtist(artist, true); break;
        case 604: textMode = true; minimalistMode = false; blurInTextMode = false; window.SetProperty('LastFM.TextMode', true); window.SetProperty('LastFM.MinimalistMode', false); window.SetProperty('LastFM.BlurInTextMode', false); updateLayout(); formatBio(); updateTotalHeight(); updateArtist(artist, true); break;
        case 606: textMode = true; minimalistMode = false; blurInTextMode = true; window.SetProperty('LastFM.TextMode', true); window.SetProperty('LastFM.MinimalistMode', false); window.SetProperty('LastFM.BlurInTextMode', true); updateLayout(); formatBio(); updateTotalHeight(); updateArtist(artist, true); break;
        case 605: showScrollProgress = !showScrollProgress; window.SetProperty('LastFM.ShowScrollProgress', showScrollProgress); window.Repaint(); break;
        case 105: stopAutoScrape(); break;
        case 107: compactMode = !compactMode; window.SetProperty('LastFM.CompactMode', compactMode); updateLayout(); formatBio(); updateTotalHeight(); window.Repaint(); break;
        case 10:
            // This is for blurred background opacity, not crossfade. //
            const bOpacity = utils.InputBox(window.ID, "Enter blurred background opacity (0-255):", "Opacity", blurredBackgroundOpacity, false);
            if (bOpacity !== null) { blurredBackgroundOpacity = parseInt(bOpacity) || 80; window.SetProperty('LastFM.BlurredBackgroundOpacity', blurredBackgroundOpacity); window.Repaint(); }
            break;
        case 14:
            const bRadius = utils.InputBox(window.ID, "Enter blur intensity (2-254):", "Blur Radius", blurredBackgroundRadius, false);
            if (bRadius !== null) { blurredBackgroundRadius = parseInt(bRadius) || 50; window.SetProperty('LastFM.BlurredBackgroundRadius', blurredBackgroundRadius); updateBlurredImage(); window.Repaint(); }
            break;
        case 12:
            const oOpacity = utils.InputBox(window.ID, "Enter overlay opacity (0-255):", "Opacity", backgroundOverlayOpacity, false);
            if (oOpacity !== null) { backgroundOverlayOpacity = parseInt(oOpacity) || 120; window.SetProperty('LastFM.BackgroundOverlayOpacity', backgroundOverlayOpacity); window.Repaint(); }
            break;
        case 47: enableImageCrossfade = !enableImageCrossfade; window.SetProperty('LastFM.EnableImageCrossfade', enableImageCrossfade); window.Repaint(); break;
        case 795: showImageSourceBadge = !showImageSourceBadge; window.SetProperty('LastFM.ShowImageSourceBadge', showImageSourceBadge); window.Repaint(); break;
        case 50: setImageMode(0); break;
        case 51: setImageMode(1); break; //
        case 52: setImageMode(2); break;
        case 53: setImageMode(3); break;
        case 54: setImageMode(4); break;
        case 59: setImageMode(5); break;
        case 800: case 801: case 802: case 803: case 804: applyFixedImageHeight(FIXED_HEIGHT_PRESETS[ret - 800]); break;
        case 110: case 111: case 112:
            themeMode = ret - 110;
            window.SetProperty('LastFM.ThemeMode', themeMode);
            if (themeMode === 1) { // Light Theme
                enableBackgroundOverlay = false;
                window.SetProperty('LastFM.EnableBackgroundOverlay', false);
            }
            updateColors();
            window.Repaint();
            break;
        case 113: showLoadingSpinner = !showLoadingSpinner; window.SetProperty('LastFM.ShowLoadingSpinner', showLoadingSpinner); checkLoadingState(); break;
        case 114: hoverAccentEnabled = !hoverAccentEnabled; window.SetProperty('LastFM.HoverAccentColor', hoverAccentEnabled); requestAlbumArtAccent(metadb); window.Repaint(); break;
        case 750: updateFontName(); break;
        case 751: updateFontLabel(); break;
        case 752: updateFontBody(); break;
        case 753: updateFontTags(); break;
        case 754: updateFontIcon(); break;
        case 755: updateFontIconBold(); break;
        case 756: updateFontDropdownIcon(); break;
        case 757: resetFontsToDefault(); break;
        case 120: case 121: case 122: case 123:
            loadingBarPos = ret - 120;
            window.SetProperty('LastFM.LoadingBarPos', loadingBarPos);
            window.Repaint();
            break;
        case 610:
            const c1 = utils.ColourPicker(window.ID, colorLoadingBarTrack !== -1 ? colorLoadingBarTrack : theme.line);
            if (c1 !== colorLoadingBarTrack) { colorLoadingBarTrack = c1; window.SetProperty('LastFM.Color.LoadingBarTrack', c1); window.Repaint(); }
            break;
        case 611:
            const c2 = utils.ColourPicker(window.ID, colorLoadingBarSegment !== -1 ? colorLoadingBarSegment : theme.accent);
            if (c2 !== colorLoadingBarSegment) { colorLoadingBarSegment = c2; window.SetProperty('LastFM.Color.LoadingBarSegment', c2); window.Repaint(); }
            break;
        case 612:
            const c3 = utils.ColourPicker(window.ID, colorScrollProgress !== -1 ? colorScrollProgress : RGB(255, 255, 255));
            if (c3 !== colorScrollProgress) { colorScrollProgress = c3; window.SetProperty('LastFM.Color.ScrollProgress', c3); window.Repaint(); }
            break;
        case 613:
            colorLoadingBarTrack = -1; window.SetProperty('LastFM.Color.LoadingBarTrack', -1);
            colorLoadingBarSegment = -1; window.SetProperty('LastFM.Color.LoadingBarSegment', -1);
            colorScrollProgress = -1; window.SetProperty('LastFM.Color.ScrollProgress', -1);
            window.Repaint();
            break;
        case 901: // Legacy Data Source toggle removed (both sources shown simultaneously)
        case 902:
            window.Repaint();
            break;
        case 614:
            usePlaceholderArt = !usePlaceholderArt;
            window.SetProperty('LastFM.UsePlaceholderArt', usePlaceholderArt);
            if (usePlaceholderArt) {
                if (metadb) fetchPlaceholder(metadb, 0);
            } else {
                clearPlaceholderArt();
                stopPlaceholderTimer();
                if (!textMode && artist) {
                    loadGallery();
                    if (artistImagePaths.length > 0) {
                        if (isAlbumArtGalleryEntry(artistImagePaths[0])) {
                            artistImg = null;
                            updateBlurredImage();
                            updateTotalHeight();
                            updateHeaderLayout();
                            window.Repaint();
                        } else {
                            displayGalleryEntry(0, false);
                        }
                    } else {
                        artistImg = null;
                        updateBlurredImage();
                        updateTotalHeight();
                        updateHeaderLayout();
                        window.Repaint();
                    }
                } else {
                    updateTotalHeight();
                    window.Repaint();
                }
            }
            break;
        case 615:
            useTrackLocalImages = !useTrackLocalImages;
            window.SetProperty('LastFM.UseTrackLocalImages', useTrackLocalImages);
            applyImageSourceChange();
            break;
        case 616:
            // Toggles the Apple Music portrait source. Off means neither the fetch nor the gallery
            // slot, so the panel falls straight back to Deezer / Last.fm / local art.
            applePortraitEnabled = !applePortraitEnabled;
            window.SetProperty('LastFM.ApplePortraitEnabled', applePortraitEnabled);
            applyImageSourceChange();
            break;
        case 618:
            deezerImageEnabled = !deezerImageEnabled;
            window.SetProperty('LastFM.ImageSource.Deezer', deezerImageEnabled);
            applyImageSourceChange();
            break;
        case 619:
            lastfmImageEnabled = !lastfmImageEnabled;
            window.SetProperty('LastFM.ImageSource.Lastfm', lastfmImageEnabled);
            applyImageSourceChange();
            break;
        case 620:
            audioDbImageEnabled = !audioDbImageEnabled;
            window.SetProperty('LastFM.ImageSource.AudioDb', audioDbImageEnabled);
            applyImageSourceChange();
            break;
        case 621:
            // fanart.tv needs a key, so ask for one the first time the source is switched on.
            if (!fanartImageEnabled && !fanartTvApiKey) {
                const faKey = utils.InputBox(window.ID, "fanart.tv needs a free personal API key (see fanart.tv/get-an-api-key):", "fanart.tv API Key", '', false);
                if (faKey === null || !String(faKey).trim()) break;
                fanartTvApiKey = String(faKey).trim();
                window.SetProperty('LastFM.FanartTvApiKey', fanartTvApiKey);
            }
            fanartImageEnabled = !fanartImageEnabled;
            window.SetProperty('LastFM.ImageSource.Fanart', fanartImageEnabled);
            applyImageSourceChange();
            break;
        case 622: {
            const key = utils.InputBox(window.ID, "Enter your fanart.tv API key:", "fanart.tv API Key", fanartTvApiKey, false);
            if (key !== null) {
                fanartTvApiKey = String(key).trim();
                window.SetProperty('LastFM.FanartTvApiKey', fanartTvApiKey);
                if (artist && fanartImageEnabled && fanartTvApiKey) requestFanartImages(artist, true, true);
            }
            break;
        }
        case 617:
            // User-initiated: clear this artist's images and re-scrape from scratch, bypassing the
            // per-artist retry cooldown (which exists for automatic attempts only).
            if (artist) {
                clearArtistImages(artist);
                if (!textMode) loadGallery();
                resetScrapeCooldown(artist);
                if (!textMode) triggerScraping(artist, true, true);
                window.Repaint();
            }
            break;
        case 65:
            showScalingButton = !showScalingButton;
            window.SetProperty('LastFM.ShowImageScalingButton', showScalingButton);
            window.Repaint();
            break;
        case 66:
            autoHideControls = !autoHideControls;
            window.SetProperty('LastFM.AutoHideGalleryControls', autoHideControls);
            if (!autoHideControls) controlFadeAlpha = 255;
            lastPanelActivity = Date.now();
            updateControlFade();
            window.Repaint();
            break;
        case 660: case 661: case 662: case 663:
            scalingBtnPos = ret - 660;
            window.SetProperty('LastFM.ScalingButtonPos', scalingBtnPos);
            window.Repaint();
            break;
        case 670: setFilmstripMode(0); break;
        case 671: setFilmstripMode(1); break;
        case 672: setFilmstripMode(2); break;
        case 673: setFilmstripMode(3); break;
        case 674: setFilmstripMode(4); break;
        case 675: setFilmstripMode(5); break;
        case 680: setFilmstripShape(0); break;
        case 681: setFilmstripShape(1); break;
        case 685: setFilmstripOverlayPos(0); break;
        case 686: setFilmstripOverlayPos(1); break;
        case 687: setFilmstripOverlayPos(2); break;
        case 688: setFilmstripOverlayPos(3); break;
        case 690: filmstripFillWidth = !filmstripFillWidth; window.SetProperty('LastFM.FilmstripFillWidth', filmstripFillWidth); filmstripScroll = 0; updateTotalHeight(); window.Repaint(); break;
        case 691: filmstripFill = !filmstripFill; window.SetProperty('LastFM.FilmstripFill', filmstripFill); window.Repaint(); break;
        case 720: topTracksLayout = 0; window.SetProperty('LastFM.TopTracksLayout', 0); updateTotalHeight(); window.Repaint(); break;
        case 721: topTracksLayout = 1; window.SetProperty('LastFM.TopTracksLayout', 1); updateTotalHeight(); window.Repaint(); break;
        case 722: topTracksLayout = 2; window.SetProperty('LastFM.TopTracksLayout', 2); updateTotalHeight(); window.Repaint(); break;
        case 760: case 761: case 762:
            topAlbumsPosition = ret - 760;
            window.SetProperty('LastFM.TopAlbumsPosition', topAlbumsPosition);
            updateTotalHeight(); window.Repaint();
            break;
        case 730: textAlign = 0; window.SetProperty('LastFM.TextAlign', 0); updateHeaderLayout(); window.Repaint(); break;
        case 731: textAlign = 1; window.SetProperty('LastFM.TextAlign', 1); updateHeaderLayout(); window.Repaint(); break;
        case 732: textAlign = 2; window.SetProperty('LastFM.TextAlign', 2); updateHeaderLayout(); window.Repaint(); break;
        case 733: headerAlign = -1; window.SetProperty('LastFM.HeaderAlign', -1); updateHeaderLayout(); window.Repaint(); break;
        case 734: headerAlign = 0; window.SetProperty('LastFM.HeaderAlign', 0); updateHeaderLayout(); window.Repaint(); break;
        case 735: headerAlign = 1; window.SetProperty('LastFM.HeaderAlign', 1); updateHeaderLayout(); window.Repaint(); break;
        case 736: headerAlign = 2; window.SetProperty('LastFM.HeaderAlign', 2); updateHeaderLayout(); window.Repaint(); break;
        case 790: {
            const ttVal = utils.InputBox(window.ID, "Enter maximum top tracks to display (1-20):", "Top Tracks Limit", topTracksLimit, false);
            if (ttVal !== null) {
                topTracksLimit = Math.max(1, Math.min(20, parseInt(ttVal) || 10));
                window.SetProperty('LastFM.TopTracksLimit', topTracksLimit);
                updateTotalHeight();
                window.Repaint();
            }
            break;
        }
        case 791: {
            const taVal = utils.InputBox(window.ID, "Enter maximum top albums to display (1-5):", "Top Albums Limit", topAlbumsLimit, false);
            if (taVal !== null) {
                topAlbumsLimit = Math.max(1, Math.min(5, parseInt(taVal) || 3));
                window.SetProperty('LastFM.TopAlbumsLimit', topAlbumsLimit);
                updateTotalHeight();
                window.Repaint();
            }
            break;
        }
        case 792: topAlbumCenter = !topAlbumCenter; window.SetProperty('LastFM.TopAlbumCenter', topAlbumCenter); window.Repaint(); break;
        case 780: enableSlideshow = !enableSlideshow; window.SetProperty('LastFM.EnableSlideshow', enableSlideshow); startGalleryCycleTimer(); window.Repaint(); break;
        case 676: {
            const sz = utils.InputBox(window.ID, "Enter thumbnail size in pixels (32-160):", "Filmstrip", filmstripThumbSize, false);
            if (sz !== null) {
                filmstripThumbSize = Math.max(32, Math.min(160, parseInt(sz) || 64));
                window.SetProperty('LastFM.FilmstripThumbSize', filmstripThumbSize);
                filmstripScroll = 0;
                loadFilmstripThumbs();
                updateTotalHeight(); // Recompute the band thickness so the new size takes effect immediately.
                window.Repaint();
            }
            break;
        }
    }

    return true;
}

// Callback function for when system colors change.
function on_colours_changed() {
    updateColors();
    window.Repaint(); //
}

// Callback function for script unloading. Clears all active timers.
function on_script_unload() {
    if (smoothScrollTimer) window.ClearInterval(smoothScrollTimer);
    if (galleryFadeTimer) window.ClearInterval(galleryFadeTimer); // Clear fade timer
    if (imgAnimTimer) window.ClearInterval(imgAnimTimer);
    if (loadingTimer) window.ClearInterval(loadingTimer);
    if (autoScrapeTimer) { window.ClearInterval(autoScrapeTimer); window.ClearTimeout(autoScrapeTimer); }
    if (focusTimer) window.ClearTimeout(focusTimer);
    if (scalingToastTimer) window.ClearInterval(scalingToastTimer);
    if (uiFadeTimer) window.ClearInterval(uiFadeTimer);
    if (bioFlagTimer) window.ClearTimeout(bioFlagTimer);
    bioFlagTimer = null;
    // The gallery slideshow interval keeps firing gdi.LoadImageAsyncV2(window.ID, ...) against a
    // disposed panel after Reload() / Configure-apply, so stop it like every other timer.
    stopGalleryCycleTimer();
    // Drain a pending ★ index write synchronously. The publish write is debounced by 400 ms, so
    // simply clearing the timer would silently drop any update produced in the last fraction of a
    // second before reload / Configure-apply / exit — and 2nd Playlist, whose stamp poll is the only
    // delivery path, would not see it until the next scrape.
    writeTopTracksIndexNow();
    if (topTracksPublishTimer) window.ClearTimeout(topTracksPublishTimer);
    topTracksPublishTimer = null;
    if (resolveHandlesTimer) window.ClearTimeout(resolveHandlesTimer);
    resolveHandlesTimer = null;
    if (galleryReloadTimer) window.ClearTimeout(galleryReloadTimer);
    galleryReloadTimer = null;
    for (const stage of refreshImageStaging.values()) {
        if (stage.timer) window.ClearTimeout(stage.timer);
        stage.timer = null;
    }
    for (let i = 0; i < httpRetryTimers.length; i++) window.ClearTimeout(httpRetryTimers[i].timer);
    httpRetryTimers = [];
    lastfmApiLimiter.clear();
    lastfmWebLimiter.clear();
    appleApiLimiter.clear();
    appleWebLimiter.clear();
    musicBrainzLimiter.clear();
    fanartLimiter.clear();
    // Drop in-flight library matches. The Worker's own library snapshot goes with terminate() below.
    pendingLibraryMatches.clear();
    artistDataCacheWritten.clear();
    deezerCacheMemo.clear();
    appleDataMemo.clear();
    invalidateBioFormat();
    // Reset the Last.fm block breaker and the per-artist scrape throttle: both are session state and
    // a Reload() should get a fresh chance at the host.
    lastfmBlockStreak = 0;
    lastfmBlockedUntil = 0;
    lastfmBlockUrls.clear();
    deadLastfmHashes.clear();
    scrapeAttemptTimes.clear();
    if (g_parseWorker) { try { g_parseWorker.terminate(); } catch (e) {} g_parseWorker = null; }
    pendingParseRequests.clear();
    pendingCacheReads.clear();
    cacheReadById.clear();
    musicBrainzPending.clear();
    audioDbBioPending.clear();
    fanartPending.clear();
    // Release top-album resources on unload.
    topAlbums = [];
    topAlbumArtImgs = {};
    stopPlaceholderTimer();
    flagExistenceCache.clear();
    thumbCache.clear();
    thumbCacheSize = 0;
    clearCircularThumbs();
    // Drop the cached GDI fonts too. There is no font release API, so nulling the last reference
    // is what reclaims them - this block otherwise leaves a full set behind on a Configure-apply
    // reload, which is exactly when the Windows font ceiling is most likely to be reached.
    for (const k in fonts) {
        if (Object.prototype.hasOwnProperty.call(fonts, k)) fonts[k] = null;
    }
    stopGalleryCycleTimer();
    // Abort in-flight requests and downloads, then drop their bookkeeping so no late result can
    // resurrect it.
    for (const record of activeHttpTasks.values()) {
        if (record.task) { try { record.task.Abort(); } catch (e) { /* already settled */ } }
    }
    activeHttpTasks.clear();
    httpRequestQueue = [];
    activeHttpRequests = 0;
    imageDownloadQueue = [];
    for (const p in activeImageDownloads) {
        const entry = activeImageDownloads[p];
        if (entry && entry.task) { try { entry.task.Abort(); } catch (e) { /* already settled */ } }
        delete activeImageDownloads[p];
    }
    activeImageDownloadCount = 0;
    for (const p in albumArtDownloads) {
        const entry = albumArtDownloads[p];
        if (entry && entry.task) { try { entry.task.Abort(); } catch (e) { /* already settled */ } }
        delete albumArtDownloads[p];
    }
    assetsRunToken++;
    if (assetsDownloadTask) {
        try { assetsDownloadTask.Abort(); } catch (e) { /* already settled */ }
        assetsDownloadTask = null;
    }
    if (assetsExtractTask) {
        try { assetsExtractTask.Abort(); } catch (e) { /* already settled */ }
        assetsExtractTask = null;
    }
    assetsBusy = false;
    assetsPromptPending = false;
    assetsPrompted = false;
    themeAssetsRefreshPending = false;
    cleanupAssetsTemp_();
    invalidateImageCountSnapshot();
    artistIdentityCache.clear();
    artistIdentityOrder.length = 0;
    // Release artist metadata caches (one full API JSON blob per artist).
    artistDataCache = {};
    artistDataCacheOrder.length = 0;
    // Null bitmap/graphics references. measureImg / measureGr are deliberately retained: measureGr
    // holds a live GetGraphics() lock on measureImg for the panel's lifetime (see the declaration),
    // and it is a private measurement surface that is never drawn, so keeping it for the session is
    // cheaper and safer than releasing and re-acquiring it on every text measurement.
    artistImg = null;
    galleryTransitioningImg = null;
    clearPlaceholderArt();
    blurredArtistImg = null;
    flagImg = null;
    if (themeAssetsChannel) { try { themeAssetsChannel.close(); } catch (e) {} themeAssetsChannel = null; }
    window.Tooltip.Deactivate();
}

// Initializes shared state for every background auto-scrape entry point.
function beginAutoScrapeQueue(artists, handles = null) {
    autoScrapeQueue = artists;
    autoScrapeCurrent = 0;
    autoScrapeTotal = artists.length;
    autoScrapeHandles = handles;
    isAutoScraping = true;
    isAutoScrapeStopButtonHovered = false;
}

// Initiates the auto-scraping process for artists in the active playlist or selected tracks.
function startAutoScrape(selectedOnly) {
    if (isAutoScraping) {
        stopAutoScrape();
        return;
    }

    const ap = plman.ActivePlaylist;
    if (ap === -1) {
        fb.ShowPopupMessage("No active playlist found.", "Auto-Scrape Error");
        return;
    }

    // Get either all items in the active playlist or only selected items.
    const handles = selectedOnly ? plman.GetPlaylistSelectedItems(ap) : plman.GetPlaylistItems(ap);
    if (handles.Count === 0) {
        fb.ShowPopupMessage(selectedOnly ? "No tracks selected." : "The active playlist is empty.", "Auto-Scrape");
        return;
    }

    const artistsInPl = [];
    const seen = new Set();
    // Extract unique artists from the handles.
    const tf_artist_first = fb.TitleFormat("$meta(artist,0)");

    for (let i = 0; i < handles.Count; i++) {
        const name = tf_artist_first.EvalWithMetadb(handles[i]);
        if (name && !seen.has(name)) {
            seen.add(name);

// Auto-skip artists that already have images in cache (check both old and new structure)
            const artistFolder = getImageArtistFolderPath(name);
            let cachedImagesCount = 0;
            if (utils.IsDirectory(artistFolder)) {
                cachedImagesCount = utils.Glob(artistFolder + "*.jpg").length;
            }

            if (cachedImagesCount > 0) {
                debugLog("Auto-Scrape: Skipping " + name + " (Images already cached).");
                continue;
            }

            artistsInPl.push({ name: name, handle: handles[i] });
        }
    }

    if (artistsInPl.length === 0) {
        fb.ShowPopupMessage(selectedOnly ? "No unique artists found in selection." : "No artists found in the active playlist.", "Auto-Scrape");
        return;
    }

    beginAutoScrapeQueue(artistsInPl, handles);
    debugLog("Started Auto-Scrape for " + autoScrapeQueue.length + " unique artists.");
    processNextAutoScrape();
}

// Stops the auto-scraping process and clears the queue.
// Also clears the auto-scrape timer.
function stopAutoScrape() {
    isAutoScraping = false;
    autoScrapeHandles = null;
    autoScrapeQueue = [];
    autoScrapeCurrent = 0; // New: Reset progress
    autoScrapeTotal = 0; // New: Reset total
    isAutoScrapeStopButtonHovered = false;
    autoScrapeStopButtonRect.x = 0;
    autoScrapeStopButtonRect.y = 0;
    autoScrapeStopButtonRect.w = 0;
    autoScrapeStopButtonRect.h = 0;
    if (autoScrapeTimer) {
        window.ClearInterval(autoScrapeTimer);
        window.ClearTimeout(autoScrapeTimer);
    }
    autoScrapeTimer = null; //
    debugLog("Auto-Scrape stopped.");
    window.Repaint();
}

function startGalleryCycleTimer() {
    stopGalleryCycleTimer();
    if (deactivateOnInvisibility && !window.IsVisible) return;
    if (enableSlideshow && galleryAutoCycleInterval > 0) { // Slideshow toggle (22.0) + interval
        galleryCycleTimer = window.SetInterval(() => {
            // Skip gallery navigation if panel is hidden and deactivation is enabled
            if (deactivateOnInvisibility && !window.IsVisible) return;
            // Freeze the slideshow while playback is paused.
            if (artistImagePaths.length > 1 && !isAutoScraping && !isDragging && !fb.IsPaused) {
                displayGalleryEntry(galleryIndex + 1, true);
        } //
        }, galleryAutoCycleInterval * 1000);
    }
}

function stopGalleryCycleTimer() {
    if (galleryCycleTimer) {
        window.ClearInterval(galleryCycleTimer);
        galleryCycleTimer = null;
    }
}

// Processes the next artist in the auto-scrape queue.
function processNextAutoScrape() {
    if (!isAutoScraping) return;

    if (autoScrapeTimer) {
        window.ClearInterval(autoScrapeTimer);
        window.ClearTimeout(autoScrapeTimer);
        autoScrapeTimer = null;
    }

    if (autoScrapeQueue.length === 0) {
        fb.ShowPopupMessage("Auto-Scraping completed.", "Success");
        stopAutoScrape();
        return;
    }

    // Prioritize foreground requests: abort if foreground fetch is active
    if (activeHttpRequests > 0 && httpRequestQueue.some(t => t.priority)) {
        debugLog("Auto-Scrape: Yielding to foreground fetch...");
        autoScrapeTimer = window.SetTimeout(processNextAutoScrape, 3000);
        return;
    }

    // Get the next artist from the queue.
    const next = autoScrapeQueue.shift(); // `shift()` removes the first element and returns it.
    // Update the UI with the new artist, forcing an image refresh.
    updateArtist(next.name, false, next.handle, true);
    // Skip placeholder during auto-scrape to keep it fast

    // Set an interval to check if the current artist's data fetching and image downloads are complete.
    autoScrapeTimer = window.SetInterval(() => {
        const activeTasks = activeHttpTasks.size;
        const activeDls = activeImageDownloadCount; // Maintained size of activeImageDownloads

        if (activeTasks === 0 && activeDls === 0) {
            window.ClearInterval(autoScrapeTimer); // Clear the interval, it will be reset by processNextAutoScrape
            
            // If we are auto-scraping to update tags, apply them now that metadata is fetched
            if (isAutoScraping && artist === next.name && tags.length > 0) { // Check if tags are available for the current artist.
                const ap = plman.ActivePlaylist;
                if (ap !== -1) {
                    const sel = autoScrapeHandles || plman.GetPlaylistSelectedItems(ap);
                    // primary-artist key (matches the name processNextAutoScrape scrapes, which
                    // is always multiArtists[0]) and a subset handle list, so no empty {} update
                    // object is ever handed to UpdateFileInfoFromJSON.
                    const tf = fb.TitleFormat("$meta(artist,0)");
                    const toWrite = new FbMetadbHandleList();
                    const updateData = [];
                    const genre = tags.map(normalizeGenreTag).filter(t => t.length > 0).join('; ');
                    let count = 0;
                    if (genre) {
                        for (let i = 0; i < sel.Count; i++) {
                            if (tf.EvalWithMetadb(sel[i]) === next.name) { // Only update tracks by the current artist. //
                                toWrite.Add(sel[i]);
                                updateData.push({ "GENRE": genre });
                                count++;
                            }
                        }
                    }
                    if (count > 0) {
                        try {
                            toWrite.UpdateFileInfoFromJSON(JSON.stringify(updateData));
                            debugLog("Batch Tagger: Automatically wrote tags for " + next.name + " (" + count + " tracks).");
                        } catch (e) {
                            debugLog("Batch Tagger: tag write failed for " + next.name + ": " + e);
                        }
                    } //
                }
            }

            debugLog("Tasks for " + next.name + " finished. Waiting " + autoScrapeDelay + "s...");
            // Set a timeout for the next artist to respect the delay.
            autoScrapeCurrent++; // New: Increment processed count
            autoScrapeTimer = window.SetTimeout(() => {
                processNextAutoScrape();
            }, autoScrapeDelay * 1000);
        } //
    }, 1000);
}

/**
 * Deletes every cached image for one artist — Apple, Deezer, TheAudioDB, fanart.tv and the whole
 * Last.fm gallery — and forgets this session's dead-hash entries for it, so the caller can re-scrape
 * into a clean folder. The cached biography / metadata JSON files are deliberately left alone (that is
 * what Refresh Artist Data clears); this is the targeted fix for a gallery full of unwanted pictures —
 * memes, photographer credits or images of the wrong artist.
 * @param {string} artistName Artist whose images should be removed
 * @returns {number} Number of image files removed
 */
function clearArtistImages(artistName) {
    if (!artistName) return 0;
    // Drop any pending Refresh Artist Data backup too: this action removes every cached image.
    discardRefreshImageStaging(artistName);
    // Cancel queued/in-flight downloads FIRST, so a response that lands mid-clear cannot re-create a
    // file after the folders have been emptied.
    imageDownloadQueue = imageDownloadQueue.filter(q => q.artistName !== artistName);
    const lfmFolder = getImageArtistFolderPath(artistName);
    const deezerFolder = getDeezerImageFolderPath(artistName);
    const appleFolder = getAppleImageFolderPath(artistName);
    const audioDbFolder = getAudioDbImageFolderPath(artistName);
    const fanartFolder = getFanartImageFolderPath(artistName);
    for (const p in activeImageDownloads) {
        if (p.indexOf(lfmFolder) === 0 || p.indexOf(deezerFolder) === 0 || p.indexOf(appleFolder) === 0 ||
            p.indexOf(audioDbFolder) === 0 || p.indexOf(fanartFolder) === 0) {
            releaseTrackedImageDownload(p);
        }
    }

    const folders = [lfmFolder, deezerFolder, appleFolder, audioDbFolder, fanartFolder];
    let removed = 0;
    for (let f = 0; f < folders.length; f++) {
        if (!utils.IsDirectory(folders[f])) continue;
        const files = utils.Glob(folders[f] + "*.jpg");
        for (let i = 0; i < files.length; i++) {
            utils.RemovePath(files[i]);
            removed++;
        }
    }

    // Drop this artist's failed-hash entries: they exist to stop a re-request within the session, but
    // the whole point of this action is to try again from scratch.
    const deadPrefix = artistName.toLowerCase() + '|';
    for (const key of Array.from(deadLastfmHashes)) {
        if (key.indexOf(deadPrefix) === 0) deadLastfmHashes.delete(key);
    }

    invalidateImageCountSnapshot(artistName);
    debugLog('Removed ' + removed + ' cached image(s) for ' + artistName + '.');
    return removed;
}

// Re-fetches the biography from every enabled source without deleting cached images.
function refreshArtistBiography(artistName) {
    if (!artistName) return;
    const artistCacheKey = getArtistIdentity(artistName).cacheKey;
    // Clear cached biography data for this artist in the data cache
    if (artistDataCache[artistCacheKey]) {
        delete artistDataCache[artistCacheKey].bio;
        // Drop the Wikipedia answer as well, so the refresh really re-reads every source
        delete artistDataCache[artistCacheKey].wikiBioAt;
        delete artistDataCache[artistCacheKey].wikiBio;
        // TheAudioDB answer too, so the refresh re-reads that source as well.
        delete artistDataCache[artistCacheKey].audioDbBioAt;
        delete artistDataCache[artistCacheKey].audioDbBio;
        // MusicBrainz metadata too, so the refresh re-reads that source as well.
        delete artistDataCache[artistCacheKey].mbInfoAt;
        delete artistDataCache[artistCacheKey].mbCountry;
        delete artistDataCache[artistCacheKey].mbArea;
        delete artistDataCache[artistCacheKey].mbFounded;
        delete artistDataCache[artistCacheKey].mbYears;
        delete artistDataCache[artistCacheKey].mbTags;
    }
    // Force re-fetch biography from Last.fm and Deezer
    triggerScraping(artistName, false, true); // false = not textMode, true = force refresh
    requestWikipediaBio(artistName, true, true);
    requestAudioDbBio(artistName, true, true);
    requestMusicBrainz(artistName, true, true);
}

// --- Refresh Artist Data: staged image replacement ---
// Refresh used to delete every cached image up front and then re-fetch. When a source was
// unreachable (Last.fm rate limit, no network), the artist ended up with fewer or no images.
// Instead, the old files are moved into a hidden refresh_backup folder inside each source folder
// (the *.jpg globs never see a subfolder). After the refresh settles, a source that delivered at
// least as many new images as it had replaces its old set; otherwise the missing old files are moved
// back, so a refresh can never leave the artist with fewer images than before.
const REFRESH_IMAGE_BACKUP_DIR_NAME = 'refresh_backup';
const REFRESH_IMAGE_SETTLE_POLL_MS = 1000;
const REFRESH_IMAGE_SETTLE_MIN_MS = 3000;
const REFRESH_IMAGE_SETTLE_MAX_MS = 45000;
const refreshImageStaging = new Map(); // artistKey -> { artistName, sources, startedAt, timer }

/** Returns the five per-source image folders of one artist. */
function getArtistImageSourceFolders(artistName) {
    return [
        getImageArtistFolderPath(artistName),
        getDeezerImageFolderPath(artistName),
        getAppleImageFolderPath(artistName),
        getAudioDbImageFolderPath(artistName),
        getFanartImageFolderPath(artistName)
    ];
}

/** Hidden subfolder that holds an artist's old images during a refresh. */
function getRefreshBackupDir(folder) {
    return folder + REFRESH_IMAGE_BACKUP_DIR_NAME + '\\';
}

/** File name without folder. */
function imageFileName(path) {
    return path.substring(path.lastIndexOf('\\') + 1);
}

/** Image id (file name without .jpg), matching the blacklist entries. */
function imageIdFromFileName(name) {
    return name.replace(/\.jpg$/i, '');
}

/**
 * Empties one refresh_backup folder. With restore = true, old images missing from the source folder
 * and not blacklisted are moved back; all other old images are deleted.
 * @param {string} folder Source image folder
 * @param {string} backupDir Hidden backup folder inside the source folder
 * @param {boolean} restore True to move missing old images back
 * @param {Array<string>} artistBlacklist Image ids that must not be restored
 * @returns {{restored: number, dropped: number}}
 */
function resolveRefreshBackupFolder(folder, backupDir, restore, artistBlacklist) {
    const result = { restored: 0, dropped: 0 };
    const backupFiles = utils.Glob(backupDir + "*.jpg");
    if (restore && backupFiles.length && !utils.IsDirectory(folder)) {
        try { utils.CreateFolder(folder); } catch (e) {}
    }
    for (let i = 0; i < backupFiles.length; i++) {
        const file = backupFiles[i];
        const name = imageFileName(file);
        const dest = folder + name;
        const keep = restore && artistBlacklist.indexOf(imageIdFromFileName(name)) === -1 && !utils.IsFile(dest);
        if (keep) {
            try {
                if (utils.RenamePath(file, dest)) {
                    result.restored++;
                    continue;
                }
            } catch (e) {}
            debugLog('Refresh: could not restore ' + file + '; it stays in the backup folder.');
            continue;
        }
        try { utils.RemovePath(file); } catch (e) {}
        result.dropped++;
    }
    if (utils.Glob(backupDir + "*.jpg").length === 0) {
        try { utils.RemovePath(backupDir); } catch (e) {}
    }
    return result;
}

/**
 * Moves every cached image of one artist into its source's refresh_backup folder.
 * A file stays in place if it cannot be moved, so nothing is ever lost.
 * @param {string} artistName Artist to stage
 * @returns {number} Number of staged image files
 */
function stageArtistImagesForRefresh(artistName) {
    if (!artistName) return 0;
    // Finish an earlier pending refresh for this artist first.
    finalizeRefreshImages(artistName);
    const key = artistName.toLowerCase();
    const folders = getArtistImageSourceFolders(artistName);
    const sources = [];
    let staged = 0;
    for (let f = 0; f < folders.length; f++) {
        const folder = folders[f];
        if (!utils.IsDirectory(folder)) continue;
        const files = utils.Glob(folder + "*.jpg");
        if (!files.length) continue;
        const backupDir = getRefreshBackupDir(folder);
        if (!utils.IsDirectory(backupDir)) {
            try { utils.CreateFolder(backupDir); } catch (e) {}
        }
        if (!utils.IsDirectory(backupDir)) {
            debugLog('Refresh: could not create backup folder ' + backupDir + '; keeping images in place.');
            continue;
        }
        let count = 0;
        for (let i = 0; i < files.length; i++) {
            const name = imageFileName(files[i]);
            const dest = backupDir + name;
            try {
                if (utils.RenamePath(files[i], dest)) {
                    count++;
                    staged++;
                }
            } catch (e) {
                debugLog('Refresh: could not stage ' + files[i] + ': ' + e);
            }
        }
        if (count > 0) sources.push({ folder: folder, backupDir: backupDir, count: count });
    }
    if (sources.length) {
        refreshImageStaging.set(key, { artistName: artistName, sources: sources, startedAt: Date.now(), timer: null });
    }
    return staged;
}

/** True while a refresh for this artist still has queued or in-flight requests/downloads. */
function refreshArtistHasPendingWork(artistName) {
    const key = String(artistName || '').toLowerCase();
    const folders = getArtistImageSourceFolders(artistName);
    const isInSourceFolder = path => {
        for (let f = 0; f < folders.length; f++) {
            if (path.indexOf(folders[f]) === 0) return true;
        }
        return false;
    };
    for (const p in activeImageDownloads) {
        if (isInSourceFolder(p)) return true;
    }
    for (let i = 0; i < imageDownloadQueue.length; i++) {
        const q = imageDownloadQueue[i];
        if (String(q.artistName || '').toLowerCase() === key && isInSourceFolder(q.path)) return true;
    }
    for (const record of activeHttpTasks.values()) {
        const td = record.taskData;
        if (td && String(td.artist || '').toLowerCase() === key) return true;
    }
    for (let i = 0; i < httpRequestQueue.length; i++) {
        const td = httpRequestQueue[i].taskData;
        if (td && String(td.artist || '').toLowerCase() === key) return true;
    }
    for (const rec of pendingParseRequests.values()) {
        if (rec && String(rec.reqArtist || '').toLowerCase() === key) return true;
    }
    return false;
}

/** Polls until the refresh has no pending work (or the deadline is hit), then settles the images. */
function scheduleRefreshImageFinalize(artistName) {
    const key = (artistName || '').toLowerCase();
    const stage = refreshImageStaging.get(key);
    if (!stage) return;
    const check = function () {
        if (refreshImageStaging.get(key) !== stage) return;
        const elapsed = Date.now() - stage.startedAt;
        if (elapsed >= REFRESH_IMAGE_SETTLE_MAX_MS ||
            (elapsed >= REFRESH_IMAGE_SETTLE_MIN_MS && !refreshArtistHasPendingWork(stage.artistName))) {
            finalizeRefreshImages(stage.artistName);
            return;
        }
        stage.timer = window.SetTimeout(check, REFRESH_IMAGE_SETTLE_POLL_MS);
    };
    if (stage.timer) { try { window.ClearTimeout(stage.timer); } catch (e) {} }
    stage.timer = window.SetTimeout(check, REFRESH_IMAGE_SETTLE_POLL_MS);
}

/**
 * Settles a staged refresh. Each source that delivered at least as many new images as it had
 * discards its backup; every other source gets its missing old images moved back (union with the
 * new ones), so the artist never ends up with fewer images than before the refresh.
 * @param {string} artistName Artist whose staged refresh should be settled
 */
function finalizeRefreshImages(artistName) {
    const key = (artistName || '').toLowerCase();
    const stage = refreshImageStaging.get(key);
    if (!stage) return;
    refreshImageStaging.delete(key);
    if (stage.timer) { try { window.ClearTimeout(stage.timer); } catch (e) {} stage.timer = null; }
    const artistBlacklist = blacklist[stage.artistName] || [];
    let restored = 0;
    let dropped = 0;
    for (let s = 0; s < stage.sources.length; s++) {
        const src = stage.sources[s];
        const folderFiles = utils.IsDirectory(src.folder) ? utils.Glob(src.folder + "*.jpg") : [];
        const result = resolveRefreshBackupFolder(src.folder, src.backupDir, folderFiles.length < src.count, artistBlacklist);
        restored += result.restored;
        dropped += result.dropped;
    }
    invalidateImageCountSnapshot(stage.artistName);
    debugLog('Refresh of ' + stage.artistName + ': restored ' + restored + ' old image(s), dropped ' + dropped + '.');
    if (stage.artistName === artist && !textMode) {
        loadGallery();
        if (!artistImg && artistImagePaths.length > 0 && !isAlbumArtGalleryEntry(artistImagePaths[0])) {
            displayGalleryEntry(0, false);
        }
        window.Repaint();
    }
}

/**
 * Deletes a staged refresh backup (used when all cached images of the artist are removed on purpose).
 * @param {string} artistName Artist whose staged refresh should be dropped
 */
function discardRefreshImageStaging(artistName) {
    const key = (artistName || '').toLowerCase();
    const stage = refreshImageStaging.get(key);
    if (!stage) return;
    refreshImageStaging.delete(key);
    if (stage.timer) { try { window.ClearTimeout(stage.timer); } catch (e) {} stage.timer = null; }
    for (let s = 0; s < stage.sources.length; s++) {
        const src = stage.sources[s];
        if (utils.IsDirectory(src.backupDir)) resolveRefreshBackupFolder(src.folder, src.backupDir, false, null);
    }
}

/** Removes one image id from an artist's staged refresh backup (e.g. it was just blacklisted or deleted). */
function removeRefreshBackupFileForImage(artistName, imageId) {
    const stage = refreshImageStaging.get((artistName || '').toLowerCase());
    if (!stage || !imageId) return;
    for (let s = 0; s < stage.sources.length; s++) {
        const backupFile = stage.sources[s].backupDir + imageId + '.jpg';
        if (utils.IsFile(backupFile)) utils.RemovePath(backupFile);
    }
}

/**
 * Puts back images left in a refresh_backup folder by an interrupted Refresh Artist Data
 * (panel reload or foobar2000 closed mid-refresh), so a refresh cut short never loses cached images.
 * @param {string} artistName Artist being loaded
 */
function recoverStaleRefreshBackups(artistName) {
    if (!artistName || refreshImageStaging.has(artistName.toLowerCase())) return;
    const folders = getArtistImageSourceFolders(artistName);
    const artistBlacklist = blacklist[artistName] || [];
    let restored = 0;
    for (let f = 0; f < folders.length; f++) {
        const backupDir = getRefreshBackupDir(folders[f]);
        if (!utils.IsDirectory(backupDir)) continue;
        restored += resolveRefreshBackupFolder(folders[f], backupDir, true, artistBlacklist).restored;
    }
    if (restored > 0) {
        invalidateImageCountSnapshot(artistName);
        debugLog('Restored ' + restored + ' image(s) from an interrupted refresh for ' + artistName + '.');
    }
}

// Forces a complete refresh of all artist data (JSON and images) for a given artist.
// Stages the cached images for replacement and re-fetches everything from every source.
function forceRefreshArtistData(artistName) {
    if (!artistName) return;
    const artistCacheKey = getArtistIdentity(artistName).cacheKey;
    const cachedDataPath = getArtistDataPath(artistName);
    const artistFolder = getImageArtistFolderPath(artistName);

    if (utils.IsFile(cachedDataPath)) {
        utils.RemovePath(cachedDataPath);
        debugLog(`Deleted cached data file for ${artistName}.`);
    } // Delete cached JSON data.
    
    // Move all cached images into hidden refresh_backup folders instead of deleting them. A source
    // that does not deliver replacement images (e.g. Last.fm unreachable) gets its old images put
    // back, so a refresh can never leave the artist with fewer or no images.
    const stagedImages = stageArtistImagesForRefresh(artistName);
    invalidateImageCountSnapshot(artistName);
    debugLog(`Staged ${stagedImages} cached image(s) for refresh of ${artistName}.`);

    const deezerFolder = getDeezerImageFolderPath(artistName);
    const deezerDataPath = getDeezerDataPath(artistName);
    if (utils.IsFile(deezerDataPath)) {
        utils.RemovePath(deezerDataPath);
        debugLog(`Deleted cached Deezer data for ${artistName}.`);
    }
    // Drop the read-through memo so the refresh re-reads from disk (the file was just removed).
    deezerCacheMemo.delete(artistName);

    // Apple Music: delete the data file too, so the portrait is resolved again.
    const appleFolder = getAppleImageFolderPath(artistName);
    const appleDataPath = getAppleDataPath(artistName);
    if (utils.IsFile(appleDataPath)) {
        utils.RemovePath(appleDataPath);
        debugLog(`Deleted cached Apple data for ${artistName}.`);
    }
    appleDataMemo.delete(artistName);

    const audioDbFolder = getAudioDbImageFolderPath(artistName);
    const fanartFolder = getFanartImageFolderPath(artistName);

    // Reset in-memory Deezer state and drop any artwork caches referencing this artist.
    if (artist === artistName) {
        deezerData = { artistImg: null, bio: '', topTrack: '', topTracks: [], albums: [], similarArtists: [] };
    }
    thumbCache.clear();
    clearCircularThumbs();

    // Cancel queued/in-flight downloads belonging to this artist so re-fetches start clean.
    imageDownloadQueue = imageDownloadQueue.filter(q => q.artistName !== artistName);
    for (const p in activeImageDownloads) {
        if (p.indexOf(getImageArtistFolderPath(artistName)) === 0 || p.indexOf(deezerFolder) === 0 || p.indexOf(appleFolder) === 0 || p.indexOf(audioDbFolder) === 0 || p.indexOf(fanartFolder) === 0) {
            releaseTrackedImageDownload(p);
        }
    }

    // Cancel queued/in-flight HTTP requests for this artist so stale replies cannot overwrite the
    // refreshed data.
    httpRequestQueue = httpRequestQueue.filter(t => t.taskData.artist !== artistName);
    cancelPendingHttpRequestsForArtist(artistName);
    cancelHttpRetriesForArtist(artistName);
    deezerAlbumsPending.delete(artistName.toLowerCase());
    scrapeSessions.delete(artistName.toLowerCase());

    // Clear the in-memory cache for this artist.
    if (artistDataCache[artistCacheKey]) {
        dropArtistDataCache(artistCacheKey);
        debugLog(`Cleared in-memory cache for ${artistName}.`);
    }
    retryCount = 0;
    // A refresh is user-initiated, so it must not be swallowed by the per-artist retry cooldown.
    resetScrapeCooldown(artistName);
    exhaustedArtists.delete((artistName || '').toLowerCase());
    // Trigger a full update, forcing re-fetch from API.
    updateArtist(artistName, true); // Re-fetch with forceRefresh = true //
    // Put back the old images of every source that delivered no replacement images.
    scheduleRefreshImageFinalize(artistName);
}

// --- Top Tracks library matching (25.8) ---
// Resolving library handles for top-track rows is done by the parse Worker, not here. Every row is
// matched regardless of source, so Deezer rows get the same Play / Add-to-Queue buttons as Last.fm
// rows (24.6).
//
// Why a Worker: fb.GetQueryItems and EvalWithMetadbs are @worker-only, and panel scripts run on
// foobar2000's main thread. When this ran inline it issued up to 16 whole-library queries per artist
// switch — one for 'artist IS "X"' plus one per unmatched row — which froze the application. The
// panel now issues zero media-library host calls on an artist switch, so the buttons simply appear
// one round trip later. In-flight state lives in pendingLibraryMatches with the other Worker
// request maps near the top of the file.

/**
 * Dispatches one library-matching request for every top-track row that has no handle yet.
 * Fire-and-forget: results arrive through applyLibraryMatchResult().
 */
function resolveTopTrackHandles() {
    if (!topTracks.length || artist === "" || !fb.IsLibraryEnabled()) return;
    // Without a parse Worker there is no library matching at all; rows keep handle:null and simply
    // draw no Play / Queue buttons. Reintroducing a main-thread library scan to avoid that would
    // reintroduce the freeze.
    if (!g_parseWorker || g_parseWorkerFailed) return;
    const titles = [];
    const indices = [];
    for (let i = 0; i < topTracks.length; i++) {
        if (topTracks[i].handle || !topTracks[i].name) continue;
        titles.push(topTracks[i].name);
        indices.push(i);
    }
    if (!titles.length) return;
    const requestId = 'l' + (++libraryMatchSeq);
    pendingLibraryMatches.set(requestId, { artist: artist, rows: topTracks, indices: indices });
    try {
        g_parseWorker.postMessage({
            type: 'library-match',
            requestId: requestId,
            artist: artist,
            titles: titles
        });
    } catch (e) {
        // postMessage throws synchronously on failure and transfers nothing. Drop the entry here or it
        // would stay pending for the rest of the session.
        pendingLibraryMatches.delete(requestId);
        debugLog('Top Tracks library match dispatch failed: ' + e);
    }
}

/**
 * Stores one Worker library-match reply on the matching top-track rows.
 * @param {Object} result Worker reply carrying requestId and a handle-or-null `matches` array
 */
function applyLibraryMatchResult(result) {
    const pending = pendingLibraryMatches.get(result.requestId);
    if (!pending) return;
    pendingLibraryMatches.delete(result.requestId);
    // Staleness: the artist must still be current AND `topTracks` must still be the same array
    // object. updateArtist() and the tracks response handler both reassign it; mergeDeezerTopTracks()
    // only pushes, so a mid-flight append leaves the captured indices valid.
    if (pending.artist !== artist || pending.rows !== topTracks) return;
    const matches = Array.isArray(result.matches) ? result.matches : [];
    let changed = false;
    for (let i = 0; i < pending.indices.length; i++) {
        const handle = matches[i];
        const row = topTracks[pending.indices[i]];
        if (!handle || !row || row.handle) continue;
        row.handle = handle;
        row.inLibrary = true;
        changed = true;
    }
    if (changed) {
        updateTotalHeight();
        window.Repaint();
    }
}

let resolveHandlesTimer = null;
// Library matching is debounced because one artist produces several data arrivals (the Last.fm
// response, then the slower Deezer scrape). A single pass dispatches one Worker request for every row
// that lacks a handle, and repeat passes are cheap because already-resolved rows are skipped — which
// is exactly what makes it safe to call again whenever more rows arrive. The artist is captured at
// schedule time and re-checked when the timer fires.
function scheduleResolveTopTrackHandles(forArtist) {
    if (resolveHandlesTimer !== null) window.ClearTimeout(resolveHandlesTimer);
    resolveHandlesTimer = window.SetTimeout(() => {
        resolveHandlesTimer = null;
        if (forArtist && forArtist !== artist) return; // stale: the artist changed while waiting
        resolveTopTrackHandles();
    }, 500);
}
// Handles mouse leaving the panel area. Resets hover states and cursor.
function on_mouse_leave() {
    m_x = -1;
    m_y = -1;
    isAutoScrapeStopButtonHovered = false;
    hoverTrackIdx = -1;
    hoverAlbumIdx = -1;
    hoverNavBtn = -1; // Reset hoverNavBtn
    hoverBtnType = -1;
    hoverFilmstripIdx = -1;
    isOverFilmstrip = false;
    window.Tooltip.Text = "";
    window.Tooltip.Deactivate();
    window.SetCursor(IDC_ARROW);
    lastPanelActivity = Date.now();
    updateControlFade();
    window.Repaint();
}

// Hit-test the similar-artists rows. The rows are laid out at panel-space
// Y, so the raw pointer position is used (no scrollY adjustment).
function isOverSimilarArtists(x, y) {
    return showSimilarArtists && similarArtists.length > 0 &&
        x >= padding && x <= ww - padding &&
        y >= similarArtistsStartY && y <= similarArtistsStartY + (similarArtists.length * rowH);
}

// Handles mouse movement events. Updates hover states, cursor, and scroll dragging.
function on_mouse_move(x, y) {
    if (isAutoScraping) {
        const isOverStopButton = isOverAutoScrapeStopButton(x, y);
        if (isOverStopButton !== isAutoScrapeStopButtonHovered) {
            isAutoScrapeStopButtonHovered = isOverStopButton;
            window.Repaint();
        }
        window.SetCursor(isOverStopButton ? IDC_HAND : IDC_ARROW);
        window.Tooltip.Text = isOverStopButton ? 'Stop scraping' : '';
        if (isOverStopButton) {
            window.Tooltip.Activate();
        } else {
            window.Tooltip.Deactivate();
        }
        return;
    }

    const imgRect = (artistImg || galleryTransitioningImg || placeholderImg) ? getGalleryImageRect() : null;
    const wasOverImg = isOverArtistImage(m_x, m_y, imgRect);
    const wasOverName = isOverArtistName(m_x, m_y);
    const wasOverBio = isOverBiography(m_x, m_y);
    const wasOverFlag = isOverFlag(m_x, m_y);
    const wasOverTag = !!getTagAt(m_x, m_y); // Ensure wasOverTag is defined here
    const wasOverSimilar = isOverSimilarArtists(m_x, m_y);
    const wasOverFsIdx = hoverFilmstripIdx;

    m_x = x; m_y = y; //
    lastPanelActivity = Date.now();
    updateControlFade();
    // Handle scroll dragging.
    if (isDragging && hoverNavBtn === -1) {
        const deltaY = y - dragStartMouseY;
        targetScrollY = dragStartScrollY - deltaY;
        targetScrollY = Math.max(0, Math.min(totalContentH - wh, targetScrollY)); // Clamp
        scrollVelocity = (dragLastY - y) * 0.5;
        dragLastY = y;
        window.Repaint(); // Repaint to show immediate movement
    } //

    // Handle text selection.
    if (isSelectingText) {
        selectionEnd = getCharIndexAt(x, y);
        window.Repaint();
    }
    // Reset hover states for track buttons.

    const oldIdx = hoverTrackIdx; //
    const oldType = hoverBtnType;
    const oldAlbumIdx = hoverAlbumIdx;
    hoverTrackIdx = -1;
    hoverBtnType = -1;
    hoverAlbumIdx = -1;
    let tooltipText = "";

    if (!minimalistMode && showTopTracks && topTracks.length) {
        // Hit-test top-track rows for every Top Tracks layout (merged / stack / split).
        const hit = getTopTrackRowAt(x, y);
        if (hit && hit.t) {
            const btnW = 20, btnSpacing = 5;
            const btnX1 = hit.rowX;
            const btnX2 = btnX1 + btnW + btnSpacing;

            if (x >= btnX1 && x < btnX1 + btnW) {
                if (hit.t.handle) {
                    hoverTrackIdx = hit.gi;
                    hoverBtnType = 1;
                    tooltipText = "Play Track"; //
                } else { //
                    hoverTrackIdx = hit.gi;
                    hoverBtnType = 4;
                    tooltipText = "Search on YouTube";
                }
            } else if (hit.t.handle && x >= btnX2 && x < btnX2 + btnW) {
                // Track is in library, so it's an Add button
                hoverTrackIdx = hit.gi;
                hoverBtnType = 2;
                tooltipText = "Add to Playback Queue";
            } //
        }
    }
	// Top Album hover (25.6): drives the cover zoom and the accent-colored title.
    const albumHit = getTopAlbumItemAt(x, y);
    if (albumHit) {
        hoverAlbumIdx = getTopAlbumItemRects().indexOf(albumHit);
    }
    // Artist name is single-click-to-search-library (24.5), so surface that as a tooltip. Placed
    // after the track hit-test (which owns tooltipText) and before it is consumed below.
    if (!tooltipText && artist && isOverArtistName(x, y)) {
        tooltipText = 'Search library for ' + artist;
    }
    if (tooltipText) {
        if (window.Tooltip.Text !== tooltipText) {
            window.Tooltip.Text = tooltipText;
            window.Tooltip.Activate();
        }
    } else {
        window.Tooltip.Deactivate();
    }
    
    // Update navigation button hover state.
    const oldNavBtn = hoverNavBtn;
    hoverNavBtn = getNavButtonAt(x, y);
    const oldScalingBtn = hoverScalingBtn;
    hoverScalingBtn = isOverScalingButton(x, y);
    const overFsIdx = (filmstripRect.w > 0 && filmstripRect.h > 0) ? getFilmstripThumbAt(x, y) : -1;
    hoverFilmstripIdx = overFsIdx;
    const overImg = isOverArtistImage(x, y, imgRect);
    const overName = isOverArtistName(x, y);
    const overBio = isOverBiography(x, y);
    const overFlag = isOverFlag(x, y);
    const overTag = !!getTagAt(x, y);
    const overSimilar = isOverSimilarArtists(x, y);
    
    const oldSimilarIdx = hoverSimilarIdx;
    hoverSimilarIdx = -1;
    if (!minimalistMode && isOverSimilarArtists(x, y)) {
        const simIdx = Math.floor((y - similarArtistsStartY) / rowH);
        if (simIdx >= 0 && simIdx < similarArtists.length) hoverSimilarIdx = simIdx;
    }

    const changes = (oldIdx !== hoverTrackIdx || oldType !== hoverBtnType || oldAlbumIdx !== hoverAlbumIdx || oldNavBtn !== hoverNavBtn || oldScalingBtn !== hoverScalingBtn || overImg !== wasOverImg || overName !== wasOverName || overBio !== wasOverBio || overFlag !== wasOverFlag || oldSimilarIdx !== hoverSimilarIdx || overTag !== wasOverTag || overSimilar !== wasOverSimilar || overFsIdx !== wasOverFsIdx); // wasOverTag is now defined
    if (changes) {
        // Set appropriate cursor based on hover state.
        let cursor = IDC_ARROW;
        if (hoverTrackIdx !== -1 || (hoverNavBtn !== -1 && hoverNavBtn !== 3) || hoverSimilarIdx !== -1 || hoverAlbumIdx !== -1 || overFlag || overTag || overName || hoverScalingBtn || overFsIdx !== -1) cursor = IDC_HAND;
        else if (hoverNavBtn === 3) cursor = IDC_HAND;
        else if (overBio) cursor = IDC_IBEAM;
        
        window.SetCursor(cursor); //
        window.Repaint();
    }
}

/** Returns the human-readable name for an image scaling mode (0-5). */
function getScalingModeName(mode) {
    return ['Fit (Letterbox)', 'Fill (Crop Center)', 'Fill (Crop Top)', 'Full Width (No crop)', 'Fit + Blurred Letterbox', 'Full Panel (Cover)'][mode] || '';
}

/** Shows a transient pill label; auto-clears and fades. Shared by the scaling and status toasts. */
function showToast(text, durationMs) {
    scalingToastText = text;
    scalingToastStart = Date.now();
    scalingToastDuration = durationMs || SCALING_TOAST_MS;
    if (scalingToastTimer) window.ClearInterval(scalingToastTimer);
    scalingToastTimer = window.SetInterval(() => {
        if (Date.now() - scalingToastStart >= scalingToastDuration) {
            window.ClearInterval(scalingToastTimer);
            scalingToastTimer = null;
        }
        window.Repaint();
    }, 16);
    window.Repaint();
}

/** Shows a transient toast naming the active scaling mode; auto-clears and fades. */
function showScalingToast(text) {
    showToast('Scaling: ' + text, SCALING_TOAST_MS);
}

/**
 * Shows a short status notice in the same pill. Used to surface a state the panel would otherwise
 * hide — notably the Last.fm block breaker pausing page scraping — so that a gallery which cannot
 * fill stops looking like it is still working.
 */
function showStatusToast(text) {
    showToast(text, STATUS_TOAST_MS);
}

/** Shared logic for setting the image scaling mode (0: Fit, 1: Fill Center, 2: Fill Top, 3: Full Width, 4: Blurred Letterbox, 5: Full Panel) */
function setImageMode(mode) {
    imageMode = mode;
    window.SetProperty('LastFM.ImageMode', mode);
    if (imgAnimTimer) { window.ClearInterval(imgAnimTimer); imgAnimTimer = null; }
    animatedImgH = -1;
    updateTotalHeight();
    showScalingToast(getScalingModeName(mode));
    window.Repaint();
}

/**
 * Applies a fixed gallery height and switches fixed-height mode on. Leaves imageMode alone: it only
 * decides how the image fills the band, since getTargetImageHeight() short-circuits on
 * fixedImageHeight before any scaling mode is consulted.
 * @param {number|string} px Requested height in pixels; anything unparseable falls back to 300.
 */
function applyFixedImageHeight(px) {
    imageHeightFixedVal = Math.max(50, parseInt(px) || 300);
    fixedImageHeight = true;
    window.SetProperty('LastFM.ImageHeightFixedVal', imageHeightFixedVal);
    window.SetProperty('LastFM.FixedImageHeight', true);
    updateTotalHeight();
    window.Repaint();
    showScalingToast('Fixed ' + imageHeightFixedVal + 'px');
}

/** Shared logic for gallery navigation */
function navigateGallery(step) {
    if (artistImagePaths.length <= 1 || textMode) return;
    if (!artistImg && !placeholderImg && !galleryTransitioningImg) return;
    displayGalleryEntry(galleryIndex + step, true, true);
}

function writeTagsToTrack() {
    const ap = plman.ActivePlaylist;
    if (ap === -1) return;
    const handles = plman.GetPlaylistSelectedItems(ap);
    if (handles.Count === 0) {
        fb.ShowPopupMessage("Please select tracks in the playlist first.", "Last.fm Tagger");
        return;
    }

    // key on the PRIMARY artist ($meta(artist,0)) instead of %artist%. For a track with two
    // or more artists %artist% returns the JOINED value ("A; B"), which never matches this panel's
    // primary-artist-keyed caches (artist is always multiArtists[0]), so those tracks always fell
    // through to "no tags" and emitted an empty update object. This is the same helper
    // on_mouse_mbtn_up / startAutoScrape already use.
    const tf_artist = fb.TitleFormat("$meta(artist,0)");
    const updateData = [];
    const missingArtists = []; // List of artists for whom tags are not found locally.
    const seenMissing = new Set(); // To track unique missing artists.
    const artistTagMap = {}; // Map to store tags for each artist, avoiding redundant lookups.
    let taggedTrackCount = 0; // Tracks whose artist resolved tags (for the prompt message).

    // First pass: Collect tags from cache or identify missing artists.
    for (let i = 0; i < handles.Count; i++) {
        // Get artist name for the current track.
        const trackArtist = tf_artist.EvalWithMetadb(handles[i]);
        if (!trackArtist) continue;

        if (artistTagMap[trackArtist] === undefined) {
            let foundTags = null;

            // 1. Check in-memory cache
            const cacheKey = getArtistIdentity(trackArtist).cacheKey;
            if (artistDataCache[cacheKey] && artistDataCache[cacheKey].artistInfo && artistDataCache[cacheKey].artistInfo.tags && artistDataCache[cacheKey].artistInfo.tags.tag.length > 0) { // Check if tags exist in in-memory cache.
                foundTags = artistDataCache[cacheKey].artistInfo.tags.tag.map(t => t.name);
            } 
            // 2. Check file cache
            else {
                const cachedDataPath = getArtistDataPath(trackArtist);
                if (utils.IsFile(cachedDataPath)) {
                    try {
                        const cachedJson = JSON.parse(utils.ReadTextFile(cachedDataPath));
                        if (cachedJson && cachedJson.artistInfo && cachedJson.artistInfo.tags && cachedJson.artistInfo.tags.tag) {
                            const raw = Array.isArray(cachedJson.artistInfo.tags.tag) ? cachedJson.artistInfo.tags.tag : [cachedJson.artistInfo.tags.tag];
                            foundTags = raw.map(t => {
                                if (typeof t === 'string') return t;
                                if (t && typeof t.name === 'string') return t.name;
                                return "";
                            }).filter(t => t.length > 0);
                        }
                    } catch (e) {}
                }
            }

            // 3. Fallback: If this is the currently displayed artist, use global tags
            if (!foundTags && trackArtist === artist && tags.length > 0) { // Use currently displayed artist's tags if available.
                foundTags = tags;
            }

            if (foundTags) {
                artistTagMap[trackArtist] = { tags: foundTags }; //
                taggedTrackCount++;
            } else {
                artistTagMap[trackArtist] = null;
                if (!seenMissing.has(trackArtist)) {
                    seenMissing.add(trackArtist);
                    missingArtists.push({ name: trackArtist, handle: handles[i] });
                }
            }
        }
    }

    // If there are missing artists, prompt the user to auto-scrape.
    if (missingArtists.length > 0) {
        const msg = "Found " + taggedTrackCount + " tracks with cached tags, but " + missingArtists.length + " unique artists are missing data.\n\n" +
                    "Would you like to automatically download the missing tags and update the track metadata?";
        const ret = utils.MessageBox(msg, "Last.fm Tagger", MessageBoxButtons.YesNoCancel,
            MessageBoxIcon.Question, MessageBoxDefaultButton.Button1, "", window.ID);

        if (ret === DialogResult.Yes) { // Yes
            beginAutoScrapeQueue(missingArtists, handles);
            debugLog("Batch tagging: Starting background scrape for missing metadata...");
            processNextAutoScrape();
            return;
        } else if (ret === DialogResult.Cancel) { // Cancel
            return;
        }
        // If user selects 'No', proceed with available tags.

    }

    // Build a SUBSET handle list holding only the tracks that actually receive a value, plus a JSON
    // array of the same length. The previous code emitted one positional entry per selected track and
    // used `{}` as a placeholder for the rest; foobar2000 rejects those empty update objects with
    // "Invalid JSON info: unsupported value". A subset keeps the two lengths correct by construction
    // and guarantees every entry carries at least one field.
    const toWrite = new FbMetadbHandleList();
    let updatedCount = 0;
    for (let i = 0; i < handles.Count; i++) {
        const trackArtist = tf_artist.EvalWithMetadb(handles[i]);
        const info = artistTagMap[trackArtist];
        if (!info || !info.tags || info.tags.length === 0) continue;
        // Never write an empty string: that CLEARS the field. Skip the track instead.
        const genre = info.tags.map(normalizeGenreTag).filter(t => t.length > 0).join('; ');
        if (!genre) continue;
        toWrite.Add(handles[i]);
        updateData.push({ "GENRE": genre });
        updatedCount++;
    }

    if (updatedCount > 0) {
        try {
            toWrite.UpdateFileInfoFromJSON(JSON.stringify(updateData)); // Apply tag updates to tracks.
        } catch (e) {
            fb.ShowPopupMessage("Could not write the genre tags:\n\n" + e, "Last.fm Tagger");
            return;
        }
        const msg = "Successfully wrote tags for " + updatedCount + " track" + (updatedCount === 1 ? "" : "s") + "."; //
        if (updatedCount < handles.Count) {
            fb.ShowPopupMessage(msg + "\n\n" + (handles.Count - updatedCount) + " tracks were skipped because no cached Last.fm data was found for their artists.", "Last.fm Tagger");
        } else {
            debugLog(msg);
        }
    } else {
        fb.ShowPopupMessage("No cached Last.fm tags found for the selected tracks.\n\nPlease ensure you have viewed these artists in the panel or used 'Auto-Scrape' to fetch their metadata first.", "Last.fm Tagger");
    }
}

function setImageAndRefresh(img, loadId) {
    if (!img || (loadId !== undefined && loadId !== currentImageLoadId)) return; //
    // The user explicitly picked the album-art slot: don't let a background artist image overwrite it.
    if (albumArtGallerySelected) return;
    // If the album art was showing (e.g. slideshow) while a real image arrived, move the active
    // thumbnail off the virtual entry so the gallery index and displayed image stay in sync.
    if (isAlbumArtGalleryEntry(artistImagePaths[galleryIndex] || '')) {
        const realIndex = artistImagePaths.findIndex(p => !isAlbumArtGalleryEntry(p));
        if (realIndex !== -1) galleryIndex = realIndex;
    }
    artistImg = img;
    updateBlurredImage();
    updateTotalHeight();
    window.Repaint();
}

// Helper function to draw an image, fitting it within the given dimensions while maintaining aspect ratio.
// Modified _drawImage to accept an alpha parameter
function _drawImage(gr, img, x, y, w, h, alpha = 255) {
    if (!img || !w || !h) return;
    var scale = Math.min(w / img.Width, h / img.Height);
    var nw = img.Width * scale;
    var nh = img.Height * scale;
    var nx = x + (w - nw) / 2; //
    var ny = y + (h - nh) / 2;
    gr.DrawImage(img, nx, ny, nw, nh, 0, 0, img.Width, img.Height, 0, alpha);
}

// Helper function for "Fill/Crop" drawing
function drawCoverImage(gr, img, x, y, w, h, alpha = 255) {
    if (!img || !w || !h) return;
    var scale = Math.max(w / img.Width, h / img.Height);
    var nw = w / scale;
    var nh = h / scale;
    var nx = (img.Width - nw) / 2;
    var ny = (img.Height - nh) / 2; //
    // Use the centered source rectangle to draw into the target rectangle
    gr.DrawImage(img, x, y, w, h, nx, ny, nw, nh, 0, alpha);
}

// Helper function for "Fill/Crop Top" drawing
function drawTopCropImage(gr, img, x, y, w, h, alpha = 255) {
    if (!img || !w || !h) return;
    var scale = Math.max(w / img.Width, h / img.Height);
    var nw = w / scale;
    var nh = h / scale;
    var nx = (img.Width - nw) / 2;
    var ny = 0; // Top focused //
    gr.DrawImage(img, x, y, w, h, nx, ny, nw, nh, 0, alpha);
}

// Unified dispatcher for the default fit plus scaling modes (imageMode 0-5).
// Mode 4 (Fit + Blurred Letterbox) draws the image letterboxed straight onto the panel background:
// since 28.7 there is no blurred halo of its own, so the letterboxed image blends directly into
// the blurred background (or plain background) around it.
function drawGalleryImage(gr, img, x, y, w, h, alpha) {
    if (!img || !w || !h) return;
    if (imageMode === 1 || imageMode === 5) drawCoverImage(gr, img, x, y, w, h, alpha);
    else if (imageMode === 2) drawTopCropImage(gr, img, x, y, w, h, alpha);
    else if (imageMode === 3) gr.DrawImage(img, x, y, w, h, 0, 0, img.Width, img.Height, 0, alpha);
    else _drawImage(gr, img, x, y, w, h, alpha);
}

// Helper function to draw a navigation button (e.g., for image gallery).
// Draws a circular navigation button (e.g., image gallery prev/next arrows).
function drawNavBtn(gr, x, y, w, h, text, isHover, alpha) {
    if (alpha === undefined) alpha = 255;
    const bgAlpha = isHover ? Math.round(100 * alpha / 255) : Math.round(45 * alpha / 255);
    gr.FillEllipse(x, y, w, h, RGBA(255, 255, 255, bgAlpha));
    gr.DrawEllipse(x, y, w, h, 1, RGBA(255, 255, 255, Math.round(80 * alpha / 255))); //
    gr.GdiDrawText(text, getIconFont(), controlColor(theme.text, 255), x, y, w, h, DT_CENTER | DT_VCENTER | DT_SINGLELINE | DT_NOPREFIX);
}

// Draws the bottom-right Image Scaling toggle button with a resize-handle glyph.
function getScalingIconFont() {
    if (!scalingIconFontAttempted) {
        scalingIconFontAttempted = true;
        scalingIconFont = gdi.Font('Segoe UI Symbol', 18, 0);
        if (!scalingIconFont) debugLog('Font unavailable, text using it will not render: Segoe UI Symbol|18|0');
    }
    return scalingIconFont;
}

// Draws the Image Scaling toggle button with a resize-handle glyph.
function drawScalingBtn(gr, x, y, w, h, isHover, alpha) {
    if (alpha === undefined) alpha = 255;
    const bg = isHover ? RGBA(255, 255, 255, Math.round(100 * alpha / 255)) : RGBA(255, 255, 255, Math.round(45 * alpha / 255));
    gr.FillEllipse(x, y, w, h, bg);
    gr.DrawEllipse(x, y, w, h, 1, RGBA(255, 255, 255, Math.round(80 * alpha / 255)));
    const c = isHover ? theme.accent : theme.text;
    const glyph = "\uE114";
    // DT_SINGLELINE is required for V centering; DT_NOPREFIX stops '&' rendering as an underline '_'.
    gr.GdiDrawText(glyph, getScalingIconFont(), controlColor(c, 255), x, y, w, h, DT_CENTER | DT_VCENTER | DT_NOPREFIX | DT_SINGLELINE);
}

// Ramps controlFadeAlpha toward its target and triggers repaints during the transition.
// Target is 255 when autoHideControls is OFF, or when the mouse is inside the panel and not idle;
// otherwise 0. The timer self-clears once the target is reached to avoid needless repaints.
function updateControlFade() {
    const inside = (m_x >= 0 && m_y >= 0);
    const idle = (Date.now() - lastPanelActivity) > AUTO_HIDE_IDLE_MS;
    const target = (!autoHideControls || (inside && !idle)) ? 255 : 0;
    if (target === controlFadeAlpha) {
        if (uiFadeTimer) { window.ClearInterval(uiFadeTimer); uiFadeTimer = null; }
        return;
    }
    if (uiFadeTimer) return;
    uiFadeTimer = window.SetInterval(() => {
        const ins = (m_x >= 0 && m_y >= 0);
        const idl = (Date.now() - lastPanelActivity) > AUTO_HIDE_IDLE_MS;
        const tgt = (!autoHideControls || (ins && !idl)) ? 255 : 0;
        controlFadeAlpha = Math.max(0, Math.min(255, controlFadeAlpha + (controlFadeAlpha < tgt ? 25 : -25)));
        if (controlFadeAlpha === tgt) { window.ClearInterval(uiFadeTimer); uiFadeTimer = null; }
        window.Repaint();
    }, 16);
}

function drawLoadingSpinner(gr) {
    if (!isLoadingMetadata) return;

    const actualImageHeight = getActualImageHeight();
    const startY = (!textMode ? ((artistImg || placeholderImg) ? getEffectiveTopPadding() : padding) : padding);
    
    const barH = 4;
    let barY = 0;

    switch (loadingBarPos) {
        case 0: barY = 0; break; // Top
        case 1: // Above Name
            barY = startY + actualImageHeight + padding - scrollY - 10;
            break;
        case 2: // Below Image
            barY = startY + actualImageHeight - scrollY;
            break;
        case 3: // Bottom
            barY = wh - barH;
            break;
    }

    // Background track
    const trackCol = colorLoadingBarTrack !== -1 ? colorLoadingBarTrack : (theme.line & 0x44FFFFFF);
    gr.FillSolidRect(0, barY, ww, barH, trackCol);

    // Moving segment
    const segmentCol = colorLoadingBarSegment !== -1 ? colorLoadingBarSegment : theme.accent;
    const segW = ww * 0.3;
    const segX = ((loadingAngle / 360) * (ww + segW)) - segW;
    
    gr.FillSolidRect(segX, barY, segW, barH, segmentCol);
}

let startupTimeoutElapsed = false;

/**
 * Runs the deferred startup work once the 500 ms startup delay has passed and the panel is
 * visible. Called from the startup timeout and from on_visibility_changed() so a panel that
 * starts hidden initializes as soon as it is shown.
 */
function runDeferredStartup() {
    if (isInitialized || !startupTimeoutElapsed) return;
    if (deactivateOnInvisibility && !window.IsVisible) return;
    if (followSelection) {
        on_item_focus_change();
    } else if (fb.IsPlaying && !textMode) { // Only fetch on playback if not in text mode
        on_playback_new_track(fb.GetNowPlaying());
    }
    window.Repaint();
}

// Reacts to the panel becoming visible: resume deferred startup and pending artist updates
// immediately instead of waiting for a paint or a timer tick.
function on_visibility_changed(is_visible) {
    if (!is_visible) {
        // Stop the hidden-panel intervals instead of letting them tick and early-return.
        if (deactivateOnInvisibility) {
            if (smoothScrollTimer) {
                window.ClearInterval(smoothScrollTimer);
                smoothScrollTimer = null;
            }
            stopGalleryCycleTimer();
        }
        return;
    }
    runDeferredStartup();
    flushPendingUpdate();
    if (themeAssetsRefreshPending) applyThemeAssetsUpdate_();
    if (assetsPromptPending) {
        assetsPromptPending = false;
        requestAssetsInstall_(true);
    }
    if (deactivateOnInvisibility) {
        if (enableAutoScroll) startAutoScrollTask();
        startGalleryCycleTimer();
    }
    window.Repaint();
}

// Deferred load logic: The panel will remain idle until an event triggers it.
// This makes foobar2000 launch significantly faster.
// Only initialize on startup if deactivateOnInvisibility is disabled OR panel is visible.
window.SetTimeout(() => {
    // The slideshow timer is started unconditionally. It used to sit inside the `!isInitialized`
    // guard, but both on_item_focus_change() and on_playback_new_track() set isInitialized = true
    // before their own early return — so with the default (followSelection = false) the very first
    // playback callback claimed the panel and startGalleryCycleTimer() was never reached, leaving
    // EnableSlideshow / GalleryAutoCycleInterval inert until a menu toggle.
    startGalleryCycleTimer();

    startupTimeoutElapsed = true;
    runDeferredStartup();
    checkThemeAssetsOnLoad_();
}, 500);






