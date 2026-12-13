import {
  BentcherConfig,
  DisplayLanguage,
  LiturgyBlock,
  MealCategory,
  MelodyArrangement,
  NusachId,
  TransliterationStyle,
  ZemiraSong
} from '../types/zemirot';
import {
  latinToRussianTranslit,
  toAshkenaziEnglishTranslit
} from '../utils/transliteration';
import { SIMCHA_AND_HOLIDAY_LITURGY } from './nusachLiturgy';
import { CHABAD_NIGGUNIM } from './zemirotChabad';
import {
  LITURGY_RUSSIAN_TRANSLATIONS,
  SONG_RUSSIAN_TRANSLATIONS
} from './russianTranslations';
import { FRIDAY_NIGHT_ZEMIROT } from './zemirotPart1';
import { DAY_AND_LATE_ZEMIROT, TABLE_LITURGY_BLOCKS as RAW_LITURGY_BLOCKS } from './zemirotPart2';
import { SEPHARDIC_AND_YEMENITE_ZEMIROT } from './zemirotSephardicYemenite';
import { CHAGIM_AND_LIFECYCLE_SONGS } from './zemirotHolidays';
import { EXPANDED_SHABBAT_AND_PIYYUT_SONGS } from './zemirotExpandedPart1';
import { EXPANDED_CHABAD_AND_FAMILY_SONGS } from './zemirotExpandedPart2';

