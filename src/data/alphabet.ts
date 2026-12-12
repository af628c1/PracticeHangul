import { letters } from './letters'

export interface ExampleWord {
  hangul: string
  romanization: string
  english: string
}

const word = (hangul: string, romanization: string, english: string): ExampleWord => ({
  hangul,
  romanization,
  english,
})

/** Each letter's page lives at /alphabet/<its name>, e.g. /alphabet/giyeok or /alphabet/eo */
export const letterSlug = (hangul: string) => letters.find((l) => l.hangul === hangul)!.name

export const letterBySlug = (slug: string) => letters.find((l) => l.name === slug)

/** Consonant names as Koreans write them (vowels are simply named by their sound) */
export const koreanNames: Record<string, string> = {
  ㄱ: '기역', ㄴ: '니은', ㄷ: '디귿', ㄹ: '리을', ㅁ: '미음', ㅂ: '비읍', ㅅ: '시옷',
  ㅇ: '이응', ㅈ: '지읒', ㅊ: '치읓', ㅋ: '키읔', ㅌ: '티읕', ㅍ: '피읖', ㅎ: '히읗',
  ㄲ: '쌍기역', ㄸ: '쌍디귿', ㅃ: '쌍비읍', ㅆ: '쌍시옷', ㅉ: '쌍지읒',
}

