# Build

Generates `dist/part107.apkg` from the cards in each test area's folder in `anki/`, `anki/01-regulations/cards.yaml` to `anki/05-operations/cards.yaml`. Each area's lesson is in [lessons/](../lessons/README.md).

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
| `type` | yes | `fact`, `concept` or `decode` |
| `source` | yes | Human-readable citation, e.g. `14 CFR 107.51(b)`, `AIM 3-2-4`, `Study Guide p. 28` |
| `source_url` | recommended | Deep link to the source |
| `acs` | yes | ACS code, e.g. `UA.I.B.K21b` |
| `extra` | no | Shown on the back |
| `tags` | no | Extra tags, e.g. `[hard]` |

Type-specific fields:

| Type | Fields | Rules |
|---|---|---|
| `fact` | `text` | Anki cloze syntax, `{{c1::...}}`. **One fact per cloze** |
| `concept` | `prompt`, `answer` | Ask *why* / *what happens if*, not a bare definition |
| `decode` | `raw`, `question`, `answer`, `origin` | `raw` is a real METAR/TAF; `origin` = where and when it was pulled |

Decode cards use many different real examples per skill, so the skill is learned rather than particular cards. Chart reading is practised in the [sectional chart trainer](../practice/sectional-chart.md) rather than on cards; the deck's planned chart card type was removed on 20 December 2026, before any chart cards were made.

## Tags added automatically

- `ACS::<code>`: filter by test area/task in the browser
- `type::<fact|concept|decode>`
- `area::<folder>`: suspend or unsuspend by area as you study

The build fails (and lists every problem) if a note is missing its id, source, ACS code or a required field.

## Website

The lessons and docs are also published as a website, built with [MkDocs](https://www.mkdocs.org/) and the [Material theme](https://squidfunk.github.io/mkdocs-material/) from `mkdocs.yml`. The repository's markdown stays the single source: `build/make_site.py` copies the pages into `build/site_src/`, points links to files the site doesn't include (cards, area folders) at GitHub, turns the hidden self-check answers into collapsible boxes, and copies the trainer scripts and chart images in `practice/` next to their pages. `build/site/extra.css` keeps the white diagrams readable in dark mode.

The site's **Flashcards** page shows the same cards as the deck, for review in the browser: `build/flashcards.py` turns every area's `cards.yaml` into `assets/flashcards.json` (one flashcard per cloze, in the same subdecks and order as the Anki deck), and `build/site/flashcards.js` and `build/site/flashcards.css` run the page. These three files are shared with the other course websites and kept identical in each repository; course-specific settings stay in `build/make_site.py`.

```sh
pip install "mkdocs-material>=9.5" -r build/requirements.txt
python build/make_site.py && mkdocs serve    # live preview at http://127.0.0.1:8000
```

On every push to `main`, [.github/workflows/pages.yml](../.github/workflows/pages.yml) checks every relative link (`build/check_links.py`), builds the deck and the site, and deploys the site to GitHub Pages. It needs one setting: **Settings → Pages → Source: GitHub Actions**.
