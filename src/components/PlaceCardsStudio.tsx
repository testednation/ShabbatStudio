import React, { useMemo, useState } from 'react';
import { Printer, Sparkles } from 'lucide-react';
import { BentcherConfig, DisplayLanguage } from '../types/zemirot';
import { getCoverImageFilterStyle } from '../utils/imageUpload';
import { BentcherEmblem } from './BentcherEmblem';
import { BENTCHER_THEMES } from './BentcherPreview';

interface PlaceCardsStudioProps {
  config: BentcherConfig;
  displayLang: DisplayLanguage;
}

type StationeryMode = 'place-cards' | 'cover-labels';

interface ParsedGuest {
  name: string;
  table?: string;
}

const DEFAULT_GUESTS = [
  'Rabbi David & Miriam Cohen | Table 1',
  'Sarah & Avi Goldstein | Table 1',
  'Zeide & Bubbe Rosen | Table 2',
  'Daniel & Hannah Levy | Table 2',
  'Noa Mizrahi | Table 3',
  'Yosef & Rivka Shapiro | Table 3'
].join('\n');

export function PlaceCardsStudio({ config, displayLang }: PlaceCardsStudioProps) {
  const [mode, setMode] = useState<StationeryMode>('place-cards');
  const [guestText, setGuestText] = useState<string>(DEFAULT_GUESTS);
  const [labelCount, setLabelCount] = useState<number>(6);
  const [showTableLine, setShowTableLine] = useState<boolean>(true);

  const isRu = displayLang === 'ru';
  const isHe = displayLang === 'he';
  const theme = BENTCHER_THEMES[config.theme];

  const guests: ParsedGuest[] = useMemo(() => {
    const parsed = guestText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 60)
      .map((line) => {
        const [namePart, tablePart] = line.split('|').map((p) => p.trim());
        return { name: namePart || line, table: tablePart || undefined };
      });
    return parsed.length > 0 ? parsed : [{ name: 'Guest Name', table: 'Table 1' }];
  }, [guestText]);

  function handlePrintStationery() {
    if (typeof document === 'undefined') return;
    document.body.setAttribute('data-print-mode', 'stationery');
    const cleanup = () => {
      document.body.removeAttribute('data-print-mode');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    // Safety fallback if afterprint doesn't fire in some browsers
    window.setTimeout(() => {
      document.body.removeAttribute('data-print-mode');
    }, 1500);
  }

  const renderArtworkOrEmblem = (sizeClass: string) => {
    if (config.coverImageDataUrl) {
      return (
        <div
          className={`${sizeClass} overflow-hidden border mx-auto`}
          style={{ borderColor: theme.coverBorder }}
        >
          <img
            src={config.coverImageDataUrl}
            alt="Custom edition emblem"
            className="w-full h-full object-cover"
            style={getCoverImageFilterStyle(config.coverImageStyle)}
          />
        </div>
      );
    }
    return (
      <div style={{ color: theme.coverBorder }}>
        <BentcherEmblem
          emblem={config.emblem}
          monogram={config.monogramLetters}
          className={sizeClass}
        />
      </div>
    );
  };

  const renderPlaceCard = (guest: ParsedGuest, idx: number, forPrint = false) => (
    <div
      key={`${guest.name}-${idx}`}
      className={`relative border flex flex-col justify-between overflow-hidden ${
        forPrint ? 'break-inside-avoid h-[230px]' : 'h-[210px]'
      }`}
      style={{
        backgroundColor: theme.coverBg,
        color: theme.coverText,
        borderColor: theme.coverBorder
      }}
    >
      {/* Top half (Back of folded tent — subtle monogram & fold guide) */}
      <div className="h-[42%] flex flex-col items-center justify-center px-3 text-center opacity-70">
        <p className="text-[9px] uppercase tracking-[0.2em]" style={{ color: theme.coverMuted }}>
          {config.occasion || 'Shabbat Table'}
        </p>
        {config.hebrewDate && (
          <p dir="rtl" lang="he" className="font-hebrew text-xs mt-0.5" style={{ color: theme.coverMuted }}>
            {config.hebrewDate}
          </p>
        )}
      </div>

      {/* Center Fold Dashed Line */}
      <div
        className="w-full border-t border-dashed relative"
        style={{ borderColor: theme.coverBorder, opacity: 0.45 }}
      >
        <span
          className="absolute right-2 -top-2 text-[8px] uppercase tracking-widest px-1 no-print"
          style={{ backgroundColor: theme.coverBg, color: theme.coverMuted }}
        >
          Fold
        </span>
      </div>

      {/* Front Display Half */}
      <div className="h-[58%] relative flex flex-col items-center justify-center px-4 py-2 text-center">
        <div
          className="absolute inset-2 pointer-events-none border"
          style={{ borderColor: theme.coverBorder, opacity: 0.35 }}
        />
        {renderArtworkOrEmblem('w-7 h-7')}
        <p className="font-serif text-lg font-medium leading-tight mt-1.5 line-clamp-2">
          {guest.name}
        </p>
        {showTableLine && guest.table && (
          <p
            className="text-[10px] uppercase tracking-[0.18em] mt-1"
            style={{ color: theme.coverMuted }}
          >
            {guest.table}
          </p>
        )}
      </div>
    </div>
  );

  const renderCoverLabel = (idx: number, forPrint = false) => (
    <div
      key={idx}
      className={`relative border flex flex-col items-center justify-between text-center p-4 ${
        forPrint ? 'break-inside-avoid h-[265px]' : 'h-[220px]'
      }`}
      style={{
        backgroundColor: theme.coverBg,
        color: theme.coverText,
        borderColor: theme.coverBorder
      }}
    >
      <div
        className="absolute inset-2 pointer-events-none border"
        style={{ borderColor: theme.coverBorder, opacity: 0.45 }}
      />
      <div
        className="absolute inset-3 pointer-events-none border"
        style={{ borderColor: theme.coverBorder, opacity: 0.2 }}
      />
      <p className="relative text-[9px] uppercase tracking-[0.2em]" style={{ color: theme.coverMuted }}>
        {config.occasion || 'Shabbat & Simcha Edition'}
      </p>
      <div className="relative flex flex-col items-center my-auto py-1">
        {renderArtworkOrEmblem('w-9 h-9')}
        {config.hebrewTitle && (
          <p dir="rtl" lang="he" className="font-hebrew text-sm mt-2 leading-tight">
            {config.hebrewTitle}
          </p>
        )}
        <p className="font-serif text-lg font-medium mt-0.5 leading-tight">
          {config.title || 'Shabbat Zemirot'}
        </p>
      </div>
      <div className="relative space-y-0.5">
        {config.hebrewDate && (
          <p dir="rtl" lang="he" className="font-hebrew text-[11px]" style={{ color: theme.coverMuted }}>
            {config.hebrewDate}
          </p>
        )}
        <p className="text-[9px] uppercase tracking-[0.16em]" style={{ color: theme.coverMuted }}>
          {config.dateLabel}
        </p>
      </div>
    </div>
  );

  return (
    <>
      <div className="no-print bg-[#FFFFFF] border border-[#E4DDD0] p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#EAE4D9]">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#855B2B]">
              {isRu
                ? 'Полиграфия в стиле издания'
                : isHe
                ? 'דפוס תואם לשולחן ולשמחה'
                : 'Matching Table Stationery'}
            </p>
            <h2 className="font-serif text-2xl font-medium text-[#1C1917] mt-1">
              {isRu
                ? 'Карточки рассадки и наклейки на обложку'
                : isHe
                ? 'כרטיסי הושבה ומדבקות לכריכת ברכון'
                : 'Place Cards & Bentcher Cover Labels'}
            </h2>
            <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
              Automatically styled with your active palette ({theme.label}), emblem, and cover typography.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrintStationery}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] sm:min-h-0 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>
              {mode === 'place-cards'
                ? isRu
                  ? 'Печать карточек'
                  : isHe
                  ? 'הדפסת כרטיסי הושבה'
                  : 'Print Place Cards'
                : isRu
                ? 'Печать наклеек'
                : isHe
                ? 'הדפסת מדבקות'
                : 'Print Cover Labels'}
            </span>
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#F3EFE6]">
          <button
            type="button"
            onClick={() => setMode('place-cards')}
            className={`py-2.5 sm:py-2 min-h-[42px] sm:min-h-0 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'place-cards'
                ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                : 'text-[#6B655D] hover:text-[#1C1917]'
            }`}
          >
            Folded Tent Place Cards ({guests.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('cover-labels')}
            className={`py-2.5 sm:py-2 min-h-[42px] sm:min-h-0 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'cover-labels'
                ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                : 'text-[#6B655D] hover:text-[#1C1917]'
            }`}
          >
            Adhesive Cover Labels ({labelCount})
          </button>
        </div>

        {mode === 'place-cards' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-medium text-[#57534E]">
                Guest List (one per line — optional “| Table #”)
              </label>
              <button
                type="button"
                onClick={() => setGuestText(DEFAULT_GUESTS)}
                className="inline-flex items-center gap-1 text-xs text-[#1E3A5F] hover:underline cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>Load Sample Guests</span>
              </button>
            </div>
            <textarea
              rows={5}
              value={guestText}
              onChange={(e) => setGuestText(e.target.value)}
              placeholder="Sarah Cohen | Table 2"
              className="w-full px-3 py-2.5 text-sm border border-[#D6CEBE] bg-[#FBF9F5] focus:outline-none focus:border-[#1E3A5F]"
            />
            <label className="inline-flex items-center gap-2 text-xs text-[#44403C] cursor-pointer">
              <input
                type="checkbox"
                checked={showTableLine}
                onChange={(e) => setShowTableLine(e.target.checked)}
                className="w-4 h-4 accent-[#1E3A5F]"
              />
              <span>Show table number below guest name</span>
            </label>

            <div className="pt-4 border-t border-[#EAE4D9]">
              <p className="text-[11px] uppercase tracking-widest text-[#6B655D] mb-3">
                Sheet Preview (2-up · Cut along border, fold on dashed line)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#EFECE4] p-3.5 border border-[#DFD8CA]">
                {guests.slice(0, 6).map((g, i) => renderPlaceCard(g, i, false))}
              </div>
              {guests.length > 6 && (
                <p className="text-xs text-[#6B655D] mt-2">
                  Showing 6 of {guests.length} place cards — all {guests.length} cards will print cleanly across sheets.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#57534E]">
                Labels per print run (2×3 Avery-style sheet)
              </span>
              <div className="inline-flex items-center gap-1 p-1 bg-[#F3EFE6]">
                {[6, 12, 18, 24].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setLabelCount(count)}
                    className={`px-3 py-1.5 text-xs tabular-nums transition-colors cursor-pointer ${
                      labelCount === count
                        ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs font-medium'
                        : 'text-[#6B655D] hover:text-[#1C1917]'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#EAE4D9]">
              <p className="text-[11px] uppercase tracking-widest text-[#6B655D] mb-3">
                Adhesive Cover Label Preview (Ideal for gift bags &amp; existing bentchers)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#EFECE4] p-3.5 border border-[#DFD8CA]">
                {Array.from({ length: Math.min(labelCount, 6) }).map((_, i) =>
                  renderCoverLabel(i, false)
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dedicated Stationery Print Sheet — visible ONLY when printing stationery */}
      <div className="hidden stationery-print-only">
        <div className="grid grid-cols-2 gap-4">
          {mode === 'place-cards'
            ? guests.map((g, i) => renderPlaceCard(g, i, true))
            : Array.from({ length: labelCount }).map((_, i) => renderCoverLabel(i, true))}
        </div>
      </div>
    </>
  );
}
