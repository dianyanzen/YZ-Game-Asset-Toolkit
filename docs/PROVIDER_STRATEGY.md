# Provider freedom and scalable production

Design proposal, not a list of implemented integrations.

## Principle
One open toolkit, multiple resource paths. Accessibility is the floor; scalability is the ceiling. Users can begin with an ordinary laptop and later use powerful GPU hardware, local AI, external APIs or remote compute without abandoning their project. No mandatory paid service, vendor lock-in or artificial toolkit feature tiers. Third-party services may charge fees or impose restrictions.

## Execution modes
- Essential: offline CPU and procedural recipes.
- Local GPU: accelerated rendering, compute and compatible AI models.
- Local AI: optional inference on user hardware with documented model licenses and resource limits.
- Cloud AI (BYOK): user-selected external services for supported modalities (text/code, image, 3D, animation, audio, video).
- Hybrid: local and remote stages selected per task; local validation after generation.
- Workstation/remote: optional multi-GPU, distributed workers or user-controlled remote infrastructure where supported.
- Custom: third-party adapter interface and configurable endpoints, subject to security and compatibility review.

Modes are composable, not paid product tiers. Universal support for arbitrary APIs is not promised: each integration needs an adapter or a compatible protocol.

## Provider contract
Versioned capabilities: supported modalities, operation, input/output schema, hardware/runtime constraints, network requirement, license/terms metadata, pricing availability and cancellation support. Standard job lifecycle, errors, progress, artifact metadata and provenance. Keep provider-specific settings separate from portable project data. Preserve prompts/seeds/model versions where permissible, but never claim external generation is deterministic.

## Security, privacy and cost
- Offline/local default; explicit opt-in for network providers and external asset transfers. Disclose provider destinations and known retention terms.
- Store user-supplied secrets in OS credential storage or another reviewed local secret store, never in project exports, logs or source.
- Per-job estimates when available, user-configurable limits, spending approval, bounded retries and actual usage reconciliation where exposed by providers. Estimates are not guarantees; some providers do not enforce hard spend caps.
- Never silently switch to paid services, upload private content, or retry non-idempotent paid jobs without safeguards. Fail clearly and preserve local progress.
- Treat external results and plugins as untrusted; validate formats, size, paths, provenance and licensing before integration.
- Core tests use synthetic inputs and mocked providers; real paid API tests require explicit authorization and budgets.

## Acceptance
Verify offline baseline, GPU detection/fallback, mock provider interoperability, explicit network authorization, cancellation, secret redaction, cost-limit behavior and portable project reopening with a different provider. Benchmark real supported accelerators and record limitations. Introduce adapters incrementally after the first working core slice; do not delay the free path.
