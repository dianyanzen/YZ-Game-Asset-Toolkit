# Status

- Foundation and vision: documented.
- M0: preliminary public source-path inventory; rights, dependencies, coupling and Server 7 inventory pending.
- M1: original Python sprite pilot; 10/10 regression tests passed.
- No-code Sprite Lab: experimental single HTML file with basic timeline and manual portable project save/reopen; local offline browser smoke passed including round trip and invalid project rejection. See studio/README.md for actual evidence and limitations.
- License: owner-approved local MIT candidate for rights-cleared original toolkit code, LICENSE and NOTICE.md present; upstream publication/review still pending. See OSS_ALPHA_CHECKPOINT.md for current evidence.
- Direct consumer file-open, clean-clone, OS-level offline, constrained-hardware, cross-browser and beginner usability: NOT RUN.
- M2+: not started.
- Next: test on ordinary laptop, align CLI/browser contracts, add undo/recovery and engine export example, complete rights review and license approval. Do not claim a release or external adoption yet.

## AI gateway checkpoint
- Provider catalog: 21 entries, only built-in Sprite Lab prototype marked available.
- Provider policy: 27/27 synthetic V8 tests pass, no live API dispatch.
- Visual provider catalog: embedded offline in Sprite Lab; 6/6 pure view tests pass. Browser DOM regression not yet run for this addition.
- Live adapter, API keys, quote verification, cumulative accounting and actual cloud usage: NOT IMPLEMENTED / NOT RUN.
- Next: browser regression, local dispatcher, adapter lifecycle tests and reviewed credential storage.

## Project integration checkpoint
- Private local npm package / CLI initialization pilot exists. No registry publication.
- Visual installer: standalone HTML, folder choice, read-only hints, explicit install, fallback Studio download. 9/9 simulated-handle checks PASS in V8; actual browser picker/filesystem and Windows usability NOT RUN. See docs/PROJECT_INTEGRATION.md.
- Next: real browser test on ordinary Windows laptop, generated installer drift check, rollback/update design, first verified engine adapter. License and release gates remain open.

## P0–P2 active workstream
See [P0–P2 checkpoint](P0_P2_CHECKPOINT.md) for module-by-module evidence and [execution handoff](P0_P2_EXECUTION_ORDER.md) for next gates. Latest tested implementation slice 0d10a5ff: 80 pure JS checks on committed modules, 6 local Python/Node test methods on selected files (some synthetic/mock); new visual panel syntax and installer parity pass. GitHub CI FAILED before visible job steps; logs unavailable. Physical Windows, engine, GPU, Rust and live API tests remain open. No release or merge authorization.

## Unified project checkpoint
- New project/workflow module: 19/19 pure checks PASS; original recipes coin, tree, crop, crystal.
- Visual project workspace supports manual recipe CRUD, save/open, batch generate/validate/atlas ZIP, progress and cancel, optional transfer to Sprite Lab. Syntax/installer parity PASS. Browser and real output tests pending.
- Next: actual browser regression, shared asset catalog, visual workflow graph, pixel editor, world/game template. Earlier P0–P2 CI and real hardware blockers remain open.

- World Studio: optional recipe-linked map, tile placement/erase/start, local preview and standalone collect/explore game HTML export. 17/17 pure V8 checks PASS; browser runtime not yet tested. No engine or GPU claims. v0.0.6-dev.

- Game export preflight: 8/8 pure checks PASS, including unreachable-item detection. Version 0.0.6-dev example browser smoke PASS (exact sample, offline set_content, all five items collected and restart). Combined current workflow/world/export 44/44 pure checks PASS. Full Studio DOM and batch ZIP still pending. Direct file opening blocked by container policy. CI blocker remains unresolved; no merge or release.

## Pixel Studio checkpoint
- v0.0.7-dev: workspace anchor navigation and draft-based pixel editor, onion skin, pencil/eraser, keyboard and pointer strokes. 13/13 Node tests passed; browser smoke passed on earlier Studio fixture with new modules. Full current Studio browser test pending; syntax and installer parity passed. Next: shared asset library with edited pixels, visual workflow presets and end-to-end browser regression. CI and license gates remain open.

## International English checkpoint
- v0.0.8-dev: reviewed UI, installer, bundled instructions and error messages converted to English. Scripts compile, source panels and embedded installer match. Pixel smoke expectations updated. Full DOM, real-device and language audit still pending.

- Focused Home and workspaces, separate world panel, history/recovery shared with animation and pixel editor, contextual navigation and all-tools view. Eight pure route checks passed in V8; current DOM smoke authored but not executed. Script compilation and generated installer parity pass.

- International product standard recorded in AGENTS.md, Creator Guide and UX Writing Standard. English-copy regression guard added to npm test. Existing documentation wording updated. Known legacy-language marker scan covered selected UI/installer/package sources and 30 documentation/packaging files; guard is not a language certification. Full browser and international usability/accessibility testing remains open.

## Uploaded HTML regression and diagnostics
- Exact current Studio upload matched fd3ff288. Nine end-to-end browser scenarios passed in offline Chromium set_content; direct file-open blocked by policy. Three engine exports verified as ZIPs, not actual engine integration. Diagnostics local quick checks 6/6 and JSON export/privacy/navigation smoke PASS. See INTERNATIONAL_PREVIEW_QA.md. CI, actual Windows acceptance and license gates remain open.

## Farming-game benchmark
- 12 benchmark scenarios PASS (including expected old bug reproduction), 9/9 existing browser regression scenarios PASS on fixed HTML. Native tree/crop and manually drawn hoe are simple prototypes, not approved production art. Eight synthetic external motion sequences preserve 48/48 unique frames; duplicate Phaser keys block unmodified combined integration. Fixed FPS history and regenerated installer. See PRODUCTION_BENCHMARK.md. New standalone FPS regression script authored; exact script execution pending. CI, engine, real device and license gates remain open.

## 24 December atomic manifest checkpoint
- Local Python 3.12.10/Pillow 13.0.0: 37 tests run, 36 PASS, 1 SKIP (actual Windows symbolic link creation unavailable, WinError 1314; simulated reparse metadata guard PASS). Atomic module CLI verified actual 0/1 exit codes and JSON. Strict schema, independent PNG, paths/owner slots, hashes, alpha, geometry and byte limits tested with original temporary synthetic images; atlas regression retained. Atomic authoring/export, reference fidelity, actual engine/mobile and full CI not established.
