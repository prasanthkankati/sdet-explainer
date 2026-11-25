# UI Automation Track — Chapter Plan (Selenium · TestNG · Build · Execution · CI/CD)

> Standard per chapter (same as the Java track): **list every way first, then explain each in order**, one runnable program per way traced line by line with real output, define every term at first use, Selenium-framework angle, Common mistakes, Rules to remember, Interview questions. No analogies, no filler. Industry-current: Selenium 4.2x, W3C WebDriver, Java 17+, TestNG 7.x, Maven 3.9 / Gradle 8, JDK toolchains, GitHub Actions + Jenkins, Docker Selenium Grid.

Total: **92 chapters / 18 sections.** Existing 25 Selenium + 10 TestNG pages are re-cut into this plan.

---

## Part A — Selenium: every component, every way

### S1. Selenium Platform (5)
| # | Chapter | "All the ways" covered |
|---|---|---|
| 1.1 | Selenium project: WebDriver, IDE, Grid, Manager — what each is for | 4 components, when each is used in industry |
| 1.2 | W3C WebDriver protocol: one `click()` traced over HTTP | session create → command → response; JSON wire (legacy) vs W3C |
| 1.3 | Browser drivers: chromedriver, geckodriver, msedgedriver, safaridriver | how each is obtained, version coupling, headless modes |
| 1.4 | Driver resolution: Selenium Manager · WebDriverManager · manual `System.setProperty` · PATH · Service executable | 5 ways + comparison table + offline/proxy cases |
| 1.5 | Selenium IDE & record-playback: where it fits, export to Java, limits | IDE, Side runner, why industry does not ship IDE tests |

### S2. Project Setup (4)
| 2.1 | Toolchain: JDK (17/21), IDE, `JAVA_HOME`, verification commands | install paths on Windows/macOS/Linux |
| 2.2 | Maven project from zero: archetype, `pom.xml` anatomy, dependency scopes, BOM | `selenium-java`, `testng`, Surefire — every tag explained |
| 2.3 | Gradle project from zero: `build.gradle(.kts)`, `test {}` with TestNG, `useTestNG()` | Groovy vs Kotlin DSL, wrapper |
| 2.4 | Project structure & file system: full tree explained file by file | `src/main` vs `src/test`, packages, resources, reports/, screenshots/, logs/, `.gitignore` |

### S3. Launching & Configuring the Driver (7)
| 3.1 | Direct constructors: Chrome/Firefox/Edge/Safari; `quit()` vs `close()`; `driver` lifecycle | 4 browsers, lifecycle diagram, `WebDriver` interface hierarchy |
| 3.2 | Options: args, prefs, experimental options, extensions, headless (`--headless=new`), download dir, incognito, window size, mobile emulation | Chrome/Firefox/Edge equivalents side by side |
| 3.3 | Service classes: `ChromeDriverService.Builder`, port, logs, executable, timeout, `usingAnyFreePort` | Chrome/Gecko/Edge services |
| 3.4 | Capabilities: `MutableCapabilities`, `DesiredCapabilities` (legacy), `merge()`, browser-specific keys, `goog:chromeOptions` | W3C-compliant vs legacy keys |
| 3.5 | RemoteWebDriver: URL + Options, `Augmenter`, local vs remote differences, cloud providers | Grid, Docker, BrowserStack/Sauce/LambdaTest patterns |
| 3.6 | **Driver factory styles (all ways):** `if/else` · `switch`/enum · `Map<String,Supplier<WebDriver>>` · Singleton · `ThreadLocal<WebDriver>` · Builder · properties/`-Dbrowser` driven · Guice/Spring DI | 8 styles, each a runnable class + when to use |
| 3.7 | Timeouts & page load strategy: `pageLoadTimeout`, `scriptTimeout`, `implicitlyWait`, normal/eager/none (measured) | `Duration` API, Selenium 3 → 4 changes |

