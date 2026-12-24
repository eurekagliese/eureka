# Eureka Theme

Installation guide video 


https://github.com/user-attachments/assets/c62cfb3d-337e-4954-87a1-19cfc38fb9ad


## Step 1: Install the required components

Download each component and install it by double-clicking the downloaded `.fb2k-component` file, or by selecting **File > Preferences > Components > Install...**. Restart foobar2000 after installing the components.

1. [JSplitter](https://github.com/dima-lur/jsplitter/releases/latest) — the script host used by every panel in this repository.
2. [Playback Statistics](https://www.foobar2000.org/components/view/foo_playcount) — provides play counts, ratings, and the `%last_played%` field.
3. [Better Tabs](https://github.com/HongYue1/foo_bettertabs) — the tab container used by the layout.

## Step 2: Extract the assets

Download `assets.zip` and extract its contents into your foobar2000 profile folder, preserving the folder structure.

- **Standard installation:** `%appdata%\foobar2000-v2`
- **Portable installation:** the `profile` folder inside your foobar2000 installation folder

To open the profile folder in File Explorer, hold **Shift** and click **File > Browse configuration folder**.

*The assets include `.png` flag images used by Artist Profile, and `KanjiRomaji.json`, which the Lyric Art and Chords scripts use for offline Japanese text conversion. The conversion may not always be accurate because kanji readings depend on context.*

## Step 3: Import the theme

1. Open **File > Preferences > Display > Default User Interface**.
2. Click **Import theme**.
3. Select `eureka.fth`.
4. In the **Choose Theme Sections to Import** dialog, select the sections you want to import, then click **OK**.

## Credits and thanks

- Peter for foobar2000, Playback Statistics, and more than 20 years of support.
- LUR for the awesome JSplitter and its continued updates.
- Raven1 for modern and solid Better Tabs.
- The FFmpeg project.
