# Development checkpoint: P0–P2

All stages below remain pre-release. No claim of compatibility, active OSS license or external adoption.

| Priority | Module | Actual state | Remaining release gate |
| --- | --- | --- | --- |
| P0 | Real laptop installer | Browser wizard pilot, prior 9/9 simulated handle checks | Actual Windows device/file picker, novice usability |
| P0 | Hardware detection | CPU/RAM profile + Node inspection source; 11/11 profile/setup checks | Native cross-platform run, measured resource limits, UI |
| P0 | Dependency manager | Review planner and verified local ZIP extraction | Official artifact/signature, guided download and repair |
| P0 | Portable Windows app | Browser edition archive builder; synthetic ZIP reproducibility test | Current bundle build/Windows opening, native installer/signing |
| P0 | Secure API key manager | Python OS vault adapter, mock tested | OS vault round trip, reviewed keyring dependency, UI/native bridge |
| P0 | Free AI integration | Ollama/Gemini request/response pilot, 16/16 mock tests | Trusted dispatcher, reviewed transport, verified local model/account/quote, actual user-authorized live tests |
| P1 | Phaser | Configuration adapter pure tests | Runtime game integration |
| P1 | Godot | SpriteFrames resource text exporter pure tests | Engine import/playback, native editor plugin |
| P1 | Blender setup | Verified ZIP extractor and probe source | Official portable artifact test and actual Blender execution |
| P1 | Update/uninstall | Non-destructive lifecycle; real Node filesystem test | CLI full-repo regression, visual maintenance UI, Windows and interruption recovery |
| P1 | Agent Skills | Project integration skill source | Agent-driven actual project trial |
| P2 | Unity | Unpublished local UPM source/runtime slicer | Compile, install, editor/runtime integration |
| P2 | Rust | Dependency-free geometry kernel and test source | Cargo test, meaningful performance benchmark, optional native packaging |
| P2 | GPU | 7/7 pure policy checks; Blender device probe source | Actual compatible GPU and render, performance, driver/backend validation |

## Evidence and handoff
- Prior branch evidence: Python core 10/10, browser smoke on earlier revisions, provider policy 27/27, provider view 6/6, installer simulated handles 9/9.
- Current workstream: engine adapters 13/13, profile/setup 11/11, text adapters 16/16, GPU policy 7/7 in V8 (47 pure checks total). Linux Node lifecycle 1/1; Linux Python native setup 4/4 and portable builder 1/1 (6 native test methods total; vault mocked, packaging synthetic). Exact Git blob parity checked where locally executed.
- No Blender, Rust compiler, Godot, Unity, Windows, physical GPU or real API accounts available in current environment. Container cannot resolve GitHub host; complete clean-clone regression not executed locally. 
- CI workflow added for Linux/Windows core tests and Rust tests. Both push and PR runs for 0d10a5ff reported failure for all three jobs with no job steps. Job log downloads returned BlobNotFound; check-run annotation endpoint was unavailable via the connector. Root cause unknown; CI is BLOCKED, not passing. No automatic publishing, network AI calls or real user-project changes. The browser DOM tests are not yet included in CI.
- Keep license approval and community release gates open. Do not merge/release until review and evidence. User-facing Studio should remain simple and offline; optional native helpers must not become prerequisites.
- Next execution order: verify CI and fix failures; test real laptop; wire native secure bridge and no-code engine export; actual engine and Blender/GPU tests; real provider tests only after verified account authorization and cost; Rust benchmark before adoption; community trial and license approval.

## Latest visual integration
- Browser Studio includes engine ZIP export for Phaser configuration, Godot resource and Unity rectangle metadata; device advice and one-click suggested settings. Current Studio's three inline scripts compile in V8; installer embeds it exactly and regenerates byte-for-byte. New DOM/export path and actual engine imports remain NOT RUN.
- Re-read committed source and executed six pure JS suites: 27 policy + 6 view + 13 engine + 11 setup + 16 text + 7 compute = 80/80 passed in V8. These are not end-to-end native tests.
- CI evidence: https://github.com/dianyanzen/YZ-Game-Asset-Toolkit/actions/runs/49189743028 and https://github.com/dianyanzen/YZ-Game-Asset-Toolkit/actions/runs/49189737454 . Do not bypass checks or claim infrastructure root cause without logs.
