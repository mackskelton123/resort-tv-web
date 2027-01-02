/**
 * Iconic Walt Disney World Electrical Water Pageant Renderer (100% GPU-Fast Pre-Rendered Orbs!)
 * Glides across Seven Seas Lagoon & Bay Lake on:
 *   - Magic Kingdom (RESORT view)
 *   - Polynesian, Grand Floridian, Contemporary, Wilderness Lodge (Home Resort tab)
 *   - Virtual Terrace
 * Zero per-frame createRadialGradient, zero extra rAF loops â€” draws right inside existing FX renderers!
 */
import { appState } from '../state.js?v=20261228v41';
import { getEffectiveHomeResort } from '../config/resorts.js?v=20261228v41';

const LAGOON_RESORTS = new Set(['poly', 'gf', 'contemp', 'wl', 'fw']);

// Illuminated pixel-light barge patterns (normalized offsets inside each barge screen)
const BARGES = [
  // 1. King Triton's Emerald Sea Serpent (head + undulating glowing green coils)
  {
    col: '#34d399',
    accent: '#fde047',
    pts: [
      [-14, -10, 1], [-12, -13, 1], [-10, -8, 0], [-7, -5, 0], [-4, -9, 0], [-1, -12, 0],
      [2, -9, 0], [5, -5, 0], [8, -9, 0], [11, -12, 0], [14, -8, 0], [16, -4, 0],
      [-10, -3, 0], [-4, -3, 0], [2, -3, 0], [8, -3, 0], [14, -3, 0]
    ]
  },
  // 2. Spouting Blue Whale (sky-blue body + sparkling white/cyan water spout)
  {
    col: '#38bdf8',
    accent: '#ffffff',
    pts: [
      [-13, -4, 0], [-10, -8, 0], [-6, -10, 0], [-2, -10, 0], [2, -9, 0], [6, -7, 0],
      [10, -5, 0], [13, -8, 0], [14, -3, 0], [-10, -3, 0], [-5, -3, 0], [0, -3, 0], [5, -3, 0],
      [-4, -14, 1], [-7, -17, 1], [-1, -17, 1]
    ]
  },
  // 3. Golden Sea Turtle
  {
    col: '#fde047',
    accent: '#34d399',
    pts: [
      [-12, -6, 1], [-8, -9, 0], [-4, -12, 0], [0, -13, 0], [4, -12, 0], [8, -9, 0], [12, -6, 1],
      [-6, -6, 1], [0, -7, 1], [6, -6, 1], [-9, -3, 0], [-3, -3, 0], [3, -3, 0], [9, -3, 0]
    ]
  },
  // 4. Magenta Octopus
  {
    col: '#f472b6',
    accent: '#a78bfa',
    pts: [
      [-4, -13, 0], [0, -15, 0], [4, -13, 0], [-6, -9, 0], [0, -10, 1], [6, -9, 0],
      [-12, -4, 1], [-8, -6, 0], [-3, -5, 1], [3, -5, 1], [8, -6, 0], [12, -4, 1],
      [-10, -2, 0], [-4, -2, 0], [4, -2, 0], [10, -2, 0]
    ]
  },
  // 5. Leaping Aqua Dolphin
  {
    col: '#38bdf8',
    accent: '#fde047',
    pts: [
      [-12, -4, 0], [-9, -9, 0], [-5, -13, 0], [0, -14, 0], [5, -12, 0], [9, -8, 0], [13, -5, 0],
      [-6, -6, 1], [0, -8, 1], [6, -6, 1], [-10, -2, 1], [10, -2, 1]
    ]
  },
  // 6. Patriotic Stars & Stripes Finale Barge
  {
    col: '#ef4444',
    accent: '#ffffff',
    extra: '#38bdf8',
    pts: [
      [-12, -13, 2], [-8, -13, 1], [-4, -13, 2], [-12, -9, 1], [-8, -9, 2], [-4, -9, 1],
      [0, -13, 0], [5, -13, 0], [10, -13, 0], [0, -10, 1], [5, -10, 1], [10, -10, 1],
      [0, -7, 0], [5, -7, 0], [10, -7, 0], [-10, -4, 1], [-4, -4, 0], [2, -4, 1], [8, -4, 0]
    ]
  }
];

