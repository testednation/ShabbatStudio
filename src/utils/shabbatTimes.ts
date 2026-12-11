export interface ShabbatCity {
  id: string;
  label: string;
  hebrewLabel: string;
  geonameid: number;
  candleMinutesBeforeSunset: number;
}

export interface UpcomingShabbatInfo {
  cityLabel: string;
  parshaEnglish: string;
  parshaHebrew: string;
  hebrewDate: string;
  shabbatDateLabel: string;
  candleLighting: string;
  havdalah: string;
  fetchedAt: string;
  source: 'live' | 'cached' | 'offline-fallback';
}

export const SHABBAT_CITIES: ShabbatCity[] = [
  { id: 'jerusalem', label: 'Jerusalem', hebrewLabel: 'יְרוּשָׁלַיִם', geonameid: 281184, candleMinutesBeforeSunset: 40 },
  { id: 'new-york', label: 'New York / Crown Heights', hebrewLabel: 'נְיוּ יוֹרְק', geonameid: 5128581, candleMinutesBeforeSunset: 18 },
  { id: 'los-angeles', label: 'Los Angeles', hebrewLabel: 'לוֹס אַנְג׳לֶס', geonameid: 5368361, candleMinutesBeforeSunset: 18 },
  { id: 'tel-aviv', label: 'Tel Aviv', hebrewLabel: 'תֵּל אָבִיב', geonameid: 293397, candleMinutesBeforeSunset: 20 },
  { id: 'london', label: 'London', hebrewLabel: 'לוֹנְדוֹן', geonameid: 2643743, candleMinutesBeforeSunset: 18 },
  { id: 'paris', label: 'Paris', hebrewLabel: 'פָּרִיז', geonameid: 2988507, candleMinutesBeforeSunset: 18 },
  { id: 'miami', label: 'Miami', hebrewLabel: 'מַיָאמִי', geonameid: 4164138, candleMinutesBeforeSunset: 18 },
  { id: 'toronto', label: 'Toronto', hebrewLabel: 'טוֹרוֹנְטוֹ', geonameid: 6167865, candleMinutesBeforeSunset: 18 },
  { id: 'moscow', label: 'Moscow', hebrewLabel: 'מוֹסְקְבָה', geonameid: 524901, candleMinutesBeforeSunset: 18 },
  { id: 'chicago', label: 'Chicago', hebrewLabel: 'שִׁיקָגוֹ', geonameid: 4887398, candleMinutesBeforeSunset: 18 },
  { id: 'melbourne', label: 'Melbourne', hebrewLabel: 'מֶלְבּוּרְן', geonameid: 2158177, candleMinutesBeforeSunset: 18 },
  { id: 'safed', label: 'Safed (Tzfat)', hebrewLabel: 'צְפַת', geonameid: 293100, candleMinutesBeforeSunset: 30 }
];

const CACHE_KEY_PREFIX = 'zemiros_shabbat_times_v1_';
const CITY_PREF_KEY = 'zemiros_shabbat_city_v1';

export function getSavedShabbatCityId(): string {
  try {
    const saved = localStorage.getItem(CITY_PREF_KEY);
    if (saved && SHABBAT_CITIES.some((c) => c.id === saved)) return saved;
  } catch {
    // Ignore storage error
  }
  return 'new-york';
}

export function saveShabbatCityId(cityId: string): void {
  try {
    localStorage.setItem(CITY_PREF_KEY, cityId);
  } catch {
    // Ignore storage error
  }
}

function getNextSaturdayDate(): Date {
  const now = new Date();
  const day = now.getDay(); // 0=Sun..6=Sat
  const daysUntilSat = (6 - day + 7) % 7;
  const sat = new Date(now);
  sat.setDate(now.getDate() + daysUntilSat);
  return sat;
}

