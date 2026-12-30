/**
 * HD Sprite Fireworks Engine (Mickey & Classic Bursts + Lagoon Reflections + Finale Barrage)
 * Zero pixelation: crisp native-res transparent canvas (capped at 1280x720),
 * pre-rendered glow sprites stamped via drawImage, bounded arrays, ZERO layout reads in render().
 */
import { appState } from '../state.js?v=20261228v33';
import { getEl } from '../utils/dom.js?v=20261228v33';
import { getFxAtlas, computeSharpCanvasSize } from './sprites.js?v=20261228v33';
import {
  applyGlobalSkyAtmosphere,
  createSkyWeatherState,
  drawAtmosphericSkyWeather,
  getSeasonalFireworkPalette
} from './sky-engine.js?v=20261228v33';
import { drawElectricalWaterPageant } from './water-pageant.js?v=20261228v33';

const PALETTE = ['#F5C542', '#38bdf8', '#f472b6', '#a78bfa', '#34d399', '#ffffff'];
const CUSTOM_SHOW_PALETTES = {
  gold: ['#F5C542', '#fde047', '#ffffff'],
  princess: ['#f472b6', '#a78bfa', '#38bdf8', '#ffffff'],
  villains: ['#a78bfa', '#34d399', '#f97316', '#f472b6'],
  galactic: ['#38bdf8', '#a78bfa', '#34d399', '#ffffff'],
  patriotic: ['#ef4444', '#ffffff', '#38bdf8', '#F5C542']
};
const customShow = {
  untilMs: 0,
  palette: PALETTE,
  style: 'mix' // 'mix' | 'all-mickey' | 'barrage'
};
const interactiveLaunchers = new Map();

export function startCustomTerraceShow({ paletteId = 'gold', styleId = 'mix', durationMs = 25000 } = {}) {
  customShow.palette = CUSTOM_SHOW_PALETTES[paletteId] || PALETTE;
  customShow.style = styleId || 'mix';
  customShow.untilMs = Date.now() + durationMs;
  appState.finaleUntilMs = Math.max(appState.finaleUntilMs, customShow.untilMs);
}

export function launchInteractiveFirework(viewName, normX = 0.5, normY = 0.25) {
  const fn = interactiveLaunchers.get(viewName);
  if (fn) fn(normX, normY);
}

export function spawnMickeySparks(arr, x, y, col, scale, useAlphaKey) {
  const add = (vx, vy) => {
    if (useAlphaKey) arr.push({ x, y, vx, vy, alpha: 1, col, isMickey: true, sz: 10 });
    else arr.push({ x, y, vx, vy, a: 1, col, isMickey: true, sz: 10 });
  };
  const headR = 2.6 * scale;
  for (let k = 0; k < 18; k++) {
    const a = (Math.PI * 2 * k) / 18;
    add(Math.cos(a) * headR, Math.sin(a) * headR);
  }
  const earR = 1.42 * scale;
  const earOffX = 2.08 * scale;
  const earOffY = -2.14 * scale;
  for (let k = 0; k < 10; k++) {
    const a = (Math.PI * 2 * k) / 10;
    add(-earOffX + Math.cos(a) * earR, earOffY + Math.sin(a) * earR);
    add(earOffX + Math.cos(a) * earR, earOffY + Math.sin(a) * earR);
  }
}

