# Previs First

**Rehearse your AI video before you spend render credits.** Write the scene, lock the characters and set, play the camera move and check the frames. Then send a short test to your chosen video model.

[**Open the studio**](https://joepbaks.github.io/previs-first/) · [Download the offline app](https://github.com/joepbaks/previs-first/releases/latest/download/previs-first.html) · [Read the sample PDF](examples/last-light.pdf) · [Nederlandse uitleg](docs/nederlands.md)

## Start with the film you want to make

Use [one production method](docs/production.md) with five human reviews. [Choose the guides](docs/routing.md) for the look and the action. A conversation can be drawn, a chase can feel documentary, and the same checks can travel between professions.

| Brief | Guides | Try it |
|---|---|---|
| An epic anime battle | [Anime](docs/playbooks/anime.md) + [Battle](docs/playbooks/battle.md) | [Play the fight](https://joepbaks.github.io/previs-first/#crossing) and measure the run before adding effects. |
| A realistic scene between accountants | [Realism](docs/playbooks/realism.md) + [Dialogue](docs/playbooks/dialogue.md) | [Play the office scene](https://joepbaks.github.io/previs-first/#accounting) and see when the colleague decides to stay. |
| A silent anime short | [Anime](docs/playbooks/anime.md) | Time the eyes, hand and sleeve separately in the bus example. |

**Using ChatGPT, Claude or another assistant?** Give it access to this repository and start with the prompt below. [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md) lead to the same instructions. If it cannot open links, supply the files directly.

> Read AGENTS.md in joepbaks/previs-first. Follow docs/routing.md and docs/production.md. Read the guides for my brief. Apply them to my setting, give me one timed story and final image, and name two things to test. Wait for my review. My idea is …

[![Previs First showing a stormy lighthouse storyboard, a moving camera plan and a shot review](docs/studio.png)](https://joepbaks.github.io/previs-first/)

## See the problem in 30 seconds

Open [the one-minute fight](https://joepbaks.github.io/previs-first/#crossing), select **19** and press **Play**. Two runners are charging at each other. At seconds 38, 39 and 40, the gap should shrink from **12 to 8 to 4 metres**. In an early render, their legs moved and the gap barely changed. A floor plan can reveal that problem before you buy another clip.

Now open **Last Light** and slow shot **04** to **½×**. Watch the purple power cell leave the courier and meet the drone. The last thing you want to discover in a paid render is a second copy of the only battery.

## Make your own board

1. **Open** the [studio](https://joepbaks.github.io/previs-first/) or download the standalone HTML above and open it in a browser. No installation, account or API key is needed.
2. **Choose New project.** Adapt the two-shot train example in the form. Use **Story & cast** for the screenplay, visual rules, location and identities. Add your own model sheets and clean set reference under **+ Reference**.
3. **Block the action.** Use **Edit shot** and **+ Shot**. Enter positions in metres. Play the plan with its camera cone, scrub the timeline and check the rough view. Use **Edit JSON** for extra cast, landmarks and intermediate keys. An assistant can make the file with [these prompts](docs/prompts.md).
4. **Review the frames.** Attach local artwork with **+ Frame**. Keep one precise note per beat. Mark retakes. Use **Print / PDF** for a scene book with script, set, cast, timings, images, camera, sound and continuity.
5. **Test the risk.** Enter current quotes in **Credit plan**. Approve the preparation stages under **Production checks**. **Export prompts** progresses from design to stills, then risk-shot pilots, then full motion after the pilot passes.
6. **Save JSON** before closing. The file carries your plan, embedded references, attached frames and review decisions. Open it later with **Open JSON**. There is no autosave.

The studio works locally. It sends no project data to a model or server. The hosted page loads its static files from GitHub Pages. You choose which prompts and images to take to Higgsfield, an appropriate model endpoint through OpenRouter or another production tool. The app makes no purchases and renders no video.

## Pick a starting point

| Resource | What you get |
|---|---|
| [Last Light](examples/last-light.json) · [PDF](examples/last-light.pdf) | 18 seconds, six illustrated shots, one moving prop and a sound cue on frame 348 |
| [The last crossing](examples/crossing.json) · [production notes](docs/case-study.md) | 60 seconds, 30 beats, two characters, a measured courtyard and moving camera. Uses stand-ins so you can study the blocking before adding art. |
| [Before you go](examples/accounting.json) · [workplace rehearsal](docs/accounting.md) | 18 seconds, five beats, spoken Dutch cues and a return to the desk. Open the JSON in the studio to change the timing. |
| [Two-shot starter](templates/starter.json) · [brief](templates/brief.md) | A small working plan and a blank production worksheet |
| [Field guide](docs/field-guide.md) | Directing, cast and object design, clean plates, compositing, camera continuity, model comparison, sound and delivery |
| [AI assistant instructions](AGENTS.md) · [prompt library](docs/prompts.md) | The review order and seven reusable prompts from script through sound |
| [Review log](templates/status.md) · [continuity](templates/continuity.csv) · [render ledger](templates/runs.csv) · [edit list](templates/edit.csv) | Track decisions, object ownership, quotes, actual spend and source frames through delivery |
| [Project format](docs/project-format.md) | Frame boundaries, spatial coordinates, validation, image handling and CLI usage |

## Keep a production private

Use a private workspace. Optionally run `node tools/start.cjs my-film` in a checkout to create ten phase folders, a brief and clean logs under the Git-ignored `projects/my-film/`. Keep credentials, client assets and identifiable reviews out of contributions. [Share a reusable lesson](CONTRIBUTING.md) with a synthetic example.

## What the checks cover

The studio checks frame ranges, track counts, camera parameters, set bounds and boundary continuity. A deliberate cut carries a written reason. The rough camera view uses equal-height stand-ins. A human still checks anatomy, emotional intent, true depth, visibility, speed, lip sync and rights. Prices in the examples are teaching numbers. Replace them with a live quote.

## Run or extend it

Open `index.html` directly in a checkout. The studio uses plain HTML, CSS, JavaScript and a local illustration. Node 22+ is useful for the optional command line and tests.

```sh
node tools/preflight.cjs examples/crossing.json
node --test tests/*.test.cjs
node tools/build.mjs --portable
```

The build refreshes `data.js` from the bundled projects and writes `exports/previs-first.html`. The [browser check](.github/workflows/check.yml) also exercises importing, editing, review gates, playback, image attachment, mobile width and saving. It produces a sample PDF, two screenshots and a standalone file. [Contributions are welcome](CONTRIBUTING.md).

## License and material

[MIT](LICENSE). The Last Light contact sheet was generated for this example with an AI image tool. The action example reconstructs production decisions with renamed roles and new coordinates. No source film, commercial music or private production assets are bundled. Check the permissions on any material you bring into your own project.
