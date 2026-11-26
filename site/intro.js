// Launch animation: from pure black, the wordmark types itself, a Signal line loads,
// then the mark glides into the header and the page staggers in. Plays on a direct visit;
// skipped when the reader returns from a chapter page.
(function () {
  var root = document.documentElement;
  var intro = document.getElementById("hv-intro");
  if (!intro) return;
  // Skip the animation when the reader comes back from a chapter page (logo, Alt+H, Back, links).
  // app.js sets this one-time flag when a chapter page is left; a direct visit still plays the intro.
  var fromChapter = false;
  try {
    fromChapter = sessionStorage.getItem("sdet_skip_intro") === "1";
    sessionStorage.removeItem("sdet_skip_intro");
  } catch (e) {}
  if (!fromChapter && /\/topics\/[^\/?#]+\.html/.test(document.referrer || "")) fromChapter = true;
  if (fromChapter || /[?&]nointro\b/.test(location.search)) { intro.parentNode.removeChild(intro); root.classList.add("reveal", "intro-done"); return; }
  root.classList.add("intro");
  // Safety: never trap the page behind the overlay.
  setTimeout(function () { if (!done) leave(); }, 4500);

  var html = "", i = 0, done = false;
  var txt = document.getElementById("hv-intro-text");
  var mark = document.getElementById("hv-intro-mark");
  var chars = [];
  [["SDET", "w1"], ["/", "s"], ["Explainer", "w2"]].forEach(function (p) {
    for (var i = 0; i < p[0].length; i++) chars.push([p[0][i], p[1]]);
  });

  function type() {
    if (done) return;
    if (i < chars.length) {
      var c = chars[i++];
      html += '<span class="' + c[1] + '">' + c[0] + "</span>";
      txt.innerHTML = html;
      setTimeout(type, c[1] === "s" ? 150 : 58);
    } else {
      intro.classList.add("is-loading");
      setTimeout(leave, 820);
    }
  }

  function leave() {
    if (done) return;
    done = true;
    txt.innerHTML = '<span class="w1">SDET</span><span class="s">/</span><span class="w2">Explainer</span>';
    var target = document.querySelector(".home-brand-name");
    if (target) {
      var a = mark.getBoundingClientRect(), b = target.getBoundingClientRect();
      var scale = b.height / a.height;
      var dx = b.left - a.left;
      var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
      mark.style.transform = "translate(" + dx + "px, " + dy + "px) scale(" + scale + ")";
    }
    intro.classList.add("is-leaving");
    root.classList.add("reveal");
    // Keep the html.intro.reveal state: removing it would re-run page animations and flicker.
    setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); root.classList.add("intro-done"); }, 900);
  }

  function skip() { if (!done) leave(); }
  intro.addEventListener("click", skip);
  document.addEventListener("keydown", skip, { once: true });

  setTimeout(type, 380);
})();
