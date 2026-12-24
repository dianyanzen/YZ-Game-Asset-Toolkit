# Universal AI Gateway — policy pilot

Status: implemented pure planning function and research catalog; no live AI adapters or network calls. The catalog contains 21 entries, including the existing local Sprite Lab path and unimplemented candidates. Modalities are research targets, not verified provider features. Pricing, quotas, age, geographic availability, model licensing and API compatibility must be checked at adapter implementation and runtime. No provider is automatically enabled.

## Policy
- Default caller should use offline mode and explicit provider selection. Cloud requires per-provider network permission; unknown data classification is treated as private and needs explicit permission to transfer.
- Zero-cost cloud requires an account-verified, operation-specific, unexpired USD quote of zero with provider-enforced free-only spending protection. Unknown or merely estimated costs fail closed. Many free tiers may not expose such guarantees, and thus will remain unavailable under this strict policy.
- Paid mode requires an enforced maximum quote within a per-job budget and provider-specific approval. This is NOT a cumulative budget ledger or an implemented spending guarantee. No actual dispatch exists.
- Local requires adapter, hardware, offline runtime and license readiness. Prefer local when several eligible paths exist. Never silently retry, change providers or transmit data.
- Runtime facts must come from trusted adapters; do not load them from untrusted user project files. A real dispatcher must independently recheck policy, account state, permissions, concurrency and price immediately before execution. Secrets are not stored by this module.

## Tests
27/27 pure JS tests passed in the current V8 execution environment using synthetic runtime facts; see tests/provider_policy.test.mjs (re-run via Node 18+). This is a policy test, not evidence of live API access, actual quota or security certification. No live API calls or spend. Node execution, browser integration and cumulative accounting not yet tested in this step.

## Next slices
1. Read-only provider catalog UI with plain-language explanations; no secret inputs until a reviewed local credential store exists.
2. Local adapter contract and end-to-end offline recipe dispatch, then simulated cloud adapter lifecycle including cancellation, output validation and redaction.
3. Implement official API adapter only after reviewing terms, account and actual rate/spend restrictions. No bypassing quotas, credential sharing or unapproved paid calls.
4. Integrate safe setup wizard and tests on real laptops; keep first usable free Sprite Lab release independent of optional AI.
