# Agent execution contract

## Objective
Build a free, offline-first, CPU-first game-creation toolkit for creators with modest hardware and budgets, especially beginners without coding skills or private servers. Extract rights-cleared reusable technology from YZ-Farm-Life; the game stays a separate reference consumer. Read docs/VISION.md, docs/CREATOR_EXPERIENCE.md, docs/TECHNOLOGY_STRATEGY.md and docs/PROVIDER_STRATEGY.md before making architecture decisions.

## Boundaries
- Work in an isolated clone/worktree. Inspect YZ-Farm-Life read-only initially. Do not change its branches, production, Vercel, Supabase or live databases.
- Use authorized local Server 7 resources for CPU processing, Blender, Python, Rust, Docker and tests. Discover installed tools first; install only needed tools from official sources with pinned versions. No private host details, internal paths, credentials, user data or private fixtures in public commits.
- Never copy the game repository wholesale or import its history. Inventory and clear rights per module; preserve notices and use synthetic fixtures. Unknown rights block publication. Do not activate a license without owner approval.
- No mandatory paid APIs, cloud accounts, dedicated GPU or online AI. Core workflows must be testable offline. Docker and AI are optional. Support optional GPU, local AI, cloud APIs and custom/remote providers via modular capability-based adapters; do not hardcode a vendor or add artificial feature paywalls. Never expose API keys, send assets externally without opt-in, or silently incur fees. Do not call paid providers in tests without explicit authorization; use mocks. No fake test, feature or adoption claims.

## Low-token persistent workflow
1. Read this file, ROADMAP.md, docs/EXTRACTION_PLAN.md, docs/VISION.md and relevant manifests. Record source SHA and candidate paths.
2. Inventory available local tools, hardware and source modules using targeted search and compact reports, not giant file/log dumps. Prefer existing working code.
3. Start with manifest + frame validator + CLI + synthetic example. Add CPU Blender/atlas and procedural 2D fallback, then benchmark Rust only on real bottlenecks. Do not build a large GUI before a working core slice; design the no-code journey from the beginning and deliver a minimal visual workflow before the first usable creator release.
4. Parallelize independent tasks with bounded workers and isolated outputs. Leave resources for users, avoid duplicate jobs and oversubscription. Use a single integration owner.
5. Run targeted tests, then clean-clone, offline (network disabled), constrained-resource and integration tests. Record commands, exit codes, versions, test counts, memory and elapsed time. Unrun checks are NOT RUN.
6. Push small reviewable commits on task branches containing only sanitized, rights-cleared code or planning metadata. Open concise PRs; no force pushes, no gate bypass, no release without approval.
7. Maintain concise checkpoints in docs/STATUS.md: source SHA, work, actual test evidence, blockers and next step. Evaluate upstream technology updates in isolated branches using benchmarks and compatibility tests.

## Definition of done
A small public sample can be completed through a guided visual workflow by a beginner on a normal laptop, without coding, terminal or server access. It runs locally without paid services, network access, a dedicated GPU, the reference game or private infrastructure. It produces validated, inspectable outputs with actionable diagnostics and documented resource requirements, provenance and license review. External adoption must be real.

## International product standard (mandatory)
English is the source language for all application views, installer prompts, tutorial steps, error messages, exported instructions, examples, technical documentation, contribution guides and public release notes. Use natural, plain international English and the terminology in docs/UX_WRITING_STANDARD.md. Future localization must be separate, never mixed into the default UI. Preserve no-code, offline-first and low-resource access. Review contextual help, visible focus, responsive layout, recovery, action labels and status accuracy for every UI change. Run the English-copy guard and applicable browser tests; keep generated HTML and installer payload synchronized. Never claim a full accessibility audit or novice usability test without evidence.
