import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Maximize2,
  Minimize2,
  Plus,
  Sparkles,
  Users,
  X
} from 'lucide-react';
import { GlossaryEntry, lookupHebrewWord, stripNikud } from '../data/hebrewGlossary';
import { getKidsPromptForSong } from '../data/kidsPrompts';
import {
  DisplayLanguage,
  TransliterationStyle,
  UserRecording,
  ZemiraSong
} from '../types/zemirot';
import {
  hebrewToEnglishTranslit,
  resolveTransliterationLines
} from '../utils/transliteration';
import { UI_STRINGS } from '../utils/uiStrings';
import { AudioPanel } from './AudioPanel';
import { PWAInstallButton } from './PWAInstallButton';

interface SongReaderViewProps {
  song: ZemiraSong;
  prevSong?: ZemiraSong;
  nextSong?: ZemiraSong;
  displayLang: DisplayLanguage;
  onChangeDisplayLang: (lang: DisplayLanguage) => void;
  transliterationStyle: TransliterationStyle;
  onChangeTransliterationStyle: (style: TransliterationStyle) => void;
  isInBentcher: boolean;
  userRecordings: UserRecording[];
  cloudUser?: User | null;
  onSignInGoogle?: () => void;
  onBack: () => void;
  onSelectSong: (songId: string) => void;
  onToggleBentcherSong: (songId: string) => void;
  onOpenBentcherStudio: () => void;
  onAddRecording: (rec: UserRecording) => void;
  onDeleteRecording: (id: string) => void;
}

type ReadingLayout =
  | 'three-column'
  | 'interlinear'
  | 'hebrew-translit'
  | 'hebrew-english'
  | 'hebrew-only';

interface SelectedWordInfo {
  stanzaNumber: number;
  rawToken: string;
  entry: GlossaryEntry | null;
}

