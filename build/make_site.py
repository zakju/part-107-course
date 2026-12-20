"""Assemble the website source for MkDocs from the repository's markdown.

The repository's markdown stays the single source. This script copies the pages the
site shows into build/site_src/ (gitignored) and adapts them for MkDocs:

- links to files the site doesn't include (cards, area folders, ...) point to GitHub
- links to a folder point to that folder's README
- links to the website itself (SITE) become relative, so pages generated only for the
  site (such as the Flashcards page) can be linked from markdown that also reads on GitHub
- the lessons overview (lessons/README.md) is the home page, shown without the page
  table of contents; the repository README is not part of the site
- lines marked <!-- repo-only --> (such as the link to the website itself) are dropped
- <details> answer blocks become collapsible admonitions
- the practice pages' scripts (practice/*.js) and chart images (practice/charts/) are copied next to them
- the cards become the Flashcards page (build/flashcards.py)

Then run:  mkdocs build   (or mkdocs serve for a live preview)
"""
import posixpath
import re
import shutil
from pathlib import Path

import flashcards
from build_deck import AREAS

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "build" / "site_src"
REPO = "https://github.com/zakju/part-107-course"
SITE = "https://zakju.github.io/part-107-course/"

HOME = "lessons/README.md"  # becomes the site's index.md
HOME_META = "---\nhide:\n  - toc\n---\n\n"
PAGES = [
    "lessons/*.md",
    "practice/*.md",
    "docs/*.md",
    "build/README.md",
]
ASSETS = ["lessons/images/*.svg", "practice/*.js", "practice/charts/*.jpg"]

LINK = re.compile(r"(\]\()([^)\s]+)(\))")
DETAILS = re.compile(
    r"<details><summary>(.*?)</summary>\s*\n(.*?)\n\s*</details>", re.S
)


def site_files():
    files = []
    for pattern in PAGES:
        files += sorted(ROOT.glob(pattern))
    return {p.relative_to(ROOT).as_posix() for p in files}


def dest_of(page):
    return "index.md" if page == HOME else page


def site_page(url):
    """Source file of a page on the website, e.g. SITE + 'flashcards/' -> 'flashcards.md'."""
    path, _, anchor = url[len(SITE):].partition("#")
    path = path.strip("/")
    return (f"{path}.md" if path else "index.md"), anchor


def rewrite_link(target, page, pages):
    if target.startswith(SITE):
        dest, anchor = site_page(target)
        rel = posixpath.relpath(dest, posixpath.dirname(dest_of(page)) or ".")
        return rel + (f"#{anchor}" if anchor else "")
    if re.match(r"[a-z]+:", target) or target.startswith("#"):
        return target
    path, _, anchor = target.partition("#")
    resolved = posixpath.normpath(posixpath.join(posixpath.dirname(page), path))
    if (ROOT / resolved).is_dir():
        readme = posixpath.join(resolved, "README.md")
        if readme in pages:
            resolved = readme
        else:
            return f"{REPO}/tree/main/{resolved}" + (f"#{anchor}" if anchor else "")
    if resolved in pages or any(Path(resolved).match(a) for a in ASSETS):
        rel = posixpath.relpath(dest_of(resolved), posixpath.dirname(dest_of(page)) or ".")
        return rel + (f"#{anchor}" if anchor else "")
    return f"{REPO}/blob/main/{resolved}" + (f"#{anchor}" if anchor else "")


def details_to_admonition(match):
    title, body = match.group(1).strip(), match.group(2).strip("\n")
    # Straight quotes would end the admonition title early; use curly ones.
    title = re.sub(r'"([^"]*)"', "\u201c\\1\u201d", title)
    indented = "\n".join(("    " + line) if line.strip() else "" for line in body.splitlines())
    return f'??? success "{title}"\n\n{indented}\n'


def flashcard_decks():
    """The Anki deck's subdecks (build_deck.AREAS), in deck order, for the Flashcards page."""
    return [{"path": [name], "lesson": flashcards.lesson_for(ROOT, area[:2]),
             "notes": flashcards.load(ROOT / area / "cards.yaml"), "card_dir": ROOT / area}
            for area, name in AREAS.items()]


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    pages = site_files()
    for page in sorted(pages):
        text = (ROOT / page).read_text(encoding="utf-8")
        text = LINK.sub(lambda m: m.group(1) + rewrite_link(m.group(2), page, pages) + m.group(3), text)
        text = DETAILS.sub(details_to_admonition, text)
        text = "\n".join(l for l in text.split("\n") if not l.rstrip().endswith("<!-- repo-only -->"))
        if page == HOME:
            text = HOME_META + text
        dest = OUT / dest_of(page)
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(text, encoding="utf-8")
    for pattern in ASSETS:
        for src in ROOT.glob(pattern):
            dest = OUT / src.relative_to(ROOT)
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dest)
    (OUT / "stylesheets").mkdir(exist_ok=True)
    shutil.copy2(ROOT / "build" / "site" / "extra.css", OUT / "stylesheets" / "extra.css")
    shutil.copy2(ROOT / "build" / "site" / "flashcards.css", OUT / "stylesheets" / "flashcards.css")
    (OUT / "javascripts").mkdir(exist_ok=True)
    shutil.copy2(ROOT / "build" / "site" / "flashcards.js", OUT / "javascripts" / "flashcards.js")
    n = flashcards.write(OUT, flashcard_decks())
    print(f"{n} flashcards written to {OUT.relative_to(ROOT)}/flashcards.md")
    print(f"{len(pages)} pages written to {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
