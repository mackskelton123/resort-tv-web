/**
 * Port Orleans â€“ Riverside HD Sky, Live Weather & Soft-Glowing Golden Fireflies Canvas
 * Guardrails: Transparent native-res canvas (capped at 1280x720), pre-rendered sprite atlas,
 * bounded firefly count, ZERO per-frame gradients, ZERO layout reads in render().
 */
import { getEl } from '../utils/dom.js?v=20261228v41';
import { getFxAtlas, computeSharpCanvasSize } from './sprites.js?v=20261228v41';
import {
  applyGlobalSkyAtmosphere,
  createSkyWeatherState,
  drawAtmosphericSkyWeather
} from './sky-engine.js?v=20261228v41';
import { drawElectricalWaterPageant } from './water-pageant.js?v=20261228v41';
import { drawPixieBursts } from './pixie-burst.js?v=20261228v41';

export function createRiversideFxRenderer() {
  const canvas = getEl('riversideFxCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: true });
  const atlas = getFxAtlas();
  const skyState = createSkyWeatherState('full');
  let w = 0;
  let h = 0;
  let t = 0;
  let cur = applyGlobalSkyAtmosphere(false);
  let lastSyncMs = 0;

  const fireflies = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: 0.36 + Math.random() * 0.56,
    vx: (Math.random() - 0.5) * 0.00075,
    vy: (Math.random() - 0.5) * 0.00042,
    ph: Math.random() * 6.28,
    sz: 12 + Math.random() * 12
  }));

  function refreshSkyPhase(force = false) {
    cur = applyGlobalSkyAtmosphere(force);
  }

  function resize() {
    const cw = canvas.clientWidth || window.innerWidth;
    const ch = canvas.clientHeight || window.innerHeight;
    if (!cw || !ch) return;
    const dim = computeSharpCanvasSize(cw, ch);
    w = canvas.width = dim.w;
    h = canvas.height = dim.h;
    refreshSkyPhase(true);
  }

  function render(now) {
    if (!w || !h) return;
    t += 0.032;

    if (now - lastSyncMs > 12000) {
      lastSyncMs = now;
      cur = applyGlobalSkyAtmosphere(false);
    }

    ctx.clearRect(0, 0, w, h);

    // 1. Live 5-Phase Sky & Weather over Home Resort (with ripples when raining!)
    drawAtmosphericSkyWeather(ctx, w, h, t * 0.8, cur.phase, cur.weatherKind, atlas, skyState, {
      waterRipples: true,
      alphaScale: 0.92
    });

    // Electrical Water Pageant on Seven Seas Lagoon / Bay Lake resorts (Polynesian, GF, Contemporary, Wilderness)
    drawElectricalWaterPageant(ctx, w, h, t, atlas, 'riverside');
    // Interactive tap-anywhere golden pixie dust bursts
    drawPixieBursts(ctx, w, h, atlas, 'riverside');

    // 2. Glowing Bayou Fireflies (brightest at Dusk & Night Time, subtle during Dawn/Day)
    const flyVis = typeof cur.phase.fireflyAlpha === 'number' ? cur.phase.fireflyAlpha : 0.85;
    if (flyVis > 0.05) {
      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        f.x = (f.x + f.vx + 1) % 1;
        f.y = Math.max(0.32, Math.min(0.94, f.y + f.vy + Math.sin(t + f.ph) * 0.00035));
        const glow = 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(t * 1.7 + f.ph));
        const fx = f.x * w;
        const fy = f.y * h;
        const sz = f.sz * (0.8 + 0.25 * glow);
        ctx.globalAlpha = glow * 0.92 * flyVis;
        ctx.drawImage(atlas.firefly, fx - sz * 0.5, fy - sz * 0.5, sz, sz);
      }
    }
    ctx.globalAlpha = 1;
  }

  resize();
  return { viewName: 'riverside', resize, render, refreshSkyPhase };
}
