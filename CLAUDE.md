# Part 107 Course: Instructions for Claude

Lessons and an Anki deck for the FAA Part 107 Remote Pilot knowledge test, organized by the Airman Certification Standards (ACS) areas. The structure is set by the study goals, not the engineering methodology of the project repositories.

## Working rules

- **Commits:** author `zakju <366307772+zakju@users.noreply.github.com>`; end every commit message with `Co-authored-by: Claude <noreply@anthropic.com>`.
- **Pushing:** commit locally, then wait. When the owner says "push", push the commits straight to `main`, with no pull request and no manual merge, so the site deploys. (Owner's decision, 2026-12-20; it replaced pushing a branch and opening a pull request for the owner to merge.)
- **Records are the owner's:** log only what the owner reported or what a source states. Never fill in practice-exam scores, test results or retention figures that weren't given; write "Not recorded" instead.
- **Decisions change:** when the owner revises a decision, update every place that states it and note what it replaced. Don't add tools, topics or options the owner hasn't considered.

## Writing

- **No first person** anywhere in the repository (no "I", "my", "we", "our"). Write in plain, professional third person.
- **One fact, one place:** state each fact once and link to it elsewhere; avoid repeating content across files.
- **Cite sources** for every lesson and card, using [docs/sources.md](docs/sources.md).
- Before committing, check that every relative link resolves (`python build/check_links.py`) and that no file contradicts another.

## Publishing safely

The repository is public, so nothing goes in that could be used against the owner or the project:

- No FAA registration, Remote ID or certificate numbers, account names, addresses, locations or other personal information
  - Exception (owner's decision, 2026-12-20): the "free resource" note on the website's home page (`lessons/README.md`) credits the owner by the GitHub handle `zakju`. This applies to that note only; it replaced the anonymous "its author".
- Third-party material is linked, not copied, unless it is a U.S. government work or its license allows it: public domain, CC0, CC BY or CC BY-SA for content; MIT, BSD, Apache or similar for code, with the source credited. Non-commercial (NC) or no-derivatives (ND) material is linked only
- Original content is licensed CC BY-SA 4.0 and code MIT; see [LICENSE-CONTENT](LICENSE-CONTENT) and [LICENSE](LICENSE). (Owner's decision, 2026-12-20, so the courses are free and open and can reuse other open material; it replaced CC BY-NC-ND 4.0.)

## Repository-specific rules

- **Anki folder:** The area card folders live in `anki/`, e.g. `anki/01-regulations/`; the build scripts read them from there, and no deck sources sit in the repository root. This is the standard layout for every course repository, including new ones (owner's decision, 2026-12-20; it replaced card folders in the root).
- **Official sources first:** 14 CFR Part 107, the ACS and FAA publications are the primary sources; link them on the cards and in the lessons.
- **No multiple-choice question banks in the deck;** recognizing answer strings isn't knowledge, so practice exams stay outside Anki.
- **Cards** live in each area's `anki/0X-<area>/cards.yaml`, tagged with an ACS code and a source; `build/build_deck.py` builds the deck.
