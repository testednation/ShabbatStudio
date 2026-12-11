import { DisplayLanguage, ZemiraSong } from '../types/zemirot';

export interface KidsTablePrompt {
  story: string;
  question: string;
  singPrompt: string;
  ruStory?: string;
  ruQuestion?: string;
  ruSingPrompt?: string;
  heStory?: string;
  heQuestion?: string;
  heSingPrompt?: string;
}

const KIDS_PROMPTS_BY_SONG: Record<string, KidsTablePrompt> = {
  'shalom-aleichem': {
    story:
      'The Talmud tells us that two angels walk home with us on Friday night! When they see a glowing table, sweet challah, and smiling faces, the good angel blesses the home: “May next Shabbat be just like this!”',
    question: 'If you could invite one extra special guest or angel to our table tonight, who would it be and what would you serve them?',
    singPrompt: 'Try singing stanza 1 softly to welcome the angels, and stanza 3 (“Barchuni”) loud and joyful!',
    ruStory:
      'Талмуд рассказывает, что в пятницу вечером два ангела сопровождают нас домой и благословляют дом, где горят свечи и царит мир.',
    ruQuestion: 'Какое доброе пожелание ты бы загадал для нашей семьи на всю следующую неделю?',
    ruSingPrompt: 'Попробуйте спеть первый куплет тихо, а «Бархуни лешалом» — громко и дружно!',
    heStory:
      'התלמוד מספר ששני מלאכים מלווים אותנו בערב שבת ומברכים את הבית המואר והשמח.',
    heQuestion: 'איזו ברכה הכי הייתם רוצים שהמלאכים ישאירו השבוע בבית שלנו?',
    heSingPrompt: 'שירו את הבית הראשון בלחש ואת "ברכוני לשלום" בקול שמח!'
  },
  'lecha-dodi': {
    story:
      'Four hundred years ago in the hilltop city of Safed, Rabbi Shlomo Alkabetz and his friends dressed in white and walked into the fields at sunset to greet Queen Shabbat like a royal bride!',
    question: 'Look at the first letters of each stanza—can you spot the secret name hidden by the poet (ש־ל־מ־ה ה־ל־ו־י)?',
    singPrompt: 'Stand up and bow slightly toward the door on the last verse, “Bo’i beshalom!”',
    ruStory:
      'Четыреста лет назад в горном Цфате рабби Шломо Алькабец выходил с друзьями в белых одеждах в поле встречать Царицу Субботу.',
    ruQuestion: 'Найди спрятанное имя автора по первым буквам куплетов!',
    ruSingPrompt: 'На последнем куплете «Бои вешалом» повернитесь к двери, приветствуя Шаббат.'
  },
  'eishet-chayil': {
    story:
      'King Solomon wrote this poem using all 22 letters of the Hebrew Alef-Bet in order—from Alef to Tav—to celebrate kindness, strength, and the people who make a house feel like a warm home.',
    question: 'What is one kind thing someone at our table did for you this week that deserves a thank-you?',
    singPrompt: 'See who at the table can spot the next letter of the Alef-Bet before each new line!'
  },
  'yah-ribbon': {
    story:
      'Rabbi Israel Najara wrote this song in Aramaic—the ancient cousin of Hebrew—and loved matching his poems to catchy melodies people sang in the marketplace.',
    question: 'What is your favorite animal or wonder in nature that the song praises God for creating?',
    singPrompt: 'Clap a steady beat on “Yah Ribbon Olam ve’Almaya!”'
  },
  'dror-yikra': {
    story:
      'Over a thousand years ago in Spain, the poet Dunash ben Labrat wanted Shabbat to feel like complete freedom—so he opened with the word “Dror,” which means both freedom and a soaring swallow!',
    question: 'What makes Shabbat feel different and freer than a regular school or work day?',
    singPrompt: 'Try the Yemenite or Ashkenazi tune and trade lines back and forth across the table!'
  },
  'tzur-mishelo': {
    story:
      'Before we say Birkat HaMazon (Grace After Meals), this song turns the four blessings of thanking God for food into a catchy sing-along.',
    question: 'What was your favorite dish on the Shabbat table today?',
    singPrompt: 'Everyone shouts the refrain “Tzur mishelo achalnu!” together between verses.'
  },
  'yedid-nefesh': {
    story:
      'As the afternoon sun turns golden during Seudah Shlishit, this poem calls God “Beloved Friend of the Soul.” Its four stanzas spell out God’s four-letter name.',
    question: 'What is one peaceful moment from today that you want to carry into the new week?',
    singPrompt: 'Sing the first verse slowly like a twilight lullaby, then lift the volume on “Higaleh na.”'
  },
  'eliyahu-hanavi': {
    story:
      'Right after Havdalah, we sing about Eliyahu HaNavi (Elijah the Prophet) who brings good news and peace—reminding us to start the new week with hope.',
    question: 'What is one good thing you are looking forward to doing this coming week?',
    singPrompt: 'Tap the rhythm on the table and wish everyone “Shavua Tov!” at the end!'
  },
  'nyet-nyet-nikavo': {
    story:
      'Chassidim sang this bilingual Russian-and-Hebrew niggun to remind themselves that no matter how big a challenge looks, there is truly no one besides God watching over us.',
    question: 'Can you spot both the Russian words (“Nyet, nyet nikavo”) and the Hebrew words (“Ein od milvado”) in the song?',
    singPrompt: 'Start slow and clap faster on every repeat—just like a real farbrengen!',
    ruStory:
      'Хасиды пели этот нигун сразу на русском и на иврите, чтобы с улыбкой помнить: во всём мире нет никого, кроме Всевышнего.',
    ruQuestion: 'Как переводится ивритская фраза «Эйн од мильвадо» на русский?',
    ruSingPrompt: 'Начните медленно, а с каждым повтором ускоряйтесь и хлопайте в ладоши!'
  },
  'maoz-tzur': {
    story:
      'Every stanza of Ma’oz Tzur tells the story of a different rescue in Jewish history—Egypt, Babylon, Purim, and finally the one tiny jug of pure olive oil that burned for eight nights!',
    question: 'If you could have one small everyday miracle happen this winter, what would it be?',
    singPrompt: 'Watch the menorah flames flicker while everyone sings the first and fifth verses!'
  },
  'dayenu': {
    story:
      'Dayenu means “It would have been enough!” In many families, everyone waves a scallion or taps the table as we count 15 gifts from leaving Egypt all the way to Shabbat and Jerusalem.',
    question: 'Name three things from today that make you say “Dayenu — I’m so grateful!”',
    singPrompt: 'Let the youngest person at the table lead the big “Dai-dayenu!” chorus!'
  },
  'chad-gadya': {
    story:
      'One little goat starts a silly chain of ten characters—cat, dog, stick, fire, water, and ox—until finally kindness and justice win the night!',
    question: 'Can anyone at the table remember all the characters in order from the goat to the end?',
    singPrompt: 'Give each person at the table a different animal or sound effect for their verse!'
  },
  'echad-mi-yodea': {
    story:
      'This counting song was invented to keep kids awake and laughing until the very end of the Passover Seder, packing Jewish wisdom into numbers 1 through 13.',
    question: 'Without peeking, what does the number 7 stand for? What about 4 and 3?',
    singPrompt: 'Try singing the countdown from 7 back to 1 in a single breath!'
  },
  'siman-tov-od-yishama': {
    story:
      'Whenever Jewish families celebrate a wedding, Bar or Bat Mitzvah, or new baby, they burst into “Siman Tov u’Mazal Tov” to fill the room with blessing.',
    question: 'Who is someone you want to send a big “Mazal Tov” or blessing to today?',
    singPrompt: 'Clap in a circle rhythm and cheer loud on “Yehei lanu ulechol Yisrael!”'
  }
};

