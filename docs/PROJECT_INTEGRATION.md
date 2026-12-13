# Bring YZ Creator Studio into an existing game

## Two equally important workflows
Standalone creators open the visual Studio. Existing game developers can install only the tooling within their own project; no game-engine replacement, mandatory cloud or YZ-Farm-Life dependency. The toolkit is a development dependency, not a requirement for a shipped game.

## Current developer pilot
The private npm package (not published; license approval pending) has a dependency-free project initialization CLI. From a reviewed local clone, run npm pack --offline --ignore-scripts. In a separate authorized test game, install the resulting local tarball using npm install --offline --ignore-scripts --save-dev <tarball>. Then run the installed yz-toolkit binary with init <existing-project-folder> --dry-run, review the plan, and run without --dry-run to create a visible YZ-Creator-Studio folder. The CLI copies the portable HTML and adds project.json and START-HERE.txt. It does not modify existing source files, game settings or game dependencies; npm installation itself does modify the package manifest and lockfile. It refuses to overwrite an existing Studio folder. Partial initialization after an I/O error may require manual review. Project markers are hints, not verified engine integration.

For non-programmers, the current HTML can be opened directly in a compatible browser; a no-terminal folder-selection and installation wizard is planned, not yet implemented. No license grant or npm registry availability is claimed.

## Planned integration profiles
- Phaser / web games: npm dev dependency, validated atlas and engine-specific export.
- Godot: optional editor add-on and resource export.
- Unity: optional editor package and importer.
- Other engines: generic PNG/JSON export and documented adapter interfaces.
- Python pipelines: installable package and API after packaging/dependency review.
- Rust: native optional acceleration and library interfaces after benchmark.
- AI coding agents: project-local instructions and CLI; no hidden credentials, auto-execution or agent requirement.

## Project safety
Explicit project folder and preview before modifying files. Opt-in integration only. Never overwrite user files silently, modify production, add runtime telemetry, install unreviewed packages, or activate a paid provider. Future visual installer must support version pinning, project-local configuration, clear update/uninstall plans, and backups for approved changes. Keep generated assets portable and exclude API keys from exports. Engine-specific integrations require independent tests. Treat project configuration and assets as untrusted.

## Evidence
Node 22.16.0 / npm 10.9.2, Linux development environment: one integration test with multiple assertions passed (dry-run, copy parity, marker hint, existing manifest unchanged by initializer, existing Studio retained, missing directory and unsupported force rejected). npm pack and local tarball installation with offline flags and ignore-scripts passed in a disposable project; installed CLI worked. The local test used the previously verified Easy Start HTML revision 22f32b5a; the newer provider-panel HTML, actual browser behavior, package exports, clean full-repo install, Windows, OS-level network isolation and engine-specific integration were not tested in this step. No registry publishing or changes to a real user game.
