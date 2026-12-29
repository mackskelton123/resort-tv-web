/**
 * Port Orleans – Riverside HD Soft-Glowing Golden Fireflies Canvas
 * Guardrails: Transparent native-res canvas (capped at 1280x720), pre-rendered sprite atlas,
 * bounded firefly count, ZERO per-frame gradients, ZERO layout reads in render().
 */
import { getEl } from '../utils/dom.js?v=20261228v12';
import { getFxAtlas, computeSharpCanvasSize } from './sprites.js?v=20261228v12';

export function createRiversideFxRenderer() {
  const canvas = getEl('riversideFxCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: true });
  const atlas = getFxAtlas();
  let w = 0;
  let h = 0;
  let t = 0;

  const fireflies = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: 0.36 + Math.random() * 0.56,
    vx: (Math.random() - 0.5) * 0.00075,
    vy: (Math.random() - 0.5) * 0.00042,
    ph: Math.random() * 6.28,
    sz: 12 + Math.random() * 12
  }));

  function resize() {
    const cw = canvas.clientWidth || window.innerWidth;
    const ch = canvas.clientHeight || window.innerHeight;
    if (!cw || !ch) return;
    const dim = computeSharpCanvasSize(cw, ch);
    w = canvas.width = dim.w;
    h = canvas.height = dim.h;
  }

  function render() {
    if (!w || !h) return;
    t += 0.04;

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < fireflies.length; i++) {
      const f = fireflies[i];
      f.x = (f.x + f.vx + 1) % 1;
      f.y = Math.max(0.32, Math.min(0.94, f.y + f.vy + Math.sin(t + f.ph) * 0.00035));
      const glow = 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(t * 1.7 + f.ph));
      const fx = f.x * w;
      const fy = f.y * h;
      const sz = f.sz * (0.8 + 0.25 * glow);
      ctx.globalAlpha = glow * 0.92;
      ctx.drawImage(atlas.firefly, fx - sz * 0.5, fy - sz * 0.5, sz, sz);
    }
    ctx.globalAlpha = 1;
  }

  resize();
  return { viewName: 'riverside', resize, render };
}
