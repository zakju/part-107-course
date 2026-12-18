#!/usr/bin/env python3
"""Build the Part 107 Anki deck from the cards.yaml files in each ACS area folder.

Usage:  python build/build_deck.py [--out part107.apkg]

Each note needs a stable `id` so edits update the card in Anki instead of creating
a duplicate. See build/README.md for the schema.
"""
import argparse
import sys
from pathlib import Path

import genanki
import yaml

ROOT = Path(__file__).resolve().parent.parent
# Folder -> subdeck name. Each area is its own subdeck under the parent deck.
AREAS = {
    "01-regulations": "01 Regulations",
    "02-airspace": "02 Airspace",
    "03-weather": "03 Weather",
    "04-loading-performance": "04 Loading and Performance",
    "05-operations": "05 Operations",
}
DECK_ID = 1_710_700_107_000  # fixed forever; area subdecks use DECK_ID + 1..5
DECK_NAME = "Part 107 Remote Pilot"

CSS = """
.card { font-family: -apple-system, Roboto, sans-serif; font-size: 20px;
        text-align: left; color: #1a1a1a; background: #fff; line-height: 1.4; }
.nightMode .card, .night_mode .card { color: #eee; background: #1e1e1e; }
.cloze { font-weight: bold; color: #0a58ca; }
.nightMode .cloze { color: #6ea8fe; }
.extra { margin-top: 1em; font-size: 0.9em; }
.src { margin-top: 1.2em; font-size: 0.75em; opacity: 0.75; }
.src a { color: inherit; }
img { max-width: 100%; }
pre { white-space: pre-wrap; font-size: 0.95em; }
"""

SRC_HTML = (
    '<div class="src">{{#Source}}Source: '
    '{{#SourceURL}}<a href="{{SourceURL}}">{{/SourceURL}}{{Source}}'
    "{{#SourceURL}}</a>{{/SourceURL}}{{/Source}}"
    "{{#ACS}} · ACS {{ACS}}{{/ACS}}</div>"
)
COMMON = ["Extra", "Source", "SourceURL", "ACS"]

MODELS = {
    "fact": genanki.Model(
        1_710_700_107_001,
        "P107 Fact (cloze)",
        fields=[{"name": "Text"}] + [{"name": f} for f in COMMON],
        templates=[{
            "name": "Cloze",
            "qfmt": "{{cloze:Text}}",
            "afmt": "{{cloze:Text}}<div class='extra'>{{Extra}}</div>" + SRC_HTML,
        }],
        css=CSS,
        model_type=genanki.Model.CLOZE,
    ),
    "concept": genanki.Model(
        1_710_700_107_002,
        "P107 Concept",
        fields=[{"name": "Prompt"}, {"name": "Answer"}] + [{"name": f} for f in COMMON],
        templates=[{
            "name": "Concept",
            "qfmt": "{{Prompt}}",
            "afmt": "{{FrontSide}}<hr id=answer>{{Answer}}"
                    "<div class='extra'>{{Extra}}</div>" + SRC_HTML,
        }],
        css=CSS,
    ),
    "chart": genanki.Model(
        1_710_700_107_003,
        "P107 Chart",
        fields=[{"name": "Image"}, {"name": "Question"}, {"name": "Answer"},
                {"name": "Chart"}] + [{"name": f} for f in COMMON],
        templates=[{
            "name": "Chart",
            "qfmt": "{{Image}}<div>{{Question}}</div>",
            "afmt": "{{FrontSide}}<hr id=answer>{{Answer}}"
                    "<div class='extra'>{{Extra}}</div>"
                    "<div class='src'>Chart: {{Chart}}</div>" + SRC_HTML,
        }],
        css=CSS,
    ),
    "decode": genanki.Model(
        1_710_700_107_004,
        "P107 Decode",
        fields=[{"name": "Raw"}, {"name": "Question"}, {"name": "Answer"},
                {"name": "Origin"}] + [{"name": f} for f in COMMON],
        templates=[{
            "name": "Decode",
            "qfmt": "<pre>{{Raw}}</pre><div>{{Question}}</div>",
            "afmt": "{{FrontSide}}<hr id=answer>{{Answer}}"
                    "<div class='extra'>{{Extra}}</div>"
                    "<div class='src'>Report: {{Origin}}</div>" + SRC_HTML,
        }],
        css=CSS,
    ),
}

# Fields per type, in model order (excluding the common ones).
TYPE_FIELDS = {
    "fact": ["text"],
    "concept": ["prompt", "answer"],
    "chart": ["image", "question", "answer", "chart"],
    "decode": ["raw", "question", "answer", "origin"],
}


def tag(s: str) -> str:
    return s.strip().replace(" ", "_")


def load_notes(area: str, errors: list) -> list:
    path = ROOT / area / "cards.yaml"
    if not path.exists():
        return []
    data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    notes = data.get("notes") or []
    for n in notes:
        n["_area"] = area
        n["_file"] = path.relative_to(ROOT)
    return notes


def build(out: Path) -> int:
    decks = [genanki.Deck(DECK_ID, DECK_NAME)]  # parent, so it exists even if empty
    media, errors, seen = [], [], set()
    count = 0

    for i, (area, sub) in enumerate(AREAS.items(), start=1):
        deck = genanki.Deck(DECK_ID + i, f"{DECK_NAME}::{sub}")
        decks.append(deck)
        for n in load_notes(area, errors):
            where = f"{n['_file']} id={n.get('id')!r}"
            ntype = n.get("type")
            if ntype not in MODELS:
                errors.append(f"{where}: unknown type {ntype!r}")
                continue
            if not n.get("id"):
                errors.append(f"{where}: missing id")
                continue
            if n["id"] in seen:
                errors.append(f"{where}: duplicate id")
                continue
            seen.add(n["id"])
            if not n.get("source") or not n.get("acs"):
                errors.append(f"{where}: every note needs `source` and `acs`")
                continue

            fields = []
            for f in TYPE_FIELDS[ntype]:
                val = n.get(f)
                if val is None:
                    errors.append(f"{where}: missing field `{f}`")
                    break
                if f == "image":
                    img = ROOT / area / val
                    if not img.exists():
                        errors.append(f"{where}: image not found {img}")
                        break
                    media.append(str(img))
                    val = f'<img src="{img.name}">'
                fields.append(str(val))
            else:
                if ntype == "fact" and "{{c1::" not in fields[0]:
                    errors.append(f"{where}: fact text needs a {{{{c1::...}}}} cloze")
                    continue
                fields += [str(n.get("extra", "")), str(n["source"]),
                           str(n.get("source_url", "")), str(n["acs"])]
                tags = [f"ACS::{tag(n['acs'])}", f"type::{ntype}",
                        f"area::{area}"] + [tag(t) for t in n.get("tags", [])]
                deck.add_note(genanki.Note(
                    model=MODELS[ntype], fields=fields, tags=tags,
                    guid=genanki.guid_for("p107", n["id"]),
                ))
                count += 1

    if errors:
        print("Build failed:\n  " + "\n  ".join(errors), file=sys.stderr)
        return 1
    pkg = genanki.Package(decks)
    pkg.media_files = media
    pkg.write_to_file(out)
    print(f"Wrote {count} notes to {out}")
    return 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", type=Path, default=ROOT / "dist" / "part107.apkg")
    args = ap.parse_args()
    args.out.parent.mkdir(parents=True, exist_ok=True)
    sys.exit(build(args.out))
