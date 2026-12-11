export type MealCategory =
  | 'friday-night'
  | 'shabbat-day'
  | 'seudah-shlishit'
  | 'motzaei-shabbat'
  | 'chagim-simcha';

export type TraditionCategory = 'ashkenazi' | 'sephardic' | 'yemenite' | 'chabad';

export type DisplayLanguage = 'en' | 'ru' | 'he';

export type TransliterationStyle = 'english' | 'ashkenazi' | 'russian' | 'english-russian';

export type NusachId = 'ashkenaz' | 'sefard' | 'ari' | 'edot-hamizrach';

export type PrintFormatId = 'a5-single' | 'booklet-2up';

export type CoverImageStyle = 'archival-duotone' | 'warm-sepia' | 'original';

export interface SongStanza {
  number: number;
  label?: string;
  acrosticLetter?: string;
  hebrew: string[];
  transliteration: string[];
  ashkenaziTransliteration?: string[];
  russianTransliteration?: string[];
  translation: string[];
  russian?: string[];
  isRefrain?: boolean;
}

export interface MelodyNote {
  /** Note name such as "D4", "F4", "A4", or "R" for rest */
  pitch: string;
  /** Duration in beats (quarter note = 1) */
  beats: number;
  /** Optional warm harmony / bass note played simultaneously */
  bass?: string;
}

export interface MelodyArrangement {
  id: string;
  title: string;
  tradition: string;
  composerNote: string;
  tempoBpm: number;
  timeSignature: string;
  keySignature: string;
  instrumentProfile: 'chamber-harp' | 'cantorial-strings' | 'andalusian-oud' | 'warm-piano';
  notes: MelodyNote[];
}

export interface CommunityMelody {
  id: string;
  songId: string;
  ownerId: string;
  ownerName: string;
  title: string;
  tradition: string;
  communityOrigin: string;
  composerNote: string;
  tempoBpm: number;
  timeSignature: string;
  keySignature: string;
  instrumentProfile: 'chamber-harp' | 'cantorial-strings' | 'andalusian-oud' | 'warm-piano';
  notes: MelodyNote[];
  createdAt: string;
}

export interface ZemiraSong {
  id: string;
  catalogNumber: string;
  title: string;
  hebrewTitle: string;
  englishSubtitle: string;
  russianTitle?: string;
  russianSubtitle?: string;
  meal: MealCategory;
  mealLabel: string;
  traditions: TraditionCategory[];
  traditionLabel: string;
  author: string;
  era: string;
  origin: string;
  language:
    | 'Hebrew'
    | 'Aramaic'
    | 'Hebrew & Aramaic'
    | 'Hebrew & Judeo-Arabic'
    | 'Russian & Hebrew'
    | 'Russian / Ukrainian'
    | 'Wordless Niggun (Dveikus)';
  acrostic?: string;
  meterNote: string;
  pullQuote: string;
  historyLead: string;
  historyBody: string[];
  tableCustom: string;
  russianHistoryLead?: string;
  russianHistoryBody?: string[];
  russianTableCustom?: string;
  stanzas: SongStanza[];
  melodies: MelodyArrangement[];
}

export interface UserRecording {
  id: string;
  songId: string;
  title: string;
  performer: string;
  createdAt: string;
  durationSec: number;
  mimeType: string;
  /** Base64 data URL or IndexedDB key reference */
  storageKey: string;
}

export interface LiturgyNusachVariant {
  nusachNote: string;
  hebrew: string[];
  transliteration: string[];
  ashkenaziTransliteration?: string[];
  russianTransliteration?: string[];
  translation: string[];
  russian?: string[];
}

export interface LiturgyBlock {
  id: string;
  title: string;
  russianTitle?: string;
  hebrewTitle: string;
  mealLabel: string;
  category?: 'shabbat' | 'simcha' | 'holiday';
  hebrew: string[];
  transliteration: string[];
  ashkenaziTransliteration?: string[];
  russianTransliteration?: string[];
  translation: string[];
  russian?: string[];
  nusachVariants?: Partial<Record<NusachId, LiturgyNusachVariant>>;
}

export interface CustomBentcherSong {
  id: string;
  title: string;
  hebrewTitle: string;
  mealLabel: string;
  note: string;
  hebrew: string[];
  transliteration: string[];
  russianTransliteration?: string[];
  translation: string[];
}

export type BentcherThemeId =
  | 'jerusalem-stone'
  | 'safed-ink'
  | 'sephardic-gold'
  | 'midnight-kiddush';

export type BentcherEmblemId =
  | 'candlesticks'
  | 'kiddush-cup'
  | 'jerusalem-arch'
  | 'pomegranate'
  | 'olive-branch'
  | 'monogram';

export interface BentcherConfig {
  id: string;
  ownerId?: string;
  ownerName?: string;
  isPublic?: boolean;
  cloudSynced?: boolean;
  name: string;
  title: string;
  hebrewTitle: string;
  occasion: string;
  dateLabel: string;
  hebrewDate: string;
  shabbatTimesNote?: string;
  dedicationHeading: string;
  dedicationText: string;
  monogramLetters: string;
  theme: BentcherThemeId;
  emblem: BentcherEmblemId;
  /** Stored locally in browser only (never uploaded to Firestore) */
  coverImageDataUrl?: string;
  coverImageStyle?: CoverImageStyle;
  nusach?: NusachId;
  printFormat?: PrintFormatId;
  includeBackCoverQr?: boolean;
  layoutMode: 'parallel' | 'stacked';
  fontSize: 'compact' | 'standard' | 'large';
  translationLanguage?: DisplayLanguage;
  transliterationStyle?: TransliterationStyle;
  showHebrew: boolean;
  showTransliteration: boolean;
  showTranslation: boolean;
  showHistoryNotes: boolean;
  showKidsPrompts?: boolean;
  includedLiturgyIds: string[];
  selectedSongIds: string[];
  customSongs: CustomBentcherSong[];
  updatedAt: string;
}
