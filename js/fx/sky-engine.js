/**
 * Unified 5-Phase Time-of-Day (Dawn, Morning, Afternoon, Dusk, Night Time)
 * & Live Weather Atmospheric Sky Engine — Powers ALL 6 Resort TV Pages!
 * Guardrails: Zero per-frame createRadialGradient, zero layout reads in draw(),
 * upper-sky tints fade to 0 above scenic park landmarks so icons stay 100% untinted.
 */
import { PARKS } from '../config/parks.js?v=20261228v30';
import { getEffectiveHomeResort } from '../config/resorts.js?v=20261228v30';
import { appState } from '../state.js?v=20261228v30';
import { getEl, setText } from '../utils/dom.js?v=20261228v30';
import { weatherCache } from '../services/weather.js?v=20261228v30';
import { getFxAtlas, computeSharpCanvasSize } from './sprites.js?v=20261228v30';

export function resolveActiveSeason() {
  const ov = appState.settings.seasonOverride || 'auto';
  if (ov !== 'auto') return ov;
  const now = new Date();
  let month = now.getMonth() + 1;
  let day = now.getDate();
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      month: 'numeric',
      day: 'numeric'
    }).formatToParts(now);
    const mPart = parts.find((p) => p.type === 'month');
    const dPart = parts.find((p) => p.type === 'day');
    if (mPart) month = parseInt(mPart.value, 10);
    if (dPart) day = parseInt(dPart.value, 10);
  } catch {}

  if ((month === 7 && day >= 1 && day <= 5) || (month === 12 && day === 31) || (month === 1 && day === 1)) {
    return 'festive';
  }
  if (month === 11 || month === 12 || (month === 1 && day <= 5)) return 'winter';
  if (month === 10) return 'halloween';
  if (month >= 3 && month <= 5) return 'spring';
  return 'none';
}

export function getSeasonLabel(season) {
  switch (season) {
    case 'winter': return '❄️ Main Street Snoap';
    case 'halloween': return '🍂 Autumn Magic';
    case 'spring': return '🌸 Flower & Garden';
    case 'festive': return '🎆 Celebration';
    default: return '';
  }
}

export function getSeasonalFireworkPalette(defaultPalette) {
  const season = resolveActiveSeason();
  if (season === 'festive') return ['#ef4444', '#ffffff', '#38bdf8', '#F5C542'];
  if (season === 'halloween') return ['#a78bfa', '#f97316', '#fde047', '#ffffff'];
  if (season === 'winter') return ['#38bdf8', '#ffffff', '#F5C542', '#fde047', '#ef4444'];
  if (season === 'spring') return ['#f472b6', '#34d399', '#fde047', '#ffffff', '#a78bfa'];
  return defaultPalette;
}

