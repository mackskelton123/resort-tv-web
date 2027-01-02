/**
 * Pinned Ride "Low Wait Alert" Toast, Top-of-the-Hour Automatic Fireworks Finale,
 * Interactive 5-Minute Live Orlando Fireworks Showtime Alert & Character Speech Bubbles
 */
import { TERRACE_SHOWS } from '../config/parks.js?v=20261228v41';
import { appState, isRidePinned, getRideAlertThreshold } from '../state.js?v=20261228v41';
import { getEl, setText } from '../utils/dom.js?v=20261228v41';
import { triggerFireworksFinale } from '../fx/resort-sky.js?v=20261228v41';
import { playHarpGlissando, playPixieSparkle } from '../audio/sfx-engine.js?v=20261228v41';

const lastAlertSent = new Map();
const showtimeAlertsSent = new Set();
let toastHideTimer = null;
let showtimeHideTimer = null;
let bubbleHideTimer = null;
let lastFinaleHourKey = '';
let pendingShowAlert = null;
let alertSwitchViewFn = null;
let alertPlayTerraceFn = null;

const CHARACTER_SPEECH = {
  mickey: {
    name: 'Mickey Mouse',
    icon: 'ðŸ­',
    lines: [
      'Oh boy! Have a swell, magical day at the parks!',
      'Ha-ha! Welcome home, palsâ€”see ya real soon!',
      'Gosh, isnâ€™t the view of the castle simply swell?'
    ]
  },
  minnie: {
    name: 'Minnie Mouse',
    icon: 'ðŸŽ€',
    lines: [
      'Yoo-hoo! Everything looks simply enchanting tonight!',
      'Oh my! Donâ€™t forget to grab a sweet treat along Main Street!',
      'How lovely to see youâ€”have the most magical day!'
    ]
  },
  donald: {
    name: 'Donald Duck',
    icon: 'ðŸ¦†',
    lines: [
      'Aw phooey! Who finished all the DOLE Whip?!',
      'Oh boy, oh boy! Iâ€™m #1 around hereâ€”quack!',
      'Wake me up when the fireworks start!'
    ]
  },
  daisy: {
    name: 'Daisy Duck',
    icon: 'ðŸ’œ',
    lines: [
      'Fabulous view tonight, darlingâ€”simply divine!',
      'Make sure you take a sunset cruise across the lagoon!',
      'Ooh, I just love watching the nighttime spectaculars!'
    ]
  },
  goofy: {
    name: 'Goofy',
    icon: 'ðŸ¾',
    lines: [
      'Gawrsh! Letâ€™s ride Space Mountain nextâ€”a-hyuck!',
      'Hyuck! Nothing beats a cozy evening at the resort!',
      'Gawrsh, watch out for those Mickey beignetsâ€”theyâ€™re delicious!'
    ]
  },
  pluto: {
    name: 'Pluto',
    icon: 'ðŸ¶',
    lines: [
      'Woof! Woof! ðŸ¾ *happy tail wags*',
      'Arf! *sniffing out a fresh Mickey pretzel*',
      'Woof! *excitedly spots the monorail gliding by*'
    ]
  }
};

export function showResortToast(badgeText, messageText, durationMs = 8500) {
  const toast = getEl('resortToast');
  if (!toast) return;
  setText('resortToastTag', badgeText);
  setText('resortToastMsg', messageText);
  toast.classList.remove('hidden');
  if (toastHideTimer) clearTimeout(toastHideTimer);
  toastHideTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, durationMs);
}

export function showCharacterBubble(charId, clientX, clientY) {
  const info = CHARACTER_SPEECH[charId];
  if (!info) return;
  const line = info.lines[Math.floor(Math.random() * info.lines.length)];
  playPixieSparkle();

  const el = getEl('charSpeechBubble');
  if (!el) {
    showResortToast(`${info.icon} ${info.name.toUpperCase()}`, line, 4500);
    return;
  }
  setText('charSpeechName', `${info.icon} ${info.name}`);
  setText('charSpeechText', `â€œ${line}â€`);
  el.classList.remove('hidden');

  const pad = 16;
  const bw = 270;
  const left = Math.max(pad, Math.min(window.innerWidth - bw - pad, clientX - bw * 0.5));
  const top = Math.max(76, Math.min(window.innerHeight - 150, clientY - 82));
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;

  if (bubbleHideTimer) clearTimeout(bubbleHideTimer);
  bubbleHideTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 4400);
}

