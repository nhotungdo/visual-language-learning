import {
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Flame,
  Home,
  Layers,
  List,
  LogIn,
  LogOut,
  Map,
  PlusCircle,
  Swords,
  User,
} from 'lucide-react'
import './AppShell.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'arena', label: 'Đấu trí', icon: Swords, accent: true },
  { id: 'grammar', label: 'Ngữ pháp', icon: BookMarked },
  { id: 'ielts-vocabulary', label: 'Từ vựng', icon: BookOpen, params: { level: 'beginner' } },
  { id: 'ielts-roadmap', label: 'Lộ trình', icon: Map },
  { id: 'ielts-exercise', label: 'Bài tập', icon: ClipboardCheck },
  { id: 'flashcard', label: 'Flashcard', icon: Layers },
  { id: 'list', label: 'Sổ từ', icon: List },
  { id: 'add', label: 'Thêm từ', icon: PlusCircle },
]

export default function AppShell({ view, onNavigate, user, onLogout, children }) {
  return (
    <div className="shell">
      {/* Top Header Bar */}
      <header className="shell-topbar">
        <button className="shell-brand" onClick={() => onNavigate('home')}>
          <span className="shell-brand-mark">L</span>
          <span className="shell-brand-text">
            <strong>LEXICON</strong>
            <small>Ôn thi & Đấu từ vựng</small>
          </span>
        </button>

        <div className="shell-topbar-right">
          <div className="shell-motto">
            <Flame size={15} className="shell-flame" />
            <span>Học đều mỗi ngày · Chinh phục IELTS</span>
          </div>

          {user ? (
            <div className="shell-user">
              <button
                className={`shell-profile-chip ${view === 'profile' ? 'active' : ''}`}
                onClick={() => onNavigate('profile')}
              >
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user.fullName} className="shell-avatar" />
                ) : (
                  <span className="shell-avatar shell-avatar-fallback">
                    {(user.fullName || user.email || '?').charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="shell-username">{user.fullName || user.email}</span>
              </button>
              <button className="shell-logout-btn" onClick={onLogout} title="Đăng xuất">
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button className="shell-login-btn" onClick={() => onNavigate('auth')}>
              <LogIn size={15} />
              <span>Đăng nhập</span>
            </button>
          )}
        </div>
      </header>

      <div className="shell-body">
        {/* Left Vertical Sidebar */}
        <aside className="shell-sidebar" aria-label="Điều hướng chính">
          <nav className="shell-nav">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = view === item.id
              return (
                <button
                  key={item.id}
                  className={`shell-nav-item ${active ? 'active' : ''} ${item.accent ? 'accent' : ''}`}
                  onClick={() => onNavigate(item.id, item.params)}
                >
                  <span className="shell-nav-icon">
                    <Icon size={19} strokeWidth={active ? 2.3 : 1.9} />
                  </span>
                  <span className="shell-nav-label">{item.label}</span>
                </button>
              )
            })}
            {user && (
              <button
                className={`shell-nav-item shell-nav-profile ${view === 'profile' ? 'active' : ''}`}
                onClick={() => onNavigate('profile')}
              >
                <span className="shell-nav-icon">
                  <User size={19} strokeWidth={view === 'profile' ? 2.3 : 1.9} />
                </span>
                <span className="shell-nav-label">Hồ sơ</span>
              </button>
            )}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="shell-main">{children}</main>
      </div>
    </div>
  )
}