export function getKidsPromptForSong(
  song: ZemiraSong,
  lang: DisplayLanguage = 'en'
): { story: string; question: string; singPrompt: string } {
  const entry = KIDS_PROMPTS_BY_SONG[song.id];
  if (entry) {
    if (lang === 'ru') {
      return {
        story: entry.ruStory ?? entry.story,
        question: entry.ruQuestion ?? entry.question,
        singPrompt: entry.ruSingPrompt ?? entry.singPrompt
      };
    }
    if (lang === 'he') {
      return {
        story: entry.heStory ?? entry.story,
        question: entry.heQuestion ?? entry.question,
        singPrompt: entry.heSingPrompt ?? entry.singPrompt
      };
    }
    return {
      story: entry.story,
      question: entry.question,
      singPrompt: entry.singPrompt
    };
  }

  // Thoughtful song-specific fallback for any catalog item
  if (lang === 'ru') {
    return {
      story: `Эта песня из традиции «${song.traditionLabel}» передавалась из поколения в поколение (${song.origin}, ${song.era}).`,
      question: 'Какая строчка или мелодия из этой песни запомнилась тебе больше всего сегодня?',
      singPrompt: 'Попробуйте спеть первый куплет хором, а припев — с хлопками в такт!'
    };
  }
  if (lang === 'he') {
    return {
      story: `זמר זה ממסורת ${song.traditionLabel} נכתב על ידי ${song.author} (${song.origin}) ומושר סביב שולחנות השבת.`,
      question: 'איזו שורה או מילה בזמר הכי מדברת אליכם השבוע?',
      singPrompt: 'נסו לשיר בית אחד בשירה משותפת ואת הפזמון במחיאות כפיים!'
    };
  }
  return {
    story: `Passed down in the ${song.traditionLabel} tradition (${song.origin}, ${song.era}), “${song.title}” turns the table into a choir of memory and joy.`,
    question: 'Which line or image in this song stands out most to you at our table today?',
    singPrompt: 'Try trading verses around the table—or humming the melody once together before singing the words!'
  };
}
