import { useState, useEffect, lazy, Suspense } from 'react'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './App.css'
import HomePage from './pages/HomePage'
import AuthPage from './pages/AuthPage'
import ProfilePage from './pages/ProfilePage'
import IELTSRoadmapPage from './pages/IELTSRoadmapPage'
import IELTSExercisePage from './pages/IELTSExercisePage'
import IELTSVocabularyPage from './pages/IELTSVocabularyPage'
import VocabularyCard from './components/VocabularyCard'
import VocabularyList from './components/VocabularyList'
import AddVocabulary from './components/AddVocabulary'
import VocabularyFilterBar from './components/VocabularyFilterBar'
import { AuthProvider, useAuth } from './context/AuthContext'
import api from './utils/api'
import { performStartupChecks } from './utils/errorHandler'

// Game được nạp lười để CSS của khu Đấu trường không ảnh hưởng các trang học tập khi chưa vào
const ArenaApp = lazy(() => import('./ArenaRoute.jsx'))

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com'

// Các màn hình yêu cầu đăng nhập
const PROTECTED_VIEWS = ['flashcard', 'list', 'add', 'profile']
const KNOWN_VIEWS = ['home', 'auth', 'arena', 'ielts-roadmap', 'ielts-vocabulary', 'ielts-exercise', ...PROTECTED_VIEWS]

