import { useState, useEffect } from 'react'
import api from '../utils/api'
import { ieltsFlashcards } from '../data/ieltsFlashcards'
import VocabularyFilterBar from '../components/VocabularyFilterBar'
import './IELTSVocabularyPage.css'

/**
 * Trang từ vựng IELTS dùng dữ liệu thật từ backend:
 * GET /api/vocabularies?language=EN&level=&topic=&search=
 * Ảnh lấy từ vocabulary_images ( trả về trong field `images` của DTO ).
 */
function IELTSVocabularyPage({ onBack, level = 'beginner' }) {
  const [filter, setFilter] = useState({ language: 'EN', level, topic: '', search: '' })
  const [vocabularies, setVocabularies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedWord, setSelectedWord] = useState(null)
  const [voiceReady, setVoiceReady] = useState(false)
  const [currentVoice, setCurrentVoice] = useState(null)

  // Đồng bộ level khi điều hướng từ roadmap
  useEffect(() => {
    setFilter((f) => ({ ...f, level }))
  }, [level])

  const fetchVocabularies = async () => {
    try {
      setLoading(true)
      const res = await api.getVocabularies(filter)
      if (!res?.ok) throw new Error(res?.status ? `Server error: ${res.status}` : 'Lỗi không xác định')
      setVocabularies(res.data || [])
      setError(null)
    } catch (err) {
      console.warn('Fetch vocabularies failed, falling back to local IELTS dataset:', err)
      const q = (filter.search || '').trim().toLowerCase()
      const local = (ieltsFlashcards.academic || []).filter((item) => {
        if (filter.level && item.level !== filter.level) return false
        if (filter.topic && item.category !== filter.topic) return false
        if (q && !item.word.toLowerCase().includes(q) && !item.meaning.toLowerCase().includes(q)) return false
        return true
      })
      setVocabularies(local)
      setError(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchVocabularies()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter])

  // Load English voice
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices()
      const englishVoice = voices.find(v => v.lang.startsWith('en-US') || v.lang.startsWith('en-GB') || v.lang.startsWith('en'))
      if (englishVoice) {
        setCurrentVoice(englishVoice)
        setVoiceReady(true)
      }
    }
    loadVoices()
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices
    }
  }, [])

  const speakWord = (text) => {
    if (voiceReady && currentVoice) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.voice = currentVoice
      utterance.rate = 0.9
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleWordClick = (vocab) => {
    setSelectedWord(vocab)
    speakWord(vocab.word)
  }

  return (
    <div className="ielts-vocab-page">
      <header className="vocab-header">
        <button className="back-btn-vocab" onClick={onBack}>
          <span>←</span> Quay lại
        </button>
        <h2>Từ vựng IELTS</h2>
        <p>Lọc theo trình độ và chủ đề — dữ liệu từ database</p>
      </header>

      <VocabularyFilterBar
        value={filter}
        onChange={(patch) => setFilter((f) => ({ ...f, ...patch }))}
        fixedLanguage="EN"
      />

      <main className="vocab-content">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', fontSize: '1.1rem', color: '#6b7280' }}>
            Đang tải từ vựng...
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#ef4444', marginBottom: '12px' }}>⚠️ {error}</p>
            <button
              onClick={fetchVocabularies}
              style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', background: '#3b82f6', color: '#fff', cursor: 'pointer' }}
            >
              Thử lại
            </button>
          </div>
        ) : vocabularies.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
            Không có từ nào khớp bộ lọc hiện tại.
          </div>
        ) : (
          <div className="vocab-grid">
            {vocabularies.map((vocab) => (
              <div
                key={vocab.id}
                className={`vocab-card ${selectedWord?.id === vocab.id ? 'selected' : ''}`}
                onClick={() => handleWordClick(vocab)}
              >
                {vocab.images?.length > 0 && (
                  <img src={vocab.images[0]} alt={vocab.word} className="vocab-card-image" />
                )}
                <div className="vocab-word">{vocab.word}</div>
                {(vocab.reading || vocab.pronunciation) && (
                  <div className="vocab-phonetics">{vocab.reading || vocab.pronunciation}</div>
                )}
                <div className="vocab-meaning">{vocab.meaning}</div>
                <div className="vocab-tags">
                  <span className="vocab-tag level">{vocab.level}</span>
                  <span className="vocab-tag topic">{vocab.category}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedWord && !loading && (
          <div className="vocab-detail-panel">
            <div className="detail-header">
              <h3>{selectedWord.word}</h3>
              <button
                className="btn-play-audio"
                onClick={() => speakWord(selectedWord.word)}
                title="Nghe lại"
              >
                🔊
              </button>
            </div>
            {(selectedWord.reading || selectedWord.pronunciation) && (
              <div style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '10px' }}>
                {selectedWord.reading || selectedWord.pronunciation}
              </div>
            )}
            {selectedWord.images?.length > 0 && (
              <img
                src={selectedWord.images[0]}
                alt={selectedWord.word}
                style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', borderRadius: '12px', marginBottom: '12px' }}
              />
            )}
            <div className="detail-info">
              <div className="info-row">
                <span className="info-label">Nghĩa</span>
                <span className="info-value">{selectedWord.meaning}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Ví dụ</span>
                <span className="info-value">"{selectedWord.example}"</span>
              </div>
              <div className="info-row">
                <span className="info-label">Trình độ</span>
                <span className="info-value">{selectedWord.level}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Chủ đề</span>
                <span className="info-value">{selectedWord.category}</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default IELTSVocabularyPage
