/**
 * Share & Install App Modal (PWA Install Prompt, Native Share Sheet, Copy Link & Scannable TV QR Code)
 */
import { appState } from '../state.js?v=20261228v41';
import { getEl, setText } from '../utils/dom.js?v=20261228v41';
import { showResortToast } from './alerts.js?v=20261228v41';

const SHARE_URL = 'https://mackskelton123.github.io/resort-tv-web/';
let deferredInstallPrompt = null;

function isStandaloneMode() {
  return (
    window.matchMedia?.('(display-mode: standalone)')?.matches ||
    window.navigator.standalone === true
  );
}

function updateInstallButtonUI() {
  const btn = getEl('shareInstallBtn');
  const note = getEl('shareInstallStatus');
  if (!btn) return;
  if (isStandaloneMode()) {
    btn.classList.add('hidden');
    if (note) note.textContent = 'âœ“ Already installed in full-screen App Mode on this device!';
  } else if (deferredInstallPrompt) {
    btn.classList.remove('hidden');
    if (note) note.textContent = 'Ready for 1-tap full-screen install on this device!';
  } else {
    btn.classList.add('hidden');
    if (note) note.textContent = 'Follow the 2-step guide below to add Resort TV to your Home Screen.';
  }
}

export function openShareModal() {
  appState.isModalOpen = true;
  updateInstallButtonUI();
  const m = getEl('shareModal');
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
  }
}

export function closeShareModal() {
  const m = getEl('shareModal');
  if (!m || m.classList.contains('hidden')) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
  appState.isModalOpen = false;
}

export function initShareModal() {
  // Register PWA Service Worker cleanly (never blocks startup)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallButtonUI();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    updateInstallButtonUI();
    showResortToast('âœ¨ APP INSTALLED!', 'Resort TV is now on your Home Screen!', 5500);
  });

  getEl('headerShareBtn')?.addEventListener('click', openShareModal);
  getEl('shareFromSettingsBtn')?.addEventListener('click', () => {
    const sm = getEl('settingsModal');
    if (sm) {
      sm.classList.add('hidden');
      sm.classList.remove('flex');
    }
    openShareModal();
  });
  getEl('closeShareX')?.addEventListener('click', closeShareModal);
  getEl('shareModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'shareModal') closeShareModal();
  });

  getEl('shareInstallBtn')?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } catch {}
    deferredInstallPrompt = null;
    updateInstallButtonUI();
  });

  getEl('shareCopyBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setText('shareCopyBtn', 'âœ“ Link Copied!');
      showResortToast('ðŸ“² LINK COPIED', 'Paste it in any text or group chat to share Resort TV!', 4500);
      setTimeout(() => setText('shareCopyBtn', 'ðŸ“‹ Copy Share Link'), 2500);
    } catch {
      const inp = getEl('shareUrlDisplay');
      if (inp) {
        inp.select();
        document.execCommand?.('copy');
        setText('shareCopyBtn', 'âœ“ Copied!');
        setTimeout(() => setText('shareCopyBtn', 'ðŸ“‹ Copy Share Link'), 2500);
      }
    }
  });

  const nativeBtn = getEl('shareNativeBtn');
  if (nativeBtn) {
    if (typeof navigator.share === 'function') {
      nativeBtn.classList.remove('hidden');
      nativeBtn.addEventListener('click', async () => {
        try {
          await navigator.share({
            title: 'Disney Resort TV Channel',
            text: 'Check out this cozy Resort TV app with live park wait times, 5-day weather, fireworks & orchestral resort music!',
            url: SHARE_URL
          });
        } catch {}
      });
    } else {
      nativeBtn.classList.add('hidden');
    }
  }
}
