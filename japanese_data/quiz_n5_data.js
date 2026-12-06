// ========================================================
// JAPANESE_DATA/QUIZ_N5_DATA.JS - Dữ liệu câu hỏi Quiz N5 theo từng bài
// Mỗi bài gồm danh sách câu hỏi tập trung 1 câu/lần:
//   câu hỏi, đáp án (Kana/Kanji + Romaji), câu hoàn chỉnh, giải thích & nguồn Minna N5
// ========================================================

const JA_QUIZ_N5_LESSONS = [
  {
    id: 'bai_0',
    title: 'Bài 0',
    subtitle: 'Cụm từ & Mẫu câu nền tảng',
    questions: [
      {
        id: 'qn5_b0_1',
        type: 'fill',
        category: 'Trợ từ に & Động từ 登り',
        question: '山（____）登り',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: '山に登り',
        romaji: 'Yama ni nobori',
        meaning: 'Leo núi (のぼり: leo núi)',
        explanation: [
          '• Từ vựng: 「登り」(のぼり) là dạng bỏ 「ます」 của động từ 「登ります」(leo lên, trèo lên).',
          '• Trợ từ 「に」: Chỉ điểm đến / đối tượng leo lên (núi, cầu thang, cây...) ➔ 「山に登ります / 山に登り」(leo núi).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 19 (Cụm 山に登ります)'
      },
      {
        id: 'qn5_b0_2',
        type: 'fill',
        category: 'Mẫu khả năng Vることができます',
        question: '山（____）登ること（____）できます',
        answers: ['に', 'が'],
        romajiAnswers: ['ni', 'ga'],
        fullSentence: '山に登ることができます',
        romaji: 'Yama ni noboru koto ga dekimasu',
        meaning: 'Tôi có thể leo núi',
        explanation: [
          '• Chỗ trống (1) dùng 「に」: Leo lên núi dùng 「山に登る」.',
          '• Chỗ trống (2) dùng 「が」: Mẫu câu chỉ khả năng 「V(thể từ điển) + こと + が + できます」(có thể làm V) ➔ 「山に登ることができます」(tôi có thể leo núi).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 (Mẫu Vることができます) & Bài 19 (山に登ります)'
      },
      {
        id: 'qn5_b0_3',
        type: 'fill',
        category: 'Trợ từ が với 要る',
        question: 'ビザ（____）要る',
        answers: ['が'],
        romajiAnswers: ['ga'],
        fullSentence: 'ビザが要る',
        romaji: 'Biza ga iru',
        meaning: 'Cần visa (要る [いる]: cần, cần thiết)',
        explanation: [
          '• Từ vựng: 「要る / 要ります」(いる / いります) nghĩa là cần, cần thiết.',
          '• Trợ từ 「が」: 「要る」 là nội động từ, vật hoặc điều cần thiết luôn đi với trợ từ 「が」 (không dùng 「を」) ➔ 「ビザが要る」(cần visa).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 11 (Động từ 要ります đi với が)'
      },
      {
        id: 'qn5_b0_4',
        type: 'fill',
        category: 'Trợ từ が với くれます',
        question: '母（____）くれます',
        answers: ['が'],
        romajiAnswers: ['ga'],
        fullSentence: '母がくれます',
        romaji: 'Haha ga kuremasu',
        meaning: 'Mẹ cho tôi (くれる: cho tôi / người phía tôi)',
        explanation: [
          '• Từ vựng: 「くれる / くれます」 dùng khi người khác cho/tặng đồ cho bản thân mình (hoặc người nhà của mình).',
          '• Trợ từ 「が」 (hoặc 「は」 khi làm chủ đề): Đánh dấu người thực hiện hành động cho tặng 「母がくれます」(mẹ cho tôi), đặc biệt bắt buộc dùng 「が」 trong mệnh đề định ngữ (vd: 母がくれた〜).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 24 (Động từ くれます) & Bài 22 (Định ngữ dùng が)'
      },
      {
        id: 'qn5_b0_5',
        type: 'fill',
        category: 'Trợ từ を với 渡る',
        question: '道（____）渡る',
        answers: ['を'],
        romajiAnswers: ['o', 'wo'],
        fullSentence: '道を渡る',
        romaji: 'Michi o wataru',
        meaning: 'Băng qua đường (渡る [わたる]: băng qua, đi qua)',
        explanation: [
          '• Từ vựng: 「渡る / 渡ります」(わたる / わたります) nghĩa là băng qua, sang (đường, cầu, sông...).',
          '• Trợ từ 「を」: Các động từ di chuyển đi qua, xuyên qua một không gian/vật thể dùng trợ từ 「を」 ➔ 「道を渡る」(băng qua đường), 「橋を渡る」(đi qua cầu).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Cụm 道を渡ります / 橋を渡ります)'
      },
      {
        id: 'qn5_b0_6',
        type: 'fill',
        category: 'Trợ từ に với 触らないでください',
        question: 'ここ（____）触らないでください',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: 'ここに触らないでください',
        romaji: 'Koko ni sawaranaide kudasai',
        meaning: 'Xin đừng chạm vào đây',
        explanation: [
          '• Động từ 「触ります」(さわります — sờ, chạm vào) luôn đi với trợ từ 「に」 để chỉ vị trí/vật bị chạm vào.',
          '• Kết hợp mẫu cấm chỉ lịch sự 「Vない + で + ください」(xin đừng làm V) ➔ 「ここに触らないでください」(xin đừng chạm vào đây).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 17 (Mẫu Vないでください & ～に触ります)'
      },
      {
        id: 'qn5_b0_7',
        type: 'fill',
        category: 'Tự động từ 止まります (Dừng xe)',
        question: '車（____）止まります',
        answers: ['が'],
        romajiAnswers: ['ga'],
        fullSentence: '車が止まります',
        romaji: 'Kuruma ga tomarimasu',
        meaning: 'Dừng xe / Xe dừng lại',
        explanation: [
          '• Động từ 「止まります」(とまります) là TỰ ĐỘNG TỪ (bản thân chiếc xe dừng lại).',
          '• Chủ thể của tự động từ đi với trợ từ 「が」 ➔ 「車が止まります」(xe dừng lại).',
          '• Phân biệt với 「止めます」(とめます — tha động từ: người lái chủ động dừng/đỗ xe).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 15/16 (Phân biệt 止まります / 止めます)'
      },
      {
        id: 'qn5_b0_8',
        type: 'fill',
        category: 'Tha động từ 止めます (Đỗ xe)',
        question: '車（____）止めます',
        answers: ['に', 'を'],
        romajiAnswers: ['ni', 'o', 'wo'],
        fullSentence: '車に止めます',
        romaji: 'Kuruma ni tomemasu',
        meaning: 'Đỗ xe',
        explanation: [
          '• Động từ 「止めます」(とめます) là THA ĐỘNG TỪ (người chủ động dừng/đỗ xe).',
          '• Ghi chú: Trong câu đầy đủ thường nói 「[Nơi đỗ] に 車 を 止めます」 (vd: 「駐車場に車を止めます」 — đỗ xe ở bãi đỗ xe): vị trí đỗ cố định dùng 「に」, đối tượng xe dùng 「を」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 14/15/16 (Cụm 駐車場に車を止めます)'
      },
      {
        id: 'qn5_b0_9',
        type: 'fill',
        category: 'Cụm cố định ～に気をつけてください',
        question: '車（____）気をつけてください',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: '車に気をつけてください',
        romaji: 'Kuruma ni ki o tsukete kudasai',
        meaning: 'Hãy cẩn thận xe cộ',
        explanation: [
          '• Cụm động từ cố định 「[Đối tượng] に 気をつけます」 nghĩa là chú ý, cẩn thận với điều gì đó.',
          '• Kết hợp mẫu yêu cầu 「Vてください」 ➔ 「車に気をつけてください」(hãy cẩn thận xe cộ).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 17 / Bài 25 (Cụm ～に気をつけます)'
      },
      {
        id: 'qn5_b0_10',
        type: 'fill',
        category: 'Biến đổi tính từ い + なります',
        question: '寒（____）なります',
        answers: ['く'],
        romajiAnswers: ['ku'],
        fullSentence: '寒くなります',
        romaji: 'Samuku narimasu',
        meaning: 'Trở nên lạnh',
        explanation: [
          '• Quy tắc với TÍNH TỪ ĐUÔI い đi với 「なります」(trở nên): bỏ 「い」 ➔ thêm 「く」 + 「なります」.',
          '• 「寒い」(lạnh) ➔ bỏ 「い」 thành 「寒」 + 「く」 + 「なります」 = 「寒くなります」(trở nên lạnh).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 19 (Mẫu Aい bỏ い + くなります)'
      },
      {
        id: 'qn5_b0_11',
        type: 'fill',
        category: 'Biến đổi tính từ な + なります',
        question: '元気（____）なります',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: '元気になります',
        romaji: 'Genki ni narimasu',
        meaning: 'Trở nên khỏe mạnh',
        explanation: [
          '• Quy tắc với TÍNH TỪ ĐUÔI な đi với 「なります」(trở nên): bỏ 「な」 ➔ thêm 「に」 + 「なります」.',
          '• 「元気(な)」(khỏe mạnh) + 「に」 + 「なります」 = 「元気になります」(trở nên khỏe mạnh).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 19 (Mẫu Aな bỏ な + になります)'
      },
      {
        id: 'qn5_b0_12',
        type: 'fill',
        category: 'Biến đổi danh từ + なります',
        question: '先生（____）なります',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: '先生になります',
        romaji: 'Sensei ni narimasu',
        meaning: 'Trở thành giáo viên',
        explanation: [
          '• Quy tắc với DANH TỪ đi với 「なります」(trở thành): 「N + に + なります」.',
          '• 「先生」(giáo viên) + 「に」 + 「なります」 = 「先生になります」(trở thành giáo viên).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 19 (Mẫu N + になります)'
      },
      {
        id: 'qn5_b0_13',
        type: 'fill',
        category: 'Mẫu ～とき (Vる + とき)',
        question: 'ご飯を（____）とき、手を洗います',
        answers: ['食べる', 'たべる'],
        romajiAnswers: ['taberu'],
        fullSentence: 'ご飯を食べるとき、手を洗います',
        romaji: 'Gohan o taberu toki, te o araimasu',
        meaning: 'Khi ăn cơm (trước khi ăn), tôi rửa tay',
        explanation: [
          '• 「とき」 là danh từ, nối với động từ ở thể thông thường.',
          '• 「Vる + とき」 diễn tả hành động chưa xảy ra tại thời điểm làm vế sau (trước khi ăn cơm thì rửa tay) ➔ 「食べるとき」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Mẫu Vる とき)'
      },
      {
        id: 'qn5_b0_14',
        type: 'fill',
        category: 'Mẫu ～とき (Vた + とき)',
        question: '家に（____）とき、電話します',
        answers: ['帰った', 'かえった'],
        romajiAnswers: ['kaetta'],
        fullSentence: '家に帰ったとき、電話します',
        romaji: 'Uchi ni kaetta toki, denwa shimasu',
        meaning: 'Khi về đến nhà, tôi sẽ gọi điện',
        explanation: [
          '• 「Vた + とき」 diễn tả hành động đã hoàn thành xong rồi mới làm vế sau.',
          '• Về đến nhà rồi mới gọi điện ➔ dùng thể た: 「帰ったとき」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Mẫu Vた とき)'
      },
      {
        id: 'qn5_b0_15',
        type: 'fill',
        category: 'Mẫu ～とき (Aい + とき)',
        question: '（____）とき、水を飲みます',
        answers: ['暑い', 'あつい'],
        romajiAnswers: ['atsui'],
        fullSentence: '暑いとき、水を飲みます',
        romaji: 'Atsui toki, mizu o nomimasu',
        meaning: 'Khi trời nóng, tôi uống nước',
        explanation: [
          '• 「とき」 là danh từ nên tính từ đuôi い giữ nguyên 「い」 đứng trước 「とき」 ➔ 「暑いとき」(khi nóng).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Mẫu Aい + とき)'
      },
      {
        id: 'qn5_b0_16',
        type: 'fill',
        category: 'Mẫu ～とき (Aな + な + とき)',
        question: '（____）とき、本を読みます',
        answers: ['暇な', 'ひまな'],
        romajiAnswers: ['himana', 'hima na'],
        fullSentence: '暇なとき、本を読みます',
        romaji: 'Hima na toki, hon o yomimasu',
        meaning: 'Khi rảnh rỗi, tôi đọc sách',
        explanation: [
          '• Vì 「とき」 là danh từ, nên tính từ đuôi な phải giữ 「な」 khi bổ nghĩa trước 「とき」 ➔ 「暇なとき」(khi rảnh).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Mẫu Aな + な + とき)'
      },
      {
        id: 'qn5_b0_17',
        type: 'fill',
        category: 'Mẫu ～とき (N + の + とき)',
        question: '（____）とき、よく遊びます',
        answers: ['子供の', 'こどもの', '子どもの'],
        romajiAnswers: ['kodomono', 'kodomo no'],
        fullSentence: '子供のとき、よく遊びます',
        romaji: 'Kodomo no toki, yoku asobimasu',
        meaning: 'Khi còn nhỏ (lúc trẻ con), hay chơi đùa',
        explanation: [
          '• Vì 「とき」 là danh từ, nên danh từ đứng trước phải nối bằng trợ từ 「の」: 「N + の + とき」 ➔ 「子供のとき」(hồi nhỏ).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Mẫu N + の + とき)'
      },
      {
        id: 'qn5_b0_18',
        type: 'fill',
        category: 'Mẫu [Người] に Vて あげます',
        question: '友達（____）日本語を（____）あげます',
        answers: ['に', ['教えて', 'おしえて']],
        romajiAnswers: ['ni', 'oshiete'],
        fullSentence: '友達に日本語を教えてあげます',
        romaji: 'Tomodachi ni Nihongo o oshiete agemasu',
        meaning: 'Tôi dạy tiếng Nhật cho bạn',
        explanation: [
          '• Chỗ trống (1) dùng 「に」: Chỉ đối tượng tiếp nhận hành động giúp đỡ/cho tặng.',
          '• Chỗ trống (2) dùng 「教えて」: Mẫu 「Vて + あげます」(làm V cho ai đó) ➔ 「教えてあげます」(dạy cho).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 24 (Mẫu [Người] に Vて あげます)'
      },
      {
        id: 'qn5_b0_19',
        type: 'fill',
        category: 'Mẫu khả năng Vることができます',
        question: '日本語を（____）ことができます',
        answers: ['話す', 'はなす'],
        romajiAnswers: ['hanasu'],
        fullSentence: '日本語を話すことができます',
        romaji: 'Nihongo o hanasu koto ga dekimasu',
        meaning: 'Tôi có thể nói tiếng Nhật',
        explanation: [
          '• Mẫu chỉ khả năng với động từ: 「V(thể từ điển) + ことができます」 ➔ 「話すことができます」(có thể nói).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 (Mẫu Vる ことができます)'
      },
      {
        id: 'qn5_b0_20',
        type: 'fill',
        category: 'Mẫu khả năng N ができます',
        question: '日本語（____）できます',
        answers: ['が'],
        romajiAnswers: ['ga'],
        fullSentence: '日本語ができます',
        romaji: 'Nihongo ga dekimasu',
        meaning: 'Tôi biết / có thể sử dụng tiếng Nhật',
        explanation: [
          '• Mẫu chỉ khả năng với danh từ: 「N + が + できます」 ➔ 「日本語ができます」(có thể tiếng Nhật).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 (Mẫu N ができます)'
      },
      {
        id: 'qn5_b0_21',
        type: 'fill',
        category: 'Mẫu kinh nghiệm Vたことがあります',
        question: '日本へ（____）ことがあります',
        answers: ['行った', 'いった'],
        romajiAnswers: ['itta'],
        fullSentence: '日本へ行ったことがあります',
        romaji: 'Nihon e itta koto ga arimasu',
        meaning: 'Tôi đã từng đi Nhật Bản',
        explanation: [
          '• Mẫu diễn tả kinh nghiệm đã từng làm gì: 「Vた + ことがあります」 ➔ 「行ったことがあります」(đã từng đi).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 19 (Mẫu Vた ことがあります)'
      },
      {
        id: 'qn5_b0_22',
        type: 'fill',
        category: 'Mẫu ～とき & Trích dẫn と言いました',
        question: '部長は（____）とき、4時までに（____）と言いました',
        answers: [['出かける', 'でかける'], ['帰る', 'かえる']],
        romajiAnswers: ['dekakeru', 'kaeru'],
        fullSentence: '部長は出かけるとき、4時までに帰ると言いました',
        romaji: 'Buchou wa dekakeru toki, yoji made ni kaeru to iimashita',
        meaning: 'Trưởng phòng lúc ra ngoài đã nói là sẽ về trước 4 giờ',
        explanation: [
          '• Chỗ trống (1) dùng 「出かける」(Vる): Lúc chuẩn bị ra ngoài (chưa đi hẳn) mới dặn nên luôn dùng 「Vる + とき」 ➔ 「出かけるとき」.',
          '• Chỗ trống (2) dùng 「帰る」(Vる): Trong lời trích dẫn 「～と言いました」, việc về nhà chưa xảy ra tại thời điểm nói nên dùng thể từ điển 「帰る」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (～とき) & Bài 21 (～と言います)'
      },
      {
        id: 'qn5_b0_23',
        type: 'fill',
        category: 'Trợ từ が với います (居る - Tồn tại)',
        question: '犬（____）います',
        answers: ['が'],
        romajiAnswers: ['ga'],
        fullSentence: '犬がいます',
        romaji: 'Inu ga imasu',
        meaning: 'Có con chó (いる / 居る: có, tồn tại đối với người/động vật)',
        explanation: [
          '• Động từ 「います / 居る」 chỉ sự tồn tại của người hoặc động vật, chủ thể đi với trợ từ 「が」 ➔ 「犬がいます」(có con chó).',
          '• Phân biệt với 「要ります / 要る」(cần thiết).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 10 (N が います)'
      },
      {
        id: 'qn5_b0_24',
        type: 'fill',
        category: 'Trợ từ が với 要ります (要る - Cần)',
        question: 'お金（____）要ります',
        answers: ['が'],
        romajiAnswers: ['ga'],
        fullSentence: 'お金が要ります',
        romaji: 'Okane ga irimasu',
        meaning: 'Cần tiền (いる / 要る: cần, cần thiết)',
        explanation: [
          '• Động từ 「要ります / 要る」 nghĩa là cần, đối tượng cần luôn đi với trợ từ 「が」 ➔ 「お金が要ります」(cần tiền).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 11 (N が 要ります)'
      },
      {
        id: 'qn5_b0_25',
        type: 'fill',
        category: 'Mẫu phỏng đoán ～でしょう (Động từ)',
        question: '（____）でしょう',
        answers: ['行く', 'いく'],
        romajiAnswers: ['iku'],
        fullSentence: '行くでしょう',
        romaji: 'Iku deshou',
        meaning: 'Chắc là sẽ đi / Có lẽ đi',
        explanation: [
          '• Mẫu 「[Thể thông thường] + でしょう」 dùng để phỏng đoán hoặc xác nhận lại thông tin.',
          '• Với động từ 「行きます」 chia về thể ngắn (thể từ điển) ➔ 「行くでしょう」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Mẫu Thể thông thường + でしょう)'
      },
      {
        id: 'qn5_b0_26',
        type: 'fill',
        category: 'Mẫu phỏng đoán ～でしょう (Tính từ い)',
        question: '（____）でしょう',
        answers: ['高い', 'たかい'],
        romajiAnswers: ['takai'],
        fullSentence: '高いでしょう',
        romaji: 'Takai deshou',
        meaning: 'Chắc là đắt / Có lẽ cao',
        explanation: [
          '• Tính từ đuôi い ở thể ngắn giữ nguyên 「い」 đứng trước 「でしょう」 ➔ 「高いでしょう」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Mẫu Aい + でしょう)'
      },
      {
        id: 'qn5_b0_27',
        type: 'fill',
        category: 'Mẫu phỏng đoán ～でしょう (Ngoại lệ Tính từ な)',
        question: '（____）でしょう',
        answers: ['親切', 'しんせつ'],
        romajiAnswers: ['shinsetsu'],
        fullSentence: '親切でしょう',
        romaji: 'Shinsetsu deshou',
        meaning: 'Chắc là thân thiện / tử tế',
        explanation: [
          '• Ngoại lệ quan trọng: Trước 「でしょう」 (có 「で」 ngay sau), tính từ đuôi な KHÔNG thêm 「だ」 mà giữ dạng gốc bỏ 「な」 ➔ 「親切でしょう」(không nói 親切だでしょう).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Ngoại lệ Aな + でしょう)'
      },
      {
        id: 'qn5_b0_28',
        type: 'fill',
        category: 'Mẫu phỏng đoán ～でしょう (Ngoại lệ Danh từ)',
        question: '（____）でしょう',
        answers: ['先生', 'せんせい'],
        romajiAnswers: ['sensei'],
        fullSentence: '先生でしょう',
        romaji: 'Sensei deshou',
        meaning: 'Chắc là giáo viên nhỉ',
        explanation: [
          '• Ngoại lệ quan trọng: Trước 「でしょう」, danh từ KHÔNG có 「だ」 (không dùng だで) ➔ 「先生でしょう」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Ngoại lệ N + でしょう)'
      },
      {
        id: 'qn5_b0_29',
        type: 'fill',
        category: 'Mẫu ～と思います / と言います (Động từ)',
        question: '（____）と思います / と言います',
        answers: ['行く', 'いく'],
        romajiAnswers: ['iku'],
        fullSentence: '行くと思います',
        romaji: 'Iku to omoimasu',
        meaning: 'Tôi nghĩ là sẽ đi / Nói là sẽ đi',
        explanation: [
          '• Trước 「と思います / と言います」 luôn dùng thể thông thường (thể ngắn).',
          '• Động từ 「行きます」 ➔ thể ngắn 「行く」: 「行くと思います / と言います」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Mẫu Vる + と思います / と言います)'
      },
      {
        id: 'qn5_b0_30',
        type: 'fill',
        category: 'Mẫu ～と思います / と言います (Tính từ い)',
        question: '（____）と思います / と言います',
        answers: ['高い', 'たかい'],
        romajiAnswers: ['takai'],
        fullSentence: '高いと思います',
        romaji: 'Takai to omoimasu',
        meaning: 'Tôi nghĩ là đắt / Nói là đắt',
        explanation: [
          '• Tính từ đuôi い ở thể ngắn giữ nguyên 「い」 trước 「と思います / と言います」 ➔ 「高いと思います」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Mẫu Aい + と思います / と言います)'
      },
      {
        id: 'qn5_b0_31',
        type: 'fill',
        category: 'Mẫu ～と思います / と言います (Tính từ な + だ)',
        question: '（____）と思います / と言います',
        answers: ['親切だ', 'しんせつだ'],
        romajiAnswers: ['shinsetsuda', 'shinsetsu da'],
        fullSentence: '親切だと思います',
        romaji: 'Shinsetsu da to omoimasu',
        meaning: 'Tôi nghĩ là thân thiện / Nói là thân thiện',
        explanation: [
          '• Khác với 「でしょう」, trước 「と思います / と言います」 tính từ đuôi な PHẢI dùng thể ngắn có 「だ」: 「Aな(bỏ な) + だ」 ➔ 「親切だと思います」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Mẫu Aな + だ + と思います)'
      },
      {
        id: 'qn5_b0_32',
        type: 'fill',
        category: 'Mẫu ～と思います / と言います (Danh từ + だ)',
        question: '（____）と思います / と言います',
        answers: ['先生だ', 'せんせいだ'],
        romajiAnswers: ['senseida', 'sensei da'],
        fullSentence: '先生だと思います',
        romaji: 'Sensei da to omoimasu',
        meaning: 'Tôi nghĩ là giáo viên / Nói là giáo viên',
        explanation: [
          '• Trước 「と思います / と言います」, danh từ ở thể ngắn PHẢI có 「だ」: 「N + だ」 ➔ 「先生だと思います」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Mẫu N + だ + と思います)'
      },
      {
        id: 'qn5_b0_33',
        type: 'fill',
        category: 'Mẫu Vて あげます (Làm cho ai)',
        question: '母に料理を（____）あげます',
        answers: ['作って', 'つくって'],
        romajiAnswers: ['tsukutte'],
        fullSentence: '母に料理を作ってあげます',
        romaji: 'Haha ni ryouri o tsukutte agemasu',
        meaning: 'Tôi nấu ăn cho mẹ',
        explanation: [
          '• Mẫu 「[Người nhận] に Vて あげます」: Làm hành động V cho người khác.',
          '• 「作ります」 chia thể て ➔ 「作って」: 「母に料理を作ってあげます」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 24 (Mẫu Vて あげます)'
      },
      {
        id: 'qn5_b0_34',
        type: 'fill',
        category: 'Mẫu điều kiện tất yếu Vる と',
        question: '雨が（____）と、…',
        answers: ['降る', 'ふる'],
        romajiAnswers: ['furu'],
        fullSentence: '雨が降ると、道が混みます',
        romaji: 'Ame ga furu to, michi ga komimasu',
        meaning: 'Cứ hễ trời mưa thì...',
        explanation: [
          '• Mẫu 「Vる + と、～」 diễn tả kết quả tất yếu hoặc sự việc tự nhiên xảy ra mỗi khi thực hiện V ➔ 「雨が降ると」(cứ hễ trời mưa thì...).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Mẫu Vる + と)'
      },
      {
        id: 'qn5_b0_35',
        type: 'fill',
        category: 'Mẫu N の あとで (Sau khi...)',
        question: '仕事（____）あとで、…',
        answers: ['の'],
        romajiAnswers: ['no'],
        fullSentence: '仕事のあとで、飲みに行きます',
        romaji: 'Shigoto no ato de, nomi ni ikimasu',
        meaning: 'Sau giờ làm việc thì...',
        explanation: [
          '• 「あとで」(sau khi) là danh từ nên khi đi với danh từ phải nối bằng trợ từ 「の」: 「N + の + あとで」 ➔ 「仕事のあとで」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 / Mở rộng (N の あとで)'
      },
      {
        id: 'qn5_b0_36',
        type: 'fill',
        category: 'Mẫu Vた あとで (Sau khi làm V)',
        question: 'ご飯を（____）あとで、…',
        answers: ['食べた', 'たべた'],
        romajiAnswers: ['tabeta'],
        fullSentence: 'ご飯を食べたあとで、歯を磨きます',
        romaji: 'Gohan o tabeta ato de, ha o migakimasu',
        meaning: 'Sau khi ăn cơm xong thì...',
        explanation: [
          '• Với động từ, mẫu "sau khi làm V" dùng thể た: 「Vた + あとで」 ➔ 「食べたあとで」(sau khi ăn xong).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 / Mở rộng (Vた あとで)'
      },
      {
        id: 'qn5_b0_37',
        type: 'fill',
        category: 'Tính từ い bổ nghĩa động từ (～く + V)',
        question: '（____）起きます',
        answers: ['早く', 'はやく'],
        romajiAnswers: ['hayaku'],
        fullSentence: '早く起きます',
        romaji: 'Hayaku okimasu',
        meaning: 'Dậy sớm (tính từ い bổ nghĩa cho động từ)',
        explanation: [
          '• Để tính từ đuôi い bổ nghĩa cho động từ, ta bỏ 「い」 thêm 「く」 (thành phó từ): 「早い」 ➔ 「早く」 + 「起きます」 = 「早く起きます」(dậy sớm).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 19 (Aい bỏ い + く + V)'
      },
      {
        id: 'qn5_b0_38',
        type: 'fill',
        category: 'Tính từ な bổ nghĩa động từ (～に + V)',
        question: '（____）話します',
        answers: ['静かに', 'しずかに'],
        romajiAnswers: ['shizukani', 'shizuka ni'],
        fullSentence: '静かに話します',
        romaji: 'Shizuka ni hanashimasu',
        meaning: 'Nói chuyện một cách yên tĩnh / nhỏ nhẹ',
        explanation: [
          '• Để tính từ đuôi な bổ nghĩa cho động từ, ta bỏ 「な」 thêm 「に」: 「静か(な)」 ➔ 「静かに」 + 「話します」 = 「静かに話します」(nói khẽ / nói yên tĩnh).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 19 (Aな bỏ な + に + V)'
      },
      {
        id: 'qn5_b0_39',
        type: 'fill',
        category: 'Thời hạn ～までに (Trước / Chậm nhất là)',
        question: '（____）までに、…',
        answers: ['12時', '１２時', 'じゅうにじ'],
        romajiAnswers: ['12ji', 'juuniji'],
        fullSentence: '12時までに、帰ります',
        romaji: 'Juuniji made ni, kaerimasu',
        meaning: 'Trước 12 giờ (hạn chót là 12 giờ)...',
        explanation: [
          '• 「[Thời gian] + までに」 diễn tả thời hạn cuối cùng phải hoàn thành hành động (không cần trợ từ 「の」 trước 「までに」) ➔ 「12時までに」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 17 (Mẫu ～までに)'
      },
      {
        id: 'qn5_b0_40',
        type: 'fill',
        category: 'Thời điểm ～の前に (Trước lúc)',
        question: '（____）前に、…',
        answers: ['12時の', '１２時の', 'じゅうにじの'],
        romajiAnswers: ['12jino', 'juunijino', 'juuniji no'],
        fullSentence: '12時の前に、食事します',
        romaji: 'Juuniji no mae ni, shokuji shimasu',
        meaning: 'Trước 12 giờ thì...',
        explanation: [
          '• 「前に」(まえに) là danh từ nên danh từ chỉ thời gian đứng trước phải nối bằng 「の」: 「12時の前に」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 (Mẫu N の まえに)'
      },
      {
        id: 'qn5_b0_41',
        type: 'fill',
        category: 'Trợ từ に với 連絡します (Công ty)',
        question: '（____）連絡します',
        answers: ['会社に', 'かいしゃに'],
        romajiAnswers: ['kaishani', 'kaisha ni'],
        fullSentence: '会社に連絡します',
        romaji: 'Kaisha ni renraku shimasu',
        meaning: 'Liên lạc với công ty',
        explanation: [
          '• Động từ 「連絡します」(れんらくします — liên lạc) chỉ đối tượng/nơi nhận liên lạc bằng trợ từ 「に」 ➔ 「会社に連絡します」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 / Bài 25 (～に連絡します)'
      },
      {
        id: 'qn5_b0_42',
        type: 'fill',
        category: 'Trợ từ に với 連絡します (Bạn bè)',
        question: '（____）連絡します',
        answers: ['友達に', 'ともだちに'],
        romajiAnswers: ['tomodachini', 'tomodachi ni'],
        fullSentence: '友達に連絡します',
        romaji: 'Tomodachi ni renraku shimasu',
        meaning: 'Liên lạc với bạn bè',
        explanation: [
          '• Tương tự, đối tượng nhận liên lạc là người vẫn dùng trợ từ 「に」 ➔ 「友達に連絡します」(liên lạc với bạn).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 / Bài 25 (～に連絡します)'
      }
    ]
  },
  {
    id: 'bai_1',
    title: 'Bài 1',
    subtitle: 'Trợ từ tổng hợp (20 câu)',
    questions: [
      {
        id: 'qn5_1',
        type: 'fill',
        category: 'Trợ từ の / が & Khả năng',
        question: 'インターネットでホテル（____）予約（____）できます。',
        answers: ['の', 'が'],
        romajiAnswers: ['no', 'ga'],
        fullSentence: 'インターネットでホテルの予約ができます。',
        romaji: 'Intaanetto de hoteru no yoyaku ga dekimasu.',
        meaning: 'Có thể đặt phòng khách sạn qua Internet.',
        explanation: [
          '• Chỗ trống (1) dùng 「の」: Nối hai danh từ để bổ nghĩa cho nhau — 「ホテルの予約」(việc đặt phòng khách sạn).',
          '• Chỗ trống (2) dùng 「が」: Mẫu câu chỉ khả năng với danh từ 「N が できます」(có thể làm N) ➔ 「予約ができます」(có thể đặt phòng).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 (Mẫu N ができます) & Bài 1–2 (Trợ từ の nối danh từ)'
      },
      {
        id: 'qn5_2',
        type: 'fill',
        category: 'Trợ từ の & Mẫu ～まえに',
        question: 'パーティー（____）まえに、掃除したり、料理を作ったりします。',
        answers: ['の'],
        romajiAnswers: ['no'],
        fullSentence: 'パーティーのまえに、掃除したり、料理を作ったりします。',
        romaji: 'Paatii no mae ni, souji shitari, ryouri o tsukuttari shimasu.',
        meaning: 'Trước bữa tiệc, tôi dọn dẹp, nấu ăn, v.v.',
        explanation: [
          '• Dùng trợ từ 「の」: Trước danh từ 「まえに」(trước khi), khi đi với danh từ thì luôn nối bằng 「の」 theo cấu trúc 「N の まえに」 ➔ 「パーティーのまえに」(trước bữa tiệc).',
          '• Lưu ý thêm: Mẫu 「Vたり Vたりします」(làm lúc thì A, lúc thì B như dọn dẹp, nấu ăn...).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 18 (Mẫu N のまえに) & Bài 19 (Mẫu VたりVたりします)'
      },
      {
        id: 'qn5_3',
        type: 'fill',
        category: 'Trợ từ で / が & Khả năng Vること',
        question: 'このカード（____）電車に乗ること（____）できます。',
        answers: ['で', 'が'],
        romajiAnswers: ['de', 'ga'],
        fullSentence: 'このカードで電車に乗ることができます。',
        romaji: 'Kono kaado de densha ni noru koto ga dekimasu.',
        meaning: 'Bạn có thể đi tàu điện bằng chiếc thẻ này.',
        explanation: [
          '• Chỗ trống (1) dùng 「で」: Chỉ phương tiện, công cụ thực hiện hành động ➔ 「このカードで」(bằng chiếc thẻ này).',
          '• Chỗ trống (2) dùng 「が」: Cấu trúc thể khả năng với động từ 「V(thể từ điển) + こと + が + できます」 ➔ 「乗ることができます」(có thể đi/lên tàu).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 7 (Trợ từ で chỉ công cụ) & Bài 18 (Mẫu Vることができます)'
      },
      {
        id: 'qn5_4',
        type: 'fill',
        category: 'Trợ từ が với 要ります',
        question: '図書館で本を借りるとき、カード（____）要ります。',
        answers: ['が'],
        romajiAnswers: ['ga'],
        fullSentence: '図書館で本を借りるとき、カードが要ります。',
        romaji: 'Toshokan de hon o kariru toki, kaado ga irimasu.',
        meaning: 'Khi mượn sách ở thư viện thì cần có thẻ.',
        explanation: [
          '• Dùng trợ từ 「が」: Động từ 「要ります」(いります — cần, cần thiết) là nội động từ, đối tượng cần thiết luôn đi kèm trợ từ 「が」 ➔ 「カードが要ります」(cần thẻ).',
          '• Không dùng 「を」 với 「要ります」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 11 (Động từ 要ります đi với が) & Bài 23 (Mẫu ～とき)'
      },
      {
        id: 'qn5_5',
        type: 'fill',
        category: 'Trợ từ の / に chỉ thời gian',
        question: '来月（____）初め（____）ロンドンへ出張します。',
        answers: ['の', 'に'],
        romajiAnswers: ['no', 'ni'],
        fullSentence: '来月の初めにロンドンへ出張します。',
        romaji: 'Raigetsu no hajime ni Rondon e shucchou shimasu.',
        meaning: 'Đầu tháng sau tôi sẽ đi công tác ở Luân Đôn.',
        explanation: [
          '• Chỗ trống (1) dùng 「の」: Nối hai danh từ chỉ thời gian 「来月の初め」(đầu tháng sau).',
          '• Chỗ trống (2) dùng 「に」: Mốc thời gian cụ thể/xác định (đầu tháng, cuối tuần, giờ giấc...) dùng trợ từ 「に」 ➔ 「来月の初めに」(vào đầu tháng sau).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 4 (Trợ từ に chỉ mốc thời gian) & Bài 1–2 (Trợ từ の)'
      },
      {
        id: 'qn5_6',
        type: 'fill',
        category: 'Trợ từ に / が & Kinh nghiệm Vたこと',
        question: '松本さんのうち（____）泊まったこと（____）あります。',
        answers: [['に', 'で'], 'が'],
        romajiAnswers: [['ni', 'de'], 'ga'],
        fullSentence: '松本さんのうちに泊まったことがあります。',
        romaji: 'Matsumoto-san no uchi ni tomatta koto ga arimasu.',
        meaning: 'Tôi đã từng ngủ lại nhà anh Matsumoto.',
        explanation: [
          '• Chỗ trống (1) dùng 「に」(hoặc 「で」): Động từ 「泊まります」(とまります — ở trọ, ngủ lại) đi với điểm dừng chân bằng trợ từ 「に」 ➔ 「うちに泊まります」(ngủ lại ở nhà).',
          '• Chỗ trống (2) dùng 「が」: Mẫu câu diễn tả kinh nghiệm đã từng làm gì 「Vた + こと + が + あります」 ➔ 「泊まったことがあります」(đã từng ngủ lại).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 19 (Mẫu Vたことがあります & Cụm ～に泊まります)'
      },
      {
        id: 'qn5_7',
        type: 'fill',
        category: 'Trợ từ に & Mẫu ～たいです',
        question: '富士山（____）登りたいです。',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: '富士山に登りたいです。',
        romaji: 'Fujisan ni noboritai desu.',
        meaning: 'Tôi muốn leo núi Phú Sĩ.',
        explanation: [
          '• Trợ từ 「に」: Động từ 「登ります」(のぼります — leo, trèo lên) khi chỉ điểm đến / đối tượng leo lên (núi, cầu thang...) luôn dùng trợ từ 「に」 ➔ 「富士山に登ります」.',
          '• Mẫu 「V(bỏ ます) + たいです」 diễn tả mong muốn của bản thân ➔ 「登りたいです」(muốn leo).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 13 (Mẫu Vたいです) & Bài 19 (Cụm 富士山に登ります)'
      },
      {
        id: 'qn5_8',
        type: 'fill',
        category: 'Trợ từ は / に & ～と思います',
        question: 'スポーツ（____）体（____）いいと思います。',
        answers: ['は', 'に'],
        romajiAnswers: [['wa', 'ha'], 'ni'],
        fullSentence: 'スポーツは体にいいと思います。',
        romaji: 'Supootsu wa karada ni ii to omoimasu.',
        meaning: 'Tôi nghĩ thể thao tốt cho cơ thể.',
        explanation: [
          '• Chỗ trống (1) dùng 「は」: Đưa 「スポーツ」(thể thao) lên làm chủ đề của câu nhận xét ➔ 「スポーツは...」.',
          '• Chỗ trống (2) dùng 「に」: Cụm cố định 「体にいい」(tốt cho cơ thể / sức khỏe) dùng trợ từ 「に」 chỉ đối tượng tiếp nhận tác động tốt/xấu.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Mẫu ～と思います & Cụm 体にいい)'
      },
      {
        id: 'qn5_9',
        type: 'fill',
        category: 'Trợ từ で chỉ nơi diễn ra sự kiện',
        question: '来月甲子園（____）高校野球の試合があります。',
        answers: ['で'],
        romajiAnswers: ['de'],
        fullSentence: '来月甲子園で高校野球の試合があります。',
        romaji: 'Raigetsu Koushien de koukou yakyuu no shiai ga arimasu.',
        meaning: 'Tháng sau có trận đấu bóng chày trung học ở sân Koshien.',
        explanation: [
          '• Dùng trợ từ 「で」: Khi nói một sự kiện, lễ hội, trận đấu, cuộc họp... được tổ chức / diễn ra ở đâu đó thì dùng cấu trúc 「[Địa điểm] で [Sự kiện] が あります」.',
          '• Phân biệt: Nếu chỉ đồ vật/người tồn tại tĩnh tại chỗ nào mới dùng 「に」, còn sự kiện diễn ra dùng 「で」 ➔ 「甲子園で試合があります」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 10 (Mẫu [Nơi] で [Sự kiện] があります)'
      },
      {
        id: 'qn5_10',
        type: 'fill',
        category: 'Trợ từ が trong định ngữ & Chủ đề は',
        question: 'カリナさん（____）くれたケーキ（____）どこですか。',
        answers: ['が', 'は'],
        romajiAnswers: ['ga', ['wa', 'ha']],
        fullSentence: 'カリナさんがくれたケーキはどこですか。',
        romaji: 'Karina-san ga kureta keeki wa doko desu ka.',
        meaning: 'Cái bánh mà chị Karina đã tặng ở đâu vậy?',
        explanation: [
          '• Chỗ trống (1) dùng 「が」: Trong mệnh đề định ngữ bổ nghĩa cho danh từ 「ケーキ」, chủ ngữ thực hiện hành động (「カリナさん」) phải dùng trợ từ 「が」 (thay cho 「は」) ➔ 「カリナさんがくれたケーキ」(cái bánh mà chị Karina đã cho/tặng).',
          '• Chỗ trống (2) dùng 「は」: Đưa cả cụm danh từ 「カリナさんがくれたケーキ」 lên làm chủ đề câu hỏi vị trí 「〜はどこですか」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 22 (Mệnh đề định ngữ bổ nghĩa danh từ) & Bài 24 (Động từ くれます)'
      },
      {
        id: 'qn5_11',
        type: 'fill',
        category: 'Trợ từ に với ～てもらいます',
        question: 'わたしは友達（____）引っ越しを手伝ってもらいました。',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: 'わたしは友達に引っ越しを手伝ってもらいました。',
        romaji: 'Watashi wa tomodachi ni hikkoshi o tetsudatte moraimashita.',
        meaning: 'Tôi đã được bạn giúp chuyển nhà.',
        explanation: [
          '• Dùng trợ từ 「に」: Cấu trúc nhận ơn / được ai đó làm gì cho mình: 「[Người nhận] は [Người làm] に Vて もらいます」.',
          '• Vì vậy trước 「手伝ってもらいました」(được giúp đỡ) dùng trợ từ 「に」 sau 「友達」(bạn bè) ➔ 「友達に手伝ってもらいました」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 24 (Mẫu [Người] に Vて もらいます)'
      },
      {
        id: 'qn5_12',
        type: 'fill',
        category: 'Trợ từ に / から với 聞きます',
        question: '山田さん（____）この問題について意見を聞きたいです。',
        answers: ['に', 'から'],
        romajiAnswers: ['ni', 'kara'],
        fullSentence: '山田さんにこの問題について意見を聞きたいです。',
        romaji: 'Yamada-san ni kono mondai ni tsuite iken o kikitai desu.',
        meaning: 'Tôi muốn hỏi ý kiến anh Yamada về vấn đề này.',
        explanation: [
          '• Dùng trợ từ 「に」 (hoặc 「から」): Động từ 「聞きます」(ききます — hỏi / nghe từ ai) đi với đối tượng người mà ta hỏi hoặc nghe thông tin bằng 「[Người] に / から 聞きます」.',
          '• Cả 「山田さんに聞きたいです」 và 「山田さんから聞きたいです」 đều đúng ngữ pháp.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 7 / Bài 13 (～に/から聞きます & Vたいです)'
      },
      {
        id: 'qn5_13',
        type: 'fill',
        category: 'Trợ từ へ / に & Mẫu ～と～なります',
        question: 'これを右（____）回すと、音（____）大きくなります。',
        answers: [['へ', 'に'], 'が'],
        romajiAnswers: [['he', 'e', 'ni'], 'ga'],
        fullSentence: 'これを右へ回すと、音が大きくなります。',
        romaji: 'Kore o migi e mawasu to, oto ga ookiku narimasu.',
        meaning: 'Khi vặn cái này sang phải thì âm thanh sẽ lớn lên.',
        explanation: [
          '• Chỗ trống (1) dùng 「へ」 (hoặc 「に」): Chỉ phương hướng xoay/vặn sang bên phải ➔ 「右へ (hoặc 右に) 回す」.',
          '• Chỗ trống (2) dùng 「が」: Chủ thể của sự biến đổi trạng thái tự nhiên đi với 「〜が + [Tính từ] + なります」 ➔ 「音が大きくなります」(âm thanh trở nên to hơn).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Mẫu Vる と、～) & Bài 19 (～く なります)'
      },
      {
        id: 'qn5_14',
        type: 'fill',
        category: 'Trợ từ を (đi qua) & に (tồn tại)',
        question: 'アップル銀行はあの橋（____）渡ると、左（____）あります。',
        answers: ['を', 'に'],
        romajiAnswers: [['o', 'wo'], 'ni'],
        fullSentence: 'アップル銀行はあの橋を渡ると、左にあります。',
        romaji: 'Appuru Ginkou wa ano hashi o wataru to, hidari ni arimasu.',
        meaning: 'Ngân hàng Apple nếu đi qua cây cầu kia thì nằm ở bên trái.',
        explanation: [
          '• Chỗ trống (1) dùng 「を」: Các động từ di chuyển xuyên qua, đi ngang qua không gian như 「渡ります」(băng qua), 「歩きます」(đi bộ trên), 「曲がります」(rẽ ở)... đi với trợ từ 「を」 ➔ 「橋を渡る」(đi qua cầu).',
          '• Chỗ trống (2) dùng 「に」: Chỉ vị trí tồn tại của vật/tòa nhà với 「あります」 ➔ 「左にあります」(ở bên trái).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 23 (Chỉ đường: ～を渡ると) & Bài 10 (～にあります)'
      },
      {
        id: 'qn5_15',
        type: 'fill',
        category: 'Liên từ から & Trợ từ に (chạm vào)',
        question: '危ないです（____）、これ（____）触らないでください。',
        answers: ['から', 'に'],
        romajiAnswers: ['kara', 'ni'],
        fullSentence: '危ないですから、これに触らないでください。',
        romaji: 'Abunai desu kara, kore ni sawaranaide kudasai.',
        meaning: 'Vì nguy hiểm nên xin đừng chạm vào cái này.',
        explanation: [
          '• Chỗ trống (1) dùng 「から」: Nối mệnh đề chỉ nguyên nhân – lý do 「危ないですから」(vì nguy hiểm nên...).',
          '• Chỗ trống (2) dùng 「に」: Động từ 「触ります」(さわります — sờ, chạm vào) đi với điểm tiếp xúc dùng trợ từ 「に」 ➔ 「これに触らないでください」(xin đừng chạm vào cái này).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 9 (Liên từ ～から) & Bài 17 (Mẫu Vないでください & ～に触ります)'
      },
      {
        id: 'qn5_16',
        type: 'fill',
        category: 'Trợ từ に với điểm đỗ/dừng cố định',
        question: 'あの駐車場（____）車を止めてください。',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: 'あの駐車場に車を止めてください。',
        romaji: 'Ano chuushajou ni kuruma o tomete kudasai.',
        meaning: 'Xin hãy đỗ xe ở bãi đỗ xe kia.',
        explanation: [
          '• Dùng trợ từ 「に」: Các động từ đặt, để, đỗ tại một vị trí cố định như 「止めます」(đỗ/dừng xe), 「置きます」(đặt/để), 「入れます」(cho vào)... dùng trợ từ 「に」 để chỉ điểm tồn tại sau hành động.',
          '• ➔ 「駐車場に車を止めてください」(Hãy đỗ xe vào bãi đỗ xe kia).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 14 (Mẫu Vてください) & Bài 15/16 (Trợ từ に chỉ điểm dừng cố định)'
      },
      {
        id: 'qn5_17',
        type: 'fill',
        category: 'Trợ từ に (giờ giấc & điểm đến)',
        question: 'この新幹線は4時25分（____）京都（____）着きます。',
        answers: ['に', ['に', 'へ']],
        romajiAnswers: ['ni', ['ni', 'he', 'e']],
        fullSentence: 'この新幹線は4時25分に京都に着きます。',
        romaji: 'Kono shinkansen wa yoji nijuugofun ni Kyouto ni tsukimasu.',
        meaning: 'Chuyến tàu Shinkansen này sẽ đến Kyoto lúc 4 giờ 25 phút.',
        explanation: [
          '• Chỗ trống (1) dùng 「に」: Thời gian có con số cụ thể (giờ, phút, ngày...) luôn đi với trợ từ 「に」 ➔ 「4時25分に」.',
          '• Chỗ trống (2) dùng 「に」 (hoặc 「へ」): Động từ 「着きます」(つきます — đến nơi) chỉ điểm đến thường dùng trợ từ 「に」 ➔ 「京都に着きます」(đến Kyoto).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 4 (Trợ từ に chỉ giờ) & Bài 5 / Bài 16 (Điểm đến ～に着きます)'
      },
      {
        id: 'qn5_18',
        type: 'fill',
        category: 'Cụm cố định ～に気をつけます',
        question: '寒いですから、かぜ（____）気をつけてください。',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: '寒いですから、かぜに気をつけてください。',
        romaji: 'Samui desu kara, kaze ni ki o tsukete kudasai.',
        meaning: 'Vì trời lạnh nên xin hãy cẩn thận kẻo bị cảm.',
        explanation: [
          '• Dùng trợ từ 「に」: Cụm động từ cố định 「～に 気をつけます」(chú ý, cẩn thận với điều gì đó như xe cộ, bệnh cảm, sức khỏe...).',
          '• ➔ 「かぜに気をつけてください」(Hãy cẩn thận kẻo bị cảm nhé).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 17 / Bài 25 (Cụm ～に気をつけます)'
      },
      {
        id: 'qn5_19',
        type: 'fill',
        category: 'Trợ từ に với ～てあげます',
        question: '先週買ったカメラをタワポンさん（____）貸してあげました。',
        answers: ['に'],
        romajiAnswers: ['ni'],
        fullSentence: '先週買ったカメラをタワポンさんに貸してあげました。',
        romaji: 'Senshuu katta kamera o Tawapon-san ni kashite agemashita.',
        meaning: 'Tôi đã cho anh Thawaphon mượn chiếc máy ảnh tôi mua tuần trước.',
        explanation: [
          '• Dùng trợ từ 「に」: Đối tượng tiếp nhận hành động cho/mượn/tặng trong mẫu 「[Người nhận] に Vて あげます」(làm gì đó cho ai) luôn đi với trợ từ 「に」.',
          '• ➔ 「タワポンさんに貸してあげました」(đã cho anh Thawaphon mượn).'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 24 (Mẫu [Người] に Vてあげます) & Bài 22 (Định ngữ 先週買ったカメラ)'
      },
      {
        id: 'qn5_20',
        type: 'fill',
        category: 'Mẫu ～と思います',
        question: 'イーさんはとても頭がいい（____）思います。',
        answers: ['と'],
        romajiAnswers: ['to'],
        fullSentence: 'イーさんはとても頭がいいと思います。',
        romaji: 'Ii-san wa totemo atama ga ii to omoimasu.',
        meaning: 'Tôi nghĩ chị Lee rất thông minh.',
        explanation: [
          '• Dùng trợ từ 「と」: Mẫu câu nêu suy nghĩ, ý kiến, phán đoán của bản thân: 「[Thể thông thường] + と + 思います」(tôi nghĩ rằng...).',
          '• Tính từ đuôi い 「頭がいい」(thông minh) ở thể thông thường giữ nguyên trước 「と」 ➔ 「頭がいいと思います」.'
        ].join('\n'),
        source: 'Minna no Nihongo N5 — Bài 21 (Mẫu Thể thông thường + と思います)'
      }
    ]
  }
];

const JA_QUIZ_N5_DATA = JA_QUIZ_N5_LESSONS.flatMap(l => l.questions);

window.JA_QUIZ_N5_LESSONS = JA_QUIZ_N5_LESSONS;
window.JA_QUIZ_N5_DATA = JA_QUIZ_N5_DATA;
