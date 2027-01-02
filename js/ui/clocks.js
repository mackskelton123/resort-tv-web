/**
 * Live Clocks (Local + Orlando ET), Vacation Countdown, Disney Trip Milestones,
 * and Live Orlando Nighttime Spectacular Countdown
 */
import { TERRACE_SHOWS } from '../config/parks.js?v=20261228v41';
import { appState, getDefaultDateStr } from '../state.js?v=20261228v41';
import { getEl, setText } from '../utils/dom.js?v=20261228v41';
import { checkTopOfHourFinale, checkShowtimeAlerts, showResortToast } from './alerts.js?v=20261228v41';
import { checkWakeupAlarm } from './wakeup-call.js?v=20261228v41';
import { checkNightlyWaterPageant } from '../fx/water-pageant.js?v=20261228v41';
import { playPageantFanfare } from '../audio/sfx-engine.js?v=20261228v41';
import { checkAutoMoodTransition, tickSleepTimer } from '../audio/audio-manager.js?v=20261228v41';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v41';

function formatShortDate(dateObj) {
  return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function updateTripMilestones(target, now) {
  const msPerDay = 86400000;
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysAway = Math.ceil((target.getTime() - todayMid.getTime()) / msPerDay);

  // 60-Day Dining (ADR) Window
  const adrDate = new Date(target.getTime() - 60 * msPerDay);
  const daysToAdr = Math.ceil((adrDate.getTime() - todayMid.getTime()) / msPerDay);
  setText('vacMilestoneAdrDate', formatShortDate(adrDate));
  const adrStatus = getEl('vacMilestoneAdrStatus');
  if (adrStatus) {
    if (daysAway <= 0) {
      adrStatus.textContent = 'âœ¨ Trip Active!';
      adrStatus.className = 'text-xs font-extrabold text-[#F5C542] mt-0.5';
    } else if (daysToAdr <= 0) {
      adrStatus.textContent = 'âœ“ Booking Open Now';
      adrStatus.className = 'text-xs font-extrabold text-emerald-300 mt-0.5';
    } else {
      adrStatus.textContent = `Opens in ${daysToAdr} day${daysToAdr === 1 ? '' : 's'}`;
      adrStatus.className = 'text-xs font-bold text-blue-200/85 mt-0.5';
    }
  }

  // 7-Day Resort Guest Lightning Lane Window
  const llDate = new Date(target.getTime() - 7 * msPerDay);
  const daysToLl = Math.ceil((llDate.getTime() - todayMid.getTime()) / msPerDay);
  setText('vacMilestoneLlDate', formatShortDate(llDate));
  const llStatus = getEl('vacMilestoneLlStatus');
  if (llStatus) {
    if (daysAway <= 0) {
      llStatus.textContent = 'âœ¨ Trip Active!';
      llStatus.className = 'text-xs font-extrabold text-[#F5C542] mt-0.5';
    } else if (daysToLl <= 0) {
      llStatus.textContent = 'âœ“ Booking Open Now';
      llStatus.className = 'text-xs font-extrabold text-emerald-300 mt-0.5';
    } else {
      llStatus.textContent = `Opens in ${daysToLl} day${daysToLl === 1 ? '' : 's'}`;
      llStatus.className = 'text-xs font-bold text-blue-200/85 mt-0.5';
    }
  }

  // Arrival Day Milestone
  const arrStr = target.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  setText('vacMilestoneArrivalDate', arrStr);
  const arrStatus = getEl('vacMilestoneArrivalStatus');
  if (arrStatus) {
    if (daysAway <= 0) arrStatus.textContent = 'ðŸŽ‰ Have a Magical Trip!';
    else if (daysAway <= 7) arrStatus.textContent = 'ðŸ§³ Pack Your Ears!';
    else if (daysAway <= 30) arrStatus.textContent = 'âœ¨ Under a Month Away!';
    else arrStatus.textContent = `ðŸ° ${daysAway} Sleeps to Go`;
  }
}

function updateTerraceNextShow(now) {
  let orlH = now.getHours();
  let orlM = now.getMinutes();
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    }).formatToParts(now);
    const h = parts.find((p) => p.type === 'hour');
    const m = parts.find((p) => p.type === 'minute');
    if (h) orlH = parseInt(h.value, 10) % 24;
    if (m) orlM = parseInt(m.value, 10);
  } catch {}

  const nowMins = orlH * 60 + orlM;
  let best = null;
  let bestDiff = Infinity;
  let liveShow = null;

  TERRACE_SHOWS.forEach((s) => {
    const startMins = s.orlHour * 60 + s.orlMin;
    if (nowMins >= startMins && nowMins <= startMins + 22) {
      liveShow = s;
    }
    let diff = startMins - nowMins;
    if (diff < 0) diff += 1440;
    if (diff < bestDiff) {
      bestDiff = diff;
      best = s;
    }
  });

  if (liveShow) {
    const liveStr = `ðŸŽ† LIVE IN ORLANDO NOW: ${liveShow.title}`;
    setText('terraceNextShowBadge', liveStr);
    setText('guideNextShowText', liveStr);
  } else if (best) {
    const hrs = Math.floor(bestDiff / 60);
    const mins = bestDiff % 60;
    const eta = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
    const nextStr = `âœ¨ Next in Orlando: ${best.title} in ${eta}`;
    setText('terraceNextShowBadge', nextStr);
    setText('guideNextShowText', nextStr);
  }
}

export function updateClocks() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  let orlTimeStr = timeStr;
  try {
    orlTimeStr = now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', hour12: true });
  } catch {}

  setText('headerClock', timeStr);
  setText('headerDate', dateStr);
  setText('terraceSideClock', orlTimeStr);
  updateTerraceNextShow(now);
  checkTopOfHourFinale();
  checkWakeupAlarm(now);
  tickSleepTimer();
  if (now.getSeconds() === 0) {
    checkAutoMoodTransition();
    refreshResortSky(false);
    checkShowtimeAlerts(now);
    if (checkNightlyWaterPageant(now)) {
      playPageantFanfare();
      showResortToast('ðŸŒŠ ELECTRICAL WATER PAGEANT', 'The nightly Electrical Water Pageant is gliding across Seven Seas Lagoon!', 7500);
    }
  }

  const p = (appState.settings.vacDate || getDefaultDateStr()).split('-');
  const target = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 0, 0, 0);
  if (!isNaN(target.getTime())) {
    updateTripMilestones(target, now);
  }

  const diff = target.getTime() - now.getTime();
  const grid = getEl('vacCountdownGrid');
  const done = getEl('vacCompleteBanner');

  if (isNaN(diff) || diff <= 0) {
    if (grid) grid.classList.add('hidden');
    if (done) done.classList.remove('hidden');
  } else {
    if (grid) grid.classList.remove('hidden');
    if (done) done.classList.add('hidden');
    const sec = Math.floor(diff / 1000);
    setText('vacDays', String(Math.floor(sec / 86400)));
    setText('vacHours', String(Math.floor((sec % 86400) / 3600)).padStart(2, '0'));
    setText('vacMins', String(Math.floor((sec % 3600) / 60)).padStart(2, '0'));
    setText('vacSecs', String(sec % 60).padStart(2, '0'));
  }
}