const EXTRA_MELODIES_BY_SONG: Record<string, MelodyArrangement[]> = {
  'shalom-aleichem': [
    {
      id: 'shalom-carlebach',
      title: 'Carlebach Joyful Setting',
      tradition: 'Neo-Chassidic / Contemporary Table',
      composerNote: 'Buoyant, soaring minor-to-major Shabbat table melody popularized by Rabbi Shlomo Carlebach.',
      tempoBpm: 112,
      timeSignature: '4/4',
      keySignature: 'E Minor',
      instrumentProfile: 'warm-piano',
      notes: [
        { pitch: 'E4', beats: 1, bass: 'E2' },
        { pitch: 'G4', beats: 1, bass: 'E2' },
        { pitch: 'B4', beats: 1.5, bass: 'E2' },
        { pitch: 'A4', beats: 0.5 },
        { pitch: 'G4', beats: 1, bass: 'G2' },
        { pitch: 'F#4', beats: 1, bass: 'B2' },
        { pitch: 'E4', beats: 2, bass: 'E2' },
        { pitch: 'G4', beats: 1, bass: 'G2' },
        { pitch: 'B4', beats: 1, bass: 'G2' },
        { pitch: 'D5', beats: 1.5, bass: 'D2' },
        { pitch: 'C5', beats: 0.5 },
        { pitch: 'B4', beats: 1, bass: 'E2' },
        { pitch: 'A4', beats: 1, bass: 'A2' },
        { pitch: 'B4', beats: 2, bass: 'B2' }
      ]
    },
    {
      id: 'shalom-chabad',
      title: 'Chabad Lubavitch Waltz',
      tradition: 'Chabad-Lubavitch',
      composerNote: 'Warm, unhurried 3/4 Chassidic melody sung standing around the candlelit table before Kiddush.',
      tempoBpm: 90,
      timeSignature: '3/4',
      keySignature: 'D Minor',
      instrumentProfile: 'cantorial-strings',
      notes: [
        { pitch: 'A4', beats: 1, bass: 'D2' },
        { pitch: 'F4', beats: 2, bass: 'D2' },
        { pitch: 'G4', beats: 1, bass: 'G2' },
        { pitch: 'A4', beats: 2, bass: 'A2' },
        { pitch: 'Bb4', beats: 1, bass: 'G2' },
        { pitch: 'A4', beats: 1, bass: 'D2' },
        { pitch: 'G4', beats: 1, bass: 'C3' },
        { pitch: 'F4', beats: 2, bass: 'F2' },
        { pitch: 'E4', beats: 1, bass: 'A2' },
        { pitch: 'D4', beats: 3, bass: 'D2' }
      ]
    }
  ],
  'lecha-dodi': [
    {
      id: 'lecha-dodi-carlebach',
      title: 'Carlebach Dancing Niggun',
      tradition: 'Jerusalem / Contemporary',
      composerNote: 'Ecstatic, rhythmic Kabbalat Shabbat melody sung in circles across Jerusalem and campuses worldwide.',
      tempoBpm: 118,
      timeSignature: '4/4',
      keySignature: 'D Minor',
      instrumentProfile: 'warm-piano',
      notes: [
        { pitch: 'D4', beats: 1, bass: 'D2' },
        { pitch: 'F4', beats: 1, bass: 'D2' },
        { pitch: 'A4', beats: 1, bass: 'A2' },
        { pitch: 'A4', beats: 1 },
        { pitch: 'Bb4', beats: 1, bass: 'G2' },
        { pitch: 'A4', beats: 1, bass: 'D2' },
        { pitch: 'G4', beats: 1, bass: 'C3' },
        { pitch: 'F4', beats: 1, bass: 'F2' },
        { pitch: 'E4', beats: 1, bass: 'A2' },
        { pitch: 'F4', beats: 1, bass: 'D2' },
        { pitch: 'G4', beats: 1, bass: 'G2' },
        { pitch: 'E4', beats: 1, bass: 'A2' },
        { pitch: 'D4', beats: 2, bass: 'D2' }
      ]
    }
  ],
  'yedid-nefesh': [
    {
      id: 'yedid-chabad-dveikus',
      title: 'Chabad Twilight Dveikus',
      tradition: 'Chabad-Lubavitch',
      composerNote: 'Slow, deeply contemplative Seudah Shlishit melody opening the heart as twilight gathers.',
      tempoBpm: 72,
      timeSignature: '4/4',
      keySignature: 'C Minor',
      instrumentProfile: 'cantorial-strings',
      notes: [
        { pitch: 'C4', beats: 1.5, bass: 'C2' },
        { pitch: 'Eb4', beats: 0.5 },
        { pitch: 'G4', beats: 2, bass: 'C2' },
        { pitch: 'Ab4', beats: 1, bass: 'F2' },
        { pitch: 'G4', beats: 1, bass: 'C2' },
        { pitch: 'F4', beats: 1, bass: 'F2' },
        { pitch: 'Eb4', beats: 1, bass: 'Eb2' },
        { pitch: 'D4', beats: 2, bass: 'G2' },
        { pitch: 'C4', beats: 2, bass: 'C2' }
      ]
    }
  ],
  'nyet-nyet-nikavo': [
    {
      id: 'nyet-nikavo-soulful',
      title: 'Soulful Farbrengen Sing-Along',
      tradition: 'Chabad Table Slow-to-Fast',
      composerNote: 'A warm, deliberate opening pace before accelerating into clapping joy.',
      tempoBpm: 96,
      timeSignature: '4/4',
      keySignature: 'E Minor',
      instrumentProfile: 'chamber-harp',
      notes: [
        { pitch: 'B4', beats: 1, bass: 'E2' },
        { pitch: 'B4', beats: 0.5 },
        { pitch: 'A4', beats: 0.5 },
        { pitch: 'G4', beats: 1, bass: 'E2' },
        { pitch: 'F#4', beats: 1, bass: 'B2' },
        { pitch: 'E4', beats: 2, bass: 'E2' },
        { pitch: 'G4', beats: 1, bass: 'G2' },
        { pitch: 'A4', beats: 1, bass: 'A2' },
        { pitch: 'B4', beats: 2, bass: 'B2' },
        { pitch: 'G4', beats: 1, bass: 'E2' },
        { pitch: 'F#4', beats: 1, bass: 'B2' },
        { pitch: 'E4', beats: 2, bass: 'E2' }
      ]
    }
  ],
  'eliyahu-hanavi': [
    {
      id: 'eliyahu-sephardic-farewell',
      title: 'Sephardic Havdalah Chorus',
      tradition: 'Sephardic & Jerusalem',
      composerNote: 'Bright, festive Motza’ei Shabbat cadence welcoming the new week with optimism.',
      tempoBpm: 108,
      timeSignature: '4/4',
      keySignature: 'G Minor',
      instrumentProfile: 'andalusian-oud',
      notes: [
        { pitch: 'G4', beats: 1, bass: 'G2' },
        { pitch: 'A4', beats: 1, bass: 'D2' },
        { pitch: 'Bb4', beats: 1, bass: 'G2' },
        { pitch: 'C5', beats: 1, bass: 'C3' },
        { pitch: 'D5', beats: 2, bass: 'G2' },
        { pitch: 'C5', beats: 1, bass: 'C3' },
        { pitch: 'Bb4', beats: 1, bass: 'Eb2' },
        { pitch: 'A4', beats: 1, bass: 'D2' },
        { pitch: 'G4', beats: 2, bass: 'G2' }
      ]
    }
  ]
};

