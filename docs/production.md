# One production method, ten phases

Use [the guide selector](routing.md) to adapt this method to the scene. The five bold reviews below are the existing Studio decisions. The seven chapters of the [field guide](field-guide.md) explain the craft in more depth. A phase is a unit of work. A beat is a change the viewer must read. Several beats can fit in one take.

## Set up or resume

In a private checkout, run `node tools/start.cjs my-film` once from the root (optional, Node 22+). This creates ten folders under `projects/my-film/`, a brief, [status](../templates/status.md) and blank logs. Without Node, copy those templates into private storage, retaining just the header of each CSV. Use the phase numbers below for folders. Start the route from [starter.json](../templates/starter.json) at Blocking. Replace all example content and prices. Keep camera originals, clean references, edit files and accepted versions separately.

On return, read the latest decision, status, script, project file and relevant preview. Locate the precise version, beat, time and symptom. Say what stays and what the next review must prove. If you cannot see a contact or hear an accent, record it as unchecked. Request the smallest missing excerpt only if the decision depends on it.

## From the first idea to a verified master

| Phase | Work to show | Decision or evidence |
|---|---|---|
| 01 · Brief | Save the idea as given. Extract audience, channel, desired response, look, language, voice, score, duration, aspect, fps, references, rights, deadline and budget. Separate requests, assumptions and proposals. | One direction and an observable result the viewer should understand. |
| 02 · Script | Write the ending first, then the opening, obstruction, choice and consequence. Number and time the beats on the [brief's direction cards](../templates/brief.md). Read spoken turns aloud. | **Story** · Does the choice earn the final image? |
| 03 · Design | Give cast, props and effects stable IDs. Draw scale, views, materials, physical hands, grips, attachments and allowed changes. For speech, define each voice and listening distance. | Can someone recognise the subject and explain how the important object works? |
| 04 · Environment | Measure one plan, including camera space, obstructions and light. Produce empty wide, reverse and oblique plates as needed for each state. Keep foreground crop and margin separate from handedness. | **Cast & set** · Can a second person place the cast and every opening from either side? |
| 05 · Movement | Build an editable [v1 project](project-format.md). Track actors, objects, sightlines, hidden motion, camera, angle, contact and distance. Play the overhead plan and rough view. Inspect cut boundaries with the reviewer. | **Blocking** · Can the viewer follow the action silently? Check gestures and height separately. |
| 06 · Storyboard | Test two stills that could fail in different ways. Fix the source, then finish the sequence. Compare an ordered contact sheet, attach approved images, save and reopen JSON, export and inspect a landscape A4 book. | **Frames** · Do identity, contact, light, place and emotion survive the sequence? |
| 07 · Motion test | Choose the shortest interval that includes cause, difficult action and response. Inspect at speed, half speed and frame by frame around contact or speech. Record rejects too. | **Pilot** · Which result works in motion and what did each usable second cost? |
| 08 · Takes and edit | Assemble the chosen takes in order. Inspect both sides of every join. Keep an [edit list](../templates/edit.csv) per version. Show a continuous rough cut and specific repairs before upscaling. | Account for every action exactly once. Preserve a working pilot where it fits. |
| 09 · Sound | Mix to the actual cut. Save available dialogue, ambience, Foley, impacts and score separately. Label combined production sound honestly. Log sources, versions and rights per channel. | Listen blind, then with picture. Check breath, first mouth movement, pauses, accents, impact, tails and music joins. |
| 10 · Delivery | Decode the entire master and viewing copy. Check first and last frames, duration, orientation, fps, colour, captions, sync, levels, clipping and playback on the target device. Verify delivered files. | Return master, compact preview, available stems, editable project, status and outstanding checks. Get permission before publication. |

## How to run a review

Show what the reviewer is deciding and recommend one choice. Record **version, time, keep, change, pass condition and actual decision**. Advance dependent work only on human approval. A change to a grip may affect the design and every shot using it. A title colour fix can leave the cut and sound intact. Keep the scope of each decision in the status log, even if the JSON editor resets review flags. Never infer approval from the presence of files.

Before attaching references, inspect the actual image, motion or sound and log what each source controls, its usable time range, version and permission. Choose only approved views. Compare a selected crop with the full source. If an approved pilot changes a face, wardrobe or space, agree which version is authoritative and update every dependent shot.

In the Studio, **Export prompts** starts with a design brief. **Blocking** approval adds still directions. **Frames** approval needs attached, approved artwork on every beat and releases pilot directions for beats marked `risk`. **Pilot** approval releases motion directions for all beats. Dialogue cues in `audio` appear at pilot and motion export. Keep them on the beat cards from the script onwards.

## Frame and take discipline

- Round **absolute** time boundaries once, then subtract neighbouring frame numbers for durations. At 24 fps a beat from film frame 96 to 168 displays 96–167. Local frame 0 maps to 96. The final key at local 72 describes the handoff. Keep model instructions local to the supplied clip.
- Keep [continuity](../templates/continuity.csv) for ownership, visibility, hand, damage and measured positions. For each edit row record source and film frame ranges with exclusive ends and frame rates. Use separate rows for sound that bridges a cut. Mark retimes, overlaps and transitions. A later reaction can come from an earlier source range. Play each natural action forward and verify the **film** has no unintended gaps or repetitions.
- Compare actual takes with the board. A valid map cannot catch a swapped speaker or feet running in place. When an isolated correction is needed, preserve the untouched stream where possible. Verify it after export. Check nearby frames up to the next independently decodable boundary when encoding only part of a shot.

### Compare takes before upscaling

In the private review notes, record the beat and time, what was visible or audible, a possible cause, one change to test and a pass condition. Keep the reference take. Compare the same interval at delivery size, first muted for intent and physical cause, then with sound for timing and continuity. Use the existing rough cut or a low-cost preview within the approved scope. Record the chosen take and why. Mark missing picture or sound as unchecked.

For a series, copy the approved ending state into the next opening brief. Include who knows what, injuries, props, damage, light direction and unfinished movement or sound. Note deliberate time jumps. Check the last and first shots together before commissioning new shots.

### Test whether reference images help a shot

**Proposed test.** Use this when a team needs to decide whether to prepare references for a recurring shot type. Skip the comparison when a deliverable already requires a specific source frame.

1. **Define success first.** For example, a courier recognises a rival and ducks under a swinging beam. The viewer must identify both people after they cross and see the head clear the beam before it passes. Judge identity and movement separately. A beautiful still can hide a missed action.
2. **Change one input.** Keep names and descriptions in both prompts. A uses text alone. B adds one identity image per performer and only the image bindings required by the tool. Keep location, camera, timing, generator version, settings, attempt count and seed when supported fixed within each pair. Record any forced differences. A starting frame, a pose guide or replacing names with images asks a different question.
3. **Check the references.** Note face visibility, costume accuracy, angle, crop, lighting, background and style fit before seeing results. If B fails, a later approved C can replace the images while holding the text and reference roles fixed. Match the crop and pose when testing detail quality. Different images may change several properties at once.
4. **Review blind.** Shuffle the pair, hide filenames and watch muted at normal speed. Record the first visible success or failure with timestamps before revealing the inputs. Check the same moment frame by frame, then review audio separately. Keep ties, blocked runs and missing evidence distinct. Count failed attempts in cost and reliability, never as visual quality scores.
5. **Decide what transfers.** One pair supports a take choice. Repeat with new paired seeds and a second scene before adopting a default. Recheck after a generator change. Keep model IDs, images, actual settings, costs and run IDs in the private log.

Write each reusable finding as **shot type → input change → observed effect and time → trade-off → evidence count → next test**. For example, if the coat matches but a dodge becomes unreadable, record both outcomes. The comparison only measures the effect of adding that reference set under those conditions. It cannot isolate the quality of the image generator.

### Field note — reading a dodge in a wide shot

**Observed in one pair.** Adding two identity portraits preserved a visible airborne phase. Both takes showed it. The defender moved before the impact effect in both, yet the silhouettes overlapped near contact. In one take the final positions clearly separated only after the splash. The delivered durations differed by a second despite identical duration settings. Facial acting was too small to judge reliably.

**Review rule.** Check actual frame counts. Play at native speed from the start, then compare the last clear frame before contact in each take. Score reaction onset, clearance and contact separately. A safe end pose alone cannot establish that the dodge read clearly.

**Hypothesis and next test.** A lateral exit across the frame may read better than motion toward the lens. Change only the exit direction in a matched pair. Pass if a viewer can see the target leave the strike path before contact and identify the landing point before debris covers it. Test facial identity separately in a closer shot.

### Pace and camera position in fast combat

**Blind preference in the same pair.** The reviewer preferred the text-only take for more movement and a faster feel. The attacker was airborne around 4 s versus 5.5 s with portraits. Both takes followed the same camera brief. One pair cannot tell us whether portraits slowed the action or whether changing angles would help.

**Plan for frequent, readable actions.** Mark each change in the fight that a viewer can describe at normal speed (launch, dodge, miss, counter). Track time to first threat, the longest gap between actions and the actual beat count over the delivered runtime. For longer comparisons, actions per minute = 60 × readable actions / seconds. Count simultaneous events separately only if viewers can identify both. Camera moves, cuts and particles add no actions by themselves. Keep a brief hold when it makes contact or a decision clear.

**Camera test.** Lock the choreography and timing in a rough cut. Compare a continuous spectator view with a spectator wide, a low tracking angle at launch and a return to the wide before contact. Preserve screen direction and a shared landmark. Prefer the moving coverage only if it feels faster in a blind review and viewers can still tell who moved first, where the strike landed and whether it missed.

**Seven-shot trial.** In one seven-second text-only render, six hard cuts landed within one frame of their requested times at 24 fps. The dodge read clearly, but the following overhead angle showed a landing on cracked paving without a distinct fist strike. Score timing and choreography separately. On the next pass, keep all six cuts fixed and change only the landing. Frame the fist against intact stone, show contact, then let the cracks spread. Check whether a viewer can describe what broke the ground at normal speed.

**Portrait repeat.** The same timed prompt with two portrait references retained all six planned cuts within one frame. Both runs requested seven seconds at 24 fps. The portrait run delivered 193 frames versus 169 for text alone, with the extra time in the final shot. The attacker ran before jumping in the portrait run and was already airborne at two seconds in the other. Compare the same time window for pace and review the full ending separately. One pair cannot establish that references caused either difference.

**Environment continuity across six takes.** Four takes with a location reference repeated a pair of trees and a ruined facade more clearly than the two without it. The take with three location angles made the bridge layout clear from above, but its final wide shot made the hit hard to read. One sample per setup cannot establish a causal effect. Check the source views first. A window lost its stone tracery in one supplied angle. Score landmark recurrence, relative positions and contact visibility separately. Compare the same seven seconds at native speed in shuffled order, then inspect complete endings and sound. Keep the mapping private until the reviewer votes.

**Blind ranking for overall preference.** The reviewer ranked 05 (four characters, three location views) first, 01 (two portraits, one location view) second and 03 (four characters, one location view) third. These were the only takes combining character and location references. Start comparable multi-angle sequences with both. For a smaller setup, try two portraits and one location view. Adding two more character images alone did not improve the ranking here. The vote did not score individual qualities. To test the value of extra location views, repeat the one-view and three-view setups with the same four characters, action and shot timing. Score spatial continuity and impact clarity separately.

**Follow-up on posing, acting and damage.** In one action-pose trial a crater stayed visible through a cut to the next gesture. The portraits also changed renderer and framing, so the pose effect remains unresolved. A separate acting pass showed a clear glance but a subtle change of expression. Give a decision its own beat before a fast dodge. In a location-damage variation broken paving was clearest after the requested seven-second window. Check contact, persistence across the first cut and visibility before delivery time separately. An alternate ending cannot establish an improvement in the original counterattack. Keep corrected assets versioned separately from the references used in the control.

**Second blind ranking.** The reviewer chose 02 by a wide margin, followed by 04 (added acting cues), 01 (paving damage and a different ending) and 03 (action poses from a different image model). Take 02 reused the winning clip from the previous round, numbered 05 there. This is a repeat preference for one clip. Reproducibility on a fresh render remains untested. For similar fights, use that clip as the quality benchmark. Start with two portraits, two supporting character references, three location views and seven timed shots in seven seconds. Keep the staging and camera cues concise. Judge new work against the whole sequence before adopting a change that improves one detail.

## Decide what to spend

Get the current quote for the accepted inputs, output, duration, resolution, sound, minimums, processing and extras. State the purpose, risk, price and unit per attempt, number of attempts, maximum total and remaining allowance. Require explicit permission for that scope before paid work. Track **both** attempts and money. Reserve pending jobs against the cap, look up their status after a timeout and reconcile actual charges before retrying. Keep job IDs private.

Compare candidates only when it affects the choice. Use the same references, duration, brief, camera, audio conditions and acceptance test. Change one factor and record inevitable differences in the [run ledger](../templates/runs.csv). Divide total spend for that comparison, including rejects, by the unique usable seconds selected. With zero usable seconds record a failed test. Revisit the earliest faulty source before buying more attempts.

## Close the loop

Save JSON manually and reopen it in the Studio. Verify embedded images, notes and decisions. Update the status file with the leading files, latest review and next action. Keep an observation separate from its possible cause. When a lesson is reusable, contribute a [synthetic test and repair](../CONTRIBUTING.md) without personal data or client material.
