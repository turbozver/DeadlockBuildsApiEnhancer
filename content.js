if (window.__DBH_LOADED) {
    try { if (typeof boot === 'function') { boot(); } } catch (e) { /* ignore */ }
} else {
    window.__DBH_LOADED = true;

const HEROES = [
    { id: 6, name: "Abrams", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bull_card.webp" },
    { id: 15, name: "Bebop", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bebop_card.webp" },
    { id: 11, name: "Dynamo", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/sumo_card.webp" },
    { id: 17, name: "Grey Talon", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/archer_card.webp" },
    { id: 13, name: "Haze", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp" },
    { id: 1, name: "Infernus", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/inferno_card.webp" },
    { id: 20, name: "Ivy", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/tengu_card.webp" },
    { id: 12, name: "Kelvin", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp" },
    { id: 4, name: "Lady Geist", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp" },
    { id: 31, name: "Lash", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/lash_card.webp" },
    { id: 8, name: "McGinnis", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/engineer_card.webp" },
    { id: 18, name: "Mo & Krill", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/digger_card.webp" },
    { id: 10, name: "Paradox", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chrono_card.webp" },
    { id: 50, name: "Pocket", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp" },
    { id: 2, name: "Seven", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp" },
    { id: 3, name: "Vindicta", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/hornet_card.webp" },
    { id: 25, name: "Warden", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/warden_card.webp" },
    { id: 7, name: "Wraith", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/wraith_card.webp" },
    { id: 27, name: "Yamato", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/yamato_card.webp" },
    { id: 35, name: "Viscous", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/viscous_card.webp" },
    { id: 19, name: "Shiv", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp" },
    { id: 52, name: "Mirage", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp" },
    { id: 16, name: "Calico", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/nano_card.webp" },
    { id: 14, name: "Holliday", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/astro_card.webp" },
    { id: 60, name: "Sinclair", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp" },
    { id: 58, name: "Vyper", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kali_card.webp" },
    { id: 63, name: "Mina", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp" },
    { id: 72, name: "Billy", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/punkgoat_card.webp" },
    { id: 69, name: "The Doorman", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp" },
    { id: 67, name: "Paige", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp" },
    { id: 64, name: "Drifter", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/drifter_card.webp" },
    { id: 66, name: "Victor", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp" },
    { id: 79, name: "Rem", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/familiar_card.webp" },
    { id: 76, name: "Graves", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp" },
    { id: 80, name: "Silver", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp" },
    { id: 65, name: "Venator", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/priest_card.webp" },
    { id: 81, name: "Celeste", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/unicorn_card.webp" },
    { id: 77, name: "Apollo", img: "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/fencer_card.webp" }
].sort((a, b) => a.name.localeCompare(b.name));

const DEFAULT_SETTINGS = {
    enabled: true,
    viewMode: "json",
    renderRawJson: true,
    compactRawJson: true
};

const LANGUAGES = [
    "English",
    "German",
    "French",
    "Italian",
    "Korean",
    "Spanish (Spain)",
    "Chinese (Simplified)",
    "Russian",
    "Thai",
    "Japanese",
    "Portuguese (Portugal)",
    "Polish",
    "Czech",
    "Turkish",
    "Portuguese (Brazil)",
    "Ukrainian",
    "Spanish (Latin America)",
    "Vietnamese"
];
const TIME_KEYS = ["timestamp", "created_at", "updated_at", "published_at", "last_updated_at", "last_updated", "last_updated_timestamp", "publish_timestamp"];
const BUILD_ID_KEYS = ["build_id", "hero_build_id"];
const COMPACT_NULL_KEYS = ["num_ignores", "num_reports", "num_weekly_favorites", "rollup_category", "development_build"];
const COMPACT_COLLAPSE_KEYS = ["tags", "details"];
const HERO_BY_ID = new Map(HEROES.map((hero) => [String(hero.id), hero]));

let settings = { ...DEFAULT_SETTINGS };
let observer = null;
let annotationTimer = null;
let retryTimer = null;
let originalJsonText = "";
let currentBuildCount = null;
let currentRecords = [];
const IS_EXTENSION_PAGE = /^moz-extension:|^chrome-extension:/i.test(location.protocol);
let uiState = {
    search: "",
    heroId: "",
    heroQuery: "",
    heroActiveIndex: 0,
    sort: "updated-desc"
};

// Respect a useCustomViewer setting so that in browsers where the custom viewer is disabled
// the content script runs in-place (Chrome legacy behavior). Default to true on Firefox.
const DEFAULT_USE_CUSTOM = (typeof navigator !== 'undefined' && /Firefox/i.test(navigator.userAgent));
let useCustomViewer = DEFAULT_USE_CUSTOM;

chrome.storage.local.get(Object.assign({}, DEFAULT_SETTINGS, { useCustomViewer: DEFAULT_USE_CUSTOM }), (data) => {
    settings = normalizeSettings(data);
    useCustomViewer = data.useCustomViewer === true;
    const isExtensionPage = /^moz-extension:|^chrome-extension:/i.test(location.protocol);
    // Boot when:
    //  - we're on the extension viewer page, OR
    //  - user explicitly selected 'external' mode, OR
    //  - the custom viewer feature is disabled (useCustomViewer === false) so we should operate in-place
    if (settings.enabled && (isExtensionPage || settings.viewMode === 'external' || useCustomViewer === false)) {
        try {
            boot();
        } catch (e) {
            console.error('content.js: boot() failed at storage.get', e);
        }
    }
});

chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;

    // Update known settings
    Object.keys(DEFAULT_SETTINGS).forEach((key) => {
        if (key in changes) settings[key] = changes[key].newValue ?? DEFAULT_SETTINGS[key];
    });
    // Keep useCustomViewer in sync
    if ('useCustomViewer' in changes) {
        useCustomViewer = changes.useCustomViewer.newValue === true;
    }
    settings = normalizeSettings(settings);

    clearRetry();
    disconnectObserver();

    if (settings.enabled) {
        restoreRawJsonShell();
        // Boot if extension page OR external mode OR custom viewer disabled
        const isExtensionPage = /^moz-extension:|^chrome-extension:/i.test(location.protocol);
        if (isExtensionPage || settings.viewMode === 'external' || useCustomViewer === false) {
            boot();
        } else {
            // If custom viewer is enabled and we're on a normal API page, we may not boot here
            removePanel();
            restoreRawJsonShell();
        }
    } else {
        removePanel();
        restoreRawJsonShell();
    }
});

function boot() {
    if (settings.viewMode === "ui") {
        renderUiOrRetry();
        return;
    }

    if (settings.viewMode === "json") {
        const rawRendered = renderRawJsonIfNeeded();
        if (rawRendered) {
            createPanel();
            return;
        }
        scheduleRetry(() => renderRawJsonIfNeeded());
    }

    createPanel();
    syncExternalCompactJson();
    annotateExistingDom();
    watchDom();
}

function createPanel() {
    removePanel();

    const panel = document.createElement("aside");
    panel.id = "builds-panel";

    const sortLabel = document.createElement("div");
    sortLabel.className = "builds-section-label";
    sortLabel.textContent = "Sort";
    panel.appendChild(sortLabel);

    const sortDiv = document.createElement("div");
    sortDiv.id = "builds-sort";
    sortDiv.append(
        createButton("Updated", () => setParam("sort_by", "updated_at")),
        createButton("Favorites", () => setParam("sort_by", "favorites"))
    );
    panel.appendChild(sortDiv);

    const heroLabel = document.createElement("div");
    heroLabel.className = "builds-section-label";
    heroLabel.textContent = "Hero Filter";
    panel.appendChild(heroLabel);

    if (IS_EXTENSION_PAGE) {
    // Copy original link input + icon button (will be inserted above the builds-count)
    const copyRow = document.createElement('div');
    copyRow.className = 'builds-copy-row';
    // Style: single compact gray bar with input and copy icon
    copyRow.style.display = 'flex';
    copyRow.style.alignItems = 'center';
    copyRow.style.gap = '0';
    // reduced padding to fit the panel (small inner spacing)
    copyRow.style.padding = '3px';
    // neutral gray to match the panel theme
    copyRow.style.background = '#2b2b2b';
    copyRow.style.borderRadius = '6px';
    copyRow.style.overflow = 'hidden';
    copyRow.style.marginBottom = '8px';

    const copyInput = document.createElement('input');
    copyInput.type = 'text';
    copyInput.id = 'builds-copy-input';
    copyInput.readOnly = false; // allow editing
    // Show the extension viewer URL so the user can edit the fragment directly
    const currentMode = (IS_EXTENSION_PAGE && window.__DBH_MODE) ? window.__DBH_MODE : 'json';
    if (IS_EXTENSION_PAGE) {
        // If already on the extension viewer page, show the original API URL (merged with current search)
        if (window.__DBH_ORIGINAL_URL) {
            try {
                const base = new URL(window.__DBH_ORIGINAL_URL);
                // Merge any search params from the viewer location (viewer.html?params#token:mode)
                if (location.search) {
                    try {
                        const sp = new URLSearchParams(location.search);
                        sp.delete('o');
                        sp.delete('t');
                        base.search = sp.toString() ? `?${sp.toString()}` : '';
                    } catch (e) {
                        base.search = location.search;
                    }
                }
                copyInput.value = base.href;
            } catch (e) {
                copyInput.value = window.__DBH_ORIGINAL_URL;
            }
        } else {
            // Fallback: show the viewer location
            copyInput.value = location.href;
        }
    } else {
        const currentOriginal = (IS_EXTENSION_PAGE && window.__DBH_ORIGINAL_URL) ? window.__DBH_ORIGINAL_URL : location.href;
        // Place original URL's search BEFORE the hash so changing params updates the page
        let originalSearch = '';
        try { originalSearch = new URL(currentOriginal).search || ''; } catch (e) { originalSearch = ''; }
        // Do not generate viewer URLs that embed the original as 'o='; show the clean viewer URL with API search params instead
        const viewerUrl = chrome.runtime.getURL(`viewer.html${originalSearch}`);
        copyInput.value = viewerUrl;
    }
    copyInput.style.flex = '1 1 auto';
    copyInput.style.fontSize = '12px';
    copyInput.style.padding = '6px 8px';
    // darker border and background to blend with panel theme
    copyInput.style.border = '1px solid #1b1b1b';
    copyInput.style.background = '#111111';
    copyInput.style.color = '#e6e6e6';
    copyInput.style.textDecoration = 'none';
    copyInput.style.cursor = 'text';
    copyInput.style.outline = 'none';
    // make input and button appear as a single control
    copyInput.style.borderRadius = '4px 0 0 4px';
    copyInput.style.borderRight = 'none';

    // Prevent accidental select-all on click: if the entire input gets selected by other handlers, collapse selection
    copyInput.addEventListener('mouseup', () => {
        const val = copyInput.value || '';
        setTimeout(() => {
            if (copyInput.selectionStart === 0 && copyInput.selectionEnd === val.length) {
                // collapse selection to the start (avoid selecting all)
                copyInput.setSelectionRange(0, 0);
            }
        }, 0);
    });

    // on enter, update the viewer by refetching the provided URL or viewer fragment
    copyInput.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
            ev.preventDefault();
            let inputVal = copyInput.value.trim();
            if (!inputVal) return;

            // If the input contains a viewer.html URL, extract token/encoded-from and optional appended query
            let appendedQuery = '';
            try {
                const viewerPrefix = chrome.runtime.getURL('viewer.html');
                if (inputVal.startsWith(viewerPrefix)) {
                        const parsed = new URL(inputVal);
                        // First, check for o/t in the search params (viewer.html?...&o=encodedOriginal or &t=token)
                        const params = parsed.searchParams;
                        const oParam = params.get('o');
                        const tParam = params.get('t');
                        if (oParam || tParam) {
                            // Build appendedQuery from remaining params after removing o/t
                            try {
                                const clone = new URL(inputVal);
                                const sp = clone.searchParams;
                                sp.delete('o'); sp.delete('t');
                                const remaining = sp.toString() ? `?${sp.toString()}` : '';
                                if (oParam) {
                                    try {
                                        const decoded = decodeURIComponent(oParam);
                                        inputVal = decoded + remaining;
                                        appendedQuery = '';
                                    } catch (e) {
                                        inputVal = oParam + remaining;
                                        appendedQuery = '';
                                    }
                                } else {
                                    // token present
                                    inputVal = tParam;
                                    appendedQuery = remaining;
                                }
                            } catch (e) {
                                // fallback to original behavior if parsing fails
                            }
                        } else {
                            // Fallback to legacy hash-based encoded token or fragment form
                            const hash = parsed.hash ? parsed.hash.substring(1) : '';
                            const m = hash.match(/^([^:]+):([^?]+)(\?.*)?$/);
                            if (m) {
                                const encoded = m[1] || '';
                                appendedQuery = m[3] || '';
                                // If encoded looks like percent-encoded URL or decodes to http(s), use decoded URL; otherwise treat as token
                                let isToken = true;
                                try {
                                    const decoded = decodeURIComponent(encoded);
                                    if (/^https?:\/\//i.test(decoded)) isToken = false;
                                    if (encoded.indexOf('%') >= 0) isToken = false;
                                } catch (e) {
                                    // assume token
                                }

                                if (!isToken) {
                                    inputVal = decodeURIComponent(encoded) + (appendedQuery || '');
                                } else {
                                    // pass token as originalUrl and include appendedQuery separately
                                    inputVal = encoded; // token
                                }
                            }
                        }
                }
            } catch (e) {
                // not a viewer URL — continue with raw input
            }

            const targetUrl = inputVal;
            try {
                const message = { type: 'refetch', originalUrl: targetUrl };
                if (appendedQuery && !/^https?:\/\//i.test(targetUrl)) message.appendedQuery = appendedQuery;
                chrome.runtime.sendMessage(message, (response) => {
                    if (!(response && response.ok)) {
                        console.error('Failed to refetch updated URL', response);

                            // Fallback: if we had appendedQuery and are on an extension page with a known original URL,
                            // merge appendedQuery into window.__DBH_ORIGINAL_URL and try refetching that merged URL.
                            if (appendedQuery && IS_EXTENSION_PAGE && window.__DBH_ORIGINAL_URL) {
                                try {
                                    const base = new URL(window.__DBH_ORIGINAL_URL);
                                    const q = appendedQuery.startsWith('?') ? appendedQuery.substring(1) : appendedQuery;
                                    const params = new URLSearchParams(q);
                                    for (const [k, v] of params.entries()) base.searchParams.set(k, v);
                                    const merged = base.href;
                                    chrome.runtime.sendMessage({ type: 'refetch', originalUrl: merged }, (resp2) => {
                                        if (resp2 && resp2.ok && resp2.text) {
                                            if (resp2.originalUrl) window.__DBH_ORIGINAL_URL = resp2.originalUrl;
                                            // update input to canonical token form if present
                                            if (IS_EXTENSION_PAGE) {
                                                    copyInput.value = resp2.originalUrl || (window.__DBH_ORIGINAL_URL || merged);
                                            } else {
                                                    try {
                                                        const canonicalSearch = resp2.originalUrl ? new URL(resp2.originalUrl).search || '' : '';
                                                        copyInput.value = chrome.runtime.getURL(`viewer.html${canonicalSearch}`);
                                                    } catch (e) {
                                                        copyInput.value = chrome.runtime.getURL(`viewer.html`);
                                                    }
                                            }
                                        } else {
                                                // place merged search before hash
                                                if (IS_EXTENSION_PAGE) {
                                                    try {
                                                        copyInput.value = window.__DBH_ORIGINAL_URL || merged;
                                                    } catch (e) {
                                                        copyInput.value = window.__DBH_ORIGINAL_URL || merged;
                                                    }
                                                } else {
                                                    try {
                                                        const canonicalSearch = new URL(window.__DBH_ORIGINAL_URL || merged).search || '';
                                                        copyInput.value = chrome.runtime.getURL(`viewer.html${canonicalSearch}`);
                                                    } catch (e) {
                                                        copyInput.value = chrome.runtime.getURL(`viewer.html${canonicalSearch ? canonicalSearch : ''}`);
                                                    }
                                            }
                                            {
                                            const effectiveMode = (IS_EXTENSION_PAGE && window.__DBH_MODE) ? window.__DBH_MODE : settings.viewMode || 'json';
                                            applyFetchedJson(resp2.text, effectiveMode);
                                        }
                                            return;
                                        }
                                        console.error('Fallback refetch also failed', resp2);
                                    });
                                    return;
                                } catch (e) {
                                    console.error('Fallback merge error', e);
                                }
                            }

                            return;
                        }
                        if (response.originalUrl) window.__DBH_ORIGINAL_URL = response.originalUrl;
                        // update the input value to a canonical viewer URL
                        if (response.token) {
                            try {
                                const canonicalSearch = response.originalUrl ? new URL(response.originalUrl).search || '' : '';
                                // Prefer showing API URL when inside extension viewer
                                if (IS_EXTENSION_PAGE) {
                                    copyInput.value = response.originalUrl || window.__DBH_ORIGINAL_URL || targetUrl;
                                } else {
                                    try {
                                        // Do not create token-based viewer URLs; show clean viewer URL
                                        copyInput.value = chrome.runtime.getURL(`viewer.html${canonicalSearch}`);
                                    } catch (e) {
                                        // fallback to showing clean viewer URL
                                        try {
                                            const canonicalSearch = new URL(window.__DBH_ORIGINAL_URL || targetUrl).search || '';
                                            copyInput.value = chrome.runtime.getURL(`viewer.html${canonicalSearch}`);
                                        } catch (e2) {
                                            copyInput.value = chrome.runtime.getURL(`viewer.html`);
                                        }
                                    }
                                }
                            } catch (e) {
                                // If building canonical URL fails, fall back to clean viewer URL
                                try {
                                    const canonicalSearch2 = new URL(window.__DBH_ORIGINAL_URL || targetUrl).search || '';
                                    const newViewerUrl = chrome.runtime.getURL(`viewer.html${canonicalSearch2}`);
                                    copyInput.value = newViewerUrl;
                                } catch (e2) {
                                    const newViewerUrl = chrome.runtime.getURL(`viewer.html`);
                                    copyInput.value = newViewerUrl;
                                }
                            }
                        } else {
                            try {
                                const canonicalSearch = new URL(window.__DBH_ORIGINAL_URL || targetUrl).search || '';
                                const newViewerUrl = chrome.runtime.getURL(`viewer.html${canonicalSearch}`);
                                copyInput.value = newViewerUrl;
                            } catch (e) {
                                const newViewerUrl = chrome.runtime.getURL(`viewer.html`);
                                copyInput.value = newViewerUrl;
                            }
                        }
                        // apply fetched text in-place if present
                        if (response.text) {
                            const effectiveMode = (IS_EXTENSION_PAGE && window.__DBH_MODE) ? window.__DBH_MODE : settings.viewMode || 'json';
                            applyFetchedJson(response.text, effectiveMode);
                        }

                        // Update viewer URL so future reloads preserve the API search params (do not include viewer-only tokens)
                        try {
                            if (IS_EXTENSION_PAGE) {
                                let canonicalSearch = '';
                                if (response.originalUrl) {
                                    try { canonicalSearch = new URL(response.originalUrl).search || ''; } catch (e) { canonicalSearch = ''; }
                                } else if (window.__DBH_ORIGINAL_URL) {
                                    try { canonicalSearch = new URL(window.__DBH_ORIGINAL_URL).search || ''; } catch (e) { /* ignore */ }
                                } else {
                                    canonicalSearch = location.search || '';
                                }
                                // Ensure 'o' and 't' are not present in the address bar
                                try {
                                    const sp = new URLSearchParams(canonicalSearch);
                                    sp.delete('o'); sp.delete('t');
                                    canonicalSearch = sp.toString() ? `?${sp.toString()}` : '';
                                } catch (e) { /* ignore */ }

                                history.replaceState(null, '', chrome.runtime.getURL(`viewer.html${canonicalSearch}`));
                                // keep token state in memory but do not expose it in the URL
                                window.__DBH_TOKEN = null;
                            }
                        } catch (e) {
                            console.error('Failed to update viewer URL fragment', e);
                        }

                        // Ensure the builds-copy-input shows the API original URL (merged with current search) when on the extension page
                        try {
                            if (IS_EXTENSION_PAGE && window.__DBH_ORIGINAL_URL) {
                                const base = new URL(window.__DBH_ORIGINAL_URL);
                                if (location.search) {
                                    try {
                                        const sp = new URLSearchParams(location.search);
                                        sp.delete('o');
                                        sp.delete('t');
                                        base.search = sp.toString() ? `?${sp.toString()}` : '';
                                    } catch (e) {
                                        base.search = location.search;
                                    }
                                }
                                const el = document.getElementById('builds-copy-input');
                                if (el) el.value = base.href;
                            }
                        } catch (e) {
                            // ignore
                        }
                });
            } catch (e) { console.error(e); }
        }
    });

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.id = 'builds-copy-btn';
    copyBtn.title = 'Copy link';
    copyBtn.style.width = '36px';
    copyBtn.style.height = '28px';
    copyBtn.style.display = 'inline-flex';
    copyBtn.style.alignItems = 'center';
    copyBtn.style.justifyContent = 'center';
    // visually simple button - no visible border
    copyBtn.style.border = 'none';
    // slightly different background from the input/container so the icon stands out subtly
    copyBtn.style.background = '#1e1e1e';
    copyBtn.style.cursor = 'pointer';
    copyBtn.style.borderRadius = '0 4px 4px 0';

    // SVG copy icon (stroke color tuned for dark background)
    copyBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1z" fill="none" stroke="#cfcfcf" stroke-width="1.2"/><rect x="8" y="5" width="12" height="14" rx="1" stroke="#cfcfcf" fill="none" stroke-width="1.2"/></svg>';

    copyBtn.addEventListener('click', () => {
        const link = copyInput.value || (IS_EXTENSION_PAGE && window.__DBH_ORIGINAL_URL) || location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).catch(() => fallbackCopy(link));
        } else {
            fallbackCopy(link);
        }
    });

    copyRow.appendChild(copyInput);
    copyRow.appendChild(copyBtn);

    // Insert copyRow at the top; renderPanelBuildCount will be called after this to ensure count stays below
    panel.insertBefore(copyRow, panel.firstChild);

    function fallbackCopy(text) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        } catch (e) {
            console.error('copy failed', e);
        }
    }

    }

    // Render the build count (always) — if copyRow exists it will place the count below it.
    renderPanelBuildCount(panel);

    const list = document.createElement("div");
    list.id = "builds-heroes";

    const allBtn = createButton("All", () => setParam("hero_id", null));
    allBtn.className = "builds-all";
    list.appendChild(allBtn);

    HEROES.forEach((hero) => {
        const img = document.createElement("img");
        img.src = hero.img;
        img.alt = hero.name;
        img.title = `${hero.name} (${hero.id})`;
        img.className = "builds-hero";
        img.addEventListener("click", () => setParam("hero_id", hero.id));
        list.appendChild(img);
    });

    panel.appendChild(list);
    document.body.appendChild(panel);
}

function renderUiOrRetry() {
    if (document.getElementById("dbui-root") && currentRecords.length) {
        renderUiApp(currentRecords);
        return;
    }

    scheduleRetry(renderBuildUiFromPage);
}

function scheduleRetry(callback) {
    clearRetry();
    let attempts = 0;
    const tick = () => {
        attempts += 1;
        if (callback() || attempts >= 24) {
            clearRetry();
            return true;
        }
        return false;
    };

    if (!tick()) retryTimer = setInterval(tick, 250);
}

function clearRetry() {
    if (retryTimer) clearInterval(retryTimer);
    retryTimer = null;
}

function renderBuildUiFromPage() {
    const source = getRawJsonSource();
    if (!source) return false;

    const parsed = parseJson(source);
    if (!parsed.ok) return false;

    originalJsonText = source;
    currentRecords = normalizeBuildRecords(parsed.value);
    currentBuildCount = currentRecords.length;
    syncUiSortFromUrl();
    renderUiApp(currentRecords);
    return true;
}

// Force-apply newly fetched JSON into the viewer without navigating.
function applyFetchedJson(newText, mode) {
    if (!newText) return false;
    const parsed = parseJson(newText);
    if (!parsed.ok) return false;

    originalJsonText = newText;
    if (mode === 'ui') {
        currentRecords = normalizeBuildRecords(parsed.value);
        currentBuildCount = currentRecords.length;
        syncUiSortFromUrl();
        renderUiApp(currentRecords);
        return true;
    }

    // json mode
    currentBuildCount = getBuildCount(parsed.value);
    const panel = document.getElementById("builds-panel");
    if (panel) renderPanelBuildCount(panel);
    document.body.replaceChildren();

    const wrapper = document.createElement("main");
    wrapper.id = "deadlock-builds-raw";
    wrapper.innerHTML = buildJsonViewerHtml(parsed.value);
    wrapper.addEventListener("click", handleJsonToggleClick);
    document.body.appendChild(wrapper);
    if (panel) document.body.appendChild(panel);
    document.documentElement.classList.remove("dbui-page");
    document.documentElement.classList.add("deadlock-builds-raw-page");
    annotateExistingDom();
    watchDom();
    return true;
}

function normalizeBuildRecords(data) {
    const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.builds)
            ? data.builds
            : Array.isArray(data?.results)
                ? data.results
                : Array.isArray(data?.data)
                    ? data.data
                    : Array.isArray(data?.items)
                        ? data.items
                        : data
                            ? [data]
                            : [];

    return list
        .map((item, index) => {
            const build = item?.hero_build || item;
            if (!build || typeof build !== "object") return null;

            return {
                index,
                root: item,
                build,
                stats: {
                    favorites: numberOrNull(item?.num_favorites ?? build.num_favorites),
                    weeklyFavorites: numberOrNull(item?.num_weekly_favorites ?? build.num_weekly_favorites),
                    ignores: numberOrNull(item?.num_ignores ?? build.num_ignores),
                    reports: numberOrNull(item?.num_reports ?? build.num_reports)
                }
            };
        })
        .filter(Boolean);
}

function renderUiApp(records) {
    removePanel();
    const root = document.createElement("main");
    root.id = "dbui-root";
    root.innerHTML = `
        <header class="dbui-header">
            <div class="dbui-title">
                <span class="dbui-kicker">Deadlock API</span>
                <h1>Builds UI</h1>
            </div>
            <div class="dbui-summary">
                <strong>${records.length}</strong>
                <span>${records.length === 1 ? "build" : "builds"}</span>
            </div>
        </header>

        <section class="dbui-toolbar" aria-label="Build filters">
            <input id="dbui-search" type="search" placeholder="Search builds, ids, descriptions" value="${escapeHtml(uiState.search)}">
            <div id="dbui-hero-combobox" class="dbui-hero-combobox">
                <input id="dbui-hero-search" type="search" placeholder="Search heroes" value="${escapeHtml(getHeroInputValue())}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="dbui-hero-options">
                <button id="dbui-hero-clear" type="button" aria-label="Clear hero filter"${uiState.heroId ? "" : " hidden"}>x</button>
                <div id="dbui-hero-options" class="dbui-hero-options" role="listbox">${renderHeroOptions()}</div>
            </div>
            <select id="dbui-sort">
                <option value="updated-desc"${uiState.sort === "updated-desc" ? " selected" : ""}>Updated: Newest</option>
                <option value="updated-asc"${uiState.sort === "updated-asc" ? " selected" : ""}>Updated: Oldest</option>
                <option value="favorites-desc"${uiState.sort === "favorites-desc" ? " selected" : ""}>Favorites: High to Low</option>
                <option value="favorites-asc"${uiState.sort === "favorites-asc" ? " selected" : ""}>Favorites: Low to High</option>
            </select>
        </section>

        <section id="dbui-list" class="dbui-list"></section>
    `;

    root.addEventListener("input", handleUiInput);
    root.addEventListener("change", handleUiInput);
    root.addEventListener("pointerdown", handleUiPointerDown);
    root.addEventListener("click", handleUiClick);
    root.addEventListener("focusin", handleUiFocus);
    root.addEventListener("keydown", handleUiKeydown);

    document.body.replaceChildren(root);
    document.documentElement.classList.remove("deadlock-builds-raw-page");
    document.documentElement.classList.add("dbui-page");
    updateUiList();
    requestAnimationFrame(() => document.getElementById("dbui-search")?.focus({ preventScroll: true }));
}

function renderHeroOptions() {
    const options = getHeroOptions();

    return [
        ...options.map((option, index) => {
            if (!option.heroId) {
                return `<button class="dbui-hero-option${uiState.heroId ? "" : " is-active"}${uiState.heroActiveIndex === index ? " is-highlighted" : ""}" type="button" data-hero-id="" data-hero-index="${index}" role="option" aria-selected="${uiState.heroId ? "false" : "true"}"><span class="dbui-hero-option-avatar">All</span><span>All heroes</span></button>`;
            }

            const heroImage = option.hero?.img
                ? `<img src="${escapeHtml(option.hero.img)}" alt="">`
                : `<span>${escapeHtml(String(option.heroId))}</span>`;
            return `<button class="dbui-hero-option${uiState.heroId === option.heroId ? " is-active" : ""}${uiState.heroActiveIndex === index ? " is-highlighted" : ""}" type="button" data-hero-id="${escapeHtml(option.heroId)}" data-hero-index="${index}" role="option" aria-selected="${uiState.heroId === option.heroId ? "true" : "false"}">${heroImage}<span>${escapeHtml(option.name)}</span></button>`;
        }),
        options.length > 1 || !uiState.heroQuery ? "" : `<div class="dbui-hero-empty">No heroes found</div>`
    ].join("");
}

function getHeroOptions() {
    const query = uiState.heroQuery.toLowerCase();
    const heroIds = HEROES.map((hero) => String(hero.id));
    const filteredHeroIds = heroIds.filter((heroId) => {
        const heroName = getHeroName(heroId).toLowerCase();
        return !query || heroName.includes(query) || String(heroId).includes(query);
    });

    return [
        { heroId: "", name: "All heroes", hero: null },
        ...filteredHeroIds.map((heroId) => ({
            heroId,
            name: getHeroName(heroId),
            hero: HERO_BY_ID.get(String(heroId))
        }))
    ];
}

function handleUiInput(event) {
    if (event.target.id === "dbui-search") uiState.search = event.target.value.trim().toLowerCase();
    if (event.target.id === "dbui-hero-search") {
        const value = event.target.value.trim();
        if (uiState.heroId && value !== getHeroName(uiState.heroId)) uiState.heroId = "";
        uiState.heroQuery = value;
        syncHeroActiveIndex(true);
        refreshHeroCombobox();
        openHeroCombobox();
        updateUiList();
        return;
    }
    if (event.target.id === "dbui-sort") {
        const nextSort = event.target.value;
        const shouldReload = nextSort !== uiState.sort && shouldUseServerQuery();
        uiState.sort = nextSort;
        if (shouldReload) {
            applyServerSort(nextSort);
            return;
        }
    }
    updateUiList();
}

function handleUiPointerDown(event) {
    if (event.target.id === "dbui-hero-search") {
        openHeroCombobox();
        syncHeroActiveIndex(false);
        refreshHeroCombobox();
        requestAnimationFrame(() => event.target.select());
        return;
    }

    const heroOption = event.target.closest(".dbui-hero-option");
    if (heroOption) {
        event.preventDefault();
        event.stopPropagation();
        selectHero(heroOption.dataset.heroId || "");
        return;
    }

    const heroClear = event.target.closest("#dbui-hero-clear");
    if (!heroClear) return;

    event.preventDefault();
    event.stopPropagation();
    selectHero("");
    document.getElementById("dbui-hero-search")?.focus();
    openHeroCombobox();
}

function handleUiClick(event) {
    const heroOption = event.target.closest(".dbui-hero-option");
    if (heroOption) {
        selectHero(heroOption.dataset.heroId || "");
        return;
    }

    if (event.target.closest("#dbui-hero-clear")) {
        selectHero("");
        document.getElementById("dbui-hero-search")?.focus();
        openHeroCombobox();
        return;
    }

    if (event.target.closest("#dbui-hero-combobox")) {
        openHeroCombobox();
        return;
    }

    closeHeroCombobox();

    const copyButton = event.target.closest("[data-copy-id]");
    if (!copyButton) return;

    copyText(copyButton.dataset.copyId);
    copyButton.classList.add("is-copied");
    copyButton.textContent = "Copied";
    setTimeout(() => {
        copyButton.classList.remove("is-copied");
        copyButton.textContent = `ID ${copyButton.dataset.copyId}`;
    }, 900);
}

function handleUiFocus(event) {
    if (event.target.id !== "dbui-hero-search") return;
    openHeroCombobox();
    syncHeroActiveIndex(false);
    refreshHeroCombobox();
    requestAnimationFrame(() => event.target.select());
}

function handleUiKeydown(event) {
    if (event.target.id !== "dbui-hero-search") return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        openHeroCombobox();
        moveHeroActiveIndex(event.key === "ArrowDown" ? 1 : -1);
        return;
    }

    if (event.key === "Escape") {
        closeHeroCombobox();
        return;
    }

    if (event.key !== "Enter") return;

    event.preventDefault();
    const options = getHeroOptions();
    const option = options[uiState.heroActiveIndex] || options[0];
    if (option) selectHero(option.heroId);
}

function selectHero(heroId) {
    uiState.heroId = heroId;
    uiState.heroQuery = "";

    const input = document.getElementById("dbui-hero-search");
    if (input) input.value = getHeroInputValue();

    const clearButton = document.getElementById("dbui-hero-clear");
    if (clearButton) clearButton.hidden = !uiState.heroId;

    refreshHeroCombobox();
    closeHeroCombobox();

    if (shouldUseServerQuery() || hasServerHeroFilter()) {
        applyServerHeroFilter(heroId);
        return;
    }

    updateUiList();
}

function refreshHeroCombobox() {
    const options = document.getElementById("dbui-hero-options");
    if (options) options.innerHTML = renderHeroOptions();

    const input = document.getElementById("dbui-hero-search");
    if (input) input.setAttribute("aria-expanded", String(isHeroComboboxOpen()));

    const clearButton = document.getElementById("dbui-hero-clear");
    if (clearButton) clearButton.hidden = !uiState.heroId;
    scrollActiveHeroOptionIntoView();
}

function openHeroCombobox() {
    const combobox = document.getElementById("dbui-hero-combobox");
    if (!combobox) return;
    combobox.classList.add("is-open");
    document.getElementById("dbui-hero-search")?.setAttribute("aria-expanded", "true");
}

function closeHeroCombobox() {
    const combobox = document.getElementById("dbui-hero-combobox");
    if (!combobox) return;
    combobox.classList.remove("is-open");
    document.getElementById("dbui-hero-search")?.setAttribute("aria-expanded", "false");
}

function isHeroComboboxOpen() {
    return document.getElementById("dbui-hero-combobox")?.classList.contains("is-open") || false;
}

function getHeroInputValue() {
    return uiState.heroId ? getHeroName(uiState.heroId) : uiState.heroQuery;
}

function syncHeroActiveIndex(preferFirstMatch) {
    const options = getHeroOptions();
    if (!options.length) {
        uiState.heroActiveIndex = 0;
        return;
    }

    if (preferFirstMatch && uiState.heroQuery && options.length > 1) {
        uiState.heroActiveIndex = 1;
        return;
    }

    const selectedIndex = options.findIndex((option) => option.heroId === uiState.heroId);
    if (selectedIndex >= 0) {
        uiState.heroActiveIndex = selectedIndex;
        return;
    }

    uiState.heroActiveIndex = Math.min(uiState.heroActiveIndex, options.length - 1);
}

function moveHeroActiveIndex(step) {
    const options = getHeroOptions();
    if (!options.length) return;

    uiState.heroActiveIndex = (uiState.heroActiveIndex + step + options.length) % options.length;
    refreshHeroCombobox();
}

function scrollActiveHeroOptionIntoView() {
    const active = document.querySelector(".dbui-hero-option.is-highlighted");
    active?.scrollIntoView({ block: "nearest" });
}

function updateUiList() {
    const list = document.getElementById("dbui-list");
    if (!list) return;

    const visible = sortRecords(filterRecords(currentRecords));
    list.innerHTML = visible.length
        ? visible.map(renderBuildCard).join("")
        : `<div class="dbui-empty">No builds match the current filters.</div>`;
}

function filterRecords(records) {
    return records.filter((record) => {
        const build = record.build;
        if (uiState.heroId && String(build.hero_id) !== uiState.heroId) return false;
        if (!uiState.search) return true;
        return getSearchText(record).includes(uiState.search);
    });
}

function sortRecords(records) {
    const numericSearch = /^\d+$/.test(uiState.search) ? uiState.search : "";

    return [...records].sort((a, b) => {
        if (numericSearch) {
            const aExact = String(a.build.hero_build_id ?? "") === numericSearch;
            const bExact = String(b.build.hero_build_id ?? "") === numericSearch;
            if (aExact !== bExact) return aExact ? -1 : 1;
        }

        const updatedDesc = (b.build.last_updated_timestamp ?? 0) - (a.build.last_updated_timestamp ?? 0);
        if (uiState.sort === "favorites-desc") return (b.stats.favorites ?? -1) - (a.stats.favorites ?? -1) || updatedDesc;
        if (uiState.sort === "favorites-asc") return (a.stats.favorites ?? -1) - (b.stats.favorites ?? -1) || updatedDesc;
        if (uiState.sort === "updated-asc") return (a.build.last_updated_timestamp ?? 0) - (b.build.last_updated_timestamp ?? 0);
        return updatedDesc;
    });
}

function getSearchText(record) {
    const build = record.build;
    return [
        build.hero_build_id,
        build.origin_build_id,
        build.author_account_id,
        build.name,
        build.description,
        getHeroName(build.hero_id),
        getLanguageName(build.language)
    ].join(" ").toLowerCase();
}

function renderBuildCard(record) {
    const build = record.build;
    const hero = HERO_BY_ID.get(String(build.hero_id));
    const categories = Array.isArray(build.details?.mod_categories) ? build.details.mod_categories : [];
    const totalMods = categories.reduce((sum, category) => sum + (category.mods?.length || 0), 0);
    const description = normalizeText(build.description);
    const originBuildId = getOriginBuildId(build);

    return `
        <article class="dbui-card">
            <div class="dbui-card-main">
                <div class="dbui-hero">
                    ${hero?.img ? `<img src="${escapeHtml(hero.img)}" alt="${escapeHtml(hero.name)}">` : `<div class="dbui-hero-placeholder">${escapeHtml(String(build.hero_id ?? "?"))}</div>`}
                    <span>${escapeHtml(getHeroName(build.hero_id))}</span>
                </div>
                <div class="dbui-build-content">
                    <div class="dbui-build-head">
                        <div class="dbui-info-grid">
                            <h2>${escapeHtml(build.name || `Build ${build.hero_build_id || record.index + 1}`)}</h2>
                            <div class="dbui-meta">
                                ${build.hero_build_id ? `<button class="dbui-id-chip" type="button" data-copy-id="${escapeHtml(build.hero_build_id)}" title="Copy build id">ID ${escapeHtml(build.hero_build_id)}</button>` : `<span class="dbui-chip dbui-updated-chip">ID unknown</span>`}
                                ${originBuildId ? `<a class="dbui-chip dbui-origin-chip" href="${getBuildUrl(originBuildId)}" target="_blank" rel="noreferrer">Origin ${escapeHtml(originBuildId)}</a>` : ""}
                                <span class="dbui-chip dbui-version-chip">v${escapeHtml(build.version ?? "0")}</span>
                                <span class="dbui-chip dbui-language-chip">${escapeHtml(getLanguageName(build.language) || `Language ${build.language ?? "unknown"}`)}</span>
                            </div>
                            <div class="dbui-stats">
                                <span class="dbui-chip dbui-category-chip"><strong>${categories.length}</strong>categories</span>
                                <span class="dbui-chip dbui-item-chip"><strong>${totalMods}</strong>items</span>
                                ${build.last_updated_timestamp ? `<span class="dbui-chip dbui-updated-chip">Updated ${escapeHtml(formatTimestamp(build.last_updated_timestamp))}</span>` : ""}
                            </div>
                        </div>
                        <div class="dbui-actions">
                            <div class="dbui-action-links">
                                ${build.hero_build_id ? `<a href="${getBuildUrl(build.hero_build_id)}" target="_blank" rel="noreferrer">Open build</a>` : ""}
                                ${build.author_account_id ? `<a href="${getProfileUrl(build.author_account_id)}" target="_blank" rel="noreferrer">Author</a>` : ""}
                            </div>
                            <div class="dbui-favorite-badge" title="Favorites">
                                <span>&#9733;</span>
                                <strong>${formatNumber(record.stats.favorites ?? 0)}</strong>
                            </div>
                        </div>
                    </div>

                    ${description ? `<p class="dbui-description">${escapeHtml(description)}</p>` : ""}
                </div>
            </div>
        </article>
    `;
}

function syncUiSortFromUrl() {
    const params = new URL(location.href).searchParams;
    const heroId = params.get("hero_id");
    const sortBy = params.get("sort_by");
    const sortDirection = params.get("sort_direction") === "asc" ? "asc" : "desc";
    const storedSort = sessionStorage.getItem("deadlockBuildsUiSort");

    uiState.heroId = heroId ? String(heroId) : "";
    uiState.heroQuery = "";
    syncHeroActiveIndex(false);

    if (storedSort && getServerSortParam(storedSort) === sortBy && getServerSortDirection(storedSort) === sortDirection) {
        uiState.sort = storedSort;
        sessionStorage.removeItem("deadlockBuildsUiSort");
        return;
    }

    if (sortBy === "favorites") uiState.sort = `favorites-${sortDirection}`;
    if (sortBy === "updated_at") uiState.sort = `updated-${sortDirection}`;
}

function shouldUseServerQuery() {
    const limit = Number(new URL(location.href).searchParams.get("limit"));
    return Number.isFinite(limit) && limit > 0 && currentRecords.length === limit;
}

function hasServerHeroFilter() {
    return new URL(location.href).searchParams.has("hero_id");
}

function applyServerSort(sortValue) {
    const sortBy = getServerSortParam(sortValue);
    const url = new URL(location.href);
    url.searchParams.set("sort_by", sortBy);
    url.searchParams.set("sort_direction", getServerSortDirection(sortValue));
    sessionStorage.setItem("deadlockBuildsUiSort", sortValue);
    location.href = url.href;
}

function applyServerHeroFilter(heroId) {
    const url = new URL(location.href);
    if (heroId) {
        url.searchParams.set("hero_id", heroId);
    } else {
        url.searchParams.delete("hero_id");
    }
    location.href = url.href;
}

function getSortField(sortValue) {
    return sortValue.startsWith("favorites") ? "favorites" : "updated";
}

function getServerSortParam(sortValue) {
    return getSortField(sortValue) === "favorites" ? "favorites" : "updated_at";
}

function getServerSortDirection(sortValue) {
    return sortValue.endsWith("-asc") ? "asc" : "desc";
}

function copyText(value) {
    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(String(value)).catch(() => fallbackCopyText(value));
        return;
    }
    fallbackCopyText(value);
}

function fallbackCopyText(value) {
    const input = document.createElement("textarea");
    input.value = String(value);
    input.style.position = "fixed";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
}

function renderRawJsonIfNeeded() {
    if (document.getElementById("deadlock-builds-raw")) return true;

    const source = getRawJsonSource();
    if (!source) return false;

    const parsed = parseJson(source);
    if (!parsed.ok) return false;

    originalJsonText = source;
    currentBuildCount = getBuildCount(parsed.value);

    const panel = document.getElementById("builds-panel");
    if (panel) renderPanelBuildCount(panel);
    document.body.replaceChildren();

    const wrapper = document.createElement("main");
    wrapper.id = "deadlock-builds-raw";
    wrapper.innerHTML = buildJsonViewerHtml(parsed.value);
    wrapper.addEventListener("click", handleJsonToggleClick);
    document.body.appendChild(wrapper);
    if (panel) document.body.appendChild(panel);
    document.documentElement.classList.remove("dbui-page");
    document.documentElement.classList.add("deadlock-builds-raw-page");
    annotateExistingDom();
    watchDom();
    return true;
}

function getRawJsonSource() {
    if (originalJsonText && (document.getElementById("dbui-root") || document.getElementById("deadlock-builds-raw"))) return originalJsonText;

    const preCandidates = Array.from(document.querySelectorAll("pre"))
        .filter((element) => !element.closest("#builds-panel, #deadlock-builds-raw, #dbui-root"))
        .map((element) => element.textContent.trim())
        .filter(looksLikeJson)
        .sort((a, b) => b.length - a.length);

    if (preCandidates.length) return preCandidates[0];

    const clone = document.body.cloneNode(true);
    clone.querySelectorAll("#builds-panel, #deadlock-builds-raw, #dbui-root, script, style, noscript").forEach((element) => element.remove());

    const text = clone.textContent.trim();
    return looksLikeJson(text) ? text : "";
}

function looksLikeJson(text) {
    if (!text) return false;
    const first = text[0];
    const last = text[text.length - 1];
    return (first === "{" && last === "}") || (first === "[" && last === "]");
}

function parseJson(text) {
    try {
        return { ok: true, value: JSON.parse(text) };
    } catch {
        return { ok: false, value: null };
    }
}

function buildJsonViewerHtml(data) {
    const displayData = settings.compactRawJson ? compactJsonValue(data, []) : data;
    return `
        <section class="dbh-viewer-shell">
            <div class="dbh-json-root">${renderJsonValue(displayData, null, false)}</div>
        </section>
    `;
}

function renderJsonValue(value, key, trailingComma) {
    if (Array.isArray(value)) return renderJsonArray(value, key, trailingComma);
    if (value && typeof value === "object") return renderJsonObject(value, key, trailingComma);
    return renderJsonLine(`${renderPropertyPrefix(key)}${renderPrimitive(value)}${trailingComma ? "," : ""}`);
}

function renderJsonObject(value, key, trailingComma) {
    const entries = Object.entries(value);
    if (!entries.length) return renderJsonLine(`${renderPropertyPrefix(key)}{}${trailingComma ? "," : ""}`);

    const children = entries
        .map(([childKey, childValue], index) => `<li${getJsonItemClass(childKey, childValue)}>${renderJsonValue(childValue, childKey, index < entries.length - 1)}</li>`)
        .join("");

    const opening = `${renderToggle(key)}${key === null ? "" : ": "}{`;
    return `${renderJsonLine(opening)}<ul class="json-dict">${children}</ul>${renderJsonLine(`}${trailingComma ? "," : ""}`, "json-closing")}`;
}

function renderJsonArray(value, key, trailingComma) {
    if (!value.length) return renderJsonLine(`${renderPropertyPrefix(key)}[]${trailingComma ? "," : ""}`);

    const children = value
        .map((childValue, index) => `<li>${renderJsonValue(childValue, null, index < value.length - 1)}</li>`)
        .join("");

    const opening = `${renderToggle(key)}${key === null ? "" : ": "}[`;
    return `${renderJsonLine(opening)}<ol class="json-array">${children}</ol>${renderJsonLine(`]${trailingComma ? "," : ""}`, "json-closing")}`;
}

function renderJsonLine(content, className = "") {
    return `<span class="json-line-content${className ? ` ${className}` : ""}">${content}</span>`;
}

function renderToggle(key) {
    const property = key === null ? "" : `<span class="property">"${escapeHtml(key)}"</span>`;
    return `<a href="#" class="json-toggle">${property}</a>`;
}

function getJsonItemClass(key, value) {
    return shouldAutoCollapseJsonKey(key, value) ? ' class="collapsed"' : "";
}

function shouldAutoCollapseJsonKey(key, value) {
    if (!settings.compactRawJson || key === null || !value || typeof value !== "object") return false;
    return COMPACT_COLLAPSE_KEYS.includes(String(key).toLowerCase());
}

function renderPropertyPrefix(key) {
    return key === null ? "" : `<span class="property">"${escapeHtml(key)}"</span>: `;
}

function renderPrimitive(value) {
    if (typeof value === "string") return `<span class="json-literal-string">"${escapeHtml(value)}"</span>`;
    if (typeof value === "number") return `<span class="json-literal-numeric">${String(value)}</span>`;
    if (typeof value === "boolean") return `<span class="json-literal-boolean">${String(value)}</span>`;
    if (value === null) return '<span class="json-literal">null</span>';
    return `<span class="json-literal">${escapeHtml(String(value))}</span>`;
}

function handleJsonToggleClick(event) {
    const toggle = event.target.closest(".json-toggle");
    if (!toggle || !toggle.closest("#deadlock-builds-raw")) return;

    event.preventDefault();
    const item = toggle.closest("li") || toggle.closest(".dbh-json-root");
    item?.classList.toggle("collapsed");
}

function annotateExistingDom() {
    if (annotationTimer) clearTimeout(annotationTimer);
    annotationTimer = setTimeout(() => {
        annotationTimer = null;
        annotateDomBatch();
    }, 100);
}

function annotateDomBatch() {
    syncExternalCompactJson();

    const nodes = Array.from(document.querySelectorAll("li:not([data-dbh-annotated]), .json-line:not([data-dbh-annotated]), .line:not([data-dbh-annotated]), .jv-line:not([data-dbh-annotated])"))
        .filter((node) => !node.closest("#builds-panel, #dbui-root, .dbh-compact-hidden"));
    let index = 0;

    const process = () => {
        const end = Math.min(index + 500, nodes.length);
        for (; index < end; index += 1) annotateDomNode(nodes[index]);
        if (index < nodes.length) setTimeout(process, 0);
    };

    process();
}

function annotateDomNode(node) {
    node.dataset.dbhAnnotated = "true";
    if (node.matches("li") && node.querySelector("li")) return;

    const text = getNodeLineText(node);
    if (!text) return;

    const parts = [];
    const timestamp = getJsonNumber(text, TIME_KEYS, "\\d{10,13}");
    const heroId = getJsonNumber(text, ["hero_id"], "\\d+");
    const buildId = getJsonNumber(text, BUILD_ID_KEYS, "\\d+");
    const authorAccountId = getJsonNumber(text, ["author_account_id"], "\\d+");
    const languageId = getJsonNumber(text, ["language"], "\\d+");

    if (timestamp) parts.push({ text: formatTimestamp(timestamp) });
    if (heroId) parts.push({ text: getHeroName(heroId) });
    if (buildId) parts.push({ text: "Open build", href: getBuildUrl(buildId) });
    if (authorAccountId) parts.push({ text: "Author profile", href: getProfileUrl(authorAccountId) });
    if (languageId) {
        const language = getLanguageName(languageId);
        if (language) parts.push({ text: language });
    }

    if (!parts.length) return;

    const annotation = document.createElement("span");
    annotation.className = "dbh-annotation";
    parts.forEach((part, index) => {
        if (index > 0) annotation.append(" / ");

        if (part.href) {
            const link = document.createElement("a");
            link.className = "dbh-build-link";
            link.href = part.href;
            link.target = "_blank";
            link.rel = "noreferrer";
            link.textContent = part.text;
            annotation.appendChild(link);
        } else {
            annotation.append(part.text);
        }
    });
    node.appendChild(annotation);
}

function getNodeLineText(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll(".dbh-annotation, script, style, ul, ol").forEach((element) => element.remove());
    return clone.textContent.trim();
}

function getJsonNumber(text, keys, pattern) {
    const keyPattern = keys.map(escapeRegExp).join("|");
    const match = new RegExp(`["']?(?:${keyPattern})["']?\\s*[:=]\\s*"?(${pattern})"?`, "i").exec(text);
    return match ? match[1] : "";
}

function watchDom() {
    disconnectObserver();
    observer = new MutationObserver(annotateExistingDom);
    observer.observe(document.body, { childList: true, subtree: true });
}

function disconnectObserver() {
    if (observer) observer.disconnect();
    observer = null;
}

function syncExternalCompactJson() {
    if (document.getElementById("deadlock-builds-raw") || document.getElementById("dbui-root")) return;

    if (!settings.compactRawJson) {
        clearExternalCompactJson();
        return;
    }

    for (const node of getExternalJsonLineNodes()) {
        const text = getNodeLineText(node);
        if (!text) continue;

        if (shouldHideExternalJsonLine(text)) {
            node.classList.add("dbh-compact-hidden");
            node.dataset.dbhCompactHidden = "true";
            continue;
        }

        if (shouldCollapseExternalJsonLine(text) && getDirectJsonChildList(node)) {
            node.classList.add("dbh-external-collapsed");
            node.dataset.dbhCompactCollapsed = "true";
        }
    }
}

function clearExternalCompactJson() {
    document.querySelectorAll(".dbh-compact-hidden, .dbh-external-collapsed").forEach((node) => {
        node.classList.remove("dbh-compact-hidden", "dbh-external-collapsed");
        delete node.dataset.dbhCompactHidden;
        delete node.dataset.dbhCompactCollapsed;
    });
}

function getExternalJsonLineNodes() {
    return Array.from(document.querySelectorAll("li, .json-line, .line, .jv-line"))
        .filter((node) => !node.closest("#builds-panel, #deadlock-builds-raw, #dbui-root, script, style, noscript"));
}

function shouldHideExternalJsonLine(text) {
    const keyPattern = COMPACT_NULL_KEYS.map(escapeRegExp).join("|");
    return new RegExp(`["']?(?:${keyPattern})["']?\\s*[:=]\\s*null\\b`, "i").test(text);
}

function shouldCollapseExternalJsonLine(text) {
    const keyPattern = COMPACT_COLLAPSE_KEYS.map(escapeRegExp).join("|");
    return new RegExp(`["']?(?:${keyPattern})["']?\\s*[:=]\\s*[\\[{]`, "i").test(text);
}

function getDirectJsonChildList(node) {
    return Array.from(node.children).find((child) => child.matches("ul, ol")) || null;
}

function restoreRawJsonShell() {
    if (!originalJsonText) return;
    if (!document.getElementById("deadlock-builds-raw") && !document.getElementById("dbui-root")) return;

    document.documentElement.classList.remove("deadlock-builds-raw-page", "dbui-page");
    const pre = document.createElement("pre");
    pre.textContent = originalJsonText;
    document.body.replaceChildren(pre);
}

function removePanel() {
    document.getElementById("builds-panel")?.remove();
    document.getElementById("deadlock-builds-panel")?.remove();
}

function createButton(text, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.addEventListener("click", onClick);
    return button;
}

function setParam(name, value) {
    // If running inside the extension viewer page, modify the original API URL and ask the background to refetch
    try {
        if (IS_EXTENSION_PAGE && window.__DBH_ORIGINAL_URL) {
            const original = new URL(window.__DBH_ORIGINAL_URL);
            if (value === null || value === undefined || value === "") {
                original.searchParams.delete(name);
            } else {
                original.searchParams.set(name, value);
            }
            // Ask background to fetch the updated URL and return a new token
            if (IS_EXTENSION_PAGE) {
                // include tabId so background stores mapping under tab key (no token needed in URL)
                chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                    const tab = tabs && tabs[0];
                    const tabId = tab && typeof tab.id === 'number' ? tab.id : null;
                    const msg = { type: 'refetch', originalUrl: original.href };
                    if (tabId !== null) msg.tabId = tabId;
                    chrome.runtime.sendMessage(msg, (response) => {
                if (!(response && response.ok)) {
                    console.error('Failed to refetch updated URL', response);
                    return;
                }

                // Update the stored original URL for future param combos
                if (response.originalUrl) {
                    window.__DBH_ORIGINAL_URL = response.originalUrl;
                } else {
                    window.__DBH_ORIGINAL_URL = original.href;
                }

                // If a copy input exists, update its value
                const copyInputEl = document.getElementById('builds-copy-input');
                if (copyInputEl) {
                    // Prefer showing API URL in the input when on the extension page
                    if (IS_EXTENSION_PAGE) {
                        copyInputEl.value = response.originalUrl || window.__DBH_ORIGINAL_URL || original.href;
                    } else {
                        // For non-extension pages, present a clean viewer URL with API search params (do not generate token/o links)
                        try {
                            const canonicalSearch = (response.originalUrl || original.href) ? new URL(response.originalUrl || original.href).search || '' : '';
                            copyInputEl.value = chrome.runtime.getURL(`viewer.html${canonicalSearch}`);
                        } catch (e) {
                            copyInputEl.value = chrome.runtime.getURL('viewer.html');
                        }
                    }
                }

                // If the background returned the new text payload, update the current viewer in-place
                const newText = response.text;
                if (typeof newText === 'string' && newText) {
                    // Update the <pre> if present and re-render in-place
                    const pre = document.querySelector('pre#deadlock-viewer-raw-pre') || document.querySelector('pre');
                    if (pre) pre.textContent = newText;
                    // Update internal originalJsonText so render functions use the new source
                    try { originalJsonText = newText; } catch (e) {}

                    // Try to apply fetched JSON in-place
                    try {
                        {
                        const effectiveMode = (IS_EXTENSION_PAGE && window.__DBH_MODE) ? window.__DBH_MODE : settings.viewMode || 'json';
                        applyFetchedJson(newText, effectiveMode);
                    }
                    } catch (e) {
                        console.error('applyFetchedJson error', e);
                    }

                    // Update the window token to the new one (optional)
                    if (response.token) {
                        window.__DBH_TOKEN = null;
                        // Update viewer URL so reload preserves being on the viewer page and keeps API params
                        try {
                            if (IS_EXTENSION_PAGE) {
                                try {
                                    const canonicalSearch = response.originalUrl ? new URL(response.originalUrl).search || '' : (window.__DBH_ORIGINAL_URL ? new URL(window.__DBH_ORIGINAL_URL).search || '' : (location.search || ''));
                                    history.replaceState(null, '', chrome.runtime.getURL(`viewer.html${canonicalSearch}`));
                                } catch (e) {
                                    history.replaceState(null, '', chrome.runtime.getURL('viewer.html'));
                                }
                            }
                        } catch (e) {
                            /* ignore */
                        }
                    } else if (response.originalUrl) {
                        try {
                            if (IS_EXTENSION_PAGE) {
                                try {
                                    const canonicalSearch = response.originalUrl ? new URL(response.originalUrl).search || '' : (window.__DBH_ORIGINAL_URL ? new URL(window.__DBH_ORIGINAL_URL).search || '' : (location.search || ''));
                                    history.replaceState(null, '', chrome.runtime.getURL(`viewer.html${canonicalSearch}`));
                                } catch (e) {
                                    history.replaceState(null, '', chrome.runtime.getURL('viewer.html'));
                                }
                            }
                        } catch (e) { /* ignore */ }
                    }
                    return;
                }

                // Fallback: if no text returned but token present, navigate to the token-based viewer URL
                if (response.token) {
                    const token = response.token;
                    try {
                        // Navigate to the bare viewer; background stored the mapping for this tab when tabId was provided
                        const newUrl = chrome.runtime.getURL('viewer.html');
                        location.replace(newUrl);
                    } catch (e) {
                        const newUrl = chrome.runtime.getURL('viewer.html');
                        location.replace(newUrl);
                    }
                }
            });
        });
        return;
    }}
    } catch (e) {
        console.error('setParam extension flow error', e);
    }

    // Default behavior for normal pages
    const url = new URL(location.href);
    if (value === null || value === undefined || value === "") {
        url.searchParams.delete(name);
    } else {
        url.searchParams.set(name, value);
    }
    location.href = url.href;
}

function renderPanelBuildCount(panel) {
    panel.querySelector(".builds-count")?.remove();
    if (!Number.isFinite(currentBuildCount)) return;

    const count = document.createElement("div");
    count.className = "builds-count";
    count.textContent = `${currentBuildCount} build${currentBuildCount === 1 ? "" : "s"}`;

    const copyRow = panel.querySelector('.builds-copy-row');
    if (copyRow && copyRow.parentNode === panel) {
        copyRow.insertAdjacentElement('afterend', count);
    } else {
        panel.prepend(count);
    }
}

function getBuildCount(data) {
    if (Array.isArray(data)) return data.length;
    if (!data || typeof data !== "object") return null;

    const array = data.builds || data.results || data.data || data.items;
    return Array.isArray(array) ? array.length : 1;
}

function compactJsonValue(value, path) {
    if (Array.isArray(value)) return value.map((item) => compactJsonValue(item, path));
    if (!value || typeof value !== "object") return value;

    return Object.fromEntries(
        Object.entries(value)
            .filter(([key, childValue]) => !shouldHideCompactField(key, childValue, path))
            .map(([key, childValue]) => [key, compactJsonValue(childValue, path.concat(String(key).toLowerCase()))])
    );
}

function shouldHideCompactField(key, value, path) {
    if (value !== null) return false;

    const normalizedKey = String(key).toLowerCase();
    const parentKey = path[path.length - 1];

    if (COMPACT_NULL_KEYS.slice(0, 4).includes(normalizedKey)) return true;
    return normalizedKey === "development_build" && parentKey === "hero_build";
}

function getHeroName(heroId) {
    return HERO_BY_ID.get(String(heroId))?.name || `Hero ${heroId ?? "unknown"}`;
}

function getLanguageName(value) {
    return LANGUAGES[Number(value)] || "";
}

function getOriginBuildId(build) {
    const originBuildId = Number(build?.origin_build_id);
    return Number.isFinite(originBuildId) && originBuildId > 100 ? String(originBuildId) : "";
}

function getBuildUrl(buildId) {
    return `https://statlocker.gg/builds/build-lab/${encodeURIComponent(buildId)}`;
}

function getProfileUrl(accountId) {
    return `https://statlocker.gg/profile/${encodeURIComponent(accountId)}`;
}

function normalizeText(value) {
    return String(value || "").replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim();
}

function formatTimestamp(value) {
    const number = Number(value);
    const ms = String(value).length >= 13 ? number : number * 1000;
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return "Invalid date";

    const locale = navigator.languages?.length ? navigator.languages : navigator.language || undefined;
    return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZoneName: "short"
    }).format(date);
}

function formatNumber(value) {
    return new Intl.NumberFormat().format(Number(value) || 0);
}

function numberOrNull(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
}

function normalizeSettings(data) {
    let viewMode = data.viewMode;
    if (!["external", "json", "ui"].includes(viewMode)) {
        viewMode = data.renderRawJson === false ? "external" : "json";
    }

    return {
        enabled: data.enabled !== false,
        viewMode,
        renderRawJson: viewMode === "json",
        compactRawJson: data.compactRawJson !== false
    };
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

} // end __DBH_LOADED guard
