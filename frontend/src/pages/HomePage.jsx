import { ArrowRight, BookMarked, BookOpen, ClipboardCheck, Layers, Sparkles, Swords } from 'lucide-react'
import { ChibiSprite } from '../game/ChibiSprites'
import './HomePage.css'

const IELTS_COURSES = [
  {
    id: 'beginner',
    deckId: 'ielts-foundation',
    tag: 'BAND 3.5 – 4.5',
    title: 'IELTS Cấp 1',
    subtitle: 'Nền tảng & Đời sống',
    words: '150 từ vựng · 40 mẫu câu',
    tone: 'crimson',
  },
  {
    id: 'intermediate',
    deckId: 'ielts-education',
    tag: 'BAND 5.0 – 5.5',
    title: 'IELTS Cấp 2',
    subtitle: 'Giáo dục & Học thuật',
    words: '220 từ vựng · 65 mẫu câu',
    tone: 'crimson',
  },
  {
    id: 'intermediate',
    deckId: 'ielts-technology',
    tag: 'BAND 6.0 – 6.5',
    title: 'IELTS Cấp 3',
    subtitle: 'Công nghệ & Đổi mới',
    words: '280 từ vựng · 80 mẫu câu',
    tone: 'crimson',
  },
  {
    id: 'advanced',
    deckId: 'ielts-environment',
    tag: 'BAND 6.5 – 7.0',
    title: 'IELTS Cấp 4',
    subtitle: 'Môi trường & Xã hội',
    words: '320 từ vựng · 90 mẫu câu',
    tone: 'crimson-deep',
  },
  {
    id: 'advanced',
    deckId: 'ielts-business',
    tag: 'BAND 7.0 – 7.5',
    title: 'IELTS Cấp 5',
    subtitle: 'Kinh tế & Sức khỏe',
    words: '360 từ vựng · 110 mẫu câu',
    tone: 'crimson-deep',
  },
  {
    id: 'advanced',
    deckId: 'ielts-all',
    tag: 'BAND 8.0+',
    title: 'IELTS Cấp 6',
    subtitle: 'Tổng hợp Học thuật',
    words: '500+ từ vựng · Chuyên sâu',
    tone: 'crimson-deep',
  },
]

function HomePage({ user, onNavigate }) {
  const displayName = user?.fullName?.split(' ')[0] || 'bạn'

  return (
    <div className="dash">
      {/* Greeting Section (mirrors 00:00 top greeting) */}
      <section className="dash-greeting">
        <h1>Chào {displayName} 👋</h1>
        <p>
          Luyện từ vựng tiếng Anh & ôn thi IELTS mỗi ngày qua flashcard hình ảnh, bài tập tình huống
          và chế độ <strong>Đấu trí 1-1</strong> trực quan.
        </p>
        <div className="dash-quick-actions">
          <button
            className="btn"
            onClick={() => onNavigate(user ? 'flashcard' : 'ielts-vocabulary', { level: 'beginner' })}
          >
            <Layers size={16} />
            <span>{user ? 'Ôn tập Flashcard' : 'Học từ vựng ngay'}</span>
          </button>
          <button className="btn btn-outline" onClick={() => onNavigate('grammar')}>
            <BookMarked size={16} />
            <span>Ngữ pháp A–Z</span>
          </button>
          <button className="btn btn-outline" onClick={() => onNavigate('ielts-exercise')}>
            <ClipboardCheck size={16} />
            <span>Làm bài tập IELTS</span>
          </button>
          <button className="btn btn-outline" onClick={() => onNavigate('ielts-roadmap')}>
            <BookOpen size={16} />
            <span>Xem lộ trình</span>
          </button>
        </div>
      </section>

      {/* Featured 1v1 Battle Arena Promo Banner (mirrors 00:00 chibi VS banner) */}
      <section className="dash-arena-banner">
        <div className="dash-arena-art" aria-hidden="true">
          <div className="dash-arena-chibi left">
            <ChibiSprite id="knight" pose="idle" size={88} />
          </div>
          <span className="dash-arena-vs">VS</span>
          <div className="dash-arena-chibi right">
            <ChibiSprite id="mage" pose="idle" flip size={88} />
          </div>
        </div>

        <div className="dash-arena-copy">
          <div className="dash-arena-title-row">
            <span className="dash-badge-new">
              <Sparkles size={12} /> MỚI
            </span>
            <h2>Đấu trí — đối kháng từ vựng 1-1</h2>
          </div>
          <p>
            Chọn trong 14 nhân vật chiến binh (Kỵ sĩ, Cung thủ, Thánh kỵ sĩ, Băng pháp sư, Hỏa sư, Xạ thủ...). Trả lời đúng thật nhanh để tung đòn và leo bảng xếp hạng!
          </p>
        </div>

        <button className="dash-arena-cta" onClick={() => onNavigate('arena')}>
          <Swords size={16} />
          <span>Vào đấu ngay</span>
          <ArrowRight size={16} />
        </button>
      </section>

      {/* IELTS Course / Level Cards Grid (mirrors 00:00 HSK 1-6 crimson textured cards) */}
      <section className="dash-courses">
        <div className="dash-section-head">
          <div>
            <span className="dash-kicker">CHƯƠNG TRÌNH IELTS</span>
            <h2>Chọn cấp độ học của bạn</h2>
          </div>
          <button className="dash-text-link" onClick={() => onNavigate('ielts-roadmap')}>
            Xem lộ trình chi tiết →
          </button>
        </div>

        <div className="dash-course-grid">
          {IELTS_COURSES.map((course) => (
            <button
              key={course.title}
              className={`course-tile ${course.tone}`}
              onClick={() => onNavigate('ielts-vocabulary', { level: course.id })}
            >
              <span className="course-tile-tag">{course.tag}</span>
              <strong className="course-tile-title">{course.title}</strong>
              <span className="course-tile-sub">{course.subtitle}</span>
              <span className="course-tile-meta">{course.words}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Study Modes Strip */}
      <section className="dash-modes">
        <div className="dash-mode-card card" onClick={() => onNavigate('arena')}>
          <div className="dash-mode-icon crimson">
            <Swords size={20} />
          </div>
          <div>
            <h3>Đấu trí 4 dạng câu hỏi</h3>
            <p>Từ → Nghĩa, Nghĩa → Từ, Phiên âm IPA và Điền từ vào câu với hoạt ảnh chiến đấu 2D.</p>
          </div>
        </div>

        <div className="dash-mode-card card" onClick={() => onNavigate('ielts-vocabulary', { level: 'beginner' })}>
          <div className="dash-mode-icon gold">
            <BookOpen size={20} />
          </div>
          <div>
            <h3>Từ vựng có hình ảnh & phát âm</h3>
            <p>Lọc theo trình độ, chủ đề và nghe phát âm tiếng Anh chuẩn cho từng từ vựng.</p>
          </div>
        </div>

        <div className="dash-mode-card card" onClick={() => onNavigate('ielts-exercise')}>
          <div className="dash-mode-icon teal">
            <ClipboardCheck size={20} />
          </div>
          <div>
            <h3>Bài tập kiểm tra trình độ</h3>
            <p>Thực hành câu hỏi trắc nghiệm theo band điểm và xem giải thích chi tiết ngay lập tức.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