export const SKY_PHASES = {
  dawn: {
    id: 'dawn',
    label: '🌅 Dawn',
    skyCss: 'linear-gradient(180deg, #241d58 0%, #7d447b 44%, #e58a6d 80%, #fcd396 100%)',
    pageSkyCss: 'linear-gradient(180deg, #1b1647 0%, #4b2b5e 42%, #8e4c56 78%, #151430 100%)',
    tintCss: 'linear-gradient(180deg, rgba(214,112,118,0.22) 0%, rgba(252,188,120,0.10) 15%, rgba(252,188,120,0) 27%, rgba(10,12,28,0) 82%, rgba(8,10,26,0.28) 100%)',
    starAlpha: 0.25,
    moonAlpha: 0.18,
    fireflyAlpha: 0.50,
    sunStyle: 'dawn',
    cloudStyle: 'warm',
    fireworks: false
  },
  morning: {
    id: 'morning',
    label: '☀️ Morning',
    skyCss: 'linear-gradient(180deg, #1672e6 0%, #4da8ff 48%, #9bd6ff 86%, #2a6cc2 100%)',
    pageSkyCss: 'linear-gradient(180deg, #0d4596 0%, #1c6bc4 44%, #3182cf 78%, #0c2452 100%)',
    tintCss: 'linear-gradient(180deg, rgba(46,144,248,0.19) 0%, rgba(112,188,255,0.08) 13%, rgba(142,208,255,0) 23%, rgba(6,14,34,0) 82%, rgba(4,10,26,0.28) 100%)',
    starAlpha: 0.0,
    moonAlpha: 0.0,
    fireflyAlpha: 0.14,
    sunStyle: 'morning',
    cloudStyle: 'light',
    fireworks: false
  },
  afternoon: {
    id: 'afternoon',
    label: '🌤️ Afternoon',
    skyCss: 'linear-gradient(180deg, #1248a8 0%, #2d79d4 44%, #7fb8e8 74%, #e8be7d 100%)',
    pageSkyCss: 'linear-gradient(180deg, #103b8c 0%, #2466b8 42%, #5e7aa8 74%, #1d2948 100%)',
    tintCss: 'linear-gradient(180deg, rgba(36,112,216,0.16) 0%, rgba(242,196,118,0.13) 16%, rgba(246,204,138,0) 27%, rgba(6,14,34,0) 82%, rgba(4,10,26,0.28) 100%)',
    starAlpha: 0.0,
    moonAlpha: 0.0,
    fireflyAlpha: 0.10,
    sunStyle: 'afternoon',
    cloudStyle: 'warm',
    fireworks: false
  },
  dusk: {
    id: 'dusk',
    label: '🌇 Dusk',
    skyCss: 'linear-gradient(180deg, #151854 0%, #682e6e 44%, #d66250 78%, #f4ab56 100%)',
    pageSkyCss: 'linear-gradient(180deg, #131342 0%, #44215c 44%, #8c3d4c 78%, #16102e 100%)',
    tintCss: 'linear-gradient(180deg, rgba(164,66,94,0.23) 0%, rgba(244,148,74,0.11) 15%, rgba(244,148,74,0) 27%, rgba(8,10,28,0) 82%, rgba(6,10,26,0.32) 100%)',
    starAlpha: 0.48,
    moonAlpha: 0.36,
    fireflyAlpha: 0.85,
    sunStyle: 'dusk',
    cloudStyle: 'warm',
    fireworks: true
  },
  night: {
    id: 'night',
    label: '🌙 Night Time',
    skyCss: 'linear-gradient(180deg, #03091f 0%, #081845 48%, #0f2c6e 84%, #040d26 100%)',
    pageSkyCss: '', // Uses themed var(--night-sky) seamlessly
    tintCss: 'linear-gradient(180deg, rgba(3,9,32,0.50) 0%, rgba(8,22,64,0.20) 22%, rgba(4,12,36,0) 36%, rgba(2,6,20,0) 80%, rgba(2,6,20,0.40) 100%)',
    starAlpha: 1.0,
    moonAlpha: 0.94,
    fireflyAlpha: 1.0,
    sunStyle: null,
    cloudStyle: 'light',
    fireworks: true
  },
  classic: {
    id: 'classic',
    label: '✨ WDW Midnight Blue',
    skyCss: 'linear-gradient(180deg, #040c24 0%, #091d52 46%, #113582 82%, #061233 100%)',
    pageSkyCss: '',
    tintCss: 'linear-gradient(180deg, rgba(4,12,38,0.44) 0%, rgba(10,28,78,0.18) 22%, rgba(6,16,46,0) 36%, rgba(3,8,24,0) 80%, rgba(3,8,24,0.34) 100%)',
    starAlpha: 0.92,
    moonAlpha: 0.85,
    fireflyAlpha: 1.0,
    sunStyle: null,
    cloudStyle: 'light',
    fireworks: true
  },
  rain: {
    id: 'rain',
    label: '🌧️ Rain Showers',
    skyCss: 'linear-gradient(180deg, #0d1930 0%, #1e3354 48%, #30496b 84%, #0d1729 100%)',
    pageSkyCss: 'linear-gradient(180deg, #0b162b 0%, #192c4a 48%, #243c5e 80%, #0a1224 100%)',
    tintCss: 'linear-gradient(180deg, rgba(12,24,48,0.46) 0%, rgba(28,46,74,0.22) 20%, rgba(24,40,66,0) 34%, rgba(6,12,26,0) 80%, rgba(6,12,26,0.38) 100%)',
    starAlpha: 0.0,
    moonAlpha: 0.0,
    fireflyAlpha: 0.25,
    sunStyle: null,
    cloudStyle: 'storm',
    fireworks: false
  },
  storm: {
    id: 'storm',
    label: '⛈️ Thunderstorm',
    skyCss: 'linear-gradient(180deg, #080d1e 0%, #162038 48%, #25324e 84%, #080e1f 100%)',
    pageSkyCss: 'linear-gradient(180deg, #060b1a 0%, #141e36 48%, #1e2a45 80%, #060a17 100%)',
    tintCss: 'linear-gradient(180deg, rgba(8,14,32,0.58) 0%, rgba(20,30,54,0.28) 22%, rgba(16,24,46,0) 36%, rgba(6,10,24,0) 78%, rgba(6,10,24,0.42) 100%)',
    starAlpha: 0.0,
    moonAlpha: 0.0,
    fireflyAlpha: 0.18,
    sunStyle: null,
    cloudStyle: 'storm',
    fireworks: false
  }
};

