/**
 * Crash-Proof Fireworks Engine (Mickey & Classic Bursts + Lagoon Reflections)
 * Guardrails: SCALE = 0.45, fast fillRect particles, bounded arrays, ZERO layout reads in render().
 */
import { appState } from '../state.js';
import { getEl } from '../utils/dom.js';

export const FX_SCALE = 0.45;

export function spawnMickeySparks(arr, x, y, col, scale, useAlphaKey) {
  const add = (vx, vy) => {
    if (useAlphaKey) arr.push({ x, y, vx, vy, alpha: 1, col, isMickey: true });
    else arr.push({ x, y, vx, vy, a: 1, col, isMickey: true });
  };
  // Main Mickey head ring (16 sparks)
  const headR = 1.95 * scale;
  for (let k = 0; k < 16; k++) {
    const a = (Math.PI * 2 * k) / 16;
    add(Math.cos(a) * headR, Math.sin(a) * headR);
  }
  // Left & Right Mickey ears (9 sparks each)
  const earR = 1.08 * scale;
  const earOffX = 1.58 * scale;
  const earOffY = -1.64 * scale;
  for (let k = 0; k < 9; k++) {
    const a = (Math.PI * 2 * k) / 9;
    add(-earOffX + Math.cos(a) * earR, earOffY + Math.sin(a) * earR);
    add(earOffX + Math.cos(a) * earR, earOffY + Math.sin(a) * earR);
  }
}

// Ultra-lightweight 4-point cross sparkle (zero save/restore, zero Bezier paths)
export function drawFastSparkle(ctx, x, y, r, color, alpha) {
  ctx.globalAlpha = alpha < 0 ? 0 : alpha > 1 ? 1 : alpha;
  ctx.fillStyle = color;
  const thin = Math.max(1, r * 0.28);
  ctx.fillRect(x - r, y - thin * 0.5, r * 2, thin);
  ctx.fillRect(x - thin * 0.5, y - r, thin, r * 2);
}

export function createFireworksRenderer(canvasId, viewName, withWaterReflections = false) {
  const canvas = getEl(canvasId);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let timer = 12;
  const rockets = [];
  const sparks = [];

  function resize() {
    const cw = canvas.clientWidth || window.innerWidth;
    const ch = canvas.clientHeight || window.innerHeight;
    if (!cw || !ch) return;
    w = canvas.width = Math.max(320, Math.floor(cw * FX_SCALE));
    h = canvas.height = Math.max(180, Math.floor(ch * FX_SCALE));
  }

  function render() {
    if (!w || !h) return;
    if (viewName === 'terrace' && appState.terraceVideoActive) return;
    if (appState.settings.fxIntensity === 'off') return;

    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(4, 10, 26, 0.28)';
    ctx.fillRect(0, 0, w, h);

    if (--timer <= 0 && rockets.length < 2) {
      rockets.push({
        x: w * (0.14 + Math.random() * 0.72),
        y: h * 0.85,
        targetY: h * (0.12 + Math.random() * 0.32),
        vy: -(5.6 + Math.random() * 2.0),
        col: ['#F5C542', '#38bdf8', '#f472b6', '#a78bfa', '#34d399', '#ffffff'][Math.floor(Math.random() * 6)]
      });
      timer = 18 + Math.random() * 22;
    }

    ctx.fillStyle = '#fef08a';
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      ctx.fillRect(r.x - 1, r.y - 2, 2.2, 4);
      if (r.y <= r.targetY) {
        if (sparks.length < 60) {
          if (Math.random() < 0.38) {
            spawnMickeySparks(sparks, r.x, r.y, r.col, 0.95, true);
          } else {
            for (let k = 0; k < 26; k++) {
              const a = (Math.PI * 2 * k) / 26;
              const s = 0.95 + Math.random() * 2.5;
              sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, alpha: 1, col: r.col });
            }
          }
        }
        rockets.splice(i, 1);
      }
    }

    const waterLine = h * 0.82;
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      if (s.isMickey) {
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + 0.022;
        s.alpha -= 0.024;
      } else {
        s.vy += 0.06;
        s.alpha -= 0.03;
      }
      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.col;
      ctx.fillRect(s.x, s.y, 2.2, 2.2);
      if (withWaterReflections && s.y < waterLine) {
        const reflY = waterLine + (waterLine - s.y) * 0.22;
        ctx.globalAlpha = s.alpha * 0.26;
        ctx.fillRect(s.x - 2, reflY, 4.5, 1.5);
      }
    }
    ctx.globalAlpha = 1;
  }

  resize();
  return { viewName, resize, render };
}
