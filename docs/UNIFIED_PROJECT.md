# Unified project and local workflow pilot

Version 1 declarative recipe project: title and up to eight named assets; each recipe includes shape type, color, size, frame count and FPS. Limits: 16–128 px, 1–16 frames, 1–30 FPS. Unknown fields discarded. No script execution, API keys or provider state in project format. Existing Sprite Lab animation files remain a separate compatible format; migration/import of edited pixels not implemented. Recipe projects regenerate their assets, not saved pixels.

Four original procedural recipes (coin, tree, crop, crystal), deterministic bounded pixel rectangles. Sequential generate/validate/atlas workflow with explicit handlers, failure stop and cooperative cancellation between steps. No cloud, GPU or paid services. Handler implementation must validate actual output. Results remain in memory; persistent queue, caching and crash checkpoints not implemented.

19/19 pure V8 checks passed using synthetic handlers, including bounds, roundtrip, ordering, cancellation and failure. Actual Canvas rendering, browser DOM, ZIP output and engine import not run yet. Developer command: npm run test:workflow (Node execution pending).

## Visual project workflow
Project Studio now exposes recipe list, add/edit/remove, example farm, manual save/open, sequential generate/validate/atlas, progress, cooperative cancel and one ZIP export with one folder per asset. Selected recipe can be sent explicitly to Sprite Lab. UI uses existing canvas and ZIP functions; no network or additional dependencies. Current implementation is a fixed visual workflow, not an arbitrary node graph. Browser DOM and actual generated ZIP still NOT RUN; all inline scripts compile and installer embedding matches exactly in V8. A project recipe file does not preserve pixel edits from Sprite Lab. No automatic game modification, persistent batch queue or actual engine integration.

## World Studio — collect/explore template
The optional world object extends version 1 projects without invalidating earlier recipe projects. It contains a bounded tile map, start position and references to asset recipe IDs. Place, erase or move player start by clicking a tile. In-use recipe IDs cannot be deleted or renamed until their tiles are erased. The fixed collect/explore rules block trees, collect other recipe objects, and show completion when all items are collected. The visual preview and standalone exported HTML use the same recipe drawing and movement functions. No AI, server, game engine, arbitrary scripts or network required. Exported HTML embeds validated project data and built-in code only. This is a small template, not a general visual game engine. A breadth-first reachability preflight identifies inaccessible collectibles and blocks export of impossible maps; actual playtesting remains required.

17/17 pure V8 tests passed on map and movement logic; inline script syntax and installer parity checked. Real DOM, Canvas, download and game HTML playback tests NOT RUN. Version 0.0.6-dev remains draft, unlicensed and unpublished.

## Game export hardening
8/8 pure checks passed for reachable/unreachable maps, blocked export, deterministic sample and escaped embedded data. Added an original playable farm sample at examples/collect-explore.html and its editable recipe project. Exported game accepts arrow keys when canvas focused and movement buttons. UI and real browser playback NOT RUN in this step.

## Verified standalone example (627b03be)
The exact committed sample HTML (Git blob 777f524fa3da1434a0902391bfafa2f5412801ed) ran in offline Chromium with Playwright set_content. 320x240 canvas, keyboard input, boundary/tree collision, all five collectibles, victory and restart passed. 390px viewport, no observed HTTP(S) requests or page errors. Direct file:// navigation was blocked by browser administrator policy. Full current Studio DOM and batch ZIP tests remain NOT RUN. Test source: tests/playable_sample_smoke.py. The isolated development container used Chromium --no-sandbox; do not disable normal end-user browser protections.

Final regression: 19 workflow + 17 world + 8 game export checks = 44/44 pure V8 checks passed on fetched committed source. Generated example and installer payload parity passed. No engine, Windows, real API, or community release claim.
