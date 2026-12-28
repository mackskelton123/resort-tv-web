/**
 * TERRACE View — Virtual Terrace Ambient Fireworks & YouTube Nighttime Spectaculars
 */
import { appState } from '../state.js';
import { getEl } from '../utils/dom.js';
import { pauseAllBackgroundAudio, syncActiveAudio } from '../audio/audio-manager.js';

function updateTerraceShowButtons(activeVideoId) {
  document.querySelectorAll('.terrace-show-btn').forEach((btn) => {
    const isActive = Boolean(activeVideoId && btn.dataset.yt === activeVideoId);
    btn.classList.toggle('border-[#F5C542]', isActive);
    btn.classList.toggle('bg-[#F5C542]/20', isActive);
    btn.classList.toggle('border-white/15', !isActive);
    btn.classList.toggle('bg-white/5', !isActive);
    const badge = btn.querySelector('.show-badge');
    if (badge) {
      badge.textContent = isActive ? 'LIVE' : '▶';
      badge.className = isActive
        ? 'show-badge shrink-0 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#F5C542] text-[#081633]'
        : 'show-badge shrink-0 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white/10 text-blue-100';
    }
  });
}

export function playTerraceVideo(videoId) {
  if (!videoId) return;
  appState.terraceVideoActive = true;
  // Pause background synth/MP3 so YouTube show audio plays cleanly without overlap
  pauseAllBackgroundAudio();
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
  document.querySelectorAll('.terrace-show-btn').forEach((btn) => {
    btn.addEventListener('click', () => playTerraceVideo(btn.dataset.yt));
  });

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

  getEl('terraceClockToggleBtn')?.addEventListener('click', (e) => {
    const sb = getEl('terraceSplitSidebar');
    if (!sb) return;
    const h = sb.classList.toggle('hidden');
    e.currentTarget.textContent = h ? 'Split Clock: OFF' : 'Split Clock: ON';
  });
}
