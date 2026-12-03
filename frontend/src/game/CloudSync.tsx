import { useEffect, useRef, useState } from 'react'
import { Check, Cloud, CloudOff, LoaderCircle, RefreshCw } from 'lucide-react'
import { useCharacters } from './CharacterContext'
import { useBackend } from './BackendContext'
import { apiMessage, arenaApi } from './arenaApi'
import { characters } from './characterData'
import type { Config, MatchResult } from './types'

export function CharacterCloudSync({ silent = false }: { silent?: boolean }) {
  const { user } = useBackend()
  const { selected, choose } = useCharacters()
  const [readyFor, setReadyFor] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const [saveRetry, setSaveRetry] = useState(0)
  const lastSaved = useRef('')
  const latestChoose = useRef(choose)
  useEffect(() => { latestChoose.current = choose }, [choose])
  useEffect(() => {
    setReadyFor(null); setError(''); lastSaved.current = ''
    if (!user) return
    let active = true
    const userId = user.id
    arenaApi.profile().then(profile => {
      if (!active) return
      if (profile.hasProfile !== false && [profile.playerOne, profile.playerTwo].every(id => characters.some(c => c.id === id))) {
        lastSaved.current = `${profile.playerOne}|${profile.playerTwo}`
        latestChoose.current(0, profile.playerOne); latestChoose.current(1, profile.playerTwo)
      }
      setReadyFor(userId)
    }).catch(err => { if (active) setError(apiMessage(err)) })
    return () => { active = false }
  }, [user?.id, retry])
  useEffect(() => {
    if (!user || readyFor !== user.id || lastSaved.current === selected.join('|')) return
    let active = true
    const signature = selected.join('|')
    const timer = setTimeout(() => {
      arenaApi.saveProfile({ playerOne: selected[0], playerTwo: selected[1] }).then(() => {
        if (active) { lastSaved.current = signature; setError('') }
      }).catch(err => { if (active) setError(apiMessage(err)) })
    }, 600)
    return () => { active = false; clearTimeout(timer) }
  }, [user?.id, readyFor, selected[0], selected[1], saveRetry])
  if (!user || !error || silent) return null
  return <div className="cloud-sync-error" role="status"><CloudOff size={13}/><span>Nhân vật chưa đồng bộ: {error}</span><button onClick={() => readyFor === user.id ? setSaveRetry(n => n + 1) : setRetry(n => n + 1)}><RefreshCw size={12}/> Thử lại</button></div>
}

export function MatchCloudSync({ result, config }: { result: MatchResult; config: Config }) {
  const { user } = useBackend()
  const { selected } = useCharacters()
  const [id] = useState(() => crypto.randomUUID())
  const [status, setStatus] = useState<'saving' | 'saved' | 'error'>('saving')
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const owner = useRef(user?.id ?? null)
  const [match] = useState(() => ({ ...result, id, mode: config.mode, difficulty: config.difficulty, topic: config.topic, characters: selected }))
  useEffect(() => {
    if (!user || (owner.current && owner.current !== user.id)) return
    owner.current = user.id
    let active = true
    setStatus('saving'); setError('')
    arenaApi.saveMatch(match).then(() => { if (active) setStatus('saved') }).catch(err => { if (active) { setStatus('error'); setError(apiMessage(err)) } })
    return () => { active = false }
  }, [user?.id, match, retry])
  if (!user) return <div className="match-cloud-status"><Cloud size={15}/> Đăng nhập để lưu kết quả và sổ tay từ sai vào tài khoản.</div>
  if (owner.current && owner.current !== user.id) return <div className="match-cloud-status">Kết quả này thuộc phiên chơi của tài khoản trước.</div>
  return <div className={`match-cloud-status status-${status}`} role="status">{status === 'saving' ? <><LoaderCircle size={15} className="spin"/> Đang lưu kết quả lên máy chủ…</> : status === 'saved' ? <><Check size={15}/> Đã lưu trận đấu và từ sai vào tài khoản.</> : <><CloudOff size={15}/><span>{error}</span><button onClick={() => setRetry(n => n + 1)}><RefreshCw size={13}/> Lưu lại</button></>}</div>
}
