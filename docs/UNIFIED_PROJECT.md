# Unified project and local workflow pilot

Version 1 declarative recipe project: title and up to eight named assets; each recipe includes shape type, color, size, frame count and FPS. Limits: 16–128 px, 1–16 frames, 1–30 FPS. Unknown fields discarded. No script execution, API keys or provider state in project format. Existing Sprite Lab animation files remain a separate compatible format; migration/import of edited pixels not implemented. Recipe projects regenerate their assets, not saved pixels.

Four original procedural recipes (coin, tree, crop, crystal), deterministic bounded pixel rectangles. Sequential generate/validate/atlas workflow with explicit handlers, failure stop and cooperative cancellation between steps. No cloud, GPU or paid services. Handler implementation must validate actual output. Results remain in memory; persistent queue, caching and crash checkpoints not implemented.

19/19 pure V8 checks passed using synthetic handlers, including bounds, roundtrip, ordering, cancellation and failure. Actual Canvas rendering, browser DOM, ZIP output and engine import not run yet. Developer command: npm run test:workflow (Node execution pending).

## Visual project workflow
Project Studio now exposes recipe list, add/edit/remove, example farm, manual save/open, sequential generate/validate/atlas, progress, cooperative cancel and one ZIP export with one folder per asset. Selected recipe can be sent explicitly to Sprite Lab. UI uses existing canvas and ZIP functions; no network or additional dependencies. Current implementation is a fixed visual workflow, not an arbitrary node graph. Browser DOM and actual generated ZIP still NOT RUN; all inline scripts compile and installer embedding matches exactly in V8. A project recipe file does not preserve pixel edits from Sprite Lab. No automatic game modification, persistent batch queue or actual engine integration.
