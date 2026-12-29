/**
 * Resort Home HD Sprite FX — Visible Time-of-Day Atmosphere, Live Weather FX
 * (Painterly Clouds, Florida Rain, Distant Lightning, Mist, Sunbeams),
 * Shooting Stars, Tinkerbell Pixie Dust & Top-of-the-Hour Fireworks Finale!
 * Guardrails: Transparent canvas capped at 1280x720, pre-rendered sprites (ZERO per-frame
 * createRadialGradient), bounded arrays, ZERO layout reads in render().
 */
import { PARKS } from '../config/parks.js?v=20261228v13';
import { appState } from '../state.js?v=20261228v13';
import { getEl, setText } from '../utils/dom.js?v=20261228v13';
import { getActiveWeatherKind } from '../services/weather.js?v=20261228v13';
import { getFxAtlas, computeSharpCanvasSize } from './sprites.js?v=20261228v13';
import { spawnMickeySparks } from './fireworks.js?v=20261228v13';

const FIREWORK_PALETTE = ['#fde047', '#38bdf8', '#f472b6', '#a78bfa', '#34d399', '#ffffff'];

const SKY_PHASES = {
  classic: {
    id: 'classic',
    label: '✨ WDW Midnight Blue',
    skyCss: 'linear-gradient(180deg, #040c24 0%, #091d52 46%, #113582 82%, #061233 100%)',
    tintCss: 'linear-gradient(180deg, rgba(4,12,38,0.52) 0%, rgba(10,30,84,0.28) 44%, rgba(6,16,46,0.08) 70%, rgba(3,8,24,0.34) 100%)',
    starAlpha: 0.92,
    sunbeams: false,
    cloudStyle: 'light',
    fireworks: true
  },
  dawn: {
    id: 'dawn',
    label: '🌅 Sunrise',
    skyCss: 'linear-gradient(180deg, #27225e 0%, #7d477e 44%, #e58e70 80%, #fcd396 100%)',
    tintCss: 'linear-gradient(180deg, rgba(48,34,98,0.44) 0%, rgba(214,108,118,0.44) 38%, rgba(252,188,118,0.34) 58%, rgba(24,18,46,0.12) 82%, rgba(12,10,28,0.28) 100%)',
    starAlpha: 0.22,
    sunbeams: true,
    cloudStyle: 'warm',
    fireworks: false
  },
  day: {
    id: 'day',
    label: '☀️ Florida Day',
    skyCss: 'linear-gradient(180deg, #1266d6 0%, #3b96f6 48%, #85c5ff 86%, #2a6cc2 100%)',
    tintCss: 'linear-gradient(180deg, rgba(28,128,240,0.58) 0%, rgba(92,178,255,0.42) 38%, rgba(168,218,255,0.18) 58%, rgba(12,42,96,0.04) 76%, rgba(8,22,52,0.20) 100%)',
    starAlpha: 0.0,
    sunbeams: true,
    cloudStyle: 'light',
    fireworks: false
  },
  golden: {
    id: 'golden',
    label: '🌇 Golden Hour',
    skyCss: 'linear-gradient(180deg, #1b2260 0%, #7d3c6f 42%, #e06d4f 78%, #f7b052 100%)',
    tintCss: 'linear-gradient(180deg, rgba(32,26,88,0.42) 0%, rgba(196,74,82,0.42) 38%, rgba(248,156,66,0.38) 58%, rgba(24,16,44,0.10) 80%, rgba(10,12,32,0.26) 100%)',
    starAlpha: 0.35,
    sunbeams: true,
    cloudStyle: 'warm',
    fireworks: true
  },
  twilight: {
    id: 'twilight',
    label: '🌆 Twilight',
    skyCss: 'linear-gradient(180deg, #070e33 0%, #1d1e66 45%, #4a2e82 78%, #0d1947 100%)',
    tintCss: 'linear-gradient(180deg, rgba(8,14,52,0.56) 0%, rgba(56,34,114,0.34) 44%, rgba(20,24,68,0.10) 70%, rgba(4,10,28,0.32) 100%)',
    starAlpha: 0.85,
    sunbeams: false,
    cloudStyle: 'light',
    fireworks: true
  },
  night: {
    id: 'night',
    label: '🌙 Enchanted Night',
    skyCss: 'linear-gradient(180deg, #03091f 0%, #081845 48%, #0f2c6e 84%, #040d26 100%)',
    tintCss: 'linear-gradient(180deg, rgba(3,9,32,0.68) 0%, rgba(8,22,64,0.42) 46%, rgba(4,12,36,0.14) 72%, rgba(2,6,20,0.42) 100%)',
    starAlpha: 1.0,
    sunbeams: false,
    cloudStyle: 'light',
    fireworks: true
  },
  storm: {
    id: 'storm',
    label: '⛈️ Florida Storm',
    skyCss: 'linear-gradient(180deg, #0a1024 0%, #1a243e 48%, #283552 84%, #0b1326 100%)',
    tintCss: 'linear-gradient(180deg, rgba(10,16,36,0.72) 0%, rgba(24,36,64,0.52) 48%, rgba(16,26,48,0.24) 74%, rgba(6,10,24,0.45) 100%)',
    starAlpha: 0.05,
    sunbeams: false,
    cloudStyle: 'storm',
    fireworks: false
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
  const ov = appState.settings.skyOverride || 'auto';
  if (ov === 'storm') return SKY_PHASES.storm;
  if (ov === 'rain') return { ...SKY_PHASES.storm, id: 'rain', label: '🌧️ Florida Rain' };
  if (ov !== 'auto' && SKY_PHASES[ov]) return SKY_PHASES[ov];

  const weatherKind = getActiveWeatherKind();
  if (weatherKind === 'storm') return SKY_PHASES.storm;

  if (appState.settings.skyMode === 'classic') return SKY_PHASES.classic;
  const { hour, min } = getParkTimeInfo(park);
  const hm = hour + min / 60;
  if (hm >= 5.5 && hm < 8.0) return SKY_PHASES.dawn;
  if (hm >= 8.0 && hm < 17.0) return SKY_PHASES.day;
  if (hm >= 17.0 && hm < 19.25) return SKY_PHASES.golden;
  if (hm >= 19.25 && hm < 20.75) return SKY_PHASES.twilight;
  return SKY_PHASES.night;
}

export function triggerFireworksFinale(durationMs = 15000) {
  appState.finaleUntilMs = Date.now() + durationMs;
}

let hiddenMickeyUntilMs = 0;
let hiddenMickeyPos = { x: 0.28, y: 0.22 };

// Pre-computed normalized star offsets forming a delicate Hidden Mickey constellation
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
    y: 0.17 + Math.random() * 0.13
  };
  hiddenMickeyUntilMs = Date.now() + durationMs;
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
  let activeWeather = 'clear';
  let cachedPhaseKey = '';
  let lastPhaseCheckMs = 0;
  let lightningAlpha = 0;
  let nextLightning = 95;
  let nextShootingStar = 160;
  let shootingStar = null;
  let nextAutoMickey = 3800;

  const stars = Array.from({ length: 38 }, () => ({
    x: Math.random(),
    y: 0.03 + Math.random() * 0.44,
    sz: 5 + Math.random() * 6,
    ph: Math.random() * 6.28
  }));

  const clouds = Array.from({ length: 6 }, (_, i) => ({
    x: i * 0.22 - 0.1,
    y: 0.05 + (i % 3) * 0.09,
    sc: 0.78 + (i % 3) * 0.34,
    sp: 0.00024 + (i % 4) * 0.00009
  }));

  const raindrops = Array.from({ length: 65 }, () => ({
    x: Math.random(),
    y: Math.random(),
    len: 10 + Math.random() * 14,
    sp: 0.022 + Math.random() * 0.014
  }));

  const dust = [];
  const rockets = [];
  const shells = [];
  let nextRocket = 24;

  function applySkyCss(phase) {
    const bg = getEl('resortSkyBackdrop');
    if (bg) bg.style.background = phase.skyCss;
    const tint = getEl('resortAtmosphereTint');
    if (tint) tint.style.background = phase.tintCss;
  }

  function refreshSkyPhase(force = false) {
    const park = PARKS[appState.resortParkIdx] || PARKS[0];
    const phase = resolveSkyPhase(park);
    activeWeather = getActiveWeatherKind();
    const timeInfo = getParkTimeInfo(park);
    const weatherTag =
      activeWeather === 'storm' && phase.id !== 'storm' ? ' • ⛈️'
      : activeWeather === 'rain' && phase.id !== 'rain' ? ' • 🌧️'
      : activeWeather === 'cloudy' ? ' • ⛅'
      : activeWeather === 'fog' ? ' • 🌫️'
      : '';
    const ovTag = appState.settings.skyOverride && appState.settings.skyOverride !== 'auto' ? ' (Preview)' : '';
    setText('resortSkyPhaseBadge', `${phase.label}${weatherTag} • ${timeInfo.timeStr} ${timeInfo.tzShort}${ovTag}`);

    const key = `${phase.id}:${activeWeather}`;
    if (force || key !== cachedPhaseKey) {
      activePhase = phase;
      cachedPhaseKey = key;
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

    if (now - lastPhaseCheckMs > 12000) {
      lastPhaseCheckMs = now;
      refreshSkyPhase(false);
    }

    ctx.clearRect(0, 0, w, h);

    const isRaining = activeWeather === 'rain' || activeWeather === 'storm' || activePhase.id === 'rain' || activePhase.id === 'storm';
    const isStorming = activeWeather === 'storm' || activePhase.id === 'storm';
    const isCloudy = isRaining || activeWeather === 'cloudy' || activePhase.id === 'day' || activePhase.id === 'golden' || activePhase.id === 'dawn';

    // 1. Subtle Warm Diagonal Sunbeams during Sunrise / Florida Day / Golden Hour (when not raining)
    if (activePhase.sunbeams && !isRaining) {
      ctx.save();
      ctx.fillStyle = activePhase.id === 'day' ? '#e0f2fe' : '#fde68a';
      ctx.globalAlpha = 0.065 + Math.sin(t * 0.4) * 0.015;
      for (let b = 0; b < 3; b++) {
        const bx = w * (0.14 + b * 0.28);
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + w * 0.11, 0);
        ctx.lineTo(bx + w * 0.25, h * 0.62);
        ctx.lineTo(bx + w * 0.06, h * 0.62);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. Soft Painterly Drifting Clouds (Pre-rendered cloud sprites, ZERO per-frame gradients!)
    if (isCloudy) {
      const cloudImg =
        activePhase.cloudStyle === 'storm' || isRaining ? atlas.cloudStorm
        : activePhase.cloudStyle === 'warm' ? atlas.cloudWarm
        : atlas.cloudLight;
      const baseAlpha = isRaining ? 0.72 : activeWeather === 'cloudy' ? 0.56 : 0.34;
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        c.x += c.sp * (isStorming ? 1.8 : 1);
        if (c.x > 1.25) c.x = -0.25;
        const cw = 260 * c.sc;
        const ch = 92 * c.sc;
        ctx.globalAlpha = baseAlpha;
        ctx.drawImage(cloudImg, c.x * w - cw * 0.5, c.y * h - ch * 0.5, cw, ch);
      }
    }

    // 3. Misty / Fog Lagoon Band
    if (activeWeather === 'fog') {
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(0, h * 0.68, w, h * 0.18);
    }

    // 4. Occasional Distant Florida Heat-Lightning Glow (Thunderstorms)
    if (isStorming) {
      if (--nextLightning <= 0) {
        lightningAlpha = 0.36 + Math.random() * 0.24;
        nextLightning = 95 + Math.random() * 140;
      }
      if (lightningAlpha > 0.01) {
        ctx.globalAlpha = lightningAlpha;
        ctx.fillStyle = '#dbeafe';
        ctx.fillRect(0, 0, w, h * 0.52);
        lightningAlpha *= 0.80;
      }
    }

    // 5. Crisp Twinkling Stars & Occasional Shooting / Wishing Star
    const starVis = isRaining ? 0 : activePhase.starAlpha;
    if (starVis > 0.05) {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        ctx.globalAlpha = (0.2 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.1 + s.ph))) * starVis;
        ctx.drawImage(atlas.whiteStar, s.x * w - s.sz * 0.5, s.y * h - s.sz * 0.5, s.sz, s.sz);
      }

      // Delicate Shooting / Wishing Star across upper sky
      if (!shootingStar && --nextShootingStar <= 0) {
        shootingStar = {
          x: w * (0.15 + Math.random() * 0.55),
          y: h * (0.05 + Math.random() * 0.16),
          vx: 9.5 + Math.random() * 4.5,
          vy: 2.6 + Math.random() * 1.6,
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

      // Rare Automatic Hidden Mickey Star Constellation Surprise
      if (--nextAutoMickey <= 0) {
        triggerHiddenMickeySky(8000);
        nextAutoMickey = 4200 + Math.random() * 2400;
      }
    }

    // 5b. Shimmering Hidden Mickey Constellation (visible whenever triggered!)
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

    // 6. Live Florida Rain Streaks & Lagoon Ripple Glints
    if (isRaining) {
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 1.25;
      ctx.globalAlpha = isStorming ? 0.52 : 0.38;
      ctx.beginPath();
      const windTilt = isStorming ? -6.5 : -3.5;
      for (let i = 0; i < raindrops.length; i++) {
        const d = raindrops[i];
        d.y += d.sp * (isStorming ? 1.25 : 1);
        d.x += windTilt * 0.0005;
        if (d.y > 1) {
          d.y = -0.05;
          d.x = Math.random();
        }
        if (d.x < 0) d.x += 1;
        const rx = d.x * w;
        const ry = d.y * h;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + windTilt, ry + d.len);
      }
      ctx.stroke();
    }

    if (appState.settings.fxIntensity === 'off') {
      ctx.globalAlpha = 1;
      return;
    }

    // 7. Silky Tinkerbell Golden Pixie Dust Trail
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

    const haloSz = 42 + Math.sin(t * 6) * 4;
    ctx.globalAlpha = 0.75;
    ctx.drawImage(atlas.tinkHalo, tx - haloSz * 0.5, ty - haloSz * 0.5, haloSz, haloSz);
    const coreSz = 26 + Math.sin(t * 8) * 3;
    ctx.globalAlpha = 0.98;
    ctx.drawImage(atlas.goldStar, tx - coreSz * 0.5, ty - coreSz * 0.5, coreSz, coreSz);

    // 8. Nightly Fireworks + Top-of-the-Hour / Manual 15s Fireworks Finale Barrage!
    const isFinale = Date.now() < appState.finaleUntilMs;
    const showFireworks = isFinale || (!isRaining && (activePhase.fireworks || appState.settings.fxIntensity === 'high'));
    const maxRockets = isFinale ? 5 : 2;
    const maxShells = isFinale ? 130 : 64;

    if (showFireworks && --nextRocket <= 0 && rockets.length < maxRockets) {
      rockets.push({
        x: w * (0.14 + Math.random() * 0.72),
        y: h * 0.72,
        targetY: h * (0.10 + Math.random() * 0.28),
        vy: -(7.2 + Math.random() * 2.8),
        col: FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)]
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