export function createFireworksRenderer(canvasId, viewName, withWaterReflections = false) {
  const canvas = getEl(canvasId);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: true });
  const atlas = getFxAtlas();
  const skyState = createSkyWeatherState(viewName === 'terrace' ? 'full' : 'subtle');
  let w = 0;
  let h = 0;
  let t = 0;
  let cur = applyGlobalSkyAtmosphere(false);
  let lastSyncMs = 0;
  let timer = 14;
  const rockets = [];
  const sparks = [];

  interactiveLaunchers.set(viewName, (normX, normY) => {
    if (!w || !h) return;
    const x = Math.max(w * 0.08, Math.min(w * 0.92, normX * w));
    const targetY = Math.max(h * 0.08, Math.min(h * 0.62, normY * h));
    const pal = getSeasonalFireworkPalette(PALETTE);
    const col = pal[Math.floor(Math.random() * pal.length)];
    if (rockets.length < 10) {
      rockets.push({
        x,
        y: h * 0.78,
        targetY,
        vy: -(10.5 + Math.random() * 2.5),
        col,
        forceMickey: Math.random() < 0.65
      });
    }
  });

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
    if (viewName === 'terrace' && appState.terraceVideoActive) return;

    t += 0.025;
    if (now - lastSyncMs > 12000) {
      lastSyncMs = now;
      cur = applyGlobalSkyAtmosphere(false);
    }

    ctx.clearRect(0, 0, w, h);

    // Live 5-Phase Sky & Weather behind Terrace & Vacation fireworks
    drawAtmosphericSkyWeather(ctx, w, h, t, cur.phase, cur.weatherKind, atlas, skyState, {
      waterRipples: withWaterReflections,
      alphaScale: viewName === 'terrace' ? 0.90 : 0.72
    });

    if (viewName === 'terrace') {
      drawElectricalWaterPageant(ctx, w, h, t, atlas, 'terrace');
    }

    if (appState.settings.fxIntensity === 'off') {
      return;
    }

    const nowMs = Date.now();
    const isCustom = viewName === 'terrace' && nowMs < customShow.untilMs;
    const isFinale = nowMs < appState.finaleUntilMs || isCustom;
    const isBarrage = isCustom && customShow.style === 'barrage';
    const maxRockets = isBarrage ? 6 : isFinale ? 5 : 2;
    const maxSparks = isBarrage ? 170 : isFinale ? 140 : 75;

    if (--timer <= 0 && rockets.length < maxRockets) {
      const pal = isCustom ? customShow.palette : getSeasonalFireworkPalette(PALETTE);
      rockets.push({
        x: w * (0.14 + Math.random() * 0.72),
        y: h * 0.78,
        targetY: h * (0.10 + Math.random() * 0.30),
        vy: -(7.2 + Math.random() * 2.8),
        col: pal[Math.floor(Math.random() * pal.length)],
        forceMickey: isCustom && customShow.style === 'all-mickey'
      });
      timer = isBarrage ? 5 + Math.random() * 6 : isFinale ? 8 + Math.random() * 10 : 20 + Math.random() * 24;
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      const orb = atlas.orbs[r.col] || atlas.orbs['#F5C542'];
      ctx.globalAlpha = 0.95;
      ctx.drawImage(orb, r.x - 6, r.y - 6, 12, 12);
      ctx.globalAlpha = 0.4;
      ctx.drawImage(orb, r.x - 4, r.y + 4, 8, 16);

      if (r.y <= r.targetY) {
        if (sparks.length < maxSparks + 40) {
          if (r.forceMickey || Math.random() < (isFinale ? 0.5 : 0.4)) {
            spawnMickeySparks(sparks, r.x, r.y, r.col, isFinale ? 1.18 : 1.08, true);
          } else {
            for (let k = 0; k < 26; k++) {
              const a = (Math.PI * 2 * k) / 26;
              const s = 1.4 + Math.random() * 3.1;
              sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, alpha: 1, col: r.col, sz: 9 + Math.random() * 4 });
            }
          }
        }
        rockets.splice(i, 1);
      }
    }

    const waterLine = h * 0.74;
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      if (s.isMickey) {
        s.vx *= 0.968;
        s.vy = s.vy * 0.968 + 0.025;
        s.alpha -= 0.022;
      } else {
        s.vx *= 0.985;
        s.vy += 0.068;
        s.alpha -= 0.026;
      }
      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      const orb = atlas.orbs[s.col] || atlas.orbs['#F5C542'];
      const sz = s.sz || 10;
      ctx.globalAlpha = s.alpha;
      ctx.drawImage(orb, s.x - sz * 0.5, s.y - sz * 0.5, sz, sz);

      if (withWaterReflections && s.y < waterLine) {
        const reflY = waterLine + (waterLine - s.y) * 0.24;
        if (reflY < h) {
          ctx.globalAlpha = s.alpha * 0.28;
          ctx.drawImage(orb, s.x - sz * 0.9, reflY - 2, sz * 1.8, 5);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  resize();
  return { viewName, resize, render, refreshSkyPhase };
}
