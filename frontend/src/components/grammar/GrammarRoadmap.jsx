import { ArrowRight, CheckCircle2, Compass, Sparkles } from 'lucide-react'
import { GRAMMAR_IMPORTANCE, GRAMMAR_ROADMAP, LESSON_BY_ID } from '../../data/grammar'

export default function GrammarRoadmap({ masteredIds, onJumpToLesson, isPrintMode = false }) {
  return (
    <div className="gm-section">
      {/* Phần 8: Tầm quan trọng */}
      <header className="gm-section-header">
        <span className="gm-section-num">PHẦN {GRAMMAR_IMPORTANCE.number}</span>
        <h2>{GRAMMAR_IMPORTANCE.title}</h2>
        <p>{GRAMMAR_IMPORTANCE.intro}</p>
      </header>

      <div className="gm-pillars">
        {GRAMMAR_IMPORTANCE.pillars.map((p) => (
          <div key={p.skill} className="gm-pillar-card">
            <span className="badge">{p.skill}</span>
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Phần 9: Lộ trình 5 Level */}
      <header className="gm-section-header gm-roadmap-head">
        <span className="gm-section-num">PHẦN {GRAMMAR_ROADMAP.number}</span>
        <h2>{GRAMMAR_ROADMAP.title}</h2>
        <p>{GRAMMAR_ROADMAP.subtitle}</p>
      </header>

      <div className="gm-roadmap-list">
        {GRAMMAR_ROADMAP.levels.map((lv) => {
          const validLessons = lv.lessonIds.map((id) => LESSON_BY_ID[id]).filter(Boolean)
          const doneCount = validLessons.filter((l) => masteredIds.includes(l.id)).length
          const pct = validLessons.length ? Math.round((doneCount / validLessons.length) * 100) : 0

          return (
            <section key={lv.level} className="gm-level-card">
              <div className="gm-level-top">
                <div className="gm-level-badge">
                  <Compass size={16} />
                  <span>{lv.code}</span>
                </div>
                <div className="gm-level-title-wrap">
                  <h3>{lv.title}</h3>
                  <span className="gm-level-time">{lv.duration}</span>
                </div>
                <div className="gm-level-progress">
                  <span>
                    {doneCount}/{validLessons.length} chủ điểm ({pct}%)
                  </span>
                  <div className="progress">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </div>

              <p className="gm-level-goal">{lv.goal}</p>

              <div className="gm-level-chips">
                {validLessons.map((lesson) => {
                  const done = masteredIds.includes(lesson.id)
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      disabled={isPrintMode}
                      className={`gm-jump-chip ${done ? 'done' : ''}`}
                      onClick={() => onJumpToLesson(lesson.sectionId, lesson.id)}
                    >
                      {done && <CheckCircle2 size={13} />}
                      <span>{lesson.name.replace(/^\d+\.\d+\.\s*/, '').split('(')[0].trim()}</span>
                      {!isPrintMode && <ArrowRight size={12} />}
                    </button>
                  )
                })}
              </div>

              <div className="gm-level-tips">
                <Sparkles size={14} />
                <ul>
                  {lv.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
