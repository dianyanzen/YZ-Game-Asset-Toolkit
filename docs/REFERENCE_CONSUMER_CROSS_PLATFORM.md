# Reference consumer and cross-platform production contract

Use the toolkit to produce reusable, cross-platform game assets without making a specific game a dependency. A consumer's current contracts take precedence over generic defaults. The initial reference consumer is YZ Farm Life; audited read-only at ece7b3077b41ea83677c105e3a12c7462bdafc13 on 24 December 2026. Source: its public ART_DIRECTION.md, ATOMIC_ASSET_AND_YANZEN_SCALE_STANDARD.md, WORLD_SCALE_AND_PROPORTION_STANDARD.md, ASSET_FIDELITY_STANDARD.md and PROJECT_PROGRESS.md. No code, characters, artwork, private data or maps imported.

## Transferable requirements

- Two explicit export modes: **Atomic** (one independent asset/entity/direction/frame, no atlas or shared owner textures) and **Atlas** (only for consumers permitting packing). Do not convert or split a generated grid to satisfy atomic authorship. A read-only atomic manifest validator is available; atomic authoring, export and engine integration remain unverified. See [Atomic PNG validation](ATOMIC_PNG_VALIDATION.md).
- Keep an asset contract with stable ID, owner, variant/action/direction/frame, source and runtime hashes, canvas dimensions, visible alpha bounds, logical display size, ground pivot, world offset, collision footprint, interaction hotspot, depth anchor, provenance and review status. Reusing bytes across different owners is a flag; separate files alone do not establish fidelity.
- Distinguish logical world units, visible body dimensions and source resolution. Preserve scale and pivot across action/direction, contact, clothing and held equipment; keep attachments independent.
- Produce a world blockout then validate roads, door access, bridges, water/irrigation, terrain seams, fence continuity, collision and obscuration. Use atomic sprites for overhang versus solid footprint; judge vegetation/animals/forms against actor scale. Treat stateful crops, weather, lighting, flow, seasonal variation and NPC activities as separate visual/gameplay needs.
- Art fidelity: compare original and candidate at display size, record differences and source hash. No automatic approval from dimensions/hash/load. Native 3D remains general toolkit capability; this reference consumer currently targets original 2D HD pixel art.
- Cross-platform web first: Phaser/Canvas and desktop keyboard/mouse/touch, narrow mobile touch D-pad/context controls when the consumer specifies, adaptive portrait/landscape, safe areas, resolution scaling, reduced visual clutter. Validate desktop plus representative 360x800, 393x852 and 430x932 CSS viewports; do not substitute screenshots for actual interactions.
- Platform-neutral metadata and original files; native Unity/Godot/Unreal import via reviewed adapters; Windows/Linux/macOS creator workflows and Android/iOS actual engine builds are separate test targets. Do not claim mobile compatibility from a desktop-emulated viewport. Test actual devices, offline/online modes as applicable, network/load time, CPU/GPU, memory, frame time, save/reload and accessibility. Preserve consumer gameplay and data.

## Priorities

1. Generic atomic manifest and rejection/positive tests with original fixtures; keep existing atlas users backward compatible.
2. Directional animation, scale/contact metrics and independent held-item sockets; actual visual/engine evidence.
3. Individual environment recipes and terrain, water/crop states, object footprint/depth and navigation QA.
4. Generic device input and viewport QA; real engine adapter and profiling. Integrate into YFL only after separate authorized review and its strict gates, not by altering the game today.

This document records needs, not a claim of implemented integration. YFL release remains blocked independently (Issue #10).
