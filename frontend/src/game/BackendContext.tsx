import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { clearAuthSession, SESSION_EXPIRED_EVENT } from '../utils/api'
import { arenaApi } from './arenaApi'
import type { ArenaUser } from './arenaApi'
import { topics } from './vocabData'
import type { Topic } from './types'

interface BackendState {
  user: ArenaUser | null; decks: Topic[]; connection: 'loading' | 'online' | 'offline'
  authenticate: (email: string, password: string, name?: string) => Promise<void>
  logout: () => void; reloadDecks: () => Promise<void>; addDeck: (deck: Topic) => void
}
const BackendContext = createContext<BackendState | null>(null)
function storedUser(): ArenaUser | null {
  try { const user = JSON.parse(localStorage.getItem('user') ?? 'null'); return localStorage.getItem('accessToken') && typeof user?.id === 'string' ? user : null } catch { return null }
}
export function GameBackendProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ArenaUser | null>(storedUser)
  const [decks, setDecks] = useState<Topic[]>(topics)
  const [connection, setConnection] = useState<BackendState['connection']>('loading')
  const generation = useRef(0)
  const reloadDecks = useCallback(async () => {
    const requestId = ++generation.current
    setConnection('loading')
    try {
      const data = await arenaApi.decks()
      if (requestId !== generation.current) return
      if (!Array.isArray(data) || !data.length || data.some(d => !d.words?.length)) throw new Error('Bộ từ máy chủ chưa được khởi tạo.')
      setDecks(data); setConnection('online')
    } catch {
      if (requestId === generation.current) { setDecks(topics); setConnection('offline') }
    }
  }, [])
  useEffect(() => { setDecks(topics); void reloadDecks(); return () => { generation.current++ } }, [user?.id, reloadDecks])
  useEffect(() => {
    const expired = () => { generation.current++; setUser(null); setDecks(topics) }
    const storage = (event: StorageEvent) => { if (event.key === 'user' || event.key === 'accessToken' || event.key === null) setUser(storedUser()) }
    window.addEventListener(SESSION_EXPIRED_EVENT, expired); window.addEventListener('storage', storage)
    return () => { window.removeEventListener(SESSION_EXPIRED_EVENT, expired); window.removeEventListener('storage', storage) }
  }, [])
  async function authenticate(email: string, password: string, name?: string) {
    const auth = name === undefined ? await arenaApi.login(email, password) : await arenaApi.register(name, email, password)
    localStorage.setItem('accessToken', auth.token); localStorage.setItem('refreshToken', auth.refreshToken); localStorage.setItem('user', JSON.stringify(auth.user)); setUser(auth.user)
  }
  function logout() {
    // Start server token revocation before clearing the local bearer token.
    void arenaApi.logout().catch(() => {})
    clearAuthSession(); setUser(null); setDecks(topics)
  }
  return <BackendContext.Provider value={{ user, decks, connection, authenticate, logout, reloadDecks, addDeck: deck => setDecks(prev => [...prev.filter(d => d.id !== deck.id), { ...deck, isCustom: true }]) }}>{children}</BackendContext.Provider>
}
export function useBackend() { const ctx = useContext(BackendContext); if (!ctx) throw new Error('GameBackendProvider is required'); return ctx }
