# Prompt 2: Add Save Logic

You are helping me build Joyscroller Lite, a simple Chrome extension.

Use plain JavaScript only. Do not add React, Node, npm, Vite, or external libraries.

Goal:
Add logic to save bookmarks and show them in the popup.

Requirements:
1. Update `popup.js`.
2. When the user clicks Save Bookmark, read the title and URL.
3. If title or URL is empty, show a simple alert.
4. Save bookmarks using `chrome.storage.local`.
5. Show saved bookmarks under the form.
6. Make each saved bookmark clickable.
7. Clear the input fields after saving.
8. Keep the code simple and readable.

Use these exact element IDs from `popup.html`:
- Bookmark title input: `bookmark-title`
- Bookmark URL input: `bookmark-url`
- Save button: `save-bookmark`
- Saved bookmarks list: `bookmarks-list`

Important:
- Do not change the IDs.
- Make sure `popup.html` includes `<script src="popup.js"></script>` before `</body>`.
- If the button does nothing, check that the IDs in `popup.html` match the IDs used in `popup.js`.

Files to update:
- `popup.js`
