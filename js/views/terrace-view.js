/**
 * TERRACE View â€” Virtual Terrace Ambient Fireworks, Data-Driven Nighttime Spectaculars,
 * Live Orlando Countdown & Cinema Fullscreen Mode
 */
import { TERRACE_SHOWS } from '../config/parks.js?v=20261228v41';
import { appState } from '../state.js?v=20261228v41';
import { getEl, escapeHtml } from '../utils/dom.js?v=20261228v41';
import { pauseAllBackgroundAudio, syncActiveAudio, setMusicMood } from '../audio/audio-manager.js?v=20261228v41';
import { resizeAllCanvases } from '../fx/fx-director.js?v=20261228v41';
import { triggerFireworksFinale } from '../fx/resort-sky.js?v=20261228v41';
import { launchInteractiveFirework, startCustomTerraceShow } from '../fx/fireworks.js?v=20261228v41';
import { buildParkCharactersSVG } from '../scenes/characters.js?v=20261228v41';
import { showResortToast } from '../ui/alerts.js?v=20261228v41';
import { triggerWaterPageant } from '../fx/water-pageant.js?v=20261228v41';
import { playPageantFanfare, playHarpGlissando } from '../audio/sfx-engine.js?v=20261228v41';

function renderTerraceShowList() {
  const list = getEl('terraceShowList');
  if (!list) return;
  list.innerHTML = TERRACE_SHOWS.map(
    (s) => `
      <button type="button" data-yt="${escapeHtml(s.yt)}" data-show="${escapeHtml(s.title)}" class="terrace-show-btn tv-focusable w-full text-left px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 transition-all cursor-pointer flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-[10px] ${s.parkColor} uppercase font-bold tracking-wider">${s.parkLabel}</div>
          <div class="text-sm font-bold text-white truncate">${escapeHtml(s.title)}</div>
          <div class="text-[11px] text-blue-200/70">${escapeHtml(s.subtitle)}</div>
        </div>
        <span class="show-badge shrink-0 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white/10 text-blue-100">â–¶</span>
      </button>
    `
  ).join('');

  list.querySelectorAll('.terrace-show-btn').forEach((btn) => {
    btn.addEventListener('click', () => playTerraceVideo(btn.dataset.yt));
  });
}

function updateTerraceShowButtons(activeVideoId) {
  document.querySelectorAll('.terrace-show-btn').forEach((btn) => {
    const isActive = Boolean(activeVideoId && btn.dataset.yt === activeVideoId);
    btn.classList.toggle('border-[#F5C542]', isActive);
    btn.classList.toggle('bg-[#F5C542]/20', isActive);
    btn.classList.toggle('border-white/15', !isActive);
    btn.classList.toggle('bg-white/5', !isActive);
    const badge = btn.querySelector('.show-badge');
    if (badge) {
      badge.textContent = isActive ? 'LIVE' : 'â–¶';
      badge.className = isActive
        ? 'show-badge shrink-0 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#F5C542] text-[#081633]'
        : 'show-badge shrink-0 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white/10 text-blue-100';
    }
  });
}

export function setTerraceCinemaMode(enabled) {
  appState.terraceCinemaMode = Boolean(enabled);
  const topBar = getEl('terraceTopBar');
  const urlForm = getEl('terraceUrlForm');
  const sidebar = getEl('terraceSplitSidebar');
  const exitBtn = getEl('terraceExitCinemaBtn');
  const view = getEl('view-terrace');

  if (topBar) topBar.classList.toggle('hidden', appState.terraceCinemaMode);
  if (urlForm) urlForm.classList.toggle('hidden', appState.terraceCinemaMode);
  if (sidebar) sidebar.classList.toggle('hidden', appState.terraceCinemaMode);
  if (exitBtn) exitBtn.classList.toggle('hidden', !appState.terraceCinemaMode);
  if (view) {
    view.classList.toggle('p-1', appState.terraceCinemaMode);
    view.classList.toggle('sm:p-2', appState.terraceCinemaMode);
    view.classList.toggle('p-4', !appState.terraceCinemaMode);
    view.classList.toggle('sm:p-6', !appState.terraceCinemaMode);
  }
  requestAnimationFrame(resizeAllCanvases);
}

export function playTerraceVideo(videoId) {
  if (!videoId) return;
  appState.terraceVideoActive = true;
  pauseAllBackgroundAudio(false);
  const iframe = getEl('terraceIframe');
  if (iframe) {
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
    iframe.classList.remove('hidden');
  }
  getEl('terraceAmbientStage')?.classList.add('hidden');
  updateTerraceShowButtons(videoId);
}

