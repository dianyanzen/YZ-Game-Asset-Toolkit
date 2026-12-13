# Extraction plan

Source candidate: https://github.com/dianyanzen/YZ-Farm-Life. The local source workspace on Server 7 may contain newer experiments; record the exact revision and distinguish uncommitted work from published code.

## Candidate inventory (not verified)
| Candidate | Destination | Priority |
| --- | --- | --- |
| Frame coverage / motion checks | src/yz_asset_toolkit/validators | P0 |
| Manifest / registry schemas | src/yz_asset_toolkit/core | P0 |
| Blender batch / 3D-to-2D rendering | src/yz_asset_toolkit/blender | P1 |
| PNG atlas / sprite processing | src/yz_asset_toolkit/animation | P1 |
| GLB checks | src/yz_asset_toolkit/validators | P2 |
| Spatial checks | src/yz_asset_toolkit/validators | P2 |
| Phaser loader / runtime tests | adapters/phaser and visual-qa | P3 |
| Generic agent skills | skills | P3 |
| Reproducible runner | docker | P3 |

## Method
1. Find real source paths, commit SHAs, dependencies, tests and input/output contracts. List candidates as reusable, coupled, rights-pending or excluded.
2. Keep the detailed review local if it includes private information. Commit only a sanitized inventory.
3. Obtain owner approval of ownership and redistribution scope. Preserve upstream notices. Never copy original game art, story, branding, internal configurations or private data.
4. Copy the smallest cleared module plus tests. Replace hard-coded game names/paths/IDs with config. Use synthetic fixture assets, generated locally where practical.
5. Run before/after comparisons against relevant behavior; verify the toolkit runs without the game. Record benchmark method, hardware class and actual measured results.
6. Once released, integrate the toolkit into the game through a pinned version and a separate reviewed PR. Do not maintain permanent duplicate implementations. Until then, do not delete or replace working game code.

## Inventory fields
Source revision, source path, responsibility, dependency list, rights owner/evidence, third-party terms, coupling, test evidence, destination, disposition, reviewer.
