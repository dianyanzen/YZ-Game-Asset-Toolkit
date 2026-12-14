# Godot 4 SpriteFrames export pilot

godotResource(metadata, 'res://assets/atlas.png') returns text for a SpriteFrames .tres file using AtlasTexture regions. Save it in your own Godot project alongside the referenced atlas, assign it to an AnimatedSprite2D, then play the animation named metadata.id. Choose a safe path containing only letters, digits, underscore and hyphen per segment. No project.godot changes. Actual Godot resource import and playback NOT RUN; generated structure verified by pure tests only.

Reference: https://docs.godotengine.org/en/stable/classes/class_spriteframes.html