### S4. Locators — basic to advanced (9)
| 4.1 | `By` and the 8 strategies: id, name, className, tagName, linkText, partialLinkText, css, xpath | pick order, exceptions each throws |
| 4.2 | CSS selectors level 1: tag, `#id`, `.class`, `[attr]`, `[attr=value]`, multiple attributes | DevTools `$$()` verification |
| 4.3 | CSS selectors level 2: `^= $= *= ~= |=`, combinators (space, `>`, `+`, `~`), `:nth-child`, `:nth-of-type`, `:first/last-child`, `:not()`, `:has()`, `:checked`, `:disabled` | 12 patterns |
| 4.4 | XPath level 1: `/` vs `//`, `@attr`, `text()`, `contains()`, `starts-with()`, `normalize-space()`, `and`/`or`, `[1]`/`[last()]`, `*` | DevTools `$x()` verification |
| 4.5 | XPath axes: `parent`, `child`, `ancestor`, `ancestor-or-self`, `descendant`, `following`, `preceding`, `following-sibling`, `preceding-sibling`, `self`, `..` | each with a DOM diagram |
| 4.6 | XPath advanced: `ends-with` workaround, `translate()`, `string-length()`, `count()`, `position()`, union `|`, `not()`, dynamic XPath via `String.format`/`MessageFormat` | 8 patterns |
| 4.7 | Relative locators: `above`, `below`, `toLeftOf`, `toRightOf`, `near`, chaining, limits | |
| 4.8 | **Locator code styles (all ways):** inline `By` · constants · locator class · `@FindBy`/`@FindBys`/`@FindAll` · `ByChained` · `ByAll` · `ByIdOrName` · parameterised locator methods · custom `By` subclass · `data-testid` convention | 10 styles |
| 4.9 | Hard cases: dynamic ids, generated classes, tables (row/col), SVG (`local-name()`), pseudo-elements (JS only), text with entities/whitespace, iframes-in-shadow; locator stability ranking & tools (SelectorsHub, DevTools) | |

### S5. Element Interaction (7)
| 5.1 | Finding: `findElement` vs `findElements`, driver-scope vs element-scope, `NoSuchElementException`, empty-list checks, `SearchContext` | |
| 5.2 | **Click — all ways:** `click()` · `Actions.click()` · JS `click()` · `submit()` · `sendKeys(Keys.ENTER)` · click via coordinates; `ElementClickInterceptedException` / `ElementNotInteractableException` fixes | 6 ways |
| 5.3 | **Typing — all ways:** `sendKeys` · `clear()` + why it fails · `Keys` chords · JS value set + input event · clipboard paste · contenteditable · slow typing | 7 ways |
| 5.4 | Reading state: `getText` · `getAttribute` · `getDomAttribute` · `getDomProperty` · `getCssValue` · `getRect` · `getTagName` · `getAriaRole` · `getAccessibleName` · `isDisplayed/Enabled/Selected` | property vs attribute explained with DOM |
| 5.5 | **Dropdowns — all ways:** `Select` (index/value/text, multi, deselect, `getOptions`) · custom `ul/li` · searchable/async · `Actions` · JS · `UnexpectedTagNameException` | |
| 5.6 | Checkboxes, radios, toggles, sliders, date pickers: idempotent toggle pattern, `Actions` drag for sliders, date picker strategies (type vs navigate vs JS) | |
| 5.7 | Files: upload via `sendKeys` on `input[type=file]`, hidden inputs, `LocalFileDetector` on Grid, drag-drop upload; download: prefs, wait-for-file, verify; why not Robot/AutoIT | |

### S6. Browser Interaction (6)
| 6.1 | Navigation: `get` vs `navigate().to/back/forward/refresh`, `getCurrentUrl`, `getTitle`, `getPageSource` | |
| 6.2 | **Windows & tabs — all ways:** iterate `getWindowHandles` · `switchTo().newWindow(TAB/WINDOW)` · switch by title/URL loop · `ExpectedConditions.numberOfWindowsToBe` · close & return; `manage().window()` size/position/maximize/fullscreen | |
| 6.3 | **Frames — all ways:** index · name/id · `WebElement` · nested · `parentFrame` vs `defaultContent` · `frameToBeAvailableAndSwitchToIt` | |
| 6.4 | Alerts: alert/confirm/prompt; `accept/dismiss/getText/sendKeys`; `UnhandledAlertException`; `unhandledPromptBehavior` capability | |
| 6.5 | Cookies & storage: `Cookie.Builder`, add/get/delete, login-by-cookie, domain/path pitfalls; localStorage/sessionStorage via JS | |
| 6.6 | Screenshots & PDF — all ways: `TakesScreenshot` driver · element · full-page (Firefox native / CDP / AShot) · base64 for reports · `print()` to PDF · naming/attaching | |

