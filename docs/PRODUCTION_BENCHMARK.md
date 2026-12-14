# Farming-game production benchmark

## Scope

Read-only study of farming-game asset requirements. Use original synthetic test inputs only. No production artwork copied, no live game changes, no asset admission or release. The referenced YZ-Farm-Life main snapshot 12ffc2ca describes individual assets, visual fidelity, scale/anchors, four-direction walk/run slots, and runtime review. Its historical 32×40 gait canvas, 28–33 pixel height and exclusive bottom anchor y=36 are used here as an illustrative technical intake target, not as a new HD specification or the latest production inventory.

## Actual results

Offline Chromium/Playwright set_content, Linux container. Two native procedural vegetation recipes, one manual pixel-tool drawing and eight imported synthetic character sequences were exercised through actual Studio UI and downloaded. Each ZIP was opened and checked. No HTTP(S) requests or page errors observed in the final benchmark.

| Case | Evidence | Readiness |
| --- | --- | --- |
| Shade tree | 128×128, 8 frames, 5 unique, 6 FPS; 1024×128 atlas; nonempty alpha, clear edges; constant bottom 116 | Simple placeholder |
| Field crop | 128×128, 8 frames, 5 unique, 6 FPS; 1024×128 atlas; nonempty alpha, clear edges; constant bottom 112 | Simple placeholder |
| Manual hoe | 32×32 PNG drawn with actual pointer strokes in Pixel editor; exported successfully | Manual prototype |
| Walk and run | Four directions each, six independently authored external synthetic input frames per sequence; eight Phaser ZIPs | Import/export verified, not native character generation |
| Motion pixels | 48/48 distinct frames across all eight sequences; exact pixel parity with inputs after Studio export | Technical intake only |
| Motion dimensions | 32×40, height 31–32, bottom 36, clear edges in every frame | Partial historical geometry criteria |
| Phaser keys | All eight exports use sprite_animation and sprite_animation_loop | FAIL for simultaneous integration without manual renaming |

Twelve scripted scenarios passed, including reproduction of the known defect as an expected outcome and verification of the correction. A pass here is not an art-quality acceptance. Visual review of actual exports: tree/crop are flat geometric silhouettes with little detail; crop includes a ground strip; the simple hoe is an icon rather than an HD calibrated prop. Motion art is an original synthetic QA fixture authored outside Studio, not a generated character or approved reference. Frames demonstrate distinct poses and stable bottom bounds, but no natural gait, landmark/foot contact analysis, identity preservation, scale calibration or in-engine visual sign-off. No real game engine was available. No native banana/nursery/faucet/building generator, directional character rig or production-grade terrain workflow was established. 

## Defect corrected

Before: restoring a different animation assigned the new FPS before committing frames; history therefore captured old frames with new FPS. After: commit captures old state first, then restores FPS and position, and schedules recovery with the final state. Actual browser regression: 8 frames at 6 FPS -> open 3 frames at 14 FPS -> Undo restores original pixels and 6 FPS -> Redo restores 3 frames and 14 FPS. Old behavior reproduced (14 FPS on Undo). New behavior passed. Fixed HTML Git blob fe2b143b93957a6e4b68eb2a542f10b6b958f82b. Nine existing browser regression scenarios rerun against fixed Studio: 9/9 PASS; direct file opening BLOCKED by administrator policy. Installer payload regenerated.

## Next work

1. Editable unique asset/animation IDs, direction and action metadata, independent atlas naming; preserve IDs through save/reopen and undo/redo; detect collisions.
2. Shared asset library and directional animation groups. Export an independently validated multi-sequence package with anchor/pivot, frame order and timing.
3. Original parameterized vegetation, farm props, buildings and terrain; individual transparent assets, no baked terrain unless intentional, configurable pivot and scale. Add actual motion editor and import paths for Blender.
4. Compare quality at runtime size using cleared references and separate actual Phaser sandbox; preserve visual identity. Measure modest laptop performance. Keep GPU/cloud optional and do not call external AI without consent.
5. Existing CI, license, physical device and real engine gates remain open. 

The benchmark is evidence of a useful 2D pipeline and a gap analysis for production—not an approved HD asset pack.
