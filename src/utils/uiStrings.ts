import { DisplayLanguage } from '../types/zemirot';

export interface UiStrings {
  brand: string;
  navAnthology: string;
  navMeals: string;
  navAudio: string;
  navStudio: string;
  ctaCreateBentcher: string;
  ctaPrintBentcher: string;
  heroKicker: string;
  heroTitle: string;
  heroTagline: string;
  heroBody: string;
  heroExplore: string;
  heroBuild: string;
  catalogIndex: string;
  catalogHeading: string;
  searchPlaceholder: string;
  allMeals: string;
  fridayNight: string;
  shabbatDay: string;
  seudahShlishit: string;
  motzaeiShabbat: string;
  chagimSimcha: string;
  allTraditions: string;
  ashkenazi: string;
  sephardic: string;
  yemenite: string;
  chabad: string;
  returnToAnthology: string;
  includedInBentcher: string;
  addToBentcher: string;
  openBentcher: string;
  transliterationScript: string;
  acrosticHighlight: string;
  wordExplorer: string;
  tableMode: string;
  exitTableMode: string;
  largePrint: string;
  standardPrint: string;
  historyHeading: string;
  tableCustomLabel: string;
  studioKicker: string;
  studioHeading: string;
  studioSubtitle: string;
  tabCover: string;
  tabContents: string;
  tabCustomSongs: string;
  tabLayoutPrint: string;
  tabCloudShare: string;
  copyList: string;
  copiedList: string;
  saveBackup: string;
  printSavePdf: string;
  yourEditions: string;
  newEdition: string;
  duplicate: string;
  deleteLabel: string;
  audioArchiveKicker: string;
  audioArchiveTitle: string;
  audioArchiveDesc: string;
  readFullSong: string;
  previewPlay: string;
  previewStop: string;
  autosaveLocal: string;
  autosaveCloud: string;
  autosaveSaving: string;
  autosavePending: string;
  mobileEditTab: string;
  mobilePreviewTab: string;
  tabStationery: string;
  kidsPackToggle: string;
}

