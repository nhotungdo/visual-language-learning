import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ArrowRight, Check, ChevronRight, Shield, Sparkles, Swords, X, Zap } from 'lucide-react'
import { CharacterContext } from './CharacterContext'
import { CharacterArt } from './CharacterStage'
import { characters, defaultCharacters, getCharacter } from './characterData'
import { playSound } from './soundEffects'
import type { Side } from './types'

const storageKey = 'lexicon.characters.v1'
function loadSelection(): [string, string] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (Array.isArray(saved) && saved.length === 2 && saved.every(id => typeof id === 'string' && characters.some(c => c.id === id))) return [saved[0], saved[1]]
  } catch { /* Storage is optional. */ }
  return [...defaultCharacters]
}

export default function CharacterProvider({ children, onChoose }: { children: ReactNode; onChoose: (side: Side) => void }) {
  const [selected, setSelected] = useState<[string, string]>(loadSelection)
  const [open, setOpen] = useState(false)
  const [side, setSide] = useState<Side>(0)
  const dialog = useRef<HTMLElement>(null)
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(selected)) } catch { /* Storage is optional. */ } }, [selected])
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    dialog.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const keydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); setOpen(false) }
      if (e.key !== 'Tab') return
      const elements = dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled), [tabindex="0"]')
      if (!elements?.length) return
      const first = elements[0], last = elements[elements.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', keydown)
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', keydown); previous?.focus() }
  }, [open])
  function choose(player: Side, id: string) {
    if (!characters.some(c => c.id === id)) return
    setSelected(prev => { const next: [string, string] = [...prev]; next[player] = id; return next })
    onChoose(player); playSound('click')
  }
  const current = getCharacter(selected[side])
  return <CharacterContext.Provider value={{ selected, choose, openPicker: (player = 0) => { setSide(player); setOpen(true) } }}>
    {children}
    {open && <div className="modal-backdrop roster-backdrop" onClick={() => setOpen(false)}><section ref={dialog} tabIndex={-1} className="roster-dialog" role="dialog" aria-modal="true" aria-labelledby="roster-title" onClick={e => e.stopPropagation()}>
      <div className="roster-header"><div><div className="eyebrow"><Sparkles size={12}/> ĐÁNH THỨC CHIẾN BINH CỦA BẠN</div><h2 id="roster-title">Chọn nhân vật<span>12 CHIẾN BINH</span></h2></div><button className="icon-button" aria-label="Đóng chọn nhân vật" onClick={() => setOpen(false)}><X size={21}/></button></div>
      <div className="roster-player-tabs" role="tablist" aria-label="Chọn bên chơi">{([0, 1] as const).map(player => <button role="tab" aria-selected={side === player} aria-controls="roster-panel" id={`roster-tab-${player}`} key={player} className={side === player ? 'active' : ''} onClick={() => setSide(player)}><span className={`roster-side-dot side-${player}`}/><span>{player === 0 ? 'NGƯỜI CHƠI 1' : 'NGƯỜI CHƠI 2 / BOT'}<small>{getCharacter(selected[player]).name}</small></span>{side === player && <Check size={15}/>}</button>)}</div>
      <div className="roster-body" id="roster-panel" role="tabpanel" aria-labelledby={`roster-tab-${side}`}>
        <div className="roster-grid">{characters.map((c, i) => <button key={c.id} aria-label={`Chọn ${c.name}`} aria-pressed={selected[side] === c.id} className={`roster-character ${selected[side] === c.id ? 'chosen' : ''}`} style={{ '--character-color': c.color, '--character-secondary': c.secondary } as CSSProperties} onClick={() => choose(side, c.id)}>
          <span className="roster-card-index">{String(i + 1).padStart(2, '0')}</span>{i >= 2 && <span className="roster-new">MỚI</span>}<div className="roster-card-art"><CharacterArt side={side} characterId={c.id} id={`picker-${i}`}/></div><div className="roster-card-copy"><strong>{c.name}</strong><small>{c.element} <span>·</span> {c.weapon}</small></div>{selected[side] === c.id && <span className="roster-picked"><Check size={12}/></span>}
        </button>)}</div>
        <aside className="roster-detail" style={{ '--character-color': current.color, '--character-secondary': current.secondary } as CSSProperties}>
          <div className="roster-preview" key={current.id}><span className="roster-rank">HẠNG <b>S</b></span><CharacterArt side={side} characterId={current.id} id="detail"/></div>
          <div className="roster-detail-copy"><span className="roster-title-tag">{current.title}</span><h3>{current.name}</h3><div className="roster-tags"><span><Shield size={11}/>{current.element}</span><span><Swords size={11}/>{current.weapon}</span></div><p>{current.description}</p><div className="roster-skill"><Zap size={19}/><div><small>TUYỆT KỸ · 3 CÂU ĐÚNG LIÊN TIẾP</small><strong>{current.skill}</strong></div><b>×2</b></div></div>
        </aside>
      </div>
      <div className="roster-footer"><p><Shield size={14}/> Mọi nhân vật đều có 1.000 HP. Tri thức quyết định người chiến thắng.</p><button className="start-button" onClick={() => side === 0 ? setSide(1) : setOpen(false)}>{side === 0 ? <>Chọn cho đối thủ <ChevronRight size={18}/></> : <>Sẵn sàng chiến đấu <ArrowRight size={18}/></>}</button></div>
    </section></div>}
  </CharacterContext.Provider>
}
