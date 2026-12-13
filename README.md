# YZ Game Asset Toolkit

Local-first game asset production, animation processing, validation and visual QA for independent game developers.

**Status: bootstrap / pre-alpha.** This public repository is being prepared for open-source publication. No reusable implementation or license grant is claimed yet.

## Goal

Make repeatable, CPU-friendly asset pipelines accessible to small teams: process original 3D models into 2D sprites, validate animation and metadata, and test assets in a real browser game runtime. Blender and Python form the initial pipeline; Phaser is the first optional engine adapter.

[YZ Farm Life](https://github.com/dianyanzen/YZ-Farm-Life) is the intended reference consumer, not a dependency of the toolkit. Game-specific art, characters, narrative, maps and services are outside scope.

## Planned first release

- Headless Blender sprite rendering and deterministic naming.
- Frame and animation completeness checks; PNG atlas generation.
- Asset manifests and structured validation reports.
- Small synthetic examples and reproducible CLI tests.
- Optional GLB, spatial and Phaser runtime checks in subsequent slices.

See [roadmap](ROADMAP.md), [architecture](docs/ARCHITECTURE.md), [extraction plan](docs/EXTRACTION_PLAN.md), [agent instructions](AGENTS.md), [contributing](CONTRIBUTING.md), and [security](SECURITY.md).

## Installation

Not available yet. The first release must work from a clean clone using documented prerequisites and synthetic assets. Do not interpret planned features as implemented.

## Licensing

The intended license for reviewed, original reusable software is MIT. No new license is granted until the owner approves the rights inventory and activates the license. Third-party material remains subject to its own terms. See [publication gate](docs/PUBLICATION_GATE.md).
