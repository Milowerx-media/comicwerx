/**
 * Sketchwerx Smooth Brush Engine (v2.6)
 * Drop-in zero-dependency Storyboard Pro / SketchBook Pro–style HTML5 Canvas stroke engine.
 *
 * Features:
 * - Spacing-compensated continuous bell-curve radial falloff (solid center -> smooth 0% edges)
 * - Quadratic midpoint spline interpolation + arc-length spacing carryover (zero beading)
 * - Per-stroke offscreen opacity buffer (caps single-stroke opacity cleanly, zero dark self-overlap blotches)
 * - Seamless world/canvas-aligned additive Bristol paper grain (matches Storyboard Pro scale 8)
 * - Built-in Storyboard Pro XML–matched presets (Brush 1, Texture 1-14, Solid Brush 1, 2B Pencil, Soft Eraser)
 * - Supports Apple Pencil pressure, alpha lock, eraser mode, optional selection mask canvas, and symmetry
 *
 * Usage:
 *   const engine = new SketchwerxBrushEngine(canvas.width, canvas.height);
 *   engine.setBrush(SketchwerxBrushEngine.PRESETS.texture10);
 *   engine.setColor('#14171c');
 *
 *   // On pointerdown:
 *   engine.beginStroke(layerCanvas, x, y, pressure, { eraser: false, alphaLock: false });
 *   // On pointermove:
 *   engine.moveStroke(layerCanvas, x, y, pressure);
 *   // On pointerup / pointercancel:
 *   engine.endStroke(layerCanvas);
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SketchwerxBrushEngine = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function hexToRgb(hex) {
    const clean = String(hex || '#14171c').replace('#', '').trim();
    if (clean.length === 3) {
      return {
        r: parseInt(clean[0] + clean[0], 16) || 0,
        g: parseInt(clean[1] + clean[1], 16) || 0,
        b: parseInt(clean[2] + clean[2], 16) || 0
      };
    }
    const n = parseInt(clean, 16);
    if (Number.isNaN(n)) return { r: 20, g: 23, b: 28 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function createPaperGrainCanvas() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const W = 256, H = 256;
    const img = ctx.createImageData(W, H);
    const d = img.data;

    const hash2 = (x, y, s) => {
      const n = Math.sin(((x & 255) * 127.1 + (y & 255) * 311.7 + s * 74.7)) * 43758.5453123;
      return n - Math.floor(n);
    };
    const vnoise = (px, py, cell, seed) => {
      const gx = px / cell, gy = py / cell;
      const ix = Math.floor(gx), iy = Math.floor(gy);
      const fx = gx - ix, fy = gy - iy;
      const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
      const period = Math.max(1, Math.round(W / cell));
      const x0 = ((ix % period) + period) % period, x1 = (x0 + 1) % period;
      const y0 = ((iy % period) + period) % period, y1 = (y0 + 1) % period;
      const a = hash2(x0, y0, seed), b = hash2(x1, y0, seed);
      const c0 = hash2(x0, y1, seed), e = hash2(x1, y1, seed);
      return (a + (b - a) * ux) * (1 - uy) + (c0 + (e - c0) * ux) * uy;
    };

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const n1 = vnoise(x, y, 2, 1.1);
        const n2 = vnoise(x, y, 4, 2.7);
        const n3 = vnoise(x, y, 8, 5.3);
        const val = n1 * 0.45 + n2 * 0.35 + n3 * 0.20;
        const valley = Math.max(0, Math.min(1, (val - 0.22) / 0.72));
        const p = (y * W + x) * 4;
        d[p] = 0; d[p + 1] = 0; d[p + 2] = 0;
        d[p + 3] = Math.round(valley * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  const SBPRO_TEXTURE_BASE = {
    tipShape: 'circle',
    minSize: 0.137,
    pressGamma: 1.20,
    core: 0.06,          // Storyboard Pro hardness 0.3 / 5
    spatter: 0,
    halo: 0,
    paperGrain: 0.32,    // World-aligned additive fine Bristol tooth (scale 8)
    strokeOpacity: 0.753,// Storyboard Pro opacityRange max 75.3%
    flow: 1.0,
    pressAlpha: 0.50,
    smooth: 0.65,        // Storyboard Pro smooth 100
    spacing: 0.065,      // Storyboard Pro spacing ~7%
    count: 1,
    angleDeg: 0,
    roundness: 1.0,
    pressure: true,
    taper: false
  };

  const PRESETS = {
    brush1:     { ...SBPRO_TEXTURE_BASE, name: 'Brush 1',     size: 5 },
    texture8:   { ...SBPRO_TEXTURE_BASE, name: 'Texture 8',   size: 10 },
    texture1:   { ...SBPRO_TEXTURE_BASE, name: 'Texture 1',   size: 15 },
    texture6:   { ...SBPRO_TEXTURE_BASE, name: 'Texture 6',   size: 20 },
    texture7:   { ...SBPRO_TEXTURE_BASE, name: 'Texture 7',   size: 25 },
    texture10:  { ...SBPRO_TEXTURE_BASE, name: 'Texture 10',  size: 30 },
    texture11:  { ...SBPRO_TEXTURE_BASE, name: 'Texture 11',  size: 35 },
    texture12:  { ...SBPRO_TEXTURE_BASE, name: 'Texture 12',  size: 40 },
    texture13:  { ...SBPRO_TEXTURE_BASE, name: 'Texture 13',  size: 45 },
    texture14:  { ...SBPRO_TEXTURE_BASE, name: 'Texture 14',  size: 56.8 },
    texture11L: { ...SBPRO_TEXTURE_BASE, name: 'Texture 11L', size: 61 },

    solidBrush1: {
      name: 'Solid Brush 1',
      tipShape: 'circle',
      size: 5,
      minSize: 0.20,
      pressGamma: 1.25,
      core: 1.0,          // Storyboard Pro hardness 5 / 5
      spatter: 0,
      halo: 0,
      paperGrain: 0,
      strokeOpacity: 1.0,
      flow: 1.0,
      pressAlpha: 0.0,
      smooth: 0.22,
      spacing: 0.05,
      count: 1,
      angleDeg: 0,
      roundness: 1.0,
      pressure: true,
      taper: false
    },

    pencil2B: {
      name: '2B Pencil 2.5',
      tipShape: 'circle',
      size: 2.5,
      minSize: 0.14,
      pressGamma: 1.25,
      core: 0.24,
      spatter: 0,
      halo: 0,
      paperGrain: 0.34,
      strokeOpacity: 0.92,
      flow: 0.96,
      pressAlpha: 0.45,
      smooth: 0.28,
      spacing: 0.045,
      count: 1,
      angleDeg: 0,
      roundness: 0.92,
      pressure: true,
      taper: false
    },

    softAirbrush: {
      name: 'Velvet Mist 45',
      tipShape: 'circle',
      size: 45,
      minSize: 0.25,
      pressGamma: 1.1,
      core: 0.02,
      spatter: 0,
      halo: 0.25,
      paperGrain: 0,
      strokeOpacity: 0.65,
      flow: 0.35,
      pressAlpha: 0.75,
      smooth: 0.35,
      spacing: 0.06,
      count: 1,
      angleDeg: 0,
      roundness: 1.0,
      pressure: true,
      taper: false
    },

    softEraser: {
      name: 'Soft Kneaded 20',
      tipShape: 'circle',
      size: 20,
      minSize: 0.25,
      pressGamma: 1.0,
      core: 0.10,
      spatter: 0,
      halo: 0,
      paperGrain: 0,
      strokeOpacity: 0.85,
      flow: 0.90,
      pressAlpha: 0.65,
      smooth: 0.22,
      spacing: 0.06,
      count: 1,
      angleDeg: 0,
      roundness: 1.0,
      pressure: true,
      taper: false
    }
  };

  class SketchwerxBrushEngine {
    constructor(width = 1600, height = 1100) {
      this.docW = width;
      this.docH = height;
      this.color = '#14171c';
      this.brush = { ...PRESETS.texture8 };

      this.preCanvas = document.createElement('canvas');
      this.preCtx = this.preCanvas.getContext('2d');
      this.strokeCanvas = document.createElement('canvas');
      this.strokeCtx = this.strokeCanvas.getContext('2d');
      this.tmpCanvas = document.createElement('canvas');
      this.tmpCtx = this.tmpCanvas.getContext('2d');

      this.dabScratch = document.createElement('canvas');
      this.dabScratch.width = 256;
      this.dabScratch.height = 256;
      this.dabScratchCtx = this.dabScratch.getContext('2d');

      this.paperGrainCanvas = createPaperGrainCanvas();
      this.paperGrainPattern = this.dabScratchCtx.createPattern(this.paperGrainCanvas, 'repeat');

      this.active = false;
      this.lastPt = null;
      this.lastMidPt = null;
      this.distRem = 0;
      this.opts = { eraser: false, alphaLock: false, maskCanvas: null, symmetryFn: null };

      this.resize(width, height);
    }

    resize(width, height) {
      this.docW = Math.max(1, Math.round(width));
      this.docH = Math.max(1, Math.round(height));
      [this.preCanvas, this.strokeCanvas, this.tmpCanvas].forEach(c => {
        if (c.width !== this.docW || c.height !== this.docH) {
          c.width = this.docW;
          c.height = this.docH;
        }
      });
    }

    setColor(hex) {
      this.color = hex || '#14171c';
    }

    setBrush(params) {
      this.brush = { ...this.brush, ...params };
    }

    computeEffectiveSize(baseSize, pressure, isAutoPreview = false) {
      const b = this.brush;
      const minFrac = b.minSize !== undefined ? b.minSize : 0.08;
      const gamma = b.pressGamma !== undefined ? b.pressGamma : 1.25;
      let eff = baseSize;
      if (b.pressure && !isAutoPreview) {
        const p = Math.max(0, Math.min(1, pressure));
        const curved = Math.pow(p, gamma);
        eff = baseSize * (minFrac + (1 - minFrac) * curved);
      } else if (isAutoPreview) {
        eff = baseSize * (0.15 + 0.85 * Math.pow(Math.max(0, Math.min(1, pressure)), 0.85));
      }
      if (b.taper && !isAutoPreview) {
        eff *= (0.25 + 0.75 * Math.sin(Math.min(1, pressure) * Math.PI * 0.5));
      }
      return Math.max(0.4, eff);
    }

    computeStep(effSize) {
      const b = this.brush;
      const minor = Math.max(0.5, effSize * Math.min(1, b.roundness || 1));
      const sp = Math.max(0.025, Math.min(0.45, b.spacing !== undefined ? b.spacing : 0.055));
      return Math.max(0.35, minor * sp);
    }

    _drawDabShape(ctx, cx, cy, rad, outerR, r, g, bl, dabAlpha, isEraser) {
      const b = this.brush;
      ctx.save();
      ctx.translate(cx, cy);
      if (b.angleDeg) ctx.rotate((b.angleDeg * Math.PI) / 180);
      ctx.scale(1, b.roundness || 1);

      const core = Math.max(0, Math.min(1, b.core !== undefined ? b.core : 0.5));
      const softness = 1 - core;

      if (b.tipShape === 'square' || b.tipShape === 'diamond') {
        if (b.tipShape === 'diamond') ctx.rotate(Math.PI / 4);
        const s = rad * 1.75;
        if (softness > 0.08) {
          for (let k = 3; k >= 1; k--) {
            const scaleK = 1 + (k - 1) * 0.18 * softness;
            const aK = dabAlpha * (k === 1 ? 1.0 : (k === 2 ? 0.32 : 0.11));
            ctx.fillStyle = `rgba(${r},${g},${bl},${Math.min(1, aK)})`;
            const ks = s * scaleK;
            ctx.fillRect(-ks / 2, -ks / 2, ks, ks);
          }
        } else {
          ctx.fillStyle = `rgba(${r},${g},${bl},${Math.min(1, dabAlpha)})`;
          ctx.fillRect(-s / 2, -s / 2, s, s);
        }
      } else if (core >= 0.94 && (b.halo || 0) <= 0.04) {
        const effR = Math.max(0.5, outerR);
        const aaStop = Math.max(0.05, Math.min(0.96, (effR - 1.1) / effR));
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, effR);
        grad.addColorStop(0, `rgba(${r},${g},${bl},${Math.min(1, dabAlpha)})`);
        grad.addColorStop(aaStop, `rgba(${r},${g},${bl},${Math.min(1, dabAlpha)})`);
        grad.addColorStop(1, `rgba(${r},${g},${bl},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(0, 0, effR, 0, Math.PI * 2); ctx.fill();
      } else {
        const effR = Math.max(0.65, outerR);
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, effR);
        const falloffPow = 1.15 + softness * 1.65;
        const stops = [0, 0.14, 0.28, 0.42, 0.56, 0.70, 0.82, 0.92, 1.0];
        for (let i = 0; i < stops.length; i++) {
          const t = stops[i];
          let w;
          if (t <= core * 0.85) w = 1.0;
          else if (t >= 1.0) w = 0.0;
          else {
            const u = (t - core * 0.85) / Math.max(0.05, 1.0 - core * 0.85);
            w = Math.pow(Math.max(0, 1 - u * u), falloffPow);
          }
          const a = Math.min(1, Math.max(0, dabAlpha * w));
          grad.addColorStop(t, `rgba(${r},${g},${bl},${a.toFixed(4)})`);
        }
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(0, 0, effR, 0, Math.PI * 2); ctx.fill();
      }

      if (!isEraser && (b.spatter || 0) > 0.04 && rad * 2 >= 2.0) {
        const count = Math.floor(1 + b.spatter * Math.min(10, rad * 0.65));
        for (let i = 0; i < count; i++) {
          const ang = Math.random() * Math.PI * 2;
          const dist = rad * (0.45 + Math.pow(Math.random(), 0.75) * (0.5 + b.spatter * 0.7));
          const sx = Math.cos(ang) * dist, sy = Math.sin(ang) * dist;
          const sr = Math.max(0.35, Math.min(1.4, rad * 0.08) * (0.4 + Math.random() * 0.8));
          const sa = dabAlpha * (0.14 + Math.random() * 0.35) * Math.max(0, 1 - dist / (outerR * 1.35));
          if (sa > 0.01) {
            ctx.fillStyle = `rgba(${r},${g},${bl},${sa.toFixed(4)})`;
            ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    _stampDab(x, y, pressure, spacingRatio) {
      const b = this.brush;
      const isEraser = !!this.opts.eraser;
      const effSize = this.computeEffectiveSize(b.size, pressure, false);
      const rad = Math.max(0.35, effSize * 0.5);
      const core = Math.max(0, Math.min(1, b.core !== undefined ? b.core : 0.5));
      const softness = 1 - core;
      const pAlpha = b.pressAlpha !== undefined ? b.pressAlpha : 0.5;
      const pressFactor = b.pressure ? ((1 - pAlpha) + pAlpha * Math.max(0.05, pressure)) : 1.0;
      const flowEff = Math.max(0.02, Math.min(1, (b.flow !== undefined ? b.flow : 0.9) * pressFactor));
      const stamps = Math.max(1, b.count || 1);
      const outerR = rad * (1 + (b.halo || 0) * 0.45);

      let dabAlpha;
      if (core >= 0.92 && (b.halo || 0) <= 0.04) {
        dabAlpha = Math.min(1, Math.max(0.18, flowEff * (0.55 + Math.min(1, spacingRatio * 8) * 0.45)));
      } else {
        const falloffPow = 1.15 + softness * 1.65;
        const chordIntegral = 2.0 / Math.sqrt(1 + 1.25 * falloffPow);
        const targetTau = (b.flow <= 0.48) ? (2.6 * flowEff) : (0.5 + 3.9 * flowEff);
        dabAlpha = Math.max(0.025, Math.min(1.0, (targetTau * 2 * Math.max(0.02, spacingRatio)) / chordIntegral));
      }

      const { r, g, b: bl } = isEraser ? { r: 0, g: 0, b: 0 } : hexToRgb(this.color);
      const usePaperGrain = !isEraser && (b.paperGrain || 0) > 0.02 && effSize >= 1.5;

      const pts = typeof this.opts.symmetryFn === 'function' ? this.opts.symmetryFn(x, y) : [{ x, y }];
      for (let pIdx = 0; pIdx < pts.length; pIdx++) {
        const pt = pts[pIdx];
        for (let cIdx = 0; cIdx < stamps; cIdx++) {
          const jx = stamps > 1 ? (Math.random() - 0.5) * rad * 0.75 : 0;
          const jy = stamps > 1 ? (Math.random() - 0.5) * rad * 0.75 : 0;
          const px = pt.x + jx, py = pt.y + jy;

          if (usePaperGrain) {
            const pad = Math.ceil(outerR * (1 + (b.spatter || 0) * 0.4) + 3);
            const box = pad * 2;
            if (this.dabScratch.width < box || this.dabScratch.height < box) {
              this.dabScratch.width = Math.max(256, box);
              this.dabScratch.height = Math.max(256, box);
            }
            const dctx = this.dabScratchCtx;
            dctx.save();
            dctx.globalCompositeOperation = 'source-over';
            dctx.globalAlpha = 1;
            dctx.clearRect(0, 0, box, box);
            this._drawDabShape(dctx, pad, pad, rad, outerR, r, g, bl, dabAlpha, false);
            dctx.globalCompositeOperation = 'destination-out';
            dctx.globalAlpha = Math.min(0.85, b.paperGrain * 0.72);
            dctx.translate(pad - px, pad - py);
            dctx.fillStyle = this.paperGrainPattern;
            dctx.fillRect(px - pad, py - pad, box, box);
            dctx.restore();
            this.strokeCtx.drawImage(this.dabScratch, 0, 0, box, box, px - pad, py - pad, box, box);
          } else {
            this._drawDabShape(this.strokeCtx, px, py, rad, outerR, r, g, bl, dabAlpha, isEraser);
          }
        }
      }
    }

    _walkQuadratic(p0, ctrl, p1) {
      const chord = Math.hypot(ctrl.x - p0.x, ctrl.y - p0.y) + Math.hypot(p1.x - ctrl.x, p1.y - ctrl.y);
      if (chord < 0.05) return;
      const avgP = (p0.p + ctrl.p + p1.p) / 3;
      const avgEff = this.computeEffectiveSize(this.brush.size, avgP, false);
      const step = this.computeStep(avgEff);
      const spacingRatio = step / Math.max(0.5, avgEff);

      let d = step - this.distRem;
      if (d <= 0) d = step;
      let lastDrawnD = -this.distRem;
      while (d <= chord) {
        const t = Math.max(0, Math.min(1, d / chord));
        const omt = 1 - t;
        const sx = omt * omt * p0.x + 2 * omt * t * ctrl.x + t * t * p1.x;
        const sy = omt * omt * p0.y + 2 * omt * t * ctrl.y + t * t * p1.y;
        const sp = omt * omt * p0.p + 2 * omt * t * ctrl.p + t * t * p1.p;
        this._stampDab(sx, sy, sp, spacingRatio);
        lastDrawnD = d;
        d += step;
      }
      this.distRem = Math.max(0, chord - lastDrawnD);
    }

    _flush(targetCanvas) {
      const ctx = targetCanvas.getContext('2d');
      const maxOp = Math.max(0.05, Math.min(1, this.brush.strokeOpacity !== undefined ? this.brush.strokeOpacity : 1.0));
      let src = this.strokeCanvas;

      if (this.opts.maskCanvas) {
        this.tmpCtx.save();
        this.tmpCtx.globalCompositeOperation = 'source-over';
        this.tmpCtx.clearRect(0, 0, this.docW, this.docH);
        this.tmpCtx.drawImage(this.strokeCanvas, 0, 0);
        this.tmpCtx.globalCompositeOperation = 'destination-in';
        this.tmpCtx.drawImage(this.opts.maskCanvas, 0, 0);
        this.tmpCtx.restore();
        src = this.tmpCanvas;
      }

      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, this.docW, this.docH);
      ctx.drawImage(this.preCanvas, 0, 0);

      ctx.globalAlpha = maxOp;
      if (this.opts.eraser) ctx.globalCompositeOperation = 'destination-out';
      else if (this.opts.alphaLock) ctx.globalCompositeOperation = 'source-atop';
      else ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(src, 0, 0);
      ctx.restore();
    }

    beginStroke(targetCanvas, x, y, pressure = 0.72, opts = {}) {
      if (targetCanvas.width !== this.docW || targetCanvas.height !== this.docH) {
        this.resize(targetCanvas.width, targetCanvas.height);
      }
      this.opts = {
        eraser: !!opts.eraser,
        alphaLock: !!opts.alphaLock,
        maskCanvas: opts.maskCanvas || null,
        symmetryFn: opts.symmetryFn || null
      };
      this.preCtx.clearRect(0, 0, this.docW, this.docH);
      this.preCtx.drawImage(targetCanvas, 0, 0);
      this.strokeCtx.clearRect(0, 0, this.docW, this.docH);

      const p = (pressure > 0 && pressure <= 1) ? pressure : 0.72;
      this.active = true;
      this.lastPt = { x, y, p };
      this.lastMidPt = { x, y, p };
      this.distRem = 0;

      this._stampDab(x, y, p, 0.22);
      this._flush(targetCanvas);
    }

    moveStroke(targetCanvas, x, y, pressure = 0.72) {
      if (!this.active || !this.lastPt) return;
      const sm = Math.min(0.68, (this.brush.smooth || 0.2) * 0.62);
      const tx = this.lastPt.x * sm + x * (1 - sm);
      const ty = this.lastPt.y * sm + y * (1 - sm);
      const p = (pressure > 0 && pressure <= 1) ? pressure : 0.72;

      const nextPt = { x: tx, y: ty, p };
      const nextMid = {
        x: (this.lastPt.x + tx) * 0.5,
        y: (this.lastPt.y + ty) * 0.5,
        p: (this.lastPt.p + p) * 0.5
      };
      this._walkQuadratic(this.lastMidPt || this.lastPt, this.lastPt, nextMid);
      this._flush(targetCanvas);
      this.lastMidPt = nextMid;
      this.lastPt = nextPt;
    }

    endStroke(targetCanvas) {
      if (!this.active) return;
      if (this.lastMidPt && this.lastPt && targetCanvas) {
        this._walkQuadratic(this.lastMidPt, this.lastPt, this.lastPt);
        this._flush(targetCanvas);
      }
      this.active = false;
      this.lastPt = null;
      this.lastMidPt = null;
      this.distRem = 0;
    }

    cancelStroke(targetCanvas) {
      if (!this.active) return;
      if (targetCanvas) {
        const ctx = targetCanvas.getContext('2d');
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.clearRect(0, 0, this.docW, this.docH);
        ctx.drawImage(this.preCanvas, 0, 0);
        ctx.restore();
      }
      this.active = false;
      this.lastPt = null;
      this.lastMidPt = null;
      this.distRem = 0;
    }

    /**
     * Replay a stored array of editable stroke points [{ x, y, p }, ...] onto targetCanvas
     * using the exact same quadratic spline, spacing-compensated bell-curve falloff,
     * per-stroke opacity cap, and world-aligned paper grain.
     * Ideal for vector/stroke-data apps (e.g. Comicwerx) that re-render strokes after
     * lasso, node editing, cutting, undo, or file load.
     */
    renderStrokePoints(targetCanvas, points, brushParams, colorHex, opts = {}) {
      if (!targetCanvas || !Array.isArray(points) || !points.length) return;
      const prevBrush = { ...this.brush };
      const prevColor = this.color;
      if (brushParams) this.setBrush(brushParams);
      if (colorHex) this.setColor(colorHex);

      if (targetCanvas.width !== this.docW || targetCanvas.height !== this.docH) {
        this.resize(targetCanvas.width, targetCanvas.height);
      }
      this.opts = {
        eraser: !!opts.eraser,
        alphaLock: !!opts.alphaLock,
        maskCanvas: opts.maskCanvas || null,
        symmetryFn: opts.symmetryFn || null
      };
      this.preCtx.clearRect(0, 0, this.docW, this.docH);
      this.preCtx.drawImage(targetCanvas, 0, 0);
      this.strokeCtx.clearRect(0, 0, this.docW, this.docH);

      const p0 = points[0];
      const p0Val = (p0.p > 0 && p0.p <= 1) ? p0.p : ((p0.pressure > 0 && p0.pressure <= 1) ? p0.pressure : 0.72);
      this.lastPt = { x: p0.x, y: p0.y, p: p0Val };
      this.lastMidPt = { x: p0.x, y: p0.y, p: p0Val };
      this.distRem = 0;

      this._stampDab(p0.x, p0.y, p0Val, points.length === 1 ? 0.22 : 0.14);
      for (let i = 1; i < points.length; i++) {
        const pt = points[i];
        const pv = (pt.p > 0 && pt.p <= 1) ? pt.p : ((pt.pressure > 0 && pt.pressure <= 1) ? pt.pressure : 0.72);
        const nextPt = { x: pt.x, y: pt.y, p: pv };
        const nextMid = {
          x: (this.lastPt.x + pt.x) * 0.5,
          y: (this.lastPt.y + pt.y) * 0.5,
          p: (this.lastPt.p + pv) * 0.5
        };
        this._walkQuadratic(this.lastMidPt, this.lastPt, nextMid);
        this.lastMidPt = nextMid;
        this.lastPt = nextPt;
      }
      if (points.length > 1) {
        this._walkQuadratic(this.lastMidPt, this.lastPt, this.lastPt);
      }
      this._flush(targetCanvas);

      this.lastPt = null;
      this.lastMidPt = null;
      this.distRem = 0;
      this.brush = prevBrush;
      this.color = prevColor;
    }
  }

  SketchwerxBrushEngine.isPenEraserEvent = function (e) {
    return !!(e && (e.pointerType === 'eraser' || e.button === 5 || (e.buttons & 32) !== 0));
  };
  SketchwerxBrushEngine.PRESETS = PRESETS;
  return SketchwerxBrushEngine;
}));
