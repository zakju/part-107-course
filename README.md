# Part 107 Anki

An Anki deck for the FAA Part 107 Remote Pilot (UAG) knowledge test, built from official FAA sources and organized by the [Airman Certification Standards](https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf).

**[Read the lessons as a website →](https://zakju.github.io/part-107-course/)** Search, dark mode, diagrams and collapsible self-check answers. How it is built: [build/README.md](build/README.md#website).

## Goal

**Pass the FAA Part 107 Remote Pilot (UAG) knowledge test** comfortably, and keep the knowledge afterwards for real flying.

**The experiment:** can short lessons and a spaced-repetition deck built from primary sources, plus targeted practice exams, beat commercial study apps for passing the test *and* keeping the knowledge afterwards?

## How effectiveness is measured

**Ready to book the test when all three hold:**

- 85% or more on practice exams not seen before, on two attempts in a row
- Chart drills passed on charts not studied before
- Mature-card retention of 90% or more in Anki's statistics

**Course effectiveness, logged in [06-practice-log/](06-practice-log/):**

| Measure | Shows |
|---|---|
| Practice exam scores over time, by ACS area | Which lessons and cards work, and which areas lag |
| Anki retention and total review time | Study cost of the course |
| Final test score against the FAA's published national average | Whether the course beat the typical candidate |
| A fresh practice exam 6 months after the test | Whether the knowledge lasted |

## How it works

- **No question banks in the deck.** Cards teach facts, concepts and skills; practice exams only diagnose gaps.
- **Every card is sourced.** Each one links to its CFR section, AIM paragraph or handbook page, and carries its ACS code.
- **Skills get variety.** Chart-reading and METAR/TAF cards use many different real examples, which matters now that the test can include chart excerpts not in the printed supplement (since 2026-10-26).

See [docs/methodology.md](docs/methodology.md) for the full approach.

## Layout

| Folder | Contents |
|---|---|
| [docs/](docs/) | Methodology, sources, AI use |
| [lessons/](lessons/) | Short lessons with diagrams, one per ACS area: start here |
| `01`–`05` | Cards for each ACS area (Regulations, Airspace, Weather, Loading & Performance, Operations) |
| [06-practice-log/](06-practice-log/) | Practice-exam scores and misses → new cards |
| [build/](build/) | Deck build script and card schema |

## Build

```sh
pip install -r build/requirements.txt
python build/build_deck.py   # → dist/part107.apkg
```

## Status

- [x] Methodology and structure
- [x] Research summaries (now part of the lessons)
- [x] Lessons with diagrams (all five ACS areas)
- [x] First full card set: 330 notes / 348 cards across all five ACS areas, incl. 18 decode cards from real METARs/TAFs
- [ ] Chart image cards (need current sectional files)
- [ ] Practice-exam tracking
- [ ] Test result
- [ ] Six-month retention check

*Study aid only, not legal advice. 14 CFR is authoritative. Lessons drafted with AI assistance; see [docs/ai-use.md](docs/ai-use.md).*
