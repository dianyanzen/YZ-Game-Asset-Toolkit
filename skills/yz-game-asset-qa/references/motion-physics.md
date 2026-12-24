# Motion, anatomy and physical coherence

Translate engine units to documented meters and seconds (or pixels per meter for 2D) before using SI formulas. Establish intended physical rules and stylization. Inspect actual motion at target frame rate and camera. A reference calculation is not animation generation or an engine simulation.

- Anatomy: use rights-cleared pose/model references and the character's rig; compare silhouettes, limb lengths, joint centers and range of motion, weight transfer, balance, contact and articulation. Preserve distinctive proportions. Do not invent precise biomechanical measurements from an uncalibrated image.
- Locomotion: average speed = step length (m) × cadence (steps/min) / 60. Match clip root speed and gameplay movement; inspect planted feet in world space, not bone-local coordinates. Separate airborne phases and report drift relative to a project-set tolerance.
- Ideal jump (constant gravity, no drag, same-height landing): launch speed = sqrt(2 × gravity × apex height); apex time = speed / gravity; flight time = 2 × apex time. Account for actual engine gravity, collision and animation blending. A platformer may intentionally use different rise/fall gravity.
- Wind: steady drag magnitude = 0.5 × air density × drag coefficient × projected area × relative air speed squared. Rough scale check, not a cloth solver. Motion should track wind direction with believable delay, stiffness/damping and attachment constraints. Test hair, cloth, and foliage in motion.
- Perspective and lighting: lock camera/lens/projection, orientation, shadow direction, scale and material response. Check depth, occlusion, tile seams and contact shadows at playable scale. Use reference renders and measured frame timing, not prompt adjectives.

## Run reference calculations

From a reviewed toolkit checkout with PYTHONPATH=src:

    python -m yz_asset_toolkit.motion jump 1.25
    python -m yz_asset_toolkit.motion gait 0.7 120
    python -m yz_asset_toolkit.motion wind 6 0.1 1
    python -m yz_asset_toolkit.motion contact "[[0,0,0,0],[0.25,0.04,0,0],[0.5,0,0,0]]"

Use actual calibrated samples for real QA. Compare observed results to agreed tolerances and record deviations, deliberate exaggeration and limits. Never label synthetic samples as observed character motion.