const ALSO_CHABAD_IDS = new Set([
  'shalom-aleichem',
  'eishet-chayil',
  'lecha-dodi',
  'yedid-nefesh',
  'mizmor-ledavid',
  'bnei-heichala',
  'eliyahu-hanavi'
]);

const RAW_SONGS: ZemiraSong[] = [
  ...FRIDAY_NIGHT_ZEMIROT,
  ...DAY_AND_LATE_ZEMIROT,
  ...SEPHARDIC_AND_YEMENITE_ZEMIROT,
  ...CHABAD_NIGGUNIM,
  ...CHAGIM_AND_LIFECYCLE_SONGS,
  ...EXPANDED_SHABBAT_AND_PIYYUT_SONGS,
  ...EXPANDED_CHABAD_AND_FAMILY_SONGS
];

export const ZEMIROT_CATALOG: ZemiraSong[] = RAW_SONGS.map((song) => {
  const ru = SONG_RUSSIAN_TRANSLATIONS[song.id];
  const traditions =
    ALSO_CHABAD_IDS.has(song.id) && !song.traditions.includes('chabad')
      ? [...song.traditions, 'chabad' as const]
      : song.traditions;
  const isNonHebrew =
    song.language === 'Russian / Ukrainian' ||
    song.language === 'Russian & Hebrew' ||
    song.language === 'Wordless Niggun (Dveikus)';

  const extraMelodies = EXTRA_MELODIES_BY_SONG[song.id] ?? [];

  return {
    ...song,
    traditions,
    melodies: [...song.melodies, ...extraMelodies],
    russianTitle: song.russianTitle ?? ru?.russianTitle,
    russianSubtitle: song.russianSubtitle ?? ru?.russianSubtitle,
    russianHistoryLead: song.russianHistoryLead ?? ru?.russianHistoryLead,
    russianTableCustom: song.russianTableCustom ?? ru?.russianTableCustom,
    stanzas: song.stanzas.map((stanza, idx) => ({
      ...stanza,
      ashkenaziTransliteration:
        stanza.ashkenaziTransliteration ??
        stanza.transliteration.map((line, lineIdx) =>
          toAshkenaziEnglishTranslit(line, stanza.hebrew[lineIdx], isNonHebrew)
        ),
      russianTransliteration:
        stanza.russianTransliteration ??
        stanza.transliteration.map((line) => latinToRussianTranslit(line)),
      russian: stanza.russian ?? ru?.stanzas[idx]
    }))
  };
});

export const TABLE_LITURGY_BLOCKS: LiturgyBlock[] = [
  ...RAW_LITURGY_BLOCKS.map((block) => {
    const ru = LITURGY_RUSSIAN_TRANSLATIONS[block.id];
    return {
      ...block,
      category: 'shabbat' as const,
      ashkenaziTransliteration: block.transliteration.map((line, i) =>
        toAshkenaziEnglishTranslit(line, block.hebrew[i], false)
      ),
      russianTransliteration: block.transliteration.map((line) => latinToRussianTranslit(line)),
      russianTitle: ru?.russianTitle,
      russian: ru?.russian
    };
  }),
  ...SIMCHA_AND_HOLIDAY_LITURGY
];

export const EDITORIAL_IMAGES = {
  heroTable: '/src/assets/images/hero_shabbat_table_1796856000327.jpg',
  fridayNight: '/src/assets/images/meal_friday_night_1796856000644.jpg',
  shabbatDay: '/src/assets/images/meal_shabbat_day_1796856012004.jpg'
};

export interface MealSectionInfo {
  id: MealCategory;
  number: string;
  label: string;
  russianLabel: string;
  hebrewLabel: string;
  timeNote: string;
  russianTimeNote: string;
  description: string;
  russianDescription: string;
}

