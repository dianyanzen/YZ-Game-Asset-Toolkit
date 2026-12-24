# Open-source publication gate

Public visibility is not a license grant. The local release candidate contains an owner-approved MIT license for original reusable software; see NOTICE.md. New imports remain rights-pending until reviewed. Upstream publication is a separate gate.

Before importing/publishing implementation:
- Verify ownership and redistribution rights per module; check dependencies, generated materials and bundled fixtures.
- Exclude game-specific assets, narrative, branding, proprietary material, personal data, private fixtures and operational configuration.
- Keep the new repository history clean; do not transplant source history.
- Scan candidate files and reachable new history for secrets; review release artifacts, issues and CI logs. Keep findings private. Revoke exposed credentials if found.
- Verify a clean clone with synthetic data, documented commands, dependency versions and reproducible test outcomes.
- Obtain owner approval before adding MIT LICENSE and applicable third-party notices. Review mixed-license files separately.

Before claiming readiness for external maintainer programs:
- Confirm active license, maintenance records and actual usage.
- Document real releases, issues, contributors, downloads or external use where available. Do not create artificial stars/forks or fabricate metrics.
- Describe current limitations and distinguish this toolkit from its reference game.
- Verify current program terms at application time. Acceptance is not guaranteed.
