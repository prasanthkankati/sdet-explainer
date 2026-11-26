# Handover

Last updated: 2026-11-26. Read this first when resuming, then `PROGRESS.md` and `VERSIONS.md` (git log is the source of truth).

## Project
Learning Java + Selenium to become an SDET. Root: `/usr/local/google/home/pkankati/Downloads/red/sdet-explainer`
(git, remote `origin` = github.com/prasanthkankati/sdet-explainer, branch `main`, GitHub Pages deploys `./site`).
- Static site: `site/index.html`; chapter list and status in `site/topics.js`; chapters in `site/topics/`.
- Tracker: `PROGRESS.md`. Release ledger + tags: `VERSIONS.md`.
- Agent rule with the full writing standard: `~/.gemini/config/rules/sdet-explainer-project.md`.

## Current state (v5.9.15, paused 2026-11-26 evening; all commits local, nothing pushed)
- Manual 15/15, Java 30/30, Selenium 58/93. S1-S7 complete.
- Published today in the depth standard (real run + four-reviewer loop): 5.1, 5.3, 5.5, 5.6, 5.7, 6.2, 6.4, 6.5, 7.1, 7.5, 7.6.
- Site fixes today: overflow CSS (all pages), focus mode (Alt+F), no intro when returning home from a chapter,
  TestNG/Playwright script crash fixed (0 JS errors on 190 pages), stray BOM text removed, 6.3 method name fixed.
- Still uncommitted from 2026-11-25 (do not stage by accident): rewrites of 6.1 and 6.6, and old question-bank drafts
  interview-sel-5-1/5-5/5-6/6-2/6-5. The 5.1-5.7 and 6.x banks must be rewritten to match the new chapters before linking.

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
1. S8 Actions: 8.3 and 8.4 (planned), then S9-S17, same pipeline: writer (real run) -> four reviewers -> fixer -> publish.
2. Review loop for the 6.1 and 6.6 rewrites from 2026-11-25.
3. Rewrite question banks for the chapters published today and link them with `qa-chip`.
Tools used: scratch Selenium 4.52 jars + publish.py / LayoutCheck / ConsoleCheck in the agent scratch folder.