function AppContent() {
  const { user, login, logout, updateUser, loading: authLoading } = useAuth()
  const [vocabularies, setVocabularies] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [view, setViewState] = useState(() => {
    const v = window.history.state?.view
    return KNOWN_VIEWS.includes(v) ? v : 'home'
  }) // 'home', 'auth', 'flashcard', 'list', 'add', 'profile', 'arena', 'ielts-roadmap', 'ielts-vocabulary', 'ielts-exercise'
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [configError, setConfigError] = useState(null)
  const [exerciseLevel, setExerciseLevel] = useState(null)
  const [vocabLevel, setVocabLevel] = useState('beginner')
  // Bộ filter dùng chung cho view flashcard + list (?level=&topic=&language=&search=)
  const [vocabFilter, setVocabFilter] = useState({ language: '', level: '', topic: '', search: '' })

  const [pendingView, setPendingView] = useState(null) // màn hình định tới trước khi bị chuyển sang đăng nhập

  // Điều hướng thống nhất: kiểm tra đăng nhập, nhận params, đồng bộ với nút Back của trình duyệt
  const navigate = (newView, params) => {
    let target = newView
    if (PROTECTED_VIEWS.includes(newView) && !user) {
      setPendingView(newView)
      target = 'auth'
    }
    if (params?.level) {
      if (newView === 'ielts-vocabulary') setVocabLevel(params.level)
      else if (newView === 'ielts-exercise') setExerciseLevel(params.level)
    } else if (newView === 'ielts-exercise') {
      setExerciseLevel(null)
    }
    setViewState(target)
    window.history.pushState({ view: target }, '')
    window.scrollTo(0, 0)
  }
  const setView = navigate

  // Nút Back/Forward của trình duyệt
  useEffect(() => {
    window.history.replaceState({ view }, '')
    const onPop = (e) => {
      const v = e.state?.view
      setViewState(KNOWN_VIEWS.includes(v) ? v : 'home')
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Truy cập trực tiếp (F5 / Back) vào màn hình cần đăng nhập khi chưa đăng nhập -> chuyển sang trang đăng nhập
  useEffect(() => {
    if (!authLoading && !user && PROTECTED_VIEWS.includes(view)) {
      setPendingView(view)
      setViewState('auth')
    }
  }, [authLoading, user, view])

  // Startup checks
  useEffect(() => {
    const checkResult = performStartupChecks()
    if (checkResult.hasErrors) {
      setConfigError(checkResult)
    }
  }, [])

  // Fetch vocabularies theo filter hiện tại (flashcard + list dùng cùng bộ filter)
  useEffect(() => {
    if (user && (view === 'flashcard' || view === 'list')) {
      fetchVocabularies()
    }
  }, [view, user, vocabFilter])

  // Reset flashcard khi đổi filter
  useEffect(() => {
    setCurrentIndex(0)
    setShowAnswer(false)
  }, [vocabFilter])

  const handleFilterChange = (patch) => {
    setVocabFilter((prev) => ({ ...prev, ...patch }))
  }

  const fetchVocabularies = async () => {
    try {
      setLoading(true)
      const res = await api.getVocabularies(vocabFilter)
      if (!res?.ok) {
        throw new Error(`Server returned error: ${res?.status || 'unknown'}`)
      }

      const data = res.data
      setVocabularies(data)
      setError(null)
    } catch (err) {
      console.error('Fetch error details:', err)
      if (err.message === 'Failed to fetch') {
        setError('Network Error: Cannot connect to server. Ensure backend is running at http://localhost:5000')
      } else {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleNext = () => {
    setShowAnswer(false)
    setCurrentIndex((prev) => (prev + 1) % vocabularies.length)
  }

  const handlePrevious = () => {
    setShowAnswer(false)
    setCurrentIndex((prev) => (prev - 1 + vocabularies.length) % vocabularies.length)
  }

  const handleDelete = async (id) => {
    try {
      const res = await api.deleteVocabulary(id)
      if (res?.ok) {
        await fetchVocabularies()
        if (currentIndex >= vocabularies.length - 1) {
          setCurrentIndex(0)
        }
      }
    } catch (err) {
      console.error('Error deleting vocabulary:', err)
    }
  }

  const handleAdd = async (newVocabulary) => {
    try {
      const res = await api.addVocabulary(newVocabulary)
      if (res?.ok) {
        await fetchVocabularies()
        setView('flashcard')
      }
    } catch (err) {
      console.error('Error adding vocabulary:', err)
    }
  }

  const handleLogin = (authData) => {
    login(authData)
    // Sau đăng nhập: quay lại màn hình đang định vào (nếu có), mặc định về trang chủ
    const next = pendingView || 'home'
    setPendingView(null)
    setViewState(next)
    window.history.replaceState({ view: next }, '')
  }

  const handleLogout = async () => {
    await logout()
    setPendingView(null)
    setView('home')
  }

  const handleUpdateUser = (updatedUser) => {
    updateUser(updatedUser)
  }

  // Show homepage
  if (view === 'home') {
    return (
      <HomePage
        onGetStarted={() => setView('auth')}
        user={user}
        onLogout={handleLogout}
        onNavigate={navigate}
      />
    )
  }

  // Show configuration error
  if (configError && configError.hasErrors) {
    return (
      <div className="config-error">
        <h1>⚠️ Configuration Required</h1>
        <div className="error-details">
          <pre>{configError.message}</pre>
        </div>
        <div className="error-actions">
          <button onClick={() => window.location.reload()}>
            Reload After Fixing
          </button>
        </div>
      </div>
    )
  }

  // Show auth page
  if (view === 'auth') {
    return <AuthPage onLogin={handleLogin} onBack={() => { setPendingView(null); setView('home') }} />
  }

  // Show profile page
  if (view === 'profile') {
    return <ProfilePage user={user} onUpdateUser={handleUpdateUser} onBack={() => setView('home')} />
  }

  // Show IELTS roadmap page
  if (view === 'ielts-roadmap') {
    return <IELTSRoadmapPage onBack={() => setView('home')} user={user} onNavigate={navigate} />
  }

  // Show IELTS Vocabulary page
  if (view === 'ielts-vocabulary') {
    return <IELTSVocabularyPage 
      onBack={() => setView('ielts-roadmap')} 
      level={vocabLevel} 
    />
  }

  // Show Arena (game)
  if (view === 'arena') {
    return (
      <>
        <Suspense fallback={<div className="loading">Đang tải Đấu trường...</div>}>
          <ArenaApp />
        </Suspense>
        <button className="arena-back" onClick={() => setView('home')}>← Quay lại học tập</button>
      </>
    )
  }

  // Show IELTS exercise page
  if (view === 'ielts-exercise') {
    return <IELTSExercisePage onBack={() => setView('ielts-roadmap')} level={exerciseLevel} user={user} />
  }

  // Chỉ hiển thị trạng thái tải/lỗi cho các màn hình từ vựng; header vẫn luôn hiển thị để người dùng điều hướng được
  const isVocabView = view === 'flashcard' || view === 'list'
  const showLoading = isVocabView && loading
  const showError = isVocabView && !loading && error

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
        <button className="app-brand" onClick={() => setView('home')}>
          LEXICON
        </button>
        <nav className="nav-buttons">
          <button onClick={() => setView('home')}>Trang chủ</button>
          <button
            className={view === 'flashcard' ? 'active' : ''}
            onClick={() => setView('flashcard')}
          >
            Flashcards
          </button>
          <button
            className={view === 'list' ? 'active' : ''}
            onClick={() => setView('list')}
          >
            Danh sách
          </button>
          <button
            className={view === 'add' ? 'active' : ''}
            onClick={() => setView('add')}
          >
            Thêm từ
          </button>
          <button className={view === 'ielts-roadmap' ? 'active' : ''} onClick={() => setView('ielts-roadmap')}>IELTS</button>
          <button onClick={() => setView('arena')}>Đấu trường</button>
          {user && (
            <div className="user-menu">
              <button className="profile-button" onClick={() => setView('profile')}>
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user.fullName} className="user-avatar" />
                ) : !showLoading && !showError && (
                  <span className="user-avatar-placeholder">
                    {user.fullName?.charAt(0) || user.email?.charAt(0) || '?'}
                  </span>
                )}
                <span className="user-name">{user.fullName || user.email}</span>
              </button>
              <button className="logout-button" onClick={handleLogout}>Đăng xuất</button>
            </div>
          )}
          {!user && (
            <div className="user-menu">
              <button className="logout-button" onClick={() => setView('auth')}>Đăng nhập</button>
            </div>
          )}
        </nav>
        </div>
      </header>

      <main className="app-main">
        {(view === 'flashcard' || view === 'list') && (
          <VocabularyFilterBar
            value={vocabFilter}
            onChange={handleFilterChange}
          />
        )}
        {showLoading && <div className="loading">Đang tải từ vựng...</div>}
        {showError && (
          <div className="error">
            <h2>Lỗi kết nối</h2>
            <p>{error}</p>
            <p>Vui lòng đảm bảo backend đang chạy tại http://localhost:5000</p>
            <button onClick={fetchVocabularies}>Thử lại</button>
          </div>
        )}
        {!showLoading && !showError && view === 'flashcard' && vocabularies.length === 0 ? (
          <div className="empty-state">
            <p>Chưa có từ vựng nào. Hãy thêm từ mới!</p>
            <button onClick={() => setView('add')}>Thêm từ vựng</button>
          </div>
        ) : !showLoading && !showError && (
          <>
            {view === 'flashcard' && (
              <VocabularyCard
                vocabulary={vocabularies[currentIndex]}
                showAnswer={showAnswer}
                onToggleAnswer={() => setShowAnswer(!showAnswer)}
                onNext={handleNext}
                onPrevious={handlePrevious}
                currentIndex={currentIndex}
                total={vocabularies.length}
              />
            )}
            {view === 'list' && (
              <VocabularyList
                vocabularies={vocabularies}
                onDelete={handleDelete}
                onRefresh={fetchVocabularies}
              />
            )}
          </>
        )}
        {view === 'add' && (
          <AddVocabulary onAdd={handleAdd} onCancel={() => setView('flashcard')} />
        )}
      </main>
    </div>
  )
}

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </GoogleOAuthProvider>
  )
}

export default App
