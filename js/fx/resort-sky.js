/**
 * Resort Home HD Sprite FX — Crisp Twinkling Stars, Silky Tinkerbell Pixie Dust
 * & Radiant Mickey/Classic Fireworks over Native-Resolution CSS Sky + HD Park Artwork
 * Guardrails: Transparent canvas capped at 1280x720, pre-rendered sprites (ZERO per-frame
 * createRadialGradient), bounded arrays, ZERO layout reads in render().
 */
import { PARKS } from '../config/parks.js';
import { appState } from '../state.js';
import { getEl, setText } from '../utils/dom.js';
import { getFxAtlas, computeSharpCanvasSize } from './sprites.js';
import { spawnMickeySparks } from './fireworks.js';

const FIREWORK_PALETTE = ['#fde047', '#38bdf8', '#f472b6', '#a78bfa', '#34d399', '#ffffff'];

const SKY_PHASES = {
  classic: {
    id: 'classic',
    label: '✨ Classic Royal Blue',
    skyCss: 'linear-gradient(180deg, #06163e 0%, #0d327a 44%, #1855b5 80%, #0c2c66 100%)',
    tintCss: 'linear-gradient(180deg, rgba(6,22,62,0.34) 0%, rgba(13,50,122,0.12) 55%, rgba(4,12,32,0.28) 100%)',
    starAlpha: 0.9,
    fireworks: true
  },
  dawn: {
    id: 'dawn',
    label: '🌅 Sunrise',
    skyCss: 'linear-gradient(180deg, #1b1e54 0%, #523b82 42%, #cc727e 78%, #f0a868 100%)',
    tintCss: 'linear-gradient(180deg, rgba(27,30,84,0.22) 0%, rgba(235,148,108,0.18) 58%, rgba(20,16,44,0.22) 100%)',
    starAlpha: 0.28,
    fireworks: false
  },
  day: {
    id: 'day',
    label: '☀️ Florida Day',
    skyCss: 'linear-gradient(180deg, #0e4da4 0%, #247be0 48%, #5ca8f5 84%, #1d57a8 100%)',
    tintCss: 'linear-gradient(180deg, rgba(20,98,210,0.22) 0%, rgba(125,211,252,0.10) 55%, rgba(6,20,52,0.18) 100%)',
    starAlpha: 0.08,
    fireworks: false
  },
  golden: {
    id: 'golden',
    label: '🌇 Golden Hour',
    skyCss: 'linear-gradient(180deg, #12235c 0%, #4e3275 44%, #be5659 78%, #e59049 100%)',
    tintCss: 'linear-gradient(180deg, rgba(18,35,92,0.24) 0%, rgba(229,144,73,0.18) 60%, rgba(10,16,40,0.26) 100%)',
    starAlpha: 0.42,
    fireworks: true
  },
  twilight: {
    id: 'twilight',
    label: '🌆 Twilight',
    skyCss: 'linear-gradient(180deg, #09133d 0%, #1d286b 45%, #49388a 78%, #16245c 100%)',
    tintCss: 'linear-gradient(180deg, rgba(9,19,61,0.32) 0%, rgba(73,56,138,0.16) 55%, rgba(4,12,32,0.30) 100%)',
    starAlpha: 0.8,
    fireworks: true
  },
  night: {
    id: 'night',
    label: '🌙 Enchanted Night',
    skyCss: 'linear-gradient(180deg, #040d29 0%, #0a2057 46%, #133b87 82%, #061438 100%)',
    tintCss: 'linear-gradient(180deg, rgba(4,13,41,0.38) 0%, rgba(10,32,87,0.14) 55%, rgba(3,9,26,0.35) 100%)',
    starAlpha: 1.0,
    fireworks: true
  }
};

export function getParkTimeInfo(park) {
  const tz = park?.tz || 'America/New_York';
  const now = new Date();
  let hour = now.getHours();
  let min = now.getMinutes();
  let timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const hPart = parts.find((p) => p.type === 'hour');
    const mPart = parts.find((p) => p.type === 'minute');
    if (hPart) hour = parseInt(hPart.value, 10) % 24;
    if (mPart) min = parseInt(mPart.value, 10);
    timeStr = now.toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true });
  } catch {}
  return { hour, min, timeStr, tzShort: tz === 'America/Los_Angeles' ? 'PT' : 'ET' };
}

