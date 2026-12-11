import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Check,
  Cloud,
  Copy,
  Download,
  Globe,
  Image as ImageIcon,
  Link2,
  LogIn,
  LogOut,
  MapPin,
  Plus,
  Printer,
  Share2,
  Trash2,
  Upload,
  X
} from 'lucide-react';
import { User } from 'firebase/auth';
import { NUSACH_OPTIONS } from '../data/nusachLiturgy';
import { BENTCHER_PRESETS, DEFAULT_BENTCHER } from '../data/zemirot';
import {
  BentcherConfig,
  BentcherEmblemId,
  BentcherThemeId,
  CoverImageStyle,
  CustomBentcherSong,
  DisplayLanguage,
  LiturgyBlock,
  PrintFormatId,
  TraditionCategory,
  TransliterationStyle,
  ZemiraSong
} from '../types/zemirot';
import { getCoverImageFilterStyle, processCoverArtworkFile } from '../utils/imageUpload';
import {
  SHABBAT_CITIES,
  UpcomingShabbatInfo
} from '../utils/shabbatTimes';
import {
  hebrewToEnglishTranslit,
  latinToRussianTranslit,
  toHebrewScriptTranslit
} from '../utils/transliteration';
import { UI_STRINGS } from '../utils/uiStrings';
import { BentcherEmblem } from './BentcherEmblem';
import { BENTCHER_THEMES, BentcherPreview } from './BentcherPreview';
import { PlaceCardsStudio } from './PlaceCardsStudio';
import { PWAInstallButton } from './PWAInstallButton';

export type AutosaveState = 'saved-local' | 'saved-cloud' | 'pending' | 'saving' | 'error';

interface BentcherStudioProps {
  bentchers: BentcherConfig[];
  activeBentcher: BentcherConfig;
  allSongs: ZemiraSong[];
  allLiturgy: LiturgyBlock[];
  displayLang: DisplayLanguage;
  cloudUser: User | null;
  cloudBusy: boolean;
  cloudMessage: string | null;
  sharedViewingNotice: string | null;
  autosaveState: AutosaveState;
  lastSavedAt: string | null;
  shabbatInfo: UpcomingShabbatInfo | null;
  shabbatCityId: string;
  shabbatLoading: boolean;
  onChangeShabbatCity: (cityId: string) => void;
  onLocateShabbatTimes: () => void;
  onSelectBentcher: (id: string) => void;
  onUpdateBentcher: (updated: BentcherConfig) => void;
  onCreateBentcher: () => void;
  onDuplicateBentcher: () => void;
  onDeleteBentcher: (id: string) => void;
  onSignInGoogle: () => void;
  onSignOut: () => void;
  onSaveToCloud: () => void;
  onTogglePublicShare: (nextPublic: boolean) => void;
  onDismissSharedNotice?: () => void;
}

type EditorSection = 'cover' | 'contents' | 'custom-song' | 'typography' | 'stationery' | 'cloud';

const EMBLEMS: { id: BentcherEmblemId; label: string }[] = [
  { id: 'candlesticks', label: 'Candlesticks' },
  { id: 'kiddush-cup', label: 'Kiddush Cup' },
  { id: 'jerusalem-arch', label: 'Jerusalem Arch' },
  { id: 'pomegranate', label: 'Pomegranate' },
  { id: 'olive-branch', label: 'Olive Sprig' },
  { id: 'monogram', label: 'Monogram' }
];

const SIMCHA_PRESET_IDS = new Set([
  'wedding-sheva-brachot',
  'bar-bat-mitzvah',
  'brit-simchat-bat',
  'rosh-chodesh-yomtov',
  'pesach-seder-kit',
  'chanukah-lights-kit'
]);

