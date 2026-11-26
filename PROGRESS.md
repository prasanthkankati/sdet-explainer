# Progress Tracker (Current Version: `v5.9.11`)

See [VERSIONS.md](VERSIONS.md) for the full Source Version Management (SVM) release ledger and Git tags.

## Selenium / UI Automation Track: 55 of 93 Published (27 Story-Format + 27 Question Banks) — Redesigned Syllabus (S1–S17)
Full plan: Selenium every component every way (S1–S11), Framework design & code quality (S12–S13), Build & run (S14), Grid/Docker/parallel (S15), CI/CD (S16), Strategy & hybrid (S17). All 93 chapters are listed in `site/topics.js` (25 `done`, 68 `planned`, shown greyed in the doctree). Existing 25 pages are mapped to the new numbering and will be republished in the story format (commented program + Code details explained + all-the-ways sections).
- **S1 Platform & Protocol (5):** 1.1 ✓ · 1.2 ✓ · 1.3 ✓ · 1.4 ✓ · 1.5 ✓ — all in story format + 30-Q banks
- **S2 Project Setup & Structure (6):** 2.1 ✓ · 2.2 ✓ · 2.3 ✓ · 2.4 ✓ · 2.5 ✓ · 2.6 ✓ — all in story format + 30-Q banks
- **S3 Launching & Configuring the Driver (7):** 3.1–3.7 ✓ — all in story format + 30-Q banks
- **S4 Locators (9):** 4.1–4.9 ✓ — all in story format + 30-Q banks
- **S5 Element Interaction (7):** 5.1 ✓ (basics-to-advanced rewrite, 2026-11-26; bank pending) · 5.2 ✓ · 5.3 ✓ · 5.4 ✓ · 5.5 ✓ · 5.6 ✓ · 5.7 ✓
- **S6 Browser Interaction (6):** 6.1 ✓ · 6.2 ✓ · 6.3 ✓ · 6.4 ✓ · 6.5 ✓ · 6.6 ✓
- **S7 Synchronisation (6):** 7.1 · 7.2 ✓ · 7.3 ✓ · 7.4 ✓ · 7.5 · 7.6
- **S8 Actions (4):** 8.1 ✓ · 8.2 ✓ · 8.3 · 8.4
- **S9 JavaScript & Shadow DOM (3)** · **S10 BiDi/CDP (4):** 10.1 ✓ · 10.3 ✓ · **S11 Exceptions/Debugging/Migration (4):** 11.2 ✓
- **S12 Framework Design (8):** 12.1 ✓ · **S13 Code Quality (4)** · **S14 Build & Run (5)** · **S15 Grid/Docker (5):** 15.1 ✓ · **S16 CI/CD (6)** · **S17 Strategy (4)**

## Manual Testing Track: 100% Complete (15/15 Concept Pages + 15 Question Banks = 525 Questions!)
- **M1 (1.1&ndash;1.4):** Done + 140 Q&amp;As (`v1.1.0`–`v1.3.0`)
- **M2 (2.1&ndash;2.3):** Done + 105 Q&amp;As (`v1.6.0`)
- **M3 (3.1&ndash;3.3):** Done + 105 Q&amp;As (`v1.8.0`)
- **M4 (4.1&ndash;4.3):** Done + 105 Q&amp;As (`v1.8.0`)
- **M5 (5.1&ndash;5.2):** Done + 70 Q&amp;As (`v1.8.0`)

