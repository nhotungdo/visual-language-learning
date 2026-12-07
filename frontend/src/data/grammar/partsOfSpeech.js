// Phần 2: Tổng hợp ngữ pháp tiếng Anh về loại từ (9 nhóm)
export const PARTS_OF_SPEECH_SECTION = {
  id: 'parts-of-speech',
  number: '2',
  title: 'Tổng hợp ngữ pháp tiếng Anh về loại từ',
  shortTitle: '9 Loại từ',
  summary:
    'Nắm vững 9 từ loại giúp bạn xác định đúng vị trí từ trong câu, tránh lỗi sai từ loại trong bài thi trắc nghiệm và viết câu IELTS chính xác.',
  groups: [
    {
      id: 'pos-all',
      code: '2.1 – 2.9',
      title: 'Chi tiết 9 loại từ trong tiếng Anh',
      levelTag: 'Level 1',
      items: [
        {
          id: 'pronouns',
          name: '2.1. Đại từ (Pronouns)',
          formulas: [
            { label: 'Đại từ nhân xưng chủ ngữ', value: 'I, You, We, They, He, She, It (đứng trước động từ)' },
            { label: 'Đại từ tân ngữ', value: 'me, you, us, them, him, her, it (đứng sau động từ / giới từ)' },
            { label: 'Tính từ sở hữu → Đại từ sở hữu', value: 'my→mine, your→yours, our→ours, their→theirs, his→his, her→hers' },
            { label: 'Đại từ phản thân', value: 'myself, yourself, ourselves, themselves, himself, herself, itself' },
          ],
          usages: [
            'Thay thế cho danh từ đã nhắc tới để tránh lặp từ.',
            'Đại từ chỉ định: this/that (số ít), these/those (số nhiều).',
            'Đại từ bất định: someone, anyone, everyone, nobody, something, nothing (luôn chia động từ số ít).',
          ],
          examples: [
            { en: 'This notebook is mine, not yours.', vi: 'Quyển vở này là của tôi, không phải của bạn.' },
            { en: 'Everyone needs to prepare carefully.', vi: 'Mọi người đều cần chuẩn bị cẩn thận.' },
            { en: 'She taught herself how to speak English.', vi: 'Cô ấy tự học cách nói tiếng Anh.' },
          ],
          note: 'Tính từ sở hữu (my, her, their) luôn cần Danh từ theo sau (my book); Đại từ sở hữu (mine, hers, theirs) đứng ĐỘC LẬP, không có danh từ sau nó.',
        },
        {
          id: 'nouns',
          name: '2.2. Danh từ (Nouns)',
          formulas: [
            { label: 'Vị trí trong câu', value: 'Làm chủ ngữ (S), tân ngữ (O), sau mạo từ (a/an/the), sau tính từ, sau giới từ' },
            { label: 'Hậu tố nhận biết phổ biến', value: '-tion/-sion, -ment, -ness, -ity, -er/-or, -ist, -ance/-ence, -ship' },
          ],
          usages: [
            'Danh từ đếm được (Countable): có dạng số ít & số nhiều (book → books, child → children).',
            'Danh từ không đếm được (Uncountable): không dùng với a/an và không thêm -s (information, advice, furniture, equipment, knowledge, news).',
            'Sở hữu cách: Danh từ số ít + ’s (Nam’s car); Danh từ số nhiều tận cùng -s chỉ thêm dấu ’ (students’ books).',
          ],
          examples: [
            { en: 'She gave me some useful advice.', vi: 'Cô ấy đã cho tôi vài lời khuyên hữu ích.' },
            { en: 'Education plays a vital role in society.', vi: 'Giáo dục đóng vai trò thiết yếu trong xã hội.' },
          ],
          note: 'Cẩn thận bẫy IELTS: advice, information, equipment, luggage, research, knowledge là danh từ KHÔNG đếm được → không bao giờ thêm "s" hay "an".',
        },
        {
          id: 'adjectives',
          name: '2.3. Tính từ (Adjectives)',
          formulas: [
            { label: 'Vị trí', value: 'Trước Danh từ (a difficult test)  |  Sau động từ nối (be, look, feel, seem, become, sound)' },
            { label: 'Trật tự tính từ (OSASCOMP)', value: 'Opinion → Size → Age → Shape → Color → Origin → Material → Purpose' },
            { label: 'Hậu tố nhận biết', value: '-ful, -less, -ous, -ive, -al, -able/-ible, -ic, -ing/-ed' },
          ],
          usages: [
            'Miêu tả tính chất, đặc điểm, trạng thái của người hoặc vật.',
            'Tính từ đuôi -ING mô tả bản chất sự vật (boring, interesting); đuôi -ED mô tả cảm xúc của người (bored, interested).',
          ],
          examples: [
            { en: 'She bought a beautiful small old wooden desk.', vi: 'Cô ấy mua một chiếc bàn gỗ cũ nhỏ xinh đẹp.' },
            { en: 'The lecture was interesting, so all students felt excited.', vi: 'Bài giảng rất thú vị nên tất cả sinh viên đều hào hứng.' },
          ],
          note: 'Mẹo nhớ OSASCOMP: "Ông Sáu Ăn Súp Cua Ông Mập Phì" (Opinion - Size - Age - Shape - Color - Origin - Material - Purpose).',
        },
        {
          id: 'verbs',
          name: '2.4. Động từ (Verbs)',
          formulas: [
            { label: 'Động từ thường', value: 'Nội động từ (không cần O: sleep, arrive) & Ngoại động từ (cần O: read a book)' },
            { label: 'Động từ khuyết thiếu (Modal Verbs)', value: 'can/could, may/might, must, should, ought to, will/would + V0' },
            { label: 'Động từ nối (Linking Verbs)', value: 'be, seem, become, look, taste, smell, sound, feel, stay + Adj' },
          ],
          usages: [
            'Biểu thị hành động hoặc trạng thái của chủ ngữ — thành phần bắt buộc để tạo thành một câu hoàn chỉnh.',
            'Cụm động từ (Phrasal verbs): Động từ + giới từ/trạng từ tạo nghĩa mới (give up, look after, put off, run out of).',
          ],
          examples: [
            { en: 'You should review your vocabulary every evening.', vi: 'Bạn nên ôn lại từ vựng mỗi buổi tối.' },
            { en: 'Never give up on your goals.', vi: 'Đừng bao giờ từ bỏ mục tiêu của bạn.' },
          ],
          note: 'Sau động từ khuyết thiếu (can, should, must, might...) động từ luôn ở dạng NGUYÊN THỂ không "to" (V0).',
        },
        {
          id: 'adverbs',
          name: '2.5. Trạng từ (Adverbs)',
          formulas: [
            { label: 'Cấu tạo phổ biến', value: 'Tính từ + -ly (quick → quickly, careful → carefully, happy → happily)' },
            { label: 'Vị trí', value: 'Bổ nghĩa cho Động từ, Tính từ, Trạng từ khác, hoặc cả câu' },
          ],
          usages: [
            'Trạng từ cách thức (slowly, fluently), tần suất (always, often), thời gian (yesterday), nơi chốn (here), mức độ (very, extremely, quite).',
            'Trạng từ tần suất đứng TRƯỚC động từ thường và SAU động từ "to be" (She is always on time / She always arrives early).',
          ],
          examples: [
            { en: 'He speaks English very fluently.', vi: 'Anh ấy nói tiếng Anh rất trôi chảy.' },
            { en: 'Fortunately, we arrived before the storm.', vi: 'May mắn thay, chúng tôi đã tới trước cơn bão.' },
          ],
          note: 'Ngoại lệ hay gặp: good → well; fast/hard/late/early vừa là tính từ vừa là trạng từ (KHÔNG dùng "fastly"). "Hardly" nghĩa là "hầu như không", khác với "hard" (chăm chỉ).',
        },
        {
          id: 'quantifiers',
          name: '2.6. Lượng từ (Quantifiers)',
          formulas: [
            { label: 'Đi với Danh từ đếm được số nhiều', value: 'many, a few / few, several, a number of' },
            { label: 'Đi với Danh từ không đếm được', value: 'much, a little / little, a great deal of, an amount of' },
            { label: 'Đi với CẢ HAI loại', value: 'some, any, a lot of / lots of, plenty of, most, all, no' },
          ],
          usages: [
            'a few / a little: một vài / một chút (mang nghĩa tích cực, đủ dùng).',
            'few / little: rất ít, hầu như không đủ (mang nghĩa tiêu cực).',
            'some: dùng trong câu khẳng định & lời mời; any: dùng trong câu phủ định & câu hỏi.',
          ],
          examples: [
            { en: 'We still have a little time before the exam starts.', vi: 'Chúng ta vẫn còn một chút thời gian trước khi kỳ thi bắt đầu.' },
            { en: 'Very few students solved the final question.', vi: 'Rất ít học sinh giải được câu hỏi cuối cùng.' },
          ],
          note: 'A number of + N(số nhiều) + V(số nhiều), nhưng The number of + N(số nhiều) + V(số ít)!',
        },
        {
          id: 'prepositions',
          name: '2.7. Giới từ (Prepositions)',
          formulas: [
            { label: 'Thời gian (IN → ON → AT)', value: 'IN (tháng/năm/mùa/buổi) · ON (ngày/thứ) · AT (giờ cụ thể/night/noon)' },
            { label: 'Nơi chốn (IN → ON → AT)', value: 'IN (bên trong/thành phố/nước) · ON (trên bề mặt/đường) · AT (điểm cụ thể/địa chỉ)' },
            { label: 'Sau giới từ', value: 'Giới từ + Danh từ / V-ing (interested in learning, good at writing)' },
          ],
          usages: [
            'Kết nối danh từ/đại từ với các thành phần khác chỉ thời gian, địa điểm, phương hướng (to, into, through, across) hoặc nguyên nhân.',
          ],
          examples: [
            { en: 'The exam takes place at 8:00 a.m. on Monday in May.', vi: 'Kỳ thi diễn ra lúc 8 giờ sáng thứ Hai trong tháng Năm.' },
            { en: 'She is keen on improving her pronunciation.', vi: 'Cô ấy rất thích cải thiện phát âm của mình.' },
          ],
          note: 'Nhớ nhanh quy tắc tam giác ngược: IN (rộng nhất: năm, tháng, quốc gia) → ON (vừa: ngày, bề mặt) → AT (hẹp nhất: giờ, địa điểm chính xác).',
        },
        {
          id: 'articles',
          name: '2.8. Mạo từ (Articles: A / An / The / Ø)',
          formulas: [
            { label: 'A / An (bất định)', value: 'Dùng trước N đếm được số ít, nhắc lần đầu. AN trước âm nguyên âm (u, e, o, a, i)' },
            { label: 'The (xác định)', value: 'Vật đã xác định, duy nhất (the sun), so sánh nhất (the best), nhạc cụ (play the piano)' },
            { label: 'Không dùng mạo từ (Ø)', value: 'Danh từ số nhiều/không đếm được nói chung, bữa ăn, môn thể thao, tên quốc gia đơn' },
          ],
          usages: [
            'Chọn "a" hay "an" căn cứ vào ÂM ĐỌC chứ không chỉ chữ cái viết: an hour (/aʊər/), an honest person, nhưng a university (/juː.../), a European country.',
          ],
          examples: [
            { en: 'I waited for an hour outside a university.', vi: 'Tôi đã đợi một tiếng đồng hồ bên ngoài một trường đại học.' },
            { en: 'The book you lent me yesterday is amazing.', vi: 'Quyển sách bạn cho tôi mượn hôm qua thật tuyệt vời.' },
          ],
          note: 'Với tên quốc gia dạng số nhiều hoặc có Republic/Kingdom/States thì dùng THE: the USA, the UK, the Philippines, the Netherlands.',
        },
        {
          id: 'conjunctions',
          name: '2.9. Liên từ (Conjunctions)',
          formulas: [
            { label: 'Liên từ kết hợp (FANBOYS)', value: 'For, And, Nor, But, Or, Yet, So' },
            { label: 'Liên từ tương quan (theo cặp)', value: 'both...and, either...or, neither...nor, not only...but also' },
            { label: 'Liên từ phụ thuộc', value: 'because, although/though, while, whereas, if, unless, since, until' },
          ],
          usages: [
            'Nối từ, cụm từ hoặc mệnh đề giúp câu văn mạch lạc (tiêu chí Coherence & Cohesion trong IELTS Writing).',
          ],
          examples: [
            { en: 'Although it rained heavily, they still went to class.', vi: 'Mặc dù trời mưa to, họ vẫn đến lớp.' },
            { en: 'She is not only intelligent but also hardworking.', vi: 'Cô ấy không chỉ thông minh mà còn chăm chỉ.' },
          ],
          note: 'Không bao giờ dùng "Although... but..." hay "Because... so..." trong cùng một câu tiếng Anh!',
        },
      ],
    },
  ],
}
