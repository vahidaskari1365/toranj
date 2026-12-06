"use client";

import { useEffect, useRef } from "react";
import { LOGO_POINTS } from "@/lib/logoPoints";

/**
 * Toranj logo assembly (Canvas 2D) — three cinematic phases:
 *  1) NEON BLOOM — bright green neon sparks fade in, twinkle and drift slowly
 *  2) GATHERING  — they swoop along curved bezier paths with comet trails,
 *                  deliberately slower, and converge on each other
 *  3) LOGO ALIVE — they settle into the exact Toranj mark (points sampled
 *                  from the real logo.svg with its own gradient colours,
 *                  #50B70D -> #33B44A family), breathing with a light sheen
 */

type Sprite = HTMLCanvasElement;

function makeSprite(rgb: [number, number, number], core = 0.28) {
  const s = document.createElement("canvas");
  s.width = 64;
  s.height = 64;
  const c = s.getContext("2d")!;
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, `rgba(255,255,255,0.95)`);
  g.addColorStop(core, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.9)`);
  g.addColorStop(0.62, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.28)`);
  g.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return s;
}

/* big soft halo — no hot core, for bokeh depth orbs */
function makeBokeh(rgb: [number, number, number]) {
  const s = document.createElement("canvas");
  s.width = 64;
  s.height = 64;
  const c = s.getContext("2d")!;
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.55)`);
  g.addColorStop(0.55, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.18)`);
  g.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return s;
}

