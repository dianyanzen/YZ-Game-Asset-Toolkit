# Rust geometry experiment

Dependency-free atlas region kernel with Rust unit tests. No image acceleration, FFI, executable packaging or measured performance gain claimed. Rust compiler unavailable in current environment; cargo test and benchmark NOT RUN. Compare outputs and performance with the JS/Python baseline, including interop overhead, before adopting. This tiny geometry operation may be too cheap for native acceleration; use it only to establish parity and packaging, then benchmark real bottlenecks. Keep the original path mandatory and Rust optional.
