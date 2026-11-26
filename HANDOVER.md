# Handover

Last updated: 2026-11-26. Read this first when resuming, then `PROGRESS.md` and `VERSIONS.md` (git log is the source of truth).

## Project
Learning Java + Selenium to become an SDET. Root: `/usr/local/google/home/pkankati/Downloads/red/sdet-explainer`
(git, remote `origin` = github.com/prasanthkankati/sdet-explainer, branch `main`, GitHub Pages deploys `./site`).
- Static site: `site/index.html`; chapter list and status in `site/topics.js`; chapters in `site/topics/`.
- Tracker: `PROGRESS.md`. Release ledger + tags: `VERSIONS.md`.
- Agent rule with the full writing standard: `~/.gemini/config/rules/sdet-explainer-project.md`.

## Current state (v5.9.2)
- Manual 15/15, Java 30/30 (+9 new Java chapters drafted in the separate staging copy, not published), Selenium 48/93.
- Selenium S1-S4 complete; S5.1 Finding Elements published 2026-11-26 in the new depth standard (its question bank
  `interview-sel-5-1-qa.html` is an older draft and must be rewritten to match before linking).
- Uncommitted drafts from 2026-11-25 still in the working tree (do not stage them by accident): 5.3, 5.5, 5.6, 6.2,
  6.5 chapter drafts, rewrites of 6.1 and 6.6, banks 5.1/5.5/5.6/6.2/6.5. Review each against the depth standard
  before publishing.

## Writing standard (user, mandatory; full text in the agent rule)
- The site is the reader's only resource: basics to advanced, every term explained where it first appears, the
  reader's next question answered in the text, no external lookup needed.
- No real-life analogies. One complete runnable program per chapter, run for real; "What it prints" copied from the run.
- Types/ways: list all first, then explain each. Comparisons as tables plus prose for every row. Exceptions with
  cause and fix. Key logic points proven in the output.
- Default: draft in chat, publish after "post it". When the user says to commit/push directly, do so.

## Running chapter programs locally
- Chrome is installed (`/usr/bin/google-chrome`); JDK in `/usr/local/buildtools/java/jdk`.
- Maven resolves through Corp Airlock; the newest Selenium may not be there yet (4.52.0 works, 4.54.0 did not).

## Next steps
1. Rewrite the S5.1 question bank to match the new chapter and link it with a `qa-chip`.
2. Continue S5/S6 in order (5.3 Typing next), one chapter at a time, in the depth standard.
