# Bring YZ Creator Studio into an existing game

## Two equally important workflows
Standalone creators open the visual Studio. Existing game developers can install only the tooling within their own project; no game-engine replacement, mandatory cloud or YZ-Farm-Life dependency. The toolkit is a development dependency, not a requirement for a shipped game.

## Current developer pilot
The private npm package (not published; local owner-approved MIT candidate; see LICENSE and NOTICE.md) has a dependency-free project initialization CLI. From a reviewed local clone, run npm pack --offline --ignore-scripts. In a separate authorized test game, install the resulting local tarball using npm install --offline --ignore-scripts --save-dev <tarball>. Then run the installed yz-toolkit binary with init <existing-project-folder> --dry-run, review the plan, and run without --dry-run to create a visible YZ-Creator-Studio folder. The CLI copies the portable HTML and adds project.json and START-HERE.txt. It does not modify existing source files, game settings or game dependencies; npm installation itself does modify the package manifest and lockfile. It refuses to overwrite an existing Studio folder. Partial initialization after an I/O error may require manual review. Project markers are hints, not verified engine integration.

The local npm package is an installer/Studio package, not the full toolkit source. To use the Agent Skills, Python validator or source documentation and QA, keep a separate reviewed full checkout.

For non-programmers, the current HTML can be opened directly in a compatible browser; a separate experimental no-terminal folder-selection wizard is now available at installer/index.html; see the visual installation section below. The original-toolkit license scope is in LICENSE and NOTICE.md; no npm registry availability or public release is claimed.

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

## Visual installation (experimental)
Download installer/index.html and open it in a compatible desktop browser. Choose Choose folder, inspect the engine hints and file list, then select Install Studio. The self-contained installer embeds the exact current Studio HTML; it has no network dependencies. It creates a separate YZ-Creator-Studio folder and refuses existing file/directory collisions. If the browser has no directory picker, use Download Studio only and copy the file manually. Engine hints are not a compatibility guarantee. The browser API has no exclusive directory-creation operation: do not run concurrently with other writers; a failed write may leave a partial folder and requires manual inspection. No automatic deletion or overwrite/update flow is implemented.

Evidence: 9/9 pure JavaScript checks passed using simulated File System Access handles in V8, including exact embedded Studio parity, existing file protection and denied permissions. Actual browser directory picker, filesystem writes through the browser, Windows and novice tests NOT RUN. No real project modified. Rebuild with npm run build:installer when Studio changes; Node test command npm run test:installer. Those exact Node commands have not been run in this step.

Generated installer drift check: exact regenerated output matched committed HTML in V8. Node command execution still pending.
