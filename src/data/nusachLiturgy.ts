import { LiturgyBlock, LiturgyNusachVariant, NusachId } from '../types/zemirot';
import {
  latinToRussianTranslit,
  toAshkenaziEnglishTranslit
} from '../utils/transliteration';

export interface NusachInfo {
  id: NusachId;
  label: string;
  hebrewLabel: string;
  russianLabel: string;
  description: string;
}

export const NUSACH_OPTIONS: NusachInfo[] = [
  {
    id: 'ashkenaz',
    label: 'Nusach Ashkenaz',
    hebrewLabel: 'נוּסַח אַשְׁכְּנַז',
    russianLabel: 'Нусах Ашкеназ',
    description: 'Classical Central & Eastern European liturgy (Vayechulu, Ashkenaz Birkat HaMazon & Havdalah).'
  },
  {
    id: 'sefard',
    label: 'Nusach Sefard (Chassidic)',
    hebrewLabel: 'נוּסַח סְפָרַד',
    russianLabel: 'Нусах Сфарад (Хасидский)',
    description: 'Chassidic liturgical fusion incorporating Safed Kabbalistic formulas (Atkina Seudata, Keter, Retzei).'
  },
  {
    id: 'ari',
    label: 'Nusach Ari (Chabad)',
    hebrewLabel: 'נוּסַח הָאֲרִ״י (חַבָּ״ד)',
    russianLabel: 'Нусах Ари (Хабад)',
    description: 'Tehillat Hashem Chabad-Lubavitch rite with Yom HaShishi, Atkina Seudata, and Ari Birkat HaMazon.'
  },
  {
    id: 'edot-hamizrach',
    label: 'Edot HaMizrach (Sephardic)',
    hebrewLabel: 'עֵדוֹת הַמִּזְרָח (סְפָרַדִּי)',
    russianLabel: 'Эдот ха-Мизрах (Сефардский)',
    description: 'Sephardic & Mizrahi rite with Savri Maranan, Rishon LeTziyon Havdalah, and Sephardic Birkat HaMazon.'
  }
];

function enrichVariant(v: LiturgyNusachVariant): LiturgyNusachVariant {
  return {
    ...v,
    ashkenaziTransliteration:
      v.ashkenaziTransliteration ??
      v.transliteration.map((line, i) => toAshkenaziEnglishTranslit(line, v.hebrew[i], false)),
    russianTransliteration:
      v.russianTransliteration ?? v.transliteration.map((line) => latinToRussianTranslit(line))
  };
}

/**
 * Nusach-specific liturgical variants overlaid onto the core Shabbat liturgy blocks.
 */
export const LITURGY_NUSACH_OVERRIDES: Record<
  string,
  Partial<Record<NusachId, LiturgyNusachVariant>>
