import type { Topic, Word } from './types'
const words = (rows: string[]): Word[] => rows.map(row => { const [en, vi, ipa] = row.split('|'); return { en, vi, ipa } })
export const topics: Topic[] = [
  { id: 'daily', title: 'Học đường & Đời sống', subtitle: 'Bắt đầu từ những điều gần gũi', level: 'CƠ BẢN', words: words([
    'classroom|Lớp học|/ˈklɑːsruːm/', 'library|Thư viện|/ˈlaɪbrəri/', 'homework|Bài tập về nhà|/ˈhəʊmwɜːk/',
    'breakfast|Bữa sáng|/ˈbrekfəst/', 'neighbor|Hàng xóm|/ˈneɪbə(r)/', 'journey|Chuyến đi|/ˈdʒɜːni/',
    'knowledge|Kiến thức|/ˈnɒlɪdʒ/', 'friendship|Tình bạn|/ˈfrendʃɪp/', 'healthy|Khỏe mạnh|/ˈhelθi/',
    'weather|Thời tiết|/ˈweðə(r)/', 'schedule|Lịch trình|/ˈʃedjuːl/', 'practice|Luyện tập|/ˈpræktɪs/',
    'subject|Môn học|/ˈsʌbdʒɪkt/', 'community|Cộng đồng|/kəˈmjuːnəti/', 'environment|Môi trường|/ɪnˈvaɪrənmənt/'
  ]) },
  { id: 'personality', title: 'Hành động & Tính cách', subtitle: 'Đánh thức bản lĩnh của bạn', level: 'TRUNG CẤP', words: words([
    'courageous|Dũng cảm|/kəˈreɪdʒəs/', 'ambitious|Tham vọng|/æmˈbɪʃəs/', 'generous|Hào phóng|/ˈdʒenərəs/',
    'confident|Tự tin|/ˈkɒnfɪdənt/', 'patient|Kiên nhẫn|/ˈpeɪʃnt/', 'creative|Sáng tạo|/kriˈeɪtɪv/',
    'determined|Quyết tâm|/dɪˈtɜːmɪnd/', 'curious|Tò mò|/ˈkjʊəriəs/', 'honest|Trung thực|/ˈɒnɪst/',
    'overcome|Vượt qua|/ˌəʊvəˈkʌm/', 'achieve|Đạt được|/əˈtʃiːv/', 'hesitate|Do dự|/ˈhezɪteɪt/',
    'reliable|Đáng tin cậy|/rɪˈlaɪəbl/', 'humble|Khiêm tốn|/ˈhʌmbl/', 'resilient|Kiên cường|/rɪˈzɪliənt/'
  ]) },
  { id: 'academic', title: 'Học thuật & Nâng cao', subtitle: 'Chinh phục IELTS & THPT', level: 'NÂNG CAO', words: words([
    'sustainable|Bền vững|/səˈsteɪnəbl/', 'significant|Đáng kể|/sɪɡˈnɪfɪkənt/', 'hypothesis|Giả thuyết|/haɪˈpɒθəsɪs/',
    'consequence|Hệ quả|/ˈkɒnsɪkwəns/', 'innovation|Sự đổi mới|/ˌɪnəˈveɪʃn/', 'perspective|Quan điểm|/pəˈspektɪv/',
    'phenomenon|Hiện tượng|/fəˈnɒmɪnən/', 'biodiversity|Đa dạng sinh học|/ˌbaɪəʊdaɪˈvɜːsəti/', 'inevitable|Không thể tránh khỏi|/ɪnˈevɪtəbl/',
    'comprehensive|Toàn diện|/ˌkɒmprɪˈhensɪv/', 'analyze|Phân tích|/ˈænəlaɪz/', 'evaluate|Đánh giá|/ɪˈvæljueɪt/',
    'fundamental|Cơ bản, cốt lõi|/ˌfʌndəˈmentl/', 'controversial|Gây tranh cãi|/ˌkɒntrəˈvɜːʃl/', 'prosperity|Sự thịnh vượng|/prɒˈsperəti/'
  ]) }
]
export const allWords = topics.flatMap(t => t.words)
export const shuffle = <T,>(items: T[]): T[] => {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]] }
  return result
}
export function makeQuestion(word: Word, pool: Word[]) {
  const others = [...new Set([...pool, ...allWords].filter(w => w.vi !== word.vi).map(w => w.vi))]
  return shuffle([word.vi, ...shuffle(others).slice(0, 3)])
}
