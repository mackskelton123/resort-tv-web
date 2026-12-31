/**
 * VIP View — Persisted Main Street Bandstand Mixer, One-Click Presets,
 * Riverside Audio Level & 2-Screen Multiview
 */
import { PARKS, TERRACE_SHOWS } from '../config/parks.js?v=20261228v38';
import { RESORT_MOODS, resolveActiveMood } from '../config/moods.js?v=20261228v38';
import { MAGIC_WHEEL_ITEMS } from '../config/magic-wheel.js?v=20261228v38';
import { DISNEY_TRIVIA } from '../config/trivia.js?v=20261228v38';
import { MUST_DO_DISNEY } from '../config/must-dos.js?v=20261228v38';
import { HIDDEN_MICKEYS } from '../scenes/hidden-mickeys.js?v=20261228v38';
import { appState, saveSettings, isMickeyFound } from '../state.js?v=20261228v38';
import { getEl, setText, escapeHtml } from '../utils/dom.js?v=20261228v38';
import {
  mainStreetEngine,
  getMasterVolume,
  setMasterVolume,
  getRiversideVolume,
  setRiversideVolume,
  syncAmbientAudio,
  setMusicMood,
  setSleepTimer,
  updateSleepTimerUI
} from '../audio/audio-manager.js?v=20261228v38';
import {
  playHarpGlissando,
  playSteamWhistle,
  playFerryHorn,
  playTrolleyBell
} from '../audio/sfx-engine.js?v=20261228v38';
import { getParkLiveInfo } from '../services/themeparks.js?v=20261228v38';
import { restartResortCycleTimer } from './resort-view.js?v=20261228v38';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v38';
import { normalizeSkyOverride, getSeasonLabel, resolveActiveSeason } from '../fx/sky-engine.js?v=20261228v38';
import { applySettingsUI } from '../ui/settings-modal.js?v=20261228v38';
import { replayMonorailSplash } from '../ui/splash.js?v=20261228v38';
import { showResortToast, showShowtimeAlert } from '../ui/alerts.js?v=20261228v38';
import { updateWakeupHeaderUI } from '../ui/wakeup-call.js?v=20261228v38';

const MIXER_PRESETS = {
  classic: { master: 0.75, piano: 0.85, bass: 0.85, calliope: 0.65, percussion: 0.55 },
  lobby: { master: 0.50, piano: 0.80, bass: 0.55, calliope: 0.30, percussion: 0.25 },
  parade: { master: 0.85, piano: 0.90, bass: 0.95, calliope: 0.90, percussion: 0.75 }
};

function applyMixerValues(m, persist = true) {
  const setSlider = (id, valId, val) => {
    const el = getEl(id);
    if (el) el.value = String(val);
    setText(valId, `${Math.round(val * 100)}%`);
  };

  setSlider('mixMaster', 'mixMasterVal', m.master);
  setSlider('vipMoodVol', 'vipMoodVolVal', m.master);
  setSlider('mixPiano', 'mixPianoVal', m.piano);
  setSlider('mixBass', 'mixBassVal', m.bass);
  setSlider('mixCalliope', 'mixCalliopeVal', m.calliope);
  setSlider('mixPerc', 'mixPercVal', m.percussion);

  mainStreetEngine.setMasterVolume(m.master);
  mainStreetEngine.setChannelVolume('piano', m.piano);
  mainStreetEngine.setChannelVolume('bass', m.bass);
  mainStreetEngine.setChannelVolume('calliope', m.calliope);
  mainStreetEngine.setChannelVolume('percussion', m.percussion);

  if (persist) {
    saveSettings({ mixer: m });
  }
}

