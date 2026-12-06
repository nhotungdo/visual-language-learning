import './HomePage.css'

const features = [
  {
    icon: '🗺️',
    title: 'Lộ trình IELTS',
    desc: 'Học theo từng band điểm với mục tiêu rõ ràng, từ cơ bản đến nâng cao.',
    action: 'ielts-roadmap',
    cta: 'Xem lộ trình',
  },
  {
    icon: '🖼️',
    title: 'Từ vựng bằng hình ảnh',
    desc: 'Mỗi từ đi kèm hình ảnh, phiên âm và phát âm giúp bạn nhớ lâu hơn.',
    action: 'ielts-vocabulary',
    params: { level: 'beginner' },
    cta: 'Học từ vựng',
  },
  {
    icon: '📝',
    title: 'Bài tập ôn thi',
    desc: 'Luyện câu hỏi trắc nghiệm, xem đáp án và theo dõi tiến độ của bạn.',
    action: 'ielts-exercise',
    cta: 'Làm bài tập',
  },
  {
    icon: '⚔️',
    title: 'Đấu trường từ vựng',
    desc: 'Biến việc ôn từ thành các trận đấu 1v1 vui và có động lực.',
    action: 'arena',
    cta: 'Vào đấu trường',
  },
]

const steps = [
  { n: '1', title: 'Chọn mục tiêu', desc: 'Chọn band điểm IELTS bạn muốn chinh phục.' },
  { n: '2', title: 'Học từ qua hình ảnh', desc: 'Dùng flashcard và danh sách từ theo chủ đề.' },
  { n: '3', title: 'Luyện tập & ôn lại', desc: 'Làm bài tập, thi đấu và xem lại các từ còn yếu.' },
]

function HomePage({ onGetStarted, user, onLogout, onNavigate }) {
  return (
    <div className="landing">
      {/* Navigation */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <div className="landing-logo">📚 LEXICON</div>

          <nav className="landing-links">
            <button onClick={() => onNavigate('ielts-roadmap')}>IELTS</button>
            <button onClick={() => onNavigate('ielts-vocabulary', { level: 'beginner' })}>Từ vựng</button>
            <button onClick={() => onNavigate('ielts-exercise')}>Bài tập</button>
            <button onClick={() => onNavigate('arena')}>Đấu trường</button>
            {user && <button onClick={() => onNavigate('flashcard')}>Flashcards</button>}
          </nav>

          <div className="landing-auth">
            {user ? (
              <>
                <button className="landing-profile" onClick={() => onNavigate('profile')}>
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.fullName} className="landing-avatar" />
                  ) : (
                    <span className="landing-avatar landing-avatar-placeholder">
                      {user.fullName?.charAt(0) || user.email?.charAt(0) || '?'}
                    </span>
                  )}
                  <span className="landing-username">{user.fullName || user.email}</span>
                </button>
                <button className="btn btn-outline" onClick={onLogout}>Đăng xuất</button>
              </>
            ) : (
              <button className="btn" onClick={onGetStarted}>Đăng nhập</button>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="landing-hero">
        <div className="landing-container landing-hero-grid">
          <div className="landing-hero-text">
            <span className="badge">Học tập & ôn thi IELTS</span>
            <h1>
              Học từ vựng qua hình ảnh,
              <span className="landing-accent"> nhớ lâu hơn</span>
            </h1>
            <p>
              Flashcard hình ảnh, bài tập ôn thi và đấu trường từ vựng — mọi thứ bạn cần
              để tăng band điểm trong một nơi, với giao diện sáng và dễ tập trung.
            </p>
            <div className="landing-cta">
              <button className="btn landing-btn-lg" onClick={user ? () => onNavigate('flashcard') : onGetStarted}>
                {user ? 'Tiếp tục học' : 'Bắt đầu ngay'}
              </button>
              <button className="btn btn-outline landing-btn-lg" onClick={() => onNavigate('ielts-roadmap')}>
                Xem lộ trình
              </button>
            </div>
            <ul className="landing-stats">
              <li><strong>IELTS</strong><span>Lộ trình & bài tập</span></li>
              <li><strong>Flashcard</strong><span>Từ vựng hình ảnh</span></li>
              <li><strong>1v1</strong><span>Đấu trường từ vựng</span></li>
            </ul>
          </div>

          <div className="landing-demo">
            <div className="card landing-demo-card">
              <img
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=380&fit=crop"
                alt="Thư viện với nhiều sách"
                className="landing-demo-image"
              />
              <div className="landing-demo-body">
                <div className="landing-demo-word">
                  <span>Library</span>
                  <small>/ˈlaɪbreri/</small>
                </div>
                <div className="landing-demo-meaning">Thư viện</div>
                <p>“I go to the library every weekend.”</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="landing-section">
        <div className="landing-container">
          <h2 className="landing-title">Mọi thứ bạn cần để ôn thi</h2>
          <p className="landing-subtitle">Chọn một mục để bắt đầu ngay hôm nay.</p>
          <div className="landing-features">
            {features.map((f) => (
              <div key={f.title} className="card landing-feature">
                <div className="landing-feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <button className="landing-link" onClick={() => onNavigate(f.action, f.params)}>
                  {f.cta} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <h2 className="landing-title">Học như thế nào?</h2>
          <div className="landing-steps">
            {steps.map((s) => (
              <div key={s.n} className="landing-step">
                <span className="landing-step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section className="landing-section">
          <div className="landing-container">
            <div className="landing-cta-box">
              <h2>Sẵn sàng chinh phục IELTS?</h2>
              <p>Tạo tài khoản để lưu tiến độ và đồng bộ trên mọi thiết bị.</p>
              <button className="btn landing-btn-lg landing-btn-light" onClick={onGetStarted}>
                Bắt đầu ngay
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <div>
            <strong>📚 LEXICON</strong>
            <p>Học ngôn ngữ thông minh hơn với hình ảnh.</p>
          </div>
          <p>© 2026 LEXICON</p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
