// ========================================================
// JAPANESE_DATA / VISUAL_VOCAB_DATA.JS
// Dữ liệu Từ Vựng Tiếng Nhật bằng Hình Ảnh
// Mỗi bộ (deck) có thể chứa nhiều từ kèm hình minh họa & ví dụ
// ========================================================

const JA_VISUAL_VOCAB_DATA = {
  demo_1: {
    title: "Bộ 1: Đời sống hằng ngày",
    description: "Học từ vựng trực quan qua hình ảnh — 9 từ",
    words: [
      {
        id: "gomi_wo_hiroimasu",
        word: "ごみを拾います",
        hiragana: "ごみをひろいます",
        romaji: "gomi wo hiroimasu",
        vi: "Nhặt rác",
        category: "Động từ",
        image: "images/vocab/gomi_wo_hiroimasu.svg",
        tip: "ごみ (gomi): rác • 拾います (ひろいます / hiroimasu): nhặt lên.",
        example: {
          ja: "公園でごみを拾います。",
          hiragana: "こうえん で ごみを ひろいます。",
          romaji: "Kouen de gomi wo hiroimasu.",
          vi: "Tôi nhặt rác ở công viên."
        }
      },
      {
        id: "sagashimasu",
        word: "探します",
        hiragana: "さがします",
        romaji: "sagashimasu",
        vi: "Tìm kiếm",
        category: "Động từ",
        image: "images/vocab/sagashimasu.svg",
        tip: "Dùng với trợ từ を: [đồ vật/người] を 探します.",
        example: {
          ja: "かぎを探しています。",
          hiragana: "かぎを さがして います。",
          romaji: "Kagi wo sagashite imasu.",
          vi: "Tôi đang tìm chìa khóa."
        }
      },
      {
        id: "saifu",
        word: "財布",
        hiragana: "さいふ",
        romaji: "saifu",
        vi: "Ví tiền",
        category: "Danh từ",
        image: "images/vocab/saifu.svg",
        tip: "Kanji: 財 (tài sản) + 布 (vải) → túi vải đựng tiền (ví).",
        example: {
          ja: "財布を落としました。",
          hiragana: "さいふを おとしました。",
          romaji: "Saifu wo otoshimashita.",
          vi: "Tôi đã làm rơi ví tiền."
        }
      },
      {
        id: "kangaemasu",
        word: "考えます",
        hiragana: "かんがえます",
        romaji: "kangaemasu",
        vi: "Suy nghĩ, cân nhắc",
        category: "Động từ",
        image: "images/vocab/kangaemasu.svg",
        tip: "Kanji: 考 (khảo - suy nghĩ). Ví dụ: ちょっと考えます (Tôi suy nghĩ một chút).",
        example: {
          ja: "週末の予定を考えます。",
          hiragana: "しゅうまつの よていを かんがえます。",
          romaji: "Shuumatsu no yotei wo kangaemasu.",
          vi: "Tôi suy nghĩ về kế hoạch cuối tuần."
        }
      },
      {
        id: "kuwashii",
        word: "詳しい",
        hiragana: "くわしい",
        romaji: "kuwashii",
        vi: "Chi tiết, rành, am hiểu rõ",
        category: "Tính từ -i",
        image: "images/vocab/kuwashii.svg",
        tip: "Dùng khi nói am hiểu về lĩnh vực gì (~に詳しい) hoặc giải thích chi tiết (詳しく説明する).",
        example: {
          ja: "田中さんは日本の歴史に詳しいです。",
          hiragana: "たなかさんは にほんの れきしに くわしいです。",
          romaji: "Tanaka-san wa Nihon no rekishi ni kuwashii desu.",
          vi: "Anh Tanaka rất am hiểu lịch sử Nhật Bản."
        }
      },
      {
        id: "shukudai_wo_yarimasu",
        word: "宿題をやります",
        hiragana: "しゅくだいをやります",
        romaji: "shukudai wo yarimasu",
        vi: "Làm bài tập về nhà",
        category: "Cụm động từ",
        image: "images/vocab/shukudai_wo_yarimasu.svg",
        tip: "宿題 (しゅくだい): bài tập về nhà • やります: làm (thân mật hơn します).",
        example: {
          ja: "毎日、晩ごはんのあとで宿題をやります。",
          hiragana: "まいにち、ばんごはんの あとで しゅくだいを やります。",
          romaji: "Mainichi, bangohan no ato de shukudai wo yarimasu.",
          vi: "Mỗi ngày sau bữa tối tôi đều làm bài tập về nhà."
        }
      },
      {
        id: "chokusetsu",
        word: "直接",
        hiragana: "ちょくせつ",
        romaji: "chokusetsu",
        vi: "Trực tiếp",
        category: "Phó từ / Danh từ",
        image: "images/vocab/chokusetsu.svg",
        tip: "Kanji: 直 (trực - thẳng) + 接 (tiếp - tiếp xúc) → gặp/nói thẳng không qua trung gian.",
        example: {
          ja: "メールではなく、直接話しましょう。",
          hiragana: "メールではなく、ちょくせつ はなしましょう。",
          romaji: "Meeru de wa naku, chokusetsu hanashimashou.",
          vi: "Đừng nhắn email, hãy nói chuyện trực tiếp nhé."
        }
      },
      {
        id: "chigaimasu",
        word: "違います",
        hiragana: "ちがいます",
        romaji: "chigaimasu",
        vi: "Khác nhau / Sai rồi, không phải",
        category: "Động từ",
        image: "images/vocab/chigaimasu.svg",
        tip: "Thể từ điển: 違う (ちがう). Dùng rất nhiều khi muốn nói \"Không phải đâu\" hoặc \"Khác nhau\".",
        example: {
          ja: "この答えは違います。",
          hiragana: "この こたえは ちがいます。",
          romaji: "Kono kotae wa chigaimasu.",
          vi: "Đáp án này sai rồi."
        }
      },
      {
        id: "mousugu",
        word: "もうすぐ",
        hiragana: "もうすぐ",
        romaji: "mousugu",
        vi: "Sắp sửa, chẳng bao lâu nữa",
        category: "Phó từ",
        image: "images/vocab/mousugu.svg",
        tip: "Thường đi với thời gian hoặc sự việc sắp xảy ra ngay trước mắt (ví dụ: もうすぐ3時です).",
        example: {
          ja: "もうすぐ夏休みですね。",
          hiragana: "もうすぐ なつやすみですね。",
          romaji: "Mousugu natsuyasumi desu ne.",
          vi: "Sắp đến kỳ nghỉ hè rồi nhỉ."
        }
      }
    ]
  }
};
