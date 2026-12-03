import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, CircleHelp, Crown, ImagePlus, Keyboard, Shield, Sparkles, Swords, Volume2, VolumeX, X, Zap } from 'lucide-react'
import Lobby from './Lobby'
import BattleArena from './BattleArena'
import ResultModal from './ResultModal'
import CharacterProvider from './CharacterProvider'
import { GameBackendProvider, useBackend } from './BackendContext'
import BackendToolbar from './BackendToolbar'
import { CharacterCloudSync, MatchCloudSync } from './CloudSync'
import { setMuted, unlockAudio } from './soundEffects'
import type { Config, MatchResult, Side } from './types'

function GameApp() {
  const { user } = useBackend()
  const [screen, setScreen] = useState<'lobby' | 'battle' | 'result'>('lobby')
  const [config, setConfig] = useState<Config | null>(null)
  const [result, setResult] = useState<MatchResult | null>(null)
  const [images, setImages] = useState<[string, string]>(['', ''])
  const [muted, updateMuted] = useState(false)
  const [help, setHelp] = useState(false)
  const [uploads, setUploads] = useState(false)
  const [exit, setExit] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [matchId, setMatchId] = useState(0)
  const inputOne = useRef<HTMLInputElement>(null), inputTwo = useRef<HTMLInputElement>(null)
  const imageRefs = useRef(images)
  useEffect(() => { imageRefs.current = images }, [images])
  useEffect(() => () => imageRefs.current.forEach(url => { if (url) URL.revokeObjectURL(url) }), [])
  useEffect(() => { setMuted(muted) }, [muted])
  useEffect(() => { document.title = 'LEXICON — Đấu trường từ vựng'; document.documentElement.lang = 'vi' }, [])
  useEffect(() => {
    const handler = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { setHelp(false); setUploads(false); setExit(false) } }
    window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler)
  }, [])
  function start(next: Config) { unlockAudio(); setConfig(next); setResult(null); setMatchId(id => id + 1); setScreen('battle') }
  function changeImage(side: Side, file?: File) {
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { setUploadError('Vui lòng chọn ảnh PNG, JPG hoặc WebP.'); return }
    if (file.size > 12 * 1024 * 1024) { setUploadError('Vui lòng chọn ảnh nhỏ hơn 12 MB.'); return }
    setUploadError(''); setImages(prev => { const next: [string, string] = [...prev]; if (next[side]) URL.revokeObjectURL(next[side]); next[side] = URL.createObjectURL(file); return next })
  }
  return <CharacterProvider onChoose={side => setImages(prev => { const next: [string, string] = [...prev]; if (next[side]) URL.revokeObjectURL(next[side]); next[side] = ''; return next })}><div className={`game-app ${screen === 'battle' ? 'in-battle' : ''} ${user ? 'has-account' : ''}`}>
    <header className="site-header"><a className="brand" href="#" onClick={e => { e.preventDefault(); if (screen === 'battle') setExit(true); else setScreen('lobby') }} aria-label="Lexicon - Về sảnh chính"><span className="brand-symbol"><Swords size={24}/></span><span>LEXI<span>CON</span><small>VOCABULARY BATTLE ARENA</small></span></a><nav className="main-nav"><button className={screen !== 'result' ? 'nav-active' : ''} onClick={() => screen === 'battle' ? setExit(true) : setScreen('lobby')}><Swords size={15}/> Đấu trường</button><button onClick={() => setHelp(true)}><BookOpen size={15}/> Cách chơi</button><span className="nav-season"><Sparkles size={13}/> Mùa thức tỉnh</span></nav><div className="header-actions"><div className="image-upload-container"><button className={`header-image-button ${uploads ? 'active' : ''}`} onClick={() => setUploads(!uploads)}><ImagePlus size={15}/><span>Đổi ảnh nhân vật</span><ChevronRight size={13}/></button>{uploads && <div className="upload-popover"><strong>Nhân vật của riêng bạn</strong><p>Ảnh PNG trong suốt sẽ đẹp nhất.</p>{([0, 1] as const).map(side => <button key={side} onClick={() => (side === 0 ? inputOne : inputTwo).current?.click()}><ImagePlus size={16}/>{side === 0 ? 'Người chơi 1 · Hiệp sĩ' : 'Người chơi 2 · Hắc lang'}{images[side] && <Check size={14}/>}</button>)}{images.some(Boolean) && <button onClick={() => { images.forEach(url => url && URL.revokeObjectURL(url)); setImages(['', '']) }}>Khôi phục nhân vật gốc</button>}{uploadError && <p className="form-error">{uploadError}</p>}<button className="popover-done" onClick={() => setUploads(false)}>Hoàn tất <Check size={14}/></button></div>}</div><button className="icon-button sound-toggle" aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} onClick={() => { unlockAudio(); updateMuted(!muted) }}>{muted ? <VolumeX size={18}/> : <Volume2 size={18}/>}</button><div className="header-divider"/><span className="player-profile"><span className="profile-avatar"><Shield size={16}/></span><span>Thợ săn mới<small><i/> SẴN SÀNG</small></span></span></div><input ref={inputOne} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={e => { changeImage(0, e.target.files?.[0]); e.target.value = '' }}/><input ref={inputTwo} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={e => { changeImage(1, e.target.files?.[0]); e.target.value = '' }}/></header>
    <div className="app-content">
      {screen !== 'battle' && <BackendToolbar onReview={words => start({ mode: 'bot', difficulty: 'medium', topic: 'review', words })}/>}
      <CharacterCloudSync silent={screen === 'battle'}/>
      {screen === 'lobby' && <Lobby images={images} onStart={start} onHelp={() => setHelp(true)}/>}
      {screen === 'battle' && config && <BattleArena key={matchId} config={config} images={images} paused={help || exit || uploads} onFinish={data => { setResult(data); setScreen('result') }}/>}
      {screen === 'result' && result && config && <><MatchCloudSync key={`save-${matchId}`} result={result} config={config}/><ResultModal result={result} config={config} onRematch={() => start(config)} onReview={words => start({ ...config, topic: 'review', words })} onHome={() => setScreen('lobby')}/></>}
    </div>
    {screen !== 'battle' && <footer className="site-footer"><span><span className="footer-mark">L</span> LEXICON <span className="footer-tagline">Nâng cấp từ vựng. Nâng tầm bản thân.</span></span><span>ĐƯỢC TẠO NÊN CHO NHỮNG NGƯỜI KHÔNG NGỪNG TIẾN BỘ <span className="footer-spark">✦</span></span></footer>}
    {help && <div className="modal-backdrop" onClick={() => setHelp(false)}><section className="dialog help-dialog" role="dialog" aria-modal="true" aria-label="Hướng dẫn chơi" onClick={e => e.stopPropagation()}><button className="dialog-close icon-button" onClick={() => setHelp(false)} aria-label="Đóng hướng dẫn"><X size={20}/></button><div className="dialog-emblem"><Swords size={28}/></div><div className="eyebrow">CẨM NANG THỢ SĂN</div><h2>Biến tri thức thành sức mạnh</h2><p>Chọn nghĩa đúng của từ tiếng Anh trước đối thủ.<br/>Mỗi bên có 1.000 HP. Đưa HP đối thủ về 0 để chiến thắng.</p><div className="help-item"><Keyboard/><div><strong>Ra đòn bằng bàn phím hoặc chuột</strong><p>P1: phím 1, 2, 3, 4 hoặc nhấp đáp án.<br/>P2: phím 7, 8, 9, 0 hoặc các nút P2 dưới đáp án.</p></div></div><div className="help-item"><Zap/><div><strong>Nhanh hơn là mạnh hơn</strong><p>120 sát thương cơ bản + tối đa 80 điểm tốc độ. Trả lời sai sẽ nhận đòn phản công. Hết 10 giây, P1 bị trúng đòn.</p></div></div><div className="help-item"><Crown/><div><strong>Thức tỉnh tuyệt kỹ</strong><p>Đúng 3 câu liên tiếp tự động tung tuyệt kỹ ×2 sát thương. Bị đối thủ ra đòn sẽ ngắt chuỗi combo.</p></div></div><div className="help-item"><BookOpen/><div><strong>Học từ mỗi trận đấu</strong><p>Từ sai được ghi lại cùng IPA và phát âm. Chọn ôn tập để tái đấu tập trung vào những từ đó.</p></div></div><button className="start-button" onClick={() => setHelp(false)}>Đã rõ. Sẵn sàng chiến đấu! <ArrowRight size={18}/></button></section></div>}
    {exit && <div className="modal-backdrop"><section className="dialog exit-dialog" role="dialog" aria-modal="true" aria-label="Rời trận đấu"><div className="dialog-emblem"><ArrowLeft size={25}/></div><h2>Trở về sảnh chính?</h2><p>Trận đấu hiện tại sẽ kết thúc. Bạn có thể bắt đầu một trận mới bất cứ lúc nào.</p><button className="start-button" onClick={() => { setExit(false); setScreen('lobby') }}>Về sảnh chính <ArrowRight size={18}/></button><button className="secondary-button" onClick={() => setExit(false)}>Tiếp tục chiến đấu</button></section></div>}
  </div></CharacterProvider>
}

export default function App() { return <GameBackendProvider><GameApp/></GameBackendProvider> }
