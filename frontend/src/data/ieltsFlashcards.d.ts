export interface IeltsFlashcard {
  id: number
  word: string
  pronunciation: string
  meaning: string
  example?: string
  level?: string
  category?: string
}

export const ieltsFlashcards: {
  academic: IeltsFlashcard[]
}
