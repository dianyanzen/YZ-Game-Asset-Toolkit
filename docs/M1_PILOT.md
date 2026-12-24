# M1 offline sprite pilot (experimental)

Requires Python 3.11+ and the Pillow version pinned in requirements.txt (13.0.0). See OSS_ALPHA_CHECKPOINT.md and the local QA report for tested environments. Install dependencies before going offline; an offline wheel bundle and guided installer are not yet provided. No GPU, AI, server or Blender is needed for this synthetic workflow.

From repository root on Linux/macOS:
```sh
python -m pip install -r requirements.txt
export PYTHONPATH=src
python -m yz_asset_toolkit demo output/demo
python -m yz_asset_toolkit validate output/demo
python -m yz_asset_toolkit atlas output/demo output/demo/atlas.png
python -m unittest discover -s tests -v
```

On Windows PowerShell replace export with `$env:PYTHONPATH = "src"`. Use a fresh output directory for each demo. CLI output is JSON; invalid results exit 1. Atlas uses eight columns at most, row-major. Duplicate frames are reported as a unique-file count, not treated as errors because repeated poses can be intentional.

Limits: 64 frames, 512 px per side, 8 MiB/frame, 64 KiB manifest. Input frame names are fixed and relative to the project. This is a trusted local prototype, not a sandbox for adversarial inputs. No arbitrary imported model, rigging, UI, GPU, native Rust or provider support yet. Atlas metadata is printed, not persisted separately.

Evidence: Linux development container, Python 3.13.5 / Pillow 12.3.0. Ten unittest cases passed locally; a socket-construction guard exercised validation and atlas generation only. End-to-end CLI demo: eight 64x64 frames, 8 valid, five distinct file hashes (symmetric bouncing animation), 512x64 atlas. No network was needed during these commands. OS-level network isolation, clean-clone installation, hardware budget benchmarks, Windows and beginner usability tests NOT RUN. No release claim.
