import { useState } from 'react'
import { Check, Eye, RotateCcw, X } from 'lucide-react'
import { GRAMMAR_EXERCISES } from '../../data/grammar/exercises'

const TABS = [
  { id: 'verbConjugation', code: '7.1', label: 'Chia động từ' },
  { id: 'sentenceRewrite', code: '7.2', label: 'Viết lại câu' },
  { id: 'multipleChoice', code: '7.3', label: 'Trắc nghiệm' },
  { id: 'errorCorrection', code: '7.4', label: 'Tìm lỗi sai' },
  { id: 'wordOrder', code: '7.5', label: 'Sắp xếp từ' },
]

function normalizeAnswer(str) {
  return (str || '')
    .trim()
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ')
}

export default function GrammarExercises() {
  const [activeTab, setActiveTab] = useState('verbConjugation')

  // 7.1 Verb conjugation state
  const [vcInputs, setVcInputs] = useState({})
  const [vcChecked, setVcChecked] = useState({})

  // 7.2 Sentence rewrite state
  const [rwInputs, setRwInputs] = useState({})
  const [rwChecked, setRwChecked] = useState({})
  const [rwHints, setRwHints] = useState({})

  // 7.3 Multiple choice state
  const [mcPicked, setMcPicked] = useState({})

  // 7.4 Error correction state
  const [ecPicked, setEcPicked] = useState({})

  // 7.5 Word order state: map id -> array of token indices selected
  const [woPicked, setWoPicked] = useState({})
  const [woChecked, setWoChecked] = useState({})

  const resetActiveTab = () => {
    if (activeTab === 'verbConjugation') {
      setVcInputs({})
      setVcChecked({})
    } else if (activeTab === 'sentenceRewrite') {
      setRwInputs({})
      setRwChecked({})
      setRwHints({})
    } else if (activeTab === 'multipleChoice') {
      setMcPicked({})
    } else if (activeTab === 'errorCorrection') {
      setEcPicked({})
    } else if (activeTab === 'wordOrder') {
      setWoPicked({})
      setWoChecked({})
    }
  }

  const currentSet = GRAMMAR_EXERCISES[activeTab]

  // Compute score for active tab
  const getScore = () => {
    if (activeTab === 'verbConjugation') {
      const items = GRAMMAR_EXERCISES.verbConjugation.items
      const correct = items.filter((it) => vcChecked[it.id] === true).length
      const done = Object.keys(vcChecked).length
      return { correct, done, total: items.length }
    }
    if (activeTab === 'sentenceRewrite') {
      const items = GRAMMAR_EXERCISES.sentenceRewrite.items
      const correct = items.filter((it) => rwChecked[it.id] === true).length
      const done = Object.keys(rwChecked).length
      return { correct, done, total: items.length }
    }
    if (activeTab === 'multipleChoice') {
      const items = GRAMMAR_EXERCISES.multipleChoice.items
      const correct = items.filter((it) => mcPicked[it.id] === it.correct).length
      const done = Object.keys(mcPicked).length
      return { correct, done, total: items.length }
    }
    if (activeTab === 'errorCorrection') {
      const items = GRAMMAR_EXERCISES.errorCorrection.items
      const correct = items.filter((it) => ecPicked[it.id] === it.wrongKey).length
      const done = Object.keys(ecPicked).length
      return { correct, done, total: items.length }
    }
    const items = GRAMMAR_EXERCISES.wordOrder.items
    const correct = items.filter((it) => woChecked[it.id] === true).length
    const done = Object.keys(woChecked).length
    return { correct, done, total: items.length }
  }

  const score = getScore()

  const checkVerb = (item) => {
    const val = normalizeAnswer(vcInputs[item.id])
    const ok = item.answers.some((a) => normalizeAnswer(a) === val)
    setVcChecked((p) => ({ ...p, [item.id]: ok }))
  }

  const checkRewrite = (item) => {
    const val = normalizeAnswer(rwInputs[item.id] ?? item.starter)
    const ok = item.answers.some((a) => normalizeAnswer(a) === val)
    setRwChecked((p) => ({ ...p, [item.id]: ok }))
  }

  const toggleWordToken = (itemId, tokenIdx) => {
    if (woChecked[itemId] !== undefined) return
    setWoPicked((prev) => {
      const cur = prev[itemId] || []
      if (cur.includes(tokenIdx)) {
        return { ...prev, [itemId]: cur.filter((i) => i !== tokenIdx) }
      }
      return { ...prev, [itemId]: [...cur, tokenIdx] }
    })
  }

  const checkWordOrder = (item) => {
    const indices = woPicked[item.id] || []
    const built = indices.map((i) => item.tokens[i]).join(' ')
    const ok = normalizeAnswer(built) === normalizeAnswer(item.answer)
    setWoChecked((p) => ({ ...p, [item.id]: ok }))
  }

  return (
    <div className="gm-section">
      <header className="gm-section-header">
        <span className="gm-section-num">PHẦN 7</span>
        <h2>Bài tập ôn luyện ngữ pháp tiếng Anh cơ bản</h2>
        <p>Thực hành đầy đủ 5 dạng bài tập kinh điển có chấm điểm tức thì và giải thích chi tiết từng câu.</p>
      </header>

      {/* 5 Exercise Type Tabs */}
      <div className="gm-subtabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={activeTab === t.id ? 'active' : ''}
            onClick={() => setActiveTab(t.id)}
          >
            <strong>{t.code}</strong> {t.label}
          </button>
        ))}
      </div>

      {/* Score + Reset bar */}
      <div className="gm-ex-toolbar">
        <div>
          <h3>
            {currentSet.code}. {currentSet.title}
          </h3>
          <p>{currentSet.instruction}</p>
        </div>
        <div className="gm-ex-stats">
          <span className="gm-score-pill">
            Đúng: <strong>{score.correct}/{score.total}</strong> (đã làm {score.done})
          </span>
          <button type="button" className="btn btn-outline gm-btn-sm" onClick={resetActiveTab}>
            <RotateCcw size={14} /> Làm lại
          </button>
        </div>
      </div>

      {/* 7.1 Verb Conjugation */}
      {activeTab === 'verbConjugation' && (
        <div className="gm-ex-list">
          {GRAMMAR_EXERCISES.verbConjugation.items.map((item, idx) => {
            const state = vcChecked[item.id]
            return (
              <div key={item.id} className={`gm-ex-card ${state === true ? 'ok' : state === false ? 'bad' : ''}`}>
                <div className="gm-ex-q">
                  <span className="gm-ex-num">{idx + 1}</span>
                  <div className="gm-fill-line">
                    <span>{item.before}</span>
                    <input
                      type="text"
                      className="gm-inline-input"
                      value={vcInputs[item.id] || ''}
                      placeholder={`(${item.verb})`}
                      onChange={(e) => {
                        setVcInputs((p) => ({ ...p, [item.id]: e.target.value }))
                        if (vcChecked[item.id] !== undefined) {
                          setVcChecked((p) => {
                            const next = { ...p }
                            delete next[item.id]
                            return next
                          })
                        }
                      }}
                      onKeyDown={(e) => e.key === 'Enter' && checkVerb(item)}
                    />
                    <span className="gm-verb-cue">({item.verb})</span>
                    <span>{item.after}</span>
                  </div>
                </div>
                <div className="gm-ex-actions">
                  <button type="button" className="btn gm-btn-sm" onClick={() => checkVerb(item)}>
                    Kiểm tra
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline gm-btn-sm"
                    onClick={() => {
                      setVcInputs((p) => ({ ...p, [item.id]: item.answers[0] }))
                      setVcChecked((p) => ({ ...p, [item.id]: true }))
                    }}
                  >
                    <Eye size={14} /> Xem đáp án
                  </button>
                </div>
                {state !== undefined && (
                  <div className={`gm-feedback ${state ? 'ok' : 'bad'}`}>
                    <strong>
                      {state ? '✓ Chính xác!' : `✕ Chưa đúng. Đáp án chuẩn: "${item.answers[0]}"`}
                    </strong>
                    <p>{item.explanation}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* 7.2 Sentence Rewrite */}
      {activeTab === 'sentenceRewrite' && (
        <div className="gm-ex-list">
          {GRAMMAR_EXERCISES.sentenceRewrite.items.map((item, idx) => {
            const state = rwChecked[item.id]
            const val = rwInputs[item.id] !== undefined ? rwInputs[item.id] : `${item.starter} `
            return (
              <div key={item.id} className={`gm-ex-card ${state === true ? 'ok' : state === false ? 'bad' : ''}`}>
                <div className="gm-ex-q">
                  <span className="gm-ex-num">{idx + 1}</span>
                  <div className="gm-rw-body">
                    <p className="gm-rw-original">{item.original}</p>
                    <input
                      type="text"
                      className="gm-rw-input"
                      value={val}
                      onChange={(e) => {
                        setRwInputs((p) => ({ ...p, [item.id]: e.target.value }))
                        if (rwChecked[item.id] !== undefined) {
                          setRwChecked((p) => {
                            const next = { ...p }
                            delete next[item.id]
                            return next
                          })
                        }
                      }}
                      onKeyDown={(e) => e.key === 'Enter' && checkRewrite(item)}
                    />
                  </div>
                </div>
                <div className="gm-ex-actions">
                  <button type="button" className="btn gm-btn-sm" onClick={() => checkRewrite(item)}>
                    Kiểm tra
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline gm-btn-sm"
                    onClick={() => setRwHints((p) => ({ ...p, [item.id]: !p[item.id] }))}
                  >
                    Gợi ý
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline gm-btn-sm"
                    onClick={() => {
                      setRwInputs((p) => ({ ...p, [item.id]: item.sample }))
                      setRwChecked((p) => ({ ...p, [item.id]: true }))
                    }}
                  >
                    <Eye size={14} /> Đáp án mẫu
                  </button>
                </div>
                {rwHints[item.id] && state === undefined && (
                  <div className="gm-hint-box">💡 {item.hint}</div>
                )}
                {state !== undefined && (
                  <div className={`gm-feedback ${state ? 'ok' : 'bad'}`}>
                    <strong>
                      {state ? '✓ Chính xác!' : `✕ Gợi ý đáp án chuẩn: "${item.sample}"`}
                    </strong>
                    <p>{item.explanation}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* 7.3 Multiple Choice */}
      {activeTab === 'multipleChoice' && (
        <div className="gm-ex-list">
          {GRAMMAR_EXERCISES.multipleChoice.items.map((item, idx) => {
            const picked = mcPicked[item.id]
            const isAnswered = picked !== undefined
            const isOk = picked === item.correct
            return (
              <div key={item.id} className={`gm-ex-card ${isAnswered ? (isOk ? 'ok' : 'bad') : ''}`}>
                <div className="gm-ex-q">
                  <span className="gm-ex-num">{idx + 1}</span>
                  <p className="gm-mc-prompt">{item.question}</p>
                </div>
                <div className="gm-mc-grid">
                  {item.options.map((opt, oi) => {
                    const letter = String.fromCharCode(65 + oi)
                    let cls = ''
                    if (isAnswered) {
                      if (oi === item.correct) cls = 'ok'
                      else if (oi === picked) cls = 'bad'
                    }
                    return (
                      <button
                        key={letter}
                        type="button"
                        className={`gm-mc-opt ${cls}`}
                        disabled={isAnswered}
                        onClick={() => setMcPicked((p) => ({ ...p, [item.id]: oi }))}
                      >
                        <span className="gm-mc-key">{letter}</span>
                        <span>{opt}</span>
                        {isAnswered && oi === item.correct && <Check size={15} className="gm-ic-ok" />}
                        {isAnswered && oi === picked && oi !== item.correct && <X size={15} className="gm-ic-bad" />}
                      </button>
                    )
                  })}
                </div>
                {isAnswered && (
                  <div className={`gm-feedback ${isOk ? 'ok' : 'bad'}`}>
                    <strong>
                      {isOk
                        ? '✓ Chính xác!'
                        : `✕ Đáp án đúng là ${String.fromCharCode(65 + item.correct)}. ${item.options[item.correct]}`}
                    </strong>
                    <p>{item.explanation}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* 7.4 Error Correction */}
      {activeTab === 'errorCorrection' && (
        <div className="gm-ex-list">
          {GRAMMAR_EXERCISES.errorCorrection.items.map((item, idx) => {
            const picked = ecPicked[item.id]
            const isAnswered = picked !== undefined
            const isOk = picked === item.wrongKey
            return (
              <div key={item.id} className={`gm-ex-card ${isAnswered ? (isOk ? 'ok' : 'bad') : ''}`}>
                <div className="gm-ex-q">
                  <span className="gm-ex-num">{idx + 1}</span>
                  <p className="gm-ec-sentence">
                    {item.segments.map((seg, si) => {
                      if (!seg.key) return <span key={si}>{seg.text}</span>
                      let cls = ''
                      if (isAnswered) {
                        if (seg.key === item.wrongKey) cls = 'ok'
                        else if (seg.key === picked) cls = 'bad'
                      }
                      return (
                        <button
                          key={si}
                          type="button"
                          disabled={isAnswered}
                          className={`gm-ec-chip ${cls}`}
                          onClick={() => setEcPicked((p) => ({ ...p, [item.id]: seg.key }))}
                        >
                          <span className="gm-ec-tag">{seg.key}</span>
                          <span className="gm-ec-text">{seg.text}</span>
                        </button>
                      )
                    })}
                  </p>
                </div>
                {isAnswered && (
                  <div className={`gm-feedback ${isOk ? 'ok' : 'bad'}`}>
                    <strong>
                      {isOk
                        ? `✓ Đúng! Lỗi sai ở (${item.wrongKey}) — Sửa thành: ${item.correction}`
                        : `✕ Lỗi sai ở (${item.wrongKey}) — Sửa thành: ${item.correction}`}
                    </strong>
                    <p>{item.explanation}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* 7.5 Word Order (Duolingo-style click to assemble) */}
      {activeTab === 'wordOrder' && (
        <div className="gm-ex-list">
          {GRAMMAR_EXERCISES.wordOrder.items.map((item, idx) => {
            const picked = woPicked[item.id] || []
            const state = woChecked[item.id]
            return (
              <div key={item.id} className={`gm-ex-card ${state === true ? 'ok' : state === false ? 'bad' : ''}`}>
                <div className="gm-ex-q">
                  <span className="gm-ex-num">{idx + 1}</span>
                  <div>
                    <p className="gm-wo-vi">Nghĩa gợi ý: {item.vi}</p>
                  </div>
                </div>

                {/* Assembled sentence tray */}
                <div className="gm-wo-tray">
                  {picked.length === 0 ? (
                    <span className="gm-wo-placeholder">Bấm vào các thẻ từ bên dưới để ghép câu...</span>
                  ) : (
                    picked.map((tokenIdx) => (
                      <button
                        key={tokenIdx}
                        type="button"
                        className="gm-wo-chip placed"
                        onClick={() => toggleWordToken(item.id, tokenIdx)}
                      >
                        {item.tokens[tokenIdx]}
                      </button>
                    ))
                  )}
                </div>

                {/* Token bank */}
                <div className="gm-wo-bank">
                  {item.tokens.map((tok, ti) => {
                    const used = picked.includes(ti)
                    return (
                      <button
                        key={ti}
                        type="button"
                        disabled={used || state !== undefined}
                        className={`gm-wo-chip ${used ? 'used' : ''}`}
                        onClick={() => toggleWordToken(item.id, ti)}
                      >
                        {tok}
                      </button>
                    )
                  })}
                </div>

                <div className="gm-ex-actions">
                  <button
                    type="button"
                    className="btn gm-btn-sm"
                    disabled={picked.length !== item.tokens.length}
                    onClick={() => checkWordOrder(item)}
                  >
                    Kiểm tra
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline gm-btn-sm"
                    onClick={() => {
                      setWoPicked((p) => ({ ...p, [item.id]: [] }))
                      setWoChecked((p) => {
                        const next = { ...p }
                        delete next[item.id]
                        return next
                      })
                    }}
                  >
                    Xếp lại
                  </button>
                </div>

                {state !== undefined && (
                  <div className={`gm-feedback ${state ? 'ok' : 'bad'}`}>
                    <strong>
                      {state ? '✓ Chính xác!' : `✕ Đáp án đúng: "${item.answer}"`}
                    </strong>
                    <p>{item.explanation}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