export const MEAL_SECTIONS: MealSectionInfo[] = [
  {
    id: 'friday-night',
    number: '01',
    label: 'Friday Night',
    russianLabel: 'Вечер Шаббата',
    hebrewLabel: 'לֵיל שַׁבָּת',
    timeNote: 'Candlelight & First Meal',
    russianTimeNote: 'Свечи и первая трапеза',
    description:
      'Hymns and Chabad niggunim welcoming the Sabbath angels and Bride across Ashkenazi, Sephardic, Yemenite, and Lubavitch tables.',
    russianDescription:
      'Субботние гимны и хабадские нигуны, встречающие Царицу Субботу в ашкеназских, сефардских, йеменских и любавичских домах.'
  },
  {
    id: 'shabbat-day',
    number: '02',
    label: 'Shabbat Day',
    russianLabel: 'День Шаббата',
    hebrewLabel: 'יוֹם שַׁבָּת',
    timeNote: 'Midday Festive Table',
    russianTimeNote: 'Дневная праздничная трапеза',
    description:
      'Golden Age Spanish poetry, Rhineland ballads, Babylonian pizmonim, Yemenite Diwan songs, and lively Chabad farbrengen melodies.',
    russianDescription:
      'Поэзия Золотого века Испании, ашкеназские гимны, вавилонские пиюты, йеменский Диван и любимые хабадские нигуны.'
  },
  {
    id: 'seudah-shlishit',
    number: '03',
    label: 'Seudah Shlishit',
    russianLabel: 'Сеуда Шлишит (Третья трапеза)',
    hebrewLabel: 'סְעוּדָה שְׁלִישִׁית',
    timeNote: 'Twilight & Third Meal',
    russianTimeNote: 'Сумерки и третья трапеза',
    description:
      'Intimate mystical songs of Safed, Psalm 23, Shabazi’s twilight nashid, and Chabad dveikus melodies including Arba Bavot and Shamil.',
    russianDescription:
      'Проникновенные мистические гимны Цфата, Псалом 23, йеменский нашид и глубокие хабадские нигуны — Арба Бавот и Шамиль.'
  },
  {
    id: 'motzaei-shabbat',
    number: '04',
    label: 'Motza’ei Shabbat',
    russianLabel: 'Моцаэй Шаббат (Исход Субботы)',
    hebrewLabel: 'מוֹצָאֵי שַׁבָּת',
    timeNote: 'Havdalah & Melaveh Malkah',
    russianTimeNote: 'Авдала и Мелаве Малка',
    description:
      'Ashkenazi, Sephardic, Yemenite, and Chabad Melaveh Malkah farewell songs ushering in a blessed week.',
    russianDescription:
      'Ашкеназские, сефардские, йеменские и хабадские песни проводов Субботы с пожеланием доброй недели — Шавуа тов!'
  },
  {
    id: 'chagim-simcha',
    number: '05',
    label: 'Chagim & Lifecycle',
    russianLabel: 'Праздники и Симха',
    hebrewLabel: 'חַגִּים וּשְׂמָחוֹת',
    timeNote: 'Pesach, Chanukah, High Holidays & Weddings',
    russianTimeNote: 'Песах, Ханука, праздники и свадьбы',
    description:
      'Festival and lifecycle table anthems: Dayenu, Chad Gadya, Echad Mi Yodea, Ma’oz Tzur, Achat Sha’alti, and Siman Tov u’Mazal Tov.',
    russianDescription:
      'Праздничные и свадебные песни: Даену, Хад Гадья, Эхад ми йодеа, Маоз Цур, Ахат Шаалти и Симан Тов у-Мазал Тов.'
  }
];

export const DEFAULT_BENTCHER: BentcherConfig = {
  id: 'default-family-bentcher',
  name: 'Our Shabbat Table Edition',
  title: 'Zemirot & Birkat HaMazon',
  hebrewTitle: 'זְמִירוֹת שַׁבָּת וּבִרְכַּת הַמָּזוֹן',
  occasion: 'Shabbat Family Table Edition',
  dateLabel: 'Jerusalem & Home',
  hebrewDate: 'לְכָבוֹד שַׁבָּת קֹדֶשׁ',
  dedicationHeading: 'Welcome to Our Table',
  dedicationText:
    'May this table forever be a place of unhurried conversation, shared melody, gratitude, and peace for family and guests alike.',
  monogramLetters: 'SZ',
  theme: 'jerusalem-stone',
  emblem: 'candlesticks',
  nusach: 'ashkenaz',
  printFormat: 'a5-single',
  includeBackCoverQr: true,
  layoutMode: 'parallel',
  fontSize: 'standard',
  translationLanguage: 'en',
  transliterationStyle: 'english',
  showHebrew: true,
  showTransliteration: true,
  showTranslation: true,
  showHistoryNotes: true,
  showKidsPrompts: false,
  includedLiturgyIds: ['kiddush-friday', 'motzi-blessings', 'shir-hamaalot', 'birkat-hamazon'],
  selectedSongIds: [
    'shalom-aleichem',
    'eishet-chayil',
    'yah-ribbon',
    'tzur-mishelo',
    'dror-yikra',
    'yedid-nefesh',
    'eliyahu-hanavi'
  ],
  customSongs: [],
  updatedAt: new Date().toISOString()
};

