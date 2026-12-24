# Atomic PNG validation

This local CLI is a generic technical validation slice, not a renderer, exporter or visual-approval gate. Run from the toolkit root with PYTHONPATH=src:

    python -m yz_asset_toolkit atomic-validate ./project

Provide project/atomic.json with exactly schema (integer 1), mode ("atomic") and assets (1–128 entries). Every entry contains these fields:

- id: globally unique identifier; owner, variant, action, direction (lowercase letters, digits, underscore or hyphen, 1–64 chars); frame (integer 0–99999). Owner/variant/action/direction/frame identifies a unique slot; one owner may have many frames.
- source and runtime: independent regular RGBA PNG paths relative to project root; allow forward slashes only, simple portable ASCII segments, no links, reparse points or hard links. Source and runtime may be the same exact path within a single entry. No path reuse across entries. source_sha256 and runtime_sha256 are lowercase hex digests of actual bytes. Identical PNG bytes across different owners are rejected.
- canvas: runtime PNG width/height; alpha_bounds: exact nonzero-alpha bounding rectangle [left,top,right,bottom] with exclusive right/bottom. The source can differ in size. PNG decode, dimensions, alpha and hashes are checked.
- display_size: positive logical width/height; pivot: ground pivot measured in runtime canvas pixels (edge coordinates allowed); offset and depth_anchor: project-relative logical x/y pair. collision: null or logical [x,y,width,height] with positive size; hotspot: null or logical x/y pair.
- provenance: nonempty local source description (do not include secrets); review_status: candidate, reviewed or rejected. These are declarations only and do not prove permission, artistic quality, reference fidelity or owner approval.

All fields are required; unsupported fields (including atlas, crop, shared texture or sheet metadata) are rejected. Maximum manifest 256 KiB, 8 MiB per PNG, 128 MiB aggregate bytes read; maximum side 4096 and 4 Mi pixels per PNG. Read-only validation assumes a stable trusted local project, not concurrent adversarial changes or an OS-security sandbox. A valid manifest cannot prove independently authored art from pixels; no splitting/clipping of generated grids is permitted by the consumer policy, and provenance plus human review remain necessary.

Output is JSON with ok, expected/valid asset counts, files, bytes_read and indexed errors; exit 0 for pass, 1 for failure. Existing sprite demo, validate and atlas commands are unchanged for atlas-mode consumers. No YFL source or assets imported.

Regression fixtures are independently generated synthetic rectangles/PNGs in a temporary directory; they are not production art.
