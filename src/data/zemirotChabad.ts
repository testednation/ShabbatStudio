import { ZemiraSong } from '../types/zemirot';

export const CHABAD_NIGGUNIM: ZemiraSong[] = [
  {
    id: 'nyet-nyet-nikavo',
    catalogNumber: 'ZEM. 27',
    title: 'Nyet, Nyet Nikavo',
    hebrewTitle: 'נְיֶט, נְיֶט נִיקָבוֹ',
    englishSubtitle: 'There Is None Besides God Alone',
    russianTitle: 'Нет, нет никого',
    russianSubtitle: 'Кроме Б-га одного — Хабадский нигун веры',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch (Russian)',
    author: 'Chabad-Lubavitch Chassidic Tradition',
    era: 'Late 19th – Early 20th Century',
    origin: 'Belarus & Russia (Lubavitch)',
    language: 'Russian & Hebrew',
    meterNote: 'Joyous bilingual Russian-Hebrew Chassidic march celebrating Ein Od Milvado',
    pullQuote: 'Нет, нет никого, кроме Б-га одного! — There is none, none at all, besides the One God!',
    historyLead:
      'One of the most beloved Russian-language Chabad niggunim ever composed, Nyet, Nyet Nikavo distills the cornerstone of Chassidic philosophy—Ein Od Milvado ("There is nothing besides Him")—into an exuberant, unforgettable chorus.',
    historyBody: [
      'Born among Chabad Chassidim in Belarus and Russia, the song uses plain, defiant Russian speech to proclaim absolute trust in God: no earthly power, distance, or hardship stands beside the Creator.',
      'Sung around Shabbat tables, at Friday night farbrengens, and in Chabad houses from Moscow to Crown Heights, the melody rises in rhythmic intensity as singers clap in unison, alternating between the Russian declaration and the Hebrew biblical verse "Ein od milvado."'
    ],
    tableCustom:
      'Sung enthusiastically at Friday night Shabbat tables and farbrengens, often starting steadily and accelerating into joyful hand-clapping.',
    russianHistoryLead:
      'Один из самых любимых хабадских нигунов на русском языке. В простых и решительных словах он выражает саму суть учения хасидизма — «Эйн од мильвадо» («Нет никого, кроме Него»).',
    russianHistoryBody: [
      'Рождённый среди любавичских хасидов в Беларуси и России, этот нигун превращает глубочайшую истину Торы в радостную, понятную каждому песнь безоговорочного упования на Всевышнего.',
      'Его поют за субботним столом и на фарбренгенах по всему миру — от Москвы и Петербурга до Иерусалима и Бруклина, постепенно ускоряя ритм и чередуя русские слова со строкой на иврите «Эйн од мильвадо».'
    ],
    russianTableCustom:
      'Поётся с радостью и хлопками за субботней трапезой в пятницу вечером и на хасидских фарбренгенах.',
    stanzas: [
      {
        number: 1,
        label: 'Refrain / Припев',
        isRefrain: true,
        hebrew: [
          'נְיֶט, נְיֶט נִיקָבוֹ,',
          'קְרוֹמֶה בּוֹגָא אַדְנָבוֹ!'
        ],
        transliteration: [
          'Nyet, nyet nikavo,',
          'krome Boga adnavo!'
        ],
        translation: [
          'There is none, none at all,',
          'besides the One God alone!'
        ],
        russian: [
          'Нет, нет никого,',
          'кроме Б-га одного!'
        ]
      },
      {
        number: 2,
        label: 'Hebrew Affirmation',
        hebrew: [
          'אֵין עוֹד מִלְּבַדּוֹ,',
          'הַקָּדוֹשׁ בָּרוּךְ הוּא לְבַדּוֹ.'
        ],
        transliteration: [
          'Ein od milvado,',
          'Ha-Kadosh Baruch Hu levado.'
        ],
        translation: [
          'There is nothing besides Him—',
          'the Holy One, blessed be He, alone.'
        ],
        russian: [
          'Нет никого, кроме Него,',
          'Святой, благословен Он, один!'
        ]
      },
      {
        number: 3,
        label: 'Joyous Chorus / Заключение',
        hebrew: [
          'אַי-יַי-יַי, נְיֶט נִיקָבוֹ,',
          'קְרוֹמֶה בּוֹגָא אַדְנָבוֹ,',
          'זַיִן, זַיִן אִידְן בְּשִׂמְחָה,',
          'בְּשַׁבָּת קֹדֶשׁ וּבִמְנוּחָה!'
        ],
        transliteration: [
          'Ay-yay-yay, nyet nikavo,',
          'krome Boga adnavo!',
          'Zayn, zayn Yidn be-simchah,',
          'be-Shabbat kodesh u-vi-menuchah!'
        ],
        russianTransliteration: [
          'Ай-яй-яй, нет никаво,',
          'кроме Бога аднаво!',
          'Зайн, зайн Идн бе-симха,',
          'бе-Шаббат кодеш у-ви-менуха!'
        ],
        translation: [
          'Ay-yay-yay, there is none at all,',
          'besides the One God alone!',
          'Rejoice, rejoice with gladness,',
          'in the holy Sabbath and in serenity!'
        ],
        russian: [
          'Ай-яй-яй, нет никого,',
          'кроме Б-га одного!',
          'Радуйтесь и веселитесь,',
          'в святой Шаббат и в покое!'
        ]
      }
    ],
    melodies: [
      {
        id: 'nyet-nyet-nikavo-march',
        title: 'Classic Chabad March',
        tradition: 'Chabad-Lubavitch Farbrengen',
        composerNote: 'Rhythmic, exuberant minor-key march sung with clapping at Chabad Shabbat tables.',
        tempoBpm: 124,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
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
    id: 'stav-ya-pitu',
    catalogNumber: 'ZEM. 28',
    title: 'Stav Ya Pitu',
    hebrewTitle: 'סְטָאוו יָא פִּיטוּ',
    englishSubtitle: 'I Began to Toast on Friday — Chabad Shabbat Farbrengen Song',
    russianTitle: 'Став я питу (Стал я пить в пятницу)',
    russianSubtitle: 'Народный хабадский субботний нигун',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch (Russian / Ukrainian)',
    author: 'Ukrainian-Belarusian Chassidic Folk Tradition (Elevated by Chabad)',
    era: '19th Century (Entered Chabad Repertoire 20th c.)',
    origin: 'Ukraine & Belarus',
    language: 'Russian / Ukrainian',
    meterNote: 'Playful East Slavic folk cadence transformed into a Chassidic celebration of Shabbat joy',
    pullQuote: 'From Friday through Saturday and into Sunday—the joy of Shabbat overflows every boundary of the week.',
    historyLead:
      'A classic example of how Chabad Chassidism redeems everyday folk melodies into vessels of holiness, Stav Ya Pitu turns a light-hearted Ukrainian-Russian drinking song into a joyful parable of carrying Friday night’s spiritual warmth all week long.',
    historyBody: [
      'According to Chabad tradition, Rabbi Menachem Mendel Schneerson (the Lubavitcher Rebbe) cherished the spiritual transformation of earthy Russian and Ukrainian folk songs—teaching that just as a person cannot contain their joy when Friday arrives, a Chassid brings the radiance of Shabbat into every weekday.',
      'Sung over L’chaim at Friday evening meals and Shabbat farbrengens, its driving rhythm builds stanza by stanza from Friday (Pyatnitsa) to Shabbat (Subbota) and Sunday (Nedilya).'
    ],
    tableCustom:
      'Sung briskly with clapping over Kiddush wine or L’chaim at Friday evening tables and Shabbat farbrengens.',
    russianHistoryLead:
      'Яркий пример хабадской традиции «возвышения искр»: народная украинско-русская песня была осмыслена хасидами как радостная притча о свете Шаббата, который переполняет всю неделю.',
    russianHistoryBody: [
      'Любавичские хасиды с особой теплотой относились к таким мелодиям, видя в них искренний порыв души: начав радоваться наступлению Шаббата в пятницу, человек уносит это духовное тепло в субботу и в начало новой недели.',
      'Нигун поют на фарбренгенах и за пятничным столом с нарастающим темпом и дружными хлопками.'
    ],
    russianTableCustom:
      'Исполняется в оживлённом темпе во время субботней трапезы и фарбренгенов с пожеланием «Лехаим!».',
    stanzas: [
      {
        number: 1,
        label: 'Friday / Пятница',
        hebrew: [
          'סְטָאוו יָא פִּיטוּ אוּ פְּיַאטְנִיצוּ,',
          'פְּרוֹפִּיוו שַׁבָּת אוּ פְּיַאטְנִיצוּ!'
        ],
        transliteration: [
          'Stav ya pitu u pyatnitzu,',
          'propiv Shabbat u pyatnitzu!'
        ],
        translation: [
          'I began to celebrate on Friday,',
          'pouring out joy for Shabbat already on Friday!'
        ],
        russian: [
          'Стал я пить в пятницу,',
          'встречая Шаббат уже в пятницу!'
        ]
      },
      {
        number: 2,
        label: 'Shabbat / Суббота',
        hebrew: [
          'אֶךְ, טוּ-דוּ-דוּ, שַׁבָּת קֹדֶשׁ,',
          'שִׂמְחָה וְאוֹרָה בְּיוֹם הַשַּׁבָּת,',
          'וְיַיִן יְשַׂמַּח לְבַב אֱנוֹשׁ,',
          'לְחַיִּים, לְחַיִּים וְלִבְרָכָה!'
        ],
        transliteration: [
          'Ech, tu-du-du, Shabbat kodesh,',
          'simchah ve-orah be-yom ha-Shabbat,',
          've-yayin yesamach levav enosh,',
          'le-chaim, le-chaim ve-li-verachah!'
        ],
        translation: [
          'Oh, tu-du-du, holy Sabbath—',
          'gladness and light upon the Sabbath day!',
          'Wine gladdens the human heart:',
          'to life, to life and to blessing!'
        ],
        russian: [
          'Эх, ту-ду-ду, святой Шаббат —',
          'радость и свет в день субботний!',
          'Вино веселит сердце человека:',
          'лехаим, лехаим — на жизнь и благословение!'
        ]
      }
    ],
    melodies: [
      {
        id: 'stav-ya-pitu-chabad',
        title: 'Lively Farbrengen Dance',
        tradition: 'Chabad Ukrainian-Russian Niggun',
        composerNote: 'Spirited folk-dance rhythm ideal for lively Shabbat table choruses.',
        tempoBpm: 128,
        timeSignature: '2/4',
        keySignature: 'E Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'E4', beats: 0.5, bass: 'E2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'B4', beats: 1 },
          { pitch: 'C5', beats: 0.5, bass: 'A2' },
          { pitch: 'B4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 0.5, bass: 'B2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 2, bass: 'E2' }
        ]
      }
    ]
  },
  {
    id: 'padah-beshalom',
    catalogNumber: 'ZEM. 29',
    title: 'Padah BeShalom',
    hebrewTitle: 'פָּדָה בְשָׁלוֹם',
    englishSubtitle: 'He Redeemed My Soul in Peace (Psalm 55:19)',
    russianTitle: 'Пада бе-Шалом (Избавил в мире душу мою)',
    russianSubtitle: 'Нигун освобождения Алтер Ребе (19 Кислева)',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch',
    author: 'King David (Psalm 55:19) · Chabad Melody',
    era: '1798 (19 Kislev Liberation)',
    origin: 'St. Petersburg & Liadi',
    language: 'Hebrew',
    meterNote: 'Triumphant Chabad march celebrating spiritual liberation and inner peace',
    pullQuote: 'He redeemed my soul in peace from the battle against me, for many were with me.',
    historyLead:
      'On 19 Kislev 5559 (November 1798), while Rabbi Shneur Zalman of Liadi—founder of Chabad—was reciting Psalm 55 inside the Peter and Paul Fortress in St. Petersburg, the decree of his sudden release arrived right as he reached the words "Padah ve-shalom nafshi."',
    historyBody: [
      'Known across the Chassidic world as the "Rosh Hashanah of Chassidus," 19 Kislev marked the vindication of Chassidic teachings. Every year—and at Shabbat farbrengens throughout the calendar—Padah BeShalom is sung as a hymn of inner freedom and calm courage.',
      'Its crisp marching melody moves smoothly from reflective minor phrases into a soaring, confident cadence that lifts the entire Shabbat table.'
    ],
    tableCustom:
      'Sung with joy on Friday evenings, Shabbat farbrengens, and especially during the festive celebrations of 19 Kislev.',
    russianHistoryLead:
      '19 Кислева 5559 года (1798 г.) в Петропавловской крепости Санкт-Петербурга основатель Хабада рабби Шнеур-Залман из Ляд читал 55-й псалом. Именно на словах «Пада бе-шалом нафши» («Избавил в мире душу мою») ему объявили о немедленном освобождении.',
    russianHistoryBody: [
      'Этот день стал «Новым годом хасидизма», а стих «Пада бе-Шалом» — гимном духовной свободы и торжества света Торы.',
      'Его радостная, торжественная мелодия объединяет за субботним столом и на фарбренгенах всех, кто ищет внутреннего покоя и стойкости.'
    ],
    russianTableCustom:
      'Поётся за субботней трапезой и на фарбренгенах, особенно в дни празднования 19 Кислева.',
    stanzas: [
      {
        number: 1,
        label: 'Psalm 55:19',
        hebrew: [
          'פָּדָה בְשָׁלוֹם נַפְשִׁי מִקֲּרָב לִי,',
          'כִּי בְרַבִּים הָיוּ עִמָּדִי.'
        ],
        transliteration: [
          'Padah ve-shalom nafshi mi-kerav li,',
          'ki ve-rabim hayu imadi.'
        ],
        translation: [
          'He has redeemed my soul in peace from the struggle against me,',
          'for many were standing with me.'
        ],
        russian: [
          'Избавил в мире душу мою от битвы против меня,',
          'ибо многие были со мною.'
        ]
      }
    ],
    melodies: [
      {
        id: 'padah-beshalom-march',
        title: '19 Kislev Liberation March',
        tradition: 'Chabad-Lubavitch Standard',
        composerNote: 'Resolute, uplifting Chassidic march commemorating the St. Petersburg liberation.',
        tempoBpm: 114,
        timeSignature: '4/4',
        keySignature: 'G Minor',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'D5', beats: 1.5, bass: 'G2' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'Bb4', beats: 1, bass: 'Eb2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'tzama-lecha-nafshi',
    catalogNumber: 'ZEM. 30',
    title: 'Tzama Lecha Nafshi (Ech Ti Duren Marko)',
    hebrewTitle: 'צָמְאָה לְךָ נַפְשִׁי',
    englishSubtitle: 'My Soul Thirsts for You — Bilingual Hebrew & Ukrainian-Russian Niggun',
    russianTitle: 'Цама леха нафши (Эх ты, дурень Марко)',
    russianSubtitle: 'Жаждет Тебя душа моя — Псалом 63 и притча о ярмарке',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch (Hebrew & Russian)',
    author: 'King David (Psalm 63) · Arranged by the Lubavitcher Rebbe',
    era: '1954 (Introduced by the Rebbe)',
    origin: 'Ukraine & Crown Heights, New York',
    language: 'Russian & Hebrew',
    meterNote: 'Two-part Chabad masterpiece: yearning Psalm 63 opening followed by an incandescent Slavic marketplace refrain',
    pullQuote: 'My soul thirsts for You, my flesh longs for You—why go to the market if you neither buy nor sell?',
    historyLead:
      'Introduced by the Lubavitcher Rebbe in 1954, Tzama Lecha Nafshi is one of the crowning jewels of Chabad music—braiding King David’s thirst for God (Psalm 63) directly into a witty Ukrainian-Russian folk refrain about a traveler named Marko at the fair.',
    historyBody: [
      'The Rebbe explained the deep parable hidden inside the Slavic refrain ("Ech ti duren Marko, na shto idyosh na yarmarku — ni kupuyesh, ni prodayesh..."): this physical world is a bustling marketplace ("yarmarka"). A soul descends into the world only to acquire eternal treasures—Torah, kindness, and mitzvot. How foolish to walk through the fair all day without making a single worthy trade!',
      'At Shabbat day meals and Chabad farbrengens, the room hushes during the soulful Hebrew opening of Psalm 63, then erupts into soaring joy when the Russian-Ukrainian refrain begins.'
    ],
    tableCustom:
      'A signature centerpiece of Shabbat midday meals and farbrengens across Chabad communities around the world.',
    russianHistoryLead:
      'Этот знаменитый нигун был представлен Любавичским Ребе в 1954 году. Он удивительным образом соединяет пламенную жажду души из 63-го псалма с народной украинско-русской припевкой о Марко, который ходит по ярмарке.',
    russianHistoryBody: [
      'Ребе раскрыл глубокий хасидский смысл этой притчи: наш материальный мир подобен шумной ярмарке, куда душа спускается ради единственной цели — «купить» вечные сокровища Торы и добрых дел. Как неразумно бродить по ярмарке жизни, ничего не приобретая и только создавая суету!',
      'За субботним столом нигун начинается с глубокого, трепетного напева «Цама леха нафши», а затем переходит в живой и радостный припев на русском и украинском языках.'
    ],
    russianTableCustom:
      'Исполняется на субботней дневной трапезе и фарбренгенах: сначала медленно и сосредоточенно, затем радостно и ритмично.',
    stanzas: [
      {
        number: 1,
        label: 'Psalm 63:2–3 / Псалом 63',
        hebrew: [
          'צָמְאָה לְךָ נַפְשִׁי, כָּמַהּ לְךָ בְשָׂרִי,',
          'בְּאֶרֶץ צִיָּה וְעָיֵף בְּלִי מָיִם.',
          'כֵּן בַּקֹּדֶשׁ חֲזִיתִיךָ,',
          'לִרְאוֹת עֻזְּךָ וּכְבוֹדֶךָ.'
        ],
        transliteration: [
          'Tzama lecha nafshi, kamah lecha vesari,',
          'be-eretz tziyah ve-ayef beli mayim.',
          'Ken ba-kodesh chaziticha,',
          'li-r’ot uzecha u-chevodecha.'
        ],
        translation: [
          'My soul thirsts for You, my flesh yearns for You,',
          'in a parched and weary land without water.',
          'So have I beheld You in the sanctuary,',
          'to gaze upon Your strength and Your glory.'
        ],
        russian: [
          'Жаждет Тебя душа моя, томится по Тебе плоть моя',
          'в земле сухой и истомлённой, безводной.',
          'Так во святилище я созерцал Тебя,',
          'чтобы увидеть силу Твою и славу Твою.'
        ]
      },
      {
        number: 2,
        label: 'The Marketplace Parable / Притча о ярмарке',
        hebrew: [
          'אֶךְ טִי דוּרֶן מַארְקוֹ, נָא שְׁטוֹ אִידְיוֹשׁ נָא יַארְמַרְקוּ,',
          'נִי קוּפּוּיֶשׁ, נִי פְּרוֹדָאיֶשׁ, טוֹלְקוֹ רוֹבִּישׁ סְווַארְקוּ!'
        ],
        transliteration: [
          'Ech ti duren Marko, na shto idyosh na yarmarku,',
          'ni kupuyesh, ni prodayesh, tolko robish svarku!'
        ],
        translation: [
          'Oh you foolish Marko, why do you walk to the marketplace—',
          'you neither buy nor sell, you only stir up commotion!'
        ],
        russian: [
          'Эх ты, дурень Марко, на что идёшь на ярмарку —',
          'ни покупаешь, ни продаёшь, только делаешь ссору!'
        ]
      }
    ],
    melodies: [
      {
        id: 'tzama-lecha-chabad',
        title: 'Lubavitcher Rebbe Setting (1954)',
        tradition: 'Chabad-Lubavitch Classic',
        composerNote: 'Begins in yearning D minor for Psalm 63 before brightening into the spirited marketplace chorus.',
        tempoBpm: 102,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'D4', beats: 1.5, bass: 'D2' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'asader-liseudata',
    catalogNumber: 'ZEM. 31',
    title: 'Asader LiSeudata',
    hebrewTitle: 'אַסַדֵּר לִסְעוּדָתָא',
    englishSubtitle: 'I Will Prepare the Shabbat Morning Feast',
    russianTitle: 'Асадер ли-сеудата (Устрою я трапезу)',
    russianSubtitle: 'Гимн Аризаля на утреннюю трапезу в хабадском напеве',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['chabad', 'sephardic', 'ashkenazi'],
    traditionLabel: 'Chabad & Safed Kabbalistic',
    author: 'Rabbi Isaac Luria (The Arizal)',
    era: 'Mid-16th Century (Chabad Setting 19th c.)',
    origin: 'Safed & Lubavitch',
    language: 'Aramaic',
    acrostic: 'A-S-D-R / Hidden signature of Rabbi Isaac Luria',
    meterNote: 'Second hymn of the Arizal’s Aramaic Shabbat trilogy, beloved at Chabad Shabbat lunches',
    pullQuote: 'I arrange the festive meal at the bright morning hour of Shabbat, inviting the Ancient of Days.',
    historyLead:
      'The daytime centerpiece of Rabbi Isaac Luria’s famed Aramaic trilogy, Asader LiSeudata holds a place of special reverence in Chabad-Lubavitch, where Chassidim sing it at Shabbat lunch to a soulful, stately niggun.',
    historyBody: [
      'In Kabbalah, the Shabbat daytime meal corresponds to Atika Kadisha—the highest level of serene Divine delight. The Arizal depicts the table as a sacred vessel receiving abundant spiritual blessing without effort or strain.',
      'Chabad Siddurim (Tehillat Hashem) print the Arizal’s three Aramaic hymns right beside each meal’s Kiddush, making Asader LiSeudata a staple of Lubavitcher Shabbat afternoon gatherings.'
    ],
    tableCustom:
      'Sung warmly right after daytime Kiddush and HaMotzi at Chabad Shabbat lunch tables.',
    russianHistoryLead:
      'Центральный арамейский гимн рабби Ицхака Лурии (Аризаля) для дневной субботней трапезы, занимающий особое место в сидуре «Тегилат Гашем» и в субботней традиции Хабада.',
    russianHistoryBody: [
      'Согласно учению Каббалы и хасидизма, утренняя трапеза Шаббата раскрывает высший уровень Божественного благоволения — «Атика Кадиша», дарующий душе покой и изобилие.',
      'В домах Хабада этот гимн поют после дневного Кидуша на глубокий и возвышенный хасидский напев.'
    ],
    russianTableCustom:
      'Поётся за дневной субботней трапезой вскоре после Кидуша и благословения на халу.',
    stanzas: [
      {
        number: 1,
        hebrew: [
          'אַסַדֵּר לִסְעוּדָתָא בְּצַפְרָא דְּשַׁבַּתָּא,',
          'וְאַזְמִין בָּהּ הַשְׁתָּא עַתִּיקָא קַדִּישָׁא.'
        ],
        transliteration: [
          'Asader li-seudata be-tzafra de-Shabbata,',
          've-azmin bah hashta Atika Kadisha.'
        ],
        translation: [
          'I arrange the festive meal on the morning of Shabbat,',
          'and invite to it now the Holy Ancient One.'
        ],
        russian: [
          'Устрою я трапезу утром в Шаббат,',
          'и приглашу на неё ныне Святого Древнего Днями.'
        ]
      },
      {
        number: 2,
        hebrew: [
          'נְהוֹרֵהּ יִשְׁרֵי בָּהּ בְּקִדּוּשָׁא רַבָּא,',
          'וּבְחַמְרָא טָבָא דְּבֵהּ תֶּחֱדֵי נַפְשָׁא.'
        ],
        transliteration: [
          'Nehoreh yishrei bah be-kidusha raba,',
          'u-ve-chamra tava de-veh techedei nafsha.'
        ],
        translation: [
          'May His radiance dwell within it through the great Kiddush,',
          'and through fine wine by which the soul rejoices.'
        ],
        russian: [
          'Да пребудет свет Его в ней через великий Кидуш',
          'и доброе вино, от которого радуется душа.'
        ]
      },
      {
        number: 3,
        hebrew: [
          'שַׁבָּת הִיא לַיְיָ בְּרָכָה וְשָׁלוֹם,',
          'לְעַם סְגֻלָּתוֹ מֵעַתָּה וְעַד עוֹלָם.'
        ],
        transliteration: [
          'Shabbat hi la-Adonai berachah ve-shalom,',
          'le-am segulato me-atah ve-ad olam.'
        ],
        translation: [
          'It is a Sabbath to the Eternal—blessing and peace',
          'for His treasured people from now and forevermore.'
        ],
        russian: [
          'Это Шаббат для Всевышнего — благословение и мир',
          'Его избранному народу отныне и вовеки.'
        ]
      }
    ],
    melodies: [
      {
        id: 'asader-chabad-melody',
        title: 'Chabad Daytime Table Niggun',
        tradition: 'Chabad-Lubavitch',
        composerNote: 'Warm, contemplative waltz-feel melody from the Lubavitch Shabbat lunch repertoire.',
        tempoBpm: 94,
        timeSignature: '3/4',
        keySignature: 'C Minor',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'C5', beats: 2, bass: 'C2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'Ab4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 2, bass: 'F2' },
          { pitch: 'Eb4', beats: 1, bass: 'Eb2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'Eb4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'Eb4', beats: 1, bass: 'C2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 3, bass: 'C2' }
        ]
      }
    ]
  },
  {
    id: 'arba-bavot',
    catalogNumber: 'ZEM. 32',
    title: 'Arba Bavot (The Alter Rebbe’s Niggun)',
    hebrewTitle: 'נִגּוּן אַרְבַּע בָּבוֹת',
    englishSubtitle: 'The Four-Stanza Melody of Spiritual Ascent',
    russianTitle: 'Арба Бавот (Нигун четырёх строф Алтер Ребе)',
    russianSubtitle: 'Священный нигун восхождения души по четырём мирам',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch',
    author: 'Rabbi Shneur Zalman of Liadi (The Alter Rebbe)',
    era: 'Late 18th Century (1745–1812)',
    origin: 'Liozna & Liadi, Belarus',
    language: 'Wordless Niggun (Dveikus)',
    meterNote: 'Four wordless musical movements ascending through Atzilut, Beriah, Yetzirah, and Asiyah',
    pullQuote: 'Words are the pen of the heart, but melody is the pen of the soul.',
    historyLead:
      'Composed by Rabbi Shneur Zalman of Liadi, author of the Tanya and founder of Chabad, Arba Bavot (literally "Four Stanzas") is the most sacred melody in the Chabad musical canon—reserved for moments of profound awe, weddings, sacred anniversaries, and twilight contemplation.',
    historyBody: [
      'The Alter Rebbe taught that while speech is bounded by letters and logic, a wordless niggun speaks directly from the essence of the soul. Each of the four movements of Arba Bavot corresponds to one of the four spiritual realms of Kabbalah (Asiyah, Yetzirah, Beriah, and Atzilut), lifting the singer step by step from earthly longing to quiet union with the Infinite.',
      'By Chabad custom, the niggun is sung slowly, deliberately, and with deep reverence—never casually—turning any room at twilight into a sanctuary.'
    ],
    tableCustom:
      'Sung slowly without words ("Ay-yay-yay / Oy-yoy-yoy") at sacred Chabad gatherings, weddings, Yom Kippur eve, and deeply reflective Seudah Shlishit moments.',
    russianHistoryLead:
      '«Нигун четырёх строф» (Арба Бавот), созданный основателем Хабада и автором «Тании» рабби Шнеуром-Залманом из Ляд, — самая возвышенная и трепетная мелодия хабадского наследия.',
    russianHistoryBody: [
      'Алтер Ребе учил: «Речь — перо сердца, но мелодия — перо души». Четыре части этого бессловесного нигуна соответствуют четырём духовным мирам Каббалы (Асия, Ецира, Брия и Ацилут), шаг за шагом вознося поющего от земной тоски к чистому единению с Творцом.',
      'По хабадскому обычаю Арба Бавот исполняют только в особые, возвышенные минуты — на свадьбах, в святые памятные даты и в тихие сумерки третьей субботней трапезы.'
    ],
    russianTableCustom:
      'Исполняется неспешно, с глубоким сосредоточением и благоговением в возвышенные минуты третьей трапезы и особых собраний.',
    stanzas: [
      {
        number: 1,
        label: 'Stanza I — Asiyah (Awakening)',
        hebrew: ['בָּבָא א׳ — עוֹלַם הָעֲשִׂיָּה (נִגּוּן בְּלִי מִלִּים)'],
        transliteration: ['Oy-yoy-yoy... ay-yay-yay... (Slow, low ascending contemplation)'],
        russianTransliteration: ['Ой-ёй-ёй... ай-яй-яй... (Медленное, сосредоточенное вступление)'],
        translation: [
          'First Movement (World of Action): The soul awakens from the material world and turns its gaze upward.'
        ],
        russian: [
          'Первая строфа (Мир Асия — Действие): Душа пробуждается в материальном мире и обращает взор ввысь.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II — Yetzirah (Yearning)',
        hebrew: ['בָּבָא ב׳ — עוֹלַם הַיְּצִירָה (הִתְעוֹרְרוּת הַלֵּב)'],
        transliteration: ['Ay-yay-yay... oy-yoy-yoy... (Rising emotional cadence)'],
        russianTransliteration: ['Ай-яй-яй... ой-ёй-ёй... (Восходящий сердечный напев)'],
        translation: [
          'Second Movement (World of Formation): The heart expands with love, longing, and tender devotion.'
        ],
        russian: [
          'Вторая строфа (Мир Ецира — Формирование): Сердце наполняется любовью, трепетом и глубокой тоской по Всевышнему.'
        ]
      },
      {
        number: 3,
        label: 'Stanza III — Beriah (Contemplation)',
        hebrew: ['בָּבָא ג׳ — עוֹלַם הַבְּרִיאָה (הִתְבּוֹנְנוּת)'],
        transliteration: ['Ay-yay-yay... (Soaring high register of intellectual awe)'],
        russianTransliteration: ['Ай-яй-яй... (Высокий парящий регистр созерцания)'],
        translation: [
          'Third Movement (World of Creation): The mind ascends into spacious serenity and wonder.'
        ],
        russian: [
          'Третья строфа (Мир Брия — Творение): Разум возносится к глубокому созерцанию и тихому благоговению.'
        ]
      },
      {
        number: 4,
        label: 'Stanza IV — Atzilut (Union)',
        hebrew: ['בָּבָא ד׳ — עוֹלַם הָאֲצִילוּת (דְּבֵקוּת)'],
        transliteration: ['Oy-yoy-yoy... (Luminous descent into quiet peace)'],
        russianTransliteration: ['Ой-ёй-ёй... (Светлое нисхождение к тихому покою)'],
        translation: [
          'Fourth Movement (World of Emanation): Pure dveikus—clinging to the Divine in wordless stillness.'
        ],
        russian: [
          'Четвёртая строфа (Мир Ацилут — Эманация): Чистое «двекут» — безмолвное единение души с Источником.'
        ]
      }
    ],
    melodies: [
      {
        id: 'arba-bavot-dveikus',
        title: 'Four-Part Dveikus Contemplation',
        tradition: 'Alter Rebbe of Liadi (Chabad)',
        composerNote: 'Slow, reverent four-phrase modal meditation tracing the ascent and serene return of the soul.',
        tempoBpm: 66,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'F4', beats: 1.5, bass: 'D2' },
          { pitch: 'E4', beats: 0.5 },
          { pitch: 'D4', beats: 2, bass: 'D2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'Bb4', beats: 1.5, bass: 'G2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'C5', beats: 2, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1.5, bass: 'C3' },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'E4', beats: 2, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 4, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'niggun-shamil',
    catalogNumber: 'ZEM. 33',
    title: 'Shamil (Niggun of the Soul’s Longing)',
    hebrewTitle: 'נִגּוּן שָׁאמִיל',
    englishSubtitle: 'The Mountain Song of Exile and Return',
    russianTitle: 'Нигун Шамиля',
    russianSubtitle: 'Горская мелодия тоски души и возвращения домой',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch (Caucasus / Russia)',
    author: 'Caucasian Mountain Melody · Elevated by the Lubavitcher Rebbe',
    era: '19th Century (Introduced to Chabad in 1958)',
    origin: 'Caucasus Mountains & Crown Heights',
    language: 'Wordless Niggun (Dveikus)',
    meterNote: 'Three-part narrative melody moving from sorrowful captivity to radiant reunion',
    pullQuote: 'A soul descends from the highest peaks into the valleys of this world, yet never forgets the song of home.',
    historyLead:
      'Taught by the Lubavitcher Rebbe at a famous 1958 Simchat Torah farbrengen, the Shamil Niggun tells the story of Imam Shamil—the Caucasian mountain leader captured and taken far from his peaks—who composed a three-part melody of longing, hope, and eventual joy.',
    historyBody: [
      'The Rebbe drew an unforgettable Chassidic allegory from the melody: every human soul is a free mountain dweller descended from the sublime heights of heaven into the confinement of physical existence. In the first part, the soul weeps in remembrance of its celestial home; in the second, it awakens to hope; in the third, it discovers that through Torah, Shabbat, and kindness, it can turn exile itself into a palace of joy.',
      'Its deeply expressive minor phrases make it one of the most moving Seudah Shlishit melodies in the Chabad repertoire.'
    ],
    tableCustom:
      'Sung softly at Seudah Shlishit as twilight settles, building from contemplative quiet into an uplifting, rhythmic third section.',
    russianHistoryLead:
      'Эту потрясающую кавказскую мелодию Любавичский Ребе раскрыл на фарбренгене в Симхат Тора 1958 года как глубокую притчу о душе, спустившейся с небесных вершин в земной мир.',
    russianHistoryBody: [
      'Первая часть нигуна — тихий плач тоски по утраченной высоте; вторая — проблеск надежды и вера в освобождение; третья — торжество духа, который находит радость и смысл, превращая сам земной мир в жилище для Всевышнего.',
      'В хабадской традиции нигун Шамиля особенно часто поют в сумерках третьей субботней трапезы.'
    ],
    russianTableCustom:
      'Поётся без слов на третьей субботней трапезе: медленно и проникновенно в начале, переходя к светлому подъёму в финале.',
    stanzas: [
      {
        number: 1,
        label: 'Part I — Remembrance of the Peaks',
        hebrew: ['חֵלֶק א׳ — הַנְּשָׁמָה בַּגָּלוּת'],
        transliteration: ['Ay-yay-yay... (Mournful mountain call of the soul)'],
        russianTransliteration: ['Ай-яй-яй... (Проникновенный горский напев тоски души)'],
        translation: [
          'The soul remembers the lofty heights from which it descended and longs for home.'
        ],
        russian: [
          'Часть I: Душа вспоминает небесные вершины, с которых спустилась, и тоскует по дому.'
        ]
      },
      {
        number: 2,
        label: 'Part II — Awakening Hope',
        hebrew: ['חֵלֶק ב׳ — תִּקְוַת הַגְּאֻלָּה'],
        transliteration: ['Oy-yoy-yoy... (Lifting cadence of courage and faith)'],
        russianTransliteration: ['Ой-ёй-ёй... (Восходящий напев надежды и веры)'],
        translation: [
          'A quiet spark of trust awakens—knowing no distance can separate the soul from its Creator.'
        ],
        russian: [
          'Часть II: Пробуждается искра надежды — ничто не способно отделить душу от Творца.'
        ]
      },
      {
        number: 3,
        label: 'Part III — Joy of Return',
        hebrew: ['חֵלֶק ג׳ — שִׂמְחַת הַשִּׁיבָה'],
        transliteration: ['Ay-yay-yay! (Triumphant, dancing celebration)'],
        russianTransliteration: ['Ай-яй-яй! (Радостное, торжествующее возвращение)'],
        translation: [
          'Captivity transforms into song as the soul rejoices in its return.'
        ],
        russian: [
          'Часть III: Тоска превращается в светлую радость освобождения и возвращения.'
        ]
      }
    ],
    melodies: [
      {
        id: 'shamil-caucasus',
        title: 'Three-Part Mountain Niggun',
        tradition: 'Chabad-Lubavitch (1958)',
        composerNote: 'Expressive Caucasian modal contours shifting from deep yearning to buoyant lift.',
        tempoBpm: 84,
        timeSignature: '4/4',
        keySignature: 'E Hijaz / E Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'E4', beats: 1.5, bass: 'E2' },
          { pitch: 'G#4', beats: 0.5 },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'B4', beats: 0.5 },
          { pitch: 'C5', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 3, bass: 'E2' }
        ]
      }
    ]
  },
  {
    id: 'nye-zhuritsi-chloptsi',
    catalogNumber: 'ZEM. 34',
    title: 'Nye Zhuritsi Chloptsi',
    hebrewTitle: 'נְיֶה זְ׳וּרִיצִי חְלוֹפְּצִי',
    englishSubtitle: 'Do Not Worry, Friends — Journey to Lubavitch',
    russianTitle: 'Не журиться, хлопцы (Не печальтесь, ребята)',
    russianSubtitle: 'Знаменитый хабадский нигун дороги в Любавичи',
    meal: 'motzaei-shabbat',
    mealLabel: 'Motza’ei Shabbat',
    traditions: ['chabad'],
    traditionLabel: 'Chabad-Lubavitch (Russian / Ukrainian)',
    author: 'Chassidim of the Tzemach Tzedek',
    era: 'Mid-19th Century (c. 1840s)',
    origin: 'Ukraine & Lubavitch, Belarus',
    language: 'Russian / Ukrainian',
    meterNote: 'Classic upbeat Russian-Ukrainian Chassidic travel song for Melaveh Malkah and farbrengens',
    pullQuote: 'Do not worry, friends, about what will happen to us—we are journeying together to Lubavitch!',
    historyLead:
      'Composed by Ukrainian Chassidim traveling by horse-drawn wagon toward the town of Lubavitch to visit the third Chabad Rebbe (the Tzemach Tzedek), Nye Zhuritsi Chloptsi is the most famous Slavic-language Chassidic song in Jewish history.',
    historyBody: [
      'When Chassidim gathered along dusty roads with barely a coin in their pockets, they encouraged one another in lively Ukrainian-Russian verse: "Do not worry, boys, what will become of us! We will stop at the inn, say L’chaim, and arrive together at the Rebbe in Lubavitch!"',
      'Sung joyfully after Havdalah at Melaveh Malkah ("Escorting the Sabbath Queen"), the song carries the brotherhood and optimism of Shabbat right onto the road of the new week.'
    ],
    tableCustom:
      'A favorite Saturday night Melaveh Malkah and farbrengen anthem—sung arm-in-arm with joyful chorus clapping to greet the new week.',
    russianHistoryLead:
      'Сложенная хасидами по пути в местечко Любавичи к третьему Ребе Хабада — Цемах Цедеку, «Не журиться, хлопцы» стала самой известной хасидской песней на украинском и русском языках.',
    russianHistoryBody: [
      'Даже в долгой дороге и стеснённых обстоятельствах хасиды подбадривали друг друга этой светлой песней: не тревожьтесь, друзья, что с нами будет — ведь мы держим путь к свету Торы и к Ребе в Любавичи!',
      'На исходе Шаббата, за трапезой Мелаве Малка, эта мелодия наполняет дом братским теплом и добрым настроем на всю грядущую неделю.'
    ],
    russianTableCustom:
      'Поётся на исходе Шаббата (Мелаве Малка) и на фарбренгенах, провожая Царицу Субботу с радостью и пожеланием «Шавуа тов!».',
    stanzas: [
      {
        number: 1,
        label: 'Refrain / Припев',
        isRefrain: true,
        hebrew: [
          'נְיֶה זְ׳וּרִיצִי חְלוֹפְּצִי,',
          'שְׁטוֹ זְ׳ה נַאם בּוּדְיֶט —',
          'מִי יֶדְיֶם דוֹ לְיוּבַּאוִויטְשׁ,',
          'אוֹי, גוּט וֶועט זַיין!'
        ],
        transliteration: [
          'Nye zhuritsi chloptsi,',
          'shto zhe nam budyet —',
          'mi yedyem do Lyubavitch,',
          'oy, gut vet zayn!'
        ],
        translation: [
          'Do not worry, friends,',
          'about what will become of us—',
          'we are journeying to Lubavitch,',
          'oh, all will be well!'
        ],
        russian: [
          'Не печальтесь, ребята,',
          'что же с нами будет —',
          'мы едем в Любавичи,',
          'ой, всё будет хорошо!'
        ]
      },
      {
        number: 2,
        label: 'Along the Road / В дороге',
        hebrew: [
          'אוּ קַארְטְשְׁמֶע מִי זַאיֶדְיֶם,',
          'שְׁנַאפְּס מִי וִויפְּיֶם,',
          'אֵלִיָּהוּ הַנָּבִיא — שָׁבוּעַ טוֹב!',
          'מִי יֶדְיֶם דוֹ לְיוּבַּאוִויטְשׁ!'
        ],
        transliteration: [
          'U kartshme mi zayedyem,',
          'shnaps mi vipyem,',
          'Eliyahu ha-navi — Shavua tov!',
          'Mi yedyem do Lyubavitch!'
        ],
        translation: [
          'At the wayside inn we’ll pause together,',
          'raise a glass in fellowship—',
          'Elijah the Prophet, a blessed week to all!',
          'We are journeying to Lubavitch!'
        ],
        russian: [
          'Заедем в корчму по пути,',
          'поднимем чарку за друзей —',
          'Пророк Элиягу, доброй недели!',
          'Мы едем в Любавичи!'
        ]
      }
    ],
    melodies: [
      {
        id: 'nye-zhuritsi-lubavitch',
        title: 'Lubavitch Road Melody',
        tradition: 'Chabad-Lubavitch (Tzemach Tzedek Era)',
        composerNote: 'Buoyant, unmistakable East Slavic Chassidic melody that invites the whole table to sway and clap.',
        tempoBpm: 122,
        timeSignature: '4/4',
        keySignature: 'A Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'C5', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'E4', beats: 2, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'C5', beats: 1.5, bass: 'C3' },
          { pitch: 'B4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' }
        ]
      }
    ]
  }
];
