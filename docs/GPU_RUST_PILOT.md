# GPU and Rust workstream

GPU policy: 7/7 synthetic V8 checks pass (approval, backend matching, verified devices, bounded multi-GPU selection, CPU fallback). Blender probe source added, but no Blender execution, GPU driver, rendering or runtime verification. Discovery is not sufficient to mark a device verified: run an actual bounded render before enabling it. GPU must stay opt-in; never install drivers automatically.

Rust: dependency-free atlas geometry candidate and unit test source added. Compiler unavailable; tests and benchmark NOT RUN. No performance benefit claimed. 
Unity: unpublished UPM candidate with runtime sprite slicer; source only, no compile/import test. Phaser/Godot helper outputs were tested separately, but no engine execution. 