/* 4-point star flare for the brightest sparkles */
function makeFlare(rgb: [number, number, number]) {
  const s = document.createElement("canvas");
  s.width = 128;
  s.height = 128;
  const c = s.getContext("2d")!;
  c.globalCompositeOperation = "lighter";
  const core = c.createRadialGradient(64, 64, 0, 64, 64, 26);
  core.addColorStop(0, "rgba(255,255,255,0.95)");
  core.addColorStop(0.5, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.75)`);
  core.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
  c.fillStyle = core;
  c.fillRect(0, 0, 128, 128);
  const beam = (w: number, l: number, a: number) => {
    const g = c.createLinearGradient(64 - l, 64, 64 + l, 64);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(0.5, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(64 - l, 64 - w / 2, l * 2, w);
  };
  beam(3, 60, 0.85);
  c.save();
  c.translate(64, 64);
  c.rotate(Math.PI / 2);
  c.translate(-64, -64);
  beam(3, 60, 0.85);
  c.restore();
  return s;
}

/* palette of the neon phase — drawn from the logo's own greens */
const NEON_LIME: [number, number, number] = [166, 255, 77];
const NEON_GREEN: [number, number, number] = [93, 255, 143];
const NEON_EMERALD: [number, number, number] = [62, 224, 110];
const NEON_MINT: [number, number, number] = [159, 255, 200];
const NEON_GOLD: [number, number, number] = [255, 217, 138];

export default function HeroParticles() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    mount.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    const isMobile = window.innerWidth < 768;
    const resize = () => {
      canvas.width = Math.max(1, mount.clientWidth * DPR);
      canvas.height = Math.max(1, mount.clientHeight * DPR);
    };
    resize();
    window.addEventListener("resize", resize);

    /* ---------- sprites ---------- */
    const limeS = makeSprite(NEON_LIME);
    const greenS = makeSprite(NEON_GREEN);
    const emeraldS = makeSprite(NEON_EMERALD);
    const mintS = makeSprite(NEON_MINT);
    const goldS = makeSprite(NEON_GOLD);
    const whiteS = makeSprite([244, 255, 240], 0.2);
    const limeF = makeFlare(NEON_LIME);
    const greenF = makeFlare(NEON_GREEN);
    const goldF = makeFlare(NEON_GOLD);
    const bokehG = makeBokeh(NEON_EMERALD);
    const bokehL = makeBokeh(NEON_LIME);
    const brandA = makeSprite([80, 183, 13], 0.34); // #50B70D
    const brandB = makeSprite([51, 180, 74], 0.34); // #33B44A
    const budS = makeSprite([141, 220, 43], 0.3);
    const dustS = makeSprite([227, 197, 124], 0.3);
    const backdropG = makeBokeh([46, 140, 30]);

    /* ---------- particle field ---------- */
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    // logo target points: [x, y, r, g, b] — world units, height = 3.0, y-down
    const LP = LOGO_POINTS;
    const STEP = isMobile ? 2 : 1;
    const nLogo = Math.floor(LP.length / STEP);
    const nDust = isMobile ? 170 : 380;
    const COUNT = nLogo + nDust;

    const fx = new Float32Array(COUNT);
    const fy = new Float32Array(COUNT);
    const fz = new Float32Array(COUNT);
    const cxx = new Float32Array(COUNT); // bezier control
    const cyy = new Float32Array(COUNT);
    const tx = new Float32Array(COUNT);
    const ty = new Float32Array(COUNT);
    const tz = new Float32Array(COUNT);
    const delay = new Float32Array(COUNT);
    const dur = new Float32Array(COUNT);
    const twP = new Float32Array(COUNT); // twinkle phase
    const twS = new Float32Array(COUNT); // twinkle speed
    const szF = new Float32Array(COUNT); // size factor
    const kind = new Uint8Array(COUNT); // 0 core · 1 sparkle star · 2 bokeh · 3 dust
    const colCore = new Array<string>(COUNT); // settled core colour prefix
    const colTrail = new Array<string>(COUNT);
    const sprNeon: Sprite[] = new Array(COUNT);
    const sprStar: Sprite[] = new Array(COUNT);
    const sprBrand: Sprite[] = new Array(COUNT);
    const pSx = new Float32Array(COUNT); // previous screen pos (trails)
    const pSy = new Float32Array(COUNT);

    const pickNeon = (r: number, g: number, b: number) => {
      const lum = (r * 0.3 + g * 0.6 + b * 0.1) / 255;
      const roll = Math.random();
      if (roll < 0.07) return goldS; // rare gold sparks
      if (lum > 0.62) return roll < 0.6 ? limeS : mintS;
      if (lum > 0.5) return roll < 0.5 ? greenS : limeS;
      return roll < 0.6 ? emeraldS : greenS;
    };

    for (let i = 0; i < nLogo; i++) {
      const [wx, wy, r, g, b] = LP[i * STEP];
      tx[i] = wx;
      ty[i] = wy;
      tz[i] = rnd(-0.075, 0.075);

      // from: loose outer spiral cloud
      const rad = rnd(1.7, 3.9);
      const th = rnd(0, Math.PI * 2);
      const arm = th + (rad - 1.7) * 0.85; // gentle spiral bias
      fx[i] = Math.cos(arm) * rad * 1.12;
      fy[i] = Math.sin(arm) * rad * 0.74;
      fz[i] = rnd(-1.2, 0.6);

      // curl control point — perpendicular bulge for elegant swoops
      const mx = (fx[i] + wx) / 2;
      const my = (fy[i] + wy) / 2;
      const dx = wx - fx[i];
      const dy = wy - fy[i];
      const len = Math.hypot(dx, dy) || 1;
      const perp = rnd(-0.55, 0.55);
      cxx[i] = mx - (dy / len) * perp * len * 0.35;
      cyy[i] = my + (dx / len) * perp * len * 0.35;

      delay[i] = rnd(0.7, 3.1);
      dur[i] = rnd(2.0, 3.3);
      twP[i] = rnd(0, Math.PI * 2);
      twS[i] = rnd(0.9, 2.6);
      szF[i] = rnd(0.75, 1.5);

      const roll = Math.random();
      kind[i] = roll < 0.055 ? 1 : roll < 0.16 ? 2 : 0;

      colCore[i] = `rgba(${r},${g},${b},`;
      const hot = Math.min(255, Math.round(r * 0.5 + 128));
      colTrail[i] = `rgba(${hot},${Math.min(255, g + 40)},${Math.min(255, b + 40)},`;
      sprNeon[i] = pickNeon(r, g, b);
      sprStar[i] = roll < 0.015 ? goldF : roll < 0.035 ? greenF : limeF;
      sprBrand[i] = g > 190 ? brandA : brandB;
    }

    /* ambient dust — never joins the mark, floats around it */
    for (let i = nLogo; i < COUNT; i++) {
      const rad = rnd(1.8, 3.2);
      const th = rnd(0, Math.PI * 2);
      tx[i] = Math.cos(th) * rad * 1.35;
      ty[i] = Math.sin(th) * rad * 0.85;
      tz[i] = rnd(-0.5, 0.3);
      fx[i] = tx[i];
      fy[i] = ty[i] - rnd(0.5, 1.4);
      fz[i] = tz[i];
      cxx[i] = fx[i];
      cyy[i] = fy[i];
      delay[i] = rnd(0, 1.2);
      dur[i] = 1;
      twP[i] = rnd(0, Math.PI * 2);
      twS[i] = rnd(0.5, 1.8);
      szF[i] = rnd(0.6, 1.2);
      kind[i] = 3;
      const g = Math.random();
      colCore[i] = g < 0.55 ? `rgba(227,197,124,` : g < 0.8 ? `rgba(180,235,150,` : `rgba(240,250,235,`;
      colTrail[i] = colCore[i];
      sprNeon[i] = g < 0.55 ? dustS : g < 0.8 ? limeS : whiteS;
      sprStar[i] = limeF;
      sprBrand[i] = dustS;
    }

    /* shooting sparks streaking across in the opening moment */
    const nShoot = isMobile ? 4 : 7;
    const shoot = new Array(nShoot);
    for (let s = 0; s < nShoot; s++) {
      const th = rnd(0, Math.PI * 2);
      const r0 = rnd(1.6, 3.8);
      shoot[s] = {
        x: Math.cos(th) * r0 * 1.2,
        y: Math.sin(th) * r0 * 0.8,
        vx: -Math.cos(th + rnd(-0.5, 0.5)) * rnd(1.2, 2.4),
        vy: -Math.sin(th + rnd(-0.5, 0.5)) * rnd(0.7, 1.6),
        t0: rnd(0.15, 1.1),
        life: rnd(0.8, 1.4),
        spr: Math.random() < 0.3 ? goldF : Math.random() < 0.5 ? greenF : limeF,
      };
    }

    /* ---------- interaction ---------- */
    const mouse = { x: 0, y: 0 };
    const onMouse = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouse);

    /* ---------- render loop ---------- */
    let raf = 0;
    let running = true;
    const t0 = performance.now();
    const easeIO = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
    const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

    const draw = () => {
      if (!running) return;
      const t = (performance.now() - t0) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const scale =
        (isMobile ? h * 0.155 : h * 0.185) * (1 + Math.sin(t * 0.5) * 0.007);
      const cx = w * (isMobile ? 0.5 : 0.235) + mouse.x * 13 * DPR;
      const cy = h * (isMobile ? 0.36 : 0.5) + mouse.y * 9 * DPR;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      /* global assembly progress */
      let assembled = 0;
      const glowEvery = isMobile ? 6 : 4;
      const trailEvery = isMobile ? 5 : 3;

      for (let i = 0; i < COUNT; i++) {
        const k0 = kind[i] === 3 ? clamp01((t - 0.3) / 1.2) : clamp01((t - delay[i]) / dur[i]);
        const e = kind[i] === 3 ? k0 : easeIO(k0);
        assembled += kind[i] === 3 ? 1 : e;

        /* slow idle drift while still neon (fades as particle settles) */
        const drift = (1 - e) * 0.34;
        const dr = t * 0.32 + twP[i];
        const wob = e >= 1 ? Math.sin(t * 0.8 + twP[i]) * 0.006 : 0;

        let wx: number;
        let wy: number;
        let wz: number;
        if (kind[i] === 3) {
          wx = tx[i] + Math.cos(dr * 0.6) * 0.16;
          wy = ty[i] + Math.sin(dr * 0.45) * 0.12;
          wz = tz[i];
        } else {
          const u = e;
          const iu = 1 - u;
          wx = iu * iu * fx[i] + 2 * iu * u * cxx[i] + u * u * tx[i] + wob;
          wy = iu * iu * fy[i] + 2 * iu * u * cyy[i] + u * u * ty[i] + wob * 1.4;
          wz = iu * fz[i] + u * tz[i];
        }

        const sx = cx + (wx * (1 + 0.05 * wz)) * scale;
        const sy = cy + (wy * 0.94 + wz * 0.1) * scale;

        /* twinkle */
        const tw = kind[i] === 1 ? Math.pow(0.5 + 0.5 * Math.sin(t * twS[i] * 2.4 + twP[i]), 3) : 0.72 + 0.28 * Math.sin(t * twS[i] + twP[i]);

        /* comet trail during flight */
        if (kind[i] !== 3 && e > 0.02 && e < 0.99 && i % trailEvery === 0) {
          const ddx = sx - pSx[i];
          const ddy = sy - pSy[i];
          const sp = Math.hypot(ddx, ddy);
          if (sp > 2 && pSx[i] > 0) {
            ctx.strokeStyle = colTrail[i] + Math.min(0.42, sp * 0.016 * (0.4 + tw)) + ")";
            ctx.lineWidth = Math.max(0.7, szF[i] * 1.05 * DPR);
            ctx.beginPath();
            ctx.moveTo(pSx[i], pSy[i]);
            ctx.lineTo(sx, sy);
            ctx.stroke();
          }
        }
        pSx[i] = sx;
        pSy[i] = sy;

        /* core dot */
        const cr = (kind[i] === 1 ? 2.2 : kind[i] === 2 ? 1.5 : 1.9) * szF[i] * DPR;
        ctx.fillStyle = colCore[i] + (0.34 + 0.55 * e * tw) + ")";
        ctx.beginPath();
        ctx.arc(sx, sy, cr, 0, 6.283);
        ctx.fill();

        /* glow sprite */
        if (i % glowEvery === 0) {
          if (e > 0.985 && kind[i] !== 3) {
            /* settled — soft brand-coloured glow, exact logo hue */
            const gs = (kind[i] === 1 ? 30 : 20) * szF[i] * DPR;
            ctx.globalAlpha = (kind[i] === 1 ? 0.16 + 0.14 * tw : 0.13 + 0.07 * tw);
            ctx.drawImage(sprBrand[i], sx - gs / 2, sy - gs / 2, gs, gs);
          } else if (kind[i] === 2) {
            /* bokeh depth orb — large, faint */
            const gs = (34 + 9 * Math.sin(t * 0.9 + twP[i])) * szF[i] * DPR;
            ctx.globalAlpha = 0.16 * tw;
            ctx.drawImage(Math.random() < 0.02 ? bokehL : bokehG, sx - gs / 2, sy - gs / 2, gs, gs);
          } else {
            /* neon glow — bright, pulsing, breathing size */
            const gs = (30 + 9 * Math.sin(t * 1.7 + twP[i])) * szF[i] * DPR;
            ctx.globalAlpha = 0.44 * (0.55 + 0.45 * tw) * (kind[i] === 3 ? 0.75 : 1);
            ctx.drawImage(sprNeon[i], sx - gs / 2, sy - gs / 2, gs, gs);
          }
          /* star flares on the brightest sparkles */
          if (kind[i] === 1 && tw > 0.25) {
            const fs = (46 + 14 * tw) * szF[i] * DPR;
            ctx.globalAlpha = 0.5 * tw;
            ctx.drawImage(sprStar[i], sx - fs / 2, sy - fs / 2, fs, fs);
          }
          ctx.globalAlpha = 1;
        }
      }
      assembled /= COUNT;
      const alive = easeIO(clamp01((t - 4.6) / 2.6)); // logo fully alive ~7.2s

      /* shooting sparks in the opening */
      if (t < 3.2) {
        for (let s = 0; s < nShoot; s++) {
          const q = shoot[s];
          const lt = t - q.t0;
          if (lt < 0 || lt > q.life) continue;
          const fade = Math.sin((lt / q.life) * Math.PI);
          const x = cx + (q.x + q.vx * lt) * scale;
          const y = cy + (q.y + q.vy * lt) * scale;
          const px2 = cx + (q.x + q.vx * (lt - 0.16)) * scale;
          const py2 = cy + (q.y + q.vy * (lt - 0.16)) * scale;
          ctx.strokeStyle = `rgba(174,255,120,${0.5 * fade})`;
          ctx.lineWidth = 1.6 * DPR;
          ctx.beginPath();
          ctx.moveTo(px2, py2);
          ctx.lineTo(x, y);
          ctx.stroke();
          const gs = 26 * DPR;
          ctx.globalAlpha = 0.75 * fade;
          ctx.drawImage(q.spr, x - gs / 2, y - gs / 2, gs, gs);
          ctx.globalAlpha = 1;
        }
      }

      /* soft backdrop glow once the mark is complete */
      if (alive > 0.02) {
        const gs = 3.4 * scale;
        ctx.globalAlpha = 0.34 * alive;
        ctx.drawImage(backdropG, cx - gs / 2, cy - gs / 2, gs, gs);
        ctx.globalAlpha = 1;
      }

      /* luxe sheen sweep across the finished logo */
      if (alive > 0.9) {
        const cyc = (t - 7.4) % 7;
        if (cyc > 0 && cyc < 1.8) {
          const sweepX = -1.7 + (cyc / 1.8) * 3.4;
          ctx.globalCompositeOperation = "lighter";
          for (let i = 0; i < nLogo; i += 2) {
            const d = tx[i] - sweepX;
            if (d > -0.34 && d < 0.34) {
              const boost = Math.exp(-(d * d) / 0.03);
              const sx = cx + tx[i] * scale;
              const sy = cy + (ty[i] * 0.94 + tz[i] * 0.1) * scale;
              const gs = 17 * DPR;
              ctx.globalAlpha = 0.5 * boost;
              ctx.drawImage(limeS, sx - gs / 2, sy - gs / 2, gs, gs);
            }
          }
          ctx.globalAlpha = 1;
        }
      }

      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(draw);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(mount);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      if (canvas.parentElement === mount) mount.removeChild(canvas);
      [limeS, greenS, emeraldS, mintS, goldS, whiteS, limeF, greenF, goldF, bokehG, bokehL, brandA, brandB, budS, dustS, backdropG].forEach(
        (s) => (s.width = 0)
      );
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="absolute inset-0 opacity-0 transition-opacity duration-[2000ms] [.loaded_&]:opacity-100"
    />
  );
}
