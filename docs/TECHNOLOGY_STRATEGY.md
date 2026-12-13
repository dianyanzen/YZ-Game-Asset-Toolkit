# Technology and resource strategy

All items below are design candidates until tested.

## Stack
- Python: initial CLI, job orchestration, procedural recipes, configuration, Blender subprocess and bpy scripts. Use standard library and mature packages where appropriate.
- Blender: headless asset modeling, rigging, animation and CPU Cycles rendering; validate actual platform support, graphics requirements, and rendering limits. Use low-cost procedural 2D paths for machines that cannot run Blender.
- Rust: native acceleration for measured bottlenecks in image transforms, atlas packing, hashes, collision analysis and parallel validation. Evaluate image/imageproc, Rayon, and optionally PyO3. Begin with a simple subprocess or package boundary; keep a Python fallback. Do not rewrite merely for language preference.
- Pillow / NumPy: Python image and numeric baseline; benchmark before replacing.
- SQLite: local queue and job state; JSON manifests and reports as portable interchange.
- TypeScript / Phaser: first local browser preview and engine adapter. Godot headless integration is a later candidate; keep the core engine-neutral.
- FFmpeg, procedural vector/2D tools, local audio and model tools: optional providers subject to licensing, resource and offline tests.
- Local AI: optional, small/quantized models where useful and licensed; document download sizes, memory, expected time and limitations. Never require LLM or image generation for the core path.
- Docker: optional QA convenience, not mandatory for creators. Native local operation comes first.

## Proposed profiles (test targets, not supported minimums)
| Profile | Target hardware | Behavior |
| --- | --- | --- |
| Lite | 4 GB RAM, 2 CPU cores | Small 2D/procedural jobs, one worker, low resolution, no AI or Blender requirement |
| Standard | 8 GB RAM, 4 CPU cores | Moderate 2D assets and limited CPU 3D tasks where Blender is supported |
| Advanced CPU | 16+ GB RAM, 8+ cores | Larger batches, adaptive parallelism and CPU rendering |
| Workstation | More CPU/RAM or optional GPU | Larger workloads and optional accelerated providers |

Detect hardware and OS, reserve resources for the user, avoid oversubscription, enforce configurable limits, preview at low resolution, cache by input/config hashes, checkpoint and resume, clean temporary files safely. Validate physical low-end devices or constrained environments; powerful development servers cannot prove low-end support.

## Offline acceptance
Install from documented dependencies or a verified portable bundle where permitted. Disable network access and run a small synthetic project from input to validated output and local preview. No hidden external APIs, telemetry or downloads. A dependency cache alone is not proof of a usable offline installation.

## Benchmark
Compare identical Python and Rust workloads with the same input, output correctness, versions and worker count. Record median elapsed time, peak RSS, disk use, and failure behavior; compare both single- and multi-thread paths. Adopt Rust only when benefit outweighs build and maintenance burden.

## Technology refresh
Review stable upstream versions and new candidates periodically; pin known-good versions, keep compatibility adapters, test upgrades in isolated branches, and document why an upgrade is accepted or deferred. Avoid auto-upgrading production or executing unreviewed repositories.

References:
- https://docs.blender.org/manual/en/latest/advanced/command_line/render.html
- https://github.com/rayon-rs/rayon
- https://pyo3.rs/
- https://docs.rs/imageproc/
- https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html

## Creator accessibility
Developer tooling (Python, Rust, Git, Docker, build toolchains and the development server) must not be mandatory for supported end-user workflows. Evaluate portable installers, local browser UI and lightweight desktop packaging against disk, memory, compatibility and accessibility targets. Provide optional dependency acquisition with progress, resumable downloads and clear license terms. Verify on an ordinary laptop and with a first-time creator, not only on a development server.

## Scaling beyond the baseline
Preserve CPU-only workflows while evaluating GPU backends (CUDA/OptiX, HIP, Metal, oneAPI or other applicable runtimes), compatible local AI runtimes, and optional remote execution. Actual support is backend-, model-, OS- and hardware-dependent. Discover capabilities at runtime rather than assuming compatibility. Users may select performance, quality, budget and privacy profiles independently. Use a common provider interface and a local validation stage; see PROVIDER_STRATEGY.md. Benchmark acceleration against output quality, time, peak RAM/VRAM and cost. Do not require GPU drivers, large model downloads or cloud SDKs for the baseline install.
