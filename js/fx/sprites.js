/**
 * Pre-Rendered Offscreen Sprite Atlas (ZERO Per-Frame Gradient Allocations)
 * Eliminates canvas pixelation & blocky fillRect squares while staying 100% GPU-fast on Google TV.
 */
const FIREWORK_COLORS = ['#fde047', '#38bdf8', '#f472b6', '#a78bfa', '#34d399', '#ffffff', '#F5C542'];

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

  // Soft outer glow
  const g = ctx.createRadialGradient(half, half, 0, half, half, half * 0.72);
  g.addColorStop(0, coreColor);
  g.addColorStop(0.32, glowRgba);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Crisp 4-point tapered fairy-star diamond rays (anti-aliased, baked ONCE)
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
    firefly: makeOrbSprite(40, '#fffbeb', '#fde047', 'rgba(245, 158, 11, 0.36)')
  };
  return atlas;
}

export function computeSharpCanvasSize(cw, ch) {
  // Razor-sharp native resolution capped cleanly at 1280x720 for 4K TV memory safety
  const maxW = 1280;
  const maxH = 720;
  const scale = Math.min(1, maxW / Math.max(1, cw), maxH / Math.max(1, ch));
  return {
    w: Math.max(480, Math.round(cw * scale)),
    h: Math.max(270, Math.round(ch * scale))
  };
}
