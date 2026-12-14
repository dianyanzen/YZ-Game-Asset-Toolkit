# YZ Creator Studio — Sprite Lab (experimental)

The single HTML file is an original, dependency-free browser prototype for a no-code sprite workflow. Save index.html locally and open it in a modern browser that permits local HTML scripts. No backend, installation of Python, API key or external asset is needed for this path. Direct file navigation has not yet been verified on an ordinary laptop; see test notes below.

1. Choose shape, color, resolution and frame count, then Create animation; alternatively select sequentially named PNG frames and Import PNG frames.
2. Set FPS and use Play/Pause.
3. Download both atlas.png and metadata.json. The atlas has at most eight columns, row-major, no padding. Metadata is generic, not a verified engine-specific exporter.

Limits: 8–512 pixels per side, 1–64 frames, 8 MiB/file and 64 MiB batch. Imported RGB/RGBA PNGs are decoded to a canvas; fully transparent frames, mixed dimensions and APNG are rejected. The UI does not know which frame names are missing from an intended animation. Files are sorted lexically. Basic timeline editing and manual project save/reopen are implemented. Use Previous/Next or the slider to select a frame, Move earlier/later to reorder, Duplicate or Remove to edit. Save animation downloads animation.yz.json with embedded PNG frames, order, FPS and selected frame. Open animation restores the file; invalid data leaves the current frames intact. Project files are limited to 32 MiB. Unsaved changes may be lost on close. Bounded undo/redo, optional browser recovery and Pixel editor are available as experimental features. Engine export helpers exist, but actual engine import, live AI and Blender/GPU execution are not verified.

This is a browser-only vertical slice separate from the Python CLI to test the creator experience without installation. Avoid permanently duplicating logic; align contracts and add parity tests as the unified architecture develops.

## Test evidence
Linux development container, locally installed Chromium + Playwright: browser smoke passed with offline=True and HTML loaded from local source using set_content. Direct file navigation was blocked by the container browser policy, so file-open behavior on a consumer device remains NOT RUN. Tested default generation, play/pause controls, PNG and JSON downloads, ordered import, transparent rejection, invalid size, 390px viewport width, no observed HTTP(S) requests and no page errors. Python regression tests: 10/10 pass. OS-level network isolation, real laptop performance, cross-browser and beginner tests remain NOT RUN. Developer test: python tests/browser_smoke.py with Playwright, Pillow and Chromium installed; set CHROMIUM_PATH for a different executable. The test launches Chromium without sandbox only for this isolated development container; ordinary users should keep browser sandboxing enabled.

Additional offline browser smoke evidence: frame reorder, duplicate/remove, project download, reload and restore, FPS and selected frame recovery, pixel/order parity of exported atlas, malformed remote-image reference rejection. Python regression remains 10/10 pass. Same environment and untested areas as above.

## AI provider catalog (experimental)
An offline, read-only panel lists planned local and cloud integrations by task. It does not connect to services, install models or request API keys. Only the existing Sprite Lab prototype is marked available. Six pure JavaScript filter tests passed in V8; browser DOM regression for this panel remains NOT RUN. See docs/AI_GATEWAY_PILOT.md.

## Current workspace navigation
Home is the default. Open Project & assets, World & game, Animation, Pixel editor, Export or AI & settings for relevant tools. All tools exposes the full workspace. See [Creator Guide](../docs/CREATOR_GUIDE.md). Existing browser tests explicitly select All tools to preserve their original scope; the new focused workspace smoke is separate and has not yet been run on the current integrated revision.
