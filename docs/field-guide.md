# The field guide

Use [the ten phases](production.md) for production order and [the guide selector](routing.md) for style and scene. These seven chapters are craft notes. The first five rows below are the Studio reviews.

Use this on a 6-second product loop, a dialogue scene or a one-minute chase. The decisions stay the same. The number of beats and references changes. A **beat** is a change the viewer needs to understand. Several beats can share one camera move. A **plate** is a clean view of the set, without the cast.

| Review | Bring to the table | The question that releases the next step |
|---|---|---|
| Story | One-sentence premise, script, timed beat list | Could someone explain why this starts and how it ends? |
| Cast & set | Character and object sheets, measured set, camera plates | Can two people independently place every prop and opening? |
| Blocking | Moving plan, camera route, timing, scratch sound cues | Can the action be followed with dots alone? |
| Frames | Two hard poses, complete frame book, review notes | Is every frame a usable reference for its motion? |
| Pilot | Short motion samples and the run ledger | Which take survives a slow review, and at what cost? |
| Production | Approved inputs, rolling assembly, stems and master | Does the actual file preserve the approved plan? |

## 1 · Start with a decision

Write a goal and a reason the characters cannot both get what they want. In the [action example](../examples/crossing.json), the defender has to close a breach to protect the city. The rescuer has people inside. You can understand the first attack after two lines.

Work backwards from the last image. If the ending is a reflected threat, establish whose eyes matter early. If it is a restored light, keep gold out of earlier shots. Remove a beat that only repeats information. Give more frames to the instant the viewer needs to understand. An exciting change often needs a short, quiet setup.

Write a short screenplay, then a verb for each beat. State the start, anticipation, contact, consequence and exit. Describe the camera separately. A useful edit note reads “At frame 44 the open clamp closes on the one cell. Keep the thrower’s fingers visible below.” A vague request for more energy gives a model little to act on.

## 2 · Lock the cast, objects and rules

For each character collect a full-height neutral view, front and side views, rear silhouette, the expression range and one close view of a difficult interaction. Use the same light and scale references. Trace the shoulder, elbow, wrist and fingers through the pose. For a mounted tool, draw the bare gripping hand below the mount. For a held tool, show the grip. Assign a unique owner to each object and count it after every handoff.

Make a small state table for transformations, projectiles or product mechanisms. Put the cause before the effect.

| Time | Visible object | Owner | Evidence that the transfer worked |
|---|---|---|---|
| Last Light 04, f0 | One cyan cell | Mara | Cell rises with her hand |
| f18 | Cell leaving her palm | In flight | Fingers separate from the casing |
| f32 | One cylinder above the wave | In flight | Open claw ahead of the object |
| f44 | Cell in closed clamp | Pip | Clamp and cell positions coincide |
| 05, f60 | Cell inside socket | Tower | Simultaneous latch and downbeat |
| 06 | Empty clamp | Pip | Cell stays at the tower when Pip backs away |

For another genre, replace the cell with a label, a drink level, an eyeline or the status of a door. Keep one source of truth. Put character sheets in **+ Reference**. When the silhouette is wrong, start a fresh pose from the approved sheet. Keep failed renders as annotated evidence outside the generation inputs.

## 3 · Build one place

Draw the top view in metres. Put north at the top, add the origin, floor spacing, walkable region, obstructions, openings and one unmistakable landmark per useful direction. Decide which surfaces can break. Assign an ID to each view and damage state. A doorway stays put when the camera moves behind a character.

1. Start with an empty wide view. Count repeated arches, posts or windows and check the corners.
2. Make matching plates for the reverse and oblique cameras from the same geometry. A simple measured 3D blockout is useful for orbiting shots. A single flat picture works for a locked angle.
3. Keep the plate fixed. Add the cast on separate layers where possible. Then build contact shadows, wet reflections, foreground occlusion, light spill and weather in depth order.
4. Check the resulting frame against the empty plate with a quick opacity toggle. Check the foot contact at full size. An actor passing a column needs one clear occlusion order.

The studio accepts a combined set reference. Keep the full plate library in the private project folder. The map shows positions and field of view, while the artist or 3D scene defines the projection. If the camera moves, update the perspective deliberately.

## 4 · Rehearse without rendering

Open the studio with **New project** or load the starter. Use **Story & cast** for the premise and reference descriptions. Use **Edit shot** for timing, direction, camera and coordinates, and **+ Shot** for a linked beat. Use **Edit JSON** for new tracks, landmarks, intermediate keys and intentional cuts. [Read the coordinate guide](project-format.md).

