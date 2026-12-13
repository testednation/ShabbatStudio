import { useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  FileText,
  MapPin,
  Music,
  Pause,
  Play,
  Plus,
  Printer,
  Search
} from 'lucide-react';
import { AudioArchiveView } from './components/AudioArchiveView';
import { BentcherEmblem } from './components/BentcherEmblem';
import { BENTCHER_THEMES } from './components/BentcherPreview';
import { AutosaveState, BentcherStudio } from './components/BentcherStudio';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { SongReaderView } from './components/SongReaderView';
import {
  DEFAULT_BENTCHER,
  EDITORIAL_IMAGES,
  MEAL_SECTIONS,
  TABLE_LITURGY_BLOCKS,
  ZEMIROT_CATALOG
} from './data/zemirot';
import {
  BentcherConfig,
  DisplayLanguage,
  MealCategory,
  TraditionCategory,
  TransliterationStyle,
  UserRecording
} from './types/zemirot';
import { melodyEngine } from './utils/audioEngine';
import {
  deleteCloudBentcher,
  fetchSharedBentcherById,
  loadMyCloudBentchers,
  saveBentcherToCloud,
  signInWithGoogle,
  signOutUser,
  subscribeToAuth,
  toggleCloudBentcherSharing
} from './utils/bentcherCloud';
import {
  deleteAudioBlob,
  loadRecordingMetadata,
  saveRecordingMetadata
} from './utils/recordingStore';
import {
  SHABBAT_CITIES,
  UpcomingShabbatInfo,
  fetchUpcomingShabbat,
  fetchUpcomingShabbatByCoords,
  getSavedShabbatCityId,
  saveShabbatCityId
} from './utils/shabbatTimes';
import { getCoverImageFilterStyle } from './utils/imageUpload';
import { UI_STRINGS } from './utils/uiStrings';

type ActiveView = 'anthology' | 'song' | 'audio' | 'bentcher';

const BENTCHERS_STORAGE_KEY = 'zemirot_archive_bentchers_v1';

function loadSavedBentchers(): BentcherConfig[] {
  try {
    const raw = localStorage.getItem(BENTCHERS_STORAGE_KEY);
    if (!raw) return [DEFAULT_BENTCHER];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return [DEFAULT_BENTCHER];
  } catch {
    return [DEFAULT_BENTCHER];
  }
}

function getBentcherFingerprint(b: BentcherConfig): string {
  const {
    updatedAt: _u,
    cloudSynced: _c,
    ownerId: _o,
    ownerName: _on,
    coverImageDataUrl: _img,
    ...rest
  } = b;
  return JSON.stringify(rest);
}

