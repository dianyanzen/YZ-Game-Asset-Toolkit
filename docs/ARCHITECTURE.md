# Architecture proposal

The toolkit is local-first and CLI-first. Python is the initial implementation language. Blender is an optional external executable; engine adapters and visual QA are optional layers.

Pipeline: input assets -> normalized manifest -> processing/render -> validators -> atlas/registry -> engine adapter -> visual QA -> structured report.

## Boundaries
- Core: schema, deterministic IDs, relative paths, structured errors, report format; no game-specific dependencies.
- Blender: headless runner and render configuration; no arbitrary embedded script execution.
- Animation: frame extraction, action/direction metadata, frame coverage and consistency checks.
- Validators: dimension, alpha, frame count, duplicate/missing files and later GLB/spatial checks.
- Registry: source/provenance, hashes, derived asset links; versioned schema.
- CLI: render, validate, atlas and report as proposed commands, with stable exit codes.
- Adapters: engine-specific mapping isolated from core. Phaser first.
- Visual QA: independent synthetic scene, browser evidence and regression checks.
- Batch: bounded CPU workers, deterministic outputs, resumable jobs only after correctness is established.

## Design choices
Use JSON manifests/reports initially. Keep config explicit and reproducible. Resolve paths within approved input/output roots; reject traversal. Treat outputs as derived artifacts, not source. Prefer a small Python package under src/ over unrelated monorepo services. Start with Windows/Linux compatibility; test other platforms before claiming support.

No implementation has been verified yet.
