/**
 * Centralized ~30fps FX Director (Google TV Crash-Proof Single rAF Loop)
 * - Only renders the active view's canvas renderer (zero idle loops on hidden views)
 * - Auto-pauses when tab/WebView is hidden (visibilitychange)
 * - Zero DOM layout reads inside the animation loop; resizes only on window resize or view switch
 */
import { appState } from '../state.js?v=20261228v10';

const MIN_FRAME_MS = 33; // ~30 fps cap

const renderers = new Map();
let rafId = null;
let lastFrame = 0;

export function registerFxRenderer(renderer) {
  if (!renderer || !renderer.viewName) return;
  renderers.set(renderer.viewName, renderer);
}

export function resizeAllCanvases() {
  renderers.forEach((r) => {
    try { r.resize(); } catch {}
  });
}

export function refreshResortSky(force = false) {
  const resortRenderer = renderers.get('resort');
  if (resortRenderer && typeof resortRenderer.refreshSkyPhase === 'function') {
    resortRenderer.refreshSkyPhase(force);
  }
}

function tick(now) {
  rafId = requestAnimationFrame(tick);
  if (document.hidden) return;
  if (now - lastFrame < MIN_FRAME_MS) return;
  lastFrame = now;

  const active = renderers.get(appState.currentView);
  if (active) {
    active.render(now);
  }
}

export function startFxDirector() {
  if (rafId !== null) return;
  window.addEventListener('resize', resizeAllCanvases);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      lastFrame = 0;
    }
  });
  rafId = requestAnimationFrame(tick);
}
