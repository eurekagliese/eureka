'use strict';
window.DefineScript('TrackMetadata', {author:'eurekagliese', version: '1.9'});

/**
 * Track Metadata Info for foobar2000 (Spider Monkey Panel / JSplitter) A read-only metadata viewer.
 *
 * Features:
 * - Metadata sections: Metadata Tags, File Info, Technical Info, ReplayGain, Dynamic Range and Playback Statistics.
 * - Vertical Layout: tag name rendered above its value, tag names in the accent color.
 * - Interaction: click field names to copy TitleFormat tags; click values to create autoplaylists.
 * - Flexible Visibility: toggle metadata sections on/off or collapse them individually.
 * - Theme Synchronization: follows foobar2000 colors (DUI/CUI) or manual Dark/Light presets, live.
 * - Scrolling: mouse wheel and keyboard (no scrollbar); optional smooth scrolling that paints the
 *   visible rows directly at an integer offset.
 * - Accent color: album-art theme accent when suitable, otherwise DEFAULT_ACCENT; a custom color
 *   picked in the menu overrides both.
 *
 * Changelog:
 * 1.9
 * - Fix: the component version check no longer accepts non-numeric version strings.
 * 1.8
 * - Fix: the font picker now opens owned by the panel, and an outdated JSplitter version is reported on load.
 * 1.7
 * - Fix: the folder button opens Explorer correctly for paths with spaces, and menu check marks stay in sync.
 * 1.6
 * - Fix: hiding Metadata Tags or File Info now hides its rows, technical-value autoplaylist queries are quoted correctly, and quotes/backslashes in values are escaped.
 * 1.5
 * - Updated the tooltip to the current JSplitter API.
 * 1.4
 * - Layout sizes now scale with host DPI via `_scale()` helper.
 * - Fixed repaint-on-resize, font/tooltip cleanup on unload, and broken autoplaylist queries from values containing quotes.
 * - Album-art theme accent used as the panel accent, falling back to DEFAULT_ACCENT when it lacks
 *   contrast against the background.
 * - Cleaned up repaint logic, removed redundant color updates, reduced paint-path allocations.
 */

include('docs/Flags.js');
include('docs/Helpers.js');

const DPI = window.DPI;
function _scale(size) { return Math.round(size * DPI / 72); }

window.DlgCode = 4;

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

const requiredVersionStr = '4.1.17';
if (!is_compatible(requiredVersionStr)) {
    fb.ShowPopupMessage(
        `This script requires a newer version of JSplitter. ` +
        `\n\nCurrent component version ${utils.Version} is not compatible .` +
        `\n\nPlease update the component to the latest version from https://github.com/dima-lur/jsplitter/releases/latest`);
}

const DEFAULT_ACCENT = RGB(30, 138, 253);
const PALETTE_SIZE = 5;
const ACCENT_MIN_CONTRAST = 3.0;

let m_x = -1;
let m_y = -1;
const padding = _scale(14);

// --- State & Configuration (Moved up to fix initialization errors) ---
let sourceMode = window.GetProperty('TrackMetadataInfo.SourceMode', 0);
let themeMode = Number(window.GetProperty('TrackMetadataInfo.ThemeMode', 2)); // 0: Dark, 1: Light, 2: System
let normalizeStrings = window.GetProperty('TrackMetadataInfo.NormalizeStrings', true);
let propColorizeValuesWithAccent = window.GetProperty('TrackMetadataInfo.ColorizeValuesWithAccent', true);
let accentTagTitles = window.GetProperty('TrackMetadataInfo.AccentTagTitles', false);
let enableLinkColors = window.GetProperty('TrackMetadataInfo.EnableLinkColors', false);
let showPlaybackStats = window.GetProperty('TrackMetadataInfo.ShowPlaybackStats', true);
let showTechnicalInfo = window.GetProperty('TrackMetadataInfo.ShowTechnicalInfo', true);
let showReplayGain = window.GetProperty('TrackMetadataInfo.ShowReplayGain', false);
let showDynamicRange = window.GetProperty('TrackMetadataInfo.ShowDynamicRange', false);

let headerTextWidths = {}; // Store header text widths for hit-testing
let sectionSpacing = window.GetProperty('TrackMetadataInfo.SectionSpacing', 16);
let useAccentForHeaders = window.GetProperty('TrackMetadataInfo.UseAccentForHeaders', true);
let customAccentColor = window.GetProperty('TrackMetadataInfo.CustomAccentColor', -1);
let artRequestId = 0;
let rawAlbumArtAccent = null;

// Header display properties
let showHeader = window.GetProperty('TrackMetadataInfo.ShowHeader', true);
let headerArtistFormat = window.GetProperty('TrackMetadataInfo.HeaderArtistFormat', '%artist%');
let headerTitleFormat = window.GetProperty('TrackMetadataInfo.HeaderTitleFormat', '%title%');
let headerOptionalFormat = window.GetProperty('TrackMetadataInfo.HeaderOptionalFormat', '');
let headerTextColor = window.GetProperty('TrackMetadataInfo.HeaderTextColor', -1);
let headerTextAlign = window.GetProperty('TrackMetadataInfo.HeaderTextAlign', 1); // 0: Left, 1: Center
let showHeaderSeparator = window.GetProperty('TrackMetadataInfo.ShowHeaderSeparator', false);
let headerSeparatorColor = window.GetProperty('TrackMetadataInfo.HeaderSeparatorColor', RGB(255, 255, 255));
let useAccentForHeaderText = window.GetProperty('TrackMetadataInfo.UseAccentForHeaderText', false);

// Font properties
let headerFontFamily = window.GetProperty('TrackMetadataInfo.HeaderFontFamily', 'Segoe UI Semibold');
let headerFontSize = window.GetProperty('TrackMetadataInfo.HeaderFontSize', 20);

let showMetadataTags = window.GetProperty('TrackMetadataInfo.ShowMetadataTags', true);
let showFileInfo = window.GetProperty('TrackMetadataInfo.ShowFileInfo', true);
let verticalLayout = window.GetProperty('TrackMetadataInfo.VerticalLayout', false);
let smoothScrolling = window.GetProperty('TrackMetadataInfo.SmoothScrolling', true);

let collapsed = {
    'meta': window.GetProperty('TrackMetadataInfo.Collapsed.Meta', false),
    'file': window.GetProperty('TrackMetadataInfo.Collapsed.File', false),
    'info': window.GetProperty('TrackMetadataInfo.Collapsed.Info', false),
    'gain': window.GetProperty('TrackMetadataInfo.Collapsed.Gain', false),
    'dr': window.GetProperty('TrackMetadataInfo.Collapsed.DR', false),
    'stats': window.GetProperty('TrackMetadataInfo.Collapsed.Stats', false),
};

let currentMetadb = null;
let totalContentHeight = 0;
let rowItems = [];
let layoutDirty = true; // Rebuilt on the next paint (measurement needs a paint graphics)
let updateMetadbTimer = null;

// UI Constants
const LABEL_VALUE_SPACING = _scale(9);
const VALUE_PADDING = _scale(6);
const V_LABEL_GAP = _scale(6);
const V_ROW_PAD = _scale(5);
const V_INDENT = _scale(8);
const V_BAR_GAP = _scale(2);
const V_BAR_H = _scale(2);
const HEADER_ICON_SIZE = _scale(17);
const HEADER_ICON_PADDING = _scale(9);
const HEADER_TEXT_PADDING = _scale(23);
const LINE_PADDING = _scale(2);
const LINE_HEIGHT_MULTIPLIER = 1.85;