### S7. Synchronisation (6)
| 7.1 | Why UI tests flake: script vs page timing, AJAX, animations, lazy load, re-render (each reproduced) | |
| 7.2 | Implicit wait: scope, cost, mixing problem, Selenium 4 `Duration` API | |
| 7.3 | Explicit wait: `WebDriverWait` + **every `ExpectedConditions`** grouped: presence/visibility/invisibility/clickable/text/url/title/frame/alert/attribute/selection/windows/staleness/`and/or/not` | |
| 7.4 | FluentWait: timeout, polling, `ignoring`, `withMessage`, custom `Function<WebDriver,T>`, lambdas, `ExpectedCondition<T>` custom classes | |
| 7.5 | **Wait utility styles (all ways):** static helper · BasePage wrappers · retry loop · `Awaitility` · wait-for-AJAX (`jQuery.active`, `document.readyState`, Angular `testabilities`) · decorators | |
| 7.6 | `StaleElementReferenceException`: cause, re-find pattern, `refreshed()`, PageFactory proxies, retry decorator; `Thread.sleep` — why banned and the one legitimate case | |

### S8. Actions API & Input Devices (4)
| 8.1 | Mouse: `moveToElement`, hover menus, `clickAndHold`/`release`, `contextClick`, `doubleClick`, `dragAndDrop`/`dragAndDropBy`, offsets, `moveByOffset` | |
| 8.2 | Keyboard: `keyDown/keyUp`, `sendKeys`, `Keys.chord`, modifiers, special keys, platform differences (Cmd vs Ctrl) | |
| 8.3 | **Scroll — all ways:** `Actions.scrollToElement` · `scrollByAmount` · `scrollFromOrigin` · JS `scrollIntoView` · `window.scrollBy` · scroll-until-visible loop · infinite scroll pattern | |
| 8.4 | Composition: `build()` vs `perform()`, `pause`, `tick`, `Sequence`/`PointerInput`/`KeyInput`, pen & touch, resetting input state | |

### S9. JavaScript & Advanced DOM (3)
| 9.1 | `JavascriptExecutor`: `executeScript`/`executeAsyncScript`, `arguments[]`, passing elements/collections, return type mapping, errors | |
| 9.2 | JS utility catalogue: click, scroll, highlight, set value, `innerText`, `readyState`, remove attribute, open tab, get computed style; when JS is a smell | |
| 9.3 | Shadow DOM: `getShadowRoot()`, nested roots, open vs closed, JS fallback, `SearchContext` on shadow root | |

### S10. BiDi, CDP & Network (4)
| 10.1 | BiDi vs CDP: architecture, enabling, version coupling (`selenium-devtools-v1xx`), when to use which | |
| 10.2 | Logs: console, JS exceptions, driver logs, `LogEntries`, BiDi `LogInspector` | |
| 10.3 | Network: intercept, block, mock responses, add headers, basic auth (`register(UsernameAndPassword)`), capture requests, HAR-like capture | |
| 10.4 | Emulation: geolocation, device/mobile, network throttling, timezone, performance metrics, `Page.setDownloadBehavior` | |

### S11. Selenium Exceptions & Debugging (3)
| 11.1 | Exceptions map: 18 exceptions — cause → detection → fix, each reproduced (`NoSuchElement`, `StaleElementReference`, `ElementClickIntercepted`, `ElementNotInteractable`, `Timeout`, `NoSuchFrame/Window/Alert`, `InvalidSelector`, `SessionNotCreated`, `WebDriverException`, `UnhandledAlert`, `MoveTargetOutOfBounds`, `InvalidArgument`, `JavascriptException`, `NoSuchShadowRoot`, `UnexpectedTagName`, `ScriptTimeout`) | |
| 11.2 | Debugging a failing UI test: breakpoints, evaluate expression, page source dump, console/driver logs, headed vs headless diffs, slow-mo, video, bisecting flaky tests | |
| 11.3 | Selenium 3 → 4 migration: removed/deprecated APIs, `Duration`, capabilities changes, Actions changes, relative locators, BiDi, checklist | |

---

## Part B — TestNG: test runner, every feature

