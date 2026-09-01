const TAB_KEY_PREFIX = 'dbh_tab_';
const TOKEN_EXPIRY_MS = 60 * 1000; // 1 minute (used for tab-key cleanup)
const MATCH_URL_PREFIX = 'https://api.deadlock-api.com/v1/builds';

function looksLikeJson(text) {
    if (!text) return false;
    const first = text[0];
    const last = text[text.length - 1];
    return (first === '{' && last === '}') || (first === '[' && last === ']');
}


function storageSetAsync(obj) {
    return new Promise((resolve) => chrome.storage.local.set(obj, resolve));
}
function storageGetAsync(keys) {
    return new Promise((resolve) => chrome.storage.local.get(keys, resolve));
}
function storageRemoveAsync(keys) {
    return new Promise((resolve) => chrome.storage.local.remove(keys, resolve));
}

async function fetchAndRedirectTab(tabId, url, mode) {
    try {
        const resp = await fetch(url, { cache: 'no-store', credentials: 'include' });
        const text = await resp.text();
        if (!looksLikeJson(text)) {
            // If not JSON, do not redirect—leave Firefox viewer as fallback
            console.warn('Deadlock background: fetched content does not look like JSON for', url);
            return;
        }

        // Store mapping keyed by tabId so viewer can read it without tokens in URL
        const entry = { originalUrl: url, text, ts: Date.now() };
        try {
            const key = TAB_KEY_PREFIX + tabId;
            const storeObj = {};
            storeObj[key] = entry;
            await storageSetAsync(storeObj);
        } catch (e) {
            // ignore storage errors
        }

        // Preserve only the original URL's search params in the viewer URL so params remain visible
        let search = '';
        try { search = new URL(url).search || ''; } catch (e) { search = ''; }
        const viewerUrl = chrome.runtime.getURL(`viewer.html${search}`);
        await chrome.tabs.update(tabId, { url: viewerUrl });
    } catch (err) {
        console.error('Deadlock background: fetchAndRedirectTab error', err);
    }
}

// Called when a tab is updated (complete)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status !== 'complete') return;
    if (!tab || !tab.url) return;

    const url = tab.url;
    if (!url.startsWith(MATCH_URL_PREFIX)) return;

    // If the tab is already our viewer page, skip
    const viewerPrefix = chrome.runtime.getURL('viewer.html');
    if (url.startsWith(viewerPrefix)) return;

    // Get current settings to decide what to do. Default useCustomViewer based on whether running in Firefox.
    const defaultUseCustom = (typeof navigator !== 'undefined' && /Firefox/i.test(navigator.userAgent));
    chrome.storage.local.get({ viewMode: 'json', enabled: true, useCustomViewer: defaultUseCustom }, (data) => {
        const viewMode = data.viewMode || 'json';
        const enabled = data.enabled !== false;
        const useCustom = data.useCustomViewer === true;
        if (!enabled) return;
        if (!useCustom) return; // Leave the page untouched in non-custom mode (Chrome default)
        if (viewMode === 'external') {
            // leave the built-in viewer alone
            return;
        }

        // For json or ui, fetch and redirect
        fetchAndRedirectTab(tabId, url, viewMode);
    });
});

