(function(){
    try {
        document.documentElement.style.background = '#0f1114';
        document.documentElement.style.color = '#e6e6e6';
        document.body.style.margin = '0';
        document.body.style.minHeight = '100vh';
        // Create a visible loading root early to avoid flashes
        document.body.innerHTML = '<div id="viewer-root" style="min-height:100vh;display:flex;align-items:center;justify-content:center;color:#e6e6e6;background:#0f1114">Loading…</div>';
    } catch (e) {
        // ignore in case of CSP or other issues
    }

    const TAB_KEY_PREFIX = 'dbh_tab_';
    const MATCH_URL_PREFIX = 'https://api.deadlock-api.com/v1/builds';

    try {
        const u = new URL(location.href);
        const sp = u.searchParams;
        let removed = false;
        if (sp.has('o')) { sp.delete('o'); removed = true; }
        if (sp.has('t')) { sp.delete('t'); removed = true; }
        if (removed) {
            const newSearch = sp.toString() ? `?${sp.toString()}` : '';
            try { history.replaceState(null, '', chrome.runtime.getURL(`viewer.html${newSearch}`)); } catch (e) { /* ignore */ }
            // no token/o params should be visible; ensure in-memory token is cleared
            try { window.__DBH_TOKEN = null; } catch (e) { /* ignore */ }
        }
    } catch (e) { /* ignore invalid URL */ }

    function insertPreAndBoot(text, originalUrl, mode) {
        const pre = document.createElement('pre');
        pre.id = 'deadlock-viewer-raw-pre';
        pre.textContent = text;
        document.body.replaceChildren();
        document.body.appendChild(pre);

        // expose original URL/token/mode for content.js
        window.__DBH_ORIGINAL_URL = originalUrl || '';
        window.__DBH_TOKEN = null;

            // Preserve original search params in the address bar so deadlock-api params are visible
            try {
                const canonicalSearch = originalUrl ? new URL(originalUrl).search || '' : (location.search || '');
                history.replaceState(null, '', chrome.runtime.getURL(`viewer.html${canonicalSearch}`));
            } catch (e) { /* ignore */ }

            chrome.storage.local.get({ viewMode: 'json' }, (data) => {
                const modeVal = data.viewMode || 'json';
                window.__DBH_MODE = modeVal;

                const s = document.createElement('script');
                s.src = chrome.runtime.getURL('content.js');
                s.onerror = () => {
                    document.getElementById('viewer-root').innerHTML = '<p>Failed to load viewer.</p>';
                };
                s.onload = () => {
                    try {
                        if (typeof window.boot === 'function') {
                            try { window.boot(); } catch (e) { console.error('content boot() error', e); }
                    }
                        if (typeof window.applyFetchedJson === 'function') {
                            try { window.applyFetchedJson(text, modeVal); } catch (e) { /* ignore */ }
                        }
                    } catch (e) {
                        console.error('onload boot wrapper error', e);
                    }
                };
                document.body.appendChild(s);
            });
        }

    function fallbackToParams(tabId) {
        // Legacy/fallback: accept ?t=token or ?o=encodedOriginal or hash fragment as before.
        // If a tabId is available, include it so the background can store mapping keyed by tab.
        const params = new URL(location.href).searchParams;
        const tokenParam = params.get('t');
        const originalParam = params.get('o');

        function searchWithoutKeys(keys) {
            const u = new URL(location.href);
            for (const k of keys) u.searchParams.delete(k);
            return u.search || '';
        }

        let isLikelyToken = false;
        let originalOrToken = '';
        let appendedQuery = '';

        if (tokenParam) {
            isLikelyToken = true;
            originalOrToken = tokenParam;
            appendedQuery = searchWithoutKeys(['t','o']);
        } else if (originalParam) {
            isLikelyToken = false;
            try { originalOrToken = decodeURIComponent(originalParam); } catch (e) { originalOrToken = originalParam; }
            appendedQuery = searchWithoutKeys(['t','o']);
        } else {
            // If only search params are present (viewer.html?sort=... etc.) use them to reconstruct the API URL
            const search = location.search || '';
            if (search && (!tokenParam && !originalParam)) {
                const constructed = MATCH_URL_PREFIX + search;
                const request = { type: 'refetch', originalUrl: constructed };
                if (typeof tabId === 'number') request.tabId = tabId;
                chrome.runtime.sendMessage(request, (response) => {
                    if (!(response && response.ok && response.text)) {
                        console.error('viewer.js: failed to fetch data for constructed URL', response);
                        document.getElementById('viewer-root').innerHTML = '<p>Failed to fetch data for the provided URL.</p>';
                        return;
                    }
                    insertPreAndBoot(response.text, response.originalUrl || constructed);
                });
                return;
            }

            const RAW = location.hash ? location.hash.substring(1) : '';
            if (!RAW) {
                document.getElementById('viewer-root').innerHTML = '<p>No data provided in URL.</p>';
                return;
            }

            let encoded = RAW;
            if (encoded.endsWith(':json')) encoded = encoded.slice(0, -5);
            if (encoded.endsWith(':ui')) encoded = encoded.slice(0, -3);

            appendedQuery = location.search || '';
            isLikelyToken = true;
            try {
                const decoded = decodeURIComponent(encoded);
                if (/^https?:\/\//i.test(decoded)) isLikelyToken = false;
                if (encoded.indexOf('%') >= 0) isLikelyToken = false;
            } catch (e) {
                // assume token
            }
            originalOrToken = isLikelyToken ? encoded : decodeURIComponent(encoded);
        }

        const request = { type: 'refetch', originalUrl: originalOrToken };
        if (isLikelyToken && appendedQuery) request.appendedQuery = appendedQuery;
        if (typeof tabId === 'number') request.tabId = tabId;

        chrome.runtime.sendMessage(request, (response) => {
            if (!(response && response.ok && response.text)) {
                console.error('viewer.js: failed to fetch data for provided URL', response);
                document.getElementById('viewer-root').innerHTML = '<p>Failed to fetch data for the provided URL.</p>';
                return;
            }

            // Use the returned text and canonicalize to bare viewer (mapping stored by background under tabId)
            insertPreAndBoot(response.text, response.originalUrl || (isLikelyToken ? '' : originalOrToken));
        });
    }

    // First attempt: read the mapping stored by background for this tab (no token necessary)
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const tab = tabs && tabs[0];
        const tabId = tab && typeof tab.id === 'number' ? tab.id : null;
        if (tabId !== null) {
            const key = TAB_KEY_PREFIX + tabId;
            chrome.storage.local.get([key], (items) => {
                const entry = items && items[key];
                if (entry && entry.text) {
                        try { chrome.storage.local.remove([key]); } catch (e) {}
                        insertPreAndBoot(entry.text, entry.originalUrl || '');
                        return;
                    }

                    // No mapping yet — poll briefly for the background to write it (avoid flash)
                    const maxAttempts = 15; // ~1500ms
                    let attempts = 0;
                    const pollInterval = setInterval(() => {
                        attempts++;
                        chrome.storage.local.get([key], (later) => {
                            const ent = later && later[key];
                            if (ent && ent.text) {
                                clearInterval(pollInterval);
                                try { chrome.storage.local.remove([key]); } catch (e) {}
                                insertPreAndBoot(ent.text, ent.originalUrl || '');
                                return;
                            }
                            if (attempts >= maxAttempts) {
                                clearInterval(pollInterval);
                                // fallback to params/hash behavior after waiting
                                fallbackToParams(tabId);
                            }
                        });
                    }, 100);
                });
        } else {
            // no tab id available, just fallback
            fallbackToParams(null);
        }
    });
})();
