# Professional game production and anti-slop roadmap

Purpose: make AI-assisted game production accessible to creators on ordinary hardware while directing agents like skilled designers, animators and technical artists. Evaluate assets in the actual game. Preserve a coherent art direction, physics and intentional stylization. Do not create 24 heavy skills or claim capabilities that have not passed real tests. Route by task and disclose references progressively.

| Competency | Deliverable / acceptance evidence | Initial state |
| --- | --- | --- |
| Art direction | Approved style brief, representative reference slice, runtime comparison | Skill guidance |
| Concept and visual development | Intentional shape/color/value decisions and reviewed alternatives | Planned |
| Character/costume | Identity, silhouette, proportion, materials and continuity | Skill guidance |
| Environment/props | Modular kit, world scale, collision and representative scene | Prototype |
| Level design | Navigation, spatial readability and playable sample | Prototype |
| UX/UI accessibility | Focus, contrast, controls, responsive and real-user test | Prototype |
| Pixel art/sprites | Frame editing, transparent outputs, atlas integrity | Prototype tested |
| 3D model/topology | Mesh scale, normals, geometry, runtime review | Planned |
| UV/texture baking | UV coverage, seams, bakes and material slots | Planned |
| Material/shader/PBR | Lighting consistency and measured shader cost | Planned |
| Rig/skin/facial | Joint hierarchy, bind pose, deformation and engine import | Planned |
| Animation | Clips, state transitions, ease, arcs, timing, runtime playback | Prototype; engine pending |
| Anatomy/biomechanics | Calibrated references, contact, posture, joint range and gait | Reference only |
| Mechanics | SI conversion, gravity, kinematics and collision evidence | Reference calculations |
| Wind/cloth/vegetation | Force scale, time response, constrained motion, actual simulation | Reference calculations only |
| Fluid/weather | Water/weather behavior and runtime cost | Planned |
| Optics/perspective | Camera calibration, lighting and silhouette in context | Skill guidance |
| Geometry/math | Coordinates, interpolation, pivots, scale and verified transforms | Prototype |
| Atlas/tiles/metadata | Unique IDs, dimensions, anchors and validated imports | Prototype |
| VFX | Timing, purpose, particle budget, motion and visual QA | Planned |
| Audio/ambience | Licensed or authorized audio, spatial cue and level validation | Planned |
| Engine integration | Phaser/Godot/Unity/Unreal as appropriate; verified real import/play | Export prototype only |
| Performance | Representative device, frame time, memory and rendering budgets | Planned |
| Provenance/release QA | License, reproducibility, regression, CI and real-user evidence | In progress |

## Gates
1. Lock one sample brief, asset contract and expected player experience.
2. Produce a representative slice with measurable specs and inspect its actual visual output at gameplay scale.
3. Validate data, animation, physics and engine-specific import; report NOT RUN if unavailable.
4. Profile on a modest target device; quantify cost and avoid unrelated features.
5. Review provenance, license notices, privacy, deterministic reproduction and packaging.
6. Scale only after the sample is accepted. Publish alpha only with verified release evidence and owner approval.

## Skills
Use the shared Agent Skills format for Claude and OpenAI (ChatGPT/Codex/Astra). Keep one canonical skill per coherent workflow. Initial skills: yz-project-integration and yz-game-asset-qa. Math/physics helper code is engine-neutral and runs locally; future adapters are optional. Do not confuse skill structure validation with actual agent behavioral eval or native engine compatibility.

Primary references: https://dev.epicgames.com/documentation/unreal-engine/working-with-content-in-unreal-engine ; https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/advanced_import_settings.html ; https://docs.blender.org/manual/en/5.0/physics/forces/force_fields/introduction.html ; https://developers.openai.com/plugins/build/skills ; https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview .

## Reference consumer and platforms
See [cross-platform production contract](REFERENCE_CONSUMER_CROSS_PLATFORM.md). Prioritize atomic asset contracts for consumers who prohibit atlases, and test actual desktop/mobile interaction separately.
