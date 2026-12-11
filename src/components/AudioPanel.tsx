import React, { useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Globe,
  LogIn,
  Mic,
  Music,
  Pause,
  Play,
  Plus,
  Repeat,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Volume2,
  X
} from 'lucide-react';
import {
  CommunityMelody,
  MelodyArrangement,
  UserRecording,
  ZemiraSong
} from '../types/zemirot';
import {
  formatDuration,
  getMelodyDurationSec,
  melodyEngine,
  pitchToFrequency,
  transposeKeyLabel
} from '../utils/audioEngine';
import {
  deleteCommunityMelody,
  extractMelodyFromAudioBlob,
  fetchCommunityMelodiesForSong,
  formatNoteNotation,
  parseNoteNotation,
  publishCommunityMelody
} from '../utils/communityMelodies';
import { loadAudioBlob, saveAudioBlob } from '../utils/recordingStore';

interface AudioPanelProps {
  song: ZemiraSong;
  userRecordings: UserRecording[];
  cloudUser?: User | null;
  onSignInGoogle?: () => void;
  onAddRecording: (rec: UserRecording) => void;
  onDeleteRecording: (id: string) => void;
  onPlaybackProgress?: (state: { isPlaying: boolean; progressRatio: number }) => void;
}

const COMMUNITY_TRADITIONS = [
  'Modzitz',
  'Breslov',
  'Chabad-Lubavitch',
  'Aleppo (Halab)',
  'Sana’a (Yemenite)',
  'Moroccan / Andalusian',
  'Carlebach',
  'Family Custom'
];

const SPEEDS = [0.8, 1, 1.2];

