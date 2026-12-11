import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { DisplayLanguage } from '../types/zemirot';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  displayLang?: DisplayLanguage;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  displayLang = 'en',
  compact = false
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  const isRu = displayLang === 'ru';
  const isHe = displayLang === 'he';

  if (isInstalled) {
    return null;
  }

  const label = isRu
    ? 'Офлайн-приложение'
    : isHe
    ? 'התקנה למצב אופליין'
    : compact
    ? 'Install Offline App'
    : 'Install Offline Shabbat App';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] sm:min-h-0 border border-[#1E3A5F] text-[#1E3A5F] bg-[#FFFFFF] hover:bg-[#1E3A5F] hover:text-[#FFFFFF] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-3.5 h-3.5" />
        <span>{label}</span>
      </button>
    );
  }

  // iOS Safari or browsers where beforeinstallprompt hasn't fired yet
  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] sm:min-h-0 border border-[#D6CEBE] bg-[#FFFFFF] text-[#44403C] hover:border-[#1E3A5F] hover:text-[#1E3A5F] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Smartphone className="w-3.5 h-3.5" />
        <span>{isIOS ? (isRu ? 'На экран Домой' : isHe ? 'הוספה למסך הבית' : 'Install on iPhone') : label}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Install Zemiros Press for Offline Shabbat Mode"
        >
          <div className="w-full max-w-md bg-[#FBF9F5] border border-[#D6CEBE] p-6 shadow-xl text-[#1C1917]">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4DDD0]">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#855B2B]">
                  Offline Shabbat Table Mode
                </p>
                <h3 className="font-serif text-2xl font-medium mt-1">
                  Install Zemiros Press
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1.5 text-[#6B655D] hover:text-[#1C1917] cursor-pointer"
                aria-label="Close installation guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-[#44403C] leading-relaxed">
              <p>
                Install Zemiros Press on your phone, tablet, or laptop so every zemirah, melody,
                and saved custom bentcher opens instantly—even offline or in airplane mode.
              </p>
              {isIOS ? (
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#292524] bg-[#F3EFE6] p-4 border border-[#E4DDD0]">
                  <li>
                    Tap the <strong>Share</strong> icon in Safari’s bottom toolbar.
                  </li>
                  <li>
                    Scroll down and choose <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong>Add</strong> to launch Zemiros Press in full-screen standalone mode.
                  </li>
                </ol>
              ) : (
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#292524] bg-[#F3EFE6] p-4 border border-[#E4DDD0]">
                  <li>
                    Open your browser menu (or click the install icon in the address bar).
                  </li>
                  <li>
                    Select <strong>Install Zemiros Press</strong> or{' '}
                    <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    All catalog songs, melodies, and local bentchers are automatically cached for
                    offline use.
                  </li>
                </ol>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full py-2.5 min-h-[44px] bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC<{ displayLang?: DisplayLanguage }> = ({
  displayLang = 'en'
}) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  const isRu = displayLang === 'ru';
  const isHe = displayLang === 'he';

  return (
    <div
      role="status"
      className="no-print fixed bottom-16 md:bottom-4 left-4 z-50 flex items-center gap-2 bg-[#1E3A5F] text-[#FBF9F5] border border-[#C6A46D]/60 px-3.5 py-2 text-xs shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#C6A46D] shrink-0" />
      <span>
        {isRu
          ? 'Офлайн-режим Шаббата — антология и сохранённые бенчеры доступны'
          : isHe
          ? 'מצב אופליין לשבת — כל הזמירות והברכונים השמורים זמינים'
          : 'Offline Shabbat Mode — Anthology, melodies & saved bentchers available'}
      </span>
    </div>
  );
};
