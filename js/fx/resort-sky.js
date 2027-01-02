/**
 * Resort Home HD Sprite FX â€” Unified 5-Phase Sky & Live Weather + Shooting Stars,
 * Hidden Mickey Constellation, Tinkerbell Pixie Dust & Fireworks Finale!
 * Guardrails: Transparent canvas capped at 1280x720, pre-rendered sprites (ZERO per-frame
 * createRadialGradient), bounded arrays, ZERO layout reads in render().
 */
import { appState } from '../state.js?v=20261228v41';
import { getEl } from '../utils/dom.js?v=20261228v41';
import { getFxAtlas, computeSharpCanvasSize } from './sprites.js?v=20261228v41';
import { spawnMickeySparks } from './fireworks.js?v=20261228v41';
import {
  applyGlobalSkyAtmosphere,
  createSkyWeatherState,
  drawAtmosphericSkyWeather,
  getSeasonalFireworkPalette
} from './sky-engine.js?v=20261228v41';
import { drawElectricalWaterPageant } from './water-pageant.js?v=20261228v41';
import { drawPixieBursts } from './pixie-burst.js?v=20261228v41';

const FIREWORK_PALETTE = ['#fde047', '#38bdf8', '#f472b6', '#a78bfa', '#34d399', '#ffffff'];

export function triggerFireworksFinale(durationMs = 15000) {
  appState.finaleUntilMs = Date.now() + durationMs;
}

let hiddenMickeyUntilMs = 0;
let hiddenMickeyPos = { x: 0.28, y: 0.20 };

const HIDDEN_MICKEY_STARS = (() => {
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    pts.push({ dx: Math.cos(a) * 1.0, dy: Math.sin(a) * 1.0, gold: i % 2 === 0 });
  }
  for (let i = 0; i < 7; i++) {
    const a = (Math.PI * 2 * i) / 7;
    pts.push({ dx: -0.82 + Math.cos(a) * 0.56, dy: -0.86 + Math.sin(a) * 0.56, gold: i % 2 === 0 });
    pts.push({ dx: 0.82 + Math.cos(a) * 0.56, dy: -0.86 + Math.sin(a) * 0.56, gold: i % 2 === 0 });
  }
  return pts;
})();

export function triggerHiddenMickeySky(durationMs = 8500) {
  hiddenMickeyPos = {
    x: 0.22 + Math.random() * 0.56,
    y: 0.14 + Math.random() * 0.11
  };
  hiddenMickeyUntilMs = Date.now() + durationMs;
}

