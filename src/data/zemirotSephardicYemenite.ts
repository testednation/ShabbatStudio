import { ZemiraSong } from '../types/zemirot';

export const SEPHARDIC_AND_YEMENITE_ZEMIROT: ZemiraSong[] = [
  // =========================================================================
  // SEPHARDIC & MIZRAHI ZEMIROT
  // =========================================================================
  {
    id: 'lecha-dodi',
    catalogNumber: 'ZEM. 17',
    title: 'Lecha Dodi',
    hebrewTitle: 'לְכָה דוֹדִי',
    englishSubtitle: 'Come, My Beloved, to Greet the Bride',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['sephardic', 'ashkenazi', 'yemenite'],
    traditionLabel: 'Sephardic Origin · Universal',
    author: 'Rabbi Shlomo Halevi Alkabetz',
    era: 'Mid-16th Century (c. 1540)',
    origin: 'Safed, Land of Israel',
    language: 'Hebrew',
    acrostic: 'Sh-L-M-H H-L-V-Y (שְׁלֹמֹה הַלֵּוִי — Shlomo Halevi)',
    meterNote: 'Nine lyrical stanzas framed by an ecstatic bridal refrain',
    pullQuote: 'Come, my Beloved, to meet the Bride; let us welcome the presence of Shabbat.',
    historyLead:
      'Composed in the Galilee hills of Safed by the Sephardic kabbalist Rabbi Shlomo Alkabetz, Lecha Dodi transformed Friday twilight into a wedding procession welcoming the Sabbath Queen.',
    historyBody: [
      'Born to Spanish exiles in Salonika before settling in Safed, Alkabetz walked out into the open fields on Friday afternoons dressed in white alongside his brother-in-law Rabbi Moshe Cordovero, singing this newly written hymn toward the setting sun.',
      'The initial letters of the first eight stanzas spell his signature, Shlomo Halevi. Within a single generation, the poem spread from Safed across Morocco, Baghdad, Yemen, and Poland, sung both in synagogue at Kabbalat Shabbat and around Sephardic Friday night tables.'
    ],
    tableCustom:
      'Sung across Sephardic, Moroccan, Syrian, and Yemenite homes to distinct regional maqamat at the onset of Shabbat and before Friday evening Kiddush.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'לְכָה דוֹדִי לִקְרַאת כַּלָּה,',
          'פְּנֵי שַׁבָּת נְקַבְּלָה.'
        ],
        transliteration: [
          'Lecha dodi likrat kalah,',
          'penei Shabbat nekabelah.'
        ],
        translation: [
          'Come, my Beloved, to meet the Bride;',
          'let us welcome the presence of Shabbat.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ש',
        hebrew: [
          'שָׁמוֹר וְזָכוֹר בְּדִבּוּר אֶחָד,',
          'הִשְׁמִיעָנוּ אֵל הַמְּיֻחָד,',
          'יְיָ אֶחָד וּשְׁמוֹ אֶחָד,',
          'לְשֵׁם וּלְתִפְאֶרֶת וְלִתְהִלָּה.'
        ],
        transliteration: [
          'Shamor ve-zachor be-dibur echad,',
          'hishmi’anu El ha-meyuchad,',
          'Adonai echad u-shemo echad,',
          'le-shem u-le-tif’eret ve-li-tehilah.'
        ],
        translation: [
          '“Guard” and “Remember” in a single utterance',
          'the One unique God caused us to hear;',
          'the Eternal is One and His Name is One,',
          'for renown, for splendor, and for praise.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ל',
        hebrew: [
          'לִקְרַאת שַׁבָּת לְכוּ וְנֵלְכָה,',
          'כִּי הִיא מְקוֹר הַבְּרָכָה,',
          'מֵרֹאשׁ מִקֶּדֶם נְסוּכָה,',
          'סוֹף מַעֲשֶׂה בְּמַחֲשָׁבָה תְּחִלָּה.'
        ],
        transliteration: [
          'Likrat Shabbat lechu ve-nelchah,',
          'ki hi mekor ha-berachah,',
          'me-rosh mi-kedem nesuchah,',
          'sof ma’aseh be-machashavah techilah.'
        ],
        translation: [
          'Come, let us go forth to greet the Sabbath,',
          'for she is the wellspring of blessing;',
          'anointed from the very beginning of time—',
          'last in creation, first in Divine thought.'
        ]
      },
      {
        number: 4,
        label: 'Welcoming the Bride',
        hebrew: [
          'בּוֹאִי בְשָׁלוֹם עֲטֶרֶת בַּעְלָהּ,',
          'גַּם בְּשִׂמְחָה וּבְצָהֳלָה,',
          'תּוֹךְ אֱמוּנֵי עַם סְגֻלָּה,',
          'בּוֹאִי כַלָּה, בּוֹאִי כַלָּה.'
        ],
        transliteration: [
          'Bo’i ve-shalom ateret ba’alah,',
          'gam be-simchah u-ve-tzoholah,',
          'toch emunei am segulah,',
          'bo’i chalah, bo’i chalah!'
        ],
        translation: [
          'Enter in peace, O crown of your Beloved,',
          'with gladness and with joyful song,',
          'amidst the faithful of a treasured people—',
          'come, O Bride; come, O Bride!'
        ]
      }
    ],
    melodies: [
      {
        id: 'lecha-dodi-yerushalmi',
        title: 'Sephardi-Yerushalmi Classic',
        tradition: 'Jerusalem Sephardic Standard',
        composerNote: 'The luminous, flowing Jerusalem Sephardic melody sung in synagogues and homes worldwide.',
        tempoBpm: 106,
        timeSignature: '4/4',
        keySignature: 'D Minor (Hijaz Inflection)',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'Bb4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 3, bass: 'D2' }
        ]
      },
      {
        id: 'lecha-dodi-moroccan',
        title: 'Andalusian Moroccan Setting',
        tradition: 'North African / Andalusian Nuba',
        composerNote: 'Buoyant North African phrasing highlighting the celebratory refrain.',
        tempoBpm: 112,
        timeSignature: '6/8',
        keySignature: 'G Minor',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'D5', beats: 1.5, bass: 'D2' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'Bb4', beats: 1, bass: 'Eb2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'D2' },
          { pitch: 'F#4', beats: 0.5 },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'bar-yochai',
    catalogNumber: 'ZEM. 18',
    title: 'Bar Yochai',
    hebrewTitle: 'בַּר יוֹחַאי',
    englishSubtitle: 'Son of Yochai — Hymn of the Ten Sefirot',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['sephardic'],
    traditionLabel: 'Sephardic & Moroccan',
    author: 'Rabbi Shimon ibn Lavi',
    era: 'Mid-16th Century (c. 1549)',
    origin: 'Fez, Morocco & Tripoli, Libya',
    language: 'Hebrew',
    acrostic: 'Sh-M-O-N (שִׁמְעוֹן — Shimon) & Ten Kabbalistic Sefirot',
    meterNote: 'Ten stanzas ascending through the ten mystical emanations (Sefirot), with joyous refrain',
    pullQuote: 'Son of Yochai, fortunate are you—anointed with the oil of gladness above your companions.',
    historyLead:
      'Composed by the Spanish-born kabbalist Rabbi Shimon ibn Lavi—who revived Jewish scholarship in Tripoli after the expulsion from Spain—Bar Yochai is the crowning anthem of Sephardic and Moroccan Friday evening tables.',
    historyBody: [
      'Honoring Rabbi Shimon bar Yochai, the second-century sage revered as the author of the Zohar, each of the poem’s ten stanzas subtly encodes one of the ten Kabbalistic Sefirot, rising from Malkhut (sovereignty) to Keter (crown).',
      'In Moroccan, Tunisian, Libyan, and Jerusalem Sephardic households, Bar Yochai is sung with exuberant clapping right after Kiddush on Friday night as well as on Lag BaOmer—binding the joy of the Shabbat table to the mystical radiance of Torah.'
    ],
    tableCustom:
      'A quintessential Moroccan and Sephardic Friday night table song, often chanted antiphonally with a lead singer and whole-table chorus.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'בַּר יוֹחַאי נִמְשַׁחְתָּ אַשְׁרֶיךָ,',
          'שֶׁמֶן שָׂשׂוֹן מֵחֲבֵרֶיךָ.'
        ],
        transliteration: [
          'Bar Yochai, nimshachta ashreicha,',
          'shemen sason me-chavereicha.'
        ],
        translation: [
          'Son of Yochai, you were anointed—fortunate are you—',
          'with the oil of gladness above your companions.'
        ]
      },
      {
        number: 2,
        label: 'Malkhut & Yesod',
        acrosticLetter: 'ש',
        hebrew: [
          'בַּר יוֹחַאי שֶׁמֶן מִשְׁחַת קֹדֶשׁ,',
          'נִמְשַׁחְתָּ מִמִּדַּת הַקֹּדֶשׁ,',
          'נָשָׂאתָ צִיץ נֵזֶר הַקֹּדֶשׁ,',
          'חָבוּשׁ עַל רֹאשְׁךָ פְּאֵרֶךָ.'
        ],
        transliteration: [
          'Bar Yochai, shemen mishchat kodesh,',
          'nimshachta mi-midat ha-kodesh,',
          'nasata tzitz nezer ha-kodesh,',
          'chavush al roshcha pe’erecha.'
        ],
        translation: [
          'Son of Yochai, with sacred anointing oil',
          'you were consecrated from the realm of holiness;',
          'you bore the radiant frontlet, crown of sanctity,',
          'bound upon your brow in splendor.'
        ]
      },
      {
        number: 3,
        label: 'Hod & Netzach',
        acrosticLetter: 'מ',
        hebrew: [
          'בַּר יוֹחַאי מוֹשַׁב טוֹב יָשַׁבְתָּ,',
          'יוֹם נַסְתָּ יוֹם אֲשֶׁר בָּרַחְתָּ,',
          'בִּמְעָרַת צוּרִים שֶׁעָמַדְתָּ,',
          'שָׁם קָנִיתָ הוֹדְךָ וַהֲדָרֶךָ.'
        ],
        transliteration: [
          'Bar Yochai, moshav tov yashavta,',
          'yom nasta yom asher barachta,',
          'bi-me’arat tzurim she-amadta,',
          'sham kanita hodcha va-hadarecha.'
        ],
        translation: [
          'Son of Yochai, in a worthy refuge you dwelt',
          'on the day you fled into exile;',
          'within the rocky cavern where you stood,',
          'there you acquired your majesty and splendor.'
        ]
      },
      {
        number: 4,
        label: 'Chochmah & Keter',
        acrosticLetter: 'ע',
        hebrew: [
          'בַּר יוֹחַאי אוֹר מֻפְלָא רוּם מַעְלָה,',
          'יָרֵאתָ מִלְּהַבִּיט כִּי רַב לָהּ,',
          'תַּעֲלוּמָה וְאַיִן קוֹרֵא לָהּ,',
          'נַמְתָּ עַיִן לֹא תְשׁוּרֶךָּ.'
        ],
        transliteration: [
          'Bar Yochai, or mufla rum ma’alah,',
          'yareta mi-lehabit ki rav lah,',
          'ta’alumah ve-ayin korei lah,',
          'namta ayin lo teshurecha.'
        ],
        translation: [
          'Son of Yochai, hidden light of the highest realm,',
          'you stood in awe before its boundless radiance;',
          'of the concealed mystery called Nothingness',
          'you declared: no mortal eye can encompass You.'
        ]
      }
    ],
    melodies: [
      {
        id: 'bar-yochai-moroccan',
        title: 'Moroccan Festive Setting',
        tradition: 'Moroccan & Jerusalem Sephardic',
        composerNote: 'Driving, joyful 6/8 North African melody sung at Friday night tables and Lag BaOmer.',
        tempoBpm: 118,
        timeSignature: '6/8',
        keySignature: 'E Hijaz',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1.5, bass: 'E2' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 2, bass: 'E2' }
        ]
      }
    ]
  },
  {
    id: 'yom-zeh-leyisrael',
    catalogNumber: 'ZEM. 19',
    title: 'Yom Zeh LeYisrael',
    hebrewTitle: 'יוֹם זֶה לְיִשְׂרָאֵל',
    englishSubtitle: 'This Day Is Light and Joy for Israel',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['sephardic', 'ashkenazi'],
    traditionLabel: 'Sephardic / Safed & Universal',
    author: 'Attributed to Rabbi Isaac Luria (The Arizal)',
    era: '16th Century',
    origin: 'Safed, Land of Israel',
    language: 'Hebrew',
    acrostic: 'Y-Tz-Ch-K (יִצְחָק — Isaac)',
    meterNote: 'Five luminous quatrains celebrating Sinai, delight, and consolation',
    pullQuote: 'This day is light and gladness for Israel—a Sabbath of deep repose.',
    historyLead:
      'Bearing the acrostic Yitzchak (Isaac) and long attributed to the circle of the Arizal in sixteenth-century Safed, Yom Zeh LeYisrael captures the radiant serenity of Shabbat in crystal-clear Hebrew.',
    historyBody: [
      'Sung across Sephardic, Iraqi, Syrian, and Ashkenazi communities alike, each stanza pairs biblical memory with table joy: the commandments given at Sinai, the promise of renewal for weary hearts, and the sanctification of wine and bread.',
      'In Sephardic musical traditions of Aleppo, Baghdad, and Jerusalem, it is frequently paired with warm lyrical melodies in Maqam Bayati or Maqam Rast that invite the entire household into chorus.'
    ],
    tableCustom:
      'Sung both on Friday evening and Shabbat midday across Sephardic and Mizrahi tables, with the opening couplet repeated as a joyful refrain.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'יוֹם זֶה לְיִשְׂרָאֵל אוֹרָה וְשִׂמְחָה,',
          'שַׁבָּת מְנוּחָה.'
        ],
        transliteration: [
          'Yom zeh le-Yisrael orah ve-simchah,',
          'Shabbat menuchah.'
        ],
        translation: [
          'This day is light and gladness for Israel—',
          'a Sabbath of repose.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'צ',
        hebrew: [
          'צִוִּיתָ פִּקּוּדִים בְּמַעֲמַד סִינָי,',
          'שַׁבָּת וּמוֹעֲדִים לִשְׁמוֹר בְּכָל שָׁנָי,',
          'לַעֲרוֹךְ לְפָנַי מַשְׂאֵת וַאֲרוּחָה,',
          'שַׁבָּת מְנוּחָה.'
        ],
        transliteration: [
          'Tzivita pikudim be-ma’amad Sinai,',
          'Shabbat u-mo’adim lishmor be-chol shanai,',
          'la’aroch lefanai mas’et va-aruchah,',
          'Shabbat menuchah.'
        ],
        translation: [
          'You commanded precepts at Mount Sinai,',
          'to guard Sabbaths and festivals throughout all my years,',
          'and to spread before me a festive banquet table—',
          'a Sabbath of repose.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ח',
        hebrew: [
          'חֶמְדַּת הַלְּבָבוֹת לְאֻמָּה שְׁבוּרָה,',
          'לִנְפָשׁוֹת נִכְאָבוֹת נְשָׁמָה יְתֵרָה,',
          'לְנֶפֶשׁ מְצֵרָה יָסִיר אֲנָחָה,',
          'שַׁבָּת מְנוּחָה.'
        ],
        transliteration: [
          'Chemdat ha-levavot le-umah shevurah,',
          'li-nefashot nich’avot neshamah yeterah,',
          'le-nefesh metzerah yasir anachah,',
          'Shabbat menuchah.'
        ],
        translation: [
          'Desire of hearts for a bruised people,',
          'an extra Sabbath soul for aching spirits;',
          'from the troubled heart it lifts away sighing—',
          'a Sabbath of repose.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'ק',
        hebrew: [
          'קִדַּשְׁתָּ בֵּרַכְתָּ אוֹתוֹ מִכָּל יָמִים,',
          'בְּשֵׁשֶׁת כִּלִּיתָ מְלֶאכֶת עוֹלָמִים,',
          'בּוֹ מָצְאוּ עֲגוּמִים הַשְׁקֵט וּבִטְחָה,',
          'שַׁבָּת מְנוּחָה.'
        ],
        transliteration: [
          'Kidashta berachta oto mi-kol yamim,',
          'be-sheshet kilita melechet olamim,',
          'bo matz’u agumim hashket u-vitchah,',
          'Shabbat menuchah.'
        ],
        translation: [
          'You sanctified and blessed it above all days,',
          'completing in six days the making of the worlds;',
          'within it the downcast find quiet and trust—',
          'a Sabbath of repose.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yom-zeh-leyisrael-sephardic',
        title: 'Jerusalem Sephardic Melody',
        tradition: 'Sephardic / Levantine Table Tune',
        composerNote: 'Warm, lilting cadence well suited for joyful chorus singing on “Shabbat menuchah.”',
        tempoBpm: 108,
        timeSignature: '4/4',
        keySignature: 'G Major',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'D5', beats: 1.5, bass: 'D2' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 2, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 3, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'yom-hashabbat-ein-kamohu',
    catalogNumber: 'ZEM. 20',
    title: 'Yom HaShabbat Ein Kamohu',
    hebrewTitle: 'יוֹם הַשַּׁבָּת אֵין כָּמוֹהוּ',
    englishSubtitle: 'There Is No Day Like the Sabbath',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['sephardic'],
    traditionLabel: 'Babylonian / Iraqi Sephardic',
    author: 'Rabbi Yosef Chaim (The Ben Ish Chai)',
    era: 'Late 19th Century (1835–1909)',
    origin: 'Baghdad, Iraq',
    language: 'Hebrew',
    acrostic: 'Y-V-S-F Ch-Y-Y-M (יוֹסֵף חַיִּים — Yosef Chaim)',
    meterNote: 'Classic Babylonian pizmon with rhythmic chorus sung across Iraqi and Mizrahi homes',
    pullQuote: 'There is no day like the Sabbath—blessed be God who commanded it.',
    historyLead:
      'Authored by Baghdad’s towering halakhic sage and storyteller Rabbi Yosef Chaim (known universally as the Ben Ish Chai), this exuberant pizmon is a beloved centerpiece of Iraqi and Mizrahi Shabbat meals.',
    historyBody: [
      'Baghdad’s Jewish community maintained an extraordinary tradition of Shabbat table poetry (shevachot), blending classical Hebrew verse with Iraqi classical maqam melodies. The Ben Ish Chai composed dozens of such hymns so families could internalize Torah teachings through song.',
      'Spellings across its stanzas form his full name, Yosef Chaim. Each verse celebrates the warmth of Shabbat—from welcoming guests and preparing special dishes (such as traditional tbit) to studying Torah in peace.'
    ],
    tableCustom:
      'Sung around the Shabbat day table in Babylonian, Iraqi, Indian-Baghdadi, and Jerusalem Mizrahi households.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'יוֹם הַשַּׁבָּת אֵין כָּמוֹהוּ,',
          'בָּרוּךְ אֵל אֲשֶׁר צִוָּהוּ.'
        ],
        transliteration: [
          'Yom ha-Shabbat ein kamohu,',
          'baruch El asher tzivahu.'
        ],
        translation: [
          'There is no day like the Sabbath—',
          'blessed is God who commanded it.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'י',
        hebrew: [
          'יוֹם קָדוֹשׁ הוּא מִבּוֹאוֹ וְעַד צֵאתוֹ,',
          'בוֹ שָׁבַת אֵל מִכָּל מְלַאכְתּוֹ,',
          'לְעַם יִשְׂרָאֵל נָתַן אוֹתוֹ,',
          'לְעָנְגוֹ וּלְכַבְּדֵהוּ.'
        ],
        transliteration: [
          'Yom kadosh hu mi-bo’o ve-ad tzeito,',
          'bo shavat El mi-kol melachto,',
          'le-am Yisrael natan oto,',
          'le-onego u-le-chabedehu.'
        ],
        translation: [
          'A sacred day from its arrival until its departure;',
          'on it God rested from all His creation,',
          'and bestowed it upon the people of Israel',
          'to delight in it and to honor it.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ו',
        hebrew: [
          'וְאַשְׁרֵי אִישׁ שׁוֹמֵר שַׁבָּתוֹ,',
          'וּמְכַבְּדוֹ בְּתוֹךְ בֵּיתוֹ,',
          'בְּיַיִן וּבָשָׂר וְדָגִים בִּסְעוּדָתוֹ,',
          'וְלֹא יֶחְסַר כָּל טוֹב בְּבֵיתֵהוּ.'
        ],
        transliteration: [
          'Ve-ashrei ish shomer Shabbato,',
          'u-mechabedo be-toch beito,',
          'be-yayin u-vasar ve-dagim bi-seudato,',
          've-lo yechsar kol tov be-veitehu.'
        ],
        translation: [
          'Fortunate is the one who guards their Sabbath',
          'and honors it within their home,',
          'with wine, savory dishes, and fish at the meal—',
          'no good thing shall ever be lacking in their house.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'ס',
        hebrew: [
          'סְעוּדוֹת שָׁלֹשׁ בּוֹ יַשְׁלִימוּ,',
          'וּבְדִבְרֵי תוֹרָה בּוֹ יַנְעִימוּ,',
          'וְזִמְרוֹת לָאֵל בּוֹ יָרִימוּ,',
          'בְּקוֹל רִנָּה יְהַלְלוּהוּ.'
        ],
        transliteration: [
          'Seudot shalosh bo yashlimu,',
          'u-ve-divrei Torah bo yan’imu,',
          've-zimrot la-El bo yarimu,',
          'be-kol rinah yehaleluhu.'
        ],
        translation: [
          'Three festive meals they complete upon it,',
          'sweetening the table with words of Torah,',
          'lifting hymns of praise to God',
          'and exalting Him with voices of joy.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yom-hashabbat-baghdadi',
        title: 'Baghdadi Maqam Rast',
        tradition: 'Iraqi / Babylonian Shevachot',
        composerNote: 'Bright, buoyant Iraqi table rhythm built for celebratory daytime singing.',
        tempoBpm: 116,
        timeSignature: '4/4',
        keySignature: 'C Major (Rast)',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'C4', beats: 1, bass: 'C2' },
          { pitch: 'D4', beats: 0.5 },
          { pitch: 'E4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 2, bass: 'C2' }
        ]
      }
    ]
  },
  {
    id: 'el-eliyahu',
    catalogNumber: 'ZEM. 21',
    title: 'El Eliyahu',
    hebrewTitle: 'אֵל אֵלִיָּהוּ',
    englishSubtitle: 'God of Elijah — Sephardic Havdalah Anthem',
    meal: 'motzaei-shabbat',
    mealLabel: 'Motza’ei Shabbat',
    traditions: ['sephardic'],
    traditionLabel: 'Sephardic & North African',
    author: 'Rabbi Avraham (Medieval Sephardic Liturgist)',
    era: '13th–15th Century',
    origin: 'Spain & North Africa',
    language: 'Hebrew',
    acrostic: 'A-V-R-H-M (אַבְרָהָם — Avraham)',
    meterNote: 'Rhythmic call-and-response Havdalah hymn invoking Elijah the Prophet',
    pullQuote: 'Send us the herald of good tidings, Elijah—blessed be the week now beginning.',
    historyLead:
      'Just as Ashkenazi households close Saturday night with Eliyahu HaNavi, Sephardic, Moroccan, and Babylonian communities burst into El Eliyahu immediately after Havdalah.',
    historyBody: [
      'Known in some editions by its opening refrain "Be-siman tov" or "El Eliyahu," the hymn weaves together hopes for peace, sustenance, family joy, and the swift arrival of the Prophet Elijah as the braided candle fades.',
      'Its crisp, rhythmic refrains allow every generation at the table—from grandparents to young children—to join on the repeated invocation of Elijah, ushering in a sweet week ("Shavua tov u-mevorach").'
    ],
    tableCustom:
      'Sung immediately following Havdalah in Moroccan, Syrian, Turkish, and Jerusalem Sephardic homes, accompanied by fragrant myrtle or cloves.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'אֵל אֵלִיָּהוּ, אֵל אֵלִיָּהוּ,',
          'אֵל אֵלִיָּהוּ הַנָּבִיא.'
        ],
        transliteration: [
          'El Eliyahu, El Eliyahu,',
          'El Eliyahu ha-navi.'
        ],
        translation: [
          'O God, send Elijah; O God, send Elijah,',
          'send Elijah the Prophet!'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'א',
        hebrew: [
          'אִישׁ אֲשֶׁר קִנֵּא לְשֵׁם הָאֵל,',
          'אִישׁ בֻּשַּׂר שָׁלוֹם עַל יַד יְקוּתִיאֵל,',
          'אִישׁ גָּשׁ וַיְכַפֵּר עַל בְּנֵי יִשְׂרָאֵל,',
          'אֵל אֵלִיָּהוּ הַנָּבִיא.'
        ],
        transliteration: [
          'Ish asher kinei le-shem ha-El,',
          'ish busar shalom al yad Yekuti’el,',
          'ish gash va-yechaper al benei Yisrael,',
          'El Eliyahu ha-navi.'
        ],
        translation: [
          'A prophet zealous for the Name of God,',
          'heralded with peace through Moses,',
          'who stepped forward in devotion for Israel—',
          'send Elijah the Prophet!'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ב',
        hebrew: [
          'בְּסִימָן טוֹב יָבוֹא לָנוּ גּוֹאֵל,',
          'וִיבַשֵּׂר טוֹב לְעַם יִשְׂרָאֵל,',
          'יִשְׂמַח לֵב הַמִּתְאַבֵּל,',
          'בְּבוֹא אֵלִיָּהוּ הַנָּבִיא.'
        ],
        transliteration: [
          'Be-siman tov yavo lanu go’el,',
          'vi-vaser tov le-am Yisrael,',
          'yismach lev ha-mit’abel,',
          'be-vo Eliyahu ha-navi.'
        ],
        translation: [
          'With a blessed omen may our redeemer arrive',
          'and bring glad tidings to the people of Israel;',
          'every grieving heart shall rejoice',
          'at the coming of Elijah the Prophet!'
        ]
      }
    ],
    melodies: [
      {
        id: 'el-eliyahu-sephardic',
        title: 'Sephardic Havdalah Chorus',
        tradition: 'Moroccan & Jerusalem Sephardic',
        composerNote: 'Lively, jubilant Saturday night tune turning Havdalah into a festive celebration.',
        tempoBpm: 120,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'D4', beats: 0.5, bass: 'D2' },
          { pitch: 'E4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },

  // =========================================================================
  // YEMENITE (TEMANI) DIWAN ZEMIROT
  // =========================================================================
  {
    id: 'abarech-et-shem-hael',
    catalogNumber: 'ZEM. 22',
    title: 'Abarech Et Shem HaEl',
    hebrewTitle: 'אֲבָרֵךְ אֶת שֵׁם הָאֵל',
    englishSubtitle: 'I Will Bless the Name of God',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['yemenite'],
    traditionLabel: 'Yemenite (Temani)',
    author: 'Yemenite Diwan Tradition (Avraham)',
    era: '16th–17th Century',
    origin: 'Sana’a, Yemen',
    language: 'Hebrew',
    acrostic: 'A-V-R-H-M (אַבְרָהָם — Avraham)',
    meterNote: 'Classic Yemenite Shabbat nashid (opening praise) sung in measured rhythm',
    pullQuote: 'I will bless the Name of God who gave us the Sabbath—a treasured gift from His storehouse.',
    historyLead:
      'Preserved in the Yemenite Diwan—the handwritten oblong poetry books carried by Yemenite singers for centuries—Abarech Et Shem HaEl opens the Friday night gathering with clear, ringing gratitude.',
    historyBody: [
      'In Yemenite Shabbat table practice, song is structured in a distinct musical suite: an unmeasured contemplative prelude (nashid), followed by a rhythmic dance-like chorus (shira), and a joyous rhythmic climax (hallel).',
      'Sung without instruments on Shabbat—accompanied instead by crisp clapping or rhythmic tapping on the wooden table—the poem praises the Creator for granting Israel the seventh day as a crown of serenity and wisdom.'
    ],
    tableCustom:
      'Chanted at the Yemenite Friday evening table in call-and-response between a lead singer (meshorer) and the assembled household.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'א',
        hebrew: [
          'אֲבָרֵךְ אֶת שֵׁם הָאֵל אֲשֶׁר נָתַן לָנוּ,',
          'יוֹם שַׁבָּת קָדְשׁוֹ חֶמְדַּת לִבֵּנוּ,',
          'בּוֹ נָנוּחַ וְנִשְׂמַח כָּל עֲדָתֵנוּ,',
          'וּנְזַמֵּר לְצוּר יִשְׁעֵנוּ.'
        ],
        transliteration: [
          'Abarech et shem ha-El asher natan lanu,',
          'yom Shabbat kodsho chemdat libenu,',
          'bo nanu’ach ve-nismach kol adateinu,',
          'u-nezamer le-Tzur yish’einu.'
        ],
        translation: [
          'I will bless the Name of God who bestowed upon us',
          'His holy Sabbath day, delight of our hearts;',
          'on it we rest and rejoice, our entire community,',
          'singing hymns to the Rock of our deliverance.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ב',
        hebrew: [
          'בֵּרַךְ יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אוֹתוֹ,',
          'כִּי בוֹ שָׁבַת אֵל מִכָּל מְלַאכְתּוֹ,',
          'אַשְׁרֵי אִישׁ שׁוֹמֵר שַׁבָּת כְּדָתוֹ,',
          'יִזְכֶּה לִרְאוֹת בִּנְעִים בֵּיתוֹ.'
        ],
        transliteration: [
          'Berach yom ha-shevi’i va-yekadesh oto,',
          'ki vo shavat El mi-kol melachto,',
          'ashrei ish shomer Shabbat ke-dato,',
          'yizkeh li-r’ot bi-ne’im beito.'
        ],
        translation: [
          'He blessed the seventh day and hallowed it,',
          'for on it God rested from all His work;',
          'fortunate is the one who keeps Shabbat faithfully—',
          'they shall merit to behold the beauty of His sanctuary.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ר',
        hebrew: [
          'רוֹמְמוּ לְצוּר עוֹלָמִים בְּשִׁיר וְזִמְרָה,',
          'הוּא הַנּוֹתֵן לְעַמּוֹ נְשָׁמָה יְתֵרָה,',
          'הָאֵר עֵינֵינוּ בְּאוֹר הַתּוֹרָה,',
          'וְשַׂמְּחֵנוּ בְּשַׁבָּת קָדְשֶׁךָ.'
        ],
        transliteration: [
          'Romemu le-Tzur olamim be-shir ve-zimrah,',
          'Hu ha-noten le-amo neshamah yeterah,',
          'ha’er eineinu be-or ha-Torah,',
          've-samechenu be-Shabbat kodshecha.'
        ],
        translation: [
          'Exalt the Rock of eternity with song and melody,',
          'He who bestows upon His people an extra Sabbath soul;',
          'illuminate our eyes with the light of Torah,',
          'and gladden us on Your sacred Sabbath.'
        ]
      }
    ],
    melodies: [
      {
        id: 'abarech-yemenite',
        title: 'Sana’ani Table Nashid',
        tradition: 'Yemenite (Sana’a Tradition)',
        composerNote: 'Earthy, syncopated pentatonic-modal Yemenite line designed for resonant group response.',
        tempoBpm: 108,
        timeSignature: '4/4',
        keySignature: 'D Dorian',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'ahavat-hadassah',
    catalogNumber: 'ZEM. 23',
    title: 'Ahavat Hadassah',
    hebrewTitle: 'אַהֲבַת הֲדַסָּה',
    englishSubtitle: 'Love of the Myrtle',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['yemenite'],
    traditionLabel: 'Yemenite (Temani)',
    author: 'Rabbi Shalom Shabazi',
    era: '17th Century (1619–c. 1720)',
    origin: 'Ta’izz, Yemen',
    language: 'Hebrew',
    acrostic: 'A-N-Y Sh-B-Z-Y (אֲנִי שַׁבָּזִי — I am Shabazi)',
    meterNote: 'Classic Yemenite shira poem weaving mystic love allegory with vivid botanical imagery',
    pullQuote: 'Love of the myrtle binds my heart—I wander amidst the valley of exile longing for Zion.',
    historyLead:
      'Penned by Mori Shalom Shabazi, the national poet-sage of Yemenite Jewry, Ahavat Hadassah is perhaps the single most cherished shira of the Yemenite Shabbat table.',
    historyBody: [
      'Born in Najd al-Walid near Ta’izz in 1619, Rabbi Shalom Shabazi composed over five hundred liturgical poems in Hebrew, Aramaic, and Judeo-Arabic that became the spiritual lifeblood of Yemenite Jewry. In Ahavat Hadassah, the "myrtle" (Hadassah—also the Hebrew name of Queen Esther) symbolizes both the Torah and the Land of Israel.',
      'Sung at Shabbat lunches and weddings across Yemen and modern Israel, the poem’s undulating triple-pulse rhythm and haunting imagery of pomegranate, myrtle, and yearning have captivated listeners far beyond the Yemenite community.'
    ],
    tableCustom:
      'Sung joyously during Shabbat lunch and festive Yemenite gatherings (Chinna and Sheva Brachot), with voices soaring on the refrain.',
    stanzas: [
      {
        number: 1,
        label: 'Opening & Refrain',
        acrosticLetter: 'א',
        isRefrain: true,
        hebrew: [
          'אַהֲבַת הֲדַסָּה עַל לְבָבִי נִקְשְׁרָה,',
          'וַאֲנִי בְּתוֹךְ גּוֹלָה פְּעָמַי צוֹלְעִים.'
        ],
        transliteration: [
          'Ahavat hadassah al levavi niksherah,',
          'va-ani be-toch golah pe’amai tzole’im.'
        ],
        translation: [
          'Love of the myrtle is bound upon my heart,',
          'while in the midst of exile my footsteps falter.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'נ',
        hebrew: [
          'לוּ יֵשׁ רְשׁוּת לִי אֶעֱלֶה אֶתְחַבְּרָה,',
          'תּוֹךְ שַׁעֲרֵי צִיּוֹן אֲשֶׁר הֵם נֶאֱמָנִים,',
          'אֶלְבַּשׁ בְּגָדַי אֶחְגְּרָה נָּא אֲזוֹרָה,',
          'עִם בַּת נְדִיבִים אֶתְהַלֵּךְ בְּעֶדְנָי.'
        ],
        transliteration: [
          'Lu yesh reshut li e’eleh etchaberah,',
          'toch sha’arei Tziyon asher hem ne’emanim;',
          'elbash begadai echgerah na azorah,',
          'im bat nedivim ethalech be-ednai.'
        ],
        translation: [
          'Were I granted leave, I would ascend and be joined',
          'within the gates of Zion, steadfast and true;',
          'I would don my finest robes and gird myself,',
          'walking in delight beside the noble daughter.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'י',
        hebrew: [
          'יִשְׂמַח לְבָבִי יַעֲלֹז גַּם יָגִיל,',
          'בִּרְאוֹת פְּנֵי רֵעִים וְעֵת דּוֹדִים בָּאִים,',
          'אֶשְׁתֶּה עֲסִיס יַיִן וְרִמּוֹן הַגָּדִיל,',
          'עַל שֻׁלְחֲנוֹת שַׁבָּת בְּשִׁיר וּבִנְעִימִים.'
        ],
        transliteration: [
          'Yismach levavi ya’aloz gam yagil,',
          'bi-r’ot penei re’im ve-et dodim ba’im;',
          'eshteh asis yayin ve-rimon ha-gadil,',
          'al shulchanot Shabbat be-shir u-vi-ne’imim.'
        ],
        translation: [
          'My heart shall be glad, exulting and rejoicing,',
          'beholding the faces of dear companions when the beloved hour arrives;',
          'I shall drink sweet wine and nectar of the pomegranate',
          'at the tables of Shabbat in song and pleasantness.'
        ]
      }
    ],
    melodies: [
      {
        id: 'ahavat-hadassah-temani',
        title: 'Traditional Yemenite Shira',
        tradition: 'Central Yemen (Ta’izz / Sana’a)',
        composerNote: 'Hypnotic Yemenite rhythmic groove with unmistakable stepwise ornaments.',
        tempoBpm: 122,
        timeSignature: '4/4',
        keySignature: 'E Phrygian Dominant',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'E4', beats: 0.5, bass: 'E2' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 0.5, bass: 'E2' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'B4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 2, bass: 'E2' }
        ]
      }
    ]
  },
  {
    id: 'sapri-tama',
    catalogNumber: 'ZEM. 24',
    title: 'Sapri Tama',
    hebrewTitle: 'סַפְּרִי תַמָּה',
    englishSubtitle: 'Tell, O Pure and Radiant Soul',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['yemenite'],
    traditionLabel: 'Yemenite (Temani)',
    author: 'Rabbi Saadia ben Amram',
    era: '17th Century',
    origin: 'Yemen',
    language: 'Hebrew',
    acrostic: 'S-A-D-Y-H (סְעַדְיָה — Saadia)',
    meterNote: 'Joyful rhymed dialogue with the soul, one of the most iconic Yemenite folk-liturgical melodies',
    pullQuote: 'Tell, O pure one, beloved and radiant—sing of the wonders of the Eternal.',
    historyLead:
      'Composed by the seventeenth-century Yemenite poet Rabbi Saadia ben Amram, Sapri Tama addresses the pure human soul—or the community of Israel—inviting her to recount Divine grace in joyful cadence.',
    historyBody: [
      'Like many classics of the Yemenite Diwan, Sapri Tama bridges sacred liturgy and living folk celebration. Its crisp acrostic spells Saadia across the opening stanzas, while its imagery draws deeply on the Song of Songs.',
      'Carried to Israel during Operation Magic Carpet in 1949–1950, Sapri Tama quickly became a signature melody of Yemenite Shabbat hospitality and Israeli musical heritage alike.'
    ],
    tableCustom:
      'Sung enthusiastically at Shabbat lunch and festive family gatherings, often paired with hand-clapping on the off-beats.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'ס',
        hebrew: [
          'סַפְּרִי תַמָּה תְּמִימָה,',
          'יַעֲלַת חֵן בַּת נְדִיבִים,',
          'אֵיךְ נְעִימָה בָּאֲדָמָה,',
          'יָשְׁבָה בֵּין הַכְּרוּבִים.'
        ],
        transliteration: [
          'Sapri tamah temimah,',
          'ya’alat chen bat nedivim,',
          'eich ne’imah ba-adamah,',
          'yashvah bein ha-keruvim.'
        ],
        translation: [
          'Tell, O pure and wholehearted one,',
          'graceful gazelle, daughter of nobles:',
          'how did such loveliness upon the earth',
          'come to dwell amidst the cherubim?'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ע',
        hebrew: [
          'עוֹלְמֵי עַד יְיָ אֶחָד,',
          'לְךָ הַמַּמְלָכָה וְהַכָּבוֹד,',
          'אַתָּה גִּבּוֹר אֵל מְיֻחָד,',
          'מָלֵא עוֹלָם אוֹר וְהוֹד.'
        ],
        transliteration: [
          'Olmei ad Adonai echad,',
          'lecha ha-mamlachah ve-ha-kavod,',
          'Atah gibor El meyuchad,',
          'malei olam or ve-hod.'
        ],
        translation: [
          'Forever and ever the Eternal is One;',
          'Yours are sovereignty and glory.',
          'You are mighty, the unique God,',
          'filling the universe with light and majesty.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ד',
        hebrew: [
          'דּוֹדִי יָרַד אֶל גַּנּוֹ,',
          'לִרְעוֹת בַּגַּנִּים וְלִלְקֹט שׁוֹשַׁנִּים,',
          'נָתַן שַׁבָּת מִמְּעוֹנוֹ,',
          'שִׂמְחָה לְאָבוֹת וּלְבָנִים.'
        ],
        transliteration: [
          'Dodi yarad el gano,',
          'li-r’ot ba-ganim ve-lilkot shoshanim;',
          'natan Shabbat mi-me’ono,',
          'simchah le-avot u-le-vanim.'
        ],
        translation: [
          'My Beloved descended to His garden',
          'to tend the groves and gather lilies;',
          'He sent forth the Sabbath from His dwelling—',
          'joy for parents and children alike.'
        ]
      }
    ],
    melodies: [
      {
        id: 'sapri-tama-classic',
        title: 'Yemenite Folk-Diwan Dance',
        tradition: 'Yemenite Shabbat Shira',
        composerNote: 'Buoyant, crisp Yemenite melody celebrated across generations.',
        tempoBpm: 126,
        timeSignature: '4/4',
        keySignature: 'A Minor',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'C5', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 0.5, bass: 'E2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'D5', beats: 1, bass: 'D2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' }
        ]
      }
    ]
  },
  {
    id: 'im-ninalu',
    catalogNumber: 'ZEM. 25',
    title: 'Im Nin’alu',
    hebrewTitle: 'אִם נִנְעֲלוּ',
    englishSubtitle: 'Even If the Gates of the Generous Are Locked',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['yemenite'],
    traditionLabel: 'Yemenite (Temani)',
    author: 'Rabbi Shalom Shabazi',
    era: '17th Century',
    origin: 'Yemen',
    language: 'Hebrew',
    acrostic: 'Sh-B-Z-Y (Poetic signature in the Yemenite Diwan)',
    meterNote: 'Soulful Yemenite nashid contrasting closed earthly doors with the ever-open gates of heaven',
    pullQuote: 'Even if the gates of the wealthy are locked, the gates of heaven are never locked.',
    historyLead:
      'One of the most recognizable Hebrew poems in world music history, Im Nin’alu was written in seventeenth-century Yemen by Rabbi Shalom Shabazi as a luminous meditation on Divine generosity.',
    historyBody: [
      'Born out of the spiritual resilience of Yemenite Jewry, Shabazi’s opening declaration—"Im nin’alu daltei nedivim, daltei marom lo nin’alu" (Even if the doors of earthly patrons are shut, the gates of heaven remain forever open)—became a cherished anthem of Shabbat afternoon contemplation.',
      'Sung traditionally at Seudah Shlishit and communal study gatherings in Yemen, it later echoed around the globe through Ofra Haza’s celebrated 1984 recording—bringing the cadence of the Yemenite Diwan to millions.'
    ],
    tableCustom:
      'Chanted soulfully during Seudah Shlishit and Shabbat twilight gatherings, beginning slowly as a nashid before lifting into rhythmic chorus.',
    stanzas: [
      {
        number: 1,
        label: 'Opening & Refrain',
        isRefrain: true,
        hebrew: [
          'אִם נִנְעֲלוּ דַּלְתֵי נְדִיבִים,',
          'דַּלְתֵי מָרוֹם לֹא נִנְעֲלוּ.',
          'אֵל חַי מְרוֹמָם עַל כְּרוּבִים,',
          'כֻּלָּם בְּרוּחוֹ יַעֲלוּ.'
        ],
        transliteration: [
          'Im nin’alu daltei nedivim,',
          'daltei marom lo nin’alu.',
          'El chai meromam al keruvim,',
          'kulam be-rucho ya’alu.'
        ],
        translation: [
          'Even if the gates of the wealthy are locked,',
          'the gates of heaven are never locked.',
          'The living God is exalted above the cherubim;',
          'by His spirit all ascend.'
        ]
      },
      {
        number: 2,
        hebrew: [
          'גַּם גַּלְגַּלִּים יִתְחַלְחֲלוּ,',
          'לוֹ מְהַלְלִים בִּמְעוֹן זְבוּלוֹ,',
          'עוֹמְדִים בְּרוּם עוֹלָם עֲדֵי עַד,',
          'מוּל כִּסְאוֹ יִתְהַלָּלוּ.'
        ],
        transliteration: [
          'Gam galgalim yitchalchalu,',
          'lo mehalelim bi-me’on zevulo;',
          'omdim be-rum olam adei ad,',
          'mul kis’o yithalalu.'
        ],
        translation: [
          'Even the celestial spheres tremble in awe,',
          'singing His praises in His lofty abode;',
          'standing at the summit of eternity,',
          'before His throne they offer praise.'
        ]
      },
      {
        number: 3,
        hebrew: [
          'אֶשָּׂא לְבָבִי אֶל אֱלֹהִים,',
          'צוֹפֶה וְיוֹדֵעַ נְתִיבִים,',
          'יִשְׁלַח עֶזְרוֹ מִמְּרוֹמִים,',
          'לְעַם שׁוֹמְרֵי שַׁבָּת אֲהוּבִים.'
        ],
        transliteration: [
          'Esa levavi el Elohim,',
          'tzofeh ve-yode’a netivim;',
          'yishlach ezro mi-meromim,',
          'le-am shomrei Shabbat ahuvim.'
        ],
        translation: [
          'I lift my heart toward God,',
          'who watches over and knows every path;',
          'may He send His help from the heights',
          'to His beloved people who guard the Sabbath.'
        ]
      }
    ],
    melodies: [
      {
        id: 'im-ninalu-shabazi',
        title: 'Classic Shabazi Nashid',
        tradition: 'Yemenite Diwan Standard',
        composerNote: 'The unmistakable soaring Yemenite melody balancing soulful yearning and steady pulse.',
        tempoBpm: 96,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'tsuri-goali-yah',
    catalogNumber: 'ZEM. 26',
    title: 'Tsuri Go’ali Yah',
    hebrewTitle: 'צוּרִי גּוֹאֲלִי יָהּ',
    englishSubtitle: 'My Rock, My Redeemer, Yah',
    meal: 'motzaei-shabbat',
    mealLabel: 'Motza’ei Shabbat',
    traditions: ['yemenite'],
    traditionLabel: 'Yemenite (Temani)',
    author: 'Rabbi Shalom Shabazi',
    era: '17th Century',
    origin: 'Ta’izz, Yemen',
    language: 'Hebrew',
    acrostic: 'Sh-L-M (שָׁלֹם — Shalom)',
    meterNote: 'Intimate Yemenite twilight and Havdalah prayer for renewal in the coming week',
    pullQuote: 'My Rock, my Redeemer, Yah—awaken my spirit with peace as the new week dawns.',
    historyLead:
      'Sung in Yemenite households as Shabbat draws to a close and the Havdalah fragrance lingers, Tsuri Go’ali Yah turns the departure of the seventh day into a gentle prayer for strength and redemption.',
    historyBody: [
      'Characteristic of Rabbi Shalom Shabazi’s devotional craft, the poem weaves short, resonant Hebrew phrases with intimate pleas for mercy, peace in the household, and renewal of spirit for the six days of work ahead.',
      'Its unhurried modal melody invites slow, contemplative harmony as the household bids farewell to the Sabbath Queen and greets the new week with "Shavua tov."'
    ],
    tableCustom:
      'Chanted in Yemenite homes at the conclusion of Seudah Shlishit and immediately after Havdalah.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'צוּרִי גּוֹאֲלִי יָהּ, לְךָ תְּהִלָּה,',
          'שְׁלַח לְעַמְּךָ שָׁלוֹם וּגְאֻלָּה.'
        ],
        transliteration: [
          'Tzuri go’ali Yah, lecha tehilah,',
          'shelach le-amcha shalom u-ge’ulah.'
        ],
        translation: [
          'My Rock, my Redeemer, Yah—to You belongs praise;',
          'send to Your people peace and redemption.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ש',
        hebrew: [
          'שָׁבוּעַ טוֹב יָבוֹא עָלֵינוּ,',
          'בְּרָכָה וְשִׂמְחָה בְּתוֹךְ בָּתֵּינוּ,',
          'תָּאִיר לָנוּ אוֹר פָּנֶיךָ,',
          'וְתִשְׁמוֹר צֵאתֵנוּ וּבוֹאֵנוּ.'
        ],
        transliteration: [
          'Shavua tov yavo aleinu,',
          'berachah ve-simchah be-toch bateinu;',
          'ta’ir lanu or paneicha,',
          've-tishmor tzeiteinu u-vo’einu.'
        ],
        translation: [
          'May a blessed week come upon us,',
          'with blessing and gladness within our homes;',
          'shine upon us the light of Your countenance,',
          'and watch over our going out and coming in.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ל',
        hebrew: [
          'לִבִּי וּבְשָׂרִי יְרַנְּנוּ לְאֵל חָי,',
          'מַחְסִי וּמְצוּדָתִי כָּל יְמֵי חַיָּי,',
          'הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל יְבָרְכֵנִי,',
          'וְיַרְבֶּה שָׁלוֹם בִּגְבוּלֵי בָּנָי.'
        ],
        transliteration: [
          'Libi u-vesari yeranenu le-El chai,',
          'machsi u-metzudati kol yemei chayai;',
          'ha-mavdil bein kodesh le-chol yevarecheni,',
          've-yarbeh shalom bi-gevulei banai.'
        ],
        translation: [
          'My heart and flesh sing aloud to the living God,',
          'my shelter and fortress all the days of my life;',
          'may the One who distinguishes sacred from weekday bless me',
          'and multiply peace within the borders of my children.'
        ]
      }
    ],
    melodies: [
      {
        id: 'tsuri-goali-yemenite',
        title: 'Yemenite Motza’ei Shabbat Chant',
        tradition: 'Yemenite / Temani Havdalah',
        composerNote: 'Warm, reflective evening melody ushering in Shavua Tov.',
        tempoBpm: 90,
        timeSignature: '4/4',
        keySignature: 'G Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 2, bass: 'D2' },
          { pitch: 'Bb4', beats: 1, bass: 'Eb2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      }
    ]
  }
];
