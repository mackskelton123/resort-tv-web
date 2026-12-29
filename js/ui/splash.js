/**
 * Monorail Red Mark VI Startup Splash Reveal + Male Voice Announcement
 * Plays "./assets/audio/monorail-welcome.wav" (3-tone WDW chime + male announcer:
 * "Please stand clear of the doors. Por favor, manténganse alejado de las puertas.")
 * Also supports optional "./monorail-welcome.mp3" override at repo root, and replay on demand!
 */
import { appState } from '../state.js?v=20261228v11';
import { getEl } from '../utils/dom.js?v=20261228v11';
import { syncActiveAudio, playMonorailAnnouncement } from '../audio/audio-manager.js?v=20261228v11';

function createSplashMarkup() {
  const div = document.createElement('div');
  div.id = 'monorailSplash';
  div.setAttribute('role', 'presentation');
  div.setAttribute('aria-label', 'Opening Monorail Doors');
  div.innerHTML = `
    <div class="monorail-door monorail-door-left">
      <div class="monorail-window"></div>
      <div class="monorail-stripe"></div>
    </div>
    <div class="monorail-door monorail-door-right">
      <div class="monorail-window"></div>
      <div class="monorail-stripe"></div>
    </div>
    <div class="monorail-center-badge">
      <div class="flex items-center justify-center gap-2 mb-1.5">
        <span class="monorail-status-light"></span>
        <span class="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.25em] text-[#F5C542]">Monorail Resort Line</span>
      </div>
      <div class="text-sm sm:text-lg font-extrabold text-white tracking-wide">
        Please stand clear of the doors.
      </div>
      <div class="text-[11px] sm:text-xs font-medium text-blue-200/85 italic mt-0.5">
        Por favor, manténganse alejado de las puertas.
      </div>
    </div>
  `;
  return div;
}

function wireSplashElement(splash, autoDelayMs = 1150, autoPlayVoice = true) {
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
    }, 240);
    setTimeout(() => {
      splash.remove();
    }, 1580);
  };

  // Attempt voice announcement as doors prepare to open (works seamlessly on Google TV APK / unlocked browsers)
  if (autoPlayVoice && !appState.settings.isMuted) {
    setTimeout(() => {
      if (!voicePlayed) {
        playMonorailAnnouncement().then((ok) => {
          if (ok) voicePlayed = true;
        });
      }
    }, 150);
  }

  // Tap/Click or press OK/Enter to play voice immediately, unlock resort audio & slide doors open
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
  wireSplashElement(splash, 1150, true);
}

export function replayMonorailSplash() {
  getEl('monorailSplash')?.remove();
  const splash = createSplashMarkup();
  document.body.prepend(splash);
  // Triggered by direct user click -> audio is 100% unlocked!
  wireSplashElement(splash, 1450, true);
}
