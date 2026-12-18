# Part 107 Anki

An Anki deck for the FAA Part 107 Remote Pilot (UAG) knowledge test, built from official FAA sources and organized by the [Airman Certification Standards](https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf).

**The experiment:** can a spaced-repetition deck built from primary sources, plus targeted practice exams, beat commercial study apps for passing the test *and* keeping the knowledge afterwards?

## How it works

- **No question banks in the deck.** Cards teach facts, concepts and skills; practice exams only diagnose gaps.
- **Every card is sourced.** Each one links to its CFR section, AIM paragraph or handbook page, and carries its ACS code.
- **Skills get variety.** Chart-reading and METAR/TAF cards use many different real examples, which matters now that the test can include chart excerpts not in the printed supplement (since 2026-10-26).

See [docs/methodology.md](docs/methodology.md) for the full approach.

## Layout

| Folder | Contents |
|---|---|
| [docs/](docs/) | Methodology, sources, AI use |
| [research/](research/) | Source summaries by ACS area: start here |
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
- [x] Research summaries (all five ACS areas)
- [x] First full card set: 330 notes / 348 cards across all five ACS areas, incl. 18 decode cards from real METARs/TAFs
- [ ] Chart image cards (need current sectional files)
- [ ] Practice-exam tracking
- [ ] Test result

*Study aid only, not legal advice. 14 CFR is authoritative. Research drafted with AI assistance; see [docs/ai-use.md](docs/ai-use.md).*
