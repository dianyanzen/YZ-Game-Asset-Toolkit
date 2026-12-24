---
name: yz-project-integration
description: Install or use YZ Creator Studio in an existing game project with explicit user approval and safe local asset export.
---

# Workflow

1. Read project AGENTS.md and toolkit docs/PROJECT_INTEGRATION.md. Identify engine and asset paths; do not infer engine compatibility from markers alone.
2. Use a reviewed, version-pinned full toolkit checkout for its documentation and Python QA. The local npm installer package alone is not the full checkout. Preview with yz-toolkit init <project-folder> --dry-run (quote paths containing spaces). Install only if authorized. Preserve existing files and game settings.
3. Use original or rights-cleared input assets. Read the consumer contract and select atomic or atlas mode before exporting. For atomic consumers, retain independently authored PNGs and validate their manifest with python -m yz_asset_toolkit atomic-validate from the full toolkit checkout with PYTHONPATH=src; never pack or cut a sheet to satisfy atomic authorship. The atomic CLI validates only. For atlas consumers that explicitly allow packing, export portable atlas and metadata and validate frame dimensions, count, order, alpha and atlas size. Experimental engine adapters require an actual engine test before claiming compatibility.
4. Do not use paid/network providers, install dependencies, or transmit assets without explicit consent. Keep secrets out of projects, logs and commits.
5. Run focused tests, verify visual output in-game, report actual evidence and limitations. Never claim an unrun check passed.
6. Keep changes reviewable and separate from production deployments. Stop on conflicts; preserve user changes.

No terminal is required for the supported visual Studio workflow. This skill is an optional developer-agent instruction file; not an installed external plugin.
