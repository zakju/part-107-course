# Methodology

How the course works toward its [goal](../README.md#goal): official sources and spaced repetition instead of memorizing question banks.

## Principles

1. **Understand first, then make cards.** Anki is for retention, not first exposure. Read the lesson in `lessons/` and its primary sources before making cards for it.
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

1. **Study:** read the lesson in `lessons/0X-*.md` and the linked primary sources for detail.
2. **Card:** write notes in `0X-<area>/cards.yaml`, tagged with ACS code and source.
3. **Build:** `python build/build_deck.py` → import the `.apkg` into Anki.
4. **Review** daily. Each ACS area is its own subdeck (`Part 107 Remote Pilot::01 Regulations` …); study the subdeck for the area you've covered.
5. **Diagnose** weekly with a timed practice exam (outside Anki). Log misses in `06-practice-log/`, tag each by ACS code, and turn each miss into 1–2 new cards tagged `from-miss`.

## Ready criteria and measures

See [How progress is measured](../README.md#how-progress-is-measured) in the README.

## The experiment

Can short lessons and a spaced-repetition deck built from primary sources, plus targeted practice exams, beat commercial study apps for passing the test *and* keeping the knowledge afterwards? The measures in the README answer it.

## Open items

- Chart image cards: need crops from current sectional files.
- Practice-exam tracking, the test result and the six-month retention check: not recorded yet.

## Repo layout

```
docs/                     methodology, sources, AI use
lessons/                  short lessons with diagrams by ACS area
01-regulations/           cards + images for ACS Area I
02-airspace/              ...Area II (chart crops in charts/)
03-weather/               ...Area III
04-loading-performance/   ...Area IV
05-operations/            ...Area V
06-practice-log/          practice-exam misses → new cards
build/                    deck build script
```
