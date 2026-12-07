import { useEffect, useMemo, useState } from 'react'
import api from '../utils/api'
import './VocabularyFilterBar.css'

/**
 * Bộ filter dùng chung cho các trang từ vựng:
 *  - Pills ngôn ngữ: Tất cả / English (EN)
 *  - Pills trình độ: Tất cả + các Level (IELTS: beginner..expert) theo exam tương ứng
 *  - Pills chủ đề:   Tất cả + các topic từ /api/vocabularies/topics (kèm số từ)
 *  - Ô tìm kiếm:     gửi lên ?search=
 *
 * Props:
 *  - value:    { language, level, topic, search }   (mỗi trường '' = chưa chọn)
 *  - onChange: (patch) => void — gọi với object các trường đổi
 *  - fixedLanguage: ghim ngôn ngữ (ví dụ trang IELTS truyền 'EN') — ẩn pills ngôn ngữ
 */
function VocabularyFilterBar({ value, onChange, fixedLanguage }) {
  const [languages, setLanguages] = useState([])
  const [exams, setExams] = useState([])
  const [topics, setTopics] = useState([])
  const [topicsError, setTopicsError] = useState(false)

  const currentLanguage = fixedLanguage || value.language || ''

  // Load languages + exams/levels một lần
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [langsRes, examsRes] = await Promise.all([api.getLanguages(), api.getExams()])
        if (cancelled) return
        setLanguages((langsRes?.data || []).filter((l) => l.code?.toUpperCase() === 'EN'))
        setExams((examsRes?.data || []).filter((e) => e.code?.toUpperCase() === 'IELTS'))
      } catch (err) {
        console.error('VocabularyFilterBar: load languages/exams failed', err)
      }
    })()
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Load topics theo ngôn ngữ đang chọn
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await api.getTopics(currentLanguage || undefined)
        if (cancelled) return
        setTopics(res?.data || [])
        setTopicsError(false)
      } catch (err) {
        console.error('VocabularyFilterBar: load topics failed', err)
        if (!cancelled) setTopicsError(true)
      }
    })()
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLanguage])

  // Levels của exam tương ứng ngôn ngữ: EN -> IELTS
  const languageToExamCode = { EN: 'IELTS' }
  const levels = useMemo(() => {
    const wantedExam = currentLanguage ? languageToExamCode[currentLanguage.toUpperCase()] : null
    const matched = wantedExam ? exams.filter(e => e.code === wantedExam) : exams
    return matched.flatMap(e => (e.levels || []).map(l => ({ ...l, examCode: e.code })))
  }, [exams, currentLanguage])

  return (
    <div className="vocab-filter-bar">
      {/* Ngôn ngữ */}
      {!fixedLanguage && (
        <div className="filter-row">
          <span className="filter-label">🌐 Ngôn ngữ</span>
          <div className="filter-pills">
            <button
              className={`filter-pill ${value.language === '' ? 'active' : ''}`}
              onClick={() => onChange({ language: '', level: '' })}
            >
              Tất cả
            </button>
            {languages.map(lang => (
              <button
                key={lang.code}
                className={`filter-pill ${value.language === lang.code ? 'active' : ''}`}
                onClick={() => onChange({ language: lang.code, level: '' })}
              >
                {lang.name} ({lang.code})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Trình độ */}
      {levels.length > 0 && (
        <div className="filter-row">
          <span className="filter-label">🎯 Trình độ</span>
          <div className="filter-pills">
            <button
              className={`filter-pill ${value.level === '' ? 'active' : ''}`}
              onClick={() => onChange({ level: '' })}
            >
              Tất cả
            </button>
            {levels.map(lv => (
              <button
                key={lv.id}
                className={`filter-pill ${value.level === lv.code ? 'active' : ''}`}
                onClick={() => onChange({ level: lv.code })}
                title={lv.description || lv.code}
              >
                {lv.code}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chủ đề */}
      <div className="filter-row">
        <span className="filter-label">💡 Chủ đề</span>
        {topicsError ? (
          <span className="filter-error">Không tải được chủ đề</span>
        ) : (
          <div className="filter-pills">
            <button
              className={`filter-pill ${value.topic === '' ? 'active' : ''}`}
              onClick={() => onChange({ topic: '' })}
            >
              Tất cả
            </button>
            {topics.map(t => (
              <button
                key={t.topic}
                className={`filter-pill ${value.topic === t.topic ? 'active' : ''}`}
                onClick={() => onChange({ topic: t.topic })}
              >
                {t.topic} <span className="pill-count">{t.count}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tìm kiếm */}
      <div className="filter-row filter-search-row">
        <input
          type="search"
          className="filter-search"
          placeholder="🔍 Tìm từ, nghĩa, ví dụ..."
          value={value.search || ''}
          onChange={e => onChange({ search: e.target.value })}
          onKeyDown={e => { if (e.key === 'Escape') onChange({ search: '' }) }}
        />
      </div>
    </div>
  )
}

export default VocabularyFilterBar
