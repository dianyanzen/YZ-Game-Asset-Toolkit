# Architecture proposal

Local-first, CPU-first, CLI-first; a beginner-friendly local UI is planned after the CLI is usable.

Pipeline: creator inputs and recipes -> project manifest -> local job orchestrator -> procedural / Blender / optional providers -> validation and optimization -> atlas/registry -> optional engine adapter -> local visual QA -> portable output/report.

## Layers
- Core Python: schema, deterministic IDs, explicit configuration, relative paths, errors and reports; independent of any game.
- Local scheduler: resource profiles, bounded jobs, cancellation and checkpoint/resume; evaluate SQLite for persistence.
- Providers: Blender subprocess, procedural 2D baseline, optional audio and local AI. Dedicated GPU and paid services never mandatory for the core.
- Native acceleration: optional Rust worker for measured hotspots; validate parity with Python fallback. Do not make a Rust toolchain mandatory for basic end users.
- Validators: image, frame, atlas, manifest, provenance, later GLB, motion and spatial analysis.
- Adapters: Phaser initially, Godot later, engine-neutral interchange.
- User experience: local CLI, then offline UI; preview, inspect, edit, approve, reproduce.
- Storage: portable project folders and versioned JSON; generated output cache with safe cleanup.

Use explicit input/output roots, reject traversal, isolate untrusted assets, disable network by default for offline execution, and avoid mandatory container use. Verify Windows/Linux support and resource profiles before claiming compatibility. See TECHNOLOGY_STRATEGY.md for decisions and benchmarks.

No implementation verified yet.
