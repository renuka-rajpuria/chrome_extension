# Joyscroller Lite Workshop

This repo is for the hands-on workshop: **Ship Your First Chrome Extension with AI Tools**.

We are building a simple Chrome extension inspired by Joyscroller. This is not the full production version. It is a lightweight version designed for beginners.

## What you will build

A Chrome extension that lets users save, view, open, and delete bookmarks. Everything is stored locally inside Chrome.

## Folder structure

```text
joyscroller-lite-workshop/
├── README.md
├── starter-code/
├── prompts/
├── examples/
│   ├── after-step-1-load-extension/
│   ├── after-step-2-build-ui/
│   ├── after-step-3-add-save-logic/
│   └── after-step-4-delete-and-polish/
└── final-code/
```

## How to use this repo during the workshop

1. Open the `starter-code` folder in VS Code.
2. Load `starter-code` in Chrome using `chrome://extensions`.
3. Open the prompts inside the `prompts` folder.
4. Copy one prompt at a time into your AI tool.
5. Update only the files mentioned in the prompt.
6. Save your files.
7. Click Reload in `chrome://extensions`.
8. Check what works.
9. Repeat for the next prompt.

## How to load the extension in Chrome

1. Open Chrome.
2. Go to `chrome://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked**.
5. Select the `starter-code` folder.
6. Pin the extension from the puzzle icon.
7. Click the extension icon.

## Checkpoint folders

AI tools can generate slightly different code. That is expected.

If your version breaks, use the checkpoint folders inside `examples/`.

You can compare your files with the checkpoint, or copy the checkpoint files into `starter-code` and continue.

This is not cheating. It is a safety rail.

## Important IDs

To keep the workshop predictable, use these exact element IDs:

```text
bookmark-title
bookmark-url
save-bookmark
bookmarks-list
```

Most bugs happen when the IDs in `popup.html` do not match the IDs used in `popup.js`.

## Important note

There is no `npm`, `node_modules`, React, Vite, or `dist` folder in this workshop version.

Chrome can load this extension directly because it uses plain HTML, CSS, JavaScript, and `manifest.json`.

## Optional Git workflow

Git is not required to complete the workshop, but it helps you experiment safely.

```bash
git checkout -b my-extension
git add .
git commit -m "Build first version of extension"
```
