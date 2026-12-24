# YZ Game Asset Toolkit

**Make your dream game. Limited resources. Unlimited imagination.**

A project for anyone who dreams of making games or animations, including people who have never written code and have only an ordinary laptop and an internet connection for setup. No private server, expensive hardware, or programming experience should be required for the supported creator workflows. Our goal is a free, open-source, offline-first toolkit that automates repetitive work while leaving creative decisions with the maker.

**Status: alpha candidate (0.0.8-dev).** Supported initial scope: offline browser Studio for original procedural 2D sprites, preview/playback, editable project JSON and PNG atlas export; Python CLI sprite/atomic PNG validation and reference motion calculations. The visual installer and game example are experimental. Native engine import, 3D production, physical-device and first-time-user acceptance are separate validation gates; no stable release or broad compatibility claim is made. This candidate includes an owner-approved MIT license for original code, subject to the documented provenance scope. See the [portable quickstart](docs/PORTABLE_QUICKSTART.txt) for the no-code workflow.

## Our promise (design goals)
- Free core workflows: no subscription, paid API, account or cloud service required.
- Offline-first after acquiring tools and dependencies; provide offline installation bundles where redistribution permits.
- CPU-first, not CPU-only: a dedicated GPU must not be required for the core workflow; local GPU, multi-GPU and remote workers are optional acceleration paths.
- Resource-aware: detect available hardware, bound memory and CPU use, cache work and resume interrupted jobs.
- No-code creator experience: guided setup, visual editing, recipes and contextual learning; no terminal, Git, programming language or engine expertise required for supported workflows.
- Automation with human control: inspect, edit, approve and reproduce outputs.
- Open formats, portable projects and no vendor lock-in.
- Provider freedom: optional local AI, user-supplied cloud AI APIs, custom providers and hybrid workflows. Deterministic non-AI paths remain available. External costs and data transfers are explicit and opt-in.
- One shared platform: no artificial toolkit feature paywalls based on hardware or budget; optional third-party services retain their own terms and fees.
- Continually evaluate useful emerging technologies without sacrificing stability or accessibility.

## First practical goal
Turn an original or rights-cleared model into validated, game-ready 2D sprites through an automated pipeline. Use [YZ Farm Life](https://github.com/dianyanzen/YZ-Farm-Life) as a reference consumer, not a dependency. Its proprietary creative content and private infrastructure are excluded.

Python and Blender provide initial automation; Rust is an optional native acceleration layer introduced where benchmarks justify it. Engine adapter metadata is experimental; actual native engine acceptance is tested separately.

The long-term vision includes asset creation, animation, audio, world-building assistance, integration, testing and packaging. Build one complete working slice at a time.

## Documentation
- [Creator Guide](docs/CREATOR_GUIDE.md)
- [International UX and writing standard](docs/UX_WRITING_STANDARD.md)
- [Vision and principles](docs/VISION.md)
- [No-code creator experience](docs/CREATOR_EXPERIENCE.md)
- [Technology and resource strategy](docs/TECHNOLOGY_STRATEGY.md)
- [Compute modes and provider freedom](docs/PROVIDER_STRATEGY.md)
- [Roadmap](ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Extraction plan](docs/EXTRACTION_PLAN.md)
- [Agent execution contract](AGENTS.md)
- [Publication gate](docs/PUBLICATION_GATE.md)
- [Manual local QA](docs/LOCAL_QA.md)
- [Professional production roadmap](docs/PROFESSIONAL_PRODUCTION_ROADMAP.md)
- [Atomic PNG validator](docs/ATOMIC_PNG_VALIDATION.md)
- [Agent skills](skills/README.md)

## Installation and licensing
Start with the [Creator Guide](docs/CREATOR_GUIDE.md). Open the standalone Studio or experimental project installer in a compatible desktop browser. See [experimental sprite pilot](docs/M1_PILOT.md) for developer commands and test limitations. See LICENSE and NOTICE.md for the approved original-code licensing scope. Separate external dependencies and assets retain their own terms. Respect third-party licenses. Free software does not eliminate hardware, electricity or optional distribution costs.