// Timing Constants
const UPDATE_DEBOUNCE_MS = 100;
const SMOOTH_SCROLL_FRAME_MS = 15;      // ms between animation ticks
const SMOOTH_SCROLL_MIN_MS = 90;        // shortest glide (a single wheel notch)
const SMOOTH_SCROLL_MAX_MS = 320;       // longest glide, so long jumps do not crawl
const SMOOTH_SCROLL_MS_PER_PX = 0.8;    // extra duration per pixel of distance

// Performance optimization: Cache layout metrics to avoid redundant math in UI loops
const layoutW = {
    content: 0,
    label: 0,
    value: 0
};

function updateLayoutMetrics() {
    layoutW.content = window.Width - padding * 2;
    layoutW.label = Math.floor(layoutW.content * 0.34);
    layoutW.value = layoutW.content - layoutW.label - LABEL_VALUE_SPACING - VALUE_PADDING;
}

let baseFontSize = Number(window.GetProperty('TrackMetadataInfo.FontSize', 14));
let fontFamily = window.GetProperty('TrackMetadataInfo.FontFamily', 'Segoe UI');
let headerFont, textFont, sectionFont, lineHeight, lineH;

function updateFonts() {
    // JSplitter has no font release API: replacing the references is the release.
    // gdi.Font substitutes a default face when the family is unknown, so no fallback is needed
    headerFont = gdi.Font(headerFontFamily, headerFontSize, 1);
    textFont = gdi.Font(fontFamily, baseFontSize, 0);
    sectionFont = gdi.Font(fontFamily, baseFontSize + 2, 0);
    lineHeight = Math.floor(baseFontSize * LINE_HEIGHT_MULTIPLIER);
    // Rounded so every vertical metric is an integer: fractional row positions
    // make GDI round each row independently and the text appears to buzz.
    lineH = Math.round(textFont.Height) + LINE_PADDING;
}

let colors = {};

// Strips the row-highlight alpha from an album-art color to an opaque accent.
function opaque(color) {
    return 0xFF000000 | (color & 0x00FFFFFF);
}

function getLuminance(color) {
    const r = (color >> 16) & 0xFF;
    const g = (color >> 8) & 0xFF;
    const b = color & 0xFF;
    const rsrgb = r / 255, gsrgb = g / 255, bsrgb = b / 255;
    const rL = rsrgb <= 0.03928 ? rsrgb / 12.92 : Math.pow((rsrgb + 0.055) / 1.055, 2.4);
    const gL = gsrgb <= 0.03928 ? gsrgb / 12.92 : Math.pow((gsrgb + 0.055) / 1.055, 2.4);
    const bL = bsrgb <= 0.03928 ? bsrgb / 12.92 : Math.pow((bsrgb + 0.055) / 1.055, 2.4);
    return 0.2126 * rL + 0.7152 * gL + 0.0722 * bL;
}