export function renderVipMoodGrid() {
  const grid = getEl('vipMoodGrid');
  if (!grid) return;
  const setting = appState.settings.musicMood || 'auto';
  const resolved = resolveActiveMood(setting);

  grid.innerHTML = RESORT_MOODS.map((m) => {
    const isSelected = m.id === setting;
    const isResolvedNow = setting === 'auto' && m.id === resolved.id;
    const badge = isSelected
      ? `<span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-[#F5C542] text-[#050d24]">ACTIVE</span>`
      : isResolvedNow
        ? `<span class="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-400/25 text-emerald-200 border border-emerald-400/50">PLAYING</span>`
        : '';
    return `
      <button type="button" data-mood="${escapeHtml(m.id)}" class="vip-mood-btn tv-focusable text-left p-3 rounded-xl border transition-all cursor-pointer ${
        isSelected
          ? 'bg-[#F5C542]/18 border-[#F5C542] shadow-[0_0_18px_rgba(245,197,66,0.28)]'
          : isResolvedNow
            ? 'bg-emerald-500/10 border-emerald-400/45 hover:bg-white/10'
            : 'bg-white/5 border-white/12 hover:bg-white/12'
      }">
        <div class="flex items-center justify-between gap-1.5 mb-1">
          <span class="text-lg leading-none">${m.icon}</span>
          ${badge}
        </div>
        <div class="text-xs sm:text-sm font-extrabold text-white leading-tight">${escapeHtml(m.name)}</div>
        <div class="text-[11px] text-blue-200/75 leading-snug mt-0.5">${escapeHtml(m.subtitle)}</div>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.vip-mood-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMusicMood(btn.dataset.mood, true);
      renderVipMoodGrid();
    });
  });
}

export async function renderVipMultiview() {
  renderVipMoodGrid();
  const cyc = getEl('vipCycleSelect');
  if (cyc) cyc.value = String(appState.settings.cycleSpeed);
  const th = getEl('vipThemeSelect');
  if (th) th.value = appState.settings.theme || 'wdw-navy';
  const sky = getEl('vipSkyPreviewSelect');
  if (sky) sky.value = normalizeSkyOverride(appState.settings.skyOverride);
  const seas = getEl('vipSeasonSelect');
  if (seas) seas.value = appState.settings.seasonOverride || 'auto';

  const hrs = getEl('vipHoursList');
  if (hrs) {
    hrs.innerHTML = PARKS.map((p) => `
      <div class="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
        <span class="font-bold text-white">${p.icon} ${escapeHtml(p.name)}</span>
        <span class="font-semibold text-[#F5C542]">${escapeHtml(appState.parkDataCache[p.id]?.hours || p.defaultHours)}</span>
      </div>
    `).join('');
  }

  const ap = PARKS[appState.resortParkIdx];
  setText('vipTopParkName', ap.name);
  const d = await getParkLiveInfo(ap);
  const top = d.rides
    .filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number')
    .sort((a, b) => b.wait - a.wait)
    .slice(0, 6);

  const listEl = getEl('vipTopWaitsList');
  if (listEl) {
    listEl.innerHTML = top.map((r) => `
      <div class="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
        <span class="font-semibold text-white truncate pr-2">${escapeHtml(r.name)}</span>
        <span class="font-black text-emerald-300 shrink-0">${r.wait} min</span>
      </div>
    `).join('');
  }
}

export function initVipView(switchViewFn = null) {
  // Restore persisted mixer settings into sliders
  applyMixerValues(appState.settings.mixer, false);
  renderVipMoodGrid();
  window.addEventListener('resort:mood-updated', renderVipMoodGrid);

  const mVol = getMasterVolume();
  const moodVolEl = getEl('vipMoodVol');
  if (moodVolEl) moodVolEl.value = String(mVol);
  setText('vipMoodVolVal', `${Math.round(mVol * 100)}%`);
  moodVolEl?.addEventListener('input', (e) => {
    setMasterVolume(Number(e.target.value));
  });

  const rivVol = getRiversideVolume();
  const rivEl = getEl('mixRiverside');
  if (rivEl) rivEl.value = String(rivVol);
  setText('mixRiversideVal', `${Math.round(rivVol * 100)}%`);

  getEl('vipTrackSelect')?.addEventListener('change', (e) => mainStreetEngine.setTrack(Number(e.target.value)));

  getEl('vipAutoRotateBtn')?.addEventListener('click', (e) => {
    mainStreetEngine.autoRotate = !mainStreetEngine.autoRotate;
    e.currentTarget.textContent = `Auto-Rotate: ${mainStreetEngine.autoRotate ? 'ON' : 'OFF'}`;
  });

  getEl('vipCycleSelect')?.addEventListener('change', (e) => {
    const s = Number(e.target.value);
    saveSettings({ cycleSpeed: s });
    appState.isAutoCycleOn = s > 0;
    restartResortCycleTimer();
  });

  document.querySelectorAll('.vip-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = MIXER_PRESETS[btn.dataset.preset];
      if (preset) applyMixerValues(preset, true);
    });
  });

  const bindMixer = (id, valId, key, fn) => {
    getEl(id)?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      setText(valId, `${Math.round(v * 100)}%`);
      fn(v);
      saveSettings({ mixer: { [key]: v } });
    });
  };

  getEl('mixMaster')?.addEventListener('input', (e) => {
    setMasterVolume(Number(e.target.value));
  });
  bindMixer('mixPiano', 'mixPianoVal', 'piano', (v) => mainStreetEngine.setChannelVolume('piano', v));
  bindMixer('mixBass', 'mixBassVal', 'bass', (v) => mainStreetEngine.setChannelVolume('bass', v));
  bindMixer('mixCalliope', 'mixCalliopeVal', 'calliope', (v) => mainStreetEngine.setChannelVolume('calliope', v));
  bindMixer('mixPerc', 'mixPercVal', 'percussion', (v) => mainStreetEngine.setChannelVolume('percussion', v));

  getEl('mixRiverside')?.addEventListener('input', (e) => {
    setRiversideVolume(Number(e.target.value));
  });

  // Cozy Layered Ambient Soundscapes (Rain, Bayou Crickets, Lagoon Breeze)
  const amb = appState.settings.ambient || { rain: 0, crickets: 0, breeze: 0, autoRain: true };
  const restoreAmb = (id, valId, val) => {
    const el = getEl(id);
    if (el) el.value = String(val);
    setText(valId, `${Math.round(val * 100)}%`);
  };
  restoreAmb('ambRain', 'ambRainVal', amb.rain || 0);
  restoreAmb('ambCrickets', 'ambCricketsVal', amb.crickets || 0);
  restoreAmb('ambBreeze', 'ambBreezeVal', amb.breeze || 0);

  const updateAutoRainBtn = () => {
    const btn = getEl('ambAutoRainBtn');
    if (!btn) return;
    const on = Boolean(appState.settings.ambient?.autoRain);
    btn.textContent = on ? '🌧️ Auto-Rain w/ Weather: ON' : '🌧️ Auto-Rain w/ Weather: OFF';
    btn.className = on
      ? 'tv-focusable px-3 py-1.5 rounded-xl bg-sky-500/25 border border-sky-400/50 text-sky-200 font-bold text-xs cursor-pointer'
      : 'tv-focusable px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-blue-100 font-bold text-xs cursor-pointer';
  };
  updateAutoRainBtn();

  const bindAmbient = (id, valId, key) => {
    getEl(id)?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      setText(valId, `${Math.round(v * 100)}%`);
      saveSettings({ ambient: { [key]: v } });
      syncAmbientAudio();
    });
  };
  bindAmbient('ambRain', 'ambRainVal', 'rain');
  bindAmbient('ambCrickets', 'ambCricketsVal', 'crickets');
  bindAmbient('ambBreeze', 'ambBreezeVal', 'breeze');

  getEl('ambAutoRainBtn')?.addEventListener('click', () => {
    const cur = Boolean(appState.settings.ambient?.autoRain);
    saveSettings({ ambient: { autoRain: !cur } });
    updateAutoRainBtn();
    syncAmbientAudio();
  });

  // Quick Theme, Sky/Weather Preview & Monorail Welcome Replay
  const themeSel = getEl('vipThemeSelect');
  if (themeSel) {
    themeSel.value = appState.settings.theme || 'wdw-navy';
    themeSel.addEventListener('change', (e) => {
      saveSettings({ theme: e.target.value });
      applySettingsUI();
    });
  }

  const skySel = getEl('vipSkyPreviewSelect');
  if (skySel) {
    skySel.value = normalizeSkyOverride(appState.settings.skyOverride);
    skySel.addEventListener('change', (e) => {
      saveSettings({ skyOverride: e.target.value });
      refreshResortSky(true);
      syncAmbientAudio();
    });
  }

  getEl('vipReplayMonorailBtn')?.addEventListener('click', () => {
    replayMonorailSplash();
  });

  // Seasonal & Holiday Magic selector
  const seasonSel = getEl('vipSeasonSelect');
  if (seasonSel) {
    seasonSel.value = appState.settings.seasonOverride || 'auto';
    seasonSel.addEventListener('change', (e) => {
      saveSettings({ seasonOverride: e.target.value });
      refreshResortSky(true);
      const active = resolveActiveSeason();
      const lbl = getSeasonLabel(active) || 'Standard Magic';
      showResortToast('🎄 SEASONAL MAGIC', `Now showing: ${lbl}`, 4200);
    });
  }

  // Park Chimes & Sound Easter Eggs toggle + Test Sound button
  let testSfxIdx = 0;
  getEl('vipSfxToggleBtn')?.addEventListener('click', () => {
    const next = appState.settings.soundEffects === false;
    saveSettings({ soundEffects: next });
    applySettingsUI();
    if (next) playHarpGlissando();
  });
  getEl('vipTestSfxBtn')?.addEventListener('click', () => {
    const fns = [
      { fn: playHarpGlissando, label: '✨ Golden Disney Harp Chime' },
      { fn: playSteamWhistle, label: '🚂 WDW Railroad Steam Whistle' },
      { fn: playFerryHorn, label: '🚢 Seven Seas & Sassagoula Ferry Horn' },
      { fn: playTrolleyBell, label: '🚋 Red Car Trolley Brass Bell' }
    ];
    const pick = fns[testSfxIdx % fns.length];
    testSfxIdx++;
    if (appState.settings.soundEffects === false) {
      saveSettings({ soundEffects: true });
      applySettingsUI();
    }
    pick.fn();
    showResortToast('🔊 PARK SOUND EASTER EGG', pick.label, 3800);
  });

  // 🎲 Spin the Disney Magic Wheel Game
  let wheelCategory = 'all';
  let wheelSpinning = false;
  let lastWheelTitle = '';

  const updateWheelCatButtons = () => {
    document.querySelectorAll('.wheel-cat-btn').forEach((btn) => {
      const active = btn.dataset.wheelCat === wheelCategory;
      btn.className = active
        ? 'wheel-cat-btn tv-focusable px-3 py-1 rounded-lg bg-[#F5C542] text-[#050d24] font-extrabold text-xs cursor-pointer'
        : 'wheel-cat-btn tv-focusable px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 font-bold text-xs cursor-pointer';
    });
  };
  document.querySelectorAll('.wheel-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      wheelCategory = btn.dataset.wheelCat || 'all';
      updateWheelCatButtons();
    });
  });

  const renderWheelPick = (item, isFinal = false) => {
    setText('wheelResultIcon', item.icon);
    setText('wheelResultPark', item.park);
    setText('wheelResultTitle', item.title);
    setText('wheelResultDetail', item.detail);
    const card = getEl('wheelResultCard');
    if (card) {
      card.classList.toggle('border-[#F5C542]', isFinal);
      card.classList.toggle('border-white/15', !isFinal);
    }
  };

  getEl('wheelSpinBtn')?.addEventListener('click', () => {
    if (wheelSpinning) return;
    const pool = wheelCategory === 'all'
      ? MAGIC_WHEEL_ITEMS
      : MAGIC_WHEEL_ITEMS.filter((i) => i.cat === wheelCategory);
    if (!pool.length) return;

    wheelSpinning = true;
    const btn = getEl('wheelSpinBtn');
    if (btn) btn.textContent = '✨ Spinning Magic...';

    let step = 0;
    const totalSteps = 14;
    const tick = () => {
      step++;
      let pick = pool[Math.floor(Math.random() * pool.length)];
      if (step === totalSteps && pool.length > 1 && pick.title === lastWheelTitle) {
        pick = pool[(pool.indexOf(pick) + 1) % pool.length];
      }
      renderWheelPick(pick, step === totalSteps);
      if (step < totalSteps) {
        const delay = 52 + step * step * 1.05;
        setTimeout(tick, delay);
      } else {
        wheelSpinning = false;
        lastWheelTitle = pick.title;
        if (btn) btn.textContent = '🎲 Spin Again!';
        playHarpGlissando();
        showResortToast('🎲 MAGIC WHEEL PICK', `${pick.icon} ${pick.title}`, 4800);
      }
    };
    tick();
  });

  // Cozy Sleep Timer buttons (Off / 30m / 60m / 90m)
  document.querySelectorAll('.vip-sleep-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSleepTimer(Number(btn.dataset.sleep || 0));
    });
  });
  updateSleepTimerUI();
  updateWakeupHeaderUI();

  // Preview Live 5-Minute Fireworks Showtime Alert
  getEl('vipTestShowAlertBtn')?.addEventListener('click', () => {
    showShowtimeAlert(TERRACE_SHOWS[0], 5);
  });

  // 🧠 Classic Disney Resort TV Trivia Game (TV Remote D-Pad Friendly!)
  let triviaCat = 'all';
  let triviaIdx = 0;
  let triviaStreak = 0;
  let triviaAnswered = false;
  let triviaPool = [...DISNEY_TRIVIA];

  const shuffleTriviaPool = () => {
    const base = triviaCat === 'all' ? DISNEY_TRIVIA : DISNEY_TRIVIA.filter((q) => q.cat === triviaCat);
    triviaPool = [...base].sort(() => Math.random() - 0.5);
    triviaIdx = 0;
  };

  const updateTriviaStats = () => {
    setText('triviaScoreVal', String(appState.settings.triviaScore || 0));
    setText('triviaStreakVal', String(triviaStreak));
    setText('triviaBestVal', String(appState.settings.triviaBestStreak || 0));
  };

  const renderTriviaQuestion = () => {
    if (!triviaPool.length) shuffleTriviaPool();
    const item = triviaPool[triviaIdx % triviaPool.length];
    triviaAnswered = false;
    setText('triviaQuestionText', item.q);
    const factEl = getEl('triviaFactBox');
    if (factEl) {
      factEl.classList.add('hidden');
      factEl.textContent = '';
    }
    const grid = getEl('triviaChoicesGrid');
    if (!grid) return;
    grid.innerHTML = item.choices
      .map(
        (ch, i) => `
        <button type="button" data-choice="${i}" class="trivia-choice-btn tv-focusable text-left px-3.5 py-2.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-bold text-white transition-all cursor-pointer">
          <span class="inline-block w-5 text-[#F5C542] font-black">${String.fromCharCode(65 + i)}.</span> ${escapeHtml(ch)}
        </button>
      `
      )
      .join('');

    grid.querySelectorAll('.trivia-choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (triviaAnswered) return;
        triviaAnswered = true;
        const picked = Number(btn.dataset.choice);
        const correct = picked === item.answer;

        grid.querySelectorAll('.trivia-choice-btn').forEach((b) => {
          const ci = Number(b.dataset.choice);
          if (ci === item.answer) {
            b.className = 'trivia-choice-btn tv-focusable text-left px-3.5 py-2.5 rounded-xl bg-emerald-500/25 border-2 border-emerald-400 text-xs sm:text-sm font-extrabold text-emerald-100 cursor-pointer';
          } else if (ci === picked) {
            b.className = 'trivia-choice-btn tv-focusable text-left px-3.5 py-2.5 rounded-xl bg-rose-500/25 border-2 border-rose-400 text-xs sm:text-sm font-bold text-rose-100 cursor-pointer';
          } else {
            b.className = 'trivia-choice-btn tv-focusable text-left px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-semibold text-blue-200/50 cursor-pointer';
          }
        });

        if (correct) {
          triviaStreak++;
          const nextScore = (appState.settings.triviaScore || 0) + 1;
          const nextBest = Math.max(appState.settings.triviaBestStreak || 0, triviaStreak);
          saveSettings({ triviaScore: nextScore, triviaBestStreak: nextBest });
          playHarpGlissando();
        } else {
          triviaStreak = 0;
        }
        updateTriviaStats();

        if (factEl) {
          factEl.textContent = `${correct ? '✨ Correct! ' : '💡 Good guess! '}${item.fact}`;
          factEl.className = correct
            ? 'px-3.5 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs sm:text-sm font-semibold text-emerald-100'
            : 'px-3.5 py-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-xs sm:text-sm font-semibold text-amber-100';
        }
      });
    });
  };

  document.querySelectorAll('.trivia-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      triviaCat = btn.dataset.triviaCat || 'all';
      document.querySelectorAll('.trivia-cat-btn').forEach((b) => {
        const active = b.dataset.triviaCat === triviaCat;
        b.className = active
          ? 'trivia-cat-btn tv-focusable px-3 py-1 rounded-lg bg-[#F5C542] text-[#050d24] font-extrabold text-xs cursor-pointer'
          : 'trivia-cat-btn tv-focusable px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 font-bold text-xs cursor-pointer';
      });
      shuffleTriviaPool();
      renderTriviaQuestion();
    });
  });

  getEl('triviaNextBtn')?.addEventListener('click', () => {
    triviaIdx++;
    renderTriviaQuestion();
  });

  shuffleTriviaPool();
  updateTriviaStats();
  renderTriviaQuestion();

  // 📺 Classic "Must-Do Disney!" Top-7 Rotating Loop
  let mustDoIdx = 0;
  const renderMustDo = () => {
    const item = MUST_DO_DISNEY[mustDoIdx % MUST_DO_DISNEY.length];
    if (!item) return;
    setText('mustDoRank', `#${item.rank} OF ${MUST_DO_DISNEY.length}`);
    setText('mustDoIcon', item.icon);
    setText('mustDoBadge', `${item.badge} • ${item.parkName}`);
    setText('mustDoTitle', item.title);
    setText('mustDoTagline', item.tagline);
  };
  renderMustDo();
  getEl('mustDoPrevBtn')?.addEventListener('click', () => {
    mustDoIdx = (mustDoIdx - 1 + MUST_DO_DISNEY.length) % MUST_DO_DISNEY.length;
    renderMustDo();
  });
  getEl('mustDoNextBtn')?.addEventListener('click', () => {
    mustDoIdx = (mustDoIdx + 1) % MUST_DO_DISNEY.length;
    renderMustDo();
  });
  getEl('mustDoJumpBtn')?.addEventListener('click', () => {
    const item = MUST_DO_DISNEY[mustDoIdx % MUST_DO_DISNEY.length];
    if (item && typeof item.parkIdx === 'number') {
      appState.parksTabIdx = item.parkIdx;
      appState.parksSubTab = 'rides';
      if (switchViewFn) switchViewFn('parks');
    }
  });
  setInterval(() => {
    if (appState.currentView === 'vip' && !appState.isModalOpen) {
      mustDoIdx = (mustDoIdx + 1) % MUST_DO_DISNEY.length;
      renderMustDo();
    }
  }, 9000);

  // 🔎 Hidden Mickey Scavenger Hunt Tracker (All 6 Parks + All 10 Home Resorts)
  const renderMickeyHunt = () => {
    const found = (appState.settings.foundMickeys || []).length;
    const total = HIDDEN_MICKEYS.length;
    setText('mickeyHuntCount', `${found} / ${total} Found`);
    const badge = getEl('mickeyHuntBadge');
    if (badge) {
      badge.classList.toggle('hidden', found < total);
    }
    const grid = getEl('mickeyHuntGrid');
    if (grid) {
      grid.innerHTML = HIDDEN_MICKEYS.map((m) => {
        const ok = isMickeyFound(m.id);
        return `
          <div class="px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center justify-between gap-1.5 ${
            ok
              ? 'bg-[#F5C542]/20 border-[#F5C542]/60 text-[#F5C542]'
              : 'bg-white/5 border-white/10 text-blue-200/70'
          }">
            <span class="truncate">${escapeHtml(m.label)}</span>
            <span class="shrink-0">${ok ? '✓' : '○'}</span>
          </div>
        `;
      }).join('');
    }
  };
  renderMickeyHunt();
  window.addEventListener('resort:mickeys-updated', renderMickeyHunt);

  getEl('mickeyClueBtn')?.addEventListener('click', () => {
    const nextUnfound = HIDDEN_MICKEYS.find((m) => !isMickeyFound(m.id)) || HIDDEN_MICKEYS[0];
    setText('mickeyClueText', `💡 Clue (${nextUnfound.label}): ${nextUnfound.clue}`);
    getEl('mickeyClueText')?.classList.remove('hidden');
  });
}
