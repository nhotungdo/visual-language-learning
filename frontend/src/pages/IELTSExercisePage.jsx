import { useState, useEffect } from 'react'
import './ExercisePage.css'

function IELTSExercisePage({ onBack, level, user }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [userAnswers, setUserAnswers] = useState([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [selectedLevel, setSelectedLevel] = useState(level || 'intermediate')

  // Level display names
  const levelNames = {
    beginner: 'Beginner (3.0-4.5)',
    intermediate: 'Intermediate (5.0-6.0)',
    advanced: 'Advanced (6.5-7.5)',
    expert: 'Expert (8.0-9.0)'
  }

  // Get questions based on level
  const getQuestionsByLevel = () => {
    const questionBank = {
      beginner: [
        {
          id: 1,
          type: 'Vocabulary',
          question: 'What does "happy" mean?',
          image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400',
          imageAlt: 'Happy person smiling',
          options: [
            'Sad',
            'Joyful',
            'Angry',
            'Tired'
          ],
          correctAnswer: 1,
          explanation: '"Happy" có nghĩa là vui vẻ, cảm thấy hạnh phúc, đồng nghĩa với từ "Joyful".'
        },
        {
          id: 2,
          type: 'Grammar',
          question: 'Choose the correct sentence:',
          options: [
            'She go to school every day.',
            'She goes to school every day.',
            'She going to school every day.',
            'She gone to school every day.'
          ],
          correctAnswer: 1,
          explanation: 'Với chủ ngữ ngôi thứ 3 số ít (she/he/it) trong thì hiện tại đơn, ta phải thêm "s" hoặc "es" vào động từ: "goes".'
        },
        {
          id: 3,
          type: 'Reading',
          question: 'What is the main idea? "My name is John. I am a student. I like reading books."',
          options: [
            'John is a teacher',
            'John likes sports',
            'John is a student who likes reading',
            'John is tired'
          ],
          correctAnswer: 2,
          explanation: 'Đoạn văn nêu rõ John là một học sinh và cậu ấy thích đọc sách.'
        },
        {
          id: 4,
          type: 'Vocabulary',
          question: 'Complete: "I _____ breakfast every morning."',
          image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400',
          imageAlt: 'Breakfast meal',
          options: [
            'eat',
            'sleep',
            'run',
            'write'
          ],
          correctAnswer: 0,
          explanation: 'Ta dùng cụm từ "eat breakfast" (ăn sáng). Đây là một cụm từ (collocation) phổ biến trong tiếng Anh.'
        },
        {
          id: 5,
          type: 'Grammar',
          question: 'What is the plural of "book"?',
          options: [
            'book',
            'books',
            'bookes',
            'bookies'
          ],
          correctAnswer: 1,
          explanation: 'Hầu hết các danh từ tạo dạng số nhiều bằng cách thêm "s": book → books.'
        }
      ],
      intermediate: [
        {
          id: 1,
          type: 'Reading',
          question: 'According to the passage, what is the main benefit of renewable energy?',
          passage: 'Renewable energy sources such as solar and wind power have become increasingly important in the fight against climate change. Unlike fossil fuels, these sources produce minimal greenhouse gas emissions and are virtually inexhaustible.',
          image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400',
          imageAlt: 'Solar panels and wind turbines',
          options: [
            'It is cheaper than fossil fuels',
            'It produces minimal greenhouse gas emissions',
            'It is easier to install',
            'It requires less maintenance'
          ],
          correctAnswer: 1,
          explanation: 'Đoạn văn chỉ rõ rằng các nguồn năng lượng tái tạo "tạo ra lượng khí thải nhà kính ở mức tối thiểu".'
        },
        {
          id: 2,
          type: 'Vocabulary',
          question: 'Choose the word that best completes: "The company\'s profits have _____ significantly."',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
          imageAlt: 'Business growth chart',
          options: [
            'decreased',
            'increased',
            'remained',
            'fluctuated'
          ],
          correctAnswer: 1,
          explanation: 'Dựa trên ngữ cảnh tích cực của câu, "increased" (tăng lên) là từ phù hợp nhất.'
        },
        {
          id: 3,
          type: 'Grammar',
          question: 'Which sentence uses the present perfect correctly?',
          options: [
            'I have seen that movie yesterday.',
            'I have seen that movie last week.',
            'I have seen that movie before.',
            'I have seen that movie two days ago.'
          ],
          correctAnswer: 2,
          explanation: 'Thì hiện tại hoàn thành được dùng với "before" (thời gian không xác định). Ta không dùng thì này với các mốc thời gian trong quá khứ cụ thể như "yesterday".'
        },
        {
          id: 4,
          type: 'Reading',
          question: 'What is the author\'s opinion about online learning?',
          passage: 'Online learning offers flexibility and convenience, but it requires strong self-discipline. Students must manage their time effectively and stay motivated without the structure of a traditional classroom.',
          image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=400',
          imageAlt: 'Online learning setup',
          options: [
            'Online learning is perfect for everyone',
            'Online learning has both advantages and challenges',
            'Online learning is worse than traditional learning',
            'Online learning requires no effort'
          ],
          correctAnswer: 1,
          explanation: 'Đoạn văn đề cập đến cả lợi ích (linh hoạt, tiện lợi) và thách thức (yêu cầu tính tự giác cao).'
        },
        {
          id: 5,
          type: 'Vocabulary',
          question: 'What does "procrastinate" mean?',
          options: [
            'To work very hard',
            'To delay or postpone tasks',
            'To finish quickly',
            'To organize efficiently'
          ],
          correctAnswer: 1,
          explanation: '"Procrastinate" có nghĩa là trì hoãn, chần chừ làm một việc gì đó do thói quen bất cẩn hoặc lười biếng.'
        }
      ],
      advanced: [
        {
          id: 1,
          type: 'Reading',
          question: 'What does the author suggest about technology in education?',
          passage: 'While technology has revolutionized many aspects of education, it should not replace traditional teaching methods entirely. The most effective approach combines digital tools with face-to-face instruction, allowing students to benefit from both modern innovation and personal interaction.',
          image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400',
          imageAlt: 'Technology in education',
          options: [
            'Technology should replace all traditional methods',
            'Technology is not useful in education',
            'A combination of technology and traditional methods is best',
            'Traditional methods are superior to technology'
          ],
          correctAnswer: 2,
          explanation: 'Đoạn văn nêu rõ rằng "phương pháp hiệu quả nhất là kết hợp công cụ kỹ thuật số với việc dạy học trực tiếp".'
        },
        {
          id: 2,
          type: 'Grammar',
          question: 'Which sentence is grammatically correct?',
          options: [
            'If I would have known, I would have come earlier.',
            'If I had known, I would have come earlier.',
            'If I have known, I would come earlier.',
            'If I know, I would have come earlier.'
          ],
          correctAnswer: 1,
          explanation: 'Đây là câu điều kiện loại 3, yêu cầu cấu trúc "had + V3/ed" ở mệnh đề If và "would have + V3/ed" ở mệnh đề chính.'
        },
        {
          id: 3,
          type: 'Vocabulary',
          question: 'Choose the most appropriate word: "The politician\'s speech was full of _____ statements designed to appeal to emotions rather than logic."',
          options: [
            'pragmatic',
            'rhetorical',
            'empirical',
            'analytical'
          ],
          correctAnswer: 1,
          explanation: '"Rhetorical" đề cập đến ngôn từ được thiết kế nhằm mục đích thuyết phục hoặc gây ấn tượng, thường đánh vào cảm xúc hơn là tính logic.'
        },
        {
          id: 4,
          type: 'Reading',
          question: 'What can be inferred about the author\'s view on artificial intelligence?',
          passage: 'The rapid advancement of artificial intelligence presents both unprecedented opportunities and significant ethical challenges. While AI has the potential to solve complex problems and improve efficiency across industries, we must carefully consider its implications for employment, privacy, and human autonomy.',
          options: [
            'AI is entirely beneficial',
            'AI should be banned',
            'AI requires careful consideration of both benefits and risks',
            'AI has no impact on society'
          ],
          correctAnswer: 2,
          explanation: 'Tác giả đưa ra một cái nhìn khách quan, thừa nhận cả cơ hội lẫn thách thức, đồng thời gợi ý rằng cần phải cân nhắc cẩn thận.'
        },
        {
          id: 5,
          type: 'Grammar',
          question: 'Identify the sentence with correct subjunctive mood:',
          options: [
            'I suggest that he goes to the doctor.',
            'I suggest that he go to the doctor.',
            'I suggest that he will go to the doctor.',
            'I suggest that he is going to the doctor.'
          ],
          correctAnswer: 1,
          explanation: 'Sau các động từ như "suggest", "recommend", "insist", ta dùng thể giả định (subjunctive mood): động từ nguyên mẫu không chia "s" cho ngôi thứ ba.'
        }
      ],
      expert: [
        {
          id: 1,
          type: 'Reading',
          question: 'What is the author\'s primary argument regarding epistemological frameworks?',
          passage: 'Contemporary epistemological frameworks have increasingly challenged the notion of objective truth, positing instead that knowledge is inherently contextual and socially constructed. This paradigm shift has profound implications for how we understand scientific inquiry, historical interpretation, and cross-cultural communication.',
          options: [
            'Objective truth is the only valid form of knowledge',
            'Knowledge is context-dependent and socially constructed',
            'Scientific inquiry is impossible without objective truth',
            'Historical interpretation should ignore social context'
          ],
          correctAnswer: 1,
          explanation: 'Đoạn văn chỉ rõ rằng các khuôn khổ học thuyết đương đại cho rằng "kiến thức mang tính ngữ cảnh và được kiến tạo về mặt xã hội".'
        },
        {
          id: 2,
          type: 'Vocabulary',
          question: 'Select the word that best fits: "The researcher\'s findings were _____, contradicting decades of established scientific consensus."',
          options: [
            'conventional',
            'iconoclastic',
            'derivative',
            'orthodox'
          ],
          correctAnswer: 1,
          explanation: '"Iconoclastic" có nghĩa là đả kích hoặc đi ngược lại những niềm tin hay thể chế lâu đời, hoàn toàn phù hợp với ngữ cảnh mâu thuẫn với sự đồng thuận chung.'
        },
        {
          id: 3,
          type: 'Grammar',
          question: 'Which sentence demonstrates correct use of the subjunctive mood in a contrary-to-fact condition?',
          options: [
            'If she was here, she would help us.',
            'If she were here, she would help us.',
            'If she is here, she would help us.',
            'If she will be here, she would help us.'
          ],
          correctAnswer: 1,
          explanation: 'Trong tiếng Anh trang trọng, giả định cách "were" được dùng cho tất cả các ngôi trong câu điều kiện trái với thực tế.'
        },
        {
          id: 4,
          type: 'Reading',
          question: 'What rhetorical strategy does the author primarily employ?',
          passage: 'The dichotomy between nature and nurture, long considered fundamental to developmental psychology, increasingly appears to be a false binary. Epigenetic research demonstrates that environmental factors can influence gene expression, while genetic predispositions shape how individuals respond to their environment, creating a complex, bidirectional relationship.',
          options: [
            'Appeal to emotion',
            'Deconstruction of a false dichotomy',
            'Ad hominem argument',
            'Circular reasoning'
          ],
          correctAnswer: 1,
          explanation: 'Tác giả bác bỏ sự phân đôi giữa bản chất và nuôi dưỡng vì cho đó là "sự nhị nguyên sai lầm", và đưa ra bằng chứng cho một góc nhìn tinh tế hơn.'
        },
        {
          id: 5,
          type: 'Vocabulary',
          question: 'Choose the most precise word: "The philosopher\'s argument was _____, appearing logical but containing subtle flaws in reasoning."',
          options: [
            'perspicacious',
            'specious',
            'veracious',
            'sagacious'
          ],
          correctAnswer: 1,
          explanation: '"Specious" có nghĩa là bề ngoài có vẻ đúng nhưng thực chất lại sai, mô tả hoàn hảo một lập luận có vẻ hợp lý nhưng đầy lỗ hổng.'
        }
      ]
    }

    return questionBank[selectedLevel] || questionBank.intermediate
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
    <div className="exercise-page">
      <header className="exercise-header">
        <div className="header-top">
          <div className="header-left">
            <button className="exercise-back-button" onClick={onBack}>
              ← Quay lại
            </button>
            <h1 className="exercise-title">🇬🇧 IELTS Practice</h1>
          </div>
          <div className="header-stats">
            <div className="level-selector">
              <select 
                value={selectedLevel} 
                onChange={(e) => handleLevelChange(e.target.value)}
                className="level-select"
              >
                <option value="beginner">Beginner (3.0-4.5)</option>
                <option value="intermediate">Intermediate (5.0-6.0)</option>
                <option value="advanced">Advanced (6.5-7.5)</option>
                <option value="expert">Expert (8.0-9.0)</option>
              </select>
            </div>
            <div className="stat-item">
              <span className="stat-icon">📝</span>
              <span>{currentQuestion + 1}/{questions.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">✅</span>
              <span>{score} correct</span>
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
            <span className="question-number">Question {currentQuestion + 1}</span>
            <span className="question-type">{currentQ.type}</span>
          </div>

          <div className="question-content">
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

            {currentQ.passage && (
              <div className="question-passage" style={{
                background: '#f7fafc',
                padding: '1.5rem',
                borderRadius: '12px',
                marginBottom: '1.5rem',
                borderLeft: '4px solid #667eea'
              }}>
                <p style={{ color: '#4a5568', lineHeight: '1.8', margin: 0 }}>
                  {currentQ.passage}
                </p>
              </div>
            )}

            {currentQ.audioUrl && (
              <div className="question-audio">
                <button className="audio-button">
                  ▶️
                </button>
                <div className="audio-info">
                  <div className="audio-title">Listen to the audio</div>
                  <div className="audio-duration">Duration: {currentQ.audioDuration}</div>
                </div>
              </div>
            )}

            <h3 className="question-text">{currentQ.question}</h3>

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
                    {String.fromCharCode(65 + index)}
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
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </h3>
              </div>
              <p className="feedback-text">{currentQ.explanation}</p>
            </div>
          )}

          <div className="action-buttons">
            {currentQuestion > 0 && (
              <button className="btn btn-secondary" onClick={handlePreviousQuestion}>
                ← Previous
              </button>
            )}
            {showFeedback && (
              <button className="btn btn-primary" onClick={handleNextQuestion}>
                {currentQuestion < questions.length - 1 ? 'Next Question →' : 'View Results'}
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
            <h2 className="results-title">Exercise Complete!</h2>
            <div className="results-score">
              {score}/{questions.length}
            </div>
            <div className="results-stats">
              <div className="result-stat">
                <div className="result-stat-value">{score}</div>
                <div className="result-stat-label">Correct</div>
              </div>
              <div className="result-stat">
                <div className="result-stat-value">{questions.length - score}</div>
                <div className="result-stat-label">Incorrect</div>
              </div>
              <div className="result-stat">
                <div className="result-stat-value">{Math.round((score / questions.length) * 100)}%</div>
                <div className="result-stat-label">Score</div>
              </div>
            </div>
            <div className="results-actions">
              <button className="btn btn-secondary" onClick={onBack}>
                Back to Roadmap
              </button>
              <button className="btn btn-primary" onClick={handleRetry}>
                Try Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default IELTSExercisePage