export function normalizeSkyOverride(ov) {
  if (!ov || ov === 'auto') return 'auto';
  if (ov === 'day') return 'morning';
  if (ov === 'golden' || ov === 'twilight') return 'dusk';
  return SKY_PHASES[ov] ? ov : 'auto';
}

export function getActiveContextRegion() {
  if (appState.currentView === 'resort') {
    return (PARKS[appState.resortParkIdx] || PARKS[0]).region;
  }
  if (appState.currentView === 'parks') {
    return (PARKS[appState.parksTabIdx] || PARKS[0]).region;
  }
  if (appState.currentView === 'riverside') {
    return getEffectiveHomeResort(appState.settings.homeResort).region || 'orl';
  }
  return 'orl';
}

export function getRegionTimeInfo(region = 'orl') {
  const tz = region === 'ana' ? 'America/Los_Angeles' : 'America/New_York';
  const now = new Date();
  let hour = now.getHours();
  let min = now.getMinutes();
  let timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(now);
    const hPart = parts.find((p) => p.type === 'hour');
    const mPart = parts.find((p) => p.type === 'minute');
    if (hPart) hour = parseInt(hPart.value, 10) % 24;
    if (mPart) min = parseInt(mPart.value, 10);
    timeStr = now.toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true });
  } catch {}
  return { hour, min, timeStr, tzShort: tz === 'America/Los_Angeles' ? 'PT' : 'ET' };
}

export function resolveSkyAndWeather(regionOverride = null) {
  const region = regionOverride || getActiveContextRegion();
  const ov = normalizeSkyOverride(appState.settings.skyOverride);
  const wData = weatherCache[region] || weatherCache.orl;

  let weatherKind = wData.conditionKind || 'clear';
  if (ov === 'rain') weatherKind = 'rain';
  else if (ov === 'storm') weatherKind = 'storm';
  else if (ov !== 'auto') weatherKind = 'clear';

  let phase;
  if (ov !== 'auto' && SKY_PHASES[ov]) {
    phase = SKY_PHASES[ov];
  } else if (weatherKind === 'storm') {
    phase = SKY_PHASES.storm;
  } else if (weatherKind === 'rain') {
    phase = SKY_PHASES.rain;
  } else if (appState.settings.skyMode === 'classic') {
    phase = SKY_PHASES.classic;
  } else {
    const { hour, min } = getRegionTimeInfo(region);
    const hm = hour + min / 60;
    if (hm >= 5.0 && hm < 7.5) phase = SKY_PHASES.dawn;
    else if (hm >= 7.5 && hm < 12.0) phase = SKY_PHASES.morning;
    else if (hm >= 12.0 && hm < 17.0) phase = SKY_PHASES.afternoon;
    else if (hm >= 17.0 && hm < 20.0) phase = SKY_PHASES.dusk;
    else phase = SKY_PHASES.night;
  }

  return {
    phase,
    weatherKind,
    region,
    timeInfo: getRegionTimeInfo(region),
    isPreview: ov !== 'auto'
  };
}