/** Everyday words that use each letter */
export const exampleWords: Record<string, ExampleWord[]> = {
  // Basic consonants
  ㄱ: [word('가방', 'gabang', 'bag'), word('고기', 'gogi', 'meat'), word('감', 'gam', 'persimmon')],
  ㄴ: [word('나무', 'namu', 'tree'), word('눈', 'nun', 'eye / snow'), word('누나', 'nuna', 'older sister (said by a boy)')],
  ㄷ: [word('다리', 'dari', 'leg / bridge'), word('도시', 'dosi', 'city'), word('두부', 'dubu', 'tofu')],
  ㄹ: [word('라면', 'ramyeon', 'ramen'), word('사랑', 'sarang', 'love'), word('물', 'mul', 'water')],
  ㅁ: [word('모자', 'moja', 'hat'), word('마음', 'maeum', 'heart / mind'), word('엄마', 'eomma', 'mom')],
  ㅂ: [word('바다', 'bada', 'sea'), word('비', 'bi', 'rain'), word('밥', 'bap', 'rice / a meal')],
  ㅅ: [word('사람', 'saram', 'person'), word('소', 'so', 'cow'), word('시간', 'sigan', 'time')],
  ㅇ: [word('아이', 'ai', 'child'), word('강', 'gang', 'river'), word('사랑', 'sarang', 'love')],
  ㅈ: [word('집', 'jip', 'house'), word('자동차', 'jadongcha', 'car'), word('주스', 'juseu', 'juice')],
  ㅊ: [word('차', 'cha', 'tea / car'), word('친구', 'chingu', 'friend'), word('책', 'chaek', 'book')],
  ㅋ: [word('코', 'ko', 'nose'), word('커피', 'keopi', 'coffee'), word('키', 'ki', 'height / key')],
  ㅌ: [word('토끼', 'tokki', 'rabbit'), word('기타', 'gita', 'guitar'), word('타다', 'tada', 'to ride')],
  ㅍ: [word('포도', 'podo', 'grapes'), word('피자', 'pija', 'pizza'), word('파', 'pa', 'green onion')],
  ㅎ: [word('하나', 'hana', 'one'), word('한국', 'hanguk', 'Korea'), word('하늘', 'haneul', 'sky')],

  // Double consonants
  ㄲ: [word('꽃', 'kkot', 'flower'), word('토끼', 'tokki', 'rabbit'), word('까치', 'kkachi', 'magpie')],
  ㄸ: [word('딸', 'ttal', 'daughter'), word('땅', 'ttang', 'ground'), word('또', 'tto', 'again')],
  ㅃ: [word('빵', 'ppang', 'bread'), word('아빠', 'appa', 'dad'), word('오빠', 'oppa', 'older brother (said by a girl)')],
  ㅆ: [word('쌀', 'ssal', 'rice (uncooked)'), word('씨', 'ssi', 'seed / Mr. or Ms.'), word('비싸다', 'bissada', 'to be expensive')],
  ㅉ: [word('짜다', 'jjada', 'to be salty'), word('찌개', 'jjigae', 'stew'), word('가짜', 'gajja', 'fake')],

  // Basic vowels
  ㅏ: [word('아기', 'agi', 'baby'), word('나라', 'nara', 'country'), word('바다', 'bada', 'sea')],
  ㅑ: [word('야구', 'yagu', 'baseball'), word('약', 'yak', 'medicine'), word('고양이', 'goyangi', 'cat')],
  ㅓ: [word('어머니', 'eomeoni', 'mother'), word('거기', 'geogi', 'there'), word('버스', 'beoseu', 'bus')],
  ㅕ: [word('여자', 'yeoja', 'woman'), word('여름', 'yeoreum', 'summer'), word('겨울', 'gyeoul', 'winter')],
  ㅗ: [word('오이', 'oi', 'cucumber'), word('고기', 'gogi', 'meat'), word('도로', 'doro', 'road')],
  ㅛ: [word('요리', 'yori', 'cooking'), word('우표', 'upyo', 'stamp'), word('교사', 'gyosa', 'teacher')],
  ㅜ: [word('우유', 'uyu', 'milk'), word('구두', 'gudu', 'dress shoes'), word('누구', 'nugu', 'who')],
  ㅠ: [word('우유', 'uyu', 'milk'), word('유리', 'yuri', 'glass'), word('휴지', 'hyuji', 'tissue')],
  ㅡ: [word('그', 'geu', 'that'), word('크다', 'keuda', 'to be big'), word('쓰다', 'sseuda', 'to write')],
  ㅣ: [word('이', 'i', 'tooth / this'), word('기차', 'gicha', 'train'), word('시', 'si', 'poem / o’clock')],

  // Compound vowels
  ㅐ: [word('개', 'gae', 'dog'), word('노래', 'norae', 'song'), word('배', 'bae', 'pear / boat')],
  ㅒ: [word('얘기', 'yaegi', 'talk, a story'), word('얘', 'yae', 'this kid (casual)')],
  ㅔ: [word('게', 'ge', 'crab'), word('네', 'ne', 'yes'), word('세계', 'segye', 'world')],
  ㅖ: [word('예', 'ye', 'yes (polite)'), word('시계', 'sigye', 'clock / watch'), word('예쁘다', 'yeppeuda', 'to be pretty')],
  ㅘ: [word('과자', 'gwaja', 'snack'), word('사과', 'sagwa', 'apple'), word('화가', 'hwaga', 'painter')],
  ㅙ: [word('왜', 'wae', 'why'), word('돼지', 'dwaeji', 'pig'), word('괜찮아', 'gwaenchana', 'it’s okay')],
  ㅚ: [word('회사', 'hoesa', 'company'), word('외국', 'oeguk', 'foreign country'), word('괴물', 'goemul', 'monster')],
  ㅝ: [word('뭐', 'mwo', 'what'), word('원', 'won', 'won (money) / circle'), word('고마워', 'gomawo', 'thanks (casual)')],
  ㅞ: [word('웨이터', 'weiteo', 'waiter'), word('스웨터', 'seuweteo', 'sweater'), word('궤도', 'gwedo', 'orbit')],
  ㅟ: [word('귀', 'gwi', 'ear'), word('쥐', 'jwi', 'mouse'), word('위', 'wi', 'top, above')],
  ㅢ: [word('의사', 'uisa', 'doctor'), word('의자', 'uija', 'chair'), word('희망', 'huimang', 'hope')],
}

export interface FinalSound {
  /** How it sounds at the bottom of a block: k, t, p, n, m, ng, l, silent or none */
  sound: string
  example?: ExampleWord
}

/**
 * At the bottom of a block (batchim) consonants collapse to seven sounds,
 * ㅎ goes quiet, and ㄸ ㅃ ㅉ never appear there.
 */
