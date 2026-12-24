# OSS alpha readiness checkpoint — 2026-12-24

Base 523f90c5; isolated local branch. Public upstream unchanged. Owner approved MIT preparation for rights-cleared original source, no publication or program submission.

- Windows fresh clone: npm suite failed at byte parity due to CRLF conversion; Python suite failed on a hostile backslash ZIP fixture on Windows.
- Candidate changes: declare LF checkout; reject raw ZIP names normalized by Python; preserve raw names in test. npm full suite passed, Python 15/15 passed after these fixes (Python 3.12.10/Pillow 13.0.0; pinned Pillow 12.3.0 not reproduced; Node 24.22.1).
- Added reusable skill yz-game-asset-qa with asset delivery standards plus motion/physics reference and CLI. Skill structure validator passed before reference addition; 5/5 deterministic math tests passed. Actual CLI emitted jump, gait, wind and foot drift values. Validate updated skill and retest full suite.
- History scan: 114 tracked text files, 35 commits attributed to Yanzen, 226 named historical blobs screened for selected credential patterns, no hits. No binary assets; preliminary, not exhaustive provenance/security assurance. MIT candidate and scope notice prepared locally. YFL imports remain rights-pending and excluded.
- GitHub CI latest run failed before any visible job steps, root cause unconfirmed. Local fixes do not establish remote CI.
- Remaining: full current preview browser smoke, real Windows laptop novice trial, pinned dependencies, Rust, native engine import, 3D/rig/simulation, real asset reference comparison, license review for new imports, reviewer/alpha approval, real community adoption. No paid APIs, publication, fake metrics or remote changes.

Next: verify full tests and portable archive, validate both Agent Skills, add skill behavioral evals and professional 2D benchmark with actual atlas/visual output; expand the 24-competency roadmap one verified slice at a time. Limit work to local isolated QA; no releases or upstream merge until gates.

- Re-tested full npm suite and 20/20 Python tests, both skill structure validators passed after adding motion reference. CLI output: 1.25 m jump flight 1.0096 s, 0.7 m step at 120/min gives 1.4 m/s, simplified wind force 2.205 N, measured synthetic foot drift 0.04 m. No real character motion implied.
- YFL read-only standards at ece7b307: atomic individual art policy supersedes atlas default. Generic dual export modes and cross-platform QA documented in REFERENCE_CONSUMER_CROSS_PLATFORM.md; actual atomic implementation remains next. No YFL source changed.

- Atomic manifest validator: separate atomic-validate CLI, exact schema with owner/slot/id/path uniqueness, independent source/runtime PNGs, hashes, content-owner checks, alpha bounds, display, pivot and spatial metadata. Bounded read-only files and no atlas/crop fields. Original synthetic files only, no reference game imports.
- Local Python 3.12.10/Pillow 13.0.0: python -m unittest discover -s tests -v, exit 0; 37 tests in 1.321 s, 36 PASS and 1 SKIP. Atomic CLI subprocess PASS success/error JSON and exit codes. Actual hardlink rejection PASS; actual symlink fixture SKIP WinError 1314. Reparse metadata guard PASS simulated. No locked dependency, real hardware/engine, visual fidelity, atomic export or public release claims.
- Remote CI rechecked: latest Development checks run 49205176505, head 523f90c5, Windows/Ubuntu/Rust jobs failed before recorded steps; all three log downloads returned 404 BlobNotFound. Root cause remains unknown; no remote rerun, local success is not a remote CI pass. No push or deployment.
