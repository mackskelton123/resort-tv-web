/**
 * Port Orleans – Riverside Bayou Twilight Sky & Golden Fireflies Canvas
 * Guardrails: SCALE = 0.45, cached gradient, bounded array, ZERO layout reads in render().
 */
import { getEl } from '../utils/dom.js';
import { FX_SCALE } from './fireworks.js';

export function createRiversideFxRenderer() {
  const canvas = getEl('riversideFxCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: false });
  let w = 0;
  let h = 0;
  let t = 0;
  let skyGrad = null;

  const fireflies = Array.from({ length: 24 }, () => ({
    x: Math.random(),
    y: 0.42 + Math.random() * 0.48,
    vx: (Math.random() - 0.5) * 0.0009,
    vy: (Math.random() - 0.5) * 0.0005,
    ph: Math.random() * 6.28,
    r: 1.6 + Math.random() * 1.4
  }));

  function resize() {
    const cw = canvas.clientWidth || window.innerWidth;
    const ch = canvas.clientHeight || window.innerHeight;
    if (!cw || !ch) return;
    w = canvas.width = Math.max(320, Math.floor(cw * FX_SCALE));
    h = canvas.height = Math.max(180, Math.floor(ch * FX_SCALE));
    skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, '#14102b');
    skyGrad.addColorStop(0.38, '#2d1e4a');
    skyGrad.addColorStop(0.68, '#7c3a50');
    skyGrad.addColorStop(0.84, '#d97745');
    skyGrad.addColorStop(1, '#1a152e');
  }

  function render() {
    if (!w || !h) return;
    t += 0.044;

    ctx.globalAlpha = 1;
    ctx.fillStyle = skyGrad || '#2d1e4a';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < fireflies.length; i++) {
      const f = fireflies[i];
      f.x = (f.x + f.vx + 1) % 1;
      f.y = Math.max(0.38, Math.min(0.92, f.y + f.vy + Math.sin(t + f.ph) * 0.0004));
      const glow = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 1.8 + f.ph));
      const fx = f.x * w;
      const fy = f.y * h;
      ctx.globalAlpha = glow * 0.26;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(fx, fy, f.r * 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = glow;
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(fx - 1, fy - 1, f.r, f.r);
    }
    ctx.globalAlpha = 1;
  }

  resize();
  return { viewName: 'riverside', resize, render };
}
