import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  BentcherConfig,
  BentcherEmblemId,
  BentcherThemeId,
  CoverImageStyle,
  CustomBentcherSong,
  DisplayLanguage,
  NusachId,
  PrintFormatId,
  TransliterationStyle
} from '../types/zemirot';

const VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

function clampStr(val: string | undefined, max: number, fallback = ''): string {
  const s = (val ?? fallback).trim();
  return s.length > max ? s.slice(0, max) : s;
}

function sanitizeDocId(rawId: string): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return VALID_ID_RE.test(cleaned) ? cleaned : `bentcher_${Date.now()}`;
}

export async function signInWithGoogle(): Promise<User | null> {
  const result = await signInWithPopup(auth, googleProvider);
  if (result.user) {
    await ensureUserProfile(result.user);
  }
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export function subscribeToAuth(cb: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, (user) => {
    cb(user);
  });
}

export async function ensureUserProfile(user: User): Promise<void> {
  const path = `users/${user.uid}`;
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    const displayName = clampStr(user.displayName || 'Zemirot Member', 120, 'Zemirot Member');
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        displayName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else if (snap.data()?.displayName !== displayName) {
      await updateDoc(ref, {
        displayName,
        updatedAt: serverTimestamp()
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function mapDocToBentcher(data: Record<string, unknown>, id: string): BentcherConfig {
  const updatedTs = data.updatedAt as Timestamp | undefined;
  const updatedAt =
    updatedTs && typeof updatedTs.toDate === 'function'
      ? updatedTs.toDate().toISOString()
      : new Date().toISOString();

  return {
    id,
    ownerId: typeof data.ownerId === 'string' ? data.ownerId : undefined,
    ownerName: typeof data.ownerName === 'string' ? data.ownerName : undefined,
    isPublic: Boolean(data.isPublic),
    cloudSynced: true,
    name: typeof data.name === 'string' ? data.name : 'Cloud Edition',
    title: typeof data.title === 'string' ? data.title : 'Zemirot & Birkat HaMazon',
    hebrewTitle: typeof data.hebrewTitle === 'string' ? data.hebrewTitle : '',
    occasion: typeof data.occasion === 'string' ? data.occasion : '',
    dateLabel: typeof data.dateLabel === 'string' ? data.dateLabel : '',
    hebrewDate: typeof data.hebrewDate === 'string' ? data.hebrewDate : '',
    shabbatTimesNote: typeof data.shabbatTimesNote === 'string' ? data.shabbatTimesNote : '',
    dedicationHeading: typeof data.dedicationHeading === 'string' ? data.dedicationHeading : '',
    dedicationText: typeof data.dedicationText === 'string' ? data.dedicationText : '',
    monogramLetters: typeof data.monogramLetters === 'string' ? data.monogramLetters : 'SZ',
    theme: (data.theme as BentcherThemeId) || 'jerusalem-stone',
    emblem: (data.emblem as BentcherEmblemId) || 'candlesticks',
    coverImageStyle:
      data.coverImageStyle === 'warm-sepia' || data.coverImageStyle === 'original'
        ? (data.coverImageStyle as CoverImageStyle)
        : 'archival-duotone',
    nusach: (data.nusach as NusachId) || 'ashkenaz',
    printFormat: (data.printFormat as PrintFormatId) || 'a5-single',
    includeBackCoverQr: Boolean(data.includeBackCoverQr ?? true),
    layoutMode: data.layoutMode === 'stacked' ? 'stacked' : 'parallel',
    fontSize:
      data.fontSize === 'compact' || data.fontSize === 'large' ? data.fontSize : 'standard',
    translationLanguage:
      data.translationLanguage === 'ru' || data.translationLanguage === 'he'
        ? (data.translationLanguage as DisplayLanguage)
        : 'en',
    transliterationStyle:
      data.transliterationStyle === 'ashkenazi' ||
      data.transliterationStyle === 'russian' ||
      data.transliterationStyle === 'english-russian'
        ? (data.transliterationStyle as TransliterationStyle)
        : 'english',
    showHebrew: Boolean(data.showHebrew ?? true),
    showTransliteration: Boolean(data.showTransliteration ?? true),
    showTranslation: Boolean(data.showTranslation ?? true),
    showHistoryNotes: Boolean(data.showHistoryNotes ?? true),
    showKidsPrompts: Boolean(data.showKidsPrompts ?? false),
    includedLiturgyIds: Array.isArray(data.includedLiturgyIds)
      ? data.includedLiturgyIds.filter((x): x is string => typeof x === 'string')
      : [],
    selectedSongIds: Array.isArray(data.selectedSongIds)
      ? data.selectedSongIds.filter((x): x is string => typeof x === 'string')
      : [],
    customSongs: Array.isArray(data.customSongs) ? (data.customSongs as CustomBentcherSong[]) : [],
    updatedAt
  };
}

export async function loadMyCloudBentchers(uid: string): Promise<BentcherConfig[]> {
  const path = 'bentchers';
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapDocToBentcher(d.data() as Record<string, unknown>, d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchSharedBentcherById(bentcherId: string): Promise<BentcherConfig | null> {
  if (!VALID_ID_RE.test(bentcherId)) return null;
  const path = `bentchers/${bentcherId}`;
  try {
    const snap = await getDoc(doc(db, 'bentchers', bentcherId));
    if (!snap.exists()) return null;
    return mapDocToBentcher(snap.data() as Record<string, unknown>, snap.id);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveBentcherToCloud(
  bentcher: BentcherConfig,
  user: User,
  isPublicOverride?: boolean
): Promise<BentcherConfig> {
  const docId = sanitizeDocId(
    bentcher.id === 'default-family-bentcher'
      ? `b_${user.uid.slice(0, 8)}_${Date.now()}`
      : bentcher.id
  );
  const path = `bentchers/${docId}`;
  const isPublic = isPublicOverride ?? Boolean(bentcher.isPublic);
  const ownerName = clampStr(user.displayName || 'Family Host', 120, 'Family Host');

  // Strict blueprint-aligned payload clamping
  const mutableFields = {
    ownerName,
    isPublic,
    name: clampStr(bentcher.name, 140),
    title: clampStr(bentcher.title, 160),
    hebrewTitle: clampStr(bentcher.hebrewTitle, 160),
    occasion: clampStr(bentcher.occasion, 160),
    dateLabel: clampStr(bentcher.dateLabel, 120),
    hebrewDate: clampStr(bentcher.hebrewDate, 120),
    shabbatTimesNote: clampStr(bentcher.shabbatTimesNote, 120),
    dedicationHeading: clampStr(bentcher.dedicationHeading, 160),
    dedicationText: clampStr(bentcher.dedicationText, 1200),
    monogramLetters: clampStr(bentcher.monogramLetters, 6),
    theme: bentcher.theme,
    emblem: bentcher.emblem,
    coverImageStyle: bentcher.coverImageStyle ?? 'archival-duotone',
    nusach: bentcher.nusach ?? 'ashkenaz',
    printFormat: bentcher.printFormat ?? 'a5-single',
    includeBackCoverQr: Boolean(bentcher.includeBackCoverQr ?? true),
    layoutMode: bentcher.layoutMode,
    fontSize: bentcher.fontSize,
    translationLanguage: bentcher.translationLanguage ?? 'en',
    transliterationStyle: bentcher.transliterationStyle ?? 'english',
    showHebrew: Boolean(bentcher.showHebrew),
    showTransliteration: Boolean(bentcher.showTransliteration),
    showTranslation: Boolean(bentcher.showTranslation),
    showHistoryNotes: Boolean(bentcher.showHistoryNotes),
    showKidsPrompts: Boolean(bentcher.showKidsPrompts ?? false),
    includedLiturgyIds: bentcher.includedLiturgyIds.slice(0, 20),
    selectedSongIds: bentcher.selectedSongIds.slice(0, 50),
    customSongs: bentcher.customSongs.slice(0, 15).map((cs) => ({
      id: clampStr(cs.id, 64),
      title: clampStr(cs.title, 120),
      hebrewTitle: clampStr(cs.hebrewTitle, 120),
      mealLabel: clampStr(cs.mealLabel, 80),
      note: clampStr(cs.note, 240),
      hebrew: cs.hebrew.slice(0, 40),
      transliteration: cs.transliteration.slice(0, 40),
      russianTransliteration: (cs.russianTransliteration ?? []).slice(0, 40),
      translation: cs.translation.slice(0, 40)
    })),
    updatedAt: serverTimestamp()
  };

  try {
    const ref = doc(db, 'bentchers', docId);
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists() && existingSnap.data()?.ownerId === user.uid) {
      await updateDoc(ref, mutableFields);
    } else {
      await setDoc(ref, {
        id: docId,
        ownerId: user.uid,
        ...mutableFields,
        createdAt: serverTimestamp()
      });
    }

    return {
      ...bentcher,
      id: docId,
      ownerId: user.uid,
      ownerName,
      isPublic,
      cloudSynced: true,
      updatedAt: new Date().toISOString()
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function toggleCloudBentcherSharing(
  bentcherId: string,
  isPublic: boolean
): Promise<void> {
  const path = `bentchers/${bentcherId}`;
  try {
    await updateDoc(doc(db, 'bentchers', bentcherId), {
      isPublic,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCloudBentcher(bentcherId: string): Promise<void> {
  const path = `bentchers/${bentcherId}`;
  try {
    await deleteDoc(doc(db, 'bentchers', bentcherId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
