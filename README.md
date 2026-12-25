# Part 107 Course

Lessons and an Anki deck for passing the FAA Part 107 Remote Pilot (UAG) knowledge test.

> **No longer updated (since December 2026).** Rules, fees and test procedures change. Check the current [14 CFR Part 107](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107) and the [FAA's drone pages](https://www.faa.gov/uas) before relying on anything here, and before flying.
>
> **Superseded by [Meletria](https://www.meletria.com).** The first lesson of a new flight course is online there, and the rest is being written (December 2026). Meletria is an invite-only beta for now; this course stays free to read.

## 📖 [Open the course website](https://zakju.github.io/part-107-course/)

The website has the five lessons with diagrams, search, dark mode and self-check questions, plus a [METAR and TAF trainer](https://zakju.github.io/part-107-course/practice/metar-taf/) for decoding weather reports and a [sectional chart trainer](https://zakju.github.io/part-107-course/practice/sectional-chart/) on the testing supplement's chart figures. Its home page explains [how to study](https://zakju.github.io/part-107-course/#how-to-study); the Anki settings are under [Using the deck](#using-the-deck).

## Goal

**Pass the Part 107 knowledge test** comfortably and keep the knowledge for real flying.

## How progress is measured

The course's [ready criteria](docs/taking-the-test.md#1-before-booking) decide when to book the test. Results are recorded here as they come in.

| Measure | Shows | Result |
|---|---|---|
| Anki retention and review time | How much study the course costs | Not recorded |
| Final test score against the national average | Whether the course beat the typical candidate | Not recorded |
| A fresh practice exam 6 months later | Whether the knowledge lasted | Not recorded |

## Get the deck

```sh
pip install -r build/requirements.txt
python build/build_deck.py       # → dist/part107.apkg
```

Import the `.apkg` into Anki. Importing a newer build keeps the review history. Details are in [docs/build.md](docs/build.md).

## Using the deck

The deck has one subdeck per test area, `01 Regulations` to `05 Operations`, in lesson order.

**Settings** (Deck options for the *Part 107 Remote Pilot* deck):

- New cards/day: **20**. The deck is about 350 cards, so this introduces everything in under three weeks.
- Maximum reviews/day: 9999 (never let reviews pile up).
- FSRS on, desired retention **0.90**, since the goal includes keeping the knowledge for real flying.
- New card order: *deck order*, so the areas come in lesson order.

**Routine:** read an area's lesson before starting its subdeck, clear reviews before new cards, and practise weather reports and charts in the trainers rather than on cards. To study one area only, click its subdeck in Anki.

## In this repository

| Folder | Contents |
|---|---|
| [lessons/](lessons/README.md) | The lessons (the website's source) |
| [practice/](practice/) | The METAR and TAF trainer and the sectional chart trainer (pages, scripts and chart images) |
| [anki/](anki/) | Anki cards for each test area, one folder per area (`01-regulations/` to `05-operations/`), each with a `cards.yaml` |
| [docs/](docs/) | [Taking the test](docs/taking-the-test.md), [sources](docs/sources.md), [AI use](docs/ai-use.md), [build](docs/build.md) |
| [build/](build/) | Deck and website build scripts |

## License

Free and open: content is licensed [CC BY-SA 4.0](LICENSE-CONTENT) and code [MIT](LICENSE). Code means the source code in `build/`, `practice/*.js` and `.github/`; everything else original (lessons, cards, diagrams, documents) is content. Both allow sharing, changing and reuse, including commercial, with credit; adapted content must keep the same license. Official sources stay public domain.

*Study aid only, not legal advice. 14 CFR is authoritative. Drafted with AI assistance ([docs/ai-use.md](docs/ai-use.md)).*
