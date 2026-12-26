# Choose the guides for this film

Read [the production method](production.md) once. Identify **how it should look**, **what the viewer must follow** and **whose world it is**. Use the meaning of the brief in any language. The table is the index for people and assistants. No command or plug-in is required.

| Layer | Pick when the brief needs… | Open | Apply on the first pass |
|---|---|---|---|
| Look | Drawn characters, cel shading, anime or expressive held poses | [Anime](playbooks/anime.md) | Show a readable silhouette, the cue that changes a decision and where stillness gives way to motion. |
| Look | Photorealism, handheld observation, real people at work or a lived-in location | [Realism](playbooks/realism.md) | Give each person a task and place the camera where someone could follow it. |
| Action | A battle, chase, rivalry, power exchange or a difficult physical reversal | [Battle](playbooks/battle.md) | Identify the goal, landmark, shrinking gap and the cost of an action. |
| Performance | An exchange where the answer, pause, voice identity or lip sync changes the story | [Dialogue](playbooks/dialogue.md) | Assign the words, intention, listener reaction and cue to move on. |

Pick a look where specified. Add only the skills needed for the scene. A brief can use both action and dialogue. For mixed styles, assign a look per sequence and carry a common landmark or pose across the change. When no row fits, use the [field guide](field-guide.md), name the missing technique and define a small test. If two readings would change the story, ask one focused question. Otherwise state the assumption and proceed.

## Adapt to the setting

1. **Find a real decision.** What is someone about to do, what do they notice and what do they do differently? Find one physical action a practitioner would recognise. Check how the task is actually done before committing to it.
2. **Choose evidence.** Specify the prop, language, working distance, pressure and small sign of relief. Verify consequential claims with current primary sources or a practitioner. Mark what still needs confirmation. Use invented records and cleared references.
3. **Give the user a scene.** In their language, turn each chosen guide into a visible or audible choice. State the final image, two different risks and a concrete test for each. Record selected guides and why in the [brief](../templates/brief.md). Only the current review needs a decision.

## Try these briefs

These are examples of decisions to propose. For a new film, show the story and name the checks you plan to run. Build the set and rehearse only at their own phases. Adapt the examples to the actual brief, including its location and duration.

| Brief | Read | What should come back |
|---|---|---|
| “Ik wil een episch animegevecht op een veerpont.” | Anime + Battle | Two incompatible goals. Mark the ramp, rail and moving shore. Show which escape the first blow closes. Establish empty views and test the distance before effects. See the [playable action example](case-study.md) for the measurement technique. |
| “Een realistische video voor een accountantskantoor, met twee collega's in gesprek.” | Realism + Dialogue | One work moment that serves the brief, two recognisable colleagues and a pause that changes the outcome. Try [the accounting rehearsal](accounting.md). |
| “Een stille anime over de laatste bus.” | Anime | Let a hand stop waving before the bus disappears. Keep the bus moving during the held expression. |
| “A documentary-style chase through a station, no speech.” | Realism + Battle | Track breathing, people in the way and the shrinking distance to a closing gate. Use the pursuit advice only. |
| “Two animated colleagues disagree about a draft.” | Dialogue + the requested look | A workplace does not determine the drawing style. Clarify the look if essential. Keep a silent listener in the composition. |
| “Only the last reply sounds dubbed.” | Dialogue + the current project's look | Review the existing cut with the source. Find the first broken mouth or voice cue. Preserve the rest of the exchange. |

## Make the choices survive export

The Studio exports fields from the project. The assistant or director reads the guides and writes their decisions into those fields.

| Decision | Where it goes in [v1](project-format.md) |
|---|---|
| Drawing rules, camera texture, recurring material or light | `look`, `cast[].design`, `set.description`, `set.anchors` |
| Movement or gaze that tells the story | `shots[].action`, `camera`, `keys` and `exit` |
| Voice identity and listening perspective | `sound` and the exact speaker, words and cue in each shot's `audio` |
| What would make the shot fail | `check` and a `risk` flag for the pilot. Record one fix in `note`. |
| Source versions, decisions, shot-to-take mapping, budget and rights | Private [status](../templates/status.md) and logs. Keep these separate from the exported prompt. |

To add a technique or report a failed test, follow [the contribution guide](../CONTRIBUTING.md).