const pageantState = {
  activeUntilMs: 0,
  startMs: 0,
  durationMs: 42000,
  lastAutoDateKey: ''
};

export function isPageantActive() {
  return Date.now() < pageantState.activeUntilMs;
}

export function triggerWaterPageant(durationMs = 42000) {
  const now = Date.now();
  pageantState.startMs = now;
  pageantState.durationMs = durationMs;
  pageantState.activeUntilMs = now + durationMs;
}

/** Auto-triggers the Electrical Water Pageant nightly at 9:00 PM Orlando ET! */
export function checkNightlyWaterPageant(now = new Date()) {
  if (isPageantActive()) return false;
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(now);
    const get = (t) => parts.find((p) => p.type === t)?.value || '';
    const h = parseInt(get('hour'), 10);
    const m = parseInt(get('minute'), 10);
    const key = `${get('year')}-${get('month')}-${get('day')}`;
    if (h === 21 && m === 0 && pageantState.lastAutoDateKey !== key) {
      pageantState.lastAutoDateKey = key;
      triggerWaterPageant(50000);
      return true;
    }
  } catch {}
  return false;
}

export function isPageantEligibleView(viewName) {
  if (viewName === 'terrace') return true;
  if (viewName === 'resort') return appState.resortParkIdx === 0; // Magic Kingdom
  if (viewName === 'riverside') {
    const r = getEffectiveHomeResort(appState.settings.homeResort);
    return LAGOON_RESORTS.has(r.id);
  }
  return false;
}

/**
 * Draws the glowing floating Electrical Water Pageant barges & shimmering water reflections!
 */
export function drawElectricalWaterPageant(ctx, w, h, t, atlas, viewName) {
  if (!isPageantActive()) return;
  if (!isPageantEligibleView(viewName)) return;

  const now = Date.now();
  const progress = Math.max(0, Math.min(1, (now - pageantState.startMs) / pageantState.durationMs));
  const fade = Math.min(1, progress / 0.08, (1 - progress) / 0.10);
  if (fade <= 0.01) return;

  // Waterline height calibrated per scene
  const waterY =
    viewName === 'terrace' ? h * 0.78
    : viewName === 'resort' ? h * 0.87
    : h * 0.83;

  const bargeSpacing = Math.max(58, w * 0.068);
  const trainLen = bargeSpacing * BARGES.length;
  // Glides gracefully right-to-left across Seven Seas Lagoon
  const headX = (w + 60) - progress * (w + trainLen + 140);
  const scale = Math.max(1.35, w / 680);

  for (let bi = 0; bi < BARGES.length; bi++) {
    const b = BARGES[bi];
    const bx = headX + bi * bargeSpacing;
    if (bx < -80 || bx > w + 80) continue;

    const bob = Math.sin(t * 2.2 + bi * 1.1) * 1.8;
    const by = waterY + bob;

    // Subtle dark silhouette barge hull on the waterline
    ctx.globalAlpha = 0.52 * fade;
    ctx.fillStyle = '#040a1a';
    ctx.fillRect(bx - 16 * scale, by - 2, 32 * scale, 4.5);

    // Sparkling illuminated pixel-bulbs + shimmering lagoon reflections underneath!
    for (let pi = 0; pi < b.pts.length; pi++) {
      const [dx, dy, kind] = b.pts[pi];
      const hex = kind === 1 ? b.accent : kind === 2 ? (b.extra || b.col) : b.col;
      const orb = atlas.orbs[hex] || atlas.orbs['#fde047'];
      const px = bx + dx * scale;
      const py = by + dy * scale;
      const twinkle = 0.74 + 0.26 * Math.sin(t * 6.5 + bi * 2.1 + pi * 0.9);
      const sz = (kind === 1 ? 7.5 : 6.8) * (scale * 0.65);

      ctx.globalAlpha = twinkle * 0.95 * fade;
      ctx.drawImage(orb, px - sz * 0.5, py - sz * 0.5, sz, sz);

      // Soft vertical shimmering reflection on the water below!
      const ry = waterY + Math.abs(dy) * scale * 0.48 + 3;
      if (ry < h - 4) {
        ctx.globalAlpha = twinkle * 0.26 * fade;
        ctx.drawImage(orb, px - sz * 0.85, ry - 1.5, sz * 1.7, 3.6);
      }
    }
  }
  ctx.globalAlpha = 1;
}
