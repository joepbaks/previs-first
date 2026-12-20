# Contributing

A useful contribution saves someone a failed render or makes a difficult beat easier to explain. A small example, a clear failure case or an improvement to the studio is welcome.

1. Work in a fork. Keep private projects under `projects/` and local exports in `exports/`. Use original or cleared examples. Leave out API keys, provider logs, client names, paid media, unredacted screenshots and signed URLs.
2. Keep the studio usable from a local file with no build or accounts. Imported text must stay text and image inputs must stay local. Avoid dependencies in the studio.
3. If changing example JSON, run `node tools/build.mjs` and commit the refreshed `data.js`. Include a fixture or test for new validation rules. Run `node --test tests/*.test.cjs` and `node tools/build.mjs --check`.
4. To reproduce the optional browser check, run the commands in [the workflow](.github/workflows/check.yml) from the checkout, setting `CHROME` to your browser executable if needed. Inspect the exported A4 pages at normal size and test the single-file build offline. Keep the main application free of test dependencies.
5. Explain the failure, the expected behaviour, how to reproduce it and which platforms you tested. For changes to camera math, include one timestamp and the expected positions. Use synthetic data for anything public.
