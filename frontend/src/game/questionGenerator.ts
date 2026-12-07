import { ALL_ARENA_WORDS, type RichWord } from './arenaDecks'

export type QuestionKind = 'en-to-vi' | 'vi-to-en' | 'ipa-to-en' | 'fill-blank'

export interface ArenaQuestion {
  id: number
  kind: QuestionKind
  badge: string
  instruction: string
  prompt: string
  subHint?: string
  speakText?: string
  options: string[]
  correctAnswer: string
  word: RichWord
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function makeBlankSentence(word: RichWord): string | null {
  if (!word.example) return null
  const re = new RegExp(`\\b${escapeRegExp(word.en)}\\w*\\b`, 'i')
  if (!re.test(word.example)) return null
  return word.example.replace(re, '________')
}

function pickDistractors(
  target: RichWord,
  pool: RichWord[],
  getter: (w: RichWord) => string,
): string[] {
  const targetVal = getter(target).trim().toLowerCase()
  const candidates = shuffle([...pool, ...ALL_ARENA_WORDS])
  const out: string[] = []
  const seen = new Set<string>([targetVal])
  for (const item of candidates) {
    const val = getter(item).trim()
    if (!val) continue
    const key = val.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(val)
    if (out.length === 3) break
  }
  return shuffle([getter(target), ...out])
}

/**
 * Generates a balanced 15-question deck mixing all 4 question types from the video:
 * Từ → Nghĩa, Nghĩa → Từ, Phiên âm / IPA, and Điền từ vào câu.
 */
export function buildMatchQuestions(deckWords: RichWord[], count = 15): ArenaQuestion[] {
  const source = deckWords.length >= 4 ? deckWords : ALL_ARENA_WORDS
  const selected: RichWord[] = []
  while (selected.length < count) {
    selected.push(...shuffle(source))
  }
  const picks = selected.slice(0, count)

  const rotation: QuestionKind[] = ['en-to-vi', 'vi-to-en', 'fill-blank', 'ipa-to-en']

  return picks.map((word, index) => {
    let kind: QuestionKind = rotation[index % rotation.length]
    const blankSentence = makeBlankSentence(word)
    if (kind === 'fill-blank' && !blankSentence) {
      kind = index % 2 === 0 ? 'en-to-vi' : 'vi-to-en'
    }
    if (kind === 'ipa-to-en' && (!word.ipa || word.ipa === '/—/')) {
      kind = 'en-to-vi'
    }

    if (kind === 'fill-blank' && blankSentence) {
      return {
        id: index + 1,
        kind,
        badge: 'Điền từ',
        instruction: 'Chọn từ thích hợp điền vào chỗ trống',
        prompt: blankSentence,
        subHint: `Gợi ý nghĩa: ${word.vi}`,
        speakText: word.en,
        options: pickDistractors(word, source, (w) => w.en),
        correctAnswer: word.en,
        word,
      }
    }

    if (kind === 'vi-to-en') {
      return {
        id: index + 1,
        kind,
        badge: 'Nghĩa → Từ',
        instruction: 'Từ tiếng Anh nào có nghĩa này?',
        prompt: word.vi,
        subHint: word.ipa ? `Phiên âm: ${word.ipa}` : undefined,
        speakText: word.en,
        options: pickDistractors(word, source, (w) => w.en),
        correctAnswer: word.en,
        word,
      }
    }

    if (kind === 'ipa-to-en') {
      return {
        id: index + 1,
        kind,
        badge: 'Phiên âm',
        instruction: 'Phiên âm này là của từ nào?',
        prompt: word.ipa,
        subHint: `Nghĩa: ${word.vi}`,
        speakText: word.en,
        options: pickDistractors(word, source, (w) => w.en),
        correctAnswer: word.en,
        word,
      }
    }

    return {
      id: index + 1,
      kind: 'en-to-vi',
      badge: 'Từ → Nghĩa',
      instruction: 'Nghĩa tiếng Việt là gì?',
      prompt: word.en,
      subHint: word.ipa,
      speakText: word.en,
      options: pickDistractors(word, source, (w) => w.vi),
      correctAnswer: word.vi,
      word,
    }
  })
}
