import { useCallback, useEffect, useRef, useState } from 'react'
import { Bot, Flame, Shield, Timer, Zap } from 'lucide-react'
import CharacterStage, { CharacterArt } from './CharacterStage'
import QuestionPanel from './QuestionPanel'
import type { Feedback } from './QuestionPanel'
import { makeQuestion, shuffle } from './vocabData'
import { playSound, speak } from './soundEffects'
import type { Attack, Config, MatchResult, Side, Stats, Word } from './types'
import { useCharacters } from './CharacterContext'
import { getCharacter } from './characterData'

const blankStats = (): Stats => ({ correct: 0, attempts: 0, maxCombo: 0, responseTotal: 0, damage: 0 })
export default function BattleArena({ config, images, onFinish, paused }: { config: Config; images: [string, string]; onFinish: (result: MatchResult) => void; paused: boolean }) {
  const { selected } = useCharacters()
  const [deck, setDeck] = useState(() => shuffle(config.words))
  const [round, setRound] = useState(0)
  const [hp, setHp] = useState<[number, number]>([1000, 1000])
  const [combo, setCombo] = useState<[number, number]>([0, 0])
  const [stats, setStats] = useState<[Stats, Stats]>(() => [blankStats(), blankStats()])
  const [missed, setMissed] = useState<Word[]>([])
  const [remaining, setRemaining] = useState(10)
  const [attack, setAttack] = useState<Attack | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [options, setOptions] = useState(() => makeQuestion(deck[0], config.words))
  const word = deck[round % deck.length]
  const locked = useRef(false)
  const elapsed = useRef(0)
  const resolver = useRef<(side: Side, index: number, timeout?: boolean) => void>(() => {})
  const resolvingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const finished = useRef(false)

  const answer = useCallback((side: Side, index: number, timeout = false) => {
    if (locked.current || paused || finished.current) return
    locked.current = true
    const correctIndex = options.indexOf(word.vi)
    const correct = !timeout && index === correctIndex
    const scorer: Side = correct ? side : side === 0 ? 1 : 0
    const target: Side = scorer === 0 ? 1 : 0
    const newCombo: [number, number] = [...combo]
    newCombo[correct ? scorer : side] = correct ? combo[scorer] + 1 : 0
    if (correct) newCombo[target] = 0
    const ultimate = correct && newCombo[scorer] === 3
    const damage = (120 + Math.round(Math.max(0, 10 - elapsed.current) * 8)) * (ultimate ? 2 : 1)
    const actualDamage = Math.min(hp[target], damage)
    const nextHp: [number, number] = [...hp]; nextHp[target] = Math.max(0, hp[target] - damage)
    const nextStats: [Stats, Stats] = [{ ...stats[0] }, { ...stats[1] }]
    if (!timeout) nextStats[side].attempts++
    else nextStats[0].attempts++
    if (correct) { nextStats[side].correct++; nextStats[side].responseTotal += elapsed.current; nextStats[side].maxCombo = Math.max(nextStats[side].maxCombo, newCombo[side]) }
    nextStats[scorer].damage += actualDamage
    const nextMissed = (!correct && (side === 0 || config.mode === 'duel') && !missed.some(w => w.en === word.en)) ? [...missed, word] : missed
    setMissed(nextMissed); setStats(nextStats); setHp(nextHp)
    setCombo(ultimate ? newCombo.map((v, i) => i === scorer ? 0 : v) as [number, number] : newCombo)
    setFeedback({ selected: timeout ? -1 : index, correct: correctIndex, side, timeout })
    setAttack({ id: Date.now(), side: scorer, damage, ultimate })
    playSound(ultimate ? 'ultimate' : correct ? 'slash' : 'hit')
    resolvingTimer.current = setTimeout(() => {
      if (nextHp[target] === 0) {
        finished.current = true
        playSound('victory')
        onFinish({ winner: scorer, stats: nextStats, missed: nextMissed, rounds: round + 1 })
      } else {
        const nextRound = round + 1
        let nextDeck = deck
        if (nextRound % deck.length === 0) { nextDeck = shuffle(config.words); setDeck(nextDeck) }
        setOptions(makeQuestion(nextDeck[nextRound % nextDeck.length], config.words))
        setRound(nextRound); setFeedback(null); setAttack(null); setRemaining(10)
        elapsed.current = 0; locked.current = false
      }
    }, ultimate ? 1900 : 1400)
  }, [paused, options, word, combo, hp, stats, config, missed, onFinish, round, deck])

  useEffect(() => { resolver.current = answer }, [answer])
  useEffect(() => () => { clearTimeout(resolvingTimer.current); window.speechSynthesis?.cancel() }, [])
  useEffect(() => {
    const timer = setTimeout(() => speak(word.en), 250)
    return () => clearTimeout(timer)
  }, [round, word.en])
  useEffect(() => {
    if (paused || feedback) return
    const botTime = { easy: 6 + Math.random() * 2, medium: 4 + Math.random() * 2, hard: 2 + Math.random() }[config.difficulty]
    const botAccuracy = { easy: .48, medium: .73, hard: .92 }[config.difficulty]
    let botAttempted = false
    let last = performance.now()
    const timer = setInterval(() => {
      const now = performance.now()
      elapsed.current += Math.min((now - last) / 1000, .2); last = now
      setRemaining(Math.max(0, 10 - elapsed.current))
      if (config.mode === 'bot' && !botAttempted && elapsed.current >= botTime) {
        botAttempted = true
        const correct = options.indexOf(word.vi)
        const choice = Math.random() < botAccuracy ? correct : (correct + 1 + Math.floor(Math.random() * 3)) % 4
        resolver.current(1, choice)
      } else if (elapsed.current >= 10) resolver.current(0, -1, true)
    }, 50)
    return () => clearInterval(timer)
  }, [round, paused, feedback, config.difficulty, config.mode, options, word.vi])
  useEffect(() => {
    function keyDown(e: KeyboardEvent) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      const p1 = ['1', '2', '3', '4'].indexOf(e.key)
      const p2 = ['7', '8', '9', '0'].indexOf(e.key)
      if (p1 >= 0) { e.preventDefault(); resolver.current(0, p1) }
      if (p2 >= 0 && config.mode === 'duel') { e.preventDefault(); resolver.current(1, p2) }
    }
    window.addEventListener('keydown', keyDown)
    return () => window.removeEventListener('keydown', keyDown)
  }, [config.mode])
  return <main className="battle page-enter">
    <div className="battle-heading"><span><span className="live-dot"/> TRẬN ĐẤU ĐANG DIỄN RA</span><span>{config.mode === 'bot' ? 'NGƯỜI ĐẤU VỚI MÁY' : 'SOLO 1V1'} <b> / </b> {config.words.length} TỪ VỰNG</span></div>
    <div className="battle-field">
      <CharacterStage images={images} attack={attack} compact/>
      <div className="battle-hud">
        {([0, 1] as const).map(side => <div className={`player-hud hud-${side}`} key={side}>
          <div className="hud-avatar">{images[side] ? <img src={images[side]} alt="Ảnh nhân vật"/> : <CharacterArt side={side} id={`avatar-${side}`}/>}</div>
          <div className="hud-info"><div className="hud-player"><span title={getCharacter(selected[side]).name}>{side === 0 ? <Shield size={12}/> : <Bot size={12}/>} {side === 0 ? 'P1' : config.mode === 'bot' ? 'BOT' : 'P2'} · {getCharacter(selected[side]).name.toUpperCase()}</span><strong>{hp[side]} <small>/ 1000 HP</small></strong></div>
          <div className="health-track"><div style={{width: `${hp[side] / 10}%`}}/></div><div className="rage-row"><Flame size={12}/><div className="rage-track"><div style={{width: `${combo[side] / 3 * 100}%`}}/></div><span>{combo[side]}/3</span><Zap size={12}/></div></div>
        </div>)}
        <div className={`battle-timer ${remaining <= 3 && !feedback ? 'urgent' : ''}`}><span>VS</span><div><Timer size={16}/><strong>{Math.ceil(remaining).toString().padStart(2, '0')}<small>s</small></strong></div></div>
      </div>
      <div className="battle-combos"><span>{combo[0] > 0 && <><Zap size={15}/> COMBO ×{combo[0]}</>}</span><span>{combo[1] > 0 && <><Flame size={15}/> COMBO ×{combo[1]}</>}</span></div>
      <QuestionPanel word={word} options={options} mode={config.mode} round={round} feedback={feedback} onAnswer={answer}/>
    </div>
  </main>
}
