import React, { useMemo, useState } from 'react';
import { NUSACH_OPTIONS, resolveLiturgyForNusach } from '../data/nusachLiturgy';
import {
  BentcherConfig,
  BentcherThemeId,
  LiturgyBlock,
  TransliterationStyle,
  ZemiraSong
} from '../types/zemirot';
import { getKidsPromptForSong } from '../data/kidsPrompts';
import { getCoverImageFilterStyle } from '../utils/imageUpload';
import { resolveTransliterationLines } from '../utils/transliteration';
import { BentcherEmblem } from './BentcherEmblem';
import { QrCodeSvg } from './QrCodeSvg';

interface BentcherPreviewProps {
  config: BentcherConfig;
  allSongs: ZemiraSong[];
  allLiturgy: LiturgyBlock[];
}

export const BENTCHER_THEMES: Record<
  BentcherThemeId,
  {
    label: string;
    description: string;
    coverBg: string;
    coverText: string;
    coverMuted: string;
    coverBorder: string;
    accentColor: string;
    pageBg: string;
  }
> = {
  'jerusalem-stone': {
    label: 'Jerusalem Stone',
    description: 'Warm archival ivory with deep lapis ink and bronze border',
    coverBg: '#F7F3EA',
    coverText: '#1E3A5F',
    coverMuted: '#5C574F',
    coverBorder: '#855B2B',
    accentColor: '#1E3A5F',
    pageBg: '#FDFBF7'
  },
  'safed-ink': {
    label: 'Safed Ink',
    description: 'Crisp gallery white with antique charcoal typography',
    coverBg: '#FFFFFF',
    coverText: '#1C1917',
    coverMuted: '#6B655D',
    coverBorder: '#1C1917',
    accentColor: '#1C1917',
    pageBg: '#FFFFFF'
  },
  'sephardic-gold': {
    label: 'Sephardic Gold',
    description: 'Warm parchment cream paired with burnished bronze ink',
    coverBg: '#F4EDE0',
    coverText: '#3A2616',
    coverMuted: '#725B43',
    coverBorder: '#9A6F2E',
    accentColor: '#855B2B',
    pageBg: '#FCF9F2'
  },
  'midnight-kiddush': {
    label: 'Midnight Kiddush',
    description: 'Deep indigo linen cover with pale gold foil lines and ivory pages',
    coverBg: '#16263F',
    coverText: '#FBF9F5',
    coverMuted: '#CBD5E1',
    coverBorder: '#C6A46D',
    accentColor: '#1E3A5F',
    pageBg: '#FDFBF7'
  }
};

type PreviewTab = 'cover' | 'dedication' | 'interior' | 'back-cover' | 'booklet';

interface LogicalPage {
  id: string;
  pageNumber: number;
  label: string;
  node: React.ReactNode;
}

function getScaleClasses(size: BentcherConfig['fontSize']) {
  if (size === 'compact') {
    return {
      hebrew: 'text-lg leading-[1.65]',
      translit: 'text-xs leading-relaxed',
      english: 'text-sm leading-relaxed'
    };
  }
  if (size === 'large') {
    return {
      hebrew: 'text-2xl leading-[1.8]',
      translit: 'text-sm leading-relaxed',
      english: 'text-lg leading-relaxed'
    };
  }
  return {
    hebrew: 'text-xl leading-[1.75]',
    translit: 'text-[13px] leading-relaxed',
    english: 'text-[15px] leading-relaxed'
  };
}

