# Agent execution contract

## Objective
Extract reusable, rights-cleared asset tooling from YZ-Farm-Life into this independent toolkit. Prefer tested existing implementation over speculative rewrites. The game remains a separate reference consumer.

## Boundaries
- Work in an isolated clone/worktree of this repository. Inspect the game source read-only initially. Do not change its branches, production, Vercel, Supabase, or live databases.
- Server 7 may be used in an authorized local agent session for CPU processing, Blender, Python, Docker and tests. Discover installed tools before adding dependencies; use official sources, pin versions, and avoid unnecessary installation. No host details, internal paths, credentials, user data or private fixtures in public commits.
- Do not copy the source repo wholesale or import its Git history. Copy only individually inventoried modules after ownership and redistribution review. Preserve third-party notices. Unknown rights block publication. Use synthetic fixtures and independently authored examples.
- Do not activate any license without owner approval of the rights inventory. No inflated feature, adoption or readiness claims.

## Low-token, persistent workflow
1. Read this file, ROADMAP.md, docs/EXTRACTION_PLAN.md and relevant source manifests only. Record source SHA and candidate paths.
2. Inventory using targeted searches, manifests and small excerpts; avoid dumping giant asset trees, logs or binary data into context. Use local scripts to summarize evidence.
3. Prioritize a narrow vertical slice: manifest + frame validation + CLI + synthetic fixture; then headless Blender render and atlas. Do not spend time on a GUI initially.
4. Parallelize independent inventory, tests and documentation locally where resources permit. Use isolated output folders, cap workers based on available memory and CPU, and coordinate a single integration owner. Avoid duplicate agent work.
5. Run focused tests first, then clean-clone and integration checks. Record exit codes, versions, test counts and concise sanitized evidence. Treat unrun checks as NOT RUN.
6. Use small reviewable commits on task branches; push only sanitized, rights-cleared code or planning metadata. Open pull requests with a compact summary. Never force-push or bypass validation. Do not publish a release or integrate with the game without the corresponding gate.
7. At each checkpoint update a concise status record: source SHA, changes, test result, blockers, next action. Reuse that record instead of rereading full history.

## Definition of done
A small public sample runs without YZ-Farm-Life or private infrastructure, produces deterministic outputs, and has actionable diagnostics, tests, documentation, provenance and license review. Actual external adoption must be evidenced, never manufactured.
