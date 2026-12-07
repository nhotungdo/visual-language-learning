// Phần 4: Ngữ pháp tiếng Anh cơ bản về các dạng câu hỏi (4.1 – 4.5)
export const QUESTION_TYPES_SECTION = {
  id: 'question-types',
  number: '4',
  title: 'Ngữ pháp cơ bản về các dạng câu hỏi',
  shortTitle: '5 Dạng câu hỏi',
  summary:
    'Cách đặt câu hỏi chuẩn xác trong giao tiếp và bài thi: từ để hỏi WH-, câu hỏi Yes/No, câu hỏi lựa chọn và câu hỏi đuôi (Tag questions).',
  groups: [
    {
      id: 'questions-all',
      code: '4.1 – 4.5',
      title: 'Chi tiết 5 nhóm câu hỏi trong tiếng Anh',
      levelTag: 'Level 1–3',
      items: [
        {
          id: 'wh-words',
          name: '4.1. Các từ để hỏi (Question Words)',
          formulas: [
            { label: 'Nhóm WH-', value: 'What (cái gì) · Who (ai) · Whom (ai-O) · Whose (của ai) · Which (cái nào)' },
            { label: 'Thời gian / Nơi chốn / Lý do', value: 'When (khi nào) · Where (ở đâu) · Why (tại sao)' },
            { label: 'Nhóm HOW', value: 'How (như thế nào) · How many/much (bao nhiêu) · How long (bao lâu) · How often (tần suất) · How far (bao xa)' },
          ],
          usages: [
            'Dùng "Which" khi có tập lựa chọn giới hạn (Which color do you prefer, red or blue?); dùng "What" khi phạm vi mở rộng.',
          ],
          examples: [
            { en: 'How often do you practice IELTS listening?', vi: 'Bạn luyện nghe IELTS thường xuyên thế nào?' },
            { en: 'Whose dictionary is on the table?', vi: 'Quyển từ điển trên bàn là của ai?' },
          ],
        },
        {
          id: 'wh-questions',
          name: '4.2. Câu hỏi dùng từ để hỏi (WH- Questions)',
          formulas: [
            { label: 'Hỏi tân ngữ / trạng ngữ', value: 'WH-word + Trợ động từ (do/does/did/be/have/modal) + S + V?' },
            { label: 'Hỏi CHỦ NGỮ (Who / What)', value: 'Who / What + V (chia ngôi 3 số ít, KHÔNG mượn trợ động từ)?' },
          ],
          usages: [
            'Phân biệt rất quan trọng: "Who called you?" (Ai gọi bạn — hỏi chủ ngữ, không dùng did) vs "Who did you call?" (Bạn gọi ai — hỏi tân ngữ, phải mượn did).',
          ],
          examples: [
            { en: 'Where did you learn that grammar structure?', vi: 'Bạn đã học cấu trúc ngữ pháp đó ở đâu?' },
            { en: 'Who designed this study roadmap?', vi: 'Ai đã thiết kế lộ trình học này?' },
          ],
        },
        {
          id: 'yes-no-questions',
          name: '4.3. Câu hỏi dạng Yes/No Question',
          formulas: [
            { label: 'Với To be', value: 'Am / Is / Are / Was / Were + S + N/Adj/V-ing?' },
            { label: 'Với Động từ thường', value: 'Do / Does / Did + S + V0?' },
            { label: 'Với Hoàn thành / Modal', value: 'Have/Has/Had + S + V3/ed?  |  Can/Should/Will + S + V0?' },
          ],
          usages: [
            'Câu trả lời ngắn lịch sự: Yes, S + trợ động từ / No, S + trợ động từ + n’t (Yes, I do / No, she hasn’t).',
          ],
          examples: [
            { en: 'Have you completed today’s flashcards?', vi: 'Bạn đã hoàn thành bộ flashcard hôm nay chưa?' },
            { en: 'Are they preparing for the speaking test?', vi: 'Họ đang chuẩn bị cho bài thi nói phải không?' },
          ],
        },
        {
          id: 'choice-questions',
          name: '4.4. Câu hỏi lựa chọn (Alternative / Choice Questions)',
          formulas: [
            { label: 'Cấu trúc', value: 'Trợ động từ + S + V + Lựa chọn A + or + Lựa chọn B?' },
          ],
          usages: [
            'Đưa ra từ 2 phương án trở lên để người nghe chọn (KHÔNG trả lời Yes/No mà trả lời bằng một trong các phương án).',
          ],
          examples: [
            { en: 'Would you like to study in the morning or in the evening?', vi: 'Bạn muốn học vào buổi sáng hay buổi tối?' },
            { en: 'Do you prefer practicing with flashcards or playing the arena?', vi: 'Bạn thích ôn bằng flashcard hay chơi đấu trường?' },
          ],
        },
        {
          id: 'tag-questions',
          name: '4.5. Câu hỏi đuôi (Tag Questions)',
          formulas: [
            { label: 'Nguyên tắc trái dấu', value: 'Mệnh đề khẳng định (+), trợ động từ phủ định (−) + đại từ?  |  và ngược lại' },
            { label: 'Trường hợp đặc biệt', value: 'I am..., aren’t I?  |  Let’s..., shall we?  |  Mệnh lệnh..., will you?  |  There is..., isn’t there?' },
          ],
          usages: [
            'Dùng để xác nhận lại thông tin hoặc tìm sự đồng tình.',
            'Mệnh đề chứa từ mang nghĩa phủ định (never, seldom, rarely, hardly, nobody, nothing) được tính là PHỦ ĐỊNH → đuôi phải ở dạng KHẲNG ĐỊNH.',
            'Chủ ngữ là everyone, someone, nobody → đại từ ở đuôi dùng "they"; something, nothing → dùng "it".',
          ],
          examples: [
            { en: 'She speaks English well, doesn’t she?', vi: 'Cô ấy nói tiếng Anh giỏi, phải không?' },
            { en: 'He rarely misses a class, does he?', vi: 'Anh ấy hiếm khi bỏ học, đúng không?' },
            { en: 'Everyone is ready, aren’t they?', vi: 'Mọi người đã sẵn sàng rồi, đúng không?' },
          ],
          note: 'Với câu "I think / I believe + mệnh đề phụ", câu hỏi đuôi chia theo MỆNH ĐỀ PHỤ: I think he is right, isn’t he? (nhưng nếu chủ ngữ không phải "I", chia theo mệnh đề chính: She thinks he is right, doesn’t she?).',
        },
      ],
    },
  ],
}