function formatShortDate(isoOrDate: string | Date): string {
  const d = typeof isoOrDate === 'string' ? new Date(isoOrDate) : isoOrDate;
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function extractTimeFromHebcalTitle(title: string): string {
  const idx = title.indexOf(':');
  if (idx >= 0) return title.slice(idx + 1).trim();
  return title.trim();
}

function buildOfflineFallback(cityLabel: string): UpcomingShabbatInfo {
  const sat = getNextSaturdayDate();
  let hebrewDate = 'שַׁבָּת קֹדֶשׁ';
  try {
    hebrewDate = new Intl.DateTimeFormat('he-IL-u-ca-hebrew', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(sat);
  } catch {
    // Fallback to static inscription
  }
  return {
    cityLabel,
    parshaEnglish: 'Shabbat Kodesh',
    parshaHebrew: 'שַׁבָּת קֹדֶשׁ',
    hebrewDate,
    shabbatDateLabel: `${formatShortDate(sat)} · ${cityLabel}`,
    candleLighting: '18 min before sunset',
    havdalah: 'After nightfall',
    fetchedAt: new Date().toISOString(),
    source: 'offline-fallback'
  };
}

interface HebcalItem {
  title?: string;
  category?: string;
  hebrew?: string;
  date?: string;
  hdate?: string;
}

interface HebcalResponse {
  location?: { title?: string; city?: string };
  items?: HebcalItem[];
}

function parseHebcalResponse(data: HebcalResponse, fallbackCityLabel: string): UpcomingShabbatInfo {
  const items = Array.isArray(data.items) ? data.items : [];
  const parshaItem =
    items.find((i) => i.category === 'parashat') ??
    items.find((i) => i.category === 'holiday' && Boolean(i.hebrew));
  const candlesItem = items.find((i) => i.category === 'candles');
  const havdalahItem = items.find((i) => i.category === 'havdalah');

  const cityLabel = data.location?.city || data.location?.title || fallbackCityLabel;
  const parshaEnglish = parshaItem?.title || 'Shabbat Kodesh';
  const parshaHebrew = parshaItem?.hebrew || 'שַׁבָּת קֹדֶשׁ';

  const satDate = parshaItem?.date || havdalahItem?.date || getNextSaturdayDate();
  const formattedDate = formatShortDate(satDate);

  let hebrewDate = parshaItem?.hdate || '';
  if (!hebrewDate) {
    try {
      const d = typeof satDate === 'string' ? new Date(satDate) : satDate;
      hebrewDate = new Intl.DateTimeFormat('he-IL-u-ca-hebrew', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(d);
    } catch {
      hebrewDate = 'לְכָבוֹד שַׁבָּת קֹדֶשׁ';
    }
  } else {
    // Convert Hebcal English hdate or keep paired with Hebrew Parsha
    try {
      const d = typeof satDate === 'string' ? new Date(satDate) : satDate;
      const heCal = new Intl.DateTimeFormat('he-IL-u-ca-hebrew', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(d);
      hebrewDate = heCal;
    } catch {
      // Keep hdate
    }
  }

  return {
    cityLabel,
    parshaEnglish,
    parshaHebrew,
    hebrewDate,
    shabbatDateLabel: `${formattedDate} · ${cityLabel}`,
    candleLighting: candlesItem?.title
      ? extractTimeFromHebcalTitle(candlesItem.title)
      : 'Check local zmanim',
    havdalah: havdalahItem?.title
      ? extractTimeFromHebcalTitle(havdalahItem.title)
      : 'Check local zmanim',
    fetchedAt: new Date().toISOString(),
    source: 'live'
  };
}

export async function fetchUpcomingShabbat(cityId: string): Promise<UpcomingShabbatInfo> {
  const city = SHABBAT_CITIES.find((c) => c.id === cityId) ?? SHABBAT_CITIES[1];
  const cacheKey = `${CACHE_KEY_PREFIX}${city.id}`;

  // Check fresh cache (within 6 hours)
  try {
    const raw = localStorage.getItem(cacheKey);
    if (raw) {
      const parsed = JSON.parse(raw) as UpcomingShabbatInfo;
      const ageMs = Date.now() - new Date(parsed.fetchedAt).getTime();
      if (ageMs >= 0 && ageMs < 6 * 60 * 60 * 1000) {
        return { ...parsed, source: 'cached' };
      }
    }
  } catch {
    // Ignore cache error
  }

  try {
    const url = `https://www.hebcal.com/shabbat?cfg=json&geonameid=${city.geonameid}&M=on&b=${city.candleMinutesBeforeSunset}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Hebcal unavailable');
    const data = (await res.json()) as HebcalResponse;
    const info = parseHebcalResponse(data, city.label);
    try {
      localStorage.setItem(cacheKey, JSON.stringify(info));
    } catch {
      // Ignore storage error
    }
    return info;
  } catch {
    // Fall back to cached entry of any age, or offline Hebrew calendar fallback
    try {
      const raw = localStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as UpcomingShabbatInfo;
        return { ...parsed, source: 'cached' };
      }
    } catch {
      // Ignore
    }
    return buildOfflineFallback(city.label);
  }
}

export async function fetchUpcomingShabbatByCoords(
  latitude: number,
  longitude: number
): Promise<UpcomingShabbatInfo> {
  const tzid = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York';
  try {
    const url = `https://www.hebcal.com/shabbat?cfg=json&latitude=${latitude.toFixed(
      4
    )}&longitude=${longitude.toFixed(4)}&tzid=${encodeURIComponent(tzid)}&M=on&b=18`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Hebcal geo unavailable');
    const data = (await res.json()) as HebcalResponse;
    return parseHebcalResponse(data, 'Local Location');
  } catch {
    return buildOfflineFallback('Local Location');
  }
}