- Watch once silently at normal speed. Pause at every contact. Play again at half speed and follow just one character. Then follow the camera.
- Show measurable displacement. If someone runs toward a target, the gap must shrink against stable landmarks. If they vanish, track the invisible route to the actual reveal point.
- Keep the action axis readable. Cross it through an observable camera move or with a deliberate establishing reset. Movement of a background alone can make a sprint look stationary.
- A ring in the world appears as an ellipse at a low angle. Set its centre, radius, height and count once. Use foreshortening, size differences and occlusion for near and far objects. Record the attack point separately from the circle centre.
- For a continuous take, match position, camera aim, field of view, speed, pose, light, airborne debris and sound across every boundary. The automatic test checks the numeric boundary values. Check the two surrounding keys for velocity and watch for a pause or snap. A joined sequence can feel continuous even when the model rendered several windows. Describe that accurately.

Approve the route before commissioning illustrations. Use the **risk** checkbox for fingers, transfers, hard contacts, occlusion, fast perspective changes or complex effects.

## 5 · Buy evidence in small steps

Make the hardest contact and the widest establishing frame first. Use the approved cast and set references, and a separate action diagram if supported. When the face is right and the wall is wrong, preserve the actor and replace the plate. Correct only the source of failure. Review the full cast silhouette before choosing a tight insert.

Attach frames under **+ Frame**. Click each beat and enter a decision and note. Print the book. Check the left and right edges, object ownership, previous and next pose, light sources, injury or damage state and legibility on a phone. Save a dated JSON. Reopen a stage whenever a design changes. Sending this file also sends its embedded reference images.

### A pilot you can learn from

Choose the shortest useful interval. A contact may take two to four seconds including anticipation and follow-through. A conversation needs time for the cue, reply and reaction. Obtain actual quotes for the inputs, model, duration, resolution, number of outputs and sound. Write a cap and stop rule. Compare two models only when the difference would change a decision. Give both the same input files and action, a comparable duration, framing and resolution, and the same listening conditions. Preserve native sound when testing speech. Record unavoidable differences. Change one variable per retry.

| Score the same clip at 1× and ½× | Fail condition |
|---|---|
| Identity and props | A face changes, an extra hand appears or a held item changes owner |
| Space and path | A wall is rebuilt, the floor slides, a character teleports accidentally |
| Contact and timing | A hit misses its cause, or the shot resets before its successor |
| Readability | Effects hide the critical transfer or the viewer loses the target |
| Cost | The next useful attempt would exceed the approved cap |

If the same fault recurs, return to the staging or sources. Avoid chasing a bad pose with more motion renders. Reuse a successful pilot if it meets delivery specs. The calculator assumes a separate full run, so remove any overlap when making a provider quote.

## 6 · Hand off to any provider

**Export prompts** always includes the treatment and design brief. After blocking it adds still directions. Once every frame is attached and approved, approve Frames to get pilot instructions for risk shots. Approving a passed pilot adds motion directions for every beat. The actual files remain separate. A reviewer makes those decisions.

| Your tool offers | What to send | What to verify |
|---|---|---|
| Text only | Stable look, precise subject, action beats, lens path, ending state | Test identity drift before batching |
| Image to video | The selected start frame, one primary motion, camera and exit | The first frame and proportions survive |
| Start and end frames | Both accepted boundary poses and the causal path between them | The in-between anatomy and timing hold |
| Multiple references | Named character, prop and matching empty plate plus pose | Confirm which input controls style, subject and composition |
| Extend or motion guidance | Accepted motion tail or authorized motion reference | Direction, speed, grade and model limits at the join |

In Higgsfield, choose a workflow that supports the inputs you actually have. For OpenRouter or another API gateway, confirm the selected endpoint and model accept the desired modality, map only those supported fields and retain job IDs in your private ledger. If an endpoint produces stills or text only, use that stage there and carry the approved result to a video tool. No provider login, API call or charge happens in this repository. Never put keys in the browser project. Keep timed directions human-readable when a tool does not parse them.

## 7 · Finish on a locked picture

Assemble a rough timeline before upscaling. Render connected windows in order. Keep short overlaps for matching motion where supported. Reject repeated frames, accidental jump cuts, action-axis flips, frozen feet and a visible camera restart. Review joins frame by frame. Re-render only the failing window and any dependent boundary.

Separate speech, ambience, Foley, score and major impacts. Align a line to the first visible mouth movement. Try a rhythm cue on the earlier mechanism or reversal, then on the bigger hit. Keep picture and effects identical in that comparison. Prefer one continuous music passage. If you must join, match key, pulse and phrase, compare in mono and listen through the boundary on headphones. Preserve a clean ending tail. A repeated explosion is less descriptive than the second sound of cracking stone.

**Release review** — watch once silent, once without looking, then together on phone and headphones. Check orientation, duration, fps, first and last frames, title-safe space, clipping, loudness, audio sync and playback after upload. Confirm usage permissions for footage, likenesses, voices and music. Log the chosen master and verify its destination. Keep publication separate from rendering.

For a detailed walk-through, see [what broke in a one-minute fight](case-study.md).