export const finalSounds: Record<string, FinalSound> = {
  ㄱ: { sound: 'k', example: word('약', 'yak', 'medicine') },
  ㄲ: { sound: 'k', example: word('밖', 'bak', 'outside') },
  ㅋ: { sound: 'k', example: word('부엌', 'bueok', 'kitchen') },
  ㄴ: { sound: 'n', example: word('산', 'san', 'mountain') },
  ㄷ: { sound: 't', example: word('곧', 'got', 'soon') },
  ㅅ: { sound: 't', example: word('옷', 'ot', 'clothes') },
  ㅆ: { sound: 't', example: word('있다', 'itda', 'to be, to have') },
  ㅈ: { sound: 't', example: word('낮', 'nat', 'daytime') },
  ㅊ: { sound: 't', example: word('꽃', 'kkot', 'flower') },
  ㅌ: { sound: 't', example: word('밭', 'bat', 'field') },
  ㅎ: { sound: 'silent', example: word('좋다', 'jota', 'to be good') },
  ㄹ: { sound: 'l', example: word('물', 'mul', 'water') },
  ㅁ: { sound: 'm', example: word('밤', 'bam', 'night') },
  ㅂ: { sound: 'p', example: word('밥', 'bap', 'rice / a meal') },
  ㅍ: { sound: 'p', example: word('앞', 'ap', 'front') },
  ㅇ: { sound: 'ng', example: word('강', 'gang', 'river') },
  ㄸ: { sound: 'none' },
  ㅃ: { sound: 'none' },
  ㅉ: { sound: 'none' },
}

const TALL_VOWELS = 'ㅏㅑㅓㅕㅣㅐㅒㅔㅖ'
const FLAT_VOWELS = 'ㅗㅛㅜㅠㅡ'

/** Where a vowel sits next to the consonant in a syllable block */
export function vowelPlacement(vowel: string): string {
  if (TALL_VOWELS.includes(vowel)) return 'It is a tall vowel, so it sits to the right of the consonant'
  if (FLAT_VOWELS.includes(vowel)) return 'It is a flat vowel, so it sits under the consonant'
  return 'It wraps around the consonant: the flat part goes under it and the tall part to the right'
}

export interface Comparison {
  slug: string
  letters: string[]
  /** One line for search results and the top of the page */
  summary: string
  /** How to tell them apart by sight */
  look: string
  /** How to tell them apart by ear and mouth */
  sound: string
  /** Words that differ only in these letters, one column per letter */
  pairs: ExampleWord[][]
  /** Introduces the words when they aren't such pairs */
  pairsNote?: string
}

