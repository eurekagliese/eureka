# Eureka Theme

A modern, customizable theme for foobar2000 v2 built from self-contained [JSplitter](https://github.com/dima-lur/jsplitter) panels. It bundles a playlist view, artist profile, control panel, lyric and chord view, queue editor, and metadata viewer.

## Requirements

- [foobar2000 v2](https://www.foobar2000.org/download) - Default User Interface (DUI)
- [JSplitter](https://github.com/dima-lur/jsplitter/releases/latest) - latest version recommended (most panels require 4.4.8 or newer)
- [Playback Statistics](https://www.foobar2000.org/components/view/foo_playcount) - play counts, ratings, and `%last_played%`
- [Better Tabs](https://github.com/HongYue1/foo_bettertabs) - tab container used by the layout
- Optional: internet access for online metadata, lyrics, artist images, and theme assets
- Optional: FFmpeg for the waveform seekbar (can be installed from the Fluent Control Panel)

## Installation

### Step 1: Install the required components

Download each component and install it by double-clicking the downloaded `.fb2k-component` file, or by selecting **File > Preferences > Components > Install...**, or just drag the `.fb2k-component` files into the Components window. Restart foobar2000 after installing the components.

### Step 2: Import the theme

1. Open **File > Preferences > Display > Default User Interface**.
2. Click **Import theme**.
3. Select `eureka.fth`.
4. In the **Choose Theme Sections to Import** dialog, select the sections you want to import, then click **OK**.

### First run: theme assets

On first launch, Artist Profile checks for the optional theme assets (country flag images and the offline kanji-to-romaji table). If they are missing, it asks whether to download and install them. Choose **Yes** - they are fetched from the theme's GitHub release and installed into your profile's `assets` folder automatically, with no PowerShell or manual extraction needed. The assets take effect immediately in all panels without restarting.

If you dismissed the prompt, right-click the Artist Profile panel and choose **System > Download Theme Assets...**. An internet connection to GitHub and a current JSplitter version are required for this.

## Included scripts

The theme's layout uses the following JSplitter panels. Each script is a standalone, self-contained file in the `core` folder.

### 2nd Playlist - `core/2ndPlaylist.js`

- Grid, list, and Spotify-style playlist views with configurable layouts, album art, backgrounds, hover zoom, and now-playing badges
- Group-track blur: each group's cover blurred behind its header and tracks
- Customizable group-header layouts: 2x2 grid, 3-row list, 3x2 detailed, and single-line
- ★ Artist top-track badges using the shared Last.fm/Deezer index from Artist Profile
- Now-playing highlights, progress indicators, queue positions, and auto-scroll
- Live spectrum visualizer and playback progress wipe on the playing row
- Star ratings and Love synced with Playback Statistics
- Dark, light, and system themes; adjustable header height
- Mirror or independent playlist modes
- Playlist switcher with search and management tools, undo/redo, and playlist locking
- Playlist tools to remove duplicate or dead tracks, or create playlists from rated and ★-marked tracks
- Find, filter, and quick-type search
- Reorderable custom columns with TitleFormat and relative dates
- Drag and drop, native Edit menu, keyboard navigation, and Ctrl+C/X/V shortcuts
- Momentum scrolling and customizable selection styles
- Emoji support in playlist names and track titles
- Flow Mode: album-art backgrounds with adjustable opacity
- Lazy album-art loading, batch scanning, progress indicators, and cache tools
- Artist country flags

### Artist Profile - `core/artist-profile.js`

- Artist images from Apple Music, Deezer, AudioDB, Fanart.tv, Last.fm, and local sources
- Biographies, genres, and similar-artist metadata from Deezer, Wikipedia, and Last.fm
- Top tracks and albums with library awareness, playback actions, and shared top-track badges for 2nd Playlist
- Automatic gallery cycling with configurable duration; set a default image or blacklist images
- Clickable filmstrip with flexible positioning and thumbnail styles
- Customizable fonts and layouts, gallery image-scaling modes
- Artist country flags from metadata
- Top tracks with library detection, play, add-to-queue, and YouTube search
- Top-track layouts: unified/merged, vertical stack, or horizontal split
- Top albums with Deezer or Last.fm artwork; click to find an album in your library
- Write genre tags to tracks; click genres to create autoplaylists; click artists to switch profiles
- Create an artist sampler or a playlist of unique artists from a playlist or library
- Multi-artist support and persistent artist redirects
- Dark, light, and system themes with configurable alignment
- Local caching and background metadata parsing
- Downloads and installs the theme assets (country flags and kanji table)

### Fluent Control Panel - `core/fluent-control-panel.js`

- Interactive playback controls, including Love/Mood toggle and Stop After Current
- Waveform seekbar: FFmpeg-based waveform with custom or album accent color, drag-to-seek, stereo layouts, and presets; FFmpeg is located automatically and can be installed from the panel with confirmation
- Seekbar: preview bar, customizable corners, colors, widths, and a hover knob with accent-colored fill
- Progress bar: optional flat full-width seekbar pinned to the top or bottom edge, with click/drag seeking and a hover time tooltip
- Spectrum analyzer: Worker-based FFT with bar, stacked, and waveform modes, album-art accent color sync, falling peak markers, and a right-click configuration menu
- Last.fm: authentication, scrobbling, love sync, tag writing, and now-playing updates
- ListenBrainz: independent scrobbling with user token, threshold, skip rules, and offline cache
- Authentication wizard for API key, secret, token, browser authorization, and session creation
- Adaptive layout that positions buttons based on panel width
- Asynchronous album-art loading with blurred backgrounds and overlays
- Independent positioning of playback time, next-track controls, ratings, volume, and other accessories
- Queue management: randomized queue appending and "Append to Top" with Shift-click
- Track info block with customizable title, artist, date, and extra-text formats
- Volume HUD: animated horizontal volume control with flexible positioning
- Theme support: matches foobar2000 DUI/CUI colors and Dark/Light modes; can theme the panel from the album art's own color scheme
- Optional hiding of the foobar2000 main menu and status bar (DUI only)
- Auto-Skip with configurable thresholds, playback-order filters, and custom queries
- Playlist repair: scan playlists, remove dead links, and repair broken entries with custom match patterns, previews, and undo
- Playlist generation from ratings, moods, recently added tracks, and custom queries

### Lyric Art and Chords - `core/lyric-art-and-chords.js`

- Lyrics display: synced (LRC), unsynced, and multi-timestamp lyrics
- Fetch lyrics from LRCLIB, NetEase, and Kugou, or load from tags and local `.lrc`/`.txt` files
- Fetch chords from Ultimate Guitar and local `.chordpro`/`.chordtab` files
- Album art view with rounded corners, drop shadows, and track text
- `TRANSLATE`, `ROMAJI`, `SEARCH`, and `CHORDS` controls
- Automatic lyric search on track change with configurable skip-query rules
- Offline Japanese kana and common kanji to Hepburn romaji conversion using the kanji table asset
- Real-time lyric translation through MyMemory and Google GTX, cached per track
- Show translation and romaji together in a dimmer sub-line
- Auto-scrolling lyrics with blurred album-art backgrounds; unsynced lyrics pause with playback
- Return to the active lyric line after manual scrolling is idle for about three seconds
- Source labels and search/save status indicators with automatic fading
- Open lyrics in the default text editor
- Full ChordPro and ChordTab views with independent auto-scrolling and a `BACK` pill
- Batch chord downloads with a request cap, configurable delay, and skip-if-cached option
- Double-click artwork to open it, middle-click play/pause, optional wheel-track control
- Displays BPM, key, and source information

### Queue Editor - `core/queue-editor.js`

- Compact single-line rows, or a detailed two-line layout with album art and per-track duration
- Album Art View toggle in the footer and context menu, showing its active state in its glyph
- Now Playing header card with current cover, title, artist, and length
- Restore Last Flushed Queue recovers the last non-empty queue
- Drag to reorder, drag out to remove, or hand off to a system drag for exact playlist positions
- Files dropped from Windows Explorer are inserted through a scratch playlist
- Selection: click, Ctrl-click, Shift-click ranges, marquee drag, and full keyboard navigation
- Per-row remove button, highlighted on hover and suppressed during a drag
- Footer buttons: Save Queue as Playlist, Randomize, Album Art View toggle, and Flush
- Optional "Queue" playlist mirror, kept in step with the playback queue
- Scroll to Now Playing selects and reveals the playing track
- Asynchronous album-art loading with cached 48px thumbnails
- Appearance matches DUI and CUI colors, with separate main and header fonts and a title format

### Track Metadata - `core/track-metadata.js`

- Read-only metadata sections: Metadata Tags, File Info, Technical Info, ReplayGain, Dynamic Range, and Playback Statistics
- Vertical layout: tag name above its value, tag names in the accent color
- Click field names to copy TitleFormat tags; click values to create autoplaylists
- Toggle metadata sections on/off or collapse them individually
- Theme synchronization: follows foobar2000 colors (DUI/CUI) or manual Dark/Light presets, live
- Mouse-wheel and keyboard scrolling with optional smooth scrolling
- Accent color from the album-art theme when suitable, otherwise a default accent; a custom color in the menu overrides both

## Configuration

Most panels are configured from their right-click context menus. Common details:

- **Themes:** panels follow foobar2000 DUI/CUI colors and Dark/Light mode, with manual theme overrides available in the menus.
- **Artist Profile → System → Download Theme Assets...** re-downloads or repairs the theme assets at any time.
- **FFmpeg:** install it from the Fluent Control Panel menu, or place it on `PATH`; it is detected automatically.
- **Last.fm / ListenBrainz:** configure credentials in the Fluent Control Panel menu.
- **Caches:** artist images and metadata, waveforms, and playlist thumbnails are stored under `cache` in your foobar2000 profile folder. Panel menus include tools to browse or clear them.

## Repository layout

- `core/` - the production panels used by the theme
- `playground/` - auxiliary panels not part of the theme layout
- `assets/` - flag images and the kanji reading table served to panels at runtime

## Credits and thanks

- Peter for foobar2000, Playback Statistics, and more than 20 years of support.
- LUR for the awesome JSplitter and its continued updates.
- Raven1 for modern and solid Better Tabs.
- The FFmpeg project.
