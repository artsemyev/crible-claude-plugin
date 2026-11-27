# Workflow: animated card (statistics, feature or notification card)

Goal: an editable card scene whose motion looks deliberate and professional, built layer by layer, then verified on real frames.

## 1. Read, do not guess

1. `ae_context` for the project, active composition (size, frame rate, duration) and selection. Use the existing composition when the user is working in one; otherwise create one scene folder and one main composition at the project's common size and frame rate (ask only when there is nothing to infer).
2. If there is a reference (screenshot, video, URL) study it first: layout, type scale, colors, spacing, corner radius, and which elements move and when. For a video reference follow `references/video-reference.md`.
3. Write a one-paragraph plan for yourself: elements, hierarchy, timing (total length, entrance, hold, optional exit). Share it with the user only when a choice is really theirs.

## 2. Build in layers, in small writes

Use `crible_begin_task` before the first change. Build with several small `ae_run_jsx` calls (each with its own `requestId`), re-reading `ae_context` for the revision as needed:

1. Structure: scene folder, main composition, background, card container (shape layer with rounded rectangle), content layers (text, icon or chart shapes). Name every layer by role (for example `Card BG`, `Title`, `Value`, `Chart bar 1`).
2. Group related elements under one parent null or a precomp only where the guidance in `references/project-organization.md` applies.
3. Text: real text layers with the requested font; check fonts with `ae_inspect` action `fonts` before choosing one.
4. Motion, after the static layout is correct.

## 3. Motion principles

- Every element has its own timing; the card enters as a whole while contents follow with a short stagger (a few frames apart), so nothing appears all at once.
- Use easing on every key (ease out for entrances, ease in for exits). Avoid linear motion except for continuous rotation or counters.
- Keep overshoot small and consistent; no bouncing unless the brief asks for it.
- Number counters and bar or line growth should settle slightly after the card does, so the eye reads the card first and the data second.
- Hold the final state long enough to be read.
- Keep native objects and expressions editable; do not bake the animation.

## 4. Verify like a reviewer

Follow `references/motion-verification.md`: `planOnly`, then sampled frames before, at and after key moments, then a pass over the hold. Fix clipped text, misaligned edges, overlapping elements, jumps and wrong easing locally, then re-check the same timestamps. Report which times were checked and what was not.

## 5. Finish

Open the main composition in the viewer, call `crible_end_task`, and tell the user in two or three sentences what was built, where it is in the Project panel, and that Restore in the Crible panel returns the project to before this task.
