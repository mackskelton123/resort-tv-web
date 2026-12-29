/**
 * Live Open-Meteo Weather Service (Orlando & Anaheim + Instant Fallback)
 * Exposes structured `conditionKind` ('clear' | 'cloudy' | 'fog' | 'rain' | 'storm')
 * so the Resort Sky FX and Ambient Auto-Rain react live to real park weather!
 */
import { PARKS } from '../config/parks.js?v=20261228v10';
import { appState } from '../state.js?v=20261228v10';
import { setText } from '../utils/dom.js?v=20261228v10';

export const weatherCache = {
  orl: {
    temp: 74, hi: 79, lo: 61, hum: 62, wind: 8, rain: 15,
    wmoCode: 2, conditionKind: 'cloudy',
    icon: '⛅', cond: 'Partly Cloudy', loc: 'Lake Buena Vista, FL', shortLoc: 'ORL', isLive: false
  },
  ana: {
    temp: 68, hi: 72, lo: 55, hum: 48, wind: 6, rain: 5,
    wmoCode: 0, conditionKind: 'clear',
    icon: '☀️', cond: 'Sunny', loc: 'Anaheim, CA', shortLoc: 'ANA', isLive: false
  }
};

export function mapWmoCode(code, isDay = 1) {
  if (code === 0) return { icon: isDay ? '☀️' : '🌙', cond: isDay ? 'Clear & Sunny' : 'Clear Sky', kind: 'clear' };
  if (code <= 2) return { icon: isDay ? '⛅' : '☁️', cond: 'Partly Cloudy', kind: 'cloudy' };
  if (code === 3) return { icon: '☁️', cond: 'Overcast', kind: 'cloudy' };
  if (code <= 48) return { icon: '🌫️', cond: 'Misty / Fog', kind: 'fog' };
  if (code <= 57) return { icon: '🌦️', cond: 'Light Drizzle', kind: 'rain' };
  if (code <= 67) return { icon: '🌧️', cond: 'Rain Showers', kind: 'rain' };
  if (code <= 82) return { icon: '🌦️', cond: 'Scattered Showers', kind: 'rain' };
  if (code >= 95) return { icon: '⛈️', cond: 'Thunderstorms', kind: 'storm' };
  return { icon: '⛅', cond: 'Fair Skies', kind: 'cloudy' };
}

export function getActiveWeatherKind() {
  const ov = appState.settings.skyOverride || 'auto';
  if (ov === 'rain') return 'rain';
  if (ov === 'storm') return 'storm';
  if (ov === 'day' || ov === 'dawn' || ov === 'golden') return 'clear';
  const park = PARKS[appState.resortParkIdx] || PARKS[0];
  return (weatherCache[park.region] || weatherCache.orl).conditionKind || 'clear';
}

export async function fetchAllWeather() {
  const eps = [
    {
      key: 'orl',
      loc: 'Lake Buena Vista, FL',
      shortLoc: 'ORL',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=28.3852&longitude=-81.5639&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    },
    {
      key: 'ana',
      loc: 'Anaheim, CA',
      shortLoc: 'ANA',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=33.8121&longitude=-117.9190&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    }
  ];

  await Promise.all(
    eps.map(async (ep) => {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 5500);
        const res = await fetch(ep.url, { signal: ctrl.signal });
        clearTimeout(t);
        if (!res.ok) return;
        const j = await res.json();
        const c = j.current || {};
        const d = j.daily || {};
        const code = c.weather_code ?? 1;
        const m = mapWmoCode(code, c.is_day ?? 1);
        weatherCache[ep.key] = {
          temp: Math.round(c.temperature_2m ?? 74),
          hi: Math.round(d.temperature_2m_max?.[0] ?? 79),
          lo: Math.round(d.temperature_2m_min?.[0] ?? 61),
          hum: Math.round(c.relative_humidity_2m ?? 60),
          wind: Math.round(c.wind_speed_10m ?? 7),
          rain: Math.round(d.precipitation_probability_max?.[0] ?? 15),
          wmoCode: code,
          conditionKind: m.kind,
          icon: m.icon,
          cond: m.cond,
          loc: ep.loc,
          shortLoc: ep.shortLoc,
          isLive: true
        };
      } catch {}
    })
  );
  updateWeatherDisplays();
  window.dispatchEvent(new CustomEvent('resort:weather-updated'));
}

export function updateWeatherDisplays() {
  let reg = 'orl';
  if (appState.currentView === 'resort') reg = PARKS[appState.resortParkIdx].region;
  else if (appState.currentView === 'parks') reg = PARKS[appState.parksTabIdx].region;

  const hw = weatherCache[reg] || weatherCache.orl;
  setText('hdrWeatherIcon', hw.icon);
  setText('hdrWeatherTemp', `${hw.temp}°F`);
  setText('hdrWeatherCond', hw.cond);
  setText('hdrWeatherLoc', hw.shortLoc);

  const rw = weatherCache[PARKS[appState.resortParkIdx].region] || weatherCache.orl;
  setText('rwLocation', rw.loc);
  setText('rwSourceBadge', rw.isLive ? 'Live' : 'Sample');
  setText('rwCondition', rw.cond);
  setText('rwIcon', rw.icon);
  setText('rwTemp', `${rw.temp}°`);
  setText('rwHiLo', `${rw.hi}° / ${rw.lo}°`);
  setText('rwHumidity', `${rw.hum}%`);
  setText('rwRain', `${rw.rain}%`);

  const pw = weatherCache[PARKS[appState.parksTabIdx].region] || weatherCache.orl;
  setText('pwIcon', pw.icon);
  setText('pwTemp', `${pw.temp}°F`);
  setText('pwCond', pw.cond);
  setText('pwHiLo', `${pw.hi}°/${pw.lo}°`);
  setText('pwHum', `${pw.hum}%`);
  setText('pwRain', `${pw.rain}%`);

  const por = weatherCache.orl;
  setText('porWeatherIcon', por.icon);
  setText('porWeatherTemp', `${por.temp}°F`);
  setText('porWeatherCond', por.cond);
  setText('porWeatherHiLo', `${por.hi}° / ${por.lo}°`);
  setText('porWeatherHum', `${por.hum}%`);
  setText('porWeatherWindRain', `${por.rain}% • ${por.wind} mph`);
}
