# Methodology

**Goal:** pass the FAA Part 107 (UAG) knowledge test comfortably and keep the knowledge afterwards, using official sources and spaced repetition instead of memorizing question banks.

## Principles

1. **Understand first, then make cards.** Anki is for retention, not first exposure. Read the lesson in `lessons/`, then the matching section in `research/` and its primary source, before making cards for it.
2. **Official sources only, always linked.** Every card cites a CFR section, a document paragraph, or a page number.
3. **No multiple-choice question banks in the deck.** Recognizing answer strings isn't knowledge. Practice exams stay outside Anki.
4. **Match the card to the kind of knowledge:**

| Knowledge | Example | Note type |
|---|---|---|
| Fact | 400 ft AGL, 10-day reporting | `Fact` (cloze, one fact per card) |
| Concept | Why high density altitude hurts performance | `Concept` (why / what-if + short explanation) |
| Chart skill | Airspace at a point on a sectional | `Chart` (a fresh real chart crop per card) |
| Decode skill | What `BKN008` means | `Decode` (a real METAR/TAF string per card) |

5. **Skills need variety.** Chart and decode cards use many different real examples per skill, so you learn to read charts and reports rather than remember particular cards.

## Workflow (per ACS area, in folder order)

1. **Study:** read the lesson in `lessons/0X-*.md`, then `research/0X-*.md` and the linked primary source for detail.
2. **Card:** write notes in `0X-<area>/cards.yaml`, tagged with ACS code and source.
3. **Build:** `python build/build_deck.py` → import the `.apkg` into Anki.
4. **Review** daily. Unsuspend each area as it's studied.
5. **Diagnose** weekly with a timed practice exam (outside Anki). Log misses in `06-practice-log/`, tag each by ACS code, and turn each miss into 1–2 new cards tagged `from-miss`.

## Ready criteria

- 85%+ on practice exams you haven't seen before, on two consecutive attempts
- Chart drills passed on charts you haven't studied
- Mature-card retention ≥ 90% in Anki stats

## What gets measured (portfolio experiment)

- Practice exam scores over time, by ACS area
- Anki retention and review time
- Final test score vs the FAA's published national average

## Repo layout

```
docs/                     methodology, sources, AI use
lessons/                  short lessons with diagrams by ACS area
research/                 source summaries by ACS area
01-regulations/           cards + images for ACS Area I
02-airspace/              ...Area II (chart crops in charts/)
03-weather/               ...Area III
04-loading-performance/   ...Area IV
05-operations/            ...Area V
06-practice-log/          practice-exam misses → new cards
build/                    deck build script
```
