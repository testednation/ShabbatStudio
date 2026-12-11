import { ZemiraSong } from '../types/zemirot';

export const CHAGIM_AND_LIFECYCLE_SONGS: ZemiraSong[] = [
  {
    id: 'maoz-tzur',
    catalogNumber: 'Z-27',
    title: 'Ma’oz Tzur',
    hebrewTitle: 'מָעוֹז צוּר',
    englishSubtitle: 'O Fortress, Rock of My Salvation',
    russianTitle: 'Маоз Цур (Твердыня спасения)',
    russianSubtitle: 'Гимн Хануки после зажигания свечей',
    meal: 'chagim-simcha',
    mealLabel: 'Chagim & Lifecycle',
    traditions: ['ashkenazi', 'chabad'],
    traditionLabel: 'Chanukah · Ashkenazi & Chabad',
    author: 'Mordechai (13th-century Rhineland)',
    era: 'c. 1250',
    origin: 'Ashkenaz (Germany)',
    language: 'Hebrew',
    acrostic: 'מָרְדְּכַי (Mordechai — initials of stanzas 1–5)',
    meterNote: 'Six celebratory stanzas chronicling redemption from Egypt, Babylon, Persia, and Greece',
    pullQuote: 'O Fortress, Rock of my salvation, to You it is fitting to offer praise.',
    historyLead:
      'Composed in medieval Germany by a paytan named Mordechai, Ma’oz Tzur has been sung beside the glowing Chanukah menorah for nearly eight centuries.',
    historyBody: [
      'Each of the first five stanzas opens with a letter spelling “Mordechai” while recounting a chapter of Jewish survival: the Exodus from Egypt, the return from Babylon, the deliverance of Purim, and the Maccabean miracle of Chanukah.',
      'Its triumphant, stately German-Jewish melody—adapted in the 16th century—became one of the most recognizable hymns of the Jewish calendar.'
    ],
    tableCustom:
      'Sung immediately after lighting the Chanukah menorah and reciting HaNerot Hallalu, often with children clapping on the brisk closing cadence.',
    russianHistoryLead:
      'Написанный в XIII веке поэтом по имени Мордехай, гимн «Маоз Цур» поют у зажжённой ханукии уже почти восемь столетий.',
    russianTableCustom:
      'Поют сразу после зажигания ханукальных свечей и чтения «А-нерот а-лалу».',
    stanzas: [
      {
        number: 1,
        acrosticLetter: 'מ',
        label: 'Stanza I · Opening Praise',
        hebrew: [
          'מָעוֹז צוּר יְשׁוּעָתִי, לְךָ נָאֶה לְשַׁבֵּחַ,',
          'תִּכּוֹן בֵּית תְּפִלָּתִי, וְשָׁם תּוֹדָה נְזַבֵּחַ.',
          'לְעֵת תָּכִין מַטְבֵּחַ מִצָּר הַמְנַבֵּחַ,',
          'אָז אֶגְמוֹר בְּשִׁיר מִזְמוֹר חֲנֻכַּת הַמִּזְבֵּחַ.'
        ],
        transliteration: [
          'Ma’oz tzur yeshu’ati, lecha na’eh leshabe’ach,',
          'Tikon beit tefilati, vesham todah nezabe’ach.',
          'Le’et tachin matbe’ach mitzar hamnabe’ach,',
          'Az egmor beshir mizmor chanukat hamizbe’ach.'
        ],
        translation: [
          'O Fortress, Rock of my salvation, to You it is fitting to sing praise;',
          'Restore my house of prayer, and there we shall bring offerings of thanksgiving.',
          'When You quiet the raging adversary,',
          'Then I shall complete with song and psalm the dedication of the Altar.'
        ],
        russian: [
          'О Твердыня, Скала моего спасения, Тебе подобает хвала;',
          'Восстанови дом моей молитвы, и там мы принесём благодарность.',
          'Когда Ты усмиришь бушующего недруга,',
          'Тогда песней и псалмом я завершу освящение Жертвенника.'
        ]
      },
      {
        number: 2,
        acrosticLetter: 'ר',
        label: 'Stanza II · Redemption from Egypt',
        hebrew: [
          'רָעוֹת שָׂבְעָה נַפְשִׁי, בְּיָגוֹן כֹּחִי כָּלָה,',
          'חַיַּי מֵרְרוּ בְּקֹשִׁי, בְּשִׁעְבּוּד מַלְכוּת עֶגְלָה.',
          'וּבְיָדוֹ הַגְּדוֹלָה הוֹצִיא אֶת הַסְּגֻלָּה,',
          'חֵיל פַּרְעֹה וְכָל זַרְעוֹ יָרְדוּ כְּאֶבֶן בִּמְצוּלָה.'
        ],
        transliteration: [
          'Ra’ot sav’ah nafshi, beyagon kochi kalah,',
          'Chayai mereru vekoshi, beshi’bud malchut eglah.',
          'Uvyado hagedolah hotzi et hasegulah,',
          'Cheil Par’oh vechol zar’o yardu ke’even bimtzulah.'
        ],
        translation: [
          'My soul was sated with troubles; in grief my strength was spent;',
          'They embittered my life with hardship in the bondage of Egypt.',
          'Yet with His mighty hand He brought forth His treasured people,',
          'While Pharaoh’s host sank like a stone into the deep.'
        ],
        russian: [
          'Душа моя пресытилась бедами, в скорби истощились силы;',
          'Горечью наполнили жизнь мою в египетском рабстве.',
          'Но могучей рукой Своей Он вывел избранный народ,',
          'А войско фараона кануло, как камень, в пучину.'
        ]
      },
      {
        number: 3,
        acrosticLetter: 'י',
        label: 'Stanza V · The Miracle of Chanukah',
        hebrew: [
          'יְוָנִים נִקְבְּצוּ עָלַי, אֲזַי בִּימֵי חַשְׁמַנִּים,',
          'וּפָרְצוּ חוֹמוֹת מִגְדָּלַי, וְטִמְּאוּ כָּל הַשְּׁמָנִים.',
          'וּמִנּוֹתַר קַנְקַנִּים נַעֲשָׂה נֵס לַשּׁוֹשַׁנִּים,',
          'בְּנֵי בִינָה יְמֵי שְׁמוֹנָה קָבְעוּ שִׁיר וּרְנָנִים.'
        ],
        transliteration: [
          'Yevanim nikbetzu alai, azai bimei Chashmanim,',
          'Ufartzu chomot migdalai, vetim’u kol hashemanim.',
          'Uminotar kankanim na’asah nes lashoshanim,',
          'Bnei vinah yemei shemonah kav’u shir urnanim.'
        ],
        translation: [
          'The Greeks gathered against me in the days of the Hasmoneans,',
          'Breached the walls of my towers, and defiled all the oils.',
          'Yet from the one remaining flask a miracle was wrought for the roses of Israel;',
          'People of wisdom established eight days of song and rejoicing.'
        ],
        russian: [
          'Греки ополчились на меня во дни Хасмонеев,',
          'Разрушили стены башен моих и осквернили все масла.',
          'Но из последнего кувшинчика совершилось чудо для Израиля,',
          'И мудрецы установили восемь дней песен и ликования.'
        ]
      }
    ],
    melodies: [
      {
        id: 'maoz-tzur-classic',
        title: 'Classic Chanukah Chorale',
        tradition: 'Traditional Ashkenazi',
        composerNote: 'Stately, joyful major-key chorale sung beside the Chanukah lights across generations.',
        tempoBpm: 108,
        timeSignature: '4/4',
        keySignature: 'C Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'C4', beats: 1, bass: 'C2' },
          { pitch: 'G3', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 1, bass: 'C2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'D4', beats: 2, bass: 'G2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 2, bass: 'C2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'G4', beats: 1, bass: 'C2' },
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'E4', beats: 1, bass: 'C2' },
          { pitch: 'D4', beats: 1, bass: 'G2' },
          { pitch: 'C4', beats: 2, bass: 'C2' }
        ]
      }
    ]
  },
  {
    id: 'dayenu',
    catalogNumber: 'Z-28',
    title: 'Dayenu',
    hebrewTitle: 'דַּיֵּנוּ',
    englishSubtitle: 'It Would Have Been Enough for Us',
    russianTitle: 'Даену (Нам было бы достаточно)',
    russianSubtitle: 'Песнь благодарности Пасхального Седера',
    meal: 'chagim-simcha',
    mealLabel: 'Chagim & Lifecycle',
    traditions: ['ashkenazi', 'sephardic', 'yemenite', 'chabad'],
    traditionLabel: 'Pesach Seder · Universal',
    author: 'Early Paytanic Haggadah Tradition',
    era: '9th Century (Seder Rav Amram)',
    origin: 'Babylonia & Land of Israel',
    language: 'Hebrew',
    meterNote: 'Fifteen ascending steps of gratitude corresponding to the fifteen Psalms of Ascent',
    pullQuote: 'Had He given us the Shabbat, and not brought us to Mount Sinai — Dayenu!',
    historyLead:
      'Preserved since at least the 9th-century Siddur of Rav Amram Gaon, Dayenu is the joyful centerpiece of the Passover Seder table.',
    historyBody: [
      'Its fifteen verses trace the journey from slavery in Egypt through the splitting of the Sea, the gift of Shabbat, the Torah at Sinai, and the building of Jerusalem—teaching that every single blessing deserves its own song of gratitude.',
      'In Persian and Afghani Jewish homes, families playfully tap one another with green scallions during the refrain, turning gratitude into laughter.'
    ],
    tableCustom:
      'Leader sings each verse while the entire Seder table joins loudly on the chorus “Dai-dayenu!”',
    russianHistoryLead:
      '«Даену» — одна из самых радостных песен Пасхального Седера, воспевающая пятнадцать ступеней благодарности Всевышнему.',
    russianTableCustom:
      'Ведущий поёт каждую строфу, а вся семья дружно подхватывает припев «Дай-даену!».',
    stanzas: [
      {
        number: 1,
        label: 'Verses 1–4 · Exodus & Sea',
        hebrew: [
          'אִלּוּ הוֹצִיאָנוּ מִמִּצְרַיִם, וְלֹא עָשָׂה בָּהֶם שְׁפָטִים — דַּיֵּנוּ!',
          'אִלּוּ קָרַע לָנוּ אֶת הַיָּם, וְלֹא הֶעֱבִירָנוּ בְּתוֹכוֹ בֶּחָרָבָה — דַּיֵּנוּ!',
          'דַּי דַּיֵּנוּ, דַּי דַּיֵּנוּ, דַּי דַּיֵּנוּ, דַּיֵּנוּ דַּיֵּנוּ!'
        ],
        transliteration: [
          'Ilu hotzi’anu miMitzrayim, velo asah vahem shefatim — Dayenu!',
          'Ilu kara lanu et hayam, velo he’eviranu vetocho becharavah — Dayenu!',
          'Dai dayenu, dai dayenu, dai dayenu, dayenu dayenu!'
        ],
        translation: [
          'Had He brought us out from Egypt, and not executed judgment upon them — it would have been enough!',
          'Had He split the Sea for us, and not led us through on dry land — it would have been enough!',
          'Enough, it would have been enough for us!'
        ],
        russian: [
          'Если бы Он вывел нас из Египта, но не совершил суда над ними — довольно было бы нам!',
          'Если бы Он рассек перед нами море, но не провел нас по суше — довольно было бы нам!',
          'Дай-даену, довольно было бы нам!'
        ],
        isRefrain: true
      },
      {
        number: 2,
        label: 'Verses 10–15 · Shabbat, Torah & Jerusalem',
        hebrew: [
          'אִלּוּ נָתַן לָנוּ אֶת הַשַּׁבָּת, וְלֹא קֵרְבָנוּ לִפְנֵי הַר סִינַי — דַּיֵּנוּ!',
          'אִלּוּ נָתַן לָנוּ אֶת הַתּוֹרָה, וְלֹא הִכְנִיסָנוּ לְאֶרֶץ יִשְׂרָאֵל — דַּיֵּנוּ!',
          'אִלּוּ הִכְנִיסָנוּ לְאֶרֶץ יִשְׂרָאֵל, וְלֹא בָּנָה לָנוּ אֶת בֵּית הַבְּחִירָה — דַּיֵּנוּ!'
        ],
        transliteration: [
          'Ilu natan lanu et haShabbat, velo kervanu lifnei Har Sinai — Dayenu!',
          'Ilu natan lanu et haTorah, velo hichnisanu le’Eretz Yisrael — Dayenu!',
          'Ilu hichnisanu le’Eretz Yisrael, velo banah lanu et Beit HaBechirah — Dayenu!'
        ],
        translation: [
          'Had He given us the Shabbat, and not brought us before Mount Sinai — Dayenu!',
          'Had He given us the Torah, and not brought us into the Land of Israel — Dayenu!',
          'Had He brought us into the Land of Israel, and not built for us the Chosen House — Dayenu!'
        ],
        russian: [
          'Если бы Он даровал нам Шаббат, но не приблизил к горе Синай — Даену!',
          'Если бы Он даровал нам Тору, но не ввёл нас в Землю Израиля — Даену!',
          'Если бы Он ввёл нас в Землю Израиля, но не воздвиг Храм — Даену!'
        ]
      }
    ],
    melodies: [
      {
        id: 'dayenu-classic',
        title: 'Classic Seder Chorus',
        tradition: 'Universal Pesach Table',
        composerNote: 'Bright, clapping 4/4 Pesach table march everyone knows by heart.',
        tempoBpm: 120,
        timeSignature: '4/4',
        keySignature: 'F Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'F4', beats: 1, bass: 'F2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'A4', beats: 1, bass: 'F2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'Bb4', beats: 0.5 },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'G4', beats: 1, bass: 'C3' },
          { pitch: 'Bb4', beats: 1, bass: 'Bb2' },
          { pitch: 'A4', beats: 0.5 },
          { pitch: 'G4', beats: 0.5 },
          { pitch: 'F4', beats: 2, bass: 'F2' }
        ]
      }
    ]
  },
  {
    id: 'chad-gadya',
    catalogNumber: 'Z-29',
    title: 'Chad Gadya',
    hebrewTitle: 'חַד גַּדְיָא',
    englishSubtitle: 'One Little Goat',
    russianTitle: 'Хад Гадья (Один козлёнок)',
    russianSubtitle: 'Заключительная арамейская песня Седера',
    meal: 'chagim-simcha',
    mealLabel: 'Chagim & Lifecycle',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Pesach Seder · Aramaic Ballad',
    author: '16th-Century Prague Haggadah Tradition',
    era: '1590',
    origin: 'Prague & Ashkenaz',
    language: 'Aramaic',
    meterNote: 'Cumulative ten-verse Aramaic parable sung at the joyful close of the Seder night',
    pullQuote: 'One little goat, one little goat, that Father bought for two zuzim.',
    historyLead:
      'First printed in the 1590 Prague Haggadah, Chad Gadya delights children at midnight while carrying a profound allegory of Divine justice.',
    historyBody: [
      'Each stanza adds a new figure to the chain—goat, cat, dog, stick, fire, water, ox, butcher, and the Angel of Death—until the Holy One, Blessed be He, breaks the cycle of force and brings final peace.',
      'Across Sephardic, Italian, and Ashkenazi communities, families often sing it in both Aramaic and their spoken tongue, adding sound effects for every verse.'
    ],
    tableCustom:
      'Sung at the very end of the Passover Seder; children love acting out or speeding up each cumulative chain.',
    russianHistoryLead:
      'Впервые напечатанная в Пражской Агаде 1590 года, «Хад Гадья» завершает пасхальную ночь и соединяет детскую игру с глубокой притчей о торжестве справедливости.',
    russianTableCustom:
      'Поют в самом конце Седера, ускоряя темп с каждым новым куплетом.',
    stanzas: [
      {
        number: 1,
        label: 'Opening Refrain',
        hebrew: [
          'חַד גַּדְיָא, חַד גַּדְיָא,',
          'דְּזַבִּין אַבָּא בִּתְרֵי זוּזֵי,',
          'חַד גַּדְיָא, חַד גַּדְיָא!'
        ],
        transliteration: [
          'Chad gadya, chad gadya,',
          'Dezabin abba bitrei zuzei,',
          'Chad gadya, chad gadya!'
        ],
        translation: [
          'One little goat, one little goat,',
          'Which my father bought for two zuzim,',
          'One little goat, one little goat!'
        ],
        russian: [
          'Один козлёнок, один козлёнок,',
          'Которого купил отец за два зуза,',
          'Один козлёнок, один козлёнок!'
        ],
        isRefrain: true
      },
      {
        number: 2,
        label: 'The Chain Begins',
        hebrew: [
          'וְאָתָא שׁוּנְרָא וְאָכְלָה לְגַדְיָא,',
          'וְאָתָא כַּלְבָּא וְנָשַׁךְ לְשׁוּנְרָא,',
          'דְּאָכְלָה לְגַדְיָא, דְּזַבִּין אַבָּא בִּתְרֵי זוּזֵי — חַד גַּדְיָא!'
        ],
        transliteration: [
          'Ve’ata shunra ve’achlah legadya,',
          'Ve’ata chalba venashach leshunra,',
          'De’achlah legadya, dezabin abba bitrei zuzei — chad gadya!'
        ],
        translation: [
          'Then came a cat and ate the little goat,',
          'Then came a dog and bit the cat,',
          'That ate the goat which father bought for two zuzim — one little goat!'
        ],
        russian: [
          'Пришла кошка и съела козлёнка,',
          'Прибежала собака и укусила кошку,',
          'Что съела козлёнка, купленного отцом за два зуза — один козлёнок!'
        ]
      },
      {
        number: 3,
        label: 'Final Stanza · Ultimate Redemption',
        hebrew: [
          'וְאָתָא הַקָּדוֹשׁ בָּרוּךְ הוּא,',
          'וְשָׁחַט לְמַלְאַךְ הַמָּוֶת,',
          'דְּזַבִּין אַבָּא בִּתְרֵי זוּזֵי — חַד גַּדְיָא, חַד גַּדְיָא!'
        ],
        transliteration: [
          'Ve’ata HaKadosh Baruch Hu,',
          'Veshachat leMal’ach HaMavet,',
          'Dezabin abba bitrei zuzei — chad gadya, chad gadya!'
        ],
        translation: [
          'Then came the Holy One, Blessed be He,',
          'And vanquished the Angel of Death,',
          'Who overcame the chain begun with one little goat — Chad Gadya!'
        ],
        russian: [
          'И явился Святой, благословен Он,',
          'И упразднил Ангела Смерти —',
          'Ради того козлёнка, купленного отцом за два зуза — Хад Гадья!'
        ]
      }
    ],
    melodies: [
      {
        id: 'chad-gadya-folk',
        title: 'Playful Seder Folk Tune',
        tradition: 'Traditional Ashkenazi / Israeli',
        composerNote: 'Lively minor-key cumulative melody that invites faster verses as the night rolls on.',
        tempoBpm: 116,
        timeSignature: '4/4',
        keySignature: 'D Minor',
        instrumentProfile: 'chamber-harp',
        notes: [
          { pitch: 'D4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'F4', beats: 2, bass: 'D2' },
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
    id: 'echad-mi-yodea',
    catalogNumber: 'Z-30',
    title: 'Echad Mi Yodea',
    hebrewTitle: 'אֶחָד מִי יוֹדֵעַ',
    englishSubtitle: 'Who Knows One?',
    russianTitle: 'Эхад ми йодеа (Кто знает один?)',
    russianSubtitle: 'Пасхальная песня-считалка от 1 до 13',
    meal: 'chagim-simcha',
    mealLabel: 'Chagim & Lifecycle',
    traditions: ['ashkenazi', 'sephardic', 'yemenite', 'chabad'],
    traditionLabel: 'Pesach Seder · Counting Song',
    author: '15th-Century Ashkenazi Haggadah',
    era: 'c. 1450',
    origin: 'Ashkenaz & Spread Worldwide',
    language: 'Hebrew',
    meterNote: 'Thirteen cumulative verses connecting numbers 1 through 13 to core Jewish symbols',
    pullQuote: 'Who knows one? I know one! One is our God in heaven and on earth.',
    historyLead:
      'Designed to keep children wide awake through the final hour of the Passover Seder, Echad Mi Yodea weaves all of Jewish memory into a lively counting game.',
    historyBody: [
      'From One God and Two Tablets to Seven Days of Shabbat and Thirteen Attributes of Mercy, each verse is sung backwards in a single breathless cascade back to “One is our God.”'
    ],
    tableCustom:
      'Often sung in one breath during the final verse, with everyone taking turns calling out the next number.',
    russianHistoryLead:
      'Созданная, чтобы увлечь детей до самого финала Седера, песня «Эхад ми йодеа» связывает числа от 1 до 13 с главными символами еврейской традиции.',
    russianTableCustom:
      'К тринадцатому куплету многие пробуют пропеть всю цепочку назад на одном дыхании!',
    stanzas: [
      {
        number: 1,
        label: 'One · The Unity of God',
        hebrew: [
          'אֶחָד מִי יוֹדֵעַ? אֶחָד אֲנִי יוֹדֵעַ:',
          'אֶחָד אֱלֹהֵינוּ שֶׁבַּשָּׁמַיִם וּבָאָרֶץ!'
        ],
        transliteration: [
          'Echad mi yode’a? Echad ani yode’a:',
          'Echad Eloheinu shebashamayim uva’aretz!'
        ],
        translation: [
          'Who knows one? I know one:',
          'One is our God, who is in heaven and on earth!'
        ],
        russian: [
          'Кто знает один? Я знаю один:',
          'Один — наш Бог на небесах и на земле!'
        ]
      },
      {
        number: 2,
        label: 'Seven · Days of the Week & Shabbat',
        hebrew: [
          'שִׁבְעָה מִי יוֹדֵעַ? שִׁבְעָה אֲנִי יוֹדֵעַ:',
          'שִׁבְעָה יְמֵי שַׁבָּתָא, שִׁשָּׁה סִדְרֵי מִשְׁנָה, חֲמִשָּׁה חוּמְשֵׁי תוֹרָה,',
          'אַרְבַּע אִמָּהוֹת, שְׁלֹשָׁה אָבוֹת, שְׁנֵי לוּחוֹת הַבְּרִית,',
          'אֶחָד אֱלֹהֵינוּ שֶׁבַּשָּׁמַיִם וּבָאָרֶץ!'
        ],
        transliteration: [
          'Shiv’ah mi yode’a? Shiv’ah ani yode’a:',
          'Shiv’ah yemei shabata, shishah sidrei Mishnah, chamishah chumshei Torah,',
          'Arba imahot, sheloshah avot, shenei luchot haberit,',
          'Echad Eloheinu shebashamayim uva’aretz!'
        ],
        translation: [
          'Who knows seven? I know seven:',
          'Seven days of the week, six orders of the Mishnah, five books of the Torah,',
          'Four matriarchs, three patriarchs, two tablets of the covenant,',
          'One is our God in heaven and on earth!'
        ],
        russian: [
          'Кто знает семь? Я знаю семь:',
          'Семь дней недели, шесть разделов Мишны, пять книг Торы,',
          'Четыре праматери, три праотца, две скрижали Завета,',
          'Один — наш Бог на небесах и на земле!'
        ]
      }
    ],
    melodies: [
      {
        id: 'echad-mi-yodea-melody',
        title: 'Spirited Counting Cadence',
        tradition: 'Traditional Seder Melody',
        composerNote: 'Bouncy, rhythmic call-and-response phrase built for speedy table singing.',
        tempoBpm: 124,
        timeSignature: '4/4',
        keySignature: 'G Major',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'D5', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 2, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'B4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'D2' },
          { pitch: 'G4', beats: 2, bass: 'G2' }
        ]
      }
    ]
  },
  {
    id: 'siman-tov-od-yishama',
    catalogNumber: 'Z-31',
    title: 'Siman Tov & Od Yishama',
    hebrewTitle: 'סִימָן טוֹב וְעוֹד יִשָּׁמַע',
    englishSubtitle: 'Good Omen, Mazal Tov & Voice of Gladness',
    russianTitle: 'Симан Тов и Од Ишама',
    russianSubtitle: 'Свадебный и праздничный гимн Симхи',
    meal: 'chagim-simcha',
    mealLabel: 'Chagim & Lifecycle',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'Wedding, Sheva Brachot & Simcha',
    author: 'Prophet Jeremiah (33:10–11) & Traditional',
    era: 'Biblical & Classic Simcha',
    origin: 'Jerusalem & Global Communities',
    language: 'Hebrew',
    meterNote: 'Joyful dance refrain sung at weddings, Sheva Brachot, Bar/Bat Mitzvahs, and Brit Milah',
    pullQuote: 'Soon shall be heard in the cities of Judah the voice of joy and the voice of gladness.',
    historyLead:
      'Pairing the timeless Jewish congratulatory chant “Siman Tov u’Mazal Tov” with the prophetic wedding verse from Jeremiah 33, this song unites every simcha table in song and dance.',
    historyBody: [
      'Cited directly inside the seventh of the Sheva Brachot (Seven Wedding Blessings), Od Yishama turns a personal family celebration into a promise of renewal for Jerusalem itself.'
    ],
    tableCustom:
      'Sung right after the breaking of the glass, during Sheva Brachot meals, and whenever welcoming a chatan, kalah, or Bar/Bat Mitzvah celebrant.',
    russianHistoryLead:
      'Соединение традиционного пожелания «Симан Тов у-Мазал Тов» с пророчеством Иеремии звучит на каждой еврейской свадьбе, Шева Брахот и Бар-мицве.',
    russianTableCustom:
      'Поют за праздничным столом, сопровождая аплодисментами и танцем.',
    stanzas: [
      {
        number: 1,
        label: 'Siman Tov u’Mazal Tov',
        hebrew: [
          'סִימָן טוֹב וּמַזָּל טוֹב וּמַזָּל טוֹב וְסִימָן טוֹב,',
          'יְהֵא לָנוּ וּלְכָל יִשְׂרָאֵל!'
        ],
        transliteration: [
          'Siman tov u’mazal tov u’mazal tov vesiman tov,',
          'Yehei lanu ulechol Yisrael!'
        ],
        translation: [
          'A good sign and good fortune, good fortune and a good sign,',
          'May it be for us and for all of Israel!'
        ],
        russian: [
          'Доброго знака и доброй судьбы, доброй судьбы и доброго знака,',
          'Да будет так для нас и для всего Израиля!'
        ],
        isRefrain: true
      },
      {
        number: 2,
        label: 'Od Yishama · Jeremiah 33:10–11',
        hebrew: [
          'עוֹד יִשָּׁמַע בְּעָרֵי יְהוּדָה וּבְחוּצוֹת יְרוּשָׁלָיִם,',
          'קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה!'
        ],
        transliteration: [
          'Od yishama be’arei Yehudah uvchutzot Yerushalayim,',
          'Kol sason vekol simchah, kol chatan vekol kalah!'
        ],
        translation: [
          'Yet again shall be heard in the cities of Judah and in the streets of Jerusalem,',
          'The voice of joy and the voice of gladness, the voice of the groom and the voice of the bride!'
        ],
        russian: [
          'И снова раздастся в городах Иудеи и на улицах Иерусалима',
          'Голос радости и голос веселья, голос жениха и голос невесты!'
        ]
      }
    ],
    melodies: [
      {
        id: 'siman-tov-dance',
        title: 'Festive Simcha Circle Dance',
        tradition: 'Universal Simcha & Chabad',
        composerNote: 'Exuberant klezmer-inflected dance rhythm in A minor.',
        tempoBpm: 126,
        timeSignature: '4/4',
        keySignature: 'A Minor',
        instrumentProfile: 'warm-piano',
        notes: [
          { pitch: 'E4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'C5', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'G#4', beats: 1, bass: 'E2' },
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' }
        ]
      }
    ]
  },
  {
    id: 'achat-shaalti',
    catalogNumber: 'Z-32',
    title: 'Achat Sha’alti',
    hebrewTitle: 'אַחַת שָׁאַלְתִּי',
    englishSubtitle: 'One Thing I Have Asked of the Lord',
    russianTitle: 'Ахат Шаалти (Одного просил я)',
    russianSubtitle: 'Псалом 27 · Элуль, Рош а-Шана и Суккот',
    meal: 'chagim-simcha',
    mealLabel: 'Chagim & Lifecycle',
    traditions: ['ashkenazi', 'sephardic', 'chabad'],
    traditionLabel: 'High Holidays, Sukkot & Chabad',
    author: 'King David (Psalm 27:4)',
    era: 'Biblical',
    origin: 'Jerusalem',
    language: 'Hebrew',
    meterNote: 'Lyrical verse from Psalm 27 recited daily throughout Elul, Rosh Hashanah, Yom Kippur, and Sukkot',
    pullQuote: 'One thing I have asked of the Lord, that alone I seek: to dwell in the House of the Lord all the days of my life.',
    historyLead:
      'Drawn from Psalm 27—recited morning and evening from the first of Elul through Shemini Atzeret—Achat Sha’alti distills High Holiday and Sukkot longing into one unforgettable prayer.',
    historyBody: [
      'Set to beloved melodies across Chabad, Modzitz, and contemporary Jerusalem tables, it bridges solemn reflection with serene joy beneath the sukkah roof.'
    ],
    tableCustom:
      'Sung softly at Rosh Hashanah and Sukkot meals, and during twilight Seudah Shlishit throughout the month of Elul.',
    russianHistoryLead:
      'Слова из 27-го псалма, читаемого весь месяц Элуль, в Рош а-Шана и Суккот, выражают главное стремление сердца — пребывать в свете Всевышнего.',
    russianTableCustom:
      'Поют за трапезами в Рош а-Шана, в Сукке и в субботние сумерки месяца Элуль.',
    stanzas: [
      {
        number: 1,
        label: 'Psalm 27:4',
        hebrew: [
          'אַחַת שָׁאַלְתִּי מֵאֵת יְיָ, אוֹתָהּ אֲבַקֵּשׁ:',
          'שִׁבְתִּי בְּבֵית יְיָ כָּל יְמֵי חַיַּי,',
          'לַחֲזוֹת בְּנֹעַם יְיָ וּלְבַקֵּר בְּהֵיכָלוֹ.'
        ],
        transliteration: [
          'Achat sha’alti me’et Adonai, otah avakesh:',
          'Shivti beveit Adonai kol yemei chayai,',
          'Lachazot beno’am Adonai ulevaker beheichalo.'
        ],
        translation: [
          'One thing I have asked of the Lord, that alone do I seek:',
          'That I may dwell in the House of the Lord all the days of my life,',
          'To behold the pleasantness of the Lord, and to visit in His sanctuary.'
        ],
        russian: [
          'Одного просил я у Господа, того только ищу:',
          'Чтобы пребывать мне в Доме Господнем все дни жизни моей,',
          'Созерцать красоту Господа и посещать Его чертог.'
        ]
      }
    ],
    melodies: [
      {
        id: 'achat-shaalti-dveikus',
        title: 'Elul & Sukkot Soulful Setting',
        tradition: 'Chassidic / Jerusalem',
        composerNote: 'Warm, soaring minor melody conveying heartfelt longing and calm trust.',
        tempoBpm: 84,
        timeSignature: '4/4',
        keySignature: 'E Minor',
        instrumentProfile: 'cantorial-strings',
        notes: [
          { pitch: 'E4', beats: 1, bass: 'E2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'B4', beats: 2, bass: 'E2' },
          { pitch: 'C5', beats: 1, bass: 'C3' },
          { pitch: 'B4', beats: 1, bass: 'E2' },
          { pitch: 'A4', beats: 2, bass: 'A2' },
          { pitch: 'G4', beats: 1, bass: 'G2' },
          { pitch: 'A4', beats: 1, bass: 'A2' },
          { pitch: 'B4', beats: 1, bass: 'B2' },
          { pitch: 'G4', beats: 1, bass: 'E2' },
          { pitch: 'F#4', beats: 1, bass: 'B2' },
          { pitch: 'E4', beats: 3, bass: 'E2' }
        ]
      }
    ]
  }
];
