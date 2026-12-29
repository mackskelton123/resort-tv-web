/**
 * Pinned Ride "Low Wait Alert" Toast + Top-of-the-Hour Automatic Fireworks Finale
 */
import { appState, isRidePinned, getRideAlertThreshold } from '../state.js?v=20261228v18';
import { getEl, setText } from '../utils/dom.js?v=20261228v18';
import { triggerFireworksFinale } from '../fx/resort-sky.js?v=20261228v18';

const lastAlertSent = new Map();
let toastHideTimer = null;
let lastFinaleHourKey = '';

export function showResortToast(badgeText, messageText, durationMs = 8500) {
  const toast = getEl('resortToast');
  if (!toast) return;
  setText('resortToastTag', badgeText);
  setText('resortToastMsg', messageText);
  toast.classList.remove('hidden');
  if (toastHideTimer) clearTimeout(toastHideTimer);
  toastHideTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, durationMs);
}

export function checkWaitAlerts(park, rides) {
  if (!park || !Array.isArray(rides)) return;
  const now = Date.now();
  const COOLDOWN_MS = 15 * 60 * 1000;

  for (const ride of rides) {
    if (ride.status !== 'OPERATING' || typeof ride.wait !== 'number') continue;
    if (!isRidePinned(park.id, ride.name)) continue;
    const threshold = getRideAlertThreshold(park.id, ride.name);
    if (!threshold || ride.wait > threshold) continue;

    const key = `${park.id}::${ride.name}`;
    const prev = lastAlertSent.get(key) || 0;
    if (now - prev < COOLDOWN_MS) continue;

    lastAlertSent.set(key, now);
    showResortToast(
      '🔔 LOW WAIT ALERT',
      `${ride.name} (${park.short}) is down to ${ride.wait} min! (Goal ≤ ${threshold}m)`,
      9500
    );
    break;
  }
}

export function checkTopOfHourFinale() {
  const now = new Date();
  if (now.getMinutes() !== 0 || now.getSeconds() > 5) return;
  const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}`;
  if (key === lastFinaleHourKey) return;
  lastFinaleHourKey = key;

  triggerFireworksFinale(15000);
  showResortToast('🎆 TOP-OF-THE-HOUR FINALE', 'Celebrate with a 15-second Disney Resort Fireworks Finale!', 7000);
}
