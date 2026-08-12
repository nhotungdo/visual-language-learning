import { useState } from 'react'
import './ExercisePage.css'

function JLPTExercisePage({ onBack, level, user }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [userAnswers, setUserAnswers] = useState([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [selectedLevel, setSelectedLevel] = useState(level || 'n5')

  // Level display names
  const levelNames = {
    n5: 'N5 (初級)',
    n4: 'N4 (初中級)',
    n3: 'N3 (中級)',
    n2: 'N2 (中上級)',
    n1: 'N1 (上級)'
  }

  // Get questions based on level
  const getQuestionsByLevel = () => {
    const questionBank = {
      n5: [
        {
          id: 1,
          type: 'Hiragana',
          question: '次のひらがなの読み方として正しいものを選びなさい。',
          kanji: 'あ',
          image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400',
          imageAlt: 'Japanese hiragana character',
          options: [
            'a',
            'i',
            'u',
            'e'
          ],
          correctAnswer: 0,
          explanation: 'Chữ "あ" được đọc là "a". Đây là ký tự đầu tiên trong bảng chữ cái Hiragana.'
        },
        {
          id: 2,
          type: 'Vocabulary',
          question: '「こんにちは」の意味として正しいものを選びなさい。',
          image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400',
          imageAlt: 'Japanese greeting',
          options: [
            'Good morning',
            'Hello / Good afternoon',
            'Good night',
            'Goodbye'
          ],
          correctAnswer: 1,
          explanation: '"こんにちは" (Konnichiwa) là lời chào dùng vào ban ngày, có nghĩa là "Xin chào" hoặc "Chào buổi chiều".'
        },
        {
          id: 3,
          type: 'Grammar',
          question: '次の文の（　）に入る最も適当な助詞を選びなさい。\n私（　）学生です。',
          options: [
            'は',
            'が',
            'を',
            'に'
          ],
          correctAnswer: 0,
          explanation: 'Trợ từ "は" (wa) dùng để chỉ chủ đề của câu. "私は学生です" có nghĩa là "Tôi là học sinh".'
        },
        {
          id: 4,
          type: 'Kanji',
          question: '次の漢字の読み方として最も適当なものを選びなさい。',
          kanji: '一',
          image: 'https://images.unsplash.com/photo-1604357209793-fca5dca89f97?w=400',
          imageAlt: 'Number one in Japanese',
          mnemonic: '一本の横線 = 数字の1',
          options: [
            'いち',
            'に',
            'さん',
            'よん'
          ],
          correctAnswer: 0,
          explanation: 'Chữ Hán "一" được đọc là "ichi", tượng trưng cho số 1.'
        },
        {
          id: 5,
          type: 'Vocabulary',
          question: '「ありがとう」の意味として正しいものを選びなさい。',
          image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400',
          imageAlt: 'Japanese thank you',
          options: [
            'Sorry',
            'Thank you',
            'Excuse me',
            'Please'
          ],
          correctAnswer: 1,
          explanation: '"ありがとう" (Arigatou) có nghĩa là "Cảm ơn", dùng để bày tỏ sự biết ơn.'
        }
      ],
      n4: [
        {
          id: 1,
          type: 'Kanji',
          question: '次の漢字の読み方として最も適当なものを選びなさい。',
          kanji: '学校',
          image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
          imageAlt: 'School building',
          mnemonic: '学ぶ場所 = 学校 (Place to learn = school)',
          options: [
            'がっこう',
            'がくこう',
            'がっこ',
            'がくこ'
          ],
          correctAnswer: 0,
          explanation: 'Từ "学校" đọc là "gakkou" (Trường học). Tuy "学" đọc là "gaku", nhưng khi ghép âm sẽ xảy ra hiện tượng biến âm thành "gakkou".'
        },
        {
          id: 2,
          type: 'Vocabulary',
          question: '次の文の（　）に入る最も適当な言葉を選びなさい。\n毎朝、公園で（　）をします。',
          image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400',
          imageAlt: 'Person jogging in park',
          options: [
            'ジョギング',
            'スイミング',
            'クッキング',
            'ショッピング'
          ],
          correctAnswer: 0,
          explanation: 'Hoạt động thể dục phù hợp nhất diễn ra ở công viên trong các đáp án là "ジョギング" (chạy bộ).'
        },
        {
          id: 3,
          type: 'Grammar',
          question: '次の文の（　）に入る最も適当な助詞を選びなさい。\n友達（　）映画を見に行きました。',
          options: [
            'と',
            'に',
            'で',
            'を'
          ],
          correctAnswer: 0,
          explanation: 'Trợ từ "と" (to) được dùng để chỉ đối tượng cùng thực hiện một hành động (cùng với ai đó).'
        },
        {
          id: 4,
          type: 'Reading',
          question: '次の文章の内容として正しいものを選びなさい。',
          passage: '昨日、友達と買い物に行きました。新しい服を買いました。とても楽しかったです。',
          options: [
            '一人で買い物に行った',
            '友達と買い物に行った',
            '服を買わなかった',
            '楽しくなかった'
          ],
          correctAnswer: 1,
          explanation: 'Đoạn văn đã nêu rõ ràng là "友達と買い物に行きました" (Tôi đã đi mua sắm cùng bạn).'
        },
        {
          id: 5,
          type: 'Vocabulary',
          question: '「便利」の意味として最も適当なものを選びなさい。',
          options: [
            'Inconvenient',
            'Convenient',
            'Expensive',
            'Cheap'
          ],
          correctAnswer: 1,
          explanation: '"便利" (benri) có nghĩa là "tiện lợi", dễ sử dụng hoặc thuận tiện.'
        }
      ],
      n3: [
        {
          id: 1,
          type: 'Kanji',
          question: '次の漢字の読み方として最も適当なものを選びなさい。',
          kanji: '経済',
          image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400',
          imageAlt: 'Economy and finance',
          mnemonic: '経験 + 済む = 経済 (Experience + Complete = Economy)',
          options: [
            'けいざい',
            'きょうざい',
            'けいさい',
            'きょうさい'
          ],
          correctAnswer: 0,
          explanation: 'Từ "経済" đọc là "keizai" (Kinh tế), dùng để chỉ các hoạt động kinh tế hoặc ngành kinh tế học.'
        },
        {
          id: 2,
          type: 'Grammar',
          question: '次の文の（　）に入る最も適当な表現を選びなさい。\n雨が降りそうだから、傘を（　）。',
          options: [
            '持っていく',
            '持っている',
            '持ってくる',
            '持っていた'
          ],
          correctAnswer: 0,
          explanation: '"持っていく" (motte iku) biểu thị hành động mang một vật rời xa khỏi vị trí của người nói.'
        },
        {
          id: 3,
          type: 'Reading',
          question: '次の文章の内容として正しいものを選びなさい。',
          passage: '日本の四季は美しいです。春には桜が咲き、夏は海で泳ぎ、秋は紅葉を楽しみ、冬は雪で遊びます。',
          image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=400',
          imageAlt: 'Four seasons in Japan',
          options: [
            '日本には二つの季節があります',
            '春には紅葉が見られます',
            '日本の四季はそれぞれ特徴があります',
            '冬には桜が咲きます'
          ],
          correctAnswer: 2,
          explanation: 'Đoạn văn miêu tả đặc điểm riêng biệt của bốn mùa: xuân, hạ, thu, đông.'
        },
        {
          id: 4,
          type: 'Vocabulary',
          question: '「実施する」の意味として最も適当なものを選びなさい。',
          options: [
            'To plan',
            'To implement / carry out',
            'To cancel',
            'To postpone'
          ],
          correctAnswer: 1,
          explanation: '"実施する" (jisshi suru) mang ý nghĩa tiến hành hoặc thực hiện một kế hoạch nào đó trong thực tế.'
        },
        {
          id: 5,
          type: 'Grammar',
          question: '次の文の（　）に入る最も適当な表現を選びなさい。\n彼は日本語が話せる（　）、漢字も読めます。',
          options: [
            'だけでなく',
            'しかし',
            'それで',
            'または'
          ],
          correctAnswer: 0,
          explanation: 'Mẫu câu "〜だけでなく" có nghĩa là "không chỉ... mà còn...", dùng để bổ sung thêm thông tin.'
        }
      ],
      n2: [
        {
          id: 1,
          type: 'Kanji',
          question: '次の漢字の読み方として最も適当なものを選びなさい。',
          kanji: '環境',
          options: [
            'かんきょう',
            'かんけい',
            'げんきょう',
            'げんけい'
          ],
          correctAnswer: 0,
          explanation: 'Từ "環境" đọc là "kankyou" (Môi trường), dùng để chỉ hoàn cảnh xung quanh hoặc môi trường tự nhiên.'
        },
        {
          id: 2,
          type: 'Grammar',
          question: '次の文の（　）に入る最も適当な表現を選びなさい。\n彼は忙しい（　）、毎日運動している。',
          options: [
            'にもかかわらず',
            'おかげで',
            'ために',
            'ように'
          ],
          correctAnswer: 0,
          explanation: 'Mẫu câu "〜にもかかわらず" biểu thị sự nhượng bộ, nghịch lý, có nghĩa là "mặc dù...".'
        },
        {
          id: 3,
          type: 'Reading',
          question: '次の文章から筆者の意見として最も適当なものを選びなさい。',
          passage: '技術の発展により、私たちの生活は便利になった。しかし、人と人とのコミュニケーションが減少しているという問題もある。技術と人間関係のバランスを考える必要がある。',
          options: [
            '技術の発展は完全に良いことだ',
            '技術は使うべきではない',
            '技術と人間関係のバランスが重要だ',
            'コミュニケーションは不要だ'
          ],
          correctAnswer: 2,
          explanation: 'Sau khi nêu ra những mặt lợi và hại của công nghệ, tác giả nhấn mạnh sự cần thiết của việc cân bằng.'
        },
        {
          id: 4,
          type: 'Vocabulary',
          question: '「促進する」の意味として最も適当なものを選びなさい。',
          options: [
            'To prevent',
            'To promote / facilitate',
            'To delay',
            'To ignore'
          ],
          correctAnswer: 1,
          explanation: '"促進する" (sokushin suru) mang ý nghĩa thúc đẩy, đẩy nhanh tiến độ hoặc hỗ trợ sự phát triển.'
        },
        {
          id: 5,
          type: 'Grammar',
          question: '次の文の（　）に入る最も適当な表現を選びなさい。\n彼女は医者になる（　）、毎日勉強している。',
          options: [
            'べく',
            'まい',
            'っぽい',
            'がち'
          ],
          correctAnswer: 0,
          explanation: 'Mẫu ngữ pháp "〜べく" diễn tả mục đích, mang ý nghĩa "để (làm gì đó)".'
        }
      ],
      n1: [
        {
          id: 1,
          type: 'Kanji',
          question: '次の漢字の読み方として最も適当なものを選びなさい。',
          kanji: '顕著',
          options: [
            'けんちょ',
            'けんじょ',
            'げんちょ',
            'げんじょ'
          ],
          correctAnswer: 0,
          explanation: 'Từ "顕著" đọc là "kencho" (Nổi bật, rõ rệt), có nghĩa là rất rõ ràng và dễ nhận thấy.'
        },
        {
          id: 2,
          type: 'Grammar',
          question: '次の文の（　）に入る最も適当な表現を選びなさい。\n彼の努力（　）、プロジェクトは成功した。',
          options: [
            'あっての',
            'あっても',
            'あれば',
            'あるから'
          ],
          correctAnswer: 0,
          explanation: 'Mẫu ngữ pháp "〜あっての" mang ý nghĩa "nhờ có... mới có...", biểu thị một điều kiện không thể thiếu.'
        },
        {
          id: 3,
          type: 'Reading',
          question: '次の文章における筆者の主張として最も適当なものを選びなさい。',
          passage: 'グローバル化が進む現代において、異文化理解は単なる知識の習得にとどまらず、多様な価値観を尊重し、共存する姿勢が求められる。表面的な理解ではなく、深層的な文化の本質を理解することが重要である。',
          options: [
            '異文化理解は知識だけで十分だ',
            '表面的な理解で問題ない',
            '深層的な文化理解と共存の姿勢が必要だ',
            'グローバル化は不要だ'
          ],
          correctAnswer: 2,
          explanation: 'Tác giả nhấn mạnh tầm quan trọng của việc thấu hiểu văn hóa ở tầng sâu (hơn là hiểu hời hợt) và thái độ chung sống hòa bình.'
        },
        {
          id: 4,
          type: 'Vocabulary',
          question: '「顕在化する」の意味として最も適当なものを選びなさい。',
          options: [
            'To hide',
            'To become apparent / manifest',
            'To disappear',
            'To ignore'
          ],
          correctAnswer: 1,
          explanation: '"顕在化する" (kenzaika suru) mang ý nghĩa phơi bày ra, hiện hình (những thứ đang bị che giấu).'
        },
        {
          id: 5,
          type: 'Grammar',
          question: '次の文の（　）に入る最も適当な表現を選びなさい。\n彼は優秀である（　）、謙虚な性格だ。',
          options: [
            'にして',
            'として',
            'ばかりに',
            'ものの'
          ],
          correctAnswer: 0,
          explanation: 'Mẫu ngữ pháp "〜にして" mang ý nghĩa "đồng thời là...", dùng để chỉ hai tính chất cùng tồn tại.'
        }
      ]
    }

    return questionBank[selectedLevel] || questionBank.n5
  }

  const questions = getQuestionsByLevel()

  const handleLevelChange = (newLevel) => {
    setSelectedLevel(newLevel)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setUserAnswers([])
    setShowFeedback(false)
    setShowResults(false)
    setScore(0)
  }

  const handleAnswerSelect = (index) => {
    if (!showFeedback) {
      setSelectedAnswer(index)
      
      // Auto check answer
      setShowFeedback(true)
      const isCorrect = index === questions[currentQuestion].correctAnswer
      
      const newAnswers = [...userAnswers]
      newAnswers[currentQuestion] = {
        selected: index,
        correct: isCorrect
      }
      setUserAnswers(newAnswers)

      if (isCorrect) {
        setScore(prev => prev + 1)
      }
    }
  }

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return

    setShowFeedback(true)
    const isCorrect = selectedAnswer === questions[currentQuestion].correctAnswer
    
    const newAnswers = [...userAnswers]
    newAnswers[currentQuestion] = {
      selected: selectedAnswer,
      correct: isCorrect
    }
    setUserAnswers(newAnswers)

    if (isCorrect) {
      setScore(score + 1)
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(userAnswers[currentQuestion + 1]?.selected ?? null)
      setShowFeedback(userAnswers[currentQuestion + 1] !== undefined)
    } else {
      setShowResults(true)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedAnswer(userAnswers[currentQuestion - 1]?.selected ?? null)
      setShowFeedback(userAnswers[currentQuestion - 1] !== undefined)
    }
  }

  const handleRetry = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setUserAnswers([])
    setShowFeedback(false)
    setShowResults(false)
    setScore(0)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const currentQ = questions[currentQuestion]
  const isCorrect = selectedAnswer === currentQ.correctAnswer

  return (
    <div className="exercise-page jlpt-theme">
      <header className="exercise-header">
        <div className="header-top">
          <div className="header-left">
            <button className="exercise-back-button" onClick={onBack}>
              ← 戻る
            </button>
            <h1 className="exercise-title">🇯🇵 JLPT 練習問題</h1>
          </div>
          <div className="header-stats">
            <div className="level-selector">
              <select 
                value={selectedLevel} 
                onChange={(e) => handleLevelChange(e.target.value)}
                className="level-select jlpt-select"
              >
                <option value="n5">N5 (初級)</option>
                <option value="n4">N4 (初中級)</option>
                <option value="n3">N3 (中級)</option>
                <option value="n2">N2 (中上級)</option>
                <option value="n1">N1 (上級)</option>
              </select>
            </div>
            <div className="stat-item">
              <span className="stat-icon">📝</span>
              <span>{currentQuestion + 1}/{questions.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">✅</span>
              <span>{score} 正解</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">⭐</span>
              <span>{Math.round((score / (currentQuestion + 1)) * 100)}%</span>
            </div>
          </div>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </header>

      <main className="exercise-content">
        <div className="exercise-card">
          <div className="question-header">
            <span className="question-number">問題 {currentQuestion + 1}</span>
            <span className="question-type">{currentQ.type}</span>
          </div>

          <div className="question-content">
            <h3 className="question-text">{currentQ.question}</h3>

            {currentQ.image && (
              <div className="question-image-container">
                <img 
                  src={currentQ.image} 
                  alt={currentQ.imageAlt || 'Question illustration'} 
                  className="question-image"
                  style={{
                    width: '100%',
                    maxWidth: '400px',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '12px',
                    margin: '1.5rem auto',
                    display: 'block',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                />
              </div>
            )}

            {currentQ.kanji && (
              <div style={{
                fontSize: '3rem',
                textAlign: 'center',
                padding: '2rem',
                background: '#f7fafc',
                borderRadius: '12px',
                margin: '1.5rem 0',
                color: '#2d3748',
                fontWeight: 'bold'
              }}>
                {currentQ.kanji}
                {currentQ.mnemonic && (
                  <div style={{
                    fontSize: '0.9rem',
                    color: '#718096',
                    marginTop: '1rem',
                    fontWeight: 'normal',
                    fontStyle: 'italic'
                  }}>
                    💡 {currentQ.mnemonic}
                  </div>
                )}
              </div>
            )}

            {currentQ.sentence && (
              <div style={{
                fontSize: '1.5rem',
                textAlign: 'center',
                padding: '1.5rem',
                background: '#f7fafc',
                borderRadius: '12px',
                margin: '1.5rem 0',
                color: '#2d3748',
                lineHeight: '2'
              }}>
                {currentQ.sentence}
              </div>
            )}

            {currentQ.passage && (
              <div style={{
                background: '#f7fafc',
                padding: '1.5rem',
                borderRadius: '12px',
                marginBottom: '1.5rem',
                borderLeft: '4px solid #e74c3c'
              }}>
                <p style={{ color: '#4a5568', lineHeight: '2', margin: 0, fontSize: '1.1rem' }}>
                  {currentQ.passage}
                </p>
              </div>
            )}

            {currentQ.audioUrl && (
              <div className="question-audio">
                <button className="audio-button" style={{ background: '#e74c3c' }}>
                  ▶️
                </button>
                <div className="audio-info">
                  <div className="audio-title">音声を聞いてください</div>
                  <div className="audio-duration">時間: {currentQ.audioDuration}</div>
                  {currentQ.audioText && (
                    <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#718096' }}>
                      {currentQ.audioText}
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="answer-options">
              {currentQ.options.map((option, index) => (
                <div
                  key={index}
                  className={`answer-option ${
                    selectedAnswer === index ? 'selected' : ''
                  } ${
                    showFeedback && index === currentQ.correctAnswer ? 'correct' : ''
                  } ${
                    showFeedback && selectedAnswer === index && !isCorrect ? 'incorrect' : ''
                  }`}
                  onClick={() => handleAnswerSelect(index)}
                >
                  <div className="option-letter">
                    {index + 1}
                  </div>
                  <div className="option-text">{option}</div>
                </div>
              ))}
            </div>
          </div>

          {showFeedback && (
            <div className={`feedback-section ${isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="feedback-header">
                <span className="feedback-icon">{isCorrect ? '✅' : '❌'}</span>
                <h3 className="feedback-title">
                  {isCorrect ? '正解！' : '不正解'}
                </h3>
              </div>
              <p className="feedback-text">{currentQ.explanation}</p>
            </div>
          )}

          <div className="action-buttons">
            {currentQuestion > 0 && (
              <button className="btn btn-secondary" onClick={handlePreviousQuestion}>
                ← 前へ
              </button>
            )}
            {showFeedback && (
              <button className="btn btn-primary" onClick={handleNextQuestion}>
                {currentQuestion < questions.length - 1 ? '次へ →' : '結果を見る'}
              </button>
            )}
          </div>
        </div>
      </main>

      {showResults && (
        <div className="results-overlay" onClick={() => setShowResults(false)}>
          <div className="results-modal" onClick={(e) => e.stopPropagation()}>
            <div className="results-icon">
              {score / questions.length >= 0.8 ? '🎉' : score / questions.length >= 0.6 ? '👍' : '💪'}
            </div>
            <h2 className="results-title">練習完了！</h2>
            <div className="results-score">
              {score}/{questions.length}
            </div>
            <div className="results-stats">
              <div className="result-stat">
                <div className="result-stat-value">{score}</div>
                <div className="result-stat-label">正解</div>
              </div>
              <div className="result-stat">
                <div className="result-stat-value">{questions.length - score}</div>
                <div className="result-stat-label">不正解</div>
              </div>
              <div className="result-stat">
                <div className="result-stat-value">{Math.round((score / questions.length) * 100)}%</div>
                <div className="result-stat-label">スコア</div>
              </div>
            </div>
            <div className="results-actions">
              <button className="btn btn-secondary" onClick={onBack}>
                ロードマップに戻る
              </button>
              <button className="btn btn-primary" onClick={handleRetry}>
                もう一度
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default JLPTExercisePage
