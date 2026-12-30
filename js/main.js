/**
 * Disney Resort TV Channel — Main Entry & Independent Startup Orchestrator
 */
import { appState } from './state.js?v=20261228v31';
import { getEl } from './utils/dom.js?v=20261228v31';
import { initMonorailSplash } from './ui/splash.js?v=20261228v31';
import { updateClocks } from './ui/clocks.js?v=20261228v31';
import { initSettingsModal, applySettingsUI } from './ui/settings-modal.js?v=20261228v31';
import { initWeatherModal } from './ui/weather-modal.js?v=20261228v31';
import { initShareModal } from './ui/share-modal.js?v=20261228v31';
import { showResortToast, initShowtimeAlert } from './ui/alerts.js?v=20261228v31';
import { initWakeupCall } from './ui/wakeup-call.js?v=20261228v31';
import { initTransitMap } from './ui/transit-map.js?v=20261228v31';
import { initTvRemoteNavigation, setTvFocus } from './ui/tv-nav.js?v=20261228v31';
import { initChannelMode } from './ui/channel-mode.js?v=20261228v31';
import { initAudioControls, initRiversideAudioSources, syncActiveAudio } from './audio/audio-manager.js?v=20261228v31';
import { startAmbientSoundEasterEggs, playHarpGlissando } from './audio/sfx-engine.js?v=20261228v31';
import { fetchAllWeather, updateWeatherDisplays } from './services/weather.js?v=20261228v31';
import { registerFxRenderer, resizeAllCanvases, refreshResortSky, startFxDirector } from './fx/fx-director.js?v=20261228v31';
import { createResortFxRenderer, triggerHiddenMickeySky } from './fx/resort-sky.js?v=20261228v31';
import { createRiversideFxRenderer } from './fx/fireflies.js?v=20261228v31';
import { createFireworksRenderer } from './fx/fireworks.js?v=20261228v31';
import { createPageSkyRenderer } from './fx/sky-engine.js?v=20261228v31';
import { initResortView, mountAllParkScenes, showResortPark, renderResortTicker } from './views/resort-view.js?v=20261228v31';
import { initRiversideView } from './views/riverside-view.js?v=20261228v31';
import { initTerraceView, stopTerraceVideo, setTerraceCinemaMode, playTerraceVideo } from './views/terrace-view.js?v=20261228v31';
import { initParksView, renderParksTabBar, loadParksDashboard } from './views/parks-view.js?v=20261228v31';
import { initVacationView } from './views/vacation-view.js?v=20261228v31';
import { initVipView, renderVipMultiview } from './views/vip-view.js?v=20261228v31';

export function switchView(viewName) {
  if (appState.currentView === 'terrace' && viewName !== 'terrace') {
    if (appState.terraceVideoActive) stopTerraceVideo(false);
    if (appState.terraceCinemaMode) setTerraceCinemaMode(false);
  }
  appState.currentView = viewName;

  document.querySelectorAll('.view-panel').forEach((el) => el.classList.add('hidden'));
  getEl(`view-${viewName}`)?.classList.remove('hidden');
  requestAnimationFrame(resizeAllCanvases);

  document.querySelectorAll('#bottomNavBar .nav-pill').forEach((btn) => {
    const t = btn.dataset.view;
    btn.classList.remove('nav-pill-active', 'nav-pill-riverside-active', 'nav-pill-vip-active');
    if (t === viewName) {
      if (t === 'riverside') btn.classList.add('nav-pill-riverside-active');
      else if (t === 'vip') btn.classList.add('nav-pill-vip-active');
      else btn.classList.add('nav-pill-active');
    }
  });

  updateWeatherDisplays();
  syncActiveAudio();
  refreshResortSky(false);

  if (viewName === 'resort') {
    renderResortTicker(false);
  } else if (viewName === 'parks') {
    renderParksTabBar();
    loadParksDashboard(false);
  } else if (viewName === 'vip') {
    renderVipMultiview();
  }
}

function initNavigationButtons() {
  document.querySelectorAll('#bottomNavBar .nav-pill').forEach((b) => {
    b.addEventListener('click', () => switchView(b.dataset.view));
  });
  getEl('navHomeBtn')?.addEventListener('click', () => switchView('resort'));
}

function bootstrap() {
  // Apply saved theme immediately before splash opens
  document.documentElement.dataset.theme = appState.settings.theme || 'wdw-navy';

  // 0. Monorail Doors Startup Reveal (auto-removes from DOM after opening for 0 TV overhead)
  try {
    initMonorailSplash();
  } catch (e) { console.warn('Monorail splash error:', e); }

  // 1. Live Clocks, Milestones & Terrace Show Countdown (Immediate + 1000ms interval)
  try {
    updateClocks();
    setInterval(updateClocks, 1000);
  } catch (e) { console.warn('Clock init error:', e); }

  // 2. Wire Controls, Views, Channel Mode & Modals
  try {
    initAudioControls();
    initNavigationButtons();
    initSettingsModal();
    initWeatherModal();
    initShareModal();
    initResortView();
    initRiversideView();
    initTerraceView();
    initParksView();
    initVacationView();
    initVipView(switchView);
    initChannelMode(switchView);
    initWakeupCall(switchView);
    initShowtimeAlert(switchView, playTerraceVideo);
    initTransitMap(switchView);

    // Fun Easter Egg: Click Welcome Family Name to summon a Hidden Mickey Constellation in the sky!
    getEl('headerFamilyName')?.addEventListener('click', () => {
      if (appState.currentView !== 'resort') switchView('resort');
      playHarpGlissando();
      triggerHiddenMickeySky(9000);
      showResortToast('✨ HIDDEN MICKEY!', 'Look up at the stars — a shimmering Hidden Mickey appeared!', 5500);
    });
    startAmbientSoundEasterEggs();
  } catch (e) { console.warn('View bindings init error:', e); }

  // 3. Centralized Crash-Proof Canvas FX Director (single ~30fps rAF loop, renders ONLY active view)
  try {
    registerFxRenderer(createResortFxRenderer());
    registerFxRenderer(createRiversideFxRenderer());
    registerFxRenderer(createFireworksRenderer('terraceCanvas', 'terrace', true));
    registerFxRenderer(createFireworksRenderer('vacationFireworksCanvas', 'vacation', false));
    registerFxRenderer(createPageSkyRenderer('parksSkyCanvas', 'parks'));
    registerFxRenderer(createPageSkyRenderer('vipSkyCanvas', 'vip'));
    startFxDirector();
  } catch (e) { console.warn('FX director init error:', e); }

  // 4. Mount Scenic Park Backdrops & Initial View
  try {
    mountAllParkScenes();
    applySettingsUI();
    switchView('resort');
    showResortPark(0, false);
  } catch (e) { console.warn('Park switcher init error:', e); }

  // 5. Google TV 3-Zone D-Pad Navigation
  try {
    initTvRemoteNavigation(switchView);
    setTvFocus(2, 2);
  } catch (e) { console.warn('TV Nav init error:', e); }

  // 6. Live Open-Meteo Weather (with immediate realistic fallback)
  try {
    window.addEventListener('resort:weather-updated', () => refreshResortSky(false));
    updateWeatherDisplays();
    fetchAllWeather();
    setInterval(fetchAllWeather, 900000);
  } catch (e) { console.warn('Weather init error:', e); }

  // 7. Port Orleans MP3 Priority Check (./port-orleans.mp3 -> IndexedDB -> Bayou Synth)
  initRiversideAudioSources().catch((e) => console.warn('Riverside audio init error:', e));
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
