import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Cloud, CloudOff, History, LoaderCircle, LogIn, LogOut, RefreshCw, Swords, UserRound, Volume2, X } from 'lucide-react'
import { useBackend } from './BackendContext'
import { apiMessage, arenaApi } from './arenaApi'
import type { HistoryPage, ReviewWord } from './arenaApi'
import { getCharacter } from './characterData'
import { speak } from './soundEffects'
import type { Word } from './types'

export default function BackendToolbar({ onReview }: { onReview: (words: Word[]) => void }) {
  const { user, connection, authenticate, logout, reloadDecks } = useBackend()
  const [modal, setModal] = useState<'auth' | 'history' | null>(null)
  const [register, setRegister] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [history, setHistory] = useState<HistoryPage | null>(null)
  const [review, setReview] = useState<ReviewWord[]>([])
  const [tab, setTab] = useState<'history' | 'review'>('history')
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    if (!modal) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape' && !busy) setModal(null) }
    window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler)
  }, [modal, busy])
  useEffect(() => {
    setHistory(null); setReview([]); setError('')
    if (modal !== 'history' || !user) return
    let active = true
    setBusy(true)
    Promise.all([arenaApi.history(page), arenaApi.review()]).then(([matches, words]) => { if (active) { setHistory(matches); setReview(words) } }).catch(err => { if (active) setError(apiMessage(err)) }).finally(() => { if (active) setBusy(false) })
    return () => { active = false }
  }, [modal, user?.id, page, retry])
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = new FormData(e.currentTarget)
    setBusy(true); setError('')
    try { await authenticate(String(form.get('email')).trim(), String(form.get('password')), register ? String(form.get('name')).trim() : undefined); setModal(null) } catch (err) { setError(apiMessage(err)) } finally { setBusy(false) }
  }
  function openAuth() { setError(''); setRegister(false); setModal('auth') }
  return <>
    <div className="backend-toolbar"><div className={`connection-badge connection-${connection}`}>{connection === 'loading' ? <LoaderCircle size={13} className="spin"/> : connection === 'online' ? <Cloud size={14}/> : <CloudOff size={14}/>}<span>{connection === 'loading' ? 'Đang kết nối máy chủ…' : connection === 'online' ? 'Dữ liệu từ máy chủ' : 'Đang dùng bộ từ có sẵn'}</span>{connection === 'offline' && <button aria-label="Kết nối lại máy chủ" onClick={() => void reloadDecks()}><RefreshCw size={12}/></button>}</div><div className="backend-account-actions">{user ? <><span className="account-name"><UserRound size={13}/>{user.fullName || user.email}</span><button onClick={() => { setPage(1); setTab('history'); setModal('history') }}><History size={14}/> Lịch sử & Ôn tập</button><button onClick={() => { logout(); setModal(null) }} aria-label="Đăng xuất" title="Đăng xuất"><LogOut size={14}/></button></> : <button className="account-login-button" onClick={openAuth}><LogIn size={14}/> Đăng nhập / Đăng ký</button>}</div></div>
    {modal && <div className="modal-backdrop" onClick={() => { if (!busy) setModal(null) }}><section className={`dialog ${modal === 'history' ? 'history-dialog' : 'account-dialog'}`} role="dialog" aria-modal="true" aria-label={modal === 'auth' ? 'Tài khoản đấu trường' : 'Lịch sử và ôn tập'} onClick={e => e.stopPropagation()}><button className="dialog-close icon-button" aria-label="Đóng tài khoản" disabled={busy} onClick={() => setModal(null)}><X size={20}/></button>
      {modal === 'auth' ? <><div className="dialog-emblem"><UserRound size={26}/></div><div className="eyebrow">HỒ SƠ THỢ SĂN</div><h2>{register ? 'Tạo tài khoản của anh' : 'Chào mừng trở lại'}</h2><p>Lưu bộ từ, nhân vật và kết quả trận đấu.<br/>Tiếp tục ôn tập trên bất kỳ thiết bị nào.</p><form onSubmit={submit} className="account-form">{register && <label>Tên hiển thị<input name="name" autoComplete="name" required minLength={1} maxLength={80} placeholder="Tên thợ săn" disabled={busy}/></label>}<label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="email@example.com" disabled={busy}/></label><label>Mật khẩu<input name="password" type="password" autoComplete={register ? 'new-password' : 'current-password'} minLength={register ? 6 : undefined} maxLength={200} required placeholder={register ? 'Ít nhất 6 ký tự' : 'Mật khẩu của anh'} disabled={busy}/></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="start-button" type="submit" disabled={busy}>{busy ? <LoaderCircle size={17} className="spin"/> : <LogIn size={17}/>} {busy ? 'Đang xử lý…' : register ? 'Tạo tài khoản' : 'Đăng nhập'} <ArrowRight size={17}/></button></form><button className="auth-switch" disabled={busy} onClick={() => { setRegister(!register); setError('') }}>{register ? 'Đã có tài khoản? Đăng nhập' : 'Chưa có tài khoản? Đăng ký ngay'}</button></> : <><div className="eyebrow">HÀNH TRÌNH THỨC TỈNH</div><h2>Lịch sử & Sổ tay ôn tập</h2><div className="history-tabs"><button className={tab === 'history' ? 'active' : ''} onClick={() => setTab('history')}><History size={15}/> Trận đấu {history && `(${history.total})`}</button><button className={tab === 'review' ? 'active' : ''} onClick={() => setTab('review')}><BookOpen size={15}/> Từ cần ôn ({review.length})</button></div>
        {busy ? <div className="backend-empty"><LoaderCircle size={23} className="spin"/> Đang tải dữ liệu…</div> : error ? <div className="backend-empty"><CloudOff size={25}/><p className="form-error" role="alert">{error}</p><button className="secondary-button" onClick={() => setRetry(n => n + 1)}><RefreshCw size={14}/> Thử lại</button></div> : tab === 'history' ? <>{history?.items.length ? <div className="history-list">{history.items.map(entry => { const r = entry.result, s = r.stats[0]; return <article key={entry.id} className="history-match"><span className={`history-outcome ${r.winner === 0 ? 'win' : 'loss'}`}>{r.mode === 'duel' ? `P${r.winner + 1} THẮNG` : r.winner === 0 ? 'THẮNG' : 'THUA'}</span><div><strong>{getCharacter(r.characters[0]).name} <Swords size={11}/> {getCharacter(r.characters[1]).name}</strong><small>{new Date(entry.createdAt).toLocaleString('vi-VN')} · {r.rounds} lượt · {r.mode === 'bot' ? 'Đấu Bot' : 'Solo 1v1'}</small><p>Chính xác {s.attempts ? Math.round(s.correct / s.attempts * 100) : 0}% · Combo ×{s.maxCombo} · {s.damage} sát thương</p></div>{r.missed.length > 0 && <button className="history-review-button" onClick={() => { setModal(null); onReview(r.missed) }}><BookOpen size={13}/> Ôn {r.missed.length} từ</button>}</article> })}</div> : <div className="backend-empty"><Swords size={27}/><p>Chưa có trận đấu được lưu. Hãy bắt đầu trận đầu tiên!</p></div>}{history && history.total > 10 && <div className="history-pagination"><button disabled={page <= 1} onClick={() => setPage(p => p - 1)}><ArrowLeft size={14}/> Trước</button><span>{page} / {Math.ceil(history.total / 10)}</span><button disabled={page * 10 >= history.total} onClick={() => setPage(p => p + 1)}>Sau <ArrowRight size={14}/></button></div>}</> : <>{review.length ? <><p className="review-explainer">Các từ sai trong 200 trận gần nhất, ưu tiên từ anh hay nhầm.</p><div className="history-words">{review.map(w => <div className="review-word" key={w.en}><strong>{w.en}<small>Sai {w.count} lần</small></strong><span>{w.ipa}</span><p>{w.vi}</p><button className="icon-button" aria-label={`Nghe ${w.en}`} onClick={() => speak(w.en)}><Volume2 size={16}/></button></div>)}</div><button className="start-button" onClick={() => { setModal(null); onReview(review.map(({ en, vi, ipa }) => ({ en, vi, ipa }))) }}><BookOpen size={17}/> Ôn tập {review.length} từ này <ArrowRight size={17}/></button></> : <div className="backend-empty"><Check size={27}/><p>Chưa có từ sai cần ôn. Tiếp tục giữ vững phong độ!</p></div>}</>}
      </>}
    </section></div>}
  </>
}
