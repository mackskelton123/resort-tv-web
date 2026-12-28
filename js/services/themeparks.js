/**
 * ThemeParks.wiki API v1 Service with Automatic Fallback
 */
import { SAMPLE_RIDES } from '../config/parks.js';
import { appState } from '../state.js';

export async function fetchJsonTimeout(url, ms = 5500) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(t);
    if (!res.ok) throw new Error(String(res.status));
    return await res.json();
  } catch (e) {
    clearTimeout(t);
    throw e;
  }
}

export async function getParkLiveInfo(park, force = false) {
  const cached = appState.parkDataCache[park.id];
  if (!force && cached && Date.now() - cached.ts < 240000) return cached;

  try {
    const [liveRes, schedRes] = await Promise.all([
      fetchJsonTimeout(`https://api.themeparks.wiki/v1/entity/${park.id}/live`),
      fetchJsonTimeout(`https://api.themeparks.wiki/v1/entity/${park.id}/schedule`).catch(() => null)
    ]);

    const rides = (liveRes?.liveData || [])
      .filter((i) => i && i.entityType === 'ATTRACTION')
      .map((i) => ({
        name: i.name || 'Attraction',
        status: (i.status || 'CLOSED').toUpperCase(),
        wait: typeof i?.queue?.STANDBY?.waitTime === 'number' ? i.queue.STANDBY.waitTime : null
      }));

    let hours = park.defaultHours;
    if (schedRes && Array.isArray(schedRes.schedule)) {
      const n = new Date();
      const today = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
      const op = schedRes.schedule.find((s) => s.date === today && s.type === 'OPERATING');
      if (op?.openingTime && op?.closingTime) {
        const fmt = (iso) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        hours = `${fmt(op.openingTime)} - ${fmt(op.closingTime)}`;
      }
    }

    return (appState.parkDataCache[park.id] = {
      hours,
      rides: rides.length ? rides : (SAMPLE_RIDES[park.id] || []),
      isFallback: !rides.length,
      ts: Date.now()
    });
  } catch {
    return (appState.parkDataCache[park.id] = {
      hours: park.defaultHours,
      rides: SAMPLE_RIDES[park.id] || [],
      isFallback: true,
      ts: Date.now()
    });
  }
}
