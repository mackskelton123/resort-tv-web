/**
 * Pre-Rendered Offscreen Sprite Atlas (ZERO Per-Frame Gradient Allocations)
 * Eliminates canvas pixelation, blocky triangles & flat rectangles while staying 100% GPU-fast on Google TV.
 */
const FIREWORK_COLORS = ['#fde047', '#38bdf8', '#f472b6', '#a78bfa', '#34d399', '#ffffff', '#F5C542', '#ef4444', '#f97316'];

let atlas = null;

function makeOrbSprite(size, coreColor, midColor, outerRgba) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const half = size / 2;
  const g = ctx.createRadialGradient(half, half, 0, half, half, half);
  g.addColorStop(0, coreColor);
  g.addColorStop(0.28, midColor);
  g.addColorStop(0.62, outerRgba);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

function makeStarSparkleSprite(size, coreColor, rayColor, glowRgba) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const half = size / 2;

  const g = ctx.createRadialGradient(half, half, 0, half, half, half * 0.72);
  g.addColorStop(0, coreColor);
  g.addColorStop(0.32, glowRgba);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = rayColor;
  const drawRay = (rx, ry) => {
    ctx.beginPath();
    ctx.moveTo(half, half - ry);
    ctx.quadraticCurveTo(half + rx * 0.22, half - ry * 0.22, half + rx, half);
    ctx.quadraticCurveTo(half + rx * 0.22, half + ry * 0.22, half, half + ry);
    ctx.quadraticCurveTo(half - rx * 0.22, half + ry * 0.22, half - rx, half);
    ctx.quadraticCurveTo(half - rx * 0.22, half - ry * 0.22, half, half - ry);
    ctx.closePath();
    ctx.fill();
  };
  drawRay(half * 0.92, half * 0.92);
  ctx.fillStyle = coreColor;
  drawRay(half * 0.56, half * 0.56);
  return c;
}

function makeSunGlowSprite(size, coreRgba, midRgba, outerRgba) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const half = size / 2;
  const g = ctx.createRadialGradient(half, half, 0, half, half, half);
  g.addColorStop(0, coreRgba);
  g.addColorStop(0.14, coreRgba);
  g.addColorStop(0.34, midRgba);
  g.addColorStop(0.66, outerRgba);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

function makeFeatheredSunRaySprite(r, g, b) {
  // Gossamer feathered light beam: soft horizontal Gaussian + smooth vertical fade to 0
  const w = 140;
  const h = 300;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Horizontal soft bell glow
  const hg = ctx.createLinearGradient(0, 0, w, 0);
  hg.addColorStop(0, `rgba(${r},${g},${b},0)`);
  hg.addColorStop(0.28, `rgba(${r},${g},${b},0.16)`);
  hg.addColorStop(0.5, `rgba(${r},${g},${b},0.42)`);
  hg.addColorStop(0.72, `rgba(${r},${g},${b},0.16)`);
  hg.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = hg;
  ctx.fillRect(0, 0, w, h);

  // Taper & feather vertically to 0 at both top tip and bottom tail
  ctx.globalCompositeOperation = 'destination-in';
  const vg = ctx.createLinearGradient(0, 0, 0, h);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(0.14, 'rgba(0,0,0,0.95)');
  vg.addColorStop(0.55, 'rgba(0,0,0,0.45)');
  vg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';
  return c;
}

function makeCrescentMoonSprite(size = 140) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const half = size / 2;

  // Soft silver-blue moonlight halo
  const halo = ctx.createRadialGradient(half, half, 6, half, half, half);
  halo.addColorStop(0, 'rgba(224,242,254,0.34)');
  halo.addColorStop(0.38, 'rgba(186,230,253,0.14)');
  halo.addColorStop(1, 'rgba(186,230,253,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // Crisp crescent carved on a temp canvas so halo stays smooth behind it
  const mc = document.createElement('canvas');
  mc.width = size;
  mc.height = size;
  const mctx = mc.getContext('2d');
  const rad = size * 0.16;
  const mg = mctx.createRadialGradient(half - 4, half - 4, 2, half, half, rad);
  mg.addColorStop(0, '#fffdf2');
  mg.addColorStop(0.75, '#fef3c7');
  mg.addColorStop(1, '#bae6fd');
  mctx.fillStyle = mg;
  mctx.beginPath();
  mctx.arc(half, half, rad, 0, Math.PI * 2);
  mctx.fill();

  mctx.globalCompositeOperation = 'destination-out';
  mctx.beginPath();
  mctx.arc(half + rad * 0.46, half - rad * 0.22, rad * 0.88, 0, Math.PI * 2);
  mctx.fill();

  ctx.drawImage(mc, 0, 0);
  return c;
}

