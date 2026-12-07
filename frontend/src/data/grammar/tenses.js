// Phần 1: Tổng hợp ngữ pháp tiếng Anh về 12 thì cơ bản
export const TENSES_SECTION = {
  id: 'tenses',
  number: '1',
  title: 'Tổng hợp ngữ pháp về 12 thì cơ bản',
  shortTitle: '12 Thì cơ bản',
  summary:
    'Hệ thống 12 thì trong tiếng Anh chia theo 3 mốc thời gian (Hiện tại – Quá khứ – Tương lai) và 4 trạng thái (Đơn – Tiếp diễn – Hoàn thành – Hoàn thành tiếp diễn).',
  overviewTable: {
    headers: ['Thì', 'Khẳng định (+)', 'Dấu hiệu tiêu biểu', 'Ví dụ'],
    rows: [
      ['Hiện tại đơn', 'S + V(s/es) / am-is-are', 'always, usually, every day', 'She studies every day.'],
      ['Hiện tại tiếp diễn', 'S + am/is/are + V-ing', 'now, right now, at the moment', 'They are reading now.'],
      ['Hiện tại hoàn thành', 'S + have/has + V3/ed', 'since, for, already, yet, just', 'I have lived here for 5 years.'],
      ['HT hoàn thành tiếp diễn', 'S + have/has + been + V-ing', 'for, since, all day, how long', 'He has been working all morning.'],
      ['Quá khứ đơn', 'S + V2/ed / was-were', 'yesterday, last..., ...ago, in 2020', 'We visited Hue last year.'],
      ['Quá khứ tiếp diễn', 'S + was/were + V-ing', 'at 8 p.m yesterday, while, when', 'She was cooking when I called.'],
      ['Quá khứ hoàn thành', 'S + had + V3/ed', 'before, after, by the time', 'They had left before I arrived.'],
      ['QK hoàn thành tiếp diễn', 'S + had + been + V-ing', 'for, before, until then', 'She had been waiting for an hour.'],
      ['Tương lai đơn', 'S + will + V0', 'tomorrow, next..., think, promise', 'I will help you tomorrow.'],
      ['Tương lai tiếp diễn', 'S + will + be + V-ing', 'at this time tomorrow, at 9 p.m next...', 'At 8 p.m tomorrow, I will be flying.'],
      ['Tương lai hoàn thành', 'S + will + have + V3/ed', 'by + mốc TL, by the time', 'By 2030, she will have graduated.'],
      ['TL hoàn thành tiếp diễn', 'S + will + have + been + V-ing', 'by... for + khoảng thời gian', 'By May, I will have been studying for 2 years.'],
    ],
  },
  groups: [
    {
      id: 'present-tenses',
      code: '1.1',
      title: 'Các thì hiện tại (Present Tenses)',
      levelTag: 'Level 2–3',
      items: [
        {
          id: 'present-simple',
          name: 'Hiện tại đơn (Present Simple)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + V(s/es)  |  S + am/is/are + N/Adj' },
            { label: 'Phủ định (−)', value: 'S + do/does + not + V0  |  S + am/is/are + not + N/Adj' },
            { label: 'Nghi vấn (?)', value: 'Do/Does + S + V0?  |  Am/Is/Are + S + N/Adj?' },
          ],
          usages: [
            'Diễn tả thói quen, hành động lặp đi lặp lại ở hiện tại.',
            'Diễn tả chân lý, sự thật hiển nhiên (mặt trời mọc hướng Đông, nước sôi ở 100°C).',
            'Diễn tả lịch trình cố định của tàu xe, máy bay, thời khóa biểu.',
          ],
          signals: ['always', 'usually', 'often', 'sometimes', 'rarely', 'never', 'every day/week/month', 'once/twice a week'],
          examples: [
            { en: 'Water boils at 100 degrees Celsius.', vi: 'Nước sôi ở 100 độ C.' },
            { en: 'The train leaves at 7:30 a.m. tomorrow.', vi: 'Chuyến tàu khởi hành lúc 7:30 sáng mai.' },
            { en: 'Does she usually drink coffee in the morning?', vi: 'Cô ấy có thường uống cà phê vào buổi sáng không?' },
          ],
          note: 'Với chủ ngữ ngôi thứ 3 số ít (He/She/It), thêm -es với động từ tận cùng là -o, -s, -ch, -x, -sh, -z; đổi -y sau phụ âm thành -ies (study → studies).',
        },
        {
          id: 'present-continuous',
          name: 'Hiện tại tiếp diễn (Present Continuous)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + am/is/are + V-ing' },
            { label: 'Phủ định (−)', value: 'S + am/is/are + not + V-ing' },
            { label: 'Nghi vấn (?)', value: 'Am/Is/Are + S + V-ing?' },
          ],
          usages: [
            'Hành động đang xảy ra ngay tại thời điểm nói.',
            'Hành động tạm thời diễn ra xung quanh hiện tại (tuần này, tháng này).',
            'Kế hoạch đã sắp xếp chắc chắn trong tương lai gần.',
            'Phàn nàn về thói quen gây khó chịu (dùng kèm always/constantly).',
          ],
          signals: ['now', 'right now', 'at the moment', 'at present', 'Look!', 'Listen!', 'Be quiet!'],
          examples: [
            { en: 'Listen! Someone is knocking on the door.', vi: 'Nghe kìa! Có ai đó đang gõ cửa.' },
            { en: 'We are flying to Da Nang this Friday.', vi: 'Thứ Sáu này chúng tôi sẽ bay đi Đà Nẵng.' },
            { en: 'He is always losing his keys.', vi: 'Anh ấy lúc nào cũng làm mất chìa khóa.' },
          ],
          note: 'Không dùng thì tiếp diễn với các động từ trạng thái (stative verbs): know, believe, love, hate, want, need, own, seem, belong.',
        },
        {
          id: 'present-perfect',
          name: 'Hiện tại hoàn thành (Present Perfect)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + have/has + V3/ed' },
            { label: 'Phủ định (−)', value: 'S + have/has + not + V3/ed' },
            { label: 'Nghi vấn (?)', value: 'Have/Has + S + V3/ed?' },
          ],
          usages: [
            'Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại (và có thể tiếp tục).',
            'Trải nghiệm sống (không nêu rõ thời điểm cụ thể).',
            'Hành động vừa mới xảy ra hoặc có kết quả rõ rệt ở hiện tại.',
          ],
          signals: ['since + mốc TG', 'for + khoảng TG', 'just', 'already', 'yet', 'ever', 'never', 'recently', 'so far', 'up to now'],
          examples: [
            { en: 'I have studied English since 2021.', vi: 'Tôi đã học tiếng Anh từ năm 2021.' },
            { en: 'She has just finished her IELTS essay.', vi: 'Cô ấy vừa mới hoàn thành bài luận IELTS.' },
            { en: 'Have you ever been to London?', vi: 'Bạn đã bao giờ đến Luân Đôn chưa?' },
          ],
          note: 'Phân biệt: "since" + mốc thời gian (since Monday, since 2020) vs "for" + khoảng thời gian (for 3 years, for two weeks).',
        },
        {
          id: 'present-perfect-continuous',
          name: 'Hiện tại hoàn thành tiếp diễn (Present Perfect Continuous)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + have/has + been + V-ing' },
            { label: 'Phủ định (−)', value: 'S + have/has + not + been + V-ing' },
            { label: 'Nghi vấn (?)', value: 'Have/Has + S + been + V-ing?' },
          ],
          usages: [
            'Nhấn mạnh TÍNH LIÊN TỤC, kéo dài của hành động từ quá khứ tới hiện tại.',
            'Hành động vừa mới dừng nhưng để lại dấu hiệu/hệ quả trực tiếp (mệt, ướt, bẩn).',
          ],
          signals: ['all day', 'all morning', 'for + khoảng TG', 'since + mốc TG', 'how long'],
          examples: [
            { en: 'It has been raining all morning.', vi: 'Trời đã mưa suốt cả buổi sáng.' },
            { en: 'You look tired. Have you been running?', vi: 'Bạn trông mệt thế. Bạn vừa chạy bộ à?' },
          ],
          note: 'Hiện tại hoàn thành nhấn mạnh KẾT QUẢ / SỐ LƯỢNG (I have read 3 books), còn Hiện tại hoàn thành tiếp diễn nhấn mạnh QUÁ TRÌNH / THỜI LƯỢNG (I have been reading for 2 hours).',
        },
      ],
    },
    {
      id: 'past-tenses',
      code: '1.2',
      title: 'Các thì quá khứ (Past Tenses)',
      levelTag: 'Level 2–3',
      items: [
        {
          id: 'past-simple',
          name: 'Quá khứ đơn (Past Simple)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + V2/ed  |  S + was/were + N/Adj' },
            { label: 'Phủ định (−)', value: 'S + did not (didn’t) + V0  |  S + was/were + not' },
            { label: 'Nghi vấn (?)', value: 'Did + S + V0?  |  Was/Were + S + N/Adj?' },
          ],
          usages: [
            'Hành động đã xảy ra và chấm dứt hoàn toàn tại một thời điểm xác định trong quá khứ.',
            'Chuỗi hành động xảy ra liên tiếp nhau trong quá khứ (kể chuyện).',
          ],
          signals: ['yesterday', 'last night/week/year', '...ago', 'in 2019', 'when I was a child'],
          examples: [
            { en: 'She passed the IELTS exam last month.', vi: 'Cô ấy đã đỗ kỳ thi IELTS tháng trước.' },
            { en: 'Did you go to the library yesterday?', vi: 'Hôm qua bạn có đến thư viện không?' },
          ],
          note: 'Sau trợ động từ "did / didn’t", động từ chính PHẢI trở về nguyên thể V0 (không chia V2/ed nữa).',
        },
        {
          id: 'past-continuous',
          name: 'Quá khứ tiếp diễn (Past Continuous)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + was/were + V-ing' },
            { label: 'Phủ định (−)', value: 'S + was/were + not + V-ing' },
            { label: 'Nghi vấn (?)', value: 'Was/Were + S + V-ing?' },
          ],
          usages: [
            'Hành động đang diễn ra tại một thời điểm CỤ THỂ trong quá khứ.',
            'Một hành động đang diễn ra (QKTD) thì có hành động khác xen vào (QKĐ).',
            'Hai hành động xảy ra song song cùng lúc trong quá khứ (dùng với while).',
          ],
          signals: ['at + giờ + thời gian QK', 'at this time yesterday', 'when', 'while', 'as'],
          examples: [
            { en: 'I was studying when my friend called me.', vi: 'Tôi đang học bài thì bạn tôi gọi điện.' },
            { en: 'While she was cooking, he was cleaning the room.', vi: 'Trong khi cô ấy đang nấu ăn, anh ấy đang dọn phòng.' },
          ],
          note: 'Hành động dài đang diễn ra chia Quá khứ tiếp diễn; hành động ngắn bất ngờ cắt ngang chia Quá khứ đơn.',
        },
        {
          id: 'past-perfect',
          name: 'Quá khứ hoàn thành (Past Perfect)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + had + V3/ed' },
            { label: 'Phủ định (−)', value: 'S + had not (hadn’t) + V3/ed' },
            { label: 'Nghi vấn (?)', value: 'Had + S + V3/ed?' },
          ],
          usages: [
            'Hành động xảy ra VÀ hoàn tất TRƯỚC một hành động khác hoặc một mốc thời gian trong quá khứ ("quá khứ của quá khứ").',
          ],
          signals: ['before', 'after', 'by the time', 'as soon as', 'by + mốc QK', 'until then'],
          examples: [
            { en: 'The bus had already left before we arrived.', vi: 'Xe buýt đã rời đi trước khi chúng tôi tới.' },
            { en: 'After he had finished his homework, he went to bed.', vi: 'Sau khi làm xong bài tập, cậu ấy đi ngủ.' },
          ],
          note: 'Mẹo nhớ nhanh: Hành động xảy ra TRƯỚC chia Quá khứ hoàn thành (had + V3/ed), hành động xảy ra SAU chia Quá khứ đơn (V2/ed).',
        },
        {
          id: 'past-perfect-continuous',
          name: 'Quá khứ hoàn thành tiếp diễn (Past Perfect Continuous)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + had + been + V-ing' },
            { label: 'Phủ định (−)', value: 'S + had not + been + V-ing' },
            { label: 'Nghi vấn (?)', value: 'Had + S + been + V-ing?' },
          ],
          usages: [
            'Nhấn mạnh khoảng thời gian liên tục của một hành động kéo dài tới tận một mốc/sự kiện trong quá khứ.',
          ],
          signals: ['for + khoảng TG + before/by the time', 'since', 'until then'],
          examples: [
            { en: 'They had been waiting for 40 minutes before the plane landed.', vi: 'Họ đã đợi suốt 40 phút trước khi máy bay hạ cánh.' },
          ],
          note: 'Thường đi cùng cụm chỉ thời lượng (for two hours, for years) để làm rõ nguyên nhân của trạng thái trong quá khứ.',
        },
      ],
    },
    {
      id: 'future-tenses',
      code: '1.3',
      title: 'Các thì tương lai (Future Tenses)',
      levelTag: 'Level 2–3',
      items: [
        {
          id: 'future-simple',
          name: 'Tương lai đơn (Future Simple) & Tương lai gần (Be going to)',
          formulas: [
            { label: 'Tương lai đơn (+)', value: 'S + will + V0  |  (−) S + won’t + V0  |  (?) Will + S + V0?' },
            { label: 'Tương lai gần (+)', value: 'S + am/is/are + going to + V0' },
          ],
          usages: [
            'Will: Quyết định tức thì ngay lúc nói; lời hứa, đề nghị; dự đoán không có căn cứ chắc chắn (I think/believe/hope).',
            'Be going to: Kế hoạch đã định trước; dự đoán có bằng chứng rõ ràng ở hiện tại (Look at the dark clouds!).',
          ],
          signals: ['tomorrow', 'next week/month/year', 'in + khoảng TG (in 2 days)', 'probably', 'I think/promise'],
          examples: [
            { en: 'It is cold in here. I will close the window.', vi: 'Trong này lạnh quá. Tôi sẽ đóng cửa sổ lại.' },
            { en: 'Look at those dark clouds! It is going to rain.', vi: 'Nhìn đám mây đen kia kìa! Trời sắp mưa rồi.' },
          ],
          note: 'Trong mệnh đề trạng ngữ chỉ thời gian (when, as soon as, before, until), dùng Hiện tại đơn thay cho Tương lai đơn (I will call you when I arrive).',
        },
        {
          id: 'future-continuous',
          name: 'Tương lai tiếp diễn (Future Continuous)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + will + be + V-ing' },
            { label: 'Phủ định (−)', value: 'S + won’t + be + V-ing' },
            { label: 'Nghi vấn (?)', value: 'Will + S + be + V-ing?' },
          ],
          usages: [
            'Hành động sẽ ĐANG diễn ra tại một thời điểm xác định trong tương lai.',
          ],
          signals: ['at this time tomorrow', 'at + giờ + tomorrow/next week', 'when + S + V(HTĐ)'],
          examples: [
            { en: 'At 9 a.m. tomorrow, I will be taking the IELTS test.', vi: 'Lúc 9 giờ sáng mai, tôi sẽ đang làm bài thi IELTS.' },
          ],
        },
        {
          id: 'future-perfect',
          name: 'Tương lai hoàn thành (Future Perfect)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + will + have + V3/ed' },
            { label: 'Phủ định (−)', value: 'S + won’t + have + V3/ed' },
            { label: 'Nghi vấn (?)', value: 'Will + S + have + V3/ed?' },
          ],
          usages: [
            'Hành động sẽ hoàn tất TRƯỚC một mốc thời gian hoặc một hành động khác trong tương lai.',
          ],
          signals: ['by + mốc tương lai (by 2028, by Friday)', 'by the end of...', 'by the time + S + V(HTĐ)'],
          examples: [
            { en: 'By the end of this year, I will have learned 2,000 new words.', vi: 'Đến cuối năm nay, tôi sẽ học xong 2.000 từ mới.' },
          ],
        },
        {
          id: 'future-perfect-continuous',
          name: 'Tương lai hoàn thành tiếp diễn (Future Perfect Continuous)',
          formulas: [
            { label: 'Khẳng định (+)', value: 'S + will + have + been + V-ing' },
            { label: 'Phủ định (−)', value: 'S + won’t + have + been + V-ing' },
            { label: 'Nghi vấn (?)', value: 'Will + S + have + been + V-ing?' },
          ],
          usages: [
            'Nhấn mạnh hành động sẽ đã kéo dài liên tục được bao lâu tính đến một mốc thời gian trong tương lai.',
          ],
          signals: ['by + mốc tương lai ... for + khoảng thời gian'],
          examples: [
            { en: 'By next month, she will have been working here for five years.', vi: 'Tính đến tháng sau, cô ấy sẽ đã làm việc ở đây được 5 năm liên tục.' },
          ],
        },
      ],
    },
  ],
}
