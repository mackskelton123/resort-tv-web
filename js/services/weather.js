/**
 * Live Open-Meteo Weather Service (Orlando & Anaheim + Instant Fallback)
 * Exposes structured `conditionKind` ('clear' | 'cloudy' | 'fog' | 'rain' | 'storm')
 * so the Resort Sky FX and Ambient Auto-Rain react live to real park weather!
 */
import { PARKS } from '../config/parks.js?v=20261228v43';
import { getEffectiveHomeResort } from '../config/resorts.js?v=20261228v43';
import { appState } from '../state.js?v=20261228v43';
import { setText } from '../utils/dom.js?v=20261228v43';

function buildFallbackDaily(baseHi, baseLo, baseRain, baseCode) {
  const days = [];
  const now = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const label = i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' });
    const dateShort = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const code = i === 2 ? 2 : i === 3 ? 61 : baseCode;
    const m = mapWmoCode(code, 1);
    days.push({
      label,
      dateShort,
      hi: baseHi + (i % 3) - 1,
      lo: baseLo + (i % 2),
      rain: i === 3 ? Math.max(baseRain, 45) : baseRain,
      icon: m.icon,
      cond: m.cond
    });
  }
  return days;
}

export const weatherCache = {
  orl: {
    temp: 74, hi: 79, lo: 61, hum: 62, wind: 8, rain: 15,
    wmoCode: 2, conditionKind: 'cloudy',
    icon: '⛅', cond: 'Partly Cloudy', loc: 'Lake Buena Vista, FL', shortLoc: 'ORL', isLive: false,
    daily: []
  },
  ana: {
    temp: 68, hi: 72, lo: 55, hum: 48, wind: 6, rain: 5,
    wmoCode: 0, conditionKind: 'clear',
    icon: '☀️', cond: 'Sunny', loc: 'Anaheim, CA', shortLoc: 'ANA', isLive: false,
    daily: []
  },
  hi: {
    temp: 81, hi: 84, lo: 72, hum: 66, wind: 11, rain: 15,
    wmoCode: 1, conditionKind: 'clear',
    icon: '☀️', cond: 'Tropical Sun', loc: 'Ko Olina, Oʻahu, HI', shortLoc: 'HI', isLive: false,
    daily: []
  },
  sc: {
    temp: 67, hi: 71, lo: 54, hum: 64, wind: 9, rain: 10,
    wmoCode: 2, conditionKind: 'cloudy',
    icon: '⛅', cond: 'Coastal Breeze', loc: 'Hilton Head Island, SC', shortLoc: 'HHI', isLive: false,
    daily: []
  },
  vb: {
    temp: 75, hi: 79, lo: 65, hum: 68, wind: 10, rain: 15,
    wmoCode: 1, conditionKind: 'clear',
    icon: '☀️', cond: 'Ocean Breeze', loc: 'Vero Beach, FL', shortLoc: 'VB', isLive: false,
    daily: []
  },
  cc: {
    temp: 80, hi: 83, lo: 73, hum: 70, wind: 12, rain: 15,
    wmoCode: 1, conditionKind: 'clear',
    icon: '☀️', cond: 'Tropical Trade Winds', loc: 'Castaway Cay, Bahamas', shortLoc: 'CAY', isLive: false,
    daily: []
  },
  ak: {
    temp: 48, hi: 52, lo: 40, hum: 76, wind: 9, rain: 25,
    wmoCode: 2, conditionKind: 'cloudy',
    icon: '⛅', cond: 'Crisp Fjord Breeze', loc: 'Inside Passage, AK', shortLoc: 'AK', isLive: false,
    daily: []
  },
  sg: {
    temp: 84, hi: 88, lo: 78, hum: 78, wind: 8, rain: 30,
    wmoCode: 2, conditionKind: 'cloudy',
    icon: '⛅', cond: 'Warm Harbor Breeze', loc: 'Marina Bay, Singapore', shortLoc: 'SIN', isLive: false,
    daily: []
  }
};

weatherCache.orl.daily = buildFallbackDaily(79, 61, 15, 1);
weatherCache.ana.daily = buildFallbackDaily(72, 55, 5, 0);
weatherCache.hi.daily = buildFallbackDaily(84, 72, 15, 1);
weatherCache.sc.daily = buildFallbackDaily(71, 54, 10, 2);
weatherCache.vb.daily = buildFallbackDaily(79, 65, 15, 1);
weatherCache.cc.daily = buildFallbackDaily(83, 73, 15, 1);
weatherCache.ak.daily = buildFallbackDaily(52, 40, 25, 2);
weatherCache.sg.daily = buildFallbackDaily(88, 78, 30, 2);

