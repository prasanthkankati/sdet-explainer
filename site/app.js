// Universal SDET Explainer Engine: Theme, 3-Column DocTree, Right TOC, Volume-Dot Scroller, Search & Glossary
(function () {
  const inTopicsDir = location.pathname.replace(/\\/g, "/").includes("/topics/");
  const assetPrefix = inTopicsDir ? "../" : "";
  const currentFile = location.pathname.replace(/\\/g, "/").split("/").pop() || "index.html";

  // Helper: Find first published file per track
  function firstFileForTrack(tr) {
    if (typeof TOPICS === "undefined") {
      return inTopicsDir ? "java-jdk-jre-jvm.html" : "topics/java-jdk-jre-jvm.html";
    }
    const found = TOPICS.find(t => t.track === tr && t.file);
    const prefix = inTopicsDir ? "" : "topics/";
    // A track opens on its question bank (all chapters); the cheat sheet entry marks tracks that have one.
    if (found && found.kind === "cheatsheet") return prefix + "interview-" + tr.toLowerCase() + "-all.html";
    return found ? prefix + found.file : (inTopicsDir ? "../index.html" : "index.html");
  }

  // Theme toggle (dark/light), saved in localStorage, defaults to dark, Shortcut: Alt+L
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const sys = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

  function createThemeToggleSvg() {
    return `
      <svg class="theme-icon sun-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
      <svg class="theme-icon moon-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="17" cy="6" r="3" class="night-moon" fill="currentColor" stroke="currentColor"></circle>
        <path d="M2 19L8.5 9.5L15 19"></path>
        <path d="M12.5 19L17 12.5L22 19"></path>
        <line x1="2" y1="19" x2="22" y2="19"></line>
      </svg>
    `;
  }

  const updateMetaThemeColor = (theme) => {
    // The phone status bar takes this colour, so it must equal the colour at the very top of the page.
    const fallback = theme === "light" ? "#F7F7F5" : "#000000";
    const opaque = c => c && c !== "transparent" && !/rgba\([^)]*,\s*0\)$/.test(c);
    const pick = () => {
      const els = [document.querySelector(".se-navbar"), document.body, root];
      for (const el of els) { if (!el) continue; const c = getComputedStyle(el).backgroundColor; if (opaque(c)) return c; }
      return fallback;
    };
    const color = pick();
    // Colours fade for 0.2s on a theme switch; read again when the fade is over.
    clearTimeout(updateMetaThemeColor.t);
    updateMetaThemeColor.t = setTimeout(() => { const m = document.querySelector('meta[name="theme-color"]:not([media])'); if (m) m.setAttribute("content", pick()); }, 320);
    let meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", color);
  };

  const setTheme = t => {
    root.setAttribute("data-theme", t);
    document.querySelectorAll(".theme-toggle").forEach(b => {
      b.title = t === "light" ? "Switch to Dark Mode (Alt+L)" : "Switch to Light Mode (Alt+L)";
    });
    localStorage.setItem("theme", t);
    updateMetaThemeColor(t);
  };
  const toggleTheme = () => setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");

  const heroThemeBtn = document.getElementById("hero-theme-btn");
  if (heroThemeBtn) heroThemeBtn.onclick = toggleTheme;
  setTheme(saved || sys || "dark");

  let openCmdFn = null;
  let selectTrackFn = null;

  function initAll() {
    cleanMarkdownInArticle();
    initUniversalDocLayout();
    initSyntaxAndCopy();
    initHeaderAndShortcuts();
    initIndex();
    initTypeahead();
    initGlossary();
    initVolumeScroller();
    initMobileDrawerEvents();
    initCheatFilter();
  }

  // Cheat book pages: filter box, revision mode (hide/reveal answers), and per-card revised progress
  function initCheatFilter() {
    const input = document.getElementById("cs-filter-input");
    const book = document.querySelector("article.cheatbook");
    if (!input || !book) return;
    const countEl = document.getElementById("cs-filter-count");
    const emptyEl = document.getElementById("cs-empty");
    const filterBox = input.closest(".cs-filter") || input.parentElement;

    const storageKey = "sdet_cs_revised_" + (location.pathname.split("/").pop() || "book");
    let revised = new Set();
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) revised = new Set(JSON.parse(raw));
    } catch (_) {}
    const saveRevised = () => {
      try { localStorage.setItem(storageKey, JSON.stringify([...revised])); } catch (_) {}
    };

    let cardSeq = 0;
    const allCards = [];
    const sections = Array.from(book.querySelectorAll("section.cs-section")).map(sec => {
      const groups = [];
      let current = null;
      Array.from(sec.children).forEach(el => {
        if (el.classList.contains("cs-chapter")) {
          current = { label: el, cards: [] };
          groups.push(current);
        } else if (el.classList.contains("cs-heart")) {
          if (current) current.heart = el;
        } else if (el.classList.contains("cs-card")) {
          if (!current) { current = { label: null, cards: [] }; groups.push(current); }
          cardSeq += 1;
          const key = el.id || ("card-" + cardSeq);
          const item = { el, key, text: (el.textContent + " " + (current.label ? current.label.textContent : "")).toLowerCase() };
          current.cards.push(item);
          allCards.push(item);
        }
      });
      return { el: sec, groups };
    });
    const total = allCards.length;

    let revControls = null;
    let revBtn = null;
    let unrevBtn = null;
    let showAllBtn = null;
    let resetBtn = null;
    let progEl = null;
    let revising = false;
    let unrevisedOnly = false;
    let allRevealed = false;

    const updateProgress = () => {
      const doneCount = allCards.filter(c => revised.has(c.key)).length;
      if (progEl) progEl.textContent = `Revised: ${doneCount} / ${total}`;
    };

    if (filterBox) {
      revControls = document.createElement("div");
      revControls.className = "cs-rev-controls";
      revBtn = document.createElement("button");
      revBtn.type = "button";
      revBtn.className = "cs-rev-btn";
      revBtn.id = "cs-rev-toggle";
      revBtn.setAttribute("aria-pressed", "false");
      revBtn.textContent = "Revision Mode";

      unrevBtn = document.createElement("button");
      unrevBtn.type = "button";
      unrevBtn.className = "cs-rev-btn";
      unrevBtn.id = "cs-unrev-toggle";
      unrevBtn.setAttribute("aria-pressed", "false");
      unrevBtn.textContent = "Unrevised Only";

      showAllBtn = document.createElement("button");
      showAllBtn.type = "button";
      showAllBtn.className = "cs-rev-btn";
      showAllBtn.textContent = "Reveal All";
      showAllBtn.hidden = true;

      resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "cs-rev-btn";
      resetBtn.textContent = "Reset Progress";

      progEl = document.createElement("span");
      progEl.className = "cs-rev-progress";
      revControls.append(revBtn, unrevBtn, showAllBtn, resetBtn, progEl);
      filterBox.appendChild(revControls);
    }

    allCards.forEach(c => {
      if (revised.has(c.key)) c.el.classList.add("is-revised");
      const textBox = c.el.querySelector(".cs-text");
      if (!textBox) return;
      const moreLink = textBox.querySelector(".cs-more");
      const actions = document.createElement("div");
      actions.className = "cs-card-actions";

      const revCardBtn = document.createElement("button");
      revCardBtn.type = "button";
      revCardBtn.className = "cs-card-btn cs-reveal-btn";
      revCardBtn.textContent = "Reveal answer";

      const doneCardBtn = document.createElement("button");
      doneCardBtn.type = "button";
      doneCardBtn.className = "cs-card-btn cs-done-btn";
      const syncDoneLabel = () => {
        const isDone = revised.has(c.key);
        c.el.classList.toggle("is-revised", isDone);
        doneCardBtn.textContent = isDone ? "Revised \u2713" : "Mark revised";
      };
      syncDoneLabel();

      revCardBtn.addEventListener("click", () => {
        const open = c.el.classList.toggle("is-revealed");
        revCardBtn.textContent = open ? "Hide answer" : "Reveal answer";
      });
      doneCardBtn.addEventListener("click", () => {
        if (revised.has(c.key)) revised.delete(c.key);
        else revised.add(c.key);
        saveRevised();
        syncDoneLabel();
        updateProgress();
        if (unrevisedOnly) apply();
      });

      actions.append(revCardBtn, doneCardBtn);
      if (moreLink) textBox.insertBefore(actions, moreLink);
      else textBox.appendChild(actions);
    });
    updateProgress();

    const apply = () => {
      const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      sections.forEach(s => {
        let secShown = 0;
        s.groups.forEach(g => {
          let groupShown = 0;
          g.cards.forEach(c => {
            const matchText = words.every(w => c.text.includes(w));
            const matchRev = !unrevisedOnly || !revised.has(c.key);
            const ok = matchText && matchRev;
            c.el.hidden = !ok;
            if (ok) groupShown++;
          });
          if (g.label) g.label.hidden = groupShown === 0;
          if (g.heart) g.heart.hidden = groupShown === 0;
          secShown += groupShown;
        });
        s.el.hidden = secShown === 0 && (words.length > 0 || unrevisedOnly);
        shown += secShown;
      });
      if (countEl) countEl.textContent = (words.length || unrevisedOnly) ? `${shown} of ${total} cards` : "";
      if (emptyEl) emptyEl.hidden = shown !== 0;
    };

    if (revBtn) {
      revBtn.addEventListener("click", () => {
        revising = !revising;
        book.classList.toggle("cs-revising", revising);
        revBtn.setAttribute("aria-pressed", String(revising));
        if (showAllBtn) showAllBtn.hidden = !revising;
        if (!revising) {
          allRevealed = false;
          if (showAllBtn) showAllBtn.textContent = "Reveal All";
          allCards.forEach(c => {
            c.el.classList.remove("is-revealed");
            const b = c.el.querySelector(".cs-reveal-btn");
            if (b) b.textContent = "Reveal answer";
          });
        }
      });
    }
    if (unrevBtn) {
      unrevBtn.addEventListener("click", () => {
        unrevisedOnly = !unrevisedOnly;
        unrevBtn.setAttribute("aria-pressed", String(unrevisedOnly));
        apply();
      });
    }
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        allRevealed = !allRevealed;
        showAllBtn.textContent = allRevealed ? "Hide All" : "Reveal All";
        allCards.forEach(c => {
          c.el.classList.toggle("is-revealed", allRevealed);
          const b = c.el.querySelector(".cs-reveal-btn");
          if (b) b.textContent = allRevealed ? "Hide answer" : "Reveal answer";
        });
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        revised.clear();
        saveRevised();
        allCards.forEach(c => {
          c.el.classList.remove("is-revised");
          const b = c.el.querySelector(".cs-done-btn");
          if (b) b.textContent = "Mark revised";
        });
        updateProgress();
        if (unrevisedOnly) apply();
      });
    }

    input.addEventListener("input", apply);
    input.addEventListener("keydown", e => {
      if (e.key === "Escape" && input.value) { input.value = ""; apply(); e.stopPropagation(); }
    });
  }

  // Convert any residual **bold** or `code` in article HTML into proper <b> and <code> tags
  function cleanMarkdownInArticle() {
    const article = document.querySelector("article");
    if (!article) return;
    article.querySelectorAll("p, li, td").forEach(el => {
      if (el.querySelector("pre")) return;
      const html = el.innerHTML;
      if (html.includes("**") || html.includes("`")) {
        el.innerHTML = html
          .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
          .replace(/`([^`]+)`/g, "<code>$1</code>");
      }
    });
  }

  // Build Universal 3-Column DocTree + Right TOC + Aligned Top Navbar on all chapter pages
  function initUniversalDocLayout() {
    if (!inTopicsDir || typeof TOPICS === "undefined") return;
    const article = document.querySelector("article");
    if (!article) return;

    // Ensure edge-to-edge viewport and status-bar tags exist on every topic page
    let vp = document.querySelector('meta[name="viewport"]');
    if (!vp) {
      vp = document.createElement("meta");
      vp.name = "viewport";
      document.head.appendChild(vp);
    }
    vp.setAttribute("content", "width=device-width,initial-scale=1,viewport-fit=cover");

    if (!document.querySelector('meta[name="apple-mobile-web-app-capable"]')) {
      const cap = document.createElement("meta");
      cap.name = "apple-mobile-web-app-capable";
      cap.content = "yes";
      document.head.appendChild(cap);
    }
    if (!document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')) {
      const bar = document.createElement("meta");
      bar.name = "apple-mobile-web-app-status-bar-style";
      bar.content = "black-translucent";
      document.head.appendChild(bar);
    }

    document.body.classList.add("in-chapter", "selenium-doc-page");

    // Determine current topic & track
    const currentTopic = TOPICS.find(t => t.file === currentFile);
    const tagEl = article.querySelector(".tag");
    const rawTag = tagEl ? tagEl.textContent.replace(/[\[\]]/g, "").trim() : "";
    // A track's all-chapters question page belongs to that track, so its chip and doc tree stay on the track.
    const hubOf = currentFile.match(/^interview-(java|selenium|testng|playwright|manual)-all\.html$/);
    const currentTrack = (hubOf && { java: "Java", selenium: "Selenium", testng: "TestNG", playwright: "Playwright", manual: "Manual" }[hubOf[1]]) ||
      (currentTopic && currentTopic.track) ||
      rawTag ||
      (currentFile.startsWith("playwright-") ? "Playwright" :
       currentFile.startsWith("testng-") ? "TestNG" :
       currentFile.startsWith("selenium-") ? "Selenium" :
       currentFile.startsWith("java-") ? "Java" :
       currentFile.startsWith("manual-") ? "Manual" :
       currentFile.startsWith("interview-") ? "Interview" : "Selenium");

    document.body.setAttribute("data-track", currentTrack);

    // Record last read doc for Homepage "Resume" button
    try {
      const h1El = article.querySelector("h1");
      const docTitle = (currentTopic && currentTopic.title) || (h1El && h1El.textContent.trim()) || currentFile;
      localStorage.setItem("sdet_last_read", JSON.stringify({
        file: currentFile,
        title: docTitle,
        track: currentTrack
      }));
    } catch (e) {}

    // Track metadata for navbar
    const trackMeta = {
      Manual: { badge: "MANUAL QA", pill: "ISTQB + AGILE" },
      Java: { badge: "JAVA CORE", pill: "LANG: JAVA 21" },
      Selenium: { badge: "SELENIUM DOCS", pill: "SELENIUM 4 · JAVA" },
      TestNG: { badge: "TESTNG AUTOMATION", pill: "FRAMEWORK: TESTNG 7.10" },
      TypeScript: { badge: "TS / JS", pill: "LANG: TYPESCRIPT" },
      Playwright: { badge: "PLAYWRIGHT", pill: "PLAYWRIGHT · TS" },
      Interview: { badge: "INTERVIEW", pill: "SDET Q&A" }
    };
    const meta = trackMeta[currentTrack] || { badge: currentTrack.toUpperCase(), pill: "SDET DOCS" };

    // 1. Build or normalize Top Navbar (.se-navbar)
    let navbar = document.querySelector(".se-navbar");
    if (!navbar) {
      navbar = document.createElement("nav");
      navbar.className = "se-navbar";
      navbar.setAttribute("aria-label", "Documentation Navigation");
      document.body.insertBefore(navbar, document.body.firstChild);
    }

    const navTracks = ["Manual", "Java", "Selenium", "TestNG", "TypeScript", "Playwright", "Interview"];
    // Cheat book of the current track (topics.js entry with kind "cheatsheet"), shown as a navbar button
    // On question bank pages (track hubs and chapter banks) the button points to the cheat sheet of the track the bank belongs to.
    const bankTrack = (() => {
      const hub = currentFile.match(/^interview-(java|selenium|testng|playwright|manual)-all\.html$/);
      if (hub) return { java: "Java", selenium: "Selenium", testng: "TestNG", playwright: "Playwright", manual: "Manual" }[hub[1]];
      if (/^interview-j\d/.test(currentFile)) return "Java";
      if (/^interview-(sel-|s\d)/.test(currentFile)) return "Selenium";
      if (/^interview-m\d/.test(currentFile)) return "Manual";
      if (/^interview-p\d/.test(currentFile)) return "Playwright";
      if (/^interview-t\d/.test(currentFile)) return "TestNG";
      return null;
    })();
    const cheatTrack = bankTrack || currentTrack;
    const cheatTopic = TOPICS.find(t => t.track === cheatTrack && t.kind === "cheatsheet" && t.file);
    const cheatBtnHtml = cheatTopic ? `
        <a href="${cheatTopic.file}" class="icon-btn se-cheat-btn ${cheatTopic.file === currentFile ? "active" : ""}" id="nav-cheat-btn" title="${esc(cheatTrack)} cheat sheet: every concept on one page" ${cheatTopic.file === currentFile ? 'aria-current="page"' : ""}>
          <span class="cheat-long">Cheat sheet</span><span class="cheat-short" aria-hidden="true">Cheat</span>
        </a>` : "";
    navbar.innerHTML = `
      <div class="se-navbar-left">
        <button class="se-mob-tree-btn" type="button" id="se-mob-tree-btn" aria-label="Toggle Documentation Tree" title="Toggle Documentation Tree">&#9776;</button>
        <a href="../index.html" class="se-nav-home-btn se-nav-brand" title="SDET Explainer — Home (Alt+H)" aria-label="Home">
          SDET<span class="brand-slash">/</span><span class="brand-word-2">Explainer</span><span class="brand-us" aria-hidden="true">_</span>
        </a>
      </div>
      <div class="se-navbar-center">
        <ul class="se-navbar-links">
          ${navTracks.map(tr => `
            <li>
              <a href="${firstFileForTrack(tr)}" class="se-track-chip ${tr === currentTrack ? "active" : ""}" data-track="${tr}">
                <span class="chip-label">${tr === "TypeScript" ? "TS / JS" : tr}</span>
              </a>
            </li>
          `).join("")}
        </ul>
      </div>
      <div class="se-navbar-right">${cheatBtnHtml}
        <button class="icon-btn theme-toggle nav-theme-toggle" type="button" id="nav-theme-btn" aria-label="Toggle Light/Dark Theme">
          ${createThemeToggleSvg()}
        </button>
      </div>
    `;

    const navThemeBtn = document.getElementById("nav-theme-btn");
    if (navThemeBtn) {
      navThemeBtn.onclick = toggleTheme;
      setTheme(root.getAttribute("data-theme") || "dark");
    }
    const activeNavChip = navbar.querySelector(".se-track-chip.active");
    if (activeNavChip && activeNavChip.scrollIntoView) {
      try { activeNavChip.scrollIntoView({ inline: "center", block: "nearest" }); } catch (e) {}
    }

    // 2. Ensure .se-layout wrapper exists around sidebar, main article, and right TOC
    let layout = document.querySelector(".se-layout");
    if (!layout) {
      layout = document.createElement("div");
      layout.className = "se-layout";
      const oldWrap = article.closest(".wrap");
      const mainEl = document.createElement("main");
      mainEl.className = "se-main";
      mainEl.setAttribute("role", "main");
      mainEl.appendChild(article);

      const sidebarEl = document.createElement("aside");
      sidebarEl.className = "se-sidebar";
      sidebarEl.setAttribute("aria-label", "Documentation Tree");

      const tocEl = document.createElement("aside");
      tocEl.className = "se-toc";
      tocEl.setAttribute("aria-label", "On this page");

      // Shared stacking context: backdrop sits inside layout right before sidebar
      let backdropEl = document.querySelector(".se-sidebar-backdrop");
      if (!backdropEl) {
        backdropEl = document.createElement("div");
        backdropEl.className = "se-sidebar-backdrop";
      }
      layout.appendChild(backdropEl);
      layout.appendChild(sidebarEl);
      layout.appendChild(mainEl);
      layout.appendChild(tocEl);

      const closeMobTree = () => document.body.classList.remove("mob-tree-open");
      const toggleMobTree = () => document.body.classList.toggle("mob-tree-open");
      backdropEl.onclick = closeMobTree;
      const mobTreeBtn = document.getElementById("se-mob-tree-btn");
      if (mobTreeBtn) {
        mobTreeBtn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleMobTree();
        };
      }

      if (oldWrap) {
        oldWrap.replaceWith(layout);
      } else {
        navbar.insertAdjacentElement("afterend", layout);
      }

      // Clean up stray legacy footers on chapter pages and add clean doc footer
      document.querySelectorAll("body.in-chapter > footer").forEach(f => f.remove());
      if (!mainEl.querySelector(".se-doc-footer")) {
        const docFoot = document.createElement("div");
        docFoot.className = "se-doc-footer";
        docFoot.innerHTML = `
          <div class="se-doc-footer-inner">
            <span>SDET Explainer &middot; Engineering Knowledge Base</span>
            <a href="../index.html">&larr; Back to Syllabus Hub (Alt+H)</a>
          </div>
        `;
        mainEl.appendChild(docFoot);
      }
    }

    // 3. Populate Left Sidebar Documentation Tree (.se-sidebar)
    const sidebar = layout.querySelector(".se-sidebar");
    if (sidebar) {
      renderSidebarTree(sidebar, currentTrack, currentFile);
    }

    // 4. Populate Right Sidebar TOC (.se-toc)
    rebuildTocForArticle(article, layout);

    // 5. Build Previous / Next Chapter Navigation & Mobile Chapter Selector
    buildChapterNav(article, currentTrack, currentFile);

    // 6. Update last read
    try {
      const h1El = article.querySelector("h1");
      const currentTopic = (typeof TOPICS !== "undefined") ? TOPICS.find(t => t.file === currentFile) : null;
      const docTitle = (currentTopic && currentTopic.title) || (h1El && h1El.textContent.trim()) || currentFile;
      localStorage.setItem("sdet_last_read", JSON.stringify({
        file: currentFile,
        title: docTitle,
        track: currentTrack
      }));
    } catch (e) {}
  }

  // Chapter Navigation Bar (Prev / Next) & Mobile Chapter Selector
  function buildChapterNav(article, track, filename) {
    if (!article || typeof TOPICS === "undefined") return;
    const trackTopics = TOPICS.filter(t => t.track === track && t.file);
    if (!trackTopics.length) return;
    const idx = trackTopics.findIndex(t => t.file === filename);

    // 1. Mobile top chapter selector bar
    const mainContainer = article.closest(".se-main") || article.parentElement;
    if (mainContainer) {
      let mobBar = mainContainer.querySelector(".se-mob-chapter-bar");
      if (!mobBar) {
        mobBar = document.createElement("div");
        mobBar.className = "se-mob-chapter-bar";
        mainContainer.insertBefore(mobBar, article);
      }
      const currentNum = idx >= 0 ? `${idx + 1}/${trackTopics.length}` : "";
      mobBar.innerHTML = `
        <div class="se-mob-chapter-inner">
          <span class="se-mob-chapter-badge">${esc(track)} (${currentNum})</span>
          <select class="se-mob-chapter-select" aria-label="Switch Chapter">
            ${trackTopics.map((t, i) => `<option value="${t.file}" ${t.file === filename ? "selected" : ""}>${/^\d/.test(t.title) ? "" : `${i + 1}. `}${esc(t.title)}</option>`).join("")}
          </select>
        </div>
      `;
      const sel = mobBar.querySelector("select");
      if (sel) {
        sel.onchange = (e) => {
          const target = e.target.value;
          if (target && target !== filename) {
            location.href = target;
          }
        };
      }
    }

    // 2. Bottom Previous / Next Chapter Buttons
    let navBox = article.querySelector(".se-chapter-nav");
    if (!navBox) {
      navBox = document.createElement("nav");
      navBox.className = "se-chapter-nav";
      navBox.setAttribute("aria-label", "Previous and Next Chapter");
      article.appendChild(navBox);
    }
    const prevTopic = idx > 0 ? trackTopics[idx - 1] : null;
    const nextTopic = idx >= 0 && idx < trackTopics.length - 1 ? trackTopics[idx + 1] : null;

    navBox.innerHTML = `
      ${prevTopic ? `
        <a href="${prevTopic.file}" class="se-chapter-btn prev" title="Previous: ${esc(prevTopic.title)}">
          <span class="btn-sub">&larr; PREVIOUS CHAPTER</span>
          <span class="btn-title">${esc(prevTopic.title)}</span>
        </a>
      ` : `<div class="se-chapter-btn disabled"></div>`}
      ${nextTopic ? `
        <a href="${nextTopic.file}" class="se-chapter-btn next" title="Next: ${esc(nextTopic.title)}">
          <span class="btn-sub">NEXT CHAPTER &rarr;</span>
          <span class="btn-title">${esc(nextTopic.title)}</span>
        </a>
      ` : `<div class="se-chapter-btn disabled"></div>`}
    `;
  }

  // Modular Sidebar Tree Renderer
  function renderSidebarTree(sidebar, targetTrack, activeFile) {
    if (!sidebar || typeof TOPICS === "undefined") return;
    const trackTopics = TOPICS.filter(t => t.track === targetTrack);
    const secGroups = new Map();
    trackTopics.forEach(t => {
      const sec = t.section || targetTrack;
      if (!secGroups.has(sec)) secGroups.set(sec, []);
      secGroups.get(sec).push(t);
    });

    const doneCount = trackTopics.filter(t => t.file).length;
    const navTracks = ["Manual", "Java", "Selenium", "TestNG", "TypeScript", "Playwright", "Interview"];
    const trackPillsHtml = `<div class="se-sidebar-track-selector" aria-label="Switch Track">` +
      navTracks.map(tr => `<a href="${firstFileForTrack(tr)}" class="se-side-track-pill ${tr === targetTrack ? "active" : ""}" data-track="${tr}">${tr === "TypeScript" ? "TS / JS" : tr}</a>`).join("") +
      `</div>`;

    let treeHtml = `<div class="se-sidebar-hdr"><span>${esc(targetTrack)} DocTree (${doneCount}/${trackTopics.length})</span><button type="button" class="se-sidebar-close" id="se-sidebar-close-btn" aria-label="Close Navigation Drawer">&times;</button></div>${trackPillsHtml}<ul class="se-tree">`;
    secGroups.forEach((items, secName) => {
      items.sort((a, b) => (a.order || 99) - (b.order || 99));
      treeHtml += `<li><span class="se-sec-label">${esc(items.some(i => i.kind === "cheatsheet") ? "Question Bank" : secName)}</span><ul>`;
      items.forEach(item => {
        // The first entry of a track is its question bank (all chapters). The cheat sheet stays reachable from the navbar button.
        if (item.kind === "cheatsheet") {
          const hubFile = "interview-" + targetTrack.toLowerCase() + "-all.html";
          treeHtml += `<li><a href="${hubFile}" class="${hubFile === activeFile ? "active" : ""}">${esc(targetTrack)} Question Bank (all chapters)</a></li>`;
          return;
        }
        const isActive = item.file === activeFile;
        if (item.file) {
          treeHtml += `<li><a href="${item.file}" class="${isActive ? "active" : ""}">${esc(item.title)}</a></li>`;
        } else {
          treeHtml += `<li><a href="#" class="planned">${esc(item.title)}</a></li>`;
        }
      });
      treeHtml += `</ul></li>`;
    });
    treeHtml += `</ul>`;
    sidebar.innerHTML = treeHtml;

    const closeBtn = document.getElementById("se-sidebar-close-btn");
    if (closeBtn) {
      closeBtn.onclick = () => document.body.classList.remove("mob-tree-open");
    }

    // Immediate, bulletproof navigation on mobile and desktop
    sidebar.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (href && href !== "#" && !href.startsWith("javascript:")) {
          e.preventDefault();
          e.stopPropagation();
          location.href = href;
        }
      });
    });

    // Auto-scroll active item into center of sidebar
    const activeLink = sidebar.querySelector("a.active");
    if (activeLink) {
      requestAnimationFrame(() => {
        const topOffset = activeLink.offsetTop - sidebar.clientHeight / 2 + activeLink.clientHeight / 2;
        sidebar.scrollTop = Math.max(0, topOffset);
      });
    }
  }

  // Modular Right TOC & ScrollSpy Builder
  function rebuildTocForArticle(article, layout) {
    if (!article) return;
    layout = layout || document.querySelector(".se-layout");
    if (!layout) return;

    const toc = layout.querySelector(".se-toc");
    const mainContainer = layout.querySelector(".se-main");
    if (!toc) return;

    const headings = Array.from(article.querySelectorAll("h2"));
    const usedIds = new Set();
    const tocItems = headings.map((h, i) => {
      const parentSec = h.closest("section");
      let id = (parentSec && parentSec.id) || h.id;
      if (!id) {
        id = h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `sec-${i + 1}`;
        if (usedIds.has(id)) id += `-${i + 1}`;
        h.id = id;
      }
      usedIds.add(id);
      return { id, text: h.textContent.trim(), el: h };
    });

    const tocLinksHtml = tocItems.map(item => `<li><a href="#${item.id}" data-target="${item.id}">${esc(item.text)}</a></li>`).join("");
    toc.innerHTML = `<div class="se-toc-title">On this page</div><ul>${tocLinksHtml}</ul>`;

    const oldMobToc = mainContainer ? mainContainer.querySelector(".se-mob-toc") : null;
    if (oldMobToc) oldMobToc.remove();

    if (mainContainer && tocItems.length > 0) {
      const mobToc = document.createElement("details");
      mobToc.className = "se-mob-toc";
      mobToc.innerHTML = `<summary>On this page (${tocItems.length})</summary><ul>${tocLinksHtml}</ul>`;
      mobToc.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => { mobToc.removeAttribute("open"); });
      });
      mainContainer.insertBefore(mobToc, article);
    }

    const tocLinks = Array.from(toc.querySelectorAll("a[data-target]"));
    function updateScrollSpy() {
      const scrollY = window.scrollY + 110;
      let currentId = tocItems[0] ? tocItems[0].id : "";
      for (const item of tocItems) {
        const top = item.el.getBoundingClientRect().top + window.scrollY;
        if (top <= scrollY) {
          currentId = item.id;
        }
      }
      tocLinks.forEach(a => {
        a.classList.toggle("active", a.dataset.target === currentId);
      });
    }

    if (window._seScrollSpy) {
      window.removeEventListener("scroll", window._seScrollSpy);
    }
    window._seScrollSpy = updateScrollSpy;
    window.addEventListener("scroll", updateScrollSpy, { passive: true });
    updateScrollSpy();
  }

  // Mobile Drawer & Page Lifecycle Management (Native, 100% reliable navigation)
  function initMobileDrawerEvents() {
    window.addEventListener("pageshow", () => {
      document.body.classList.remove("mob-tree-open");
      const mainEl = document.querySelector(".se-main");
      if (mainEl) {
        mainEl.style.opacity = "1";
        mainEl.style.transform = "none";
      }
    });

    // Close mobile drawer when pressing Escape
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && document.body.classList.contains("mob-tree-open")) {
        document.body.classList.remove("mob-tree-open");
      }
    });
  }

  // Minimalist Floating Scroll-Dot Indicator Across All Pages (No lines/rails; fades when idle)
  function initVolumeScroller() {
    if (document.querySelector(".scroll-dot-indicator")) return;
    const dot = document.createElement("div");
    dot.className = "scroll-dot-indicator d-print-none";
    dot.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);

    let hideTimeout = null;

    function updateScroller() {
      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const topPx = Math.round((window.innerHeight * 0.08) + ratio * (window.innerHeight * 0.84));
      dot.style.top = `${topPx}px`;

      dot.classList.add("is-scrolling");
      clearTimeout(hideTimeout);
      hideTimeout = setTimeout(() => {
        dot.classList.remove("is-scrolling");
      }, 650);
    }

    window.addEventListener("scroll", updateScroller, { passive: true });
    window.addEventListener("resize", updateScroller, { passive: true });
  }

  function loadGlossaryAsync() {
    if (typeof GLOSSARY === "undefined") {
      const g = document.createElement("script");
      g.src = assetPrefix + "glossary.js";
      g.onload = () => { if (typeof initGlossary === "function") initGlossary(); };
      document.head.appendChild(g);
    } else {
      if (typeof initGlossary === "function") initGlossary();
    }
  }

  if (typeof TOPICS === "undefined") {
    const s = document.createElement("script");
    s.src = assetPrefix + "topics.js";
    s.onload = () => {
      initAll();
      loadGlossaryAsync();
    };
    document.head.appendChild(s);
  } else {
    // Pages that load topics.js themselves (TestNG, Playwright) reach this branch while app.js is
    // still being evaluated. Constants declared further down (SHORTCUT_MAP, KW, TYPES) do not exist
    // yet, and calling initAll() now threw "Cannot access 'KW' before initialization", which stopped
    // the whole script. Run it once the script has finished loading.
    setTimeout(() => {
      initAll();
      loadGlossaryAsync();
    }, 0);
  }

  const SITE_VERSION = "v3.9.4";
  const SHORTCUT_MAP = {
    h: "HOME",
    l: "THEME",
    a: "All",
    m: "Manual",
    j: "Java",
    s: "Selenium",
    t: "TypeScript",
    p: "Playwright",
    i: "Interview"
  };

  function initHeaderAndShortcuts() {
    const homeHref = inTopicsDir ? "../index.html" : "index.html";
    // Footer on reading pages is dynamically injected by the doc layout builder; home footer is static HTML.

    document.addEventListener("keydown", e => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const key = (e.key || "").toLowerCase();
      const targetTrack = SHORTCUT_MAP[key];
      if (!targetTrack) return;
      e.preventDefault();

      if (targetTrack === "THEME") {
        toggleTheme();
        return;
      }

      if (targetTrack === "HOME" || targetTrack === "All") {
        location.href = homeHref;
        return;
      }

      const dest = firstFileForTrack(targetTrack);
      if (dest) location.href = dest;
    });
  }

  // Homepage Minimalist Engine: Resume, Random, Search Trigger & Published Stats
  function initIndex() {
    if (inTopicsDir) return;

    // 0. Rotating hero headline (one of 11, random per load)
    const titleEl = document.querySelector(".hv-title");
    if (titleEl) {
      const H = [
        `From <code class="hv-code">javac</code> to <span class="hv-accent">job offer</span>.`,
        `<code class="hv-code">compile</code><span class="hv-arrow">&rarr;</span><code class="hv-code">run</code><span class="hv-arrow">&rarr;</span><span class="hv-accent">get hired</span>.`,
        `<code class="hv-code">assertTrue(<span class="hv-accent">youUnderstandIt</span>)</code>`,
        `Every chapter <span class="hv-accent">returns</span> a running program.`,
        `No stack trace left <span class="hv-accent">unexplained</span>.`,
        `Read it. Run it. <span class="hv-accent">Remember it.</span>`,
        `Stop memorising answers. Start <span class="hv-accent">tracing code</span>.`,
        `One program per chapter. <span class="hv-accent">Zero hand-waving.</span>`,
        `Learn it like the JVM runs it: <span class="hv-accent">one line at a time</span>.`,
        `Built for the interview. <span class="hv-accent">Written for the job.</span>`,
        `The SDET syllabus, <span class="hv-accent">end to end</span>.`
      ];
      let pick = Math.floor(Math.random() * H.length);
      try {
        const last = parseInt(sessionStorage.getItem("sdet_hero") || "-1", 10);
        if (pick === last) pick = (pick + 1) % H.length;
        sessionStorage.setItem("sdet_hero", String(pick));
      } catch (e) {}
      titleEl.innerHTML = H[pick];
    }

    // 1. Continue reading (last read chapter, with title) + Random
    const resumeBtn = document.getElementById("hero-resume-btn");
    if (resumeBtn) {
      try {
        const rawLast = localStorage.getItem("sdet_last_read");
        if (rawLast) {
          const last = JSON.parse(rawLast);
          if (last && last.file) {
            resumeBtn.href = "topics/" + last.file;
            const lbl = document.getElementById("hv-continue-label");
            const ttl = document.getElementById("hv-continue-title");
            const trk = document.getElementById("hv-continue-track");
            if (lbl) lbl.textContent = "Continue";
            if (ttl) ttl.textContent = last.title || "Last read chapter";
            if (trk) trk.textContent = last.track || "";
            resumeBtn.title = `Continue (${last.track || "Topic"}): ${last.title}`;
          }
        }
      } catch (e) {}
    }

    const randomBtn = document.getElementById("hero-random-btn");
    if (randomBtn && typeof TOPICS !== "undefined") {
      const published = TOPICS.filter(t => t.file && t.status === "done");
      if (published.length > 0) {
        const randTopic = published[Math.floor(Math.random() * published.length)];
        randomBtn.href = "topics/" + randTopic.file;
        randomBtn.title = `Random: ${randTopic.title} (${randTopic.track})`;
      }
    }

    // 2. Track rails + live stats, rendered from TOPICS (single source of truth)
    const rails = document.getElementById("hv-rails");
    if (rails && typeof TOPICS !== "undefined") {
      const META = {
        Java:       { name: "Java Core",     color: "var(--java)",   scope: "JVM & memory, OOP, strings, collections, exceptions, lambdas, threads" },
        Selenium:   { name: "Selenium",      color: "var(--sel)",    scope: "WebDriver sessions, locators, waits, actions, BiDi, Grid, Page Objects" },
        TestNG:     { name: "TestNG",        color: "var(--testng)", scope: "Lifecycle, annotations, suites, DataProvider, groups, parallel runs" },
        Playwright: { name: "Playwright",    color: "var(--pw)",     scope: "Setup, test runner, fixtures, locators, Page Object fixtures (TS)" },
        Manual:     { name: "Manual QA",     color: "var(--man)",    scope: "SDLC/STLC, test levels & types, design techniques, defects, Agile" },
        Interview:  { name: "Interview Q&A", color: "var(--int)",    scope: "Tiered question banks for selected chapters, plus interview practice" },
        TypeScript: { name: "TS / JS",       color: "var(--ts)",     scope: "Types, async/await, modules and tooling for automation code" }
      };
      const order = ["Java", "Selenium", "TestNG", "Playwright", "Manual", "Interview", "TypeScript"];
      const byTrack = {};
      TOPICS.forEach(t => { (byTrack[t.track] = byTrack[t.track] || []).push(t); });
      let lastFile = "";
      try { const l = JSON.parse(localStorage.getItem("sdet_last_read") || "null"); if (l && l.file) lastFile = l.file; } catch (e) {}

      let liveTotal = 0, planTotal = 0, liveTracks = 0;
      const html = order.filter(tr => byTrack[tr] || META[tr]).map((tr, i) => {
        const m = META[tr] || { name: tr, color: "var(--accent)", scope: "" };
        const all = (byTrack[tr] || []).slice().sort((x, y) => (x.order || 0) - (y.order || 0));
        const live = all.filter(t => t.file && t.status === "done");
        const sections = new Set(all.map(t => t.section)).size;
        liveTotal += live.length; planTotal += Math.max(all.length, live.length);
        if (live.length) liveTracks++;
        const first = live.length ? (live[0].kind === "cheatsheet" ? "topics/interview-" + tr.toLowerCase() + "-all.html" : "topics/" + live[0].file) : "#";
        const queued = live.length === 0;
        const unit = "pages";
        const idx = String(i + 1).padStart(2, "0");
        const meta = queued
          ? `<span class="hv-pill">Queued</span>`
          : `<span class="hv-rail-count"><b>${live.length}</b><span class="hv-rail-unit">${unit}${sections > 1 ? ` &middot; ${sections} sections` : ""}</span></span>
             <span class="hv-rail-arrow" aria-hidden="true">&rarr;&#xFE0E;</span>`;
        const tag = queued ? "div" : "a";
        return `<${tag} class="hv-rail${queued ? " is-queued" : ""}" style="--tc:${m.color}" data-track="${tr}"${queued ? "" : ` href="${first}" aria-label="Open ${esc(m.name)} track"`}>
          <span class="hv-rail-idx"><span>${idx}</span></span>
          <div class="hv-rail-name"><span class="n">${esc(m.name)}</span><span class="hv-rail-scope">${esc(m.scope)}</span></div>
          <div class="hv-rail-meta">${meta}</div>
        </${tag}>`;
      }).join("");
      rails.innerHTML = html;

      // Hover: count ticks up from 0 to its value (odometer), ultra fast
      rails.addEventListener("mouseenter", e => {
        const rail = e.target.closest && e.target.closest(".hv-rail:not(.is-queued)");
        if (!rail) return;
        const b = rail.querySelector(".hv-rail-count b");
        if (!b || b.dataset.running) return;
        const target = parseInt(b.dataset.n || b.textContent, 10);
        if (!b.dataset.n) b.dataset.n = String(target);
        b.dataset.running = "1";
        const t0 = performance.now(), dur = 320;
        (function tick(now) {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          b.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick); else { b.textContent = String(target); delete b.dataset.running; }
        })(t0);
      }, true);

      // Single-screen feel: a scroll gesture on the (non-scrolling) home gives a
      // short rubber-band bounce in the gesture direction and settles back.
      (function initBounce() {
        const wrap = document.querySelector(".home-wrap");
        if (!wrap) return;
        let busy = false;
        const canBounce = () => document.documentElement.scrollHeight <= window.innerHeight + 2 && !document.querySelector(".cmd-backdrop.open");
        function bounce(dy) {
          if (busy || !canBounce() || Math.abs(dy) < 6) return;
          busy = true;
          setTimeout(() => { busy = false; }, 250);
          // Forceful scroll: cascade the hover state across the rails as a "look here" cue
          if (Math.abs(dy) >= 45 && !peeking) peekRails(dy > 0);
        }
        let peeking = false;
        function peekRails(topDown) {
          const list = Array.from(rails.querySelectorAll(".hv-rail:not(.is-queued)"));
          if (!list.length) return;
          peeking = true;
          if (!topDown) list.reverse();
          list.forEach((r, k) => {
            setTimeout(() => {
              r.classList.add("is-peek");
              const b = r.querySelector(".hv-rail-count b");
              if (b) { b.style.animation = "none"; void b.offsetWidth; b.style.animation = ""; }
              setTimeout(() => r.classList.remove("is-peek"), 520);
            }, k * 55);
          });
          setTimeout(() => { peeking = false; }, list.length * 55 + 600);
        }
        // Lock the page: no native scroll at all on the single-screen home
        window.addEventListener("wheel", e => { if (canBounce()) e.preventDefault(); bounce(e.deltaY); }, { passive: false });
        window.addEventListener("touchmove", e => { if (canBounce()) e.preventDefault(); }, { passive: false });
        window.addEventListener("scroll", () => { if (canBounce()) window.scrollTo(0, 0); }, { passive: true });
        let ty = null;
        window.addEventListener("touchstart", e => { ty = e.touches[0].clientY; }, { passive: true });
        window.addEventListener("touchend", e => { if (ty == null) return; const dy = ty - e.changedTouches[0].clientY; ty = null; bounce(dy); }, { passive: true });
        document.addEventListener("keydown", e => {
          if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
          if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") bounce(40);
          if (e.key === "ArrowUp" || e.key === "PageUp") bounce(-40);
        });
      })();

      // Stats ticker: one stat at a time, slides right-to-left every 2.6s
      (function initTicker() {
        const box = document.getElementById("hv-stats");
        if (!box) return;
        const items = Array.from(box.querySelectorAll(".hv-tick-item"));
        if (items.length < 2) return;
        let i = 0;
        setInterval(() => {
          const cur = items[i], next = items[(i + 1) % items.length];
          cur.classList.remove("is-on"); cur.classList.add("is-out");
          next.classList.add("is-on");
          setTimeout(() => cur.classList.remove("is-out"), 700);
          i = (i + 1) % items.length;
        }, 3000);
      })();

      const liveEl = document.getElementById("hv-live");
      const trEl = document.getElementById("hv-tracks");
      const fill = document.getElementById("hv-progress-fill");
      if (liveEl) liveEl.textContent = String(liveTotal);
      if (trEl) trEl.textContent = String(liveTracks);
      if (fill) requestAnimationFrame(() => { fill.style.width = (planTotal ? Math.round(liveTotal * 100 / planTotal) : 0) + "%"; });
    }

    // 3. Hero Search Trigger
    const searchTrigger = document.getElementById("hero-search-trigger");
    if (searchTrigger) {
      searchTrigger.addEventListener("click", () => {
        if (openCmdFn) openCmdFn("");
      });
      searchTrigger.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (openCmdFn) openCmdFn("");
        }
      });
    }

    // 4. Update Published Count Stat
    const specTotal = document.getElementById("spec-total");
    if (specTotal && typeof TOPICS !== "undefined") {
      const doneCount = TOPICS.filter(t => t.file).length;
      specTotal.textContent = String(doneCount);
    }
  }

  // Global Command Search Overlay
  function initTypeahead() {
    if (typeof TOPICS === "undefined") return;
    const prefix = inTopicsDir ? "" : "topics/";

    const backdrop = document.createElement("div");
    backdrop.className = "cmd-backdrop";
    backdrop.innerHTML =
      `<div class="cmd-modal" role="dialog" aria-label="Search syllabus">` +
        `<div class="cmd-hdr"><span><b>&gt; SEARCH SYLLABUS</b> &middot; [Enter] open &middot; [&uarr;/&darr;] navigate</span><span>[Esc] close</span></div>` +
        `<input class="cmd-input" id="cmd-search" type="text" autocomplete="off" placeholder="Type topic, keyword, exception...">` +
        `<div class="ac-list"></div>` +
      `</div>`;
    document.body.appendChild(backdrop);

    const modal = backdrop.querySelector(".cmd-modal");
    const input = backdrop.querySelector(".cmd-input");
    const listEl = backdrop.querySelector(".ac-list");

    const heroSearchBtn = document.getElementById("hero-search-btn");
    if (heroSearchBtn) heroSearchBtn.addEventListener("click", () => openCmd(""));

    let matches = [];
    let selIdx = 0;

    function hi(text, q) {
      if (!q) return esc(text);
      const idx = text.toLowerCase().indexOf(q.toLowerCase());
      if (idx === -1) return esc(text);
      return esc(text.slice(0, idx)) + "<mark>" + esc(text.slice(idx, idx + q.length)) + "</mark>" + esc(text.slice(idx + q.length));
    }

    function findMatches(q) {
      if (!q) return [];
      const ql = q.toLowerCase();
      const res = [];
      TOPICS.forEach(t => {
        const titleMatch = t.title.toLowerCase().includes(ql);
        const secMatch = (t.section || "").toLowerCase().includes(ql);
        const sumMatch = t.summary.toLowerCase().includes(ql);
        const kws = (t.keywords || "").split(",").map(s => s.trim()).filter(Boolean);
        const matchedKw = kws.find(k => k.toLowerCase().includes(ql));
        if (titleMatch || secMatch || sumMatch || matchedKw) {
          res.push({ topic: t, matchedKw: matchedKw || (secMatch ? t.section : "") });
        }
      });
      return res;
    }

    function renderDropdown() {
      const q = input.value.trim();
      matches = findMatches(q);
      if (!q || matches.length === 0) {
        listEl.classList.remove("open");
        listEl.innerHTML = "";
        return;
      }
      if (selIdx >= matches.length) selIdx = 0;
      listEl.innerHTML = matches.map((m, i) => {
        const t = m.topic;
        const kwHtml = m.matchedKw ? `<span class="ac-kw">match: ${hi(m.matchedKw, q)}</span>` : "";
        const href = t.file ? `href="${prefix + t.file}"` : "";
        const stateTag = t.file ? "" : ` <span style="color:var(--muted);font-size:.8em">[queued]</span>`;
        return `<a class="ac-item${i === selIdx ? " sel" : ""}" ${href} data-idx="${i}">` +
          `<div class="ac-item-top"><span class="tag ${t.track}">${t.track}</span>` +
          `<b>${hi(t.title, q)}</b>${stateTag}${kwHtml}</div>` +
          `<div class="ac-item-sub">${hi(t.summary, q)}</div></a>`;
      }).join("");
      listEl.classList.add("open");
    }

    function openCmd(initialChar) {
      backdrop.classList.add("open");
      document.body.classList.add("cmd-open");
      input.value = initialChar || "";
      selIdx = 0;
      input.focus();
      renderDropdown();
    }
    openCmdFn = openCmd;

    function closeCmd() {
      backdrop.classList.remove("open");
      document.body.classList.remove("cmd-open");
      input.value = "";
      matches = [];
      selIdx = 0;
      listEl.classList.remove("open");
      listEl.innerHTML = "";
      input.blur();
    }

    input.addEventListener("input", () => {
      selIdx = 0;
      renderDropdown();
    });

    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown" && matches.length) {
        e.preventDefault();
        selIdx = (selIdx + 1) % matches.length;
        renderDropdown();
      } else if (e.key === "ArrowUp" && matches.length) {
        e.preventDefault();
        selIdx = (selIdx - 1 + matches.length) % matches.length;
        renderDropdown();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (matches[selIdx] && matches[selIdx].topic.file) {
          location.href = prefix + matches[selIdx].topic.file;
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeCmd();
      }
    });

    document.addEventListener("keydown", e => {
      if (backdrop.classList.contains("open")) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeCmd();
        }
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmd("");
        return;
      }
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "/") {
        e.preventDefault();
        openCmd("");
      }
    });

    backdrop.addEventListener("click", e => {
      if (!modal.contains(e.target)) closeCmd();
    });
  }

  // Inline Glossary Popover
  function initGlossary() {
    if (typeof GLOSSARY === "undefined") return;
    const article = document.querySelector("article");
    if (!article) return;

    const pairs = [];
    Object.keys(GLOSSARY).forEach(k => {
      (GLOSSARY[k].aliases || []).forEach(a => pairs.push({ alias: a, key: k }));
    });
    pairs.sort((a, b) => b.alias.length - a.alias.length);

    if (pairs.length > 0) {
      const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp("\\b(" + pairs.map(p => escRe(p.alias)).join("|") + ")\\b", "g");
      const aliasMap = new Map();
      pairs.forEach(p => aliasMap.set(p.alias.toLowerCase(), p.key));

      article.querySelectorAll("section").forEach(sec => {
        const seenInSec = new Set();
        const walker = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, {
          acceptNode(node) {
            const p = node.parentElement;
            if (!p) return NodeFilter.FILTER_REJECT;
            if (p.closest("pre, code, a, h1, h2, h3, th, .term, .lbl, .phase-num, .v-hdr")) {
              return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);

        nodes.forEach(textNode => {
          const val = textNode.nodeValue;
          if (!pattern.test(val)) return;
          pattern.lastIndex = 0;
          let lastIdx = 0, m, changed = false;
          const frag = document.createDocumentFragment();
          while ((m = pattern.exec(val)) !== null) {
            const matchedText = m[1];
            const key = aliasMap.get(matchedText.toLowerCase());
            if (!key || seenInSec.has(key)) continue;
            seenInSec.add(key);
            changed = true;
            if (m.index > lastIdx) {
              frag.appendChild(document.createTextNode(val.slice(lastIdx, m.index)));
            }
            const span = document.createElement("span");
            span.className = "term";
            span.dataset.term = key;
            span.textContent = matchedText;
            frag.appendChild(span);
            lastIdx = pattern.lastIndex;
          }
          if (changed) {
            if (lastIdx < val.length) {
              frag.appendChild(document.createTextNode(val.slice(lastIdx)));
            }
            textNode.parentNode.replaceChild(frag, textNode);
          }
        });
      });
    }

    const pop = document.createElement("div");
    pop.className = "term-pop";
    document.body.appendChild(pop);
    let activeSpan = null;
    let hideTimer = null;

    function showTerm(span) {
      const key = span.dataset.term;
      const item = GLOSSARY[key];
      if (!item) return;
      clearTimeout(hideTimer);
      if (activeSpan && activeSpan !== span) activeSpan.classList.remove("active");
      activeSpan = span;
      span.classList.add("active");

      const propsHtml = (item.props || []).map(p => `<li>${esc(p)}</li>`).join("");
      pop.innerHTML =
        `<div class="term-pop-hdr"><b>[TERM] ${esc(item.title)}</b><button class="term-pop-close" title="Close">&times;</button></div>` +
        `<div class="term-pop-def">${esc(item.def)}</div>` +
        (propsHtml ? `<div class="term-pop-lbl">Properties &amp; Structure:</div><ul class="term-pop-props">${propsHtml}</ul>` : "") +
        (item.example ? `<div class="term-pop-lbl">Real Example:</div><div class="term-pop-ex">${esc(item.example)}</div>` : "");

      pop.classList.add("open");
      const rect = span.getBoundingClientRect();
      const popRect = pop.getBoundingClientRect();
      let top = rect.bottom + 6;
      if (top + popRect.height > window.innerHeight - 12) {
        top = Math.max(12, rect.top - popRect.height - 6);
      }
      let left = rect.left;
      if (left + popRect.width > window.innerWidth - 12) {
        left = Math.max(12, window.innerWidth - popRect.width - 12);
      }
      pop.style.top = top + "px";
      pop.style.left = left + "px";

      const closeBtn = pop.querySelector(".term-pop-close");
      if (closeBtn) closeBtn.onclick = hideTerm;
    }

    function hideTerm() {
      pop.classList.remove("open");
      if (activeSpan) { activeSpan.classList.remove("active"); activeSpan = null; }
    }

    article.addEventListener("mouseover", e => {
      const span = e.target.closest(".term");
      if (span) showTerm(span);
    });
    article.addEventListener("mouseout", e => {
      const span = e.target.closest(".term");
      if (span) hideTimer = setTimeout(hideTerm, 220);
    });
    article.addEventListener("click", e => {
      const span = e.target.closest(".term");
      if (span) { e.stopPropagation(); showTerm(span); }
    });
    pop.addEventListener("mouseenter", () => clearTimeout(hideTimer));
    pop.addEventListener("mouseleave", () => { hideTimer = setTimeout(hideTerm, 200); });
    document.addEventListener("click", e => {
      if (!pop.contains(e.target) && !e.target.closest(".term")) hideTerm();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") hideTerm();
    });
  }

  // Context-Aware Multi-Color Syntax Highlighting (Java, XML/Maven, Gradle, TS/Playwright)
  function initSyntaxAndCopy() {
    document.querySelectorAll("pre code").forEach(c => {
      if (c.dataset.highlighted === "1") return;
      c.dataset.highlighted = "1";
      const raw = c.textContent;
      if (c.classList.contains("bash")) {
        c.innerHTML = esc(raw)
          .replace(/(#.*)/g, '<span class="t-cmt">$1</span>')
          .replace(/^(javac|java|mvn|gradle|git|cd|npm|npx|docker)\b/gm, '<span class="t-fn">$1</span>');
      } else {
        c.innerHTML = highlight(raw);
      }
    });

    document.querySelectorAll("pre").forEach(pre => {
      if (pre.querySelector(".copy")) return;
      const b = document.createElement("button");
      b.className = "copy";
      b.textContent = "copy";
      b.onclick = () => {
        const codeEl = pre.querySelector("code");
        navigator.clipboard.writeText(codeEl ? codeEl.textContent : pre.textContent).then(() => {
          b.textContent = "copied";
          setTimeout(() => (b.textContent = "copy"), 1200);
        });
      };
      pre.appendChild(b);
    });
  }
})();

const KW = new Set("class public private protected static void final new return if else for while do switch case break continue try catch finally throw throws extends implements interface abstract import package this super null true false instanceof enum default const let var async await function export from type readonly synchronized volatile".split(" "));
const TYPES = new Set("int long double float boolean char byte short String Integer Double Boolean List Map Set ArrayList HashMap WebDriver WebElement By Object ChromeDriver FirefoxDriver EdgeDriver SafariDriver RemoteWebDriver ChromeOptions FirefoxOptions EdgeOptions SafariOptions ChromeDriverService DriverService PageLoadStrategy WebDriverWait FluentWait Wait ExpectedConditions Duration Actions Select TakesScreenshot OutputType PrintOptions WindowType Cookie Alert Keys RelativeLocator PageFactory Assert Assertions Test System Thread ThreadLocal Exception RuntimeException NoSuchElementException TimeoutException StaleElementReferenceException ElementClickInterceptedException SessionNotCreatedException WebDriverException File URL URI Path Files Paths DevTools LogInspector Network BrowsingContext Promise Page Locator Browser BrowserContext Expect".split(" "));

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlight(src) {
  const re = /(\/\/.*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@[A-Za-z_]\w*)|\b(\d+(?:\.\d+)?[Lfd]?)\b|\b([A-Za-z_]\w*)\b(\s*\()?|([=+\-*\/<>!&|%\[\]]+)|([{}();,.])/g;
  let out = "", last = 0, m, prev = "";
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    last = re.lastIndex;
    if (m[1]) out += `<span class="t-cmt">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="t-str">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="t-ann">${esc(m[3])}</span>`;
    else if (m[4]) out += `<span class="t-num">${esc(m[4])}</span>`;
    else if (m[5]) {
      const w = m[5], call = m[6] || "";
      let cls = "";
      if (KW.has(w)) cls = "t-kw";
      else if (TYPES.has(w) || /^[A-Z][A-Za-z0-9_]*$/.test(w)) cls = "t-type";
      else if (/^(class|interface|enum|type)$/.test(prev)) cls = "t-cls";
      else if (call) cls = "t-fn";
      out += (cls ? `<span class="${cls}">${w}</span>` : w) + esc(call);
      prev = w;
    }
    else if (m[7]) out += `<span class="t-op">${esc(m[7])}</span>`;
    else if (m[8]) out += `<span class="t-punc">${m[8]}</span>`;
  }
  return out + esc(src.slice(last));
}

/* ============================================================
   v5.9.3 Focus mode (chapter pages only)
   After a few seconds without scrolling, moving the mouse, typing
   or touching, the navbar, doctree and "On this page" column fade
   out so only the page remains. Any interaction brings them back.
   Alt+F turns focus mode off/on (remembered in localStorage).
   ============================================================ */
(function () {
  const IDLE_MS = 4000;
  const KEY = "sdet_focus_mode";
  const CHROME = ".se-navbar, .se-sidebar, .se-toc, .se-mob-chapter-bar, .se-mob-toc";

  let tries = 0;
  function start() {
    const body = document.body;
    if (!body) return;
    // The chapter layout is built after topics.js loads, so "in-chapter" can appear a moment
    // after DOMContentLoaded. Re-check for up to 10 seconds, then give up (e.g. on the home page).
    if (!body.classList.contains("in-chapter")) {
      if (++tries < 50) setTimeout(start, 200);
      return;
    }
    let timer = null;

    const enabled = () => localStorage.getItem(KEY) !== "off";
    const busy = () => {
      if (body.classList.contains("mob-tree-open") || body.classList.contains("cmd-open")) return true;
      if (document.querySelector(".term-pop.open")) return true;
      const a = document.activeElement;
      if (a && a.closest && a.closest(CHROME)) return true;
      if ([...document.querySelectorAll(CHROME)].some(el => el.matches(":hover"))) return true;
      const sel = window.getSelection ? String(window.getSelection()) : "";
      return sel.length > 0;
    };
    const arm = () => { clearTimeout(timer); timer = setTimeout(hide, IDLE_MS); };
    function hide() {
      if (enabled() && !busy()) body.classList.add("focus-idle");
      else arm();
    }
    const wake = () => {
      if (body.classList.contains("focus-idle")) body.classList.remove("focus-idle");
      arm();
    };

    ["mousemove", "mousedown", "wheel", "scroll", "keydown", "touchstart", "focusin"].forEach(ev =>
      window.addEventListener(ev, wake, { passive: true, capture: true }));

    document.addEventListener("keydown", e => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "f" || e.key === "F")) {
        e.preventDefault();
        localStorage.setItem(KEY, enabled() ? "off" : "on");
        body.classList.remove("focus-idle");
        arm();
      }
    });

    arm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
  } else {
    setTimeout(start, 0);
  }
})();

