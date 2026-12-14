# Unity export foundation

unityRegions(metadata) produces named frame rectangles in Unity-style bottom-left coordinates. This is an interchange helper, not a native Unity package or verified importer. The editor integration must validate actual texture size, handle Sprite Editor package/version differences, and avoid rewriting user assets without permission. Pure region tests pass; Unity editor and native package compilation NOT RUN.
