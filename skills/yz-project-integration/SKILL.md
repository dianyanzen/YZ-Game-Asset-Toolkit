---
name: yz-project-integration
description: Install or use YZ Creator Studio in an existing game project with explicit user approval and safe local asset export.
---

# Workflow

1. Read project AGENTS.md and toolkit docs/PROJECT_INTEGRATION.md. Identify engine and asset paths; do not infer engine compatibility from markers alone.
2. Use reviewed, version-pinned toolkit source. Preview with yz-toolkit init <project-folder> --dry-run. Install only if authorized. Preserve existing files and game settings.
3. Use original or rights-cleared input assets. Export portable atlas and metadata; validate frame dimensions, count, order, alpha and atlas size. For Phaser or Godot, use the experimental adapter and run the actual engine before claiming compatibility.
4. Do not use paid/network providers, install dependencies, or transmit assets without explicit consent. Keep secrets out of projects, logs and commits.
5. Run focused tests, verify visual output in-game, report actual evidence and limitations. Never claim an unrun check passed.
6. Keep changes reviewable and separate from production deployments. Stop on conflicts; preserve user changes.

No terminal is required for the supported visual Studio workflow. This skill is an optional developer-agent instruction file; not an installed external plugin.
