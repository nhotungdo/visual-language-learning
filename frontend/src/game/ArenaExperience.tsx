import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Check,
  ClipboardList,
  Flame,
  History,
  Plus,
  RotateCcw,
  Swords,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { ALL_ARENA_WORDS, DEFAULT_ARENA_DECKS, type ArenaDeck, type RichWord } from './arenaDecks'
import { CHIBI_ROSTER, ChibiSprite, getChibi, type ChibiId, type ChibiPose, type ProjectileKind } from './ChibiSprites'
import { ForestScene } from './ForestScene'
import { buildMatchQuestions, type ArenaQuestion } from './questionGenerator'
import { arenaApi } from './arenaApi'
import { useBackend } from './BackendContext'
import { playSound, setMuted, speak, unlockAudio } from './soundEffects'
import type { Difficulty, Mode } from './types'
import './arena-video.css'

const MATCH_QUESTIONS = 15
const MAX_HP = 100
const BOT_DELAY: Record<Difficulty, [number, number]> = {
  easy: [5200, 7600],
  medium: [3200, 5200],
  hard: [2000, 3500],
}
const BOT_ACCURACY: Record<Difficulty, number> = { easy: 0.65, medium: 0.8, hard: 0.9 }

const LEADERBOARD_KEY = 'lexicon_arena_stats_v2'

interface LocalMatchLog {
  id: string
  date: string
  deckCode: string
  won: boolean
  correct: number
  total: number
  elapsedMs: number
  character: ChibiId
  points: number
}

interface AttackFx {
  id: number
  attacker: 0 | 1
  character: ChibiId
  damage: number
  crit: boolean
  element: ProjectileKind
}

interface AnswerRecord {
  question: ArenaQuestion
  chosen: string | null
  correct: boolean
}

const SEED_LEADERS = [
  { name: 'Minh Anh', title: 'Thánh kỵ sĩ', points: 1420, wins: 18 },
  { name: 'Hoàng Nam', title: 'Băng pháp sư', points: 1285, wins: 15 },
  { name: 'Thảo Vy', title: 'Cung thủ', points: 1150, wins: 14 },
  { name: 'Đức Huy', title: 'Hỏa sư', points: 980, wins: 11 },
  { name: 'Gia Bảo', title: 'Kỵ sĩ', points: 860, wins: 9 },
]

function loadLocalLogs(): LocalMatchLog[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveLocalLog(entry: LocalMatchLog) {
  try {
    const next = [entry, ...loadLocalLogs()].slice(0, 30)
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(next))
  } catch {
    /* ignore storage quota */
  }
}

function formatTimer(ms: number): string {
  const sec = Math.max(0, ms / 1000)
  const m = Math.floor(sec / 60)
  const s = (sec % 60).toFixed(1).padStart(4, '0')
  return `${m}:${s}`
}

function parseCustomDeck(raw: string): RichWord[] {
  const seen = new Set<string>()
  const out: RichWord[] = []
  for (const line of raw.split(/\r?\n/)) {
    const parts = line.split(/[-–—|:=]/).map((p) => p.trim()).filter(Boolean)
    if (parts.length < 2) continue
    const [en, vi, ipa = ''] = parts
    const key = en.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push({ en, vi, ipa })
  }
  return out
}

interface ArenaExperienceProps {
  onFullscreenChange?: (fullscreen: boolean) => void
  userName?: string | null
}

