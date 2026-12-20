// ========================================================
// JAPANESE_DATA / VISUAL_VOCAB_DATA.JS
// Dữ liệu Từ Vựng Tiếng Nhật bằng Hình Ảnh
// Mỗi bộ (deck) có thể chứa nhiều từ kèm hình minh họa & ví dụ
// ========================================================

const JA_VISUAL_VOCAB_DATA = {
  demo_1: {
    title: "Bộ 1: Đời sống hằng ngày",
    description: "Học từ vựng trực quan qua hình ảnh — 3 từ mẫu",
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
      }
    ]
  }
};
