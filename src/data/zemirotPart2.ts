import { LiturgyBlock, ZemiraSong } from '../types/zemirot';

export const DAY_AND_LATE_ZEMIROT: ZemiraSong[] = [
  {
    id: 'baruch-kel-elyon',
    catalogNumber: 'ZEM. 07',
    title: 'Baruch El Elyon',
    hebrewTitle: 'בָּרוּךְ אֵל עֶלְיוֹן',
    englishSubtitle: 'Blessed Be God Most High',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['ashkenazi'],
    traditionLabel: 'Ashkenazi',
    author: 'Rabbi Baruch ben Shmuel of Mainz',
    era: 'Late 12th Century (c. 1150–1221)',
    origin: 'Mainz, Rhineland',
    language: 'Hebrew',
    acrostic: 'B-R-V-Ch Ch-Z-K (בָּרוּךְ חָזָק — Baruch, Be Strong)',
    meterNote: 'Eight rhythmic stanzas alternating praise of Shabbat rest with longing for redemption',
    pullQuote: 'Blessed is God Most High who granted rest—a balm for our souls, a respite from toil.',
    historyLead:
      'Penned by Rabbi Baruch ben Shmuel of Mainz, a jurist and liturgist who endured the devastation of the Crusades along the Rhine, Baruch El Elyon radiates fierce tenderness toward the sanctuary of Shabbat.',
    historyBody: [
      'Living in a century when Rhineland Jewish communities faced relentless precarity, Rabbi Baruch portrayed the Sabbath not merely as a legal cessation of labor, but as an emotional refuge: "pidyon la-nefesh" — redemption for the weary soul, a haven for the sighing heart.',
      'The first letters of the opening stanzas spell his name, Baruch, followed by the classical benediction Chazak ("be strong"). Its buoyant refrain "Ashrei kol chokeh lo" (Happy are all who await Him) made it the signature opening song of Shabbat daytime lunch across Ashkenazi households.'
    ],
    tableCustom:
      'Traditionally the opening zemirah sung at the Shabbat morning lunch table after Kiddush and HaMotzi.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'ב',
        hebrew: [
          'בָּרוּךְ אֵל עֶלְיוֹן אֲשֶׁר נָתַן מְנוּחָה,',
          'לְנַפְשֵׁנוּ פִּדְיוֹן מִשְּׂאֵת וַאֲנָחָה,',
          'וְהוּא יִדְרוֹשׁ לְצִיּוֹן עִיר הַנִּדָּחָה,',
          'עַד אָנָה תּוּגְיוֹן נֶפֶשׁ נֶאֱנָחָה.'
        ],
        transliteration: [
          'Baruch El Elyon asher natan menuchah,',
          'le-nafshenu pidyon mi-se’et va-anachah,',
          've-hu yidrosh le-Tziyon ir ha-nidachah,',
          'ad anah tugyon nefesh ne’enachah.'
        ],
        translation: [
          'Blessed is God Most High who granted serenity,',
          'a ransom for our soul from burden and sighing.',
          'May He seek out Zion, the forsaken city—',
          'how long shall a grieving spirit remain in sorrow?'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ר',
        hebrew: [
          'רוֹכֵב עֲרָבוֹת מֶלֶךְ עוֹלָמִים,',
          'אֶת עַמּוֹ לִשְׁבּוֹת אִזֵּן בִּנְעִימִים,',
          'בְּמַאֲכָלֵי עֲרֵבוֹת בְּמִינֵי מַטְעַמִּים,',
          'בְּמַלְבּוּשֵׁי כָּבוֹד זֶבַח מִשְׁפָּחָה.'
        ],
        transliteration: [
          'Rochev aravot Melech olamim,',
          'et amo lishbot izen bi-ne’imim,',
          'be-ma’achalei arevot, be-minei mat’amim,',
          'be-malbushei kavod, zevach mishpachah.'
        ],
        translation: [
          'Rider of the highest heavens, Sovereign of eternity,',
          'composed for His people a Sabbath of pleasantness:',
          'with savory dishes and varied delicacies,',
          'in garments of dignity at a family feast.'
        ]
      },
      {
        number: 3,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'הַשּׁוֹמֵר שַׁבָּת הַבֵּן עִם הַבַּת,',
          'לָאֵל יֵרָצוּ כְּמִנְחָה עַל מַחֲבַת.'
        ],
        transliteration: [
          'Ha-shomer Shabbat, ha-ben im ha-bat,',
          'la-El yeratzu ke-minchah al machavat.'
        ],
        translation: [
          'Those who guard the Sabbath—son together with daughter—',
          'shall find favor before God like a fine offering.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'ו',
        hebrew: [
          'וְיִזְכּוּ לִרְאוֹת בְּשִׂמְחַת גּוֹיֶךָ,',
          'בְּהַקְשִׁיבָם לִשְׁמוֹעַ שִׁירַת תְּהִלֶּךָ,',
          'לִהְיוֹת לְרָצוֹן תָּמִיד לְפָנֶיךָ,',
          'וְאוֹרָה וְשִׂמְחָה לְעַמְּךָ יִשְׂרָאֵל.'
        ],
        transliteration: [
          'Ve-yizku li-r’ot be-simchat goyecha,',
          'be-hakshivam lishmo’a shirat tehilecha,',
          'lihyot le-ratzon tamid lefaneicha,',
          've-orah ve-simchah le-amcha Yisrael.'
        ],
        translation: [
          'May they merit to witness the gladness of Your nation,',
          'attending with open ears to the songs of Your praise,',
          'forever finding grace in Your presence,',
          'with light and joy for Your people Israel.'
        ]
      }
    ],
    melodies: [
      {
        id: 'baruch-kel-elyon-classic',
        title: 'Daytime Festivity Setting',
        tradition: 'Ashkenazi Shabbat Lunch Standard',
        composerNote: 'Bright, stately triple-step phrasing that lifts the midday table.',
        tempoBpm: 110,
        timeSignature: '4/4',
        keySignature: 'G Major',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1.5, bass: 'G2' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'D5', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'D5', beats: 1, bass: 'B2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'yom-zeh-mechubad',
    catalogNumber: 'ZEM. 08',
    title: 'Yom Zeh Mechubad',
    hebrewTitle: 'יוֹם זֶה מְכֻבָּד',
    englishSubtitle: 'This Day Is Honored',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['ashkenazi', 'sephardic'],
    traditionLabel: 'Ashkenazi & Sephardic',
    author: 'Israel (Medieval Liturgical Poet)',
    era: '13th–14th Century',
    origin: 'Ashkenaz / Sepharad',
    language: 'Hebrew',
    acrostic: 'Y-S-R-A-L (יִשְׂרָאֵל — Israel)',
    meterNote: 'Five short narrative stanzas recounting Creation, Manna, and Mount Sinai',
    pullQuote: 'This day is honored above all days, for on it rested the Rock of all worlds.',
    historyLead:
      'Accessible, vivid, and full of concrete imagery, Yom Zeh Mechubad walks the table through the seven days of the week—contrasting six days of labor with the crown of the seventh.',
    historyBody: [
      'Like Yah Ribbon, the poem bears the acrostic Yisrael, though scholars note it predates Rabbi Israel Najara by nearly two centuries. Its simple Hebrew syntax and repeating chorus ("Yom zeh mechubad mi-kol yamim") make it a favorite for children and multi-generational tables.',
      'Stanza by stanza, the poet moves from six days of weekday toil to the sanctity of the seventh, invoking the double portion of bread, the majesty of Mount Sinai, and the promise that on Shabbat "you shall lack nothing."'
    ],
    tableCustom:
      'Widely sung at Shabbat lunch (and in many families on Friday night as well), with everyone joining loudly on the opening refrain.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        acrosticLetter: 'י',
        isRefrain: true,
        hebrew: [
          'יוֹם זֶה מְכֻבָּד מִכָּל יָמִים,',
          'כִּי בוֹ שָׁבַת צוּר עוֹלָמִים.'
        ],
        transliteration: [
          'Yom zeh mechubad mi-kol yamim,',
          'ki vo shavat Tzur olamim.'
        ],
        translation: [
          'This day is honored above all days,',
          'for on it rested the Rock of all worlds.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ש',
        hebrew: [
          'שֵׁשֶׁת יָמִים תַּעֲשֶׂה מְלַאכְתָּךְ,',
          'וְיוֹם הַשְּׁבִיעִי לֵאלֹהֶיךָ,',
          'שַׁבָּת לֹא תַעֲשֶׂה בוֹ מְלָאכָה,',
          'כִּי כֹל עָשָׂה שֵׁשֶׁת יָמִים.'
        ],
        transliteration: [
          'Sheshet yamim ta’aseh melachtach,',
          've-yom ha-shevi’i l’Eloheicha,',
          'Shabbat lo ta’aseh vo melachah,',
          'ki chol asah sheshet yamim.'
        ],
        translation: [
          'Six days you shall perform your work,',
          'and the seventh day belongs to your God;',
          'on Shabbat you shall do no labor,',
          'for God made all things in six days.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ר',
        hebrew: [
          'רִאשׁוֹן הוּא לְמִקְרָאֵי קֹדֶשׁ,',
          'יוֹם שַׁבָּתוֹן יוֹם שַׁבָּת קֹדֶשׁ,',
          'עַל כֵּן כָּל אִישׁ בְּיֵינוֹ יְקַדֵּשׁ,',
          'עַל שְׁתֵּי לֶחֶם יִבְצְעוּ תְמִימִים.'
        ],
        transliteration: [
          'Rishon hu le-mikra’ei kodesh,',
          'yom Shabbaton yom Shabbat kodesh,',
          'al ken kol ish be-yeino yekadesh,',
          'al shtei lechem yivtze’u temimim.'
        ],
        translation: [
          'Foremost it is among sacred convocations,',
          'a day of full rest, the holy Sabbath day.',
          'Therefore let each person sanctify it over wine,',
          'and break bread over two whole loaves.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'א',
        hebrew: [
          'אֱכֹל מַשְׁמַנִּים שְׁתֵה מַמְתַּקִּים,',
          'כִּי אֵל יִתֵּן לְכָל בּוֹ דְבֵקִים,',
          'בֶּגֶד לִלְבֹּשׁ לֶחֶם חֻקִּים,',
          'בָּשָׂר וְדָגִים וְכָל מַטְעַמִּים.'
        ],
        transliteration: [
          'Echol mashmanim, sheteh mamtakim,',
          'ki El yiten le-chol bo devekim,',
          'beged lilbosh, lechem chukim,',
          'basar ve-dagim ve-chol mat’amim.'
        ],
        translation: [
          'Partake of rich fare and drink sweet wine,',
          'for God provides for all who cleave to Him—',
          'garments to wear, allotted bread,',
          'savory dishes, fish, and every delicacy.'
        ]
      },
      {
        number: 5,
        acrosticLetter: 'ל',
        hebrew: [
          'לֹא תֶחְסַר כֹּל בּוֹ וְאָכַלְתָּ,',
          'וְשָׂבַעְתָּ וּבֵרַכְתָּ אֶת יְיָ אֱלֹהֶיךָ אֲשֶׁר אָהַבְתָּ,',
          'כִּי בֵרַכְךָ מִכָּל הָעַמִּים.'
        ],
        transliteration: [
          'Lo techsar kol bo, ve-achalta,',
          've-savata u-verachta et Adonai Eloheicha asher ahavta,',
          'ki verachcha mi-kol ha-amim.'
        ],
        translation: [
          'You shall lack nothing on it; you shall eat,',
          'be satisfied, and bless the Eternal your God whom you love,',
          'for He has blessed you above all peoples.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yom-zeh-mechubad-folk',
        title: 'Jubilant Circle Tune',
        tradition: 'Traditional Ashkenazi / Israeli',
        composerNote: 'Rhythmic, infectious melody beloved by children and large Shabbat tables.',
        tempoBpm: 122,
        timeSignature: '4/4',
        keySignature: 'D Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'A2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 3, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'dror-yikra',
    catalogNumber: 'ZEM. 09',
    title: 'Dror Yikra',
    hebrewTitle: 'דְּרוֹר יִקְרָא',
    englishSubtitle: 'He Will Proclaim Freedom',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['sephardic', 'yemenite', 'ashkenazi'],
    traditionLabel: 'Sephardic & Yemenite · Universal',
    author: 'Dunash ben Labrat',
    era: 'Mid-10th Century (c. 920–990)',
    origin: 'Fez & Córdoba (Andalusia)',
    language: 'Hebrew',
    acrostic: 'D-V-N-Sh (דּוּנָשׁ — Dunash)',
    meterNote: 'First quantitative Arabic-style poetic meter adapted into classical Hebrew verse',
    pullQuote: 'He will proclaim liberty to son and daughter, and guard you as the apple of His eye.',
    historyLead:
      'Written over a thousand years ago in Golden Age Spain by the pioneering grammarian and poet Dunash ben Labrat, Dror Yikra is one of the oldest surviving Hebrew table hymns.',
    historyBody: [
      'Born in Fez, trained in Baghdad under Saadia Gaon, and invited to Córdoba by the statesman Hasdai ibn Shaprut, Dunash revolutionized Hebrew poetry by adapting the quantitative syllable meters of Arabic verse to biblical Hebrew. Dror Yikra is his enduring masterpiece.',
      'Its opening line invokes the Jubilee proclamation of Leviticus ("Proclaim liberty throughout the land") while explicitly addressing both "ben im bat" (son together with daughter). Its acrostic spells D-V-N-Sh across the first four stanzas. Today it is sung to dozens of melodies—from crisp Yemenite drum rhythms to soaring Hassidic and Israeli folk settings.'
    ],
    tableCustom:
      'A centerpiece of Shabbat lunch across Yemenite, Sephardi, and Ashkenazi homes, often sung with rhythmic hand-clapping.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'ד',
        hebrew: [
          'דְּרוֹר יִקְרָא לְבֵן עִם בַּת,',
          'וְיִנְצָרְכֶם כְּמוֹ בָבַת,',
          'נְעִים שִׁמְכֶם וְלֹא יֻשְׁבַּת,',
          'שְׁבוּ וְנוּחוּ בְּיוֹם שַׁבָּת.'
        ],
        transliteration: [
          'Dror yikra le-ven im bat,',
          've-yintzorchem kemo vavat,',
          'ne’im shimchem ve-lo yushbat,',
          'shevu ve-nuchu be-yom Shabbat.'
        ],
        translation: [
          'He will proclaim liberty to son and daughter alike,',
          'and guard you as the apple of His eye.',
          'Pleasant is your name, never to cease—',
          'sit and find rest on the Sabbath day.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ו',
        hebrew: [
          'דְּרֹשׁ נָוִי וְאוּלָמִי,',
          'וְאוֹת יֶשַׁע עֲשֵׂה עִמִּי,',
          'נְטַע שׂוֹרֵק בְּתוֹךְ כַּרְמִי,',
          'שְׁעֵה שַׁוְעַת בְּנֵי עַמִּי.'
        ],
        transliteration: [
          'Derosh navi ve-ulami,',
          've-ot yesha aseh imi,',
          'neta sorek be-toch karmi,',
          'she’eh shav’at benei ami.'
        ],
        translation: [
          'Seek out my dwelling and sanctuary hall,',
          'and show me a sign of deliverance.',
          'Plant a choice vine within my vineyard,',
          'and heed the cry of the children of my people.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'נ',
        hebrew: [
          'אֱלֹהִים תֵּן בַּמִּדְבָּר הַר,',
          'הֲדַס שִׁטָּה בְּרוֹשׁ תִּדְהָר,',
          'וְלַמַּזְהִיר וְלַנִּזְהָר,',
          'שְׁלוֹמִים תֵּן כְּמֵי נָהָר.'
        ],
        transliteration: [
          'Elohim ten ba-midbar har,',
          'hadas shitah berosh tidhar,',
          've-la-mazhir ve-la-nizhar,',
          'shelomim ten ke-mei nahar.'
        ],
        translation: [
          'O God, plant upon the wilderness mountain',
          'myrtle, acacia, cypress, and elm;',
          'to teacher and student alike,',
          'grant peace flowing like the waters of a river.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'ש',
        hebrew: [
          'דֵּעָה חָכְמָה לְנַפְשֶׁךָ,',
          'וְהִיא כֶתֶר לְרֹאשֶׁךָ,',
          'נְצֹר מִצְוַת קְדוֹשֶׁךָ,',
          'שְׁמֹר שַׁבָּת קָדְשֶׁךָ.'
        ],
        transliteration: [
          'De’ah chochmah le-nafshecha,',
          've-hi cheter le-roshecha,',
          'netzor mitzvat kedoshecha,',
          'shemor Shabbat kodshecha.'
        ],
        translation: [
          'Seek wisdom for your very soul,',
          'for it shall be a crown upon your head.',
          'Keep the commandment of your Holy One:',
          'guard your sacred Sabbath day.'
        ]
      }
    ],
    melodies: [
      {
        id: 'dror-yikra-yemenite',
        title: 'Yemenite Rhythmic Classic',
        tradition: 'Yemenite / Israeli Folk Standard',
        composerNote: 'The iconic syncopated melody that carried Dunash’s 10th-century poem into modern Israeli life.',
        tempoBpm: 124,
        timeSignature: '4/4',
        keySignature: 'E Minor',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'E4', beats: 0.5, bass: 'E2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'B4', beats: 1 },
          { pitch: 'A4', beats: 0.5, bass: 'D2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 2, bass: 'E2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1.5, bass: 'E2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 2, bass: 'E2' }
        ]
      },
      {
        id: 'dror-yikra-ashkenazi',
        title: 'Lyrical Ashkenazi Setting',
        tradition: 'Eastern European Table Setting',
        composerNote: 'A warm, unhurried major-key melody highlighting the closing invitation to rest.',
        tempoBpm: 106,
        timeSignature: '4/4',
        keySignature: 'F Major',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'C5', beats: 1.5, bass: 'C3' },
          { pitch: 'Bb4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 2, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'F4', beats: 2, bass: 'F2' }
        ]
      }
    ]
  },
  {
    id: 'ki-eshmerah',
    catalogNumber: 'ZEM. 10',
    title: 'Ki Eshmerah Shabbat',
    hebrewTitle: 'כִּי אֶשְׁמְרָה שַׁבָּת',
    englishSubtitle: 'If I Guard the Shabbat',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['sephardic', 'yemenite', 'ashkenazi'],
    traditionLabel: 'Sephardic Origin · Universal',
    author: 'Rabbi Abraham ibn Ezra',
    era: '12th Century (1089–1167)',
    origin: 'Tudela, Spain (Composed in exile across Europe)',
    language: 'Hebrew',
    acrostic: 'A-V-R-H-M (אַבְרָהָם — Abraham)',
    meterNote: 'Five crisply metered stanzas framed by an unforgettable covenantal refrain',
    pullQuote: 'If I guard the Sabbath, God will guard me; it is an eternal sign between Him and me.',
    historyLead:
      'Authored by the wandering polymath, astronomer, and Torah commentator Rabbi Abraham ibn Ezra, Ki Eshmerah Shabbat captures the reciprocity of Shabbat in a single crystal-clear refrain.',
    historyBody: [
      'Ibn Ezra spent his final decades traveling across Italy, France, and England, composing lucid biblical commentaries and exquisite liturgical poetry. In this poem he distills the essence of Shabbat into mutual guardianship: as Israel protects the stillness of the seventh day, the seventh day protects Israel.',
      'Each stanza illuminates a facet of Shabbat discipline and joy—abstaining from weekday commerce and speech, resting from anxious business, studying Torah in tranquility, and honoring the day with warmth and generosity.'
    ],
    tableCustom:
      'Beloved across both Sephardi and Ashkenazi Shabbat afternoon tables; the refrain echoes Ahad Ha’am’s famous aphorism centuries later: "More than the Jews have kept Shabbat, Shabbat has kept the Jews."',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'כִּי אֶשְׁמְרָה שַׁבָּת אֵל יִשְׁמְרֵנִי,',
          'אוֹת הִיא לְעוֹלְמֵי עַד בֵּינוֹ וּבֵינִי.'
        ],
        transliteration: [
          'Ki eshmerah Shabbat, El yishmereni,',
          'ot hi le-olmei ad beino u-veini.'
        ],
        translation: [
          'If I guard the Sabbath, God will guard me;',
          'it is an everlasting sign between Him and me.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'א',
        hebrew: [
          'אָסוּר מְצֹא חֵפֶץ עֲשׂוֹת דְּרָכִים,',
          'גַּם מִלְּדַבֵּר בּוֹ דִּבְרֵי צְרָכִים,',
          'דִּבְרֵי סְחוֹרָה אוֹ דִּבְרֵי מְלָכִים,',
          'אֶהְגֶּה בְּתוֹרַת אֵל וּתְחַכְּמֵנִי.'
        ],
        transliteration: [
          'Asur metzo chefetz, asot derachim,',
          'gam mi-ledaber bo divrei tzerachim,',
          'divrei sechorah o divrei melachim,',
          'ehgeh be-Torat El u-techakemeni.'
        ],
        translation: [
          'Set aside weekday errands and journeys,',
          'and refrain from speaking of daily business,',
          'matters of commerce or affairs of state—',
          'I shall meditate on God’s Torah, and it will make me wise.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ב',
        hebrew: [
          'בּוֹ אֶמְצְאָה תָמִיד נֹפֶשׁ לְנַפְשִׁי,',
          'הִנֵּה לְדוֹר רִאשׁוֹן נָתַן קְדוֹשִׁי,',
          'מוֹפֵת בְּתֵת לֶחֶם מִשְׁנֶה בַּשִּׁשִּׁי,',
          'כָּכָה בְּכָל שִׁשִּׁי יַכְפִּיל מְזוֹנִי.'
        ],
        transliteration: [
          'Bo emtze’ah tamid nofesh le-nafshi,',
          'hineh le-dor rishon natan kedoshi,',
          'mofet be-tet lechem mishneh ba-shishi,',
          'kachah be-chol shishi yachpil mezoni.'
        ],
        translation: [
          'In it I always discover restoration for my soul.',
          'Behold, to the first generation my Holy One gave',
          'a wonder—a double portion of bread on the sixth day;',
          'so too every Friday He doubles my sustenance.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'ר',
        hebrew: [
          'רָשַׁם בְּדַת הָאֵל חֹק אֶל סְגָנָיו,',
          'בּוֹ לַעֲרֹךְ לֶחֶם פָּנִים לְפָנָיו,',
          'עַל כֵּן לְהִתְעַנּוֹת בּוֹ עַל פִּי נְבוֹנָיו,',
          'אָסוּר לְבַד מִיּוֹם כִּפּוּר עֲוֹנִי.'
        ],
        transliteration: [
          'Rasham be-dat ha-El chok el seganav,',
          'bo la’aroch lechem panim lefanav,',
          'al ken le-hit’anot bo al pi nevonav,',
          'asur levad mi-yom kipur avoni.'
        ],
        translation: [
          'He inscribed in Divine law a statute for His priests',
          'to set out the showbread before Him on this day;',
          'therefore, by the word of His sages, fasting on Shabbat',
          'is forbidden—save on the Day of Atonement.'
        ]
      },
      {
        number: 5,
        acrosticLetter: 'ה',
        hebrew: [
          'הוּא יוֹם מְכֻבָּד הוּא יוֹם תַּעֲנוּגִים,',
          'לֶחֶם וְיַיִן טוֹב בָּשָׂר וְדָגִים,',
          'הַמִּתְאַבְּלִים בּוֹ אָחוֹר נְסוֹגִים,',
          'כִּי יוֹם שְׂמָחוֹת הוּא וַיְשַׂמְּחֵנִי.'
        ],
        transliteration: [
          'Hu yom mechubad, hu yom ta’anugim,',
          'lechem ve-yayin tov, basar ve-dagim,',
          'ha-mit’ablim bo achor nesogim,',
          'ki yom semachot hu va-yesamecheni.'
        ],
        translation: [
          'It is a day of honor, a day of delights—',
          'bread and fine wine, festive fare and fish.',
          'Those who would mourn turn sorrow away,',
          'for it is a day of gladness, and it fills me with joy.'
        ]
      }
    ],
    melodies: [
      {
        id: 'ki-eshmerah-sephardic',
        title: 'Andalusian Lyrical Air',
        tradition: 'Sephardi / Jerusalem Tradition',
        composerNote: 'Graceful, contemplative Iberian melody honoring Ibn Ezra’s Spanish heritage.',
        tempoBpm: 98,
        timeSignature: '4/4',
        keySignature: 'A Minor',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 2, bass: 'E2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' }
        ]
      }
    ]
  },
  {
    id: 'yom-shabbaton',
    catalogNumber: 'ZEM. 11',
    title: 'Yom Shabbaton',
    hebrewTitle: 'יוֹם שַׁבָּתוֹן',
    englishSubtitle: 'A Day of Rest Not to Be Forgotten',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['sephardic', 'ashkenazi'],
    traditionLabel: 'Sephardic Origin · Universal',
    author: 'Rabbi Yehudah Halevi',
    era: 'Early 12th Century (c. 1075–1141)',
    origin: 'Toledo & Córdoba, Spain',
    language: 'Hebrew',
    acrostic: 'Y-H-V-D-H (יְהוּדָה — Yehudah)',
    meterNote: 'Five delicate stanzas with the haunting metaphor of Noah’s dove finding rest',
    pullQuote: 'A day of rest not to be forgotten; its remembrance is like a pleasing fragrance—the dove found repose upon it.',
    historyLead:
      'Composed by Rabbi Yehudah Halevi, the towering poet-philosopher of medieval Spain, Yom Shabbaton imagines the Sabbath as the olive-crowned landing place where the weary dove finally folds its wings.',
    historyBody: [
      'Blending biblical echoes of Noah’s dove (Genesis 8) with Isaiah’s promise of renewal for the exhausted ("ve-sham yanuchu yegi’ei choach"), Halevi creates one of the most tender poems in the entire Hebrew liturgical canon.',
      'The first letters of the five stanzas spell out Y-H-V-D-H (Yehudah). Rather than dwelling on feast dishes, Halevi lifts the listener’s gaze toward memory, Sinai, and the serenity of a spirit returning home.'
    ],
    tableCustom:
      'Often sung gently during the quieter second half of Shabbat lunch or early afternoon.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'י',
        hebrew: [
          'יוֹם שַׁבָּתוֹן אֵין לִשְׁכֹּחַ,',
          'זִכְרוֹ כְּרֵיחַ הַנִּיחֹחַ,',
          'יוֹנָה מָצְאָה בוֹ מָנוֹחַ,',
          'וְשָׁם יָנוּחוּ יְגִיעֵי כֹחַ.'
        ],
        transliteration: [
          'Yom Shabbaton ein lishko’ach,',
          'zichro ke-rei’ach ha-nicho’ach,',
          'yonah matz’ah vo mano’ach,',
          've-sham yanuchu yegi’ei cho’ach.'
        ],
        translation: [
          'A day of rest not to be forgotten,',
          'its memory is like a soothing fragrance;',
          'the dove discovered repose upon it,',
          'and there the weary of strength find rest.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ה',
        hebrew: [
          'הַיּוֹם נִכְבָּד לִבְנֵי אֱמוּנִים,',
          'זְהִירִים לְשָׁמְרוֹ אָבוֹת וּבָנִים,',
          'חָקוּק בִּשְׁנֵי לוּחוֹת אֲבָנִים,',
          'מֵרֹב אוֹנִים וְאַמִּיץ כֹּחַ.'
        ],
        transliteration: [
          'Ha-yom nichbad li-venei emunim,',
          'zehirin le-shamro avot u-vanim,',
          'chakuk bi-shenei luchot avanim,',
          'me-rov onim ve-amitz ko’ach.'
        ],
        translation: [
          'This day is cherished by the faithful,',
          'carefully guarded by parents and children,',
          'engraved upon the two tablets of stone',
          'by the One abundant in might and steadfast in power.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ו',
        hebrew: [
          'וּבָאוּ כֻלָּם בִּבְרִית יַחַד,',
          'נַעֲשֶׂה וְנִשְׁמַע אָמְרוּ כְּאֶחָד,',
          'וּפָתְחוּ וְעָנוּ יְיָ אֶחָד,',
          'בָּרוּךְ הַנּוֹתֵן לַיָּעֵף כֹּחַ.'
        ],
        transliteration: [
          'U-va’u chulam bi-verit yachad,',
          'na’aseh ve-nishma amru ke-echad,',
          'u-fatchu ve-anu Adonai echad,',
          'Baruch ha-noten la-ya’ef ko’ach.'
        ],
        translation: [
          'They all entered the covenant together;',
          '“We will do and we will listen,” they spoke as one,',
          'and opened their lips to declare: the Eternal is One—',
          'blessed is He who grants strength to the weary.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'ד',
        hebrew: [
          'דִּבֶּר בְּקָדְשׁוֹ בְּהַר הַמּוֹר,',
          'יוֹם הַשְּׁבִיעִי זָכוֹר וְשָׁמוֹר,',
          'וְכָל פִּקּוּדָיו יַחַד לִגְמוֹר,',
          'חַזֵּק מָתְנַיִם וְאַמֵּץ כֹּחַ.'
        ],
        transliteration: [
          'Diber be-kodsho be-har ha-mor,',
          'yom ha-shevi’i zachor ve-shamor,',
          've-chol pikudav yachad ligmor,',
          'chazek motnayim ve-ametz ko’ach.'
        ],
        translation: [
          'He spoke in His holiness on the mountain of myrrh:',
          'Remember and guard the seventh day,',
          'and fulfill all its precepts together—',
          'gird your resolve and summon your strength.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yom-shabbaton-serene',
        title: 'Serene Dove Melody',
        tradition: 'Classical Sephardi / Modern Choral',
        composerNote: 'Gentle flowing phrasing evoking the quiet wings of the dove finding rest.',
        tempoBpm: 94,
        timeSignature: '3/4',
        keySignature: 'G Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'Bb4', beats: 2, bass: 'Eb2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 3, bass: 'G2' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'C5', beats: 2, bass: 'C3' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 2, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'Eb2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 3, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'yedid-nefesh',
    catalogNumber: 'ZEM. 12',
    title: 'Yedid Nefesh',
    hebrewTitle: 'יְדִיד נֶפֶשׁ',
    englishSubtitle: 'Beloved of the Soul',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['sephardic', 'ashkenazi'],
    traditionLabel: 'Sephardic / Safed · Universal',
    author: 'Rabbi Elazar Azikri',
    era: 'Late 16th Century (Published 1601)',
    origin: 'Safed, Land of Israel',
    language: 'Hebrew',
    acrostic: 'Y-H-V-H (י-ה-ו-ה — The Divine Name)',
    meterNote: 'Four ecstatic stanzas of intimate spiritual longing',
    pullQuote: 'Beloved of the soul, compassionate Parent, draw Your servant to Your will.',
    historyLead:
      'Composed in sixteenth-century Safed by the mystic Rabbi Elazar Azikri and printed in his devotional treatise Sefer Charedim, Yedid Nefesh is the supreme love song of Shabbat twilight.',
    historyBody: [
      'Azikri was a contemporary of the Arizal and Rabbi Shlomo Alkabetz in the hillside city of Safed. In Yedid Nefesh, the human soul speaks directly to the Divine with unguarded tenderness—yearning to "run like a swift deer," declaring itself "lovesick for Your love" in the imagery of Song of Songs.',
      'The opening letters of the four stanzas spell out the four-letter Divine Name (Yod, Heh, Vav, Heh). While many synagogues also chant it at the threshold of Kabbalat Shabbat, its quiet twilight mood has made it the quintessential anthem of Seudah Shlishit as dusk gathers.'
    ],
    tableCustom:
      'Sung slowly as twilight deepens during Seudah Shlishit (the Third Meal), often with voices softening into harmony.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'י',
        hebrew: [
          'יְדִיד נֶפֶשׁ אָב הָרַחֲמָן,',
          'מְשֹׁךְ עַבְדָּךְ אֶל רְצוֹנָךְ,',
          'יָרוּץ עַבְדָּךְ כְּמוֹ אַיָּל,',
          'יִשְׁתַּחֲוֶה אֶל מוּל הֲדָרָךְ.',
          'יֶעֱרַב לוֹ יְדִידוּתָךְ,',
          'מִנֹּפֶת צוּף וְכָל טָעַם.'
        ],
        transliteration: [
          'Yedid nefesh, Av ha-rachaman,',
          'meshoch avdach el retzonach,',
          'yarutz avdach kemo ayal,',
          'yishtachaveh el mul hadarach.',
          'Ye’erav lo yedidutach,',
          'mi-nofet tzuf ve-chol ta’am.'
        ],
        translation: [
          'Beloved of the soul, compassionate Father,',
          'draw Your servant toward Your will.',
          'Your servant will run like a swift deer',
          'and bow before Your majesty.',
          'Sweeter to them is Your friendship',
          'than dripping honeycomb and every savor.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ה',
        hebrew: [
          'הָדוּר נָאֶה זִיו הָעוֹלָם,',
          'נַפְשִׁי חוֹלַת אַהֲבָתָךְ,',
          'אָנָּא אֵל נָא רְפָא נָא לָהּ,',
          'בְּהַרְאוֹת לָהּ נֹעַם זִיוָךְ.',
          'אָז תִּתְחַזֵּק וְתִתְרַפֵּא,',
          'וְהָיְתָה לָךְ שִׂמְחַת עוֹלָם.'
        ],
        transliteration: [
          'Hadur na’eh ziv ha-olam,',
          'nafshi cholat ahavatach,',
          'ana El na refa na lah,',
          'be-har’ot lah no’am zivach.',
          'Az titchazek ve-titrapeh,',
          've-haytah lach simchat olam.'
        ],
        translation: [
          'Splendid, radiant beauty of the universe,',
          'my soul is lovesick for Your love.',
          'Please, O God, heal her now',
          'by revealing to her the sweetness of Your radiance;',
          'then she will grow strong and be healed,',
          'and eternal joy shall be hers.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ו',
        hebrew: [
          'וָתִיק יֶהֱמוּ נָא רַחֲמֶיךָ,',
          'וְחוּסָה נָּא עַל בֵּן אֲהוּבָךְ,',
          'כִּי זֶה כַּמָּה נִכְסֹף נִכְסַפְתִּי,',
          'לִרְאוֹת מְהֵרָה בְּתִפְאֶרֶת עֻזָּךְ.',
          'אֵלֶּה חָמְדָה לִבִּי,',
          'וְחוּסָה נָּא וְאַל תִּתְעַלָּם.'
        ],
        transliteration: [
          'Vatik, yehemu na rachameicha,',
          've-chusah na al ben ahuvach,',
          'ki zeh kamah nichsof nichsafti,',
          'li-r’ot meherah be-tif’eret uzach.',
          'Eleh chamedah libi,',
          've-chusah na ve-al tit’alam.'
        ],
        translation: [
          'Eternal One, let Your compassion stir,',
          'and look with mercy on Your beloved child;',
          'for how long have I yearned with deep longing',
          'to behold swiftly the splendor of Your strength.',
          'These things my heart desires—',
          'have pity, and do not turn away.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'ה',
        hebrew: [
          'הִגָּלֵה נָא וּפְרֹשׂ חֲבִיבִי עָלַי,',
          'אֶת סֻכַּת שְׁלוֹמָךְ,',
          'תָּאִיר אֶרֶץ מִכְּבוֹדָךְ,',
          'נָגִילָה וְנִשְׂמְחָה בָּךְ.',
          'מַהֵר אָהוּב כִּי בָא מוֹעֵד,',
          'וְחָנֵּנוּ כִּימֵי עוֹלָם.'
        ],
        transliteration: [
          'Higaleh na u-feros chavivi alai,',
          'et sukat shelomach,',
          'ta’ir eretz mi-kevodach,',
          'nagilah ve-nismechah bach.',
          'Maher ahuv ki va mo’ed,',
          've-chanenu ki-yemei olam.'
        ],
        translation: [
          'Reveal Yourself, my Beloved, and spread over me',
          'the shelter of Your peace.',
          'Let the earth shine with Your glory;',
          'we shall exult and rejoice in You.',
          'Hasten, Beloved, for the appointed hour has come,',
          'and be gracious to us as in days of old.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yedid-nefesh-zweig',
        title: 'Zweig / Sarah Zweig Classic',
        tradition: 'Modern Israeli & Worldwide Standard',
        composerNote: 'Composed in 1970 by Ehud & Sarah Zweig; its tender waltz became the signature melody of Shabbat dusk.',
        tempoBpm: 88,
        timeSignature: '3/4',
        keySignature: 'D Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1 },
          { pitch: 'A4', beats: 1 },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'F4', beats: 1.5, bass: 'D2' },
          { pitch: 'E4', beats: 0.5 },
          { pitch: 'D4', beats: 1 },
          { pitch: 'E4', beats: 2, bass: 'A2' },
          { pitch: 'R', beats: 1 },
          { pitch: 'F4', beats: 1, bass: 'Bb2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'A4', beats: 1 },
          { pitch: 'Bb4', beats: 2, bass: 'G2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'G4', beats: 1.5, bass: 'C3' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'E4', beats: 1 },
          { pitch: 'D4', beats: 3, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'mizmor-ledavid',
    catalogNumber: 'ZEM. 13',
    title: 'Mizmor LeDavid',
    hebrewTitle: 'מִזְמוֹר לְדָוִד',
    englishSubtitle: 'Psalm 23 — The Lord Is My Shepherd',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['ashkenazi', 'sephardic', 'yemenite'],
    traditionLabel: 'Universal',
    author: 'King David (Book of Psalms 23)',
    era: 'Biblical Period',
    origin: 'Jerusalem',
    language: 'Hebrew',
    meterNote: 'Six lyric biblical verses of pastoral serenity and quiet trust',
    pullQuote: 'You prepare a table before me... my cup overflows.',
    historyLead:
      'Set at the twilight table of Seudah Shlishit, Psalm 23 bridges the warmth of Shabbat peace with the approaching uncertainty of the six weekday days ahead.',
    historyBody: [
      'Traditional commentators note that the Hebrew text of Psalm 23 contains fifty-seven words, culminating in the image of a banquet table prepared in the presence of adversity and an overflowing cup of grace.',
      'As shadows lengthen late on Saturday afternoon, chanting "Gam ki elech be-gei tzalmavet lo ira ra" (Even when I walk through the valley of deepest shadow, I fear no harm) reassures the soul that the companionship of Shabbat walks with us back into the week.'
    ],
    tableCustom:
      'Chanted slowly in the gathering dusk of Seudah Shlishit, often to the soulful Ben Zion Shenker melody.',
    stanzas: [
      {
        number: 1,
        hebrew: [
          'מִזְמוֹר לְדָוִד, יְיָ רֹעִי לֹא אֶחְסָר.',
          'בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי, עַל מֵי מְנֻחוֹת יְנַהֲלֵנִי.'
        ],
        transliteration: [
          'Mizmor le-David: Adonai ro’i, lo echsar.',
          'Bi-ne’ot deshe yarbitzeni, al mei menuchot yenahaleni.'
        ],
        translation: [
          'A Psalm of David: The Eternal is my shepherd; I shall not want.',
          'In green pastures He lets me lie down; beside still waters He guides me.'
        ]
      },
      {
        number: 2,
        hebrew: [
          'נַפְשִׁי יְשׁוֹבֵב, יַנְחֵנִי בְמַעְגְּלֵי צֶדֶק לְמַעַן שְׁמוֹ.',
          'גַּם כִּי אֵלֵךְ בְּגֵיא צַלְמָוֶת לֹא אִירָא רָע כִּי אַתָּה עִמָּדִי,',
          'שִׁבְטְךָ וּמִשְׁעַנְתֶּךָ הֵמָּה יְנַחֲמֻנִי.'
        ],
        transliteration: [
          'Nafshi yeshovev, yancheni ve-maglei tzedek le-ma’an shemo.',
          'Gam ki elech be-gei tzalmavet lo ira ra ki Atah imadi;',
          'shivtecha u-mish’antecha hemah yenachamuni.'
        ],
        translation: [
          'He restores my soul and leads me in paths of righteousness for His name’s sake.',
          'Even though I walk through the valley of deep shadow, I fear no evil, for You are with me;',
          'Your rod and Your staff—they comfort me.'
        ]
      },
      {
        number: 3,
        hebrew: [
          'תַּעֲרֹךְ לְפָנַי שֻׁלְחָן נֶגֶד צֹרְרָי,',
          'דִּשַּׁנְתָּ בַשֶּׁמֶן רֹאשִׁי כּוֹסִי רְוָיָה.',
          'אַךְ טוֹב וָחֶסֶד יִרְדְּפוּנִי כָּל יְמֵי חַיָּי,',
          'וְשַׁבְתִּי בְּבֵית יְיָ לְאֹרֶךְ יָמִים.'
        ],
        transliteration: [
          'Ta’aroch lefanai shulchan neged tzorerai,',
          'dishanta va-shemen roshi, kosi revayah.',
          'Ach tov va-chesed yirdefuni kol yemei chayai,',
          've-shavti be-veit Adonai le-orech yamim.'
        ],
        translation: [
          'You set a table before me in the presence of my adversaries;',
          'You anoint my head with oil; my cup overflows.',
          'Surely goodness and lovingkindness shall pursue me all the days of my life,',
          'and I shall dwell in the house of the Eternal for length of days.'
        ]
      }
    ],
    melodies: [
      {
        id: 'mizmor-ledavid-twilight',
        title: 'Twilight Yearning Niggun',
        tradition: 'Modzitzer / Seudah Shlishit Classic',
        composerNote: 'A meditative minor-key chant made for unlit twilight rooms at the close of Shabbat.',
        tempoBpm: 78,
        timeSignature: '4/4',
        keySignature: 'C Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'C4', beats: 1, bass: 'C2' },
          { pitch: 'Eb4', beats: 1, bass: 'C2' },
          { pitch: 'G4', beats: 1.5, bass: 'G2' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'Eb4', beats: 1, bass: 'Ab2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 2, bass: 'C2' },
          { pitch: 'G4', beats: 1, bass: 'Eb2' },
          { pitch: 'Ab4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1.5, bass: 'G2' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'Eb4', beats: 1, bass: 'C2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 2, bass: 'C2' }
        ]
      }
    ]
  },
  {
    id: 'bnei-heichala',
    catalogNumber: 'ZEM. 14',
    title: 'Bnei Heichala',
    hebrewTitle: 'בְּנֵי הֵיכָלָא',
    englishSubtitle: 'Children of the King’s Palace',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['ashkenazi', 'sephardic'],
    traditionLabel: 'Safed / Kabbalistic',
    author: 'Rabbi Isaac Luria (The Arizal)',
    era: 'Mid-16th Century (1534–1572)',
    origin: 'Safed, Land of Israel',
    language: 'Aramaic',
    acrostic: 'Y-Tz-Ch-K L-V-R-Y-A (Hidden signature across the Arizal’s trilogy)',
    meterNote: 'Mystical Aramaic hymn completing the Arizal’s trilogy for the three Shabbat meals',
    pullQuote: 'Children of the sanctuary who yearn to behold the radiance of the Eternal—gather here at the King’s table.',
    historyLead:
      'The third and final hymn in Rabbi Isaac Luria’s famed Aramaic trilogy (alongside Azamer BiShvachin for Friday night and Asader LiSeudata for Shabbat morning), Bnei Heichala invites all seated at the third meal into the innermost chamber of the King.',
    historyBody: [
      'Known in Kabbalah as Ra’ava de-Ra’avin ("the Will of Wills"), the late afternoon hour of Seudah Shlishit is regarded as the peak of spiritual intimacy—a moment when earthly appetite fades and pure longing takes over.',
      'The Arizal addresses those gathered around the twilight table as "bnei heichala" (inhabitants of the palace), urging them to banish harsh judgment and draw down pure compassion before the extra Sabbath soul departs.'
    ],
    tableCustom:
      'Sung softly in Chassidic and Kabbalistic circles during Seudah Shlishit as the sun sets.',
    stanzas: [
      {
        number: 1,
        hebrew: [
          'בְּנֵי הֵיכָלָא דִּכְסִיפִין,',
          'לְמֶחֱזֵי זִיו דִּזְעֵיר אַנְפִּין,',
          'יְהוֹן הָכָא בְּהַאי תַּכָּא,',
          'דְּבֵהּ מַלְכָּא בְּגִלּוּפִין.'
        ],
        transliteration: [
          'Bnei heichala di-chesifin,',
          'le-mechezei ziv di-ze’eir anpin,',
          'yehon hacha be-hai taka,',
          'de-veh malka be-gilufin.'
        ],
        translation: [
          'Children of the King’s palace who yearn',
          'to behold the radiance of the Divine Countenance:',
          'be present here at this table,',
          'where the Sovereign’s presence is engraved.'
        ]
      },
      {
        number: 2,
        hebrew: [
          'צְבוּ לַחֲדָא בְּהַאי וַעֲדָא,',
          'בְּגוֹ עִירִין וְכָל גַּדְפִין,',
          'חֲדוּ הַשְׁתָּא בְּהַאי שַׁעְתָּא,',
          'דְּבֵהּ רַעֲוָא וְלֵית זַעֲפִין.'
        ],
        transliteration: [
          'Tzevu la-chada be-hai va’ada,',
          'be-go irin ve-chol gadfin,',
          'chadu hashta be-hai sha’ata,',
          'de-veh ra’ava ve-leit za’afin.'
        ],
        translation: [
          'Delight together in this gathering',
          'amidst the winged celestial watchers;',
          'rejoice now in this twilight hour,',
          'when pure favor reigns and no harshness remains.'
        ]
      },
      {
        number: 3,
        hebrew: [
          'קְרִיבוּ לִי חֲזוּ חֵילִי,',
          'דְּלֵית דִּינִין דְּתַקִּיפִין,',
          'לְבַר נַטְלִין וְלָא עָאלִין,',
          'הֲנֵי כַלְבִּין דְּחַצִּיפִין.'
        ],
        transliteration: [
          'Kerivu li, chazu cheili,',
          'de-leit dinin de-takifin,',
          'le-var natlin ve-la alin,',
          'hanei chalbin de-chatzifin.'
        ],
        translation: [
          'Draw near to me and witness my strength,',
          'for severe decrees have no dominion here;',
          'they withdraw outside and cannot enter—',
          'those fierce forces of judgment are kept at bay.'
        ]
      }
    ],
    melodies: [
      {
        id: 'bnei-heichala-chassidic',
        title: 'Safed Mystical Niggun',
        tradition: 'Chassidic Dusk Niggun',
        composerNote: 'Slow, resonant melody with deep sustained bass fifths suited for twilight meditation.',
        tempoBpm: 72,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'A2' },
          { pitch: 'E4', beats: 1 },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 2, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'eliyahu-hanavi',
    catalogNumber: 'ZEM. 15',
    title: 'Eliyahu HaNavi',
    hebrewTitle: 'אֵלִיָּהוּ הַנָּבִיא',
    englishSubtitle: 'Elijah the Prophet',
    meal: 'motzaei-shabbat',
    mealLabel: 'Motza’ei Shabbat',
    traditions: ['ashkenazi'],
    traditionLabel: 'Ashkenazi',
    author: 'Medieval Ashkenazi Folk Liturgy',
    era: '13th–14th Century',
    origin: 'Ashkenaz (Germany & Northern France)',
    language: 'Hebrew',
    acrostic: 'Full Alphabetical Acrostic in extended versions',
    meterNote: 'Beloved brief opening refrain sung immediately after Havdalah',
    pullQuote: 'Elijah the Prophet, Elijah the Tishbite—may he come swiftly in our days with tidings of redemption.',
    historyLead:
      'As the braided Havdalah candle is extinguished in the overflowing wine, voices rise immediately with Eliyahu HaNavi—turning the bittersweet farewell to Shabbat into bright hope for the week ahead.',
    historyBody: [
      'Why invoke the Prophet Elijah at the close of Shabbat? A midrashic tradition teaches that Elijah cannot herald the Messianic era on Shabbat itself lest people be troubled by travel; therefore, the very first moment he could arrive is Saturday night as the stars appear.',
      'Over centuries, the short four-line chorus became one of the first Hebrew melodies Jewish children memorize—carrying the lingering scent of besamim (spices) into the new week.'
    ],
    tableCustom:
      'Sung exuberantly right after Havdalah and throughout the Melaveh Malkah (escorting the Sabbath Queen) meal on Saturday night.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'אֵלִיָּהוּ הַנָּבִיא, אֵלִיָּהוּ הַתִּשְׁבִּי,',
          'אֵלִיָּהוּ הַגִּלְעָדִי.',
          'בִּמְהֵרָה בְיָמֵינוּ יָבוֹא אֵלֵינוּ,',
          'עִם מָשִׁיחַ בֶּן דָּוִד.'
        ],
        transliteration: [
          'Eliyahu ha-navi, Eliyahu ha-Tishbi,',
          'Eliyahu ha-Gil’adi.',
          'Bi-meherah ve-yameinu yavo eleinu,',
          'im Mashiach ben David.'
        ],
        translation: [
          'Elijah the Prophet, Elijah the Tishbite,',
          'Elijah of Gilead—',
          'speedily, in our days, may he come to us',
          'with the Messiah, child of David.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'א',
        hebrew: [
          'אִישׁ אֲשֶׁר קִנֵּא לְשֵׁם הָאֵל,',
          'אִישׁ בֻּשַּׂר שָׁלוֹם עַל יַד יְקוּתִיאֵל,',
          'אִישׁ גָּשׁ וַיְכַפֵּר עַל בְּנֵי יִשְׂרָאֵל.',
          'אֵלִיָּהוּ הַנָּבִיא...'
        ],
        transliteration: [
          'Ish asher kinei le-shem ha-El,',
          'ish busar shalom al yad Yekuti’el,',
          'ish gash va-yechaper al benei Yisrael.',
          'Eliyahu ha-navi...'
        ],
        translation: [
          'The prophet zealous for the name of God,',
          'heralded with a covenant of peace by Moses,',
          'who stepped forward in devotion for the children of Israel.',
          'Elijah the Prophet...'
        ]
      }
    ],
    melodies: [
      {
        id: 'eliyahu-classic',
        title: 'Classic Havdalah Melody',
        tradition: 'Universal Ashkenazi / Folk',
        composerNote: 'Warm, swaying minor-key tune sung around the fading Havdalah candle worldwide.',
        tempoBpm: 100,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 2, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 3, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'hamavdil',
    catalogNumber: 'ZEM. 16',
    title: 'HaMavdil Bein Kodesh LeChol',
    hebrewTitle: 'הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל',
    englishSubtitle: 'He Who Distinguishes Between Sacred and Mundane',
    meal: 'motzaei-shabbat',
    mealLabel: 'Motza’ei Shabbat',
    traditions: ['sephardic', 'ashkenazi'],
    traditionLabel: 'Sephardic Origin · Universal',
    author: 'Rabbi Isaac ben Judah ibn Ghayyat (or Isaac HaKatan)',
    era: '11th Century',
    origin: 'Lucena, Spain',
    language: 'Hebrew',
    acrostic: 'Y-Tz-Ch-K Ha-Katan (יִצְחָק הַקָּטָן — Isaac the Small)',
    meterNote: 'Originally a Yom Kippur Ne’ilah poem adapted into the beloved Saturday night Havdalah hymn',
    pullQuote: 'He who distinguishes between sacred and weekday—may He forgive our missteps and multiply our blessings like the sands and stars.',
    historyLead:
      'Composed originally for the closing Ne’ilah service of Yom Kippur in eleventh-century Spain, HaMavdil migrated naturally to Saturday night, where every week concludes with the same tender boundary between holiness and ordinary time.',
    historyBody: [
      'Attributed to the Spanish scholar-poet Isaac ibn Ghayyat (or an eleventh-century namesake signed "Isaac HaKatan"), the poem draws vivid nocturnal imagery: the passing day fades like a palm tree’s shadow, the watchman calls out "Morning comes, and also night," and the singer prays for a good week filled with peace and sustenance.',
      'Its closing blessing—"Shavua tov!" (A good week!)—is exchanged between family and friends as the Havdalah flame goes out.'
    ],
    tableCustom:
      'Sung immediately following Eliyahu HaNavi after Havdalah, ushering in the new week with wishes of "Shavua Tov."',
    stanzas: [
      {
        number: 1,
        label: 'Opening & Refrain',
        isRefrain: true,
        hebrew: [
          'הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל,',
          'חַטֹּאתֵינוּ הוּא יִמְחוֹל,',
          'זַרְעֵנוּ וְכַסְפֵּנוּ יַרְבֶּה כַּחוֹל,',
          'וְכַכּוֹכָבִים בַּלָּיְלָה.'
        ],
        transliteration: [
          'Ha-mavdil bein kodesh le-chol,',
          'chatoteinu Hu yimchol,',
          'zar’enu ve-chaspenu yarbeh ka-chol,',
          've-cha-kochavim ba-lailah.'
        ],
        translation: [
          'He who distinguishes between sacred and mundane,',
          'may He pardon our shortcomings,',
          'and multiply our offspring and livelihood like the sand,',
          'and like the stars of the night.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'י',
        hebrew: [
          'יוֹם פָּנָה כְּצֵל תֹּמֶר,',
          'אֶקְרָא לָאֵל עָלַי גֹּמֵר,',
          'אָמַר שׁוֹמֵר אָתָא בֹקֶר,',
          'וְגַם לָיְלָה.'
        ],
        transliteration: [
          'Yom panah ke-tzel tomer,',
          'ekra la-El alai gomer,',
          'amar shomer: ata voker',
          've-gam lailah.'
        ],
        translation: [
          'The day has turned like the shadow of a palm tree;',
          'I call to God who fulfills His purpose for me.',
          'The watchman calls out: “Morning is coming,',
          'and also the night.”'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'צ',
        hebrew: [
          'צִדְקָתְךָ כְּהַר תָּבוֹר,',
          'עַל חֲטָאַי עֲבֹר תַּעֲבוֹר,',
          'כְּיוֹם אֶתְמוֹל כִּי יַעֲבוֹר,',
          'וְאַשְׁמוּרָה בַּלָּיְלָה.'
        ],
        transliteration: [
          'Tzidkatcha ke-har Tavor,',
          'al chata’ai avor ta’avor,',
          'ke-yom etmol ki ya’avor,',
          've-ashmurah ba-lailah.'
        ],
        translation: [
          'Your righteousness towers like Mount Tabor;',
          'pass gently over my failings,',
          'like yesterday once it has passed,',
          'and like a single watch in the night.'
        ]
      },
      {
        number: 4,
        label: 'Shavua Tov',
        hebrew: [
          'שָׁבוּעַ טוֹב, שָׁבוּעַ טוֹב!',
          'שָׁבוּעַ שֶׁל שָׁלוֹם וְשִׂמְחָה.'
        ],
        transliteration: [
          'Shavua tov, shavua tov!',
          'Shavua shel shalom ve-simchah.'
        ],
        translation: [
          'A good week, a blessed week!',
          'A week of peace and gladness.'
        ]
      }
    ],
    melodies: [
      {
        id: 'hamavdil-classic',
        title: 'Classic Havdalah Farewell',
        tradition: 'Ashkenazi / Universal Havdalah',
        composerNote: 'Bittersweet yet hopeful melody transitioning from Shabbat stillness into Shavua Tov.',
        tempoBpm: 96,
        timeSignature: '4/4',
        keySignature: 'E Minor',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'B4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'D#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 2, bass: 'E2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 3, bass: 'E2' }
        ]
      }
    ]
  }
];

export const TABLE_LITURGY_BLOCKS: LiturgyBlock[] = [
  {
    id: 'kiddush-friday',
    title: 'Friday Night Kiddush',
    hebrewTitle: 'קִדּוּשׁ לְלֵיל שַׁבָּת',
    mealLabel: 'Friday Evening',
    hebrew: [
      'יוֹם הַשִּׁשִּׁי. וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל צְבָאָם. וַיְכַל אֱלֹהִים בַּיּוֹם הַשְּׁבִיעִי מְלַאכְתּוֹ אֲשֶׁר עָשָׂה, וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי מִכָּל מְלַאכְתּוֹ אֲשֶׁר עָשָׂה. וַיְבָרֶךְ אֱלֹהִים אֶת יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אֹתוֹ, כִּי בוֹ שָׁבַת מִכָּל מְלַאכְתּוֹ אֲשֶׁר בָּרָא אֱלֹהִים לַעֲשׂוֹת.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית... בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת.'
    ],
    transliteration: [
      'Yom ha-shishi. Va-yechulu ha-shamayim ve-ha-aretz ve-chol tzeva’am. Va-yechal Elohim ba-yom ha-shevi’i melachto asher asah, va-yishbot ba-yom ha-shevi’i mi-kol melachto asher asah. Va-yevarech Elohim et yom ha-shevi’i va-yekadesh oto, ki vo shavat mi-kol melachto asher bara Elohim la’asot.',
      'Baruch atah Adonai Eloheinu melech ha-olam, borei peri ha-gafen.',
      'Baruch atah Adonai Eloheinu melech ha-olam, asher kideshanu be-mitzvotav ve-ratzah vanu, ve-Shabbat kodsho be-ahavah u-ve-ratzon hinchilanu, zikaron le-ma’aseh vereishit... Baruch atah Adonai, mekadesh ha-Shabbat.'
    ],
    translation: [
      'The sixth day. Thus the heavens and the earth were finished, and all their array. On the seventh day God completed the work He had done, and rested on the seventh day from all His work. God blessed the seventh day and declared it holy, for on it He ceased from all the work of creation.',
      'Blessed are You, Eternal our God, Sovereign of the universe, Creator of the fruit of the vine.',
      'Blessed are You, Eternal our God, Sovereign of the universe, who has sanctified us with commandments, favored us, and in love and grace bequeathed to us His holy Sabbath as a remembrance of Creation... Blessed are You, Eternal, who sanctifies the Sabbath.'
    ]
  },
  {
    id: 'motzi-blessings',
    title: 'Netilat Yadayim & HaMotzi',
    hebrewTitle: 'נְטִילַת יָדַיִם וְהַמּוֹצִיא',
    mealLabel: 'Before the Meal',
    hebrew: [
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל נְטִילַת יָדָיִם.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ.'
    ],
    transliteration: [
      'Baruch atah Adonai Eloheinu melech ha-olam, asher kideshanu be-mitzvotav ve-tzivanu al netilat yadayim.',
      'Baruch atah Adonai Eloheinu melech ha-olam, ha-motzi lechem min ha-aretz.'
    ],
    translation: [
      'Blessed are You, Eternal our God, Sovereign of the universe, who has sanctified us with commandments and instructed us regarding washing the hands.',
      'Blessed are You, Eternal our God, Sovereign of the universe, who brings forth bread from the earth.'
    ]
  },
  {
    id: 'kiddush-day',
    title: 'Shabbat Day Kiddush',
    hebrewTitle: 'קִדּוּשׁ לְיוֹם הַשַּׁבָּת',
    mealLabel: 'Shabbat Midday',
    hebrew: [
      'וְשָׁמְרוּ בְנֵי יִשְׂרָאֵל אֶת הַשַּׁבָּת, לַעֲשׂוֹת אֶת הַשַּׁבָּת לְדֹרֹתָם בְּרִית עוֹלָם. בֵּינִי וּבֵין בְּנֵי יִשְׂרָאֵל אוֹת הִיא לְעֹלָם, כִּי שֵׁשֶׁת יָמִים עָשָׂה יְיָ אֶת הַשָּׁמַיִם וְאֶת הָאָרֶץ, וּבַיּוֹם הַשְּׁבִיעִי שָׁבַת וַיִּנָּפַשׁ.',
      'עַל כֵּן בֵּרַךְ יְיָ אֶת יוֹם הַשַּׁבָּת וַיְקַדְּשֵׁהוּ.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן.'
    ],
    transliteration: [
      'Ve-shameru venei Yisrael et ha-Shabbat, la’asot et ha-Shabbat le-dorotam berit olam. Beini u-vein benei Yisrael ot hi le-olam, ki sheshet yamim asah Adonai et ha-shamayim ve-et ha-aretz, u-va-yom ha-shevi’i shavat va-yinafash.',
      'Al ken berach Adonai et yom ha-Shabbat va-yekadeshehu.',
      'Baruch atah Adonai Eloheinu melech ha-olam, borei peri ha-gafen.'
    ],
    translation: [
      'The children of Israel shall keep the Sabbath, observing the Sabbath throughout their generations as an everlasting covenant. Between Me and the children of Israel it is a sign forever, for in six days the Eternal made heaven and earth, and on the seventh day He rested and was refreshed.',
      'Therefore the Eternal blessed the Sabbath day and hallowed it.',
      'Blessed are You, Eternal our God, Sovereign of the universe, Creator of the fruit of the vine.'
    ]
  },
  {
    id: 'shir-hamaalot',
    title: 'Shir HaMa’alot (Psalm 126)',
    hebrewTitle: 'שִׁיר הַמַּעֲלוֹת',
    mealLabel: 'Before Birkat HaMazon',
    hebrew: [
      'שִׁיר הַמַּעֲלוֹת, בְּשׁוּב יְיָ אֶת שִׁיבַת צִיּוֹן הָיִינוּ כְּחֹלְמִים.',
      'אָז יִמָּלֵא שְׂחוֹק פִּינוּ וּלְשׁוֹנֵנוּ רִנָּה, אָז יֹאמְרוּ בַגּוֹיִם הִגְדִּיל יְיָ לַעֲשׂוֹת עִם אֵלֶּה.',
      'הַזֹּרְעִים בְּדִמְעָה בְּרִנָּה יִקְצֹרוּ. הָלוֹךְ יֵלֵךְ וּבָכֹה נֹשֵׂא מֶשֶׁךְ הַזָּרַע, בֹּא יָבֹא בְרִנָּה נֹשֵׂא אֲלֻמֹּתָיו.'
    ],
    transliteration: [
      'Shir ha-ma’alot: be-shuv Adonai et shivat Tziyon, hayinu ke-cholmim.',
      'Az yimalei sechok pinu u-leshoneinu rinah; az yomeru va-goyim higdil Adonai la’asot im eleh.',
      'Ha-zore’im be-dimah be-rinah yiktzoru. Haloch yelech u-vachoh nosei meshech ha-zara, bo yavo ve-rinah nosei alumotav.'
    ],
    translation: [
      'A Song of Ascents: When the Eternal restored the captives of Zion, we were like dreamers.',
      'Then our mouths filled with laughter and our tongues with joyful song; among the nations they said, “The Eternal has done great things for them.”',
      'Those who sow in tears shall reap in joy. Though one walks weeping while carrying the seed-bag, they shall return in gladness bearing their sheaves.'
    ]
  },
  {
    id: 'birkat-hamazon',
    title: 'Birkat HaMazon (Core Blessings)',
    hebrewTitle: 'בִּרְכַּת הַמָּזוֹן',
    mealLabel: 'Grace After Meals',
    hebrew: [
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַזָּן אֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ בְּחֵן בְּחֶסֶד וּבְרַחֲמִים... בָּרוּךְ אַתָּה יְיָ, הַזָּן אֶת הַכֹּל.',
      'נוֹדֶה לְךָ יְיָ אֱלֹהֵינוּ עַל שֶׁהִנְחַלְתָּ לַאֲבוֹתֵינוּ אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה... בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל הַמָּזוֹן.',
      'רְצֵה וְהַחֲלִיצֵנוּ יְיָ אֱלֹהֵינוּ בְּמִצְוֹתֶיךָ וּבְמִצְוַת יוֹם הַשְּׁבִיעִי הַשַּׁבָּת הַגָּדוֹל וְהַקָּדוֹשׁ הַזֶּה... וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ. בָּרוּךְ אַתָּה יְיָ, בּוֹנֵה בְרַחֲמָיו יְרוּשָׁלָיִם. אָמֵן.',
      'עֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.'
    ],
    transliteration: [
      'Baruch atah Adonai Eloheinu melech ha-olam, ha-zan et ha-olam kulo be-tuvo, be-chen be-chesed u-ve-rachamim... Baruch atah Adonai, ha-zan et ha-kol.',
      'Nodeh lecha Adonai Eloheinu al she-hinchalta la-avoteinu eretz chemdah tovah u-rechavah... Baruch atah Adonai, al ha-aretz ve-al ha-mazon.',
      'Retzeh ve-hachalitzenu Adonai Eloheinu be-mitzvoteicha u-ve-mitzvat yom ha-shevi’i ha-Shabbat ha-gadol ve-ha-kadosh ha-zeh... U-veneh Yerushalayim ir ha-kodesh bi-meherah ve-yameinu. Baruch atah Adonai, boneh ve-rachamav Yerushalayim. Amen.',
      'Oseh shalom bi-meromav, Hu ya’aseh shalom aleinu ve-al kol Yisrael, ve-imru Amen.'
    ],
    translation: [
      'Blessed are You, Eternal our God, Sovereign of the universe, who sustains the entire world in goodness, grace, kindness, and compassion... Blessed are You, Eternal, who nourishes all.',
      'We thank You, Eternal our God, for bequeathing to our ancestors a desirable, good, and spacious land... Blessed are You, Eternal, for the land and for the nourishment.',
      'Be pleased to strengthen us, Eternal our God, through Your commandments and through the commandment of this great and holy seventh day of Shabbat... Rebuild Jerusalem, the holy city, speedily in our days. Blessed are You, Eternal, who in mercy rebuilds Jerusalem. Amen.',
      'May the One who makes peace in the heights make peace upon us and upon all Israel, and let us say: Amen.'
    ]
  },
  {
    id: 'havdalah-blessings',
    title: 'Havdalah Blessings',
    hebrewTitle: 'הַבְדָּלָה לְמוֹצָאֵי שַׁבָּת',
    mealLabel: 'Saturday Night',
    hebrew: [
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא מִינֵי בְשָׂמִים.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא מְאוֹרֵי הָאֵשׁ.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל, בֵּין אוֹר לְחֹשֶׁךְ, בֵּין יוֹם הַשְּׁבִיעִי לְשֵׁשֶׁת יְמֵי הַמַּעֲשֶׂה. בָּרוּךְ אַתָּה יְיָ, הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל.'
    ],
    transliteration: [
      'Baruch atah Adonai Eloheinu melech ha-olam, borei peri ha-gafen.',
      'Baruch atah Adonai Eloheinu melech ha-olam, borei minei vesamim.',
      'Baruch atah Adonai Eloheinu melech ha-olam, borei me’orei ha-esh.',
      'Baruch atah Adonai Eloheinu melech ha-olam, ha-mavdil bein kodesh le-chol, bein or le-choshech, bein yom ha-shevi’i le-sheshet yemei ha-ma’aseh. Baruch atah Adonai, ha-mavdil bein kodesh le-chol.'
    ],
    translation: [
      'Blessed are You, Eternal our God, Sovereign of the universe, Creator of the fruit of the vine.',
      'Blessed are You, Eternal our God, Sovereign of the universe, Creator of fragrant spices.',
      'Blessed are You, Eternal our God, Sovereign of the universe, Creator of the lights of fire.',
      'Blessed are You, Eternal our God, Sovereign of the universe, who distinguishes between sacred and mundane, between light and darkness, between the seventh day and the six days of work. Blessed are You, Eternal, who distinguishes between sacred and mundane.'
    ]
  }
];