let lastAppliedCssKey = '';

export function applyGlobalSkyAtmosphere(force = false) {
  const { phase, weatherKind, region, timeInfo, isPreview } = resolveSkyAndWeather();
  const weatherTag =
    weatherKind === 'storm' && phase.id !== 'storm' ? ' • ⛈️'
    : weatherKind === 'rain' && phase.id !== 'rain' ? ' • 🌧️'
    : weatherKind === 'cloudy' ? ' • ⛅'
    : weatherKind === 'fog' ? ' • 🌫️'
    : '';
  const ovTag = isPreview ? ' (Preview)' : '';
  const activeSeason = resolveActiveSeason();
  const seasonTag = activeSeason === 'winter' ? ' • ❄️'
    : activeSeason === 'halloween' ? ' • 🍂'
    : activeSeason === 'spring' ? ' • 🌸'
    : activeSeason === 'festive' ? ' • 🎆'
    : '';
  const badgeText = `${phase.label}${weatherTag}${seasonTag} • ${timeInfo.timeStr} ${timeInfo.tzShort}${ovTag}`;
  setText('resortSkyPhaseBadge', badgeText);

  const key = `${phase.id}:${weatherKind}:${region}`;
  if (!force && key === lastAppliedCssKey) return { phase, weatherKind, region, timeInfo };
  lastAppliedCssKey = key;

  const rootStyle = document.documentElement.style;
  if (phase.pageSkyCss) {
    rootStyle.setProperty('--page-sky', phase.pageSkyCss);
  } else {
    rootStyle.removeProperty('--page-sky');
  }
  rootStyle.setProperty('--scene-sky-tint', phase.tintCss);

  const bg = getEl('resortSkyBackdrop');
  if (bg) bg.style.background = phase.skyCss;
  const tint = getEl('resortAtmosphereTint');
  if (tint) tint.style.background = phase.tintCss;

  const rivTint = getEl('riversideSkyTint');
  if (rivTint) rivTint.style.background = phase.tintCss;
  const terTint = getEl('terraceSkyTint');
  if (terTint) terTint.style.background = phase.tintCss;

  return { phase, weatherKind, region, timeInfo };
}

function buildLightningBolt(startX, startY, endY) {
  const segs = [];
  let x = startX;
  let y = startY;
  const steps = 6;
  const dy = (endY - startY) / steps;
  for (let i = 0; i < steps; i++) {
    const nx = x + (Math.random() - 0.5) * 34;
    const ny = y + dy;
    segs.push({ x1: x, y1: y, x2: nx, y2: ny, main: true });
    if (i === 2 || i === 3) {
      const bx = nx + (Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 24);
      const by = ny + dy * 0.9;
      segs.push({ x1: nx, y1: ny, x2: bx, y2: by, main: false });
    }
    x = nx;
    y = ny;
  }
  return segs;
}

export function createSkyWeatherState(density = 'full') {
  const isLight = density === 'subtle';
  return {
    lightning: null,
    nextLightning: 85 + Math.floor(Math.random() * 60),
    stars: Array.from({ length: isLight ? 24 : 34 }, () => ({
      x: Math.random(),
      y: 0.03 + Math.random() * (isLight ? 0.55 : 0.28),
      sz: 5 + Math.random() * 6,
      ph: Math.random() * 6.28
    })),
    clouds: Array.from({ length: isLight ? 4 : 6 }, (_, i) => ({
      x: i * (isLight ? 0.28 : 0.21) - 0.08,
      y: 0.06 + (i % 3) * (isLight ? 0.08 : 0.052),
      sc: 0.72 + (i % 3) * 0.26,
      sp: 0.00018 + (i % 4) * 0.00007
    })),
    mistWisps: Array.from({ length: isLight ? 3 : 5 }, (_, i) => ({
      x: i * 0.26 - 0.1,
      y: 0.70 + (i % 2) * 0.08,
      sc: 0.95 + (i % 3) * 0.28,
      sp: 0.00022 + (i % 3) * 0.00008
    })),
    raindrops: Array.from({ length: isLight ? 44 : 70 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      far: i % 2 === 0,
      len: i % 2 === 0 ? 8 + Math.random() * 7 : 13 + Math.random() * 11,
      sp: i % 2 === 0 ? 0.017 + Math.random() * 0.008 : 0.025 + Math.random() * 0.012
    })),
    ripples: Array.from({ length: 10 }, () => ({
      x: 0.08 + Math.random() * 0.84,
      y: 0.80 + Math.random() * 0.14,
      p: Math.random()
    })),
    seasonalParticles: Array.from({ length: isLight ? 20 : 32 }, () => ({
      x: Math.random(),
      y: Math.random(),
      sz: 8 + Math.random() * 9,
      vy: 0.0020 + Math.random() * 0.0026,
      ph: Math.random() * 6.28,
      sway: 0.0005 + Math.random() * 0.0010
    }))
  };
}