export default function ArenaExperience({ onFullscreenChange, userName }: ArenaExperienceProps) {
  const { user: backendUser, decks: backendDecks, addDeck } = useBackend()

  // Lobby state
  const [phase, setPhase] = useState<'lobby' | 'matching' | 'battle' | 'result'>('lobby')
  const [selectedDeckId, setSelectedDeckId] = useState<string>('ielts-1')
  const [selectedChar, setSelectedChar] = useState<ChibiId>('knight')
  const [charFilter, setCharFilter] = useState<'all' | 'melee' | 'ranged'>('all')
  const [p2Char, setP2Char] = useState<ChibiId>('warrior')
  const [mode, setMode] = useState<Mode>('bot')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [muted, setMutedState] = useState(false)
  const [sideTab, setSideTab] = useState<'rank' | 'history'>('rank')
  const [localLogs, setLocalLogs] = useState<LocalMatchLog[]>(() => loadLocalLogs())

  // Custom deck modal
  const [showCustomModal, setShowCustomModal] = useState(false)
  const [customTitle, setCustomTitle] = useState('')
  const [customText, setCustomText] = useState(
    'curriculum - chương trình học\nscholarship - học bổng\ninnovation - sự đổi mới\nsustainable - bền vững\nhypothesis - giả thuyết',
  )
  const [customError, setCustomError] = useState('')

  // Battle state
  const [questions, setQuestions] = useState<ArenaQuestion[]>([])
  const [qIndex, setQIndex] = useState(0)
  const [countdown, setCountdown] = useState(3)
  const [hp, setHp] = useState<[number, number]>([MAX_HP, MAX_HP])
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [poses, setPoses] = useState<[ChibiPose, ChibiPose]>(['idle', 'idle'])
  const [dashing, setDashing] = useState<0 | 1 | null>(null)
  const [attackFx, setAttackFx] = useState<AttackFx | null>(null)
  const [shaking, setShaking] = useState(false)
  const [chosenOpt, setChosenOpt] = useState<string | null>(null)
  const [locked, setLocked] = useState(false)
  const [records, setRecords] = useState<AnswerRecord[]>([])
  const [winner, setWinner] = useState<0 | 1 | 'draw' | null>(null)
  const [showReview, setShowReview] = useState(false)
  const [callout, setCallout] = useState<{ id: number; side: 0 | 1; text: string; crit?: boolean } | null>(null)
  const [opponentChar, setOpponentChar] = useState<ChibiId>('warrior')

  const matchStartRef = useRef<number>(0)
  const questionStartRef = useRef<number>(0)
  const fxCounter = useRef(0)
  const timersRef = useRef<number[]>([])
  const phaseRef = useRef(phase)
  phaseRef.current = phase

  const allDecks: ArenaDeck[] = useMemo(() => {
    const customFromBackend: ArenaDeck[] = backendDecks
      .filter((d) => d.isCustom)
      .map((d) => ({
        id: d.id,
        code: d.title.slice(0, 14),
        title: d.subtitle || 'Bộ từ tự tạo',
        subtitle: 'Tùy chỉnh',
        words: d.words,
        isCustom: true,
      }))
    return [...DEFAULT_ARENA_DECKS, ...customFromBackend]
  }, [backendDecks])

  const currentDeck = useMemo(
    () => allDecks.find((d) => d.id === selectedDeckId) ?? allDecks[0],
    [allDecks, selectedDeckId],
  )

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
    return id
  }, [])

  // Notify AppShell to hide/show sidebar for full-screen battle like video
  useEffect(() => {
    const full = phase === 'matching' || phase === 'battle' || phase === 'result'
    onFullscreenChange?.(full)
    return () => onFullscreenChange?.(false)
  }, [phase, onFullscreenChange])

  useEffect(() => () => clearTimers(), [clearTimers])

  // Sync mute
  const toggleMute = () => {
    const next = !muted
    setMutedState(next)
    setMuted(next)
  }

  // Monthly leaderboard including user's own score
  const leaderboard = useMemo(() => {
    const userPoints = localLogs.reduce((sum, l) => sum + l.points, 0)
    const userWins = localLogs.filter((l) => l.won).length
    const displayName = userName || backendUser?.fullName || 'Bạn'
    const list = [
      ...SEED_LEADERS.map((s) => ({ ...s, isMe: false })),
      ...(userPoints > 0
        ? [{ name: displayName, title: getChibi(selectedChar).name, points: userPoints, wins: userWins, isMe: true }]
        : []),
    ]
    return list.sort((a, b) => b.points - a.points)
  }, [localLogs, userName, backendUser?.fullName, selectedChar])

  // Launch battle sequence (matching -> countdown 3-2-1 -> fight!)
  const startMatch = useCallback(
    (deckOverride?: ArenaDeck) => {
      clearTimers()
      unlockAudio()
      playSound('click')

      const deck = deckOverride ?? currentDeck
      const matchQuestions = buildMatchQuestions(deck.words, MATCH_QUESTIONS)
      const others = CHIBI_ROSTER.map((c) => c.id).filter((id) => id !== selectedChar)
      const opp: ChibiId =
        mode === 'duel' ? p2Char : others[Math.floor(Math.random() * others.length)]

      setOpponentChar(opp)
      setQuestions(matchQuestions)
      setQIndex(0)
      setHp([MAX_HP, MAX_HP])
      setCombo(0)
      setMaxCombo(0)
      setCorrectCount(0)
      setElapsedMs(0)
      setPoses(['idle', 'idle'])
      setDashing(null)
      setAttackFx(null)
      setCallout(null)
      setChosenOpt(null)
      setLocked(false)
      setRecords([])
      setWinner(null)
      setShowReview(false)
      setCountdown(3)
      setPhase('matching')

      schedule(() => {
        setPhase('battle')
        setCountdown(3)
        playSound('click')
        schedule(() => {
          setCountdown(2)
          playSound('click')
        }, 700)
        schedule(() => {
          setCountdown(1)
          playSound('click')
        }, 1400)
        schedule(() => {
          setCountdown(0)
          matchStartRef.current = performance.now()
          questionStartRef.current = performance.now()
        }, 2100)
      }, mode === 'bot' ? 950 : 400)
    },
    [clearTimers, currentDeck, mode, p2Char, schedule, selectedChar],
  )

  // Live match timer
  useEffect(() => {
    if (phase !== 'battle' || countdown > 0) return
    const interval = window.setInterval(() => {
      setElapsedMs(performance.now() - matchStartRef.current)
    }, 100)
    return () => window.clearInterval(interval)
  }, [phase, countdown])

  // Finish match & persist stats
  const finishMatch = useCallback(
    (
      finalHp: [number, number],
      finalCorrect: number,
      finalMaxCombo: number,
      finalRecords: AnswerRecord[],
    ) => {
      clearTimers()
      const finalMs = performance.now() - matchStartRef.current
      setElapsedMs(finalMs)

      let winSide: 0 | 1 | 'draw'
      if (finalHp[1] <= 0) winSide = 0
      else if (finalHp[0] <= 0) winSide = 1
      else if (finalHp[0] > finalHp[1]) winSide = 0
      else if (finalHp[1] > finalHp[0]) winSide = 1
      else winSide = finalCorrect >= Math.ceil(MATCH_QUESTIONS / 2) ? 0 : 1

      setWinner(winSide)
      setPoses(winSide === 0 ? ['victory', 'ko'] : ['ko', 'victory'])
      setDashing(null)
      setShaking(true)
      playSound(winSide === 0 ? 'victory' : 'ultimate')
      schedule(() => setShaking(false), 550)
      schedule(() => setPhase('result'), 850)

      const earnedPoints = (winSide === 0 ? 120 : 40) + finalCorrect * 10 + finalMaxCombo * 5
      const logEntry: LocalMatchLog = {
        id: `m-${Date.now()}`,
        date: new Date().toLocaleDateString('vi-VN'),
        deckCode: currentDeck.code,
        won: winSide === 0,
        correct: finalCorrect,
        total: finalRecords.length || MATCH_QUESTIONS,
        elapsedMs: finalMs,
        character: selectedChar,
        points: earnedPoints,
      }
      saveLocalLog(logEntry)
      setLocalLogs(loadLocalLogs())

      // Also sync to backend silently if logged in
      if (backendUser) {
        const missed = finalRecords
          .filter((r) => !r.correct)
          .map((r) => ({ en: r.question.word.en, vi: r.question.word.vi, ipa: r.question.word.ipa }))
        void arenaApi
          .saveMatch({
            id: logEntry.id,
            mode,
            difficulty,
            topic: currentDeck.id,
            characters: [selectedChar, opponentChar],
            winner: winSide === 0 ? 0 : 1,
            rounds: finalRecords.length,
            missed,
            stats: [
              {
                correct: finalCorrect,
                attempts: finalRecords.length,
                maxCombo: finalMaxCombo,
                responseTotal: Math.round(finalMs),
                damage: MAX_HP - finalHp[1],
              },
              {
                correct: Math.max(0, finalRecords.length - finalCorrect),
                attempts: finalRecords.length,
                maxCombo: 1,
                responseTotal: Math.round(finalMs),
                damage: MAX_HP - finalHp[0],
              },
            ],
          })
          .catch(() => {})
      }
    },
    [backendUser, clearTimers, currentDeck, difficulty, mode, opponentChar, schedule, selectedChar],
  )

  // Trigger animated melee dash or mage elemental projectile
  const triggerCombatStrike = useCallback(
    (attacker: 0 | 1, damage: number, crit: boolean) => {
      const charId = attacker === 0 ? selectedChar : opponentChar
      const char = getChibi(charId)
      const defender: 0 | 1 = attacker === 0 ? 1 : 0
      const fxId = ++fxCounter.current
      const elements: ProjectileKind[] = ['fire', 'ice', 'arcane']
      const element: ProjectileKind = char.projectile ?? elements[fxId % elements.length]

      playSound(crit ? 'ultimate' : 'slash')

      if (char.style === 'melee') {
        setDashing(attacker)
        setPoses((prev) => {
          const next: [ChibiPose, ChibiPose] = [...prev]
          next[attacker] = 'dash'
          return next
        })

        schedule(() => {
          setPoses((prev) => {
            const next: [ChibiPose, ChibiPose] = [...prev]
            next[attacker] = 'attack'
            next[defender] = 'hit'
            return next
          })
          setAttackFx({ id: fxId, attacker, character: charId, damage, crit, element })
          setCallout({
            id: fxId,
            side: defender,
            text: crit ? `-${damage} CHÍ MẠNG!` : `-${damage}`,
            crit,
          })
          setShaking(true)
          playSound('hit')
        }, 140)

        schedule(() => {
          setShaking(false)
          setDashing(null)
          if (phaseRef.current === 'battle') setPoses(['idle', 'idle'])
        }, 480)
      } else {
        // Mage ranged cast + projectile flight + impact!
        setPoses((prev) => {
          const next: [ChibiPose, ChibiPose] = [...prev]
          next[attacker] = 'cast'
          return next
        })
        setAttackFx({ id: fxId, attacker, character: charId, damage, crit, element })

        schedule(() => {
          setPoses((prev) => {
            const next: [ChibiPose, ChibiPose] = [...prev]
            next[defender] = 'hit'
            return next
          })
          setCallout({
            id: fxId,
            side: defender,
            text: crit ? `-${damage} CUỒNG NỘ!` : `-${damage}`,
            crit,
          })
          setShaking(true)
          playSound('hit')
        }, 230)

        schedule(() => {
          setShaking(false)
          if (phaseRef.current === 'battle') setPoses(['idle', 'idle'])
        }, 520)
      }
    },
    [opponentChar, schedule, selectedChar],
  )

  // Handle player answering current question
  const handleAnswer = useCallback(
    (option: string, responder: 0 | 1 = 0) => {
      if (phase !== 'battle' || countdown > 0 || locked) return
      const q = questions[qIndex]
      if (!q) return

      setLocked(true)
      setChosenOpt(option)

      const isCorrect = option === q.correctAnswer
      const speedMs = performance.now() - questionStartRef.current
      const speedBonus = speedMs < 2200 ? 4 : speedMs < 4000 ? 2 : 0

      let nextHp: [number, number] = [...hp]
      let nextCombo = combo
      let nextMaxCombo = maxCombo
      let nextCorrect = correctCount

      if (responder === 0) {
        if (isCorrect) {
          nextCombo = combo + 1
          nextMaxCombo = Math.max(maxCombo, nextCombo)
          nextCorrect = correctCount + 1
          const crit = nextCombo >= 3
          const dmg = 11 + speedBonus + (crit ? 5 : 0)
          nextHp = [hp[0], Math.max(0, hp[1] - dmg)]
          triggerCombatStrike(0, dmg, crit)
        } else {
          nextCombo = 0
          const dmg = 12
          nextHp = [Math.max(0, hp[0] - dmg), hp[1]]
          triggerCombatStrike(1, dmg, false)
        }
      } else {
        // Solo 1v1: Player 2 answered
        if (isCorrect) {
          nextCombo = 0
          const dmg = 12 + speedBonus
          nextHp = [Math.max(0, hp[0] - dmg), hp[1]]
          triggerCombatStrike(1, dmg, speedBonus >= 4)
        } else {
          const dmg = 11
          nextHp = [hp[0], Math.max(0, hp[1] - dmg)]
          triggerCombatStrike(0, dmg, false)
        }
      }

      const nextRecords = [...records, { question: q, chosen: option, correct: responder === 0 && isCorrect }]
      setHp(nextHp)
      setCombo(nextCombo)
      setMaxCombo(nextMaxCombo)
      setCorrectCount(nextCorrect)
      setRecords(nextRecords)

      const isKO = nextHp[0] <= 0 || nextHp[1] <= 0
      const isLast = qIndex + 1 >= questions.length

      if (isKO || isLast) {
        schedule(() => finishMatch(nextHp, nextCorrect, nextMaxCombo, nextRecords), 480)
      } else {
        schedule(() => {
          setQIndex((prev) => prev + 1)
          setChosenOpt(null)
          setLocked(false)
          questionStartRef.current = performance.now()
        }, 460)
      }
    },
    [
      combo,
      correctCount,
      countdown,
      finishMatch,
      hp,
      locked,
      maxCombo,
      phase,
      qIndex,
      questions,
      records,
      schedule,
      triggerCombatStrike,
    ],
  )

  // Bot real-time periodic pressure (attacks if player is slow, just like real 1v1 rival!)
  useEffect(() => {
    if (phase !== 'battle' || countdown > 0 || mode !== 'bot' || locked) return
    const [minMs, maxMs] = BOT_DELAY[difficulty]
    const wait = minMs + Math.random() * (maxMs - minMs)

    const id = window.setTimeout(() => {
      if (phaseRef.current !== 'battle') return
      const botHits = Math.random() < BOT_ACCURACY[difficulty]
      if (!botHits) return

      const dmg = difficulty === 'hard' ? 11 : difficulty === 'medium' ? 9 : 7
      setHp((prev) => {
        const next: [number, number] = [Math.max(0, prev[0] - dmg), prev[1]]
        triggerCombatStrike(1, dmg, false)
        if (next[0] <= 0) {
          schedule(() => finishMatch(next, correctCount, maxCombo, records), 460)
        }
        return next
      })
    }, wait)

    return () => window.clearTimeout(id)
  }, [
    phase,
    countdown,
    mode,
    locked,
    qIndex,
    difficulty,
    triggerCombatStrike,
    schedule,
    finishMatch,
    correctCount,
    maxCombo,
    records,
  ])

  // Keyboard shortcuts: 1-4 for Player 1 (and 7-0 for Player 2 in Solo 1v1)
  useEffect(() => {
    if (phase !== 'battle' || countdown > 0 || locked) return
    const q = questions[qIndex]
    if (!q) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1
        if (q.options[idx]) handleAnswer(q.options[idx], 0)
      } else if (mode === 'duel' && ['7', '8', '9', '0'].includes(e.key)) {
        const idx = e.key === '0' ? 3 : Number(e.key) - 7
        if (q.options[idx]) handleAnswer(q.options[idx], 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, countdown, locked, questions, qIndex, handleAnswer, mode])

  // Save custom deck
  const handleCreateCustomDeck = () => {
    const words = parseCustomDeck(customText)
    if (words.length < 4) {
      setCustomError('Nhập ít nhất 4 từ theo dạng: word - nghĩa tiếng Việt')
      return
    }
    const id = `custom-${Date.now()}`
    const title = customTitle.trim() || `Bộ từ riêng (${words.length})`
    const newTopic = {
      id,
      title,
      subtitle: 'Bộ từ tự nhập',
      level: 'TÙY CHỈNH',
      words: words.map((w) => ({ en: w.en, vi: w.vi, ipa: w.ipa || '' })),
      isCustom: true,
    }
    addDeck(newTopic)
    if (backendUser) {
      void arenaApi.saveDeck(title, newTopic.words).catch(() => {})
    }
    setSelectedDeckId(id)
    setShowCustomModal(false)
    setCustomError('')
  }

  // ==================== RENDER: MATCHING SCREEN (00:03) ====================
  if (phase === 'matching') {
    return (
      <div className="arena-fullscreen arena-matching">
        <button
          className="arena-leave-btn"
          onClick={() => {
            clearTimers()
            setPhase('lobby')
          }}
        >
          <X size={15} />
          <span>Rời trận đấu</span>
        </button>

        <div className="arena-matching-pill">
          <span className="arena-spinner" />
          <span>
            {mode === 'bot'
              ? `Đang tìm đối thủ cùng trình độ (${currentDeck.code})...`
              : `Đang chuẩn bị sân đấu Solo 1v1 (${currentDeck.code})...`}
          </span>
        </div>
      </div>
    )
  }

  // ==================== RENDER: FULL-SCREEN 2D FOREST BATTLE (00:04–00:24) ====================
  if (phase === 'battle' || phase === 'result') {
    const q = questions[qIndex]
    const p1Ratio = Math.max(0, Math.min(100, (hp[0] / MAX_HP) * 100))
    const p2Ratio = Math.max(0, Math.min(100, (hp[1] / MAX_HP) * 100))

    return (
      <div className={`arena-fullscreen ${shaking ? 'is-shaking' : ''}`}>
        <ForestScene />

        {/* Top-right Controls */}
        <div className="arena-top-controls">
          <button className="arena-icon-btn" onClick={toggleMute} title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}>
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button
            className="arena-leave-btn"
            onClick={() => {
              clearTimers()
              setPhase('lobby')
            }}
          >
            <X size={15} />
            <span>Rời trận đấu</span>
          </button>
        </div>

        {/* Floating Combo Pill on Left Edge (matches video yellow pill) */}
        {combo >= 2 && phase === 'battle' && (
          <div className="arena-combo-pill" key={combo}>
            <Flame size={16} />
            <span>x{combo}!</span>
          </div>
        )}

        {/* Battle Stage with 2 Chibis + Dynamic Slash / Fireball Effects */}
        <div className="arena-stage">
          {/* Countdown Number 3-2-1 */}
          {countdown > 0 && phase === 'battle' && (
            <div className="arena-countdown" key={countdown}>
              {countdown}
            </div>
          )}

          {/* KO Big Banner + Confetti */}
          {winner !== null && (
            <>
              <div className="arena-ko-banner">
                <span>K.O.!</span>
              </div>
              <div className="arena-confetti" aria-hidden="true">
                {Array.from({ length: 24 }).map((_, i) => (
                  <i
                    key={i}
                    style={{
                      left: `${6 + ((i * 39) % 88)}%`,
                      animationDelay: `${(i % 7) * 0.08}s`,
                      background: ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'][i % 5],
                    }}
                  />
                ))}
              </div>
            </>
          )}

          {/* Player 1 Chibi (Left) */}
          <div className={`arena-fighter fighter-left ${dashing === 0 ? 'dash-right' : ''}`}>
            <ChibiSprite id={selectedChar} pose={poses[0]} size={148} />
            {callout?.side === 0 && (
              <div className={`arena-dmg-pop ${callout.crit ? 'crit' : ''}`} key={callout.id}>
                {callout.text}
              </div>
            )}
          </div>

          {/* Player 2 / Bot Chibi (Right) */}
          <div className={`arena-fighter fighter-right ${dashing === 1 ? 'dash-left' : ''}`}>
            <ChibiSprite id={opponentChar} pose={poses[1]} flip size={148} />
            {callout?.side === 1 && (
              <div className={`arena-dmg-pop ${callout.crit ? 'crit' : ''}`} key={callout.id}>
                {callout.text}
              </div>
            )}
          </div>

          {/* Combat Visual Effects: Melee Slash Arcs OR Mage Elemental Projectile */}
          {attackFx && (
            <div key={attackFx.id} className={`arena-fx-layer from-${attackFx.attacker}`}>
              {getChibi(attackFx.character).style === 'melee' ? (
                <div className={`fx-melee-burst target-${attackFx.attacker === 0 ? 1 : 0} ${attackFx.crit ? 'crit' : ''}`}>
                  <div className="fx-shockwave" />
                  <svg viewBox="0 0 180 180" className="fx-slash-svg">
                    <path
                      d="M25 140 Q90 25 162 52 Q104 68 52 152 Z"
                      fill={attackFx.crit ? '#fef08a' : (getChibi(attackFx.character).slashColor ?? '#ffffff')}
                      stroke="#1c1917"
                      strokeWidth="3"
                    />
                    {(attackFx.character === 'assassin' || attackFx.character === 'pirate') && (
                      <path
                        d="M28 48 Q95 100 158 145 Q90 112 20 72 Z"
                        fill={getChibi(attackFx.character).slashColor ?? '#6ee7b7'}
                        stroke="#1c1917"
                        strokeWidth="2.5"
                      />
                    )}
                  </svg>
                  <div className="fx-dust" />
                </div>
              ) : (
                <div className={`fx-projectile dir-${attackFx.attacker} elem-${attackFx.element}`}>
                  <div className="fx-orb-core" />
                  <div className="fx-orb-ring" />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Countdown Ready Pill OR Floating Bottom-Center Question Card */}
        {phase === 'battle' && countdown > 0 && (
          <div className="arena-ready-pill">Chuẩn bị...</div>
        )}

        {phase === 'battle' && countdown === 0 && q && (
          <section className="arena-quiz-card" aria-label="Câu hỏi trận đấu">
            <div className="arena-quiz-meta">
              <span>
                Câu {qIndex + 1} / {questions.length}
              </span>
              <span className="arena-quiz-badge">{q.badge}</span>
              <span>Đúng: {correctCount}</span>
            </div>

            <div className="arena-quiz-prompt">
              <small>{q.instruction}</small>
              <div className="arena-quiz-word-row">
                <h2 className={q.kind === 'fill-blank' ? 'sentence' : ''}>{q.prompt}</h2>
                {q.speakText && (
                  <button
                    className="arena-speak-btn"
                    onClick={() => speak(q.speakText!)}
                    title="Nghe phát âm"
                    type="button"
                  >
                    <Volume2 size={16} />
                  </button>
                )}
              </div>
              {q.subHint && <p className="arena-quiz-hint">{q.subHint}</p>}
            </div>

            <div className="arena-options-grid">
              {q.options.map((opt, idx) => {
                const isPicked = chosenOpt === opt
                const isAnswer = opt === q.correctAnswer
                let stateClass = ''
                if (locked) {
                  if (isAnswer) stateClass = 'is-correct'
                  else if (isPicked) stateClass = 'is-wrong'
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`arena-opt-btn ${stateClass}`}
                    disabled={locked}
                    onClick={() => handleAnswer(opt, 0)}
                  >
                    <span className="arena-keycap">{idx + 1}</span>
                    <span className="arena-opt-text">{opt}</span>
                    {locked && isAnswer && <Check size={16} className="arena-opt-icon ok" />}
                    {locked && isPicked && !isAnswer && <X size={16} className="arena-opt-icon bad" />}
                  </button>
                )
              })}
            </div>
            {mode === 'duel' && (
              <div className="arena-duel-hint">
                Người 1: phím <b>1–4</b> · Người 2: phím <b>7–0</b>
              </div>
            )}
          </section>
        )}

        {/* Result Modal Floating Over Forest Clearing (matches video 00:20–00:24) */}
        {phase === 'result' && !showReview && (
          <div className="arena-result-card">
            <h2 className={winner === 0 ? 'win' : 'lose'}>
              {winner === 0 ? 'THẮNG' : 'THUA'}
            </h2>
            <span className="arena-result-sub">
              ĐẤU TRÍ 1V1 · {currentDeck.code}
            </span>

            <div className="arena-result-stats">
              <div>
                <strong>
                  {correctCount}/{records.length || MATCH_QUESTIONS}
                </strong>
                <span>Đúng</span>
              </div>
              <div>
                <strong>{formatTimer(elapsedMs)}</strong>
                <span>Thời gian</span>
              </div>
              <div>
                <strong>x{maxCombo}</strong>
                <span>Chuỗi max</span>
              </div>
            </div>

            <p className="arena-result-note">
              {winner === 0
                ? 'Chúc mừng! Điểm của bạn đã được cộng vào Bảng xếp hạng tháng.'
                : 'Cố lên! Xem lại đáp án sai để ghi nhớ sâu hơn nhé.'}
            </p>

            <div className="arena-result-actions">
              <button className="btn" onClick={() => startMatch()}>
                <Swords size={15} />
                <span>Đấu tiếp</span>
              </button>
              <button className="btn btn-outline" onClick={() => setPhase('lobby')}>
                <RotateCcw size={15} />
                <span>Đổi trình độ</span>
              </button>
            </div>
            <button className="arena-review-trigger" onClick={() => setShowReview(true)}>
              <ClipboardList size={15} />
              <span>Xem đáp án ({records.length} câu)</span>
            </button>
          </div>
        )}

        {/* Answer Review Modal */}
        {phase === 'result' && showReview && (
          <div className="arena-review-modal">
            <div className="arena-review-head">
              <h3>Chi tiết đáp án ({correctCount}/{records.length} đúng)</h3>
              <button className="arena-icon-btn" onClick={() => setShowReview(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="arena-review-list">
              {records.map((rec, i) => (
                <div key={i} className={`arena-review-row ${rec.correct ? 'ok' : 'bad'}`}>
                  <div className="arena-review-word">
                    <span className="arena-review-num">{i + 1}</span>
                    <div>
                      <strong>{rec.question.word.en}</strong>
                      {rec.question.word.ipa && <small> {rec.question.word.ipa}</small>}
                      <p>{rec.question.word.vi}</p>
                    </div>
                  </div>
                  <div className="arena-review-right">
                    <span className={`arena-review-pill ${rec.correct ? 'ok' : 'bad'}`}>
                      {rec.correct ? 'Đúng' : `Chọn: ${rec.chosen ?? '—'}`}
                    </span>
                    <button
                      type="button"
                      className="arena-speak-btn"
                      onClick={() => speak(rec.question.word.en)}
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="arena-review-foot">
              <button className="btn" onClick={() => startMatch()}>
                <Swords size={15} />
                <span>Đấu lại ngay</span>
              </button>
              <button className="btn btn-outline" onClick={() => setShowReview(false)}>
                Đóng
              </button>
            </div>
          </div>
        )}

        {/* Bottom Full-Width HP Tug-of-War Bar + Live Timer (signature bar from video!) */}
        <div className="arena-bottom-hud">
          <div className="hud-side left">
            <span className="hud-label">Bạn ({getChibi(selectedChar).name})</span>
            <div className="hud-bar-track">
              <div className="hud-bar-fill player" style={{ width: `${p1Ratio}%` }} />
            </div>
          </div>

          <div className="hud-timer">{formatTimer(elapsedMs)}</div>

          <div className="hud-side right">
            <span className="hud-label">Đối thủ ({getChibi(opponentChar).name})</span>
            <div className="hud-bar-track">
              <div className="hud-bar-fill enemy" style={{ width: `${p2Ratio}%` }} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ==================== RENDER: LOBBY (00:01–00:02 TWO-COLUMN EDITORIAL LAYOUT) ====================
  return (
    <div className="arena-lobby">
      <div className="arena-lobby-main">
        {/* Top Dark-Charcoal Framed Banner (exact look from 00:01) */}
        <header className="lobby-hero-banner">
          <div className="lobby-hero-title">
            <span className="lobby-sword-badge">
              <Swords size={22} />
            </span>
            <div>
              <h1>Đấu trí</h1>
              <p>
                Đối kháng từ vựng tiếng Anh 1-1 với đối thủ cùng trình độ. Trả lời đúng là chém,
                càng nhanh càng đau.
              </p>
            </div>
          </div>
        </header>

        {/* Section 1: Select Level / Vocabulary Deck */}
        <section className="lobby-card">
          <div className="lobby-section-head">
            <h2>Chọn trình độ của bạn</h2>
            <button className="lobby-add-deck-btn" onClick={() => setShowCustomModal(true)}>
              <Plus size={14} />
              <span>Tự nhập bộ từ</span>
            </button>
          </div>

          <div className="lobby-deck-grid">
            {allDecks.map((deck) => {
              const active = deck.id === selectedDeckId
              return (
                <button
                  key={deck.id}
                  type="button"
                  className={`lobby-deck-tile ${active ? 'active' : ''}`}
                  onClick={() => setSelectedDeckId(deck.id)}
                >
                  <strong>{deck.code}</strong>
                  <span>{deck.words.length} từ</span>
                  <small>{deck.title}</small>
                </button>
              )
            })}
          </div>

          {/* Compact Mode & Difficulty Switcher */}
          <div className="lobby-mode-bar">
            <div className="lobby-mode-group">
              <span className="lobby-mini-label">Chế độ:</span>
              <button
                type="button"
                className={`lobby-pill ${mode === 'bot' ? 'active' : ''}`}
                onClick={() => setMode('bot')}
              >
                <Swords size={13} /> Đấu Bot AI
              </button>
              <button
                type="button"
                className={`lobby-pill ${mode === 'duel' ? 'active' : ''}`}
                onClick={() => setMode('duel')}
              >
                <Users size={13} /> Solo 1v1 (1 máy)
              </button>
            </div>

            {mode === 'bot' && (
              <div className="lobby-mode-group">
                <span className="lobby-mini-label">Độ khó:</span>
                {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`lobby-pill ${difficulty === d ? 'active' : ''}`}
                    onClick={() => setDifficulty(d)}
                  >
                    {d === 'easy' ? 'Dễ' : d === 'medium' ? 'Trung bình' : 'Khó'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Choose Chibi Character (14 characters with melee/ranged filter!) */}
        <section className="lobby-card">
          <div className="lobby-section-head">
            <h2>Chọn nhân vật ({CHIBI_ROSTER.length} chiến binh)</h2>
            <div className="lobby-mode-group">
              {(
                [
                  ['all', `Tất cả (${CHIBI_ROSTER.length})`],
                  ['melee', `Cận chiến (${CHIBI_ROSTER.filter((c) => c.style === 'melee').length})`],
                  ['ranged', `Tầm xa (${CHIBI_ROSTER.filter((c) => c.style === 'ranged').length})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`lobby-pill ${charFilter === key ? 'active' : ''}`}
                  onClick={() => setCharFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="lobby-selected-banner">
            <strong>{getChibi(selectedChar).name}</strong>
            <span>· {getChibi(selectedChar).role} · Vũ khí: {getChibi(selectedChar).weapon} · Tuyệt kỹ: <em>{getChibi(selectedChar).skillName}</em></span>
          </div>

          <div className="lobby-char-grid">
            {CHIBI_ROSTER.filter((c) => charFilter === 'all' || c.style === charFilter).map((char) => {
              const active = char.id === selectedChar
              return (
                <button
                  key={char.id}
                  type="button"
                  className={`lobby-char-card ${active ? 'active' : ''}`}
                  onClick={() => setSelectedChar(char.id)}
                  title={`${char.name} — ${char.description}`}
                >
                  <div className="lobby-char-stage">
                    <ChibiSprite id={char.id} pose={active ? 'victory' : 'idle'} size={86} />
                  </div>
                  <div className="lobby-char-name">
                    <span>{char.name}</span>
                    <small>{char.style === 'melee' ? 'Cận chiến' : 'Tầm xa'}</small>
                  </div>
                </button>
              )
            })}
          </div>

          {mode === 'duel' && (
            <div className="lobby-p2-picker">
              <span>Nhân vật Người chơi 2:</span>
              <div className="lobby-p2-pills">
                {CHIBI_ROSTER.map((char) => (
                  <button
                    key={char.id}
                    type="button"
                    className={`lobby-pill ${p2Char === char.id ? 'active' : ''}`}
                    onClick={() => setP2Char(char.id)}
                  >
                    {char.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary Start CTA + Rules Box (exact video flow) */}
          <div className="lobby-start-area">
            <button type="button" className="lobby-find-btn" onClick={() => startMatch()}>
              <Swords size={18} />
              <span>{mode === 'bot' ? 'Tìm đối thủ' : 'Bắt đầu Solo 1v1'}</span>
            </button>
            <p className="lobby-sub-note">
              Đang sẵn sàng với bộ <strong>{currentDeck.code} — {currentDeck.title}</strong> ({currentDeck.words.length} từ vựng).
            </p>
          </div>

          <div className="lobby-rules">
            <h3>Luật chơi</h3>
            <ul>
              <li>
                Mỗi trận gồm <strong>15 câu</strong> kết hợp 4 dạng: <strong>Từ → Nghĩa</strong>,{' '}
                <strong>Nghĩa → Từ</strong>, <strong>Phiên âm IPA</strong> và <strong>Điền từ vào câu</strong>.
              </li>
              <li>
                Trả lời đúng thì nhân vật lập tức tung đòn (cận chiến lao tới chém, Pháp sư bắn phép từ xa). Trả lời càng nhanh sát thương càng lớn; đúng liên tiếp từ 3 câu kích hoạt <strong>Chí mạng / Cuồng nộ</strong>!
              </li>
              <li>
                Hỗ trợ phím số <strong>1, 2, 3, 4</strong> trên bàn phím để phản xạ nhanh nhất.
              </li>
            </ul>
          </div>
        </section>
      </div>

      {/* Right Column: Monthly Leaderboard & Match History (matches 00:01 right card) */}
      <aside className="arena-lobby-side">
        <div className="lobby-card leaderboard-card">
          <div className="lb-tabs">
            <button
              type="button"
              className={sideTab === 'rank' ? 'active' : ''}
              onClick={() => setSideTab('rank')}
            >
              <Trophy size={15} />
              <span>Bảng xếp hạng</span>
            </button>
            <button
              type="button"
              className={sideTab === 'history' ? 'active' : ''}
              onClick={() => setSideTab('history')}
            >
              <History size={15} />
              <span>Lịch sử ({localLogs.length})</span>
            </button>
          </div>

          {sideTab === 'rank' ? (
            <>
              <div className="lb-head">
                <h3>Bảng xếp hạng tháng {new Date().getMonth() + 1}/{new Date().getFullYear()}</h3>
                <p>Thắng trận để tích điểm và leo hạng!</p>
              </div>
              <ol className="lb-list">
                {leaderboard.map((row, idx) => (
                  <li key={`${row.name}-${idx}`} className={row.isMe ? 'is-me' : ''}>
                    <span className={`lb-rank r-${idx + 1}`}>{idx + 1}</span>
                    <div className="lb-info">
                      <strong>
                        {row.name} {row.isMe && <em>(Bạn)</em>}
                      </strong>
                      <small>
                        {row.title} · {row.wins} thắng
                      </small>
                    </div>
                    <span className="lb-points">{row.points}đ</span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <div className="lb-history">
              {localLogs.length === 0 ? (
                <p className="lb-empty">Bạn chưa đấu trận nào. Hãy bấm &ldquo;Tìm đối thủ&rdquo; để bắt đầu!</p>
              ) : (
                localLogs.slice(0, 8).map((item) => (
                  <div key={item.id} className="lb-history-row">
                    <div>
                      <strong>{item.deckCode}</strong> · {item.correct}/{item.total} đúng
                      <small>
                        {getChibi(item.character).name} · {formatTimer(item.elapsedMs)} · {item.date}
                      </small>
                    </div>
                    <span className={`lb-outcome ${item.won ? 'win' : 'lose'}`}>
                      {item.won ? 'THẮNG' : 'THUA'}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </aside>

      {/* Custom Deck Modal */}
      {showCustomModal && (
        <div className="arena-modal-backdrop" onClick={() => setShowCustomModal(false)}>
          <div className="arena-custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="arena-review-head">
              <h3>Tự nhập bộ từ vựng</h3>
              <button className="arena-icon-btn" onClick={() => setShowCustomModal(false)}>
                <X size={16} />
              </button>
            </div>
            <label className="custom-field">
              <span>Tên bộ từ</span>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="Ví dụ: Từ vựng IELTS Writing Task 2"
              />
            </label>
            <label className="custom-field">
              <span>Danh sách từ (mỗi dòng: tiếng Anh - nghĩa tiếng Việt)</span>
              <textarea
                rows={6}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
              />
            </label>
            {customError && <p className="custom-error">{customError}</p>}
            <div className="arena-review-foot">
              <button type="button" className="btn" onClick={handleCreateCustomDeck}>
                Lưu & Chọn bộ này
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setShowCustomModal(false)}>
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
