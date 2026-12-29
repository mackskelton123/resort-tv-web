/**
 * 3-Zone Google TV Remote (D-Pad) Spatial Navigation
 * Zone 0: Header | Zone 1: Active View Panel | Zone 2: Bottom Nav Bar
 */
import { appState } from '../state.js?v=20261228v19';
import { getEl } from '../utils/dom.js?v=20261228v19';
import { syncActiveAudio, toggleGlobalMute } from '../audio/audio-manager.js?v=20261228v19';
import { closeSettings } from './settings-modal.js?v=20261228v19';
import { closeWeatherModal } from './weather-modal.js?v=20261228v19';
import { closeShareModal } from './share-modal.js?v=20261228v19';
import { setTerraceCinemaMode } from '../views/terrace-view.js?v=20261228v19';

const tvNavState = { zone: 2, index: 2, activeEl: null };

function isElementVisible(el) {
  if (!el || el.disabled) return false;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

function getZoneElements(zone) {
  let container = null;
  if (zone === 0) container = document.querySelector('header');
  else if (zone === 1) container = getEl(`view-${appState.currentView}`);
  else if (zone === 2) container = getEl('bottomNavBar');
  if (!container) return [];
  return Array.from(container.querySelectorAll('.tv-focusable')).filter(isElementVisible);
}

function getActiveScroller() {
  if (appState.currentView === 'parks') return getEl('parksGridScroll');
  if (appState.currentView === 'riverside') return document.querySelector('#view-riverside > .overflow-y-auto');
  if (appState.currentView === 'terrace') return getEl('view-terrace');
  if (appState.currentView === 'vip') return getEl('view-vip');
  if (appState.currentView === 'vacation') return getEl('view-vacation');
  if (appState.currentView === 'resort') return getEl('resortOverlayScroll');
  return null;
}

export function setTvFocus(zone, index) {
  const els = getZoneElements(zone);
  if (!els.length) return false;
  const safeIdx = ((index % els.length) + els.length) % els.length;
  const target = els[safeIdx];

  if (tvNavState.activeEl && tvNavState.activeEl !== target) {
    tvNavState.activeEl.classList.remove('tv-focused');
  }
  tvNavState.zone = zone;
  tvNavState.index = safeIdx;
  tvNavState.activeEl = target;

  target.classList.add('tv-focused');
  target.focus({ preventScroll: false });
  target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  return true;
}

export function initTvRemoteNavigation(switchView) {
  document.addEventListener('focusin', (e) => {
    if (!e.target?.classList?.contains('tv-focusable')) return;
    for (const z of [0, 1, 2]) {
      const els = getZoneElements(z);
      const idx = els.indexOf(e.target);
      if (idx !== -1) {
        if (tvNavState.activeEl && tvNavState.activeEl !== e.target) {
          tvNavState.activeEl.classList.remove('tv-focused');
        }
        tvNavState.zone = z;
        tvNavState.index = idx;
        tvNavState.activeEl = e.target;
        e.target.classList.add('tv-focused');
        break;
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.code === 'MediaPlayPause' || e.key === 'MediaPlayPause') {
      e.preventDefault();
      toggleGlobalMute();
      return;
    }

    if (appState.isModalOpen) {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        const tag = document.activeElement?.tagName;
        if (e.key === 'Backspace' && (tag === 'INPUT' || tag === 'TEXTAREA')) return;
        e.preventDefault();
        closeSettings();
        closeWeatherModal();
        closeShareModal();
      }
      return;
    }

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
      if (e.key === 'Escape') {
        e.preventDefault();
        document.activeElement.blur();
        setTvFocus(2, 2);
      }
      return;
    }

    if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleGlobalMute();
      return;
    }

    if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'BrowserBack') {
      e.preventDefault();
      if (appState.currentView === 'terrace' && appState.terraceCinemaMode) {
        setTerraceCinemaMode(false);
        setTvFocus(1, 0);
        return;
      }
      switchView('resort');
      setTvFocus(2, 2);
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!appState.settings.isMuted) syncActiveAudio();
      if (tvNavState.activeEl && isElementVisible(tvNavState.activeEl)) {
        tvNavState.activeEl.click();
      } else {
        setTvFocus(2, 2);
      }
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setTvFocus(tvNavState.zone, tvNavState.index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setTvFocus(tvNavState.zone, tvNavState.index - 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (tvNavState.zone === 1) {
        const scroller = getActiveScroller();
        if (scroller && scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 10) {
          scroller.scrollBy({ top: 220, behavior: 'smooth' });
          return;
        }
      }
      if (tvNavState.zone < 2) {
        if (!setTvFocus(tvNavState.zone + 1, 0) && tvNavState.zone === 0) setTvFocus(2, 0);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (tvNavState.zone === 1) {
        const scroller = getActiveScroller();
        if (scroller && scroller.scrollTop > 10) {
          scroller.scrollBy({ top: -220, behavior: 'smooth' });
          return;
        }
      }
      if (tvNavState.zone > 0) {
        if (!setTvFocus(tvNavState.zone - 1, 0) && tvNavState.zone === 2) setTvFocus(0, 0);
      }
    }
  });
}
