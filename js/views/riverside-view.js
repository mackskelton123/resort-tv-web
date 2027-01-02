/**
 * Dynamic Home Resort View — Adapts the Dedicated Resort Tab to Whichever Disney Home Resort
 * the User Selects (Art, Animated 3D Transport, Regional Weather, Highlights, Nav Label & Music!)
 * Port Orleans – Riverside remains 100% untouched as the classic default.
 */
import { appState, saveSettings, markMickeyFound } from '../state.js?v=20261228v43';
import { getEffectiveHomeResort } from '../config/resorts.js?v=20261228v43';
import { HIDDEN_MICKEYS, getHiddenMickeyInfo } from '../scenes/hidden-mickeys.js?v=20261228v43';
import { getEl, setText, escapeHtml } from '../utils/dom.js?v=20261228v43';
import { buildRiversideSceneSVG } from '../scenes/riverside-scene.js?v=20261228v43';
import { updateWeatherDisplays } from '../services/weather.js?v=20261228v43';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v43';
import { showResortToast, showCharacterBubble } from '../ui/alerts.js?v=20261228v43';
import { triggerWaterPageant, isPageantEligibleView } from '../fx/water-pageant.js?v=20261228v43';
import { spawnPixieBurst } from '../fx/pixie-burst.js?v=20261228v43';
import { playPixieSparkle, playPageantFanfare, playHarpGlissando, playCruiseShipHorn } from '../audio/sfx-engine.js?v=20261228v43';
import {
  handlePorMp3File,
  clearPorMp3,
  getRiversideVolume,
  setRiversideVolume,
  updateRiversidePlayerUI,
  syncActiveAudio,
  playWelcomeHomeGreeting
} from '../audio/audio-manager.js?v=20261228v43';

let mountedResortId = null;

export function mountRiversideScene(force = false) {
  const stage = getEl('riversideSceneStage');
  if (!stage) return;
  const resort = getEffectiveHomeResort(appState.settings.homeResort);
  if (!force && mountedResortId === resort.id) return;
  mountedResortId = resort.id;
  stage.innerHTML = buildRiversideSceneSVG(resort.id);
}

export function renderHomeResortView(forceScene = false) {
  const resort = getEffectiveHomeResort(appState.settings.homeResort);

  // 1. Update Bottom Nav Tab Label to Match Active Home Resort
  setText('navHomeResortBtn', resort.shortTab);

  // 2. Update Section Background Base & Hero Titles
  const sec = getEl('view-riverside');
  if (sec && resort.bgColor) sec.style.backgroundColor = resort.bgColor;

  setText('homeResortEyebrow', resort.eyebrow);
  setText('homeResortTitle', resort.name);
  setText('homeResortBadge', resort.badge);
  setText('homeResortAudioHeading', `${resort.shortTab} Soundtrack`);

  const quickSel = getEl('homeResortQuickSelect');
  if (quickSel) quickSel.value = resort.id;

  const pageantBtn = getEl('homeResortPageantBtn');
  if (pageantBtn) {
    const lagoonResort = ['poly', 'gf', 'contemp', 'wl', 'fw'].includes(resort.id);
    pageantBtn.classList.toggle('hidden', !lagoonResort);
  }

  const shipHornBtn = getEl('homeResortShipHornBtn');
  if (shipHornBtn) {
    shipHornBtn.classList.toggle('hidden', !resort.isCruiseShip);
  }

  setText('homeResortHighlightsHeading', resort.isCruiseShip ? 'Ship Highlights & Deck Hours' : 'Resort Highlights & Hours');

  // 3. Render Resort-Specific Highlights & Hours
  const hl = getEl('homeResortHighlightsList');
  if (hl && Array.isArray(resort.highlights)) {
    hl.innerHTML = resort.highlights
      .map(
        (item) => `
        <div class="flex justify-between gap-2">
          <span class="font-bold">${item.icon} ${escapeHtml(item.label)}</span>
          <span class="text-amber-200 shrink-0">${escapeHtml(item.hours)}</span>
        </div>
      `
      )
      .join('');
  }

  // 4. Mount Resort HD Art + Animated Foreground Graphics (only re-renders if resort changed)
  mountRiversideScene(forceScene);

  // 5. Refresh Audio Label, Weather Region (ORL vs ANA) & Live Sky
  updateRiversidePlayerUI();
  updateWeatherDisplays();
  refreshResortSky(false);
}