export function showShowtimeAlert(show, minsAway = 5) {
  if (!show) return;
  pendingShowAlert = show;
  const banner = getEl('showtimeAlertBanner');
  if (!banner) return;
  const timing = minsAway <= 0 ? 'STARTING NOW IN ORLANDO!' : `STARTS IN ${minsAway} MIN IN ORLANDO!`;
  setText('showtimeAlertText', `${show.title} â€” ${timing}`);
  banner.classList.remove('hidden');
  playHarpGlissando();

  if (showtimeHideTimer) clearTimeout(showtimeHideTimer);
  showtimeHideTimer = setTimeout(() => {
    banner.classList.add('hidden');
  }, 24000);
}

export function hideShowtimeAlert() {
  const banner = getEl('showtimeAlertBanner');
  if (banner) banner.classList.add('hidden');
  if (showtimeHideTimer) {
    clearTimeout(showtimeHideTimer);
    showtimeHideTimer = null;
  }
}

export function initShowtimeAlert(switchViewFn, playTerraceFn) {
  alertSwitchViewFn = switchViewFn;
  alertPlayTerraceFn = playTerraceFn;

  getEl('showtimeWatchBtn')?.addEventListener('click', () => {
    const show = pendingShowAlert || TERRACE_SHOWS[0];
    hideShowtimeAlert();
    if (alertSwitchViewFn) alertSwitchViewFn('terrace');
    if (alertPlayTerraceFn && show?.yt) {
      setTimeout(() => alertPlayTerraceFn(show.yt), 120);
    }
  });
  getEl('showtimeDismissBtn')?.addEventListener('click', hideShowtimeAlert);
}

/** Checks Orlando ET time for 5-minute pre-show alerts across all 4 nightly spectaculars! */
export function checkShowtimeAlerts(now = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(now);
    const get = (t) => parts.find((p) => p.type === t)?.value || '';
    const h = parseInt(get('hour'), 10);
    const m = parseInt(get('minute'), 10);
    const dateKey = `${get('year')}-${get('month')}-${get('day')}`;
    const nowMins = h * 60 + m;

    for (const s of TERRACE_SHOWS) {
      const startMins = s.orlHour * 60 + s.orlMin;
      const diff = startMins - nowMins;
      if (diff === 5) {
        const key = `${dateKey}::${s.title}`;
        if (!showtimeAlertsSent.has(key)) {
          showtimeAlertsSent.add(key);
          showShowtimeAlert(s, 5);
          break;
        }
      }
    }
  } catch {}
}

export function checkWaitAlerts(park, rides) {
  if (!park || !Array.isArray(rides)) return;
  const now = Date.now();
  const COOLDOWN_MS = 15 * 60 * 1000;

  for (const ride of rides) {
    if (ride.status !== 'OPERATING' || typeof ride.wait !== 'number') continue;
    if (!isRidePinned(park.id, ride.name)) continue;
    const threshold = getRideAlertThreshold(park.id, ride.name);
    if (!threshold || ride.wait > threshold) continue;

    const key = `${park.id}::${ride.name}`;
    const prev = lastAlertSent.get(key) || 0;
    if (now - prev < COOLDOWN_MS) continue;

    lastAlertSent.set(key, now);
    showResortToast(
      'ðŸ”” LOW WAIT ALERT',
      `${ride.name} (${park.short}) is down to ${ride.wait} min! (Goal â‰¤ ${threshold}m)`,
      9500
    );
    break;
  }
}

export function checkTopOfHourFinale() {
  const now = new Date();
  if (now.getMinutes() !== 0 || now.getSeconds() > 5) return;
  const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}`;
  if (key === lastFinaleHourKey) return;
  lastFinaleHourKey = key;

  triggerFireworksFinale(15000);
  showResortToast('ðŸŽ† TOP-OF-THE-HOUR FINALE', 'Celebrate with a 15-second Disney Resort Fireworks Finale!', 7000);
}
