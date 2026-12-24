# Hardware-aware setup pilot

The profile helper maps reported CPU and memory to bounded preview settings and worker suggestions. Unknown values are conservative. Native Node inspection uses os.availableParallelism and RAM counters; GPU is not assumed. Browser or OS figures can be approximate and are not a hardware benchmark. No scheduler enforcement or automatic GPU selection is implemented.

The dependency planner separates built-in core, existing reviewed compatible installations and optional download candidates. No automatic downloads or executable launch. Future managed installer must verify actual OS/architecture, official signed artifact/hash, license and free disk, present download size and obtain explicit approval. Rust is developer-only unless a prebuilt acceleration module is shipped. Do not require Blender or Ollama for the 2D path.

11/11 pure V8 checks passed. Native Node inspection, hardware measurements, Windows and GPU runtime tests pending. 
