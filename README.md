# Deadlock Builds

Enhances Deadlock builds API pages with readable JSON and UI display modes.

## Features

- Choose between keeping the original JSON, rendering a built-in JSON viewer, or rendering a build-card UI
- Add a fixed panel for sorting builds by updated time or favorites in JSON modes
- Filter builds by hero in JSON modes and UI mode
- Convert Unix timestamps to readable date/time labels in the user's local timezone
- Add hero names next to `hero_id` values
- Add links from `build_id` / `hero_build_id` values to Statlocker build pages
- Annotate JSON Viewer Pro-style DOM when available
- Render raw JSON responses with a built-in JSON Viewer Pro-like tree view
- Render build cards with search, sorting, hero images, favorites, language labels, and Statlocker links
- Import, export, and reset local settings

## Supported Pages

- `https://api.deadlock-api.com/v1/builds*`

## Privacy

- Settings are stored locally in the browser
- The extension does not collect or send API page activity to external servers

## Installation

- 🟢 [Chrome Web Store](https://chromewebstore.google.com/detail/ibhhkfbcaoiafogkgmihmglpkadiefel)
- 🦊 [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/deadlock-builds-api-enhancer/)

## Screenshots

**1. Build cards in the built-in UI view**

![Built-in UI view](screenshots/1.png)

**2. Formatted build data in the JSON view**

![JSON view](screenshots/2.png)

**3. View mode and display settings in the popup**

![Extension popup](screenshots/3.png)

## Contributing

Feel free to open issues or submit pull requests to improve the extension.
