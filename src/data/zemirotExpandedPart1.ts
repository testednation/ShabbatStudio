import { ZemiraSong } from '../types/zemirot';

export const EXPANDED_SHABBAT_AND_PIYYUT_SONGS: ZemiraSong[] = [
  {
    id: 'mah-yedidut',
    catalogNumber: 'ZEM. 35',
    title: 'Mah Yedidut',
    hebrewTitle: 'מַה יְּדִידוּת מְנוּחָתֵךְ',
    englishSubtitle: 'How Beloved Is Your Rest, Queen Shabbat',
    russianTitle: 'Ма едидут менухатех',
    russianSubtitle: 'Как сладок твой покой, Царица Суббота',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi', 'chabad'],
    traditionLabel: 'Ashkenazi & Chabad Classic',
    author: 'Menachem (Acrostic: מְנַחֵם)',
    era: '16th–17th Century',
    origin: 'Ashkenaz / Eastern Europe',
    language: 'Hebrew',
    acrostic: 'מְנַחֵם (Menachem — initials of stanzas 1–4)',
    meterNote: 'Joyous refrain celebrating Queen Shabbat followed by four rhyming acrostic stanzas',
    pullQuote: 'How beloved is your rest, O Queen Shabbat—therefore we run to greet you, come O bride, princess!',
    historyLead:
      'Signed in its stanzas with the acrostic “Menachem,” Mah Yedidut paints one of the warmest domestic portraits in all of Shabbat liturgy: fresh bread, glowing candles, rich stews, and the quiet joy of setting worldly worries aside.',
    historyBody: [
      'Blending Kabbalistic imagery of Shabbat as bride and queen with earthly culinary delight—fat fowl, aged wine, and spiced delicacies—the poet insists that physical pleasure on Shabbat is itself a spiritual mitzvah.',
      'Its closing stanza compares the peace of the Shabbat table directly to the radiance of the World to Come, making it a staple of Friday night tables across Poland, Lithuania, and contemporary homes worldwide.'
    ],
    tableCustom:
      'Sung enthusiastically during the Friday night main course, often alternating a brisk clapping refrain with tender, lyrical verses.',
    russianHistoryLead:
      'Подписанный акростихом «Менахем», этот гимн соединяет мистический образ Царицы Субботы с тёплой радостью домашнего стола, свечей и субботнего угощения.',
    russianTableCustom:
      'Поют за пятничной трапезой, подхватывая всем столом радостный припев «Ма едидут».',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        acrosticLetter: 'מ',
        label: 'Refrain · Beloved Rest',
        hebrew: [
          'מַה יְּדִידוּת מְנוּחָתֵךְ, אַתְּ שַׁבָּת הַמַּלְכָּה,',
          'בְּכֵן נָרוּץ לִקְרָאתֵךְ, בּוֹאִי כַלָּה נְסִיכָה.',
          'לְבוּשׁ בִּגְדֵי חֲמוּדוֹת, לְהַדְלִיק נֵר בִּבְרָכָה,',
          'וְתִכְלֶה כָל הָעֲבוֹדָה, לֹא תַעֲשׂוּ מְלָאכָה.'
        ],
        transliteration: [
          'Mah yedidut menuchatech, at Shabbat hamalkah,',
          'Bechen narutz likratech, bo’i chalah nesichah.',
          'Levush bigdei chamudot, lehadlik ner bivrachah,',
          'Vetichleh chol ha’avodah, lo ta’asu melachah.'
        ],
        translation: [
          'How beloved is your rest, you who are Queen Shabbat;',
          'Therefore we run to greet you—come, O royal bride!',
          'Dressed in festive garments, kindling the lamp with blessing,',
          'All weekday labor ceases; no toil shall be done.'
        ],
        russian: [
          'Как сладок твой покой, о Царица Суббота!',
          'Поэтому мы спешим навстречу тебе: войди, невеста-княгиня!',
          'Облачённые в праздничные одежды, зажигая свечи с благословением,',
          'Мы завершаем всякий будничный труд и отдыхаем.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'נ',
        label: 'Stanza II · Delight of the Table',
        hebrew: [
          'נַחֲלַת יַעֲקֹב יִירָשׁ, בְּלִי מְצָרִים נַחֲלָה,',
          'וִיכַבְּדוּהוּ עָשִׁיר וָרָשׁ, וְתִזְכּוּ לִגְאֻלָּה.',
          'יוֹם שַׁבָּת אִם תִּשְׁמֹרוּ, וִהְיִיתֶם לִי סְגֻלָּה,',
          'שֵׁשֶׁת יָמִים תַּעֲבֹדוּ, וּבַשְּׁבִיעִי נָגִילָה.'
        ],
        transliteration: [
          'Nachalat Ya’akov yirash, beli metzarim nachalah,',
          'Vichabduhu ashir varash, vetizku lig’ulah.',
          'Yom Shabbat im tishmoru, vih’yitem li segulah,',
          'Sheshet yamim ta’avodu, uvashvi’i nagilah.'
        ],
        translation: [
          'He shall inherit Jacob’s boundless heritage;',
          'Rich and poor alike honor it and merit redemption.',
          '“If you guard the Sabbath day, you shall be My treasured people—',
          'Six days you shall work, and on the seventh we shall rejoice!”'
        ],
        russian: [
          'Безграничный удел Яакова обретёт хранящий Субботу;',
          'Богатый и бедный чтят её и удостаиваются избавления.',
          '«Если сбережёте день субботний, станете Моим сокровищем:',
          'Шесть дней трудитесь, а в седьмой возвеселимся!»'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ח',
        label: 'Stanza III · Taste of Eden',
        hebrew: [
          'חֵפֶץ אֱלֹהִים בָּחַר בָּךְ, מִכָּל יְמֵי שָׁבוּעַ,',
          'בָּךְ נָח יוֹצֵר עוֹלָמוֹ, וּבֵרַךְ יוֹם הַשְּׁבִיעִי.',
          'מֵעֵין עוֹלָם הַבָּא, יוֹם שַׁבָּת מְנוּחָה,',
          'כָּל הַמִּתְעַנְּגִים בָּהּ, יִזְכּוּ לְרוֹב שִׂמְחָה.'
        ],
        transliteration: [
          'Chefetz Elohim bachar bach, mikol yemei shavu’a,',
          'Bach nach yotzer olamo, uverach yom hashvi’i.',
          'Me’ein olam haba, yom Shabbat menuchah,',
          'Kol hamit’angim bah, yizku lerov simchah.'
        ],
        translation: [
          'God’s desire chose you above every day of the week;',
          'On you the Creator rested and blessed the seventh day.',
          'A foretaste of the World to Come is this day of Sabbath rest—',
          'All who delight in her shall merit abundant joy.'
        ],
        russian: [
          'Воля Всевышнего избрала тебя среди всех дней недели;',
          'В тебя покоился Творец мира и благословил седьмой день.',
          'Предвкушение Грядущего мира — день субботнего покоя;',
          'Все наслаждающиеся им удостоятся великой радости.'
        ]
      }
    ],
    melodies: [
      {
        id: 'mah-yedidut-classic',
        title: 'Joyful Table Waltz',
        tradition: 'Eastern European Ashkenazi',
        composerNote: 'Warm, lilting melody with a bright lift on the Queen Shabbat refrain.',
        tempoBpm: 112,
        timeSignature: '4/4',
        keySignature: 'G Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'D5', beats: 1.5, bass: 'G2' },
          { pitch: 'C5', beats: 0.5 },
          { pitch: 'B4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1.5, bass: 'C3' },
          { pitch: 'B4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'azamer-bishvachin',
    catalogNumber: 'ZEM. 36',
    title: 'Azamer BiShvachin',
    hebrewTitle: 'אֲזַמֵּר בִּשְׁבָחִין',
    englishSubtitle: 'I Shall Sing With Praises — Arizal’s Friday Night Hymn',
    russianTitle: 'Азамер бишвахин',
    russianSubtitle: 'Гимн Аризаля на вечер Шаббата (арамейский)',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Safed Kabbalah · Arizal Trilogy',
    author: 'Rabbi Isaac Luria (HaAri HaKadosh)',
    era: 'c. 1571',
    origin: 'Safed (Tzfat), Land of Israel',
    language: 'Aramaic',
    acrostic: 'אֲנִי יִצְחָק לוּרְיָא חָזָק (I, Isaac Luria, be strong)',
    meterNote: 'First of the Arizal’s three Aramaic Shabbat meal hymns (with Asader LiSeudata and Bnei Heichala)',
    pullQuote: 'I shall sing with praises to enter the gates of the field of sacred apples.',
    historyLead:
      'Composed in the Galilean hills of Safed by Rabbi Isaac Luria (the Arizal), Azamer BiShvachin opens his celebrated Aramaic trilogy for the three Shabbat meals.',
    historyBody: [
      'Drawn from the mystical imagery of the Zohar, the hymn invites the soul into the “field of sacred apples” (chakal tapuchin kadishin) where heaven and earth unite as Friday evening candles are lit.',
      'Together with Asader LiSeudata (Shabbat day) and Bnei Heichala (Seudah Shlishit), it forms the complete Kabbalistic arc of the seventh day.'
    ],
    tableCustom:
      'Sung on Friday night before or just after Kiddush in Chassidic, Safed, and Sephardic Kabbalistic households.',
    russianHistoryLead:
      'Написанный великим каббалистом Цфата рабби Ицхаком Лурией (Аризалем), этот арамейский гимн открывает его знаменитую трилогию для трёх субботних трапез.',
    russianTableCustom:
      'Поют в пятницу вечером перед Кидушем или за началом трапезы.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'א',
        label: 'Stanza I · Field of Sacred Apples',
        hebrew: [
          'אֲזַמֵּר בִּשְׁבָחִין, לְמֵיעַל גּוֹ פִּתְחִין,',
          'דִּבְחַקַל תַּפּוּחִין, דְּאִנּוּן קַדִּישִׁין.',
          'נְזַמֵּן לָהּ הַשְׁתָּא, בִּפְתוֹרָא חַדְתָּא,',
          'וּבִמְנַרְתָּא טָבְתָּא, דְּנָהֲרָא עַל רֵישִׁין.'
        ],
        transliteration: [
          'Azamer bishvachin, lemei’al go pitchin,',
          'Divchakal tapuchin, de’inun kadishin.',
          'Nezamen lah hashta, biftora chadta,',
          'Uvimnarta tavta, denahara al reishin.'
        ],
        translation: [
          'I shall sing with praises to enter through the gates',
          'Of the field of sacred apples, radiant and holy.',
          'Let us invite Her now to a freshly laid table,',
          'And to the shining lamp that pours light upon our heads.'
        ],
        russian: [
          'Воспою хвалу, чтобы войти во врата',
          'Священного яблоневого сада.',
          'Пригласим же Царицу к накрытому заново столу',
          'И к светлому светильнику, сияющему над нами.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'י',
        label: 'Stanza II · Crown of Peace',
        hebrew: [
          'יְמִינָא וּשְׂמָאלָא, וּבֵינַיְהוּ כַּלָּה,',
          'בְּקִשּׁוּטִין אָזְלָא, וּמָאנִין וּלְבוּשִׁין.',
          'יְחַבֵּק לָהּ בַּעְלָהּ, וּבִיסוֹדָא דִּילָהּ,',
          'דְּעָבֵיד נַיְחָא לָהּ, יְהֵא כָּתֵשׁ כַּתִּישִׁין.'
        ],
        transliteration: [
          'Yemina usmala, uveinaihu kalah,',
          'Bekishutin azla, uma’anin ulvushin.',
          'Yechabek lah ba’alah, uvisoda dilah,',
          'De’aveid naicha lah, yehei katesh katishin.'
        ],
        translation: [
          'To the right and to the left, with the Bride between them,',
          'She walks adorned in jewels and splendid garments.',
          'Her Beloved embraces her in radiant union,',
          'Bringing deep serenity and quieting every harsh decree.'
        ],
        russian: [
          'Справа и слева, а между ними — Невеста Суббота,',
          'Она шествует в украшениях и светлых одеждах.',
          'Возлюбленный обнимает её в гармонии,',
          'Даруя мир и рассеивая всякую тревогу.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ח',
        label: 'Stanza III · Renewal of Souls',
        hebrew: [
          'חֲדָתִין נִשְׁמָתִין, וְרוּחִין חַדְתִּין,',
          'בְּתְלָתִין וּתְרֵין שְׁבִילִין, וּתְלַת עַנְפִין.',
          'יְהֵא רַעֲוָא קַמֵּיהּ, דְּתִשְׁרֵי עַל עַמֵּיהּ,',
          'דְּיִתְעַנְּגוּן לִשְׁמֵיהּ, בְּמִתְקִין וְדוּבְשִׁין.'
        ],
        transliteration: [
          'Chadatin nishmatin, veruchin chadtin,',
          'Betlatin utrein shvilin, utlat anfin.',
          'Yehei ra’ava kameih, detishrei al ameih,',
          'Deyit’angun lishmeih, bemitkin veduvshin.'
        ],
        translation: [
          'New souls and renewed spirits descend upon us,',
          'Through the thirty-two paths of wisdom and three pillars of light.',
          'May it be His will to dwell among His people,',
          'Who delight in His Name with sweetness and honey.'
        ],
        russian: [
          'Обновляются души и возвышается дух',
          'По тридцати двум путям мудрости.',
          'Да будет воля Его — пребывать среди Своего народа,',
          'Вкушающего сладость и мёд во имя Его.'
        ]
      }
    ],
    melodies: [
      {
        id: 'azamer-safed-niggun',
        title: 'Safed Mystical Niggun',
        tradition: 'Safed / Chassidic',
        composerNote: 'Warm, hypnotic minor melody evoking twilight in the alleys of Safed.',
        tempoBpm: 92,
        timeSignature: '3/4',
        keySignature: 'D Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1.5, bass: 'A2' },
          { pitch: 'Bb4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'shabbat-hayom',
    catalogNumber: 'ZEM. 37',
    title: 'Shabbat HaYom LaShem',
    hebrewTitle: 'שַׁבָּת הַיּוֹם לַה׳',
    englishSubtitle: 'Today Is Shabbat Unto the Lord',
    russianTitle: 'Шаббат а-йом ла-Шем',
    russianSubtitle: 'Сегодня Суббота — день Господу',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['ashkenazi'],
    traditionLabel: 'Ashkenazi Daytime Table',
    author: 'Traditional Ashkenazi Table Anthology',
    era: '17th Century',
    origin: 'Central & Eastern Europe',
    language: 'Hebrew',
    meterNote: 'Short celebratory verses anchored by Moses’ declaration from Exodus 16:25',
    pullQuote: 'Eat it today, for today is a Sabbath unto the Lord!',
    historyLead:
      'Opening with Moses’ joyful words about the double portion of manna in the wilderness (Exodus 16:25), Shabbat HaYom LaShem is one of the brightest, most accessible Shabbat lunch songs.',
    historyBody: [
      'Its brisk, repetitive chorus makes it a favorite for tables with young children and guests, weaving together the themes of sustenance, double loaves (lechem mishneh), and freedom from weekday anxiety.'
    ],
    tableCustom:
      'Sung around the Shabbat midday table after breaking the two braided challot.',
    russianHistoryLead:
      'Эта светлая дневная песня начинается словами Моше о двойной порции манны в пустыне (Шмот 16:25) и прославляет изобилие субботней трапезы.',
    russianTableCustom:
      'Поют за субботним обедом в радостном, дружном ритме.',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        label: 'Refrain · Exodus 16:25',
        hebrew: [
          'אִכְלֻהוּ הַיּוֹם כִּי שַׁבָּת הַיּוֹם לַה׳,',
          'שַׁבָּת הַיּוֹם לַה׳, הַיּוֹם לֹא תִמְצָאֻהוּ בַּשָּׂדֶה.'
        ],
        transliteration: [
          'Ichluhu hayom ki Shabbat hayom laShem,',
          'Shabbat hayom laShem, hayom lo timtza’uhu basadeh.'
        ],
        translation: [
          'Eat it today, for today is a Sabbath unto the Lord;',
          'Today is a Sabbath unto the Lord—today you need not search in the field.'
        ],
        russian: [
          'Ешьте его сегодня, ибо сегодня Суббота Господу;',
          'Сегодня Суббота Господу — сегодня не ищите его в поле.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Double Blessing',
        hebrew: [
          'לֶחֶם מִשְׁנֶה הוּכַן לָנוּ מֵאֵת צוּר יְשׁוּעָתֵנוּ,',
          'שִׂמְחָה וְשָׂשׂוֹן וְגִילָה בְּתוֹךְ בֵּית מְנוּחָתֵנוּ.'
        ],
        transliteration: [
          'Lechem mishneh huchan lanu me’eit Tzur yeshu’ateinu,',
          'Simchah vesason vegilah betoch beit menuchateinu.'
        ],
        translation: [
          'A double portion of bread is prepared for us by the Rock of our salvation;',
          'Joy, gladness, and song fill our home of rest.'
        ],
        russian: [
          'Двойная порция хлеба уготована нам Скалой спасения;',
          'Радость, веселье и пение наполняют наш мирный дом.'
        ]
      }
    ],
    melodies: [
      {
        id: 'shabbat-hayom-joyful',
        title: 'Daytime Sing-Along Chorus',
        tradition: 'Ashkenazi Family Table',
        composerNote: 'Bright, buoyant 4/4 major-key melody ideal for clapping with children.',
        tempoBpm: 116,
        timeSignature: '4/4',
        keySignature: 'F Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'C5', beats: 1, bass: 'F2' },
          { pitch: 'C5', beats: 1 },
          { pitch: 'D5', beats: 1, bass: 'Bb2' },
          { pitch: 'C5', beats: 1, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 2, bass: 'F2' }
        ]
      }
    ]
  },
  {
    id: 'amar-hashem-leyaakov',
    catalogNumber: 'ZEM. 38',
    title: 'Amar Hashem LeYaakov',
    hebrewTitle: 'אָמַר ה׳ לְיַעֲקֹב',
    englishSubtitle: 'Fear Not, My Servant Jacob — Melaveh Malkah Song of Courage',
    russianTitle: 'Амар Ашем ле-Яаков',
    russianSubtitle: '«Не бойся, раб Мой Яаков» — песня исхода Субботы',
    meal: 'motzaei-shabbat',
    mealLabel: 'Motza’ei Shabbat',
    traditions: ['ashkenazi'],
    traditionLabel: 'Ashkenazi Melaveh Malkah',
    author: 'Anonymous (Alphabetical Acrostic)',
    era: 'Medieval Ashkenaz',
    origin: 'Rhineland & Eastern Europe',
    language: 'Hebrew',
    acrostic: 'אָלֶף-בֵּית (Alphabetical acrostic with refrain “Al tira avdi Yaakov”)',
    meterNote: 'Stirring prophetic promise from Jeremiah 30:10 woven into a brave Motza’ei Shabbat march',
    pullQuote: 'Fear not, My servant Jacob—for the Lord has chosen Jacob for Himself.',
    historyLead:
      'As the peaceful shelter of Shabbat closes and the uncertainties of the new workweek begin, Amar Hashem LeYaakov echoes God’s comforting promise through the prophet Jeremiah: “Al tira avdi Yaakov — Fear not, My servant Jacob.”',
    historyBody: [
      'Structured as an alphabetical acrostic, this centuries-old Motza’ei Shabbat hymn reassures the household that the light of Shabbat travels with them through every challenge of the six working days.'
    ],
    tableCustom:
      'Sung right after Havdalah and during Melaveh Malkah (the Saturday night feast escorting Queen Shabbat).',
    russianHistoryLead:
      'Когда покой Субботы уступает место будням, этот гимн на слова пророка Ирмиягу дарит дому мужество и уверенность на всю предстоящую неделю.',
    russianTableCustom:
      'Поют после Авдалы и за трапезой Мелаве Малка.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'א',
        label: 'Stanza I · Fear Not',
        hebrew: [
          'אָמַר ה׳ לְיַעֲקֹב, אַל תִּירָא עַבְדִּי יַעֲקֹב.',
          'בָּחַר ה׳ בְּיַעֲקֹב, אַל תִּירָא עַבְדִּי יַעֲקֹב.'
        ],
        transliteration: [
          'Amar Hashem leYa’akov, al tira avdi Ya’akov.',
          'Bachar Hashem beYa’akov, al tira avdi Ya’akov.'
        ],
        translation: [
          'The Lord said to Jacob: “Fear not, My servant Jacob!”',
          'The Lord has chosen Jacob: “Fear not, My servant Jacob!”'
        ],
        russian: [
          'Сказал Господь Яакову: «Не бойся, раб Мой Яаков!»',
          'Избрал Господь Яакова: «Не бойся, раб Мой Яаков!»'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ג',
        label: 'Stanza II · Redeemed in Peace',
        hebrew: [
          'גָּאַל ה׳ אֶת יַעֲקֹב, אַל תִּירָא עַבְדִּי יַעֲקֹב.',
          'דָּרַךְ כּוֹכָב מִיַּעֲקֹב, אַל תִּירָא עַבְדִּי יַעֲקֹב.'
        ],
        transliteration: [
          'Ga’al Hashem et Ya’akov, al tira avdi Ya’akov.',
          'Darach kochav miYa’akov, al tira avdi Ya’akov.'
        ],
        translation: [
          'The Lord has redeemed Jacob: “Fear not, My servant Jacob!”',
          'A star has stepped forth from Jacob: “Fear not, My servant Jacob!”'
        ],
        russian: [
          'Избавил Господь Яакова: «Не бойся, раб Мой Яаков!»',
          'Взошла звезда из Яакова: «Не бойся, раб Мой Яаков!»'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ה',
        label: 'Stanza III · Hope for the New Week',
        hebrew: [
          'הַמָּגֵן וְהַמּוֹשִׁיעַ לְיַעֲקֹב, אַל תִּירָא עַבְדִּי יַעֲקֹב.',
          'שָׁבוּעַ טוֹב וּמְבוֹרָךְ לְכָל בֵּית יַעֲקֹב!'
        ],
        transliteration: [
          'Hamagen vehamoshi’a leYa’akov, al tira avdi Ya’akov.',
          'Shavu’a tov umevorach lechol Beit Ya’akov!'
        ],
        translation: [
          'He is the Shield and Savior of Jacob: “Fear not, My servant Jacob!”',
          'A good and blessed new week to the entire House of Jacob!'
        ],
        russian: [
          'Он — Щит и Спаситель Яакова: «Не бойся, раб Мой Яаков!»',
          'Доброй и благословенной недели всему дому Яакова!'
        ]
      }
    ],
    melodies: [
      {
        id: 'amar-hashem-march',
        title: 'Melaveh Malkah March of Courage',
        tradition: 'Ashkenazi Folk',
        composerNote: 'Steadfast, hopeful minor-key march welcoming the new week with confidence.',
        tempoBpm: 108,
        timeSignature: '4/4',
        keySignature: 'E Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'B4', beats: 1 },
          { pitch: 'C5', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 2, bass: 'E2' }
        ]
      }
    ]
  },
  {
    id: 'anim-zemirot',
    catalogNumber: 'ZEM. 39',
    title: 'Anim Zemirot (Shir HaKavod)',
    hebrewTitle: 'אַנְעִים זְמִירוֹת',
    englishSubtitle: 'Hymn of Glory — Sweet Songs I Shall Weave',
    russianTitle: 'Аним Змирот (Гимн Славы)',
    russianSubtitle: '«Сплету сладостные песни» — субботний гимн',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['ashkenazi'],
    traditionLabel: 'Ashkenazi · Chasidei Ashkenaz',
    author: 'Attributed to Rabbi Judah HeChasid of Regensburg',
    era: 'c. 1200',
    origin: 'Regensburg, Germany',
    language: 'Hebrew',
    acrostic: 'אָלֶף-בֵּית (Alphabetical acrostic in the body verses)',
    meterNote: 'Responsive antiphonal verses traditionally led by children at the close of Shabbat morning',
    pullQuote: 'Sweet hymns I shall chant and songs I shall weave, for toward You my soul longs.',
    historyLead:
      'Attributed to the medieval Rhineland mystic Rabbi Judah HeChasid (d. 1217), Anim Zemirot (“Hymn of Glory”) is one of the most poetic meditations on the mystery of imagining the Infinite.',
    historyBody: [
      'Its verses marvel at how prophets pictured God in changing metaphors—as youthful warrior, wise elder, or tender shepherd—while affirming that God transcends every human image.',
      'In synagogues worldwide, the Ark is opened and a child leads the responsive chant before everyone walks home for Shabbat lunch.'
    ],
    tableCustom:
      'Sung responsively—one voice or child singing the first line and the whole table answering the second.',
    russianHistoryLead:
      'Приписываемый регенсбургскому мудрецу рабби Йегуде а-Хасиду (ок. 1200 г.), гимн «Аним Змирот» традиционно ведут дети в конце субботней утренней службы и за праздничным столом.',
    russianTableCustom:
      'Поют попеременно: ведущий (часто ребёнок) поёт первую строчку, а весь стол отвечает второй.',
    stanzas: [
      {
        number: 1,
        label: 'Opening · Sweet Songs',
        hebrew: [
          'אַנְעִים זְמִירוֹת וְשִׁירִים אֶאֱרֹג,',
          'כִּי אֵלֶיךָ נַפְשִׁי תַּעֲרֹג.',
          'נַפְשִׁי חָמְדָה בְּצֵל יָדֶךָ,',
          'לָדַעַת כָּל רָז סוֹדֶךָ.'
        ],
        transliteration: [
          'An’im zemirot veshirim e’erog,',
          'Ki eilecha nafshi ta’arog.',
          'Nafshi chamdah betzel yadecha,',
          'Lada’at kol raz sodecha.'
        ],
        translation: [
          'Sweet hymns I shall chant and songs I shall weave,',
          'For unto You my very soul yearns.',
          'My soul longs for the shelter of Your hand,',
          'To fathom every hidden mystery of Your secret.'
        ],
        russian: [
          'Сладостные песнопения и гимны я сплету,',
          'Ибо к Тебе стремится моя душа.',
          'Душа моя жаждет сени длани Твоей,',
          'Чтобы постичь сокровенную тайну Твою.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Beyond Every Image',
        hebrew: [
          'מִדֵּי דַבְּרִי בִּכְבוֹדֶךָ,',
          'הוֹמֶה לִבִּי אֶל דּוֹדֶךָ.',
          'עַל כֵּן אֲדַבֵּר בְּךָ נִכְבָּדוֹת,',
          'וְשִׁמְךָ אֲכַבֵּד בְּשִׁירֵי יְדִידוֹת.'
        ],
        transliteration: [
          'Midei dabri bichvodecha,',
          'Homeh libi el dodecha.',
          'Al kein adaber becha nichbadot,',
          'Veshimcha achabed beshirei yedidot.'
        ],
        translation: [
          'Whenever I speak of Your glory,',
          'My heart swells with longing for Your love.',
          'Therefore I shall speak glorious things of You,',
          'And honor Your Name with songs of affection.'
        ],
        russian: [
          'Всякий раз, когда говорю о славе Твоей,',
          'Трепещет сердце моё от любви к Тебе.',
          'Поэтому возвещаю о величии Твоём',
          'И прославляю Имя Твоё песнями любви.'
        ]
      },
      {
        number: 3,
        label: 'Closing · Crown of Praise',
        hebrew: [
          'שִׁירִי יֶעֱרַב נָא עָלֶיךָ,',
          'כִּי נַפְשִׁי תַּעֲרֹג אֵלֶיךָ.'
        ],
        transliteration: [
          'Shiri ye’erav na alecha,',
          'Ki nafshi ta’arog eilecha.'
        ],
        translation: [
          'May my song be pleasing unto You,',
          'For my soul longs for You alone.'
        ],
        russian: [
          'Да будет приятна Тебе песнь моя,',
          'Ибо к Тебе одному стремится душа моя.'
        ]
      }
    ],
    melodies: [
      {
        id: 'anim-zemirot-classic',
        title: 'Classic Synagogue Responsive Chant',
        tradition: 'Ashkenazi',
        composerNote: 'Noble, stately major-key responsive melody loved by generations of children.',
        tempoBpm: 98,
        timeSignature: '4/4',
        keySignature: 'C Major',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'C5', beats: 1, bass: 'C2' },
          { pitch: 'C5', beats: 1 },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 2, bass: 'C2' }
        ]
      }
    ]
  },
  {
    id: 'yigdal',
    catalogNumber: 'ZEM. 40',
    title: 'Yigdal Elohim Chai',
    hebrewTitle: 'יִגְדַּל אֱלֹהִים חַי',
    englishSubtitle: 'Magnified Be the Living God — Thirteen Principles in Song',
    russianTitle: 'Йигдаль Элохим хай',
    russianSubtitle: '«Да возвеличится Бог Живой» — 13 основ веры в поэзии',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['sephardic', 'ashkenazi', 'yemenite', 'chabad'],
    traditionLabel: 'Universal · Rome, Sephardic & Ashkenazi',
    author: 'Daniel ben Judah Dayan (after Maimonides)',
    era: 'c. 1404',
    origin: 'Rome, Italy',
    language: 'Hebrew',
    meterNote: 'Thirteen rhymed couplets setting Maimonides’ Thirteen Principles of Faith into meter',
    pullQuote: 'Magnified and praised be the Living God—He exists, and His existence is not bounded by time.',
    historyLead:
      'Written in early-15th-century Rome by Daniel ben Judah, Yigdal transforms Maimonides’ philosophical Thirteen Principles of Faith into thirteen radiant, singable couplets.',
    historyBody: [
      'Adopted by Sephardic, Italian, Yemenite, and Ashkenazi communities alike, Yigdal closes Friday night services and begins morning prayers around the globe.',
      'Its famous Leoni melody (1770) even crossed into European classical music, while Moroccan and Jerusalem communities preserve soaring modal settings.'
    ],
    tableCustom:
      'Sung at the close of Friday night prayers or around the table when welcoming Shabbat guests.',
    russianHistoryLead:
      'Созданный в Риме в начале XV века Даниэлем бен Йегудой, гимн «Йигдаль» перелагает в чеканные стихи 13 принципов веры Маймонида.',
    russianTableCustom:
      'Поют в завершение вечерней субботней службы и за семейным столом в различных общинных напевах.',
    stanzas: [
      {
        number: 1,
        label: 'Stanza I · Eternal & One',
        hebrew: [
          'יִגְדַּל אֱלֹהִים חַי וְיִשְׁתַּבַּח,',
          'נִמְצָא וְאֵין עֵת אֶל מְצִיאוּתוֹ.',
          'אֶחָד וְאֵין יָחִיד כְּיִחוּדוֹ,',
          'נֶעְלָם וְגַם אֵין סוֹף לְאַחְדוּתוֹ.'
        ],
        transliteration: [
          'Yigdal Elohim chai veyishtabach,',
          'Nimtza ve’ein eit el metzi’uto.',
          'Echad ve’ein yachid keyichudo,',
          'Ne’lam vegam ein sof le’achduto.'
        ],
        translation: [
          'Magnified and praised be the Living God;',
          'He exists, and time sets no limit to His being.',
          'He is One, and there is no unity like His unity;',
          'Concealed, and His oneness has no end.'
        ],
        russian: [
          'Да возвеличится и прославится Бог Живой;',
          'Он вечно сущий, и нет времени для Его бытия.',
          'Он Един, и нет единства, подобного Его единству;',
          'Сокровен Он, и беспредельно Его единство.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Creator & Giver of Torah',
        hebrew: [
          'הִנּוֹ אֲדוֹן עוֹלָם, לְכָל נוֹצָר',
          'יוֹרֶה גְדֻלָּתוֹ וּמַלְכוּתוֹ.',
          'תּוֹרַת אֱמֶת נָתַן לְעַמּוֹ אֵל,',
          'עַל יַד נְבִיאוֹ נֶאֱמַן בֵּיתוֹ.'
        ],
        transliteration: [
          'Hino Adon olam, lechol notzar',
          'Yoreh gedulato umalchuto.',
          'Torat emet natan le’amo El,',
          'Al yad nevi’o ne’eman beito.'
        ],
        translation: [
          'Behold, He is Master of the universe—to every creature',
          'He reveals His greatness and sovereignty.',
          'A Torah of truth God gave to His people,',
          'Through His prophet, trusted of His house.'
        ],
        russian: [
          'Вот Он — Владыка мира; всякому творению',
          'Являет Он величие и царство Своё.',
          'Тору истины даровал Бог народу Своему',
          'Через пророка Своего, верного дому Его.'
        ]
      },
      {
        number: 3,
        label: 'Stanza III · Eternal Life',
        hebrew: [
          'מֵתִים יְחַיֶּה אֵל בְּרוֹב חַסְדּוֹ,',
          'בָּרוּךְ עֲדֵי עַד שֵׁם תְּהִלָּתוֹ.'
        ],
        transliteration: [
          'Metim yechayeh El berov chasdo,',
          'Baruch adei ad shem tehilato.'
        ],
        translation: [
          'God will revive the dead in His abundant lovingkindness—',
          'Blessed forevermore be His glorious Name.'
        ],
        russian: [
          'Мёртвых оживит Бог по великой милости Своей —',
          'Благословенно вовеки славное Имя Его.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yigdal-leoni',
        title: 'Classic Leoni / Ashkenazi Setting',
        tradition: 'Ashkenazi / Anglo-Jewish (1770)',
        composerNote: 'Iconic, sweeping D-minor melody arranged by Cantor Meyer Leon in 18th-century London.',
        tempoBpm: 108,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1 },
          { pitch: 'Bb4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      },
      {
        id: 'yigdal-sephardic',
        title: 'Moroccan & Jerusalem Sephardic Air',
        tradition: 'Sephardic & Mizrahi',
        composerNote: 'Warm, rhythmic Mediterranean cadence sung on Friday evening.',
        tempoBpm: 104,
        timeSignature: '4/4',
        keySignature: 'G Minor',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'Bb4', beats: 1.5, bass: 'G2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F#4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'Bb4', beats: 1, bass: 'Eb2' },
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
    id: 'adon-olam',
    catalogNumber: 'ZEM. 41',
    title: 'Adon Olam',
    hebrewTitle: 'אֲדוֹן עוֹלָם',
    englishSubtitle: 'Master of the Universe — Universal Hymn of Trust',
    russianTitle: 'Адон Олам',
    russianSubtitle: '«Владыка мира» — гимн вечности и доверия',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['sephardic', 'ashkenazi', 'yemenite', 'chabad'],
    traditionLabel: 'Universal · Golden Age Spain',
    author: 'Attributed to Rabbi Solomon ibn Gabirol',
    era: '11th Century',
    origin: 'Malaga / Saragossa, Spain',
    language: 'Hebrew',
    meterNote: 'Perfect quantitative meter (8 syllables per half-line) that fits countless melodies worldwide',
    pullQuote: 'Into His hand I entrust my spirit, when I sleep and when I wake—the Lord is with me, I shall not fear.',
    historyLead:
      'Attributed to the 11th-century Spanish poet-philosopher Solomon ibn Gabirol, Adon Olam bridges cosmic grandeur with intimate bedtime comfort: the eternal Creator is also the gentle guardian of our sleep.',
    historyBody: [
      'Because its clean four-beat iambic rhythm fits almost any tune, communities across the world sing Adon Olam to dozens of beloved melodies—from stately Sephardic modes to playful folk rhythms at the end of Shabbat morning.'
    ],
    tableCustom:
      'Sung at the close of Shabbat morning, at bedtime with children, and around festive tables.',
    russianHistoryLead:
      'Приписываемый поэту Золотого века Испании Шломо ибн Гвиролю (XI в.), «Адон Олам» соединяет величие вечного Творца с тёплым личным доверием: «Господь со мной — и я не убоюсь».',
    russianTableCustom:
      'Поют в завершение субботней службы, перед сном с детьми и за праздничным столом.',
    stanzas: [
      {
        number: 1,
        label: 'Stanza I · Before All Creation',
        hebrew: [
          'אֲדוֹן עוֹלָם אֲשֶׁר מָלַךְ, בְּטֶרֶם כָּל יְצִיר נִבְרָא.',
          'לְעֵת נַעֲשָׂה בְחֶפְצוֹ כֹּל, אֲזַי מֶלֶךְ שְׁמוֹ נִקְרָא.'
        ],
        transliteration: [
          'Adon olam asher malach, beterem kol yetzir nivra.',
          'Le’eit na’asah vecheftzo kol, azai melech shemo nikra.'
        ],
        translation: [
          'Master of the universe who reigned before any form was created;',
          'When all things came to be by His will, then was His Name proclaimed King.'
        ],
        russian: [
          'Владыка мира, который царствовал прежде сотворения всякой твари;',
          'Когда по воле Его возникло всё, тогда наречено было Имя Его — Царь.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · My Living Redeemer',
        hebrew: [
          'וְהוּא אֵלִי וְחַי גּוֹאֲלִי, וְצוּר חֶבְלִי בְּעֵת צָרָה.',
          'וְהוּא נִסִּי וּמָנוֹס לִי, מְנָת כּוֹסִי בְּיוֹם אֶקְרָא.'
        ],
        transliteration: [
          'Vehu Eli vechai go’ali, vetzur chevli be’eit tzarah.',
          'Vehu nisi umanos li, menat kosi beyom ekra.'
        ],
        translation: [
          'He is my God, my living Redeemer, my Rock in times of distress;',
          'He is my banner and my refuge, my cup’s portion on the day I call.'
        ],
        russian: [
          'Он — Бог мой и живой Избавитель мой, Скала моя в час беды;',
          'Он — знамя моё и убежище моё, удел чаши моей в день, когда взываю.'
        ]
      },
      {
        number: 3,
        label: 'Stanza III · Fearless Trust',
        hebrew: [
          'בְּיָדוֹ אַפְקִיד רוּחִי, בְּעֵת אִישַׁן וְאָעִירָה.',
          'וְעִם רוּחִי גְּוִיָּתִי, ה׳ לִי וְלֹא אִירָא.'
        ],
        transliteration: [
          'Beyado afkid ruchi, be’eit ishan ve’a’irah.',
          'Ve’im ruchi geviyati, Hashem li velo ira.'
        ],
        translation: [
          'Into His hand I entrust my spirit, both when I sleep and when I wake;',
          'And with my spirit, my body too—the Lord is with me, I shall not fear.'
        ],
        russian: [
          'В руку Его вверяю дух свой, когда засыпаю и когда пробуждаюсь;',
          'А с духом моим и тело моё: Господь со мною — и я не убоюсь.'
        ]
      }
    ],
    melodies: [
      {
        id: 'adon-olam-classic',
        title: 'Uzi Hitman / Classic Table Melody',
        tradition: 'Universal / Israeli & Ashkenazi',
        composerNote: 'Warm, joyous melody instantly recognizable at every Shabbat table.',
        tempoBpm: 112,
        timeSignature: '4/4',
        keySignature: 'G Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1.5, bass: 'G2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 2, bass: 'G2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'D5', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      },
      {
        id: 'adon-olam-moroccan',
        title: 'Sephardic Moroccan Setting',
        tradition: 'Sephardic & North African',
        composerNote: 'Graceful Andalusian cadence with delicate oud plucking.',
        tempoBpm: 102,
        timeSignature: '3/4',
        keySignature: 'A Minor',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'C5', beats: 2, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 3, bass: 'A2' }
        ]
      }
    ]
  },
  {
    id: 'yoducha-raayonai',
    catalogNumber: 'ZEM. 42',
    title: 'Yoducha Ra’ayonai',
    hebrewTitle: 'יוֹדוּךָ רַעְיוֹנַי',
    englishSubtitle: 'My Thoughts Shall Praise You — Syrian & Jerusalem Sephardic Piyyut',
    russianTitle: 'Йодуха раайонай',
    russianSubtitle: '«Восхвалят Тебя помыслы мои» — сефардский пиют',
    meal: 'friday-night',
    mealLabel: 'Friday Night',
    traditions: ['sephardic'],
    traditionLabel: 'Sephardic · Aleppo & Jerusalem',
    author: 'Rabbi Israel Najara',
    era: 'c. 1587',
    origin: 'Safed / Damascus',
    language: 'Hebrew',
    acrostic: 'יִשְׂרָאֵל (Israel — initials of stanzas)',
    meterNote: 'Lyrical maqam-driven Shabbat pizmon treasured in Aleppo (Halabi) and Jerusalem homes',
    pullQuote: 'My thoughts shall thank You, O God, Shepherd of my soul—for on the seventh day You gave us rest.',
    historyLead:
      'Penned by Rabbi Israel Najara—the same Safed master who wrote Yah Ribbon Olam—Yoducha Ra’ayonai is a crown jewel of the Aleppo (Syrian) and Jerusalem Sephardic pizmon repertoire.',
    historyBody: [
      'Blending gratitude for Shabbat rest with longing for Jerusalem, the poem is traditionally sung in glowing Middle Eastern maqamat, turning the Friday evening table into a circle of heartfelt harmony.'
    ],
    tableCustom:
      'Sung on Friday night and during Shabbat morning Bakashot in Syrian, Jerusalem, and Mizrahi homes.',
    russianHistoryLead:
      'Созданный поэтом из Цфата рабби Исраэлем Наджарой (автором «Я Рибон»), этот пиют — жемчужина сирийской (алеппской) и иерусалимской сефардской традиции.',
    russianTableCustom:
      'Поют за пятничным столом и на субботних пениях Бакашот.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'י',
        label: 'Stanza I · Gratitude of the Mind',
        hebrew: [
          'יוֹדוּךָ רַעְיוֹנַי, אֵל רוֹעִי וְקֹנָי,',
          'עַל טוֹבוֹת וַחֲסָדִים, שֶׁגָּמַלְתָּ לִי אֲדֹנָי.',
          'בְּיוֹם שַׁבָּת קֹדֶשׁ, נָתַתָּ מְנוּחָה,',
          'לְעַם קָרוֹב אֵלֶיךָ, בְּשָׂשׂוֹן וּבְשִׂמְחָה.'
        ],
        transliteration: [
          'Yoducha ra’ayonai, El ro’i vekonai,',
          'Al tovot vachasadim, shegamalta li Adonai.',
          'Beyom Shabbat kodesh, natata menuchah,',
          'Le’am karov eilecha, besason uvesimchah.'
        ],
        translation: [
          'My thoughts shall praise You, O God, my Shepherd and Maker,',
          'For all the goodness and kindness You have bestowed upon me.',
          'On the holy Sabbath day You granted serene rest',
          'To the people close to You, in gladness and joy.'
        ],
        russian: [
          'Восхвалят Тебя помыслы мои, о Боже, Пастырь и Создатель мой,',
          'За все блага и милости, что Ты явил мне.',
          'В святой день Субботы Ты даровал покой',
          'Народу, близкому Тебе, в веселье и радости.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ש',
        label: 'Stanza II · Singing Before the King',
        hebrew: [
          'שִׁיר חָדָשׁ אָשִׁירָה, לִפְנֵי מֶלֶךְ רָם,',
          'יוֹצֵר אוֹר וְחֹשֶׁךְ, מוֹשֵׁל עַל כָּל עוֹלָם.',
          'רְצֵה שִׁירַת עַמְּךָ, בְּיוֹם הַשְּׁבִיעִי,',
          'וְשַׁלֵּם שָׁלוֹם רָב, אֶל עִיר מִקְדָּשִׁי.'
        ],
        transliteration: [
          'Shir chadash ashirah, lifnei Melech ram,',
          'Yotzer or vechoshech, moshel al kol olam.',
          'Retzei shirat amcha, beyom hashvi’i,',
          'Veshalem shalom rav, el ir mikdashi.'
        ],
        translation: [
          'A new song I shall sing before the exalted King,',
          'Creator of light and shadow, Sovereign of all worlds.',
          'Accept the song of Your people on this seventh day,',
          'And pour abundant peace upon the city of Your sanctuary.'
        ],
        russian: [
          'Новую песнь воспою перед Царём Всевышним,',
          'Творцом света и тьмы, Владыкой всей вселенной.',
          'Прими пение народа Твоего в седьмой день',
          'И ниспошли великий мир городу Святилища Твоего.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yoducha-aleppo-maqam',
        title: 'Aleppo Maqam Bayati Setting',
        tradition: 'Syrian / Jerusalem Sephardic',
        composerNote: 'Expressive Levantine melody flowing gracefully over an oud drone.',
        tempoBpm: 96,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'andalusian-oud',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'E4', beats: 0.5 },
          { pitch: 'F4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1.5, bass: 'D2' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'D4', beats: 2, bass: 'D2' }
        ]
      }
    ]
  },
  {
    id: 'yah-echsof',
    catalogNumber: 'ZEM. 43',
    title: 'Yah Echsof',
    hebrewTitle: 'יָהּ אֶכְסוֹף',
    englishSubtitle: 'O God, How I Long for the Sweetness of Shabbat',
    russianTitle: 'Я Эхсоф',
    russianSubtitle: '«О Господи, как жажду я сладости Субботы»',
    meal: 'seudah-shlishit',
    mealLabel: 'Seudah Shlishit',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Karlin-Stolin · Universal Shabbat Longing',
    author: 'Rabbi Aharon the Great of Karlin',
    era: 'c. 1765',
    origin: 'Karlin (Belarus)',
    language: 'Hebrew',
    acrostic: 'אַהֲרֹן (Aharon — initials of stanzas 2–5)',
    meterNote: 'Soul-stirring yearning hymn beloved across Chassidic, Litvish, and Sephardic tables alike',
    pullQuote: 'O God, I yearn for the sweetness of Shabbat—sanctify us in Your commandments and open our eyes in Your Torah.',
    historyLead:
      'Composed by Rabbi Aharon the Great of Karlin (1736–1772), a disciple of the Maggid of Mezritch, Yah Echsof is one of the most moving hymns of spiritual longing ever written for Shabbat.',
    historyBody: [
      'Remarkably, this Belarusian Chassidic masterpiece crossed every communal boundary: it is sung not only at Chassidic and Chabad tables, but also widely across Sephardic and Mizrahi communities in Israel.',
      'Its words ask for serenity, Torah insight, and the strength to guard the holiness of the seventh day.'
    ],
    tableCustom:
      'Sung slowly with deep feeling during Friday night or in the golden twilight of Seudah Shlishit.',
    russianHistoryLead:
      'Написанный великим хасидским праведником рабби Аароном из Карлина (1736–1772), гимн «Я Эхсоф» покорил все еврейские общины мира — от хасидских до сефардских.',
    russianTableCustom:
      'Поют неспешно и с глубоким чувством за пятничной трапезой или в сумерках Сеуда Шлишит.',
    stanzas: [
      {
        number: 1,
        isRefrain: true,
        label: 'Opening · Yearning for Shabbat',
        hebrew: [
          'יָהּ אֶכְסוֹף נוֹעַם שַׁבָּת, הַמַּתְאֶמֶת וּמִתְאַחֶדֶת בִּסְגֻלָּתֶךָ,',
          'מְשׁוֹךְ נוֹעַם יִרְאָתְךָ, לְעַם מְבַקְשֵׁי רְצוֹנֶךָ.'
        ],
        transliteration: [
          'Yah echsof no’am Shabbat, hamat’emet umit’achedet bisgulatecha,',
          'Meshoch no’am yir’atecha, le’am mevakshei retzonecha.'
        ],
        translation: [
          'O God, I long for the sweetness of Shabbat, united in harmony with Your treasured people;',
          'Draw down the sweetness of Your awe upon those who seek Your will.'
        ],
        russian: [
          'О Господи, жажду я сладости Субботы, соединённой с избранным народом Твоим;',
          'Ниспошли сладость трепета перед Тобой тем, кто ищет воли Твоей.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'א',
        label: 'Stanza II · Crown of Holiness',
        hebrew: [
          'אֵל הָעוֹלָם, תְּרַחֵם עַל עַם דַּל וְנָע,',
          'וְשָׁמְרֵם מִכָּל צַר וְצָרָה, וְהַנְחִילֵם יוֹם שֶׁכֻּלּוֹ מְנוּחָה.'
        ],
        transliteration: [
          'El ha’olam, terachem al am dal vena,',
          'Veshamrem mikol tzar vetzarah, vehanchilem yom shekulo menuchah.'
        ],
        translation: [
          'God of the universe, have compassion upon a wandering people;',
          'Guard them from every sorrow and grant them the day that is wholly rest.'
        ],
        russian: [
          'Боже мира, сжалься над странствующим народом,',
          'Сохрани его от всякой беды и даруй в удел день полного покоя.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'ה',
        label: 'Stanza III · Open Our Eyes',
        hebrew: [
          'הַיּוֹם הַנִּכְבָּד, יוֹם תַּעֲנוּגִים וְשִׂמְחָה,',
          'גַּל עֵינֵינוּ וְנַבִּיטָה נִפְלָאוֹת מִתּוֹרָתֶךָ.'
        ],
        transliteration: [
          'Hayom hanichbad, yom ta’anugim vesimchah,',
          'Gal eineinu venabitah nifla’ot mitoratecha.'
        ],
        translation: [
          'On this honored day of delight and joy,',
          'Uncover our eyes that we may behold wonders from Your Torah.'
        ],
        russian: [
          'В этот почётный день отрады и радости',
          'Открой глаза наши, чтобы узреть чудеса из Торы Твоей.'
        ]
      }
    ],
    melodies: [
      {
        id: 'yah-echsof-karlin',
        title: 'Karlin-Stolin Yearning Niggun',
        tradition: 'Chassidic / Karlin-Stolin',
        composerNote: 'Soaring, deeply emotional twilight melody rising to an impassioned peak.',
        tempoBpm: 80,
        timeSignature: '4/4',
        keySignature: 'C Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'C4', beats: 1.5, bass: 'C2' },
          { pitch: 'Eb4', beats: 0.5 },
          { pitch: 'G4', beats: 2, bass: 'C2' },
          { pitch: 'Ab4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'Eb4', beats: 1, bass: 'Eb2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'Eb4', beats: 1, bass: 'Eb2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 2, bass: 'C2' }
        ]
      }
    ]
  },
  {
    id: 'eshala-elohim',
    catalogNumber: 'ZEM. 44',
    title: 'Esh’ala Elohim',
    hebrewTitle: 'אֶשְׁאֲלָה אֱלֹהִים',
    englishSubtitle: 'I Ask of God — Classic Yemenite Diwan Shira',
    russianTitle: 'Эшала Элохим',
    russianSubtitle: '«Прошу у Всевышнего» — йеменский Диван',
    meal: 'shabbat-day',
    mealLabel: 'Shabbat Day',
    traditions: ['yemenite'],
    traditionLabel: 'Yemenite Diwan · Sana’a',
    author: 'Rabbi Shalom Shabazi (Attributed) / Yemenite Diwan',
    era: '17th Century',
    origin: 'Sana’a / Ta’izz, Yemen',
    language: 'Hebrew & Aramaic',
    meterNote: 'Classic Yemenite nashid and shira pairing solemn blessing with exuberant drumming cadence',
    pullQuote: 'I ask of God to redeem the captive daughter of Zion and fill our table with song and blessing.',
    historyLead:
      'Preserved in handwritten Yemenite Diwan songbooks for more than three centuries, Esh’ala Elohim is a beloved centerpiece of both Shabbat daytime gatherings and Yemenite wedding feasts.',
    historyBody: [
      'Like many classic Diwan poems, it opens as a quiet, unaccompanied vocal nashid before breaking into a crisp rhythmic shira where diners tap a copper tray (siniya) and answer each line in chorus.'
    ],
    tableCustom:
      'Sung at Shabbat midday and simcha tables, with a lead singer intoning each line and the table answering in rhythmic harmony.',
    russianHistoryLead:
      'Сохранённый в рукописных сборниках йеменского Дивана, этот гимн звучит за субботним столом и на свадьбах, переходя от нежного сольного запева к зажигательному ритмичному хору.',
    russianTableCustom:
      'Поют за субботним обедом: запевала ведёт строфу, а гости дружно отбивают ритм и подхватывают припев.',
    stanzas: [
      {
        number: 1,
        label: 'Stanza I · Prayer of Redemption',
        hebrew: [
          'אֶשְׁאֲלָה אֱלֹהִים, יִגְאַל שְׁבוּיָה,',
          'יֶאֱסוֹף פְּזוּרִים, בְּעִיר בְּנוּיָה.',
          'עַם אֵל יְרַנְּנוּ, בְּשִׁיר וְזִמְרָה,',
          'בְּיוֹם שַׁבָּת קֹדֶשׁ, יוֹם הַמְּנוּחָה.'
        ],
        transliteration: [
          'Esh’alah Elohim, yig’al shevuyah,',
          'Ye’esof pezurim, be’ir benuyah.',
          'Am El yeranenu, beshir vezimrah,',
          'Beyom Shabbat kodesh, yom hamenuchah.'
        ],
        translation: [
          'I ask of God that He redeem the captive daughter,',
          'And gather the scattered into the rebuilt city.',
          'The people of God shall sing in melody and song',
          'On the holy Sabbath day, the day of serene rest.'
        ],
        russian: [
          'Прошу у Всевышнего: избавь пленницу Сиона,',
          'Собери рассеянных в отстроенный город.',
          'Народ Божий воспоёт песнь и славословие',
          'В святой день Субботы, день покоя.'
        ]
      },
      {
        number: 2,
        label: 'Stanza II · Cup of Blessing',
        hebrew: [
          'כּוֹס יְשׁוּעוֹת אֶשָּׂא, בְּשֵׁם אֲדוֹנָי,',
          'וְשָׁלוֹם יִרְבֶּה, עַל כָּל אֱמוּנָי.',
          'שִׂמְחוּ וְגִילוּ, בְּתוֹרַת אֱמֶת,',
          'כִּי הִיא מְאוֹרָה, לְכָל הָעוֹלָם.'
        ],
        transliteration: [
          'Kos yeshu’ot esa, beshem Adonai,',
          'Veshalom yirbeh, al kol emunai.',
          'Simchu vegilu, betorat emet,',
          'Ki hi me’orah, lechol ha’olam.'
        ],
        translation: [
          'The cup of salvation I lift in the Name of the Lord,',
          'May peace multiply upon all the faithful.',
          'Rejoice and be glad in the Torah of truth,',
          'For it is a shining lamp for the entire world.'
        ],
        russian: [
          'Чашу спасения подниму во имя Господа,',
          'Да умножится мир среди верных Ему.',
          'Радуйтесь и ликуйте в Торе истины,',
          'Ибо она — светильник для всего мира.'
        ]
      }
    ],
    melodies: [
      {
        id: 'eshala-yemenite-shira',
        title: 'Sana’ani Rhythmic Shira',
        tradition: 'Yemenite Diwan',
        composerNote: 'Crisp, dance-like Yemenite modal rhythm played on warm oud and voice.',
        tempoBpm: 114,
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
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' }
        ]
      }
    ]
  },
  {
    id: 'adir-hu',
    catalogNumber: 'ZEM. 45',
    title: 'Adir Hu (Ki Lo Na’eh)',
    hebrewTitle: 'אַדִּיר הוּא',
    englishSubtitle: 'Mighty Is He — Festive Pesach & Table Acrostic Hymn',
    russianTitle: 'Адир Ху (Могуч Он)',
    russianSubtitle: 'Праздничный пасхальный гимн-акростих',
    meal: 'chagim-simcha',
    mealLabel: 'Chagim & Lifecycle',
    traditions: ['ashkenazi', 'sephardic'],
    traditionLabel: 'Pesach Seder · Ashkenazi & Sephardic',
    author: 'Medieval Paytan (Alphabetical Acrostic)',
    era: '14th–15th Century',
    origin: 'Ashkenaz & Mediterranean Communities',
    language: 'Hebrew',
    acrostic: 'אָלֶף-בֵּית (Alphabetical acrostic praising God from Alef to Tav)',
    meterNote: 'Buoyant alphabetical hymn with the joyful chorus “Bimheirah, bimheirah, beyameinu bekarov!”',
    pullQuote: 'Mighty is He—may He rebuild His House soon, swiftly, in our own days!',
    historyLead:
      'One of the earliest songs added to the closing section of the Passover Haggadah, Adir Hu pairs every letter of the Hebrew alphabet with an attribute of God—Mighty, Blessed, Great, Glorious—calling out for the swift rebuilding of Jerusalem.',
    historyBody: [
      'Alongside its companion hymn Ki Lo Na’eh (“To Him Praise Is Fitting”), Adir Hu turns the late hours of the Seder into an uplifting family chorus that keeps children wide awake and singing.'
    ],
    tableCustom:
      'Sung exuberantly toward the end of the Passover Seder, accelerating slightly with each alphabetical stanza.',
    russianHistoryLead:
      'Один из самых радостных гимнов пасхальной Агады: каждая строка восхваляет Всевышнего по буквам еврейского алфавита с дружным припевом о скором возрождении Иерусалима.',
    russianTableCustom:
      'Поют хором в завершении пасхального Седера, постепенно ускоряя темп.',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'א',
        label: 'Stanza I · Alef–Gimel',
        hebrew: [
          'אַדִּיר הוּא, יִבְנֶה בֵיתוֹ בְּקָרוֹב.',
          'בִּמְהֵרָה, בִּמְהֵרָה, בְּיָמֵינוּ בְּקָרוֹב.',
          'אֵל בְּנֵה, אֵל בְּנֵה, בְּנֵה בֵיתְךָ בְּקָרוֹב!'
        ],
        transliteration: [
          'Adir hu, yivneh veito bekarov.',
          'Bimheirah, bimheirah, beyameinu bekarov.',
          'El beneh, El beneh, beneh veitcha bekarov!'
        ],
        translation: [
          'Mighty is He—may He rebuild His House soon!',
          'Speedily, speedily, in our own days, very soon!',
          'God rebuild, God rebuild—rebuild Your House soon!'
        ],
        russian: [
          'Могуч Он — да отстроит Он Дом Свой вскоре!',
          'Скоро, скоро, в наши дни, вскоре!',
          'Боже, отстрой, Боже, отстрой Дом Свой вскоре!'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ב',
        label: 'Stanza II · Bet–Dalet',
        hebrew: [
          'בָּחוּר הוּא, גָּדוֹל הוּא, דָּגוּל הוּא,',
          'יִבְנֶה בֵיתוֹ בְּקָרוֹב.',
          'בִּמְהֵרָה, בִּמְהֵרָה, בְּיָמֵינוּ בְּקָרוֹב.'
        ],
        transliteration: [
          'Bachur hu, gadol hu, dagul hu,',
          'Yivneh veito bekarov.',
          'Bimheirah, bimheirah, beyameinu bekarov.'
        ],
        translation: [
          'Chosen is He, Great is He, Distinguished is He—',
          'May He rebuild His House soon!',
          'Speedily, speedily, in our own days, very soon!'
        ],
        russian: [
          'Избран Он, Велик Он, Прославлен Он —',
          'Да отстроит Он Дом Свой вскоре!',
          'Скоро, скоро, в наши дни, вскоре!'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'כ',
        label: 'Companion Chorus · Ki Lo Na’eh',
        hebrew: [
          'כִּי לוֹ נָאֶה, כִּי לוֹ יָאֶה!',
          'אַדִּיר בִּמְלוּכָה, בָּחוּר כַּהֲלָכָה,',
          'לְךָ וּלְךָ, לְךָ כִּי לְךָ, לְךָ ה׳ הַמַּמְלָכָה!'
        ],
        transliteration: [
          'Ki lo na’eh, ki lo ya’eh!',
          'Adir bimluchah, bachur kahalachah,',
          'Lecha ulecha, lecha ki lecha, lecha Hashem hamamlachah!'
        ],
        translation: [
          'For to Him praise is fitting, to Him praise is due!',
          'Mighty in sovereignty, truly chosen—',
          'Yours and Yours alone, O Lord, is the kingdom!'
        ],
        russian: [
          'Ибо Ему подобает хвала, Ему приличествует слава!',
          'Могуч в царствовании, совершенен в величии —',
          'Тебе и только Тебе, Господи, принадлежит царство!'
        ]
      }
    ],
    melodies: [
      {
        id: 'adir-hu-classic',
        title: 'Classic Seder Chorus',
        tradition: 'Ashkenazi & Universal Seder',
        composerNote: 'Bright, march-like festive tune with an infectious closing refrain.',
        tempoBpm: 120,
        timeSignature: '4/4',
        keySignature: 'C Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'C5', beats: 1, bass: 'C2' },
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 1, bass: 'C2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'G4', beats: 1 },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 2, bass: 'C2' }
        ]
      }
    ]
  }
];
