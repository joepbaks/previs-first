# Contributing

A useful contribution saves someone a failed render or makes a difficult beat easier to explain. A small example, a clear failure case or an improvement to the studio is welcome.

## Turn a production lesson into a public test

Start in the private production log. Separate what happened from your theory about why. Rebuild the problem with invented people, dialogue, objects, times and data. Remove personal details, client identifiers, provider receipts, voice samples, private prompts and embedded assets. Obtain permission before sharing any protected material. Keep the public lesson useful without the source film.

| Record | Synthetic example |
|---|---|
| Scope and review | Dialogue · Pilot · a colleague answers while taking a coat |
| Observation | With sound muted, the listener starts to leave before hearing the request. |
| Hypothesis | The movement cue follows a fixed time that ignores the speaker's pace. |
| Change one thing | Start the weight shift on the speaker's last syllable. Preserve framing and words. |
| Pass condition | At normal speed the reply feels heard. Frame by frame, both stay present until the cue. |
| Evidence and limits | Proposed test. Try it with a short and a long reading. Deliberate interruptions need their own cue. |

Label a **proposal**, **observed failure**, **tested repair** or **creative preference** accurately. For a tested repair, describe the comparison and remaining exceptions. Document tool and version only when the result depends on them. A single successful take cannot establish a universal model ranking.

- Put a local fix next to the failing step in the relevant [playbook](docs/routing.md). Put a rule shared by all styles in [production](docs/production.md).
- For a genuinely different technique, add `docs/playbooks/<name>.md` and a row in [the selector](docs/routing.md). Give its trigger, limits, a worked beat, what changes at each review, an executable direction, a failure and an observable repair. Link back to the selector and production method.
- Exercise one matching brief, a nearby brief that should skip the guide and a mixed-style brief. Try both assistant entry files from a fresh conversation. Check the first answer for a specific decision from each chosen guide and the correct review boundary.

## Check your change

1. Work in a fork. Keep private projects under `projects/` and local exports in `exports/`. Use original or cleared examples. Leave out API keys, provider logs, client names, paid media, unredacted screenshots and signed URLs.
2. Keep the studio usable from a local file with no build or accounts. Imported text must stay text and image inputs must stay local. Avoid dependencies in the studio.
3. If changing example JSON, run `node tools/build.mjs` and commit the refreshed `data.js`. Include a fixture or test for new validation rules. Run `node --test tests/*.test.cjs` and `node tools/build.mjs --check`.
4. To reproduce the optional browser check, run the commands in [the workflow](.github/workflows/check.yml) from the checkout, setting `CHROME` to your browser executable if needed. Inspect the exported A4 pages at normal size and test the single-file build offline. Keep the main application free of test dependencies.
5. Explain the failure, the expected behaviour, how to reproduce it and which platforms you tested. For changes to camera math, include one timestamp and the expected positions. Use synthetic data for anything public.
