# Toolkit workflow and evidence

Use a trusted, version-pinned full source checkout of YZ Game Asset Toolkit (the local npm installer package alone omits Python source and some QA documentation). The current project is a developer preview, not a certified engine integration. Do not assume it is installed or that a 3D renderer, GPU, or engine is available.

## Offline 2D pilot

From the toolkit root, use an existing Python runtime with the documented Pillow dependency. Set PYTHONPATH to src (PowerShell: $env:PYTHONPATH = 'src'; POSIX: export PYTHONPATH=src). Choose a new local output directory; never point the demo at a real project.

    python -m yz_asset_toolkit demo ./qa-sample --size 64 --frames 8
    python -m yz_asset_toolkit validate ./qa-sample
    python -m yz_asset_toolkit atlas ./qa-sample ./qa-atlas.png

Read JSON output, inspect the generated frame images and atlas, and record dimensions, frame count, validation status and visual fidelity. The procedural demo is a synthetic technical fixture, not production-ready art.

Alternatively open studio/index.html in a compatible browser. Use its sample, animation preview, asset export and map/playtest workflows. Exported Phaser, Godot and Unity files remain experimental until imported and tested in an actual engine.

For installation into an authorized game:

    node bin/yz-toolkit.mjs init <existing-project-folder> --dry-run

Review output before any real install. The project-integration skill covers installation and preservation of existing files.

## Atomic consumers

If an engine/consumer prohibits atlases, validate an original atomic manifest and its independent PNG files:

    python -m yz_asset_toolkit atomic-validate ./project

See docs/ATOMIC_PNG_VALIDATION.md in the checkout for the exact contract. This is read-only technical validation, not atomic export or evidence of visual approval. Do not run the atlas command for consumers that prohibit packing.

## 3D and professional quality

Use a reviewed original or rights-cleared model; select the project's actual engine import specification. Inspect the available Blender or engine tools before relying on them. Prepare a single representative mesh or animation, inspect silhouette/UVs/rig/materials, render or import, and check real dimensions, pivot, runtime readability, frame timing, collision and performance as relevant. The toolkit has a Blender probe and experimental adapters, but full 3D rendering/rigging and native engine integration are not established. Do not invent Blender success or claim GPU acceleration without measuring it.

For repeated asset work, retain a compact acceptance checklist with a preview, technical contract, evidence, unresolved findings and revision decision. Scale only after the sample meets the project's expectations.