> = {
  'kiddush-friday': {
    ari: enrichVariant({
      nusachNote: 'Nusach Ari (Chabad — Tehillat Hashem): Opens with quiet “Yom HaShishi” and “Savri Maranan.”',
      hebrew: [
        'יוֹם הַשִּׁשִּׁי. וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל צְבָאָם. וַיְכַל אֱלֹהִים בַּיּוֹם הַשְּׁבִיעִי מְלַאכְתּוֹ אֲשֶׁר עָשָׂה, וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי מִכָּל מְלַאכְתּוֹ אֲשֶׁר עָשָׂה.',
        'סַבְרִי מָרָנָן (לְחַיִּים!): בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם בּוֹרֵא פְּרִי הַגָּפֶן.',
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר קִדְּשָׁנוּ בְּמִצְו‍ֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית. תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ זֵכֶר לִיצִיאַת מִצְרָיִם. בָּרוּךְ אַתָּה יְיָ מְקַדֵּשׁ הַשַּׁבָּת.'
      ],
      transliteration: [
        'Yom ha-shishi. Vayechulu ha-shamayim ve-ha-aretz ve-chol tzeva’am. Vayechal Elohim ba-yom ha-shevi’i melachto asher asah.',
        'Savri maranan (Le-chaim!): Baruch atah Adonai Eloheinu Melech ha-olam borei peri ha-gafen.',
        'Baruch atah Adonai Eloheinu Melech ha-olam asher kideshanu be-mitzvotav ve-ratzah vanu, ve-Shabbat kodsho be-ahavah u-ve-ratzon hinchilanu, zikaron le-ma’aseh vereishit. Techilah le-mikra’ei kodesh zecher li-yetzi’at Mitzrayim. Baruch atah Adonai mekadesh ha-Shabbat.'
      ],
      translation: [
        'The sixth day. The heavens and the earth were completed, and all their array. God ceased on the seventh day from all His work.',
        'Attention, friends (To life!): Blessed are You, Eternal our God, Sovereign of the universe, Creator of the fruit of the vine.',
        'Blessed are You, Eternal our God, who sanctified us with Your mitzvot, favored us, and lovingly granted us Your holy Shabbat as a memorial of Creation and of the Exodus from Egypt. Blessed are You, Eternal, who sanctifies the Sabbath.'
      ],
      russian: [
        'День шестой. И завершены были небо и земля и всё воинство их. И почил Всесильный в день седьмой от всех дел Своих.',
        'С вашего позволения, господа (Лехаим!): Благословен Ты, Господь, Б-г наш, Царь вселенной, сотворивший плод виноградной лозы.',
        'Благословен Ты, Господь, Б-г наш, освятивший нас заповедями Своими и даровавший нам в любви святой Шаббат — память о Сотворении мира и об Исходе из Египта. Благословен Ты, Господь, освящающий Субботу.'
      ]
    }),
    'edot-hamizrach': enrichVariant({
      nusachNote: 'Edot HaMizrach (Sephardic): Includes “Savri Maranan” (L’chaim!) and “Borei Pri HaGafen” with Sephardic cadence.',
      hebrew: [
        'יוֹם הַשִּׁשִּׁי. וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל צְבָאָם. וַיְבָרֶךְ אֱלֹהִים אֶת יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אֹתוֹ, כִּי בוֹ שָׁבַת מִכָּל מְלַאכְתּוֹ אֲשֶׁר בָּרָא אֱלֹהִים לַעֲשׂוֹת.',
        'סַבְרִי מָרָנָן! (לְחַיִּים!) בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם בּוֹרֵא פְּרִי הַגֶּפֶן.',
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית, תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ זֵכֶר לִיצִיאַת מִצְרָיִם. וְשַׁבַּת קָדְשְׁךָ בְּאַהֲבָה וּבְרָצוֹן הִנְחַלְתָּנוּ. בָּרוּךְ אַתָּה יְיָ מְקַדֵּשׁ הַשַּׁבָּת.'
      ],
      transliteration: [
        'Yom ha-shishi. Vayechulu ha-shamayim ve-ha-aretz ve-chol tzeva’am. Vayevarech Elohim et yom ha-shevi’i vayekadesh oto.',
        'Savri maranan! (Le-chaim!) Baruch atah Adonai Eloheinu Melech ha-olam borei peri ha-gefen.',
        'Baruch atah Adonai Eloheinu Melech ha-olam asher kideshanu be-mitzvotav ve-ratzah vanu, ve-Shabbat kodsho be-ahavah u-ve-ratzon hinchilanu, zikaron le-ma’aseh vereishit, techilah le-mikra’ei kodesh zecher li-yetzi’at Mitzrayim. Baruch atah Adonai mekadesh ha-Shabbat.'
      ],
      translation: [
        'The sixth day. The heavens and the earth were completed, and God blessed the seventh day and sanctified it.',
        'By your leave, my masters! (To life!) Blessed are You, Eternal our God, Sovereign of the universe, Creator of the fruit of the vine.',
        'Blessed are You, Eternal our God, who sanctified us with Your commandments, took delight in us, and in love and favor bequeathed to us Your holy Sabbath. Blessed are You, Eternal, who sanctifies the Sabbath.'
      ],
      russian: [
        'День шестой. Завершены были небо и земля, и благословил Всесильный день седьмой и освятил его.',
        'С вашего позволения! (Лехаим!) Благословен Ты, Господь, Б-г наш, Царь вселенной, сотворивший плод виноградной лозы.',
        'Благословен Ты, Господь, Б-г наш, освятивший нас Своими заповедями и в любви даровавший нам святой Шаббат. Благословен Ты, Господь, освящающий Субботу.'
      ]
    }),
    sefard: enrichVariant({
      nusachNote: 'Nusach Sefard: Opens with “Atkina Seudata” kabbalistic intention before Friday evening Kiddush.',
      hebrew: [
        'אַתְקִינוּ סְעוּדָתָא דִּמְהֵימְנוּתָא שְׁלֵימְתָא, חֶדְוָתָא דְּמַלְכָּא קַדִּישָׁא. יוֹם הַשִּׁשִּׁי וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל צְבָאָם.',
        'סַבְרִי מָרָנָן וְרַבָּנָן וְרַבּוֹתַי: בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם בּוֹרֵא פְּרִי הַגָּפֶן.',
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר קִדְּשָׁנוּ בְּמִצְו‍ֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ. בָּרוּךְ אַתָּה יְיָ מְקַדֵּשׁ הַשַּׁבָּת.'
      ],
      transliteration: [
        'Atkinu seudata di-meheimnuta sheleimta, chedvata de-Malka Kadisha. Yom ha-shishi vayechulu ha-shamayim ve-ha-aretz ve-chol tzeva’am.',
        'Savri maranan ve-rabanan ve-rabotai: Baruch atah Adonai Eloheinu Melech ha-olam borei peri ha-gafen.',
        'Baruch atah Adonai Eloheinu Melech ha-olam asher kideshanu be-mitzvotav ve-ratzah vanu, ve-Shabbat kodsho be-ahavah u-ve-ratzon hinchilanu. Baruch atah Adonai mekadesh ha-Shabbat.'
      ],
      translation: [
        'Prepare the feast of complete faith, the joy of the Holy Sovereign. The sixth day: the heavens and earth and all their host were completed.',
        'By your leave, teachers and friends: Blessed are You, Eternal our God, Sovereign of the universe, Creator of the fruit of the vine.',
        'Blessed are You, Eternal our God, who sanctified us with Your mitzvot and lovingly bequeathed to us Your holy Sabbath. Blessed are You, Eternal, who sanctifies the Sabbath.'
      ],
      russian: [
        'Приготовьте трапезу совершенной веры, радость Святого Царя. День шестой: и завершены были небо и земля и всё воинство их.',
        'С вашего позволения, наставники и друзья: Благословен Ты, Господь, Б-г наш, сотворивший плод виноградной лозы.',
        'Благословен Ты, Господь, Б-г наш, освятивший нас Своими заповедями и в любви даровавший нам святой Шаббат. Благословен Ты, Господь, освящающий Субботу.'
      ]
    })
  },
  'birkat-hamazon': {
    ari: enrichVariant({
      nusachNote: 'Nusach Ari (Chabad): Includes Chabad Zimun (“B’reshut Maranan”), “HaZan et ha-olam kulo,” and “Migdol” on Shabbat.',
      hebrew: [
        'רַבּוֹתַי נְבָרֵךְ! — יְהִי שֵׁם יְיָ מְבֹרָךְ מֵעַתָּה וְעַד עוֹלָם. בִּרְשׁוּת מָרָנָן וְרַבָּנָן וְרַבּוֹתַי, נְבָרֵךְ שֶׁאָכַלְנוּ מִשֶּׁלּוֹ.',
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם הַזָּן אֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ, בְּחֵן בְּחֶסֶד וּבְרַחֲמִים הוּא נוֹתֵן לֶחֶם לְכָל בָּשָׂר כִּי לְעוֹלָם חַסְדּוֹ. בָּרוּךְ אַתָּה יְיָ הַזָּן אֶת הַכֹּל.',
        'רְצֵה וְהַחֲלִיצֵנוּ יְיָ אֱלֹהֵינוּ בְּמִצְו‍ֹתֶיךָ וּבְמִצְוַת יוֹם הַשְּׁבִיעִי הַשַּׁבָּת הַגָּדוֹל וְהַקָּדוֹשׁ הַזֶּה. וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ. מִגְדּוֹל יְשׁוּעוֹת מַלְכּוֹ... עֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל וְאִמְרוּ אָמֵן.'
      ],
      transliteration: [
        'Rabotai nevarech! — Yehi shem Adonai mevorach me-atah ve-ad olam. Bi-reshut maranan ve-rabanan ve-rabotai, nevarech she-achalnu mi-shelo.',
        'Baruch atah Adonai Eloheinu Melech ha-olam ha-zan et ha-olam kulo be-tuvo, be-chen be-chesed u-ve-rachamim hu noten lechem le-chol basar ki le-olam chasdo. Baruch atah Adonai ha-zan et ha-kol.',
        'Retzei ve-hachalitzeinu Adonai Eloheinu be-mitzvotecha u-ve-mitzvat yom ha-shevi’i ha-Shabbat ha-gadol ve-ha-kadosh ha-zeh. U-venei Yerushalayim ir ha-kodesh bi-meheirah ve-yameinu. Migdol yeshuot malko... Oseh shalom bi-meromav hu ya’aseh shalom aleinu ve-al kol Yisrael ve-imru Amen.'
      ],
      translation: [
        'Friends, let us bless! — May the Name of the Eternal be blessed from now and forever. With your permission, let us bless the One of whose bounty we have eaten.',
        'Blessed are You, Eternal our God, who nourishes the entire world with goodness, grace, lovingkindness, and compassion. Blessed are You, Eternal, who nourishes all.',
        'Favor us and strengthen us on this great and holy seventh day of Shabbat. Rebuild Jerusalem speedily in our days. Tower of salvations to His king... May the Maker of peace in the heights grant peace to us and all Israel, Amen.'
      ],
      russian: [
        'Друзья, благословим! — Да будет имя Господа благословенно отныне и вовек. С вашего позволения благословим Того, от щедрот Которого мы ели.',
        'Благословен Ты, Господь, Б-г наш, питающий весь мир по доброте Своей, в милости и милосердии. Благословен Ты, Господь, питающий всех.',
        'Благоволи и укрепи нас в этот великий и святой день Шаббата. Отстрой святой город Иерусалим вскоре, в наши дни. Оплот спасения царю Своему... Творящий мир в высотах Своих да ниспошлёт мир нам и всему Израилю, Амен.'
      ]
    }),
    'edot-hamizrach': enrichVariant({
      nusachNote: 'Edot HaMizrach (Sephardic): Uses Sephardic Zimun (“Hav Lan VeNivrich”) and “Al HaAretz Ve’al HaMazon.”',
      hebrew: [
        'הַב לָן וְנִבְרִיךְ! — שָׁמַיִם! בִּרְשׁוּת מָרָנָן: נְבָרֵךְ שֶׁאָכַלְנוּ מִשֶּׁלּוֹ. בָּרוּךְ שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ הַגָּדוֹל חָיִינוּ.',
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם הַזָּן אוֹתָנוּ וְאֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ בְּחֵן בְּחֶסֶד בְּרֶוַח וּבְרַחֲמִים רַבִּים. בָּרוּךְ אַתָּה יְיָ הַזָּן אֶת הַכֹּל.',
        'רְצֵה וְהַחֲלִיצֵנוּ יְיָ אֱלֹהֵינוּ בְּמִצְוֹתֶיךָ וּבְמִצְוַת יוֹם הַשְּׁבִיעִי הַשַּׁבָּת הַגָּדוֹל וְהַקָּדוֹשׁ הַזֶּה. תִּבְנֶה עִירְךָ בִּמְהֵרָה בְיָמֵינוּ. בָּרוּךְ אַתָּה יְיָ בּוֹנֵה יְרוּשָׁלָיִם, אָמֵן.'
      ],
      transliteration: [
        'Hav lan ve-nivrich! — Shamayim! Bi-reshut maranan: nevarech she-achalnu mi-shelo. Baruch she-achalnu mi-shelo u-ve-tuvo ha-gadol chayinu.',
        'Baruch atah Adonai Eloheinu Melech ha-olam ha-zan otanu ve-et ha-olam kulo be-tuvo be-chen be-chesed be-revach u-ve-rachamim rabim. Baruch atah Adonai ha-zan et ha-kol.',
        'Retzei ve-hachalitzeinu Adonai Eloheinu be-mitzvotecha u-ve-mitzvat yom ha-shevi’i ha-Shabbat ha-gadol ve-ha-kadosh ha-zeh. Tivneh irecha bi-meheirah ve-yameinu. Baruch atah Adonai boneh Yerushalayim, Amen.'
      ],
      translation: [
        'Come, let us bless! — Heaven! By your leave: let us bless the One of whose bounty we have eaten. Blessed is He by whose great goodness we live.',
        'Blessed are You, Eternal our God, who sustains us and the whole world with goodness, grace, abundance, and great mercy. Blessed are You, who nourishes all.',
        'Favor and fortify us through Your mitzvot and the holy Sabbath day. Rebuild Your city speedily in our days. Blessed are You, Builder of Jerusalem, Amen.'
      ],
      russian: [
        'Давайте благословим! С вашего позволения благословим Того, от Чьих щедрот мы вкушали и Чьей великой добротой живём.',
        'Благословен Ты, Господь, Б-г наш, питающий нас и весь мир в доброте, милости, достатке и великом милосердии.',
        'Благоволи и укрепи нас в этот святой день Шаббата. Отстрой Свой город вскоре, в наши дни. Благословен Ты, отстраивающий Иерусалим, Амен.'
      ]
    })
  },
  'havdalah-blessings': {
    'edot-hamizrach': enrichVariant({
      nusachNote: 'Edot HaMizrach (Sephardic): Opens with “Rishon LeTziyon Hinei Hinam” and uses “Borei Atzei Besamim.”',
      hebrew: [
        'רִאשׁוֹן לְצִיּוֹן הִנֵּה הִנָּם וְלִירוּשָׁלַיִם מְבַשֵּׂר אֶתֵּן. כּוֹס יְשׁוּעוֹת אֶשָּׂא וּבְשֵׁם יְיָ אֶקְרָא. סַבְרִי מָרָנָן!',
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם בּוֹרֵא פְּרִי הַגֶּפֶן · בּוֹרֵא עֲצֵי בְשָׂמִים · בּוֹרֵא מְאוֹרֵי הָאֵשׁ.',
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחֹל, בֵּין אוֹר לְחֹשֶׁךְ, בֵּין יִשְׂרָאֵל לָעַמִּים, בֵּין יוֹם הַשְּׁבִיעִי לְשֵׁשֶׁת יְמֵי הַמַּעֲשֶׂה. בָּרוּךְ אַתָּה יְיָ הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחֹל.'
      ],
      transliteration: [
        'Rishon le-Tziyon hinei hinam ve-li-Yerushalayim mevaser eten. Kos yeshuot esa u-ve-shem Adonai ekra. Savri maranan!',
        'Baruch atah Adonai Eloheinu Melech ha-olam borei peri ha-gefen · borei atzei vesamim · borei me’orei ha-esh.',
        'Baruch atah Adonai Eloheinu Melech ha-olam ha-mavdil bein kodesh le-chol, bein or le-choshech, bein Yisrael la-amim, bein yom ha-shevi’i le-sheshet yemei ha-ma’aseh. Baruch atah Adonai ha-mavdil bein kodesh le-chol.'
      ],
      translation: [
        'First to Zion: “Behold, here they are!” And to Jerusalem I give a herald of good tidings. I raise the cup of deliverance and call upon the Name of the Eternal.',
        'Blessed are You, Eternal our God: Creator of the fruit of the vine · Creator of fragrant woods/spices · Creator of the lights of fire.',
        'Blessed are You, Eternal our God, who distinguishes between sacred and ordinary, light and darkness, Israel and the nations, and the seventh day and the six days of work.'
      ],
      russian: [
        'Первому возвестителю в Ционе: «Вот они!» И Иерусалиму дам доброго вестника. Чашу спасения подниму и имя Господа призову.',
        'Благословен Ты, Господь, Б-г наш: сотворивший плод лозы · сотворивший благовонные ветви · сотворивший огни пламени.',
        'Благословен Ты, Господь, Б-г наш, отделяющий святое от будничного, свет от тьмы, седьмой день от шести дней творения.'
      ]
    })
  }
};