export const UI_STRINGS: Record<DisplayLanguage, UiStrings> = {
  en: {
    brand: 'Zemiros Press',
    navAnthology: 'Anthology',
    navMeals: 'Shabbat Meals',
    navAudio: 'Audio Archive',
    navStudio: 'Bentcher Studio',
    ctaCreateBentcher: 'Create Bentcher',
    ctaPrintBentcher: 'Print Bentcher',
    heroKicker: 'Shabbat Table Anthology · Ashkenazi · Sephardic · Yemenite · Chabad',
    heroTitle: 'Songs of the Seventh Day',
    heroTagline: 'From Safed, Sana’a, and Lubavitch to Friday night at home.',
    heroBody:
      'Read vowelized Hebrew, Aramaic, and Chabad zemirot with English, Ashkenazi, Hebrew, and Russian transliterations, literary translations, word-by-word roots, playable melodies, and print-ready custom bentchers.',
    heroExplore: 'Explore the Zemirot',
    heroBuild: 'Build a Custom Bentcher',
    catalogIndex: 'Complete Liturgical Index',
    catalogHeading: 'Shabbat Zemirot & Chabad Niggunim',
    searchPlaceholder: 'Filter by song, niggun, poet...',
    allMeals: 'All Meals',
    fridayNight: 'Friday Night',
    shabbatDay: 'Shabbat Day',
    seudahShlishit: 'Seudah Shlishit',
    motzaeiShabbat: 'Motza’ei Shabbat',
    chagimSimcha: 'Chagim & Simcha',
    allTraditions: 'All Traditions',
    ashkenazi: 'Ashkenazi',
    sephardic: 'Sephardic & Mizrahi',
    yemenite: 'Yemenite',
    chabad: 'Chabad',
    returnToAnthology: 'Return to Anthology',
    includedInBentcher: 'Included in Bentcher',
    addToBentcher: 'Add to Custom Bentcher',
    openBentcher: 'Open Bentcher',
    transliterationScript: 'Transliteration Script',
    acrosticHighlight: 'Acrostic Explorer',
    wordExplorer: 'Word Study',
    tableMode: 'Table Mode',
    exitTableMode: 'Exit Table Mode',
    largePrint: 'Large Print',
    standardPrint: 'Standard Print',
    historyHeading: 'Historical Note & Provenance',
    tableCustomLabel: 'Table Custom',
    studioKicker: 'Custom Bentcher Press · A5 & Folded Booklet Studio',
    studioHeading: 'Craft Your Custom Bentcher',
    studioSubtitle:
      'Choose your Nusach, occasion kit, cover typography, transliteration scripts, and folded booklet layout with a back-cover audio QR code—then sync or share with family.',
    tabCover: 'Cover & Theme',
    tabContents: 'Songs & Nusach',
    tabCustomSongs: 'Family Songs',
    tabLayoutPrint: 'Layout & Booklet',
    tabCloudShare: 'Cloud & Share',
    copyList: 'Copy List',
    copiedList: 'Copied Song List',
    saveBackup: 'Save Backup',
    printSavePdf: 'Print / Save PDF',
    yourEditions: 'Your Editions:',
    newEdition: 'New Edition',
    duplicate: 'Duplicate',
    deleteLabel: 'Delete',
    audioArchiveKicker: 'Listening Room & Family Recordings',
    audioArchiveTitle: 'Melodies of the Shabbat Table',
    audioArchiveDesc:
      'Listen to arranged melodies across Ashkenazi, Sephardic, Yemenite, and Chabad traditions, transpose keys, or record your own family tunes.',
    readFullSong: 'Open Song',
    previewPlay: 'Listen',
    previewStop: 'Stop',
    autosaveLocal: 'Autosaved on device',
    autosaveCloud: 'Autosaved to cloud',
    autosaveSaving: 'Saving changes…',
    autosavePending: 'Unsaved edits…',
    mobileEditTab: 'Edit Bentcher',
    mobilePreviewTab: 'Live Preview',
    tabStationery: 'Place Cards & Labels',
    kidsPackToggle: 'Kids’ Table Pack'
  },
  ru: {
    brand: 'Zemiros Press',
    navAnthology: 'Антология',
    navMeals: 'Трапезы Шаббата',
    navAudio: 'Аудиоархив',
    navStudio: 'Конструктор бенчера',
    ctaCreateBentcher: 'Создать бенчер',
    ctaPrintBentcher: 'Печать бенчера',
    heroKicker: 'Антология субботних песен · Ашкеназ · Сефард · Йемен · Хабад',
    heroTitle: 'Песни Седьмого дня',
    heroTagline: 'Из Цфата, Саны и Любавичей — к вашему пятничному столу.',
    heroBody:
      'Читайте субботние змирот и хабадские нигуним с огласованным ивритом, русской и английской транслитерацией, разбором слов, мелодиями и создавайте печатный семейный бенчер.',
    heroExplore: 'Открыть каталог',
    heroBuild: 'Собрать свой бенчер',
    catalogIndex: 'Полный литургический каталог',
    catalogHeading: 'Субботние змирот и хабадские нигуним',
    searchPlaceholder: 'Поиск песни, нигуна, автора...',
    allMeals: 'Все трапезы',
    fridayNight: 'Вечер Шаббата',
    shabbatDay: 'День Шаббата',
    seudahShlishit: 'Сеуда Шлишит',
    motzaeiShabbat: 'Моцаэй Шаббат',
    chagimSimcha: 'Праздники и Симха',
    allTraditions: 'Все традиции',
    ashkenazi: 'Ашкеназ',
    sephardic: 'Сефардские',
    yemenite: 'Йеменские',
    chabad: 'Хабад (Нигуним)',
    returnToAnthology: 'Назад к антологии',
    includedInBentcher: 'В бенчере',
    addToBentcher: 'Добавить в бенчер',
    openBentcher: 'Открыть бенчер',
    transliterationScript: 'Транслитерация',
    acrosticHighlight: 'Акростих',
    wordExplorer: 'Разбор слов',
    tableMode: 'Режим стола',
    exitTableMode: 'Выйти из режима стола',
    largePrint: 'Крупный шрифт',
    standardPrint: 'Обычный шрифт',
    historyHeading: 'История и происхождение',
    tableCustomLabel: 'Обычай за столом',
    studioKicker: 'Мастерская бенчера · A5 и сдвоенный буклет',
    studioHeading: 'Создайте свой бенчер',
    studioSubtitle:
      'Выберите нусах, праздничный набор, оформление обложки, транслитерацию, буклетную вёрстку и QR-код на мелодии — и делитесь изданием с семьёй.',
    tabCover: 'Обложка и тема',
    tabContents: 'Песни и Нусах',
    tabCustomSongs: 'Свои песни',
    tabLayoutPrint: 'Вёрстка и буклет',
    tabCloudShare: 'Облако и ссылка',
    copyList: 'Копировать список',
    copiedList: 'Скопировано',
    saveBackup: 'Скачать JSON',
    printSavePdf: 'Печать / PDF',
    yourEditions: 'Ваши издания:',
    newEdition: 'Новое издание',
    duplicate: 'Дублировать',
    deleteLabel: 'Удалить',
    audioArchiveKicker: 'Фонотека и семейные записи',
    audioArchiveTitle: 'Мелодии субботнего стола',
    audioArchiveDesc:
      'Слушайте традиционные ашкеназские, сефардские, йеменские и хабадские мелодии, меняйте тональность и сохраняйте собственные записи.',
    readFullSong: 'Открыть текст',
    previewPlay: 'Слушать',
    previewStop: 'Стоп',
    autosaveLocal: 'Автосохранено локально',
    autosaveCloud: 'Автосохранено в облаке',
    autosaveSaving: 'Сохранение…',
    autosavePending: 'Изменения…',
    mobileEditTab: 'Редактор',
    mobilePreviewTab: 'Предпросмотр',
    tabStationery: 'Карточки и наклейки',
    kidsPackToggle: 'Детская история'
  },
  he: {
    brand: 'דפוס זמירות',
    navAnthology: 'אנתולוגיה',
    navMeals: 'סעודות שבת',
    navAudio: 'ארכיון ניגונים',
    navStudio: 'סטודיו לברכון',
    ctaCreateBentcher: 'עיצוב ברכון',
    ctaPrintBentcher: 'הדפסת ברכון',
    heroKicker: 'אנתולוגיית שולחן השבת · אשכנז · ספרד · תימן · חב״ד',
    heroTitle: 'זמירות ליום השביעי',
    heroTagline: 'מצפת, צנעא וליובאוויטש — אל שולחן ליל השבת בביתכם.',
    heroBody:
      'זמירות שבת וניגוני חב״ד מנוקדים עם תעתיק בעברית, באנגלית וברוסית, תרגומים, ביאור מילים, נגן מנגינות והכנת ברכון אישי להדפסה ולשיתוף.',
    heroExplore: 'לעיון בזמירות',
    heroBuild: 'עיצוב ברכון אישי',
    catalogIndex: 'מפתח זמירות מלא',
    catalogHeading: 'זמירות שבת וניגוני חב״ד',
    searchPlaceholder: 'חיפוש זמר, ניגון או פייטן...',
    allMeals: 'כל הסעודות',
    fridayNight: 'ליל שבת',
    shabbatDay: 'יום שבת',
    seudahShlishit: 'סעודה שלישית',
    motzaeiShabbat: 'מוצאי שבת',
    chagimSimcha: 'חגים ושמחות',
    allTraditions: 'כל העדות',
    ashkenazi: 'אשכנז',
    sephardic: 'ספרד ועדות המזרח',
    yemenite: 'תימן',
    chabad: 'חב״ד',
    returnToAnthology: 'חזרה לאנתולוגיה',
    includedInBentcher: 'נכלל בברכון',
    addToBentcher: 'הוספה לברכון',
    openBentcher: 'פתיחת הברכון',
    transliterationScript: 'תעתיק פונטי',
    acrosticHighlight: 'חקר אקרוסטיכון',
    wordExplorer: 'ביאור מילים',
    tableMode: 'מצב שולחן שבת',
    exitTableMode: 'יציאה ממצב שולחן',
    largePrint: 'כתב מוגדל',
    standardPrint: 'כתב רגיל',
    historyHeading: 'רקע היסטורי ומקורות',
    tableCustomLabel: 'מנהג השולחן',
    studioKicker: 'בית דפוס לברכונים · A5 וחוברת מקופלת',
    studioHeading: 'עצבו את הברכון האישי שלכם',
    studioSubtitle:
      'בחרו נוסח תפילה, ערכת שמחה, עיצוב כריכה, תעתיקים, עימוד חוברת לקיפול וקוד QR לניגונים — ושמרו בענן לשיתוף עם המשפחה.',
    tabCover: 'כריכה ועיצוב',
    tabContents: 'זמירות ונוסח',
    tabCustomSongs: 'שירי משפחה',
    tabLayoutPrint: 'עימוד וחוברת',
    tabCloudShare: 'ענן ושיתוף',
    copyList: 'העתקת רשימה',
    copiedList: 'הרשימה הועתקה',
    saveBackup: 'שמירת גיבוי',
    printSavePdf: 'הדפסה / PDF',
    yourEditions: 'המהדורות שלך:',
    newEdition: 'מהדורה חדשה',
    duplicate: 'שכפול',
    deleteLabel: 'מחיקה',
    audioArchiveKicker: 'חדר האזנה והקלטות משפחתיות',
    audioArchiveTitle: 'מנגינות שולחן השבת',
    audioArchiveDesc:
      'האזינו למנגינות אשכנזיות, ספרדיות, תימניות וחב״דיות, שנו סולם והקליטו את ניגוני הבית שלכם.',
    readFullSong: 'לזמר המלא',
    previewPlay: 'האזנה',
    previewStop: 'עצירה',
    autosaveLocal: 'נשמר אוטומטית במכשיר',
    autosaveCloud: 'נשמר אוטומטית בענן',
    autosaveSaving: 'שומר שינויים…',
    autosavePending: 'שינויים בהמתנה…',
    mobileEditTab: 'עריכת ברכון',
    mobilePreviewTab: 'תצוגה מקדימה',
    tabStationery: 'כרטיסי הושבה ומדבקות',
    kidsPackToggle: 'סיפור ושולחן לילדים'
  }
};
