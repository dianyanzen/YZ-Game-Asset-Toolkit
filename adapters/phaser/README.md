# Phaser adapter pilot

Use phaserConfig(metadata, atlasUrl) from adapters/sprite.mjs. In preload, call scene.load.spritesheet(config.textureKey, config.atlasUrl, config.frameConfig). In create, call scene.anims.create(config.animation) and play config.animationKey on a sprite. Use unique keys per asset. The helper excludes unused padded cells. Validate the actual atlas dimensions and contents before loading. Based on Phaser documented spritesheet and animation APIs: https://docs.phaser.io/api-documentation/3.88.2/class/loader-loaderplugin and https://docs.phaser.io/phaser/concepts/animations .

Pure configuration tests pass; Phaser runtime, browser loader and game integration NOT RUN.
