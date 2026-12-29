/**
 * Resort TV Magical Soundtrack Moods (Lyria Studio Orchestral & Acoustic MP3s)
 * Port Orleans - Riverside keeps its own dedicated ./port-orleans.mp3 untouched.
 */

export const RESORT_MOODS = [
  {
    id: 'auto',
    icon: '✨',
    name: 'Auto-Mood',
    short: 'Auto-Mood',
    subtitle: 'Shifts with Orlando time of day',
    url: null
  },
  {
    id: 'castle-dreams',
    icon: '🏰',
    name: 'Castle Dreams',
    short: 'Castle Dreams',
    subtitle: 'Deluxe Resort Lobby Orchestra',
    url: './assets/audio/moods/castle-dreams.mp3?v=20261228v11'
  },
  {
    id: 'sunny-morning',
    icon: '☀️',
    name: 'Sunny Florida Morning',
    short: 'Sunny Morning',
    subtitle: 'Acoustic Guitar, Piano & Flute',
    url: './assets/audio/moods/sunny-morning.mp3?v=20261228v11'
  },
  {
    id: 'seven-seas-sunset',
    icon: '🌅',
    name: 'Seven Seas Sunset',
    short: 'Seven Seas Sunset',
    subtitle: 'Grand Lobby Piano & Strings',
    url: './assets/audio/moods/seven-seas-sunset.mp3?v=20261228v11'
  },
  {
    id: 'starlight-lullaby',
    icon: '🌙',
    name: 'Starlight Lullaby',
    short: 'Starlight Lullaby',
    subtitle: 'Music Box, Celesta & Harp',
    url: './assets/audio/moods/starlight-lullaby.mp3?v=20261228v11'
  },
  {
    id: 'main-street-stroll',
    icon: '🎺',
    name: 'Main Street Bandstand',
    short: 'Main Street',
    subtitle: 'Vintage Ragtime Piano & Brass',
    url: './assets/audio/moods/main-street-stroll.mp3?v=20261228v11'
  },
  {
    id: 'classic-synth',
    icon: '🎹',
    name: 'Classic Synth Mixer',
    short: 'Synth Mixer',
    subtitle: 'Interactive 4-Channel Bandstand',
    url: null
  }
];

export function getMoodById(id) {
  return RESORT_MOODS.find((m) => m.id === id) || RESORT_MOODS[0];
}

export function getAutoMoodForOrlandoTime(now = new Date()) {
  let hour = now.getHours();
  let min = now.getMinutes();
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    }).formatToParts(now);
    const h = parts.find((p) => p.type === 'hour');
    const m = parts.find((p) => p.type === 'minute');
    if (h) hour = parseInt(h.value, 10) % 24;
    if (m) min = parseInt(m.value, 10);
  } catch {}

  const hm = hour + min / 60;
  if (hm >= 5.5 && hm < 11.0) return getMoodById('sunny-morning');
  if (hm >= 11.0 && hm < 16.5) return getMoodById('castle-dreams');
  if (hm >= 16.5 && hm < 21.0) return getMoodById('seven-seas-sunset');
  return getMoodById('starlight-lullaby');
}

export function resolveActiveMood(moodSetting = 'auto', now = new Date()) {
  if (!moodSetting || moodSetting === 'auto') {
    return getAutoMoodForOrlandoTime(now);
  }
  return getMoodById(moodSetting);
}
