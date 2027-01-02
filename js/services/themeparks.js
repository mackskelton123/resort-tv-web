/**
 * ThemeParks.wiki API v1 Service â€” Attractions, Lightning Lane, Single Rider,
 * Live Showtimes & Wait-Time Trend Tracking (with Automatic Fallback)
 */
import { SAMPLE_RIDES, SAMPLE_SHOWS } from '../config/parks.js?v=20261228v41';
import { appState } from '../state.js?v=20261228v41';

const WAIT_HISTORY_KEY = 'resort_tv_wait_history_v1';

function loadWaitHistory() {
  try {
    return JSON.parse(localStorage.getItem(WAIT_HISTORY_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveWaitHistory(history) {
  try {
    localStorage.setItem(WAIT_HISTORY_KEY, JSON.stringify(history));
  } catch {}
}

function formatIsoTime(iso, tz) {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleTimeString('en-US', {
      timeZone: tz || 'America/New_York',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  } catch {
    return null;
  }
}

function extractLightningLane(queue, tz) {
  if (!queue) return null;
  const paid = queue.PAID_RETURN_TIME;
  if (paid && paid.state === 'AVAILABLE') {
    const t = formatIsoTime(paid.returnStart, tz);
    return t ? `ILL ${t}` : 'ILL';
  }
  const ll = queue.RETURN_TIME;
  if (ll && ll.state === 'AVAILABLE') {
    const t = formatIsoTime(ll.returnStart, tz);
    return t ? `LL ${t}` : 'LL';
  }
  return null;
}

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

  const history = loadWaitHistory();
  const parkHist = history[park.id] || {};
  const now = Date.now();

  try {
    const [liveRes, schedRes] = await Promise.all([
      fetchJsonTimeout(`https://api.themeparks.wiki/v1/entity/${park.id}/live`),
      fetchJsonTimeout(`https://api.themeparks.wiki/v1/entity/${park.id}/schedule`).catch(() => null)
    ]);

    const liveItems = Array.isArray(liveRes?.liveData) ? liveRes.liveData : [];

    const rides = liveItems
      .filter((i) => i && i.entityType === 'ATTRACTION')
      .map((i) => {
        const name = i.name || 'Attraction';
        const status = (i.status || 'CLOSED').toUpperCase();
        const wait = typeof i?.queue?.STANDBY?.waitTime === 'number' ? i.queue.STANDBY.waitTime : null;
        const ll = extractLightningLane(i.queue, park.tz);
        const sr = Boolean(i?.queue?.SINGLE_RIDER && (i.queue.SINGLE_RIDER.waitTime !== undefined || status === 'OPERATING' && i.queue.SINGLE_RIDER.state === 'AVAILABLE'));

        // Compute wait trend against recent prior reading (3 min to 90 min ago)
        let trend = 'flat';
        let delta = 0;
        const prev = parkHist[name];
        if (typeof wait === 'number' && prev && typeof prev.wait === 'number') {
          const ageMs = now - (prev.ts || 0);
          if (ageMs >= 180000 && ageMs <= 5400000) {
            delta = wait - prev.wait;
            if (delta >= 5) trend = 'up';
            else if (delta <= -5) trend = 'down';
          } else if (prev.trend && ageMs < 180000) {
            trend = prev.trend;
            delta = prev.delta || 0;
          }
        }
        if (typeof wait === 'number') {
          if (!prev || now - (prev.ts || 0) >= 180000) {
            parkHist[name] = { wait, ts: now, trend, delta };
          }
        }

        return { name, status, wait, ll, sr, trend, delta };
      });

    history[park.id] = parkHist;
    saveWaitHistory(history);

    const shows = liveItems
      .filter((i) => i && i.entityType === 'SHOW' && Array.isArray(i.showtimes) && i.showtimes.length)
      .map((i) => ({
        name: i.name || 'Live Entertainment',
        status: (i.status || 'OPERATING').toUpperCase(),
        times: i.showtimes
          .map((st) => formatIsoTime(st.startTime, park.tz))
          .filter(Boolean)
          .slice(0, 8)
      }))
      .filter((s) => s.times.length > 0);

    let hours = park.defaultHours;
    if (schedRes && Array.isArray(schedRes.schedule)) {
      const n = new Date();
      const today = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
      const op = schedRes.schedule.find((s) => s.date === today && s.type === 'OPERATING');
      if (op?.openingTime && op?.closingTime) {
        const openStr = formatIsoTime(op.openingTime, park.tz);
        const closeStr = formatIsoTime(op.closingTime, park.tz);
        if (openStr && closeStr) hours = `${openStr} - ${closeStr}`;
      }
    }

    return (appState.parkDataCache[park.id] = {
      hours,
      rides: rides.length ? rides : (SAMPLE_RIDES[park.id] || []),
      shows: shows.length ? shows : (SAMPLE_SHOWS[park.id] || []),
      isFallback: !rides.length,
      ts: now
    });
  } catch {
    return (appState.parkDataCache[park.id] = {
      hours: park.defaultHours,
      rides: SAMPLE_RIDES[park.id] || [],
      shows: SAMPLE_SHOWS[park.id] || [],
      isFallback: true,
      ts: now
    });
  }
}