/** Letters learners often mix up, each with its own page at /alphabet/<slug> */
export const comparisons: Comparison[] = [
  {
    slug: 'a-vs-eo',
    letters: ['ㅏ', 'ㅓ'],
    summary: 'ㅏ is “a” (ah) and ㅓ is “eo” (uh). They are mirror images: watch which way the short stroke points.',
    look: 'Both are a tall line with one short stroke. On ㅏ the stroke points *right*, away from the consonant. On ㅓ it points *left*, back toward the consonant: 가 vs 거.',
    sound: 'ㅏ is an open “ah”, as in father. ㅓ is a relaxed “uh”, as in up, with the jaw a little lower than for “oh” and the lips not rounded.',
    pairs: [
      [word('나', 'na', 'I, me'), word('너', 'neo', 'you')],
      [word('사다', 'sada', 'to buy'), word('서다', 'seoda', 'to stand')],
    ],
  },
  {
    slug: 'eo-vs-o',
    letters: ['ㅓ', 'ㅗ'],
    summary: 'ㅓ is “eo” (uh) and ㅗ is “o” (oh). Round your lips for ㅗ; keep them relaxed for ㅓ.',
    look: 'ㅓ is tall, with its short stroke pointing *left*, and sits to the right of the consonant (거). ㅗ is flat, with its stroke pointing *up*, and sits under the consonant (고).',
    sound: 'ㅗ is a clear “oh” with the lips pushed into a small circle. ㅓ is an open “uh” with the lips relaxed and the jaw lower. Say them in a mirror: if your lips round, it’s ㅗ.',
    pairs: [
      [word('거기', 'geogi', 'there'), word('고기', 'gogi', 'meat')],
      [word('섬', 'seom', 'island'), word('솜', 'som', 'cotton')],
    ],
  },
  {
    slug: 'o-vs-u',
    letters: ['ㅗ', 'ㅜ'],
    summary: 'ㅗ is “o” (oh) and ㅜ is “u” (oo). The short stroke points up for ㅗ and down for ㅜ.',
    look: 'Both are a flat line with one short stroke. On ㅗ the stroke sits *over* the line (o for over); on ㅜ it hangs *under* it (u for under): 소 vs 수.',
    sound: 'ㅗ is “oh”, as in go. ㅜ is “oo”, as in moon, with the lips rounder and pushed further forward.',
    pairs: [
      [word('소', 'so', 'cow'), word('수', 'su', 'number')],
      [word('고리', 'gori', 'ring, loop'), word('구리', 'guri', 'copper')],
    ],
  },
  {
    slug: 'eu-vs-u',
    letters: ['ㅡ', 'ㅜ'],
    summary: 'ㅡ is “eu” and ㅜ is “u” (oo). Same tongue, different lips: flat for ㅡ, rounded for ㅜ.',
    look: 'ㅡ is a plain flat line. ㅜ is the same line with a short stroke hanging *under* it: 그 vs 구.',
    sound: 'Say “oo”, then spread your lips into a tight smile without moving your tongue: that’s ㅡ. ㅜ keeps the lips rounded and pushed forward.',
    pairs: [
      [word('그', 'geu', 'that'), word('구', 'gu', 'nine')],
      [word('들', 'deul', 'field'), word('둘', 'dul', 'two')],
    ],
  },
  {
    slug: 'ae-vs-e',
    letters: ['ㅐ', 'ㅔ'],
    summary: 'ㅐ (ae) and ㅔ (e) sound the same to most Koreans today. Tell them apart by spelling and context.',
    look: 'ㅐ is ㅏ + ㅣ: the short stroke points *right*, between the two lines. ㅔ is ㅓ + ㅣ: the stroke points *left*, off the first line.',
    sound: 'Both are “e”, as in bed. Older speakers make ㅐ a little more open, but most people say them the same way, so don’t worry about hearing a difference. Learn which one a word uses.',
    pairs: [
      [word('개', 'gae', 'dog'), word('게', 'ge', 'crab')],
      [word('내', 'nae', 'my'), word('네', 'ne', 'your / yes')],
    ],
  },
  {
    slug: 'wae-vs-oe-vs-we',
    letters: ['ㅙ', 'ㅚ', 'ㅞ'],
    summary: 'ㅙ (wae), ㅚ (oe) and ㅞ (we) are all said “we” today. Only the spelling differs.',
    look: 'ㅙ is ㅗ + ㅐ, ㅚ is ㅗ + ㅣ, and ㅞ is ㅜ + ㅔ. If it starts with ㅗ and ends with one line, it’s ㅚ.',
    sound: 'All three sound like “we”, as in wet. ㅚ is the most common, ㅙ shows up in everyday words like 왜 (why), and ㅞ is mostly in borrowed words.',
    pairsNote: 'Everyday words with each spelling. Listen: they all start with the same “we”.',
    pairs: [
      [word('왜', 'wae', 'why'), word('외국', 'oeguk', 'foreign country'), word('웨이터', 'weiteo', 'waiter')],
      [word('돼지', 'dwaeji', 'pig'), word('회사', 'hoesa', 'company'), word('스웨터', 'seuweteo', 'sweater')],
    ],
  },
  {
    slug: 'g-vs-k-vs-kk',
    letters: ['ㄱ', 'ㅋ', 'ㄲ'],
    summary: 'ㄱ (g), ㅋ (k) and ㄲ (kk) differ in air: soft, a strong puff, or tight with no puff.',
    look: 'ㄱ is the base shape. Add a stroke for a puff of air: ㅋ. Double it for a tense sound: ㄲ.',
    sound: 'Hold your hand in front of your mouth. ㅋ is like the k in kite: you feel a strong puff. ㄲ is like the k in sky: tight throat, no puff. ㄱ is in between, soft and relaxed, and sounds more like g between vowels.',
    pairs: [
      [word('기', 'gi', 'energy'), word('키', 'ki', 'height'), word('끼', 'kki', 'a meal (counter)')],
      [word('개다', 'gaeda', 'to fold'), word('캐다', 'kaeda', 'to dig up'), word('깨다', 'kkaeda', 'to wake up / to break')],
    ],
  },
  {
    slug: 'd-vs-t-vs-tt',
    letters: ['ㄷ', 'ㅌ', 'ㄸ'],
    summary: 'ㄷ (d), ㅌ (t) and ㄸ (tt) differ in air: soft, a strong puff, or tight with no puff.',
    look: 'ㄷ is the base shape. Add a stroke for a puff of air: ㅌ. Double it for a tense sound: ㄸ.',
    sound: 'ㅌ is like the t in top, with a strong puff. ㄸ is like the t in stop: tight, no puff. ㄷ is soft and relaxed, and sounds more like d between vowels.',
    pairs: [
      [word('달', 'dal', 'moon'), word('탈', 'tal', 'mask'), word('딸', 'ttal', 'daughter')],
    ],
  },
  {
    slug: 'b-vs-p-vs-pp',
    letters: ['ㅂ', 'ㅍ', 'ㅃ'],
    summary: 'ㅂ (b), ㅍ (p) and ㅃ (pp) differ in air: soft, a strong puff, or tight with no puff.',
    look: 'ㅂ looks like a bucket, ㅍ like π (pi), and ㅃ is two ㅂ side by side.',
    sound: 'ㅍ is like the p in pop, with a strong puff. ㅃ is like the p in spin: tight, no puff. ㅂ is soft and relaxed, and sounds more like b between vowels.',
    pairs: [
      [word('불', 'bul', 'fire'), word('풀', 'pul', 'grass'), word('뿔', 'ppul', 'horn')],
    ],
  },
  {
    slug: 'j-vs-ch-vs-jj',
    letters: ['ㅈ', 'ㅊ', 'ㅉ'],
    summary: 'ㅈ (j), ㅊ (ch) and ㅉ (jj) differ in air: soft, a strong puff, or tight with no puff.',
    look: 'ㅈ is the base shape. Add a stroke on top for a puff of air: ㅊ. Double it for a tense sound: ㅉ.',
    sound: 'ㅊ is like the ch in church, with a strong puff. ㅉ is tight with no puff, like the zz in pizza. ㅈ is soft and relaxed, close to j.',
    pairs: [
      [word('자다', 'jada', 'to sleep'), word('차다', 'chada', 'to kick'), word('짜다', 'jjada', 'to be salty')],
    ],
  },
  {
    slug: 's-vs-ss',
    letters: ['ㅅ', 'ㅆ'],
    summary: 'ㅅ (s) is soft and breathy; ㅆ (ss) is a sharp, tense hiss.',
    look: 'ㅆ is simply two ㅅ side by side.',
    sound: 'ㅅ is a soft s with a little breath behind it. ㅆ is tense and sharp: tighten your throat and really hiss it. Both turn toward “sh” before ㅣ.',
    pairs: [
      [word('사다', 'sada', 'to buy'), word('싸다', 'ssada', 'to be cheap')],
      [word('살', 'sal', 'flesh / years old'), word('쌀', 'ssal', 'rice (uncooked)')],
    ],
  },
]

export const comparisonBySlug = (slug: string) => comparisons.find((c) => c.slug === slug)

export const comparisonsWith = (hangul: string) =>
  comparisons.filter((c) => c.letters.includes(hangul))

/** "ㅓ vs ㅗ" */
export const comparisonTitle = (c: Comparison) => c.letters.join(' vs ')
