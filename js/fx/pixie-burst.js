/**
 * Interactive Tap-Anywhere Golden Tinkerbell Pixie Dust Bursts
 * Zero extra rAF loops, zero per-frame gradients — uses pre-rendered atlas sprites inside existing FX loops!
 */
const burstsByView = {
  resort: [],
  riverside: []
};

const MAX_PARTICLES = 90;

export function spawnPixieBurst(viewName, normX, normY) {
  const arr = burstsByView[viewName];
  if (!arr) return;
  const count = 20;
  for (let i = 0; i < count; i++) {
    if (arr.length >= MAX_PARTICLES) arr.shift();
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const spd = 0.0014 + Math.random() * 0.0036;
    arr.push({
      x: normX,
      y: normY,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 0.0012,
      a: 1,
      sz: 9 + Math.random() * 14,
      star: i % 2 === 0
    });
  }
}

export function drawPixieBursts(ctx, w, h, atlas, viewName) {
  const arr = burstsByView[viewName];
  if (!arr || !arr.length) return;
  for (let i = arr.length - 1; i >= 0; i--) {
    const p = arr[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.96;
    p.vy = p.vy * 0.96 + 0.00018;
    p.a -= 0.028;
    if (p.a <= 0) {
      arr.splice(i, 1);
      continue;
    }
    const sp = p.star ? atlas.goldStar : atlas.orbs['#fde047'];
    const sz = p.sz * (0.55 + 0.45 * p.a);
    ctx.globalAlpha = p.a;
    ctx.drawImage(sp, p.x * w - sz * 0.5, p.y * h - sz * 0.5, sz, sz);
  }
  ctx.globalAlpha = 1;
}
