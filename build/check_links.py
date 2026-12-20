#!/usr/bin/env python3
"""Check that every relative link in the repository's markdown files resolves.

Checks links to files and folders, and #anchors on markdown headings, the way
GitHub renders them. Web links (https://...) are not checked. Exits with 1 and
lists every broken link if any are found.

Usage:  python build/check_links.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {".git", "site", "site_src", "dist", "output", "node_modules"}
LINK = re.compile(r"\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)|(?:src|href)=\"([^\"]+)\"")
FENCE = re.compile(r"^(```|~~~).*?^\1", re.S | re.M)


def slug(heading):
    """GitHub's anchor for a heading."""
    text = re.sub(r"<[^>]+>", "", heading).strip().lower()
    text = re.sub(r"[`*_\[\]()]", "", text)
    text = re.sub(r"[^\w\- ]", "", text)
    return text.replace(" ", "-")


def anchors(path, cache={}):
    if path not in cache:
        found, seen = set(), {}
        for line in FENCE.sub("", path.read_text(encoding="utf-8")).splitlines():
            m = re.match(r"#{1,6}\s+(.*?)\s*#*\s*$", line)
            if m:
                s = slug(m.group(1))
                n = seen.get(s, 0)
                seen[s] = n + 1
                found.add(s if n == 0 else f"{s}-{n}")
            found.update(re.findall(r"(?:id|name)=\"([\w-]+)\"", line))
        cache[path] = found
    return cache[path]


def main():
    problems = []
    for md in sorted(ROOT.rglob("*.md")):
        if SKIP & set(md.relative_to(ROOT).parts):
            continue
        text = FENCE.sub("", md.read_text(encoding="utf-8"))
        for m in LINK.finditer(text):
            target = m.group(1) or m.group(2)
            if re.match(r"[a-z][a-z0-9+.-]*:", target):
                continue
            path, _, frag = target.partition("#")
            dest = (md.parent / path).resolve() if path else md
            where = md.relative_to(ROOT).as_posix()
            if not dest.exists():
                problems.append(f"{where}: {target} (no such file)")
            elif frag and dest.suffix == ".md" and frag not in anchors(dest):
                problems.append(f"{where}: {target} (no such heading)")
    for p in problems:
        print(p)
    print(f"{len(problems)} broken link(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
