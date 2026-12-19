# Part 107 Course

Lessons and an Anki deck for passing the FAA Part 107 Remote Pilot (UAG) knowledge test.

## 👉 [Open the course website](https://zakju.github.io/part-107-course/)

The website has the five lessons with diagrams, search, dark mode and self-check questions.

## Goal

**Pass the Part 107 knowledge test** comfortably and keep the knowledge for real flying.

## How to study

1. **Read** a lesson on the [website](https://zakju.github.io/part-107-course/), one per test area: Regulations, Airspace, Weather, Loading and performance, Operations.
2. **Drill** the same area in Anki. Build the deck with `pip install -r build/requirements.txt && python build/build_deck.py`, then import `dist/part107.apkg`.
3. **Check** with a timed practice exam each week and log misses in the [practice log](06-practice-log/README.md).

## How progress is measured

**Ready to book the test** when all three hold: 85% or more on two unseen practice exams in a row, chart drills passed on unseen charts, and 90% or more mature-card retention in Anki.

| Measure | Shows |
|---|---|
| Practice exam scores by test area | Which lessons and cards work |
| Anki retention and review time | How much study the course costs |
| Final test score against the national average | Whether the course beat the typical candidate |
| A fresh practice exam 6 months later | Whether the knowledge lasted |

## In this repository

| Folder | Contents |
|---|---|
| [lessons/](lessons/README.md) | The lessons (the website's source) |
| `01`–`05` | Anki cards for each test area |
| [06-practice-log/](06-practice-log/README.md) | Practice exam scores and misses |
| [docs/](docs/methodology.md) | Methodology, sources, AI use |
| [build/](build/README.md) | Deck and website build |

*Study aid only, not legal advice. 14 CFR is authoritative. Drafted with AI assistance ([docs/ai-use.md](docs/ai-use.md)).*
