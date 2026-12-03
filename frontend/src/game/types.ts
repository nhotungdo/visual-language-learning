export type Side = 0 | 1
export type Mode = 'bot' | 'duel'
export type Difficulty = 'easy' | 'medium' | 'hard'
export interface Word { en: string; vi: string; ipa: string }
export interface Topic { id: string; title: string; subtitle: string; level: string; words: Word[]; isCustom?: boolean }
export interface Config { mode: Mode; difficulty: Difficulty; topic: string; words: Word[] }
export interface Stats { correct: number; attempts: number; maxCombo: number; responseTotal: number; damage: number }
export interface MatchResult { winner: Side; stats: [Stats, Stats]; missed: Word[]; rounds: number }
export interface Attack { id: number; side: Side; damage: number; ultimate: boolean }
