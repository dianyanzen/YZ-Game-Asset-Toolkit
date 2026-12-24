# Beginner experience: no terminal required

The first usable creator workflow must be click-driven. Developer tooling is internal, not a user prerequisite. The single-file Sprite Lab is the first experimental implementation.

## Start
Download studio/index.html and open it in a compatible desktop browser. On Home, choose Create a sample, Play animation, then Download files. No account, CMD, Python, Rust, Git, server, environment configuration or paid AI needed for this browser prototype. If local HTML execution is restricted, try a supported desktop browser without disabling security. Native installation, signed installers, updates and dependency setup for future Blender/GPU providers are planned, not implemented.

## Included in the ZIP
atlas.png, metadata.json, animation.yz.json (editable project), START-HERE.txt. Extract using your operating system's built-in ZIP support. Save the ZIP somewhere safe. The metadata format is generic; engine compatibility is not yet verified.

## Editing and recovery
Undo and redo cover frame edits and replacement; history is bounded (four snapshots, approximate history canvas pixel budget 64 MiB). Optional browser recovery stores a small project copy (2 MiB serialized limit); availability and persistence depend on browser storage. Manual project files remain the reliable portable path. Recovery is explicit, never silently replaces the current project. Clearing recovery removes the copy and disables future automatic backup until opted in again.

## Developer evidence
Python regression 10/10 pass; original offline browser smoke pass; beginner smoke pass in Chromium via set_content, including three-click sample/export flow, ZIP CRC and contents validated by Python zipfile, undo/redo, simulated storage backup/reopen/clear, mobile width and zero observed external requests or page errors. Actual browser storage persistence, direct file-open and navigation were not tested: navigation was blocked by container policy. No novice usability study, Windows test, OS-level isolation or physical low-end benchmark yet. Do not equate the prototype with a full game creation application.

## Next
Test actual laptop file-open and recovery; verify the English-first workspaces, keyboard accessibility, engine export and useful asset recipes. Design a portable signed desktop installer with a setup wizard and optional managed dependencies only after verifying redistribution, update security and platform support. No terminal or environment-variable instructions for the supported end-user path.
