/**
 * Resort Home Sky, Twinkling Stars, Clouds, Tinkerbell Pixie Dust & Fireworks Canvas
 * Guardrails: SCALE = 0.45, cached gradient, fast fillRect/cross particles, ZERO layout reads in render().
 */
import { appState } from '../state.js';
import { getEl } from '../utils/dom.js';
import { FX_SCALE, spawnMickeySparks, drawFastSparkle } from './fireworks.js';

export function createResortFxRenderer() {
  const canvas = getEl('resortFxCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: false });
  let w = 0;
  let h = 0;
  let t = 0;
  let skyGrad = null;

  const stars = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.52,
    r: 1 + Math.random() * 1.4,
    ph: Math.random() * 6.28
  }));
  const clouds = Array.from({ length: 4 }, (_, i) => ({
    x: i * 0.28,
    y: 0.12 + (i % 3) * 0.09,
    rx: 75 + i * 18,
    ry: 18 + (i % 2) * 6,
    sp: 0.00032 + i * 0.00007
  }));
  const dust = [];
  const rockets = [];
  const shells = [];
  let nextRocket = 30;

  function buildSkyGradient() {
    if (!h) return;
    skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, '#071b4a');
    skyGrad.addColorStop(0.42, '#0f3c91');
    skyGrad.addColorStop(0.78, '#1e69d2');
    skyGrad.addColorStop(1, '#123e85');
  }

  function resize() {
    const cw = canvas.clientWidth || window.innerWidth;
    const ch = canvas.clientHeight || window.innerHeight;
    if (!cw || !ch) return;
    w = canvas.width = Math.max(320, Math.floor(cw * FX_SCALE));
    h = canvas.height = Math.max(180, Math.floor(ch * FX_SCALE));
    buildSkyGradient();
  }

  function render() {
    if (!w || !h) return;
    t += 0.026;

    // Cached Royal-blue Resort TV Sky (zero gradient allocation)
    ctx.globalAlpha = 1;
    ctx.fillStyle = skyGrad || '#0f3c91';
    ctx.fillRect(0, 0, w, h);

    // Twinkling Stars (fast fillRect)
    ctx.fillStyle = '#fffae6';
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      ctx.globalAlpha = 0.25 + 0.55 * Math.sin(t * 2.2 + s.ph);
      ctx.fillRect(s.x * w, s.y * h, s.r, s.r);
    }

    // Soft Drifting Clouds (flat layered ovals, zero radialGradient)
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      c.x = (c.x + c.sp) % 1.3;
      const cx = (c.x - 0.15) * w;
      const cy = c.y * h;
      ctx.globalAlpha = 0.07;
      ctx.beginPath();
      ctx.ellipse(cx, cy, c.rx, c.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.06;
      ctx.beginPath();
      ctx.ellipse(cx + c.rx * 0.18, cy - c.ry * 0.2, c.rx * 0.6, c.ry * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (appState.settings.fxIntensity === 'off') return;

    // Tinkerbell Golden Pixie Dust Trail (bounded array, zero gradients)
    const tx = w * 0.5 + Math.sin(t * 0.85) * (w * 0.37) + Math.cos(t * 1.65) * (w * 0.06);
    const ty = h * 0.25 + Math.sin(t * 1.7) * (h * 0.14);
    const emit = appState.settings.fxIntensity === 'high' ? 3 : 2;
    for (let i = 0; i < emit && dust.length < 44; i++) {
      dust.push({
        x: tx + (Math.random() - 0.5) * 6,
        y: ty + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 0.25 + Math.random() * 0.65,
        a: 1,
        r: 1.4 + Math.random() * 1.6,
        star: Math.random() < 0.28
      });
    }
    for (let i = dust.length - 1; i >= 0; i--) {
      const p = dust[i];
      p.x += p.vx;
      p.y += p.vy;
      p.a -= 0.028;
      if (p.a <= 0) {
        dust.splice(i, 1);
        continue;
      }
      if (p.star) {
        drawFastSparkle(ctx, p.x, p.y, p.r * 1.8, '#fff7cc', p.a);
      } else {
        ctx.globalAlpha = p.a;
        ctx.fillStyle = '#ffe882';
        ctx.fillRect(p.x, p.y, p.r, p.r);
      }
    }

    // Lightweight Tinkerbell Glow Halo + Sparkle Cross
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffd75a';
    ctx.beginPath();
    ctx.arc(tx, ty, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = '#fff5b8';
    ctx.beginPath();
    ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
    ctx.fill();
    drawFastSparkle(ctx, tx, ty, 7.5 + Math.sin(t * 8) * 1.5, '#ffffff', 0.95);

    // Periodic Nightly Fireworks Rockets & Bursting Shells (with random Mickey!)
    if (--nextRocket <= 0 && rockets.length < 2) {
      rockets.push({
        x: w * (0.15 + Math.random() * 0.7),
        y: h * 0.85,
        targetY: h * (0.14 + Math.random() * 0.26),
        vy: -(5.2 + Math.random() * 1.8),
        col: ['#fde047', '#38bdf8', '#f472b6', '#a78bfa', '#34d399', '#ffffff'][Math.floor(Math.random() * 6)]
      });
      nextRocket = appState.settings.fxIntensity === 'high' ? 38 + Math.random() * 30 : 58 + Math.random() * 42;
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#fef08a';
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      ctx.fillRect(r.x - 1, r.y - 2, 2.2, 4);
      if (r.y <= r.targetY) {
        if (shells.length < 50) {
          if (Math.random() < 0.38) {
            spawnMickeySparks(shells, r.x, r.y, r.col, 0.9, false);
          } else {
            for (let k = 0; k < 22; k++) {
              const ang = (Math.PI * 2 * k) / 22;
              const spd = 0.9 + Math.random() * 2.2;
              shells.push({ x: r.x, y: r.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, a: 1, col: r.col });
            }
          }
        }
        rockets.splice(i, 1);
      }
    }
    for (let i = shells.length - 1; i >= 0; i--) {
      const s = shells[i];
      s.x += s.vx;
      s.y += s.vy;
      if (s.isMickey) {
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + 0.02;
        s.a -= 0.024;
      } else {
        s.vy += 0.05;
        s.a -= 0.03;
      }
      if (s.a <= 0) {
        shells.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = s.a;
      ctx.fillStyle = s.col;
      ctx.fillRect(s.x, s.y, 2.2, 2.2);
    }
    ctx.globalAlpha = 1;
  }

  resize();
  return { viewName: 'resort', resize, render };
}