/* ============================================================
   v5.9.8 Return to home without the intro animation
   When a chapter page is left (logo, Alt+H, Back, any link), set a
   one-time flag; intro.js on the home page reads it and shows the
   home page directly. A direct visit to the home page still plays it.
   ============================================================ */
(function () {
  if (!/\/topics\/[^\/]+\.html$/.test(location.pathname)) return;
  const mark = () => { try { sessionStorage.setItem("sdet_skip_intro", "1"); } catch (e) {} };
  window.addEventListener("pagehide", mark);
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (a && /(^|\/)index\.html(\?|#|$)/.test(a.getAttribute("href"))) mark();
  }, true);
})();

/* ============================================================
   v5.10.37 Collapsed "Code details explained" sections
   The section sits at the end of a chapter inside a closed
   <details class="code-details">. A link to a heading inside it
   (the On this page list, or a #hash in the address) opens it first.
   ============================================================ */
(function () {
  function openFor(hash) {
    if (!hash || hash.length < 2) return;
    let target = null;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return; }
    const box = target && (target.matches("details") ? target : target.closest("details.code-details"));
    if (box && !box.open) {
      box.open = true;
      target.scrollIntoView();
    }
  }
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a) openFor(a.getAttribute("href"));
  }, true);
  window.addEventListener("hashchange", () => openFor(location.hash));
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => openFor(location.hash));
  } else {
    openFor(location.hash);
  }
})();