export interface BentcherPreset {
  id: string;
  label: string;
  description: string;
  category?: 'tradition' | 'simcha';
  liturgyIds: string[];
  songIds: string[];
  nusach?: NusachId;
  translationLanguage?: DisplayLanguage;
  transliterationStyle?: TransliterationStyle;
  coverOverrides?: Partial<Pick<BentcherConfig, 'title' | 'hebrewTitle' | 'occasion' | 'dedicationHeading' | 'dedicationText'>>;
}

export const BENTCHER_PRESETS: BentcherPreset[] = [
  {
    id: 'classic-family',
    label: 'Classic Family Table',
    description: 'Beloved universal favorites across Friday night, Shabbat day, twilight, and Havdalah.',
    liturgyIds: ['kiddush-friday', 'motzi-blessings', 'shir-hamaalot', 'birkat-hamazon'],
    songIds: [
      'shalom-aleichem',
      'eishet-chayil',
      'yah-ribbon',
      'tzur-mishelo',
      'dror-yikra',
      'yedid-nefesh',
      'eliyahu-hanavi'
    ],
    translationLanguage: 'en',
    transliterationStyle: 'english'
  },
  {
    id: 'chabad-farbrengen',
    label: 'Chabad Shabbat & Farbrengen',
    description: 'Alter Rebbe’s Arba Bavot, Nyet Nyet Nikavo, Tzama Lecha Nafshi, Shamil, and Melaveh Malkah.',
    liturgyIds: ['kiddush-friday', 'motzi-blessings', 'kiddush-day', 'shir-hamaalot', 'birkat-hamazon', 'havdalah-blessings'],
    songIds: [
      'shalom-aleichem',
      'nyet-nyet-nikavo',
      'stav-ya-pitu',
      'padah-beshalom',
      'asader-liseudata',
      'tzama-lecha-nafshi',
      'arba-bavot',
      'niggun-shamil',
      'bnei-heichala',
      'nye-zhuritsi-chloptsi'
    ],
    translationLanguage: 'en',
    transliterationStyle: 'ashkenazi'
  },
  {
    id: 'russian-chabad',
    label: 'Шаббатний бенчер (Русский / Chabad)',
    description: 'Издание на иврите и русском языке с хабадскими нигунами, транслитерацией, Кидушем и Биркат а-Мазон.',
    liturgyIds: ['kiddush-friday', 'motzi-blessings', 'kiddush-day', 'shir-hamaalot', 'birkat-hamazon', 'havdalah-blessings'],
    songIds: [
      'shalom-aleichem',
      'lecha-dodi',
      'nyet-nyet-nikavo',
      'stav-ya-pitu',
      'tzama-lecha-nafshi',
      'asader-liseudata',
      'arba-bavot',
      'niggun-shamil',
      'nye-zhuritsi-chloptsi'
    ],
    translationLanguage: 'ru',
    transliterationStyle: 'english-russian',
    nusach: 'ari',
    coverOverrides: {
      title: 'Змирот Шаббат и Нигуним',
      occasion: 'Семейное субботнее издание · Хабад',
      dedicationHeading: 'Добро пожаловать за наш стол',
      dedicationText:
        'Да наполнится этот дом светом Шаббата, теплом хасидской мелодии, миром и благословением для всей семьи и гостей.'
    }
  },
  {
    id: 'wedding-sheva-brachot',
    label: 'Wedding & Sheva Brachot Kit',
    category: 'simcha',
    description: 'Complete Seven Wedding Blessings with joyful chatan & kalah zemirot and Chabad niggunim.',
    liturgyIds: ['motzi-blessings', 'shir-hamaalot', 'birkat-hamazon', 'sheva-brachot'],
    songIds: ['lecha-dodi', 'shalom-aleichem', 'nyet-nyet-nikavo', 'dror-yikra', 'ahavat-hadassah', 'yedid-nefesh'],
    nusach: 'ashkenaz',
    coverOverrides: {
      title: 'Sheva Brachot & Birkat HaMazon',
      hebrewTitle: 'שֶׁבַע בְּרָכוֹת וּזְמִירוֹת',
      occasion: 'Wedding & Sheva Brachot Celebration',
      dedicationHeading: 'Mazal Tov to the Bride & Groom',
      dedicationText:
        'May your home forever resound with joy, gladness, Torah, kindness, and the melody of Shabbat peace.'
    }
  },
  {
    id: 'bar-bat-mitzvah',
    label: 'Bar / Bat Mitzvah Shabbat Kit',
    category: 'simcha',
    description: 'Festive Friday night, Shabbat lunch, and Havdalah edition tailored for a B’nai Mitzvah weekend.',
    liturgyIds: ['kiddush-friday', 'motzi-blessings', 'kiddush-day', 'shir-hamaalot', 'birkat-hamazon', 'havdalah-blessings'],
    songIds: ['shalom-aleichem', 'lecha-dodi', 'yismach-moshe', 'yom-zeh-leyisrael', 'dror-yikra', 'tzur-mishelo', 'oseh-shalom', 'eliyahu-hanavi'],
    nusach: 'ashkenaz',
    coverOverrides: {
      title: 'B’nai Mitzvah Shabbat Bentcher',
      hebrewTitle: 'זְמִירוֹת לְשַׁבַּת שִׂמְחָה',
      occasion: 'Bar / Bat Mitzvah Shabbaton',
      dedicationHeading: 'Thank You for Celebrating With Us',
      dedicationText:
        'We are deeply grateful to share this milestone Shabbat with family and dear friends gathered around our table.'
    }
  },
  {
    id: 'brit-simchat-bat',
    label: 'Brit Milah & Simchat Bat Kit',
    category: 'simcha',
    description: 'Includes newborn HaRachaman blessings alongside Yevarechecha & Hamalach HaGoel.',
    liturgyIds: ['motzi-blessings', 'shir-hamaalot', 'birkat-hamazon', 'brit-simchat-bat'],
    songIds: ['yevarechecha', 'shalom-aleichem', 'bar-yochai', 'dror-yikra', 'hinei-mah-tov', 'yedid-nefesh'],
    nusach: 'sefard',
    coverOverrides: {
      title: 'Welcome & Blessing Edition',
      hebrewTitle: 'בְּרִית מִילָה וְשִׂמְחַת בַּת',
      occasion: 'Welcoming a New Soul · Simcha Edition',
      dedicationHeading: 'With Gratitude for New Life',
      dedicationText:
        'May this child grow in Torah, love, wisdom, and generous deeds—bringing light to family and world.'
    }
  },
  {
    id: 'rosh-chodesh-yomtov',
    label: 'Rosh Chodesh & Yom Tov Kit',
    category: 'simcha',
    description: 'Includes Ya’aleh VeYavo and Al HaNissim Birkat HaMazon inserts with celebratory songs.',
    liturgyIds: ['kiddush-friday', 'motzi-blessings', 'shir-hamaalot', 'birkat-hamazon', 'yaaleh-veyavo', 'al-hanissim'],
    songIds: ['shalom-aleichem', 'menuchah-vesimchah', 'padah-beshalom', 'tzama-lecha-nafshi', 'im-ninalu', 'el-eliyahu'],
    nusach: 'ari',
    coverOverrides: {
      title: 'Shabbat, Rosh Chodesh & Yom Tov',
      hebrewTitle: 'זְמִירוֹת לְשַׁבָּת וְיוֹם טוֹב',
      occasion: 'Festive Holiday & Rosh Chodesh Edition',
      dedicationHeading: 'Chodesh Tov & Chag Sameach',
      dedicationText:
        'Prepared for festive meals throughout the Jewish calendar with Ya’aleh VeYavo, Al HaNissim, and table melodies.'
    }
  },
  {
    id: 'pesach-seder-kit',
    label: 'Pesach Seder & Songs Kit',
    category: 'simcha',
    description: 'Four Questions (Ma Nishtana), Dayenu, Adir Hu, Chad Gadya, Echad Mi Yodea, and festive Birkat HaMazon.',
    liturgyIds: ['pesach-ma-nishtana', 'birkat-hamazon', 'yaaleh-veyavo'],
    songIds: ['dayenu', 'adir-hu', 'echad-mi-yodea', 'chad-gadya', 'siman-tov-od-yishama'],
    nusach: 'ashkenaz',
    coverOverrides: {
      title: 'Pesach Seder Songs & Blessings',
      hebrewTitle: 'שִׁירֵי לֵיל הַסֵּדֶר',
      occasion: 'Chag HaPesach · Family Seder Edition',
      dedicationHeading: 'Chag Pesach Kasher VeSameach',
      dedicationText:
        'From the Four Questions to Chad Gadya, may our Seder table overflow with curiosity, freedom, and joyful melody.'
    }
  },
  {
    id: 'chanukah-lights-kit',
    label: 'Chanukah Lights & Latke Table Kit',
    category: 'simcha',
    description: 'Menorah candle-lighting blessings, Al HaNissim, Ma’oz Tzur, and joyful Chabad niggunim.',
    liturgyIds: ['chanukah-blessings', 'al-hanissim', 'birkat-hamazon'],
    songIds: ['maoz-tzur', 'nyet-nyet-nikavo', 'ufaratzta', 'siman-tov-od-yishama'],
    nusach: 'ari',
    coverOverrides: {
      title: 'Chanukah Lights & Table Melodies',
      hebrewTitle: 'נֵרוֹת חֲנֻכָּה וּזְמִירוֹת',
      occasion: 'Festival of Lights · Eight Nights Edition',
      dedicationHeading: 'Chanukah Sameach',
      dedicationText:
        'May the light of the menorah brighten our home with gratitude, warmth, and song throughout the year.'
    }
  },
  {
    id: 'purim-seudah-kit',
    label: 'Purim Seudah & Simcha Kit',
    category: 'simcha',
    description: 'Shoshanat Yaakov, Al HaNissim, Ufaratzta, and Rostov joy niggunim for the Purim feast.',
    liturgyIds: ['motzi-blessings', 'birkat-hamazon', 'al-hanissim'],
    songIds: ['shoshanat-yaakov', 'ufaratzta', 'niggun-simchah-rostov', 'hinei-mah-tov', 'siman-tov-od-yishama'],
    nusach: 'ari',
    coverOverrides: {
      title: 'Purim Seudah Songs & Blessings',
      hebrewTitle: 'שׁוֹשַׁנַּת יַעֲקֹב וּבִרְכַּת הַמָּזוֹן',
      occasion: 'Purim Feast · Chag Purim Sameach',
      dedicationHeading: 'Chag Purim Sameach!',
      dedicationText:
        'May gladness, light, friendship, and open-hearted joy fill our table on Purim and every day of the year.'
    }
  },
  {
    id: 'sephardic-mizrahi',
    label: 'Sephardic & Mizrahi Table',
    description: 'Safed, Andalusian, Moroccan, and Babylonian classics from Lecha Dodi to El Eliyahu.',
    nusach: 'edot-hamizrach',
    liturgyIds: ['kiddush-friday', 'motzi-blessings', 'kiddush-day', 'shir-hamaalot', 'birkat-hamazon', 'havdalah-blessings'],
    songIds: [
      'lecha-dodi',
      'bar-yochai',
      'yah-ribbon',
      'yom-zeh-leyisrael',
      'ki-eshmerah',
      'yom-hashabbat-ein-kamohu',
      'yedid-nefesh',
      'el-eliyahu'
    ]
  },
  {
    id: 'yemenite-diwan',
    label: 'Yemenite Diwan Shabbat',
    description: 'Shabazi, Saadia ben Amram, and classic Yemenite shira & nashid table melodies.',
    nusach: 'edot-hamizrach',
    liturgyIds: ['kiddush-friday', 'motzi-blessings', 'kiddush-day', 'birkat-hamazon', 'havdalah-blessings'],
    songIds: [
      'abarech-et-shem-hael',
      'yah-ribbon',
      'dror-yikra',
      'ahavat-hadassah',
      'sapri-tama',
      'im-ninalu',
      'tsuri-goali-yah'
    ]
  },
  {
    id: 'full-anthology',
    label: 'Complete All-Tradition Anthology',
    description: 'Every Ashkenazi, Sephardic, Yemenite, and Chabad selection across all four Shabbat moments.',
    liturgyIds: [
      'kiddush-friday',
      'motzi-blessings',
      'kiddush-day',
      'shir-hamaalot',
      'birkat-hamazon',
      'havdalah-blessings'
    ],
    songIds: ZEMIROT_CATALOG.map((s) => s.id)
  }
];
