# Build

Generates `dist/part107.apkg` from every area's `cards.yaml`.

```sh
pip install -r build/requirements.txt
python build/build_deck.py
```

Import the `.apkg` into Anki. It creates a parent deck **Part 107 Remote Pilot** with one subdeck per ACS area (`01 Regulations` … `05 Operations`).

Re-importing updates existing notes (matched by `id`) instead of duplicating them, and keeps review history. It does **not** move existing cards between decks; use Browse → Change Deck for that.

## Note schema

Every note needs:

| Key | Required | Notes |
|---|---|---|
| `id` | yes | Stable, unique, never reused (e.g. `reg-altitude-max`). Changing it creates a new card |
| `type` | yes | `fact`, `concept`, `chart`, or `decode` |
| `source` | yes | Human-readable citation, e.g. `14 CFR 107.51(b)`, `AIM 3-2-4`, `Study Guide p. 28` |
| `source_url` | recommended | Deep link to the source |
| `acs` | yes | ACS code, e.g. `UA.I.B.K21b` |
| `extra` | no | Shown on the back |
| `tags` | no | Extra tags, e.g. `[from-miss]` |

Type-specific fields:

| Type | Fields | Rules |
|---|---|---|
| `fact` | `text` | Anki cloze syntax, `{{c1::...}}`. **One fact per cloze** |
| `concept` | `prompt`, `answer` | Ask *why* / *what happens if*, not a bare definition |
| `chart` | `image`, `question`, `answer`, `chart` | `image` is relative to the area folder (e.g. `charts/x.png`); `chart` = sectional name + edition |
| `decode` | `raw`, `question`, `answer`, `origin` | `raw` is a real METAR/TAF; `origin` = where and when it was pulled |

## Tags added automatically

- `ACS::<code>`: filter by test area/task in the browser
- `type::<fact|concept|chart|decode>`
- `area::<folder>`: suspend or unsuspend by area as you study

The build fails (and lists every problem) if a note is missing its id, source, ACS code, a required field, or an image file.
