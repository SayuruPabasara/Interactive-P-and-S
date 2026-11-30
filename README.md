# Interactive Probability & Statistics (IT2120)

An interactive, zero-dependency, offline-capable visual study companion for **Probability & Statistics (IT2120)** — featuring live HTML5 Canvas charts, Monte Carlo simulations, editable data playgrounds, and local KaTeX formula cards across all 12 lectures.

## How to Use

- **Live via GitHub Pages:** Enable GitHub Pages from the `docs/` folder on your `main` branch.
- **100% Offline Locally:** Simply open [`docs/index.html`](docs/index.html) directly in any modern browser — no build step, no server, and no internet connection required (KaTeX and its fonts are bundled locally).

## Lecture Index

| # | Topic | Interactive Labs |
| :-: | :--- | :--- |
| **01** | [Introduction to Statistics](docs/lecture-01.html) | Population vs. Sample Simulator · Variable & Measurement Scale Explorer |
| **02** | [Descriptive Statistics](docs/lecture-02.html) | Histogram Bin-Width Lab · Editable Box Plot, 5-Number Summary & Outliers |
| **03** | [Probability](docs/lecture-03.html) | Interactive Venn Diagram · Two-Dice Conditional Grid · Bayes' Theorem Tree |
| **04** | [Random Variables & Discrete Distributions](docs/lecture-04.html) | Discrete PMF/CDF & $E(X)$ Builder · Binomial Playground · Poisson Approximation |
| **05** | [Continuous Probability Distributions](docs/lecture-05.html) | Uniform & Exponential PDF Shader · Normal & Z-Score Mirror · Continuity Correction |
| **06** | [Sampling Distributions & CLT](docs/lecture-06.html) | Live Central Limit Theorem Simulator · Standard Error ($\sigma/\sqrt{n}$) Explorer |
| **07** | [Statistical Inference (Hypothesis Testing)](docs/lecture-07.html) | Interactive Z-Test & P-Value Lab · Type I ($\alpha$) vs. Type II ($\beta$) Error Visualizer |
| **08** | [Confidence Intervals](docs/lecture-08.html) | 100-CI Capture-Rate Simulator · Margin of Error & Width Explorer |
| **09** | [Chi-Squared Tests](docs/lecture-09.html) | Editable Contingency Table (Association) · Goodness-of-Fit Lab |
| **10** | [Regression Analysis (Part 1: SLR)](docs/lecture-10.html) | Draggable Scatter, OLS & Squared Residuals + Live ANOVA Table · Outlier Leverage |
| **11** | [Regression Analysis (Part 2: MLR)](docs/lecture-11.html) | $R^2$ vs. Adjusted $R^2$ Overfitting Lab · MLR Diagnostics & Multicollinearity |
| **12** | [Time Series Analysis](docs/lecture-12.html) | Component Composer & Decomposition · Additive vs. Multiplicative Comparator |

## Tech Stack

- Vanilla HTML5, CSS3 (Light + Dark mode), ES6 JavaScript
- Custom Hi-DPI `<canvas>` plotting engine (`docs/assets/plot.js`)
- Pure-JS statistical distribution & regression math engine (`docs/assets/stats.js`)
- Local bundled [KaTeX](https://katex.org/) (`docs/assets/katex/`)