export function SongReaderView({
  song,
  prevSong,
  nextSong,
  displayLang,
  onChangeDisplayLang,
  transliterationStyle,
  onChangeTransliterationStyle,
  isInBentcher,
  userRecordings,
  cloudUser = null,
  onSignInGoogle,
  onBack,
  onSelectSong,
  onToggleBentcherSong,
  onOpenBentcherStudio,
  onAddRecording,
  onDeleteRecording
}: SongReaderViewProps) {
  const [readingLayout, setReadingLayout] = useState<ReadingLayout>('three-column');
  const [highlightAcrostic, setHighlightAcrostic] = useState<boolean>(Boolean(song.acrostic));
  const [wordExplorer, setWordExplorer] = useState<boolean>(false);
  const [showKidsPack, setShowKidsPack] = useState<boolean>(false);
  const [selectedWord, setSelectedWord] = useState<SelectedWordInfo | null>(null);
  const [tableMode, setTableMode] = useState<boolean>(false);
  const [largeType, setLargeType] = useState(false);

  // Melody-to-lyric synchronized highlight state
  const [playbackProgress, setPlaybackProgress] = useState({
    isPlaying: false,
    progressRatio: 0
  });
  const [syncedStanzaNumber, setSyncedStanzaNumber] = useState<number>(
    song.stanzas[0]?.number ?? 1
  );

  // Reset per-song reading helpers when song changes
  useEffect(() => {
    setHighlightAcrostic(Boolean(song.acrostic));
    setSelectedWord(null);
    setSyncedStanzaNumber(song.stanzas[0]?.number ?? 1);
    setPlaybackProgress({ isPlaying: false, progressRatio: 0 });
  }, [song.id, song.acrostic, song.stanzas]);

  const t = UI_STRINGS[displayLang];
  const isRu = displayLang === 'ru';
  const isHe = displayLang === 'he';
  const effectiveLarge = largeType || tableMode;

  const shownTitle = isRu && song.russianTitle ? song.russianTitle : isHe ? song.hebrewTitle : song.title;
  const shownSubtitle =
    isRu && song.russianSubtitle
      ? song.russianSubtitle
      : isHe
      ? `${song.title} · ${song.englishSubtitle}`
      : song.englishSubtitle;

  const isRussianOriginalSong =
    song.language === 'Russian / Ukrainian' || song.language === 'Russian & Hebrew';

  const hebrewColumnLabel =
    song.language === 'Russian / Ukrainian'
      ? isRu
        ? 'Транслитерация на иврите'
        : isHe
        ? 'תעתיק בעברית'
        : 'Hebrew Transliteration'
      : song.language === 'Russian & Hebrew'
      ? isRu
        ? 'Иврит / Транслитерация'
        : isHe
        ? 'עברית ותעתיק'
        : 'Hebrew & Transliteration'
      : isRu
      ? 'Иврит / Оригинал'
      : isHe
      ? 'מקור בעברית'
      : 'Hebrew / Original';

  const acrosticStanzas = song.stanzas.filter((st) => Boolean(st.acrosticLetter));

  const getActiveLineIndex = (stanzaNumber: number, lineCount: number): number => {
    if (!playbackProgress.isPlaying || stanzaNumber !== syncedStanzaNumber || lineCount <= 0) {
      return -1;
    }
    return Math.min(lineCount - 1, Math.floor(playbackProgress.progressRatio * lineCount));
  };

  const handleSelectWord = (stanzaNumber: number, token: string) => {
    const clean = stripNikud(token);
    if (!clean) return;
    setSelectedWord({
      stanzaNumber,
      rawToken: token,
      entry: lookupHebrewWord(token)
    });
  };

  const renderHebrewLine = (
    line: string,
    stanzaNumber: number,
    acrosticLetter?: string,
    isFirstLine = false
  ) => {
    if (wordExplorer) {
      const tokens = line.split(/\s+/).filter(Boolean);
      return (
        <span className="inline-flex flex-wrap gap-x-2 gap-y-0.5 justify-end">
          {tokens.map((tok, idx) => {
            const isSelected =
              selectedWord?.stanzaNumber === stanzaNumber && selectedWord?.rawToken === tok;
            const hasGloss = Boolean(lookupHebrewWord(tok));
            const isAcrosticToken = highlightAcrostic && acrosticLetter && isFirstLine && idx === 0;
            return (
              <button
                key={`${tok}-${idx}`}
                type="button"
                onClick={() => handleSelectWord(stanzaNumber, tok)}
                className={`px-0.5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1E3A5F] text-[#FFFFFF]'
                    : hasGloss
                    ? 'underline decoration-dotted decoration-[#855B2B]/70 underline-offset-4 hover:bg-[#F3EFE6] hover:text-[#1E3A5F]'
                    : 'hover:bg-[#F3EFE6]/80'
                }`}
              >
                {isAcrosticToken ? (
                  <span className={isSelected ? 'font-bold' : 'text-[#855B2B] font-bold'}>
                    {tok}
                  </span>
                ) : (
                  tok
                )}
              </button>
            );
          })}
        </span>
      );
    }

    if (!highlightAcrostic || !acrosticLetter || !isFirstLine || line.length === 0) {
      return line;
    }
    const match = line.match(/^([\u05D0-\u05EA][\u0591-\u05C7]*)(.*)$/);
    if (!match) return line;
    return (
      <>
        <span className="text-[#855B2B] font-bold">{match[1]}</span>
        {match[2]}
      </>
    );
  };

  const renderWordGlossaryBar = (stanzaNumber: number) => {
    if (!wordExplorer || !selectedWord || selectedWord.stanzaNumber !== stanzaNumber) {
      return null;
    }
    const { rawToken, entry } = selectedWord;
    const fallbackTranslit = hebrewToEnglishTranslit(rawToken, 'english');

    return (
      <div className="mt-5 p-4 bg-[#F3EFE6] border border-[#DFD8CA] flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline gap-3">
            <span dir="rtl" lang="he" className="font-hebrew text-2xl text-[#1E3A5F]">
              {rawToken}
            </span>
            <span className="text-xs italic text-[#57534E]">
              {entry ? entry.translit : fallbackTranslit}
            </span>
            {entry?.root && (
              <span className="text-xs text-[#855B2B]" dir="rtl" lang="he">
                שורש: {entry.root}
              </span>
            )}
          </div>
          {entry ? (
            <p className="text-sm text-[#1C1917] leading-relaxed">
              {isRu ? entry.ru : isHe ? entry.heNote : entry.en}
              {!isRu && !isHe && entry.ru ? (
                <span className="text-xs text-[#6B655D]"> · {entry.ru}</span>
              ) : null}
            </p>
          ) : (
            <p className="text-xs text-[#57534E]">
              {isRu
                ? 'Слово-связка или редкая поэтическая форма — ориентируйтесь на перевод строки рядом.'
                : isHe
                ? 'מילת יחס או צורה פיוטית — עיינו בתרגום השורה המקבילה.'
                : 'Connector or poetic inflection — see the parallel line translation for full context.'}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setSelectedWord(null)}
          className="p-1 text-[#6B655D] hover:text-[#1C1917] cursor-pointer"
          aria-label="Close word note"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  };

  return (
    <article
      className={`mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-10 lg:py-14 ${
        tableMode ? 'max-w-[920px]' : 'max-w-[1240px]'
      }`}
    >
      {/* Table Mode Sticky Minimal Bar */}
      {tableMode ? (
        <div className="pb-6 mb-6 border-b border-[#D6CEBE] flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#855B2B]">{t.tableMode}</p>
            <div className="flex flex-wrap items-baseline gap-3 mt-1">
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
                {shownTitle}
              </h1>
              {!isHe && (
                <span dir="rtl" lang="he" className="font-hebrew text-2xl text-[#1E3A5F]">
                  {song.hebrewTitle}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowKidsPack((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                showKidsPack
                  ? 'border-[#855B2B] bg-[#F3EFE6] text-[#855B2B]'
                  : 'border-[#DFD8CA] text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{t.kidsPackToggle}</span>
            </button>
            <button
              type="button"
              onClick={() => setWordExplorer((v) => !v)}
              className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                wordExplorer
                  ? 'border-[#855B2B] bg-[#F3EFE6] text-[#855B2B]'
                  : 'border-[#DFD8CA] text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {t.wordExplorer}
            </button>
            <PWAInstallButton displayLang={displayLang} compact />
            <button
              type="button"
              onClick={() => setTableMode(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>{t.exitTableMode}</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Top Breadcrumb & Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E4DDD0]">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.returnToAnthology}</span>
            </button>

            <div className="flex items-center gap-6 text-xs text-[#6B655D]">
              {prevSong && (
                <button
                  type="button"
                  onClick={() => onSelectSong(prevSong.id)}
                  className="inline-flex items-center gap-1.5 hover:text-[#1C1917] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{isRu && prevSong.russianTitle ? prevSong.russianTitle : prevSong.title}</span>
                </button>
              )}
              {prevSong && nextSong && <span aria-hidden="true">·</span>}
              {nextSong && (
                <button
                  type="button"
                  onClick={() => onSelectSong(nextSong.id)}
                  className="inline-flex items-center gap-1.5 hover:text-[#1C1917] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{isRu && nextSong.russianTitle ? nextSong.russianTitle : nextSong.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Song Title Masthead */}
          <header className="pt-8 pb-10 border-b border-[#E4DDD0]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-widest uppercase text-[#6B655D]">
              <span className="tabular-nums">{song.catalogNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{song.mealLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#855B2B]">{song.traditionLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{song.language}</span>
              <span aria-hidden="true">·</span>
              <span>{song.era}</span>
            </div>

            <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] text-[#1C1917] text-balance">
                  {shownTitle}
                </h1>
                <p className="font-serif italic text-xl text-[#57534E] mt-2">{shownSubtitle}</p>
                {!isRu && song.russianTitle && song.traditions.includes('chabad') && (
                  <p className="text-xs text-[#6B655D] mt-1.5">
                    Русское название: <span className="text-[#1C1917]">{song.russianTitle}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col lg:items-end gap-4">
                {!isHe && (
                  <p
                    dir="rtl"
                    lang="he"
                    className="font-hebrew text-3xl sm:text-4xl lg:text-5xl text-[#1E3A5F] leading-tight"
                  >
                    {song.hebrewTitle}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleBentcherSong(song.id)}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isInBentcher
                        ? 'bg-[#F3EFE6] text-[#1C1917] border border-[#CFC6B8] hover:bg-[#EAE4D9]'
                        : 'bg-[#1E3A5F] text-[#FFFFFF] hover:bg-[#162C49]'
                    }`}
                  >
                    {isInBentcher ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{isInBentcher ? t.includedInBentcher : t.addToBentcher}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenBentcherStudio}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-xs font-medium text-[#57534E] border border-[#E4DDD0] hover:border-[#1C1917] hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t.openBentcher}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTableMode(true)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-xs font-medium text-[#57534E] border border-[#E4DDD0] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{t.tableMode}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('song-audio-panel')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                    className="lg:hidden inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] text-xs font-medium text-[#1E3A5F] bg-[#F3EFE6] border border-[#DFD8CA] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{isRu ? 'Аудио и тон ↓' : isHe ? 'ניגון וסולם ↓' : 'Audio & Key ↓'}</span>
                  </button>
                </div>
              </div>
            </div>
          </header>
        </>
      )}

      {/* Main Reading Canvas */}
      <div
        className={`${
          tableMode ? 'mt-4' : 'mt-7 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'
        }`}
      >
        {/* Left 8 Columns (or Full Width in Table Mode): Reading Controls, Full Text, and Historical Essay */}
        <div className={tableMode ? 'w-full' : 'lg:col-span-8'}>
          {/* Reading Mode Toolbar */}
          <div className="pb-5 border-b border-[#EAE4D9] space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3.5">
              <div
                className="flex items-center gap-1 p-1 bg-[#F3EFE6] overflow-x-auto no-scrollbar max-w-full"
                role="tablist"
                aria-label="Reading layout"
              >
                {(
                  [
                    ['three-column', isRu ? '3 колонки' : isHe ? 'מקביל' : 'Parallel'],
                    ['interlinear', isRu ? 'Построчно' : isHe ? 'שורה-שורה' : 'Interlinear'],
                    [
                      'hebrew-translit',
                      isRu ? 'Иврит и трансл.' : isHe ? 'עברית ותעתיק' : 'Hebrew & Translit.'
                    ],
                    [
                      'hebrew-english',
                      isRu ? 'Иврит и перевод' : isHe ? 'עברית וביאור' : 'Hebrew & Meaning'
                    ],
                    ['hebrew-only', isRu ? 'Только иврит' : isHe ? 'עברית בלבד' : 'Hebrew Only']
                  ] as const
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={readingLayout === mode}
                    onClick={() => setReadingLayout(mode)}
                    className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      readingLayout === mode
                        ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                        : 'text-[#6B655D] hover:text-[#1C1917]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs">
                <div className="inline-flex items-center gap-0.5 p-0.5 bg-[#F3EFE6]">
                  {(
                    [
                      ['en', 'English'],
                      ['ru', 'Русский'],
                      ['he', 'עברית']
                    ] as const
                  ).map(([code, label]) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onChangeDisplayLang(code)}
                      className={`px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        displayLang === code
                          ? code === 'en'
                            ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                            : 'bg-[#1E3A5F] text-[#FFFFFF]'
                          : 'text-[#6B655D] hover:text-[#1C1917]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setWordExplorer((v) => !v);
                    setSelectedWord(null);
                  }}
                  className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                    wordExplorer
                      ? 'text-[#1E3A5F] font-medium underline underline-offset-4'
                      : 'text-[#6B655D] hover:text-[#1C1917]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.wordExplorer}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowKidsPack((v) => !v)}
                  className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                    showKidsPack
                      ? 'text-[#855B2B] font-medium underline underline-offset-4'
                      : 'text-[#6B655D] hover:text-[#1C1917]'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>{t.kidsPackToggle}</span>
                </button>

                {song.acrostic && (
                  <button
                    type="button"
                    onClick={() => setHighlightAcrostic((v) => !v)}
                    className={`transition-colors whitespace-nowrap cursor-pointer ${
                      highlightAcrostic
                        ? 'text-[#855B2B] font-medium underline underline-offset-4'
                        : 'text-[#6B655D] hover:text-[#1C1917]'
                    }`}
                  >
                    {t.acrosticHighlight}
                  </button>
                )}

                {!tableMode && (
                  <button
                    type="button"
                    onClick={() => setLargeType((v) => !v)}
                    className={`transition-colors whitespace-nowrap cursor-pointer ${
                      largeType
                        ? 'text-[#1E3A5F] font-medium underline underline-offset-4'
                        : 'text-[#6B655D] hover:text-[#1C1917]'
                    }`}
                  >
                    {largeType ? t.standardPrint : t.largePrint}
                  </button>
                )}
              </div>
            </div>

            {/* Transliteration Pronunciation & Script Bar */}
            {readingLayout !== 'hebrew-only' && readingLayout !== 'hebrew-english' && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-3 border-t border-[#EFE9DD]">
                <span className="text-[11px] uppercase tracking-widest text-[#6B655D]">
                  {t.transliterationScript}
                </span>
                <div
                  className="flex items-center gap-1 p-0.5 bg-[#F3EFE6] overflow-x-auto no-scrollbar max-w-full"
                  role="group"
                  aria-label="Transliteration script"
                >
                  {(
                    [
                      ['english', 'English (Israeli)'],
                      ['ashkenazi', 'English (Ashkenazi)'],
                      ['russian', 'Русский (Кириллица)'],
                      ['english-russian', 'English + Русский']
                    ] as const
                  ).map(([styleId, label]) => (
                    <button
                      key={styleId}
                      type="button"
                      onClick={() => onChangeTransliterationStyle(styleId)}
                      className={`px-3 sm:px-2.5 py-2 sm:py-1 min-h-[38px] sm:min-h-0 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        transliterationStyle === styleId
                          ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                          : 'text-[#6B655D] hover:text-[#1C1917]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Word Study Guidance Line */}
            {wordExplorer && (
              <p className="text-xs text-[#57534E] pt-2 border-t border-[#EFE9DD]">
                {isRu
                  ? 'Нажмите на любое слово на иврите или арамейском, чтобы увидеть его корень (шореш) и значение.'
                  : isHe
                  ? 'לחצו על כל מילה בפיוט כדי להציג שורש, תעתיק וביאור.'
                  : 'Click any Hebrew or Aramaic word below to inspect its root (shoresh), pronunciation, and meaning.'}
              </p>
            )}
          </div>

          {/* Interactive Acrostic Explorer Strip */}
          {highlightAcrostic && song.acrostic && acrosticStanzas.length > 0 && (
            <div className="mt-6 p-4 bg-[#F3EFE6]/70 border border-[#E4DDD0] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#855B2B]">
                  {isRu
                    ? 'Интерактивный акростих поэта'
                    : isHe
                    ? 'חתימת הפייטן (אקרוסטיכון)'
                    : 'Poet’s Acrostic Signature'}
                </p>
                <p className="text-xs text-[#44403C] mt-0.5">{song.acrostic}</p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5" dir="rtl" lang="he">
                {acrosticStanzas.map((st) => (
                  <button
                    key={st.number}
                    type="button"
                    onClick={() => {
                      setSyncedStanzaNumber(st.number);
                      document
                        .getElementById(`stanza-${st.number}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="w-8 h-8 flex items-center justify-center bg-[#FFFFFF] border border-[#D6CEBE] font-hebrew text-lg text-[#855B2B] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors cursor-pointer"
                    title={`Jump to Stanza ${st.number}`}
                  >
                    {st.acrosticLetter}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Kids' Table Pack Card */}
          {showKidsPack &&
            (() => {
              const prompt = getKidsPromptForSong(song, displayLang);
              return (
                <section
                  aria-label="Kids table story and singing prompt"
                  className="mt-6 p-5 bg-[#FAF6EE] border border-[#DFD8CA] space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[11px] uppercase tracking-widest text-[#855B2B] font-medium">
                      {isRu
                        ? 'Детский и семейный стол · История за 1 минуту'
                        : isHe
                        ? 'פינת ילדים ומשפחה · סיפור לדקה'
                        : 'Kids’ & Family Table Pack · 1-Minute Story'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowKidsPack(false)}
                      className="p-1 text-[#6B655D] hover:text-[#1C1917] cursor-pointer"
                      aria-label="Hide kids table pack"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-serif text-[17px] text-[#1C1917] leading-relaxed">
                    {prompt.story}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E4DDD0] text-xs">
                    <div>
                      <p className="uppercase tracking-wider text-[10px] text-[#855B2B] font-medium">
                        {isRu ? 'Вопрос за столом' : isHe ? 'שאלה לשולחן' : 'Table Question'}
                      </p>
                      <p className="mt-1 text-[#292524] leading-relaxed">{prompt.question}</p>
                    </div>
                    <div>
                      <p className="uppercase tracking-wider text-[10px] text-[#1E3A5F] font-medium">
                        {isRu ? 'Как спеть вместе' : isHe ? 'רעיון לשירה' : 'Singing Prompt'}
                      </p>
                      <p className="mt-1 text-[#292524] leading-relaxed">{prompt.singPrompt}</p>
                    </div>
                  </div>
                </section>
              );
            })()}

          {/* Stanzas */}
          <section aria-label="Song lyrics" className="divide-y divide-[#EAE4D9]">
            {song.stanzas.map((stanza) => {
              const translationLines =
                isRu && stanza.russian && stanza.russian.length > 0
                  ? stanza.russian
                  : stanza.translation;
              const showRussianAlongside =
                !isRu &&
                stanza.russian &&
                stanza.russian.length > 0 &&
                isRussianOriginalSong;
              const resolvedTranslit = resolveTransliterationLines(stanza, transliterationStyle);
              const translitLabel = isRu ? resolvedTranslit.labelRu : resolvedTranslit.labelEn;
              const activeLineIdx = getActiveLineIndex(stanza.number, stanza.hebrew.length);
              const isSyncedStanza =
                playbackProgress.isPlaying && syncedStanzaNumber === stanza.number;

              return (
                <div key={stanza.number} id={`stanza-${stanza.number}`} className="py-8">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-2.5 text-xs text-[#6B655D]">
                      <span className="tabular-nums font-medium">
                        {String(stanza.number).padStart(2, '0')}
                      </span>
                      {stanza.label && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-serif italic text-sm text-[#57534E]">
                            {stanza.label}
                          </span>
                        </>
                      )}
                      {stanza.isRefrain && !stanza.label && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-serif italic text-sm text-[#855B2B]">
                            {isRu ? 'Припев' : isHe ? 'פזמון' : 'Refrain'}
                          </span>
                        </>
                      )}
                      {playbackProgress.isPlaying && (
                        <>
                          <span aria-hidden="true">·</span>
                          {isSyncedStanza ? (
                            <span className="text-[#1E3A5F] font-medium">
                              {isRu ? 'Синхронизация мелодии' : isHe ? 'מעקב נגינה פעיל' : 'Following Melody'}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSyncedStanzaNumber(stanza.number)}
                              className="text-[#6B655D] hover:text-[#1E3A5F] underline underline-offset-2 cursor-pointer"
                            >
                              {isRu ? 'Следить здесь' : isHe ? 'עקוב כאן' : 'Follow Here'}
                            </button>
                          )}
                        </>
                      )}
                    </div>
                    {stanza.acrosticLetter && highlightAcrostic && (
                      <span className="text-xs text-[#855B2B]">
                        {isRu ? 'Буква акростиха: ' : isHe ? 'אות אקרוסטיכון: ' : 'Acrostic initial: '}
                        <span className="font-hebrew text-sm">{stanza.acrosticLetter}</span>
                      </span>
                    )}
                  </div>

                  {/* THREE-COLUMN PARALLEL */}
                  {readingLayout === 'three-column' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
                      {/* English or Russian Translation */}
                      <div className="order-3 md:order-1 space-y-1.5">
                        <p className="text-[11px] uppercase tracking-widest text-[#8A8277] mb-2">
                          {isRu ? 'Русский перевод' : isHe ? 'תרגום' : 'Translation'}
                        </p>
                        {translationLines.map((line, i) => (
                          <p
                            key={i}
                            className={`font-serif text-[#292524] leading-relaxed transition-colors ${
                              effectiveLarge ? 'text-xl' : 'text-[17px]'
                            } ${activeLineIdx === i ? 'bg-[#F3EFE6] px-2 -mx-2 text-[#1C1917]' : ''}`}
                          >
                            {line}
                          </p>
                        ))}
                        {showRussianAlongside && stanza.russian && (
                          <div className="pt-2.5 mt-2.5 border-t border-[#EAE4D9] space-y-1">
                            <p className="text-[10px] uppercase tracking-widest text-[#855B2B]">
                              Русский текст
                            </p>
                            {stanza.russian.map((rLine, rIdx) => (
                              <p key={rIdx} className="text-xs text-[#44403C] leading-relaxed">
                                {rLine}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Transliteration */}
                      <div className="order-2 space-y-1.5">
                        <p className="text-[11px] uppercase tracking-widest text-[#8A8277] mb-2">
                          {translitLabel}
                        </p>
                        {resolvedTranslit.primary.map((line, i) => (
                          <p
                            key={i}
                            className={`text-[#57534E] italic leading-relaxed transition-colors ${
                              effectiveLarge ? 'text-base' : 'text-sm'
                            } ${activeLineIdx === i ? 'bg-[#F3EFE6] px-2 -mx-2 text-[#1C1917] font-medium' : ''}`}
                          >
                            {line}
                          </p>
                        ))}
                        {resolvedTranslit.secondary && resolvedTranslit.secondary.length > 0 && (
                          <div className="pt-2.5 mt-2.5 border-t border-[#EAE4D9] space-y-1">
                            <p className="text-[10px] uppercase tracking-widest text-[#855B2B]">
                              Русская транслитерация
                            </p>
                            {resolvedTranslit.secondary.map((rLine, i) => (
                              <p
                                key={i}
                                className={`text-[#57534E] leading-relaxed ${
                                  effectiveLarge ? 'text-base' : 'text-sm'
                                }`}
                              >
                                {rLine}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Hebrew / Hebrew Transliteration */}
                      <div className="order-1 md:order-3 space-y-2 text-right" dir="rtl" lang="he">
                        <p
                          dir="ltr"
                          className="text-[11px] uppercase tracking-widest text-[#8A8277] mb-2 text-right"
                        >
                          {hebrewColumnLabel}
                        </p>
                        {stanza.hebrew.map((line, i) => (
                          <p
                            key={i}
                            className={`font-hebrew text-[#1C1917] leading-[1.8] transition-colors ${
                              effectiveLarge ? 'text-3xl' : 'text-2xl'
                            } ${activeLineIdx === i ? 'bg-[#F3EFE6] px-2 -mx-2 text-[#1E3A5F]' : ''}`}
                          >
                            {renderHebrewLine(line, stanza.number, stanza.acrosticLetter, i === 0)}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* INTERLINEAR LINE-BY-LINE */}
                  {readingLayout === 'interlinear' && (
                    <div className="space-y-6">
                      {stanza.hebrew.map((hebLine, idx) => (
                        <div
                          key={idx}
                          className={`space-y-1 transition-colors ${
                            activeLineIdx === idx ? 'bg-[#F3EFE6] p-3 -mx-3' : ''
                          }`}
                        >
                          <p
                            dir="rtl"
                            lang="he"
                            className={`font-hebrew leading-[1.7] ${
                              effectiveLarge ? 'text-3xl' : 'text-2xl'
                            } ${activeLineIdx === idx ? 'text-[#1E3A5F]' : 'text-[#1C1917]'}`}
                          >
                            {renderHebrewLine(hebLine, stanza.number, stanza.acrosticLetter, idx === 0)}
                          </p>
                          {resolvedTranslit.primary[idx] && (
                            <p
                              className={`text-[#57534E] italic ${
                                effectiveLarge ? 'text-base' : 'text-sm'
                              }`}
                            >
                              {resolvedTranslit.primary[idx]}
                            </p>
                          )}
                          {resolvedTranslit.secondary?.[idx] && (
                            <p
                              className={`text-[#6B655D] ${
                                effectiveLarge ? 'text-base' : 'text-sm'
                              }`}
                            >
                              {resolvedTranslit.secondary[idx]}
                            </p>
                          )}
                          {translationLines[idx] && (
                            <p
                              className={`font-serif text-[#292524] ${
                                effectiveLarge ? 'text-xl' : 'text-lg'
                              }`}
                            >
                              {translationLines[idx]}
                            </p>
                          )}
                          {showRussianAlongside && stanza.russian?.[idx] && (
                            <p className="text-xs text-[#855B2B]">{stanza.russian[idx]}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* HEBREW & TRANSLITERATION */}
                  {readingLayout === 'hebrew-translit' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="order-2 md:order-1 space-y-2">
                        <p className="text-[11px] uppercase tracking-widest text-[#8A8277] mb-2">
                          {translitLabel}
                        </p>
                        {resolvedTranslit.primary.map((line, i) => (
                          <p
                            key={i}
                            className={`text-[#292524] italic leading-relaxed transition-colors ${
                              effectiveLarge ? 'text-lg' : 'text-base'
                            } ${activeLineIdx === i ? 'bg-[#F3EFE6] px-2 -mx-2 text-[#1E3A5F]' : ''}`}
                          >
                            {line}
                          </p>
                        ))}
                        {resolvedTranslit.secondary && resolvedTranslit.secondary.length > 0 && (
                          <div className="pt-3 mt-3 border-t border-[#EAE4D9] space-y-1.5">
                            <p className="text-[10px] uppercase tracking-widest text-[#855B2B]">
                              Русская транслитерация
                            </p>
                            {resolvedTranslit.secondary.map((rLine, i) => (
                              <p
                                key={i}
                                className={`text-[#44403C] leading-relaxed ${
                                  effectiveLarge ? 'text-lg' : 'text-base'
                                }`}
                              >
                                {rLine}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="order-1 md:order-2 space-y-2 text-right" dir="rtl" lang="he">
                        <p
                          dir="ltr"
                          className="text-[11px] uppercase tracking-widest text-[#8A8277] mb-2 text-right"
                        >
                          {hebrewColumnLabel}
                        </p>
                        {stanza.hebrew.map((line, i) => (
                          <p
                            key={i}
                            className={`font-hebrew text-[#1C1917] leading-[1.8] transition-colors ${
                              effectiveLarge ? 'text-3xl' : 'text-2xl'
                            } ${activeLineIdx === i ? 'bg-[#F3EFE6] px-2 -mx-2 text-[#1E3A5F]' : ''}`}
                          >
                            {renderHebrewLine(line, stanza.number, stanza.acrosticLetter, i === 0)}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* HEBREW & TRANSLATION */}
                  {readingLayout === 'hebrew-english' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="order-2 md:order-1 space-y-1.5">
                        <p className="text-[11px] uppercase tracking-widest text-[#8A8277] mb-2">
                          {isRu ? 'Русский перевод' : isHe ? 'תרגום' : 'Translation'}
                        </p>
                        {translationLines.map((line, i) => (
                          <p
                            key={i}
                            className={`font-serif text-[#292524] leading-relaxed transition-colors ${
                              effectiveLarge ? 'text-xl' : 'text-lg'
                            } ${activeLineIdx === i ? 'bg-[#F3EFE6] px-2 -mx-2 text-[#1C1917]' : ''}`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                      <div className="order-1 md:order-2 space-y-2 text-right" dir="rtl" lang="he">
                        <p
                          dir="ltr"
                          className="text-[11px] uppercase tracking-widest text-[#8A8277] mb-2 text-right"
                        >
                          {hebrewColumnLabel}
                        </p>
                        {stanza.hebrew.map((line, i) => (
                          <p
                            key={i}
                            className={`font-hebrew text-[#1C1917] leading-[1.8] transition-colors ${
                              effectiveLarge ? 'text-3xl' : 'text-2xl'
                            } ${activeLineIdx === i ? 'bg-[#F3EFE6] px-2 -mx-2 text-[#1E3A5F]' : ''}`}
                          >
                            {renderHebrewLine(line, stanza.number, stanza.acrosticLetter, i === 0)}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* HEBREW ONLY */}
                  {readingLayout === 'hebrew-only' && (
                    <div className="space-y-2.5 text-right max-w-xl ml-auto" dir="rtl" lang="he">
                      <p
                        dir="ltr"
                        className="text-[11px] uppercase tracking-widest text-[#8A8277] mb-2 text-right"
                      >
                        {hebrewColumnLabel}
                      </p>
                      {stanza.hebrew.map((line, i) => (
                        <p
                          key={i}
                          className={`font-hebrew text-[#1C1917] leading-[1.85] transition-colors ${
                            effectiveLarge ? 'text-4xl' : 'text-3xl'
                          } ${activeLineIdx === i ? 'bg-[#F3EFE6] px-2 -mx-2 text-[#1E3A5F]' : ''}`}
                        >
                          {renderHebrewLine(line, stanza.number, stanza.acrosticLetter, i === 0)}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Inline Word Study Card (when a word in this stanza is clicked) */}
                  {renderWordGlossaryBar(stanza.number)}
                </div>
              );
            })}
          </section>

          {!tableMode && (
            <>
              {/* Editorial Pull Quote */}
              <figure className="my-10 py-8 border-y border-[#D6CEBE]">
                <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#1C1917] leading-snug text-balance">
                  “{song.pullQuote}”
                </blockquote>
                <figcaption className="mt-3 text-xs tracking-widest uppercase text-[#6B655D]">
                  {shownTitle} · {song.author}
                </figcaption>
              </figure>

              {/* Historical & Liturgical Commentary */}
              <section aria-label="Historical commentary" className="pt-4">
                <p className="text-xs tracking-widest uppercase text-[#6B655D]">
                  {t.historyHeading}
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#1C1917] mt-1.5">
                  {isRu
                    ? `История: ${shownTitle}`
                    : isHe
                    ? `מקורות: ${song.hebrewTitle}`
                    : `Origins of ${song.title}`}
                </h2>

                <div className="mt-6 max-w-2xl space-y-5 text-[15px] leading-[1.8] text-[#292524]">
                  <p className={isHe ? '' : 'editorial-dropcap'}>
                    {isRu && song.russianHistoryLead ? song.russianHistoryLead : song.historyLead}
                  </p>
                  {(isRu && song.russianHistoryBody
                    ? song.russianHistoryBody
                    : song.historyBody
                  ).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-[#EAE4D9] max-w-2xl">
                  <p className="text-xs tracking-widest uppercase text-[#6B655D]">
                    {t.tableCustomLabel}
                  </p>
                  <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                    {isRu && song.russianTableCustom ? song.russianTableCustom : song.tableCustom}
                  </p>
                </div>
              </section>
            </>
          )}
        </div>

        {/* Right 4 Columns: Audio Player & Archival Accession Record (Hidden in Table Mode) */}
        {!tableMode && (
          <aside id="song-audio-panel" className="lg:col-span-4 space-y-8 lg:sticky lg:top-24 scroll-mt-20">
            <AudioPanel
              song={song}
              userRecordings={userRecordings}
              cloudUser={cloudUser}
              onSignInGoogle={onSignInGoogle}
              onAddRecording={onAddRecording}
              onDeleteRecording={onDeleteRecording}
              onPlaybackProgress={setPlaybackProgress}
            />

            {/* Museum Accession Definition List */}
            <section
              aria-label="Archival metadata"
              className="bg-[#F3EFE6]/65 border border-[#E4DDD0] p-6"
            >
              <p className="text-xs tracking-widest uppercase text-[#6B655D]">
                {isRu ? 'Архивная карточка' : isHe ? 'כרטיס ארכיון' : 'Archival Record'}
              </p>
              <dl className="mt-4 divide-y divide-[#E4DDD0] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B655D] shrink-0">
                    {isRu ? 'Каталог №' : isHe ? 'מספר קטלוגי' : 'Catalog No.'}
                  </dt>
                  <dd className="text-[#1C1917] text-right tabular-nums">{song.catalogNumber}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B655D] shrink-0">
                    {isRu ? 'Традиция' : isHe ? 'מסורת' : 'Tradition'}
                  </dt>
                  <dd className="text-[#1C1917] text-right">{song.traditionLabel}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B655D] shrink-0">
                    {isRu ? 'Автор' : isHe ? 'מחבר' : 'Author'}
                  </dt>
                  <dd className="text-[#1C1917] text-right">{song.author}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B655D] shrink-0">
                    {isRu ? 'Эпоха' : isHe ? 'תקופה' : 'Period'}
                  </dt>
                  <dd className="text-[#1C1917] text-right">{song.era}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B655D] shrink-0">
                    {isRu ? 'Происхождение' : isHe ? 'מקור' : 'Provenance'}
                  </dt>
                  <dd className="text-[#1C1917] text-right">{song.origin}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B655D] shrink-0">
                    {isRu ? 'Язык' : isHe ? 'שפה' : 'Language'}
                  </dt>
                  <dd className="text-[#1C1917] text-right">{song.language}</dd>
                </div>
                {song.acrostic && (
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#6B655D] shrink-0">
                      {isRu ? 'Акростих' : isHe ? 'אקרוסטיכון' : 'Acrostic'}
                    </dt>
                    <dd className="text-[#1C1917] text-right">{song.acrostic}</dd>
                  </div>
                )}
                <div className="py-3">
                  <dt className="text-[#6B655D] mb-1">
                    {isRu ? 'Поэтическая структура' : isHe ? 'מבנה פיוטי' : 'Poetic Structure'}
                  </dt>
                  <dd className="text-[#1C1917] text-xs leading-relaxed">{song.meterNote}</dd>
                </div>
              </dl>
            </section>
          </aside>
        )}
      </div>
    </article>
  );
}
