import { useState, useEffect, lazy, Suspense, useCallback } from 'react'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './App.css'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import AuthPage from './pages/AuthPage'
import ProfilePage from './pages/ProfilePage'
import IELTSRoadmapPage from './pages/IELTSRoadmapPage'
import IELTSExercisePage from './pages/IELTSExercisePage'
import IELTSVocabularyPage from './pages/IELTSVocabularyPage'
import GrammarPage from './pages/GrammarPage'
import VocabularyCard from './components/VocabularyCard'
import VocabularyList from './components/VocabularyList'
import AddVocabulary from './components/AddVocabulary'
import VocabularyFilterBar from './components/VocabularyFilterBar'
import { AuthProvider, useAuth } from './context/AuthContext'
import api from './utils/api'
import { performStartupChecks } from './utils/errorHandler'

const ArenaApp = lazy(() => import('./ArenaRoute.jsx'))

const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com'

const PROTECTED_VIEWS = ['flashcard', 'list', 'add', 'profile']
const KNOWN_VIEWS = [
  'home',
  'auth',
  'arena',
  'grammar',
  'ielts-roadmap',
  'ielts-vocabulary',
  'ielts-exercise',
  ...PROTECTED_VIEWS,
]

const JAPANESE_CHAR_RE = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/
const isEnglishVocab = (v) =>
  v && v.languageId !== 2 && !JAPANESE_CHAR_RE.test(`${v.word || ''} ${v.reading || ''}`)

