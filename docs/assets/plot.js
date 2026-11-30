/* IT2120 Hi-DPI Theme-Aware HTML5 Canvas Plotting Engine */
(function (global) {
  "use strict";

  function cssVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  function themeColors() {
    return {
      acc: cssVar("--acc", "#0f766e"),
      acc2: cssVar("--acc2", "#14b8a6"),
      acc3: cssVar("--acc3", "#99f6e4"),
      ind: cssVar("--ind", "#4338ca"),
      ind2: cssVar("--ind2", "#6366f1"),
      red: cssVar("--red", "#dc2626"),
      amber: cssVar("--amber", "#d97706"),
      green: cssVar("--green", "#059669"),
      ink: cssVar("--ink", "#0f172a"),
      ink2: cssVar("--ink2", "#334155"),
      muted: cssVar("--muted", "#64748b"),
      grid: cssVar("--grid", "#eef2f6"),
      line: cssVar("--line-strong", "#cbd5e1"),
      bg: cssVar("--canvas-bg", "#ffffff")
    };
  }

  function range(a, b, step) {
    const out = [];
    if (step <= 0) return out;
    for (let v = a; v <= b + step * 1e-6; v += step) {
      out.push(Math.round(v * 1e6) / 1e6);
    }
    return out;
  }

  class Plot {
    constructor(canvas) {
      this.c = canvas;
      this.ctx = canvas.getContext("2d");
      this.h0 = parseInt(canvas.getAttribute("height"), 10) || 280;
    }

    colors() { return themeColors(); }

    setup(xmin, xmax, ymin, ymax, margins) {
      const c = this.c;
      const dpr = window.devicePixelRatio || 1;
      const w = Math.max(260, c.clientWidth || 520);
      const h = this.h0;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      c.style.height = h + "px";
      const ctx = this.ctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const col = this.colors();
      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, w, h);
      this.W = w;
      this.H = h;
      this.m = Object.assign({ l: 54, r: 18, t: 18, b: 40 }, margins || {});
      this.xmin = xmin;
      this.xmax = xmax;
      this.ymin = ymin;
      this.ymax = ymax;
      return col;
    }

    X(x) {
      return this.m.l + ((x - this.xmin) / (this.xmax - this.xmin)) * (this.W - this.m.l - this.m.r);
    }

    Y(y) {
      return this.H - this.m.b - ((y - this.ymin) / (this.ymax - this.ymin)) * (this.H - this.m.t - this.m.b);
    }

    pxToData(px, py) {
      const x = this.xmin + ((px - this.m.l) / (this.W - this.m.l - this.m.r)) * (this.xmax - this.xmin);
      const y = this.ymin + ((this.H - this.m.b - py) / (this.H - this.m.t - this.m.b)) * (this.ymax - this.ymin);
      return { x, y };
    }

    axes(xt, yt, xl, yl, opts = {}) {
      const ctx = this.ctx;
      const col = this.colors();
      const xfmt = opts.xfmt || (v => (typeof v === "number" ? Stats.fmt(v, 2) : v));
      const yfmt = opts.yfmt || (v => (typeof v === "number" ? Stats.fmt(v, 3) : v));
      ctx.save();
      ctx.font = "11.5px Inter, Segoe UI, sans-serif";
      ctx.fillStyle = col.muted;
      ctx.strokeStyle = col.grid;
      ctx.lineWidth = 1;

      (xt || []).forEach(t => {
        const x = this.X(t);
        if (x < this.m.l - 1 || x > this.W - this.m.r + 1) return;
        ctx.beginPath();
        ctx.moveTo(x, this.m.t);
        ctx.lineTo(x, this.H - this.m.b);
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillText(xfmt(t), x, this.H - this.m.b + 16);
      });

      (yt || []).forEach(t => {
        const y = this.Y(t);
        if (y < this.m.t - 1 || y > this.H - this.m.b + 1) return;
        ctx.beginPath();
        ctx.moveTo(this.m.l, y);
        ctx.lineTo(this.W - this.m.r, y);
        ctx.stroke();
        ctx.textAlign = "right";
        ctx.fillText(yfmt(t), this.m.l - 7, y + 4);
      });

      ctx.strokeStyle = col.line;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(this.m.l, this.m.t);
      ctx.lineTo(this.m.l, this.H - this.m.b);
      ctx.lineTo(this.W - this.m.r, this.H - this.m.b);
      ctx.stroke();

      ctx.fillStyle = col.ink2;
      ctx.font = "600 12px Inter, Segoe UI, sans-serif";
      if (xl) {
        ctx.textAlign = "center";
        ctx.fillText(xl, (this.m.l + this.W - this.m.r) / 2, this.H - 6);
      }
      if (yl) {
        ctx.save();
        ctx.translate(14, (this.m.t + this.H - this.m.b) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = "center";
        ctx.fillText(yl, 0, 0);
        ctx.restore();
      }
      ctx.restore();
    }

    clip() {
      const ctx = this.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.rect(this.m.l, this.m.t, this.W - this.m.l - this.m.r, this.H - this.m.t - this.m.b);
      ctx.clip();
    }

    unclip() { this.ctx.restore(); }

    curve(f, x0, x1, color, width = 2.4, dash = null, steps = 320) {
      const ctx = this.ctx;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const x = x0 + ((x1 - x0) * i) / steps;
        const y = f(x);
        if (!isFinite(y)) { started = false; continue; }
        const px = this.X(x), py = this.Y(y);
        if (!started) { ctx.moveTo(px, py); started = true; }
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    shade(f, x0, x1, fillStyle, baseline = 0, steps = 200) {
      if (x1 <= x0) return;
      const ctx = this.ctx;
      ctx.save();
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(this.X(x0), this.Y(baseline));
      for (let i = 0; i <= steps; i++) {
        const x = x0 + ((x1 - x0) * i) / steps;
        const y = f(x);
        ctx.lineTo(this.X(x), this.Y(isFinite(y) ? y : baseline));
      }
      ctx.lineTo(this.X(x1), this.Y(baseline));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    line(x1, y1, x2, y2, color, width = 1.8, dash = null) {
      const ctx = this.ctx;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(this.X(x1), this.Y(y1));
      ctx.lineTo(this.X(x2), this.Y(y2));
      ctx.stroke();
      ctx.restore();
    }

    dot(x, y, r = 5, color, ring = true) {
      const ctx = this.ctx;
      const col = this.colors();
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.X(x), this.Y(y), r, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
      if (ring) {
        ctx.strokeStyle = col.bg;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
      ctx.restore();
    }

    rect(x0, y0, x1, y1, fill, stroke, lineWidth = 1) {
      const ctx = this.ctx;
      const px0 = this.X(x0), py0 = this.Y(y0);
      const px1 = this.X(x1), py1 = this.Y(y1);
      ctx.save();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fillRect(Math.min(px0, px1), Math.min(py0, py1), Math.abs(px1 - px0), Math.abs(py1 - py0));
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.strokeRect(Math.min(px0, px1), Math.min(py0, py1), Math.abs(px1 - px0), Math.abs(py1 - py0));
      }
      ctx.restore();
    }

    label(x, y, text, opts = {}) {
      const ctx = this.ctx;
      const col = this.colors();
      ctx.save();
      ctx.font = opts.font || "600 12px Inter, Segoe UI, sans-serif";
      ctx.fillStyle = opts.color || col.ink;
      ctx.textAlign = opts.align || "center";
      ctx.fillText(text, this.X(x) + (opts.dx || 0), this.Y(y) + (opts.dy || 0));
      ctx.restore();
    }
  }

  global.Plot = Plot;
  global.plotRange = range;
  global.themeColors = themeColors;
})(window);

