# Architecture proposal

Local-first, CPU-first, no-code for creators; CLI-first internally for developers and automation. A minimal guided visual interface follows the first validated core slice, before a usable creator release.

Pipeline: creator inputs and recipes -> project manifest -> local job orchestrator -> procedural / Blender / optional providers -> validation and optimization -> atlas/registry -> optional engine adapter -> local visual QA -> portable output/report.

## Layers
- Core Python: schema, deterministic IDs, explicit configuration, relative paths, errors and reports; independent of any game.
- Local scheduler: resource profiles, bounded jobs, cancellation and checkpoint/resume; evaluate SQLite for persistence.
- Providers: Blender subprocess, procedural 2D baseline, optional audio, local GPU/AI, remote compute and cloud AI adapters. A capability registry declares hardware, modality, privacy, cost and output contracts. Dedicated GPU and paid services are never mandatory for the core. See docs/PROVIDER_STRATEGY.md.
- Provider policy: user-selected per-task routing, local-only default, explicit network and spend authorization, secure key storage, bounded retries and no silent paid fallback. Normalize outputs and retain provenance before local validation.
- Native acceleration: optional Rust worker for measured hotspots; validate parity with Python fallback. Do not make a Rust toolchain mandatory for basic end users.
- Validators: image, frame, atlas, manifest, provenance, later GLB, motion and spatial analysis.
- Adapters: Phaser initially, Godot later, engine-neutral interchange.
- User experience: local visual wizard for beginners, optional CLI and code escape hatches for advanced users; preview, inspect, edit, approve, reproduce. Visual recipes and event rules compile to a versioned declarative project model, not arbitrary scripts. Start a local web UI bound to loopback or evaluate a lightweight desktop wrapper; measure overhead before selection. See docs/CREATOR_EXPERIENCE.md.
- Storage: portable project folders and versioned JSON; generated output cache with safe cleanup.

Use explicit input/output roots, reject traversal, isolate untrusted assets, disable network by default for offline execution; permit only explicitly authorized transfers in connected modes, and avoid mandatory container use. Verify Windows/Linux support and resource profiles before claiming compatibility. See TECHNOLOGY_STRATEGY.md for decisions and benchmarks.

No implementation verified yet.
