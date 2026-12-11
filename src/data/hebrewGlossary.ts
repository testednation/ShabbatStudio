export interface GlossaryEntry {
  word: string;
  root?: string;
  translit: string;
  en: string;
  ru: string;
  heNote: string;
}

/**
 * Strips nikud and punctuation from a Hebrew/Aramaic word for dictionary lookup.
 */
export function stripNikud(word: string): string {
  return word.replace(/[\u0591-\u05C7.,;:!?—\-־״"׳'()[\]]/g, '').trim();
}

const RAW_GLOSSARY: Record<string, Omit<GlossaryEntry, 'word'>> = {
  שלום: { root: 'ש-ל-ם', translit: 'Shalom', en: 'Peace, wholeness, harmony', ru: 'Мир, целостность, гармония', heNote: 'שְׁלֵמוּת וְשַׁלְוָה' },
  עליכם: { root: 'ע-ל-ה', translit: 'Aleichem', en: 'Upon you (plural)', ru: 'На вас / вам', heNote: 'עַל כֻּלְּכֶם' },
  מלאכי: { root: 'ל-א-ך', translit: 'Mal’achei', en: 'Angels / messengers of', ru: 'Ангелы, посланники', heNote: 'שְׁלוּחֵי שָׁמַיִם' },
  השרת: { root: 'ש-ר-ת', translit: 'Ha-sharet', en: 'Of service / ministering', ru: 'Служения (небесные)', heNote: 'מְשָׁרְתֵי עֶלְיוֹן' },
  עליון: { root: 'ע-ל-ה', translit: 'Elyon', en: 'The Most High, Supreme', ru: 'Всевышний, Высший', heNote: 'רָם וְנִשָּׂא' },
  מלך: { root: 'מ-ל-ך', translit: 'Melech', en: 'King, Sovereign', ru: 'Царь, Владыка', heNote: 'רִבּוֹן הָעוֹלָמִים' },
  מלכי: { root: 'מ-ל-ך', translit: 'Malchei', en: 'Kings of', ru: 'Царей', heNote: 'שַׁלִּיטֵי תֵּבֵל' },
  המלכים: { root: 'מ-ל-ך', translit: 'Ha-melachim', en: 'The kings', ru: 'Цари', heNote: 'כָּל הַמְּלָכִים' },
  הקדוש: { root: 'ק-ד-ש', translit: 'Ha-Kadosh', en: 'The Holy One', ru: 'Святой', heNote: 'קָדוֹשׁ וּמְקֻדָּשׁ' },
  ברוך: { root: 'ב-ר-ך', translit: 'Baruch', en: 'Blessed, source of blessing', ru: 'Благословен', heNote: 'מְקוֹר הַבְּרָכָה' },
  בואכם: { root: 'ב-ו-א', translit: 'Bo’achem', en: 'Your arrival / coming', ru: 'Ваш приход', heNote: 'כְּנִיסַתְכֶם לַבַּיִת' },
  ברכוני: { root: 'ב-ר-ך', translit: 'Barechuni', en: 'Bless me', ru: 'Благословите меня', heNote: 'תְּנוּ לִי בְּרָכָה' },
  צאתכם: { root: 'י-צ-א', translit: 'Tzeitchem', en: 'Your departure / going forth', ru: 'Ваш уход', heNote: 'לֶכְתְּכֶם בְּשָׁלוֹם' },
  אשת: { root: 'א-ש-ה', translit: 'Eishet', en: 'Woman / wife of', ru: 'Жена, женщина', heNote: 'אִשָּׁה בַּעֲלַת מַעֲלוֹת' },
  חיל: { root: 'ח-י-ל', translit: 'Chayil', en: 'Valor, strength, noble character', ru: 'Доблесть, добродетель, сила', heNote: 'עֹז, גְּבוּרָה וְתוּשִׁיָּה' },
  שבת: { root: 'ש-ב-ת', translit: 'Shabbat', en: 'Sabbath, cessation & sacred rest', ru: 'Шаббат, священный покой', heNote: 'יוֹם מְנוּחָה וּקְדֻשָּׁה' },
  מנוחה: { root: 'נ-ו-ח', translit: 'Menuchah', en: 'Serenity, deep rest, tranquility', ru: 'Покой, умиротворение', heNote: 'שַׁלְוַת הַגּוּף וְהַנֶּפֶשׁ' },
  ושמחה: { root: 'ש-מ-ח', translit: 'Ve-simchah', en: 'And joy, gladness', ru: 'И радость, веселье', heNote: 'חֶדְוַת הַלֵּב' },
  שמחה: { root: 'ש-מ-ח', translit: 'Simchah', en: 'Joy, gladness', ru: 'Радость, веселье', heNote: 'גִּיל וְשָׂשׂוֹן' },
  אור: { root: 'א-ו-ר', translit: 'Or', en: 'Light, radiance', ru: 'Свет, сияние', heNote: 'נְהוֹרָא וְזֹהַר' },
  יה: { root: 'י-ה', translit: 'Yah', en: 'Sacred two-letter Name of God', ru: 'Священное имя Всевышнего (Ях)', heNote: 'שֵׁם הַשֵּׁם' },
  רבון: { root: 'ר-ב-ב', translit: 'Ribbon', en: 'Master, Sovereign (Aramaic)', ru: 'Владыка, Господин (арам.)', heNote: 'אֲדוֹן כָּל הַמַּעֲשִׂים' },
  עלם: { root: 'ע-ל-ם', translit: 'Olam / Alam', en: 'World, eternity (Aramaic)', ru: 'Мир, вечность (арам.)', heNote: 'עוֹלָם וְנֶצַח' },
  עלמיא: { root: 'ע-ל-ם', translit: 'Almayah', en: 'All the worlds (Aramaic)', ru: 'Все миры (арам.)', heNote: 'כָּל הָעוֹלָמוֹת' },
  מלכא: { root: 'מ-ל-ך', translit: 'Malka', en: 'The King (Aramaic)', ru: 'Царь (арам.)', heNote: 'הַמֶּלֶךְ' },
  צור: { root: 'צ-ו-ר', translit: 'Tzur', en: 'Rock, Eternal Fortress (God)', ru: 'Скала, Твердыня (Всевышний)', heNote: 'סֶלַע וּמִשְׂגָּב' },
  משלו: { root: 'ש-ל', translit: 'Mi-shelo', en: 'From what is His', ru: 'Из Его щедрот / от Него', heNote: 'מֵאוֹצְרוֹתָיו' },
  אכלנו: { root: 'א-כ-ל', translit: 'Achalnu', en: 'We have eaten', ru: 'Мы вкушали / ели', heNote: 'סָעַדְנוּ' },
  דרור: { root: 'ד-ר-ר', translit: 'Dror', en: 'Freedom, liberation', ru: 'Свобода, освобождение', heNote: 'חֵרוּת וּגְאֻלָּה' },
  יקרא: { root: 'ק-ר-א', translit: 'Yikra', en: 'He will proclaim', ru: 'Он провозгласит', heNote: 'יַכְרִיז וְיַשְׁמִיעַ' },
  לכה: { root: 'ה-ל-ך', translit: 'Lecha', en: 'Come, go forth', ru: 'Иди, выйдем навстречу', heNote: 'בּוֹא נֵצֵא' },
  דודי: { root: 'ד-ו-ד', translit: 'Dodi', en: 'My Beloved', ru: 'Мой Возлюбленный', heNote: 'אָהוּב לִבִּי' },
  לקראת: { root: 'ק-ר-א', translit: 'Likrat', en: 'Toward, to meet', ru: 'Навстречу', heNote: 'לְקַבֵּל פְּנֵי' },
  כלה: { root: 'כ-ל-ל', translit: 'Kalah', en: 'Bride (Shabbat Queen)', ru: 'Невеста (Царица Суббота)', heNote: 'שַׁבָּת הַכַּלָּה' },
  שמור: { root: 'ש-מ-ר', translit: 'Shamor', en: 'Guard / Observe (Deut. 5:12)', ru: 'Храни / соблюдай', heNote: 'שְׁמִירַת מִצְווֹת שַׁבָּת' },
  וזכור: { root: 'ז-כ-ר', translit: 'Ve-zachor', en: 'And Remember (Exod. 20:8)', ru: 'И помни', heNote: 'זְכִירַת קְדֻשַּׁת שַׁבָּת' },
  ידיד: { root: 'י-ד-ד', translit: 'Yedid', en: 'Beloved friend, intimate companion', ru: 'Возлюбленный друг', heNote: 'אָהוּב קָרוֹב' },
  נפש: { root: 'נ-פ-ש', translit: 'Nefesh', en: 'Soul, life-spirit', ru: 'Душа', heNote: 'נְשָׁמָה וְרוּחַ' },
  אב: { root: 'א-ב', translit: 'Av', en: 'Father, Source', ru: 'Отец', heNote: 'אָבִינוּ שֶׁבַּשָּׁמַיִם' },
  הרחמן: { root: 'ר-ח-ם', translit: 'Ha-Rachaman', en: 'The Merciful, Compassionate One', ru: 'Милосердный', heNote: 'בַּעַל הָרַחֲמִים' },
  מזמור: { root: 'ז-מ-ר', translit: 'Mizmor', en: 'Psalm, sacred melody', ru: 'Псалом, песнь', heNote: 'שִׁיר בְּנְגִינָה' },
  רעי: { root: 'ר-ע-ה', translit: 'Ro’i', en: 'My Shepherd', ru: 'Мой Пастырь', heNote: 'מַנְהִיגִי וְשׁוֹמְרִי' },
  אחסר: { root: 'ח-ס-ר', translit: 'Echsar', en: 'I shall lack', ru: 'Буду нуждаться', heNote: 'יִחְסַר לִי דָּבָר' },
  בני: { root: 'ב-נ-ה', translit: 'Bnei', en: 'Children / members of', ru: 'Сыны, обитатели', heNote: 'בָּנִים וְתַלְמִידִים' },
  היכלא: { root: 'ה-י-כ-ל', translit: 'Heichala', en: 'The Palace / Sanctuary (Aramaic)', ru: 'Чертог, Дворец (арам.)', heNote: 'הֵיכַל הַמֶּלֶךְ' },
  אסדר: { root: 'ס-ד-ר', translit: 'Asader', en: 'I will arrange / prepare (Aramaic)', ru: 'Устрою, приготовлю (арам.)', heNote: 'אָכִין וְאֶעֱרֹךְ' },
  לסעודתא: { root: 'ס-ע-ד', translit: 'Li-seudata', en: 'For the festive meal (Aramaic)', ru: 'К трапезе (арам.)', heNote: 'לִסְעֻדַּת הַשַּׁבָּת' },
  עתיקא: { root: 'ע-ת-ק', translit: 'Atika', en: 'The Ancient One (Kabbalistic)', ru: 'Древний Днями (каббал.)', heNote: 'סְפִירַת הַכֶּתֶר הָעֶלְיוֹן' },
  קדישא: { root: 'ק-ד-ש', translit: 'Kadisha', en: 'The Holy One (Aramaic)', ru: 'Святой (арам.)', heNote: 'הַקָּדוֹשׁ' },
  פדה: { root: 'פ-ד-ה', translit: 'Padah', en: 'He redeemed / ransomed', ru: 'Он избавил, искупил', heNote: 'גָּאַל וְשִׁחְרֵר' },
  נפשי: { root: 'נ-פ-ש', translit: 'Nafshi', en: 'My soul', ru: 'Душа моя', heNote: 'נִשְׁמָתִי' },
  צמאה: { root: 'צ-מ-א', translit: 'Tzama', en: 'Thirsts, yearns deeply', ru: 'Жаждет', heNote: 'כָּסְפָה וְצָמְאָה' },
  אליהו: { root: 'א-ל-ה', translit: 'Eliyahu', en: 'Elijah (“My God is the Eternal”)', ru: 'Пророк Элиягу («Мой Б-г — Господь»)', heNote: 'מְבַשֵּׂר הַגְּאֻלָּה' },
  הנביא: { root: 'נ-ב-א', translit: 'Ha-Navi', en: 'The Prophet', ru: 'Пророк', heNote: 'נְבִיא הַשֵּׁם' },
  המבדיל: { root: 'ב-ד-ל', translit: 'Ha-Mavdil', en: 'Who distinguishes / separates', ru: 'Отделяющий (святое от будничного)', heNote: 'הַמַּפְרִיד בֵּין קֹדֶשׁ לְחֹל' },
  קדש: { root: 'ק-ד-ש', translit: 'Kodesh', en: 'Sacred, holy', ru: 'Святое, святыня', heNote: 'קְדֻשָּׁה' },
  לחול: { root: 'ח-ל-ל', translit: 'Le-chol', en: 'From the ordinary / weekday', ru: 'От будничного', heNote: 'יְמוֹת הַחֹל' },
  בר: { root: 'ב-ר', translit: 'Bar', en: 'Son of (Aramaic)', ru: 'Сын (арам.)', heNote: 'בֶּן' },
  יוחאי: { root: 'ח-י-ה', translit: 'Yochai', en: 'Yochai (father of Rabbi Shimon)', ru: 'Йохай (отец рабби Шимона)', heNote: 'אָבִיו שֶׁל רַשְׁבִּ״י' },
  אהבת: { root: 'א-ה-ב', translit: 'Ahavat', en: 'Love of', ru: 'Любовь', heNote: 'אַהֲבָה עַזָּה' },
  הדסה: { root: 'ה-ד-ס', translit: 'Hadassah', en: 'Myrtle (Esther / Congregation of Israel)', ru: 'Мирт (Эстер / община Израиля)', heNote: 'עֲנַף הֲדַס — כְּנֶסֶת יִשְׂרָאֵל' },
  אם: { root: 'א-ם', translit: 'Im', en: 'Even if / whether', ru: 'Даже если', heNote: 'גַּם אִם' },
  ננעלו: { root: 'נ-ע-ל', translit: 'Nin’alu', en: 'Are locked / bolted shut', ru: 'Заперты на засов', heNote: 'נִסְגְּרוּ בְּמַנְעוּל' },
  דלתי: { root: 'ד-ל-ת', translit: 'Daltei', en: 'Doors / gates of', ru: 'Врата, двери', heNote: 'שַׁעֲרֵי' },
  מרום: { root: 'ר-ו-ם', translit: 'Marom', en: 'The Heavens, heights above', ru: 'Небесные выси', heNote: 'שְׁמֵי מָרוֹם' },
  אין: { root: 'א-י-ן', translit: 'Ein', en: 'There is none / nothing', ru: 'Нет', heNote: 'אֶפֶס זוּלָתוֹ' },
  עוד: { root: 'ע-ו-ד', translit: 'Od', en: 'Still, any other', ru: 'Ещё, иной', heNote: 'נוֹסָף' },
  מלבדו: { root: 'ב-ד-ד', translit: 'Milvado', en: 'Besides Him alone', ru: 'Кроме Него одного', heNote: 'זוּלָתוֹ לְבַדּוֹ' },
  יום: { root: 'י-ו-ם', translit: 'Yom', en: 'Day', ru: 'День', heNote: 'יוֹם מְיֻחָד' },
  זה: { root: 'ז-ה', translit: 'Zeh', en: 'This', ru: 'Этот', heNote: 'הַיּוֹם הַזֶּה' },
  מכבד: { root: 'כ-ב-ד', translit: 'Mechubad', en: 'Honored, dignified', ru: 'Почтенный, прославленный', heNote: 'נִכְבָּד מִכָּל יָמִים' },
  לישראל: { root: 'ש-ר-ה', translit: 'Le-Yisrael', en: 'For Israel', ru: 'Для Израиля', heNote: 'לְעַם יִשְׂרָאֵל' },
  ברכה: { root: 'ב-ר-ך', translit: 'Berachah', en: 'Blessing, abundance', ru: 'Благословение', heNote: 'שֶׁפַע וְטוֹבָה' },
  ציון: { root: 'צ-י-ן', translit: 'Tziyon', en: 'Zion, Jerusalem', ru: 'Цион, Иерусалим', heNote: 'יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ' },
  אשמרה: { root: 'ש-מ-ר', translit: 'Eshmerah', en: 'I will guard / keep', ru: 'Я буду хранить', heNote: 'אֶנְצֹר וְאֶשְׁמֹר' },
  גואלי: { root: 'ג-א-ל', translit: 'Go’ali', en: 'My Redeemer', ru: 'Мой Избавитель', heNote: 'פּוֹדֶה וּמוֹשִׁיעַ' },
  ספרי: { root: 'ס-פ-ר', translit: 'Sapri', en: 'Tell, recount (feminine)', ru: 'Расскажи, поведай', heNote: 'שִׂיחִי וְסַפְּרִי' },
  תמה: { root: 'ת-מ-ם', translit: 'Tama', en: 'Pure, wholehearted one', ru: 'Чистая, совершенная', heNote: 'תְּמִימָה וְיָפָה' },
  ניט: { translit: 'Nyet', en: 'No / none (Russian)', ru: 'Нет (рус.)', heNote: 'אֵין (רוּסִית)' },
  ניקבו: { translit: 'Nikavo', en: 'No one at all (Russian)', ru: 'Никого (рус.)', heNote: 'אֵין אַף אֶחָד (רוּסִית)' },
  קרומה: { translit: 'Krome', en: 'Besides, except for (Russian)', ru: 'Кроме (рус.)', heNote: 'זוּלַת (רוּסִית)' },
  בוגא: { translit: 'Boga', en: 'God (Russian)', ru: 'Бога (рус.)', heNote: 'אֱלֹקִים (רוּסִית)' },
  אדנבו: { translit: 'Adnavo', en: 'Alone / One (Russian)', ru: 'Одного (рус.)', heNote: 'לְבַדּוֹ (רוּסִית)' }
};

/**
 * Looks up a Hebrew or Aramaic token (handling common prefixes ב/ל/ו/מ/ה/כ/ש).
 */
export function lookupHebrewWord(rawToken: string): GlossaryEntry | null {
  const clean = stripNikud(rawToken);
  if (!clean) return null;

  if (RAW_GLOSSARY[clean]) {
    return { word: rawToken, ...RAW_GLOSSARY[clean] };
  }

  // Try stripping common 1-letter Hebrew prefixes (ו, ב, ל, ה, מ, כ, ש)
  if (clean.length > 2 && /^[ובלהמכש]/.test(clean)) {
    const withoutPrefix = clean.slice(1);
    if (RAW_GLOSSARY[withoutPrefix]) {
      return { word: rawToken, ...RAW_GLOSSARY[withoutPrefix] };
    }
  }

  // Try stripping 2-letter combined prefix (וה, וב, ול, בה, לה, מה)
  if (clean.length > 3 && /^(וה|וב|ול|בה|לה|מה|ובל)/.test(clean)) {
    const withoutPrefix = clean.slice(2);
    if (RAW_GLOSSARY[withoutPrefix]) {
      return { word: rawToken, ...RAW_GLOSSARY[withoutPrefix] };
    }
  }

  return null;
}
