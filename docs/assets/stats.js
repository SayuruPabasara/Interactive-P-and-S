/* IT2120 Pure-JS Statistical Math Engine (zero external dependencies) */
(function (global) {
  "use strict";

  const S = {};

  // ---- Special Functions ----
  function logGamma(z) {
    const g = 7;
    const p = [
      0.99999999999980993, 676.5203681218851, -1259.1392167224028,
      771.32342877765313, -176.61502916214059, 12.507343278686905,
      -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    z -= 1;
    let x = p[0];
    for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
    const t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  S.logGamma = logGamma;

  function logFact(n) { return logGamma(n + 1); }
  S.logFact = logFact;

  function erf(x) {
    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-x * x);
    return sign * y;
  }
  S.erf = erf;

  // Regularized lower incomplete gamma P(a, x)
  function gammaP(a, x) {
    if (x <= 0) return 0;
    if (x < a + 1) {
      let ap = a, sum = 1 / a, del = sum;
      for (let n = 1; n <= 200; n++) {
        ap += 1;
        del *= x / ap;
        sum += del;
        if (Math.abs(del) < Math.abs(sum) * 1e-12) break;
      }
      return sum * Math.exp(-x + a * Math.log(x) - logGamma(a));
    } else {
      let b = x + 1 - a, c = 1e30, d = 1 / b, h = d;
      for (let i = 1; i <= 200; i++) {
        const an = -i * (i - a);
        b += 2;
        d = an * d + b;
        if (Math.abs(d) < 1e-30) d = 1e-30;
        c = b + an / c;
        if (Math.abs(c) < 1e-30) c = 1e-30;
        d = 1 / d;
        const del = d * c;
        h *= del;
        if (Math.abs(del - 1) < 1e-12) break;
      }
      return 1 - Math.exp(-x + a * Math.log(x) - logGamma(a)) * h;
    }
  }

  // Regularized incomplete beta I_x(a, b)
  function betacf(a, b, x) {
    const MAXIT = 200, EPS = 3e-12, FPMIN = 1e-30;
    let qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= MAXIT; m++) {
      let m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < EPS) break;
    }
    return h;
  }

  function betaI(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betacf(a, b, x) / a;
    return 1 - bt * betacf(b, a, 1 - x) / b;
  }

  // ---- Descriptive Statistics ----
  S.mean = function (arr) {
    if (!arr.length) return NaN;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  };

  S.median = function (arr) {
    if (!arr.length) return NaN;
    const s = [...arr].sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  };

  S.mode = function (arr) {
    if (!arr.length) return [];
    const freq = new Map();
    let maxF = 0;
    for (const v of arr) {
      const f = (freq.get(v) || 0) + 1;
      freq.set(v, f);
      if (f > maxF) maxF = f;
    }
    if (maxF <= 1) return [];
    return [...freq.entries()].filter(([, f]) => f === maxF).map(([v]) => v).sort((a, b) => a - b);
  };

  S.quantile = function (sorted, p) {
    if (!sorted.length) return NaN;
    const idx = p * (sorted.length - 1);
    const lo = Math.floor(idx), hi = Math.ceil(idx);
    if (lo === hi) return sorted[lo];
    return sorted[lo] + (idx - lo) * (sorted[hi] - sorted[lo]);
  };

  S.fiveNumber = function (arr) {
    const s = [...arr].sort((a, b) => a - b);
    const q1 = S.quantile(s, 0.25);
    const med = S.quantile(s, 0.5);
    const q3 = S.quantile(s, 0.75);
    const iqr = q3 - q1;
    const lowerFence = q1 - 1.5 * iqr;
    const upperFence = q3 + 1.5 * iqr;
    const outliers = s.filter(v => v < lowerFence || v > upperFence);
    const inside = s.filter(v => v >= lowerFence && v <= upperFence);
    return {
      min: s[0],
      max: s[s.length - 1],
      q1, med, q3, iqr,
      lowerFence, upperFence,
      whiskerLow: inside.length ? inside[0] : s[0],
      whiskerHigh: inside.length ? inside[inside.length - 1] : s[s.length - 1],
      outliers
    };
  };

  S.variance = function (arr, sample = true) {
    if (arr.length < (sample ? 2 : 1)) return NaN;
    const m = S.mean(arr);
    const ss = arr.reduce((acc, v) => acc + (v - m) * (v - m), 0);
    return ss / (sample ? arr.length - 1 : arr.length);
  };

  S.sd = function (arr, sample = true) { return Math.sqrt(S.variance(arr, sample)); };

  // ---- Discrete Distributions ----
  S.binomPMF = function (k, n, p) {
    if (k < 0 || k > n) return 0;
    if (p <= 0) return k === 0 ? 1 : 0;
    if (p >= 1) return k === n ? 1 : 0;
    const lp = logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p);
    return Math.exp(lp);
  };

  S.binomCDF = function (k, n, p) {
    k = Math.floor(k);
    if (k < 0) return 0;
    if (k >= n) return 1;
    let sum = 0;
    for (let i = 0; i <= k; i++) sum += S.binomPMF(i, n, p);
    return Math.min(1, sum);
  };

  S.poisPMF = function (k, lambda) {
    if (k < 0 || lambda < 0) return 0;
    if (lambda === 0) return k === 0 ? 1 : 0;
    return Math.exp(k * Math.log(lambda) - lambda - logFact(k));
  };

  S.poisCDF = function (k, lambda) {
    k = Math.floor(k);
    if (k < 0) return 0;
    let sum = 0;
    for (let i = 0; i <= k; i++) sum += S.poisPMF(i, lambda);
    return Math.min(1, sum);
  };

  // ---- Continuous Distributions ----
  S.unifPDF = function (x, a, b) { return (x >= a && x <= b && b > a) ? 1 / (b - a) : 0; };
  S.unifCDF = function (x, a, b) { return x <= a ? 0 : (x >= b ? 1 : (x - a) / (b - a)); };

  S.expPDF = function (x, lambda) { return x >= 0 ? lambda * Math.exp(-lambda * x) : 0; };
  S.expCDF = function (x, lambda) { return x >= 0 ? 1 - Math.exp(-lambda * x) : 0; };

  S.normPDF = function (x, mu = 0, sd = 1) {
    const z = (x - mu) / sd;
    return Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
  };

  S.normCDF = function (x, mu = 0, sd = 1) {
    return 0.5 * (1 + erf((x - mu) / (sd * Math.SQRT2)));
  };

  // Acklam's inverse standard normal CDF
  S.normInv = function (p) {
    if (p <= 0) return -Infinity;
    if (p >= 1) return Infinity;
    const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    const plow = 0.02425, phigh = 1 - plow;
    let q, r;
    if (p < plow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
    } else if (p <= phigh) {
      q = p - 0.5; r = q * q;
      return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q / (((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
    } else {
      q = Math.sqrt(-2 * Math.log(1 - p));
      return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
    }
  };

  // Student's t
  S.tPDF = function (t, df) {
    return Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2) - 0.5 * Math.log(df * Math.PI) - ((df + 1) / 2) * Math.log(1 + (t * t) / df));
  };

  S.tCDF = function (t, df) {
    const x = df / (df + t * t);
    const ib = betaI(x, df / 2, 0.5);
    return t >= 0 ? 1 - 0.5 * ib : 0.5 * ib;
  };

  S.tInv = function (p, df) {
    let lo = -50, hi = 50;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (S.tCDF(mid, df) < p) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  };

  // Chi-Squared
  S.chi2PDF = function (x, df) {
    if (x <= 0) return df === 2 ? 0.5 : 0;
    const k = df / 2;
    return Math.exp((k - 1) * Math.log(x) - x / 2 - k * Math.log(2) - logGamma(k));
  };

  S.chi2CDF = function (x, df) {
    if (x <= 0) return 0;
    return gammaP(df / 2, x / 2);
  };

  S.chi2Inv = function (p, df) {
    if (p <= 0) return 0;
    if (p >= 1) return Infinity;
    let lo = 0, hi = Math.max(20, df + 12 * Math.sqrt(2 * df));
    while (S.chi2CDF(hi, df) < p) hi *= 2;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (S.chi2CDF(mid, df) < p) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  };

  // F distribution
  S.fCDF = function (x, d1, d2) {
    if (x <= 0) return 0;
    return betaI((d1 * x) / (d1 * x + d2), d1 / 2, d2 / 2);
  };

  // ---- Random Samplers ----
  S.randNorm = function (mu = 0, sd = 1) {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return mu + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  S.randExp = function (lambda = 1) {
    return -Math.log(1 - Math.random()) / lambda;
  };

  S.randUnif = function (a = 0, b = 1) {
    return a + Math.random() * (b - a);
  };

  S.randBimodal = function () {
    return Math.random() < 0.5 ? S.randNorm(2.2, 0.7) : S.randNorm(7.8, 0.7);
  };

  // ---- Simple Linear Regression + ANOVA ----
  S.olsSimple = function (pts) {
    const n = pts.length;
    if (n < 3) return null;
    const mx = S.mean(pts.map(p => p.x));
    const my = S.mean(pts.map(p => p.y));
    let sxx = 0, syy = 0, sxy = 0;
    for (const p of pts) {
      const dx = p.x - mx, dy = p.y - my;
      sxx += dx * dx; syy += dy * dy; sxy += dx * dy;
    }
    if (sxx === 0) return null;
    const b1 = sxy / sxx;
    const b0 = my - b1 * mx;
    const r = syy > 0 ? sxy / Math.sqrt(sxx * syy) : 0;
    const r2 = r * r;
    let ssr = 0, sse = 0;
    const residuals = pts.map(p => {
      const yhat = b0 + b1 * p.x;
      const e = p.y - yhat;
      ssr += (yhat - my) * (yhat - my);
      sse += e * e;
      return { x: p.x, y: p.y, yhat, e };
    });
    const sst = ssr + sse;
    const msr = ssr;
    const mse = sse / (n - 2);
    const fStat = mse > 0 ? msr / mse : Infinity;
    const fPval = isFinite(fStat) ? 1 - S.fCDF(fStat, 1, n - 2) : 0;
    const tStat = Math.abs(r) < 1 ? r * Math.sqrt((n - 2) / (1 - r2)) : Infinity;
    const tPval = isFinite(tStat) ? 2 * (1 - S.tCDF(Math.abs(tStat), n - 2)) : 0;
    return { n, mx, my, b0, b1, r, r2, ssr, sse, sst, msr, mse, fStat, fPval, tStat, tPval, residuals };
  };

  // ---- Small-Matrix Multiple Linear Regression (Gauss-Jordan inverse) ----
  function invertMatrix(M) {
    const n = M.length;
    const A = M.map((row, i) => [...row, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
    for (let i = 0; i < n; i++) {
      let maxR = i;
      for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[maxR][i])) maxR = r;
      [A[i], A[maxR]] = [A[maxR], A[i]];
      const piv = A[i][i];
      if (Math.abs(piv) < 1e-12) return null;
      for (let c = 0; c < 2 * n; c++) A[i][c] /= piv;
      for (let r = 0; r < n; r++) {
        if (r === i) continue;
        const f = A[r][i];
        for (let c = 0; c < 2 * n; c++) A[r][c] -= f * A[i][c];
      }
    }
    return A.map(row => row.slice(n));
  }

  S.olsMultiple = function (Xraw, y) {
    const n = y.length;
    const k = Xraw[0].length;
    const p = k + 1;
    const X = Xraw.map(row => [1, ...row]);
    const XtX = Array.from({ length: p }, () => Array(p).fill(0));
    const Xty = Array(p).fill(0);
    for (let i = 0; i < n; i++) {
      for (let a = 0; a < p; a++) {
        Xty[a] += X[i][a] * y[i];
        for (let b = 0; b < p; b++) XtX[a][b] += X[i][a] * X[i][b];
      }
    }
    const inv = invertMatrix(XtX);
    if (!inv) return null;
    const beta = Array(p).fill(0);
    for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) beta[a] += inv[a][b] * Xty[b];
    const my = S.mean(y);
    let ssr = 0, sse = 0;
    const yhat = [], resid = [];
    for (let i = 0; i < n; i++) {
      let yh = 0;
      for (let a = 0; a < p; a++) yh += X[i][a] * beta[a];
      yhat.push(yh);
      const e = y[i] - yh;
      resid.push(e);
      ssr += (yh - my) * (yh - my);
      sse += e * e;
    }
    const sst = ssr + sse;
    const r2 = sst > 0 ? ssr / sst : 0;
    const adjR2 = 1 - ((1 - r2) * (n - 1)) / (n - k - 1);
    const mse = sse / (n - p);
    const se = beta.map((_, a) => Math.sqrt(Math.max(0, mse * inv[a][a])));
    const tStats = beta.map((b, a) => (se[a] > 0 ? b / se[a] : 0));
    const pVals = tStats.map(t => 2 * (1 - S.tCDF(Math.abs(t), n - p)));
    const fStat = (ssr / k) / mse;
    const fPval = 1 - S.fCDF(fStat, k, n - p);
    return { n, k, beta, se, tStats, pVals, r2, adjR2, ssr, sse, sst, fStat, fPval, yhat, resid };
  };

  // ---- Number Formatting ----
  S.fmt = function (v, d = 3) {
    if (!isFinite(v)) return "\u221e";
    let s = Number(v).toFixed(d).replace(/\.?0+$/, "");
    if (s === "-0") s = "0";
    return s.replace("-", "\u2212");
  };

  global.Stats = S;
})(window);