export function resolveSkyPhase(park) {
  if (appState.settings.skyMode === 'classic') return SKY_PHASES.classic;
  const { hour, min } = getParkTimeInfo(park);
  const hm = hour + min / 60;
  if (hm >= 5.5 && hm < 8.0) return SKY_PHASES.dawn;
  if (hm >= 8.0 && hm < 17.0) return SKY_PHASES.day;
  if (hm >= 17.0 && hm < 19.25) return SKY_PHASES.golden;
  if (hm >= 19.25 && hm < 20.75) return SKY_PHASES.twilight;
  return SKY_PHASES.night;
}

export function createResortFxRenderer() {
  const canvas = getEl('resortFxCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: true });
  const atlas = getFxAtlas();
  let w = 0;
  let h = 0;
  let t = 0;
  let activePhase = SKY_PHASES.classic;
  let cachedPhaseKey = '';
  let lastPhaseCheckMs = 0;

  const stars = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: 0.03 + Math.random() * 0.42,
    sz: 5 + Math.random() * 6,
    ph: Math.random() * 6.28
  }));
  const dust = [];
  const rockets = [];
  const shells = [];
  let nextRocket = 26;

  function applySkyCss(phase) {
    const bg = getEl('resortSkyBackdrop');
    if (bg) bg.style.background = phase.skyCss;
    const tint = getEl('resortAtmosphereTint');
    if (tint) tint.style.background = phase.tintCss;
  }

  function refreshSkyPhase(force = false) {
    const park = PARKS[appState.resortParkIdx] || PARKS[0];
    const phase = resolveSkyPhase(park);
    const timeInfo = getParkTimeInfo(park);
    setText('resortSkyPhaseBadge', `${phase.label} • ${timeInfo.timeStr} ${timeInfo.tzShort}`);

    if (force || phase.id !== cachedPhaseKey) {
      activePhase = phase;
      cachedPhaseKey = phase.id;
      applySkyCss(phase);
    }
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

    if (now - lastPhaseCheckMs > 15000) {
      lastPhaseCheckMs = now;
      refreshSkyPhase(false);
    }

    // Transparent clear so 100% razor-sharp HD artwork + CSS atmosphere show beneath
    ctx.clearRect(0, 0, w, h);

    // Crisp Twinkling Star Sprites (upper sky)
    if (activePhase.starAlpha > 0.05) {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const a = (0.2 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.1 + s.ph))) * activePhase.starAlpha;
        ctx.globalAlpha = a;
        const sz = s.sz;
        ctx.drawImage(atlas.whiteStar, s.x * w - sz * 0.5, s.y * h - sz * 0.5, sz, sz);
      }
    }

    if (appState.settings.fxIntensity === 'off') {
      ctx.globalAlpha = 1;
      return;
    }

    // Silky Tinkerbell Golden Pixie Dust Trail (crisp pre-rendered stars & soft halos)
    const tx = w * 0.5 + Math.sin(t * 0.78) * (w * 0.36) + Math.cos(t * 1.5) * (w * 0.06);
    const ty = h * 0.22 + Math.sin(t * 1.55) * (h * 0.12);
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

    // Radiant Tinkerbell Core Halo + Crisp Twinkling Star
    const haloSz = 42 + Math.sin(t * 6) * 4;
    ctx.globalAlpha = 0.75;
    ctx.drawImage(atlas.tinkHalo, tx - haloSz * 0.5, ty - haloSz * 0.5, haloSz, haloSz);
    const coreSz = 26 + Math.sin(t * 8) * 3;
    ctx.globalAlpha = 0.98;
    ctx.drawImage(atlas.goldStar, tx - coreSz * 0.5, ty - coreSz * 0.5, coreSz, coreSz);

    // Nightly / Golden Hour / Classic Fireworks (Crisp Pre-Rendered Glowing Orbs + Mickey Shapes!)
    const showFireworks = activePhase.fireworks || appState.settings.fxIntensity === 'high';
    if (showFireworks && --nextRocket <= 0 && rockets.length < 2) {
      rockets.push({
        x: w * (0.16 + Math.random() * 0.68),
        y: h * 0.72,
        targetY: h * (0.12 + Math.random() * 0.25),
        vy: -(7.0 + Math.random() * 2.6),
        col: FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)]
      });
      nextRocket = appState.settings.fxIntensity === 'high' ? 36 + Math.random() * 28 : 54 + Math.random() * 38;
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
        if (shells.length < 64) {
          if (Math.random() < 0.4) {
            spawnMickeySparks(shells, r.x, r.y, r.col, 1.0, false);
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