export function AudioPanel({
  song,
  userRecordings,
  cloudUser = null,
  onSignInGoogle,
  onAddRecording,
  onDeleteRecording,
  onPlaybackProgress
}: AudioPanelProps) {
  const [selectedMelodyId, setSelectedMelodyId] = useState<string>(song.melodies[0]?.id ?? '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(() =>
    song.melodies[0] ? getMelodyDurationSec(song.melodies[0], 1) : 0
  );
  const [activeNoteIndex, setActiveNoteIndex] = useState(-1);
  const [speed, setSpeed] = useState(1);
  const [transpose, setTranspose] = useState(0);
  const [loop, setLoop] = useState(true);

  // Community Melody Exchange state
  const [communityMelodies, setCommunityMelodies] = useState<CommunityMelody[]>([]);
  const [communityLoading, setCommunityLoading] = useState(false);
  const [showCommunityForm, setShowCommunityForm] = useState(false);
  const [cmTitle, setCmTitle] = useState('');
  const [cmTradition, setCmTradition] = useState(COMMUNITY_TRADITIONS[0]);
  const [cmOrigin, setCmOrigin] = useState('');
  const [cmNote, setCmNote] = useState('');
  const [cmTempo, setCmTempo] = useState(104);
  const [cmTimeSig, setCmTimeSig] = useState<'4/4' | '3/4' | '6/8' | '2/4'>('4/4');
  const [cmKey, setCmKey] = useState('D Minor');
  const [cmInstrument, setCmInstrument] = useState<
    'warm-piano' | 'chamber-harp' | 'cantorial-strings' | 'andalusian-oud'
  >('warm-piano');
  const [cmNotation, setCmNotation] = useState('D4 F4 A4:2 G4 F4 E4 D4:2 F4 A4 C5:2 Bb4 A4 G4 F4:2');
  const [cmBusy, setCmBusy] = useState(false);
  const [cmFeedback, setCmFeedback] = useState<string | null>(null);
  const [extractingPitch, setExtractingPitch] = useState(false);

  // Family recording state
  const [showRecorder, setShowRecorder] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [draftBlob, setDraftBlob] = useState<Blob | null>(null);
  const [draftUrl, setDraftUrl] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftPerformer, setDraftPerformer] = useState('');
  const [recordError, setRecordError] = useState<string | null>(null);

  // Playback for saved user recordings
  const [playingUserRecId, setPlayingUserRecId] = useState<string | null>(null);
  const userAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeObjectUrlRef = useRef<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const communityArrangements: MelodyArrangement[] = useMemo(
    () =>
      communityMelodies.map((cm) => ({
        id: cm.id,
        title: `${cm.title} (Community)`,
        tradition: cm.communityOrigin ? `${cm.tradition} · ${cm.communityOrigin}` : cm.tradition,
        composerNote:
          cm.composerNote ||
          `Shared by ${cm.ownerName} via the Zemiros Press Community Melody Exchange.`,
        tempoBpm: cm.tempoBpm,
        timeSignature: cm.timeSignature,
        keySignature: cm.keySignature,
        instrumentProfile: cm.instrumentProfile,
        notes: cm.notes
      })),
    [communityMelodies]
  );

  const allMelodies = useMemo(
    () => [...song.melodies, ...communityArrangements],
    [song.melodies, communityArrangements]
  );

  const selectedMelody: MelodyArrangement | undefined = useMemo(
    () => allMelodies.find((m) => m.id === selectedMelodyId) ?? song.melodies[0],
    [allMelodies, song.melodies, selectedMelodyId]
  );

  // Reset player & load community melodies when song changes
  useEffect(() => {
    let cancelled = false;
    melodyEngine.stop();
    const first = song.melodies[0];
    setSelectedMelodyId(first?.id ?? '');
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveNoteIndex(-1);
    setTranspose(0);
    melodyEngine.setTranspose(0);
    setDuration(first ? getMelodyDurationSec(first, speed) : 0);
    setCmFeedback(null);
    onPlaybackProgress?.({ isPlaying: false, progressRatio: 0 });
    stopUserAudio();

    setCommunityLoading(true);
    void fetchCommunityMelodiesForSong(song.id)
      .then((list) => {
        if (!cancelled) setCommunityMelodies(list);
      })
      .catch(() => {
        if (!cancelled) setCommunityMelodies([]);
      })
      .finally(() => {
        if (!cancelled) setCommunityLoading(false);
      });

    return () => {
      cancelled = true;
      melodyEngine.stop();
      stopUserAudio();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [song.id]);

  // Cleanup recorder stream on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (draftUrl) URL.revokeObjectURL(draftUrl);
    };
  }, [draftUrl]);

  function stopUserAudio() {
    if (userAudioRef.current) {
      userAudioRef.current.pause();
      userAudioRef.current = null;
    }
    if (activeObjectUrlRef.current) {
      URL.revokeObjectURL(activeObjectUrlRef.current);
      activeObjectUrlRef.current = null;
    }
    setPlayingUserRecId(null);
  }

  function handleSelectMelody(melody: MelodyArrangement) {
    melodyEngine.stop();
    setSelectedMelodyId(melody.id);
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveNoteIndex(-1);
    setDuration(getMelodyDurationSec(melody, speed));
    onPlaybackProgress?.({ isPlaying: false, progressRatio: 0 });
  }

  function handleTogglePlay() {
    if (!selectedMelody) return;
    stopUserAudio();
    if (isPlaying) {
      melodyEngine.pause();
      return;
    }
    melodyEngine.play(selectedMelody, {
      startOffsetSec: currentTime >= duration - 0.1 ? 0 : currentTime,
      speed,
      transpose,
      loop,
      onUpdate: (state) => {
        setIsPlaying(state.isPlaying);
        setCurrentTime(state.currentTime);
        setDuration(state.duration);
        setActiveNoteIndex(state.activeNoteIndex);
        onPlaybackProgress?.({ isPlaying: state.isPlaying, progressRatio: state.progressRatio });
      }
    });
  }

  function handleStop() {
    melodyEngine.stop();
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveNoteIndex(-1);
    onPlaybackProgress?.({ isPlaying: false, progressRatio: 0 });
  }

  function handleChangeSpeed(nextSpeed: number) {
    setSpeed(nextSpeed);
    if (selectedMelody) {
      setDuration(getMelodyDurationSec(selectedMelody, nextSpeed));
      melodyEngine.setSpeed(nextSpeed);
    }
  }

  function handleChangeTranspose(nextSemitones: number) {
    const clamped = Math.max(-6, Math.min(6, nextSemitones));
    setTranspose(clamped);
    melodyEngine.setTranspose(clamped);
  }

  function handleSeekNote(noteIndex: number) {
    if (!selectedMelody) return;
    stopUserAudio();
    const secPerBeat = 60 / (selectedMelody.tempoBpm * speed);
    let offset = 0;
    for (let i = 0; i < noteIndex; i++) {
      offset += selectedMelody.notes[i].beats * secPerBeat;
    }
    setCurrentTime(offset);
    melodyEngine.play(selectedMelody, {
      startOffsetSec: offset,
      speed,
      transpose,
      loop,
      onUpdate: (state) => {
        setIsPlaying(state.isPlaying);
        setCurrentTime(state.currentTime);
        setDuration(state.duration);
        setActiveNoteIndex(state.activeNoteIndex);
        onPlaybackProgress?.({ isPlaying: state.isPlaying, progressRatio: state.progressRatio });
      }
    });
  }

  // Normalized bar heights for melodic contour visualizer
  const contourBars = useMemo(() => {
    if (!selectedMelody) return [];
    const freqs = selectedMelody.notes.map((n) => pitchToFrequency(n.pitch));
    const valid = freqs.filter((f): f is number => f !== null);
    const minF = Math.min(...valid, 220);
    const maxF = Math.max(...valid, 520);
    const span = Math.max(40, maxF - minF);
    return selectedMelody.notes.map((n, idx) => {
      const f = freqs[idx];
      const heightPct = f === null ? 14 : Math.round(24 + ((f - minF) / span) * 72);
      return {
        index: idx,
        beats: n.beats,
        isRest: f === null,
        heightPct
      };
    });
  }, [selectedMelody]);

  async function startMicrophoneRecording() {
    setRecordError(null);
    melodyEngine.stop();
    stopUserAudio();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setRecordError('Microphone recording is not supported in this browser. You may upload an audio file instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const mimeType = recorder.mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: mimeType });
        if (draftUrl) URL.revokeObjectURL(draftUrl);
        const url = URL.createObjectURL(blob);
        setDraftBlob(blob);
        setDraftUrl(url);
        if (!draftTitle) setDraftTitle(`${song.title} — Family Tune`);
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      };

      recorder.start();
      setIsRecording(true);
      setRecordSeconds(0);
      setDraftBlob(null);
      if (draftUrl) {
        URL.revokeObjectURL(draftUrl);
        setDraftUrl(null);
      }
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setRecordError('Microphone access was declined. Allow microphone access or upload an audio recording below.');
    }
  }

  function stopMicrophoneRecording() {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  }

  async function handleSaveDraft() {
    if (!draftBlob) return;
    const id = `rec_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const storageKey = `audio_${id}`;
    try {
      await saveAudioBlob(storageKey, draftBlob);
      const record: UserRecording = {
        id,
        songId: song.id,
        title: draftTitle.trim() || `${song.title} (Custom Recording)`,
        performer: draftPerformer.trim() || 'Family Table',
        createdAt: new Date().toISOString(),
        durationSec: Math.max(1, recordSeconds),
        mimeType: draftBlob.type || 'audio/webm',
        storageKey
      };
      onAddRecording(record);
      setDraftBlob(null);
      if (draftUrl) URL.revokeObjectURL(draftUrl);
      setDraftUrl(null);
      setDraftTitle('');
      setDraftPerformer('');
      setRecordSeconds(0);
      setShowRecorder(false);
    } catch {
      setRecordError('Unable to save recording in local browser storage.');
    }
  }

  async function handleUploadFile(ev: React.ChangeEvent<HTMLInputElement>) {
    const file = ev.target.files?.[0];
    if (!file) return;
    setRecordError(null);
    const id = `rec_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const storageKey = `audio_${id}`;

    // Measure audio duration if decodable
    let measuredDuration = 30;
    try {
      const tempUrl = URL.createObjectURL(file);
      measuredDuration = await new Promise<number>((resolve) => {
        const audio = new Audio(tempUrl);
        audio.onloadedmetadata = () => {
          const d = Number.isFinite(audio.duration) ? Math.round(audio.duration) : 30;
          URL.revokeObjectURL(tempUrl);
          resolve(Math.max(1, d));
        };
        audio.onerror = () => {
          URL.revokeObjectURL(tempUrl);
          resolve(30);
        };
      });
    } catch {
      measuredDuration = 30;
    }

    try {
      await saveAudioBlob(storageKey, file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '');
      onAddRecording({
        id,
        songId: song.id,
        title: cleanName || `${song.title} Recording`,
        performer: 'Uploaded Archive',
        createdAt: new Date().toISOString(),
        durationSec: measuredDuration,
        mimeType: file.type || 'audio/mpeg',
        storageKey
      });
    } catch {
      setRecordError('Unable to save uploaded audio file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  async function handleToggleUserRecording(rec: UserRecording) {
    melodyEngine.stop();
    if (playingUserRecId === rec.id) {
      stopUserAudio();
      return;
    }
    stopUserAudio();
    const blob = await loadAudioBlob(rec.storageKey);
    if (!blob) {
      setRecordError('This audio file is no longer present in browser storage.');
      return;
    }
    const url = URL.createObjectURL(blob);
    activeObjectUrlRef.current = url;
    const audio = new Audio(url);
    userAudioRef.current = audio;
    setPlayingUserRecId(rec.id);
    audio.onended = () => {
      stopUserAudio();
    };
    audio.onerror = () => {
      stopUserAudio();
      setRecordError('Unable to play this audio recording.');
    };
    void audio.play();
  }

  const songRecordings = userRecordings.filter((r) => r.songId === song.id);

  async function handleExtractFromRecording() {
    setExtractingPitch(true);
    setCmFeedback(null);
    try {
      let sourceBlob: Blob | null = draftBlob;
      if (!sourceBlob && songRecordings.length > 0) {
        sourceBlob = await loadAudioBlob(songRecordings[0].storageKey);
      }
      if (!sourceBlob) {
        setCmFeedback('Record or upload a family audio clip above first to extract notes.');
        return;
      }
      const extracted = await extractMelodyFromAudioBlob(sourceBlob);
      if (extracted.length === 0) {
        setCmFeedback('Could not detect clear pitches—try singing closer to the mic or entering notes below.');
        return;
      }
      setCmNotation(formatNoteNotation(extracted));
      setCmFeedback(`Extracted ${extracted.length} playable notes from your recording. Preview or tweak below!`);
    } catch {
      setCmFeedback('Unable to decode audio for pitch extraction. You can type notes directly below.');
    } finally {
      setExtractingPitch(false);
    }
  }

  function handlePreviewDraftCommunityMelody() {
    const parsed = parseNoteNotation(cmNotation);
    if (parsed.length === 0) {
      setCmFeedback('Enter valid notes like "D4 F4 A4:2 G4 F4 E4 D4:2" to preview.');
      return;
    }
    setCmFeedback(null);
    stopUserAudio();
    const previewArrangement: MelodyArrangement = {
      id: 'community-preview-draft',
      title: cmTitle.trim() || 'Draft Melody',
      tradition: cmTradition,
      composerNote: cmNote,
      tempoBpm: cmTempo,
      timeSignature: cmTimeSig,
      keySignature: cmKey,
      instrumentProfile: cmInstrument,
      notes: parsed
    };
    melodyEngine.play(previewArrangement, {
      startOffsetSec: 0,
      speed: 1,
      transpose: 0,
      loop: false,
      onUpdate: (state) => {
        setIsPlaying(state.isPlaying);
        setCurrentTime(state.currentTime);
        setDuration(state.duration);
      }
    });
  }

  async function handlePublishCommunityMelody(ev: React.FormEvent) {
    ev.preventDefault();
    if (!cloudUser) return;
    const parsed = parseNoteNotation(cmNotation);
    if (parsed.length === 0) {
      setCmFeedback('Please enter at least one valid note (e.g., D4 F4 A4:2 G4).');
      return;
    }
    setCmBusy(true);
    setCmFeedback(null);
    try {
      const created = await publishCommunityMelody(
        {
          songId: song.id,
          title: cmTitle.trim() || `${cmTradition} Setting`,
          tradition: cmTradition,
          communityOrigin: cmOrigin.trim(),
          composerNote: cmNote.trim(),
          tempoBpm: cmTempo,
          timeSignature: cmTimeSig,
          keySignature: cmKey.trim() || 'D Minor',
          instrumentProfile: cmInstrument,
          notes: parsed
        },
        cloudUser
      );
      setCommunityMelodies((prev) => [created, ...prev]);
      setSelectedMelodyId(created.id);
      setCmTitle('');
      setCmOrigin('');
      setCmNote('');
      setShowCommunityForm(false);
      setCmFeedback('Melody published to the Community Exchange!');
    } catch {
      setCmFeedback('Could not publish melody right now. Please check your connection and try again.');
    } finally {
      setCmBusy(false);
    }
  }

  async function handleDeleteCommunityMelody(melodyId: string) {
    try {
      if (selectedMelodyId === melodyId) {
        melodyEngine.stop();
        setSelectedMelodyId(song.melodies[0]?.id ?? '');
      }
      await deleteCommunityMelody(melodyId);
      setCommunityMelodies((prev) => prev.filter((m) => m.id !== melodyId));
    } catch {
      setCmFeedback('Unable to delete community melody right now.');
    }
  }

  return (
    <section
      aria-label="Audio recordings and melody player"
      className="bg-[#FFFFFF] border border-[#E4DDD0] p-6"
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EAE4D9]">
        <div>
          <p className="text-xs tracking-widest uppercase text-[#6B655D]">Audio Recording</p>
          <h3 className="font-serif text-xl font-medium text-[#1C1917] mt-0.5">
            {selectedMelody?.title ?? 'Traditional Setting'}
          </h3>
        </div>
        <Volume2 className="w-4 h-4 text-[#6B655D] shrink-0" aria-hidden="true" />
      </div>

      {/* Melody selector when song has multiple traditional settings */}
      {song.melodies.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-1.5 p-1 bg-[#F3EFE6]">
          {song.melodies.map((m) => {
            const active = m.id === selectedMelody?.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMelody(m)}
                className={`flex-1 min-w-[120px] px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                    : 'text-[#6B655D] hover:text-[#1C1917]'
                }`}
              >
                {m.title}
              </button>
            );
          })}
        </div>
      )}

      {selectedMelody && (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B655D]">
            <span>{selectedMelody.tradition}</span>
            <span aria-hidden="true">·</span>
            <span className={transpose !== 0 ? 'text-[#1E3A5F] font-medium' : ''}>
              {transposeKeyLabel(selectedMelody.keySignature, transpose)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{selectedMelody.timeSignature}</span>
          </div>
          <p className="text-xs text-[#57534E] leading-relaxed mt-2">
            {selectedMelody.composerNote}
          </p>

          {/* Melodic Contour / Interactive Seek Strip */}
          <div
            className="mt-5 h-16 flex items-end gap-[3px] px-1 py-2 bg-[#FBF9F5] border border-[#EAE4D9]"
            role="group"
            aria-label="Melodic contour scrubber"
          >
            {contourBars.map((bar) => {
              const isPassed = activeNoteIndex >= 0 && bar.index < activeNoteIndex;
              const isCurrent = bar.index === activeNoteIndex;
              return (
                <button
                  key={bar.index}
                  type="button"
                  onClick={() => handleSeekNote(bar.index)}
                  title={`Jump to note ${bar.index + 1}`}
                  style={{
                    height: `${bar.heightPct}%`,
                    flexGrow: Math.max(0.5, bar.beats)
                  }}
                  className={`min-w-[4px] transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#1E3A5F]'
                      : isPassed
                      ? 'bg-[#855B2B]/75'
                      : bar.isRest
                      ? 'bg-[#E4DDD0]'
                      : 'bg-[#CFC6B8] hover:bg-[#1E3A5F]/60'
                  }`}
                  aria-label={`Play from phrase position ${bar.index + 1}`}
                />
              );
            })}
          </div>

          {/* Transport Controls */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label={isPlaying ? 'Pause melody' : 'Play melody'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play Melody'}</span>
              </button>

              <button
                type="button"
                onClick={handleStop}
                disabled={!isPlaying && currentTime === 0}
                className="p-2.5 sm:p-2 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center border border-[#E4DDD0] text-[#57534E] hover:text-[#1C1917] hover:border-[#CFC6B8] disabled:opacity-40 transition-colors cursor-pointer"
                aria-label="Stop playback"
              >
                <Square className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setLoop((l) => !l)}
                className={`p-2.5 sm:p-2 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center border transition-colors cursor-pointer ${
                  loop
                    ? 'border-[#1E3A5F] text-[#1E3A5F] bg-[#1E3A5F]/5'
                    : 'border-[#E4DDD0] text-[#6B655D] hover:text-[#1C1917]'
                }`}
                aria-label={loop ? 'Disable repeat' : 'Enable repeat'}
                title={loop ? 'Repeat stanza melody: On' : 'Repeat stanza melody: Off'}
              >
                <Repeat className="w-3.5 h-3.5" />
              </button>
            </div>

            <span className="text-xs text-[#6B655D] tabular-nums whitespace-nowrap shrink-0">
              {formatDuration(currentTime)} / {formatDuration(duration)}
            </span>
          </div>

          {/* Tempo & Key Transposer */}
          <div className="mt-4 pt-4 border-t border-[#EAE4D9] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[#6B655D]">Tempo</span>
              <div className="flex items-center gap-1">
                {SPEEDS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleChangeSpeed(s)}
                    className={`px-3 sm:px-2.5 py-2 sm:py-1 min-h-[40px] sm:min-h-0 text-xs tabular-nums transition-colors cursor-pointer ${
                      speed === s
                        ? 'bg-[#1C1917] text-[#FFFFFF]'
                        : 'text-[#57534E] hover:bg-[#F3EFE6]'
                    }`}
                  >
                    {s === 1 ? '1.0x' : `${s}x`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[#6B655D]">Key / Pitch</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleChangeTranspose(transpose - 1)}
                  disabled={transpose <= -6}
                  className="px-3 sm:px-2 py-2 sm:py-1 min-h-[40px] min-w-[40px] sm:min-h-0 sm:min-w-0 text-xs border border-[#E4DDD0] text-[#44403C] hover:border-[#1C1917] disabled:opacity-35 cursor-pointer"
                  aria-label="Transpose down one semitone"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeTranspose(0)}
                  className={`px-3 sm:px-2.5 py-2 sm:py-1 min-h-[40px] sm:min-h-0 text-xs tabular-nums transition-colors cursor-pointer ${
                    transpose === 0
                      ? 'bg-[#F3EFE6] text-[#57534E]'
                      : 'bg-[#1E3A5F] text-[#FFFFFF]'
                  }`}
                  title="Reset key to original"
                >
                  {transpose === 0 ? 'Original' : `${transpose > 0 ? '+' : ''}${transpose} st`}
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeTranspose(transpose + 1)}
                  disabled={transpose >= 6}
                  className="px-3 sm:px-2 py-2 sm:py-1 min-h-[40px] min-w-[40px] sm:min-h-0 sm:min-w-0 text-xs border border-[#E4DDD0] text-[#44403C] hover:border-[#1C1917] disabled:opacity-35 cursor-pointer"
                  aria-label="Transpose up one semitone"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Family & Personal Recordings */}
      <div className="mt-6 pt-5 border-t border-[#E4DDD0]">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs tracking-widest uppercase text-[#6B655D]">
            Family Recordings ({songRecordings.length})
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowRecorder((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>{showRecorder ? 'Close' : 'Record'}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleUploadFile}
              className="hidden"
            />
          </div>
        </div>

        {recordError && (
          <p className="mt-3 text-xs text-[#9A3412] bg-[#FEF2F2] border border-[#FECACA] px-3 py-2">
            {recordError}
          </p>
        )}

        {showRecorder && (
          <div className="mt-4 p-4 bg-[#FBF9F5] border border-[#E4DDD0] space-y-3">
            <p className="text-xs text-[#57534E] leading-relaxed">
              Preserve your family’s melody for {song.title}. Recordings are saved locally in your browser.
            </p>
            <div className="flex items-center justify-between gap-3">
              {!isRecording ? (
                <button
                  type="button"
                  onClick={startMicrophoneRecording}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#9A3412] text-[#FFFFFF] text-xs font-medium hover:bg-[#7C2D12] transition-colors cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>Start Recording</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopMicrophoneRecording}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium hover:bg-[#292524] transition-colors cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5" />
                  <span>Stop ({formatDuration(recordSeconds)})</span>
                </button>
              )}
              {isRecording && (
                <span className="text-xs text-[#9A3412] font-medium tabular-nums">
                  Recording {formatDuration(recordSeconds)}
                </span>
              )}
            </div>

            {draftUrl && (
              <div className="space-y-3 pt-3 border-t border-[#E4DDD0]">
                <audio controls src={draftUrl} className="w-full h-9" />
                <div className="space-y-2">
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="Tune name (e.g., Zeide’s Melody)"
                    className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-[#D6CEBE] focus:outline-none focus:border-[#1E3A5F]"
                  />
                  <input
                    type="text"
                    value={draftPerformer}
                    onChange={(e) => setDraftPerformer(e.target.value)}
                    placeholder="Sung by (optional)"
                    className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-[#D6CEBE] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="w-full px-4 py-2 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors cursor-pointer"
                >
                  Save to Song Archive
                </button>
              </div>
            )}
          </div>
        )}

        {songRecordings.length === 0 ? (
          <p className="mt-3 text-xs text-[#6B655D]">
            No personal recordings saved for this song yet. Record your table’s tune or upload an audio file.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-[#EAE4D9]">
            {songRecordings.map((rec) => {
              const active = playingUserRecId === rec.id;
              return (
                <li key={rec.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#1C1917] truncate">{rec.title}</p>
                    <p className="text-xs text-[#6B655D] truncate">
                      {rec.performer} · <span className="tabular-nums">{formatDuration(rec.durationSec)}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleUserRecording(rec)}
                      className="p-1.5 border border-[#E4DDD0] text-[#1E3A5F] hover:bg-[#F3EFE6] cursor-pointer"
                      aria-label={active ? `Stop ${rec.title}` : `Play ${rec.title}`}
                    >
                      {active ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (active) stopUserAudio();
                        onDeleteRecording(rec.id);
                      }}
                      className="p-1.5 border border-[#E4DDD0] text-[#6B655D] hover:text-[#9A3412] hover:bg-[#F3EFE6] cursor-pointer"
                      aria-label={`Delete ${rec.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Community Melody Exchange (Firestore-Backed) */}
      <div className="mt-6 pt-5 border-t border-[#E4DDD0]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#855B2B]" aria-hidden="true" />
            <p className="text-xs tracking-widest uppercase text-[#6B655D]">
              Community Melodies ({communityMelodies.length})
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowCommunityForm((v) => !v);
              setCmFeedback(null);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A5F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showCommunityForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{showCommunityForm ? 'Close' : 'Share Tune'}</span>
          </button>
        </div>

        {cmFeedback && (
          <p className="mt-3 text-xs text-[#1E3A5F] bg-[#F3EFE6] border border-[#DFD8CA] px-3 py-2">
            {cmFeedback}
          </p>
        )}

        {showCommunityForm && (
          <div className="mt-4 p-4 bg-[#FBF9F5] border border-[#E4DDD0] space-y-3">
            {!cloudUser ? (
              <div className="space-y-2.5">
                <p className="text-xs text-[#57534E] leading-relaxed">
                  Sign in with Google to contribute a playable regional or family niggun (Modzitz,
                  Breslov, Aleppo, Sana’a, Chabad, or your own table tradition) for others to learn.
                </p>
                {onSignInGoogle && (
                  <button
                    type="button"
                    onClick={onSignInGoogle}
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] transition-colors cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Sign in with Google to Share</span>
                  </button>
                )}
              </div>
            ) : (
              <form onSubmit={handlePublishCommunityMelody} className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#1C1917]">
                    Contribute a Setting for {song.title}
                  </p>
                  <span className="text-[11px] text-[#6B655D]">
                    {cloudUser.displayName || 'Signed In'}
                  </span>
                </div>

                <input
                  type="text"
                  required
                  maxLength={120}
                  value={cmTitle}
                  onChange={(e) => setCmTitle(e.target.value)}
                  placeholder="Setting name (e.g., Modzitz Table Waltz)"
                  className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-[#D6CEBE] focus:outline-none focus:border-[#1E3A5F]"
                />

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={cmTradition}
                    onChange={(e) => setCmTradition(e.target.value)}
                    aria-label="Musical tradition"
                    className="px-2.5 py-2 text-xs bg-[#FFFFFF] border border-[#D6CEBE] focus:outline-none focus:border-[#1E3A5F]"
                  >
                    {COMMUNITY_TRADITIONS.map((tr) => (
                      <option key={tr} value={tr}>
                        {tr}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    maxLength={100}
                    value={cmOrigin}
                    onChange={(e) => setCmOrigin(e.target.value)}
                    placeholder="City / Shul (optional)"
                    className="px-2.5 py-2 text-xs bg-[#FFFFFF] border border-[#D6CEBE] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-wider text-[#6B655D]">BPM</span>
                    <input
                      type="number"
                      min={40}
                      max={200}
                      value={cmTempo}
                      onChange={(e) => setCmTempo(Number(e.target.value) || 100)}
                      className="mt-0.5 w-full px-2 py-1.5 text-xs bg-[#FFFFFF] border border-[#D6CEBE] tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-wider text-[#6B655D]">Meter</span>
                    <select
                      value={cmTimeSig}
                      onChange={(e) =>
                        setCmTimeSig(e.target.value as '4/4' | '3/4' | '6/8' | '2/4')
                      }
                      className="mt-0.5 w-full px-2 py-1.5 text-xs bg-[#FFFFFF] border border-[#D6CEBE]"
                    >
                      <option value="4/4">4/4</option>
                      <option value="3/4">3/4</option>
                      <option value="6/8">6/8</option>
                      <option value="2/4">2/4</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-wider text-[#6B655D]">Timbre</span>
                    <select
                      value={cmInstrument}
                      onChange={(e) =>
                        setCmInstrument(
                          e.target.value as
                            | 'warm-piano'
                            | 'chamber-harp'
                            | 'cantorial-strings'
                            | 'andalusian-oud'
                        )
                      }
                      className="mt-0.5 w-full px-2 py-1.5 text-xs bg-[#FFFFFF] border border-[#D6CEBE]"
                    >
                      <option value="warm-piano">Piano</option>
                      <option value="chamber-harp">Harp</option>
                      <option value="cantorial-strings">Strings</option>
                      <option value="andalusian-oud">Oud</option>
                    </select>
                  </label>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#6B655D]">
                      Note Notation (e.g., D4 F4 A4:2 G4 R:1)
                    </span>
                    {(draftBlob || songRecordings.length > 0) && (
                      <button
                        type="button"
                        disabled={extractingPitch}
                        onClick={() => void handleExtractFromRecording()}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#855B2B] hover:underline cursor-pointer disabled:opacity-50"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>
                          {extractingPitch ? 'Extracting…' : 'Extract from Recording'}
                        </span>
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={2}
                    value={cmNotation}
                    onChange={(e) => setCmNotation(e.target.value)}
                    placeholder="D4 F4 A4:2 G4 F4 E4 D4:2"
                    className="w-full px-2.5 py-2 text-xs font-mono bg-[#FFFFFF] border border-[#D6CEBE] focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    maxLength={40}
                    value={cmKey}
                    onChange={(e) => setCmKey(e.target.value)}
                    placeholder="Key (e.g., D Minor)"
                    className="px-2.5 py-1.5 text-xs bg-[#FFFFFF] border border-[#D6CEBE]"
                  />
                  <input
                    type="text"
                    maxLength={400}
                    value={cmNote}
                    onChange={(e) => setCmNote(e.target.value)}
                    placeholder="Short story or source note"
                    className="px-2.5 py-1.5 text-xs bg-[#FFFFFF] border border-[#D6CEBE]"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handlePreviewDraftCommunityMelody}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#D6CEBE] bg-[#FFFFFF] text-xs font-medium text-[#1C1917] hover:border-[#1E3A5F] cursor-pointer"
                  >
                    <Music className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="submit"
                    disabled={cmBusy}
                    className="flex-1 px-4 py-2 bg-[#1E3A5F] text-[#FFFFFF] text-xs font-medium hover:bg-[#162C49] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {cmBusy ? 'Publishing…' : 'Publish to Community'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {communityLoading ? (
          <p className="mt-3 text-xs text-[#6B655D]">Loading community melodies…</p>
        ) : communityMelodies.length === 0 ? (
          <p className="mt-3 text-xs text-[#6B655D]">
            No community tunes shared for {song.title} yet. Be the first to contribute your table’s
            tradition.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-[#EAE4D9]">
            {communityMelodies.map((cm) => {
              const arrangement = communityArrangements.find((a) => a.id === cm.id);
              const isSelected = selectedMelody?.id === cm.id;
              const isOwner = cloudUser?.uid === cm.ownerId;
              return (
                <li key={cm.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-medium truncate ${
                        isSelected ? 'text-[#1E3A5F]' : 'text-[#1C1917]'
                      }`}
                    >
                      {cm.title}
                    </p>
                    <p className="text-[11px] text-[#6B655D] truncate">
                      {cm.tradition}
                      {cm.communityOrigin ? ` · ${cm.communityOrigin}` : ''} · by {cm.ownerName}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {arrangement && (
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectMelody(arrangement);
                          stopUserAudio();
                          melodyEngine.play(arrangement, {
                            startOffsetSec: 0,
                            speed,
                            transpose,
                            loop,
                            onUpdate: (state) => {
                              setIsPlaying(state.isPlaying);
                              setCurrentTime(state.currentTime);
                              setDuration(state.duration);
                              setActiveNoteIndex(state.activeNoteIndex);
                              onPlaybackProgress?.({
                                isPlaying: state.isPlaying,
                                progressRatio: state.progressRatio
                              });
                            }
                          });
                        }}
                        className={`px-2 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                          isSelected && isPlaying
                            ? 'bg-[#1E3A5F] text-[#FFFFFF] border-[#1E3A5F]'
                            : 'border-[#E4DDD0] text-[#1E3A5F] hover:bg-[#F3EFE6]'
                        }`}
                        aria-label={`Play community tune ${cm.title}`}
                      >
                        {isSelected && isPlaying ? 'Playing' : 'Load & Play'}
                      </button>
                    )}
                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteCommunityMelody(cm.id)}
                        className="p-1.5 border border-[#E4DDD0] text-[#6B655D] hover:text-[#9A3412] hover:bg-[#F3EFE6] cursor-pointer"
                        aria-label={`Delete community tune ${cm.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
