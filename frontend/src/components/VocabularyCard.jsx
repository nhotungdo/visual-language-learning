import { useState } from 'react'
import './VocabularyCard.css'
import { API_URL } from '../utils/api'

function VocabularyCard({ vocabulary, showAnswer, onToggleAnswer, onNext, onPrevious, currentIndex, total }) {
  const [imageError, setImageError] = useState(false)
  // Resolve image URL từ DTO mới của API (images: mảng url) hoặc các shape cũ:
  // - `images` (mảng url) từ /api/vocabularies (từ vocabulary_images)
  // - `imageUrl` trên object vocabulary
  // - `vocabularyImages` (hoặc `VocabularyImages`) array với `imageUrl` trên từng item
  const resolvedImageUrl = vocabulary?.images?.[0]
    || vocabulary?.imageUrl
    || vocabulary?.vocabularyImages?.[0]?.imageUrl
    || vocabulary?.VocabularyImages?.[0]?.imageUrl

  // If server returns a relative path (e.g. "/uploads/.."), prefix with API_URL
  let imgSrc = resolvedImageUrl
  if (imgSrc && !imgSrc.startsWith('http')) {
    imgSrc = `${API_URL}${imgSrc.startsWith('/') ? '' : '/'}${imgSrc}`
  }
  return (
    <div className="vocabulary-card-container">
      <div className="progress-indicator">
        <span>{currentIndex + 1} / {total}</span>
      </div>

      <div className={`vocabulary-card ${showAnswer ? 'flipped' : ''}`}>
        <div className="card-front">
          <div className="card-image">
            {!imageError ? (
              <img 
                src={imgSrc} 
                alt={vocabulary.word}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="image-placeholder">🖼️</div>
            )}
          </div>
          <div className="card-content">
            <h2 className="word">{vocabulary.word}</h2>
            <span className="category-badge">{[vocabulary.level, vocabulary.category].filter(Boolean).join(' · ')}</span>
            <button className="reveal-button" onClick={onToggleAnswer}>
              Hiện đáp án
            </button>
          </div>
        </div>

        <div className="card-back">
          <div className="card-image">
            {!imageError ? (
              <img 
                src={imgSrc} 
                alt={vocabulary.word}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="image-placeholder">🖼️</div>
            )}
          </div>
          <div className="card-content">
            <h2 className="word">{vocabulary.word}</h2>
            {vocabulary.reading && <div className="reading">{vocabulary.reading}</div>}
            <h3 className="translation">{vocabulary.meaning}</h3>
            {vocabulary.example && (
              <p className="example">
                <strong>Ví dụ:</strong> {vocabulary.example}
              </p>
            )}
            <span className="category-badge">{[vocabulary.level, vocabulary.category].filter(Boolean).join(' · ')}</span>
            <button className="reveal-button" onClick={onToggleAnswer}>
              Ẩn đáp án
            </button>
          </div>
        </div>
      </div>

      <div className="navigation-buttons">
        <button onClick={onPrevious} className="nav-btn">
          ← Trước
        </button>
        <button onClick={onNext} className="nav-btn">
          Tiếp →
        </button>
      </div>
    </div>
  )
}

export default VocabularyCard