export function createResortFxRenderer() {
  const canvas = getEl('resortFxCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: true });
  const atlas = getFxAtlas();
  const skyState = createSkyWeatherState('full');
  let w = 0;
  let h = 0;
  let t = 0;
  let cur = applyGlobalSkyAtmosphere(true);
  let lastPhaseCheckMs = 0;

  let nextShootingStar = 160;
  let shootingStar = null;
  let nextAutoMickey = 3800;

  const dust = [];
  const rockets = [];
  const shells = [];
  let nextRocket = 24;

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
    t += 0.025;

    if (now - lastPhaseCheckMs > 12000) {
      lastPhaseCheckMs = now;
      cur = applyGlobalSkyAtmosphere(false);
    }

    ctx.clearRect(0, 0, w, h);

    const { phase, weatherKind } = cur;
    const isRaining = weatherKind === 'rain' || weatherKind === 'storm' || phase.id === 'rain' || phase.id === 'storm';

    // 1-7. Unified 5-Phase Sky & Live Weather (Sun/Moon, Feathered Rays, Clouds, Fog, Stars, Rain + Ripples, Forked Lightning)
    drawAtmosphericSkyWeather(ctx, w, h, t, phase, weatherKind, atlas, skyState, {
      waterRipples: true,
      alphaScale: 1.0
    });

    // Optional Electrical Water Pageant gliding across Seven Seas Lagoon on Magic Kingdom!
    drawElectricalWaterPageant(ctx, w, h, t, atlas, 'resort');
    // Interactive tap-anywhere golden Tinkerbell pixie dust bursts
    drawPixieBursts(ctx, w, h, atlas, 'resort');

    // Shooting Star & Rare Auto Hidden Mickey on Starry Skies
    const starVis = isRaining ? 0 : phase.starAlpha;
    if (starVis > 0.2) {
      if (!shootingStar && --nextShootingStar <= 0) {
        shootingStar = {
          x: w * (0.18 + Math.random() * 0.52),
          y: h * (0.05 + Math.random() * 0.14),
          vx: 9.5 + Math.random() * 4.5,
          vy: 2.4 + Math.random() * 1.5,
          a: 1
        };
        nextShootingStar = 180 + Math.random() * 200;
      }
      if (shootingStar) {
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.a -= 0.035;
        if (shootingStar.a <= 0) {
          shootingStar = null;
        } else {
          ctx.globalAlpha = shootingStar.a * 0.85;
          ctx.strokeStyle = '#fef9c3';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(shootingStar.x - shootingStar.vx * 4.2, shootingStar.y - shootingStar.vy * 4.2);
          ctx.stroke();
          ctx.drawImage(atlas.whiteStar, shootingStar.x - 8, shootingStar.y - 8, 16, 16);
        }
      }

      if (--nextAutoMickey <= 0) {
        triggerHiddenMickeySky(8000);
        nextAutoMickey = 4200 + Math.random() * 2400;
      }
    }

    // Hidden Mickey Constellation (visible whenever triggered!)
    const nowMs = Date.now();
    if (nowMs < hiddenMickeyUntilMs) {
      const rem = (hiddenMickeyUntilMs - nowMs) / 1000;
      const fade = Math.min(1, rem / 1.4, (8.5 - rem) / 1.1);
      const cx = hiddenMickeyPos.x * w;
      const cy = hiddenMickeyPos.y * h;
      const rad = Math.min(w, h) * 0.055;
      for (let i = 0; i < HIDDEN_MICKEY_STARS.length; i++) {
        const pt = HIDDEN_MICKEY_STARS[i];
        const tw = 0.55 + 0.45 * Math.sin(t * 3.8 + i * 0.9);
        const sz = (pt.gold ? 13 : 9) * (0.85 + 0.25 * tw);
        ctx.globalAlpha = Math.max(0, fade * tw * 0.92);
        const sp = pt.gold ? atlas.goldStar : atlas.whiteStar;
        ctx.drawImage(sp, cx + pt.dx * rad - sz * 0.5, cy + pt.dy * rad - sz * 0.5, sz, sz);
      }
    }

    if (appState.settings.fxIntensity === 'off') {
      ctx.globalAlpha = 1;
      return;
    }

    // Silky Tinkerbell Golden Pixie Dust Trail
    const tx = w * 0.5 + Math.sin(t * 0.78) * (w * 0.36) + Math.cos(t * 1.5) * (w * 0.06);
    const ty = h * 0.20 + Math.sin(t * 1.55) * (h * 0.10);
    const emit = appState.settings.fxIntensity === 'high' ? 3 : 2;
    for (let i = 0; i < emit && dust.length < 48; i++) {
      dust.push({
        x: tx + (Math.random() - 0.5) * 10,
        y: ty + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.85,
        vy: 0.35 + Math.random() * 0.85,
        a: 1,
        sz: 6 + Math.random() * 9,
        star: Math.random() < 0.45
      });
    }
    for (let i = dust.length - 1; i >= 0; i--) {
      const p = dust[i];
      p.x += p.vx;
      p.y += p.vy;
      p.a -= 0.025;
      if (p.a <= 0) {
        dust.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.a;
      const sprite = p.star ? atlas.goldStar : atlas.orbs['#fde047'];
      const sz = p.sz * (0.65 + 0.35 * p.a);
      ctx.drawImage(sprite, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
    }

    const haloSz = 42 + Math.sin(t * 6) * 4;
    ctx.globalAlpha = 0.75;
    ctx.drawImage(atlas.tinkHalo, tx - haloSz * 0.5, ty - haloSz * 0.5, haloSz, haloSz);
    const coreSz = 26 + Math.sin(t * 8) * 3;
    ctx.globalAlpha = 0.98;
    ctx.drawImage(atlas.goldStar, tx - coreSz * 0.5, ty - coreSz * 0.5, coreSz, coreSz);

    // Nightly Fireworks + Top-of-the-Hour / Manual 15s Fireworks Finale Barrage
    const isFinale = Date.now() < appState.finaleUntilMs;
    const showFireworks = isFinale || (!isRaining && (phase.fireworks || appState.settings.fxIntensity === 'high'));
    const maxRockets = isFinale ? 5 : 2;
    const maxShells = isFinale ? 130 : 64;

    if (showFireworks && --nextRocket <= 0 && rockets.length < maxRockets) {
      const pal = getSeasonalFireworkPalette(FIREWORK_PALETTE);
      rockets.push({
        x: w * (0.14 + Math.random() * 0.72),
        y: h * 0.72,
        targetY: h * (0.10 + Math.random() * 0.26),
        vy: -(7.2 + Math.random() * 2.8),
        col: pal[Math.floor(Math.random() * pal.length)]
      });
      nextRocket = isFinale
        ? 8 + Math.random() * 10
        : appState.settings.fxIntensity === 'high' ? 36 + Math.random() * 28 : 54 + Math.random() * 38;
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      const orb = atlas.orbs[r.col] || atlas.orbs['#fde047'];
      ctx.globalAlpha = 0.92;
      ctx.drawImage(orb, r.x - 5.5, r.y - 5.5, 11, 11);
      ctx.globalAlpha = 0.36;
      ctx.drawImage(orb, r.x - 3.5, r.y + 4, 7, 14);

      if (r.y <= r.targetY) {
        if (shells.length < maxShells) {
          if (Math.random() < (isFinale ? 0.5 : 0.4)) {
            spawnMickeySparks(shells, r.x, r.y, r.col, isFinale ? 1.12 : 1.0, false);
          } else {
            for (let k = 0; k < 24; k++) {
              const ang = (Math.PI * 2 * k) / 24;
              const spd = 1.3 + Math.random() * 2.8;
              shells.push({ x: r.x, y: r.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, a: 1, col: r.col, sz: 9 + Math.random() * 3 });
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
        s.vx *= 0.968;
        s.vy = s.vy * 0.968 + 0.022;
        s.a -= 0.022;
      } else {
        s.vx *= 0.985;
        s.vy += 0.062;
        s.a -= 0.026;
      }
      if (s.a <= 0) {
        shells.splice(i, 1);
        continue;
      }
      const orb = atlas.orbs[s.col] || atlas.orbs['#fde047'];
      const sz = s.sz || 10;
      ctx.globalAlpha = s.a;
      ctx.drawImage(orb, s.x - sz * 0.5, s.y - sz * 0.5, sz, sz);
    }
    ctx.globalAlpha = 1;
  }

  resize();
  return { viewName: 'resort', resize, render, refreshSkyPhase };
}
