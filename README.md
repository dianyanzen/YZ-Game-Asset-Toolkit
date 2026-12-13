# YZ Game Asset Toolkit

**Make your dream game. Limited resources. Unlimited imagination.**

A project to make game creation accessible to people with limited budgets, modest hardware, little or no dedicated GPU capacity, and big creative ambitions. Our goal is a free, open-source, offline-first toolkit that automates repetitive work while leaving creative decisions with the maker.

**Status: bootstrap / pre-alpha.** This public repository is preparing for open-source publication. No functional release, active license or hardware compatibility claim is made yet.

## Our promise (design goals)
- Free core workflows: no subscription, paid API, account or cloud service required.
- Offline-first after acquiring tools and dependencies; provide offline installation bundles where redistribution permits.
- CPU-first: a dedicated GPU must not be required for the core workflow. Optional acceleration is welcome.
- Resource-aware: detect available hardware, bound memory and CPU use, cache work and resume interrupted jobs.
- Automation with human control: inspect, edit, approve and reproduce outputs.
- Open formats, portable projects and no vendor lock-in.
- Optional local AI; deterministic non-AI paths remain available.
- Continually evaluate useful emerging technologies without sacrificing stability or accessibility.

## First practical goal
Turn an original or rights-cleared model into validated, game-ready 2D sprites through an automated pipeline. Use [YZ Farm Life](https://github.com/dianyanzen/YZ-Farm-Life) as a reference consumer, not a dependency. Its proprietary creative content and private infrastructure are excluded.

Python and Blender provide initial automation; Rust is an optional native acceleration layer introduced where benchmarks justify it. Phaser is the first engine adapter; Godot and other engines are future candidates.

The long-term vision includes asset creation, animation, audio, world-building assistance, integration, testing and packaging. Build one complete working slice at a time.

## Documentation
- [Vision and principles](docs/VISION.md)
- [Technology and resource strategy](docs/TECHNOLOGY_STRATEGY.md)
- [Roadmap](ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Extraction plan](docs/EXTRACTION_PLAN.md)
- [Agent execution contract](AGENTS.md)
- [Publication gate](docs/PUBLICATION_GATE.md)

## Installation and licensing
No functional installation is available yet. The intended MIT license applies only after owner approval and rights review; no new license is currently granted. Respect third-party licenses. Free software does not eliminate hardware, electricity or optional distribution costs.