### S12. TestNG Core (6)
| 12.1 | TestNG architecture: suite → test → class → method, lifecycle, `testng.xml` as execution entry, how Surefire/Gradle invoke it | |
| 12.2 | Annotations — all 10 lifecycle annotations, order proved by output; `@Test` attributes (`priority`, `enabled`, `description`, `invocationCount`, `timeOut`, `expectedExceptions`, `dependsOnMethods/Groups`, `alwaysRun`) | |
| 12.3 | Assertions — all ways: `Assert.*` · `SoftAssert` · AssertJ · Hamcrest · custom assertion helpers · assertion messages standard | |
| 12.4 | Grouping & selection: `groups`, include/exclude, `@BeforeGroups`, meta-groups, `-Dgroups`, smoke/regression tagging strategy | |
| 12.5 | Parameters & data — all ways: `@Parameters` from XML · `@DataProvider` (2D array, Iterator, parallel, indices, named, in other class) · `@Factory` · `ITestContext` attributes | |
| 12.6 | Dependencies, ordering & retries: `dependsOnMethods/Groups`, `priority`, `preserve-order`, `IRetryAnalyzer`, `IAnnotationTransformer` to apply retry globally | |

### S13. TestNG Advanced (5)
| 13.1 | Listeners — all: `ITestListener`, `ISuiteListener`, `IInvokedMethodListener`, `IReporter`, `IMethodInterceptor`, `IExecutionListener`; registration ways (XML, `@Listeners`, ServiceLoader) | |
| 13.2 | Parallel execution: `parallel=methods/classes/tests/instances`, `thread-count`, `data-provider-thread-count`, `ThreadLocal<WebDriver>`, thread-safety mistakes proved | |
| 13.3 | Reports: default HTML/XML, `emailable-report`, `testng-results.xml`, custom `IReporter`, ReportNG; what CI consumes | |
| 13.4 | `testng.xml` mastery: multiple suites, `suite-files`, packages, classes/methods include-exclude, parameters at each level, `time-out`, `verbose`, run from IDE/Maven/Gradle/CLI | |
| 13.5 | TestNG vs JUnit 5: mapping table, when a team picks which, migration notes | |

---

## Part C — Framework Engineering

### S14. Framework Design (8)
| 14.1 | Page Object Model: principles, one page one class, page returns page, no assertions in pages, components (header/footer objects) | |
| 14.2 | PageFactory: `@FindBy`, `@CacheLookup`, `initElements`, lazy proxies, `AjaxElementLocatorFactory`, custom `ElementLocatorFactory`; POM with vs without PageFactory (decision) | |
| 14.3 | Base layers — styles: BaseTest/BasePage inheritance · composition with helpers · fluent pages · Screenplay/Serenity overview | |
| 14.4 | **Configuration — all ways:** `.properties` · YAML (SnakeYAML) · JSON · env vars · `-D` system props · Maven profiles · Owner library · typed `Config` class with precedence rules | |
| 14.5 | **Test data — all ways:** `@DataProvider` · CSV · Excel (Apache POI) · JSON (Jackson/Gson) · DB (JDBC) · Faker · builders/`Object Mother` · data lifecycle (create/clean) | |
| 14.6 | Utilities layer: waits, elements, files, dates, random, JSON, screenshot, `WebDriverListener` (Selenium 4 event listeners), `EventFiringDecorator` | |
| 14.7 | Logging: SLF4J + Log4j2/Logback, config files, per-test correlation id, log levels, logging in parallel runs, attaching logs to reports | |
| 14.8 | Reporting — all ways: ExtentReports · Allure (annotations, steps, attachments, history) · TestNG default · ReportPortal overview; screenshot-on-failure wiring | |

### S15. Code Quality & Collaboration (4)
| 15.1 | Clean framework code: naming, SOLID in page objects, DRY vs readability, Lombok, immutability, exceptions policy | |
| 15.2 | Static analysis & formatting: Checkstyle, SpotBugs, PMD, Spotless/google-java-format, EditorConfig, pre-commit hooks | |
| 15.3 | Git for automation: repo layout, `.gitignore`, branching (trunk vs GitFlow), PR checklist, conventional commits, tagging releases, mono vs multi-repo | |
| 15.4 | Framework as a library: versioning, publishing to Nexus/Artifactory, consuming in multiple test repos | |

---

## Part D — Build, Execution Environments, CI/CD

