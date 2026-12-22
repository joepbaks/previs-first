# Copyable production prompts

For each prompt, apply [the ten phases](production.md) and [select the right guides](routing.md). For worked directions, use the [anime grip](playbooks/anime.md), [battle pilot](playbooks/battle.md), [photorealistic still](playbooks/realism.md) or [synchronised dialogue](playbooks/dialogue.md). Substitute the actual actors, props, timing and risks. Keep these instructions with the current review decision.

Use one block at a time. Replace bracketed fields. Keep the approved brief, a small selected reference set and the latest decisions in the same conversation. A new assistant can follow [AGENTS.md](../AGENTS.md). Attach the [starter JSON](../templates/starter.json) and [format guide](project-format.md) if the assistant cannot read this repository.

## 1 · Turn the idea into a beat sheet

> Act as my director and continuity editor. The brief is [idea, audience, length, aspect, fps]. My budget cap is [units]. Write a premise, a silent-action script, the minimum necessary dialogue and a timed beat sheet. Give each beat a cause, irreversible change, visible action, camera move, sound cue, physical end state and pass condition. Flag the two most expensive uncertainties. Keep all render requests on hold. Stop for story review.

## 2 · Design the cast and empty set

> Use the approved script. List every recurring subject and moving object. Supply a model-sheet brief with front, rear, both profiles, scale, silhouette, hand or mount detail, colour and allowed state changes. Show one neutral pose and the hardest interaction. Give the location real dimensions and coordinates. Place permanent landmarks, boundaries, light sources, walkable zones, occluders and possible damage. Define matching empty plates for the cameras. Specify what must stay fixed across all angles. Stop for design review.

## 3 · Return an importable route

> Follow the attached Previs First v1 starter and format guide. Return one valid JSON object without a Markdown fence. Use the approved script, cast and dimensions. Output all fields the starter contains. Remove sample art, notes and approvals. Use integer frames, exactly [frames total] at [fps]. List camera [x,y,aimX,aimY,horizontalFov] and each tracked [x,y] in fixed cast order at every key. Start each shot at local frame 0, finish at its duration and copy the prior boundary exactly. Add keys at contacts and direction changes. Use transition only for approved cuts. Mark hard shots with risk true. Include measurable evidence of approach, occlusion and object ownership in check. Verify the total before returning. Do not generate any images or video.

## 4 · Author a keyframe

> Reference A fixes character proportions and costume. B fixes the empty camera plate. C fixes object geometry. D is the pose diagram. Draw [beat, exact instant, visible owners, pose and intent] at [aspect]. Preserve [anchors], the contact plane, scale, light direction and [damage state]. Show [hand attachment, closest and farthest object, leading foot]. Keep the foreground separable for compositing. The only intended change since [last approved frame] is [change]. Deliver one frame for review.

## 5 · Test a high-risk movement

> Use [start reference] and, if supported, [end reference]. The clip is [duration] at [format]. Start already moving [direction and speed]. At [local time] [contact occurs]. Follow through into [pose and direction]. Camera travels [path, aim and height]. Keep [landmarks, costume, object owner] fixed. Preserve [weather, lighting, screen side and velocity]. Maintain the continuous motion through the final frame. Audio direction [cue or separate sound pass]. Review the actual output against [pass condition].

## 6 · Review before another attempt

> Compare the result with the approved board at the first frame, contact, exit and the next entry. List the earliest wrong frame, what is visible, the expected state, likely source and the cheapest repair. Separate observations from inference. Choose one of keep, recompose, redraw, retime, regenerate a short interval or return to blocking. State what stays untouched and what the next test would cost. Do not start that test.

## 7 · Hand off sound

> Picture version [ID] is locked. Dialogue starts at [first mouth frames]. Save separate dialogue, ambience, movement, impact and music stems. Compare the main downbeat at [A] and [B] with picture, effects and dialogue unchanged. Preserve a clean musical phrase, pitch and pulse. Flag duplicate impact samples, audible restarts, obscured lines and a clipped tail. Return cue times in frames and seconds with the chosen master ID.