export function getParkPackingTip(w) {
  if (!w) return '✨ Enjoy a magical day in the parks!';
  if (w.conditionKind === 'storm' || w.rain >= 55) {
    return '⛈️ High rain/storm chance — pack rain ponchos, quick-dry shoes & a ziplock for phones!';
  }
  if (w.conditionKind === 'rain' || w.rain >= 35) {
    return '🌂 Passing Florida shower possible — toss a compact umbrella or poncho in your park bag.';
  }
  if (w.hi >= 87) {
    return '☀️ Warm sunny park day — bring sunscreen, sunglasses, refillable water bottle & cooling towel!';
  }
  if (w.lo <= 55) {
    return '🧥 Crisp morning & fireworks evening — bring a cozy sweatshirt or light jacket for tonight!';
  }
  return '✨ Gorgeous park weather ahead — comfortable skies for rope drop through fireworks!';
}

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
  if (ov === 'dawn' || ov === 'morning' || ov === 'afternoon' || ov === 'dusk' || ov === 'night' || ov === 'day' || ov === 'golden' || ov === 'twilight') {
    return 'clear';
  }
  const park = PARKS[appState.resortParkIdx] || PARKS[0];
  return (weatherCache[park.region] || weatherCache.orl).conditionKind || 'clear';
}

export async function fetchAllWeather() {
  const eps = [
    {
      key: 'orl',
      loc: 'Lake Buena Vista, FL',
      shortLoc: 'ORL',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=28.3852&longitude=-81.5639&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    },
    {
      key: 'ana',
      loc: 'Anaheim, CA',
      shortLoc: 'ANA',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=33.8121&longitude=-117.9190&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    },
    {
      key: 'hi',
      loc: 'Ko Olina, Oʻahu, HI',
      shortLoc: 'HI',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=21.3396&longitude=-158.1257&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    },
    {
      key: 'sc',
      loc: 'Hilton Head Island, SC',
      shortLoc: 'HHI',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=32.2163&longitude=-80.7526&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    },
    {
      key: 'vb',
      loc: 'Vero Beach, FL',
      shortLoc: 'VB',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=27.7689&longitude=-80.4024&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    },
    {
      key: 'cc',
      loc: 'Castaway Cay, Bahamas',
      shortLoc: 'CAY',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=26.0825&longitude=-77.5378&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    },
    {
      key: 'ak',
      loc: 'Inside Passage, AK',
      shortLoc: 'AK',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=58.3019&longitude=-134.4197&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
    },
    {
      key: 'sg',
      loc: 'Marina Bay, Singapore',
      shortLoc: 'SIN',
      url: 'https://api.open-meteo.com/v1/forecast?latitude=1.2834&longitude=103.8607&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto'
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
        const daily = [];
        const times = Array.isArray(d.time) ? d.time : [];
        for (let i = 0; i < Math.min(5, times.length); i++) {
          const parts = String(times[i]).split('-');
          const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
          const dm = mapWmoCode(d.weather_code?.[i] ?? code, 1);
          daily.push({
            label: i === 0 ? 'Today' : dt.toLocaleDateString('en-US', { weekday: 'short' }),
            dateShort: dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            hi: Math.round(d.temperature_2m_max?.[i] ?? 78),
            lo: Math.round(d.temperature_2m_min?.[i] ?? 60),
            rain: Math.round(d.precipitation_probability_max?.[i] ?? 10),
            icon: dm.icon,
            cond: dm.cond
          });
        }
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
          isLive: true,
          daily: daily.length ? daily : weatherCache[ep.key].daily
        };
      } catch {}
    })
  );
  updateWeatherDisplays();
  window.dispatchEvent(new CustomEvent('resort:weather-updated'));
}

export function updateWeatherDisplays() {
  const homeResort = getEffectiveHomeResort(appState.settings.homeResort);
  let reg = 'orl';
  if (appState.currentView === 'resort') reg = PARKS[appState.resortParkIdx].region;
  else if (appState.currentView === 'parks') reg = PARKS[appState.parksTabIdx].region;
  else if (appState.currentView === 'riverside') reg = homeResort.region || 'orl';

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

  const por = weatherCache[homeResort.region || 'orl'] || weatherCache.orl;
  setText('porWeatherLocLabel', `Live Weather • ${por.loc}`);
  setText('porWeatherIcon', por.icon);
  setText('porWeatherTemp', `${por.temp}°F`);
  setText('porWeatherCond', por.cond);
  setText('porWeatherHiLo', `${por.hi}° / ${por.lo}°`);
  setText('porWeatherHum', `${por.hum}%`);
  setText('porWeatherWindRain', `${por.rain}% • ${por.wind} mph`);
}
