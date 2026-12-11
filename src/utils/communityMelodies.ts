import { User } from 'firebase/auth';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { CommunityMelody, MelodyNote } from '../types/zemirot';

const VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
const NOTE_PITCH_RE = /^([A-G](#|b)?[2-6]|R)$/;

function clampStr(val: string | undefined, max: number, fallback = ''): string {
  const s = (val ?? fallback).trim();
  return s.length > max ? s.slice(0, max) : s;
}

/**
 * Parses a human-readable note string such as "D4 F4 A4:2 G4 F4 E4 D4:2"
 * into validated MelodyNote entries suitable for Web Audio playback & Firestore.
 */
export function parseNoteNotation(input: string): MelodyNote[] {
  const tokens = input
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean)
    .slice(0, 64);

  const notes: MelodyNote[] = [];
  for (const token of tokens) {
    const [rawPitch, rawBeats] = token.split(':');
    const pitch = (rawPitch || '').trim();
    if (!NOTE_PITCH_RE.test(pitch)) continue;
    const parsedBeats = rawBeats ? Number(rawBeats) : 1;
    const beats = Number.isFinite(parsedBeats)
      ? Math.max(0.25, Math.min(4, Math.round(parsedBeats * 4) / 4))
      : 1;
    notes.push({ pitch, beats });
  }
  return notes;
}

export function formatNoteNotation(notes: MelodyNote[]): string {
  return notes
    .map((n) => (n.beats === 1 ? n.pitch : `${n.pitch}:${n.beats}`))
    .join(' ');
}

/**
 * Lightweight client-side pitch extraction from an uploaded/recorded audio Blob
 * using autocorrelation over short windows, quantized to chromatic note names.
 */
export async function extractMelodyFromAudioBlob(blob: Blob): Promise<MelodyNote[]> {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  try {
    const arrayBuffer = await blob.arrayBuffer();
    const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
    const data = audioBuffer.getChannelData(0);
    const sampleRate = audioBuffer.sampleRate;

    const stepSec = 0.35;
    const stepSamples = Math.floor(sampleRate * stepSec);
    const winSize = Math.min(2048, stepSamples);
    const noteNames = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
    const extracted: MelodyNote[] = [];

    for (let start = 0; start + winSize < data.length && extracted.length < 32; start += stepSamples) {
      let rms = 0;
      for (let i = 0; i < winSize; i++) {
        const v = data[start + i];
        rms += v * v;
      }
      rms = Math.sqrt(rms / winSize);
      if (rms < 0.015) continue;

      const minLag = Math.floor(sampleRate / 660); // ~E5
      const maxLag = Math.floor(sampleRate / 130); // ~C3
      let bestLag = -1;
      let bestCorr = 0;
      for (let lag = minLag; lag <= maxLag && lag < winSize; lag++) {
        let corr = 0;
        for (let i = 0; i < winSize - lag; i += 2) {
          corr += data[start + i] * data[start + i + lag];
        }
        if (corr > bestCorr) {
          bestCorr = corr;
          bestLag = lag;
        }
      }
      if (bestLag <= 0) continue;
      const freq = sampleRate / bestLag;
      const midi = Math.round(69 + 12 * Math.log2(freq / 440));
      if (midi < 48 || midi > 81) continue;
      const name = noteNames[((midi % 12) + 12) % 12];
      const octave = Math.floor(midi / 12) - 1;
      const pitch = `${name}${octave}`;

      const prev = extracted[extracted.length - 1];
      if (prev && prev.pitch === pitch && prev.beats < 2) {
        prev.beats = Math.min(2, prev.beats + 0.5);
      } else {
        extracted.push({ pitch, beats: 1 });
      }
    }

    return extracted;
  } finally {
    void ctx.close();
  }
}

function mapDocToCommunityMelody(data: Record<string, unknown>, id: string): CommunityMelody {
  const createdTs = data.createdAt as Timestamp | undefined;
  const createdAt =
    createdTs && typeof createdTs.toDate === 'function'
      ? createdTs.toDate().toISOString()
      : new Date().toISOString();

  const rawNotes = Array.isArray(data.notes) ? data.notes : [];
  const notes: MelodyNote[] = rawNotes
    .filter((n): n is Record<string, unknown> => Boolean(n && typeof n === 'object'))
    .map((n) => ({
      pitch: typeof n.pitch === 'string' && NOTE_PITCH_RE.test(n.pitch) ? n.pitch : 'D4',
      beats: typeof n.beats === 'number' && n.beats > 0 ? Math.min(4, n.beats) : 1,
      ...(typeof n.bass === 'string' && NOTE_PITCH_RE.test(n.bass) ? { bass: n.bass } : {})
    }))
    .slice(0, 64);

  const profile = data.instrumentProfile;
  const instrumentProfile =
    profile === 'chamber-harp' ||
    profile === 'cantorial-strings' ||
    profile === 'andalusian-oud' ||
    profile === 'warm-piano'
      ? profile
      : 'warm-piano';

  return {
    id,
    songId: typeof data.songId === 'string' ? data.songId : '',
    ownerId: typeof data.ownerId === 'string' ? data.ownerId : '',
    ownerName: typeof data.ownerName === 'string' ? data.ownerName : 'Community Contributor',
    title: typeof data.title === 'string' ? data.title : 'Community Tune',
    tradition: typeof data.tradition === 'string' ? data.tradition : 'Community Tradition',
    communityOrigin: typeof data.communityOrigin === 'string' ? data.communityOrigin : '',
    composerNote: typeof data.composerNote === 'string' ? data.composerNote : '',
    tempoBpm:
      typeof data.tempoBpm === 'number' && data.tempoBpm >= 40 && data.tempoBpm <= 200
        ? data.tempoBpm
        : 100,
    timeSignature: typeof data.timeSignature === 'string' ? data.timeSignature : '4/4',
    keySignature: typeof data.keySignature === 'string' ? data.keySignature : 'D Minor',
    instrumentProfile,
    notes: notes.length > 0 ? notes : [{ pitch: 'D4', beats: 1 }],
    createdAt
  };
}

export async function fetchCommunityMelodiesForSong(songId: string): Promise<CommunityMelody[]> {
  if (!VALID_ID_RE.test(songId)) return [];
  const path = 'community_melodies';
  try {
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      where('songId', '==', songId),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToCommunityMelody(d.data() as Record<string, unknown>, d.id))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function publishCommunityMelody(
  input: {
    songId: string;
    title: string;
    tradition: string;
    communityOrigin: string;
    composerNote: string;
    tempoBpm: number;
    timeSignature: '4/4' | '3/4' | '6/8' | '2/4';
    keySignature: string;
    instrumentProfile: 'chamber-harp' | 'cantorial-strings' | 'andalusian-oud' | 'warm-piano';
    notes: MelodyNote[];
  },
  user: User
): Promise<CommunityMelody> {
  const id = `cm_${user.uid.slice(0, 8)}_${Date.now()}`;
  const path = `community_melodies/${id}`;
  const cleanNotes = input.notes
    .filter((n) => NOTE_PITCH_RE.test(n.pitch))
    .slice(0, 64)
    .map((n) => ({
      pitch: n.pitch,
      beats: Math.max(0.25, Math.min(4, Number(n.beats) || 1))
    }));

  if (cleanNotes.length === 0) {
    throw new Error('Please include at least one valid melody note (e.g., D4 F4 A4 G4).');
  }

  const ownerName = clampStr(user.displayName || 'Community Member', 120, 'Community Member');
  const payload = {
    id,
    songId: clampStr(input.songId, 80),
    ownerId: user.uid,
    ownerName,
    isPublic: true,
    title: clampStr(input.title, 120, 'Community Melody'),
    tradition: clampStr(input.tradition, 80, 'Family Tradition'),
    communityOrigin: clampStr(input.communityOrigin, 100),
    composerNote: clampStr(input.composerNote, 400),
    tempoBpm: Math.max(40, Math.min(200, Math.round(input.tempoBpm || 100))),
    timeSignature: input.timeSignature,
    keySignature: clampStr(input.keySignature, 40, 'D Minor'),
    instrumentProfile: input.instrumentProfile,
    notes: cleanNotes,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  try {
    await setDoc(doc(db, 'community_melodies', id), payload);
    return {
      id,
      songId: payload.songId,
      ownerId: user.uid,
      ownerName,
      title: payload.title,
      tradition: payload.tradition,
      communityOrigin: payload.communityOrigin,
      composerNote: payload.composerNote,
      tempoBpm: payload.tempoBpm,
      timeSignature: payload.timeSignature,
      keySignature: payload.keySignature,
      instrumentProfile: payload.instrumentProfile,
      notes: cleanNotes,
      createdAt: new Date().toISOString()
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteCommunityMelody(melodyId: string): Promise<void> {
  if (!VALID_ID_RE.test(melodyId)) return;
  const path = `community_melodies/${melodyId}`;
  try {
    await deleteDoc(doc(db, 'community_melodies', melodyId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
