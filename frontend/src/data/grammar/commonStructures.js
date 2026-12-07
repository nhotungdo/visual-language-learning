// Phần 5: Cấu trúc ngữ pháp tiếng Anh cơ bản (5.1 – 5.7)
export const COMMON_STRUCTURES_SECTION = {
  id: 'common-structures',
  number: '5',
  title: 'Cấu trúc ngữ pháp tiếng Anh cơ bản & Dễ nhầm lẫn',
  shortTitle: 'Cấu trúc & Dễ nhầm',
  summary:
    'Hệ thống 6 nhóm cấu trúc thông dụng nhất trong giao tiếp và thi cử cùng bảng phân biệt chi tiết các cặp cấu trúc dễ nhầm lẫn.',
  groups: [
    {
      id: 'structures-groups',
      code: '5.1 – 5.6',
      title: '6 nhóm cấu trúc ngữ pháp cốt lõi',
      levelTag: 'Level 3–5',
      items: [
        {
          id: 'ving-tov',
          name: '5.1. Nhóm cấu trúc V-ing và To V',
          formulas: [
            { label: 'Theo sau bởi V-ing', value: 'enjoy, avoid, finish, mind, suggest, practice, keep, deny, admit, consider, look forward to, be worth, spend time + V-ing' },
            { label: 'Theo sau bởi To V', value: 'decide, want, hope, plan, expect, promise, refuse, agree, manage, afford, offer, learn, would like + to V0' },
            { label: 'Theo sau bởi V0 (Bare inf.)', value: 'make / let + O + V0  |  had better / would rather + V0' },
          ],
          usages: [
            'V-ing thường gắn với hành động đã diễn ra, trải nghiệm hoặc sở thích; To V thường gắn với mục đích, dự định hướng về tương lai.',
            'Một số động từ đi với cả V-ing và To V nhưng KHÁC NGHĨA: remember, forget, stop, try, regret (xem chi tiết bảng 5.7).',
          ],
          examples: [
            { en: 'I look forward to hearing from you soon.', vi: 'Tôi mong sớm nhận được tin từ bạn.' },
            { en: 'She decided to register for the IELTS course.', vi: 'Cô ấy quyết định đăng ký khóa học IELTS.' },
          ],
          note: 'Cẩn thận bẫy kinh điển: "look forward to", "be used to", "be committed to", "object to" — chữ "to" là GIỚI TỪ nên theo sau PHẢI là V-ing!',
        },
        {
          id: 'preference-suggestion',
          name: '5.2. Nhóm cấu trúc Preference (Ưa thích) & Suggestion (Đề nghị)',
          formulas: [
            { label: 'Prefer', value: 'prefer + V-ing/N + to + V-ing/N  |  prefer + to V + rather than + V0' },
            { label: 'Would rather', value: 'would rather + V0 + than + V0  |  would rather + S + V2/ed (muốn ai làm gì ở HT)' },
            { label: 'Đề nghị (Suggestion)', value: 'Let’s + V0  |  Why don’t we + V0?  |  How/What about + V-ing?  |  S + suggest + V-ing / that S + V0' },
          ],
          usages: [
            'Dùng linh hoạt trong IELTS Speaking Part 1 & Part 3 để diễn tả sở thích cá nhân và đề xuất giải pháp.',
          ],
          examples: [
            { en: 'I prefer reading paper books to reading on screens.', vi: 'Tôi thích đọc sách giấy hơn đọc trên màn hình.' },
            { en: 'I would rather stay at home than go out tonight.', vi: 'Tối nay tôi thà ở nhà còn hơn đi ra ngoài.' },
            { en: 'How about practicing ten new words together?', vi: 'Hay là chúng ta cùng luyện mười từ mới nhé?' },
          ],
        },
        {
          id: 'condition-structures',
          name: '5.3. Nhóm cấu trúc Condition (Điều kiện mở rộng)',
          formulas: [
            { label: 'Miễn là / Với điều kiện là', value: 'Provided (that) / Providing (that) / As long as / So long as + S + V' },
            { label: 'Phòng khi', value: 'In case + S + V  |  In case of + N/V-ing' },
            { label: 'Nếu không có...', value: 'Without + N/V-ing  |  But for + N, S + would (have) + V' },
            { label: 'Giả sử như', value: 'Suppose / Supposing (that) + S + V' },
          ],
          usages: [
            'Thay thế "If" bằng các liên từ điều kiện phong phú giúp câu văn trang trọng và tự nhiên hơn.',
          ],
          examples: [
            { en: 'You can pass the exam as long as you study consistently.', vi: 'Bạn có thể đỗ kỳ thi miễn là bạn học đều đặn.' },
            { en: 'Bring an umbrella in case it rains.', vi: 'Hãy mang theo ô phòng khi trời mưa.' },
          ],
        },
        {
          id: 'purpose-result',
          name: '5.4. Nhóm cấu trúc Purpose (Mục đích) & Result (Kết quả)',
          formulas: [
            { label: 'Chỉ mục đích (cùng S)', value: 'to / in order (not) to / so as (not) to + V0' },
            { label: 'Chỉ mục đích (khác S)', value: 'so that / in order that + S + can/could/will/would + V0' },
            { label: 'Chỉ kết quả (quá... đến nỗi)', value: 'so + Adj/Adv + that + S + V  |  such + (a/an) + Adj + N + that + S + V' },
            { label: 'Quá... không thể / Đủ để', value: 'too + Adj/Adv + (for O) + to V0  |  Adj/Adv + enough + (for O) + to V0  |  enough + N + to V0' },
          ],
          usages: [
            'Phân biệt vị trí "enough": đứng SAU tính từ/trạng từ (strong enough) nhưng đứng TRƯỚC danh từ (enough money).',
          ],
          examples: [
            { en: 'She wakes up early in order to review vocabulary.', vi: 'Cô ấy dậy sớm để ôn từ vựng.' },
            { en: 'The test was so difficult that few candidates finished on time.', vi: 'Bài thi khó đến nỗi rất ít thí sinh làm kịp giờ.' },
            { en: 'It was such an inspiring book that I read it twice.', vi: 'Đó là một cuốn sách truyền cảm hứng đến mức tôi đọc tới hai lần.' },
          ],
        },
        {
          id: 'habit-structures',
          name: '5.5. Nhóm cấu trúc Habit (Thói quen)',
          formulas: [
            { label: 'Đã từng (QK, nay không còn)', value: 'S + used to + V0  |  Phủ định: didn’t use to + V0' },
            { label: 'Đã quen với (trạng thái)', value: 'S + be used to / be accustomed to + N / V-ing' },
            { label: 'Đang dần quen với (quá trình)', value: 'S + get used to + N / V-ing' },
            { label: 'Được dùng để làm gì (bị động)', value: 'S(vật) + be used to + V0  (= be used for + V-ing)' },
          ],
          usages: [
            'Cực kỳ hay ra trong bài tập chia động từ và viết lại câu.',
          ],
          examples: [
            { en: 'I used to hate grammar, but now I enjoy it.', vi: 'Trước đây tôi từng ghét ngữ pháp, nhưng giờ tôi thích nó.' },
            { en: 'She is used to waking up at 6 a.m. every day.', vi: 'Cô ấy đã quen với việc thức dậy lúc 6 giờ sáng mỗi ngày.' },
            { en: 'You will quickly get used to speaking English daily.', vi: 'Bạn sẽ nhanh chóng quen với việc nói tiếng Anh hằng ngày.' },
          ],
        },
        {
          id: 'advanced-structures',
          name: '5.6. Các cấu trúc nâng cao (Đảo ngữ, Câu chẻ, Nhấn mạnh)',
          formulas: [
            { label: 'Câu chẻ nhấn mạnh (Cleft)', value: 'It is / was + [thành phần nhấn mạnh] + that/who + ...' },
            { label: 'Vừa mới... thì...', value: 'No sooner + had + S + V3 + than + S + V2  |  Hardly/Scarcely + had + S + V3 + when + S + V2' },
            { label: 'Không chỉ... mà còn (đảo ngữ)', value: 'Not only + trợ ĐT + S + V + but + S + also + V' },
            { label: 'Chỉ khi / Ít khi (đảo ngữ)', value: 'Only after/when/by... + trợ ĐT + S + V  |  Never / Seldom / Rarely + trợ ĐT + S + V' },
          ],
          usages: [
            'Sử dụng 1–2 cấu trúc câu chẻ hoặc đảo ngữ tự nhiên trong bài viết giúp nâng band điểm Grammatical Range & Accuracy lên 7.0+.',
          ],
          examples: [
            { en: 'It was daily consistency that helped him achieve Band 8.0.', vi: 'Chính sự kiên trì mỗi ngày đã giúp anh ấy đạt Band 8.0.' },
            { en: 'Not only does reading expand vocabulary, but it also improves writing.', vi: 'Đọc sách không chỉ mở rộng từ vựng mà còn cải thiện kỹ năng viết.' },
            { en: 'No sooner had we arrived than the exam started.', vi: 'Chúng tôi vừa mới tới thì kỳ thi bắt đầu.' },
          ],
        },
      ],
    },
  ],
  // 5.7. Bảng tổng hợp các cấu trúc ngữ pháp tiếng Anh dễ nhầm lẫn
  confusingPairs: {
    code: '5.7',
    title: 'Bảng tổng hợp các cấu trúc ngữ pháp dễ nhầm lẫn',
    subtitle: 'Tra cứu nhanh những cặp cấu trúc hay bị mất điểm nhất trong bài thi.',
    pairs: [
      {
        topic: 'Mục đích / Thói quen',
        left: 'used to + V0',
        leftDesc: 'Đã từng làm gì trong quá khứ (nay không còn)',
        right: 'be / get used to + V-ing',
        rightDesc: 'Quen / dần quen với việc gì ở hiện tại',
        example: 'I used to live in Hanoi. / I am used to living in a big city.',
      },
      {
        topic: 'V-ing vs To V',
        left: 'remember / forget + V-ing',
        leftDesc: 'Nhớ / quên việc ĐÃ LÀM trong quá khứ',
        right: 'remember / forget + to V',
        rightDesc: 'Nhớ / quên PHẢI LÀM nhiệm vụ gì đó',
        example: 'I remember locking the door. / Remember to lock the door!',
      },
      {
        topic: 'V-ing vs To V',
        left: 'stop + V-ing',
        leftDesc: 'Dừng hẳn việc đang làm',
        right: 'stop + to V',
        rightDesc: 'Dừng lại ĐỂ làm một việc khác',
        example: 'He stopped smoking. / He stopped to buy a coffee.',
      },
      {
        topic: 'V-ing vs To V',
        left: 'try + V-ing',
        leftDesc: 'Thử làm xem kết quả ra sao',
        right: 'try + to V',
        rightDesc: 'Cố gắng, nỗ lực làm việc khó',
        example: 'Try restarting the app. / She tried to finish on time.',
      },
      {
        topic: 'Nguyên nhân',
        left: 'Because / Since / As + S + V',
        leftDesc: 'Theo sau là 1 MỆNH ĐỀ đầy đủ',
        right: 'Because of / Due to + N / V-ing',
        rightDesc: 'Theo sau là DANH TỪ hoặc V-ing',
        example: 'Because it rained... / Because of the rain...',
      },
      {
        topic: 'Nhượng bộ',
        left: 'Although / Though / Even though + S + V',
        leftDesc: 'Theo sau là MỆNH ĐỀ (không thêm "but")',
        right: 'Despite / In spite of + N / V-ing',
        rightDesc: 'Theo sau là CỤM DANH TỪ / V-ing',
        example: 'Although he was tired... / Despite his tiredness...',
      },
      {
        topic: 'Kết quả',
        left: 'so + Adj/Adv + that',
        leftDesc: 'Đi trực tiếp với Tính từ hoặc Trạng từ',
        right: 'such + (a/an) + Adj + N + that',
        rightDesc: 'Đi với CỤM DANH TỪ',
        example: 'The book is so good that... / It is such a good book that...',
      },
      {
        topic: 'Lượng từ',
        left: 'a few / a little',
        leftDesc: 'Một vài / một chút (đủ dùng, nghĩa tích cực)',
        right: 'few / little',
        rightDesc: 'Rất ít, hầu như không đủ (nghĩa tiêu cực)',
        example: 'I have a few friends (vui). / I have few friends (cô đơn).',
      },
      {
        topic: 'Hòa hợp S–V',
        left: 'A number of + Ns + V(số nhiều)',
        leftDesc: 'Nghĩa là "nhiều..." → chia động từ số nhiều',
        right: 'The number of + Ns + V(số ít)',
        rightDesc: 'Nghĩa là "con số..." → chia động từ số ít',
        example: 'A number of students are here. / The number of students is 30.',
      },
      {
        topic: 'Mất thời gian',
        left: 'It takes + O + time + to V0',
        leftDesc: 'Chủ ngữ giả "It" đi với TO V0',
        right: 'S + spend + time + V-ing',
        rightDesc: 'Chủ ngữ người đi với V-ing',
        example: 'It takes me 30 minutes to read. / I spend 30 minutes reading.',
      },
      {
        topic: 'Tính từ -ed / -ing',
        left: 'Tính từ đuôi -ING',
        leftDesc: 'Mô tả BẢN CHẤT gây ra cảm xúc (boring, tiring)',
        right: 'Tính từ đuôi -ED',
        rightDesc: 'Mô tả CẢM XÚC bị tác động (bored, tired)',
        example: 'The lesson is interesting → Students are interested.',
      },
      {
        topic: 'Thời gian',
        left: 'During + Danh từ',
        leftDesc: 'Trong suốt khoảng thời gian (danh từ)',
        right: 'While + S + V (mệnh đề)',
        rightDesc: 'Trong khi ai đó đang làm gì',
        example: 'During the summer... / While I was studying...',
      },
    ],
  },
}
