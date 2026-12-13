# Roadmap

All implementation milestones are planned. Deliver small end-to-end slices before broadening the scope.

| Milestone | Deliverable | Gate |
| --- | --- | --- |
| M0 | Reuse inventory and rights review | Source SHA, paths, dependencies, ownership, resource inventory |
| M1 | Python CLI, manifest, frame validator and creator UX contract | Synthetic fixtures, clean install, offline execution; define beginner journey |
| M2 | CPU Blender renderer, atlas and procedural 2D fallback | Repeatable results, bounded jobs, CPU/memory evidence |
| M3 | Rust acceleration pilot, GLB and motion checks, provider contract | Correctness parity, benchmark, fallback and mocked provider tests |
| M4 | Local visual wizard / Phaser adapter | First-time creator can generate, preview and export a small result without code |
| M5 | First usable release | Approved MIT scope, notices, guided setup, offline docs, laptop-only no-code acceptance evidence |
| M6 | YZ Farm Life reference integration | Version-pinned dependency, comparative QA, separate PR |
| M7 | Accessible creator workflow | Visual animation editor, recipes, queues, checkpoint/resume, portable setup |
| M8 | Broader creation automation | Visual game templates, scene editor, event rules, dialogue, maps, audio, local export, optional local/cloud AI and GPU adapters |
| M9 | Community maintenance | Real feedback, contributions, stable upgrades and verified adoption |

Prioritize M0–M2. Preserve compatibility, keep core free and offline-capable, and measure on constrained hardware before claiming support. No release date or external-program acceptance is guaranteed.

Optional acceleration tracks may proceed in parallel after provider contracts are stable: GPU render, local AI, cloud AI and remote workers. Each adapter requires compatibility, cost/privacy and failure tests. These tracks must never block baseline offline usability.
