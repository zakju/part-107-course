"""Build the website's flashcard page from the same card YAML files as the Anki deck.

This file, site/flashcards.js and site/flashcards.css are shared by the course
websites and kept identical in each repository. Each make_site.py calls write() with
its deck's layout, taken from build_deck.py, so the page groups the cards under the
same subdeck names, in the same order, as the Anki deck. Card types:

  fact     cloze text: one flashcard per cloze number, as in Anki
  concept  prompt / answer
  formula  prompt / formula + example
  decode   raw report + question / answer
  chart    image + question / answer

Fields are HTML, as in Anki. The page is written to <out>/flashcards.md, the cards to
<out>/assets/flashcards.json, and the script and styles to <out>/assets/flashcards/. The
page links them with a content hash (?v=...), so browsers fetch new versions at once
instead of serving cached ones.
"""
import hashlib
import json
import posixpath
import re
import shutil
from pathlib import Path

import yaml

CLOZE = re.compile(r"\{\{c(\d+)::(.*?)(?:::(.*?))?\}\}", re.S)
DATA = "assets/flashcards.json"
MEDIA = "assets/flashcards"

PAGE = """# Flashcards

The same cards as the course's Anki deck, grouped in the same decks, for review in the
browser. Pick the decks to review, recall the answer before revealing it, then mark the card **Again** (it comes back
later in the session) or **Got it**. Nothing is saved between visits: spaced repetition
over weeks is what the Anki deck is for.

{note}

<div id="fc-app" data-src="{src}">
<noscript>The flashcards need JavaScript.</noscript>
</div>

<link rel="stylesheet" href="{css}">
<script src="{js}" defer></script>
"""
SITE = Path(__file__).resolve().parent / "site"  # flashcards.js and flashcards.css


def version(data):
    """Short content hash for cache-busting asset URLs."""
    return hashlib.sha256(data).hexdigest()[:10]


def lesson_for(root, number):
    """The repository path of lessons/<number>-*.md, e.g. "lessons/01-fcc-rules.md"."""
    hits = sorted((Path(root) / "lessons").glob(f"{number}-*.md"))
    if len(hits) != 1:
        raise SystemExit(f"flashcards: expected one lessons/{number}-*.md, found {len(hits)}")
    return hits[0].relative_to(root).as_posix()


def load(path):
    """The notes of one card YAML file."""
    return (yaml.safe_load(Path(path).read_text(encoding="utf-8")) or {}).get("notes") or []


def cloze_cards(text):
    """One (front, back) pair per cloze number, like Anki's cloze note type."""
    numbers = sorted({int(m.group(1)) for m in CLOZE.finditer(text)})

    def render(n, reveal):
        def sub(m):
            if int(m.group(1)) != n:
                return m.group(2)
            if reveal:
                return f'<span class="fc-cloze">{m.group(2)}</span>'
            return f'<span class="fc-cloze">[{m.group(3) or "..."}]</span>'
        return CLOZE.sub(sub, text)

    return [(n, render(n, False), render(n, True)) for n in numbers]


def source_html(note):
    src = str(note.get("source", "")).strip()
    url = note.get("source_url")
    out = f'<a href="{url}">{src}</a>' if url else src
    if note.get("acs"):
        out += f" · ACS {note['acs']}"
    if note.get("pool") and not src.startswith("Pool "):  # some sources already are the pool list
        out += " · Pool " + ", ".join(note["pool"])
    return out


def cards_of(note, card_dir, out):
    kind, extra = note.get("type"), str(note.get("extra") or "").strip()
    if kind == "fact":
        pairs = [(f"{note['id']}-c{n}", f, b) for n, f, b in cloze_cards(str(note["text"]))]
    elif kind == "concept":
        pairs = [(note["id"], note["prompt"], note["answer"])]
    elif kind == "formula":
        back = f'<div class="fc-formula">{note["formula"]}</div>'
        if note.get("example"):
            back += f'<div class="fc-example">{note["example"]}</div>'
        pairs = [(note["id"], note["prompt"], back)]
    elif kind == "decode":
        front = f'<pre class="fc-raw">{note["raw"]}</pre>{note["question"]}'
        pairs = [(note["id"], front, note["answer"])]
    elif kind == "chart":
        image = card_dir / note["image"]
        dest = Path(MEDIA) / image.name
        (out / dest).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(image, out / dest)
        front = f'<img src="{{base}}{image.name}" alt="{note.get("chart", "chart")}">{note["question"]}'
        pairs = [(note["id"], front, note["answer"])]
    else:
        raise SystemExit(f"flashcards: {note.get('id')}: unknown type {kind!r}")
    for cid, front, back in pairs:
        yield {"id": cid, "front": str(front).strip(), "back": str(back).strip(),
               "extra": extra, "source": source_html(note)}


def write(out, decks, note=""):
    """Write the flashcard page and its data. Returns the number of flashcards.

    decks: one dict per Anki subdeck, in deck order, with
      path      subdeck names below the root deck, e.g. ["1 FCC rules", "2 Bands"]
      lesson    the lesson's markdown path in the repository, e.g. "lessons/01-fcc-rules.md"
      notes     the notes in that subdeck, as read from the card YAML
      card_dir  folder that image paths in the notes are relative to
    """
    out = Path(out)
    groups, total = [], 0
    for d in decks:
        cards = [c for n in d["notes"] for c in cards_of(n, Path(d["card_dir"]), out)]
        total += len(cards)
        groups.append({"key": "::".join(d["path"]), "path": list(d["path"]),
                       "lesson": posixpath.join("..", d["lesson"][:-3]) + "/", "cards": cards})
    (out / MEDIA).mkdir(parents=True, exist_ok=True)
    urls = {}
    for name in ("flashcards.js", "flashcards.css"):
        shutil.copy2(SITE / name, out / MEDIA / name)
        urls[name] = f"../{MEDIA}/{name}?v={version((SITE / name).read_bytes())}"
    payload = json.dumps({"media": f"../{MEDIA}/", "groups": groups}, ensure_ascii=False)
    (out / DATA).write_text(payload, encoding="utf-8")
    (out / "flashcards.md").write_text(PAGE.format(
        note=note.strip(), src=f"../{DATA}?v={version(payload.encode())}",
        js=urls["flashcards.js"], css=urls["flashcards.css"]), encoding="utf-8")
    return total
