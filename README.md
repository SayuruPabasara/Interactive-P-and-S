<div align="center">

# 📊 Interactive Probability & Statistics

### *Visual, Hands-On Learning Labs for IT2120*

[![Live Site](https://img.shields.io/badge/Live_Site-GitHub_Pages-0f766e?style=for-the-badge&logo=githubpages&logoColor=white)](https://sayurupabasara.github.io/Interactive-P-and-S/)
[![Lectures](https://img.shields.io/badge/Lectures-12_Modules-4338ca?style=for-the-badge)](https://sayurupabasara.github.io/Interactive-P-and-S/)
[![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#architecture--tech-stack)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#architecture--tech-stack)
[![KaTeX](https://img.shields.io/badge/KaTeX-Bundled_Offline-329895?style=for-the-badge)](#architecture--tech-stack)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

*A zero-dependency, 100% offline-capable interactive web app designed for university Probability & Statistics (**IT2120**) self-study and exam prep.*

[**Launch Interactive Site**](https://sayurupabasara.github.io/Interactive-P-and-S/) · [**Curriculum Index**](#-curriculum-index) · [**Run Offline**](#-getting-started) · [**Architecture**](#-project-structure)

</div>

---

## 🎯 About The Project

Traditional probability and statistics slides show static formulas and frozen curves. **Interactive Probability & Statistics** turns all 12 IT2120 lectures into live, browser-based visual labs where you can slide parameters, run Monte Carlo simulations, drag regression points, edit contingency tables, and immediately see the math respond.

### ✨ Key Highlights

- **🎛️ Live Parameter Sliders & Shaded Regions** — Manipulate $\mu$, $\sigma$, $n$, $p$, $\lambda$, and $\alpha$ to watch PDFs, CDFs, Z-scores, and $\chi^2$ rejection regions update in real time.
- **🎲 Monte Carlo Simulations** — Run live Central Limit Theorem (CLT) draws, population-vs-sample experiments, and 60-sample Confidence Interval capture-rate simulations.
- **✏️ Editable Data Playgrounds** — Add/edit histogram & box plot values, test outlier leverage by dragging OLS scatter points, and edit $\chi^2$ contingency tables with live $E_{ij} \ge 5$ checks.
- **📚 Built-In Slide Presets & Formula Cards** — One-click presets pre-loaded with IT2120 worked examples alongside publication-grade KaTeX equations.
- **⚡ Zero Build Step & 100% Offline** — Pure HTML, CSS, and ES6 JS with locally bundled KaTeX fonts, responsive layout, and persistent Light/Dark mode.

---

## 🗺️ Learning Path

```mermaid
flowchart LR
    A["Phase 1: Foundations & EDA<br/>(Lectures 01–02)"] --> B["Phase 2: Probability & Distributions<br/>(Lectures 03–05)"]
    B --> C["Phase 3: Sampling & Inference<br/>(Lectures 06–09)"]
    C --> D["Phase 4: Regression & Time Series<br/>(Lectures 10–12)"]
```

---

## 📚 Curriculum Index

| # | Module | Interactive Labs & Visualizations | Live Lab |
| :-: | :--- | :--- | :-: |
| **01** | **Introduction to Statistics** | Population vs. Sample Simulator · Variable & Measurement Scale Sandbox (°C vs. Kelvin) | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-01.html) |
| **02** | **Descriptive Statistics** | Histogram Bin-Width Lab · Editable Box Plot, 5-Number Summary & $1.5\,\text{IQR}$ Outliers | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-02.html) |
| **03** | **Probability** | Interactive Venn Diagram · Two-Dice Conditional Grid · Bayes' Theorem Mosaic | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-03.html) |
| **04** | **Random Variables & Discrete Distributions** | Discrete PMF/CDF & $aX+b$ Explorer · Binomial Playground · Poisson Approximation | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-04.html) |
| **05** | **Continuous Probability Distributions** | Uniform & Exponential PDF Shader · Normal/$Z$ Mirror · $\pm 0.5$ Continuity Correction | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-05.html) |
| **06** | **Sampling Distributions & CLT** | Live Central Limit Theorem Simulator · Standard Error ($\sigma/\sqrt{n}$) Explorer | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-06.html) |
| **07** | **Statistical Inference (Hypothesis Testing)** | Interactive Z-Test (Rejection Region vs. P-Value) · Type I ($\alpha$) vs. Type II ($\beta$) Errors | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-07.html) |
| **08** | **Confidence Intervals** | 60-Sample CI Capture-Rate Simulator · Margin of Error & Width Explorer | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-08.html) |
| **09** | **Chi-Squared Tests** | Editable Contingency Table (Association + $E_{ij}$ Rules) · Goodness-of-Fit Lab | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-09.html) |
| **10** | **Regression Analysis (Part 1: SLR)** | Draggable Scatter, OLS Line & Residuals · Live ANOVA Table & Residual Plot | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-10.html) |
| **11** | **Regression Analysis (Part 2: MLR)** | 100-House Real Estate MLR ($R^2$ vs. Adjusted $R^2$ Overfitting) · Multicollinearity VIF | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-11.html) |
| **12** | **Time Series Analysis** | Trend/Seasonal/Cyclical/Irregular Composer · Additive vs. Multiplicative Forecast | [Open →](https://sayurupabasara.github.io/Interactive-P-and-S/lecture-12.html) |

---

## 🚀 Getting Started

### Option 1: Open Online (Recommended)
Visit the live GitHub Pages site directly — no installation needed:  
👉 **[https://sayurupabasara.github.io/Interactive-P-and-S/](https://sayurupabasara.github.io/Interactive-P-and-S/)**

### Option 2: Run 100% Offline Locally

```bash
git clone https://github.com/SayuruPabasara/Interactive-P-and-S.git
cd Interactive-P-and-S
```

Open `docs/index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari). Everything — including KaTeX fonts and statistical engines — runs locally without internet access.

*(Optional)* Serve locally if you prefer a local URL:
```bash
python -m http.server 8000 --directory docs
# Open http://localhost:8000
```

---

## 📂 Project Structure

```plaintext
Interactive-P-and-S/
├── docs/                       # GitHub Pages root (published site)
│   ├── index.html              # Course landing hub & lecture cards
│   ├── lecture-01.html         # ... through lecture-12.html
│   └── assets/
│       ├── style.css           # Light/dark academic theme & responsive layout
│       ├── plot.js             # Hi-DPI theme-aware HTML5 Canvas engine
│       ├── stats.js            # Pure-JS distributions, quantiles & OLS/MLR math
│       ├── ui.js               # Sticky nav, lecture switcher, theme & KaTeX init
│       └── katex/              # Locally bundled KaTeX JS, CSS & WOFF2 fonts
├── .gitignore                  # Keeps local lecture slides (data/) out of Git
├── LICENSE                     # MIT License
└── README.md                   # Project overview & curriculum hub
```

---

## 🛠️ Architecture & Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Markup & Styling** | Vanilla HTML5 + CSS3 Custom Properties | Zero-build static pages with instant Light/Dark theme switching |
| **Charting** | Custom HTML5 `<canvas>` Engine (`plot.js`) | Crisp retina-scaled curves, shaded tails, histograms, box plots & drag interactions |
| **Math Engine** | Pure ES6 JavaScript (`stats.js`) | Lanczos log-gamma, incomplete beta/gamma CDFs, Acklam inverse Normal, OLS & matrix MLR |
| **Typesetting** | Local [KaTeX](https://katex.org/) | Publication-grade LaTeX math rendering completely offline |
| **Hosting** | GitHub Pages (`/docs`) | Free, zero-maintenance static deployment from `main` |

---

## 🤝 Contributing

Found a bug, a math edge case, or want to add a new preset or worked example?

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/new-preset`)
3. Commit your changes (`git commit -m "feat(lectures): add new example preset"`)
4. Push to the branch (`git push origin feat/new-preset`)
5. Open a Pull Request

---

## 📝 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for full details.

---

## 🙏 Acknowledgments

- Visual pedagogy inspired by [**Seeing Theory**](https://seeing-theory.brown.edu/) and [**AdhiDevX369/ml-begginer**](https://github.com/AdhiDevX369/ml-begginer).
- Curriculum structure aligned with **IT2120 — Probability and Statistics**.

<div align="center">
  <p>⭐ Star this repository if these interactive labs help you master Probability &amp; Statistics!</p>
</div>