function makeCloudSprite(topRgb, botRgb) {
  // Volumetric two-tone painterly cumulus cloud (sunlit crown + softly shaded base)
  const w = 340;
  const h = 120;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  const drawPuff = (x, y, rx, ry, rgb, a) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const grad = ctx.createRadialGradient(0, -rx * 0.15, rx * 0.08, 0, 0, rx);
    grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`);
    grad.addColorStop(0.52, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a * 0.48})`);
    grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Soft shadowed base puffs
  drawPuff(105, 76, 86, 26, botRgb, 0.34);
  drawPuff(180, 78, 96, 28, botRgb, 0.38);
  drawPuff(248, 76, 72, 24, botRgb, 0.30);

  // Billowing sunlit upper crown puffs
  drawPuff(88, 62, 60, 30, topRgb, 0.38);
  drawPuff(145, 46, 76, 38, topRgb, 0.48);
  drawPuff(208, 52, 70, 34, topRgb, 0.44);
  drawPuff(258, 66, 52, 24, topRgb, 0.32);
  return c;
}

function makeMistBandSprite() {
  const w = 360;
  const h = 96;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(1, h / w);
  const g = ctx.createRadialGradient(0, 0, 10, 0, 0, w / 2);
  g.addColorStop(0, 'rgba(203, 213, 225, 0.34)');
  g.addColorStop(0.55, 'rgba(203, 213, 225, 0.14)');
  g.addColorStop(1, 'rgba(203, 213, 225, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, w / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return c;
}

function makeSnowflakeSprite(size = 28) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const h = size / 2;
  const g = ctx.createRadialGradient(h, h, 0, h, h, h);
  g.addColorStop(0, 'rgba(255,255,255,0.96)');
  g.addColorStop(0.42, 'rgba(224,242,254,0.62)');
  g.addColorStop(1, 'rgba(224,242,254,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

function makePetalSprite(size = 24) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const h = size / 2;
  ctx.save();
  ctx.translate(h, h);
  ctx.rotate(-0.45);
  const g = ctx.createRadialGradient(-2, -2, 1, 0, 0, h * 0.8);
  g.addColorStop(0, 'rgba(255,241,242,0.95)');
  g.addColorStop(0.55, 'rgba(249,168,212,0.85)');
  g.addColorStop(1, 'rgba(244,114,182,0.1)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, h * 0.65, h * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return c;
}

function makeLeafSprite(size = 26) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const h = size / 2;
  ctx.save();
  ctx.translate(h, h);
  ctx.rotate(0.4);
  const g = ctx.createLinearGradient(-h * 0.7, -h * 0.4, h * 0.7, h * 0.4);
  g.addColorStop(0, 'rgba(251,191,36,0.92)');
  g.addColorStop(0.55, 'rgba(234,88,12,0.88)');
  g.addColorStop(1, 'rgba(154,52,18,0.80)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-h * 0.72, 0);
  ctx.quadraticCurveTo(0, -h * 0.56, h * 0.72, 0);
  ctx.quadraticCurveTo(0, h * 0.56, -h * 0.72, 0);
  ctx.fill();
  ctx.restore();
  return c;
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

export function getFxAtlas() {
  if (atlas) return atlas;
  const orbs = {};
  FIREWORK_COLORS.forEach((hex) => {
    orbs[hex] = makeOrbSprite(36, '#ffffff', hex, hexToRgba(hex, 0.35));
  });
  atlas = {
    orbs,
    goldStar: makeStarSparkleSprite(48, '#ffffff', '#fff7cc', 'rgba(255, 220, 100, 0.55)'),
    whiteStar: makeStarSparkleSprite(40, '#ffffff', '#e0f2fe', 'rgba(186, 230, 253, 0.45)'),
    tinkHalo: makeOrbSprite(72, '#ffffff', '#fef08a', 'rgba(245, 197, 66, 0.38)'),
    firefly: makeOrbSprite(40, '#fffbeb', '#fde047', 'rgba(245, 158, 11, 0.36)'),
    sunDay: makeSunGlowSprite(256, 'rgba(255,253,240,0.95)', 'rgba(254,240,178,0.42)', 'rgba(186,230,253,0.14)'),
    sunWarm: makeSunGlowSprite(256, 'rgba(255,244,214,0.94)', 'rgba(251,180,104,0.44)', 'rgba(244,114,126,0.14)'),
    sunRayDay: makeFeatheredSunRaySprite(255, 250, 220),
    sunRayWarm: makeFeatheredSunRaySprite(255, 214, 148),
    moonGlow: makeCrescentMoonSprite(140),
    cloudLight: makeCloudSprite([248, 252, 255], [164, 198, 238]),
    cloudWarm: makeCloudSprite([255, 228, 196], [198, 128, 138]),
    cloudStorm: makeCloudSprite([118, 134, 168], [38, 48, 76]),
    lightningGlow: makeOrbSprite(260, 'rgba(239,246,255,0.88)', 'rgba(147,197,253,0.38)', 'rgba(96,165,250,0.08)'),
    mistBand: makeMistBandSprite(),
    snowflake: makeSnowflakeSprite(28),
    petal: makePetalSprite(24),
    leaf: makeLeafSprite(26)
  };
  return atlas;
}

export function computeSharpCanvasSize(cw, ch) {
  const maxW = 1280;
  const maxH = 720;
  const scale = Math.min(1, maxW / Math.max(1, cw), maxH / Math.max(1, ch));
  return {
    w: Math.max(480, Math.round(cw * scale)),
    h: Math.max(270, Math.round(ch * scale))
  };
}