export function BentcherPreview({ config, allSongs, allLiturgy }: BentcherPreviewProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('cover');
  const theme = BENTCHER_THEMES[config.theme];
  const scale = getScaleClasses(config.fontSize);
  const isRu = config.translationLanguage === 'ru';
  const isHe = config.translationLanguage === 'he';
  const nusachId = config.nusach ?? 'ashkenaz';
  const nusachInfo = NUSACH_OPTIONS.find((n) => n.id === nusachId) ?? NUSACH_OPTIONS[0];
  const translitStyle: TransliterationStyle =
    config.transliterationStyle ?? (isRu ? 'russian' : 'english');
  const includeBackCoverQr = config.includeBackCoverQr !== false;
  const isBooklet2Up = config.printFormat === 'booklet-2up';

  const selectedLiturgy = config.includedLiturgyIds
    .map((id) => allLiturgy.find((l) => l.id === id))
    .filter((l): l is LiturgyBlock => Boolean(l))
    .map((block) => resolveLiturgyForNusach(block, nusachId));

  const selectedSongs = config.selectedSongIds
    .map((id) => allSongs.find((s) => s.id === id))
    .filter((s): s is ZemiraSong => Boolean(s));

  const totalEntries = selectedLiturgy.length + selectedSongs.length + config.customSongs.length;

  const qrTargetUrl = useMemo(() => {
    const base =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://zemiros-press.app/';
    if (config.cloudSynced && config.isPublic && config.id) {
      return `${base}?bentcher=${encodeURIComponent(config.id)}`;
    }
    return `${base}#audio`;
  }, [config.cloudSynced, config.isPublic, config.id]);

  const renderCoverSheet = (compact = false) => (
    <div
      className={`relative w-full ${
        compact ? 'min-h-[340px] p-5' : 'bentcher-print-page mx-auto max-w-[460px] aspect-[148/210] p-8 sm:p-10 border border-[#D6CEBE] shadow-sm'
      } flex flex-col justify-between`}
      style={{ backgroundColor: theme.coverBg, color: theme.coverText }}
    >
      <div
        className={`absolute ${compact ? 'inset-2.5' : 'inset-4'} pointer-events-none border`}
        style={{ borderColor: theme.coverBorder, opacity: 0.45 }}
      />
      <div
        className={`absolute ${compact ? 'inset-3.5' : 'inset-[22px]'} pointer-events-none border`}
        style={{ borderColor: theme.coverBorder, opacity: 0.2 }}
      />

      <div className="relative text-center pt-3">
        <p
          className="text-[10px] uppercase tracking-[0.22em]"
          style={{ color: theme.coverMuted }}
        >
          {config.occasion || 'Shabbat Edition'}
        </p>
        {config.hebrewDate && (
          <p
            dir="rtl"
            lang="he"
            className="font-hebrew text-sm mt-1.5"
            style={{ color: theme.coverMuted }}
          >
            {config.hebrewDate}
          </p>
        )}
      </div>

      <div className="relative flex flex-col items-center text-center my-auto py-4">
        {config.coverImageDataUrl ? (
          <div
            className={`${
              compact ? 'w-20 h-20' : 'w-28 h-28 sm:w-32 sm:h-32'
            } overflow-hidden border p-1`}
            style={{ borderColor: theme.coverBorder }}
          >
            <img
              src={config.coverImageDataUrl}
              alt="Custom cover artwork"
              className="w-full h-full object-cover"
              style={getCoverImageFilterStyle(config.coverImageStyle)}
            />
          </div>
        ) : (
          <div style={{ color: theme.coverBorder }}>
            <BentcherEmblem
              emblem={config.emblem}
              monogram={config.monogramLetters}
              className={compact ? 'w-11 h-11' : 'w-16 h-16'}
            />
          </div>
        )}

        {config.hebrewTitle && (
          <p
            dir="rtl"
            lang="he"
            className={`font-hebrew mt-4 leading-snug ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'}`}
          >
            {config.hebrewTitle}
          </p>
        )}

        <h2
          className={`font-serif font-medium mt-2 leading-tight text-balance ${
            compact ? 'text-2xl' : 'text-3xl sm:text-4xl'
          }`}
        >
          {config.title || 'Shabbat Zemirot'}
        </h2>

        <div
          className="w-10 h-px my-4"
          style={{ backgroundColor: theme.coverBorder, opacity: 0.6 }}
        />

        <p className="text-[11px] tracking-widest uppercase" style={{ color: theme.coverMuted }}>
          {config.dateLabel}
        </p>
        {config.shabbatTimesNote && (
          <p className="text-[10px] mt-1.5 tracking-wide" style={{ color: theme.coverMuted }}>
            {config.shabbatTimesNote}
          </p>
        )}
      </div>

      <div className="relative text-center pb-1">
        <p className="text-[10px] tracking-widest uppercase" style={{ color: theme.coverMuted }}>
          {totalEntries} {isRu ? 'разделов' : isHe ? 'קטעים' : 'Selections'} ·{' '}
          {isRu ? nusachInfo.russianLabel : isHe ? nusachInfo.hebrewLabel : nusachInfo.label}
        </p>
      </div>
    </div>
  );

  const renderDedicationSheet = (compact = false) => (
    <div
      className={`w-full text-[#1C1917] flex flex-col justify-between ${
        compact
          ? 'min-h-[340px] p-5'
          : 'bentcher-print-page mx-auto max-w-[460px] min-h-[580px] p-8 sm:p-10 border border-[#D6CEBE] shadow-sm'
      }`}
      style={{ backgroundColor: theme.pageBg }}
    >
      <div>
        <div className="text-center pb-6 border-b border-[#E4DDD0]">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655D]">
            {isRu ? 'Посвящение' : isHe ? 'הקדשה' : 'Dedication'}
          </p>
          <h3
            className={`font-serif font-medium mt-1.5 ${compact ? 'text-xl' : 'text-2xl'}`}
            style={{ color: theme.accentColor }}
          >
            {config.dedicationHeading || 'Welcome to Our Table'}
          </h3>
          <p className="font-serif italic text-sm text-[#44403C] mt-2.5 leading-relaxed max-w-xs mx-auto">
            {config.dedicationText}
          </p>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655D]">
              {isRu ? 'Содержание' : isHe ? 'תוכן העניינים' : 'Table of Contents'}
            </p>
            <span className="text-[10px] text-[#855B2B]">
              {isRu ? nusachInfo.russianLabel : isHe ? nusachInfo.hebrewLabel : nusachInfo.label}
            </span>
          </div>

          {totalEntries === 0 ? (
            <p className="text-xs text-[#6B655D] italic font-serif">
              {isRu
                ? 'Выберите благословения или песни в редакторе, чтобы наполнить бенчер.'
                : isHe
                ? 'בחרו ברכות או זמירות בעורך כדי להוסיף לברכון.'
                : 'Select liturgy or songs from the editor to populate your bentcher.'}
            </p>
          ) : (
            <ol className="divide-y divide-[#EAE4D9] text-xs">
              {selectedLiturgy.map((item, idx) => (
                <li key={item.id} className="py-1.5 flex items-baseline justify-between gap-3">
                  <span className="truncate">
                    <span className="text-[11px] text-[#8A8277] tabular-nums mr-2">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-sm">
                      {isRu && item.russianTitle ? item.russianTitle : item.title}
                    </span>
                  </span>
                  <span dir="rtl" lang="he" className="font-hebrew text-xs text-[#57534E] shrink-0">
                    {item.hebrewTitle}
                  </span>
                </li>
              ))}

              {selectedSongs.map((song, idx) => (
                <li key={song.id} className="py-1.5 flex items-baseline justify-between gap-3">
                  <span className="truncate">
                    <span className="text-[11px] text-[#8A8277] tabular-nums mr-2">
                      {String(selectedLiturgy.length + idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-sm">
                      {isRu && song.russianTitle ? song.russianTitle : song.title}
                    </span>
                  </span>
                  <span dir="rtl" lang="he" className="font-hebrew text-xs text-[#57534E] shrink-0">
                    {song.hebrewTitle}
                  </span>
                </li>
              ))}

              {config.customSongs.map((custom, idx) => (
                <li key={custom.id} className="py-1.5 flex items-baseline justify-between gap-3">
                  <span className="truncate">
                    <span className="text-[11px] text-[#8A8277] tabular-nums mr-2">
                      {String(selectedLiturgy.length + selectedSongs.length + idx + 1).padStart(
                        2,
                        '0'
                      )}
                    </span>
                    <span className="font-serif text-sm">{custom.title}</span>
                  </span>
                  <span dir="rtl" lang="he" className="font-hebrew text-xs text-[#57534E] shrink-0">
                    {custom.hebrewTitle || 'שִׁיר מִשְׁפַּחְתִּי'}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      <p className="text-center text-[10px] text-[#8A8277] pt-5">
        {config.title} · {config.occasion}
      </p>
    </div>
  );

  const renderBackCoverSheet = (compact = false) => (
    <div
      className={`relative w-full flex flex-col justify-between text-center ${
        compact
          ? 'min-h-[340px] p-5'
          : 'bentcher-print-page mx-auto max-w-[460px] aspect-[148/210] p-8 sm:p-10 border border-[#D6CEBE] shadow-sm'
      }`}
      style={{ backgroundColor: theme.coverBg, color: theme.coverText }}
    >
      <div
        className={`absolute ${compact ? 'inset-2.5' : 'inset-4'} pointer-events-none border`}
        style={{ borderColor: theme.coverBorder, opacity: 0.4 }}
      />

      <div className="relative pt-3">
        <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: theme.coverMuted }}>
          {isRu
            ? 'Аудиоархив мелодий'
            : isHe
            ? 'ארכיון הניגונים להאזנה'
            : 'Table Melodies & Digital Companion'}
        </p>
      </div>

      <div className="relative flex flex-col items-center my-auto py-4">
        {includeBackCoverQr ? (
          <>
            <div className="p-3 bg-[#FFFFFF] border border-[#D6CEBE]">
              <QrCodeSvg
                value={qrTargetUrl}
                size={compact ? 92 : 132}
                fgColor="#1C1917"
                bgColor="#FFFFFF"
                label="QR code to Shabbat melodies and digital bentcher"
              />
            </div>
            <p className="font-serif text-lg mt-4 leading-snug max-w-xs">
              {isRu
                ? 'Отсканируйте до Шаббата, чтобы послушать и выучить мелодии'
                : isHe
                ? 'סרקו לפני שבת להאזנה ולמידת הניגונים'
                : 'Scan before Shabbat to listen & learn every melody'}
            </p>
            <p className="text-[11px] mt-1.5 max-w-[240px]" style={{ color: theme.coverMuted }}>
              {config.cloudSynced && config.isPublic
                ? isRu
                  ? 'Открывает это издание и все аудиозаписи'
                  : isHe
                  ? 'פותח מהדורה זו ואת כל הניגונים'
                  : 'Opens this exact shared bentcher edition and audio archive'
                : isRu
                ? 'Открывает полный аудиоархив субботних змирот'
                : isHe
                ? 'פותח את ארכיון זמירות השבת'
                : 'Opens the Shabbat Zemirot audio archive & pitch transposer'}
            </p>
          </>
        ) : (
          <div style={{ color: theme.coverBorder }}>
            <BentcherEmblem
              emblem={config.emblem}
              monogram={config.monogramLetters}
              className="w-12 h-12"
            />
          </div>
        )}
      </div>

      <div className="relative pb-2 space-y-1">
        <p dir="rtl" lang="he" className="font-hebrew text-base">
          שַׁבָּת שָׁלוֹם וּמְבֹרָךְ
        </p>
        <p className="text-[10px] tracking-widest uppercase" style={{ color: theme.coverMuted }}>
          {config.title} · {nusachInfo.label}
        </p>
      </div>
    </div>
  );

  const renderLiturgyPage = (
    block: LiturgyBlock & { nusachNote?: string },
    isPrint = false,
    compact = false
  ) => {
    const resolvedBlockTranslit = resolveTransliterationLines(block, translitStyle);
    return (
      <section
        key={block.id}
        className={`w-full text-[#1C1917] ${
          compact
            ? 'p-5 min-h-[340px]'
            : `bentcher-print-page mx-auto ${
                isPrint ? '' : 'max-w-[540px] border border-[#D6CEBE] shadow-sm'
              } p-7 sm:p-9`
        }`}
        style={{ backgroundColor: theme.pageBg }}
      >
        <div className="flex items-baseline justify-between gap-4 pb-3.5 border-b border-[#E4DDD0]">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[#6B655D]">
              {block.mealLabel} · {nusachInfo.label}
            </p>
            <h3
              className={`font-serif font-medium mt-0.5 ${compact ? 'text-xl' : 'text-2xl'}`}
              style={{ color: theme.accentColor }}
            >
              {isRu && block.russianTitle ? block.russianTitle : block.title}
            </h3>
          </div>
          <p
            dir="rtl"
            lang="he"
            className={`font-hebrew text-[#1C1917] shrink-0 ${compact ? 'text-lg' : 'text-2xl'}`}
          >
            {block.hebrewTitle}
          </p>
        </div>

        {block.nusachNote && (
          <p className="mt-2.5 text-[11px] italic text-[#855B2B] leading-snug">{block.nusachNote}</p>
        )}

        <div className="mt-4 space-y-4">
          {block.hebrew.map((para, idx) => {
            const blockTrans =
              isRu && block.russian?.[idx] ? block.russian[idx] : block.translation[idx];
            return (
              <div key={idx} className="avoid-break space-y-1.5">
                {config.showHebrew && (
                  <p dir="rtl" lang="he" className={`font-hebrew text-right ${scale.hebrew}`}>
                    {para}
                  </p>
                )}
                {config.showTransliteration && resolvedBlockTranslit.primary[idx] && (
                  <p className={`italic text-[#57534E] ${scale.translit}`}>
                    {resolvedBlockTranslit.primary[idx]}
                  </p>
                )}
                {config.showTransliteration && resolvedBlockTranslit.secondary?.[idx] && (
                  <p className={`text-[#6B655D] ${scale.translit}`}>
                    {resolvedBlockTranslit.secondary[idx]}
                  </p>
                )}
                {config.showTranslation && blockTrans && (
                  <p className={`font-serif text-[#292524] ${scale.english}`}>{blockTrans}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderSongPage = (song: ZemiraSong, isPrint = false, compact = false) => (
    <section
      key={song.id}
      className={`w-full text-[#1C1917] ${
        compact
          ? 'p-5 min-h-[340px]'
          : `bentcher-print-page mx-auto ${
              isPrint ? '' : 'max-w-[540px] border border-[#D6CEBE] shadow-sm'
            } p-7 sm:p-9`
      }`}
      style={{ backgroundColor: theme.pageBg }}
    >
      <div className="flex items-baseline justify-between gap-4 pb-3.5 border-b border-[#E4DDD0]">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-[#6B655D]">
            {song.mealLabel} · {song.traditionLabel}
          </p>
          <h3
            className={`font-serif font-medium mt-0.5 ${compact ? 'text-xl' : 'text-2xl'}`}
            style={{ color: theme.accentColor }}
          >
            {isRu && song.russianTitle ? song.russianTitle : song.title}
          </h3>
          <p className="font-serif italic text-xs text-[#6B655D]">
            {isRu && song.russianSubtitle ? song.russianSubtitle : song.englishSubtitle}
          </p>
        </div>
        <p
          dir="rtl"
          lang="he"
          className={`font-hebrew text-[#1C1917] shrink-0 ${compact ? 'text-lg' : 'text-2xl'}`}
        >
          {song.hebrewTitle}
        </p>
      </div>

      {config.showHistoryNotes && (
        <p className="mt-3.5 pb-3.5 border-b border-[#EAE4D9] text-xs text-[#57534E] leading-relaxed">
          <strong className="font-medium text-[#1C1917]">{song.author}.</strong>{' '}
          {isRu && song.russianHistoryLead ? song.russianHistoryLead : song.historyLead}
        </p>
      )}

      <div className="mt-4 divide-y divide-[#EAE4D9]">
        {song.stanzas.map((stanza) => {
          const showMultipleCols =
            config.layoutMode === 'parallel' &&
            config.showHebrew &&
            (config.showTranslation || config.showTransliteration);
          const stanzaTrans =
            isRu && stanza.russian && stanza.russian.length > 0
              ? stanza.russian
              : stanza.translation;
          const resolvedStanzaTranslit = resolveTransliterationLines(stanza, translitStyle);

          return (
            <div key={stanza.number} className="py-3.5 avoid-break">
              {stanza.label && (
                <p className="text-[11px] italic font-serif text-[#855B2B] mb-1.5">
                  {stanza.label}
                </p>
              )}

              {showMultipleCols ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div className="space-y-1.5 order-2 sm:order-1">
                    {config.showTransliteration && (
                      <div className="space-y-0.5">
                        {resolvedStanzaTranslit.primary.map((line, i) => (
                          <p key={i} className={`italic text-[#57534E] ${scale.translit}`}>
                            {line}
                          </p>
                        ))}
                        {resolvedStanzaTranslit.secondary &&
                          resolvedStanzaTranslit.secondary.length > 0 && (
                            <div className="pt-1 space-y-0.5">
                              {resolvedStanzaTranslit.secondary.map((line, i) => (
                                <p key={i} className={`text-[#6B655D] ${scale.translit}`}>
                                  {line}
                                </p>
                              ))}
                            </div>
                          )}
                      </div>
                    )}
                    {config.showTranslation && (
                      <div className="space-y-0.5 pt-1">
                        {stanzaTrans.map((line, i) => (
                          <p key={i} className={`font-serif text-[#292524] ${scale.english}`}>
                            {line}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="order-1 sm:order-2 text-right space-y-0.5" dir="rtl" lang="he">
                    {stanza.hebrew.map((line, i) => (
                      <p key={i} className={`font-hebrew text-[#1C1917] ${scale.hebrew}`}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {config.showHebrew && (
                    <div className="text-right space-y-0.5" dir="rtl" lang="he">
                      {stanza.hebrew.map((line, i) => (
                        <p key={i} className={`font-hebrew text-[#1C1917] ${scale.hebrew}`}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                  {config.showTransliteration && (
                    <div className="space-y-0.5">
                      {resolvedStanzaTranslit.primary.map((line, i) => (
                        <p key={i} className={`italic text-[#57534E] ${scale.translit}`}>
                          {line}
                        </p>
                      ))}
                      {resolvedStanzaTranslit.secondary &&
                        resolvedStanzaTranslit.secondary.length > 0 && (
                          <div className="pt-1 space-y-0.5">
                            {resolvedStanzaTranslit.secondary.map((line, i) => (
                              <p key={i} className={`text-[#6B655D] ${scale.translit}`}>
                                {line}
                              </p>
                            ))}
                          </div>
                        )}
                    </div>
                  )}
                  {config.showTranslation && (
                    <div className="space-y-0.5">
                      {stanzaTrans.map((line, i) => (
                        <p key={i} className={`font-serif text-[#292524] ${scale.english}`}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {config.showKidsPrompts && (() => {
        const prompt = getKidsPromptForSong(song, config.translationLanguage ?? 'en');
        return (
          <div className="mt-4 pt-3.5 border-t border-dashed border-[#CFC6B8] avoid-break">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#855B2B] font-medium">
              {isRu
                ? 'Детская история и вопрос за столом'
                : isHe
                ? 'סיפור קצר ושאלה לילדים סביב השולחן'
                : 'Kids’ Table Story & Question'}
            </p>
            <p className="mt-1 text-xs text-[#44403C] leading-relaxed">{prompt.story}</p>
            <p className="mt-1.5 text-xs font-serif italic text-[#1E3A5F]">
              {isRu ? 'Вопрос: ' : isHe ? 'שאלה: ' : 'Table Question: '}
              {prompt.question}
            </p>
          </div>
        );
      })()}
    </section>
  );

  const renderCustomSongPage = (
    custom: BentcherConfig['customSongs'][number],
    isPrint = false,
    compact = false
  ) => (
    <section
      key={custom.id}
      className={`w-full text-[#1C1917] ${
        compact
          ? 'p-5 min-h-[340px]'
          : `bentcher-print-page mx-auto ${
              isPrint ? '' : 'max-w-[540px] border border-[#D6CEBE] shadow-sm'
            } p-7 sm:p-9`
      }`}
      style={{ backgroundColor: theme.pageBg }}
    >
      <div className="flex items-baseline justify-between gap-4 pb-3.5 border-b border-[#E4DDD0]">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-[#6B655D]">
            {custom.mealLabel || 'Family Addition'}
          </p>
          <h3
            className={`font-serif font-medium mt-0.5 ${compact ? 'text-xl' : 'text-2xl'}`}
            style={{ color: theme.accentColor }}
          >
            {custom.title}
          </h3>
        </div>
        {custom.hebrewTitle && (
          <p dir="rtl" lang="he" className="font-hebrew text-xl text-[#1C1917] shrink-0">
            {custom.hebrewTitle}
          </p>
        )}
      </div>

      {custom.note && (
        <p className="mt-3.5 pb-3.5 border-b border-[#EAE4D9] text-xs italic font-serif text-[#57534E]">
          {custom.note}
        </p>
      )}

      <div className="mt-4 space-y-4">
        {config.showHebrew && custom.hebrew.length > 0 && (
          <div className="text-right space-y-1" dir="rtl" lang="he">
            {custom.hebrew.map((line, i) => (
              <p key={i} className={`font-hebrew text-[#1C1917] ${scale.hebrew}`}>
                {line}
              </p>
            ))}
          </div>
        )}
        {config.showTransliteration && custom.transliteration.length > 0 && (
          <div className="space-y-1">
            {(() => {
              const resolvedCustom = resolveTransliterationLines(custom, translitStyle);
              return (
                <>
                  {resolvedCustom.primary.map((line, i) => (
                    <p key={i} className={`italic text-[#57534E] ${scale.translit}`}>
                      {line}
                    </p>
                  ))}
                  {resolvedCustom.secondary && resolvedCustom.secondary.length > 0 && (
                    <div className="pt-1 space-y-0.5">
                      {resolvedCustom.secondary.map((line, i) => (
                        <p key={i} className={`text-[#6B655D] ${scale.translit}`}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}
        {config.showTranslation && custom.translation.length > 0 && (
          <div className="space-y-1">
            {custom.translation.map((line, i) => (
              <p key={i} className={`font-serif text-[#292524] ${scale.english}`}>
                {line}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );

  // Build saddle-stitch 2-up imposition pairs (padded to multiple of 4)
  const bookletSpreads = useMemo(() => {
    const interiorPages: { id: string; label: string; node: React.ReactNode }[] = [
      { id: 'cover', label: 'Front Cover', node: renderCoverSheet(true) },
      { id: 'dedication', label: 'Dedication & Index', node: renderDedicationSheet(true) },
      ...selectedLiturgy.map((b) => ({
        id: `lit-${b.id}`,
        label: b.title,
        node: renderLiturgyPage(b, false, true)
      })),
      ...selectedSongs.map((s) => ({
        id: `song-${s.id}`,
        label: s.title,
        node: renderSongPage(s, false, true)
      })),
      ...config.customSongs.map((c) => ({
        id: `custom-${c.id}`,
        label: c.title,
        node: renderCustomSongPage(c, false, true)
      }))
    ];

    // Reserve 1 slot for Back Cover, pad interior so total is divisible by 4
    const totalWithBack = interiorPages.length + 1;
    const remainder = totalWithBack % 4;
    const blanksNeeded = remainder === 0 ? 0 : 4 - remainder;
    for (let i = 0; i < blanksNeeded; i++) {
      interiorPages.push({
        id: `notes-${i}`,
        label: 'Notes & Family Melodies',
        node: (
          <div
            className="w-full min-h-[340px] p-6 flex flex-col justify-between text-[#6B655D]"
            style={{ backgroundColor: theme.pageBg }}
          >
            <p className="text-[10px] uppercase tracking-[0.2em]">
              {isRu ? 'Заметки и семейные мелодии' : isHe ? 'הערות וניגוני משפחה' : 'Notes & Family Melodies'}
            </p>
            <div className="space-y-6 my-6">
              {Array.from({ length: 6 }).map((_, lineIdx) => (
                <div key={lineIdx} className="border-b border-[#E4DDD0]" />
              ))}
            </div>
            <p className="text-center text-[10px] text-[#8A8277]">{config.title}</p>
          </div>
        )
      });
    }

    interiorPages.push({
      id: 'back-cover',
      label: 'Back Cover & QR',
      node: renderBackCoverSheet(true)
    });

    const numbered: LogicalPage[] = interiorPages.map((p, idx) => ({
      ...p,
      pageNumber: idx + 1
    }));

    const N = numbered.length;
    const sheets: {
      sheetIndex: number;
      side: 'Front (Outer)' | 'Back (Inner)';
      left: LogicalPage;
      right: LogicalPage;
    }[] = [];

    for (let s = 0; s < N / 4; s++) {
      const frontLeft = numbered[N - 1 - 2 * s];
      const frontRight = numbered[2 * s];
      const backLeft = numbered[2 * s + 1];
      const backRight = numbered[N - 2 - 2 * s];
      sheets.push({
        sheetIndex: s + 1,
        side: 'Front (Outer)',
        left: frontLeft,
        right: frontRight
      });
      sheets.push({
        sheetIndex: s + 1,
        side: 'Back (Inner)',
        left: backLeft,
        right: backRight
      });
    }

    return { totalPages: N, sheets };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config, selectedLiturgy, selectedSongs, theme, scale, translitStyle, qrTargetUrl]);

  return (
    <>
      {/* Interactive Screen Preview */}
      <div className="no-print">
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4 sm:mb-5">
          <div className="flex items-center gap-1 p-1 bg-[#EAE4D9] overflow-x-auto no-scrollbar max-w-full">
            {(
              [
                ['cover', isRu ? 'Обложка' : isHe ? 'כריכה' : 'Cover'],
                ['dedication', isRu ? 'Оглавление' : isHe ? 'תוכן' : 'Index'],
                [
                  'interior',
                  `${isRu ? 'Страницы' : isHe ? 'עמודים' : 'Pages'} (${totalEntries})`
                ],
                ['back-cover', isRu ? 'QR-обложка' : isHe ? 'גב + QR' : 'Back QR'],
                ['booklet', isRu ? 'Буклет 2-Up' : isHe ? 'חוברת לקיפול' : 'Booklet 2-Up']
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 sm:px-2.5 min-h-[40px] sm:min-h-0 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#6B655D] whitespace-nowrap">
            {isBooklet2Up
              ? `2-Up Folded (${bookletSpreads.totalPages} pp)`
              : `A5 Single (${totalEntries + 3} pp)`}
          </span>
        </div>

        <div className="bg-[#EFECE4] border border-[#DFD8CA] p-3.5 sm:p-7 max-h-[760px] overflow-y-auto">
          {activeTab === 'cover' && renderCoverSheet(false)}
          {activeTab === 'dedication' && renderDedicationSheet(false)}
          {activeTab === 'back-cover' && renderBackCoverSheet(false)}
          {activeTab === 'interior' &&
            (totalEntries === 0 ? (
              <div className="py-16 text-center text-sm text-[#6B655D]">
                Select songs or table blessings on the left to preview your interior pages.
              </div>
            ) : (
              <div className="space-y-6">
                {selectedLiturgy.map((block) => renderLiturgyPage(block, false, false))}
                {selectedSongs.map((song) => renderSongPage(song, false, false))}
                {config.customSongs.map((custom) => renderCustomSongPage(custom, false, false))}
              </div>
            ))}

          {activeTab === 'booklet' && (
            <div className="space-y-6">
              <div className="p-4 bg-[#FBF9F5] border border-[#D6CEBE] text-xs text-[#44403C] leading-relaxed">
                <p className="font-medium text-[#1C1917]">
                  Saddle-Stitch 2-Up Folding Imposition · {bookletSpreads.totalPages} Pages (
                  {bookletSpreads.sheets.length / 2} Duplex Sheets)
                </p>
                <p className="mt-1">
                  Print double-sided (flip on short edge) on Landscape A4 or Letter paper, stack sheets in order, fold down the center dashed line, and staple the spine.
                </p>
              </div>

              {bookletSpreads.sheets.map((spread, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#6B655D] uppercase tracking-widest">
                    <span>
                      Sheet {spread.sheetIndex} · {spread.side}
                    </span>
                    <span className="tabular-nums">
                      p.{spread.left.pageNumber} | p.{spread.right.pageNumber}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 p-3 bg-[#FFFFFF] border border-[#D6CEBE] relative">
                    <div
                      className="absolute inset-y-2 left-1/2 -translate-x-1/2 border-l border-dashed border-[#CFC6B8] pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="border border-[#EFE9DD] overflow-hidden max-h-[380px]">
                      {spread.left.node}
                    </div>
                    <div className="border border-[#EFE9DD] overflow-hidden max-h-[380px]">
                      {spread.right.node}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full Press-Ready Print Sheet (Visible only during Print / Save PDF) */}
      <div className="hidden print-only">
        {isBooklet2Up ? (
          bookletSpreads.sheets.map((spread, idx) => (
            <div key={idx} className="print-booklet-sheet">
              <div className="print-booklet-half">{spread.left.node}</div>
              <div className="print-booklet-half">{spread.right.node}</div>
            </div>
          ))
        ) : (
          <>
            {renderCoverSheet(false)}
            {renderDedicationSheet(false)}
            {selectedLiturgy.map((block) => renderLiturgyPage(block, true, false))}
            {selectedSongs.map((song) => renderSongPage(song, true, false))}
            {config.customSongs.map((custom) => renderCustomSongPage(custom, true, false))}
            {includeBackCoverQr && renderBackCoverSheet(false)}
          </>
        )}
      </div>
    </>
  );
}
