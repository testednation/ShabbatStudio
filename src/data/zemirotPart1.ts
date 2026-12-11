import { ZemiraSong } from '../types/zemirot';

export const FRIDAY_NIGHT_ZEMIROT: ZemiraSong[] = [
  {
    id: 'shalom-aleichem',
    catalogNumber: 'ZEM. 01',
    title: 'Shalom Aleichem',
    hebrewTitle: 'שָׁלוֹם עֲלֵיכֶם',
    englishSubtitle: 'Peace Be Upon You',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi', 'sephardic'],
    traditionLabel: 'Safed Origin · Universal',
    author: 'Kabbalists of Safed (Anonymous)',
    era: 'Early 17th Century',
    origin: 'Safed, Land of Israel',
    language: 'Hebrew',
    meterNote: 'Four parallel quatrains with threefold refrain per verse',
    pullQuote: 'Bless me with peace, messengers of peace, angels of the Most High.',
    historyLead:
      'Rooted in a Talmudic teaching in Tractate Shabbat (119b), Shalom Aleichem welcomes the two ministering angels who escort every person home from synagogue on Friday evening.',
    historyBody: [
      'According to the Talmud, when the angels find the candles lit, the table set, and the beds made, the good angel blesses the household that the next Shabbat be the same—and the opposing angel answers Amen. In early seventeenth-century Safed, circles of mystics shaped this Aggadah into a four-stanza hymn printed first in the Prague Tikunei Shabbat of 1641.',
      'The four stanzas trace a graceful arc of hospitality: welcoming the angels in peace, greeting their arrival, asking for their blessing, and escorting them onward in peace. Some traditions omit or softly hum the third stanza ("Barkhuni le-shalom") out of theological scruple against petitioning angels rather than God directly, while the vast majority of Ashkenazi and many Sephardi households sing all four verses with warmth before Kiddush.'
    ],
    tableCustom:
      'Sung standing around the candlelit Friday evening table immediately prior to Eishet Chayil and Kiddush; each stanza is customarily repeated three times.',
    stanzas: [
      {
        number: 1,
        label: 'Welcome',
        hebrew: [
          'שָׁלוֹם עֲלֵיכֶם מַלְאֲכֵי הַשָּׁרֵת מַלְאֲכֵי עֶלְיוֹן',
          'מִמֶּלֶךְ מַלְכֵי הַמְּלָכִים הַקָּדוֹשׁ בָּרוּךְ הוּא.'
        ],
        transliteration: [
          'Shalom aleichem mal’achei ha-sharet, mal’achei Elyon,',
          'mi-Melech malchei ha-melachim, Ha-Kadosh Baruch Hu.'
        ],
        translation: [
          'Peace be upon you, ministering angels, messengers of the Most High,',
          'from the Sovereign of all sovereigns, the Holy One, blessed be He.'
        ]
      },
      {
        number: 2,
        label: 'Arrival',
        hebrew: [
          'בּוֹאֲכֶם לְשָׁלוֹם מַלְאֲכֵי הַשָּׁלוֹם מַלְאֲכֵי עֶלְיוֹן',
          'מִמֶּלֶךְ מַלְכֵי הַמְּלָכִים הַקָּדוֹשׁ בָּרוּךְ הוּא.'
        ],
        transliteration: [
          'Bo’achem le-shalom mal’achei ha-shalom, mal’achei Elyon,',
          'mi-Melech malchei ha-melachim, Ha-Kadosh Baruch Hu.'
        ],
        translation: [
          'May your coming be in peace, messengers of peace, angels of the Most High,',
          'from the Sovereign of all sovereigns, the Holy One, blessed be He.'
        ]
      },
      {
        number: 3,
        label: 'Blessing',
        hebrew: [
          'בָּרְכוּנִי לְשָׁלוֹם מַלְאֲכֵי הַשָּׁלוֹם מַלְאֲכֵי עֶלְיוֹן',
          'מִמֶּלֶךְ מַלְכֵי הַמְּלָכִים הַקָּדוֹשׁ בָּרוּךְ הוּא.'
        ],
        transliteration: [
          'Barechuni le-shalom mal’achei ha-shalom, mal’achei Elyon,',
          'mi-Melech malchei ha-melachim, Ha-Kadosh Baruch Hu.'
        ],
        translation: [
          'Bless me with peace, messengers of peace, angels of the Most High,',
          'from the Sovereign of all sovereigns, the Holy One, blessed be He.'
        ]
      },
      {
        number: 4,
        label: 'Departure',
        hebrew: [
          'צֵאתְכֶם לְשָׁלוֹם מַלְאֲכֵי הַשָּׁלוֹם מַלְאֲכֵי עֶלְיוֹן',
          'מִמֶּלֶךְ מַלְכֵי הַמְּלָכִים הַקָּדוֹשׁ בָּרוּךְ הוּא.'
        ],
        transliteration: [
          'Tzeitchem le-shalom mal’achei ha-shalom, mal’achei Elyon,',
          'mi-Melech malchei ha-melachim, Ha-Kadosh Baruch Hu.'
        ],
        translation: [
          'May your departure be in peace, messengers of peace, angels of the Most High,',
          'from the Sovereign of all sovereigns, the Holy One, blessed be He.'
        ]
      }
    ],
    melodies: [
      {
        id: 'shalom-goldfarb',
        title: 'Goldfarb Classic (1918)',
        tradition: 'American-Ashkenazi Standard',
        composerNote: 'Composed by Rabbi Israel Goldfarb on May 10, 1918 in Brooklyn; now sung worldwide.',
        tempoBpm: 92,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'A3', beats: 1, bass: 'D2' },
          { pitch: 'D4', beats: 1.5, bass: 'D3' },
          { pitch: 'E4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'A2' },
          { pitch: 'E4', beats: 1 },
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1 },
          { pitch: 'F4', beats: 1.5, bass: 'F2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'A4', beats: 1, bass: 'G2' },
          { pitch: 'Bb4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'F4', beats: 1.5, bass: 'D2' },
          { pitch: 'E4', beats: 0.5 },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'Bb2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'A4', beats: 1.5, bass: 'F2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'C3' },
          { pitch: 'E4', beats: 1 },
          { pitch: 'D4', beats: 1, bass: 'A2' },
          { pitch: 'C#4', beats: 1 },
          { pitch: 'D4', beats: 3, bass: 'D2' },
          { pitch: 'R', beats: 1 }
        ]
      },
      {
        id: 'shalom-chassidic',
        title: 'Contemplative Waltz',
        tradition: 'Eastern European Table Niggun',
        composerNote: 'A lilting 3/4 table melody favored for slow harmonized singing before Kiddush.',
        tempoBpm: 104,
        timeSignature: '3/4',
        keySignature: 'E Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'B4', beats: 1 },
          { pitch: 'B4', beats: 2, bass: 'B2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'G4', beats: 1.5, bass: 'C3' },
          { pitch: 'F#4', beats: 0.5 },
          { pitch: 'E4', beats: 1 },
          { pitch: 'B4', beats: 2, bass: 'G2' },
          { pitch: 'C5', beats: 1 },
          { pitch: 'B4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'G4', beats: 1 },
          { pitch: 'F#4', beats: 2, bass: 'B2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'F#4', beats: 1 },
          { pitch: 'E4', beats: 3, bass: 'E2' }
        ]
      }
    ]
  },
  {
    id: 'eishet-chayil',
    catalogNumber: 'ZEM. 02',
    title: 'Eishet Chayil',
    hebrewTitle: 'אֵשֶׁת חַיִל',
    englishSubtitle: 'A Woman of Valor (Proverbs 31)',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi', 'sephardic'],
    traditionLabel: 'Universal · Ashkenazi & Sephardic',
    author: 'King Solomon (Book of Proverbs 31:10–31)',
    era: 'Biblical Period (Entered Liturgy 17th c.)',
    origin: 'Jerusalem',
    language: 'Hebrew',
    acrostic: 'Full Alef–Tav Alphabetical Acrostic (א–ת)',
    meterNote: '22 biblical poetic verses following the complete Hebrew alphabet',
    pullQuote: 'She opens her mouth with wisdom, and the teaching of lovingkindness is on her tongue.',
    historyLead:
      'Drawn from the closing chapter of the Book of Proverbs, Eishet Chayil is an alphabetical acrostic celebrating strength, discernment, generosity, and moral courage.',
    historyBody: [
      'Introduced into the Friday evening table ritual by the Kabbalists of Safed in the seventeenth century, the poem carries dual resonances: on the mystical plane it praises the Shekhinah (Divine Presence) and the Sabbath Queen; on the intimate human plane it honors the matriarch and stewards of the home whose labor and wisdom sustain the household all week.',
      'Classical rabbinic commentators read the "woman of valor" variously as the Torah, the soul, or the matriarch Sarah. Recited immediately after Shalom Aleichem, its measured cadence brings gratitude directly to the center of the Shabbat table.'
    ],
    tableCustom:
      'Chanted aloud in Hebrew before Kiddush on Friday night, honoring the household and welcoming the Sabbath Bride.',
    stanzas: [
      {
        number: 1,
        label: 'Alef – Gimel',
        acrosticLetter: 'א',
        hebrew: [
          'אֵשֶׁת חַיִל מִי יִמְצָא, וְרָחֹק מִפְּנִינִים מִכְרָהּ.',
          'בָּטַח בָּהּ לֵב בַּעְלָהּ, וְשָׁלָל לֹא יֶחְסָר.',
          'גְּמָלַתְהוּ טוֹב וְלֹא רָע, כֹּל יְמֵי חַיֶּיהָ.'
        ],
        transliteration: [
          'Eishet chayil mi yimtza, ve-rachok mi-peninim michrah.',
          'Batach bah lev ba’alah, ve-shalal lo yechsar.',
          'Gemalathu tov ve-lo ra, kol yemei chayeiha.'
        ],
        translation: [
          'A woman of valor, who can find? Far beyond rubies is her worth.',
          'The heart of her partner trusts in her, and they shall never lack fortune.',
          'She repays with good and not harm, all the days of her life.'
        ]
      },
      {
        number: 2,
        label: 'Kaf – Mem',
        acrosticLetter: 'כ',
        hebrew: [
          'כַּפָּהּ פָּרְשָׂה לֶעָנִי, וְיָדֶיהָ שִׁלְּחָה לָאֶבְיוֹן.',
          'עֹז וְהָדָר לְבוּשָׁהּ, וַתִּשְׂחַק לְיוֹם אַחֲרוֹן.'
        ],
        transliteration: [
          'Kapah parsah le-ani, ve-yadeiha shilchah la-evyon.',
          'Oz ve-hadar levushah, va-tischak le-yom acharon.'
        ],
        translation: [
          'She opens her palm to the poor, and reaches out her hands to the needy.',
          'Strength and dignity are her garment, and she smiles toward the future.'
        ]
      },
      {
        number: 3,
        label: 'Peh – Resh',
        acrosticLetter: 'פ',
        hebrew: [
          'פִּיהָ פָּתְחָה בְחָכְמָה, וְתוֹרַת חֶסֶד עַל לְשׁוֹנָהּ.',
          'קָמוּ בָנֶיהָ וַיְאַשְּׁרוּהָ, בַּעְלָהּ וַיְהַלְלָהּ.',
          'רַבּוֹת בָּנוֹת עָשׂוּ חָיִל, וְאַתְּ עָלִית עַל כֻּלָּנָה.'
        ],
        transliteration: [
          'Piha patchah ve-chochmah, ve-torat chesed al leshonah.',
          'Kamu vaneiha va-ye’ashruha, ba’alah va-yehalelah.',
          'Rabot banot asu chayil, ve-at alit al kulanah.'
        ],
        translation: [
          'She opens her mouth with wisdom, and the teaching of kindness is on her tongue.',
          'Her children rise up and call her blessed; her spouse sings her praises:',
          '“Many daughters have acted with valor, but you surpass them all.”'
        ]
      },
      {
        number: 4,
        label: 'Shin – Tav',
        acrosticLetter: 'ש',
        hebrew: [
          'שֶׁקֶר הַחֵן וְהֶבֶל הַיֹּפִי, אִשָּׁה יִרְאַת יְיָ הִיא תִתְהַלָּל.',
          'תְּנוּ לָהּ מִפְּרִי יָדֶיהָ, וִיהַלְלוּהָ בַשְּׁעָרִים מַעֲשֶׂיהָ.'
        ],
        transliteration: [
          'Sheker ha-chen ve-hevel ha-yofi, ishah yir’at Adonai hi tithalal.',
          'Tenu lah mi-peri yadeiha, vi-haleluha va-she’arim ma’aseiha.'
        ],
        translation: [
          'Grace is deceptive and beauty is fleeting; a woman who reveres God shall be praised.',
          'Give her the fruit of her hands, and let her deeds praise her at the city gates.'
        ]
      }
    ],
    melodies: [
      {
        id: 'eishet-chayil-ben-shenker',
        title: 'Ben Zion Shenker Setting',
        tradition: 'Modzitzer / Contemporary Classic',
        composerNote: 'The lyrical minor-mode chant popularized by Ben Zion Shenker in mid-20th century New York.',
        tempoBpm: 88,
        timeSignature: '4/4',
        keySignature: 'A Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'B4', beats: 0.5 },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1 },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'G#4', beats: 0.5 },
          { pitch: 'E4', beats: 2, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1 },
          { pitch: 'C5', beats: 1, bass: 'F2' },
          { pitch: 'D5', beats: 1 },
          { pitch: 'C5', beats: 1, bass: 'G2' },
          { pitch: 'B4', beats: 1 },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'C5', beats: 1, bass: 'F2' },
          { pitch: 'B4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' }
        ]
      }
    ]
  },
  {
    id: 'kol-mekadesh',
    catalogNumber: 'ZEM. 03',
    title: 'Kol Mekadesh Shevi’i',
    hebrewTitle: 'כָּל מְקַדֵּשׁ שְׁבִיעִי',
    englishSubtitle: 'Whoever Sanctifies the Seventh',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi'],
    traditionLabel: 'Ashkenazi',
    author: 'Moshe (Medieval Ashkenaz)',
    era: '11th–12th Century',
    origin: 'Ashkenaz (Rhineland)',
    language: 'Hebrew',
    acrostic: 'M-Sh-H (מֹשֶׁה — Moshe) in stanzas 2–4',
    meterNote: 'Six rhymed stanzas weaving halakhic motifs with poetic imagery of manna and double portion',
    pullQuote: 'Whoever guards the Sabbath rightly from profaning it—great is their reward according to their deeds.',
    historyLead:
      'One of the oldest Friday-night zemirot in the Ashkenazi rite, Kol Mekadesh appears already in the eleventh-century Mahzor Vitry compiled by Rabbi Simchah, student of Rashi.',
    historyBody: [
      'The poem opens by praising anyone who sanctifies the seventh day as is fitting, immediately grounding spiritual holiness in sensory table joys: "bread of double portion" (lechem mishneh), good wine, and festive delicacies.',
      'Embedded across the second, third, and fourth stanzas is the acrostic Moshe (Mem, Shin, Heh). Its verses recall the wilderness manna that fell in double measure on Friday so Israel could rest undisturbed—linking every Friday night challah loaf back to Sinai.'
    ],
    tableCustom:
      'Historically placed first among the post-Kiddush Friday evening zemirot in the classic Ashkenazi bentcher.',
    stanzas: [
      {
        number: 1,
        hebrew: [
          'כָּל מְקַדֵּשׁ שְׁבִיעִי כָּרָאוּי לוֹ,',
          'כָּל שׁוֹמֵר שַׁבָּת כַּדָּת מֵחַלְּלוֹ,',
          'שְׂכָרוֹ הַרְבֵּה מְאֹד עַל פִּי פָעֳלוֹ,',
          'אִישׁ עַל מַחֲנֵהוּ וְאִישׁ עַל דִּגְלוֹ.'
        ],
        transliteration: [
          'Kol mekadesh shevi’i ka-ra’ui lo,',
          'kol shomer Shabbat ka-dat me-chalelo,',
          'secharo harbeh me’od al pi fo’olo,',
          'ish al machanehu ve-ish al diglo.'
        ],
        translation: [
          'Whoever sanctifies the seventh day as befits it,',
          'whoever guards the Sabbath according to law from profaning it,',
          'their reward is exceedingly great according to their deeds—',
          'each person at their encampment, each beneath their banner.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'מ',
        hebrew: [
          'אוֹהֲבֵי יְיָ הַמְחַכִּים בְּבִנְיַן אֲרִיאֵל,',
          'בְּיוֹם הַשַּׁבָּת שִׂישׂוּ וְשִׂמְחוּ כִּמְקַבְּלֵי מַתַּן נַחֲלִיאֵל,',
          'גַּם שְׂאוּ יְדֵיכֶם קֹדֶשׁ וְאִמְרוּ לָאֵל,',
          'בָּרוּךְ יְיָ אֲשֶׁר נָתַן מְנוּחָה לְעַמּוֹ יִשְׂרָאֵל.'
        ],
        transliteration: [
          'Ohavei Adonai ha-mechakim be-vinyan Ari’el,',
          'be-yom ha-Shabbat sisu ve-simchu ki-mekablei matan Nachali’el,',
          'gam se’u yedeichem kodesh ve-imru la-El:',
          'Baruch Adonai asher natan menuchah le-amo Yisrael.'
        ],
        translation: [
          'Lovers of God who long for the rebuilding of Jerusalem,',
          'rejoice and be glad on the Sabbath day as recipients of God’s heritage;',
          'lift your hands in holiness and proclaim to God:',
          'Blessed is the Eternal who granted rest to His people Israel.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ש',
        hebrew: [
          'זְכוֹר אֶת יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ,',
          'קַרְנוֹ גָּבְהָה נֵזֶר עַל רֹאשׁוֹ,',
          'עַל כֵּן יִתֵּן הָאָדָם לְנַפְשׁוֹ,',
          'עֹנֶג וְגַם שִׂמְחָה בָּהֶם לְמָשְׁחוֹ.'
        ],
        transliteration: [
          'Zechor et yom ha-Shabbat le-kadesho,',
          'karno gavhah nezer al rosho,',
          'al ken yiten ha-adam le-nafsho,',
          'oneg ve-gam simchah ba-hem le-mashcho.'
        ],
        translation: [
          'Remember the Sabbath day to keep it holy;',
          'its splendor rises like a crown upon its brow.',
          'Therefore let each person bestow upon their soul',
          'delight and gladness, anointing it with joy.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'ה',
        hebrew: [
          'קֹדֶשׁ הִיא לָכֶם שַׁבָּת הַמַּלְכָּה,',
          'אֶל תּוֹךְ בָּתֵּיכֶם לְהָנִיחַ בְּרָכָה,',
          'בְּכָל מוֹשְׁבוֹתֵיכֶם לֹא תַעֲשׂוּ מְלָאכָה,',
          'בְּנֵיכֶם וּבְנוֹתֵיכֶם עֶבֶד וְגַם שִׁפְחָה.'
        ],
        transliteration: [
          'Kodesh hi lachem Shabbat ha-malkah,',
          'el toch bateichem le-hani’ach berachah,',
          'be-chol moshvoteichem lo ta’asu melachah,',
          'beneichem u-venoteichem eved ve-gam shifchah.'
        ],
        translation: [
          'Sacred to you is the Sabbath Queen,',
          'entering your homes to set down blessing.',
          'In all your dwellings you shall do no labor—',
          'your sons and your daughters, and all within your household.'
        ]
      }
    ],
    melodies: [
      {
        id: 'kol-mekadesh-traditional',
        title: 'Traditional Ashkenazi March',
        tradition: 'Central European Table Song',
        composerNote: 'Stately rhythmic setting suited for exuberant family chorus singing.',
        tempoBpm: 112,
        timeSignature: '4/4',
        keySignature: 'G Major',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'B4', beats: 1, bass: 'B2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'D5', beats: 1.5, bass: 'B2' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 2, bass: 'D2' },
          { pitch: 'D5', beats: 1, bass: 'D2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'menuchah-vesimchah',
    catalogNumber: 'ZEM. 04',
    title: 'Menuchah VeSimchah',
    hebrewTitle: 'מְנוּחָה וְשִׂמְחָה',
    englishSubtitle: 'Rest and Joy',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi'],
    traditionLabel: 'Ashkenazi',
    author: 'Rabbi Moshe (11th c. Ashkenaz)',
    era: '11th Century',
    origin: 'Mainz or Worms',
    language: 'Hebrew',
    acrostic: 'M-Sh-H (מֹשֶׁה — Moshe)',
    meterNote: 'Five resonant stanzas framing Shabbat as cosmic completion and human joy',
    pullQuote: 'Rest and joy, light for the Jewish people—the Sabbath day, a day of delights.',
    historyLead:
      'Opening with three luminous nouns—rest, joy, and light—Menuchah VeSimchah celebrates the intersection of cosmic creation and intimate table hospitality.',
    historyBody: [
      'Recorded in early medieval Ashkenazi manuscripts alongside Kol Mekadesh, the hymn weaves together Genesis, Exodus, and the rabbinic ideal of oneg Shabbat (Sabbath delight). Each stanza moves smoothly from theological awe—the Creator who spoke the universe into being—to the warmth of bread, wine, and unhurried conversation.',
      'Its closing stanza affirms that anyone who honors the day with double loaves and joyful song inherits an unbroken covenant of blessing across generations.'
    ],
    tableCustom:
      'Frequently sung between the first and main courses of the Friday night meal to a lively celebratory tune.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'מ',
        hebrew: [
          'מְנוּחָה וְשִׂמְחָה אוֹר לַיְּהוּדִים,',
          'יוֹם שַׁבָּתוֹן יוֹם מַחֲמַדִּים,',
          'שׁוֹמְרָיו וְזוֹכְרָיו הֵמָּה מְעִידִים,',
          'כִּי לְשִׁשָּׁה כֹּל בְּרוּאִים וְעוֹמְדִים.'
        ],
        transliteration: [
          'Menuchah ve-simchah or la-Yehudim,',
          'yom Shabbaton yom machamadim,',
          'shomrav ve-zochrav hemah me’idim,',
          'ki le-shishah kol beru’im ve-omdim.'
        ],
        translation: [
          'Rest and joy, light for the Jewish people:',
          'the Sabbath day, a day of cherished delights.',
          'Those who guard and remember it bear witness',
          'that in six days all things were created and endure.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ש',
        hebrew: [
          'שְׁמֵי שָׁמַיִם אֶרֶץ וְיַמִּים,',
          'כָּל צְבָא מָרוֹם גְּבוֹהִים וְרָמִים,',
          'תַּנִּין וְאָדָם וְחַיַּת רְאֵמִים,',
          'כִּי בְּיָהּ יְיָ צוּר עוֹלָמִים.'
        ],
        transliteration: [
          'Shemei shamayim eretz ve-yamim,',
          'kol tzeva marom gevohim ve-ramim,',
          'tanin ve-adam ve-chayat re’emim,',
          'ki be-Yah Adonai tzur olamim.'
        ],
        translation: [
          'The highest heavens, the earth and the seas,',
          'all the celestial hosts, lofty and exalted,',
          'great sea creatures, humanity, and wild beasts—',
          'for the Eternal God is the Rock of all worlds.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ה',
        hebrew: [
          'הוּא אֲשֶׁר דִּבֶּר לְעַם סְגֻלָּתוֹ,',
          'שָׁמוֹר לְקַדְּשׁוֹ מִבּוֹאוֹ וְעַד צֵאתוֹ,',
          'שַׁבָּת קֹדֶשׁ יוֹם חֶמְדָּתוֹ,',
          'כִּי בוֹ שָׁבַת אֵל מִכָּל מְלַאכְתּוֹ.'
        ],
        transliteration: [
          'Hu asher diber le-am segulato,',
          'shamor le-kadesho mi-bo’o ve-ad tzeito,',
          'Shabbat kodesh yom chemdato,',
          'ki vo shavat El mi-kol melachto.'
        ],
        translation: [
          'It is He who spoke to His treasured people:',
          'Guard and sanctify it from its arrival until its departure—',
          'the holy Sabbath, the day of His delight,',
          'for on it God rested from all His work.'
        ]
      },
      {
        number: 4,
        hebrew: [
          'בְּמִצְוַת שַׁבָּת אֵל יַחֲלִיצָךְ,',
          'קוּם קְרָא אֵלָיו יָחִישׁ לְאַמְּצָךְ,',
          'נִשְׁמַת כָּל חַי וְגַם נַעֲרִיצָךְ,',
          'אֱכֹל בְּשִׂמְחָה כִּי כְּבָר רָצָךְ.'
        ],
        transliteration: [
          'Be-mitzvat Shabbat El yachalitzach,',
          'kum kera elav yachish le-ametzach,',
          'Nishmat kol chai ve-gam Na’aritzach,',
          'echol be-simchah ki kevar ratzach.'
        ],
        translation: [
          'Through the mitzvah of Shabbat, may God invigorate you;',
          'rise and call to Him, He will hasten to strengthen you.',
          'With “Soul of all living” and “We revere You,”',
          'eat with gladness, for God has already favored you.'
        ]
      }
    ],
    melodies: [
      {
        id: 'menuchah-joyful',
        title: 'Festive Joyful Niggun',
        tradition: 'Litvish / Polish Table Tradition',
        composerNote: 'Bright, dancing cadence emphasizing the opening cry of “Menuchah ve-simchah.”',
        tempoBpm: 120,
        timeSignature: '4/4',
        keySignature: 'C Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'G4', beats: 0.5, bass: 'C3' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'D5', beats: 1, bass: 'G2' },
          { pitch: 'E5', beats: 1, bass: 'C3' },
          { pitch: 'D5', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'E2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 2, bass: 'C3' },
          { pitch: 'E4', beats: 1, bass: 'C3' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'C3' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 3, bass: 'C3' }
        ]
      }
    ]
  },
  {
    id: 'yah-ribbon',
    catalogNumber: 'ZEM. 05',
    title: 'Yah Ribbon Olam',
    hebrewTitle: 'יָהּ רִבּוֹן עָלַם',
    englishSubtitle: 'God, Master of the Universe',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['sephardic', 'yemenite', 'ashkenazi'],
    traditionLabel: 'Sephardic / Safed · Universal',
    author: 'Rabbi Israel Najara',
    era: '1587 (16th Century)',
    origin: 'Safed & Damascus',
    language: 'Aramaic',
    acrostic: 'Y-S-R-A-L (יִשְׂרָאֵל — Israel)',
    meterNote: 'Five Aramaic stanzas with returning refrain; written to the Ottoman maqam system',
    pullQuote: 'God, Master of this world and all worlds, You are the King above all kings.',
    historyLead:
      'Composed in Aramaic by the prolific poet-musician Rabbi Israel Najara (c. 1555–1625), Yah Ribbon Olam is perhaps the single most universally sung Shabbat table hymn across Ashkenazi, Sephardi, and Mizrahi communities alike.',
    historyBody: [
      'Published in Najara’s landmark 1587 collection Zemirot Yisrael in Safed, the poem echoes the majestic Aramaic vocabulary of the Book of Daniel and the Zohar. Notice the hidden acrostic spelling Najara’s own first name—Yisrael—across the five stanzas (Yah, Shevachin, Ribbon, Elaha, L’mikdashach).',
      'Najara was famous for adapting popular melodies of the Eastern Mediterranean to sacred Hebrew and Aramaic verse. Remarkably, Yah Ribbon crossed cultural borders within decades, becoming just as beloved in Vilna and Krakow as in Aleppo, Baghdad, and Salonika.'
    ],
    tableCustom:
      'Sung exuberantly at Friday night dinner across virtually every Jewish community, with the opening stanza repeated as a rousing chorus.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        acrosticLetter: 'י',
        isRefrain: true,
        hebrew: [
          'יָהּ רִבּוֹן עָלַם וְעָלְמַיָּא,',
          'אַנְתְּ הוּא מַלְכָּא מֶלֶךְ מַלְכַיָּא,',
          'עוֹבָד גְּבוּרְתָּךְ וְתִמְהַיָּא,',
          'שְׁפַר קֳדָמָךְ לְהַחֲוָיָה.'
        ],
        transliteration: [
          'Yah ribbon olam ve-olmaya,',
          'ant hu malka, melech malchaya,',
          'ovad gevurtach ve-timhaya,',
          'shefar kodamach le-hachavayah.'
        ],
        translation: [
          'God, Master of this world and all worlds,',
          'You are the Sovereign, King above all kings.',
          'Your mighty deeds and wondrous acts—',
          'it is fitting to declare them before You.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ש',
        hebrew: [
          'שְׁבָחִין אֲסַדֵּר צַפְרָא וְרַמְשָׁא,',
          'לָךְ אֱלָהָא קַדִּישָׁא דִּי בְרָא כָּל נַפְשָׁא,',
          'עִירִין קַדִּישִׁין וּבְנֵי אֱנָשָׁא,',
          'חֵיוַת בָּרָא וְעוֹפֵי שְׁמַיָּא.'
        ],
        transliteration: [
          'Shevachin asader tzafra ve-ramsha,',
          'lach Elaha kadisha di vera kol nafsha,',
          'irin kadishin u-venei enasha,',
          'cheivat bara ve-ofei shemaya.'
        ],
        translation: [
          'Praises I arrange morning and evening',
          'to You, holy God, who created every living soul:',
          'celestial angels and mortal humanity,',
          'the beasts of the field and the birds of the sky.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ר',
        hebrew: [
          'רַבְרְבִין עוֹבָדָךְ וְתַקִּיפִין,',
          'מָכֵךְ רָמַיָּא וְזָקֵף כְּפִיפִין,',
          'לוּ יִחְיֵא גְבַר שְׁנִין אַלְפִין,',
          'לָא יֵעוֹל גְּבוּרְתָּךְ בְּחוּשְׁבְּנַיָּא.'
        ],
        transliteration: [
          'Ravrevin ovadach ve-takifin,',
          'machech ramaya ve-zakef kefifin,',
          'lu yichye gevar shenin alfin,',
          'la ye’ol gevurtach be-chushbenaya.'
        ],
        translation: [
          'Great and mighty are Your works,',
          'humbling the proud and raising up the bowed.',
          'Even if a person lived a thousand years,',
          'they could never reckon the sum of Your power.'
        ]
      },
      {
        number: 4,
        acrosticLetter: 'א',
        hebrew: [
          'אֱלָהָא דִּי לֵהּ יְקָר וּרְבוּתָא,',
          'פְּרוֹק יָת עָנָךְ מִפּוּם אַרְיָוָתָא,',
          'וְאַפֵּק יָת עַמָּךְ מִגּוֹ גָלוּתָא,',
          'עַמָּךְ דִּי בְחַרְתָּ מִכָּל אֻמַּיָּא.'
        ],
        transliteration: [
          'Elaha di leh yekar u-revuta,',
          'perok yat anach mi-pum aryavata,',
          've-apek yat amach mi-go galuta,',
          'amach di vecharta mi-kol umaya.'
        ],
        translation: [
          'O God, to whom belong glory and majesty,',
          'rescue Your flock from the jaws of lions,',
          'and bring forth Your people from amidst exile—',
          'Your people whom You chose among all nations.'
        ]
      },
      {
        number: 5,
        acrosticLetter: 'ל',
        hebrew: [
          'לְמַקְדְּשָׁךְ תּוּב וּלְקֹדֶשׁ קֻדְשִׁין,',
          'אֲתַר דִּי בֵהּ יֶחֱדוּן רוּחִין וְנַפְשִׁין,',
          'וִיזַמְּרוּן לָךְ שִׁירִין וְרַחֲשִׁין,',
          'בִּירוּשְׁלֶם קַרְתָּא דְשׁוּפְרַיָּא.'
        ],
        transliteration: [
          'Le-makdeshach tuv u-le-kodesh kudshin,',
          'atar di veh yechedun ruchin ve-nafshin,',
          'vi-zamerun lach shirin ve-rachashin,',
          'bi-Yerushlem karta de-shufraya.'
        ],
        translation: [
          'Return to Your sanctuary and the Holy of Holies,',
          'the place where spirits and souls rejoice',
          'and sing to You hymns and whispered prayers,',
          'in Jerusalem, the city of splendor.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yah-ribbon-ashkenazi',
        title: 'Classic Table Melody',
        tradition: 'Ashkenazi Universal Setting',
        composerNote: 'The unmistakable buoyant melody sung around Friday night tables across continents.',
        tempoBpm: 114,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'C5', beats: 1.5, bass: 'C3' },
          { pitch: 'Bb4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      },
      {
        id: 'yah-ribbon-sephardic',
        title: 'Andalusian / Mizrahi Mode',
        tradition: 'Safed & Aleppo Maqam Hijaz',
        composerNote: 'Evokes the augmented-second modal colors of Rabbi Najara’s Eastern Mediterranean world.',
        tempoBpm: 102,
        timeSignature: '4/4',
        keySignature: 'D Hijaz',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'Eb4', beats: 0.5 },
          { pitch: 'F#4', beats: 1.5, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'Eb4', beats: 1, bass: 'C3' },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'Eb4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'tzur-mishelo',
    catalogNumber: 'ZEM. 06',
    title: 'Tzur Mishelo Achalnu',
    hebrewTitle: 'צוּר מִשֶּׁלּוֹ אָכַלְנוּ',
    englishSubtitle: 'Rock from Whose Bounty We Have Eaten',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi', 'sephardic'],
    traditionLabel: 'Ashkenazi & Sephardic',
    author: 'Anonymous (Medieval Franco-German or Provencal School)',
    era: '13th–14th Century',
    origin: 'France / Provence / Ashkenaz',
    language: 'Hebrew',
    meterNote: 'Four stanzas mirroring the exact four blessings of Birkat HaMazon (Grace After Meals)',
    pullQuote: 'Rock from whose abundance we have eaten—bless Him, my faithful companions.',
    historyLead:
      'A poetic prelude to Grace After Meals, Tzur Mishelo compresses the entire architecture of Birkat HaMazon into four joyful, singable stanzas.',
    historyBody: [
      'First documented in the fourteenth century, the poem follows the exact liturgical sequence of the four blessings of Birkat HaMazon: sustenance for all creation (HaZan), gratitude for the Land and Torah (Nodeh Lecha), compassion for Jerusalem and Zion (Boneh Yerushalayim), and hope for renewal and goodness (HaTov VeHaMetiv).',
      'Because it is framed as a call among table companions ("Barechu emunai" — Bless Him, my faithful ones), Tzur Mishelo functions as a musical zimun, gathering everyone’s voices together right before the formal Grace After Meals.'
    ],
    tableCustom:
      'Sung at the conclusion of the meal—especially Friday night or Shabbat afternoon—immediately before Shir HaMa’alot and Birkat HaMazon.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain',
        isRefrain: true,
        hebrew: [
          'צוּר מִשֶּׁלּוֹ אָכַלְנוּ בָּרְכוּ אֱמוּנָי,',
          'שָׂבַעְנוּ וְהוֹתַרְנוּ כִּדְבַר יְיָ.'
        ],
        transliteration: [
          'Tzur mi-shelo achalnu barechu emunai,',
          'savanu ve-hotarnu ki-devar Adonai.'
        ],
        translation: [
          'Rock from whose bounty we have eaten—bless Him, my faithful companions!',
          'We have eaten our fill and have left over, according to the word of God.'
        ]
      },
      {
        number: 2,
        label: 'Sustenance (HaZan)',
        hebrew: [
          'הַזָּן אֶת עוֹלָמוֹ רוֹעֵנוּ אָבִינוּ,',
          'אָכַלְנוּ אֶת לַחְמוֹ וְיֵינוֹ שָׁתִינוּ,',
          'עַל כֵּן נוֹדֶה לִשְׁמוֹ וּנְהַלְלוֹ בְּפִינוּ,',
          'אָמַרְנוּ וְעָנִינוּ אֵין קָדוֹשׁ כַּיְיָ.'
        ],
        transliteration: [
          'Ha-zan et olamo, ro’enu avinu,',
          'achalnu et lachmo ve-yeino shatinu,',
          'al ken nodeh li-shmo u-nehalelo be-finu,',
          'amarnu ve-aninu: ein kadosh ka-Adonai.'
        ],
        translation: [
          'He who nourishes His world, our Shepherd and Parent—',
          'we have eaten of His bread and drunk of His wine.',
          'Therefore we give thanks to His name and praise Him with our lips,',
          'proclaiming and answering: none is holy like the Eternal.'
        ]
      },
      {
        number: 3,
        label: 'Gratitude (Nodeh Lecha)',
        hebrew: [
          'בְּשִׁיר וְקוֹל תּוֹדָה נְבָרֵךְ אֱלֹהֵינוּ,',
          'עַל אֶרֶץ חֶמְדָּה טוֹבָה שֶׁהִנְחִיל לַאֲבוֹתֵינוּ,',
          'מָזוֹן וְצֵדָה הִשְׂבִּיעַ לְנַפְשֵׁנוּ,',
          'חַסְדּוֹ גָּבַר עָלֵינוּ וֶאֱמֶת יְיָ.'
        ],
        transliteration: [
          'Be-shir ve-kol todah nevarech Eloheinu,',
          'al eretz chemdah tovah she-hinchil la-avoteinu,',
          'mazon ve-tzeidah hisbi’a le-nafshenu,',
          'chasdo gavar aleinu ve-emet Adonai.'
        ],
        translation: [
          'With song and voice of thanksgiving we bless our God',
          'for the good, desirable land bequeathed to our ancestors.',
          'With food and sustenance He has satisfied our soul;',
          'His lovingkindness endures over us, and the truth of God.'
        ]
      },
      {
        number: 4,
        label: 'Zion & Renewal',
        hebrew: [
          'רַחֵם בְּחַסְדָּךְ עַל עַמְּךָ צוּרֵנוּ,',
          'עַל צִיּוֹן מִשְׁכַּן כְּבוֹדָךְ זְבוּל בֵּית תִּפְאַרְתֵּנוּ,',
          'יִבָּנֶה הַמִּקְדָּשׁ עִיר צִיּוֹן תְּמַלֵּא,',
          'וְשָׁם נָשִׁיר שִׁיר חָדָשׁ וּבִרְנָנָה נַעֲלֶה.'
        ],
        transliteration: [
          'Rachem be-chasdach al amcha Tzurenu,',
          'al Tziyon mishkan kevodach zevul beit tif’artenu.',
          'Yibaneh ha-mikdash ir Tziyon temalei,',
          've-sham nashir shir chadash u-vi-renanah na’aleh.'
        ],
        translation: [
          'Have compassion in Your kindness upon Your people, O our Rock,',
          'upon Zion, dwelling of Your glory, abode of our splendor.',
          'May the sanctuary be rebuilt and the city of Zion filled;',
          'there we shall sing a new song and ascend in jubilation.'
        ]
      }
    ],
    melodies: [
      {
        id: 'tzur-mishelo-classic',
        title: 'Classic Table Chorus',
        tradition: 'Traditional Ashkenazi / Folk',
        composerNote: 'Rousing call-and-response melody ideal for closing the meal before Birkat HaMazon.',
        tempoBpm: 118,
        timeSignature: '4/4',
        keySignature: 'F Major',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'C4', beats: 1, bass: 'F2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 2, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'C3' },
          { pitch: 'C5', beats: 1, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 2, bass: 'F2' }
        ]
      }
    ]
  }
];