function AppContent() {
  const { user, login, logout, updateUser, loading: authLoading } = useAuth()
  const [vocabularies, setVocabularies] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [view, setViewState] = useState(() => {
    const v = window.history.state?.view
    return KNOWN_VIEWS.includes(v) ? v : 'home'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [configError, setConfigError] = useState(null)
  const [exerciseLevel, setExerciseLevel] = useState(null)
  const [vocabLevel, setVocabLevel] = useState('beginner')
  const [vocabFilter, setVocabFilter] = useState({ language: 'EN', level: '', topic: '', search: '' })
  const [pendingView, setPendingView] = useState(null)

  const navigate = useCallback(
    (newView, params) => {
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
    },
    [user],
  )

  useEffect(() => {
    window.history.replaceState({ view }, '')
    const onPop = (e) => {
      const v = e.state?.view
      const next = KNOWN_VIEWS.includes(v) ? v : 'home'
      setViewState(next)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!authLoading && !user && PROTECTED_VIEWS.includes(view)) {
      setPendingView(view)
      setViewState('auth')
    }
  }, [authLoading, user, view])

  useEffect(() => {
    const checkResult = performStartupChecks()
    if (checkResult.hasErrors) {
      setConfigError(checkResult)
    }
  }, [])

  const fetchVocabularies = useCallback(async () => {
    try {
      setLoading(true)
      const res = await api.getVocabularies({ ...vocabFilter, language: 'EN' })
      if (!res?.ok) {
        throw new Error(`Server returned error: ${res?.status || 'unknown'}`)
      }
      const rows = Array.isArray(res.data) ? res.data.filter(isEnglishVocab) : []
      setVocabularies(rows)
      setError(null)
    } catch (err) {
      console.error('Fetch error details:', err)
      if (err.message === 'Failed to fetch') {
        setError('Không thể kết nối máy chủ. Hãy đảm bảo backend đang chạy tại http://localhost:5000')
      } else {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }, [vocabFilter])

  useEffect(() => {
    if (user && (view === 'flashcard' || view === 'list')) {
      fetchVocabularies()
    }
  }, [view, user, fetchVocabularies])

  useEffect(() => {
    setCurrentIndex(0)
    setShowAnswer(false)
  }, [vocabFilter])

  const handleFilterChange = (patch) => {
    setVocabFilter((prev) => ({ ...prev, ...patch }))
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
        navigate('flashcard')
      }
    } catch (err) {
      console.error('Error adding vocabulary:', err)
    }
  }

  const handleLogin = (authData) => {
    login(authData)
    const next = pendingView || 'home'
    setPendingView(null)
    setViewState(next)
    window.history.replaceState({ view: next }, '')
  }

  const handleLogout = async () => {
    await logout()
    setPendingView(null)
    navigate('home')
  }

  if (configError && configError.hasErrors) {
    return (
      <div className="config-error">
        <h1>⚠️ Configuration Required</h1>
        <div className="error-details">
          <pre>{configError.message}</pre>
        </div>
        <div className="error-actions">
          <button onClick={() => window.location.reload()}>Reload After Fixing</button>
        </div>
      </div>
    )
  }

  if (view === 'auth') {
    return (
      <AuthPage
        onLogin={handleLogin}
        onBack={() => {
          setPendingView(null)
          navigate('home')
        }}
      />
    )
  }

  const renderPage = () => {
    if (view === 'home') {
      return <HomePage user={user} onNavigate={navigate} />
    }

    if (view === 'arena') {
      return (
        <Suspense fallback={<div className="loading">Đang tải Đấu trí...</div>}>
          <ArenaApp userName={user?.fullName || user?.email || null} />
        </Suspense>
      )
    }

    if (view === 'grammar') {
      return <GrammarPage />
    }

    if (view === 'profile') {
      return (
        <ProfilePage user={user} onUpdateUser={updateUser} onBack={() => navigate('home')} />
      )
    }

    if (view === 'ielts-roadmap') {
      return <IELTSRoadmapPage onBack={() => navigate('home')} user={user} onNavigate={navigate} />
    }

    if (view === 'ielts-vocabulary') {
      return <IELTSVocabularyPage onBack={() => navigate('ielts-roadmap')} level={vocabLevel} />
    }

    if (view === 'ielts-exercise') {
      return (
        <IELTSExercisePage
          onBack={() => navigate('ielts-roadmap')}
          level={exerciseLevel}
          user={user}
        />
      )
    }

    // Flashcard / Vocabulary List / Add Vocabulary views
    const isVocabView = view === 'flashcard' || view === 'list'
    const showLoading = isVocabView && loading
    const showError = isVocabView && !loading && error

    return (
      <div className="vocab-workspace">
        {isVocabView && (
          <VocabularyFilterBar
            value={vocabFilter}
            onChange={handleFilterChange}
            fixedLanguage="EN"
          />
        )}
        {showLoading && <div className="loading">Đang tải từ vựng...</div>}
        {showError && (
          <div className="error card">
            <h2>Lỗi kết nối</h2>
            <p>{error}</p>
            <button className="btn" onClick={fetchVocabularies}>
              Thử lại
            </button>
          </div>
        )}
        {!showLoading && !showError && view === 'flashcard' && vocabularies.length === 0 ? (
          <div className="empty-state card">
            <p>Chưa có từ vựng nào. Hãy thêm từ mới hoặc học từ kho IELTS!</p>
            <div className="empty-actions">
              <button className="btn" onClick={() => navigate('add')}>
                Thêm từ vựng
              </button>
              <button
                className="btn btn-outline"
                onClick={() => navigate('ielts-vocabulary', { level: 'beginner' })}
              >
                Mở kho từ IELTS
              </button>
            </div>
          </div>
        ) : (
          !showLoading &&
          !showError && (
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
          )
        )}
        {view === 'add' && (
          <AddVocabulary onAdd={handleAdd} onCancel={() => navigate('flashcard')} />
        )}
      </div>
    )
  }

  // Keep AppShell mounted so ArenaExperience never unmounts when entering full-screen battle;
  // .arena-fullscreen covers the viewport at z-index: 200.
  return (
    <AppShell view={view} onNavigate={navigate} user={user} onLogout={handleLogout}>
      {renderPage()}
    </AppShell>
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
