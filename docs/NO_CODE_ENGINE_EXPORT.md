# No-code engine export and device advice

The Studio now includes an optional engine export panel. It downloads the atlas, generic metadata, and Phaser config / Godot SpriteFrames resource / Unity frame data in one ZIP. No engine configuration is changed. Users can apply conservative browser-based generation settings without altering existing frames. Browser CPU/RAM values may be missing or approximate; this is not GPU detection, a benchmark, or scheduler enforcement. The generated installer embeds the updated Studio exactly.

Pure adapter/profile checks were run separately. Inline script syntax and embedded HTML parity checked in V8. Actual browser DOM, downloads and engine imports NOT RUN for this new panel at this checkpoint. The source panel is retained for review; keep it in sync with inline HTML until a unified generator is introduced.
