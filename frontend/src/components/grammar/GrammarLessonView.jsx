import { useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, Circle, Search, Volume2 } from 'lucide-react'

function speakEnglish(text) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = 0.9
  window.speechSynthesis.speak(u)
}

export default function GrammarLessonView({
  section,
  masteredIds,
  onToggleMastered,
  highlightLessonId,
  isPrintMode = false,
}) {
  const [activeGroupId, setActiveGroupId] = useState('all')
  const [pairFilter, setPairFilter] = useState('')

  const visibleGroups = useMemo(() => {
    if (isPrintMode || activeGroupId === 'all' || section.groups.length <= 1) {
      return section.groups
    }
    return section.groups.filter((g) => g.id === activeGroupId)
  }, [section.groups, activeGroupId, isPrintMode])

  const filteredPairs = useMemo(() => {
    if (!section.confusingPairs) return []
    const q = pairFilter.trim().toLowerCase()
    if (!q || isPrintMode) return section.confusingPairs.pairs
    return section.confusingPairs.pairs.filter(
      (p) =>
        p.topic.toLowerCase().includes(q) ||
        p.left.toLowerCase().includes(q) ||
        p.right.toLowerCase().includes(q) ||
        p.leftDesc.toLowerCase().includes(q) ||
        p.rightDesc.toLowerCase().includes(q) ||
        p.example.toLowerCase().includes(q),
    )
  }, [section.confusingPairs, pairFilter, isPrintMode])

  return (
    <div className="gm-section">
      <header className="gm-section-header">
        <span className="gm-section-num">PHẦN {section.number}</span>
        <h2>{section.title}</h2>
        <p>{section.summary}</p>
      </header>

      {/* Overview table (e.g. 12 tenses summary matrix) */}
      {section.overviewTable && (
        <div className="gm-table-card">
          <h3>Bảng tóm tắt nhanh</h3>
          <div className="gm-table-wrap">
            <table className="gm-table">
              <thead>
                <tr>
                  {section.overviewTable.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.overviewTable.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, ci) => (
                      <td key={ci} className={ci === 1 ? 'gm-mono' : ci === 0 ? 'gm-strong' : ''}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub-group tabs (e.g. 1.1 Hiện tại / 1.2 Quá khứ / 1.3 Tương lai) */}
      {!isPrintMode && section.groups.length > 1 && (
        <div className="gm-subtabs">
          <button
            type="button"
            className={activeGroupId === 'all' ? 'active' : ''}
            onClick={() => setActiveGroupId('all')}
          >
            Tất cả ({section.groups.reduce((s, g) => s + g.items.length, 0)})
          </button>
          {section.groups.map((g) => (
            <button
              key={g.id}
              type="button"
              className={activeGroupId === g.id ? 'active' : ''}
              onClick={() => setActiveGroupId(g.id)}
            >
              {g.code}. {g.title.split('(')[0].trim()}
            </button>
          ))}
        </div>
      )}

      {/* Groups & Topic Cards */}
      {visibleGroups.map((group) => (
        <div key={group.id} className="gm-group">
          <div className="gm-group-head">
            <h3>
              <span className="gm-code">{group.code}</span> {group.title}
            </h3>
            {group.levelTag && <span className="badge">{group.levelTag}</span>}
          </div>

          <div className="gm-lessons">
            {group.items.map((item) => {
              const mastered = masteredIds.includes(item.id)
              const highlighted = highlightLessonId === item.id
              return (
                <article
                  key={item.id}
                  id={`lesson-${item.id}`}
                  className={`gm-lesson-card ${mastered ? 'is-mastered' : ''} ${highlighted ? 'is-highlighted' : ''}`}
                >
                  <div className="gm-lesson-top">
                    <h4>{item.name}</h4>
                    {!isPrintMode && (
                      <button
                        type="button"
                        className={`gm-master-btn ${mastered ? 'done' : ''}`}
                        onClick={() => onToggleMastered(item.id)}
                      >
                        {mastered ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                        <span>{mastered ? 'Đã nắm vững' : 'Đánh dấu đã học'}</span>
                      </button>
                    )}
                  </div>

                  {/* Formulas */}
                  {item.formulas?.length > 0 && (
                    <div className="gm-formulas">
                      {item.formulas.map((f, idx) => (
                        <div key={idx} className="gm-formula-row">
                          <span className="gm-formula-label">{f.label}</span>
                          <code className="gm-formula-code">{f.value}</code>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Usages */}
                  {item.usages?.length > 0 && (
                    <div className="gm-block">
                      <span className="gm-block-label">Cách dùng</span>
                      <ul className="gm-list">
                        {item.usages.map((u, idx) => (
                          <li key={idx}>{u}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Signal words */}
                  {item.signals?.length > 0 && (
                    <div className="gm-block">
                      <span className="gm-block-label">Dấu hiệu nhận biết</span>
                      <div className="gm-signals">
                        {item.signals.map((sig) => (
                          <span key={sig} className="gm-signal-pill">
                            {sig}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bilingual examples with TTS */}
                  {item.examples?.length > 0 && (
                    <div className="gm-block">
                      <span className="gm-block-label">Ví dụ minh họa</span>
                      <div className="gm-examples">
                        {item.examples.map((ex, idx) => (
                          <div key={idx} className="gm-example-row">
                            {!isPrintMode && (
                              <button
                                type="button"
                                className="gm-tts-btn"
                                onClick={() => speakEnglish(ex.en)}
                                title="Nghe phát âm"
                              >
                                <Volume2 size={14} />
                              </button>
                            )}
                            <div>
                              <p className="gm-ex-en">{ex.en}</p>
                              <p className="gm-ex-vi">{ex.vi}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Pitfall / Tip note */}
                  {item.note && (
                    <div className="gm-note">
                      <AlertCircle size={15} />
                      <span>
                        <strong>Lưu ý:</strong> {item.note}
                      </span>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      ))}

      {/* Section 5.7: Confusing Structures Comparison Table */}
      {section.confusingPairs && (
        <div className="gm-table-card" id="lesson-confusing-pairs">
          <div className="gm-confusing-head">
            <div>
              <h3>
                <span className="gm-code">{section.confusingPairs.code}</span>{' '}
                {section.confusingPairs.title}
              </h3>
              <p>{section.confusingPairs.subtitle}</p>
            </div>
            {!isPrintMode && (
              <div className="gm-mini-search">
                <Search size={14} />
                <input
                  type="text"
                  value={pairFilter}
                  onChange={(e) => setPairFilter(e.target.value)}
                  placeholder="Lọc cặp cấu trúc (used to, despite...)"
                />
              </div>
            )}
          </div>

          <div className="gm-table-wrap">
            <table className="gm-table gm-confusing-table">
              <thead>
                <tr>
                  <th>Chủ điểm</th>
                  <th>Cấu trúc A</th>
                  <th>Cấu trúc B</th>
                  <th>Ví dụ phân biệt</th>
                </tr>
              </thead>
              <tbody>
                {filteredPairs.map((p, idx) => (
                  <tr key={idx}>
                    <td className="gm-strong">{p.topic}</td>
                    <td>
                      <code className="gm-pair-code">{p.left}</code>
                      <div className="gm-pair-desc">{p.leftDesc}</div>
                    </td>
                    <td>
                      <code className="gm-pair-code alt">{p.right}</code>
                      <div className="gm-pair-desc">{p.rightDesc}</div>
                    </td>
                    <td className="gm-pair-ex">{p.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
