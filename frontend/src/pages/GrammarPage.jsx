import { useEffect, useMemo, useState } from 'react'
import {
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Compass,
  FileDown,
  Printer,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { ALL_LESSONS, THEORY_SECTIONS } from '../data/grammar'
import GrammarLessonView from '../components/grammar/GrammarLessonView'
import GrammarExercises from '../components/grammar/GrammarExercises'
import GrammarRoadmap from '../components/grammar/GrammarRoadmap'
import './GrammarPage.css'

const MASTERY_STORAGE_KEY = 'lexicon_grammar_mastered_v1'

function loadMastered() {
  try {
    const raw = localStorage.getItem(MASTERY_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const TOC_ITEMS = [
  { id: 'tenses', num: '1', label: '12 Thì cơ bản', icon: BookOpen },
  { id: 'parts-of-speech', num: '2', label: '9 Loại từ', icon: BookOpen },
  { id: 'sentence-structures', num: '3', label: '11 Cấu trúc câu', icon: BookOpen },
  { id: 'question-types', num: '4', label: '5 Dạng câu hỏi', icon: BookOpen },
  { id: 'common-structures', num: '5', label: 'Cấu trúc & Dễ nhầm', icon: Sparkles },
  { id: 'pdf', num: '6', label: 'Tài liệu File PDF', icon: FileDown },
  { id: 'exercises', num: '7', label: 'Bài tập (5 dạng)', icon: ClipboardCheck },
  { id: 'roadmap', num: '8–9', label: 'Lộ trình 5 Level', icon: Compass },
]

export default function GrammarPage() {
  const [activeTab, setActiveTab] = useState('tenses')
  const [search, setSearch] = useState('')
  const [masteredIds, setMasteredIds] = useState(loadMastered)
  const [highlightLessonId, setHighlightLessonId] = useState(null)
  const [printHandbook, setPrintHandbook] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(masteredIds))
    } catch {
      /* ignore */
    }
  }, [masteredIds])

  const toggleMastered = (lessonId) => {
    setMasteredIds((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId],
    )
  }

  const jumpToLesson = (sectionId, lessonId) => {
    setSearch('')
    setActiveTab(sectionId)
    setHighlightLessonId(lessonId)
    window.setTimeout(() => {
      const el = document.getElementById(`lesson-${lessonId}`)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
    window.setTimeout(() => setHighlightLessonId(null), 2600)
  }

  const triggerPdfPrint = () => {
    setPrintHandbook(true)
    window.setTimeout(() => {
      window.print()
    }, 180)
  }

  useEffect(() => {
    const onAfterPrint = () => setPrintHandbook(false)
    window.addEventListener('afterprint', onAfterPrint)
    return () => window.removeEventListener('afterprint', onAfterPrint)
  }, [])

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return []
    return ALL_LESSONS.filter((l) => {
      const blob = [
        l.name,
        ...(l.formulas || []).map((f) => `${f.label} ${f.value}`),
        ...(l.usages || []),
        ...(l.signals || []),
        ...(l.examples || []).map((e) => `${e.en} ${e.vi}`),
        l.note || '',
      ]
        .join(' ')
        .toLowerCase()
      return blob.includes(q)
    }).slice(0, 12)
  }, [search])

  const totalLessons = ALL_LESSONS.length
  const masteryPct = totalLessons ? Math.round((masteredIds.length / totalLessons) * 100) : 0
  const currentTheory = THEORY_SECTIONS.find((s) => s.id === activeTab)

  return (
    <div className={`gm-page ${printHandbook ? 'is-printing' : ''}`}>
      {/* Top Hero Banner */}
      <header className="gm-hero no-print">
        <div className="gm-hero-left">
          <div className="gm-hero-badge">
            <BookMarked size={18} />
            <span>SỔ TAY NGỮ PHÁP A – Z</span>
          </div>
          <h1>Tổng hợp ngữ pháp tiếng Anh cơ bản từ A – Z</h1>
          <p>
            Đầy đủ 12 thì, 9 loại từ, 11 cấu trúc câu, 5 dạng câu hỏi, bảng cấu trúc dễ nhầm,
            5 dạng bài tập tương tác và lộ trình 5 Level.
          </p>
        </div>

        <div className="gm-hero-right">
          <div className="gm-progress-box">
            <div className="gm-progress-row">
              <span>Tiến độ ôn tập</span>
              <strong>
                {masteredIds.length}/{totalLessons} ({masteryPct}%)
              </strong>
            </div>
            <div className="progress">
              <span style={{ width: `${masteryPct}%` }} />
            </div>
          </div>
          <button type="button" className="gm-pdf-btn" onClick={triggerPdfPrint}>
            <Printer size={16} />
            <span>Tải / In bản PDF A4</span>
          </button>
        </div>
      </header>

      {/* Instant Search Bar */}
      <div className="gm-search-wrap no-print">
        <div className="gm-search-box">
          <Search size={17} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm nhanh công thức, thì, cấu trúc (VD: hiện tại hoàn thành, bị động, wish, OSASCOMP, used to, câu hỏi đuôi)..."
          />
          {search && (
            <button type="button" className="gm-clear-btn" onClick={() => setSearch('')}>
              <X size={15} />
            </button>
          )}
        </div>

        {search.trim() && (
          <div className="gm-search-results">
            {searchResults.length === 0 ? (
              <p className="gm-search-empty">Không tìm thấy chủ điểm nào khớp &ldquo;{search}&rdquo;.</p>
            ) : (
              searchResults.map((res) => (
                <button
                  key={res.id}
                  type="button"
                  className="gm-search-item"
                  onClick={() => jumpToLesson(res.sectionId, res.id)}
                >
                  <span className="badge">Phần {res.sectionNumber}</span>
                  <div>
                    <strong>{res.name}</strong>
                    {res.formulas?.[0] && <small>{res.formulas[0].value}</small>}
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Main 2-column Layout: Sticky TOC + Content */}
      <div className="gm-layout no-print">
        <aside className="gm-toc" aria-label="Mục lục ngữ pháp">
          <div className="gm-toc-title">Mục lục A – Z</div>
          <nav className="gm-toc-list">
            {TOC_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`gm-toc-item ${active ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(item.id)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  <span className="gm-toc-num">{item.num}</span>
                  <Icon size={15} />
                  <span className="gm-toc-label">{item.label}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        <div className="gm-content">
          {currentTheory && (
            <GrammarLessonView
              section={currentTheory}
              masteredIds={masteredIds}
              onToggleMastered={toggleMastered}
              highlightLessonId={highlightLessonId}
            />
          )}

          {/* Phần 6: File PDF tổng hợp */}
          {activeTab === 'pdf' && (
            <div className="gm-section">
              <header className="gm-section-header">
                <span className="gm-section-num">PHẦN 6</span>
                <h2>Tổng hợp ngữ pháp tiếng Anh File PDF</h2>
                <p>
                  Xuất toàn bộ sổ tay ngữ pháp A–Z (12 thì, 9 loại từ, 11 cấu trúc câu, 5 dạng câu hỏi,
                  bảng cấu trúc dễ nhầm và lộ trình 5 Level) sang file PDF khổ A4 sắc nét để học offline hoặc in ra giấy.
                </p>
              </header>

              <div className="gm-pdf-card">
                <div className="gm-pdf-info">
                  <h3>Sổ tay Ngữ pháp tiếng Anh LEXICON (A – Z)</h3>
                  <ul>
                    <li>Gồm đầy đủ <strong>{totalLessons} chủ điểm ngữ pháp</strong> kèm công thức đóng khung & ví dụ song ngữ.</li>
                    <li>Tự động định dạng trang A4, ẩn thanh điều hướng, ngắt khối sạch sẽ không bị cắt ngang bảng.</li>
                    <li>Trong hộp thoại in của trình duyệt, chọn <strong>Đích: Lưu dưới dạng PDF (Save as PDF)</strong>.</li>
                  </ul>
                  <div className="gm-pdf-actions">
                    <button type="button" className="btn" onClick={triggerPdfPrint}>
                      <FileDown size={16} />
                      <span>Xuất / Lưu file PDF ngay</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setActiveTab('exercises')}
                    >
                      Chuyển sang làm bài tập →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'exercises' && <GrammarExercises />}

          {activeTab === 'roadmap' && (
            <GrammarRoadmap masteredIds={masteredIds} onJumpToLesson={jumpToLesson} />
          )}
        </div>
      </div>

      {/* Full Printable A4 Handbook (only visible when printing / saving PDF!) */}
      <div className="gm-print-only">
        <div className="gm-print-cover">
          <h1>LEXICON — TỔNG HỢP NGỮ PHÁP TIẾNG ANH CƠ BẢN TỪ A ĐẾN Z</h1>
          <p>12 Thì · 9 Loại từ · 11 Cấu trúc câu · 5 Dạng câu hỏi · Cấu trúc dễ nhầm · Lộ trình 5 Level</p>
        </div>
        {THEORY_SECTIONS.map((sec) => (
          <GrammarLessonView
            key={sec.id}
            section={sec}
            masteredIds={masteredIds}
            onToggleMastered={() => {}}
            isPrintMode
          />
        ))}
        <GrammarRoadmap masteredIds={masteredIds} onJumpToLesson={() => {}} isPrintMode />
      </div>
    </div>
  )
}