### S16. Build & Run (5)
| 16.1 | Maven deep dive for test projects: lifecycle, Surefire vs Failsafe, `suiteXmlFiles`, `-D` properties, `includes/excludes`, profiles, `mvn test` vs `verify`, offline/`settings.xml`/mirrors | |
| 16.2 | Gradle deep dive: tasks, `useTestNG { suites(...) }`, system properties, parallel forks, test filtering, reports, build cache | |
| 16.3 | Running tests — all entry points: IDE · `testng.xml` · Maven · Gradle · CLI `java -cp … org.testng.TestNG` · fat JAR; passing browser/env/tags | |
| 16.4 | Dependency management: BOMs, version catalogs, transitive conflicts, `dependency:tree`, upgrading Selenium safely | |
| 16.5 | Execution environments & test envs: local · headless · Grid · Docker · cloud; dev/qa/stage/prod URLs; data per env; secrets never in repo | |

### S17. Grid, Docker & Parallel at Scale (5)
| 17.1 | Grid 4 architecture: Standalone, Hub/Node, Distributed (Router/Distributor/SessionMap/Queue/EventBus), slots, UI, status API | |
| 17.2 | **Grid setup — all ways:** JAR standalone · JAR hub+node · Docker `selenium/standalone-*` · docker-compose hub+nodes · dynamic grid · Kubernetes basics | |
| 17.3 | Docker for the test suite: Dockerfile for the framework, running `mvn test` in a container, volumes for reports, networking to Grid | |
| 17.4 | Parallel at scale: TestNG parallel + Grid sizing, `ThreadLocal` drivers, test isolation, shared-state failures, retries vs fixing, video/VNC in Docker Grid | |
| 17.5 | Cloud grids: BrowserStack/Sauce/LambdaTest capabilities pattern, tunnels, local testing, cost/parallel limits, choosing | |

### S18. CI/CD for UI Automation (6)
| 18.1 | CI/CD concepts for testers: pipeline stages, triggers (push/PR/schedule/manual), artifacts, gates, where UI tests sit (post-deploy smoke, nightly regression) | |
| 18.2 | GitHub Actions — workflow YAML line by line: checkout, `setup-java` + cache, headless run, Surefire reports, artifacts, matrix (browser × OS), schedule, secrets, concurrency | |
| 18.3 | Jenkins — `Jenkinsfile` stages, parameters, agents/Docker agents, parallel stages, `junit`/HTML publishers, Allure plugin, Slack/email, cron | |
| 18.4 | GitLab CI & Azure Pipelines equivalents: `.gitlab-ci.yml`, `azure-pipelines.yml`, services for Grid | |
| 18.5 | Pipeline with Docker Grid: compose up Grid → run suite → collect reports → tear down; services containers; health checks; timeouts | |
| 18.6 | Quality gates & observability: fail thresholds, flaky quarantine, trend dashboards (Allure history/ReportPortal), notifications, test duration budgets, ownership | |

---

## Part E — Strategy & Hybrid (4)

### S19. Automation Strategy (4)
| 19.1 | What to automate: test pyramid/trophy, ROI, candidate selection, smoke vs sanity vs regression suites, tagging | |
| 19.2 | API + UI hybrid: REST Assured for login/seed/cleanup, token injection via cookies/localStorage, DB verification (JDBC), when to skip UI | |
| 19.3 | Cucumber BDD with Selenium: feature files, step definitions, hooks, runners, `DataTable`, parallel, reports; when BDD helps and when it hurts | |
| 19.4 | Cross-browser & responsive: browser/OS matrix, viewport sizes, mobile emulation vs Appium, visual testing overview (Applitools/Percy), accessibility checks (axe) | |

---

### Section totals
S1 5 · S2 4 · S3 7 · S4 9 · S5 7 · S6 6 · S7 6 · S8 4 · S9 3 · S10 4 · S11 3 · S12 6 · S13 5 · S14 8 · S15 4 · S16 5 · S17 5 · S18 6 · S19 4 = **101 chapters**

### Mapping of existing pages
- 25 Selenium pages → re-cut into S1–S11 (every existing file is reused/renamed; none orphaned).
- 10 TestNG pages → S12–S13.
- Track naming on the site: rename **"Selenium"** track to **"UI Automation"** (Selenium · TestNG · Build · CI/CD) or keep three rails (Selenium / TestNG / Delivery) — decide before `topics.js` update.
