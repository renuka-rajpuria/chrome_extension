# Optional Prompt 4: Save Current Tab

This is optional. Only use this if the main extension is working.

Goal:
Add a button that saves the current browser tab as a bookmark.

Requirements:
1. Add a button called Save Current Tab.
2. Ask for the correct Chrome permission in `manifest.json`.
3. Use `chrome.tabs.query` to get the current tab title and URL.
4. Save it using the same bookmark list.
5. Keep all existing functionality working.

Files to update:
- `manifest.json`
- `popup.html`
- `popup.js`
- `styles.css`
