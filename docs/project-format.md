# Project files

The studio opens a single JSON file. Start with [the two-shot template](../templates/starter.json) or [the complete example](../examples/last-light.json). You can ask an assistant to write the JSON using [this prompt](prompts.md). Open a saved file with **Open JSON**. **Story & cast** edits the premise and identities. **Edit shot** changes one beat and links its boundaries to its neighbours. **+ Shot** appends a beat starting at the last pose. **Edit JSON** exposes all fields. **Check & apply** in the JSON editor validates and resets approvals, so save a version first. Use **Save JSON** after every review. There is no automatic storage.

## A key is a position at a specific time

```json
[36, [7, 13, 12, 8, 52], [10, 8], [12, 8], [10.4, 8]]
```

At local frame 36 the camera is at (7,13), aiming at (12,8) with a horizontal field of view of 52 degrees. Mara, Pip and the cell follow in the order of the cast list. The origin is the top-left of the map. X increases to the east, Y to the south. All lengths are in metres. The white arrow is the camera, the shaded cone shows its angle and the dotted line leads to its target. A ring around a marker can mean two tracks overlap. Click a shot to see its own path. The print map overlays the entire route.

At 24 fps, frame 36 comes 1.5 seconds into this beat. Durations are positive integer frames. The first key is 0. The final key is exactly the duration. A 72-frame beat displays frames 0 through 71, then hands the position at 72 to the next beat at 0. A beat can be part of a continuous shot. The studio moves linearly between keys. Add keys near stops, bends and changes of speed. Height, rolls, focus, gaze, rigging and occlusion are instructions in the camera and check fields. The distance reading measures the first two tracks. With no artwork attached, the camera pane projects a 1.70 m stand-in for each track, including props, onto a ground grid. The diagram represents a floor plan. It cannot verify a 3D collision or a real lens.

## Required fields

| Field | Meaning |
|---|---|
| version, title | Use version 1 and a nonempty working title. |
| format, fps | 9:16, 16:9, 4:5, 4:3, 1:1 or 2.39:1. Integer frame rate 1–120. Timecode reads minutes, seconds, frames. |
| brief, script, look, sound | The goal, screenplay, visual rules and sound arc. |
| set | name, description, size [width, depth], anchors as [name, x, y, width, depth]. Rectangles locate landmarks and zones. |
| cast | One to twelve tracks. Each has a unique name and a design description. Track props as actors when ownership matters. |
| budget | cap, still, perSecond, pilotSeconds, pilots, reserve. Use one unit throughout. Pilots and reserve are counts of tests. |
| shots | One to 500 beats. Each has a unique string id, title, frames, action, camera, audio, check, exit, risk (boolean) and keys. |
| keys | At least two keys per shot. Each key is [local frame, camera, actor 1, …]. Camera is [x, y, target x, target y, angle]. Each actor is [x, y]. All points lie on the set. |

Add a beat by duplicating a shot. Give it a fresh ID and use the previous last key as its first key with frame 0. Match every actor and camera parameter. An intentional cut or time skip uses an optional nonempty **transition** on the incoming shot. Describe the cut. It exempts only this handoff from equality checks. To animate a disappearance, keep tracking the invisible actor, specify visibility in the action and place a key at re-entry. The map deliberately retains the hidden track.

## Review and media

- **+ Reference** attaches a cast sheet or set plate. Updating a reference reopens design and all dependent frame decisions. **+ Frame** attaches or replaces a shot image and reopens that shot. Set Open, Retake or Approved under the playhead. Retakes lock the downstream motion prompts.
- **Save JSON** embeds images and notes. Choose a PNG, JPEG or WebP up to 12 MB each. Use small previews and keep high-resolution originals separately. The optional `panel` field indexes only the bundled Last Light artwork, 0–5. Remove it for your own project. Use `image` for embedded raster data. External image URLs are rejected. The text editor hides attached image bytes and reattaches them by shot ID, cast name and the set slot. Changing an ID or cast name may require reattaching an image. Keep ID meanings stable.
- Optional fields include shot `note`, `state` (Open, Retake, Approved), `transition` and the root `approved` (0–5). These are local decisions, not authentication. Open a collaborator’s file only if you trust its source. Check reference rights and notes before sharing a project or PDF.
- **Print / PDF** uses A4 landscape, three frames per group. Use background graphics and turn off browser headers and footers. Keep text concise. Long scripts, many cast members or large notes can occupy extra pages. Inspect print preview.
- Live credit quotes vary. The estimate assumes one still per beat, one full movie pass and separately charged pilot and reserve clips, all at the same per-second rate. It excludes extra plates, audio, upscaling, minimum clip durations, taxes and retries beyond the reserve. Use the [run log](../templates/runs.csv) for real charges.

## Optional command line

From the repository root, with Node 22 or newer, validate a file, generate its current prompt pack or run strict release checks.

```sh
node tools/preflight.cjs examples/last-light.json
node tools/preflight.cjs examples/last-light.json --prompts
node tools/preflight.cjs projects/my-film/project.json --strict
```

Strict mode exits with an error for an over-budget plan or incomplete approvals. The example intentionally plans 60 units under a cap of 55 to show how a budget warning works. Compare the quotes or reduce test scope before a real run.
