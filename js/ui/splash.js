/**
 * Monorail Red Mark VI Startup Splash Reveal (Auto-removed from DOM after opening)
 */
import { appState } from '../state.js';
import { getEl } from '../utils/dom.js';
import { syncActiveAudio } from '../audio/audio-manager.js';

export function initMonorailSplash() {
  const splash = getEl('monorailSplash');
  if (!splash) return;

  let opened = false;
  const openMonorailDoors = () => {
    if (opened) return;
    opened = true;
    splash.classList.add('doors-ready');
    setTimeout(() => {
      splash.classList.add('doors-open');
      splash.style.pointerEvents = 'none';
    }, 180);
    setTimeout(() => {
      splash.remove();
    }, 1480);
  };

  // Tap/Click or press OK/Enter to open immediately & unlock audio
  splash.addEventListener('click', () => {
    if (!appState.settings.isMuted) syncActiveAudio();
    openMonorailDoors();
  });

  // Smooth automatic opening once the home screen is painted behind the doors
  setTimeout(openMonorailDoors, 950);
}