function getContrastRatio(c1, c2, lumaB) {
    const l1 = getLuminance(c1);
    const l2 = lumaB !== undefined ? lumaB : getLuminance(c2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
}

function accentIsSuitable(accent, bg, lumaBg) {
    return accent !== null && accent !== undefined && getContrastRatio(accent, bg, lumaBg) >= ACCENT_MIN_CONTRAST;
}

function updateColors() {
    const isDUI = (window.InstanceType === 1);

    if (themeMode === 0) { // Dark Preset
        colors.bg = RGB(23, 23, 23);
        colors.text = RGB(240, 240, 240);
    } else if (themeMode === 1) { // Light Preset
        colors.bg = RGB(245, 245, 245);
        colors.text = RGB(30, 30, 30);
    } else { // System Colors
        colors.bg = isDUI ? window.GetColourDUI(1) : window.GetColourCUI(3);
        colors.text = isDUI ? window.GetColourDUI(0) : window.GetColourCUI(0);
    }

    // Accent color: a user-picked custom color wins, otherwise the album-art theme
    // accent when it has enough contrast against the background, else DEFAULT_ACCENT.
    colors.bgLuma = getLuminance(colors.bg);
    if (customAccentColor !== -1) {
        colors.accent = customAccentColor;
    } else if (accentIsSuitable(rawAlbumArtAccent, colors.bg, colors.bgLuma)) {
        colors.accent = rawAlbumArtAccent;
    } else {
        colors.accent = DEFAULT_ACCENT;
    }

    // Simplify UI variables by deriving them from the core text color
    // If useAccentForHeaderText is enabled and no custom header color is set, use accent color for header text
    if (useAccentForHeaderText && headerTextColor === -1) {
        colors.header = colors.accent;
    } else {
        colors.header = (headerTextColor !== -1) ? headerTextColor : colors.text;
    }
    const r = (colors.text >> 16) & 0xFF, g = (colors.text >> 8) & 0xFF, b = colors.text & 0xFF;
    colors.label = RGBA(r, g, b, 180);
}

/** Re-derives colors and repaints once. */
function applyColors() {
    updateColors();
    window.Repaint();
}

// Scroll State
let scrollY = 0;
let drawScrollY = 0; // integer scroll offset used for all drawing
let scrollTargetY = 0;   // target position for smooth scrolling
let smoothScrollTimer = null;
let folderBtnRect = {x: 0, y: 0, w: 0, h: 0};
let fileHeaderIdx = -1;      // row index of the FILE INFO header (for the folder icon)
let hoverRowIdx = -1;
let hoverValueIdx = -1;

updateFonts(); updateColors();

const tooltip = window.Tooltip;
tooltip.SetFont('Segoe UI', 12);
tooltip.SetMaxWidth(1200);

let notifyText = "";
let notifyTimer = null;

function showTooltipNotification(text) {
    if (notifyTimer) window.ClearTimeout(notifyTimer);
    notifyText = text;
    tooltip.Text = text;
    tooltip.Activate();
    notifyTimer = window.SetTimeout(() => {
        notifyText = "";
        notifyTimer = null;
    }, 1000);
}

const statsFields = [
    {label: 'Rating', tf: fb.TitleFormat('$if2(%rating%,<not set>)'), tagName: 'rating'},
    {label: 'Play count', tf: fb.TitleFormat('$if2(%play_count%,0)'), tagName: 'play_count'},
    {label: 'Play counter', tf: fb.TitleFormat('$if2(%play_counter%,0)'), tagName: 'play_counter'},
    {label: 'Last played', tf: fb.TitleFormat('$if2(%last_played%,<never>)'), tagName: 'last_played'},
    {label: 'Feedback', tf: fb.TitleFormat('$if2(%feedback%,<none>)'), tagName: 'feedback'}
];

const fileFields = [ 
    { label: 'File Name', tf: fb.TitleFormat('%filename_ext%'), tagName: 'filename_ext' }, 
    { label: 'Folder Name', tf: fb.TitleFormat('$directory_path(%path%)'), tagName: 'directory_path(%path%)', copyFormat: '$directory_path(%path%)' }, 
    { label: 'File Path', tf: fb.TitleFormat('%path%'), tagName: 'path' }, 
    { label: 'File Size', tf: fb.TitleFormat('[%filesize_natural%]'), tagName: 'filesize_natural' }, 
    { label: 'Last Modified', tf: fb.TitleFormat('[%last_modified%]'), tagName: 'last_modified' }, 
    { label: 'Subsong Index', tf: fb.TitleFormat('%subsong%'), tagName: 'subsong' } 
];

const replayGainFields = [
    {label: 'Track Gain', tf: fb.TitleFormat('[%replaygain_track_gain%]'), tagName: 'REPLAYGAIN_TRACK_GAIN'},
    {label: 'Track Peak', tf: fb.TitleFormat('[%replaygain_track_peak%]'), tagName: 'REPLAYGAIN_TRACK_PEAK'},
    {label: 'Album Gain', tf: fb.TitleFormat('[%replaygain_album_gain%]'), tagName: 'REPLAYGAIN_ALBUM_GAIN'},
    {label: 'Album Peak', tf: fb.TitleFormat('[%replaygain_album_peak%]'), tagName: 'REPLAYGAIN_ALBUM_PEAK'}
];

const drFields = [
    {label: 'Dynamic Range', tf: fb.TitleFormat('[$if2(%dynamic range%,$if2(%dr%,[%dynamic range (dr)%]))]'), tagName: 'dynamic range'},
    {label: 'Peak Left', tf: fb.TitleFormat('[$if2(%dynamic_range_peak_left%,%dynamic_range_peak_l%)]'), tagName: 'dynamic_range_peak_left'},
    {label: 'Peak Right', tf: fb.TitleFormat('[$if2(%dynamic_range_peak_right%,%dynamic_range_peak_r%)]'), tagName: 'dynamic_range_peak_right'},
    {label: 'RMS Left', tf: fb.TitleFormat('[$if2(%dynamic_range_rms_left%,%dynamic_range_rms_l%)]'), tagName: 'dynamic_range_rms_left'},
    {label: 'RMS Right', tf: fb.TitleFormat('[$if2(%dynamic_range_rms_right%,%dynamic_range_rms_r%)]'), tagName: 'dynamic_range_rms_right'}
];

const linkableTags = ['ARTIST', 'ALBUM ARTIST', 'ALBUM', 'GENRE', 'COMPOSER', 'PRODUCER', 'PERFORMER', 'WRITER', 'MIXER', 'LYRICIST', 'YEAR', 'DATE', 'ORIGINALYEAR', 'INITIAL KEY', 'LOCALE LAST.FM', 'PUBLISHER'];
const linkableInfoTags = ['CODEC', 'ENCODING', 'BITRATE', 'CHANNELS', 'SAMPLERATE'];

function getTargetMetadb() {
    if (sourceMode === 0) {
        const nowPlaying = fb.GetNowPlaying();
        return nowPlaying ? nowPlaying : fb.GetFocusItem();
    }
    return fb.GetFocusItem();
}

/** Clamps the scroll position to the valid content range. */
function clampScroll() {
    const maxScroll = Math.max(0, totalContentHeight - window.Height);
    scrollY = Math.max(0, Math.min(scrollY, maxScroll));
    scrollTargetY = scrollY; // no animation is running, so keep the target in sync
}

/**
 * Coalesces repaint bursts (wheel floods, scrollbar drags, mouse moves) into at
 * most one repaint per frame. Without it, every event triggers a full repaint.
 */
let repaintTimer = null;
function requestRepaint() {
    if (repaintTimer) return;
    repaintTimer = window.SetTimeout(() => {
        repaintTimer = null;
        window.Repaint();
    },16);
}

/** Marks the row layout stale; it is rebuilt at the start of the next paint. */
function invalidateLayout() {
    layoutDirty = true;
    requestRepaint();
}

/** Formats tag labels into Title Case: 'ALBUM_ARTIST' -> 'Album Artist'. */
function normalizeLabel(name) {
    if (!normalizeStrings) return name;
    return name.toLowerCase().replace(/(^|[\s_-])\S/g, function (s) {
        return s.toUpperCase();
    }).replace(/[_-]/g, ' ');
}

/**
 * Fetches the album-art theme accent for the current track. Guarded by a per-request
 * id so late/stale responses cannot overwrite a newer track's accent.
 * @param {?FbMetadbHandle} metadb
 */
function loadAlbumArtAccent(metadb) {
    if (!metadb || typeof metadb.Path !== 'string') {
        rawAlbumArtAccent = null;
        updateColors();
        window.Repaint();
        return;
    }

    const id = ++artRequestId;

    utils.GetAlbumArtAsyncV2(window.ID, metadb, 0, true).then(res => {
        if (id !== artRequestId) return;
        let accent = null;
        if (res && res.image && typeof res.image.GetThemeColourSchemeJSON === 'function') {
            try {
                const scheme = JSON.parse(res.image.GetThemeColourSchemeJSON(PALETTE_SIZE));
                const col = scheme && scheme.playingBackgroundColor !== undefined && scheme.playingBackgroundColor !== null
                    ? opaque(scheme.playingBackgroundColor)
                    : null;
                accent = col;
            } catch (e) { accent = null; }
        }
        rawAlbumArtAccent = accent;
        updateColors();
        window.Repaint();
    }).catch(() => {
        if (id !== artRequestId) return;
        rawAlbumArtAccent = null;
        updateColors();
        window.Repaint();
    });
}

/**
 * Updates the panel content. force skips the handle comparison, resetScroll
 * scrolls back to the top.
 */
function updateMetadb(force = false, resetScroll = false) {
     if (updateMetadbTimer) {
        window.ClearTimeout(updateMetadbTimer);
        updateMetadbTimer = null;
    }

    const performUpdate = () => {
        let newHandle = null;
        try { newHandle = getTargetMetadb(); } catch (e) { return; }
        
        let isSameHandle = false;
        try {
            isSameHandle = currentMetadb && newHandle && newHandle.Compare(currentMetadb);
        } catch (e) {
            isSameHandle = false; // dead handle
        }

        if (force || !newHandle || !isSameHandle || resetScroll || rowItems.length === 0) {
            currentMetadb = newHandle;
            loadAlbumArtAccent(currentMetadb);
            if (resetScroll) {
                // A running glide would otherwise keep moving away from the new top.
                stopSmoothScroll();
                scrollY = 0;
                scrollTargetY = 0;
            }
            invalidateLayout();
        }
    };

    if (force || resetScroll || !currentMetadb || rowItems.length === 0) {
        performUpdate();
    } else {
        updateMetadbTimer = window.SetTimeout(performUpdate, UPDATE_DEBOUNCE_MS);
    }
}

/**
 * Core Layout Engine.
 * Calculates row heights, text wrapping, and pixel positions for all metadata items.
 * @param {GdiGraphics} gr Graphics object used for text width measurements.
 */
function rebuildLayout(gr) {
    rowItems = [];
    fileHeaderIdx = -1;
    headerTextWidths = {}; // drop stale widths for sections no longer visible
    if (!currentMetadb) {
        totalContentHeight = 0;
        return;
    }
    
    let fileInfo = null;
    try {
        if (currentMetadb && typeof currentMetadb.Path === 'string') {
            fileInfo = currentMetadb.GetFileInfo();
        }
    } catch (e) { fileInfo = null; }

    if (!fileInfo) {
        totalContentHeight = 0;
        return;
    }

    let y = padding;

    updateLayoutMetrics();

    // Add header text at the top
    if (showHeader && currentMetadb) {
        const headerLineHeight = Math.round(headerFont.Height) + 4;
        const evalHeaderFormat = (fmt) => {
            try { return fb.TitleFormat(fmt).EvalWithMetadb(currentMetadb) || ''; }
            catch (e) { return ''; } // invalid title format must not break the header
        };
        const headerLines = [
            evalHeaderFormat(headerArtistFormat),
            evalHeaderFormat(headerTitleFormat),
            evalHeaderFormat(headerOptionalFormat)
        ].filter(t => t);

        for (const text of headerLines) {
            rowItems.push({ type: 'headerText', text: text, height: headerLineHeight, y: y, rowIdx: rowItems.length });
            y += headerLineHeight;
        }

        y += sectionSpacing; // Add spacing after header

        // Add separator line if enabled
        if (showHeaderSeparator) {
            rowItems.push({ type: 'headerSeparator', height: 4, y: y, rowIdx: rowItems.length });
            y += 4;
        }
    }

    let isFirstSection = true;
    const addHeader = (type, title) => {
        if (!isFirstSection) y += sectionSpacing;
        isFirstSection = false;
        const headerText = `${collapsed[type] ? '\u25B6' : '\u25BC'}  ${title}`;
        headerTextWidths[type] = gr.CalcTextWidth(headerText, sectionFont);
        rowItems.push({ type: 'header', sectionType: type, label: title, fullText: headerText, height: lineHeight, y: y, rowIdx: rowItems.length });

        y += lineHeight; // Add line height for the header text itself
    };

    const addRow = (type, label, values, tagName, isLink) => {
        const wrappedLines = [];
        const valueRects = isLink ? [] : null;
        let currentLine = "";
        let curLineWidth = 0;
        const sep = "; ";
        const sepW = gr.CalcTextWidth(sep, textFont);
        const valX = verticalLayout ? (padding + V_INDENT) : (padding + layoutW.label + LABEL_VALUE_SPACING);
        const valWidth = verticalLayout ? (layoutW.content - V_INDENT - VALUE_PADDING) : layoutW.value;
        const labelLineH = verticalLayout ? lineH : lineHeight;
        const labelTextW = verticalLayout ? gr.CalcTextWidth(label, textFont) : 0;

        values.forEach((val, i) => {
            const sVal = (val !== null && val !== undefined) ? val.toString() : "";
            let vW = gr.CalcTextWidth(sVal, textFont);
            if (curLineWidth + vW > valWidth && curLineWidth > 0) {
                wrappedLines.push(currentLine);
                currentLine = "";
                curLineWidth = 0;
            }

            if (isLink) valueRects.push({ idx: i, lineIdx: wrappedLines.length, x: valX + curLineWidth, w: Math.min(vW, valWidth) });
            currentLine += sVal;
            curLineWidth += vW;

            if (i < values.length - 1) {
                if (curLineWidth + sepW > valWidth) {
                    wrappedLines.push(currentLine);
                    currentLine = "";
                    curLineWidth = 0;
                } else {
                    currentLine += sep;
                    curLineWidth += sepW;
                }
            }
        });
        if (currentLine || wrappedLines.length === 0) wrappedLines.push(currentLine);

        const textH = wrappedLines.length * lineH;
        const rowHeight = verticalLayout
            ? (V_ROW_PAD + labelLineH + V_LABEL_GAP + textH + V_ROW_PAD)
            : Math.max(lineHeight, textH + 6);
        const valueTopOffset = verticalLayout
            ? (V_ROW_PAD + labelLineH + V_LABEL_GAP)
            : Math.round((rowHeight - textH) / 2); // integer: fractional offsets make rows buzz
        const labelTopOffset = verticalLayout ? V_ROW_PAD : 0;
        const barYOffset = verticalLayout ? (V_ROW_PAD + labelLineH + V_BAR_GAP) : 0;

        rowItems.push({
            type, label, values, wrappedLines, valueRects,
            tagName: tagName,
            isLink: isLink,
            height: rowHeight,
            y: y, valueTopOffset: valueTopOffset, labelLineH: labelLineH, labelTopOffset: labelTopOffset, barYOffset: barYOffset, labelTextW: labelTextW,
            rowIdx: rowItems.length
        });
        y += rowHeight;
    };

    // 1. Metadata Tags
    if (showMetadataTags) addHeader('meta', 'METADATA TAGS');
    if (showMetadataTags && !collapsed['meta']) {
        for (let i = 0; i < fileInfo.MetaCount; i++) {
            const name = fileInfo.MetaName(i);
            const values = [];
            for (let j = 0; j < fileInfo.MetaValueCount(i); j++) values.push(fileInfo.MetaValue(i, j));
            let labelDisplay = normalizeLabel(name);
            addRow('meta', labelDisplay, values, name, linkableTags.includes(name.toUpperCase()));
        }
    }

    // 2. File Info Section
    if (showFileInfo) { addHeader('file', 'FILE INFO'); fileHeaderIdx = rowItems.length - 1; }
    if (showFileInfo && !collapsed['file']) {
        fileFields.forEach(f => {
            const val = f.tf.EvalWithMetadb(currentMetadb);
            addRow('file', f.label, [val], f.tagName, f.label === 'Folder Name');
        });
    }

    // 3. Technical Info Fields
    if (showTechnicalInfo) addHeader('info', 'INFO FIELDS');
    if (!collapsed['info'] && showTechnicalInfo && fileInfo.InfoCount > 0) {
        for (let i = 0; i < fileInfo.InfoCount; i++) {
            const name = fileInfo.InfoName(i);
            if (showReplayGain && name.toLowerCase().indexOf('replaygain_') === 0) continue;
            const val = fileInfo.InfoValue(i);
            addRow('info', name, [val], name, linkableInfoTags.includes(name.toUpperCase()));
        } 
    }

    // 4. ReplayGain Section
    if (showReplayGain) {
        const gainRows = [];
        replayGainFields.forEach(f => {
            const val = f.tf.EvalWithMetadb(currentMetadb);
            if (val) gainRows.push({ label: f.label, value: val, tagName: f.tagName });
        });
        if (gainRows.length > 0) {
            addHeader('gain', 'REPLAYGAIN');
            if (!collapsed['gain']) {
                gainRows.forEach(r => {
                    addRow('gain', r.label, [r.value], r.tagName, false);
                });
            }
        }
    }

    // 5. Playback Statistics
    if (showPlaybackStats) addHeader('stats', 'PLAYBACK STATISTICS');
    if (!collapsed['stats'] && showPlaybackStats) {
        statsFields.forEach(field => {
            let val = field.tf.EvalWithMetadb(currentMetadb) || '<none>';
            addRow('stats', field.label, [val], field.tagName, false);
        });
    }

    // 6. Dynamic Range Info (New)
    if (showDynamicRange) {
        const drRows = [];
        drFields.forEach(f => {
            const val = f.tf.EvalWithMetadb(currentMetadb);
            if (val) drRows.push({ label: f.label, value: val, tagName: f.tagName });
        });
        if (drRows.length > 0) {
            addHeader('dr', 'DYNAMIC RANGE');
            if (!collapsed['dr']) {
                drRows.forEach(r => {
                    addRow('dr', r.label, [r.value], r.tagName, false);
                });
            }
        }
    }

    y += padding; totalContentHeight = y;
}


/**
 * Binary search for the first visible row, so the paint loop never walks the
 * whole list.
 */
function findFirstVisibleRow(scrollPos) {
    let low = 0, high = rowItems.length - 1;
    while (low <= high) {
        let mid = (low + high) >> 1;
        if (rowItems[mid].y + rowItems[mid].height < scrollPos) low = mid + 1;
        else high = mid - 1;
    }
    return low;
}

/** Binary search row hit-testing. Returns the row under (x, y), or null. */
function findRowAtPosition(x, y) {
    // Rounded like the painter's offset: hit-testing against the fractional glide
    // position would point at a row one pixel away from the one under the cursor.
    const scrollPos = y + drawScrollY;
    let low = 0, high = rowItems.length - 1, mid;
    while (low <= high) {
        mid = (low + high) >> 1;
        const item = rowItems[mid];
        if (item.y > scrollPos) high = mid - 1;
        else if (item.y + item.height < scrollPos) low = mid + 1;
        else {
             if (x < padding || x > padding + layoutW.content) return null;
             return item;
        }
    }
    return null;
}

function on_metadb_changed(handle_list, fromhook) {
    try {
        if (currentMetadb && typeof currentMetadb === 'object' && handle_list && handle_list.Count > 0 && handle_list.Find(currentMetadb) !== -1) {
            updateMetadb(true);
        }
    } catch (e) { /* suppress dead object access */ }
}

/** Re-derives colors so System Auto-Sync follows live theme/palette changes. */
function on_colours_changed() {
    applyColors();
}

function on_mouse_leave() {
    m_x = -1;
    m_y = -1;
    hoverRowIdx = -1;
    hoverValueIdx = -1;
    tooltip.Deactivate();
    requestRepaint();
}

function on_item_focus_change(playlistIndex) {
    updateMetadb();
}

function on_playlist_switch() {
    updateMetadb();
}

function on_playback_new_track() {
    updateMetadb();
}

function on_playback_stop(reason) {
    if (reason != 2) {
        updateMetadb();
    }
}

function on_size() {
    // Do not repaint here per JSplitter standard; only mark geometry stale.
    // The layout is rebuilt (and the panel repainted) at the start of the next on_paint.
    layoutDirty = true;
}

/**
 * Opens the font picker: row font (isHeader = false) or header font (true).
 */
function pickFont(isHeader) {
    try {
        const current = isHeader ? gdi.Font(headerFontFamily, headerFontSize, 1) : gdi.Font(fontFamily, baseFontSize, 0);
        const picked = utils.FontPicker(current, window.ID);
        if (!picked || !picked.Name || !picked.Size || picked.Size <= 0) return;

        if (isHeader) {
            headerFontFamily = picked.Name;
            headerFontSize = picked.Size;
            window.SetProperty('TrackMetadataInfo.HeaderFontFamily', headerFontFamily);
            window.SetProperty('TrackMetadataInfo.HeaderFontSize', headerFontSize);
        } else {
            fontFamily = picked.Name;
            baseFontSize = picked.Size;
            window.SetProperty('TrackMetadataInfo.FontFamily', fontFamily);
            window.SetProperty('TrackMetadataInfo.FontSize', baseFontSize);
        }
        updateFonts();
        invalidateLayout();
    } catch (e) {
        showTooltipNotification(`Font picker error: ${e}`);
    }
}

function on_mouse_rbtn_up(x, y) {
    const m = window.CreatePopupMenu();

    // --- Section 1: Source ---
    const m_src = window.CreatePopupMenu();
    m_src.AppendMenuItem(MF_STRING, 10, 'Source: Current track (now playing)');
    m_src.AppendMenuItem(MF_STRING, 11, 'Source: Follow selection');
    m_src.CheckMenuRadioItem(10, 11, 10 + sourceMode);
    m_src.AppendTo(m, MF_STRING, "Source");
    m.AppendMenuSeparator();

    // --- Section 2: UI Settings ---
    const m_ui = window.CreatePopupMenu();
    m_ui.AppendMenuItem(MF_STRING, 20, 'Dark Theme');
    m_ui.AppendMenuItem(MF_STRING, 21, 'Light Theme');
    m_ui.AppendMenuItem(MF_STRING, 22, 'Follow foobar2000 Theme');
    m_ui.CheckMenuRadioItem(20, 22, 20 + themeMode);
    m_ui.AppendMenuSeparator();
    
    m_ui.AppendMenuItem(MF_STRING, 50, 'Main Font...');
    m_ui.AppendMenuItem(MF_STRING, 51, 'Header Font...');
    m_ui.AppendMenuItem(MF_STRING, 36, 'Adjust Section Spacing...');
    m_ui.AppendMenuItem(normalizeStrings ? MF_CHECKED : MF_STRING, 30, 'Normalize Row Labels');
    m_ui.AppendMenuItem(verticalLayout ? MF_CHECKED : MF_STRING, 66, 'Vertical Layout (label above value)');
    m_ui.AppendMenuSeparator();

    m_ui.AppendMenuItem(smoothScrolling ? MF_CHECKED : MF_STRING, 44, '  Smooth Scrolling');

    m_ui.AppendTo(m, MF_STRING, 'Appearance');

    // --- Section 3: Visibility ---
    const m_vis = window.CreatePopupMenu();
    m_vis.AppendMenuItem(showMetadataTags ? MF_CHECKED : MF_STRING, 70, 'Metadata Tags (Artist, Genre, etc.)');
    m_vis.AppendMenuItem(showFileInfo ? MF_CHECKED : MF_STRING, 71, 'File System Info');
    m_vis.AppendMenuItem(showTechnicalInfo ? MF_CHECKED : MF_STRING, 72, 'Technical Stream Info');
    m_vis.AppendMenuItem(showReplayGain ? MF_CHECKED : MF_STRING, 74, 'ReplayGain Data');
    m_vis.AppendMenuItem(showDynamicRange ? MF_CHECKED : MF_STRING, 75, 'Dynamic Range (DR) Info');
    m_vis.AppendMenuItem(showPlaybackStats ? MF_CHECKED : MF_STRING, 73, 'Playback Statistics (foo_playcount)');
    m_vis.AppendTo(m, MF_STRING, 'Visibility');

    // --- Section 4: Header Display ---
    const m_header = window.CreatePopupMenu();
    m_header.AppendMenuItem(showHeader ? MF_CHECKED : MF_STRING, 60, 'Show Header');
    m_header.AppendMenuSeparator();
    m_header.AppendMenuItem(MF_STRING, 61, 'Header Artist Format...');
    m_header.AppendMenuItem(MF_STRING, 62, 'Header Title Format...');
    m_header.AppendMenuItem(MF_STRING, 63, 'Header Optional Line Format...');
    m_header.AppendMenuSeparator();
    const m_align = window.CreatePopupMenu();
    m_align.AppendMenuItem(MF_STRING, 91, 'Left');
    m_align.AppendMenuItem(MF_STRING, 92, 'Center');
    m_align.CheckMenuRadioItem(91, 92, 91 + headerTextAlign);
    m_align.AppendTo(m_header, MF_STRING, 'Text Alignment');
    m_header.AppendMenuSeparator();
    m_header.AppendMenuItem(useAccentForHeaderText ? MF_CHECKED : MF_STRING, 69, 'Accent Header Text');
    m_header.AppendMenuItem(showHeaderSeparator ? MF_CHECKED : MF_STRING, 67, 'Show Separator Line');
    m_header.AppendMenuItem(MF_STRING, 68, 'Separator Line Color...');
    m_header.AppendMenuSeparator();
    m_header.AppendMenuItem(MF_STRING, 64, 'Header Text Color...');
    m_header.AppendTo(m, MF_STRING, 'Header Display');

    // --- Section 5: Visuals ---
    const m_back = window.CreatePopupMenu();
    m_back.AppendMenuItem(enableLinkColors ? MF_CHECKED : MF_STRING, 31, 'Accent Linked Tags');
    m_back.AppendMenuItem(useAccentForHeaders ? MF_CHECKED : MF_STRING, 32, 'Accent Section Headers');
    m_back.AppendMenuItem(propColorizeValuesWithAccent ? MF_CHECKED : MF_STRING, 65, 'Accent All Row Values');
    m_back.AppendMenuItem(accentTagTitles ? MF_CHECKED : MF_STRING, 43, 'Accent Tag Titles');
    m_back.AppendMenuSeparator();
    m_back.AppendMenuItem(MF_STRING, 34, 'Set Custom Accent Color...');
    if (customAccentColor !== -1) m_back.AppendMenuItem(MF_STRING, 35, 'Reset Accent Color');
    m_back.AppendTo(m, MF_STRING, 'Visual Effects');

    m.AppendMenuSeparator();
    m.AppendMenuItem(MF_STRING, 999, 'Configure Panel...');

    const idx = m.TrackPopupMenu(x, y);
    if (idx === 0) return true;

    switch (idx) {
        case 10: case 11:
            sourceMode = idx - 10;
            window.SetProperty('TrackMetadataInfo.SourceMode', sourceMode);
            updateMetadb();
            break;
        case 20: case 21: case 22:
            themeMode = idx - 20;
            window.SetProperty('TrackMetadataInfo.ThemeMode', themeMode);
            applyColors();
            break;
        case 30: normalizeStrings = !normalizeStrings; window.SetProperty('TrackMetadataInfo.NormalizeStrings', normalizeStrings); invalidateLayout(); break;
        case 31: enableLinkColors = !enableLinkColors; window.SetProperty('TrackMetadataInfo.EnableLinkColors', enableLinkColors); requestRepaint(); break;
        case 32: useAccentForHeaders = !useAccentForHeaders; window.SetProperty('TrackMetadataInfo.UseAccentForHeaders', useAccentForHeaders); requestRepaint(); break;
        case 36:
            const val = utils.InputBox(window.ID, "Enter vertical spacing (0-100px):", "Layout Settings", sectionSpacing, false);
            if (val !== null) { sectionSpacing = Math.max(0, Math.min(100, parseInt(val) || 16)); window.SetProperty('TrackMetadataInfo.SectionSpacing', sectionSpacing); invalidateLayout(); }
            break;
        case 44:
            smoothScrolling = !smoothScrolling;
            window.SetProperty('TrackMetadataInfo.SmoothScrolling', smoothScrolling);
            stopSmoothScroll();
            // Turning smooth scrolling off mid-glide must land on the pending target,
            // otherwise the panel stays at a fractional offset until the next event.
            if (!smoothScrolling) { scrollY = scrollTargetY; scrollRefreshHover(); }
            window.Repaint();
            break;
        case 50: pickFont(false); break;
        case 51: pickFont(true); break;
        case 65: propColorizeValuesWithAccent = !propColorizeValuesWithAccent; window.SetProperty('TrackMetadataInfo.ColorizeValuesWithAccent', propColorizeValuesWithAccent); requestRepaint(); break;
        case 43: accentTagTitles = !accentTagTitles; window.SetProperty('TrackMetadataInfo.AccentTagTitles', accentTagTitles); requestRepaint(); break;
        case 66:
            verticalLayout = !verticalLayout;
            window.SetProperty('TrackMetadataInfo.VerticalLayout', verticalLayout);
            invalidateLayout();
            break;
        case 70: case 71: case 72: case 73: case 74: case 75: {
            const visMap = {
                70: ['ShowMetadataTags', v => { showMetadataTags = v; }],
                71: ['ShowFileInfo', v => { showFileInfo = v; }],
                72: ['ShowTechnicalInfo', v => { showTechnicalInfo = v; }],
                73: ['ShowPlaybackStats', v => { showPlaybackStats = v; }],
                74: ['ShowReplayGain', v => { showReplayGain = v; }],
                75: ['ShowDynamicRange', v => { showDynamicRange = v; }],
            };
            const [p, apply] = visMap[idx];
            const cur = !window.GetProperty(`TrackMetadataInfo.${p}`, true);
            apply(cur);
            window.SetProperty(`TrackMetadataInfo.${p}`, cur);
            invalidateLayout();
            break;
        }
        case 34:
            const newCol = utils.ColourPicker(window.ID, customAccentColor !== -1 ? customAccentColor : colors.accent);
            if (newCol !== customAccentColor) {
                customAccentColor = newCol;
                window.SetProperty('TrackMetadataInfo.CustomAccentColor', customAccentColor);
                applyColors();
            }
            break;
        case 35: customAccentColor = -1; window.SetProperty('TrackMetadataInfo.CustomAccentColor', -1); applyColors(); break;
        case 91: headerTextAlign = 0; window.SetProperty('TrackMetadataInfo.HeaderTextAlign', headerTextAlign); invalidateLayout(); break;
        case 92: headerTextAlign = 1; window.SetProperty('TrackMetadataInfo.HeaderTextAlign', headerTextAlign); invalidateLayout(); break;
        case 69: useAccentForHeaderText = !useAccentForHeaderText; window.SetProperty('TrackMetadataInfo.UseAccentForHeaderText', useAccentForHeaderText); applyColors(); break;
        case 67: showHeaderSeparator = !showHeaderSeparator; window.SetProperty('TrackMetadataInfo.ShowHeaderSeparator', showHeaderSeparator); invalidateLayout(); break;
        case 68:
            const newSepCol = utils.ColourPicker(window.ID, headerSeparatorColor);
            if (newSepCol !== headerSeparatorColor) {
                headerSeparatorColor = newSepCol;
                window.SetProperty('TrackMetadataInfo.HeaderSeparatorColor', headerSeparatorColor);
                window.Repaint();
            }
            break;
        case 60: showHeader = !showHeader; window.SetProperty('TrackMetadataInfo.ShowHeader', showHeader); invalidateLayout(); break;
        case 61:
            const artistFmt = utils.InputBox(window.ID, "Enter artist format (e.g., %artist%):", "Header Settings", headerArtistFormat, false);
            if (artistFmt !== null) { headerArtistFormat = artistFmt; window.SetProperty('TrackMetadataInfo.HeaderArtistFormat', headerArtistFormat); invalidateLayout(); }
            break;
        case 62:
            const titleFmt = utils.InputBox(window.ID, "Enter title format (e.g., %title%):", "Header Settings", headerTitleFormat, false);
            if (titleFmt !== null) { headerTitleFormat = titleFmt; window.SetProperty('TrackMetadataInfo.HeaderTitleFormat', headerTitleFormat); invalidateLayout(); }
            break;
        case 63:
            const optFmt = utils.InputBox(window.ID, "Enter optional line format (e.g., %album%):", "Header Settings", headerOptionalFormat, false);
            if (optFmt !== null) { headerOptionalFormat = optFmt; window.SetProperty('TrackMetadataInfo.HeaderOptionalFormat', headerOptionalFormat); invalidateLayout(); }
            break;
        case 64:
            const newHeaderCol = utils.ColourPicker(window.ID, headerTextColor !== -1 ? headerTextColor : colors.text);
            if (newHeaderCol !== headerTextColor) {
                headerTextColor = newHeaderCol;
                window.SetProperty('TrackMetadataInfo.HeaderTextColor', headerTextColor);
                applyColors();
            }
            break;
        case 999: window.ShowConfigureV2(); break;
    }
    return true;
}

/**
 * Applies a new scroll position. With smooth scrolling enabled the position
 * glides towards the target, otherwise it jumps straight there.
 */
function applyScroll(next) {
    const maxScroll = Math.max(0, totalContentHeight - window.Height);
    const clamped = Math.max(0, Math.min(maxScroll, next));
    if (clamped === scrollY) return;

    scrollTargetY = clamped; // keep the smooth target in sync even when smooth is off

    if (!smoothScrolling || Math.abs(clamped - scrollY) < lineHeight * 2) {
        // Instant: smooth scrolling off, or a small move such as a keyboard arrow
        // (gliding a couple of pixels reads as a stutter rather than as motion).
        stopSmoothScroll();
        scrollY = clamped;
        scrollRefreshHover();
        requestRepaint();
        return;
    }

    startSmoothScroll();
}

function startSmoothScroll() {
    stopSmoothScroll(); // a new target restarts the glide from where we are now

    const from = scrollY;
    const to = scrollTargetY;
    if (from === to) return;

    const distance = Math.abs(to - from);
    const duration = Math.max(SMOOTH_SCROLL_MIN_MS, Math.min(SMOOTH_SCROLL_MAX_MS,
        80 + distance * SMOOTH_SCROLL_MS_PER_PX));
    const startedAt = Date.now();
    let shownY = Math.round(from); // offset of the frame currently on screen

    const animate = () => {
        const t = Math.min(1, (Date.now() - startedAt) / duration);
        if (t >= 1) {
            scrollY = to;
            smoothScrollTimer = null;
            // Hover was intentionally left alone during the glide, so refresh it once
            // at the final position (underlines follow the content under a still mouse).
            scrollRefreshHover();
            window.Repaint();
            return;
        }

        // ease-out cubic: quick take-off, soft landing
        const eased = 1 - Math.pow(1 - t, 3);
        scrollY = from + (to - from) * eased;

        const rounded = Math.round(scrollY);
        if (rounded !== shownY) {
            shownY = rounded;
            window.Repaint();
        }
        smoothScrollTimer = window.SetTimeout(animate, SMOOTH_SCROLL_FRAME_MS);
    };

    smoothScrollTimer = window.SetTimeout(animate, SMOOTH_SCROLL_FRAME_MS);
}

/** Cancels a running smooth-scroll animation. */
function stopSmoothScroll() {
    if (smoothScrollTimer) {
        window.ClearTimeout(smoothScrollTimer);
        smoothScrollTimer = null;
    }
}

function on_mouse_wheel(step) {
    // Clamp so high-resolution wheels and touchpads don't rocket past the content
    const clamped = Math.max(-3, Math.min(3, step));
    const base = smoothScrolling ? scrollTargetY : scrollY; // build on the pending animation target
    applyScroll(base - clamped * lineHeight * 3);
}

function on_key_down(vkey) {
    const base = smoothScrolling ? scrollTargetY : scrollY; // build on the pending animation target
    if (vkey === VK_UP) { applyScroll(base - lineHeight); return true; }
    if (vkey === VK_DOWN) { applyScroll(base + lineHeight); return true; }
    if (vkey === VK_PGUP) { applyScroll(base - window.Height); return true; }
    if (vkey === VK_PGDN) { applyScroll(base + window.Height); return true; }
    if (vkey === VK_HOME) { applyScroll(0); return true; }
    if (vkey === VK_END) { applyScroll(totalContentHeight); return true; }
    return false;
}

function on_mouse_move(x, y) {
    m_x = x;
    m_y = y;
    updateHover(x, y);
    return false;
}

/** Re-runs hover detection at the last known mouse position, used after scrolling. */
function scrollRefreshHover() {
    // Hit-testing uses drawScrollY, so bring it up to date before re-checking:
    // this runs before the repaint that would normally update it.
    drawScrollY = Math.round(scrollY);
    if (m_x > -1) updateHover(m_x, m_y);
}

/**
 * Recomputes hover state (row, value, cursor, folder hint) for a point.
 * Also re-run after scrolling so underlines follow content under a still mouse.
 */
function updateHover(x, y) {
    let cursor = IDC_ARROW;

    // Sync drawScrollY so hit-testing matches the pixels on screen during a
    // smooth-scroll glide between integer positions.
    drawScrollY = Math.round(scrollY);

    const item = findRowAtPosition(x, y);
    const oldRowIdx = hoverRowIdx;
    const oldValIdx = hoverValueIdx;

    hoverRowIdx = item ? item.rowIdx : -1;
    hoverValueIdx = item ? getValueIndexAt(x, y, item) : -1;

    if (isOverLabel(item, x, y) || (item && item.type === 'header') || hoverValueIdx !== -1) cursor = IDC_HAND;

    let hintText = "";
    if (x >= folderBtnRect.x && x <= folderBtnRect.x + folderBtnRect.w &&
        y >= folderBtnRect.y && y <= folderBtnRect.y + folderBtnRect.h) {
        cursor = IDC_HAND;
        hintText = "Open containing folder";
    }

    window.SetCursor(cursor);

    if (!notifyText) {
        if (hintText) {
            if (tooltip.Text !== hintText) { tooltip.Text = hintText; tooltip.Activate(); }
        } else {
            tooltip.Deactivate();
        }
    }

    if (hoverRowIdx !== oldRowIdx || hoverValueIdx !== oldValIdx) requestRepaint();
}

function on_mouse_lbtn_up(x, y) {
    const item = findRowAtPosition(x, y);
    const labelHit = isOverLabel(item, x, y);

    if (item) {
        // Header toggle logic: only if click is over the header text
        if (item.type === 'header') {
            // The folder icon sits inside the header's toggle hit-area, so handle
            // it first to avoid collapsing the section when opening Explorer.
            if (item.sectionType === 'file' &&
                x >= folderBtnRect.x && x <= folderBtnRect.x + folderBtnRect.w &&
                y >= folderBtnRect.y && y <= folderBtnRect.y + folderBtnRect.h) {
                if (currentMetadb && currentMetadb.Path) {
                    utils.Run('explorer.exe', '/select,"' + currentMetadb.Path + '"', '', '', ShowWindow.Normal);
                }
                return true;
            }
            const headerText = `${collapsed[item.sectionType] ? '\u25B6' : '\u25BC'}  ${item.label}`;
            const headerTextWidth = headerTextWidths[item.sectionType];
            if (x >= padding && x <= padding + headerTextWidth + HEADER_TEXT_PADDING) {
                const key = item.sectionType;
                collapsed[key] = !collapsed[key];
                window.SetProperty(`TrackMetadataInfo.Collapsed.${key}`, collapsed[key]);
                invalidateLayout();
                return true;
            }
        } else if (labelHit && item.tagName) {
            const copyFormat = item.copyFormat;
            const tName = item.tagName.toLowerCase();
            const tagToCopy = copyFormat ? `"${copyFormat}"`
                : (tName === 'encoding' || item.type === 'info')
                    ? `"$info(${tName})"`
                    : `"%${tName}%"`;
            utils.SetClipboardText(tagToCopy);
            showTooltipNotification(`Copied tag: ${tagToCopy}`);
            return true;
        }

        const valIdx = getValueIndexAt(x, y, item);
        if (valIdx !== -1) {
            const clickedVal = item.values[valIdx];
            const tagName = item.tagName.toUpperCase();
            const isInfo = item.type === 'info';
            let query;
            const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
            const safeVal = esc(clickedVal);

            if (item.label === 'Folder Name') {
                query = `"$directory_path(%path%)" IS "${safeVal}"`;
            } else if (isInfo) {
                query = `%${tagName.toLowerCase()}% IS "${safeVal}"`;
            } else {
                const prefixMap = {
                    'GENRE': 'genre IS "',
                    'ARTIST': 'artist IS "',
                    'ALBUM': 'album IS "'
                };
                const prefix = prefixMap[tagName] || `${tagName.toLowerCase()} IS "`;
                query = `${prefix}${safeVal}"`;
            }
            
            const plName = tagName === 'GENRE' ? `Genre: ${clickedVal}` : clickedVal;
            try { plman.CreateAutoPlaylist(plman.PlaylistCount, plName, query, "", 1);
            plman.ActivePlaylist = plman.PlaylistCount - 1;
            } catch (e) {
                showTooltipNotification(`Autoplaylist error: ${e}`);
            }
            return true;
        }
    }
    return false;
}

function getValueIndexAt(x, y, item) {
    if (!item.valueRects || !item.isLink) return -1;
    // Use the rounded offset the painter used, so the hit area matches the pixels
    // on screen while a smooth-scroll glide is between two integer positions.
    const startTextY = (item.y - drawScrollY) + item.valueTopOffset;

    for (const rect of item.valueRects) {
        const rectY = startTextY + rect.lineIdx * lineH;
        if (x >= rect.x && x <= rect.x + rect.w && y >= rectY && y <= rectY + lineH) return rect.idx;
    }
    return -1;
}

/** True when the point is over the row's clickable tag name. */
function isOverLabel(item, x, y) {
    if (!item || item.type === 'header' || item.type === 'headerText') return false;
    const top = item.y - drawScrollY;
    if (verticalLayout) {
        return typeof item.labelLineH === 'number'
            && x >= padding + V_INDENT && x <= padding + layoutW.content
            && y >= top + item.labelTopOffset && y <= top + item.labelTopOffset + item.labelLineH;
    }
    return x >= padding && x <= padding + layoutW.label;
}

/** Draws a row's label and value. No hover state, so it is safe to cache. */
function drawRow(gr, item, x, y, labelWidth, valueWidth, labelColor, valueColor, linkColor) {
    let textX, textW;

    if (verticalLayout) {
        // Tag name rendered above the value, always in the accent color
        const labelW = layoutW.content - V_INDENT;
        textX = x + V_INDENT;
        textW = labelW - VALUE_PADDING;

        gr.GdiDrawText(item.label, textFont, linkColor, textX, y + item.labelTopOffset, labelW, item.labelLineH, DT_LEFT | DT_VCENTER | DT_NOPREFIX);
        gr.FillSolidRect(textX, y + item.barYOffset, Math.min(item.labelTextW, labelW), V_BAR_H, linkColor);
    } else {
        // Tag titles (field names) take the accent color when the option is enabled
        textX = x + labelWidth + LABEL_VALUE_SPACING;
        textW = valueWidth;

        gr.GdiDrawText(item.label, textFont, accentTagTitles ? linkColor : labelColor, x, y, labelWidth, lineHeight, DT_LEFT | DT_VCENTER | DT_NOPREFIX);
    }

    // Values keep the normal text color in Vertical Layout
    const displayColor = verticalLayout
        ? valueColor
        : ((item.isLink && enableLinkColors) || propColorizeValuesWithAccent ? linkColor : valueColor);

    const startTextY = y + item.valueTopOffset;
    item.wrappedLines.forEach((line, i) => {
        gr.GdiDrawText(line, textFont, displayColor, textX, startTextY + i * lineH, textW, lineH, DT_LEFT | DT_TOP | DT_END_ELLIPSIS | DT_NOPREFIX);
    });
}

/** Underline under the value currently hovered with the mouse. */
function drawHoverUnderline(gr) {
    if (hoverRowIdx < 0 || hoverRowIdx >= rowItems.length) return;
    const item = rowItems[hoverRowIdx];
    if (!item.isLink || hoverValueIdx === -1 || !item.valueRects) return;

    const rect = item.valueRects.find(r => r.idx === hoverValueIdx);
    if (!rect) return;

    const lineY = (item.y - drawScrollY) + item.valueTopOffset + rect.lineIdx * lineH + (lineH - LINE_PADDING) - 1;
    const color = verticalLayout
        ? colors.text
        : ((item.isLink && enableLinkColors) || propColorizeValuesWithAccent ? colors.accent : colors.text);
    gr.DrawLine(rect.x, lineY, rect.x + rect.w, lineY, 1, color);
}

/** The file-section folder icon, drawn per frame so its hover tint stays live. */
function drawFolderIcon(gr) {
    if (!folderBtnRect.w) return;
    const isHover = m_x >= folderBtnRect.x && m_x <= folderBtnRect.x + folderBtnRect.w &&
        m_y >= folderBtnRect.y && m_y <= folderBtnRect.y + folderBtnRect.h;
    gr.GdiDrawText(isHover ? '\uD83D\uDCC2' : '\uD83D\uDCC1', textFont, isHover ? RGB(255, 212, 93) : colors.accent,
        folderBtnRect.x, folderBtnRect.y, folderBtnRect.w, folderBtnRect.h, DT_CENTER | DT_VCENTER | DT_NOPREFIX);
}

/** Shared row dispatcher: header text, separator, section header or metadata row. */
function drawRowItem(gr, item, y) {
    if (item.type === 'headerText') {
        const textAlign = headerTextAlign === 1 ? DT_CENTER : DT_LEFT;
        gr.GdiDrawText(item.text, headerFont, colors.header, padding, y, layoutW.content, item.height, textAlign | DT_VCENTER | DT_END_ELLIPSIS | DT_NOPREFIX);
    } else if (item.type === 'headerSeparator') {
        gr.FillSolidRect(padding, y + _scale(1), layoutW.content, _scale(2), headerSeparatorColor);
    } else if (item.type === 'header') {
        const headerTextWidth = headerTextWidths[item.sectionType] || 0;
        const titleColor = useAccentForHeaders ? colors.accent : colors.text;
        gr.GdiDrawText(item.fullText, sectionFont, titleColor, padding, y, headerTextWidth + HEADER_TEXT_PADDING, lineHeight, DT_LEFT | DT_VCENTER | DT_NOPREFIX);
        // The folder icon is intentionally left to drawFolderIcon(), which runs after
        // the rows so its hover tint stays live.
    } else {
        drawRow(gr, item, padding, y, layoutW.label, layoutW.value, colors.label, colors.text, colors.accent);
    }
}

function on_paint(gr) {
    if (!window.Width || !window.Height || !window.IsVisible) return;
    const w = window.Width;
    const h = window.Height;

    // Rebuild the cached layout here: this is the only place with a graphics
    // object available for CalcTextWidth measurements.
    if (layoutDirty) {
        stopSmoothScroll(); // a stale target would fight the rebuilt layout
        rebuildLayout(gr);
        clampScroll();
        layoutDirty = false;
    }

    // All drawing uses an integer scroll offset: a fractional one makes GDI round
    // each row independently, so rows shift by a pixel and the text appears to buzz.
    drawScrollY = Math.round(scrollY);

    // Locate the file header so the folder icon can be drawn on top of the rows
    folderBtnRect.x = 0;
    folderBtnRect.y = 0;
    folderBtnRect.w = 0;
    folderBtnRect.h = 0;
    if (fileHeaderIdx >= 0 && fileHeaderIdx < rowItems.length) {
        const fh = rowItems[fileHeaderIdx];
        const iconY = fh.y - drawScrollY;
        if (iconY > -HEADER_ICON_SIZE && iconY < h) {
            folderBtnRect.x = Math.round(padding + (headerTextWidths['file'] || 0) + HEADER_ICON_PADDING);
            folderBtnRect.y = iconY;
            folderBtnRect.w = HEADER_ICON_SIZE;
            folderBtnRect.h = lineHeight;
        }
    }

    // Rows are painted straight onto the panel graphics, the same way in both
    // scrolling modes. An offscreen content bitmap was tried here and removed: text
    // rasterised offscreen with GdiDrawText comes back with ClearType artifacts that
    // show up as doubled/ghosted glyphs once the bitmap is composited over the panel.
    gr.FillSolidRect(0, 0, w, h, colors.bg);
    const startRow = findFirstVisibleRow(drawScrollY);
    for (let i = startRow; i < rowItems.length; i++) {
        const item = rowItems[i];
        const y = item.y - drawScrollY;
        if (y > h) break;
        drawRowItem(gr, item, y);
    }

    drawFolderIcon(gr);
    drawHoverUnderline(gr);
}

function on_script_unload() {
    if (updateMetadbTimer) window.ClearTimeout(updateMetadbTimer);
    if (repaintTimer) window.ClearTimeout(repaintTimer);
    if (notifyTimer) window.ClearTimeout(notifyTimer);
    stopSmoothScroll();
    // Drop the cached GDI font references (no font release API in JSplitter).
    headerFont = textFont = sectionFont = null;
    // Deactivate the shared tooltip instance so it does not linger after the panel unloads.
    if (tooltip) tooltip.Deactivate();
}

// Initialize metadata on startup
updateMetadb();
