import { getToken, request } from '../utils/api'
import type { Config, MatchResult, Topic, Word } from './types'

export interface ArenaUser { id: string; fullName: string | null; email: string }
export interface AuthResponse { token: string; refreshToken: string; user: ArenaUser }
export interface SavedMatch extends MatchResult { id: string; mode: Config['mode']; difficulty: Config['difficulty']; topic: string; characters: [string, string] }
export interface MatchEntry { id: string; createdAt: string; result: SavedMatch }
export interface HistoryPage { total: number; page: number; pageSize: number; items: MatchEntry[] }
export interface ReviewWord extends Word { count: number }
export interface ArenaProfile { playerOne: string; playerTwo: string; hasProfile?: boolean }

async function call<T>(path: string, options: RequestInit = {}): Promise<T> {
  const result = await request<T>(path, { ...options, signal: options.signal ?? AbortSignal.timeout(12000) })
  return result.data
}
const json = (method: string, body: unknown): RequestInit => ({ method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
export const arenaApi = {
  login: (email: string, password: string) => call<AuthResponse>('/api/auth/login', json('POST', { email, password })),
  register: (fullName: string, email: string, password: string) => call<AuthResponse>('/api/auth/register', json('POST', { fullName, email, password })),
  logout: () => call('/api/auth/logout', { ...json('POST', {}), headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken() ?? ''}` } }),
  decks: (signal?: AbortSignal) => call<(Topic & { isCustom: boolean })[]>('/api/arena/decks', { signal }),
  saveDeck: (title: string, words: Word[]) => call<Topic>('/api/arena/decks', json('POST', { title, words })),
  deleteDeck: (id: string) => call<void>(`/api/arena/decks/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  profile: (signal?: AbortSignal) => call<ArenaProfile>('/api/arena/profile', { signal }),
  saveProfile: (profile: ArenaProfile) => call<ArenaProfile>('/api/arena/profile', json('PUT', profile)),
  saveMatch: (match: SavedMatch) => call<MatchEntry>('/api/arena/matches', json('POST', match)),
  history: (page = 1, signal?: AbortSignal) => call<HistoryPage>(`/api/arena/matches?page=${page}&pageSize=10`, { signal }),
  review: (signal?: AbortSignal) => call<ReviewWord[]>('/api/arena/review', { signal })
}
export function apiMessage(error: unknown): string {
  const err = error as { code?: string; message?: string; name?: string }
  if (err?.code === 'AUTH_ERROR') return 'Phiên đăng nhập đã hết hạn. Anh vui lòng đăng nhập lại.'
  if (err?.code === 'NETWORK_ERROR' || err?.name === 'TimeoutError' || err?.message === 'Failed to fetch') return 'Chưa kết nối được máy chủ. Kiểm tra backend và thử lại.'
  if (err?.message === 'Server error occurred' || err?.message === 'Request failed') return 'Máy chủ chưa sẵn sàng. Vui lòng thử lại sau.'
  return err?.message || 'Không thể đồng bộ dữ liệu. Vui lòng thử lại.'
}
