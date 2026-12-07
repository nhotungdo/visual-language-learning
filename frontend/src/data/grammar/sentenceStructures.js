// Phần 3: Tổng hợp ngữ pháp về cấu trúc câu trong tiếng Anh (3.1 – 3.11)
export const SENTENCE_STRUCTURES_SECTION = {
  id: 'sentence-structures',
  number: '3',
  title: 'Tổng hợp ngữ pháp về cấu trúc câu trong tiếng Anh',
  shortTitle: '11 Cấu trúc câu',
  summary:
    'Toàn bộ 11 chuyên đề câu trọng tâm xuất hiện liên tục trong đề thi THPT, TOEIC và IELTS (so sánh, điều kiện, bị động, mệnh đề quan hệ, hòa hợp S–V...).',
  groups: [
    {
      id: 'sentences-all',
      code: '3.1 – 3.11',
      title: '11 chuyên đề cấu trúc câu trọng tâm',
      levelTag: 'Level 4–5',
      items: [
        {
          id: 'comparisons',
          name: '3.1. Câu so sánh (Comparisons)',
          formulas: [
            { label: 'So sánh bằng', value: 'S + V + as + Adj/Adv + as + O  |  Phủ định: not as/so + Adj/Adv + as' },
            { label: 'So sánh hơn', value: 'Tính/trạng ngắn: Adj/Adv-er + than  |  Dài: more + Adj/Adv + than' },
            { label: 'So sánh nhất', value: 'Ngắn: the + Adj/Adv-est  |  Dài: the most + Adj/Adv' },
            { label: 'So sánh kép (càng... càng)', value: 'The + so sánh hơn + S1 + V1, the + so sánh hơn + S2 + V2' },
          ],
          usages: [
            'Bất quy tắc cần nhớ: good/well → better → best; bad/badly → worse → worst; far → farther/further → farthest/furthest; little → less → least; much/many → more → most.',
            'Nhấn mạnh so sánh hơn bằng: much, far, a lot, slightly (much more effective).',
          ],
          examples: [
            { en: 'The more you practice, the more confident you become.', vi: 'Bạn càng luyện tập nhiều, bạn càng trở nên tự tin.' },
            { en: 'This is the most comprehensive grammar guide I have read.', vi: 'Đây là tài liệu ngữ pháp toàn diện nhất tôi từng đọc.' },
          ],
        },
        {
          id: 'conditionals',
          name: '3.2. Câu điều kiện (Conditional Sentences)',
          formulas: [
            { label: 'Loại 0 (Chân lý)', value: 'If + S + V(HTĐ), S + V(HTĐ)' },
            { label: 'Loại 1 (Có thể ở HT/TL)', value: 'If + S + V(HTĐ), S + will/can/may + V0' },
            { label: 'Loại 2 (Không có thật ở HT)', value: 'If + S + V2/ed (were), S + would/could + V0' },
            { label: 'Loại 3 (Không có thật ở QK)', value: 'If + S + had + V3/ed, S + would/could + have + V3/ed' },
            { label: 'Hỗn hợp (3–2)', value: 'If + S + had + V3/ed, S + would + V0 (now/today)' },
          ],
          usages: [
            'Unless = If... not (trừ khi / nếu không): Unless you hurry, you will miss the bus.',
            'Đảo ngữ bỏ If: Loại 1 (Should + S + V0), Loại 2 (Were + S + ...), Loại 3 (Had + S + V3/ed).',
          ],
          examples: [
            { en: 'If I were you, I would start reviewing today.', vi: 'Nếu tôi là bạn, tôi sẽ bắt đầu ôn tập ngay hôm nay.' },
            { en: 'Had she studied harder, she would have passed the test.', vi: 'Nếu cô ấy học chăm hơn, cô ấy đã vượt qua kỳ thi rồi.' },
          ],
          note: 'Trong câu điều kiện loại 2, dùng "were" cho tất cả các ngôi (If I were / If he were) trong văn viết học thuật.',
        },
        {
          id: 'wish-sentences',
          name: '3.3. Câu ước với Wish / If only',
          formulas: [
            { label: 'Ước cho hiện tại', value: 'S + wish(es) + S2 + V2/ed (were)  (trái thực tế hiện tại)' },
            { label: 'Ước cho quá khứ', value: 'S + wish(es) + S2 + had + V3/ed  (tiếc nuối việc đã qua)' },
            { label: 'Ước cho tương lai', value: 'S + wish(es) + S2 + would/could + V0  (mong thay đổi)' },
          ],
          usages: [
            'If only (Giá mà...) dùng cấu trúc giống hệt Wish nhưng sắc thái cảm xúc mạnh hơn.',
          ],
          examples: [
            { en: 'I wish I spoke English more fluently.', vi: 'Tôi ước mình nói tiếng Anh trôi chảy hơn.' },
            { en: 'She wishes she hadn’t missed that scholarship.', vi: 'Cô ấy ước mình đã không bỏ lỡ học bổng đó.' },
          ],
        },
        {
          id: 'passive-voice',
          name: '3.4. Câu chủ động / Câu bị động (Active & Passive Voice)',
          formulas: [
            { label: 'Công thức tổng quát', value: 'S + be (chia theo thì) + V3/ed (+ by O)' },
            { label: 'HTĐ / QKĐ', value: 'am/is/are + V3/ed  |  was/were + V3/ed' },
            { label: 'Tiếp diễn / Hoàn thành', value: 'am/is/are/was/were + being + V3/ed  |  have/has/had + been + V3/ed' },
            { label: 'Modal verbs', value: 'can/must/should/will + be + V3/ed' },
          ],
          usages: [
            'Dùng khi muốn nhấn mạnh đối tượng chịu tác động hoặc không rõ / không cần nêu chủ thể hành động (rất phổ biến trong IELTS Writing Task 1 dạng Process).',
            'Nhờ vả bị động: have/get + something + V3/ed (I had my laptop repaired).',
          ],
          examples: [
            { en: 'English is spoken all over the world.', vi: 'Tiếng Anh được nói trên toàn thế giới.' },
            { en: 'The report must be submitted before Friday.', vi: 'Báo cáo phải được nộp trước thứ Sáu.' },
          ],
          note: 'Nội động từ (happen, occur, sleep, arrive, exist) KHÔNG có dạng bị động.',
        },
        {
          id: 'subjunctive',
          name: '3.5. Câu giả định (Subjunctive Mood)',
          formulas: [
            { label: 'Với động từ đề nghị/yêu cầu', value: 'S1 + suggest/recommend/insist/demand/advise + that + S2 + (should) + V0' },
            { label: 'Với tính từ cấp thiết', value: 'It is + essential/vital/important/necessary/urgent + that + S + (should) + V0' },
            { label: 'Với It’s (high) time', value: 'It is (high/about) time + S + V2/ed  (Đã đến lúc...)' },
          ],
          usages: [
            'Diễn tả đề xuất, mong muốn mang tính trang trọng, cấp thiết — cực kỳ ăn điểm trong IELTS Writing Task 2.',
          ],
          examples: [
            { en: 'The teacher recommended that every student review the notes daily.', vi: 'Giáo viên khuyến nghị mọi học sinh nên ôn lại ghi chú mỗi ngày.' },
            { en: 'It is essential that he be informed immediately.', vi: 'Điều thiết yếu là anh ấy phải được thông báo ngay lập tức.' },
          ],
          note: 'Động từ sau "that + S2" luôn ở dạng NGUYÊN THỂ V0 (kể cả khi S2 là he/she/it, dùng "be", phủ định thêm "not" trực tiếp trước V0: not be late).',
        },
        {
          id: 'imperatives',
          name: '3.6. Câu mệnh lệnh (Imperative Sentences)',
          formulas: [
            { label: 'Khẳng định', value: 'V0 + (O)!  (Open your book!)' },
            { label: 'Phủ định', value: 'Don’t / Never + V0 + (O)!  (Don’t forget your ID card!)' },
            { label: 'Rủ rê / Nhấn mạnh', value: 'Let’s + V0  |  Do + V0 (lịch sự: Do come in!)' },
          ],
          usages: [
            'Đưa ra hướng dẫn, yêu cầu, lời khuyên trực tiếp hoặc cảnh báo (ẩn chủ ngữ "You").',
          ],
          examples: [
            { en: 'Read the instructions carefully before starting.', vi: 'Hãy đọc kỹ hướng dẫn trước khi bắt đầu.' },
            { en: 'Let’s practice speaking together.', vi: 'Chúng ta hãy cùng luyện nói nhé.' },
          ],
        },
        {
          id: 'reported-speech',
          name: '3.7. Câu trực tiếp & Câu gián tiếp (Direct & Reported Speech)',
          formulas: [
            { label: 'Câu trần thuật', value: 'S + said (that) / told O (that) + S + V (lùi 1 thì)' },
            { label: 'Câu hỏi Yes/No', value: 'S + asked (O) + if/whether + S + V (lùi thì, KHÔNG đảo ngữ)' },
            { label: 'Câu hỏi WH-', value: 'S + asked (O) + Wh-word + S + V (lùi thì, KHÔNG đảo ngữ)' },
            { label: 'Mệnh lệnh / Yêu cầu', value: 'S + told/asked + O + (not) + to V0' },
          ],
          usages: [
            'Quy tắc lùi thì: HTĐ → QKĐ; HTTD → QKTD; HTHT/QKĐ → QKHT; will → would; can → could; must → had to.',
            'Đổi trạng từ thời gian/nơi chốn: now → then, today → that day, yesterday → the day before, tomorrow → the next day, here → there.',
          ],
          examples: [
            { en: 'He said that he had finished the assignment the day before.', vi: 'Anh ấy nói rằng anh ấy đã hoàn thành bài tập hôm trước.' },
            { en: 'She asked me where I lived.', vi: 'Cô ấy hỏi tôi sống ở đâu.' },
          ],
          note: 'Không lùi thì khi động từ tường thuật ở hiện tại (says/tells) hoặc nội dung tường thuật là chân lý hiển nhiên.',
        },
        {
          id: 'relative-clauses',
          name: '3.8. Mệnh đề quan hệ (Relative Clauses)',
          formulas: [
            { label: 'Đại từ quan hệ', value: 'who (người-S/O) · whom (người-O) · which (vật) · that (người/vật) · whose (sở hữu)' },
            { label: 'Trạng từ quan hệ', value: 'where (= in/at which) · when (= on/in which) · why (= for which)' },
            { label: 'Rút gọn MĐQH', value: 'Chủ động → V-ing  |  Bị động → V3/ed  |  The first/only/so sánh nhất → to V0' },
          ],
          usages: [
            'Mệnh đề xác định (không có dấu phẩy): bắt buộc để rõ nghĩa danh từ, dùng được "that".',
            'Mệnh đề không xác định (có dấu phẩy): bổ sung thông tin cho danh từ riêng/đã xác định, KHÔNG được dùng "that".',
          ],
          examples: [
            { en: 'The student who won the scholarship is my classmate.', vi: 'Bạn học sinh giành học bổng là bạn cùng lớp tôi.' },
            { en: 'Books written in simple English are great for beginners.', vi: 'Những cuốn sách được viết bằng tiếng Anh đơn giản rất hợp cho người mới.' },
          ],
          note: 'Không dùng "that" sau dấu phẩy hoặc ngay sau giới từ (phải dùng "in which", không dùng "in that").',
        },
        {
          id: 'noun-adverb-clauses',
          name: '3.9. Mệnh đề danh từ & Mệnh đề trạng ngữ',
          formulas: [
            { label: 'Mệnh đề danh từ (Noun Clause)', value: 'That / What / Whether / Wh-word + S + V (đóng vai trò S hoặc O của câu)' },
            { label: 'Mệnh đề trạng ngữ thời gian', value: 'when, while, before, after, until, as soon as, since + S + V' },
            { label: 'Mệnh đề trạng ngữ lý do / nhượng bộ', value: 'because/since/as · although/even though/whereas + S + V' },
          ],
          usages: [
            'Mệnh đề danh từ làm chủ ngữ luôn chia động từ số ít: What she said surprises everyone.',
            'Mệnh đề trạng ngữ bổ sung ý nghĩa thời gian, nguyên nhân, mục đích, kết quả, tương phản cho mệnh đề chính.',
          ],
          examples: [
            { en: 'What matters most is consistent daily practice.', vi: 'Điều quan trọng nhất là luyện tập đều đặn mỗi ngày.' },
            { en: 'Please wait here until I return.', vi: 'Vui lòng đợi ở đây cho đến khi tôi quay lại.' },
          ],
        },
        {
          id: 'basic-patterns',
          name: '3.10. Các cấu trúc câu cơ bản trong tiếng Anh (5 mẫu câu nền tảng)',
          formulas: [
            { label: '1. S + V', value: 'Birds fly. / The sun rises.' },
            { label: '2. S + V + O', value: 'She reads books.' },
            { label: '3. S + Linking V + C (Bổ ngữ)', value: 'He became a doctor. / The exam looks easy.' },
            { label: '4. S + V + Oi + Od (2 tân ngữ)', value: 'She gave me a dictionary. (= gave a dictionary to me)' },
            { label: '5. S + V + O + C (Bổ ngữ cho O)', value: 'Practice makes your English better.' },
          ],
          usages: [
            'Mọi câu dài/phức tạp trong tiếng Anh đều mở rộng từ 5 khung cấu trúc nền tảng này cộng thêm trạng ngữ (Adverbials).',
          ],
          examples: [
            { en: 'We find visual flashcards very helpful.', vi: 'Chúng tôi thấy thẻ ghi nhớ hình ảnh rất hữu ích.' },
          ],
        },
        {
          id: 'subject-verb-agreement',
          name: '3.11. Sự hòa hợp giữa chủ ngữ và động từ (Subject–Verb Agreement)',
          formulas: [
            { label: 'Luôn chia SỐ ÍT', value: 'Each/Every + N · Đại từ bất định (everyone, nothing) · V-ing làm S · Tiền/thời gian/khoảng cách · The number of + Ns' },
            { label: 'Luôn chia SỐ NHIỀU', value: 'S1 and S2 (2 đối tượng khác nhau) · Both...and · A number of + Ns · The + Adj (the rich, the elderly)' },
            { label: 'Chia theo chủ ngữ GẦN nhất', value: 'Either S1 or S2 · Neither S1 nor S2 · Not only S1 but also S2' },
            { label: 'Chia theo chủ ngữ THỨ NHẤT (S1)', value: 'S1 + as well as / along with / together with / accompanied by + S2' },
          ],
          usages: [
            'Là lỗi ngữ pháp phổ biến nhất khi viết bài luận; luôn xác định danh từ cốt lõi của cụm chủ ngữ trước khi chia động từ.',
          ],
          examples: [
            { en: 'Neither the teacher nor the students were late.', vi: 'Cả giáo viên lẫn các học sinh đều không đến muộn.' },
            { en: 'The teacher, along with her students, is visiting the museum.', vi: 'Cô giáo cùng với các học sinh của mình đang thăm bảo tàng.' },
            { en: 'Ten kilometers is too far to walk.', vi: 'Mười ki-lô-mét thì quá xa để đi bộ.' },
          ],
        },
      ],
    },
  ],
}