/**
 * Additional Simcha & Holiday Liturgical Blocks (Feature #4: Occasion Kits)
 */
const RAW_SIMCHA_LITURGY: LiturgyBlock[] = [
  {
    id: 'sheva-brachot',
    title: 'Sheva Brachot (Seven Wedding Blessings)',
    russianTitle: 'Шева Брахот (Семь свадебных благословений)',
    hebrewTitle: 'שֶׁבַע בְּרָכוֹת',
    mealLabel: 'Wedding & Sheva Brachot',
    category: 'simcha',
    hebrew: [
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם שֶׁהַכֹּל בָּרָא לִכְבוֹדוֹ · יוֹצֵר הָאָדָם.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר יָצַר אֶת הָאָדָם בְּצַלְמוֹ... בָּרוּךְ אַתָּה יְיָ יוֹצֵר הָאָדָם.',
      'שׂוֹשׂ תָּשִׂישׂ וְתָגֵל הָעֲקָרָה בְּקִבּוּץ בָּנֶיהָ לְתוֹכָהּ בְּשִׂמְחָה. בָּרוּךְ אַתָּה יְיָ מְשַׂמֵּחַ צִיּוֹן בְּבָנֶיהָ.',
      'שַׂמֵּחַ תְּשַׂמַּח רֵעִים הָאֲהוּבִים כְּשַׂמֵּחֲךָ יְצִירְךָ בְּגַן עֵדֶן מִקֶּדֶם. בָּרוּךְ אַתָּה יְיָ מְשַׂמֵּחַ חָתָן וְכַלָּה.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר בָּרָא שָׂשׂוֹן וְשִׂמְחָה חָתָן וְכַלָּה, גִּילָה רִנָּה דִּיצָה וְחֶדְוָה, אַהֲבָה וְאַחֲוָה וְשָׁלוֹם וְרֵעוּת. מְהֵרָה יְיָ אֱלֹהֵינוּ יִשָּׁמַע בְּעָרֵי יְהוּדָה וּבְחוּצוֹת יְרוּשָׁלָיִם קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה. בָּרוּךְ אַתָּה יְיָ מְשַׂמֵּחַ חָתָן עִם הַכַּלָּה.'
    ],
    transliteration: [
      'Baruch atah Adonai Eloheinu Melech ha-olam she-ha-kol bara li-chevodo · yotzer ha-adam.',
      'Baruch atah Adonai Eloheinu Melech ha-olam asher yatzar et ha-adam be-tzalmo... Baruch atah Adonai yotzer ha-adam.',
      'Sos tasis ve-tagel ha-akarah be-kibutz baneha le-tochah be-simchah. Baruch atah Adonai mesameach Tziyon be-vaneha.',
      'Sameach tesamach re’im ha-ahuvim ke-samechacha yetzircha be-gan Eden mi-kedem. Baruch atah Adonai mesameach chatan ve-chalah.',
      'Baruch atah Adonai Eloheinu Melech ha-olam asher bara sason ve-simchah chatan ve-chalah, gilah rinah ditzah ve-chedvah, ahavah ve-achavah ve-shalom ve-re’ut. Meheirah yishama be-arei Yehudah u-ve-chutzot Yerushalayim kol sason ve-kol simchah, kol chatan ve-kol kalah. Baruch atah Adonai mesameach chatan im ha-kalah.'
    ],
    translation: [
      'Blessed are You, Eternal our God, who created all things for His glory · Creator of humanity.',
      'Blessed are You, Eternal our God, who fashioned humanity in His image and established an eternal edifice.',
      'May Zion rejoice and exult as her children gather within her in gladness. Blessed are You, who gladdens Zion through her children.',
      'Grant abundant joy to these beloved companions, just as You gladdened Your creation in Eden of old. Blessed are You, who gladdens groom and bride.',
      'Blessed are You, who created joy and gladness, groom and bride, mirth, song, delight, love, harmony, peace, and companionship. Soon may there be heard in the cities of Judah and streets of Jerusalem the voice of joy and the voice of groom and bride. Blessed are You, who gladdens the groom with the bride.'
    ],
    russian: [
      'Благословен Ты, Господь, Б-г наш, сотворивший всё во славу Свою · Творец человека.',
      'Благословен Ты, Господь, создавший человека по образу Своему и утвердивший вечное строение.',
      'Да возвеселится и возрадуется Цион, когда дети его соберутся в нём с радостью.',
      'Даруй великую радость этим возлюбленным друзьям, как Ты радовал Свои творения в Эдемском саду. Благословен Ты, радующий жениха и невесту.',
      'Благословен Ты, сотворивший радость и веселье, жениха и невесту, ликование, любовь, братство, мир и дружбу. Вскоре да услышится в городах Иудеи и на улицах Иерусалима голос радости, голос жениха и голос невесты!'
    ]
  },
  {
    id: 'yaaleh-veyavo',
    title: 'Ya’aleh VeYavo (Rosh Chodesh & Yom Tov)',
    russianTitle: 'Яале ве-яво (Рош Ходеш и Праздники)',
    hebrewTitle: 'יַעֲלֶה וְיָבֹא',
    mealLabel: 'Rosh Chodesh & Yom Tov',
    category: 'holiday',
    hebrew: [
      'אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, יַעֲלֶה וְיָבֹא וְיַגִּיעַ וְיֵרָאֶה וְיֵרָצֶה וְיִשָּׁמַע וְיִפָּקֵד וְיִזָּכֵר זִכְרוֹנֵנוּ וּפִקְדוֹנֵנוּ... לְפָנֶיךָ לִפְלֵיטָה לְטוֹבָה לְחֵן וּלְחֶסֶד וּלְרַחֲמִים לְחַיִּים וּלְשָׁלוֹם בְּיוֹם (רֹאשׁ הַחֹדֶשׁ / חַג הַ...) הַזֶּה.',
      'זָכְרֵנוּ יְיָ אֱלֹהֵינוּ בּוֹ לְטוֹבָה, וּפָקְדֵנוּ בוֹ לִבְרָכָה, וְהוֹשִׁיעֵנוּ בוֹ לְחַיִּים טוֹבִים.'
    ],
    transliteration: [
      'Eloheinu ve-Elohei avoteinu, ya’aleh ve-yavo ve-yagia ve-yera’eh ve-yeratzeh ve-yishama ve-yipaked ve-yizacher zichroneinu... le-fanecha li-feleitah le-tovah le-chen u-le-chesed u-le-rachamim le-chayim u-le-shalom be-yom (Rosh Ha-Chodesh / Chag ha-...) ha-zeh.',
      'Zochreinu Adonai Eloheinu bo le-tovah, u-fokdeinu vo li-verachah, ve-hoshi’einu vo le-chayim tovim.'
    ],
    translation: [
      'Our God and God of our ancestors, may our remembrance ascend, arrive, be seen, accepted, heard, and remembered before You for deliverance, goodness, grace, lovingkindness, compassion, life, and peace on this day of (Rosh Chodesh / Festival).',
      'Remember us on this day for goodness, be mindful of us for blessing, and save us for a good life.'
    ],
    russian: [
      'Б-г наш и Б-г отцов наших! Да вознесётся, прибудет и предстанет пред Тобою память о нас — ко спасению, благу, милости, милосердию, жизни и миру в этот день (Рош Ходеш / Праздника).',
      'Вспомни нас в этот день к добру, отметь нас к благословению и спаси нас для доброй жизни.'
    ]
  },
  {
    id: 'brit-simchat-bat',
    title: 'Brit Milah & Simchat Bat Blessings',
    russianTitle: 'Благословения Брит-Милы и Симхат Бат',
    hebrewTitle: 'הָרַחֲמָן לִבְרִית וְשִׂמְחַת בַּת',
    mealLabel: 'Newborn Simcha',
    category: 'simcha',
    hebrew: [
      'הָרַחֲמָן הוּא יְבָרֵךְ אֲבִי הַיֶּלֶד וְאִמּוֹ, וְיִזְכּוּ לְגַדְּלוֹ וּלְחַנְּכוֹ וּלְחַכְּמוֹ מִיּוֹם הַשְּׁמִינִי וָהָלְאָה, וִיהִי יְיָ אֱלֹהָיו עִמּוֹ.',
      'הָרַחֲמָן הוּא יְבָרֵךְ אֶת הַבַּת הַנּוֹלָדָה וְאֶת אָבִיהָ וְאִמָּהּ, וְיִזְכּוּ לְגַדְּלָהּ לְתוֹרָה לְחֻפָּה וּלְמַעֲשִׂים טוֹבִים, אָמֵן.'
    ],
    transliteration: [
      'Ha-Rachaman hu yevarech avi ha-yeled ve-imo, ve-yizku le-gadlo u-le-chancho u-le-chakmo mi-yom ha-shemini va-hal’ah, vi-yehi Adonai Elohav imo.',
      'Ha-Rachaman hu yevarech et ha-bat ha-noladah ve-et aviha ve-imah, ve-yizku le-gadlah le-Torah le-chupah u-le-ma’asim tovim, Amen.'
    ],
    translation: [
      'May the Compassionate One bless the father and mother of this newborn son; may they merit to raise him in wisdom, love, and devotion, and may the Eternal be with him always.',
      'May the Compassionate One bless this newborn daughter and her parents; may they merit to raise her to Torah, the wedding canopy, and a life of good deeds, Amen.'
    ],
    russian: [
      'Милосердный да благословит отца и мать новорождённого сына, и да удостоятся они вырастить его в мудрости и добрых делах, и да пребудет с ним Всевышний.',
      'Милосердный да благословит новорождённую дочь и её родителей, и да удостоятся они вырастить её к Торе, хупе и добрым делам, Амен.'
    ]
  },
  {
    id: 'al-hanissim',
    title: 'Al HaNissim (Chanukah & Purim Insert)',
    russianTitle: 'Аль ха-Нисим (Ханука и Пурим)',
    hebrewTitle: 'עַל הַנִּסִּים',
    mealLabel: 'Holiday Table Insert',
    category: 'holiday',
    hebrew: [
      'וְעַל הַנִּסִּים וְעַל הַפֻּרְקָן וְעַל הַגְּבוּרוֹת וְעַל הַתְּשׁוּעוֹת וְעַל הַנִּפְלָאוֹת שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה.'
    ],
    transliteration: [
      'Ve-al ha-nissim ve-al ha-purkan ve-al ha-gevurot ve-al ha-teshu’ot ve-al ha-nifla’ot she-asita la-avoteinu ba-yamim ha-hem ba-zeman ha-zeh.'
    ],
    translation: [
      'And we thank You for the miracles, the redemption, the mighty deeds, the saving acts, and the wonders which You performed for our ancestors in those days, at this season.'
    ],
    russian: [
      'И за чудеса, и за избавление, и за могучие деяния, и за спасение, которые Ты совершил для отцов наших в те дни, в это время года.'
    ]
  },
  {
    id: 'chanukah-blessings',
    title: 'Chanukah Candle-Lighting Blessings',
    russianTitle: 'Благословения на ханукальные свечи',
    hebrewTitle: 'בִּרְכוֹת הַדְלָקַת נֵר חֲנֻכָּה',
    mealLabel: 'Chanukah Evening',
    category: 'holiday',
    hebrew: [
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר קִדְּשָׁנוּ בְּמִצְו‍ֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר (שֶׁל) חֲנֻכָּה.',
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה.',
      '(בַּלַּיְלָה הָרִאשׁוֹן:) בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.'
    ],
    transliteration: [
      'Baruch atah Adonai Eloheinu Melech ha-olam asher kideshanu be-mitzvotav ve-tzivanu le-hadlik ner (shel) Chanukah.',
      'Baruch atah Adonai Eloheinu Melech ha-olam she-asah nissim la-avoteinu ba-yamim ha-hem ba-zeman ha-zeh.',
      '(First night:) Baruch atah Adonai Eloheinu Melech ha-olam she-hecheyanu ve-kiyemanu ve-higi’anu la-zeman ha-zeh.'
    ],
    translation: [
      'Blessed are You, Eternal our God, Sovereign of the universe, who sanctified us with Your mitzvot and commanded us to kindle the Chanukah light.',
      'Blessed are You, Eternal our God, who performed miracles for our ancestors in those days, at this season.',
      '(First night:) Blessed are You, Eternal our God, who has granted us life, sustained us, and enabled us to reach this season.'
    ],
    russian: [
      'Благословен Ты, Господь, Б-г наш, Царь вселенной, освятивший нас заповедями Своими и повелевший нам зажигать ханукальный светильник.',
      'Благословен Ты, Господь, Б-г наш, сотворивший чудеса для отцов наших в те дни, в это время года.',
      '(В первый вечер:) Благословен Ты, Господь, Б-г наш, давший нам дожить и достичь этого времени.'
    ]
  },
  {
    id: 'pesach-ma-nishtana',
    title: 'Ma Nishtana (The Four Questions)',
    russianTitle: 'Ма Ништана (Четыре вопроса Седера)',
    hebrewTitle: 'מַה נִּשְׁתַּנָּה',
    mealLabel: 'Pesach Seder',
    category: 'holiday',
    hebrew: [
      'מַה נִּשְׁתַּנָּה הַלַּיְלָה הַזֶּה מִכָּל הַלֵּילוֹת?',
      'שֶׁבְּכָל הַלֵּילוֹת אָנוּ אוֹכְלִין חָמֵץ וּמַצָּה — הַלַּיְלָה הַזֶּה כֻּלּוֹ מַצָּה.',
      'שֶׁבְּכָל הַלֵּילוֹת אָנוּ אוֹכְלִין שְׁאָר יְרָקוֹת — הַלַּיְלָה הַזֶּה מָרוֹר.',
      'שֶׁבְּכָל הַלֵּילוֹת אֵין אָנוּ מַטְבִּילִין אֲפִילוּ פַּעַם אֶחָת — הַלַּיְלָה הַזֶּה שְׁתֵּי פְעָמִים.',
      'שֶׁבְּכָל הַלֵּילוֹת אָנוּ אוֹכְלִין בֵּין יוֹשְׁבִין וּבֵין מְסֻבִּין — הַלַּיְלָה הַזֶּה כֻּלָּנוּ מְסֻבִּין.'
    ],
    transliteration: [
      'Ma nishtanah ha-lailah ha-zeh mi-kol ha-leilot?',
      'She-be-chol ha-leilot anu ochlin chametz u-matzah — ha-lailah ha-zeh kulo matzah.',
      'She-be-chol ha-leilot anu ochlin she’ar yerakot — ha-lailah ha-zeh maror.',
      'She-be-chol ha-leilot ein anu matbilin afilu pa’am echat — ha-lailah ha-zeh shetei fe’amim.',
      'She-be-chol ha-leilot anu ochlin bein yoshvin u-vein mesubin — ha-lailah ha-zeh kulanu mesubin.'
    ],
    translation: [
      'Why is this night different from all other nights?',
      'On all other nights we eat chametz or matzah — on this night, only matzah.',
      'On all other nights we eat all kinds of herbs — on this night, bitter herbs (maror).',
      'On all other nights we do not dip even once — on this night, we dip twice.',
      'On all other nights we eat sitting upright or reclining — on this night, we all recline.'
    ],
    russian: [
      'Чем отличается эта ночь от всех других ночей?',
      'Во все другие ночи мы едим квасное или мацу — в эту ночь только мацу.',
      'Во все другие ночи мы едим разную зелень — в эту ночь горькую зелень (марор).',
      'Во все другие ночи мы не обмакиваем пищу ни разу — в эту ночь дважды.',
      'Во все другие ночи мы едим сидя или возлежа — в эту ночь все возлежат.'
    ]
  }
];

export const SIMCHA_AND_HOLIDAY_LITURGY: LiturgyBlock[] = RAW_SIMCHA_LITURGY.map((block) => ({
  ...block,
  ashkenaziTransliteration: block.transliteration.map((line, i) =>
    toAshkenaziEnglishTranslit(line, block.hebrew[i], false)
  ),
  russianTransliteration: block.transliteration.map((line) => latinToRussianTranslit(line))
}));

/**
 * Resolves a LiturgyBlock's active text lines for the chosen Nusach.
 */
export function resolveLiturgyForNusach(
  block: LiturgyBlock,
  nusach: NusachId = 'ashkenaz'
): LiturgyBlock & { nusachNote?: string } {
  const override = block.nusachVariants?.[nusach] ?? LITURGY_NUSACH_OVERRIDES[block.id]?.[nusach];
  if (!override) return block;
  return {
    ...block,
    hebrew: override.hebrew,
    transliteration: override.transliteration,
    ashkenaziTransliteration: override.ashkenaziTransliteration,
    russianTransliteration: override.russianTransliteration,
    translation: override.translation,
    russian: override.russian ?? block.russian,
    nusachNote: override.nusachNote
  };
}
