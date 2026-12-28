/**
 * Live Clocks (Local + Orlando Eastern Time) & Vacation Countdown Tick
 */
import { appState, getDefaultDateStr } from '../state.js';
import { getEl, setText } from '../utils/dom.js';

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

  const p = (appState.settings.vacDate || getDefaultDateStr()).split('-');
  const target = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 0, 0, 0);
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
