# Motion verification

Before motion verification call `ae_capture_animation` with `planOnly=true`. Read `complexity`, `keyTimes`, `expressionProperties`, `truncated` and `suggestedRanges`; expressions may animate without keys. Use quick sampling for simple motion, and review successive suggested ranges for detailed motion or long scenes.

Around fast transitions inspect explicit timestamps before, at and after keys and between keys; refine clipping, overlap, jumps and uncertain motion locally. After repairs revisit identical timestamps plus neighbouring frames. Never treat one overview as full coverage.

Use `ae_capture_animation` for rendered AE motion review over explicit `times` or `startTime`/`endTime` ranges (up to 12 frames per call). Walk successive relevant intervals when needed; do not stop at an arbitrary total frame count. Combine sampled renders with `ae_inspect` action `motion_audit`. Reuse the same times before and after changes, refine uncertain intervals, and report actual coverage rather than claiming full playback from a few poses.
