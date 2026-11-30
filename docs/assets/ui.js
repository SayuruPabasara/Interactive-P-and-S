/* IT2120 Shared Navigation, Theme Toggle & Offline KaTeX Renderer */
(function (global) {
  "use strict";

  const LECTURES = [
    { num: "01", file: "lecture-01.html", title: "Introduction to Statistics", short: "01 · Intro to Statistics" },
    { num: "02", file: "lecture-02.html", title: "Descriptive Statistics", short: "02 · Descriptive Statistics" },
    { num: "03", file: "lecture-03.html", title: "Probability", short: "03 · Probability" },
    { num: "04", file: "lecture-04.html", title: "Random Variables & Discrete Distributions", short: "04 · Discrete RVs & Distributions" },
    { num: "05", file: "lecture-05.html", title: "Continuous Probability Distributions", short: "05 · Continuous Distributions" },
    { num: "06", file: "lecture-06.html", title: "Sampling Distributions & CLT", short: "06 · Sampling & CLT" },
    { num: "07", file: "lecture-07.html", title: "Statistical Inference (Hypothesis Testing)", short: "07 · Hypothesis Testing" },
    { num: "08", file: "lecture-08.html", title: "Confidence Intervals", short: "08 · Confidence Intervals" },
    { num: "09", file: "lecture-09.html", title: "Chi-Squared Tests", short: "09 · Chi-Squared Tests" },
    { num: "10", file: "lecture-10.html", title: "Regression Analysis (Part 1: SLR)", short: "10 · Simple Linear Regression" },
    { num: "11", file: "lecture-11.html", title: "Regression Analysis (Part 2: MLR)", short: "11 · Multiple Linear Regression" },
    { num: "12", file: "lecture-12.html", title: "Time Series Analysis", short: "12 · Time Series Analysis" }
  ];

  global.IT2120_LECTURES = LECTURES;

  // Apply persisted theme immediately
  const savedTheme = localStorage.getItem("it2120-theme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  function currentFile() {
    const p = window.location.pathname.split("/").pop();
    return p || "index.html";
  }

  function renderMath(el) {
    if (typeof global.renderMathInElement === "function") {
      global.renderMathInElement(el || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }
  global.renderMath = renderMath;

  function buildShell() {
    const file = currentFile();
    const idx = LECTURES.findIndex(l => l.file === file);
    const isHub = idx === -1;

    // Top sticky navigation bar
    const nav = document.createElement("nav");
    nav.className = "topbar";
    const options = [
      `<option value="index.html"${isHub ? " selected" : ""}>All Lectures (Hub)</option>`,
      ...LECTURES.map(l => `<option value="${l.file}"${l.file === file ? " selected" : ""}>${l.short}</option>`)
    ].join("");

    const prevBtn = idx > 0 ? `<a class="icon-btn" href="${LECTURES[idx - 1].file}">&larr; Prev</a>` : "";
    const nextBtn = idx >= 0 && idx < LECTURES.length - 1 ? `<a class="icon-btn" href="${LECTURES[idx + 1].file}">Next &rarr;</a>` : "";
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    nav.innerHTML = `
      <div class="topbar-inner">
        <a class="brand" href="index.html">
          <span class="brand-badge">IT2120</span>
          <span>Interactive Probability &amp; Statistics</span>
        </a>
        <div class="nav-controls">
          <select class="nav-select" aria-label="Jump to lecture">${options}</select>
          ${prevBtn}
          ${nextBtn}
          <button class="icon-btn" id="themeToggle" type="button" title="Toggle light/dark mode">${isDark ? "☀ Light" : "☾ Dark"}</button>
        </div>
      </div>
    `;
    document.body.prepend(nav);

    nav.querySelector(".nav-select").addEventListener("change", e => {
      window.location.href = e.target.value;
    });

    const toggle = nav.querySelector("#themeToggle");
    toggle.addEventListener("click", () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      if (dark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("it2120-theme", "light");
        toggle.textContent = "☾ Dark";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("it2120-theme", "dark");
        toggle.textContent = "☀ Light";
      }
      window.dispatchEvent(new Event("themechange"));
    });

    // Footer with pager on lecture pages
    const footer = document.createElement("footer");
    footer.className = "page-footer";
    footer.innerHTML = `
      <div>IT2120 Probability &amp; Statistics · Works 100% offline with local KaTeX &amp; HTML5 Canvas.</div>
      <div class="pager">
        ${isHub ? "" : `<a class="icon-btn" href="index.html">All 12 Lectures</a>`}
        ${prevBtn}
        ${nextBtn}
      </div>
    `;
    document.body.append(footer);
  }

  // Helper: register a redraw function on resize & themechange
  global.onRedraw = function (fn) {
    window.addEventListener("resize", fn);
    window.addEventListener("themechange", fn);
  };

  document.addEventListener("DOMContentLoaded", () => {
    buildShell();
    renderMath(document.body);
  });
})(window);

