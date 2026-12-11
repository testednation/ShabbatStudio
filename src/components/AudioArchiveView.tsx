import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Square, Trash2 } from 'lucide-react';
import {
  DisplayLanguage,
  MealCategory,
  MelodyArrangement,
  TraditionCategory,
  UserRecording,
  ZemiraSong
} from '../types/zemirot';
import { formatDuration, getMelodyDurationSec, melodyEngine } from '../utils/audioEngine';
import { loadAudioBlob } from '../utils/recordingStore';
import { UI_STRINGS } from '../utils/uiStrings';

interface AudioArchiveViewProps {
  songs: ZemiraSong[];
  displayLang: DisplayLanguage;
  userRecordings: UserRecording[];
  onOpenSong: (songId: string) => void;
  onDeleteRecording: (id: string) => void;
}

export function AudioArchiveView({
  songs,
  displayLang,
  userRecordings,
  onOpenSong,
  onDeleteRecording
}: AudioArchiveViewProps) {
  const [mealFilter, setMealFilter] = useState<'all' | MealCategory>('all');
  const [traditionFilter, setTraditionFilter] = useState<'all' | TraditionCategory>('all');
  const [activeMelodyId, setActiveMelodyId] = useState<string | null>(null);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [playbackDuration, setPlaybackDuration] = useState(0);

  const [playingUserRecId, setPlayingUserRecId] = useState<string | null>(null);
  const userAudioRef = useRef<HTMLAudioElement | null>(null);
  const userUrlRef = useRef<string | null>(null);

  const t = UI_STRINGS[displayLang];

  useEffect(() => {
    return () => {
      melodyEngine.stop();
      stopUserAudio();
    };
  }, []);

  function stopUserAudio() {
    if (userAudioRef.current) {
      userAudioRef.current.pause();
      userAudioRef.current = null;
    }
    if (userUrlRef.current) {
      URL.revokeObjectURL(userUrlRef.current);
      userUrlRef.current = null;
    }
    setPlayingUserRecId(null);
  }

  function handlePlayMelody(melody: MelodyArrangement) {
    stopUserAudio();
    if (activeMelodyId === melody.id) {
      melodyEngine.stop();
      setActiveMelodyId(null);
      setPlaybackTime(0);
      return;
    }
    setActiveMelodyId(melody.id);
    melodyEngine.play(melody, {
      startOffsetSec: 0,
      speed: 1,
      loop: true,
      onUpdate: (state) => {
        setPlaybackTime(state.currentTime);
        setPlaybackDuration(state.duration);
        if (!state.isPlaying) {
          setActiveMelodyId(null);
        }
      }
    });
  }

  async function handlePlayUserRecording(rec: UserRecording) {
    melodyEngine.stop();
    setActiveMelodyId(null);
    if (playingUserRecId === rec.id) {
      stopUserAudio();
      return;
    }
    stopUserAudio();
    const blob = await loadAudioBlob(rec.storageKey);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    userUrlRef.current = url;
    const audio = new Audio(url);
    userAudioRef.current = audio;
    setPlayingUserRecId(rec.id);
    audio.onended = () => stopUserAudio();
    void audio.play();
  }

  const filteredSongs = songs.filter((s) => {
    if (mealFilter !== 'all' && s.meal !== mealFilter) return false;
    if (traditionFilter !== 'all' && !s.traditions.includes(traditionFilter)) return false;
    return true;
  });

  const totalBuiltIn = songs.reduce((sum, s) => sum + s.melodies.length, 0);

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-16">
      <header className="pb-8 sm:pb-10 border-b border-[#E4DDD0]">
        <p className="text-xs tracking-widest uppercase text-[#6B655D]">
          {t.audioArchiveKicker} · {totalBuiltIn} · {userRecordings.length}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] mt-3 text-balance">
          {t.audioArchiveTitle}
        </h1>
        <p className="mt-3 sm:mt-4 max-w-2xl text-[15px] text-[#57534E] leading-relaxed">
          {t.audioArchiveDesc}
        </p>

        {/* Meal & Tradition filter segmented tabs */}
        <div className="mt-7 sm:mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 max-w-full">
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

          {activeMelodyId && (
            <button
              type="button"
              onClick={() => {
                melodyEngine.stop();
                setActiveMelodyId(null);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-1.5 min-h-[44px] sm:min-h-0 border border-[#1C1917] text-xs font-medium text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FFFFFF] transition-colors cursor-pointer self-start"
            >
              <Square className="w-3 h-3" />
              <span>{t.previewStop}</span>
            </button>
          )}
        </div>
      </header>

      {/* Personal / Family Recordings Shelf (if any exist) */}
      {userRecordings.length > 0 && (
        <section className="mt-10 pb-10 border-b border-[#E4DDD0]">
          <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
            Your Saved Family Recordings
          </h2>
          <div className="mt-5 divide-y divide-[#EAE4D9] border-t border-b border-[#EAE4D9]">
            {userRecordings.map((rec) => {
              const parentSong = songs.find((s) => s.id === rec.songId);
              const playing = playingUserRecId === rec.id;
              return (
                <div
                  key={rec.id}
                  className="py-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <button
                      type="button"
                      onClick={() => handlePlayUserRecording(rec)}
                      className="w-10 h-10 flex items-center justify-center bg-[#1E3A5F] text-[#FFFFFF] hover:bg-[#162C49] transition-colors shrink-0 cursor-pointer"
                      aria-label={playing ? `Stop ${rec.title}` : `Play ${rec.title}`}
                    >
                      {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#1C1917] truncate">{rec.title}</p>
                      <p className="text-xs text-[#6B655D] truncate">
                        {parentSong?.title ?? 'Zemirah'} · {rec.performer} ·{' '}
                        <span className="tabular-nums">{formatDuration(rec.durationSec)}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {parentSong && (
                      <button
                        type="button"
                        onClick={() => onOpenSong(parentSong.id)}
                        className="text-xs text-[#1E3A5F] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        Open Text
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (playing) stopUserAudio();
                        onDeleteRecording(rec.id);
                      }}
                      className="p-2 text-[#6B655D] hover:text-[#9A3412] cursor-pointer"
                      aria-label={`Delete ${rec.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Full Listening Table */}
      <section className="mt-10">
        <div className="divide-y divide-[#EAE4D9] border-t border-b border-[#EAE4D9]">
          {filteredSongs.map((song) =>
            song.melodies.map((melody, mIdx) => {
              const isPlaying = activeMelodyId === melody.id;
              const totalSec = getMelodyDurationSec(melody, 1);
              return (
                <div
                  key={melody.id}
                  className={`py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                    isPlaying ? 'bg-[#F3EFE6]/70 px-4 -mx-4' : ''
                  }`}
                >
                  <div className="flex items-center gap-5 min-w-0">
                    <button
                      type="button"
                      onClick={() => handlePlayMelody(melody)}
                      className={`w-10 h-10 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isPlaying
                          ? 'bg-[#855B2B] text-[#FFFFFF]'
                          : 'bg-[#1E3A5F] text-[#FFFFFF] hover:bg-[#162C49]'
                      }`}
                      aria-label={
                        isPlaying
                          ? `Stop ${song.title} ${melody.title}`
                          : `Play ${song.title} ${melody.title}`
                      }
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                        <span className="font-serif text-xl font-medium text-[#1C1917]">
                          {displayLang === 'ru' && song.russianTitle ? song.russianTitle : song.title}
                        </span>
                        <span dir="rtl" lang="he" className="font-hebrew text-lg text-[#57534E]">
                          {song.hebrewTitle}
                        </span>
                        {mIdx > 0 && (
                          <span className="text-xs italic font-serif text-[#855B2B]">
                            Alternate Setting
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#6B655D] mt-1">
                        {melody.title} · {melody.tradition} · {song.mealLabel} · {melody.keySignature}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 pl-15 md:pl-0 shrink-0">
                    <span className="text-xs text-[#6B655D] tabular-nums">
                      {isPlaying
                        ? `${formatDuration(playbackTime)} / ${formatDuration(playbackDuration)}`
                        : formatDuration(totalSec)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenSong(song.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A5F] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <span>Lyrics &amp; Record</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
