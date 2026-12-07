import { ieltsFlashcards } from '../data/ieltsFlashcards.js'
import { topics as baseTopics } from './vocabData'

export interface RichWord {
  en: string
  vi: string
  ipa: string
  example?: string
  level?: string
  category?: string
}

export interface ArenaDeck {
  id: string
  code: string
  title: string
  subtitle: string
  words: RichWord[]
  isCustom?: boolean
}

interface RawIeltsCard {
  word: string
  pronunciation: string
  meaning: string
  example?: string
  level?: string
  category?: string
}

const ieltsList: RichWord[] = (ieltsFlashcards.academic as RawIeltsCard[]).map((c) => ({
  en: c.word,
  vi: c.meaning,
  ipa: c.pronunciation,
  example: c.example,
  level: c.level,
  category: c.category,
}))

const dailyBase: RichWord[] = baseTopics[0].words.map((w) => ({ ...w, level: 'beginner', category: 'daily' }))
const personalityBase: RichWord[] = baseTopics[1].words.map((w) => ({ ...w, level: 'intermediate', category: 'personality' }))
const academicBase: RichWord[] = baseTopics[2].words.map((w) => ({ ...w, level: 'advanced', category: 'academic' }))

function dedupe(list: RichWord[]): RichWord[] {
  const seen = new Set<string>()
  return list.filter((w) => {
    const key = w.en.trim().toLowerCase()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const byCat = (...cats: string[]) => ieltsList.filter((w) => w.category && cats.includes(w.category))

export const ALL_ARENA_WORDS: RichWord[] = dedupe([
  ...dailyBase,
  ...personalityBase,
  ...academicBase,
  ...ieltsList,
])

export const DEFAULT_ARENA_DECKS: ArenaDeck[] = [
  {
    id: 'ielts-1',
    code: 'IELTS 1',
    title: 'Nền tảng & Đời sống',
    subtitle: 'Band 3.5 – 4.5',
    words: dedupe([...dailyBase, ...ieltsList.filter((w) => w.level === 'beginner')]),
  },
  {
    id: 'ielts-2',
    code: 'IELTS 2',
    title: 'Giáo dục & Tính cách',
    subtitle: 'Band 5.0 – 5.5',
    words: dedupe([...byCat('education'), ...personalityBase]),
  },
  {
    id: 'ielts-3',
    code: 'IELTS 3',
    title: 'Công nghệ & Giao tiếp',
    subtitle: 'Band 5.5 – 6.0',
    words: dedupe(byCat('technology', 'communication')),
  },
  {
    id: 'ielts-4',
    code: 'IELTS 4',
    title: 'Môi trường & Sức khỏe',
    subtitle: 'Band 6.5 – 7.0',
    words: dedupe(byCat('environment', 'health')),
  },
  {
    id: 'ielts-5',
    code: 'IELTS 5',
    title: 'Kinh tế & Xã hội',
    subtitle: 'Band 7.0 – 7.5',
    words: dedupe(byCat('business', 'society')),
  },
  {
    id: 'ielts-6',
    code: 'IELTS 6',
    title: 'Học thuật Nâng cao',
    subtitle: 'Band 8.0+',
    words: dedupe([...academicBase, ...ieltsList.filter((w) => w.level === 'advanced')]),
  },
  {
    id: 'ielts-all',
    code: 'IELTS 1–6',
    title: 'Tổng hợp toàn bộ',
    subtitle: 'Tất cả chủ đề',
    words: ALL_ARENA_WORDS,
  },
]