export function stopTerraceVideo(resumeAudio = true) {
  appState.terraceVideoActive = false;
  const iframe = getEl('terraceIframe');
  if (iframe) {
    iframe.src = '';
    iframe.classList.add('hidden');
  }
  getEl('terraceAmbientStage')?.classList.remove('hidden');
  updateTerraceShowButtons(null);
  if (resumeAudio) syncActiveAudio();
}

export function initTerraceView() {
  renderTerraceShowList();

  const charStage = getEl('terraceCharactersStage');
  if (charStage) {
    charStage.innerHTML = `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg">
        ${buildParkCharactersSVG('terrace')}
      </svg>
    `;
  }

  getEl('terraceUrlForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (getEl('terraceUrlInput')?.value || '').trim();
    const m = /^[a-zA-Z0-9_-]{11}$/.test(val)
      ? [null, val]
      : val.match(/(?:v=|\/embed\/|youtu\.be\/|\/live\/)([a-zA-Z0-9_-]{11})/);
    if (!m) return;
    playTerraceVideo(m[1]);
  });

  getEl('terraceAmbientBtn')?.addEventListener('click', () => stopTerraceVideo(true));
  getEl('terraceFinaleBtn')?.addEventListener('click', () => {
    if (appState.terraceVideoActive) stopTerraceVideo(true);
    triggerFireworksFinale(15000);
    showResortToast('ðŸŽ† TERRACE FINALE', 'Seven Seas Lagoon 15-second Fireworks Finale!', 5500);
  });

  getEl('terraceWishesBtn')?.addEventListener('click', () => {
    if (appState.terraceVideoActive) stopTerraceVideo(true);
    setMusicMood('castle-dreams', false);
    triggerFireworksFinale(30000);
    showResortToast('ðŸŒŒ WISHES SHOWTIME', 'Synced Castle Dreams Symphony + 30s Lagoon Fireworks Finale!', 6500);
  });

  getEl('terracePageantBtn')?.addEventListener('click', () => {
    if (appState.terraceVideoActive) stopTerraceVideo(true);
    triggerWaterPageant(42000);
    playPageantFanfare();
    showResortToast('ðŸŒŠ ELECTRICAL WATER PAGEANT', 'Watch the illuminated barges glide across Seven Seas Lagoon!', 6000);
  });

  // ðŸŽ† Choreograph Your Own Fireworks Show Designer
  getEl('terraceDesignToggleBtn')?.addEventListener('click', () => {
    getEl('terraceDesignPanel')?.classList.toggle('hidden');
    requestAnimationFrame(resizeAllCanvases);
  });

  getEl('terraceLaunchCustomBtn')?.addEventListener('click', () => {
    if (appState.terraceVideoActive) stopTerraceVideo(true);
    const paletteId = getEl('terraceShowPalette')?.value || 'gold';
    const styleId = getEl('terraceShowStyle')?.value || 'mix';
    const moodId = getEl('terraceShowMood')?.value || 'keep';
    if (moodId !== 'keep') setMusicMood(moodId, false);
    startCustomTerraceShow({ paletteId, styleId, durationMs: 25000 });
    playHarpGlissando();
    getEl('terraceDesignPanel')?.classList.add('hidden');
    requestAnimationFrame(resizeAllCanvases);
    showResortToast('ðŸŽ† CUSTOM FIREWORKS SHOW', 'Your choreographed 25-second lagoon spectacular is launching now!', 6000);
  });

  // Interactive Tap-to-Launch Fireworks anywhere in the Terrace Sky!
  getEl('terraceAmbientStage')?.addEventListener('click', (e) => {
    if (appState.terraceVideoActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    launchInteractiveFirework('terrace', nx, ny);
  });

  getEl('terraceClockToggleBtn')?.addEventListener('click', (e) => {
    const sb = getEl('terraceSplitSidebar');
    if (!sb) return;
    const h = sb.classList.toggle('hidden');
    e.currentTarget.textContent = h ? 'Split Clock: OFF' : 'Split Clock: ON';
    requestAnimationFrame(resizeAllCanvases);
  });

  getEl('terraceCinemaBtn')?.addEventListener('click', () => setTerraceCinemaMode(true));
  getEl('terraceExitCinemaBtn')?.addEventListener('click', () => setTerraceCinemaMode(false));
}