export function initRiversideView() {
  renderHomeResortView(true);

  const vol = getRiversideVolume();
  const volSlider = getEl('porVolSlider');
  if (volSlider) {
    volSlider.value = String(vol);
    setText('porVolVal', `${Math.round(vol * 100)}%`);
    volSlider.addEventListener('input', (e) => setRiversideVolume(Number(e.target.value)));
  }

  // Instant Home Resort Switcher directly on the Home Resort page!
  getEl('homeResortQuickSelect')?.addEventListener('change', (e) => {
    const nextId = e.target.value || 'por';
    saveSettings({ homeResort: nextId });
    const resort = getEffectiveHomeResort(nextId);
    setText('headerWelcomeLabel', resort.greeting);
    renderHomeResortView(false);
    syncActiveAudio();
    playWelcomeHomeGreeting(resort.id, true);
    showResortToast(
      resort.isCruiseShip ? '⚓ NOW SAILING ABOARD' : '🏨 HOME RESORT UPDATED',
      resort.isCruiseShip ? `Welcome aboard the ${resort.name}!` : `Welcome home to ${resort.name}!`,
      4500
    );
  });

  getEl('porMp3Input')?.addEventListener('change', (e) => {
    if (e.target.files?.[0]) handlePorMp3File(e.target.files[0]);
  });

  const dropZone = getEl('riversideDropZone');
  if (dropZone) {
    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('ring-2', 'ring-amber-300');
    });
    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('ring-2', 'ring-amber-300');
    });
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('ring-2', 'ring-amber-300');
      if (e.dataTransfer.files?.[0]) handlePorMp3File(e.dataTransfer.files[0]);
    });
  }

  getEl('porClearMp3Btn')?.addEventListener('click', clearPorMp3);

  getEl('homeResortPageantBtn')?.addEventListener('click', () => {
    triggerWaterPageant(42000);
    playPageantFanfare();
    showResortToast('🌊 ELECTRICAL WATER PAGEANT', 'The glowing floating barges are gliding across the lagoon!', 6000);
  });

  getEl('homeResortShipHornBtn')?.addEventListener('click', () => {
    const resort = getEffectiveHomeResort(appState.settings.homeResort);
    playCruiseShipHorn();
    spawnPixieBurst('riverside', 0.5, 0.34);
    showResortToast('⚓ DISNEY CRUISE LINE HORN', `“When You Wish Upon a Star” echoes from the ${resort.name}!`, 5500);
  });

  // Tap-Anywhere Pixie Dust & Sensational Six Speech Bubbles on Home Resort!
  getEl('view-riverside')?.addEventListener('click', (e) => {
    if (e.target.closest('button, a, input, select, label, #riversideDropZone, .resort-info-card')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width && rect.height) {
      spawnPixieBurst('riverside', (e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    }
    const hits = document.elementsFromPoint ? document.elementsFromPoint(e.clientX, e.clientY) : [];
    let mickeyEl = null;
    let charEl = null;
    for (const h of hits) {
      if (!mickeyEl) {
        const hm = h.closest?.('[data-hidden-mickey]');
        if (hm && hm.closest('#riversideSceneStage')) mickeyEl = hm;
      }
      if (!charEl) {
        const c = h.closest?.('[data-char]');
        if (c && c.closest('#riversideSceneStage')) charEl = c;
      }
    }
    if (mickeyEl) {
      const mId = mickeyEl.getAttribute('data-hidden-mickey');
      const isNew = markMickeyFound(mId);
      const inner = mickeyEl.querySelector('g');
      if (inner) {
        inner.setAttribute('fill', '#F5C542');
        inner.setAttribute('opacity', '0.95');
      }
      const totalFound = (appState.settings.foundMickeys || []).length;
      const info = getHiddenMickeyInfo(mId);
      playHarpGlissando();
      window.dispatchEvent(new CustomEvent('resort:mickeys-updated'));
      if (totalFound >= HIDDEN_MICKEYS.length) {
        showResortToast('🏆 MASTER IMAGINEER!', `You found ALL ${HIDDEN_MICKEYS.length} Hidden Mickeys across every park & resort!`, 8000);
      } else {
        showResortToast(
          isNew ? '🔎 HIDDEN MICKEY FOUND!' : '✨ HIDDEN MICKEY!',
          `${info?.label || 'Resort'} Hidden Mickey discovered! (${totalFound} / ${HIDDEN_MICKEYS.length} found)`,
          5500
        );
      }
    } else if (charEl) {
      showCharacterBubble(charEl.getAttribute('data-char'), e.clientX, e.clientY);
    } else {
      playPixieSparkle();
    }
  });
}
