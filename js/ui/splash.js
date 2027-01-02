/**
 * Realistic Mark VI Monorail Startup Splash Reveal + Neural Male Voice Announcement
 * Plays "./assets/audio/monorail-welcome.wav" (3-tone WDW chime + male announcer:
 * "Please stand clear of the doors. Por favor, mantÃ©nganse alejado de las puertas.")
 * Also supports optional "./monorail-welcome.mp3" override at repo root, and replay on demand!
 */
import { appState } from '../state.js?v=20261228v41';
import { getEl } from '../utils/dom.js?v=20261228v41';
import { syncActiveAudio, playMonorailAnnouncement } from '../audio/audio-manager.js?v=20261228v41';

function createSplashMarkup() {
  const div = document.createElement('div');
  div.id = 'monorailSplash';
  div.setAttribute('role', 'presentation');
  div.setAttribute('aria-label', 'Opening Monorail Doors');
  div.innerHTML = `
    <div class="monorail-overhead">
      <div class="monorail-route-strip">
        <span class="monorail-station active"><span class="monorail-station-dot"></span>Magic Kingdom</span>
        <span class="monorail-route-line"></span>
        <span class="monorail-station monorail-station-hide-sm"><span class="monorail-station-dot"></span>Contemporary</span>
        <span class="monorail-route-line monorail-route-line-hide-sm"></span>
        <span class="monorail-station"><span class="monorail-station-dot"></span>TTC</span>
        <span class="monorail-route-line monorail-route-line-hide-sm"></span>
        <span class="monorail-station monorail-station-hide-sm"><span class="monorail-station-dot"></span>Polynesian</span>
        <span class="monorail-route-line"></span>
        <span class="monorail-station"><span class="monorail-station-dot"></span>Grand Floridian</span>
      </div>
    </div>

    <div class="monorail-door monorail-door-left">
      <div class="monorail-window">
        <div class="monorail-window-glass">
          <div class="monorail-window-decal">Do Not Lean On Door</div>
        </div>
      </div>
      <div class="monorail-handle"></div>
      <div class="monorail-stripe">
        <span class="monorail-stripe-delta hidden sm:inline">Mark VI</span>
      </div>
      <div class="monorail-kickplate"></div>
      <div class="monorail-gasket"></div>
    </div>

    <div class="monorail-door monorail-door-right">
      <div class="monorail-window">
        <div class="monorail-window-glass">
          <div class="monorail-window-decal">No Se Apoye En La Puerta</div>
        </div>
      </div>
      <div class="monorail-handle"></div>
      <div class="monorail-stripe">
        <span class="monorail-stripe-delta hidden sm:inline">Express</span>
      </div>
      <div class="monorail-kickplate"></div>
      <div class="monorail-gasket"></div>
    </div>

    <div class="monorail-floor-sill">
      <div class="monorail-caution-strip">
        <span class="monorail-caution-label">Watch Your Step â€¢ Cuidado Al Bajar</span>
      </div>
    </div>

    <div class="monorail-center-badge">
      <span class="monorail-rivet tl"></span>
      <span class="monorail-rivet tr"></span>
      <span class="monorail-rivet bl"></span>
      <span class="monorail-rivet br"></span>
      <div class="flex items-center justify-center gap-2 mb-1.5">
        <span class="monorail-status-light"></span>
        <span class="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.24em] text-[#F5C542]">Monorail Resort Line â€¢ Mark VI</span>
      </div>
      <div class="text-sm sm:text-lg font-extrabold text-white tracking-wide">
        Please stand clear of the doors.
      </div>
      <div class="text-[11px] sm:text-xs font-medium text-blue-200/85 italic mt-0.5">
        Por favor, mantÃ©nganse alejado de las puertas.
      </div>
    </div>
  `;
  return div;
}

function wireSplashElement(splash, autoDelayMs = 1500, autoPlayVoice = true) {
  let opened = false;
  let voicePlayed = false;

  const triggerVoice = () => {
    if (voicePlayed || appState.settings.isMuted) return;
    voicePlayed = true;
    playMonorailAnnouncement();
  };

  const openMonorailDoors = () => {
    if (opened) return;
    opened = true;
    triggerVoice();
    splash.classList.add('doors-ready');
    setTimeout(() => {
      splash.classList.add('doors-open');
      splash.style.pointerEvents = 'none';
    }, 260);
    setTimeout(() => {
      splash.remove();
    }, 1720);
  };

  if (autoPlayVoice && !appState.settings.isMuted) {
    setTimeout(() => {
      if (!voicePlayed) {
        playMonorailAnnouncement().then((ok) => {
          if (ok) voicePlayed = true;
        });
      }
    }, 150);
  }

  splash.addEventListener('click', () => {
    if (!appState.settings.isMuted) {
      if (!voicePlayed) {
        voicePlayed = true;
        playMonorailAnnouncement();
      }
      syncActiveAudio();
    }
    openMonorailDoors();
  });

  setTimeout(openMonorailDoors, autoDelayMs);
}

export function initMonorailSplash() {
  const splash = getEl('monorailSplash');
  if (!splash) return;
  wireSplashElement(splash, 1500, true);
}

export function replayMonorailSplash() {
  getEl('monorailSplash')?.remove();
  const splash = createSplashMarkup();
  document.body.prepend(splash);
  wireSplashElement(splash, 1750, true);
}
