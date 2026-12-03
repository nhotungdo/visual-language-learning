import { useState } from 'react'
import { ArrowRight, Bot, Check, ChevronDown, ChevronRight, CircleHelp, Crosshair, Flame, GraduationCap, Keyboard, Plus, Shield, Sparkles, Swords, Target, Trophy, Users, Volume2, X, Zap } from 'lucide-react'
import CharacterStage from './CharacterStage'
import { useBackend } from './BackendContext'
import { apiMessage, arenaApi } from './arenaApi'
import type { Config, Difficulty, Mode, Word } from './types'
import { useCharacters } from './CharacterContext'
import { getCharacter } from './characterData'

export default function Lobby({ images, onStart, onHelp }: { images: [string, string]; onStart: (config: Config) => void; onHelp: () => void }) {
  const { selected: selectedCharacters, openPicker } = useCharacters()
  const { decks: topics, user, reloadDecks, addDeck } = useBackend()
  const [mode, setMode] = useState<Mode>('bot')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [topic, setTopic] = useState('personality')
  const [custom, setCustom] = useState<Word[]>([])
  const [modal, setModal] = useState(false)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveToAccount, setSaveToAccount] = useState(true)
  const [deckName, setDeckName] = useState('Bộ từ của tôi')
  const activeTopic = topic === 'custom' || topics.some(t => t.id === topic) ? topic : 'personality'
  const selected = activeTopic === 'custom' ? undefined : topics.find(t => t.id === activeTopic) ?? topics[0]
  const currentWords = topic === 'custom' ? custom : selected!.words
  async function saveCustom() {
    const lines = input.split('\n').filter(l => l.trim())
    if (lines.length > 200) { setError('Mỗi bộ từ hỗ trợ tối đa 200 cặp từ.'); return }
    const parsed: Word[] = []
    for (const [i, line] of lines.entries()) {
      const match = line.match(/^\s*(.+?)\s+[-–—]\s+(.+?)\s*$/)
      if (!match) { setError(`Dòng ${i + 1} chưa đúng định dạng English - Tiếng Việt.`); return }
      if (match[1].length > 60 || match[2].length > 100) { setError(`Dòng ${i + 1} quá dài. Hãy nhập một từ hoặc cụm từ ngắn.`); return }
      if (!parsed.some(w => w.en.toLowerCase() === match[1].toLowerCase())) parsed.push({ en: match[1], vi: match[2], ipa: 'Từ vựng tự nhập' })
    }
    if (parsed.length < 4) { setError('Hãy nhập ít nhất 4 cặp từ khác nhau để bắt đầu.'); return }
    setSaving(true); setError('')
    try {
      if (user && saveToAccount) {
        if (!deckName.trim()) { setError('Hãy đặt tên cho bộ từ.'); return }
        const saved = await arenaApi.saveDeck(deckName.trim(), parsed)
        addDeck(saved); setTopic(saved.id)
      } else { setCustom(parsed); setTopic('custom') }
      setModal(false)
    } catch (err) { setError(apiMessage(err)) } finally { setSaving(false) }
  }
  return <main className="lobby page-enter">
    <section className="page-heading"><div><div className="eyebrow"><span/> HỌC TỪ VỰNG. THỨC TỈNH SỨC MẠNH.</div><h1>ĐẤU TRƯỜNG <span>TỪ VỰNG</span><span className="heading-period">.</span></h1><p>Mỗi từ bạn biết là một đòn đánh. Mỗi trận chiến là một bước tiến.</p></div><button className="help-link" onClick={onHelp}><CircleHelp size={16}/> Hướng dẫn chơi <ArrowRight size={14}/></button></section>
    <div className="lobby-roster-bar"><div><span className="roster-bar-icon"><Users size={18}/></span><span><strong>12 chiến binh. Một đấu trường.</strong><small>Khám phá 10 nhân vật mới với vũ khí và tuyệt kỹ riêng.</small></span><span className="roster-bar-badge">+10 MỚI</span></div><button onClick={() => openPicker(0)}>Chọn nhân vật <ArrowRight size={15}/></button></div>
    <div className="lobby-grid">
      <section className="hero-card"><CharacterStage images={images}/><div className="hero-footer"><div><span className="tiny-icon"><Swords size={16}/></span><span>1 ĐẤU 1 <b>•</b> THỜI GIAN THỰC</span></div><span><span className="live-dot"/> Sẵn sàng khai chiến</span></div><div className="lobby-character-actions">{([0, 1] as const).map(side => <button key={side} onClick={() => openPicker(side)}><span>P{side + 1}</span>{getCharacter(selectedCharacters[side]).name}<ChevronRight size={13}/></button>)}</div></section>
      <aside className="setup-card">
        <div className="setup-title"><div><Crosshair size={18}/><h2>Thiết lập trận đấu</h2></div><span>01 / 03</span></div>
        <div className="setting-section"><label><span className="step">01</span> CHỌN CHẾ ĐỘ</label><div className="mode-grid"><button className={`mode-card ${mode === 'bot' ? 'selected' : ''}`} onClick={() => setMode('bot')}><Bot size={25}/><strong>Đấu với Bot</strong><small>Luyện tập một mình</small>{mode === 'bot' && <span className="selected-check"><Check size={10}/></span>}</button><button className={`mode-card ${mode === 'duel' ? 'selected' : ''}`} onClick={() => setMode('duel')}><Users size={25}/><strong>Solo 1v1</strong><small>2 người · 1 thiết bị</small>{mode === 'duel' && <span className="selected-check"><Check size={10}/></span>}</button></div></div>
        <div className={`setting-section difficulty-section ${mode === 'duel' ? 'duel-info' : ''}`}><label><span className="step">02</span> {mode === 'bot' ? 'ĐỘ KHÓ CỦA BOT' : 'PHÍM ĐIỀU KHIỂN'}</label>{mode === 'bot' ? <><div className="difficulty-options">{([['easy', 'Dễ'], ['medium', 'Trung bình'], ['hard', 'Khó']] as const).map(([key, text], i) => <button key={key} className={difficulty === key ? 'active' : ''} onClick={() => setDifficulty(key)}><span className="difficulty-bars">{Array.from({length: 3}, (_, j) => <i key={j} className={j <= i ? 'lit' : ''}/>)}</span>{text}</button>)}</div><p className="setting-note"><Sparkles size={12}/>{difficulty === 'easy' ? 'Khởi động nhẹ nhàng. Bot phản ứng sau 6–8 giây.' : difficulty === 'medium' ? 'Thử thách vừa sức. Bot phản ứng sau 4–6 giây.' : 'Thử thách thực sự. Bot phản ứng sau 2–3 giây.'}</p></> : <div className="duel-keys"><span><i/> P1 <kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><kbd>4</kbd></span><span><i/> P2 <kbd>7</kbd><kbd>8</kbd><kbd>9</kbd><kbd>0</kbd></span></div>}</div>
        <div className="setting-section topic-section"><label><span className="step">03</span> BỘ TỪ VỰNG <span className="word-count">{currentWords.length} TỪ</span></label><div className="topic-select"><GraduationCap size={19}/><select aria-label="Chọn chủ đề từ vựng" value={activeTopic} onChange={e => setTopic(e.target.value)}>{topics.map(t => <option key={t.id} value={t.id}>{t.isCustom ? '★ ' : ''}{t.title}</option>)}{custom.length > 0 && <option value="custom">Bộ từ của bạn (phiên này)</option>}</select><ChevronDown size={15}/></div><div className="topic-meta"><span>{selected?.level ?? 'TÙY CHỈNH'}</span><small>{selected?.subtitle ?? 'Kiến thức của bạn, trận chiến của bạn'}</small></div><button className="custom-button" onClick={() => { setError(''); setModal(true) }}><Plus size={15}/> Tự nhập bộ từ <ChevronRight size={14}/></button>{selected?.isCustom && <button className="delete-deck-button" disabled={saving} onClick={async () => { setSaving(true); setError(''); try { await arenaApi.deleteDeck(selected.id); setTopic('personality'); await reloadDecks() } catch (err) { setError(apiMessage(err)) } finally { setSaving(false) } }}>Xóa bộ từ đang chọn</button>}{error && !modal && <p className="form-error" role="alert">{error}</p>}</div>
        <button className="start-button" onClick={() => onStart({ mode, difficulty, topic: activeTopic, words: currentWords })}><Swords size={21}/><span>BẮT ĐẦU CHIẾN ĐẤU<small>Thức tỉnh sức mạnh tri thức</small></span><ArrowRight size={20}/></button>
        <p className="start-note"><Shield size={12}/> Không cần đăng nhập · Chơi ngay, học ngay</p>
      </aside>
    </div>
    <section className="features-grid"><div className="feature"><span className="feature-icon cyan"><Zap/></span><div><h3>Tốc độ là lợi thế</h3><p>Trả lời càng nhanh, sát thương càng lớn.</p></div><span className="feature-number">01</span></div><div className="feature"><span className="feature-icon purple"><Flame/></span><div><h3>Combo & Tuyệt kỹ</h3><p>Đúng 3 câu liên tiếp. Bùng nổ sức mạnh ×2.</p></div><span className="feature-number">02</span></div><div className="feature"><span className="feature-icon gold"><GraduationCap/></span><div><h3>Chiến đấu để ghi nhớ</h3><p>Ôn lại từ sai. Mạnh hơn sau mỗi trận đấu.</p></div><span className="feature-number">03</span></div></section>
    <div className="lobby-bottom"><span><Keyboard size={14}/> Bàn phím hoặc chuột <b>·</b> <Volume2 size={13}/> Phát âm tiếng Anh</span><span><Target size={13}/> 45 từ vựng <b>·</b> 3 chủ đề <b>·</b> Vô hạn thử thách <Trophy size={13}/></span></div>
    {modal && <div className="modal-backdrop" onClick={() => { if (!saving) setModal(false) }}><section className="dialog custom-dialog" role="dialog" aria-modal="true" aria-label="Tự nhập bộ từ" onClick={e => e.stopPropagation()}><button className="dialog-close icon-button" aria-label="Đóng" disabled={saving} onClick={() => setModal(false)}><X size={20}/></button><div className="dialog-emblem"><GraduationCap size={28}/></div><h2>Tạo bộ từ của bạn</h2><p>Mỗi dòng một cặp <strong>English - Tiếng Việt</strong>.<br/>Nhập 4–200 từ khác nhau để bắt đầu.</p>{user ? <div className="deck-save-options"><label className="save-deck-check"><input type="checkbox" checked={saveToAccount} onChange={e => setSaveToAccount(e.target.checked)} disabled={saving}/> Lưu bộ từ vào tài khoản</label>{saveToAccount && <label className="deck-name-label">Tên bộ từ<input aria-label="Tên bộ từ" value={deckName} onChange={e => setDeckName(e.target.value)} maxLength={80} disabled={saving}/></label>}</div> : <p className="deck-guest-note">Đăng nhập để lưu bộ từ cho những lần chơi sau.</p>}<textarea autoFocus value={input} disabled={saving} onChange={e => setInput(e.target.value)} placeholder={'courageous - Dũng cảm\nconfident - Tự tin\ncreative - Sáng tạo\npatient - Kiên nhẫn'} rows={8} aria-label="Danh sách từ vựng"/>{error && <p className="form-error" role="alert">{error}</p>}<button className="start-button" disabled={saving} onClick={() => void saveCustom()}><Check size={18}/> {saving ? 'Đang lưu bộ từ…' : 'Sử dụng bộ từ này'} <ArrowRight size={18}/></button></section></div>}
  </main>
}
