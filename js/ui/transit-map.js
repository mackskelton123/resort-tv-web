/**
 * Interactive Animated Walt Disney World Transit & Resort Map Modal
 * Features stylized twilight waterways (Seven Seas Lagoon, Bay Lake, World Showcase,
 * Barefoot Bay, Crescent Lake, Sassagoula River), animated Monorail/Skyliner/Boat dots,
 * and clickable park & resort pins that jump straight to any live park or Home Resort!
 */
import { appState, saveSettings } from '../state.js?v=20261228v43';
import { getEffectiveHomeResort } from '../config/resorts.js?v=20261228v43';
import { getEl, setText } from '../utils/dom.js?v=20261228v43';
import { showResortPark } from '../views/resort-view.js?v=20261228v43';
import { renderHomeResortView } from '../views/riverside-view.js?v=20261228v43';
import { syncActiveAudio, playWelcomeHomeGreeting } from '../audio/audio-manager.js?v=20261228v43';
import { showResortToast } from './alerts.js?v=20261228v43';
import { playPinChime } from '../audio/sfx-engine.js?v=20261228v43';

let switchViewFn = null;

export function openTransitMap() {
  const m = getEl('transitMapModal');
  if (!m) return;
  appState.isModalOpen = true;
  m.classList.remove('hidden');
  m.classList.add('flex');
  setTimeout(() => getEl('closeTransitMapX')?.focus(), 40);
}

export function closeTransitMap() {
  const m = getEl('transitMapModal');
  if (!m) return;
  appState.isModalOpen = false;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

export function initTransitMap(switchViewCallback) {
  switchViewFn = switchViewCallback;

  getEl('resortMapBtn')?.addEventListener('click', openTransitMap);
  getEl('vipOpenMapBtn')?.addEventListener('click', openTransitMap);
  getEl('closeTransitMapX')?.addEventListener('click', closeTransitMap);
  getEl('transitMapModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'transitMapModal') closeTransitMap();
  });

  // Park pins on the map jump straight to that park on RESORT
  document.querySelectorAll('[data-map-park]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mapPark);
      playPinChime();
      closeTransitMap();
      if (switchViewFn) switchViewFn('resort');
      showResortPark(idx, true);
    });
  });

  // Resort pins on the map switch your Home Resort & open its live vista + Lyria soundtrack!
  document.querySelectorAll('[data-map-resort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.mapResort;
      if (!id) return;
      playPinChime();
      saveSettings({ homeResort: id });
      const resort = getEffectiveHomeResort(id);
      setText('headerWelcomeLabel', resort.greeting);
      renderHomeResortView(false);
      closeTransitMap();
      if (switchViewFn) switchViewFn('riverside');
      syncActiveAudio();
      playWelcomeHomeGreeting(resort.id, true);
      showResortToast(
        resort.isCruiseShip ? '⚓ NOW SAILING ABOARD' : '🗺️ ARRIVED AT RESORT',
        resort.isCruiseShip ? `Welcome aboard the ${resort.name}!` : `Welcome home to ${resort.name}!`,
        4500
      );
    });
  });
}