## Java Track: 100% Complete (30/30 Pages Republished — Story Format: One Program + Commented Code + Code Details Explained + 30 Connected Question Banks = 679 Questions!)
- **J1. JVM Architecture &amp; Memory Internals (`1.1`&ndash;`1.4`):** `java-jdk-jre-jvm.html`, `java-jvm-architecture.html`, `java-stack-vs-heap.html`, `java-metaspace-jit-gc.html`
- **J2. Core Java Fundamentals (`2.1`&ndash;`2.6`):** `java-program-structure-main.html`, `java-variables-primitives-casting.html`, `java-wrapper-autoboxing-cache.html`, `java-operators-control-flow-loops.html`, `java-arrays-1d-2d-dataprovider.html`, `java-methods-parameters-varargs.html`
- **J3. Strings &amp; Text Manipulation (`3.1`&ndash;`3.3`):** `java-string-immutability-pool.html`, `java-string-stringbuilder-stringbuffer.html`, `java-string-methods-regex.html`
- **J4. Object-Oriented Programming (`4.1`&ndash;`4.7`):** `java-object.html`, `java-constructors-chaining-singleton.html`, `java-access-modifiers-encapsulation.html`, `java-keywords-static-final-this-super.html`, `java-inheritance-vs-composition.html`, `java-polymorphism-overloading-overriding.html`, `java-abstraction-abstract-interface.html`
- **J5. Collections, Generics &amp; Streams (`5.1`&ndash;`5.6`):** `java-collections-hierarchy-generics.html`, `java-list-arraylist-linkedlist.html`, `java-set-hashset-linkedhashset-treeset.html`, `java-map-hashmap-internals.html`, `java-sorting-comparable-comparator-iterators.html`, `java-lambdas-streams-optional.html`
- **J6. Exceptions, File I/O &amp; Multithreading (`6.1`&ndash;`6.4`):** `java-exception-hierarchy.html`, `java-try-catch-finally-resources.html`, `java-file-io-properties-json-poi.html`, `java-multithreading-threadlocal.html`

## Next Up: TypeScript / JavaScript (`TS1`&ndash;`TS4`) &amp; Playwright (`P1`&ndash;`P5`)

## Published Topic & Question Bank Pages (17 Pages Live &middot; 245 Interview Questions)

| # | Version | Date | Track | Topic | File | Status |
|---|---|---|---|---|---|---|
| 1 | `v1.1.0` | 2026-11-13 | Java | Object (Selenium + Interview Edition) | `site/topics/java-object.html` | Done (Republished) |
| 2 | `v1.0.0` | 2026-11-12 | Java | JDK vs JRE vs JVM | `site/topics/java-jdk-jre-jvm.html` | Done (v1 format — queued for v2 upgrade) |
| 3 | `v1.0.0` | 2026-11-12 | Java | JVM Architecture and Memory Areas | `site/topics/java-jvm-architecture.html` | Done (v1 format — queued for v2 upgrade) |
| 4 | `v1.3.0` | 2026-11-13 | Manual | 1.1 Verification vs Validation (Static vs Dynamic) | `site/topics/manual-m1-1-static-dynamic.html` | Done |
| 5 | `v1.1.0` | 2026-11-13 | Interview | M1.1 Q&A: Verification vs Validation (35 Questions) | `site/topics/interview-m1-1-qa.html` | Done |
| 6 | `v1.3.0` | 2026-11-13 | Manual | 1.2 SDLC Models (Waterfall, V-Model, Iterative, Spiral, Agile) | `site/topics/manual-m1-2-sdlc-models.html` | Done (with Pipeline & V-Model Diagrams) |
| 7 | `v1.1.0` | 2026-11-13 | Interview | M1.2 Q&A: SDLC Models (35 Questions) | `site/topics/interview-m1-2-qa.html` | Done |
| 8 | `v1.3.0` | 2026-11-13 | Manual | 1.3 STLC: All 6 Phases, Entry & Exit Criteria, RTM | `site/topics/manual-m1-3-stlc-phases.html` | Done (with 6-Phase Diagram & RTM/Broken Build Props) |
| 9 | `v1.1.0` | 2026-11-13 | Interview | M1.3 Q&A: STLC Phases & RTM (35 Questions) | `site/topics/interview-m1-3-qa.html` | Done |
| 10 | `v1.3.0` | 2026-11-13 | Manual | 1.4 The 7 Testing Principles & Shift-Left Testing | `site/topics/manual-m1-4-testing-principles.html` | Done |
| 11 | `v1.1.0` | 2026-11-13 | Interview | M1.4 Q&A: 7 Testing Principles & Shift-Left (35 Questions) | `site/topics/interview-m1-4-qa.html` | Done |
| 12 | `v1.6.0` | 2026-11-13 | Manual | 2.1 Levels of Testing: Unit, Integration, System & UAT | `site/topics/manual-m2-1-test-levels.html` | Done (with 4-Level Pipeline & Stub/Driver Trace) |
| 13 | `v1.6.0` | 2026-11-13 | Interview | M2.1 Q&A: Levels of Testing — Unit, Integration, System & UAT (35 Questions) | `site/topics/interview-m2-1-qa.html` | Done |
| 14 | `v1.6.0` | 2026-11-13 | Manual | 2.2 Functional Testing: Smoke vs Sanity & Regression vs Retesting | `site/topics/manual-m2-2-functional-testing-types.html` | Done (with Build Drop Pipeline & TestNG Groups) |
| 15 | `v1.6.0` | 2026-11-13 | Interview | M2.2 Q&A: Smoke vs Sanity & Regression vs Retesting (35 Questions) | `site/topics/interview-m2-2-qa.html` | Done |
| 16 | `v1.6.0` | 2026-11-13 | Manual | 2.3 Non-Functional Testing: Performance, Security, Usability & Compatibility | `site/topics/manual-m2-3-non-functional-testing.html` | Done (with 5-Performance Pipeline & SLA/a11y Trace) |
| 17 | `v1.6.0` | 2026-11-13 | Interview | M2.3 Q&A: Non-Functional Testing (35 Questions) | `site/topics/interview-m2-3-qa.html` | Done |

