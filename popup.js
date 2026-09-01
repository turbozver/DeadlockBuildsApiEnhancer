const DEFAULT_SETTINGS = {
    enabled: true,
    viewMode: "json",
    compactRawJson: true,
    useCustomViewer: (typeof navigator !== 'undefined' && /Firefox/i.test(navigator.userAgent))
};

let settings = { ...DEFAULT_SETTINGS };

const enabled = document.getElementById("enabled");
const viewModeControl = document.getElementById("viewModeControl");
const compactJsonRow = document.getElementById("compactJsonRow");
const compactJsonHint = document.getElementById("compactJsonHint");
const viewModeHint = document.getElementById("viewModeHint");
const compactRawJson = document.getElementById("compactRawJson");
const status = document.getElementById("status");
const navButton = document.getElementById("navButton");
const useCustomViewerEl = document.getElementById("useCustomViewer");

chrome.storage.local.get(DEFAULT_SETTINGS, (data) => {
    settings = normalizeSettings(data);
    render();
});

enabled.addEventListener("change", () => saveSetting("enabled", enabled.checked));
compactRawJson.addEventListener("change", () => saveSetting("compactRawJson", compactRawJson.checked));
useCustomViewerEl.addEventListener("change", () => saveSetting("useCustomViewer", useCustomViewerEl.checked));
viewModeControl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-mode]");
    if (!button) return;
    saveSetting("viewMode", button.dataset.mode);
});
navButton.addEventListener("click", toggleSettings);
document.getElementById("importBtn").addEventListener("click", () => document.getElementById("importFile").click());
document.getElementById("importFile").addEventListener("change", importSettings);
document.getElementById("exportBtn").addEventListener("click", exportSettings);
document.getElementById("resetBtn").addEventListener("click", resetSettings);

function render() {
    enabled.checked = settings.enabled;
    compactRawJson.checked = settings.compactRawJson;
    useCustomViewerEl.checked = settings.useCustomViewer;

    viewModeControl.querySelectorAll("[data-mode]").forEach((button) => {
        button.classList.toggle("is-active", button.dataset.mode === settings.viewMode);
        button.setAttribute("aria-checked", String(button.dataset.mode === settings.viewMode));
    });

    compactJsonRow.classList.toggle("hidden", settings.viewMode === "ui");
    if (settings.viewMode === "external") {
        viewModeHint.textContent = "Keeps the page JSON as-is. Compact mode below is useful only with a compatible third-party JSON viewer.";
        compactJsonHint.textContent = "Applies to compatible third-party JSON viewers by collapsing heavy fields and hiding always-null fields.";
    } else if (settings.viewMode === "json") {
        viewModeHint.textContent = "Replaces raw JSON with the built-in readable JSON tree.";
        compactJsonHint.textContent = "Auto-collapse tags/details and hide useless fields in the built-in JSON viewer.";
    } else {
        viewModeHint.textContent = "Replaces raw JSON with build cards. Item breakdown is hidden until item ids can be decoded.";
    }

    status.textContent = settings.enabled ? "Enabled" : "Disabled";
    status.style.color = settings.enabled ? "var(--accent)" : "var(--muted)";
}

function saveSetting(key, value) {
    settings[key] = value;
    chrome.storage.local.set({ [key]: value }, render);
}

function toggleSettings() {
    const settingsVisible = document.getElementById("settingsView").classList.contains("hidden");
    document.getElementById("mainView").classList.toggle("hidden", settingsVisible);
    document.getElementById("settingsView").classList.toggle("hidden", !settingsVisible);
    navButton.textContent = settingsVisible ? String.fromCharCode(0x21a9) : String.fromCharCode(0x2699);
    navButton.classList.toggle("back-button", settingsVisible);
    navButton.title = settingsVisible ? "Back" : "Settings";
    navButton.setAttribute("aria-label", navButton.title);
}

function exportSettings() {
    chrome.storage.local.get(DEFAULT_SETTINGS, (data) => {
        const blob = new Blob([JSON.stringify({
            name: "Deadlock Builds",
            exportedAt: new Date().toISOString(),
            settings: data
        }, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `deadlock-builds-settings-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
}

function importSettings(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        try {
            const parsed = JSON.parse(reader.result);
            settings = normalizeSettings(parsed.settings || parsed);
            chrome.storage.local.set(settings, render);
        } catch (error) {
            alert(`Import failed: ${error.message}`);
        } finally {
            event.target.value = "";
        }
    };
    reader.readAsText(file);
}

function resetSettings() {
    if (!confirm("Delete all Deadlock Builds settings?")) return;

    chrome.storage.local.set(DEFAULT_SETTINGS, () => {
        settings = { ...DEFAULT_SETTINGS };
        render();
    });
}

function normalizeSettings(data) {
    let viewMode = data.viewMode;
    if (!["external", "json", "ui"].includes(viewMode)) {
        viewMode = data.renderRawJson === false ? "external" : "json";
    }

    return {
        enabled: data.enabled !== false,
        viewMode,
        compactRawJson: data.compactRawJson !== false,
        useCustomViewer: data.useCustomViewer === true
    };
}


document.querySelectorAll("[data-rate-link]").forEach((link) => {
    if (navigator.userAgent.includes("Firefox")) {
        link.href = link.dataset.firefoxUrl;
    }
});