export function drawAtmosphericSkyWeather(ctx, w, h, t, phase, weatherKind, atlas, st, opts = {}) {
  const showRipples = Boolean(opts.waterRipples);
  const alphaScale = typeof opts.alphaScale === 'number' ? opts.alphaScale : 1.0;

  const isRaining = weatherKind === 'rain' || weatherKind === 'storm' || phase.id === 'rain' || phase.id === 'storm';
  const isStorming = weatherKind === 'storm' || phase.id === 'storm';
  const isCloudy = isRaining || weatherKind === 'cloudy' || phase.id === 'morning' || phase.id === 'afternoon' || phase.id === 'dusk' || phase.id === 'dawn';

  // 1. Soft Glowing Sun + Gossamer Feathered Light Rays (Dawn / Morning / Afternoon / Dusk)
  if (phase.sunStyle && !isRaining) {
    const isWarm = phase.sunStyle === 'dawn' || phase.sunStyle === 'dusk' || phase.sunStyle === 'afternoon';
    const sunX =
      phase.sunStyle === 'dusk' ? w * 0.16
      : phase.sunStyle === 'afternoon' ? w * 0.62
      : w * 0.84;
    const sunY =
      phase.sunStyle === 'morning' ? h * 0.11
      : phase.sunStyle === 'afternoon' ? h * 0.09
      : h * 0.15;
    const sunImg = isWarm ? atlas.sunWarm : atlas.sunDay;
    const rayImg = isWarm ? atlas.sunRayWarm : atlas.sunRayDay;
    const cloudDamp = weatherKind === 'cloudy' ? 0.65 : 1.0;

    const rayAngles = phase.sunStyle === 'dusk'
      ? [-0.58, -0.34, -0.10, 0.14]
      : [-0.14, 0.12, 0.38, 0.62];
    for (let i = 0; i < rayAngles.length; i++) {
      const ang = rayAngles[i] + Math.sin(t * 0.35 + i * 1.4) * 0.03;
      const pulse = (0.14 + 0.06 * Math.sin(t * 0.65 + i * 1.7)) * cloudDamp * alphaScale;
      const rw = 115 + (i % 2) * 35;
      const rh = h * (0.28 + (i % 2) * 0.08);
      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(ang);
      ctx.globalAlpha = pulse;
      ctx.drawImage(rayImg, -rw * 0.5, -10, rw, rh);
      ctx.restore();
    }

    const orbSz = (isWarm ? 230 : 210) + Math.sin(t * 0.8) * 6;
    ctx.globalAlpha = 0.70 * cloudDamp * alphaScale;
    ctx.drawImage(sunImg, sunX - orbSz * 0.5, sunY - orbSz * 0.5, orbSz, orbSz);
  }

  // 2. Delicate Pearlescent Crescent Moon on Night Time / Dusk / Dawn
  if (phase.moonAlpha > 0.05 && !isRaining && weatherKind !== 'cloudy') {
    const mx = w * 0.15;
    const my = h * 0.13;
    const msz = 124;
    ctx.globalAlpha = phase.moonAlpha * (0.92 + 0.08 * Math.sin(t * 0.7)) * alphaScale;
    ctx.drawImage(atlas.moonGlow, mx - msz * 0.5, my - msz * 0.5, msz, msz);
  }

  // 3. Distant Upper-Sky Forked Lightning + Soft Storm-Cloud Glow (Thunderstorm)
  if (isStorming) {
    if (!st.lightning && --st.nextLightning <= 0) {
      const lx = w * (0.16 + Math.random() * 0.68);
      st.lightning = {
        x: lx,
        y: h * 0.08,
        a: 0.95,
        segs: buildLightningBolt(lx, h * 0.02, h * (0.22 + Math.random() * 0.10))
      };
      st.nextLightning = 90 + Math.random() * 145;
    }
    if (st.lightning) {
      ctx.globalAlpha = st.lightning.a * 0.70 * alphaScale;
      ctx.drawImage(atlas.lightningGlow, st.lightning.x - 190, st.lightning.y - 95, 380, 190);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#e0f2fe';
      for (let i = 0; i < st.lightning.segs.length; i++) {
        const s = st.lightning.segs[i];
        ctx.lineWidth = s.main ? 2.0 : 1.1;
        ctx.globalAlpha = st.lightning.a * (s.main ? 0.90 : 0.60) * alphaScale;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.stroke();
      }
      ctx.restore();
      st.lightning.a *= 0.78;
      if (st.lightning.a < 0.04) st.lightning = null;
    }
  }

  // 4. Volumetric Painterly Drifting Clouds (Strictly Upper Sky)
  if (isCloudy) {
    const cloudImg =
      phase.cloudStyle === 'storm' || isRaining ? atlas.cloudStorm
      : phase.cloudStyle === 'warm' ? atlas.cloudWarm
      : atlas.cloudLight;
    const baseAlpha = (isRaining ? 0.74 : weatherKind === 'cloudy' ? 0.60 : 0.40) * alphaScale;
    for (let i = 0; i < st.clouds.length; i++) {
      const c = st.clouds[i];
      c.x += c.sp * (isStorming ? 1.85 : 1);
      if (c.x > 1.24) c.x = -0.24;
      const cw = 300 * c.sc;
      const ch = 104 * c.sc;
      ctx.globalAlpha = baseAlpha;
      ctx.drawImage(cloudImg, c.x * w - cw * 0.5, c.y * h - ch * 0.5, cw, ch);
    }
  }

  // 5. Soft Feathered Drifting Mist Wisps (Fog)
  if (weatherKind === 'fog') {
    for (let i = 0; i < st.mistWisps.length; i++) {
      const m = st.mistWisps[i];
      m.x += m.sp;
      if (m.x > 1.25) m.x = -0.25;
      const mw = 360 * m.sc;
      const mh = 96 * m.sc;
      ctx.globalAlpha = 0.40 * alphaScale;
      ctx.drawImage(atlas.mistBand, m.x * w - mw * 0.5, m.y * h - mh * 0.5, mw, mh);
    }
  }

  // 6. Crisp Twinkling Stars (Night Time / Dusk / Dawn)
  const starVis = isRaining ? 0 : phase.starAlpha;
  if (starVis > 0.05) {
    for (let i = 0; i < st.stars.length; i++) {
      const s = st.stars[i];
      ctx.globalAlpha = (0.2 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.1 + s.ph))) * starVis * alphaScale;
      ctx.drawImage(atlas.whiteStar, s.x * w - s.sz * 0.5, s.y * h - s.sz * 0.5, s.sz, s.sz);
    }
  }

  // 7. Multi-Depth Rain Streaks + Optional Lagoon Water Ripples
  if (isRaining) {
    const windTilt = isStorming ? -6.2 : -3.4;
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 1.0;
    ctx.globalAlpha = (isStorming ? 0.34 : 0.24) * alphaScale;
    ctx.beginPath();
    for (let i = 0; i < st.raindrops.length; i++) {
      const d = st.raindrops[i];
      d.y += d.sp * (isStorming ? 1.2 : 1);
      d.x += windTilt * 0.00048;
      if (d.y > 1) {
        d.y = -0.04;
        d.x = Math.random();
      }
      if (d.x < 0) d.x += 1;
      if (!d.far) continue;
      const rx = d.x * w;
      const ry = d.y * h;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + windTilt * 0.7, ry + d.len);
    }
    ctx.stroke();

    ctx.lineWidth = 1.35;
    ctx.globalAlpha = (isStorming ? 0.50 : 0.35) * alphaScale;
    ctx.beginPath();
    for (let i = 0; i < st.raindrops.length; i++) {
      const d = st.raindrops[i];
      if (d.far) continue;
      const rx = d.x * w;
      const ry = d.y * h;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + windTilt, ry + d.len);
    }
    ctx.stroke();

    if (showRipples) {
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 1.0;
      for (let i = 0; i < st.ripples.length; i++) {
        const rp = st.ripples[i];
        rp.p += 0.028;
        if (rp.p >= 1) {
          rp.p = 0;
          rp.x = 0.08 + Math.random() * 0.84;
          rp.y = 0.80 + Math.random() * 0.14;
        }
        ctx.globalAlpha = (1 - rp.p) * 0.28 * alphaScale;
        ctx.beginPath();
        ctx.ellipse(rp.x * w, rp.y * h, 4 + rp.p * 16, 1.5 + rp.p * 4.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  // 8. Seasonal & Holiday Magic Overlay (Main Street Snoap, Autumn Leaves, Spring Petals, Celebration Stardust)
  if (appState.settings.fxIntensity !== 'off' && st.seasonalParticles) {
    const season = resolveActiveSeason();
    if (season && season !== 'none') {
      const sprite =
        season === 'winter' ? atlas.snowflake
        : season === 'spring' ? atlas.petal
        : season === 'halloween' ? atlas.leaf
        : atlas.goldStar;
      const baseAlpha = (season === 'festive' ? 0.55 : season === 'winter' ? 0.78 : 0.72) * alphaScale;
      const speedMul = season === 'festive' ? 0.55 : season === 'halloween' ? 1.15 : 1.0;

      for (let i = 0; i < st.seasonalParticles.length; i++) {
        const sp = st.seasonalParticles[i];
        sp.y += sp.vy * speedMul;
        sp.x += Math.sin(t * 1.4 + sp.ph) * sp.sway + (season === 'halloween' ? 0.0006 : 0.00025);
        if (sp.y > 1.04) {
          sp.y = -0.05;
          sp.x = Math.random();
        }
        if (sp.x > 1.04) sp.x = -0.04;
        if (sp.x < -0.04) sp.x = 1.04;

        const pulse = season === 'festive' ? (0.45 + 0.55 * Math.sin(t * 3.1 + sp.ph)) : (0.72 + 0.28 * Math.sin(t * 1.8 + sp.ph));
        const sz = sp.sz * (season === 'festive' ? 0.85 : 1.0);
        ctx.globalAlpha = baseAlpha * pulse;
        ctx.drawImage(sprite, sp.x * w - sz * 0.5, sp.y * h - sz * 0.5, sz, sz);
      }
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * Lightweight Atmospheric Sky & Weather Canvas Renderer for card-based views (PARKS & VIP).
 * Only ticks when that view is active via fx-director.js (0% CPU when hidden!).
 */
export function createPageSkyRenderer(canvasId, viewName) {
  const canvas = getEl(canvasId);
  if (!canvas) return null;
  const ctx = canvas.getContext('2d', { alpha: true });
  const atlas = getFxAtlas();
  const skyState = createSkyWeatherState('subtle');
  let w = 0;
  let h = 0;
  let t = 0;
  let lastSyncMs = 0;
  let cur = resolveSkyAndWeather();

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
    if (now - lastSyncMs > 12000) {
      lastSyncMs = now;
      cur = applyGlobalSkyAtmosphere(false);
    }
    ctx.clearRect(0, 0, w, h);
    drawAtmosphericSkyWeather(ctx, w, h, t, cur.phase, cur.weatherKind, atlas, skyState, {
      waterRipples: false,
      alphaScale: 0.72
    });
  }

  resize();
  return { viewName, resize, render, refreshSkyPhase };
}
