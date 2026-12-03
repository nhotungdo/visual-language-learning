import { Check, Keyboard, Volume2, X, Zap } from 'lucide-react'
import { speak } from './soundEffects'
import type { Mode, Side, Word } from './types'
export interface Feedback { selected: number; correct: number; side: Side; timeout?: boolean }
export default function QuestionPanel({ word, options, mode, round, feedback, onAnswer }: { word: Word; options: string[]; mode: Mode; round: number; feedback: Feedback | null; onAnswer: (side: Side, index: number) => void }) {
  return <section className="question-panel">
    <div className="question-topline"><span><span className="live-dot"/> CÂU HỎI {String(round + 1).padStart(2, '0')}</span><span><Zap size={12}/> NHANH HƠN · MẠNH HƠN</span></div>
    <div className="question-prompt"><div><p>Chọn nghĩa tiếng Việt của từ</p><h2>{word.en.toUpperCase()}<button className="pronounce-button" title="Nghe phát âm" aria-label={`Nghe phát âm ${word.en}`} onClick={() => speak(word.en)}><Volume2 size={23}/></button></h2></div><span className="question-ipa">{word.ipa}</span></div>
    <div className="answers-grid">{options.map((option, i) => <div className="answer-wrap" key={`${round}-${i}`}><button disabled={!!feedback} onClick={() => onAnswer(0, i)} className={`answer-button ${feedback && i === feedback.correct ? 'correct' : ''} ${feedback && i === feedback.selected && i !== feedback.correct ? 'wrong' : ''}`}><span className="answer-letter">{'ABCD'[i]}</span><strong>{option}</strong><kbd>{i + 1}</kbd>{feedback && i === feedback.correct && <Check size={18}/>} {feedback && i === feedback.selected && i !== feedback.correct && <X size={18}/>}</button>{mode === 'duel' && <button disabled={!!feedback} className="p2-answer" onClick={() => onAnswer(1, i)} aria-label={`Người chơi 2: ${option}`}>P2 <kbd>{[7, 8, 9, 0][i]}</kbd></button>}</div>)}</div>
    <div className={`question-hint ${feedback ? 'has-feedback' : ''}`}>{feedback ? <span>{feedback.timeout ? 'Hết thời gian! ' : feedback.selected === feedback.correct ? 'Chính xác! ' : 'Chưa chính xác. '}<b>{word.en}</b> nghĩa là <b>{word.vi.toLowerCase()}</b>.</span> : <><span><Keyboard size={13}/> P1: <b>1</b> <b>2</b> <b>3</b> <b>4</b>{mode === 'duel' && <> <i/> P2: <b>7</b> <b>8</b> <b>9</b> <b>0</b></>}</span><span>Trả lời đúng 3 câu liên tiếp để kích hoạt tuyệt kỹ <Zap size={12}/></span></>}</div>
  </section>
}