// When settings change, update open matching tabs
chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;

    if (!('viewMode' in changes) && !('enabled' in changes)) return;

    const defaultUseCustom = (typeof navigator !== 'undefined' && /Firefox/i.test(navigator.userAgent));
    chrome.storage.local.get({ viewMode: 'json', enabled: true, useCustomViewer: defaultUseCustom }, (data) => {
        const viewMode = data.viewMode || 'json';
        const enabled = data.enabled !== false;
        const useCustom = data.useCustomViewer === true;

        // Query tabs that match the API pattern
        chrome.tabs.query({ url: `${MATCH_URL_PREFIX}*` }, (tabs) => {
            for (const tab of tabs) {
                try {
                    const tabId = tab.id;
                    const tabUrl = tab.url || '';
                    const viewerPrefix = chrome.runtime.getURL('viewer.html');

                    if (!enabled) {
                        // When disabled, try to restore original URL if we have a token stored for this tab
                        // We don't track tab->token mapping persistently, so just reload the tab to let browser default apply
                        chrome.tabs.reload(tabId);
                        continue;
                    }

                    if (!useCustom) {
                        // When custom viewer is disabled, ensure any open viewer.html tabs are restored to their original API URLs
                        if (tabUrl.startsWith(viewerPrefix)) {
                            try {
                                const u = new URL(tabUrl);
                                const params = u.searchParams;
                                const o = params.get('o');

                                if (o) {
                                    // encoded original URL present
                                    try {
                                        const decoded = decodeURIComponent(o);
                                        if (/^https?:\/\//i.test(decoded)) {
                                            chrome.tabs.update(tabId, { url: decoded });
                                            continue;
                                        }
                                    } catch (e) {
                                        // continue to try hash/tab-key
                                    }
                                }

                                // Legacy fallback: try hash fragment (decode-only)
                                const hash = u.hash ? u.hash.substring(1) : '';
                                if (hash) {
                                    try {
                                        const decoded = decodeURIComponent(hash);
                                        if (/^https?:\/\//i.test(decoded)) {
                                            chrome.tabs.update(tabId, { url: decoded });
                                            continue;
                                        }
                                    } catch (e) {
                                        // ignore
                                    }
                                }

                                // No encoded original resolved — check for a tab-keyed mapping
                                try {
                                    const tabKey = TAB_KEY_PREFIX + tabId;
                                    chrome.storage.local.get([tabKey], (items) => {
                                        const entry = items && items[tabKey];
                                        if (entry && entry.originalUrl) {
                                            chrome.tabs.update(tabId, { url: entry.originalUrl });
                                        } else {
                                            chrome.tabs.reload(tabId);
                                        }
                                    });
                                } catch (e) {
                                    chrome.tabs.reload(tabId);
                                }
                                continue;
                            } catch (e) {
                                chrome.tabs.reload(tabId);
                                continue;
                            }
                        }

                        // If already on original API URL — reload to show built-in viewer
                        chrome.tabs.reload(tabId);
                        continue;
                    }

                    if (viewMode === 'external') {
                        // Switch open tabs back to the original URL (reload to ensure built-in viewer)
                        // If tab currently at viewer.html, try to retrieve originalUrl from stored tokens
                        if (tabUrl.startsWith(viewerPrefix)) {
                            try {
                                const u = new URL(tabUrl);
                                const params = u.searchParams;
                                const o = params.get('o');
                                const t = params.get('t');

                                if (o) {
                                    try {
                                        const decoded = decodeURIComponent(o);
                                        if (/^https?:\/\//i.test(decoded)) {
                                            chrome.tabs.update(tabId, { url: decoded });
                                            continue;
                                        }
                                    } catch (e) {
                                        // fallthrough to token
                                    }
                                }

                                // Legacy fallback: try hash fragment (decode-only)
                                const hash = u.hash ? u.hash.substring(1) : '';
                                if (hash) {
                                    try {
                                        const decoded = decodeURIComponent(hash);
                                        if (/^https?:\/\//i.test(decoded)) {
                                            chrome.tabs.update(tabId, { url: decoded });
                                            continue;
                                        }
                                    } catch (e) {
                                        // ignore
                                    }
                                }

                                // No encoded original resolved — check for a tab-keyed mapping
                                try {
                                    const tabKey = TAB_KEY_PREFIX + tabId;
                                    chrome.storage.local.get([tabKey], (items) => {
                                        const entry = items && items[tabKey];
                                        if (entry && entry.originalUrl) {
                                            chrome.tabs.update(tabId, { url: entry.originalUrl });
                                        } else {
                                            chrome.tabs.reload(tabId);
                                        }
                                    });
                                } catch (e) {
                                    chrome.tabs.reload(tabId);
                                }
                            } catch (e) {
                                chrome.tabs.reload(tabId);
                            }
                        }
                        continue;
                    }

                    // viewMode is 'json' or 'ui'
                    // If tab is already on viewer.html, do nothing
                    if (tabUrl.startsWith(viewerPrefix)) continue;

                    // Otherwise fetch and redirect the tab
                    fetchAndRedirectTab(tabId, tabUrl, viewMode);
                } catch (e) {
                    console.error('Deadlock background: error handling tab in storage.onChanged', e);
                }
            }
        });
    });
});

// Message handler: support refetch requests from viewer page
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!message || !message.type) return;
    if (message.type === 'refetch') {
            let originalUrl = message.originalUrl;
            const mode = message.mode || 'json';
            const appendedQuery = message.appendedQuery || '';
            if (!originalUrl) {
                sendResponse({ ok: false, error: 'missing originalUrl' });
                return;
            }
            (async () => {
                try {
                    // Tokens are no longer supported; require a full https:// originalUrl
                    if (!/^https?:\/\//i.test(originalUrl)) {
                        sendResponse({ ok: false, error: 'tokens_not_supported' });
                        return;
                    }
                    const resolvedUrl = originalUrl;

                    // If appendedQuery is present (like '?a=1&b=2'), merge it into resolvedUrl
                    let fetchUrl = resolvedUrl;
                    if (appendedQuery) {
                        try {
                            const base = new URL(resolvedUrl);
                            const q = appendedQuery.startsWith('?') ? appendedQuery.substring(1) : appendedQuery;
                            const params = new URLSearchParams(q);
                            for (const [k, v] of params.entries()) base.searchParams.set(k, v);
                            fetchUrl = base.href;
                        } catch (e) {
                            // ignore parse errors and use resolvedUrl
                            fetchUrl = resolvedUrl;
                        }
                    }

                    const resp = await fetch(fetchUrl, { cache: 'no-store', credentials: 'include' });
                    const text = await resp.text();
                    if (!looksLikeJson(text)) {
                        sendResponse({ ok: false, error: 'not_json' });
                        return;
                    }

                    // If caller provided a tabId, store the fetched payload under the tab key so viewer can read it without tokens
                    if (message.tabId) {
                        try {
                            const tabKey = TAB_KEY_PREFIX + message.tabId;
                            const tabObj = {};
                            tabObj[tabKey] = { originalUrl: fetchUrl, text, ts: Date.now() };
                            await storageSetAsync(tabObj);
                        } catch (e) {
                            // ignore
                        }
                    }

                    // Return fetched text and canonical originalUrl (merged if appendedQuery applied)
                    const responseObj = { ok: true, text, originalUrl: fetchUrl };
                    sendResponse(responseObj);
                } catch (e) {
                    sendResponse({ ok: false, error: String(e) });
                }
            })();
            return true; // indicate async response
        }

    // ignore other messages
});

// Clean-up occasional leftover tokens and tab mappings on start
chrome.runtime.onStartup.addListener(() => {
    // Optionally prune old tokens and tab mappings
    chrome.storage.local.get(null, (items) => {
        const now = Date.now();
        const keys = Object.keys(items || {});
        for (const k of keys) {
            try {
                if (k.startsWith(TAB_KEY_PREFIX)) {
                    const entry = items[k];
                    if (!entry || now - (entry.ts || 0) > TOKEN_EXPIRY_MS * 5) {
                        chrome.storage.local.remove(k);
                    }
                }
            } catch (e) {
                // ignore
            }
        }
    });
});