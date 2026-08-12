import { useState, useEffect } from 'react'
import './IELTSVocabularyPage.css' // Using the new Japanese aesthetic styling

function IELTSVocabularyPage({ onBack, level = 'band1' }) {
  const [selectedBand, setSelectedBand] = useState(level)
  const [selectedWord, setSelectedWord] = useState(null)
  const [voiceReady, setVoiceReady] = useState(false)
  const [currentVoice, setCurrentVoice] = useState(null)

  // Map old roadmap levels to bands based on prop
  useEffect(() => {
    setSelectedBand(level)
  }, [level])

  const bands = [
    { id: 'band1', name: 'Band 1' },
    { id: 'band2', name: 'Band 2' },
    { id: 'band3', name: 'Band 3' },
    { id: 'band4', name: 'Band 4' },
    { id: 'band5', name: 'Band 5' },
    { id: 'band6', name: 'Band 6' },
    { id: 'band7', name: 'Band 7' },
    { id: 'band8', name: 'Band 8' },
    { id: 'band9', name: 'Band 9' },
  ]

  const vocabData = {
    band1: [
      { word: 'I', type: 'pronoun', meaning: 'Tôi', example: 'I am a student.' },
      { word: 'You', type: 'pronoun', meaning: 'Bạn', example: 'You are my friend.' },
      { word: 'Hello', type: 'noun', meaning: 'Xin chào', example: 'Hello, how are you?' },
      { word: 'Yes', type: 'adverb', meaning: 'Có, vâng', example: 'Yes, I understand.' },
      { word: 'No', type: 'adverb', meaning: 'Không', example: 'No, I don\'t want to.' }
    ],
    band2: [
      { word: 'Apple', type: 'noun', meaning: 'Quả táo', example: 'I eat an apple.' },
      { word: 'Book', type: 'noun', meaning: 'Quyển sách', example: 'This book is good.' },
      { word: 'Car', type: 'noun', meaning: 'Xe hơi', example: 'He drives a car.' },
      { word: 'House', type: 'noun', meaning: 'Ngôi nhà', example: 'They live in a big house.' },
      { word: 'Water', type: 'noun', meaning: 'Nước', example: 'Drink more water.' }
    ],
    band3: [
      { word: 'Accept', type: 'verb', meaning: 'Chấp nhận', example: 'I accept your apology.' },
      { word: 'Basic', type: 'adj', meaning: 'Cơ bản', example: 'We need to learn the basic rules.' },
      { word: 'Challenge', type: 'noun', meaning: 'Thử thách', example: 'This is a big challenge for me.' },
      { word: 'Describe', type: 'verb', meaning: 'Mô tả', example: 'Can you describe the picture?' },
      { word: 'Essential', type: 'adj', meaning: 'Cần thiết', example: 'Water is essential for life.' }
    ],
    band4: [
      { word: 'Achieve', type: 'verb', meaning: 'Đạt được', example: 'She worked hard to achieve her goals.' },
      { word: 'Benefit', type: 'noun', meaning: 'Lợi ích', example: 'There are many benefits to exercise.' },
      { word: 'Create', type: 'verb', meaning: 'Tạo ra', example: 'We need to create a new plan.' },
      { word: 'Develop', type: 'verb', meaning: 'Phát triển', example: 'They want to develop their skills.' },
      { word: 'Environment', type: 'noun', meaning: 'Môi trường', example: 'Protecting the environment is important.' }
    ],
    band5: [
      { word: 'Accommodate', type: 'verb', meaning: 'Cung cấp chỗ ở, đáp ứng', example: 'The hotel can accommodate 500 guests.' },
      { word: 'Beneficial', type: 'adj', meaning: 'Có ích', example: 'Exercise is beneficial to your health.' },
      { word: 'Categorize', type: 'verb', meaning: 'Phân loại', example: 'We can categorize these animals into two groups.' },
      { word: 'Demonstrate', type: 'verb', meaning: 'Chứng minh, minh họa', example: 'Let me demonstrate how this works.' },
      { word: 'Evaluate', type: 'verb', meaning: 'Đánh giá', example: 'They will evaluate your performance.' }
    ],
    band6: [
      { word: 'Adequate', type: 'adj', meaning: 'Đầy đủ', example: 'We have adequate food for the trip.' },
      { word: 'Crucial', type: 'adj', meaning: 'Quan trọng', example: 'It is crucial to follow the instructions.' },
      { word: 'Implement', type: 'verb', meaning: 'Thực hiện', example: 'The company will implement new rules.' },
      { word: 'Modify', type: 'verb', meaning: 'Chỉnh sửa', example: 'You should modify your design slightly.' },
      { word: 'Promote', type: 'verb', meaning: 'Thúc đẩy', example: 'This campaign will promote healthy eating.' }
    ],
    band7: [
      { word: 'Acumen', type: 'noun', meaning: 'Sự nhạy bén', example: 'He lacks the business acumen to succeed.' },
      { word: 'Burgeon', type: 'verb', meaning: 'Phát triển nhanh chóng', example: 'The city\'s suburbs have burgeoned.' },
      { word: 'Cacophony', type: 'noun', meaning: 'Âm thanh chói tai', example: 'A cacophony of alarms woke me up.' },
      { word: 'Dichotomy', type: 'noun', meaning: 'Sự phân đôi, đối lập', example: 'There is a dichotomy between theory and practice.' },
      { word: 'Enigma', type: 'noun', meaning: 'Điều bí ẩn', example: 'His past remains an enigma.' }
    ],
    band8: [
      { word: 'Abrogate', type: 'verb', meaning: 'Hủy bỏ', example: 'The treaty was abrogated in 1929.' },
      { word: 'Bellicose', type: 'adj', meaning: 'Hiếu chiến', example: 'The general made some bellicose statements.' },
      { word: 'Calumny', type: 'noun', meaning: 'Lời vu khống', example: 'He was the target of calumny for his unpopular beliefs.' },
      { word: 'Deleterious', type: 'adj', meaning: 'Có hại', example: 'These drugs have a proven deleterious effect.' },
      { word: 'Ephemeral', type: 'adj', meaning: 'Phù du, chóng tàn', example: 'Fame in the pop world is largely ephemeral.' }
    ],
    band9: [
      { word: 'Alacrity', type: 'noun', meaning: 'Sự sốt sắng', example: 'She accepted the invitation with alacrity.' },
      { word: 'Conundrum', type: 'noun', meaning: 'Câu đố, khó khăn', example: 'Arranging childcare is a conundrum for working parents.' },
      { word: 'Ebullient', type: 'adj', meaning: 'Sôi nổi, tràn đầy năng lượng', example: 'He wasn\'t his usual ebullient self.' },
      { word: 'Fastidious', type: 'adj', meaning: 'Khó tính, tỉ mỉ', example: 'He is very fastidious about how a suitcase should be packed.' },
      { word: 'Obfuscate', type: 'verb', meaning: 'Làm mờ mịt, gây bối rối', example: 'The new rule is more likely to obfuscate people than enlighten them.' }
    ]
  }

  const words = vocabData[selectedBand] || vocabData['band1']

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

  const handleWordClick = (word) => {
    setSelectedWord(word)
    speakWord(word.word)
  }

  return (
    <div className="ielts-vocab-page">
      <header className="vocab-header">
        <button className="back-btn-vocab" onClick={onBack}>
          <span>←</span> Quay lại
        </button>
        <h2>Từ vựng IELTS</h2>
        <p>Chọn Band điểm để khám phá từ vựng</p>
      </header>

      {/* Band Selector Tabs */}
      <div className="band-selector">
        {bands.map(band => (
          <button
            key={band.id}
            className={`band-btn ${selectedBand === band.id ? 'active' : ''}`}
            onClick={() => {
              setSelectedBand(band.id)
              setSelectedWord(null)
            }}
          >
            {band.name}
          </button>
        ))}
      </div>

      <main className="vocab-content">
        <div className="vocab-grid">
          {words.map((item, index) => (
            <div 
              key={index}
              className={`vocab-card ${selectedWord === item ? 'selected' : ''}`}
              onClick={() => handleWordClick(item)}
            >
              <div className="vocab-word">{item.word}</div>
              <div className="vocab-type">{item.type}</div>
              <div className="vocab-meaning">{item.meaning}</div>
            </div>
          ))}
        </div>

        {selectedWord && (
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
            <div className="detail-info">
              <div className="info-row">
                <span className="info-label">Loại từ</span>
                <span className="info-value">{selectedWord.type}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Nghĩa</span>
                <span className="info-value">{selectedWord.meaning}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Ví dụ</span>
                <span className="info-value">"{selectedWord.example}"</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default IELTSVocabularyPage
