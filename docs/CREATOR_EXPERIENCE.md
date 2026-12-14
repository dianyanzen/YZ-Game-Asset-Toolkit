# No-code creator experience

## Audience and promise
A person with a modest laptop, internet access for initial setup, no programming knowledge, no private server and no paid AI or software subscription should be able to create progressively. This is a design goal, not a current capability. Offline core workflows after installation are mandatory; internet-assisted setup and optional updates are allowed.

## Target first journey (partially implemented)
1. Open a guided installer or portable application; check hardware and explain limits in plain language.
2. Create a project from a small template, choose art style, resolution and target device.
3. Choose or customize a rights-cleared procedural asset recipe; import original artwork if desired.
4. Set visual parameters and animation presets (idle, walk, etc.); preview low-resolution output.
5. Generate, pause, resume, inspect and edit; show useful progress and actionable diagnostics.
6. Export validated PNG frames, atlas and manifest; preview in a small local scene.
7. Save the project locally and reopen without internet or losing work.

## Resource and provider choice
Begin with an offline CPU workflow. Offer a separate advanced settings view for GPU acceleration, local models, user-supplied API keys, remote compute and hybrid workflows. Let users choose providers per task, quality targets, maximum spending and privacy. Show estimated costs where supported and explain uncertainty before sending data or starting a paid job. Preserve editable project formats when switching providers. Never silently activate a paid or network-dependent fallback.

## Progressive expansion
- Visual animation timeline, presets, character customization, sprite and standalone animation export.
- Scene/map editor, drag-and-drop objects, collisions, camera and simple interactions.
- Declarative event-condition-action blocks for game mechanics, dialogue, quests and variables; validate inputs and offer examples.
- Template-based playable prototypes, local test mode, accessible debugging feedback and supported export targets.
- Optional advanced editors, code and engine adapters; optional local AI or explicitly opted-in online providers. No AI needed for baseline recipes.

## Design requirements
- Contextual help at the point of need, plain language, examples and sensible defaults. Avoid overwhelming beginners with every feature at once.
- Undo/redo, autosave, recoverable jobs, preview before expensive work, transparent output ownership and editable projects.
- No mandatory account, terminal, programming, Git, Docker, paid API, private server or dedicated GPU for supported workflows.
- Keep the UI responsive while local workers process tasks, disclose time/disk/memory tradeoffs and allow cancellation.
- Prefer portable data formats and user-controlled export. Do not lock a creator's work into an online service.
- Accessibility: keyboard navigation, readable text, labeled controls and clear errors; English-first copy; plan separate localization. Follow [the international UX standard](UX_WRITING_STANDARD.md).
- Do not equate no-code with unlimited automatic game creation. Clearly communicate supported genres, templates, complexity, hardware and engine limitations.

## Acceptance tests
A first-time creator without programming experience uses an ordinary laptop and a documented installation path, disconnects the network, completes the supported visual journey without developer intervention, exports a result, and reopens the project. Record hardware, versions, completion/failures, resource use, user feedback, and any assistance needed. Test actual low-resource devices where possible; constrained server tests alone do not establish usability.

Do not claim that a test, feature or user study exists until real evidence is recorded.