/* ============================================================
   v5.10.37 Interview hub links
   A chapter's interview section and each question bank get a button that
   opens the Interview track page of that track, at that chapter's block.
   ============================================================ */
(function () {
  const m = location.pathname.replace(/\\/g, "/").match(/\/topics\/([^\/]+)\.html$/);
  if (!m) return;
  const stem = m[1];
  const HUB = {
    Java: ["java", "Java"], Selenium: ["selenium", "Selenium"], TestNG: ["testng", "TestNG"],
    Playwright: ["playwright", "Playwright"], Manual: ["manual", "Manual Testing"], TypeScript: ["typescript", "JS / TS"]
  };
  function chip(track, chapterStem) {
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.className = "qa-chip iq-hub-link";
    a.href = `interview-${HUB[track][0]}-all.html#${chapterStem}`;
    a.textContent = `All ${HUB[track][1]} interview questions \u2192`;
    p.appendChild(a);
    return p;
  }
  function run() {
    const article = document.querySelector("article");
    if (!article || article.querySelector(".iq-hub-link") || article.classList.contains("iq-hub")) return;
    const topic = TOPICS.find(t => t.file === stem + ".html");
    if (topic && HUB[topic.track] && topic.kind !== "cheatsheet") {
      const h2 = Array.from(article.querySelectorAll("h2")).find(h => /interview|^\s*(\d+\.\s*)?Q&A\s*$/i.test(h.textContent));
      const host = h2 && (h2.closest("section") || h2.parentElement);
      if (host) host.appendChild(chip(topic.track, stem));
      return;
    }
    if (/^interview-.*-qa$/.test(stem)) {
      const back = Array.from(document.querySelectorAll('a[href$=".html"]')).find(a => /Back to/.test(a.textContent));
      const file = back && back.getAttribute("href");
      const chapter = file && TOPICS.find(t => t.file === file);
      const h1 = article.querySelector("h1");
      if (chapter && HUB[chapter.track] && h1) h1.insertAdjacentElement("afterend", chip(chapter.track, file.replace(/\.html$/, "")));
    }
  }
  // topics.js is loaded by app.js after this script, so wait for TOPICS (up to 6 s).
  let tries = 0;
  (function waitForTopics() {
    if (typeof TOPICS !== "undefined" && document.readyState !== "loading") return run();
    if (++tries < 60) setTimeout(waitForTopics, 100);
  })();
})();
