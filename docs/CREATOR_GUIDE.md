# Create your first game

You do not need to know how to code. YZ Creator Studio is an experimental offline tool for creating game assets, animations and a small playable game. Start with the built-in example, then make it your own.

## Open Studio

If you already have the portable ZIP, extract it into a new folder and follow its START-HERE.txt (the [offline quickstart](PORTABLE_QUICKSTART.txt)). The portable browser workflow requires no programming tools.

1. Download [Studio](../studio/index.html) from the development branch and save it to your computer.
2. Open the HTML file in a compatible desktop browser.
3. On Home, choose **Create a sample**, **Play animation**, then **Download files**.

The ZIP contains a sprite sheet (all frames on one image), frame information and an editable animation file. Keep the animation JSON if you want to continue editing.

## Make a game

1. Open **Project & assets**. Choose **Try the farm example**, or add an asset with a type, color and size.
2. Choose **Open world editor**. Try an example map or create an empty one. Select an object and click a tile to place it. Set the player start on an empty tile.
3. Check the map report. If items cannot be reached, erase blocking trees or move objects.
4. Choose **Play test**. Use the movement buttons or focus the preview and use the arrow keys.
5. Choose **Download playable game**. Open the downloaded HTML in a compatible browser.

Save your recipe project in Project & assets before closing the browser. The current template is a small collect-and-explore game, not a general-purpose engine.

## Edit an animation

Open Animation to create or import frames. Choose a frame, then open Pixel editor. Draw or erase pixels; use onion skin to see the previous frame. Choose **Apply changes** to update the animation, or **Discard draft** to leave it alone. Save your animation separately from your recipe project. Pixel editing supports frames up to 128 × 128 pixels.

## Use an existing game

Open the [project installer](../installer/index.html) in a compatible browser. Choose a folder, review the changes, then select **Install Studio**. The installer adds a separate folder and leaves existing files alone under normal, non-concurrent use. If folder selection is unavailable, choose **Download Studio only** and move the HTML into your project yourself.

Use Export for experimental Phaser, Godot and Unity files. Engine import is still manual and compatibility has not been verified.

## If something goes wrong

- If an action is unavailable, complete the earlier step first; for example, create frames before editing or exporting.
- If a file does not open, check whether it is a recipe project or an animation file and use the corresponding Open action.
- If the browser restricts local files, try a compatible desktop browser. Do not disable security protections.
- Save your work as files. Optional browser recovery is not a substitute for backups.

## Preview status

This is an unpublished developer preview. The game sample and several isolated modules have passed offline tests; complete current Studio browser testing, ordinary-laptop usability, engine integration and publication are still open. The isolated candidate has owner-approved MIT terms for rights-cleared original toolkit code; see LICENSE and NOTICE.md. No account, paid AI or dedicated GPU is needed for the built-in browser workflows. Optional AI and compute integrations are research candidates, not active services.
