import { ZemiraSong } from '../types/zemirot';

export const EXPANDED_CHABAD_AND_FAMILY_SONGS: ZemiraSong[] = [
  {
    id: 'ki-anu-amecha',
    catalogNumber: 'ZEM. 46',
    title: 'Ki Anu Amecha',
    hebrewTitle: 'כִּי אָנוּ עַמֶּךָ',
    englishSubtitle: 'For We Are Your People — Chabad Niggun of Devotion',
    russianTitle: 'Ки ану амеха (Ибо мы — народ Твой)',
    russianSubtitle: 'Проникновенный хабадский нигун единства и близости',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch · Farbrengen & High Holidays',
    author: 'Yom Kippur Liturgical Litany · Chabad Melody',
    era: '19th–20th Century',
    origin: 'Lubavitch / Crown Heights',
    language: 'Hebrew',
    meterNote: 'Tender antiphonal pairs celebrating the inseparable bond between God and the Jewish people',
    pullQuote: 'For we are Your people and You are our King; we are Your children and You are our Father.',
    historyLead:
      'Drawn from the beloved High Holiday litany of mutual belonging, Ki Anu Amecha was set by Chabad Chassidim to an unhurried, heart-opening melody sung at Shabbat farbrengens throughout the year.',
    historyBody: [
      'Each line pairs two images of relationship—children and Father, vineyard and Keeper, flock and Shepherd, beloved and Friend—transforming awe into deep warmth and family closeness.'
    ],
    tableCustom:
      'Sung slowly at Seudah Shlishit, during Elul and Tishrei, and at intimate Chabad farbrengens.',
    russianHistoryLead:
      'Построенный на строках молитвы о неразрывной связи Всевышнего и народа Израиля («Мы — дети Твои, а Ты — Отец наш»), этот хабадский нигун поют на фарбренгенах и в сумерках Шаббата.',
    russianTableCustom:
      'Поют неспешно, вкладывая душу в каждую парную строчку на Сеуда Шлишит и в дни месяца Элул.',
    stanzas: [
      {
        number: 1,
        label: 'Stanza I · Children & Father',
        hebrew: [
          'כִּי אָנוּ עַמֶּךָ וְאַתָּה אֱלֹהֵינוּ,',
          'אָנוּ בָנֶיךָ וְאַתָּה אָבִינוּ.',
          'אָנוּ עֲבָדֶיךָ וְאַתָּה אֲדוֹנֵנוּ,',
          'אָנוּ קְהָלֶךָ וְאַתָּה חֶלְקֵנוּ.'
        ],
        transliteration: [
          'Ki anu amecha ve’atah Eloheinu,',
          'Anu vanecha ve’atah Avinu.',
          'Anu avadecha ve’atah Adoneinu,',
          'Anu kehalecha ve’atah chelkeinu.'
        ],
        translation: [
          'For we are Your people and You are our God;',
          'We are Your children and You are our Father.',
          'We are Your servants and You are our Master;',
          'We are Your congregation and You are our portion.'
        ],
        russian: [
          'Ибо мы — народ Твой, а Ты — Бог наш;',
          'Мы — дети Твои, а Ты — Отец наш.',
          'Мы — слуги Твои, а Ты — Владыка наш;',
          'Мы — община Твоя, а Ты — удел наш.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Flock & Beloved',
        hebrew: [
          'אָנוּ נַחֲלָתֶךָ וְאַתָּה גוֹרָלֵנוּ,',
          'אָנוּ צֹאנֶךָ וְאַתָּה רוֹעֵנוּ.',
          'אָנוּ כַרְמֶךָ וְאַתָּה נוֹטְרֵנוּ,',
          'אָנוּ רַעְיָתֶךָ וְאַתָּה דוֹדֵנוּ.'
        ],
        transliteration: [
          'Anu nachalatecha ve’atah goraleinu,',
          'Anu tzonecha ve’atah ro’einu.',
          'Anu charmecha ve’atah notreinu,',
          'Anu ra’yatecha ve’atah dodeinu.'
        ],
        translation: [
          'We are Your heritage and You are our destiny;',
          'We are Your flock and You are our Shepherd.',
          'We are Your vineyard and You are our Keeper;',
          'We are Your beloved and You are our Friend.'
        ],
        russian: [
          'Мы — наследие Твоё, а Ты — судьба наша;',
          'Мы — стадо Твоё, а Ты — Пастырь наш.',
          'Мы — виноградник Твой, а Ты — Хранитель наш;',
          'Мы — возлюбленная Твоя, а Ты — Друг наш.'
        ]
      }
    ],
    melodies: [
      {
        id: 'ki-anu-amecha-chabad',
        title: 'Chabad Farbrengen Dveikus',
        tradition: 'Chabad-Lubavitch',
        composerNote: 'Tender, swaying 3/4 Chabad melody of intimacy and belonging.',
        tempoBpm: 84,
        timeSignature: '3/4',
        keySignature: 'D Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 2, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 2, bass: 'D2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 2, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 3, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'hu-elokeinu',
    catalogNumber: 'ZEM. 47',
    title: 'Hu Elokeinu (Reb Michel of Zlotchov)',
    hebrewTitle: 'הוּא אֱלֹהֵינוּ',
    englishSubtitle: 'He Is Our God — Contemplative Shabbat Afternoon Niggun',
    russianTitle: 'Ху Элокейну (Нигун рабби Михла из Злочева)',
    russianSubtitle: 'Созерцательный субботний нигун рабби Йехиэля Михла из Злочева',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['chabad', 'ashkenazi'],
    traditionLabel: 'Chassidic Classic · Zlotchov & Chabad',
    author: 'Rabbi Yechiel Michel, the Maggid of Zlotchov',
    era: 'c. 1775',
    origin: 'Zlotchov (Galicia / Ukraine)',
    language: 'Hebrew',
    meterNote: 'Sweeping, meditative melody originally wordless, later joined to the Kedushah refrain “Hu Elokeinu”',
    pullQuote: 'He is our God, He is our Father, He is our King, He is our Redeemer—and He will let us hear again in His mercy.',
    historyLead:
      'Attributed to the saintly Maggid of Zlotchov, Rabbi Yechiel Michel (1726–1786), this sublime niggun is treasured across both Chabad and broader Chassidic circles as one of the purest expressions of Shabbat afternoon awe.',
    historyBody: [
      'Traditionally sung at twilight during Seudah Shlishit—or at moments of quiet reflection—its long, rising phrases carry the listener from hushed humility to luminous hope.'
    ],
    tableCustom:
      'Sung gently at Seudah Shlishit as shadows lengthen, often humming the high second movement without words.',
    russianHistoryLead:
      'Приписываемый святому Магиду из Злочева рабби Йехиэлю Михлу (1726–1786), этот возвышенный нигун стал одной из вершин субботней хасидской музыки.',
    russianTableCustom:
      'Поют тихо и сосредоточенно в сумерках третьей трапезы Шаббата.',
    stanzas: [
      {
        number: 1,
        label: 'Movement I · Proclamation of Trust',
        hebrew: [
          'הוּא אֱלֹהֵינוּ, הוּא אָבִינוּ,',
          'הוּא מַלְכֵּנוּ, הוּא מוֹשִׁיעֵנוּ.',
          'וְהוּא יַשְׁמִיעֵנוּ בְּרַחֲמָיו שֵׁנִית,',
          'לְעֵינֵי כָּל חָי, לִהְיוֹת לָכֶם לֵאלֹהִים.'
        ],
        transliteration: [
          'Hu Eloheinu, Hu Avinu,',
          'Hu Malkeinu, Hu Moshi’einu.',
          'VeHu yashmi’einu berachamav sheinit,',
          'Le’einei kol chai, lihyot lachem le’Elohim.'
        ],
        translation: [
          'He is our God, He is our Father,',
          'He is our King, He is our Savior.',
          'And in His compassion He shall let us hear once more,',
          'Before the eyes of all the living: “I am the Lord your God.”'
        ],
        russian: [
          'Он — Бог наш, Он — Отец наш,',
          'Он — Царь наш, Он — Спаситель наш.',
          'И по милосердию Своему Он вновь возвестит нам',
          'Пред очами всего живого: «Я — Господь, Бог ваш».'
        ]
      },
      {
        number: 2,
        label: 'Movement II · Wordless Dveikus Refrain',
        hebrew: [
          'אָי-יָאי-יָאי, אָי-יָאי-יָאי-יָאי,',
          'לְעֵינֵי כָּל חָי, ה׳ אֱלֹהֵיכֶם.'
        ],
        transliteration: [
          'Ai-yai-yai, ai-yai-yai-yai,',
          'Le’einei kol chai, Hashem Eloheichem.'
        ],
        translation: [
          '(Wordless rising contemplation of the soul)',
          'Before the eyes of all the living—the Lord your God.'
        ],
        russian: [
          '(Бессловесный возвышенный напев души)',
          'Пред очами всего живого — Господь, Бог ваш.'
        ]
      }
    ],
    melodies: [
      {
        id: 'hu-elokeinu-zlotchov',
        title: 'Zlotchov Contemplative Niggun',
        tradition: 'Zlotchov / Chabad Dveikus',
        composerNote: 'Unhurried, soulful minor-key arc rising toward a luminous upper cadence.',
        tempoBpm: 74,
        timeSignature: '4/4',
        keySignature: 'E Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'E4', beats: 1.5, bass: 'E2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'B4', beats: 2, bass: 'E2' },
          { pitch: 'C5', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 1.5, bass: 'B2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 2, bass: 'E2' }
        ]
      }
    ]
  },
  {
    id: 'ufaratzta',
    catalogNumber: 'ZEM. 48',
    title: 'Ufaratzta',
    hebrewTitle: 'וּפָרַצְתָּ',
    englishSubtitle: 'You Shall Spread Out — Chabad Anthem of Joyful Warmth',
    russianTitle: 'Уфарацта (И распространишься)',
    russianSubtitle: 'Гимн хабадской радости и открытого сердца',
    meal: 'motzaei-shabbat',
    mealLabel: 'Motza’ei Shabbat',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch · Simchah Anthem',
    author: 'Genesis 28:14 · Composed by Rabbi Eliyahu Rivkin',
    era: '1950s',
    origin: 'Brooklyn / Worldwide Chabad',
    language: 'Hebrew',
    meterNote: 'High-energy dance niggun celebrating Jacob’s dream blessing: west, east, north, and south',
    pullQuote: 'And you shall spread forth to the west and to the east, to the north and to the south!',
    historyLead:
      'Set to God’s promise to Jacob in his dream of the ladder (Genesis 28:14), Ufaratzta became the signature anthem of Chabad’s global mission of warmth, hospitality, and breaking through every barrier with joy.',
    historyBody: [
      'Introduced in the 1950s and enthusiastically encouraged by the Lubavitcher Rebbe, its driving beat turns any Motza’ei Shabbat, Chanukah gathering, or simcha into an instant circle dance.'
    ],
    tableCustom:
      'Sung with clapping and rising tempo at Melaveh Malkah, farbrengens, and celebratory meals.',
    russianHistoryLead:
      'Написанный на слова благословения Яакову из книги Берешит (28:14), нигун «Уфарацта» стал гимном хабадского гостеприимства, открытости и радости, не знающей границ.',
    russianTableCustom:
      'Поют с хлопками и нарастающим темпом на Мелаве Малка, фарбренгенах и праздниках.',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        label: 'Chorus · Genesis 28:14',
        hebrew: [
          'וּפָרַצְתָּ, וּפָרַצְתָּ!',
          'יָמָּה וָקֵדְמָה, וְצָפֹנָה וָנֶגְבָּה!',
          'וּפָרַצְתָּ יָמָּה וָקֵדְמָה, וְצָפֹנָה וָנֶגְבָּה!'
        ],
        transliteration: [
          'Ufaratzta, ufaratzta!',
          'Yamah vakedmah, vetzafonah vanegbah!',
          'Ufaratzta yamah vakedmah, vetzafonah vanegbah!'
        ],
        translation: [
          'And you shall spread forth, breaking every boundary!',
          'To the west and to the east, to the north and to the south!',
          'Spread light and kindness to all four corners of the earth!'
        ],
        russian: [
          'И распространишься, и прорвёшь все преграды!',
          'На запад и на восток, на север и на юг!',
          'Неси свет и тепло во все четыре стороны света!'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Blessing to Every Family',
        hebrew: [
          'וְנִבְרְכוּ בְךָ כָּל מִשְׁפְּחֹת הָאֲדָמָה,',
          'יָמָּה וָקֵדְמָה, וְצָפֹנָה וָנֶגְבָּה!'
        ],
        transliteration: [
          'Venivrechu vecha kol mishpechot ha’adamah,',
          'Yamah vakedmah, vetzafonah vanegbah!'
        ],
        translation: [
          'And through you shall all the families of the earth be blessed—',
          'To the west and to the east, to the north and to the south!'
        ],
        russian: [
          'И благословятся тобою все племена земли —',
          'На запад и на восток, на север и на юг!'
        ]
      }
    ],
    melodies: [
      {
        id: 'ufaratzta-dance',
        title: 'Chabad Circle Dance Anthem',
        tradition: 'Chabad-Lubavitch',
        composerNote: 'Exuberant, driving 4/4 Chabad dance rhythm full of energy.',
        tempoBpm: 126,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'D4', beats: 0.5, bass: 'D2' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'Bb4', beats: 0.5, bass: 'G2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'niggun-simchah-rostov',
    catalogNumber: 'ZEM. 49',
    title: 'Niggun Simchah (Rostov / Poltava)',
    hebrewTitle: 'נִגּוּן שִׂמְחָה (רוֹסְטוֹב)',
    englishSubtitle: 'Joyful Wordless Chabad Dance Niggun',
    russianTitle: 'Нигун Симха (Ростовский / Полтавский)',
    russianSubtitle: 'Радостный бессловесный хабадский танцевальный нигун',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch · Rostov & Poltava',
    author: 'Chabad Chassidim of Rostov-on-Don & Poltava',
    era: 'Early 20th Century',
    origin: 'Rostov-on-Don / Poltava',
    language: 'Wordless Niggun (Dveikus)',
    meterNote: 'Classic two-part Chabad wordless simchah niggun sung on “Ai-dai-dai” and “Bim-bam”',
    pullQuote: 'Words reach only as far as speech; a wordless niggun speaks directly from soul to soul.',
    historyLead:
      'Born among the Chabad Chassidim of Rostov-on-Don and Poltava during the early 1900s, this wordless dance niggun embodies the Chassidic teaching that pure joy (simchah) breaks through all limitations.',
    historyBody: [
      'Because it has no lyrics, everyone at the table—whether speaking Hebrew, Russian, or English—joins in immediately on the buoyant “Ai-dai-dai” and “Bim-bam” syllables.',
      'Like many Russian-era Chabad dance melodies, it begins with a crisp rhythmic bounce before soaring into an ecstatic upper octave.'
    ],
    tableCustom:
      'Sung between courses at Shabbat lunch, weddings, and farbrengens with rhythmic table-tapping.',
    russianHistoryLead:
      'Рождённый среди хасидов Ростова-на-Дону и Полтавы в начале XX века, этот бессловесный танцевальный нигун объединяет всех гостей за столом без языковых границ.',
    russianTableCustom:
      'Поют между переменами блюд за субботним обедом и на фарбренгенах с дружным ритмом.',
    stanzas: [
      {
        number: 1,
        label: 'Part I · Joyful Opening (Нигун — 1-я часть)',
        hebrew: [
          'אַי-דַאי-דַאי, דַאי-דַאי-דַאי-דַאי,',
          'בִּים-בַּם, בִּים-בַּם-בַּם!'
        ],
        transliteration: [
          'Ai-dai-dai, dai-dai-dai-dai,',
          'Bim-bam, bim-bam-bam!'
        ],
        translation: [
          '(Wordless Chabad dance refrain — bright and buoyant)',
          'Clapping steadily around the Shabbat table'
        ],
        russian: [
          '(Радостный бессловесный запев в ритме хасидского танца)',
          'Дружно подхватываем хлопками за субботним столом'
        ]
      },
      {
        number: 2,
        label: 'Part II · Rising Celebration (Высокая часть)',
        hebrew: [
          'יָאי-דַאי-דַאי-דַאי, יָאי-דַאי-דַאי,',
          'אוֹי-יוֹי-יוֹי, שִׂמְחָה וְשָׂשׂוֹן!'
        ],
        transliteration: [
          'Yai-dai-dai-dai, yai-dai-dai,',
          'Oi-yoi-yoi, simchah vesason!'
        ],
        translation: [
          '(Soaring upper movement lifting the table in joy)',
          'Pure gladness and warmth filling the room!'
        ],
        russian: [
          '(Высокий полётный куплет, поднимающий настроение всего стола)',
          'Чистая радость и душевное тепло!'
        ]
      }
    ],
    melodies: [
      {
        id: 'rostov-simchah-dance',
        title: 'Rostov-Poltava Freilach',
        tradition: 'Chabad-Lubavitch',
        composerNote: 'Spirited, infectious Russian-Chassidic dance melody in G minor.',
        tempoBpm: 124,
        timeSignature: '2/4',
        keySignature: 'G Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'G4', beats: 0.5, bass: 'G2' },
          { pitch: 'Bb4', beats: 0.5 },
          { pitch: 'D5', beats: 1, bass: 'G2' },
          { pitch: 'D5', beats: 0.5 },
          { pitch: 'Eb5', beats: 0.5, bass: 'C3' },
          { pitch: 'D5', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 0.5, bass: 'C3' },
          { pitch: 'Bb4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'Bb4', beats: 0.5, bass: 'G2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'tzaddik-katamar',
    catalogNumber: 'ZEM. 50',
    title: 'Tzaddik Katamar',
    hebrewTitle: 'צַדִּיק כַּתָּמָר',
    englishSubtitle: 'The Righteous Flourish Like a Palm Tree — Psalm 92',
    russianTitle: 'Цадик катамар (Праведник расцветёт, как пальма)',
    russianSubtitle: 'Завершение субботнего псалма (Псалом 92)',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['chabad', 'ashkenazi'],
    traditionLabel: 'Psalm 92 · Chabad & Ashkenazi',
    author: 'Psalm 92:13–15 (Mizmor Shir LeYom HaShabbat)',
    era: 'Biblical / Contemporary Chassidic Settings',
    origin: 'Jerusalem & Chassidic Tables Worldwide',
    language: 'Hebrew',
    meterNote: 'Closing verses of the Song for the Sabbath Day celebrating resilience and evergreen growth',
    pullQuote: 'The righteous shall flourish like the palm tree, and grow tall like a cedar in Lebanon.',
    historyLead:
      'Drawn from the radiant finale of Psalm 92—the official “Song for the Sabbath Day”—Tzaddik Katamar likens a life of integrity to a date palm and a cedar of Lebanon: rooted deeply, bearing sweet fruit even in old age.',
    historyBody: [
      'Beloved across Chabad, Yeshivish, and family Shabbat tables, its buoyant melody bridges Kabbalat Shabbat in the synagogue and the joyful singing of Friday night dinner.'
    ],
    tableCustom:
      'Sung on Friday night as a joyful chorus, often repeated faster with clapping.',
    russianHistoryLead:
      'Заключительные стихи 92-го псалма («Песнь на день субботний») сравнивают праведника с финиковой пальмой и ливанским кедром, приносящими плоды в любые времена.',
    russianTableCustom:
      'Поют в пятницу вечером хором за столом и в завершение Каббалат Шаббат.',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        label: 'Stanza I · Palm & Cedar',
        hebrew: [
          'צַדִּיק כַּתָּמָר יִפְרָח, כְּאֶרֶז בַּלְּבָנוֹן יִשְׂגֶּה.',
          'שְׁתוּלִים בְּבֵית ה׳, בְּחַצְרוֹת אֱלֹהֵינוּ יַפְרִיחוּ.'
        ],
        transliteration: [
          'Tzaddik katamar yifrach, ke’erez balvanon yisgeh.',
          'Shetulim beveit Hashem, bechatzrot Eloheinu yafrichu.'
        ],
        translation: [
          'The righteous shall flourish like the palm tree, and grow tall like a cedar in Lebanon;',
          'Planted in the house of the Lord, in the courtyards of our God they shall blossom.'
        ],
        russian: [
          'Праведник расцветёт, как финиковая пальма, возвысится, как кедр на Ливане;',
          'Посаженные в доме Господнем, во дворах Бога нашего они расцветут.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Ever Green',
        hebrew: [
          'עוֹד יְנוּבוּן בְּשֵׂיבָה, דְּשֵׁנִים וְרַעֲנַנִּים יִהְיוּ.',
          'לְהַגִּיד כִּי יָשָׁר ה׳, צוּרִי וְלֹא עַוְלָתָה בּוֹ.'
        ],
        transliteration: [
          'Od yenuvun beseivah, desheinim vera’ananim yihyu.',
          'Lehagid ki yashar Hashem, tzuri velo avlatah bo.'
        ],
        translation: [
          'They shall still bear fruit in old age, remaining fresh and full of life,',
          'To proclaim that the Lord is upright—my Rock, in whom there is no wrong.'
        ],
        russian: [
          'И в седине будут они приносить плоды, оставаясь свежими и полными сил,',
          'Чтобы возвещать, что праведен Господь — Твердыня моя, и нет в Нём неправды.'
        ]
      }
    ],
    melodies: [
      {
        id: 'tzaddik-katamar-classic',
        title: 'Joyful Shabbat Table Setting',
        tradition: 'Chassidic / Contemporary Table',
        composerNote: 'Warm, uplifting melody rising smoothly on “Ke’erez balvanon yisgeh.”',
        tempoBpm: 112,
        timeSignature: '4/4',
        keySignature: 'F Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'C4', beats: 1, bass: 'F2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 2, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'C5', beats: 1, bass: 'F2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 2, bass: 'F2' }
        ]
      }
    ]
  },
  {
    id: 'shoshanat-yaakov',
    catalogNumber: 'ZEM. 51',
    title: 'Shoshanat Yaakov',
    hebrewTitle: 'שׁוֹשַׁנַּת יַעֲקֹב',
    englishSubtitle: 'The Rose of Jacob Rejoiced — Purim Anthem',
    russianTitle: 'Шошанат Яаков (Роза Яакова)',
    russianSubtitle: 'Радостный гимн Пурима после чтения Мегилы',
    meal: 'chagim-simcha',
    mealLabel: 'Chagim & Lifecycle',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Purim · Universal Celebration',
    author: 'Traditional Post-Megillah Piyyut',
    era: 'Geonic / Early Medieval Period',
    origin: 'Land of Israel / Babylonia',
    language: 'Hebrew',
    meterNote: 'Exuberant Purim finale blessing Mordechai, Esther, and all of Israel',
    pullQuote: 'The Rose of Jacob rejoiced and was glad when together they beheld Mordechai in royal blue!',
    historyLead:
      'Closing the dramatic reading of the Book of Esther, Shoshanat Yaakov erupts into pure Purim jubilation—celebrating the moment despair turned to light and Mordechai appeared in royal blue and white.',
    historyBody: [
      'A must-have for Purim Seudah bentchers and costume feasts, its spirited refrain welcomes guests of every age to cheer for Mordechai, Esther, and Charvonah alike.'
    ],
    tableCustom:
      'Sung exuberantly after reading the Megillah and throughout the festive Purim meal.',
    russianHistoryLead:
      'Звучащий сразу после чтения Свитка Эстер, гимн «Шошанат Яаков» открывает пуримское веселье, воспевая спасение и чудо светлого праздника.',
    russianTableCustom:
      'Поют хором после чтения Мегилы и за праздничной трапезой Пурима.',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        label: 'Stanza I · Rose of Jacob',
        hebrew: [
          'שׁוֹשַׁנַּת יַעֲקֹב צָהֲלָה וְשָׂמֵחָה,',
          'בִּרְאוֹתָם יַחַד תְּכֵלֶת מָרְדְּכָי.',
          'תְּשׁוּעָתָם הָיִיתָ לָנֶצַח,',
          'וְתִקְוָתָם בְּכָל דּוֹר וָדוֹר.'
        ],
        transliteration: [
          'Shoshanat Ya’akov tzahalah vesameichah,',
          'Bir’otam yachad techeilet Mordechai.',
          'Teshu’atam hayita lanetzach,',
          'Vetikvatam bechol dor vador.'
        ],
        translation: [
          'The Rose of Jacob rejoiced and was glad',
          'When together they saw Mordechai robed in royal blue.',
          'You have been their eternal salvation,',
          'And their hope in every single generation.'
        ],
        russian: [
          'Роза Яакова возликовала и возрадовалась,',
          'Когда все увидели Мордехая в царской лазури.',
          'Ты был их вечным спасением',
          'И надеждой из поколения в поколение.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Blessed Be Mordechai & Esther',
        hebrew: [
          'בָּרוּךְ מָרְדְּכַי הַיְּהוּדִי, בְּרוּכָה אֶסְתֵּר בַּעֲדִי,',
          'בְּרוּכִים כָּל יִשְׂרָאֵל, וְגַם חַרְבוֹנָה זָכוּר לַטּוֹב!'
        ],
        transliteration: [
          'Baruch Mordechai haYehudi, beruchah Ester ba’adi,',
          'Beruchim kol Yisrael, vegam Charvonah zachur latov!'
        ],
        translation: [
          'Blessed be Mordechai the Jew, blessed be Queen Esther for us,',
          'Blessed be all of Israel—and Charvonah too be remembered for good!'
        ],
        russian: [
          'Благословен Мордехай-иудей, благословенна Эстер за нас,',
          'Благословен весь Израиль — и Харвона да помянется добром!'
        ]
      }
    ],
    melodies: [
      {
        id: 'shoshanat-yaakov-purim',
        title: 'Festive Purim Seudah Melody',
        tradition: 'Universal Purim Folk',
        composerNote: 'Spirited, joyful minor-to-major dance tune brimming with Purim cheer.',
        tempoBpm: 124,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'D5', beats: 1, bass: 'D2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'yevarechecha',
    catalogNumber: 'ZEM. 52',
    title: 'Yevarechecha & Hamalach HaGoel',
    hebrewTitle: 'יְבָרֶכְךָ וְהַמַּלְאָךְ הַגֹּאֵל',
    englishSubtitle: 'The Priestly & Parental Blessing for Children',
    russianTitle: 'Йеварехеха и А-малах а-гоэль',
    russianSubtitle: 'Пятничное благословение детей и песнь хранителя-ангела',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Friday Night & Brit / Simchat Bat',
    author: 'Numbers 6:24–26 & Genesis 48:16',
    era: 'Biblical',
    origin: 'Land of Israel / Universal Jewish Home',
    language: 'Hebrew',
    meterNote: 'The ancient three-fold Priestly Blessing paired with Jacob’s tender blessing for his grandchildren',
    pullQuote: 'May the Lord bless you and guard you; may the angel who redeemed me from all harm bless the children.',
    historyLead:
      'Every Friday evening just before Kiddush, parents place their hands gently on their children’s heads and recite the ancient three-fold Priestly Blessing (Numbers 6:24–26) alongside Jacob’s tender prayer for Ephraim and Menashe (Genesis 48:16).',
    historyBody: [
      'Both passages have inspired cherished melodies sung around the Friday night table, at bedtime, and at Brit Milah and Simchat Bat celebrations—making this an essential keepsake page in family bentchers.'
    ],
    tableCustom:
      'Recited and sung while blessing children on Friday night before Kiddush, or at a baby-naming simcha.',
    russianHistoryLead:
      'Каждую пятницу вечером перед Кидушем родители возлагают руки на головы детей и произносят древнее благословение коэнов и молитву праотца Яакова «А-малах а-гоэль».',
    russianTableCustom:
      'Читают и поют при благословении детей в пятницу вечером и на семейных торжествах Брит-мила и Симхат-бат.',
    stanzas: [
      {
        number: 1,
        label: 'Birkat Kohanim · Three-Fold Blessing',
        hebrew: [
          'יְבָרֶכְךָ ה׳ וְיִשְׁמְרֶךָ.',
          'יָאֵר ה׳ פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ.',
          'יִשָּׂא ה׳ פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם.'
        ],
        transliteration: [
          'Yevarechecha Hashem veyishmerecha.',
          'Ya’er Hashem panav eilecha vichuneka.',
          'Yisa Hashem panav eilecha veyasem lecha shalom.'
        ],
        translation: [
          'May the Lord bless you and guard you;',
          'May the Lord shine His countenance upon you and be gracious to you;',
          'May the Lord lift His countenance toward you and grant you peace.'
        ],
        russian: [
          'Да благословит тебя Господь и сохранит тебя;',
          'Да озарит тебя Господь светом лика Своего и помилует тебя;',
          'Да обратит Господь лик Свой к тебе и дарует тебе мир.'
        ]
      },
      {
        number: 2,
        label: 'Hamalach HaGoel · Jacob’s Blessing',
        hebrew: [
          'הַמַּלְאָךְ הַגֹּאֵל אֹתִי מִכָּל רָע, יְבָרֵךְ אֶת הַנְּעָרִים,',
          'וְיִקָּרֵא בָהֶם שְׁמִי וְשֵׁם אֲבֹתַי אַבְרָהָם וְיִצְחָק,',
          'וְיִדְגּוּ לָרֹב בְּקֶרֶב הָאָרֶץ.'
        ],
        transliteration: [
          'Hamalach hago’el oti mikol ra, yevarech et hane’arim,',
          'Veyikarei vahem shemi veshem avotai Avraham veYitzchak,',
          'Veyidgu larov bekerev ha’aretz.'
        ],
        translation: [
          'May the angel who has redeemed me from all harm bless the children;',
          'May my name and the names of my ancestors Abraham and Isaac live on in them,',
          'And may they flourish abundantly in the midst of the earth.'
        ],
        russian: [
          'Ангел, избавляющий меня от всякого зла, да благословит отроков сих;',
          'Да наречётся на них имя моё и имена отцов моих Авраама и Ицхака,',
          'И да умножатся они обильно посреди земли.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yevarechecha-lullaby',
        title: 'Tender Blessing Melody',
        tradition: 'Universal Family Table',
        composerNote: 'Gentle, luminous major-key setting ideal for blessing children by candlelight.',
        tempoBpm: 88,
        timeSignature: '3/4',
        keySignature: 'F Major',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'C4', beats: 1, bass: 'F2' },
          { pitch: 'F4', beats: 2, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 2, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 3, bass: 'F2' }
        ]
      }
    ]
  },
  {
    id: 'oseh-shalom',
    catalogNumber: 'ZEM. 53',
    title: 'Oseh Shalom',
    hebrewTitle: 'עוֹשֶׂה שָׁלוֹם',
    englishSubtitle: 'May the Maker of Peace Grant Peace to Us All',
    russianTitle: 'Осэ Шалом (Творящий мир)',
    russianSubtitle: '«Творящий мир в высотах Своих да сотворит мир нам»',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Universal Table & Birkat HaMazon Closing',
    author: 'Liturgy (Job 25:2) · Melody by Nurit Hirsh (1969)',
    era: 'Ancient Liturgy / 1969 Setting',
    origin: 'Jerusalem / Worldwide',
    language: 'Hebrew',
    meterNote: 'Joyful, universally known peace refrain closing Kaddish, Amidah, and Birkat HaMazon',
    pullQuote: 'May the One who makes peace in the high heavens make peace for us, for all Israel, and for all who dwell on earth.',
    historyLead:
      'The closing prayer of Kaddish, the Amidah, and Birkat HaMazon, Oseh Shalom became an instant global sing-along when composer Nurit Hirsh set its timeless words to a vibrant Hassidic-style melody at the 1969 Hasidic Song Festival.',
    historyBody: [
      'Whether a table has lifelong scholars or first-time guests, Oseh Shalom unites every voice in seconds with a radiant prayer for peace.'
    ],
    tableCustom:
      'Sung joyously at the end of Birkat HaMazon or whenever guests gather around the Shabbat table.',
    russianHistoryLead:
      'Заключительная молитва о мире, завершающая Кадиш, Амиду и Биркат а-Мазон, стала любимой песней каждого стола благодаря мелодии Нурит Гирш (1969).',
    russianTableCustom:
      'Поют хором в конце Биркат а-Мазон и в любое время за субботним столом.',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        label: 'Chorus · Prayer for Peace',
        hebrew: [
          'עוֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ,',
          'וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ, אִמְרוּ אָמֵן!'
        ],
        transliteration: [
          'Oseh shalom bimromav, Hu ya’aseh shalom aleinu,',
          'Ve’al kol Yisrael, ve’imru, imru Amen!'
        ],
        translation: [
          'May the One who makes peace in His high heavens make peace upon us,',
          'And upon all Israel—and let us say, Amen!'
        ],
        russian: [
          'Творящий мир в высотах Своих, да сотворит Он мир нам',
          'И всему Израилю — и скажем: Амен!'
        ]
      },
      {
        number: 2,
        label: 'Refrain · Peace for All',
        hebrew: [
          'יַעֲשֶׂה שָׁלוֹם, יַעֲשֶׂה שָׁלוֹם,',
          'שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל!'
        ],
        transliteration: [
          'Ya’aseh shalom, ya’aseh shalom,',
          'Shalom aleinu ve’al kol Yisrael!'
        ],
        translation: [
          'May He bring peace, may He bring peace—',
          'Peace upon us and upon all Israel!'
        ],
        russian: [
          'Да сотворит Он мир, да сотворит Он мир —',
          'Мир нам и всему Израилю!'
        ]
      }
    ],
    melodies: [
      {
        id: 'oseh-shalom-hirsh',
        title: 'Classic Festive Table Setting',
        tradition: 'Israeli / Universal',
        composerNote: 'Bright, exuberant melody beloved at Shabbat dinners and simchas worldwide.',
        tempoBpm: 120,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'hinei-mah-tov',
    catalogNumber: 'ZEM. 54',
    title: 'Hinei Mah Tov',
    hebrewTitle: 'הִנֵּה מַה טּוֹב',
    englishSubtitle: 'How Good and Pleasant It Is to Dwell Together — Psalm 133',
    russianTitle: 'Хинэ ма тов (Как хорошо и приятно)',
    russianSubtitle: 'Псалом 133 — гимн дружбы, семьи и единства',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Psalm 133 · Universal Fellowship',
    author: 'King David (Psalm 133:1)',
    era: 'Biblical / Folk Round',
    origin: 'Jerusalem / Worldwide',
    language: 'Hebrew',
    meterNote: 'One radiant biblical verse sung as a joyful circle song or multi-part table round',
    pullQuote: 'Behold, how good and how pleasant it is for brothers and sisters to dwell together in unity!',
    historyLead:
      'Just eight Hebrew words from Psalm 133 capture the entire spirit of a Shabbat table: the simple, rare miracle of family and friends sitting together in harmony.',
    historyBody: [
      'Easy to learn in a single chorus and wonderful to sing as a two-part round, Hinei Mah Tov is a favorite welcome song whenever guests of different backgrounds share a meal.'
    ],
    tableCustom:
      'Sung around the table as a welcome chorus or split into two halves of the table singing in a lively round.',
    russianHistoryLead:
      'Всего одна строка из 133-го псалма царя Давида выражает саму суть субботнего стола — радость родных и друзей, собравшихся вместе в согласии.',
    russianTableCustom:
      'Поют дружным хором или каноном, разделив стол на два голоса.',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        label: 'Psalm 133:1 · Unity at the Table',
        hebrew: [
          'הִנֵּה מַה טּוֹב וּמַה נָּעִים,',
          'שֶׁבֶת אַחִים גַּם יָחַד!'
        ],
        transliteration: [
          'Hinei mah tov umah na’im,',
          'Shevet achim gam yachad!'
        ],
        translation: [
          'Behold, how good and how pleasant it is',
          'For brothers and sisters to dwell together in unity!'
        ],
        russian: [
          'Вот как хорошо и как приятно',
          'Жить братьям вместе в единстве!'
        ]
      }
    ],
    melodies: [
      {
        id: 'hinei-mah-tov-classic',
        title: 'Classic Folk Round',
        tradition: 'Israeli / Universal Folk',
        composerNote: 'Buoyant, instantly memorable melody perfect for clapping and singing in rounds.',
        tempoBpm: 118,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 2, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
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
    id: 'yismach-moshe',
    catalogNumber: 'ZEM. 55',
    title: 'Yismach Moshe',
    hebrewTitle: 'יִשְׂמַח מֹשֶׁה',
    englishSubtitle: 'Moses Rejoiced in the Gift of His Portion',
    russianTitle: 'Йисмах Моше (Возрадуется Моше)',
    russianSubtitle: 'Субботний гимн дарования Торы и Бар-мицвы',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Shabbat Morning · Bar / Bat Mitzvah Favorite',
    author: 'Shabbat Shacharit Amidah Liturgy',
    era: 'Talmudic / Geonic Period',
    origin: 'Land of Israel & Babylonia',
    language: 'Hebrew',
    meterNote: 'Jubilant Shabbat morning passage celebrating Moses descending Mount Sinai with the Tablets',
    pullQuote: 'Moses rejoiced in the gift of his portion, for You called him a faithful servant.',
    historyLead:
      'Standing at the heart of the Shabbat morning Amidah, Yismach Moshe celebrates the moment Moses brought down the two stone tablets inscribed with the commandment to guard Shabbat.',
    historyBody: [
      'Because it links Shabbat joy directly to receiving the Torah, Yismach Moshe has become a signature anthem for Bar and Bat Mitzvah luncheons, Torah dedications, and festive Shabbat daytime tables.'
    ],
    tableCustom:
      'Sung with lively clapping at Shabbat lunch—especially at Bar/Bat Mitzvah celebrations and Shabbatons.',
    russianHistoryLead:
      'Центральный отрывок утренней субботней Амиды, воспевающий радость Моше при получении Скрижалей Завета с заповедью о Шаббате — любимый гимн Бар- и Бат-мицвы.',
    russianTableCustom:
      'Поют за субботним обедом, особенно на торжествах Бар-мицвы и Бат-мицвы.',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        label: 'Stanza I · Gift of His Portion',
        hebrew: [
          'יִשְׂמַח מֹשֶׁה בְּמַתְּנַת חֶלְקוֹ,',
          'כִּי עֶבֶד נֶאֱמָן קָרָאתָ לוֹ.',
          'כְּלִיל תִּפְאֶרֶת בְּרֹאשׁוֹ נָתַתָּ,',
          'בְּעָמְדוֹ לְפָנֶיךָ עַל הַר סִינָי.'
        ],
        transliteration: [
          'Yismach Moshe bematnat chelko,',
          'Ki eved ne’eman karata lo.',
          'Kelil tiferet berosho natata,',
          'Be’amdo lefanecha al Har Sinai.'
        ],
        translation: [
          'Moses rejoiced in the gift of his portion,',
          'For You called him a faithful servant.',
          'A crown of splendor You placed upon his head',
          'As he stood before You upon Mount Sinai.'
        ],
        russian: [
          'Возрадуется Моше дару удела своего,',
          'Ибо верным рабом Ты назвал его.',
          'Венец великолепия возложил Ты на голову его,',
          'Когда стоял он пред Тобой на горе Синай.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Tablets of Shabbat',
        hebrew: [
          'וּשְׁנֵי לוּחוֹת אֲבָנִים הוֹרִיד בְּיָדוֹ,',
          'וְכָתוּב בָּהֶם שְׁמִירַת שַׁבָּת!'
        ],
        transliteration: [
          'Ushnei luchot avanim horid beyado,',
          'Vechatuv bahem shemirat Shabbat!'
        ],
        translation: [
          'And two tablets of stone he brought down in his hand,',
          'And inscribed upon them is the observance of Shabbat!'
        ],
        russian: [
          'И две каменные скрижали принёс он в руках своих,',
          'А начертано на них — соблюдение Шаббата!'
        ]
      }
    ],
    melodies: [
      {
        id: 'yismach-moshe-simcha',
        title: 'Festive B’nai Mitzvah Dance',
        tradition: 'Ashkenazi / Chassidic',
        composerNote: 'Exuberant, celebratory melody guaranteed to lift a Shabbat lunch table.',
        tempoBpm: 122,
        timeSignature: '4/4',
        keySignature: 'G Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'D5', beats: 1, bass: 'G2' },
          { pitch: 'D5', beats: 1 },
          { pitch: 'E5', beats: 1, bass: 'C3' },
          { pitch: 'D5', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      }
    ]
  }
];