export default function App() {
  const [view, setView] = useState<ActiveView>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#audio') {
      return 'audio';
    }
    return 'anthology';
  });
  const [selectedSongId, setSelectedSongId] = useState<string>(ZEMIROT_CATALOG[0].id);
  const [mealFilter, setMealFilter] = useState<'all' | MealCategory>('all');
  const [traditionFilter, setTraditionFilter] = useState<'all' | TraditionCategory>('all');
  const [displayLang, setDisplayLang] = useState<DisplayLanguage>(() => {
    try {
      const saved = localStorage.getItem('zemirot_display_lang');
      if (saved === 'ru' || saved === 'he') return saved;
      return 'en';
    } catch {
      return 'en';
    }
  });
  const [transliterationStyle, setTransliterationStyle] = useState<TransliterationStyle>(() => {
    try {
      const saved = localStorage.getItem('zemirot_translit_style');
      if (
        saved === 'english' ||
        saved === 'ashkenazi' ||
        saved === 'russian' ||
        saved === 'english-russian'
      ) {
        return saved;
      }
      return localStorage.getItem('zemirot_display_lang') === 'ru' ? 'russian' : 'english';
    } catch {
      return 'english';
    }
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Quick audio preview from catalog list
  const [previewPlayingSongId, setPreviewPlayingSongId] = useState<string | null>(null);

  // Saved Custom Bentchers (local + merged cloud editions)
  const [bentchers, setBentchers] = useState<BentcherConfig[]>(loadSavedBentchers);
  const [activeBentcherId, setActiveBentcherId] = useState<string>(
    () => loadSavedBentchers()[0]?.id ?? DEFAULT_BENTCHER.id
  );

  // Firebase Auth, Cloud Sync & Autosave state
  const [cloudUser, setCloudUser] = useState<User | null>(null);
  const [cloudBusy, setCloudBusy] = useState(false);
  const [cloudMessage, setCloudMessage] = useState<string | null>(null);
  const [sharedViewingNotice, setSharedViewingNotice] = useState<string | null>(null);
  const [autosaveState, setAutosaveState] = useState<AutosaveState>('saved-local');
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  // Track last cloud-synced fingerprint per edition to avoid redundant writes
  const syncedFingerprintsRef = useRef<Record<string, string>>({});
  const bentchersLatestRef = useRef<BentcherConfig[]>(bentchers);
  bentchersLatestRef.current = bentchers;

  // User family recordings
  const [userRecordings, setUserRecordings] = useState<UserRecording[]>(loadRecordingMetadata);

  // Weekly Parsha & Candle-Lighting state
  const [shabbatCityId, setShabbatCityId] = useState<string>(getSavedShabbatCityId);
  const [shabbatInfo, setShabbatInfo] = useState<UpcomingShabbatInfo | null>(null);
  const [shabbatLoading, setShabbatLoading] = useState<boolean>(false);

  // Image fallback tracking
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const t = UI_STRINGS[displayLang];
  const isRu = displayLang === 'ru';
  const isHe = displayLang === 'he';

  const activeBentcher = useMemo(
    () => bentchers.find((b) => b.id === activeBentcherId) ?? bentchers[0] ?? DEFAULT_BENTCHER,
    [bentchers, activeBentcherId]
  );

  // Instant localStorage autosave on any bentcher edit
  useEffect(() => {
    try {
      localStorage.setItem(BENTCHERS_STORAGE_KEY, JSON.stringify(bentchers));
      setLastSavedAt(new Date().toISOString());
      if (!cloudUser) {
        setAutosaveState('saved-local');
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [bentchers, cloudUser]);

  // Safety flush on page unload
  useEffect(() => {
    const flushLocal = () => {
      try {
        localStorage.setItem(BENTCHERS_STORAGE_KEY, JSON.stringify(bentchersLatestRef.current));
      } catch {
        // Ignore storage error
      }
    };
    window.addEventListener('beforeunload', flushLocal);
    return () => window.removeEventListener('beforeunload', flushLocal);
  }, []);

  // Debounced cloud autosave (2.2s) for signed-in users editing their own edition
  const activeFingerprint = useMemo(() => getBentcherFingerprint(activeBentcher), [activeBentcher]);
  useEffect(() => {
    if (!cloudUser) {
      setAutosaveState('saved-local');
      return;
    }
    const isOwner = !activeBentcher.ownerId || activeBentcher.ownerId === cloudUser.uid;
    if (!isOwner) {
      setAutosaveState('saved-local');
      return;
    }

    // Only autosave to cloud automatically if already cloudSynced or user has modified an owned edition
    const lastSyncedFp = syncedFingerprintsRef.current[activeBentcher.id];
    if (lastSyncedFp === activeFingerprint && activeBentcher.cloudSynced) {
      setAutosaveState('saved-cloud');
      return;
    }

    // Do not auto-upload the pristine untouched default template until the user actually edits it
    if (
      activeBentcher.id === DEFAULT_BENTCHER.id &&
      activeFingerprint === getBentcherFingerprint(DEFAULT_BENTCHER)
    ) {
      setAutosaveState('saved-local');
      return;
    }

    setAutosaveState('pending');
    const timer = window.setTimeout(() => {
      void (async () => {
        setAutosaveState('saving');
        const oldId = activeBentcher.id;
        try {
          const saved = await saveBentcherToCloud(activeBentcher, cloudUser);
          const mergedSaved = activeBentcher.coverImageDataUrl
            ? { ...saved, coverImageDataUrl: activeBentcher.coverImageDataUrl }
            : saved;
          syncedFingerprintsRef.current[mergedSaved.id] = getBentcherFingerprint(mergedSaved);
          setBentchers((prev) => prev.map((b) => (b.id === oldId ? mergedSaved : b)));
          if (mergedSaved.id !== oldId) {
            setActiveBentcherId(mergedSaved.id);
          }
          setLastSavedAt(new Date().toISOString());
          setAutosaveState('saved-cloud');
        } catch {
          setAutosaveState('error');
        }
      })();
    }, 2200);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBentcher.id, activeFingerprint, cloudUser]);

  useEffect(() => {
    saveRecordingMetadata(userRecordings);
  }, [userRecordings]);

  useEffect(() => {
    try {
      localStorage.setItem('zemirot_display_lang', displayLang);
    } catch {
      // Ignore storage error
    }
  }, [displayLang]);

  useEffect(() => {
    try {
      localStorage.setItem('zemirot_translit_style', transliterationStyle);
    } catch {
      // Ignore storage error
    }
  }, [transliterationStyle]);

  // Subscribe to Firebase Auth and load user's cloud bentchers on sign-in
  useEffect(() => {
    const unsub = subscribeToAuth((user) => {
      setCloudUser(user);
      if (user) {
        void (async () => {
          try {
            const remote = await loadMyCloudBentchers(user.uid);
            for (const item of remote) {
              syncedFingerprintsRef.current[item.id] = getBentcherFingerprint(item);
            }
            if (remote.length > 0) {
              setBentchers((prev) => {
                const map = new Map<string, BentcherConfig>();
                for (const item of prev) map.set(item.id, item);
                for (const item of remote) {
                  const localMatch = map.get(item.id);
                  map.set(
                    item.id,
                    localMatch?.coverImageDataUrl
                      ? { ...item, coverImageDataUrl: localMatch.coverImageDataUrl }
                      : item
                  );
                }
                return Array.from(map.values());
              });
            }
          } catch {
            // Structured error already logged via handleFirestoreError
          }
        })();
      }
    });
    return unsub;
  }, []);

  // Load upcoming Parsha & candle-lighting times for selected city
  useEffect(() => {
    let cancelled = false;
    setShabbatLoading(true);
    void fetchUpcomingShabbat(shabbatCityId)
      .then((info) => {
        if (!cancelled) setShabbatInfo(info);
      })
      .finally(() => {
        if (!cancelled) setShabbatLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [shabbatCityId]);

  function handleChangeShabbatCity(nextCityId: string) {
    saveShabbatCityId(nextCityId);
    setShabbatCityId(nextCityId);
  }

  function handleLocateShabbatTimes() {
    if (!navigator.geolocation) return;
    setShabbatLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        void fetchUpcomingShabbatByCoords(pos.coords.latitude, pos.coords.longitude)
          .then((info) => setShabbatInfo(info))
          .finally(() => setShabbatLoading(false));
      },
      () => {
        setShabbatLoading(false);
      },
      { timeout: 8000 }
    );
  }

  // Load shared public bentcher if ?bentcher=<id> is in URL
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const sharedId = params.get('bentcher');
    if (!sharedId) return;

    void (async () => {
      try {
        const fetched = await fetchSharedBentcherById(sharedId);
        if (fetched) {
          syncedFingerprintsRef.current[fetched.id] = getBentcherFingerprint(fetched);
          setBentchers((prev) => {
            const exists = prev.some((b) => b.id === fetched.id);
            return exists
              ? prev.map((b) => (b.id === fetched.id ? fetched : b))
              : [fetched, ...prev];
          });
          setActiveBentcherId(fetched.id);
          setView('bentcher');
          setSharedViewingNotice(
            `Viewing shared bentcher “${fetched.title}”${
              fetched.ownerName ? ` by ${fetched.ownerName}` : ''
            }. Print it directly or clone a copy to customize.`
          );
        }
      } catch {
        // Ignore if shared link is invalid or private
      }
    })();
  }, []);

  function handleChangeDisplayLang(nextLang: DisplayLanguage) {
    setDisplayLang(nextLang);
    if (nextLang === 'ru' && transliterationStyle === 'english') {
      setTransliterationStyle('russian');
    } else if (nextLang === 'en' && transliterationStyle === 'russian') {
      setTransliterationStyle('english');
    }
  }

  // Stop preview playback when switching views
  useEffect(() => {
    melodyEngine.stop();
    setPreviewPlayingSongId(null);
  }, [view, selectedSongId]);

  const selectedSongIndex = useMemo(
    () => ZEMIROT_CATALOG.findIndex((s) => s.id === selectedSongId),
    [selectedSongId]
  );

  const selectedSong = ZEMIROT_CATALOG[selectedSongIndex] ?? ZEMIROT_CATALOG[0];
  const prevSong = selectedSongIndex > 0 ? ZEMIROT_CATALOG[selectedSongIndex - 1] : undefined;
  const nextSong =
    selectedSongIndex >= 0 && selectedSongIndex < ZEMIROT_CATALOG.length - 1
      ? ZEMIROT_CATALOG[selectedSongIndex + 1]
      : undefined;

  const filteredSongs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ZEMIROT_CATALOG.filter((song) => {
      if (mealFilter !== 'all' && song.meal !== mealFilter) return false;
      if (traditionFilter !== 'all' && !song.traditions.includes(traditionFilter)) return false;
      if (!q) return true;
      return (
        song.title.toLowerCase().includes(q) ||
        song.englishSubtitle.toLowerCase().includes(q) ||
        song.hebrewTitle.includes(q) ||
        (song.russianTitle?.toLowerCase().includes(q) ?? false) ||
        (song.russianSubtitle?.toLowerCase().includes(q) ?? false) ||
        song.author.toLowerCase().includes(q) ||
        song.origin.toLowerCase().includes(q) ||
        song.mealLabel.toLowerCase().includes(q) ||
        song.traditionLabel.toLowerCase().includes(q) ||
        song.stanzas.some(
          (st) =>
            st.transliteration.some((line) => line.toLowerCase().includes(q)) ||
            (st.ashkenaziTransliteration?.some((line) => line.toLowerCase().includes(q)) ?? false) ||
            (st.russianTransliteration?.some((line) => line.toLowerCase().includes(q)) ?? false)
        )
      );
    });
  }, [mealFilter, traditionFilter, searchQuery]);

  function openSong(songId: string) {
    setSelectedSongId(songId);
    setView('song');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleQuickPreview(songId: string) {
    const song = ZEMIROT_CATALOG.find((s) => s.id === songId);
    const melody = song?.melodies[0];
    if (!melody) return;
    if (previewPlayingSongId === songId) {
      melodyEngine.stop();
      setPreviewPlayingSongId(null);
      return;
    }
    setPreviewPlayingSongId(songId);
    melodyEngine.play(melody, {
      startOffsetSec: 0,
      speed: 1,
      loop: true,
      onUpdate: (state) => {
        if (!state.isPlaying) {
          setPreviewPlayingSongId(null);
        }
      }
    });
  }

  function handleUpdateBentcher(updated: BentcherConfig) {
    setBentchers((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
  }

  function handleToggleBentcherSong(songId: string) {
    const exists = activeBentcher.selectedSongIds.includes(songId);
    const nextIds = exists
      ? activeBentcher.selectedSongIds.filter((id) => id !== songId)
      : [...activeBentcher.selectedSongIds, songId];
    handleUpdateBentcher({
      ...activeBentcher,
      selectedSongIds: nextIds,
      updatedAt: new Date().toISOString()
    });
  }

  function handleCreateBentcher() {
    const id = `bentcher_${Date.now()}`;
    const created: BentcherConfig = {
      ...DEFAULT_BENTCHER,
      id,
      ownerId: undefined,
      ownerName: undefined,
      isPublic: false,
      cloudSynced: false,
      name: `Custom Edition ${bentchers.length + 1}`,
      title: 'Shabbat Zemirot',
      occasion: 'Family & Guests Edition',
      updatedAt: new Date().toISOString()
    };
    setBentchers((prev) => [...prev, created]);
    setActiveBentcherId(id);
  }

  function handleDuplicateBentcher() {
    const id = `bentcher_${Date.now()}`;
    const copy: BentcherConfig = {
      ...activeBentcher,
      id,
      ownerId: undefined,
      ownerName: undefined,
      isPublic: false,
      cloudSynced: false,
      name: `${activeBentcher.name || activeBentcher.title} (Copy)`,
      updatedAt: new Date().toISOString()
    };
    setBentchers((prev) => [...prev, copy]);
    setActiveBentcherId(id);
    setSharedViewingNotice(null);
  }

  function handleDeleteBentcher(id: string) {
    if (bentchers.length <= 1) return;
    const target = bentchers.find((b) => b.id === id);
    if (target?.cloudSynced && cloudUser && target.ownerId === cloudUser.uid) {
      void deleteCloudBentcher(target.id).catch(() => {
        // Ignore remote deletion error if offline
      });
    }
    const remaining = bentchers.filter((b) => b.id !== id);
    setBentchers(remaining);
    if (activeBentcherId === id) {
      setActiveBentcherId(remaining[0].id);
    }
  }

  async function handleSignInGoogle() {
    setCloudBusy(true);
    setCloudMessage(null);
    try {
      await signInWithGoogle();
      setCloudMessage('Signed in! Your bentchers now autosave to your cloud library.');
    } catch {
      setCloudMessage('Sign-in was cancelled or blocked by the browser.');
    } finally {
      setCloudBusy(false);
    }
  }

  async function handleSignOut() {
    setCloudBusy(true);
    setCloudMessage(null);
    try {
      await signOutUser();
      setCloudMessage('Signed out. Local edits continue autosaving in this browser.');
    } finally {
      setCloudBusy(false);
    }
  }

  async function handleSaveToCloud() {
    if (!cloudUser) return;
    setCloudBusy(true);
    setAutosaveState('saving');
    setCloudMessage(null);
    const oldId = activeBentcher.id;
    try {
      const saved = await saveBentcherToCloud(activeBentcher, cloudUser);
      const mergedSaved = activeBentcher.coverImageDataUrl
        ? { ...saved, coverImageDataUrl: activeBentcher.coverImageDataUrl }
        : saved;
      syncedFingerprintsRef.current[mergedSaved.id] = getBentcherFingerprint(mergedSaved);
      setBentchers((prev) => prev.map((b) => (b.id === oldId ? mergedSaved : b)));
      if (mergedSaved.id !== oldId) {
        setActiveBentcherId(mergedSaved.id);
      }
      setLastSavedAt(new Date().toISOString());
      setAutosaveState('saved-cloud');
      setCloudMessage('Edition saved to your cloud library.');
    } catch {
      setAutosaveState('error');
      setCloudMessage('Could not save edition to cloud. Please check your connection and try again.');
    } finally {
      setCloudBusy(false);
    }
  }

  async function handleTogglePublicShare(nextPublic: boolean) {
    if (!cloudUser || !activeBentcher.cloudSynced) return;
    setCloudBusy(true);
    setCloudMessage(null);
    try {
      await toggleCloudBentcherSharing(activeBentcher.id, nextPublic);
      const updated: BentcherConfig = {
        ...activeBentcher,
        isPublic: nextPublic,
        updatedAt: new Date().toISOString()
      };
      syncedFingerprintsRef.current[updated.id] = getBentcherFingerprint(updated);
      handleUpdateBentcher(updated);
      setCloudMessage(
        nextPublic
          ? 'Public share link enabled! Copy the link below or print the back-cover QR code.'
          : 'Public sharing disabled. Only you can access this edition.'
      );
    } catch {
      setCloudMessage('Unable to update sharing settings right now.');
    } finally {
      setCloudBusy(false);
    }
  }

  function handleAddRecording(rec: UserRecording) {
    setUserRecordings((prev) => [rec, ...prev]);
  }

  function handleDeleteRecording(id: string) {
    const target = userRecordings.find((r) => r.id === id);
    if (target) {
      void deleteAudioBlob(target.storageKey);
    }
    setUserRecordings((prev) => prev.filter((r) => r.id !== id));
  }

  function jumpToMeals() {
    if (view !== 'anthology') {
      setView('anthology');
      window.setTimeout(() => {
        document.getElementById('anthology-catalog')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('anthology-catalog')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const activeTheme = BENTCHER_THEMES[activeBentcher.theme];

  return (
    <div
      dir={isHe ? 'rtl' : 'ltr'}
      lang={displayLang}
      className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]"
    >
      {/* Top Bar — Strict 3-Zone Contract (Compact 56px on mobile, 64px on desktop) */}
      <header className="no-print sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-xs border-b border-[#E4DDD0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('anthology');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.brand}
          </button>

          {/* Zone 2: 4 clean single-line text nav links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <button
              type="button"
              onClick={() => {
                setView('anthology');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'anthology'
                  ? 'text-[#1C1917] underline underline-offset-8 decoration-[#1E3A5F]'
                  : 'hover:text-[#1C1917]'
              }`}
            >
              {t.navAnthology}
            </button>
            <button
              type="button"
              onClick={jumpToMeals}
              className="py-1 hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.navMeals}
            </button>
            <button
              type="button"
              onClick={() => {
                setView('audio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'audio'
                  ? 'text-[#1C1917] underline underline-offset-8 decoration-[#1E3A5F]'
                  : 'hover:text-[#1C1917]'
              }`}
            >
              {t.navAudio}
            </button>
            <button
              type="button"
              onClick={() => {
                setView('bentcher');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'bentcher'
                  ? 'text-[#1C1917] underline underline-offset-8 decoration-[#1E3A5F]'
                  : 'hover:text-[#1C1917]'
              }`}
            >
              {t.navStudio}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            {view === 'bentcher' ? (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] sm:min-h-0 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{t.ctaPrintBentcher}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setView('bentcher');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3.5 sm:px-4 py-2 min-h-[40px] sm:min-h-0 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.ctaCreateBentcher}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* VIEW 1: ANTHOLOGY HOME */}
        {view === 'anthology' && (
          <>
            {/* Editorial Marquee Hero */}
            <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-10 lg:pt-14 pb-10 sm:pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                {/* Left Editorial Copy */}
                <div className="lg:col-span-5 flex flex-col justify-between py-1">
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#6B655D]">
                      {t.heroKicker}
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#1C1917] mt-3 sm:mt-4 text-balance">
                      {t.heroTitle}
                    </h1>
                    <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[#855B2B] mt-3 sm:mt-4 max-w-md text-balance">
                      {t.heroTagline}
                    </p>
                    <p className="mt-4 sm:mt-5 text-[15px] leading-[1.75] text-[#44403C] max-w-md">
                      {t.heroBody}
                    </p>
                  </div>

                  <div className="mt-7 sm:mt-10 pt-5 sm:pt-6 border-t border-[#E4DDD0] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-5">
                    <button
                      type="button"
                      onClick={jumpToMeals}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] bg-[#1E3A5F] text-[#FFFFFF] text-sm font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.heroExplore}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setView('bentcher');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center justify-center gap-2 py-2.5 min-h-[44px] sm:min-h-0 text-sm font-medium text-[#1C1917] underline underline-offset-4 decoration-[#CFC6B8] hover:decoration-[#1E3A5F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.heroBuild}</span>
                    </button>
                  </div>
                </div>

                {/* Right Editorial Still-Life Photography */}
                <figure className="lg:col-span-7 flex flex-col">
                  <div className="relative flex-1 min-h-[240px] sm:min-h-[300px] lg:min-h-[430px] overflow-hidden bg-[#EAE4D9] border border-[#E4DDD0]">
                    {!failedImages.hero ? (
                      <img
                        src={EDITORIAL_IMAGES.heroTable}
                        alt="Candlelit Friday evening Shabbat table with antique silver candlesticks, engraved Kiddush goblet, and an open songbook on natural linen"
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((f) => ({ ...f, hero: true }))}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#F3EFE6] to-[#E4DDD0]">
                        <BentcherEmblem emblem="candlesticks" className="w-20 h-20 text-[#1E3A5F]" />
                        <p className="font-serif text-2xl mt-4 text-[#1C1917]">
                          Zemiros Press
                        </p>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs font-serif italic text-[#6B655D]">
                    <span>
                      Fig. 1 — Candlelit Shabbat table with sterling Kiddush cup and open zemirot folio.
                    </span>
                    <span dir="rtl" lang="he" className="font-hebrew not-italic text-sm text-[#57534E] shrink-0">
                      שַׁבָּת שָׁלוֹם
                    </span>
                  </figcaption>
                </figure>
              </div>

              {/* Operational / Curatorial Index Ribbon + This Shabbat Parsha Strip */}
              <div className="mt-8 sm:mt-10 border-t border-b border-[#E4DDD0] divide-y divide-[#EAE4D9] text-xs text-[#57534E]">
                <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-medium text-[#1C1917] tabular-nums">
                      {ZEMIROT_CATALOG.length} Zemirot &amp; Niggunim
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Ashkenazi, Sephardic, Yemenite &amp; Chabad</span>
                    <span aria-hidden="true">·</span>
                    <span>Shabbat, Chagim &amp; Lifecycle</span>
                    <span aria-hidden="true">·</span>
                    <span>English · Русский · עברית</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openSong('shalom-aleichem')}
                    className="text-[#1E3A5F] font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer py-1"
                  >
                    {isRu
                      ? 'Начать с Шалом алейхем →'
                      : isHe
                      ? 'התחילו בשלום עליכם ←'
                      : 'Begin with Shalom Aleichem →'}
                  </button>
                </div>

                {shabbatInfo && (
                  <div className="py-3 flex flex-wrap items-center justify-between gap-3 bg-[#F3EFE6]/45 px-3 -mx-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#855B2B] font-medium">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isRu ? 'Этот Шаббат' : isHe ? 'השבת הקרובה' : 'This Shabbat'}</span>
                      </span>
                      <span className="font-serif text-sm font-medium text-[#1C1917]">
                        {shabbatInfo.parshaEnglish}
                      </span>
                      {shabbatInfo.parshaHebrew && (
                        <span dir="rtl" lang="he" className="font-hebrew text-sm text-[#1E3A5F]">
                          {shabbatInfo.parshaHebrew}
                        </span>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{shabbatInfo.hebrewDate}</span>
                      {shabbatInfo.candleLighting && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {isRu ? 'Свечи' : isHe ? 'הדלקת נרות' : 'Candles'}{' '}
                            <strong className="font-medium text-[#1C1917]">
                              {shabbatInfo.candleLighting}
                            </strong>
                          </span>
                        </>
                      )}
                      {shabbatInfo.havdalah && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {isRu ? 'Авдала' : isHe ? 'הבדלה' : 'Havdalah'}{' '}
                            <strong className="font-medium text-[#1C1917]">
                              {shabbatInfo.havdalah}
                            </strong>
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={shabbatCityId}
                        onChange={(e) => handleChangeShabbatCity(e.target.value)}
                        aria-label="Select Shabbat candle-lighting city"
                        className="px-2 py-1 text-xs bg-[#FFFFFF] border border-[#DFD8CA] text-[#1C1917] focus:outline-none focus:border-[#1E3A5F]"
                      >
                        {SHABBAT_CITIES.map((city) => (
                          <option key={city.id} value={city.id}>
                            {city.label}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={handleLocateShabbatTimes}
                        disabled={shabbatLoading}
                        title="Use my current location"
                        className="p-1.5 bg-[#FFFFFF] border border-[#DFD8CA] text-[#57534E] hover:text-[#1E3A5F] hover:border-[#1E3A5F] disabled:opacity-40 cursor-pointer"
                        aria-label="Detect Shabbat times for my location"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleUpdateBentcher({
                            ...activeBentcher,
                            occasion: `Shabbat ${shabbatInfo.parshaEnglish}`,
                            dateLabel: shabbatInfo.shabbatDateLabel || activeBentcher.dateLabel,
                            hebrewDate: shabbatInfo.hebrewDate || activeBentcher.hebrewDate,
                            shabbatTimesNote: shabbatInfo.candleLighting
                              ? `${shabbatInfo.cityLabel} · Candles ${shabbatInfo.candleLighting}${
                                  shabbatInfo.havdalah ? ` · Havdalah ${shabbatInfo.havdalah}` : ''
                                }`
                              : activeBentcher.shabbatTimesNote,
                            updatedAt: new Date().toISOString()
                          });
                          setView('bentcher');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-[#1E3A5F] font-medium hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {isRu ? 'На обложку →' : isHe ? 'מלא בברכון ←' : 'Auto-Fill Cover →'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Full Filterable Anthology Catalog */}
            <section
              id="anthology-catalog"
              className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12"
            >
              <div className="flex flex-col gap-5 pb-7 border-b border-[#E4DDD0]">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#6B655D]">
                      {t.catalogIndex} · {filteredSongs.length} / {ZEMIROT_CATALOG.length}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] mt-1.5">
                      {t.catalogHeading}
                    </h2>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
                    {/* English / Русский / עברית Switcher */}
                    <div className="inline-flex items-center gap-1 p-1 bg-[#F3EFE6] self-start">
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
                          onClick={() => handleChangeDisplayLang(code)}
                          className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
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

                    <div className="relative w-full sm:w-64">
                      <Search
                        className={`w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#8A8277] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                          isHe ? 'right-3' : 'left-3'
                        }`}
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.searchPlaceholder}
                        aria-label="Search zemirot"
                        className={`${
                          isHe ? 'pr-9 pl-3' : 'pl-9 pr-3'
                        } py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-[16px] sm:text-xs bg-[#FFFFFF] border border-[#DFD8CA] w-full focus:outline-none focus:border-[#1E3A5F]`}
                      />
                    </div>
                  </div>
                </div>

                {/* Meal & Tradition Filter Controls — Smooth horizontal swipe strips on mobile */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
                  <div className="flex items-center gap-1 p-1 bg-[#F3EFE6] overflow-x-auto no-scrollbar max-w-full">
                    {(
                      [
                        ['all', t.allMeals],
                        ['friday-night', t.fridayNight],
                        ['shabbat-day', t.shabbatDay],
                        ['seudah-shlishit', t.seudahShlishit],
                        ['motzaei-shabbat', t.motzaeiShabbat],
                        ['chagim-simcha', t.chagimSimcha]
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setMealFilter(id)}
                        className={`px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          mealFilter === id
                            ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                            : 'text-[#6B655D] hover:text-[#1C1917]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 p-1 bg-[#F3EFE6] overflow-x-auto no-scrollbar max-w-full">
                    {(
                      [
                        ['all', t.allTraditions],
                        ['ashkenazi', t.ashkenazi],
                        ['sephardic', t.sephardic],
                        ['yemenite', t.yemenite],
                        ['chabad', t.chabad]
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setTraditionFilter(id)}
                        className={`px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          traditionFilter === id
                            ? 'bg-[#1E3A5F] text-[#FFFFFF]'
                            : 'text-[#6B655D] hover:text-[#1C1917]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grouped Meal Chapters */}
              {filteredSongs.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-serif text-2xl text-[#1C1917]">No matching zemirot found</p>
                  <p className="text-sm text-[#6B655D] mt-2">
                    Try clearing your search term or resetting the meal and tradition filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setMealFilter('all');
                      setTraditionFilter('all');
                    }}
                    className="mt-4 px-5 py-2.5 min-h-[44px] border border-[#1C1917] text-xs font-medium hover:bg-[#1C1917] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Show All Songs
                  </button>
                </div>
              ) : (
                <div className="space-y-14 sm:space-y-16 mt-10 sm:mt-12">
                  {MEAL_SECTIONS.map((meal) => {
                    const mealSongs = filteredSongs.filter((s) => s.meal === meal.id);
                    if (mealSongs.length === 0) return null;

                    const sectionImage =
                      meal.id === 'friday-night'
                        ? {
                            src: EDITORIAL_IMAGES.fridayNight,
                            alt: 'Braided Shabbat challah beside lit brass candlesticks and open Hebrew songbook on linen',
                            caption: 'Fig. 2 — Friday evening challah, candlelight, and table zemirot.'
                          }
                        : meal.id === 'shabbat-day'
                        ? {
                            src: EDITORIAL_IMAGES.shabbatDay,
                            alt: 'Sunlit Shabbat midday table with silver wine cup, pomegranates, and olive sprigs on stone',
                            caption: 'Fig. 3 — Midday table setting with silver goblet, pomegranates, and olive branches.'
                          }
                        : null;

                    return (
                      <section key={meal.id} aria-labelledby={`meal-${meal.id}`}>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                          {/* Chapter Header Column */}
                          <div className="lg:col-span-4 lg:sticky lg:top-24">
                            <p className="text-xs tracking-[0.18em] uppercase text-[#6B655D] tabular-nums">
                              {meal.number} ·{' '}
                              {isRu ? meal.russianTimeNote : meal.timeNote}
                            </p>
                            <div className="flex items-baseline justify-between gap-4 mt-2">
                              <h3
                                id={`meal-${meal.id}`}
                                className="font-serif text-3xl font-medium text-[#1C1917]"
                              >
                                {isRu ? meal.russianLabel : isHe ? meal.hebrewLabel : meal.label}
                              </h3>
                              {!isHe && (
                                <span
                                  dir="rtl"
                                  lang="he"
                                  className="font-hebrew text-xl text-[#855B2B]"
                                >
                                  {meal.hebrewLabel}
                                </span>
                              )}
                            </div>
                            <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
                              {isRu ? meal.russianDescription : meal.description}
                            </p>

                            {sectionImage && !failedImages[meal.id] && (
                              <figure className="mt-5 hidden sm:block">
                                <div className="aspect-[4/3] overflow-hidden border border-[#E4DDD0] bg-[#EAE4D9]">
                                  <img
                                    src={sectionImage.src}
                                    alt={sectionImage.alt}
                                    referrerPolicy="no-referrer"
                                    onError={() =>
                                      setFailedImages((f) => ({ ...f, [meal.id]: true }))
                                    }
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <figcaption className="mt-2 text-xs font-serif italic text-[#6B655D]">
                                  {sectionImage.caption}
                                </figcaption>
                              </figure>
                            )}
                          </div>

                          {/* Song Catalog Rows */}
                          <div className="lg:col-span-8 divide-y divide-[#E4DDD0] border-t border-b border-[#E4DDD0]">
                            {mealSongs.map((song) => {
                              const inBentcher = activeBentcher.selectedSongIds.includes(song.id);
                              const isPreviewing = previewPlayingSongId === song.id;
                              const customRecCount = userRecordings.filter(
                                (r) => r.songId === song.id
                              ).length;

                              return (
                                <div
                                  key={song.id}
                                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5 group"
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6B655D]">
                                      <span className="tabular-nums">{song.catalogNumber}</span>
                                      <span aria-hidden="true">·</span>
                                      <span className="text-[#855B2B] font-medium">
                                        {song.traditionLabel}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span>{song.author}</span>
                                      <span className="hidden sm:inline" aria-hidden="true">·</span>
                                      <span className="hidden sm:inline">{song.era}</span>
                                      {song.melodies.length > 1 && (
                                        <>
                                          <span aria-hidden="true">·</span>
                                          <span className="text-[#1E3A5F]">
                                            {song.melodies.length}{' '}
                                            {isRu ? 'мелодии' : isHe ? 'ניגונים' : 'tunes'}
                                          </span>
                                        </>
                                      )}
                                      {customRecCount > 0 && (
                                        <>
                                          <span aria-hidden="true">·</span>
                                          <span className="text-[#855B2B]">
                                            {customRecCount} family recording
                                            {customRecCount > 1 ? 's' : ''}
                                          </span>
                                        </>
                                      )}
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => openSong(song.id)}
                                      className={`mt-1.5 block w-full cursor-pointer ${
                                        isHe ? 'text-right' : 'text-left'
                                      }`}
                                    >
                                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                        <span className="font-serif text-2xl font-medium text-[#1C1917] group-hover:text-[#1E3A5F] transition-colors">
                                          {isRu && song.russianTitle
                                            ? song.russianTitle
                                            : isHe
                                            ? song.hebrewTitle
                                            : song.title}
                                        </span>
                                        {!isHe ? (
                                          <span
                                            dir="rtl"
                                            lang="he"
                                            className="font-hebrew text-xl text-[#57534E]"
                                          >
                                            {song.hebrewTitle}
                                          </span>
                                        ) : (
                                          <span className="text-sm text-[#6B655D]">{song.title}</span>
                                        )}
                                      </div>
                                      <p className="font-serif italic text-[15px] text-[#57534E] mt-1 line-clamp-2 sm:line-clamp-none">
                                        {isRu && song.russianSubtitle
                                          ? `${song.russianSubtitle} — «${song.stanzas[0]?.russian?.[0] ?? song.stanzas[0]?.translation[0]}»`
                                          : `${song.englishSubtitle} — “${song.stanzas[0]?.translation[0]}”`}
                                      </p>
                                    </button>
                                  </div>

                                  {/* Row Functional Affordances — Touch-friendly 44px hitboxes on mobile */}
                                  <div className="grid grid-cols-3 sm:flex items-center gap-2 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => handleQuickPreview(song.id)}
                                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                                        isPreviewing
                                          ? 'bg-[#1E3A5F] text-[#FFFFFF] border-[#1E3A5F]'
                                          : 'border-[#DFD8CA] text-[#44403C] hover:border-[#1E3A5F] hover:text-[#1E3A5F]'
                                      }`}
                                      aria-label={
                                        isPreviewing
                                          ? `Stop ${song.title} preview`
                                          : `Listen to ${song.title}`
                                      }
                                    >
                                      {isPreviewing ? (
                                        <Pause className="w-3.5 h-3.5" />
                                      ) : (
                                        <Play className="w-3.5 h-3.5" />
                                      )}
                                      <span>{isPreviewing ? t.previewStop : t.previewPlay}</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleToggleBentcherSong(song.id)}
                                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                                        inBentcher
                                          ? 'bg-[#F3EFE6] border-[#CFC6B8] text-[#1C1917]'
                                          : 'border-[#DFD8CA] text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
                                      }`}
                                      title={
                                        inBentcher
                                          ? 'Remove from Custom Bentcher'
                                          : 'Add to Custom Bentcher'
                                      }
                                    >
                                      {inBentcher ? (
                                        <Check className="w-3.5 h-3.5" />
                                      ) : (
                                        <Plus className="w-3.5 h-3.5" />
                                      )}
                                      <span>
                                        {inBentcher
                                          ? isRu
                                            ? 'В бенчере'
                                            : isHe
                                            ? 'בברכון'
                                            : 'In Bentcher'
                                          : isRu
                                          ? 'В бенчер'
                                          : isHe
                                          ? 'לברכון'
                                          : 'Bentcher'}
                                      </span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => openSong(song.id)}
                                      className="inline-flex items-center justify-center px-3 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-xs font-medium text-[#1E3A5F] border border-transparent sm:border-none bg-[#F3EFE6]/70 sm:bg-transparent hover:underline whitespace-nowrap cursor-pointer"
                                    >
                                      {t.readFullSong}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Custom Bentcher Press Feature Section */}
            <section className="mt-10 border-t border-[#E4DDD0] bg-[#F3EFE6]/65">
              <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-6">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#6B655D]">
                    {t.studioKicker}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] mt-3 leading-tight text-balance">
                    {t.studioHeading}
                  </h2>
                  <p className="mt-4 sm:mt-5 text-[15px] leading-[1.8] text-[#44403C] max-w-xl">
                    {t.studioSubtitle}
                  </p>

                  <dl className="mt-7 sm:mt-8 grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[#DFD8CA] max-w-lg">
                    <div>
                      <dt className="text-xs text-[#6B655D]">Current Edition</dt>
                      <dd className="font-serif text-2xl font-medium text-[#1C1917] mt-1 tabular-nums">
                        {activeBentcher.selectedSongIds.length} Songs
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B655D]">Liturgy Blocks</dt>
                      <dd className="font-serif text-2xl font-medium text-[#1C1917] mt-1 tabular-nums">
                        {activeBentcher.includedLiturgyIds.length}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B655D]">Saved Editions</dt>
                      <dd className="font-serif text-2xl font-medium text-[#1C1917] mt-1 tabular-nums">
                        {bentchers.length}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setView('bentcher');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] w-full sm:w-auto bg-[#1E3A5F] text-[#FFFFFF] text-sm font-medium hover:bg-[#162C49] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{t.navStudio}</span>
                    </button>
                  </div>
                </div>

                {/* Live Miniature Cover Card of User's Active Bentcher */}
                <div className="lg:col-span-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setView('bentcher');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group relative w-full max-w-[320px] sm:max-w-[340px] aspect-[148/210] p-7 sm:p-8 flex flex-col justify-between border border-[#CFC6B8] shadow-sm text-center transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                    style={{
                      backgroundColor: activeTheme.coverBg,
                      color: activeTheme.coverText
                    }}
                  >
                    <div
                      className="absolute inset-3.5 border pointer-events-none"
                      style={{ borderColor: activeTheme.coverBorder, opacity: 0.45 }}
                    />
                    <p
                      className="relative text-[10px] uppercase tracking-[0.22em] pt-2"
                      style={{ color: activeTheme.coverMuted }}
                    >
                      {activeBentcher.occasion}
                    </p>
                    <div className="relative flex flex-col items-center my-auto py-4">
                      {activeBentcher.coverImageDataUrl ? (
                        <div
                          className="w-24 h-24 overflow-hidden border p-1"
                          style={{ borderColor: activeTheme.coverBorder }}
                        >
                          <img
                            src={activeBentcher.coverImageDataUrl}
                            alt="Custom bentcher cover artwork"
                            className="w-full h-full object-cover"
                            style={getCoverImageFilterStyle(
                              activeBentcher.coverImageStyle ?? 'archival-duotone'
                            )}
                          />
                        </div>
                      ) : (
                        <div style={{ color: activeTheme.coverBorder }}>
                          <BentcherEmblem
                            emblem={activeBentcher.emblem}
                            monogram={activeBentcher.monogramLetters}
                            className="w-14 h-14"
                          />
                        </div>
                      )}
                      <p dir="rtl" lang="he" className="font-hebrew text-xl mt-5">
                        {activeBentcher.hebrewTitle}
                      </p>
                      <p className="font-serif text-3xl font-medium mt-2 leading-tight">
                        {activeBentcher.title}
                      </p>
                      <div
                        className="w-10 h-px my-4"
                        style={{ backgroundColor: activeTheme.coverBorder, opacity: 0.6 }}
                      />
                      <p
                        className="text-[11px] uppercase tracking-widest"
                        style={{ color: activeTheme.coverMuted }}
                      >
                        {activeBentcher.dateLabel}
                      </p>
                    </div>
                    <p
                      className="relative text-[11px] tracking-wider uppercase pb-1"
                      style={{ color: activeTheme.coverMuted }}
                    >
                      Tap to Customize &amp; Print →
                    </p>
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* VIEW 2: SONG READER & HISTORY */}
        {view === 'song' && selectedSong && (
          <SongReaderView
            song={selectedSong}
            prevSong={prevSong}
            nextSong={nextSong}
            displayLang={displayLang}
            onChangeDisplayLang={handleChangeDisplayLang}
            transliterationStyle={transliterationStyle}
            onChangeTransliterationStyle={setTransliterationStyle}
            isInBentcher={activeBentcher.selectedSongIds.includes(selectedSong.id)}
            userRecordings={userRecordings}
            cloudUser={cloudUser}
            onSignInGoogle={handleSignInGoogle}
            onBack={() => {
              setView('anthology');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectSong={openSong}
            onToggleBentcherSong={handleToggleBentcherSong}
            onOpenBentcherStudio={() => {
              setView('bentcher');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onAddRecording={handleAddRecording}
            onDeleteRecording={handleDeleteRecording}
          />
        )}

        {/* VIEW 3: AUDIO ARCHIVE */}
        {view === 'audio' && (
          <AudioArchiveView
            songs={ZEMIROT_CATALOG}
            displayLang={displayLang}
            userRecordings={userRecordings}
            onOpenSong={openSong}
            onDeleteRecording={handleDeleteRecording}
          />
        )}

        {/* VIEW 4: CUSTOM BENTCHER STUDIO */}
        {view === 'bentcher' && (
          <BentcherStudio
            bentchers={bentchers}
            activeBentcher={activeBentcher}
            allSongs={ZEMIROT_CATALOG}
            allLiturgy={TABLE_LITURGY_BLOCKS}
            displayLang={displayLang}
            cloudUser={cloudUser}
            cloudBusy={cloudBusy}
            cloudMessage={cloudMessage}
            sharedViewingNotice={sharedViewingNotice}
            autosaveState={autosaveState}
            lastSavedAt={lastSavedAt}
            shabbatInfo={shabbatInfo}
            shabbatCityId={shabbatCityId}
            shabbatLoading={shabbatLoading}
            onChangeShabbatCity={handleChangeShabbatCity}
            onLocateShabbatTimes={handleLocateShabbatTimes}
            onSelectBentcher={setActiveBentcherId}
            onUpdateBentcher={handleUpdateBentcher}
            onCreateBentcher={handleCreateBentcher}
            onDuplicateBentcher={handleDuplicateBentcher}
            onDeleteBentcher={handleDeleteBentcher}
            onSignInGoogle={handleSignInGoogle}
            onSignOut={handleSignOut}
            onSaveToCloud={handleSaveToCloud}
            onTogglePublicShare={handleTogglePublicShare}
            onDismissSharedNotice={() => setSharedViewingNotice(null)}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (extra bottom clearance on mobile for fixed thumb nav) */}
      <footer className="no-print border-t border-[#E4DDD0] bg-[#FBF9F5] pb-20 md:pb-0">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B655D]">
          <div>
            <span className="font-serif text-base font-medium text-[#1C1917]">{t.brand}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{t.heroKicker}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <PWAInstallButton displayLang={displayLang} compact />
            <button
              type="button"
              onClick={() => {
                setView('anthology');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1C1917] cursor-pointer"
            >
              {t.navAnthology}
            </button>
            <button
              type="button"
              onClick={() => {
                setView('audio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1C1917] cursor-pointer"
            >
              {t.navAudio}
            </button>
            <button
              type="button"
              onClick={() => {
                setView('bentcher');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1C1917] cursor-pointer"
            >
              {t.navStudio}
            </button>
          </div>
        </div>
      </footer>

      <OfflineIndicator displayLang={displayLang} />

      {/* Mobile Ergonomic Bottom Tab Bar (Thumb-zone navigation, hidden on desktop & print) */}
      <nav
        aria-label="Mobile navigation"
        className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-t border-[#DFD8CA] pb-safe"
      >
        <div className="grid grid-cols-4 items-center h-[58px]">
          <button
            type="button"
            onClick={() => {
              setView('anthology');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center justify-center h-full gap-1 transition-colors cursor-pointer ${
              view === 'anthology' ? 'text-[#1E3A5F] font-semibold' : 'text-[#6B655D]'
            }`}
          >
            <BookOpen className="w-[19px] h-[19px]" />
            <span className="text-[10px] leading-none whitespace-nowrap">{t.navAnthology}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setView('song');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center justify-center h-full gap-1 transition-colors cursor-pointer ${
              view === 'song' ? 'text-[#1E3A5F] font-semibold' : 'text-[#6B655D]'
            }`}
          >
            <FileText className="w-[19px] h-[19px]" />
            <span className="text-[10px] leading-none whitespace-nowrap">
              {isRu ? 'Текст' : isHe ? 'זמר' : 'Reader'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setView('audio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center justify-center h-full gap-1 transition-colors cursor-pointer ${
              view === 'audio' ? 'text-[#1E3A5F] font-semibold' : 'text-[#6B655D]'
            }`}
          >
            <Music className="w-[19px] h-[19px]" />
            <span className="text-[10px] leading-none whitespace-nowrap">{t.navAudio}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setView('bentcher');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center justify-center h-full gap-1 transition-colors cursor-pointer ${
              view === 'bentcher' ? 'text-[#1E3A5F] font-semibold' : 'text-[#6B655D]'
            }`}
          >
            <Printer className="w-[19px] h-[19px]" />
            <span className="text-[10px] leading-none whitespace-nowrap">
              {isRu ? 'Бенчер' : isHe ? 'ברכון' : 'Bentcher'}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
