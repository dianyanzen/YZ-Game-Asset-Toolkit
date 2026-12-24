# International preview — regression and creator acceptance

Tested implementation: 646d2cde4a8b463edc46f162f15bbb2ecf929645 (0.0.8-dev).

## Executed regression

| Suite | Checks passed |
| --- | ---: |
| Provider policy | 27 |
| Provider view | 6 |
| Engine adapters | 13 |
| Hardware/setup | 11 |
| Text adapter | 16 |
| Compute policy | 7 |
| Recipe workflow | 19 |
| World logic | 17 |
| Game export | 8 |
| Workspace routing | 8 |
| Pixel tools | 13 |
| Visual installer (simulated handles) | 9 |
| Total | 154 |

Executed from fetched committed JavaScript source in V8, using lightweight module/assertion shims and simulated filesystem handles as applicable. The game export fixture comparison and installer reconstruction were independently verified. This is not a clean-clone npm test run, live API test, or physical device test.

Exact standalone example blob 777f524fa3da1434a0902391bfafa2f5412801ed was retested with local Chromium/Playwright in offline contexts at widths 390 and 1280 px. Both passed keyboard movement, map boundary, tree collision, all five collectibles, victory, restart and horizontal layout fit; zero observed HTTP(S) requests and page errors. The test uses set_content and the isolated development browser, not normal consumer file-open. The sample is unchanged from the previously verified version.

## Blockers

- Full current Studio blob fd3ff288908b7c353e239096cdbe7730197514bd could be read through the GitHub connector but could not be transferred directly into the local Chromium environment. Local Git could not resolve GitHub; raw URL retrieval also failed. Full current Studio DOM, actual browser folder installation, and complete batch-export smoke remain NOT RUN.
- GitHub Actions runs 49196586582 and 49196580292 failed. The first run lists failure for Linux, Windows and Rust, with no job steps; job logs return BlobNotFound. Root cause remains unknown. Do not bypass CI.
- No Windows laptop, actual game engine, hardware benchmark, independent novice usability, accessibility audit or license approval is established by this regression.

## First-time creator acceptance (manual, pending)

Use a disposable folder and a compatible desktop browser. Download studio/index.html from the tested revision. Keep internet off after downloading. No terminal, account or API key should be needed.

1. Home: create a sample, play it, download the ZIP and inspect its contents.
2. Project & assets: try the farm example, create and download all assets, save the recipe project.
3. World & game: try an example map, play test, collect every item, download the playable HTML and open it.
4. Pixel editor: select an animation frame, draw, apply changes, undo/redo and save the animation. Reopen it.
5. Project installer: choose a disposable existing game folder, review and install. Repeat installation to check collision protection. Verify existing files are unchanged.
6. Record browser/OS, exact step, actual result, expected result, assistance needed, screenshot or error text. Mark each case PASS, FAIL or BLOCKED. Review confusing language and inaccessible controls separately.

No changes to production, no live AI requests, no release authorization.

## Uploaded Windows-user HTML regression
The uploaded Studio matched Git blob fd3ff288908b7c353e239096cdbe7730197514bd exactly. Nine independent browser scenarios passed in offline Chromium via Playwright set_content: sample/play/ZIP, 390px navigation, three-asset batch ZIP, project save/reopen, world preview/exported game opened in a fresh page, pixel edit/undo/redo/save/reopen, three engine ZIP formats, provider catalog/device settings, malformed PNG preserving frames. ZIP integrity and atlas dimensions were inspected. Zero observed HTTP(S) requests or uncaught page errors in final runs. Direct file:// navigation remains blocked by the test environment; user screenshot establishes Home rendered on their Windows machine, not full acceptance. Engine runtime import and actual folder picker remain untested. Initial game export test reused a page with conflicting JS globals; corrected harness opened a fresh page and passed. No app fix required for that harness error.

Diagnostics panel added: six local quick checks (controls, canvas/PNG, ZIP/CRC32, viewport) and eight manually marked acceptance tasks, downloadable JSON report, optional notes excluded by default, device/browser hints, error counts after panel initialization. No automatic transmission, raw project contents or credentials. Browser smoke passed 6/6 quick checks, manual status and download, notes exclusion, navigation and preserved frames at 390px; no observed external requests or page errors. It is not a full test runner or network monitor. Initial local insertion replaced every closing HTML tag including a generated game string; corrected to insert only at the final closing tag and retested. Full new diagnostics build regression beyond this smoke pending.
