import { TransliterationStyle } from '../types/zemirot';

/**
 * Converts a Latin/English phonetic transliteration line (Hebrew, Aramaic, or Slavic)
 * into clean, singable Russian Cyrillic phonetic transliteration (like Russian Chabad siddurim).
 */
export function latinToRussianTranslit(line: string): string {
  if (!line.trim()) return line;
  // Already contains Cyrillic letters — return as-is
  if (/[\u0400-\u04FF]/.test(line)) return line;

  // Preserve parenthetical stage/musical notes if present in English
  const parenIndex = line.indexOf('(');
  if (parenIndex > -1 && line.endsWith(')')) {
    const before = line.slice(0, parenIndex).trimEnd();
    const note = line.slice(parenIndex);
    return `${latinToRussianTranslit(before)} ${note}`.trim();
  }

  // Tokenize preserving whitespace and punctuation
  return line.replace(/[A-Za-z’'`-]+/g, (word) => convertLatinWordToCyrillic(word));
}

function convertLatinWordToCyrillic(rawWord: string): string {
  // Handle hyphenated prefixes like ha-sharet, le-shalom, u-ve-chamra
  if (rawWord.includes('-')) {
    return rawWord
      .split('-')
      .map((part) => (part ? convertSingleLatinToken(part) : ''))
      .join('-');
  }
  return convertSingleLatinToken(rawWord);
}

const SPECIAL_RUSSIAN_WORDS: Record<string, string> = {
  shabbat: 'шаббат',
  shabbos: 'шаббос',
  shalom: 'шалом',
  sholom: 'шолом',
  adonai: 'Адонай',
  adonoy: 'Адоной',
  elohim: 'Элохим',
  eloheinu: 'Элохейну',
  elokeinu: 'Элокейну',
  yisrael: 'Исраэль',
  yerushalayim: 'Йерушалаим',
  eliyahu: 'Элиягу',
  shlomo: 'Шломо',
  david: 'Давид',
  moshe: 'Моше',
  yaakov: 'Яаков',
  yitzchak: 'Ицхак',
  avraham: 'Авраам',
  tziyon: 'Цион',
  chaim: 'хаим',
  nyet: 'нет',
  nye: 'не',
  krome: 'кроме',
  boga: 'Бога',
  adnavo: 'одного',
  nikavo: 'никого',
  marko: 'Марко',
  yarmarku: 'ярмарку',
  lyubavitch: 'Любавич',
  pyatnitzu: 'пятницу',
  stav: 'став',
  pitu: 'питу',
  zhuritsi: 'журици',
  chloptsi: 'хлопцы',
  shto: 'што',
  budyet: 'будет',
  yedyem: 'едем',
  zayedyem: 'заедем',
  vipyem: 'выпьем',
  kupuyesh: 'купуешь',
  prodayesh: 'продаешь',
  tolko: 'только',
  robish: 'робишь',
  svarku: 'сварку',
  duren: 'дурень',
  idyosh: 'идёшь',
  dodi: 'доди',
  kodesh: 'кодеш',
  simchah: 'симха',
  menuchah: 'менуха',
  berachah: 'бераха',
  kedushah: 'кедуша',
  nefesh: 'нефеш',
  yedid: 'йедид',
  lecha: 'леха',
  aleichem: 'алейхем',
  baruch: 'барух',
  boruch: 'борух',
  kadosh: 'кадош',
  melech: 'мелех',
  olam: 'олам',
  amen: 'амен',
  omein: 'омейн',
  selah: 'села',
  yah: 'Ях',
  el: 'Эль',
  hu: 'Ху'
};

function preserveCase(source: string, target: string): string {
  if (!source || !target) return target;
  const firstAlpha = source.match(/[A-Za-z]/)?.[0];
  if (!firstAlpha) return target;
  if (firstAlpha === firstAlpha.toUpperCase()) {
    return target.charAt(0).toUpperCase() + target.slice(1);
  }
  return target.charAt(0).toLowerCase() + target.slice(1);
}

function convertSingleLatinToken(token: string): string {
  const clean = token.replace(/[’'`]/g, "'");
  const lower = clean.toLowerCase();

  const strippedKey = lower.replace(/'/g, '');
  if (SPECIAL_RUSSIAN_WORDS[strippedKey]) {
    return preserveCase(token, SPECIAL_RUSSIAN_WORDS[strippedKey]);
  }

  let s = lower;
  // Remove silent word-final 'h' after a vowel (e.g. menuchah -> menucha, lechah -> lecha, yishreh -> yishre)
  s = s.replace(/([aeiou])h$/g, '$1');

  let out = '';
  let i = 0;

  while (i < s.length) {
    const rest = s.slice(i);
    const prev = i > 0 ? s[i - 1] : '';
    const atStart = i === 0 || prev === "'";

    // Trigraphs
    if (rest.startsWith('tch') || rest.startsWith('tsh')) {
      out += 'ч';
      i += 3;
      continue;
    }
    if (rest.startsWith('shch')) {
      out += 'щ';
      i += 4;
      continue;
    }

    // Digraphs
    if (rest.startsWith('sh')) {
      out += 'ш';
      i += 2;
      continue;
    }
    if (rest.startsWith('ch') || rest.startsWith('kh')) {
      out += 'х';
      i += 2;
      continue;
    }
    if (rest.startsWith('tz') || rest.startsWith('ts')) {
      out += 'ц';
      i += 2;
      continue;
    }
    if (rest.startsWith('zh')) {
      out += 'ж';
      i += 2;
      continue;
    }
    if (rest.startsWith('dj')) {
      out += 'дж';
      i += 2;
      continue;
    }
    if (rest.startsWith('ei') || rest.startsWith('ey')) {
      out += atStart ? 'эй' : 'ей';
      i += 2;
      continue;
    }
    if (rest.startsWith('ai') || rest.startsWith('ay')) {
      out += 'ай';
      i += 2;
      continue;
    }
    if (rest.startsWith('oi') || rest.startsWith('oy')) {
      out += 'ой';
      i += 2;
      continue;
    }
    if (rest.startsWith('ya')) {
      out += 'я';
      i += 2;
      continue;
    }
    if (rest.startsWith('yu')) {
      out += 'ю';
      i += 2;
      continue;
    }
    if (rest.startsWith('yo')) {
      out += atStart ? 'йо' : 'ё';
      i += 2;
      continue;
    }
    if (rest.startsWith('ye')) {
      out += atStart ? 'йе' : 'е';
      i += 2;
      continue;
    }
    if (rest.startsWith('yi')) {
      out += 'и';
      i += 2;
      continue;
    }
    if (rest.startsWith('oo')) {
      out += 'у';
      i += 2;
      continue;
    }
    if (rest.startsWith('ee')) {
      out += 'и';
      i += 2;
      continue;
    }

    // Single characters
    const c = s[i];
    switch (c) {
      case "'":
        // Omit apostrophe cleanly between vowels/consonants in Russian reading
        break;
      case 'a':
        out += 'а';
        break;
      case 'b':
        out += 'б';
        break;
      case 'c':
        out += 'к';
        break;
      case 'd':
        out += 'д';
        break;
      case 'e':
        out += atStart ? 'э' : 'е';
        break;
      case 'f':
        out += 'ф';
        break;
      case 'g':
        out += 'г';
        break;
      case 'h':
        out += 'х';
        break;
      case 'i':
        out += 'и';
        break;
      case 'j':
        out += 'дж';
        break;
      case 'k':
        out += 'к';
        break;
      case 'l':
        out += 'л';
        break;
      case 'm':
        out += 'м';
        break;
      case 'n':
        out += 'н';
        break;
      case 'o':
        out += 'о';
        break;
      case 'p':
        out += 'п';
        break;
      case 'q':
        out += 'к';
        break;
      case 'r':
        out += 'р';
        break;
      case 's':
        out += 'с';
        break;
      case 't':
        out += 'т';
        break;
      case 'u':
        out += 'у';
        break;
      case 'v':
      case 'w':
        out += 'в';
        break;
      case 'x':
        out += 'кс';
        break;
      case 'y':
        out += atStart ? 'й' : 'й';
        break;
      case 'z':
        out += 'з';
        break;
      default:
        out += c;
    }
    i += 1;
  }

  return preserveCase(token, out);
}

/**
 * Generates authentic Ashkenazi / Chabad English transliteration from the standard
 * Israeli/Sephardic English transliteration paired with the vowelized Hebrew line.
 * - Soft tav (ת without dagesh) -> s (e.g., Shabbat -> Shabbos, Eishet -> Eishes)
 * - Kamatz (ָ) -> o (e.g., Baruch -> Boruch, Shalom -> Sholom, menuchah -> menucho)
 * - Preserves Slavic / Russian / wordless niggun lines cleanly.
 */
export function toAshkenaziEnglishTranslit(
  standardLatin: string,
  hebrewLine?: string,
  isNonHebrewOriginal = false
): string {
  if (!standardLatin.trim()) return standardLatin;
  if (isNonHebrewOriginal) {
    // Only adapt Hebrew words embedded inside bilingual Russian-Hebrew lines
    return applyAshkenaziWordOverrides(standardLatin);
  }

  // If we have a clean vowelized Hebrew line, use hybrid word-level nikud cues + classic Ashkenazi table
  if (hebrewLine && /[\u0591-\u05C7]/.test(hebrewLine)) {
    const adapted = adaptStandardToAshkenaziUsingHebrew(standardLatin, hebrewLine);
    return applyAshkenaziWordOverrides(adapted);
  }

  return applyAshkenaziWordOverrides(standardLatin);
}

const ASHKENAZI_LEXICON: Record<string, string> = {
  shabbat: 'Shabbos',
  shabbata: 'Shabboso',
  shabbaton: 'Shabboson',
  shalom: 'sholom',
  baruch: 'boruch',
  berachah: 'berocho',
  berachot: 'berochos',
  adonai: 'Adonoy',
  kadosh: 'kodosh',
  kedushah: 'kedusho',
  menuchah: 'menucho',
  simchah: 'simcho',
  orah: 'oro',
  torah: 'Toro',
  kalah: 'kallo',
  nekabelah: 'nekabelo',
  techilah: 'techilo',
  tehilah: 'tehilo',
  tzahalah: 'tzaholo',
  segulah: 'segulo',
  segulato: 'seguloso',
  lecha: 'lecho',
  elicha: 'eilecho',
  shemecha: 'shimecho',
  birkatecha: 'birkosecho',
  malchutecha: 'malchusecho',
  eishet: 'eishes',
  achot: 'achos',
  berit: 'bris',
  tzitzit: 'tzitzis',
  tallit: 'tallis',
  galut: 'golus',
  malchut: 'malchus',
  chachmot: 'chochmos',
  mitzvot: 'mitzvos',
  olam: 'olom',
  olamim: 'olomim',
  olamim_: 'olomim',
  yisrael: 'Yisroel',
  amcha: 'amcho',
  becha: 'becho',
  lecha_: 'lecho',
  boi: 'bo’i',
  shamor: 'shomor',
  zachor: 'zochor',
  yishmor: 'yishmor',
  tamid: 'tomid',
  tov: 'tov',
  tovah: 'tovo',
  raba: 'rabo',
  rabah: 'rabo',
  gedolah: 'gedolo',
  yeshuah: 'yeshuo',
  geulah: 'geulo',
  nechama: 'nechomo',
  nechamah: 'nechomo',
  tziyon: 'Tziyon',
  amen: 'omein',
  shavua: 'shovua',
  eliyahu: 'Eliyahu',
  hanavi: 'ha-novi',
  navi: 'novi',
  tishbi: 'Tishbi',
  yom: 'yom',
  bayom: 'ba-yom',
  hayom: 'ha-yom',
  kodesh: 'koidesh',
  mekadesh: 'mekadesh',
  sharet: 'shores',
  hasharet: 'ha-shores',
  avot: 'ovos',
  aravot: 'arovos',
  arevot: 'areivos',
  kavod: 'kovod',
  natan: 'nosan',
  achalnu: 'ochalnu',
  savah: 'sovo',
  sava: 'sovo',
  savanu: 'sovanu',
  padah: 'podo',
  tzama: 'tzomo',
  kamah: 'komo',
  asader: 'asader',
  seudata: 'seudoso',
  atika: 'atiko',
  kadisha: 'kadisho',
  kidusha: 'kidusho',
  chamra: 'chamro',
  tava: 'tovo',
  nafsha: 'nafsho',
  ata: 'ato',
  atah: 'ato',
  borei: 'boirei',
  motzi: 'moitzi',
  lechem: 'lechem',
  haretz: 'ho-oretz',
  haaretz: 'ho-oretz',
  mezonot: 'mezonos',
  shir: 'shir',
  hamaalot: 'ha-ma’alos',
  shivat: 'shivas',
  tzedakah: 'tzedoko',
  chesed: 'chesed',
  rachamim: 'rachamim',
  shirah: 'shiro',
  zimrah: 'zimro',
  dror: 'deror',
  yikra: 'yikro',
  bava: 'bovo',
  chayim: 'chayim',
  chaim: 'chaim',
  hatishbi: 'ha-Tishbi',
  hagiladi: 'ha-Giladi',
  bimheirah: 'bimheiro',
  yavo: 'yovo',
  eileinu: 'eileinu',
  mashiach: 'Moshiach',
  ben: 'ben',
  david: 'Dovid',
  shlomo: 'Shloimo',
  avraham: 'Avrohom',
  yaakov: 'Yaakov',
  yitzchak: 'Yitzchok',
  moshe: 'Moishe',
  aharon: 'Aharon',
  sheva: 'sheva',
  shevii: 'shevi’i',
  lishbot: 'lishbos',
  shovtim: 'shovtim',
  hamavdil: 'ha-mavdil',
  chatoteinu: 'chatoseinu',
  yehi: 'yehi',
  ratzon: 'rotzon',
  beeretz: 'be-eretz',
  tziyah: 'tziyo',
  milvado: 'milvado',
  levado: 'levado',
  hakadosh: 'Ha-Kodosh',
  barechuni: 'borechuni',
  tzeitchem: 'tzeischem',
  boachem: 'bo’achem',
  likrat: 'likras',
  shemo: 'shmo',
  echad: 'echod',
  tiferet: 'tif’eres',
  ateret: 'ateres',
  balah: 'balo',
  bealah: 'ba’alo',
  mishpachah: 'mishpocho',
  minchah: 'mincho',
  machavat: 'machavas',
  shirat: 'shiras',
  tehilecha: 'tehilecho',
  goyecha: 'goyecho',
  lefanecha: 'lefonecho',
  nefesh: 'nefesh',
  nafshi: 'nafshi',
  vesari: 'vesori',
  chaziticha: 'chazisicho',
  lirot: 'liros',
  uzecha: 'uzecho',
  chevodecha: 'chevodecho',
  yehudah: 'Yehudo',
  mikdash: 'mikdosh',
  yerushalayim: 'Yerusholayim',
  tishmor: 'tishmor',
  eshmerah: 'eshmero',
  yishmereni: 'yishmereini',
  ot: 'ois',
  olam_: 'olom',
  beini: 'beini',
  uveino: 'u-veino',
  ribbon: 'Riboin',
  alma: 'olmo',
  almayah: 'olmayo',
  malka: 'malko',
  malchaya: 'malchayo',
  ovad: 'ovad',
  gevurtech: 'gevursech',
  timhaya: 'timhayo',
  shefar: 'shefar',
  kodamach: 'kodomoch',
  lehachavayah: 'lehachavoyo',
  shvachin: 'shvochin',
  asader_: 'asader',
  tzafra: 'tzafro',
  ramsha: 'ramsho',
  elaha: 'eloho',
  kadisha_: 'kadisho',
  bera: 'bero',
  kolo: 'kolo',
  chayata: 'chayoso',
  bara: 'boro',
  ofei: 'oifei',
  shemaya: 'shemayo',
  bnei: 'bnei',
  heichala: 'heicholo',
  dichsifin: 'dichsifin',
  lemechzei: 'lemechzei',
  ziva: 'zivo',
  zeir: 'zeir',
  anpin: 'anpin',
  yehon: 'yehon',
  hacha: 'hocho',
  behai: 'behai',
  tikuna: 'tikuno',
  bechadva: 'bechadvo',
  malka_: 'malko',
  nehora: 'nehoro',
  shechina: 'Shechino',
  shechinah: 'Shechino'
};

function applyAshkenaziWordOverrides(text: string): string {
  return text.replace(/[A-Za-z’']+(-[A-Za-z’']+)*/g, (fullToken) => {
    const parts = fullToken.split('-');
    return parts
      .map((part) => {
        const key = part.toLowerCase().replace(/[’']/g, '');
        const match = ASHKENAZI_LEXICON[key];
        if (match) {
          return preserveCase(part, match);
        }
        // Systematic Ashkenazi feminine -ah -> -o, -ot -> -os, -at -> -as endings
        if (key.length >= 4 && key.endsWith('ah')) {
          return preserveCase(part, `${part.slice(0, -2)}o`);
        }
        if (key.length >= 4 && key.endsWith('ot') && !key.endsWith('not')) {
          return preserveCase(part, `${part.slice(0, -2)}os`);
        }
        if (key.length >= 4 && key.endsWith('cha') && key !== 'chacha') {
          return preserveCase(part, `${part.slice(0, -1)}o`);
        }
        return part;
      })
      .join('-');
  });
}

function adaptStandardToAshkenaziUsingHebrew(standardLatin: string, hebrewLine: string): string {
  // Check if Hebrew line has explicit final soft tav (ת without dagesh \u05BC at word end)
  const hasSoftTavEndings = /ת(?!\u05BC)(?=[\s.,;:!?—-]|$)/.test(hebrewLine);
  if (!hasSoftTavEndings) return standardLatin;

  // Map common Hebrew construct/feminine -et/-at/-it/-ut endings when soft tav is present
  return standardLatin.replace(/\b([A-Za-z’'-]+)(et|at|it|ut)\b/gi, (match, stem: string, suffix: string) => {
    const lower = match.toLowerCase();
    // Skip English-like words or words with hard tav/tet (Shabbat handled by lexicon)
    if (['shabbat', 'et', 'bat', 'kat', 'pat', 'chat', 'nyet', 'budyet'].includes(lower)) {
      return match;
    }
    const replacementSuffix =
      suffix.toLowerCase() === 'et'
        ? 'es'
        : suffix.toLowerCase() === 'at'
          ? 'as'
          : suffix.toLowerCase() === 'it'
            ? 'is'
            : 'us';
    return `${stem}${replacementSuffix}`;
  });
}

/**
 * Converts a Hebrew string (with or without nikud) into English phonetic transliteration.
 * Used for the Custom Family Song builder in Bentcher Studio.
 */
export function hebrewToEnglishTranslit(
  hebrewText: string,
  style: 'english' | 'ashkenazi' = 'english'
): string {
  const isAshk = style === 'ashkenazi';
  return hebrewText
    .split('\n')
    .map((line) =>
      line
        .split(/\s+/)
        .map((word) => transliterateHebrewWord(word, isAshk))
        .join(' ')
    )
    .join('\n');
}

function transliterateHebrewWord(word: string, isAshk: boolean): string {
  if (!word) return '';
  // Special divine name forms
  const stripped = word.replace(/[.,;:!?—-]/g, '');
  const trailingPunct = word.slice(stripped.length);
  if (stripped === 'יְיָ' || stripped === 'יי' || stripped === 'יהוה' || stripped === 'אֲדֹנָי') {
    return `${isAshk ? 'Adonoy' : 'Adonai'}${trailingPunct}`;
  }

  let out = '';
  const chars = Array.from(stripped);

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    // Skip combining marks here (consumed with base letter)
    if (ch >= '\u0591' && ch <= '\u05C7') continue;

    // Gather combining marks belonging to this consonant
    let marks = '';
    let j = i + 1;
    while (j < chars.length && chars[j] >= '\u0591' && chars[j] <= '\u05C7') {
      marks += chars[j];
      j++;
    }

    const hasDagesh = marks.includes('\u05BC');
    const hasShinDot = marks.includes('\u05C1');
    const hasSinDot = marks.includes('\u05C2');
    const isFinalChar = j >= chars.length;

    // Consonant sound
    let cons = '';
    let isVowelMater = false;

    switch (ch) {
      case 'א':
      case 'ע':
        cons = i === 0 || isFinalChar ? '' : "'";
        break;
      case 'ב':
        cons = hasDagesh ? 'b' : 'v';
        break;
      case 'ג':
        cons = 'g';
        break;
      case 'ד':
        cons = 'd';
        break;
      case 'ה':
        cons = isFinalChar && !marks.includes('\u05BC') ? '' : 'h';
        break;
      case 'ו':
        if (hasDagesh && i > 0) {
          out += 'u';
          isVowelMater = true;
        } else if (marks.includes('\u05B9') && i > 0) {
          out += isAshk ? 'oi' : 'o';
          isVowelMater = true;
        } else {
          cons = 'v';
        }
        break;
      case 'ז':
        cons = 'z';
        break;
      case 'ח':
        cons = 'ch';
        break;
      case 'ט':
        cons = 't';
        break;
      case 'י':
        if (i > 0 && !marks && /[ie]$/.test(out)) {
          cons = '';
          isVowelMater = true;
        } else {
          cons = 'y';
        }
        break;
      case 'כ':
        cons = hasDagesh ? 'k' : 'ch';
        break;
      case 'ך':
        cons = 'ch';
        break;
      case 'ל':
        cons = 'l';
        break;
      case 'מ':
      case 'ם':
        cons = 'm';
        break;
      case 'נ':
      case 'ן':
        cons = 'n';
        break;
      case 'ס':
        cons = 's';
        break;
      case 'פ':
        cons = hasDagesh ? 'p' : 'f';
        break;
      case 'ף':
        cons = 'f';
        break;
      case 'צ':
      case 'ץ':
        cons = 'tz';
        break;
      case 'ק':
        cons = 'k';
        break;
      case 'ר':
        cons = 'r';
        break;
      case 'ש':
        cons = hasSinDot ? 's' : hasShinDot ? 'sh' : 'sh';
        break;
      case 'ת':
        cons = isAshk && !hasDagesh ? 's' : 't';
        break;
      default:
        cons = ch;
    }

    if (!isVowelMater) {
      out += cons;

      // Vowel sound from nikud
      if (marks.includes('\u05B8')) {
        // Kamatz
        out += isAshk ? 'o' : 'a';
      } else if (marks.includes('\u05B7') || marks.includes('\u05B2')) {
        // Patach / Chataf patach
        out += 'a';
      } else if (marks.includes('\u05B5')) {
        // Tzere
        out += 'ei';
      } else if (marks.includes('\u05B6') || marks.includes('\u05B1')) {
        // Segol / Chataf segol
        out += 'e';
      } else if (marks.includes('\u05B4')) {
        // Chirik
        out += 'i';
      } else if (marks.includes('\u05B9') || marks.includes('\u05BA') || marks.includes('\u05B3')) {
        // Cholam / Chataf kamatz
        out += 'o';
      } else if (marks.includes('\u05BB')) {
        // Kubutz
        out += 'u';
      } else if (marks.includes('\u05B0') && i === 0) {
        // Initial shva na
        out += 'e';
      }
    }
  }

  return `${out}${trailingPunct}`;
}

/**
 * Converts English (Latin) or Russian (Cyrillic) text into vowelized Hebrew-script
 * phonetic transliteration (תעתיק עברי) so Hebrew readers can sing non-Hebrew lines.
 */
export function toHebrewScriptTranslit(text: string): string {
  if (!text.trim()) return text;
  // Already Hebrew
  if (/[\u0590-\u05FF]/.test(text) && !/[A-Za-z\u0400-\u04FF]/.test(text)) {
    return text;
  }

  return text
    .split('\n')
    .map((line) =>
      line.replace(/[A-Za-z\u0400-\u04FF’'`-]+/g, (word) => {
        if (/[\u0400-\u04FF]/.test(word)) {
          return cyrillicWordToHebrew(word);
        }
        return latinWordToHebrew(word);
      })
    )
    .join('\n');
}

function cyrillicWordToHebrew(word: string): string {
  const s = word.toLowerCase();
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    const isFinal = i === s.length - 1;
    switch (c) {
      case 'а':
        out += i === 0 ? 'אַ' : 'ָא';
        break;
      case 'б':
        out += 'בּ';
        break;
      case 'в':
        out += 'ו';
        break;
      case 'г':
        out += 'ג';
        break;
      case 'д':
        out += 'ד';
        break;
      case 'е':
        out += i === 0 ? 'יֶ' : 'ֶ';
        break;
      case 'ё':
        out += i === 0 ? 'יוֹ' : 'וֹ';
        break;
      case 'ж':
        out += 'ז׳';
        break;
      case 'з':
        out += 'ז';
        break;
      case 'и':
        out += i === 0 ? 'אִי' : 'ִי';
        break;
      case 'й':
        out += 'י';
        break;
      case 'к':
        out += 'ק';
        break;
      case 'л':
        out += 'ל';
        break;
      case 'м':
        out += isFinal ? 'ם' : 'מ';
        break;
      case 'н':
        out += isFinal ? 'ן' : 'נ';
        break;
      case 'о':
        out += i === 0 ? 'אוֹ' : 'וֹ';
        break;
      case 'п':
        out += isFinal ? 'פּ' : 'פּ';
        break;
      case 'р':
        out += 'ר';
        break;
      case 'с':
        out += 'ס';
        break;
      case 'т':
        out += 'ט';
        break;
      case 'у':
        out += i === 0 ? 'אוּ' : 'וּ';
        break;
      case 'ф':
        out += isFinal ? 'ף' : 'פ';
        break;
      case 'х':
        out += 'ח';
        break;
      case 'ц':
        out += isFinal ? 'ץ' : 'צ';
        break;
      case 'ч':
        out += 'צ׳';
        break;
      case 'ш':
      case 'щ':
        out += 'שׁ';
        break;
      case 'ы':
        out += 'ִי';
        break;
      case 'э':
        out += i === 0 ? 'אֶ' : 'ֶ';
        break;
      case 'ю':
        out += 'יוּ';
        break;
      case 'я':
        out += 'יָא';
        break;
      case 'ь':
      case 'ъ':
        break;
      default:
        out += c;
    }
  }
  return out;
}

function latinWordToHebrew(word: string): string {
  const s = word.toLowerCase().replace(/[’'`]/g, '');
  let out = '';
  let i = 0;

  while (i < s.length) {
    const rest = s.slice(i);
    const isFinal = i === s.length - 1;

    if (rest.startsWith('sh')) {
      out += 'שׁ';
      i += 2;
      continue;
    }
    if (rest.startsWith('ch') || rest.startsWith('kh')) {
      out += 'ח';
      i += 2;
      continue;
    }
    if (rest.startsWith('tz') || rest.startsWith('ts')) {
      out += i + 2 >= s.length ? 'ץ' : 'צ';
      i += 2;
      continue;
    }
    if (rest.startsWith('zh')) {
      out += 'ז׳';
      i += 2;
      continue;
    }
    if (rest.startsWith('th')) {
      out += 'ת';
      i += 2;
      continue;
    }
    if (rest.startsWith('ph')) {
      out += i + 2 >= s.length ? 'ף' : 'פ';
      i += 2;
      continue;
    }
    if (rest.startsWith('ei') || rest.startsWith('ey')) {
      out += i === 0 ? 'אֵי' : 'ֵי';
      i += 2;
      continue;
    }
    if (rest.startsWith('ai') || rest.startsWith('ay')) {
      out += i === 0 ? 'אַי' : 'ַי';
      i += 2;
      continue;
    }
    if (rest.startsWith('oi') || rest.startsWith('oy')) {
      out += i === 0 ? 'אוֹי' : 'וֹי';
      i += 2;
      continue;
    }
    if (rest.startsWith('oo')) {
      out += i === 0 ? 'אוּ' : 'וּ';
      i += 2;
      continue;
    }
    if (rest.startsWith('ee')) {
      out += i === 0 ? 'אִי' : 'ִי';
      i += 2;
      continue;
    }

    const c = s[i];
    switch (c) {
      case 'a':
        out += i === 0 ? 'אַ' : isFinal ? 'ָה' : 'ַ';
        break;
      case 'b':
        out += 'בּ';
        break;
      case 'c':
      case 'k':
      case 'q':
        out += 'ק';
        break;
      case 'd':
        out += 'ד';
        break;
      case 'e':
        out += i === 0 ? 'אֶ' : 'ֶ';
        break;
      case 'f':
        out += isFinal ? 'ף' : 'פ';
        break;
      case 'g':
        out += 'ג';
        break;
      case 'h':
        out += 'ה';
        break;
      case 'i':
        out += i === 0 ? 'אִי' : 'ִי';
        break;
      case 'j':
        out += 'ג׳';
        break;
      case 'l':
        out += 'ל';
        break;
      case 'm':
        out += isFinal ? 'ם' : 'מ';
        break;
      case 'n':
        out += isFinal ? 'ן' : 'נ';
        break;
      case 'o':
        out += i === 0 ? 'אוֹ' : 'וֹ';
        break;
      case 'p':
        out += 'פּ';
        break;
      case 'r':
        out += 'ר';
        break;
      case 's':
        out += 'ס';
        break;
      case 't':
        out += 'ט';
        break;
      case 'u':
        out += i === 0 ? 'אוּ' : 'וּ';
        break;
      case 'v':
      case 'w':
        out += 'ו';
        break;
      case 'x':
        out += 'קס';
        break;
      case 'y':
        out += 'י';
        break;
      case 'z':
        out += 'ז';
        break;
      default:
        out += c;
    }
    i += 1;
  }

  return out;
}

/**
 * Resolves the primary (and optional secondary) transliteration line arrays
 * for a stanza or liturgy block based on the chosen TransliterationStyle.
 */
export function resolveTransliterationLines(
  item: {
    transliteration: string[];
    ashkenaziTransliteration?: string[];
    russianTransliteration?: string[];
    hebrew?: string[];
  },
  style: TransliterationStyle
): { primary: string[]; secondary?: string[]; labelEn: string; labelRu: string } {
  const english = item.transliteration;
  const ashkenazi =
    item.ashkenaziTransliteration && item.ashkenaziTransliteration.length > 0
      ? item.ashkenaziTransliteration
      : english.map((line, i) => toAshkenaziEnglishTranslit(line, item.hebrew?.[i]));
  const russian =
    item.russianTransliteration && item.russianTransliteration.length > 0
      ? item.russianTransliteration
      : english.map((line) => latinToRussianTranslit(line));

  if (style === 'ashkenazi') {
    return {
      primary: ashkenazi,
      labelEn: 'English Transliteration (Ashkenazi)',
      labelRu: 'Англ. транслитерация (Ашкеназ)'
    };
  }
  if (style === 'russian') {
    return {
      primary: russian,
      labelEn: 'Russian Transliteration (Cyrillic)',
      labelRu: 'Русская транслитерация'
    };
  }
  if (style === 'english-russian') {
    return {
      primary: english,
      secondary: russian,
      labelEn: 'English & Russian Transliteration',
      labelRu: 'Английская и русская транслитерация'
    };
  }
  return {
    primary: english,
    labelEn: 'English Transliteration',
    labelRu: 'Английская транслитерация'
  };
}