---

## Next Up in Syllabus
- **Manual Section M3 (`Test Design Techniques & Artifacts`):**
  - `3.1 Black-Box Techniques: Equivalence Partitioning & Boundary Value Analysis` + `interview-m3-1-qa.html` (35+ Qs)
  - `3.2 Decision Table, State Transition & Use Case Testing` + `interview-m3-2-qa.html` (35+ Qs)
  - `3.3 Test Strategy vs Test Plan, Test Scenario vs Test Case & RTM` + `interview-m3-3-qa.html` (35+ Qs)

---

## Feature & Build Version Log
- **2026-11-26 (`v5.9.11`):** Published **Selenium 6.5 Cookies & Web Storage** in the 5.1 depth standard: one program run for real (Selenium 4.52.0, Chrome 158 headless), four-agent review (beginner reader, understanding check, thinker, practical SDET) applied.
- **2026-11-26 (`v5.9.10`):** Published **Selenium 6.2 Windows & Tabs** in the 5.1 depth standard: one program run for real (Selenium 4.52.0, Chrome 158 headless), four-agent review (beginner reader, understanding check, thinker, practical SDET) applied.
- **2026-11-26 (`v5.9.9`):** Published **Selenium 6.4 Alerts** in the 5.1 depth standard: one program run for real (Selenium 4.52.0, Chrome 158 headless), four-agent review (beginner reader, understanding check, thinker, practical SDET) applied.
- **2026-11-26 (`v5.9.8`):** **No intro animation when returning home from a chapter.** Tapping the logo, pressing Alt+H, Back or any home link on a chapter page now shows the home page directly; a direct visit or reload of the home page still plays the intro. Also fixed 6.3: the real method is `setUnhandledPromptBehaviour` (British spelling).
- **2026-11-26 (`v5.9.7`):** Published **Selenium 5.7 Files: Upload & Download** in the 5.1 depth standard: one program run for real (Selenium 4.52.0, Chrome 158 headless), four-agent review (beginner reader, understanding check, thinker, practical SDET) applied.
- **2026-11-26 (`v5.9.6`):** Published **Selenium 5.6 Checkboxes, Radios, Toggles, Sliders & Date Pickers** in the 5.1 depth standard: one program run for real (Selenium 4.52.0, Chrome 158 headless), four-agent review (beginner reader, understanding check, thinker, practical SDET) applied.
- **2026-11-26 (`v5.9.5`):** Published **Selenium 5.3 Typing** in the 5.1 depth standard: one program run for real (Selenium 4.52.0, Chrome 158 headless), four-agent review (beginner reader, understanding check, thinker, practical SDET) applied.
- **2026-11-26 (`v5.9.4`):** Published **Selenium 5.5 Dropdowns** in the 5.1 depth standard: one program run for real (Selenium 4.52.0, Chrome 158 headless), four-agent review (beginner reader, understanding check, thinker, practical SDET) applied.
- **2026-11-26 (`v5.9.3`):** **Focus mode on chapter pages:** after 4 seconds without scrolling, mouse movement, typing or touch, the navbar, doctree and "On this page" column fade out so only the page remains; any interaction brings them back instantly. It does not hide while the pointer or keyboard focus is on those panels, while search or the mobile drawer is open, or while text is selected. `Alt+F` turns it off/on (remembered). Layout does not move. Tested headless at 1920 and 430 px.
- **2026-11-26 (`v5.9.2`):** Published **Selenium 5.1 Finding Elements** in the new basics-to-advanced depth standard: DOM and document order, WebElement as a W3C element reference, `SearchContext` (what it declares, who implements it, wire endpoints), `findElement` and `findElements` in detail, acting on one vs many, all six loop styles, driver vs element scope (`.//` trap), implicit-wait timing, exceptions table, framework helpers; one 16-step program run for real (Selenium 4.52.0, Chrome 158 headless), reviewed by four agents (beginner reader, understanding check, thinker, practical SDET) and fixed. Site-wide CSS fix: tables and long code no longer overflow the reading column (verified on all 188 pages at 1920, 1366 and 430 px). Question bank S5.1 pending rewrite.
- **2026-11-25 (`v5.9.1`):** Published **Selenium S3 + S4 complete (16 chapters)**: 3.1 constructors & lifecycle, 3.2 Options (10 ways), 3.3 Service classes, 3.4 Capabilities, 3.5 RemoteWebDriver, 3.6 Driver factory styles (8 ways, parallel proof), 3.7 Timeouts & page load strategy (measured); 4.1 By strategies, 4.2–4.3 CSS L1/L2, 4.4–4.6 XPath L1/axes/advanced, 4.7 Relative locators, 4.8 Locator code styles (10 ways), 4.9 Hard cases & TableHelper — plus **16 question banks (480 Q&As)** under `I-SEL3`/`I-SEL4`. Cache `?v=5.9.1`.
- **2026-11-25 (`v5.9.0`):** Published **Selenium S1 + S2 complete (11 chapters)** in the story format — 1.2 W3C protocol trace, 1.3 browser drivers, 1.4 driver resolution (all 5 ways), 1.5 Selenium IDE, 2.1 toolchain, 2.2 Maven, 2.3 Gradle, 2.4 project structure, 2.5 first script, 2.6 TestNG & JUnit 5 runners — plus **11 new question banks (`interview-sel-*-qa.html`, 30 questions × 5 tiers = 330 Q&As)** linked by `qa-chip` and indexed under `I-SEL1`/`I-SEL2`. Doctree shows planned chapters with a SOON tag.
- **2026-11-25 (`v5.8.1`):** Published **Selenium 1.1 Selenium Project: WebDriver, IDE, Grid & Manager** in the story format (concepts → architecture → versions/bindings/limits → commented program → Code details explained → framework → mistakes → rules → 11 interview questions). Fixed duplicated Q10–Q12 in Java 1.1.
- **2026-11-25 (`v5.8.0`):** **Selenium track redesigned to 93 chapters / 17 sections** (`site/topics.js`): Selenium every component & every way, framework engineering, build & run, Grid/Docker/parallel, CI/CD, strategy. 25 existing pages mapped to new numbers; 68 planned entries visible as queued in the doctree. Fixed home scroll-lock leaking into chapter pages (`v5.7.6`).
- **2026-11-25 (`v5.3.0`):** **Launch animation** on the homepage (`site/intro.js`): from a pure-black screen the wordmark types itself character by character (`SDET` white, `/` Signal, `Explainer` grey) with the blinking underscore, a Signal progress line sweeps in, then the mark glides and scales into its header position while the hero, actions and track rails stagger in. Runs once per browser session, skipped for `prefers-reduced-motion`, click/key to skip. Wordmark finalised as **`SDET/Explainer_`** (v5.2.2–v5.2.6: arrow/slash iterations, nav spacing and vertical centring). Cache `?v=5.3.0`.
- **2026-11-25 (`v5.2.0`):** **Final wordmark `/ SDET / Explainer`** (Signal slashes, Explainer in grey) on the homepage and as the home link on every chapter page (replaces the house icon; `/ SDET` only on narrow screens). **Simplified track rails:** per-chapter tick strip replaced by one slim progress bar per track (published / planned) with count and sections; hover hint and header hint removed. Cache `?v=5.2.0`.
- **2026-11-25 (`v5.1.0`):** **Brand kit refined to "Graphite / Signal" on an OLED canvas.** Brand colour Volt yellow → **Signal orange `#FF6A3D`** (light `#D9480F`); Interview track → teal `#2DD4BF` to avoid the clash. Background → pure OLED black `#000` with a light two-point gradient (warm Signal top-left, cool blue bottom-right) on home and reading pages; surfaces translucent. UI type → **Geist** via `--font-ui` (Space Grotesk removed); minimal square mark + plain "SDET Explainer" wordmark. Platform-safe text: single `--font-ui` / `--font-mono` fallback stacks replacing 52 scattered mono declarations, CSS triangle instead of U+25B6 (emoji on iOS/Android), text-variation arrows, `font-synthesis: none`, `text-size-adjust`, tabular numerals, font `preconnect`. Cache `?v=5.1.0`.
- **2026-11-25 (`v5.0.0`):** **New brand kit "Graphite / Volt" (site-wide) + "Chapter rails" homepage.** Tokens: graphite canvas `#0B0D10` (light: paper `#F6F7F4`), signature Volt `#D7FF3C` (light: olive `#5B8C00`) for logo, CTAs, progress and continue-label via `--brand`; evenly-spaced track palette (Java amber, Selenium green, TestNG sky `--testng`, Manual periwinkle, Playwright pink, Interview orange, TS slate); `Space Grotesk` for display headings, JetBrains Mono for body/code; all hard-coded greens/blacks replaced with tokens so all 133 pages re-skin automatically; `theme-color` meta updated. Homepage: track chips/cards replaced by **rails** — one tick per chapter (published = track colour, pending = grey, last-read = outlined), each tick is a link with hover title preview in the rail; name, scope, count/sections, Open; queued tracks dimmed; fits one desktop screen without scrolling, compact stacked rails on tablet/mobile. Cache `?v=5.0.0`.
- **2026-11-25 (`v4.3.0`):** **Homepage dashboard redesign (v5 layout):** one-line hero with live coverage stats and progress bar computed from `topics.js`, full-width search bar wired to the command palette (`/`), "Continue reading" strip showing the last-read chapter title and track, Random button, and a 2-column grid of track cards (count + sections, scope line, first 3 chapter links, "Open track"); queued tracks dimmed; keyboard-shortcut footer; single-column on mobile. Styles scoped to `.hv-*`; asset cache bumped to `?v=4.3.0`.
- **2026-11-25 (`v4.2.0`):** Republished **all 30 Java Track chapters** in the new **story format** (`1. <Topic> in one minute` → `2. A complete program` → `3. Code details explained` → concept sections → `<Topic> in a Selenium framework` → `Common mistakes` → `Rules to remember` → `Interview questions`). Removed all real-life analogies; every chapter has one runnable program with block-level `//` comments (what each block declares/does and why) and a concept-level `Code details explained` section replacing the old `Line by line` table (why the output appears as it does, memory/JVM behaviour, pitfalls). Added collapsible `details.type-card` style for "Types of ..." sections and bumped asset cache to `?v=4.2.0`.
- **2026-11-15 (`v3.5.5`):** Upgraded **Java 2.5 (`java-arrays-1d-2d-dataprovider.html`)** to the full standard with complete `java.util.Arrays` method reference, 3 standalone demonstration programs, 2D jagged matrices, and TestNG `@DataProvider` templates. Expanded companion **J2.5 Question Bank (`interview-j2-5-qa.html`)** to **35 practical questions across 5 Tiers** (679 total Java Q&As). Pushed live to GitHub.
- **2026-11-15 (`v3.5.4`):** Upgraded **Java 2.4 (`java-operators-control-flow-loops.html`)** to the full hardware-to-selenium narrative standard (ALU branching, short-circuit bytecode evaluation, modern arrow switch, 4 multi-context Selenium templates) and expanded companion **J2.4 Question Bank (`interview-j2-4-qa.html`)** to **35 practical questions across 5 Tiers** (665 total Java Q&As). Pushed live to GitHub.
- **2026-11-15 (`v3.5.3`):** Upgraded **Java 2.3 (`java-wrapper-autoboxing-cache.html`)** to the full 7-step `java-teacher` pedagogical standard and expanded companion **J2.3 Question Bank (`interview-j2-3-qa.html`)** to the full **35 questions across 5 Tiers** (651 total Java Q&As).
- **2026-11-15 (`v3.5.2`):** Added numbered `Q&amp;A` sections with `.qa-chip` Question Bank buttons across all 30 **Java Track (`J1`–`J6`)** Visual-Hook chapters, published **30 connected `interview-j*-qa.html` Question Banks** (`623` Q&amp;As across 5 Tiers each), and indexed all `I-J1`–`I-J6` entries in `topics.js` (`1,500+` total site Q&amp;As).
- **2026-11-15 (`v3.5.1`):** Rewrote **Java Track (`J1`–`J6`, 30/30 pages)** into the original `1.1`/`1.2` **Visual-Hook Explain Style** (`<p class="def">`, Memory hook, `.arch` diagrams, Code example + step-by-step trace, Real-life analogy tables, Why it matters + `SDET link`, Quick test &amp; Mini glossary).
- **2026-11-15 (`v3.5.0`):** Published **100% of Java Track (`J1`–`J6`, 30/30 pages, 451 Interview Q&amp;As)** under the 12-section Concept Explainer standard (upgraded `1.1`, `1.2`, `4.1` and authored all 27 queued Java topics).
- **2026-11-13 (`v1.7.2`):** Set `border-radius: 0` on the chapter border edge for sharp corners.
- **2026-11-13 (`v1.7.1`):** Simplified chapter container to a clean thin metallic border liner (`1px solid var(--sheet-border)`) without inner page background fill/shadow.
- **2026-11-13 (`v1.7.0`):** Flush-left single-row chapter top bar (`SDET Explainer` without `>` + `← All topics` + search bar on far left) and metallic-sheet reading UI (`article` with thin metallic liner border & sheen).
- **2026-11-13 (`v1.6.0`):** Published Manual **Section M2** (3 concept pages + 3 connected Interview Question Banks = 105 new Q&As; 245 total Q&As) and expanded `glossary.js`.
- **2026-11-13 (`v1.5.0`):** Readability overhaul (block `h2` headers, `.def` callouts, sans-serif prose + monospace code, table row borders, boxed code blocks, raw markdown cleaner) + `Alt+L` Light/Dark theme toggle shortcut.
- **2026-11-13 (`v1.4.0`):** Added clickable `> SDET Explainer` Home link, global `Alt+<First Letter>` track/home shortcuts (`Alt+H/A/M/J/S/T/P/I`), and SVM (`VERSIONS.md` + Git version tagging workflow).
- **2026-11-13 (`v1.3.0`):** Added `site/glossary.js` + inline `.term-pop` hover/click definition & properties card; updated all M1 pages to define prerequisite terms and exact properties before use.
- **2026-11-13 (`v1.2.0`):** Added visual 6-phase SDLC pipeline, stepped V-Model diagram, and 6-phase STLC pipeline diagram in `style.css`, `manual-m1-2-sdlc-models.html`, and `manual-m1-3-stlc-phases.html`.
- **2026-11-13 (`v1.1.0`):** Published Manual Section M1 (4 concept pages + 4 connected Interview Question Banks = 140 Q&As) and full 6-track syllabus in `site/topics.js`.
- **2026-11-12 (`v1.0.0`):** Initial terminal-style static site (`site/`), Dark/Light theme toggle, global typeahead search, and initial Java topics 1–3.