export function BentcherStudio({
  bentchers,
  activeBentcher,
  allSongs,
  allLiturgy,
  displayLang,
  cloudUser,
  cloudBusy,
  cloudMessage,
  sharedViewingNotice,
  autosaveState,
  lastSavedAt,
  shabbatInfo,
  shabbatCityId,
  shabbatLoading,
  onChangeShabbatCity,
  onLocateShabbatTimes,
  onSelectBentcher,
  onUpdateBentcher,
  onCreateBentcher,
  onDuplicateBentcher,
  onDeleteBentcher,
  onSignInGoogle,
  onSignOut,
  onSaveToCloud,
  onTogglePublicShare,
  onDismissSharedNotice
}: BentcherStudioProps) {
  const [section, setSection] = useState<EditorSection>('cover');
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');
  const [songTraditionFilter, setSongTraditionFilter] = useState<'all' | TraditionCategory>('all');
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [coverUploadError, setCoverUploadError] = useState<string | null>(null);
  const coverImageInputRef = useRef<HTMLInputElement | null>(null);

  // Custom family song form state
  const [customTitle, setCustomTitle] = useState('');
  const [customHebrewTitle, setCustomHebrewTitle] = useState('');
  const [customMeal, setCustomMeal] = useState('Family Tradition');
  const [customNote, setCustomNote] = useState('');
  const [customHebrew, setCustomHebrew] = useState('');
  const [customTranslit, setCustomTranslit] = useState('');
  const [customRussianTranslit, setCustomRussianTranslit] = useState('');
  const [customEnglish, setCustomEnglish] = useState('');

  const t = UI_STRINGS[displayLang];
  const isRu = displayLang === 'ru';
  const isHe = displayLang === 'he';

  const patch = (partial: Partial<BentcherConfig>) => {
    onUpdateBentcher({
      ...activeBentcher,
      ...partial,
      updatedAt: new Date().toISOString()
    });
  };

  const handleAutoFillShabbat = () => {
    if (!shabbatInfo) return;
    patch({
      occasion: shabbatInfo.parshaEnglish,
      dateLabel: shabbatInfo.shabbatDateLabel,
      hebrewDate: `${shabbatInfo.parshaHebrew} · ${shabbatInfo.hebrewDate}`,
      shabbatTimesNote: `Candles ${shabbatInfo.candleLighting} · Havdalah ${shabbatInfo.havdalah}`
    });
  };

  const handleUploadCoverArtwork = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverUploadError(null);
    try {
      const processed = await processCoverArtworkFile(file, 560);
      patch({
        coverImageDataUrl: processed,
        coverImageStyle: activeBentcher.coverImageStyle ?? 'archival-duotone'
      });
    } catch (err) {
      setCoverUploadError(
        err instanceof Error ? err.message : 'Unable to process image file.'
      );
    } finally {
      if (coverImageInputRef.current) coverImageInputRef.current.value = '';
    }
  };

  const toggleLiturgy = (id: string) => {
    const exists = activeBentcher.includedLiturgyIds.includes(id);
    const next = exists
      ? activeBentcher.includedLiturgyIds.filter((x) => x !== id)
      : [...activeBentcher.includedLiturgyIds, id];
    patch({ includedLiturgyIds: next });
  };

  const toggleSong = (id: string) => {
    const exists = activeBentcher.selectedSongIds.includes(id);
    const next = exists
      ? activeBentcher.selectedSongIds.filter((x) => x !== id)
      : [...activeBentcher.selectedSongIds, id];
    patch({ selectedSongIds: next });
  };

  const moveSong = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= activeBentcher.selectedSongIds.length) return;
    const copy = [...activeBentcher.selectedSongIds];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    patch({ selectedSongIds: copy });
  };

  const applyPreset = (presetId: string) => {
    const preset = BENTCHER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    patch({
      includedLiturgyIds: [...preset.liturgyIds],
      selectedSongIds: [...preset.songIds],
      ...(preset.nusach ? { nusach: preset.nusach } : {}),
      ...(preset.translationLanguage ? { translationLanguage: preset.translationLanguage } : {}),
      ...(preset.transliterationStyle ? { transliterationStyle: preset.transliterationStyle } : {}),
      ...(preset.coverOverrides ?? {})
    });
  };

  const handleAddCustomSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;
    const translitLines = customTranslit
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const ruTranslitLines = customRussianTranslit
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const newSong: CustomBentcherSong = {
      id: `custom_${Date.now()}`,
      title: customTitle.trim(),
      hebrewTitle: customHebrewTitle.trim(),
      mealLabel: customMeal.trim() || 'Family Addition',
      note: customNote.trim(),
      hebrew: customHebrew
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      transliteration: translitLines,
      russianTransliteration:
        ruTranslitLines.length > 0
          ? ruTranslitLines
          : translitLines.map((line) => latinToRussianTranslit(line)),
      translation: customEnglish
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
    };
    patch({ customSongs: [...activeBentcher.customSongs, newSong] });
    setCustomTitle('');
    setCustomHebrewTitle('');
    setCustomNote('');
    setCustomHebrew('');
    setCustomTranslit('');
    setCustomRussianTranslit('');
    setCustomEnglish('');
  };

  const handleAutoFromHebrew = () => {
    if (!customHebrew.trim()) return;
    const style = activeBentcher.transliterationStyle === 'ashkenazi' ? 'ashkenazi' : 'english';
    const eng = hebrewToEnglishTranslit(customHebrew, style);
    setCustomTranslit(eng);
    setCustomRussianTranslit(
      eng
        .split('\n')
        .map((line) => latinToRussianTranslit(line))
        .join('\n')
    );
  };

  const handleAutoToHebrew = () => {
    const source = customRussianTranslit.trim() || customTranslit.trim() || customEnglish.trim();
    if (!source) return;
    setCustomHebrew(toHebrewScriptTranslit(source));
  };

  const handleRemoveCustomSong = (id: string) => {
    patch({
      customSongs: activeBentcher.customSongs.filter((c) => c.id !== id)
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(activeBentcher, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeFile = (activeBentcher.name || 'custom-bentcher')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.download = `${safeFile}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = async () => {
    const songTitles = activeBentcher.selectedSongIds
      .map((id) => allSongs.find((s) => s.id === id)?.title)
      .filter(Boolean);
    const text = [
      `${activeBentcher.title} (${activeBentcher.occasion})`,
      activeBentcher.dedicationText,
      '',
      'Included Zemirot:',
      ...songTitles.map((title, i) => `${i + 1}. ${title}`)
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?bentcher=${encodeURIComponent(activeBentcher.id)}`
      : '';

  const handleCopyShareLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShareLink(true);
      window.setTimeout(() => setCopiedShareLink(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const traditionPresets = BENTCHER_PRESETS.filter((p) => !SIMCHA_PRESET_IDS.has(p.id));
  const simchaPresets = BENTCHER_PRESETS.filter((p) => SIMCHA_PRESET_IDS.has(p.id));
  const shabbatLiturgy = allLiturgy.filter((b) => !b.category || b.category === 'shabbat');
  const simchaHolidayLiturgy = allLiturgy.filter(
    (b) => b.category === 'simcha' || b.category === 'holiday'
  );
  const isOwnerOfActive = !activeBentcher.ownerId || activeBentcher.ownerId === cloudUser?.uid;

  const formattedSavedTime = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    : null;

  const autosaveLabel =
    autosaveState === 'saving'
      ? t.autosaveSaving
      : autosaveState === 'pending'
      ? t.autosavePending
      : autosaveState === 'saved-cloud'
      ? `${t.autosaveCloud}${formattedSavedTime ? ` · ${formattedSavedTime}` : ''}`
      : autosaveState === 'error'
      ? `${t.autosaveLocal} (cloud offline)`
      : `${t.autosaveLocal}${formattedSavedTime ? ` · ${formattedSavedTime}` : ''}`;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-14">
      {/* Shared Bentcher Banner (when opened via ?bentcher=id) */}
      {sharedViewingNotice && (
        <div className="no-print mb-6 p-4 bg-[#F3EFE6] border border-[#855B2B]/40 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#1C1917]">
            <Globe className="w-4 h-4 text-[#855B2B] shrink-0" />
            <span>{sharedViewingNotice}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onDuplicateBentcher}
              className="px-3.5 py-2 min-h-[40px] bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap cursor-pointer"
            >
              {isRu ? 'Клонировать себе' : isHe ? 'שכפל למהדורות שלי' : 'Clone to My Editions'}
            </button>
            {onDismissSharedNotice && (
              <button
                type="button"
                onClick={onDismissSharedNotice}
                className="p-2 text-[#6B655D] hover:text-[#1C1917] cursor-pointer"
                aria-label="Dismiss notice"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Studio Header */}
      <header className="no-print pb-7 sm:pb-8 border-b border-[#E4DDD0]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#6B655D]">{t.studioKicker}</p>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] mt-2 text-balance">
              {t.studioHeading}
            </h1>
            <p className="mt-2.5 sm:mt-3 max-w-2xl text-[15px] text-[#57534E] leading-relaxed">
              {t.studioSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 border border-[#D6CEBE] bg-[#FFFFFF] text-xs font-medium text-[#44403C] hover:border-[#1C1917] transition-colors whitespace-nowrap cursor-pointer"
            >
              {copiedNotice ? (
                <Check className="w-3.5 h-3.5 text-[#14532D]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedNotice ? t.copiedList : t.copyList}</span>
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 border border-[#D6CEBE] bg-[#FFFFFF] text-xs font-medium text-[#44403C] hover:border-[#1C1917] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.saveBackup}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSection('cloud');
                setMobilePane('edit');
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 border border-[#D6CEBE] bg-[#FFFFFF] text-xs font-medium text-[#1E3A5F] hover:border-[#1E3A5F] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{t.tabCloudShare}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.printSavePdf}</span>
            </button>
          </div>
        </div>

        {/* Saved Editions Bar + Quiet Autosave Confirmation */}
        <div className="mt-6 sm:mt-7 pt-5 border-t border-[#EAE4D9] flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full pb-0.5">
            <span className="text-xs text-[#6B655D] mr-1 shrink-0">{t.yourEditions}</span>
            {bentchers.map((b) => {
              const active = b.id === activeBentcher.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onSelectBentcher(b.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-[#FFFFFF] font-medium'
                      : 'bg-[#F3EFE6] text-[#44403C] hover:bg-[#EAE4D9]'
                  }`}
                >
                  {b.cloudSynced && <Cloud className="w-3 h-3 opacity-80" />}
                  <span>{b.name || 'Untitled Edition'}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-x-4 gap-y-2 text-xs">
            <span className="text-[#6B655D] tabular-nums">{autosaveLabel}</span>
            <span className="hidden sm:inline text-[#D6CEBE]" aria-hidden="true">
              ·
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onCreateBentcher}
                className="inline-flex items-center gap-1 text-[#1E3A5F] font-medium hover:underline whitespace-nowrap cursor-pointer py-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.newEdition}</span>
              </button>
              <button
                type="button"
                onClick={onDuplicateBentcher}
                className="text-[#57534E] hover:text-[#1C1917] whitespace-nowrap cursor-pointer py-1"
              >
                {t.duplicate}
              </button>
              {bentchers.length > 1 && (
                <button
                  type="button"
                  onClick={() => onDeleteBentcher(activeBentcher.id)}
                  className="text-[#9A3412] hover:underline whitespace-nowrap cursor-pointer py-1"
                >
                  {t.deleteLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Edit / Preview Switcher (< lg) */}
      <div className="no-print lg:hidden mt-6 grid grid-cols-2 gap-1 p-1 bg-[#EAE4D9]">
        <button
          type="button"
          onClick={() => setMobilePane('edit')}
          className={`py-2.5 min-h-[44px] text-xs font-medium transition-colors cursor-pointer ${
            mobilePane === 'edit'
              ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
              : 'text-[#57534E]'
          }`}
        >
          {t.mobileEditTab}
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('preview')}
          className={`py-2.5 min-h-[44px] text-xs font-medium transition-colors cursor-pointer ${
            mobilePane === 'preview'
              ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
              : 'text-[#57534E]'
          }`}
        >
          {t.mobilePreviewTab}
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Configuration Editor */}
        <div
          className={`no-print lg:col-span-6 space-y-6 ${
            mobilePane === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* Editor Tabs — Horizontally scrollable single-line strip on mobile */}
          <div className="flex items-center gap-1 p-1 bg-[#F3EFE6] overflow-x-auto no-scrollbar sm:flex-wrap">
            {(
              [
                ['cover', t.tabCover],
                ['contents', t.tabContents],
                ['custom-song', `${t.tabCustomSongs} (${activeBentcher.customSongs.length})`],
                ['typography', t.tabLayoutPrint],
                ['stationery', t.tabStationery],
                ['cloud', t.tabCloudShare]
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSection(id)}
                className={`sm:flex-1 px-3.5 sm:px-2.5 py-2.5 sm:py-2 min-h-[42px] sm:min-h-0 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  section === id
                    ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                    : 'text-[#6B655D] hover:text-[#1C1917]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* SECTION 1: COVER & THEME */}
          {section === 'cover' && (
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] p-5 sm:p-6 space-y-6">
              {/* Feature #1: Weekly Parsha & Candle-Lighting Auto-Fill */}
              <div className="p-4 bg-[#FBF9F5] border border-[#DFD8CA] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#855B2B]" />
                    <p className="text-[11px] uppercase tracking-widest text-[#855B2B] font-medium">
                      Weekly Parsha &amp; Candle-Lighting Auto-Fill
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Select city for candle-lighting times"
                      value={shabbatCityId}
                      onChange={(e) => onChangeShabbatCity(e.target.value)}
                      className="px-2.5 py-1.5 text-xs bg-[#FFFFFF] border border-[#D6CEBE] text-[#1C1917] focus:outline-none focus:border-[#1E3A5F]"
                    >
                      {SHABBAT_CITIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={onLocateShabbatTimes}
                      disabled={shabbatLoading}
                      title="Use my current location"
                      className="p-1.5 bg-[#FFFFFF] border border-[#D6CEBE] text-[#57534E] hover:border-[#1E3A5F] hover:text-[#1E3A5F] cursor-pointer disabled:opacity-40"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {shabbatInfo ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <div className="text-xs text-[#44403C] space-y-0.5">
                      <p className="font-medium text-[#1C1917]">
                        {shabbatInfo.parshaEnglish}{' '}
                        <span dir="rtl" lang="he" className="font-hebrew text-sm text-[#855B2B] ml-1">
                          {shabbatInfo.parshaHebrew}
                        </span>
                      </p>
                      <p className="text-[11px] text-[#6B655D]">
                        Candles {shabbatInfo.candleLighting} · Havdalah {shabbatInfo.havdalah} ·{' '}
                        {shabbatInfo.shabbatDateLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAutoFillShabbat}
                      className="px-3.5 py-2 min-h-[40px] sm:min-h-0 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Auto-Fill Cover
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-[#6B655D]">Loading upcoming Shabbat times…</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Edition Label (Saved Name)
                  </label>
                  <input
                    type="text"
                    value={activeBentcher.name}
                    onChange={(e) => patch({ name: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Occasion / Subtitle
                  </label>
                  <input
                    type="text"
                    value={activeBentcher.occasion}
                    onChange={(e) => patch({ occasion: e.target.value })}
                    placeholder="e.g., Bat Mitzvah of Miriam · Sheva Brachot"
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Cover Title (English / Russian)
                  </label>
                  <input
                    type="text"
                    value={activeBentcher.title}
                    onChange={(e) => patch({ title: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Cover Title (Hebrew)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={activeBentcher.hebrewTitle}
                    onChange={(e) => patch({ hebrewTitle: e.target.value })}
                    className="w-full px-3 py-2 text-base font-hebrew border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Date &amp; Location
                  </label>
                  <input
                    type="text"
                    value={activeBentcher.dateLabel}
                    onChange={(e) => patch({ dateLabel: e.target.value })}
                    placeholder="e.g., May 16, 2026 · Jerusalem"
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Hebrew Date / Inscription
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={activeBentcher.hebrewDate}
                    onChange={(e) => patch({ hebrewDate: e.target.value })}
                    className="w-full px-3 py-2 text-base font-hebrew border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                  Candle-Lighting / Havdalah Cover Line (Optional)
                </label>
                <input
                  type="text"
                  value={activeBentcher.shabbatTimesNote ?? ''}
                  onChange={(e) => patch({ shabbatTimesNote: e.target.value })}
                  placeholder="e.g., Candles 6:42 PM · Havdalah 7:45 PM"
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                />
              </div>

              <div className="pt-4 border-t border-[#EAE4D9] space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Dedication Heading
                  </label>
                  <input
                    type="text"
                    value={activeBentcher.dedicationHeading}
                    onChange={(e) => patch({ dedicationHeading: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Dedication Message
                  </label>
                  <textarea
                    rows={3}
                    value={activeBentcher.dedicationText}
                    onChange={(e) => patch({ dedicationText: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
              </div>

              {/* Paper & Ink Edition Theme */}
              <div className="pt-4 border-t border-[#EAE4D9]">
                <p className="text-xs font-medium text-[#57534E] mb-3">Edition Palette</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(Object.keys(BENTCHER_THEMES) as BentcherThemeId[]).map((themeId) => {
                    const th = BENTCHER_THEMES[themeId];
                    const selected = activeBentcher.theme === themeId;
                    return (
                      <button
                        key={themeId}
                        type="button"
                        onClick={() => patch({ theme: themeId })}
                        className={`p-3.5 text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#1E3A5F] bg-[#FBF9F5]'
                            : 'border-[#E4DDD0] hover:border-[#CFC6B8]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1C1917]">{th.label}</span>
                          <span
                            className="w-5 h-5 border border-black/15 shrink-0"
                            style={{ backgroundColor: th.coverBg }}
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-[11px] text-[#6B655D] mt-1 leading-snug">
                          {th.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Emblem Selector */}
              <div className="pt-4 border-t border-[#EAE4D9]">
                <p className="text-xs font-medium text-[#57534E] mb-3">Cover Woodcut Emblem</p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {EMBLEMS.map((emb) => {
                    const selected = activeBentcher.emblem === emb.id;
                    return (
                      <button
                        key={emb.id}
                        type="button"
                        onClick={() => patch({ emblem: emb.id })}
                        className={`p-2.5 border flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#1E3A5F] bg-[#FBF9F5] text-[#1E3A5F]'
                            : 'border-[#E4DDD0] text-[#57534E] hover:border-[#CFC6B8]'
                        }`}
                      >
                        <BentcherEmblem
                          emblem={emb.id}
                          monogram={activeBentcher.monogramLetters}
                          className="w-9 h-9"
                        />
                        <span className="text-[11px] text-center leading-tight">{emb.label}</span>
                      </button>
                    );
                  })}
                </div>

                {activeBentcher.emblem === 'monogram' && (
                  <div className="mt-3 max-w-[180px]">
                    <label className="block text-xs text-[#57534E] mb-1">
                      Monogram Initials (1–3 letters)
                    </label>
                    <input
                      type="text"
                      maxLength={3}
                      value={activeBentcher.monogramLetters}
                      onChange={(e) => patch({ monogramLetters: e.target.value })}
                      className="w-full px-3 py-1.5 text-sm uppercase tracking-widest border border-[#D6CEBE] bg-[#FBF9F5]"
                    />
                  </div>
                )}
              </div>

              {/* Feature #3: Custom Cover Artwork & Photo Upload */}
              <div className="pt-4 border-t border-[#EAE4D9] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-[#57534E]">
                      Custom Cover Artwork / Family Photo (Optional)
                    </p>
                    <p className="text-[11px] text-[#6B655D] mt-0.5">
                      Upload a family crest, ketubah detail, or simcha portrait. Stored locally for crisp printing.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => coverImageInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] sm:min-h-0 border border-[#D6CEBE] bg-[#FBF9F5] text-xs font-medium text-[#1E3A5F] hover:border-[#1E3A5F] cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{activeBentcher.coverImageDataUrl ? 'Replace Artwork' : 'Upload Image'}</span>
                    </button>
                    {activeBentcher.coverImageDataUrl && (
                      <button
                        type="button"
                        onClick={() => patch({ coverImageDataUrl: undefined })}
                        className="px-2.5 py-2 min-h-[40px] sm:min-h-0 border border-[#E4DDD0] text-xs text-[#9A3412] hover:border-[#9A3412] cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                    <input
                      ref={coverImageInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleUploadCoverArtwork}
                      className="hidden"
                    />
                  </div>
                </div>

                {coverUploadError && (
                  <p className="text-xs text-[#9A3412]">{coverUploadError}</p>
                )}

                {activeBentcher.coverImageDataUrl && (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-3 bg-[#FBF9F5] border border-[#E4DDD0]">
                    <div className="w-16 h-16 border border-[#CFC6B8] p-0.5 bg-[#FFFFFF] shrink-0 overflow-hidden">
                      <img
                        src={activeBentcher.coverImageDataUrl}
                        alt="Uploaded cover preview"
                        className="w-full h-full object-cover"
                        style={getCoverImageFilterStyle(activeBentcher.coverImageStyle)}
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <p className="text-[11px] uppercase tracking-widest text-[#6B655D] flex items-center gap-1.5">
                        <ImageIcon className="w-3 h-3" />
                        <span>Archival Tint Treatment</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            ['archival-duotone', 'Archival Duotone'],
                            ['warm-sepia', 'Warm Sepia'],
                            ['original', 'Original Color']
                          ] as [CoverImageStyle, string][]
                        ).map(([styleId, label]) => (
                          <button
                            key={styleId}
                            type="button"
                            onClick={() => patch({ coverImageStyle: styleId })}
                            className={`px-2.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                              (activeBentcher.coverImageStyle ?? 'archival-duotone') === styleId
                                ? 'border-[#1E3A5F] bg-[#1E3A5F] text-[#FFFFFF]'
                                : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#44403C] hover:border-[#1C1917]'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SECTION 2: SONGS, NUSACH & SIMCHA KITS */}
          {section === 'contents' && (
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] p-6 space-y-7">
              {/* Feature #1: Nusach Selector */}
              <div>
                <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                  {isRu
                    ? 'Нусах (Литургическая традиция)'
                    : isHe
                    ? 'נוסח התפילה והברכות'
                    : 'Liturgical Nusach (Kiddush, Birkat HaMazon & Havdalah)'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {NUSACH_OPTIONS.map((opt) => {
                    const active = (activeBentcher.nusach ?? 'ashkenaz') === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => patch({ nusach: opt.id })}
                        className={`p-3 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1E3A5F] bg-[#FBF9F5]'
                            : 'border-[#E4DDD0] hover:border-[#CFC6B8]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1C1917]">
                            {isRu ? opt.russianLabel : opt.label}
                          </span>
                          <span dir="rtl" lang="he" className="font-hebrew text-xs text-[#855B2B]">
                            {opt.hebrewLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B655D] mt-1 leading-snug">
                          {opt.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feature #4: Simcha & Holiday Occasion Kits */}
              <div className="pt-5 border-t border-[#EAE4D9]">
                <p className="text-xs tracking-widest uppercase text-[#855B2B] mb-3">
                  {isRu
                    ? 'Наборы для Симхи и праздников'
                    : isHe
                    ? 'ערכות שמחה ומועדים'
                    : 'Simcha & Holiday Occasion Kits'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {simchaPresets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className="p-3 text-left border border-[#E4DDD0] hover:border-[#855B2B] bg-[#FBF9F5] transition-colors cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-[#1C1917]">{preset.label}</p>
                      <p className="text-[11px] text-[#6B655D] mt-0.5 leading-snug">
                        {preset.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tradition Templates */}
              <div className="pt-5 border-t border-[#EAE4D9]">
                <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                  {isRu
                    ? 'Шаблоны по традициям'
                    : isHe
                    ? 'תבניות לפי מסורת'
                    : 'Tradition Templates'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {traditionPresets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className="p-3 text-left border border-[#E4DDD0] hover:border-[#1E3A5F] bg-[#FBF9F5] transition-colors cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-[#1C1917]">{preset.label}</p>
                      <p className="text-[11px] text-[#6B655D] mt-0.5 leading-snug">
                        {preset.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Essential Shabbat Liturgy + Simcha/Holiday Inserts */}
              <div className="pt-5 border-t border-[#EAE4D9] space-y-5">
                <div>
                  <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                    Shabbat Table Blessings
                  </p>
                  <div className="divide-y divide-[#EAE4D9] border-t border-b border-[#EAE4D9]">
                    {shabbatLiturgy.map((block) => {
                      const checked = activeBentcher.includedLiturgyIds.includes(block.id);
                      return (
                        <label
                          key={block.id}
                          className="py-2.5 flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleLiturgy(block.id)}
                              className="w-4 h-4 accent-[#1E3A5F]"
                            />
                            <span className="text-sm text-[#1C1917] truncate">
                              {isRu && block.russianTitle ? block.russianTitle : block.title}
                            </span>
                          </span>
                          <span
                            dir="rtl"
                            lang="he"
                            className="font-hebrew text-sm text-[#6B655D] shrink-0"
                          >
                            {block.hebrewTitle}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {simchaHolidayLiturgy.length > 0 && (
                  <div>
                    <p className="text-xs tracking-widest uppercase text-[#855B2B] mb-3">
                      Simcha &amp; Holiday Liturgical Inserts
                    </p>
                    <div className="divide-y divide-[#EAE4D9] border-t border-b border-[#EAE4D9]">
                      {simchaHolidayLiturgy.map((block) => {
                        const checked = activeBentcher.includedLiturgyIds.includes(block.id);
                        return (
                          <label
                            key={block.id}
                            className="py-2.5 flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleLiturgy(block.id)}
                                className="w-4 h-4 accent-[#855B2B]"
                              />
                              <span className="text-sm text-[#1C1917] truncate">
                                {isRu && block.russianTitle ? block.russianTitle : block.title}
                              </span>
                            </span>
                            <span
                              dir="rtl"
                              lang="he"
                              className="font-hebrew text-sm text-[#855B2B] shrink-0"
                            >
                              {block.hebrewTitle}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Selected Zemirot Order */}
              <div className="pt-5 border-t border-[#EAE4D9]">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs tracking-widest uppercase text-[#6B655D]">
                    Current Song Order ({activeBentcher.selectedSongIds.length})
                  </p>
                  {activeBentcher.selectedSongIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => patch({ selectedSongIds: [] })}
                      className="text-xs text-[#9A3412] hover:underline cursor-pointer"
                    >
                      Clear Songs
                    </button>
                  )}
                </div>

                {activeBentcher.selectedSongIds.length === 0 ? (
                  <p className="text-xs text-[#6B655D] py-3">
                    No zemirot selected yet. Choose songs from the catalog below.
                  </p>
                ) : (
                  <ol className="divide-y divide-[#EAE4D9] border border-[#E4DDD0] bg-[#FBF9F5]">
                    {activeBentcher.selectedSongIds.map((songId, index) => {
                      const song = allSongs.find((s) => s.id === songId);
                      if (!song) return null;
                      return (
                        <li
                          key={songId}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex items-baseline gap-2.5">
                            <span className="text-xs text-[#8A8277] tabular-nums">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm font-medium text-[#1C1917] truncate">
                              {isRu && song.russianTitle ? song.russianTitle : song.title}
                            </span>
                            <span className="text-xs text-[#6B655D] hidden sm:inline">
                              · {song.mealLabel}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => moveSong(index, -1)}
                              disabled={index === 0}
                              className="p-1 text-[#57534E] hover:text-[#1C1917] disabled:opacity-30 cursor-pointer"
                              aria-label={`Move ${song.title} up`}
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSong(index, 1)}
                              disabled={index === activeBentcher.selectedSongIds.length - 1}
                              className="p-1 text-[#57534E] hover:text-[#1C1917] disabled:opacity-30 cursor-pointer"
                              aria-label={`Move ${song.title} down`}
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleSong(songId)}
                              className="p-1 text-[#6B655D] hover:text-[#9A3412] cursor-pointer"
                              aria-label={`Remove ${song.title}`}
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>

              {/* Add from Full Anthology */}
              <div className="pt-5 border-t border-[#EAE4D9]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="text-xs tracking-widest uppercase text-[#6B655D]">
                    Add / Remove Zemirot
                  </p>
                  <div className="inline-flex items-center gap-1 p-0.5 bg-[#F3EFE6]">
                    {(
                      [
                        ['all', 'All'],
                        ['ashkenazi', 'Ashkenazi'],
                        ['sephardic', 'Sephardic'],
                        ['yemenite', 'Yemenite'],
                        ['chabad', 'Chabad']
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSongTraditionFilter(id)}
                        className={`px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                          songTraditionFilter === id
                            ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                            : 'text-[#6B655D] hover:text-[#1C1917]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-[#EAE4D9] border-t border-b border-[#EAE4D9]">
                  {allSongs
                    .filter(
                      (s) =>
                        songTraditionFilter === 'all' ||
                        s.traditions.includes(songTraditionFilter)
                    )
                    .map((song) => {
                      const included = activeBentcher.selectedSongIds.includes(song.id);
                      return (
                        <label
                          key={song.id}
                          className="py-2.5 flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <input
                              type="checkbox"
                              checked={included}
                              onChange={() => toggleSong(song.id)}
                              className="w-4 h-4 accent-[#1E3A5F]"
                            />
                            <span className="min-w-0">
                              <span className="text-sm text-[#1C1917] block truncate">
                                {isRu && song.russianTitle ? song.russianTitle : song.title}
                              </span>
                              <span className="text-[11px] text-[#6B655D]">
                                {song.mealLabel} · {song.traditionLabel}
                              </span>
                            </span>
                          </span>
                          <span
                            dir="rtl"
                            lang="he"
                            className="font-hebrew text-sm text-[#57534E] shrink-0"
                          >
                            {song.hebrewTitle}
                          </span>
                        </label>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: ADD CUSTOM FAMILY SONG */}
          {section === 'custom-song' && (
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] p-6 space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
                  Add a Custom Song or Family Blessing
                </h2>
                <p className="text-xs text-[#6B655D] mt-1 leading-relaxed">
                  Include a beloved family niggun, Sheva Brachot blessing, or personal poem in your printed bentcher.
                </p>
              </div>

              <form onSubmit={handleAddCustomSong} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      Song Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder="e.g., Od Yishama / Family Blessing"
                      className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      Hebrew Title (Optional)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={customHebrewTitle}
                      onChange={(e) => setCustomHebrewTitle(e.target.value)}
                      placeholder="עוֹד יִשָּׁמַע"
                      className="w-full px-3 py-2 text-base font-hebrew border border-[#D6CEBE] bg-[#FBF9F5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      Section Label
                    </label>
                    <input
                      type="text"
                      value={customMeal}
                      onChange={(e) => setCustomMeal(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      Family Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      placeholder="e.g., Sung at every family simcha"
                      className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <label className="block text-xs font-medium text-[#57534E]">
                      Hebrew Text / Hebrew Transliteration (one line per line)
                    </label>
                    <button
                      type="button"
                      onClick={handleAutoToHebrew}
                      className="text-[11px] font-medium text-[#1E3A5F] hover:underline cursor-pointer"
                    >
                      Generate Hebrew Transliteration →
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    dir="rtl"
                    value={customHebrew}
                    onChange={(e) => setCustomHebrew(e.target.value)}
                    placeholder="עוֹד יִשָּׁמַע בְּעָרֵי יְהוּדָה..."
                    className="w-full px-3 py-2 text-base font-hebrew border border-[#D6CEBE] bg-[#FBF9F5]"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <label className="block text-xs font-medium text-[#57534E]">
                      English Transliteration
                    </label>
                    <button
                      type="button"
                      onClick={handleAutoFromHebrew}
                      className="text-[11px] font-medium text-[#1E3A5F] hover:underline cursor-pointer"
                    >
                      Generate from Hebrew →
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={customTranslit}
                    onChange={(e) => setCustomTranslit(e.target.value)}
                    placeholder="Od yishama be-arei Yehudah..."
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Russian Transliteration / Кириллица (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={customRussianTranslit}
                    onChange={(e) => setCustomRussianTranslit(e.target.value)}
                    placeholder="Од ишама бе-арей Йехуда..."
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Translation (English or Russian)
                  </label>
                  <textarea
                    rows={2}
                    value={customEnglish}
                    onChange={(e) => setCustomEnglish(e.target.value)}
                    placeholder="Soon may there be heard in the cities of Judah..."
                    className="w-full px-3 py-2 text-sm border border-[#D6CEBE] bg-[#FBF9F5]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to This Bentcher</span>
                </button>
              </form>

              {activeBentcher.customSongs.length > 0 && (
                <div className="pt-5 border-t border-[#EAE4D9]">
                  <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                    Added Family Selections
                  </p>
                  <ul className="divide-y divide-[#EAE4D9] border-t border-b border-[#EAE4D9]">
                    {activeBentcher.customSongs.map((c) => (
                      <li key={c.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-[#1C1917]">{c.title}</p>
                          <p className="text-xs text-[#6B655D]">{c.mealLabel}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomSong(c.id)}
                          className="p-1.5 text-[#6B655D] hover:text-[#9A3412] cursor-pointer"
                          aria-label={`Remove ${c.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* SECTION 4: TYPOGRAPHY, BOOKLET FOLDING & QR */}
          {section === 'typography' && (
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] p-6 space-y-6">
              {/* Feature #2: Print Format (Single A5 vs Saddle-Stitch 2-Up Booklet) */}
              <div>
                <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                  Print Format &amp; Booklet Imposition
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    [
                      [
                        'a5-single',
                        'Single A5 Pages',
                        'One sequential page per sheet — ideal for digital PDF & professional printers'
                      ],
                      [
                        'booklet-2up',
                        'Folded Booklet (2-Up Saddle-Stitch)',
                        'Pairs pages [N, 1], [2, N−1] on landscape sheets ready to fold & staple at home'
                      ]
                    ] as [PrintFormatId, string, string][]
                  ).map(([formatId, title, desc]) => {
                    const active = (activeBentcher.printFormat ?? 'a5-single') === formatId;
                    return (
                      <button
                        key={formatId}
                        type="button"
                        onClick={() => patch({ printFormat: formatId })}
                        className={`p-3.5 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1E3A5F] bg-[#FBF9F5]'
                            : 'border-[#E4DDD0] hover:border-[#CFC6B8]'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#1C1917]">{title}</p>
                        <p className="text-[11px] text-[#6B655D] mt-1 leading-snug">{desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE4D9]">
                <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                  Translation Language / Язык / שפה
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      ['en', 'English', 'English titles & notes'],
                      ['ru', 'Русский', 'Русские названия и переводы'],
                      ['he', 'עברית', 'כותרות ותוכן בעברית']
                    ] as const
                  ).map(([lang, title, desc]) => {
                    const active = (activeBentcher.translationLanguage ?? 'en') === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => patch({ translationLanguage: lang })}
                        className={`p-3 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1E3A5F] bg-[#FBF9F5]'
                            : 'border-[#E4DDD0] hover:border-[#CFC6B8]'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#1C1917]">{title}</p>
                        <p className="text-[11px] text-[#6B655D] mt-1">{desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE4D9]">
                <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                  Transliteration Style / Транслитерация
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    [
                      ['english', 'English (Israeli / Sephardic)', 'Shabbat · Baruch · Shalom aleichem'],
                      ['ashkenazi', 'English (Ashkenazi / Chabad)', 'Shabbos · Boruch · Sholom aleichem'],
                      ['russian', 'Russian (Кириллица)', 'Шаббат · Барух · Шалом алейхем'],
                      ['english-russian', 'Dual (English + Русский)', 'Prints both Latin & Cyrillic lines']
                    ] as [TransliterationStyle, string, string][]
                  ).map(([styleId, title, desc]) => {
                    const active =
                      (activeBentcher.transliterationStyle ??
                        (activeBentcher.translationLanguage === 'ru' ? 'russian' : 'english')) ===
                      styleId;
                    return (
                      <button
                        key={styleId}
                        type="button"
                        onClick={() => patch({ transliterationStyle: styleId })}
                        className={`p-3.5 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1E3A5F] bg-[#FBF9F5]'
                            : 'border-[#E4DDD0] hover:border-[#CFC6B8]'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#1C1917]">{title}</p>
                        <p className="text-[11px] text-[#6B655D] mt-1">{desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE4D9]">
                <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                  Included Text Layers &amp; Back Cover
                </p>
                <div className="divide-y divide-[#EAE4D9] border-t border-b border-[#EAE4D9]">
                  {[
                    {
                      label: 'Hebrew / Hebrew Transliteration (with Nikud)',
                      checked: activeBentcher.showHebrew,
                      onChange: () => patch({ showHebrew: !activeBentcher.showHebrew })
                    },
                    {
                      label: 'Phonetic Transliteration (English / Russian)',
                      checked: activeBentcher.showTransliteration,
                      onChange: () =>
                        patch({ showTransliteration: !activeBentcher.showTransliteration })
                    },
                    {
                      label:
                        activeBentcher.translationLanguage === 'ru'
                          ? 'Russian Translation (Русский перевод)'
                          : 'English Translation',
                      checked: activeBentcher.showTranslation,
                      onChange: () => patch({ showTranslation: !activeBentcher.showTranslation })
                    },
                    {
                      label: 'Brief Historical & Author Notes',
                      checked: activeBentcher.showHistoryNotes,
                      onChange: () => patch({ showHistoryNotes: !activeBentcher.showHistoryNotes })
                    },
                    {
                      label: 'Kids’ Table Pack (1-minute story & question footer on every song page)',
                      checked: Boolean(activeBentcher.showKidsPrompts),
                      onChange: () => patch({ showKidsPrompts: !activeBentcher.showKidsPrompts })
                    },
                    {
                      label: 'Back-Cover Audio QR Code (“Scan before Shabbat to learn melodies”)',
                      checked: activeBentcher.includeBackCoverQr !== false,
                      onChange: () =>
                        patch({ includeBackCoverQr: !(activeBentcher.includeBackCoverQr !== false) })
                    }
                  ].map((opt) => (
                    <label
                      key={opt.label}
                      className="py-3 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-sm text-[#1C1917]">{opt.label}</span>
                      <input
                        type="checkbox"
                        checked={opt.checked}
                        onChange={opt.onChange}
                        className="w-4 h-4 accent-[#1E3A5F]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE4D9]">
                <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                  Page Layout Style
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      ['parallel', 'Parallel Columns', 'Hebrew right, translation & translit left'],
                      ['stacked', 'Stacked Stanzas', 'Full-width sequential lines for easy reading']
                    ] as const
                  ).map(([mode, title, desc]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => patch({ layoutMode: mode })}
                      className={`p-3.5 text-left border transition-colors cursor-pointer ${
                        activeBentcher.layoutMode === mode
                          ? 'border-[#1E3A5F] bg-[#FBF9F5]'
                          : 'border-[#E4DDD0] hover:border-[#CFC6B8]'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#1C1917]">{title}</p>
                      <p className="text-[11px] text-[#6B655D] mt-1">{desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE4D9]">
                <p className="text-xs tracking-widest uppercase text-[#6B655D] mb-3">
                  Type Size Scale
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ['compact', 'Compact'],
                      ['standard', 'Standard'],
                      ['large', 'Large Print']
                    ] as const
                  ).map(([size, label]) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => patch({ fontSize: size })}
                      className={`py-2.5 text-xs font-medium border transition-colors cursor-pointer ${
                        activeBentcher.fontSize === size
                          ? 'border-[#1E3A5F] bg-[#1E3A5F] text-[#FFFFFF]'
                          : 'border-[#E4DDD0] text-[#44403C] hover:border-[#CFC6B8]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE4D9] flex items-center justify-between">
                <span className="text-xs text-[#6B655D]">Reset current edition to defaults</span>
                <button
                  type="button"
                  onClick={() =>
                    patch({
                      theme: DEFAULT_BENTCHER.theme,
                      emblem: DEFAULT_BENTCHER.emblem,
                      nusach: DEFAULT_BENTCHER.nusach,
                      printFormat: DEFAULT_BENTCHER.printFormat,
                      includeBackCoverQr: true,
                      layoutMode: DEFAULT_BENTCHER.layoutMode,
                      fontSize: DEFAULT_BENTCHER.fontSize,
                      translationLanguage: DEFAULT_BENTCHER.translationLanguage,
                      transliterationStyle: DEFAULT_BENTCHER.transliterationStyle,
                      showHebrew: true,
                      showTransliteration: true,
                      showTranslation: true,
                      showHistoryNotes: true,
                      showKidsPrompts: false
                    })
                  }
                  className="text-xs text-[#1E3A5F] hover:underline cursor-pointer"
                >
                  Restore Defaults
                </button>
              </div>
            </div>
          )}

          {/* SECTION 4B: MATCHING PLACE CARDS & COVER LABELS */}
          {section === 'stationery' && (
            <PlaceCardsStudio config={activeBentcher} displayLang={displayLang} />
          )}

          {/* SECTION 5: CLOUD SYNC & SHAREABLE EDITIONS (Feature #5) */}
          {section === 'cloud' && (
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] p-6 space-y-6">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#6B655D]">
                  Cloud Editions &amp; Family Sharing
                </p>
                <h2 className="font-serif text-2xl font-medium text-[#1C1917] mt-1">
                  Sync &amp; Share “{activeBentcher.name || activeBentcher.title}”
                </h2>
                <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">
                  Sign in with Google to save your bentchers to the cloud across devices and create a shareable link (and back-cover QR code) for family or simcha guests.
                </p>
              </div>

              {/* Account Status Row */}
              <div className="p-4 bg-[#FBF9F5] border border-[#E4DDD0] flex flex-wrap items-center justify-between gap-4">
                {cloudUser ? (
                  <>
                    <div>
                      <p className="text-xs font-medium text-[#1C1917]">
                        Signed in as {cloudUser.displayName || cloudUser.email}
                      </p>
                      <p className="text-[11px] text-[#6B655D] mt-0.5">
                        Your cloud editions load automatically whenever you sign in.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onSignOut}
                      disabled={cloudBusy}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D6CEBE] text-xs font-medium text-[#44403C] hover:border-[#1C1917] cursor-pointer disabled:opacity-50"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-xs font-medium text-[#1C1917]">
                        Currently editing locally on this browser
                      </p>
                      <p className="text-[11px] text-[#6B655D] mt-0.5">
                        Sign in to back up editions to the cloud and publish shareable links.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onSignInGoogle}
                      disabled={cloudBusy}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Sign In with Google</span>
                    </button>
                  </>
                )}
              </div>

              {cloudMessage && (
                <p className="text-xs text-[#1E3A5F] bg-[#F3EFE6] border border-[#DFD8CA] px-3.5 py-2.5">
                  {cloudMessage}
                </p>
              )}

              {cloudUser && (
                <div className="space-y-5 pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#1C1917]">
                        {activeBentcher.cloudSynced
                          ? 'Saved in Cloud Library'
                          : 'Not yet saved to Cloud'}
                      </p>
                      <p className="text-xs text-[#6B655D]">
                        {isOwnerOfActive
                          ? 'Click Save to publish your latest edits, Nusach, and song order.'
                          : 'This is a shared edition created by another host — clone it to save your own version.'}
                      </p>
                    </div>
                    {isOwnerOfActive ? (
                      <button
                        type="button"
                        onClick={onSaveToCloud}
                        disabled={cloudBusy}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                      >
                        <Cloud className="w-3.5 h-3.5" />
                        <span>{cloudBusy ? 'Saving...' : 'Save Edition to Cloud'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onDuplicateBentcher}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Clone to My Editions</span>
                      </button>
                    )}
                  </div>

                  {/* Public Share Toggle */}
                  {activeBentcher.cloudSynced && isOwnerOfActive && (
                    <div className="pt-5 border-t border-[#EAE4D9] space-y-4">
                      <label className="flex items-start justify-between gap-4 cursor-pointer">
                        <div>
                          <span className="text-sm font-medium text-[#1C1917] block">
                            Public Shareable Link
                          </span>
                          <span className="text-xs text-[#6B655D] leading-relaxed">
                            Anyone with this link (or who scans the back-cover QR code) can open, print, or clone this bentcher edition.
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={Boolean(activeBentcher.isPublic)}
                          disabled={cloudBusy}
                          onChange={(e) => onTogglePublicShare(e.target.checked)}
                          className="w-4 h-4 mt-1 accent-[#1E3A5F]"
                        />
                      </label>

                      {activeBentcher.isPublic && (
                        <div className="p-3.5 bg-[#FBF9F5] border border-[#D6CEBE] space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#855B2B]">
                              <Link2 className="w-3.5 h-3.5" />
                              <span>Shareable Guest Link</span>
                            </span>
                            <button
                              type="button"
                              onClick={handleCopyShareLink}
                              className="text-xs font-medium text-[#1E3A5F] hover:underline cursor-pointer"
                            >
                              {copiedShareLink ? 'Copied!' : 'Copy Link'}
                            </button>
                          </div>
                          <input
                            type="text"
                            readOnly
                            value={shareUrl}
                            onFocus={(e) => e.currentTarget.select()}
                            className="w-full px-2.5 py-1.5 text-xs bg-[#FFFFFF] border border-[#E4DDD0] text-[#44403C]"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Offline Shabbat Table Mode PWA Install Card */}
              <div className="pt-5 border-t border-[#EAE4D9] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#1C1917]">
                    Offline Shabbat Table App
                  </p>
                  <p className="text-xs text-[#6B655D] mt-0.5 leading-relaxed">
                    Install Zemiros Press on your device to access all lyrics, melodies, and saved bentchers without Wi-Fi or cell service.
                  </p>
                </div>
                <PWAInstallButton displayLang={displayLang} compact />
              </div>
            </div>
          )}
        </div>

        {/* Right: Live Booklet Preview (Toggled on mobile, sticky side-by-side on desktop, always prints) */}
        <div
          className={`lg:col-span-6 lg:sticky lg:top-24 ${
            mobilePane === 'edit' ? 'hidden lg:block print:block' : 'block'
          }`}
        >
          <BentcherPreview
            config={activeBentcher}
            allSongs={allSongs}
            allLiturgy={allLiturgy}
          />
        </div>
      </div>
    </div>
  );
}
