// ========================================================
// JAPANESE_DATA/GRAMMAR_N4_DATA.JS - Dữ liệu câu hỏi ngữ pháp Tiếng Nhật N4
// Dùng cho Tab "Luyện tập N4" (Trắc nghiệm & Điền từ)
// Nguồn gốc: datasss/jp/ngu_phap_n4/
// ========================================================

const JA_GRAMMAR_N4_DATA = {
  "bai_26": {
    "title": "Bài 26",
    "completed": false,
    "questions": [
      {
        "id": "b26_q1",
        "type": "fill",
        "tag": "Điền trợ từ thích hợp",
        "question": "1. 例：シャワー（ の ）お湯（ が ）出ません。\n\n1) 9時半（____）新幹線（____）間に合いませんでした。\n\n2) 学校（____）遅れたことがありますか。\n\n3) 気分（____）悪いんですが、帰ってもいいですか。\n\n4) エアコンの調子が悪いんですが、どこ（____）連絡したらいいですか。\n\n5) ごみは駐車場（____）横（____）ごみ置き場（____）出してください。",
        "answers": [
          "の / no",
          "に / ni",
          "に / ni",
          "が / ga",
          "に / ni",
          "の / no",
          "の / no",
          "に / へ / ni / he / e"
        ],
        "explanation": "• 例 (Ví dụ):「シャワーのお湯」nối 2 danh từ (nước nóng của vòi sen) dùng「の」; chủ ngữ của tự động từ「出ません」(không chảy ra) dùng「が」.\n• 1):「9時半の新幹線」(chuyến Shinkansen lúc 9 giờ rưỡi) dùng「の」nối danh từ thời gian với phương tiện. Cụm cố định「[Mốc giờ / phương tiện] に 間に合います」(kịp giờ ...) dùng trợ từ「に」.\n• 2): Cụm cố định「[Địa điểm / giờ] に 遅れます」(trễ giờ / muộn học) dùng trợ từ「に」➔「学校に遅れたことがありますか」(Bạn đã bao giờ đi học muộn chưa?).\n• 3): Cụm cố định「気分が悪い」(cảm thấy trong người khó chịu / không khỏe) dùng trợ từ「が」đánh dấu chủ thể của tính từ cảm giác.\n• 4): Động từ「連絡します」(liên lạc) đi với nơi tiếp nhận liên lạc bằng trợ từ「に」➔「どこに連絡したらいいですか」(Tôi nên liên lạc tới đâu thì được ạ?).\n• 5): Nối chuỗi danh từ sở hữu/vị trí「駐車場の横のごみ置き場」(nơi tập kết rác ở bên cạnh bãi đỗ xe) dùng「の」và「の」. Điểm đích mang rác ra bỏ「[Địa điểm] に 出します」dùng trợ từ「に」(hoặc「へ」)."
      },
      {
        "id": "b26_q2",
        "type": "fill",
        "tag": "Chọn từ và chia thể 〜んです",
        "question": "2.\n<div style=\"background: rgba(15, 23, 42, 0.45); border: 1.5px solid rgba(148, 163, 184, 0.25); border-radius: 10px; padding: 12px 16px; margin-bottom: 16px;\">\n  <div style=\"font-weight: 700; color: #38bdf8; margin-bottom: 8px;\">📋 Từ gợi ý trong khung (chọn từ và chia thể thông thường trước 〜んです):</div>\n  <div style=\"display: flex; flex-wrap: wrap; gap: 8px; font-size: 0.95rem;\">\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">いいです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">悪かったです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">下手です</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">病気です</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">遅れました</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">故障しました</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">書きます</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">来ませんでした</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">休みじゃありません</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">食べません</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2); text-decoration: line-through; opacity: 0.6;\">捜しています (例)</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2); text-decoration: line-through; opacity: 0.6;\">ありません (例)</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">しています</span>\n  </div>\n</div>\n例：何を <u>捜している</u> んですか。…ここに置いた手帳が <u>ない</u> んです。\n\n1) どうしてケーキを＿＿＿＿＿んですか。…今ダイエットを＿＿＿＿＿んです。\n\n2) どうして会議の時間に＿＿＿＿＿んですか。…車が＿＿＿＿＿んです。\n\n3) 先週のお花見、どうして＿＿＿＿＿んですか。\n…ちょっと都合が＿＿＿＿＿んです。\n\n4) 土曜日遊びに来ませんか。…すみません。今度の土曜日は＿＿＿＿＿んです。\n\n5) 今晩飲みに行きませんか。…すみません。妻が＿＿＿＿＿んです。\n\n6) いつもパソコンで手紙を＿＿＿＿＿んですか。\n…ええ、わたしは字が＿＿＿＿＿んです。",
        "answers": [
          "食べない / たべない / tabenai",
          "している / shiteiru",
          "遅れた / おくれた / okureta",
          "故障した / こしょうした / koshoushita",
          "来なかった / こなかった / konakatta",
          "悪かった / わるかった / warukatta",
          "休みじゃない / やすみじゃない / 休みではない / やすみではない / yasumijanai / yasumidehanai",
          "病気な / びょうきな / byoukina",
          "書く / かく / kaku",
          "下手な / へたな / hetana"
        ],
        "explanation": "• Ngữ pháp trọng tâm Bài 26: Mẫu「Thể thông thường + んです」(Danh từ và Tính từ đuôi -na ở hiện tại khẳng định phải thêm「な」trước「んです」) dùng để hỏi nguyên nhân/xác nhận tình huống hoặc giải thích lý do:\n• 例 (Ví dụ):「捜しています」➔「捜しているんですか」(Bạn đang tìm gì thế?);「ありません」➔「ないんです」(Vì không có cuốn sổ tay đã để ở đây).\n• 1):\n  - Chọn「食べません」➔ thể ngắn phủ định「食べない」➔「どうしてケーキを食べないんですか」(Tại sao bạn không ăn bánh ngọt vậy?).\n  - Chọn「しています」➔ thể ngắn「している」➔「今ダイエットをしているんです」(Vì bây giờ tôi đang ăn kiêng).\n• 2):\n  - Chọn「遅れました」➔ thể ngắn quá khứ「遅れた」➔「どうして会議の時間に遅れたんですか」(Tại sao bạn lại đến trễ giờ họp thế?).\n  - Chọn「故障しました」➔ thể ngắn quá khứ「故障した」➔「車が故障したんです」(Vì xe ô tô bị hỏng ạ).\n• 3):\n  - Chọn「来ませんでした」➔ thể ngắn quá khứ phủ định「来なかった」➔「どうして来なかったんですか」(Tại sao bạn đã không đến?).\n  - Chọn「悪かったです」➔ tính từ -い quá khứ bỏ です giữ「悪かった」➔「ちょっと都合が悪かったんです」(Vì hôm đó hoàn cảnh của tôi hơi bất tiện / bận việc chút).\n• 4): Chọn「休みじゃありません」➔ thể ngắn phủ định「休みじゃない」(hoặc「休みではない」) ➔「今度の土曜日は休みじゃないんです」(Thứ Bảy tới tôi không được nghỉ).\n• 5): Chọn「病気です」➔ Danh từ ở hiện tại khẳng định PHẢI thêm「な」trước「んです」➔「妻が病気なんです」(Vợ tôi đang bị ốm ạ).\n• 6):\n  - Chọn「書きます」➔ thể từ điển「書く」➔「いつもパソコンで手紙を書くんですか」(Lúc nào bạn cũng viết thư bằng máy tính à?).\n  - Chọn「下手です」➔ Tính từ đuôi -な ở hiện tại khẳng định GIỮ「な」trước「んです」➔「わたしは字が下手なんです」(Vâng, tại chữ viết tay của tôi xấu lắm).\n(Lưu ý: Từ「いいです」trong khung là phương án dư)."
      },
      {
        "id": "b26_q3",
        "type": "binary_choice",
        "tag": "Chọn 1 trong 3 từ thích hợp",
        "question": "3. 例：けさは〔何か／<u>何も</u>／何でも〕食べませんでした。\n\n1) 朝はいつも5時ごろ起きます。\n…〔特に／ずいぶん／たくさん〕早いんですね。\n\n2) 〔今度／最近／もうすぐ〕の日曜日に〔どこでも／どこか／どこへ〕遊びに行きませんか。\n…ええ、いいですね。\n\n3) 高橋さん、その手帳、いいですね。わたしも〔こんな／そんな／あんな〕手帳が欲しいんですが、どこで買ったんですか。\n…エドヤストアです。手帳の〔乗り場／置き場／売り場〕は1階の奥にあります。",
        "answers": [
          "ずいぶん / zuibun",
          "今度 / こんど / kondo",
          "どこか / dokoka",
          "そんな / sonna",
          "売り場 / うりば / uriba"
        ],
        "explanation": "• 例 (Ví dụ): Câu phủ định hoàn toàn「食べませんでした」➔ Dùng「何も」([Nghi vấn từ] + も + [Phủ định] = không ăn bất cứ thứ gì).\n• 1): Khi nghe đối phương nói sáng nào cũng dậy lúc 5 giờ, người nói ngạc nhiên nhận xét mức độ vượt ngoài thông thường ➔ Dùng phó từ Bài 26「ずいぶん」(khá là / thật là...):「ずいぶん早いんですね」(Sớm thế nhỉ / Khá là sớm đấy nhỉ!).「特に」là đặc biệt là;「たくさん」chỉ số lượng nhiều.\n• 2):\n  - Vị trí 1: Nói về ngày Chủ nhật sắp tới gần ➔ Dùng「今度の日曜日」(Chủ nhật tới này).「最近」(gần đây) dùng cho quá khứ/hiện tại;「もうすぐ」(sắp sửa) không nối danh từ với「の」.\n  - Vị trí 2: Rủ ai đi đâu đó chơi (địa điểm chưa xác định cụ thể) ➔ Dùng「どこか」(ở đâu đó) ➔「どこか遊びに行きませんか」(Đi đâu đó chơi không?).\n• 3):\n  - Vị trí 1: Cuốn sổ tay đang thuộc về người nghe Takahashi (câu trước vừa gọi là「その手帳」) ➔ Chỉ thị từ tương ứng nhóm「そ」là「そんな」(như thế đó) ➔「わたしもそんな手帳が欲しいんですが」(Tôi cũng muốn một cuốn sổ tay như thế...).\n  - Vị trí 2: Hỏi mua đồ ở cửa hàng「エドヤストア」, chỉ quầy/khu bày bán sổ tay ➔ Dùng「売り場」(quầy bán hàng).「乗り場」là bến đón xe;「置き場」là nơi để/vứt đồ."
      },
      {
        "id": "b26_q4",
        "type": "fill",
        "tag": "Hoàn thành câu dựa vào câu có sẵn",
        "question": "4. 例：たばこを吸ってもいいですか。\n…すみません。ここは<u>禁煙なんです。</u>\n\n1) 食事に行きませんか。\n…すみません。今ちょっとおなかが＿＿＿＿＿＿＿＿＿＿\n\n2) よくテレビを見ますか。\n…いいえ、あまり見ません。時間が＿＿＿＿＿＿＿＿＿＿\n\n3) きれいな桜の写真ですね。\n…ええ。奈良のお寺で＿＿＿＿＿＿＿＿＿＿\n\n4) ずいぶんにぎやかですね。\n…ええ。隣の部屋でパーティーを＿＿＿＿＿＿＿＿＿＿\n\n5) 自分で食事を作りますか。\n…いいえ。料理があまり＿＿＿＿＿＿＿＿＿＿",
        "answers": [
          "痛いんです。 / いたいんです。 / いっぱいなんです。 / 調子が悪いんです。 / ちょうしがわるいんです。 / itaindesu / ippaindesu",
          "ないんです。 / naindesu",
          "撮ったんです。 / とったんです。 / tottandesu",
          "しているんです。 / やっているんです。 / shiteirundesu",
          "上手じゃないんです。 / じょうずじゃないんです。 / 上手ではないんです。 / じょうずではないんです。 / できないんです。 / 好きじゃないんです。 / すきじゃないんです。 / jouzujanaindesu / dekinaindesu"
        ],
        "explanation": "• Luyện tập đặt câu giải thích lý do, hoàn cảnh tự nhiên bằng mẫu「Thể thông thường + んです」:\n• 例 (Ví dụ): Từ chối lịch sự khi có người xin phép hút thuốc ➔「ここは禁煙なんです」(Vì ở đây là khu vực cấm hút thuốc).\n• 1): Từ chối lời rủ đi ăn cơm「食事に行きませんか」với lý do liên quan đến bụng「今ちょっとおなかが...」➔「痛いんです。」(Vì hiện giờ tôi hơi bị đau bụng) hoặc「いっぱいなんです。」(Vì hiện giờ tôi hơi no rồi).\n• 2): Giải thích lý do không hay xem tivi「あまり見ません」➔「時間がないんです。」(Vì tôi không có thời gian). Chú ý: Phủ định của「あります」chia về thể ngắn「ない」+「んです」.\n• 3): Khi được khen bức ảnh hoa anh đào đẹp「きれいな桜の写真ですね」, giải thích thêm bối cảnh đã chụp bức ảnh đó ở chùa tại Nara ➔「奈良のお寺で撮ったんです。」(Tôi đã chụp ở một ngôi chùa tại Nara đấy).\n• 4): Khi được nhận xét「ずいぶんにぎやかですね」(Náo nhiệt / ồn ào ghê nhỉ), giải thích tình huống đang diễn ra ở phòng bên cạnh ➔「隣の部屋でパーティーをしているんです。」(Vì ở phòng bên cạnh đang tổ chức tiệc đấy).\n• 5): Giải thích lý do không tự nấu ăn「あまり...」➔「上手じゃないんです。」(Vì tôi nấu ăn không giỏi lắm) — cũng có thể dùng「できないんです。」(không biết nấu lắm) hoặc「好きじゃないんです。」(không thích lắm). Chú ý: Tính từ đuôi -な phủ định chia thành「～じゃないんです」."
      },
      {
        "id": "b26_q5",
        "type": "fill",
        "tag": "Đặt câu hoàn chỉnh với 〜んですが、〜たらいいですか / 〜ていただけませんか",
        "question": "5.\n<div style=\"background: rgba(15, 23, 42, 0.45); border: 1.5px solid rgba(148, 163, 184, 0.25); border-radius: 10px; padding: 12px 16px; margin-bottom: 16px;\">\n  <div style=\"font-weight: 700; color: #38bdf8; margin-bottom: 8px;\">📋 Từ gợi ý trong khung (chọn từ chia sang 〜んです và chia động từ sang 〜たらいいですか / 〜ていただけませんか):</div>\n  <div style=\"display: flex; flex-wrap: wrap; gap: 8px; font-size: 0.95rem;\">\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">行きます / 行きたいです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2); text-decoration: line-through; opacity: 0.6;\">見たいです (例1)</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2); text-decoration: line-through; opacity: 0.6;\">ありません (例2)</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">遅れました</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">できません</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">故障です</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">痛いです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">しなければなりません</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">書きました</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">習いたいです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">結婚します</span>\n  </div>\n</div>\n例1：相撲を <u>見たいんです</u> が、どこでチケットを（買います…買っ<u>たらいいですか</u>）。\n例2：細かいお金が <u>ないんです</u> が、200円（貸します…貸し<u>ていただけませんか</u>）。\n\n1) 日本人の友達が＿＿＿＿＿＿＿＿＿＿が、どんなプレゼントを（あげます…____）。\n\n2) 頭が＿＿＿＿＿＿＿＿＿＿が、どの薬を（飲みます…____）。\n\n3) 国会議事堂へ＿＿＿＿＿＿＿＿＿＿が、地図を（かきます…____）。\n\n4) 10時までに会議の準備を＿＿＿＿＿＿＿＿＿＿が、（手伝います…____）。\n\n5) お茶を＿＿＿＿＿＿＿＿＿＿が、いい先生を（紹介します…____）。\n\n6) 日本語でレポートを＿＿＿＿＿＿＿＿＿＿が、ちょっと（見ます…____）。\n\n7) 2階の事務所のパソコンが＿＿＿＿＿＿＿＿＿＿が、どう（します…____）。\n\n8) きょうは修理が＿＿＿＿＿＿＿＿＿＿が、あしたまで（待ちます…____）。",
        "answers": [
          "結婚するんです / けっこんするんです / kekkonsurundesu",
          "あげたらいいですか / agetaraiidesuka",
          "痛いんです / いたいんです / itaindesu",
          "飲んだらいいですか / のんだらいいですか / nondaraiidesuka",
          "行きたいんです / いきたいんです / ikitaindesu",
          "かいていただけませんか / 書いていただけませんか / kaiteitadakemasenka",
          "しなければならないんです / shinakerebanaranaindesu",
          "手伝っていただけませんか / てつだっていただけませんか / tetsudatteitadakemasenka",
          "習いたいんです / ならいたいんです / naraitaindesu",
          "紹介していただけませんか / しょうかいしていただけませんか / shoukaishiteitadakemasenka",
          "書いたんです / かいたんです / kaitandesu",
          "見ていただけませんか / みていただけませんか / miteitadakemasenka",
          "故障なんです / こしょうなんです / koshounandesu",
          "したらいいですか / shitaraiidesuka",
          "できないんです / dekinaindesu",
          "待っていただけませんか / まっていただけませんか / matteitadakemasenka"
        ],
        "explanation": "• Kết hợp mẫu dẫn chuyện/nêu hoàn cảnh「～んですが、...」với 2 mẫu giao tiếp Bài 26:\n  - Xin lời khuyên / chỉ dẫn:「[V-たら] いいですか」(Tôi nên làm ... như thế nào thì được?).\n  - Nhờ vả lịch sự:「[V-て] いただけませんか」(Anh/chị có thể làm giúp tôi ... được không?).\n• 例1:「相撲を見たいんですが、どこでチケットを買ったらいいですか」(Tôi muốn xem Sumo, vậy mua vé ở đâu thì được ạ?).\n• 例2:「細かいお金がないんですが、200円貸していただけませんか」(Tôi không có tiền lẻ, anh cho tôi mượn 200 yên được không ạ?).\n• 1):\n  -「結婚します」➔「結婚するんです」(Bạn người Nhật của tôi sắp kết hôn...).\n  - Hỏi xin lời khuyên nên tặng quà gì:「あげます」➔「あげたらいいですか」(nên tặng quà gì thì được?).\n• 2):\n  -「痛いです」➔「痛いんです」(Tôi bị đau đầu...).\n  - Hỏi xin lời khuyên nên uống thuốc nào:「飲みます」➔「飲んだらいいですか」(nên uống loại thuốc nào thì được?).\n• 3):\n  -「行きたいです」➔「行きたいんです」(Tôi muốn đi tới Tòa nhà Quốc hội...).\n  - Nhờ vẽ bản đồ:「かきます」➔「かいていただけませんか」(bạn vẽ giùm tôi cái bản đồ được không?).\n• 4):\n  -「しなければなりません」➔「しなければならないんです」(Tôi phải chuẩn bị cuộc họp trước 10 giờ...).\n  - Nhờ giúp đỡ:「手伝います」➔「手伝っていただけませんか」(bạn giúp tôi một tay được không?).\n• 5):\n  -「習いたいです」➔「習いたいんです」(Tôi muốn học trà đạo...).\n  - Nhờ giới thiệu giáo viên:「紹介します」➔「紹介していただけませんか」(bạn giới thiệu cho tôi một thầy/cô giáo giỏi được không?).\n• 6):\n  -「書きました」➔「書いたんです」(Tôi đã viết báo cáo bằng tiếng Nhật...).\n  - Nhờ xem qua giúp:「見ます」➔「見ていただけませんか」(anh/chị xem qua giúp tôi một chút được không?).\n• 7):\n  -「故障です」(Danh từ!) ➔ phải thêm「な」trước「んです」➔「故障なんです」(Máy tính ở văn phòng tầng 2 bị hỏng rồi...).\n  - Hỏi xin lời khuyên cách xử lý:「どう します」➔「したらいいですか」(nên làm thế nào bây giờ ạ?).\n• 8):\n  -「できません」➔ thể ngắn「できない」➔「できないんです」(Hôm nay không thể sửa được...).\n  - Nhờ khách đợi đến ngày mai:「待ちます」➔「待っていただけませんか」(quý khách đợi đến ngày mai có được không ạ?).\n  (Lưu ý: Từ「遅れました」trong khung là phương án dư)."
      }
    ]
  },
  "bai_27": {
    "title": "Bài 27",
    "completed": false,
    "questions": [
      {
        "id": "b27_q1",
        "type": "fill",
        "tag": "Điền từ vào bảng",
        "table": {
          "title": "Bảng chia động từ thể khả năng (可能動詞)",
          "headers": ["Câu", "Thể ます", "Thể khả năng (ます)", "Thể khả năng (Từ điển)"],
          "rows": [
            ["例：", "飲みます", "飲めます", "飲める"],
            ["1)", "（____）", "見られます", "（____）"],
            ["2)", "建てます", "（____）", "（____）"],
            ["3)", "（____）", "立てます", "（____）"],
            ["4)", "（____）", "（____）", "走れる"],
            ["5)", "借ります", "（____）", "（____）"],
            ["6)", "（____）", "捜せます", "（____）"],
            ["7)", "連絡します", "（____）", "（____）"],
            ["8)", "起きます", "（____）", "（____）"],
            ["9)", "（____）", "置けます", "（____）"],
            ["10)", "（____）", "（____）", "開ける"],
            ["11)", "来ます", "（____）", "（____）"],
            ["12)", "（____）", "着られます", "（____）"],
            ["13)", "（____）", "（____）", "飼える"],
            ["14)", "換えます", "（____）", "（____）"],
            ["15)", "（____）", "呼べます", "（____）"]
          ]
        },
        "question": "1. Điền động từ thể ます và thể khả năng thích hợp vào bảng.",
        "answers": [
          "見ます / みます / mimasu",
          "見られる / みられる / mirareru",
          "建てられます / たてられます / tateraremasu",
          "建てられる / たてられる / taterareru",
          "立ちます / たちます / tachimasu",
          "立てる / たてる / tateru",
          "走ります / はしります / hashirimasu",
          "走れます / はしれます / hashiremasu",
          "借りられます / かりられます / kariraremasu",
          "借りられる / かりられる / karirareru",
          "捜します / さがします / sagashimasu",
          "捜せる / さがせる / sagaseru",
          "連絡できます / れんらくできます / renrakudekimasu",
          "連絡できる / れんらくできる / renrakudekiru",
          "起きられます / おきられます / okiraremasu",
          "起きられる / おきられる / okirareru",
          "置きます / おきます / okimasu",
          "置ける / おける / okeru",
          "開きます / ひらきます / hirakimasu",
          "開けます / ひらけます / hirakemasu",
          "来られます / こられます / koraremasu",
          "来られる / こられる / korareru",
          "着ます / きます / kimasu",
          "着られる / きられる / kirareru",
          "飼います / かいます / kaimasu",
          "飼えます / かえます / kaemasu",
          "換えられます / かえられます / kaeraremasu",
          "換えられる / かえられる / kaerareru",
          "呼びます / よびます / yobimasu",
          "呼べる / よべる / yoberu"
        ],
        "explanation": "• Quy tắc chia động từ sang thể khả năng (Bài 27):\n  - Nhóm I: Chuyển âm cột「い」trước ます sang cột「え」+ ます (hoặc + る cho thể từ điển). Ví dụ: 飲みます ➔ 飲めます ➔ 飲める.\n  - Nhóm II: Bỏ ます thêm られます (hoặc られる cho thể từ điển). Ví dụ: 見ます ➔ 見られます ➔ 見られる.\n  - Nhóm III: 来ます (きます) ➔ 来られます (こられます) ➔ 来られる (こられる); [N] + します ➔ [N] + できます ➔ [N] + できる.\n• 1):「見ます」(Nhóm II: nhìn/xem) ➔「見られます」➔「見られる」.\n• 2):「建てます」(Nhóm II: xây dựng) ➔「建てられます」➔「建てられる」.\n• 3):「立ちます」(Nhóm I: đứng, ち ➔ て) ➔「立てます」➔「立てる」.\n• 4):「走ります」(Nhóm I: chạy, り ➔ れ) ➔「走れます」➔「走れる」.\n• 5):「借ります」(Nhóm II đặc biệt: mượn) ➔「借りられます」➔「借りられる」.\n• 6):「捜します」(Nhóm I: tìm kiếm, し ➔ せ) ➔「捜せます」➔「捜せる」.\n• 7):「連絡します」(Nhóm III: liên lạc) ➔「連絡できます」➔「連絡できる」.\n• 8):「起きます」(Nhóm II đặc biệt: thức dậy) ➔「起きられます」➔「起きられる」.\n• 9):「置きます」(Nhóm I: đặt/để, き ➔ け) ➔「置けます」➔「置ける」.\n• 10):「開きます」(ひらきます - Nhóm I: mở/tổ chức, き ➔ け) ➔「開けます」(ひらけます) ➔「開ける」(ひらける).\n• 11):「来ます」(Nhóm III: đến) ➔「来られます」(こられます) ➔「来られる」(こられる).\n• 12):「着ます」(Nhóm II: mặc áo) ➔「着られます」➔「着られる」.\n• 13):「飼います」(Nhóm I: nuôi thú cưng, い ➔ え) ➔「飼えます」➔「飼える」.\n• 14):「換えます」(Nhóm II: đổi/thay) ➔「換えられます」➔「換えられる」.\n• 15):「呼びます」(Nhóm I: gọi, び ➔ べ) ➔「呼べます」➔「呼べる」."
      },
      {
        "id": "b27_q2",
        "type": "fill",
        "tag": "Hoàn thành câu dựa vào câu có sẵn",
        "question": "2. 例：きょうは車で来ましたから、お酒が<u>飲め</u>ません。\n\n1) 簡単な料理だったら、自分で＿＿＿＿＿＿＿＿＿＿\n\n2) 早く漢字を覚えたいですが、なかなか＿＿＿＿＿＿＿＿＿＿\n\n3) また会いたいですね。今度いつ＿＿＿＿＿＿＿＿＿＿\n\n4) 去年は忙しかったですから、長い旅行に＿＿＿＿＿＿＿＿＿＿",
        "answers": [
          "作れます。 / つくれます。 / できます。 / 作ることができます。 / tsukuremasu",
          "覚えられません。 / おぼえられません。 / 覚えることができません。 / oboeraremasen",
          "会えますか。 / あえますか。 / 会うことができますか。 / aemasuka",
          "行けませんでした。 / いけませんでした。 / 行くことができませんでした。 / ikemasendeshita"
        ],
        "explanation": "• Luyện tập điền động từ thể khả năng phù hợp với ngữ cảnh câu:\n• 例 (Ví dụ): Hôm nay đến bằng ô tô nên không thể uống rượu ➔「飲めません」.\n• 1): Nếu là món ăn đơn giản thì tự mình có thể nấu/làm được ➔「作れます。」(hoặc「できます。」).\n• 2): Muốn nhớ chữ Hán nhanh nhưng mãi mà không thể nhớ nổi ➔「覚えられません。」(Nhóm II: 覚えます ➔ 覚えられません).\n• 3): Muốn gặp lại, hỏi lần tới khi nào có thể gặp nhau được ➔「会えますか。」(Nhóm I: 会います ➔ 会えます).\n• 4): Năm ngoái bận nên đã không thể đi du lịch dài ngày được ➔「行けませんでした。」(Nhóm I: 行きます ➔ 行けます, chia quá khứ phủ định)."
      },
      {
        "id": "b27_q3",
        "type": "fill",
        "tag": "Hoàn thành câu dựa vào câu có sẵn",
        "question": "3. 例：日本語で電話をかけることができますか。\n…<u>日本語で電話がかけられますか。</u>\n\n1) 自分で自転車を修理することができますか。\n…＿＿＿＿＿＿＿＿＿＿\n\n2) あの人の名前を思い出すことができません。\n…＿＿＿＿＿＿＿＿＿＿\n\n3) あした10時ごろ来ることができると思います。\n…＿＿＿＿＿＿＿＿＿＿\n\n4) 一人で病院へ行くことができなかったんです。\n…＿＿＿＿＿＿＿＿＿＿\n\n5) 10時までに帰ることができたら、電話をください。\n…＿＿＿＿＿＿＿＿＿＿\n\n6) タワポンさんは泳ぐことができないと言いました。\n…＿＿＿＿＿＿＿＿＿＿",
        "answers": [
          "自分で自転車が修理できますか。 / 自分で自転車を修理できますか。 / じぶんでじてんしゃがしゅうりできますか。 / jibundejitenshagashuuridekimasuka",
          "あの人の名前が思い出せません。 / あの人の名前を思い出せません。 / あのひとのなまえがおもいだせません。 / anohitononamaegaomoidasemasen",
          "あした10時ごろ来られると思います。 / あした10じごろこられると思います。 / あした10じごろこられるとおもいます。 / ashita10jigorokorarerutoomoimasu",
          "一人で病院へ行けなかったんです。 / ひとりでびょういんへいけなかったんです。 / hitoridebyouinheikenakattandesu",
          "10時までに帰れたら、電話をください。 / 10じまでにかえれたら、でんわをください。 / 10jimadenikaeretara / 10jimadenikaeretaradenwaokudasai",
          "タワポンさんは泳げないと言いました。 / タワポンさんはおよげないといいました。 / tawaponsanhaoyogenaitoiimashita"
        ],
        "explanation": "• Chuyển đổi cấu trúc khả năng「[N] を [V-る] ことができます」sang động từ thể khả năng「[N] が [V-khả năng]」(lưu ý trợ từ「を」thường chuyển thành「が」khi dùng động từ khả năng):\n• 例 (Ví dụ):「電話をかけることができますか」➔「電話がかけられますか」.\n• 1):「自転車を修理することができますか」➔「修理します」thành「修理できます」,「を」đổi thành「が」➔「自分で自転車が修理できますか。」\n• 2):「名前を思い出すことができません」➔「思い出します」(Nhóm I) thành「思い出せます」➔ phủ định「思い出せません」,「を」đổi thành「が」➔「あの人の名前が思い出せません。」\n• 3):「来ることができると思います」➔ Trước「と思います」dùng thể thông thường của「来られます」(こられます) là「来られる」➔「あした10時ごろ来られると思います。」\n• 4):「行くことができなかったんです」➔ Trước「んです」dùng thể ngắn quá khứ phủ định của「行けます」là「行けなかった」➔「一人で病院へ行けなかったんです。」\n• 5):「帰ることができたら」➔ Chia thể khả năng「帰れます」về quá khứ ngắn「帰れた」+「ら」➔「10時までに帰れたら、電話をください。」\n• 6):「泳ぐことができないと言いました」➔ Trước「と言いました」dùng thể ngắn phủ định của「泳げます」là「泳げない」➔「タワポンさんは泳げないと言いました。」"
      },
      {
        "id": "b27_q4",
        "type": "fill",
        "tag": "Điền trợ từ thích hợp",
        "question": "4. 例：空港（ まで ）電車（ で ）行けます。\n\n1) 駅の近く（____）大きいマンション（____）できました。\n\n2) 2階の窓（____）お祭りの花火（____）見えます。\n\n3) ここは波の音（____）よく聞こえます。\n\n4) すみませんが、もう少し大きい声（____）話していただけませんか。\n\n5) 時計の修理（____）いつできますか。\n…3日後（____）できます。",
        "answers": [
          "に / ni",
          "が / ga",
          "から / kara",
          "が / ga",
          "が / ga",
          "で / de",
          "は / wa / ha",
          "に / ni"
        ],
        "explanation": "• 例 (Ví dụ): Điểm đến「空港まで」(tới tận sân bay), phương tiện di chuyển「電車で」(bằng tàu điện).\n• 1): Vị trí hình thành/xây dựng「駅の近くに」(ở gần nhà ga dùng「に」); chủ ngữ của tự động từ「できました」(được xây dựng xong) dùng「が」.\n• 2): Điểm xuất phát tầm nhìn「2階の窓から」(từ cửa sổ tầng 2 dùng「から」); đối tượng tự nhiên lọt vào tầm mắt của「見えます」dùng「が」.\n• 3): Âm thanh tự nhiên lọt vào tai của「聞こえます」dùng trợ từ「が」➔「波の音がよく聞こえます」(Nghe rõ tiếng sóng biển).\n• 4): Cách thức/phương tiện phát âm「大きい声で」(bằng giọng to hơn) dùng trợ từ「で」.\n• 5): Đưa「時計の修理」làm chủ đề câu hỏi dùng「は」; mốc thời gian hoàn thành「3日後に」(sau 3 ngày nữa) dùng trợ từ「に」."
      },
      {
        "id": "b27_q5",
        "type": "fill",
        "tag": "Hoàn thành câu với 〜しか〜ません",
        "question": "5. 例：夜どのくらい勉強しますか。…30分ぐらい<u>しか勉強しません。</u>\n\n1) 冷蔵庫に卵がいくつありますか。…2つ＿＿＿＿＿＿＿＿＿＿\n\n2) どんな料理が作れますか。…カレー＿＿＿＿＿＿＿＿＿＿\n\n3) きのうの晩はよく寝られましたか。…いいえ、2時間ぐらい＿＿＿＿＿＿＿＿＿＿\n\n4) きのうの晩はたくさん飲みましたか。…いいえ、少し＿＿＿＿＿＿＿＿＿＿",
        "answers": [
          "しかありません。 / shikaarimasen",
          "しか作れません。 / しかつくれません。 / しか作ることができません。 / shikatsukuremasen",
          "しか寝られませんでした。 / しかねられませんでした。 / shikaneraremasendeshita",
          "しか飲みませんでした。 / しかのみませんでした。 / shikanomimasendeshita"
        ],
        "explanation": "• Mẫu「[Danh từ / Số lượng] + しか + [Động từ phủ định]」: Chỉ ... thôi (mang sắc thái ít ỏi, giới hạn). Tuyệt đối luôn đi với động từ chia ở thể PHỦ ĐỊNH.\n• 例 (Ví dụ):「30分ぐらいしか勉強しません」(Chỉ học khoảng 30 phút thôi).\n• 1): Chỉ có 2 quả trứng thôi ➔ Phủ định của「あります」là「ありません」➔「2つしかありません。」\n• 2): Chỉ nấu được mỗi món cà ri thôi ➔「カレーしか作れません。」\n• 3): Chỉ ngủ được khoảng 2 tiếng thôi (chú ý thì quá khứ của câu hỏi「きのうの晩」) ➔「2時間ぐらいしか寝られませんでした。」\n• 4): Chỉ uống một chút thôi (thì quá khứ) ➔「少ししか飲みませんでした。」"
      },
      {
        "id": "b27_q6",
        "type": "fill",
        "tag": "Hoàn thành câu tương phản với trợ từ は",
        "question": "6. 例：このマンションで鳥や犬が飼えますか。（小さい鳥…○　犬…×）\n…（小さい鳥<u>は</u>飼えますが、犬<u>は</u>飼えません）。\n\n1) 木村さんの住所と電話番号がわかりますか。（住所…○　電話番号…×）\n…（____）。\n\n2) スポーツが好きですか。（ゴルフ…○　ほかのスポーツ…×）\n…（____）。\n\n3) コーヒーに砂糖とミルクを入れますか。（ミルク…○　砂糖…×）\n…（____）。\n\n4) よく肉を食べますか。（とり肉…○　牛肉や豚肉…×）\n…（____）。\n\n5) 図書館で雑誌が借りられますか。（古いの…○　新しいの…×）\n…（____）。",
        "answers": [
          "住所はわかりますが、電話番号はわかりません / じゅうしょはわかりますが、でんわばんごうはわかりません / 住所は分かりますが、電話番号は分かりません / juushohawakarimasugadenwabangouhawakarimasen",
          "ゴルフは好きですが、ほかのスポーツは好きじゃありません / ゴルフは好きですが、ほかのスポーツは好きではありません / ゴルフはすきですが、ほかのスポーツはすきじゃありません / ゴルフはすきですが、ほかのスポーツはすきではありません / ゴルフは好きですが、ほかのスポーツはあまり好きじゃありません / gorufuhasukidesugahokanosupo-tsuhasukijaarimasen",
          "ミルクは入れますが、砂糖は入れません / ミルクはいれますが、さとうはいれません / mirukuhairemasugasatouhairemasen",
          "とり肉は食べますが、牛肉や豚肉は食べません / とりにくはたべますが、ぎゅうにくやぶたにくはたべません / 鶏肉は食べますが、牛肉や豚肉は食べません / torinikuhatabemasugagyuunikuyabutanikuhatabemasen",
          "古いのは借りられますが、新しいのは借りられません / ふるいのはかりられますが、あたらしいのはかりられません / furuinohakariraremasugaatarashiinohakariraremasen"
        ],
        "explanation": "• Mẫu đối chiếu tương phản với trợ từ「は」(Bài 27):「[A] は [Khẳng định] が、[B] は [Phủ định]」(A thì được/biết/thích... nhưng B thì không). Trợ từ「は」ở đây nhấn mạnh sự đối lập giữa 2 vế (thay thế cho が hoặc を).\n• 例 (Ví dụ):「小さい鳥は飼えますが、犬は飼えません」(Chim nhỏ thì nuôi được nhưng chó thì không nuôi được).\n• 1):「住所はわかりますが、電話番号はわかりません」(Địa chỉ thì tôi biết nhưng số điện thoại thì tôi không biết).\n• 2):「ゴルフは好きですが、ほかのスポーツは好きじゃありません」(Golf thì tôi thích nhưng các môn thể thao khác thì tôi không thích).\n• 3):「ミルクは入れますが、砂糖は入れません」(Sữa thì tôi có cho vào nhưng đường thì không cho).\n• 4):「とり肉は食べますが、牛肉や豚肉は食べません」(Thịt gà thì tôi có ăn nhưng thịt bò và thịt lợn thì tôi không ăn).\n• 5):「古いのは借りられますが、新しいのは借りられません」(Tạp chí cũ thì mượn được nhưng tạp chí mới thì không mượn được)."
      }
    ]
  },
  "bai_28": {
    "title": "Bài 28",
    "completed": false,
    "questions": [
      {
        "id": "b28_q1",
        "type": "fill",
        "tag": "Chia động từ thể 〜ながら",
        "question": "1. 例：道を<u>歩き</u>ながらたばこを吸わないでください。\n\n1) 本を＿＿＿＿＿ながらバスを待っていました。\n\n2) ガムを＿＿＿＿＿ながら運転すると、あまり眠くなりません。\n\n3) 彼女は銀行で＿＿＿＿＿ながら小説を書きました。\n\n4) 彼はアルバイトを＿＿＿＿＿ながら大学に通っています。\n\n5) いつも友達と昼ごはんを＿＿＿＿＿ながらいろいろな話をしています。",
        "answers": [
          "読み / よみ / yomi",
          "かみ / 噛み / kami",
          "働き / はたらき / hataraki",
          "し / shi",
          "食べ / たべ / tabe"
        ],
        "explanation": "• Cấu trúc Bài 28:「[V1-ます bỏ ます] + ながら + [V2]」diễn tả 2 hành động xảy ra song song đồng thời (trong đó V2 là hành động chính).\n• 例 (Ví dụ):「歩きます」bỏ「ます」➔「歩きながら」(vừa đi bộ vừa...).\n• 1): Đọc sách「読みます」➔「読みながら」(vừa đọc sách vừa đợi xe buýt).\n• 2): Nhai kẹo cao su「かみます / 噛みます」➔「かみながら」(vừa nhai kẹo cao su vừa lái xe).\n• 3): Làm việc ở ngân hàng「働きます」➔「働きながら」(vừa làm việc ở ngân hàng vừa viết tiểu thuyết).\n• 4): Làm thêm「アルバイトをします」➔「しながら」(vừa làm thêm vừa đi học đại học).\n• 5): Ăn cơm trưa「食べます」➔「食べながら」(vừa ăn trưa vừa trò chuyện đủ thứ)."
      },
      {
        "id": "b28_q2",
        "type": "fill",
        "tag": "Hoàn thành câu với 〜ています / 〜ていました",
        "question": "2. 例：水曜日の夜はいつもダンスを習いに（行っています）が、きょうは行けません。\n\n1) 毎朝8時15分の電車に（____）が、けさは8時の電車に乗りました。\n\n2) パンはいつも駅の前のパン屋で（____）が、きのうはスーパーで買いました。\n\n3) 国ではよくドラマを（____）が、日本へ来てから、ニュースしか見ません。\n\n4) 学生のとき、よく小説を（____）が、会社に入ってから、あまり読みません。\n\n5) 休みの日はたいていプールで泳いだり、テニスを（____）が、きのうは何もしませんでした。",
        "answers": [
          "乗っています / のっています / notteimasu",
          "買っています / かっています / katteimasu",
          "見ていました / みていました / miteimashita",
          "読んでいました / よんでいました / yondeimashita",
          "しています / shiteimasu"
        ],
        "explanation": "• Cấu trúc Bài 28:「V-ています」diễn tả một THÓI QUEN lặp đi lặp lại ở hiện tại;「V-ていました」diễn tả một THÓI QUEN từng làm trong quá khứ (nhưng nay không còn nữa).\n• 例 (Ví dụ): Tối thứ Tư lúc nào cũng đi học nhảy (thói quen hiện tại) ➔「行っています」.\n• 1): Mỗi sáng thường lên chuyến tàu 8:15 (thói quen hiện tại) ➔「乗っています」.\n• 2): Bánh mì lúc nào cũng mua ở tiệm trước ga (thói quen hiện tại) ➔「買っています」.\n• 3): Hồi ở quê nhà hay xem phim truyền hình, nhưng từ khi sang Nhật chỉ xem tin tức (thói quen quá khứ) ➔「見ていました」.\n• 4): Hồi còn là sinh viên hay đọc tiểu thuyết, từ khi vào công ty ít đọc (thói quen quá khứ) ➔「読んでいました」.\n• 5): Ngày nghỉ thường bơi ở hồ bơi, chơi tennis (thói quen hiện tại) ➔「しています」."
      },
      {
        "id": "b28_q3",
        "type": "fill",
        "tag": "Chọn từ và chia thể 〜し、〜し",
        "question": "3.\n<div style=\"background: rgba(15, 23, 42, 0.45); border: 1.5px solid rgba(148, 163, 184, 0.25); border-radius: 10px; padding: 12px 16px; margin-bottom: 16px;\">\n  <div style=\"font-weight: 700; color: #38bdf8; margin-bottom: 8px;\">📋 Từ gợi ý trong khung (chọn từ và chia thể thông thường trước 〜し):</div>\n  <div style=\"display: flex; flex-wrap: wrap; gap: 8px; font-size: 0.95rem;\">\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">まじめです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">偉いです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">熱心です</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2); text-decoration: line-through; opacity: 0.6;\">あります (例)</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">近いです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2); text-decoration: line-through; opacity: 0.6;\">できます (例)</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">話せません</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">きれいです</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">ありません</span>\n  </div>\n</div>\n例：車の運転も<u>できる</u>し、力も<u>ある</u>し、弟に引っ越しを手伝ってもらいます。\n\n1) わたしは経験も＿＿＿＿＿し、日本語もあまり＿＿＿＿＿し、この仕事は無理です。\n\n2) 彼女は＿＿＿＿＿し、＿＿＿＿＿し、早く日本語が上手になると思います。\n\n3) 引っ越ししたマンションはどうですか。\n…駅から＿＿＿＿＿し、新しくて、＿＿＿＿＿し、ペットも飼えるんです。",
        "answers": [
          "ない / nai",
          "話せない / はなせない / hanasenai",
          "まじめだ / 真面目だ / majimeda",
          "熱心だ / ねっしんだ / nesshinda",
          "近い / ちかい / chikai",
          "きれいだ / 綺麗だ / kireida"
        ],
        "explanation": "• Cấu trúc liệt kê lý do/đặc điểm Bài 28:「[Thể thông thường] し、[Thể thông thường] し、...」(Tính từ đuôi -な và Danh từ ở hiện tại khẳng định PHẢI thêm「だ」trước「し」).\n• 例 (Ví dụ):「できます」➔「できるし」;「あります」➔「あるし」.\n• 1):「ありません」➔「ない」;「話せません」➔「話せない」➔「経験もないし、日本語もあまり話せないし、この仕事は無理です」(Kinh nghiệm cũng không có, tiếng Nhật cũng không nói được mấy nên công việc này không làm nổi).\n• 2):「まじめです」(tính từ -な) ➔「まじめだ」;「熱心です」(tính từ -な) ➔「熱心だ」➔「彼女はまじめだし、熱心だし...」(Cô ấy vừa chăm chỉ vừa nhiệt tình...).\n• 3):「近いです」(tính từ -い) ➔「近い」;「きれいです」(tính từ -な) ➔「きれいだ」➔「駅から近いし、新しくて、きれいだし...」(Vừa gần ga, vừa mới lại sạch đẹp...)."
      },
      {
        "id": "b28_q4",
        "type": "fill",
        "tag": "Hoàn thành hội thoại với 〜し và それに／それで",
        "question": "4. 例：Ａ：どうしてこのマンションを選んだんですか。（広いです・車が置けます）\nＢ：<u>広い</u>し、<u>車も置ける</u>し、〔<u>それに</u>／それで〕ペットも飼えるんです。\n\n1) Ａ：よくこの料理を作るんですか。（おいしいです・簡単です）\nＢ：ええ。＿＿＿＿＿し、＿＿＿＿＿し、〔それに／それで〕子どもも好きなんです。\n\n2) Ａ：このコート、いかがですか。（形がいいです・色がきれいです）\nＢ：そうですね。＿＿＿＿＿し、＿＿＿＿＿し、〔それに／それで〕サイズもちょうどいいですね。\n\n3) Ａ：どうしてこの店はよく売れるんですか。（値段が安いです・店の人がとても親切です）\nＢ：＿＿＿＿＿し、＿＿＿＿＿から。\nＡ：〔それに／それで〕いつも人が多いんですね。\n\n4) Ａ：ワットさんはいい先生ですね。（教え方が上手です・ユーモアがあります）\nＢ：ええ。＿＿＿＿＿し、＿＿＿＿＿し、〔それに／それで〕とても熱心なんです。\nＣ：〔それに／それで〕学生に人気があるんですね。",
        "answers": [
          "おいしい / oishii",
          "簡単だ / かんたんだ / kantanda",
          "それに / soreni",
          "形がいい / かたちがいい / 形もいい / かたちもいい / katachigaii / katachimoii",
          "色がきれいだ / いろがきれいだ / 色もきれいだ / いろもきれいだ / irogakireida / iromokireida",
          "それに / soreni",
          "値段が安い / ねだんがやすい / 値段も安い / ねだんもやすい / nedangayasui / nedanmoyasui",
          "店の人がとても親切だ / みせのひとがとてもしんせつだ / 店の人もとても親切だ / 店の人がとても親切です / misenohitogatotemoshinsetsuda / misenohitogatotemoshinsetsudesu",
          "それで / sorede",
          "教え方が上手だ / おしえかたがじょうずだ / 教え方も上手だ / おしえかたもじょうずだ / oshiekatagajouzuda / oshiekatamojouzuda",
          "ユーモアがある / ユーモアもある / yu-moagaaru / yu-moamoaru",
          "それに / soreni",
          "それで / sorede"
        ],
        "explanation": "• Phân biệt「それに」và「それで」:\n  -「それに」(Hơn nữa / Thêm vào đó): Bổ sung thêm đặc điểm/lý do cùng chiều.\n  -「それで」(Vì vậy / Cho nên / Thảo nào): Nối kết quả suy ra từ lý do đã nêu trước đó.\n• 1):「おいしいです」➔「おいしい」;「簡単です」➔「簡単だ」. Bổ sung thêm lý do bọn trẻ cũng thích ➔ chọn「それに」.\n• 2):「形がいいです」➔「形がいい」(hoặc「形もいい」);「色がきれいです」➔「色がきれいだ」(hoặc「色もきれいだ」). Bổ sung thêm ưu điểm kích cỡ vừa vặn ➔ chọn「それに」.\n• 3):「値段が安いです」➔「値段が安い」;「店の人がとても親切です」➔「店の人がとても親切だ」(hoặc「〜親切です」trước「から」). Người A nghe lý do rồi gật gù kết luận「Thảo nào / Vì vậy mà lúc nào cũng đông người nhỉ」➔ chọn「それで」.\n• 4):「教え方が上手です」➔「教え方が上手だ」;「ユーモアがあります」➔「ユーモアがある」. Người B bổ sung thêm ưu điểm thầy rất nhiệt tình ➔ chọn「それに」. Người C kết luận hệ quả thầy được sinh viên yêu quý ➔ chọn「それで」."
      },
      {
        "id": "b28_q5",
        "type": "fill",
        "tag": "Hoàn thành câu với 〜も〜し、〜も〜し",
        "question": "5. 例：仕事もおもしろいし、給料も高いし、将来もこの会社で働きたいです。\n\n1) 頭＿＿＿＿＿し、熱＿＿＿＿＿し、たぶんかぜだと思います。\n\n2) おなか＿＿＿＿＿し、のど＿＿＿＿＿し、あのレストランに入りませんか。\n\n3) ここは駅から＿＿＿＿＿し、店＿＿＿＿＿し、とても不便です。\n\n4) 体の調子＿＿＿＿＿し、お金＿＿＿＿＿し、旅行に行けません。\n\n5) 声＿＿＿＿＿し、ダンス＿＿＿＿＿し、あの歌手はとても人気があります。",
        "answers": [
          "も痛い / もいたい / が痛い / がいたい / moitai / gaitai",
          "もある / がある / も高い / もたかい / moaru / gaaru",
          "もすいた / がすいた / もすいている / も減った / mosuita / gasuita",
          "も渇いた / もかわいた / が渇いた / がかわいた / mokawaita / gakawaita",
          "遠い / とおい / も遠い / もとおい / tooi / motooi",
          "もない / も少ない / もすくない / がない / が少ない / monai / mosukunai",
          "も悪い / もわるい / もよくない / が悪い / がよくない / mowarui / moyokunai",
          "もない / がない / monai / ganai",
          "もいい / もいいです / もきれい / もきれいだ / がいい / moii / mokireida",
          "も上手だ / もじょうずだ / もうまい / が上手だ / がうまい / mojouzuda / moumai"
        ],
        "explanation": "• Cấu trúc「[N1] も [Thể thông thường] し、[N2] も [Thể thông thường] し、...」dùng trợ từ「も」nhấn mạnh nhiều sự việc/trạng thái cùng xảy ra hoặc nhiều lý do cộng dồn.\n• 1): Đau đầu + có sốt ➔「頭も痛いし、熱もあるし、たぶんかぜだと思います。」(Đầu cũng đau, sốt cũng có, chắc là bị cảm rồi).\n• 2): Đói bụng + khát nước ➔「おなかもすいたし、のども渇いたし、あのレストランに入りませんか。」(Bụng cũng đói, cổ cũng khát, vào nhà hàng kia ăn uống nhé?).\n• 3): Xa ga + không có cửa hàng ➔「ここは駅から遠いし、店もないし、とても不便です。」(Ở đây vừa xa ga, cửa hàng cũng không có nên rất bất tiện).\n• 4): Sức khỏe kém + không có tiền ➔「体の調子も悪いし、お金もないし、旅行に行けません。」(Tình trạng cơ thể cũng không tốt, tiền cũng không có nên không đi du lịch được).\n• 5): Giọng hay + nhảy giỏi ➔「声もいいし、ダンスも上手だし、あの歌手はとても人気があります。」(Giọng cũng hay, nhảy cũng giỏi nên ca sĩ kia rất nổi tiếng)."
      },
      {
        "id": "b28_q6",
        "type": "fill",
        "tag": "Chia thể động từ trong đoạn văn",
        "question": "6. きのう近くの公園へ花見に行きました。日曜日で、天気がよかったですから、公園はすごい人でした。みんな花を（例：見ます…<u>見</u>）ながら（a. 食べます…____）り、（b. 飲みます…____）り（c. します…____）いました。カラオケで歌っている人も（d. いました…____）し、（e. 歌います…____）ながら踊っている人もいました。",
        "answers": [
          "食べた / たべた / tabeta",
          "飲んだ / のんだ / nonda",
          "してい / shitei",
          "いた / ita",
          "歌い / うたい / utai"
        ],
        "explanation": "• Ôn tập tổng hợp các cách chia động từ trong đoạn văn:\n• 例 (Ví dụ):「見ます」+「ながら」➔ bỏ「ます」còn「見」(見ながら = vừa ngắm hoa vừa...).\n• a): Cấu trúc「V-たり V-たり していました」(làm hết việc này đến việc kia) ➔「食べます」chia thể「た」là「食べた」(食べたり).\n• b):「飲みます」chia thể「た」là「飲んだ」(飲んだり).\n• c): Tiếp diễn quá khứ「〜ていました」➔「します」chia thể「て」+「い」là「してい」(していました).\n• d): Trước「し」dùng thể thông thường ➔「いました」chia về thể thông thường quá khứ là「いた」(いたし = cũng có cả người hát karaoke).\n• e):「歌います」+「ながら」➔ bỏ「ます」còn「歌い」(歌いながら = vừa hát vừa nhảy múa)."
      }
    ]
  },
  "bai_29": {
    "title": "Bài 29",
    "completed": false,
    "questions": [
      {
        "id": "b29_q1",
        "type": "fill",
        "tag": "Điền trợ từ thích hợp",
        "question": "1. 例：この店（で）はカード（で）買い物できません。\n\n1) このスーパー（____）夜9時（____）開いています。\n\n2) 電車の網棚（____）忘れ物（____）してしまいました。\n\n3) このかばん（____）はポケット（____）たくさん付いています。\n\n4) 切符をなくしたら、駅員（____）言ってください。\n\n5) どこか（____）ちょっと休みませんか。\n\n6) パンチはどこですか。\n…えーと、どこか（____）あると思いますよ。",
        "answers": [
          "は / wa / ha",
          "まで / made",
          "に / ni",
          "を / o / wo",
          "に / ni",
          "が / ga",
          "に / ni",
          "で / de",
          "に / ni"
        ],
        "explanation": "• 例 (Ví dụ):「この店では」(tại cửa hàng này dùng「で」+「は」);「カードで」(bằng thẻ dùng「で」).\n• 1): Đưa「このスーパー」làm chủ đề dùng「は」; mốc kết thúc thời gian mở cửa「夜9時まで」(đến tận 9 giờ tối) dùng「まで」.\n• 2): Vị trí để quên đồ trên giá hành lý「網棚に」dùng「に」; cụm cố định「忘れ物をします」(bỏ quên đồ) dùng「を」.\n• 3): Vị trí gắn phụ kiện trên cặp「このかばんには」dùng「に」; chủ ngữ của tự động từ「付いています」dùng「が」.\n• 4): Đối tượng tiếp nhận lời nói「駅員に言ってください」(hãy nói với nhân viên nhà ga) dùng「に」.\n• 5): Địa điểm diễn ra hành động nghỉ ngơi「どこか＋で」➔「どこかでちょっと休みませんか」(Nghỉ ở đâu đó một chút nhé?).\n• 6): Địa điểm tồn tại của đồ vật với「あります」dùng「に」➔「どこかにあると思いますよ」(Tôi nghĩ nó ở đâu đó đấy)."
      },
      {
        "id": "b29_q2",
        "type": "binary_choice",
        "tag": "Chọn 1 trong 3 từ thích hợp",
        "question": "2. 例：〔ガラス、<u>コップ</u>、お皿〕でビールを飲みます。\n\n1) 〔ちゃわん、袋、木の枝〕が折れています。\n\n2) 〔ガラス、ちゃわん、シャツ〕が破れてしまいました。\n\n3) 〔ボタン、ポケット、財布〕が外れていますよ。\n\n4) コップが〔割れました、折れました、破れました〕。\n\n5) 傘が〔割れて、壊れて、故障して〕しまいました。",
        "answers": [
          "木の枝 / きのえだ / kinoeda",
          "シャツ / shatsu",
          "ボタン / botan",
          "割れました / われました / waremashita",
          "壊れて / こわれて / kowarete"
        ],
        "explanation": "• Phân biệt các tự động từ chỉ trạng thái hư hỏng Bài 29:\n• 1):「折れます」(gãy) dùng cho vật dài, cứng như cành cây, xương, dù, bút ➔「木の枝」(cành cây).\n• 2):「破れます」(rách) dùng cho giấy, vải, túi ➔「シャツ」(áo sơ mi).\n• 3):「外れます」(tuột ra, bung ra) dùng cho cúc áo, cửa trượt, bánh xe ➔「ボタン」(cúc áo).\n• 4):「コップ」(cốc thủy tinh/sứ) bị vỡ dùng「割れました」.\n• 5):「傘」(cái ô/dù) bị hỏng dùng「壊れてしまいました」(không dùng「割れて」vốn cho đồ thủy tinh/sứ, và không dùng「故障して」vốn cho máy móc/thiết bị điện)."
      },
      {
        "id": "b29_q3",
        "type": "fill",
        "tag": "Hoàn thành câu với tự động từ 〜ています",
        "question": "3. 例：時計が（止まっています）から、時間がわかりません。\n\n1) エアコンが（____）から、窓を開けないでください。\n\n2) コップが（____）から、洗ってください。\n\n3) 隣のうちは電気が（____）から、だれもいないと思います。\n\n4) コピー機が（____）から、修理してもらわなければなりません。\n\n5) 寒いですね。…あ、窓が（____）から、閉めましょう。\n\n6) 会議室はかぎが（____）から、入れませんでした。\n\n7) あそこに大きい車が（____）んですが、だれが止めたんですか。\n\n8) このかばん、ずいぶん重いですね。何が（____）んですか。",
        "answers": [
          "ついています / 付いています / tsuiteimasu",
          "汚れています / よごれています / yogoreteimasu",
          "消えています / きえています / kieteimasu",
          "故障しています / こしょうしています / 壊れています / こわれています / koshoushiteimasu / kowareteimasu",
          "開いています / あいています / aiteimasu",
          "かかっています / 掛かっています / かかっていました / 掛かっていました / kakatteimasu / kakatteimashita",
          "止まっている / とまっている / 止まっています / とまっています / tomatteiru",
          "入っている / はいっている / 入っています / はいっています / haitteiru"
        ],
        "explanation": "• Mẫu「[Tự động từ て-form] + います」diễn tả trạng thái kết quả đang hiện hữu trước mắt (Bài 29):\n• 1): Điều hòa đang bật ➔「ついています」(付いています).\n• 2): Cốc đang bị bẩn ➔「汚れています」.\n• 3): Đèn đang tắt ➔「消えています」.\n• 4): Máy photocopy đang bị hỏng ➔「故障しています」(hoặc「壊れています」).\n• 5): Cửa sổ đang mở ➔「開いています」.\n• 6): Phòng họp bị khóa cửa ➔「かかっています」(hoặc「かかっていました」).\n• 7): Xe ô tô đang đỗ đằng kia (trước「んです」dùng thể thông thường) ➔「止まっている」.\n• 8): Có cái gì ở trong cặp vậy (trước「んです」dùng thể thông thường) ➔「入っている」."
      },
      {
        "id": "b29_q4",
        "type": "fill",
        "tag": "Hoàn thành câu với 〜てしまいます",
        "question": "4. 例：ちょっとお茶でも飲みませんか。\n…この資料をメールで<u>送ってしまいます</u>から、ちょっと待っていただけませんか。\n\n1) ミラーさんにもらったケーキは？\n…もう全部＿＿＿＿＿\n\n2) その本、おもしろいですか。\n…ええ。わたしはもう＿＿＿＿＿から、貸しましょうか。\n\n3) いっしょに帰りませんか。\n…すみません。あしたの会議の準備を＿＿＿＿＿から、お先にどうぞ。\n\n4) レポートはもう書きましたか。\n…いいえ、まだです。あしたから忙しくなりますから、今晩＿＿＿＿＿\n\n5) 部長は何時に出かけるんですか。\n…もう＿＿＿＿＿よ。",
        "answers": [
          "食べてしまいました。 / たべてしまいました。 / tabeteshimaimashita",
          "読んでしまいました / よんでしまいました / 読んでしまった / よんでしまった / yondeshimaimashita / yondeshimatta",
          "してしまいます / してしまう / shiteshimaimasu / shiteshimau",
          "書いてしまいます。 / かいてしまいます。 / kaiteshimaimasu",
          "出かけてしまいました / でかけてしまいました / 出かけてしまった / でかけてしまった / dekaketeshimaimashita / dekaketeshimatta"
        ],
        "explanation": "• Cấu trúc「V-てしまいます / V-てしまいました」(Bài 29): Diễn tả việc hoàn thành xong xuôi, dứt điểm một hành động nào đó.\n• 1): Bánh ngọt đã ăn hết sạch rồi ➔「食べてしまいました。」\n• 2): Đã đọc xong cuốn sách đó rồi ➔「読んでしまいました」(hoặc「読んでしまった」).\n• 3): Làm nốt chuẩn bị cho cuộc họp ngày mai đã ➔「してしまいます」.\n• 4): Tối nay sẽ viết cho xong báo cáo ➔「書いてしまいます。」\n• 5): Trưởng phòng đã đi ra ngoài mất rồi ➔「出かけてしまいました」."
      },
      {
        "id": "b29_q5",
        "type": "fill",
        "tag": "Chọn từ và chia thể 〜てしまいます (tiếc nuối)",
        "question": "5.\n<div style=\"background: rgba(15, 23, 42, 0.45); border: 1.5px solid rgba(148, 163, 184, 0.25); border-radius: 10px; padding: 12px 16px; margin-bottom: 16px;\">\n  <div style=\"font-weight: 700; color: #38bdf8; margin-bottom: 8px;\">📋 Từ gợi ý trong khung (chọn từ và chia thể 〜てしまいました / 〜てしまった):</div>\n  <div style=\"display: flex; flex-wrap: wrap; gap: 8px; font-size: 0.95rem;\">\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">落とします</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">捨てます</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">結婚します</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">まちがえます</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">破れます</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2); text-decoration: line-through; opacity: 0.6;\">忘れます (例)</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">折れます</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">売れます</span>\n  </div>\n</div>\n例：あの人の名前、きのう聞いたんですが、<u>忘れてしまいました</u>。\n\n1) わたしが結婚したかった人は、ほかの人と＿＿＿＿＿\n\n2) ここに置いた雑誌がないんですが……。\n…あ、すみません。ごみの日に＿＿＿＿＿\n\n3) 袋が＿＿＿＿＿んですが、取り替えていただけませんか。\n\n4) すみませんが、細かいお金を200円貸していただけませんか。どこかで財布を＿＿＿＿＿んです。\n\n5) この靴、デザインはいいんですが、色がちょっと……。黒いのはありませんか。\n…すみません。あったんですが、＿＿＿＿＿\n\n6) 遅かったですね。どうしたんですか。\n…すみません。道を＿＿＿＿＿んです。",
        "answers": [
          "結婚してしまいました。 / けっこんしてしまいました。 / kekkonshiteshimaimashita",
          "捨ててしまいました。 / すててしまいました。 / suteteshimaimashita",
          "破れてしまった / やぶれてしまった / 破れた / 破れてしまいました / yabureteshimatta",
          "落としてしまった / おとしてしまった / 落とした / 落としてしまいました / otoshiteshimatta",
          "売れてしまいました。 / うれてしまいました。 / ureteshimaimashita",
          "まちがえてしまった / 間違えてしまった / まちがえた / 間違えた / machigaeteshimatta"
        ],
        "explanation": "• Cấu trúc「V-てしまいました / V-てしまった」(Bài 29): Diễn tả sự tiếc nuối, lỡ làm một việc ngoài ý muốn.\n• 1): Chọn「結婚します」➔「結婚してしまいました。」(Người tôi từng muốn kết hôn lại đi kết hôn với người khác mất rồi).\n• 2): Chọn「捨てます」➔「捨ててしまいました。」(Lỡ vứt mất vào ngày đổ rác rồi).\n• 3): Chọn「破れます」(trước「んですが」dùng thể thông thường) ➔「破れてしまった」(Túi bị rách mất rồi).\n• 4): Chọn「落とします」(trước「んです」dùng thể thông thường) ➔「落としてしまった」(Tôi lỡ làm rơi ví ở đâu mất rồi).\n• 5): Chọn「売れます」➔「売れてしまいました。」(Có đấy nhưng bán hết mất rồi).\n• 6): Chọn「まちがえます」(trước「んです」dùng thể thông thường) ➔「まちがえてしまった」(Tôi lỡ đi nhầm đường mất rồi).\n(Lưu ý: Từ「折れます」trong khung là phương án dư)."
      }
    ]
  },
  "bai_30": {
    "title": "Bài 30",
    "completed": false,
    "questions": [
      {
        "id": "b30_q1",
        "type": "fill",
        "tag": "Điền trợ từ thích hợp",
        "question": "1. 例：キャッシュカード（は）財布（に）入っています。\n\n1) 授業（____）まえに、予習しておきます。\n\n2) 授業（____）終わったら、復習しておいてください。\n\n3) 予定表（____）来月の予定（____）書いておきます。\n\n4) 池（____）周り（____）桜の木（____）植えてあります。\n\n5) 廊下（____）壁（____）お知らせ（____）はっておきました。\n\n6) 子どもは甘い物が好きですね。ケーキ（____）チョコレート（____）……。",
        "answers": [
          "の / no",
          "が / ga",
          "に / ni",
          "を / o / wo",
          "の / no",
          "に / ni",
          "が / ga",
          "の / no",
          "に / ni",
          "を / o / wo",
          "や / ya",
          "など / nado"
        ],
        "explanation": "• 1):「[Danh từ] + の まえに」(trước khi...) ➔「授業のまえに」(trước giờ học).\n• 2): Chủ ngữ của tự động từ「終わります」dùng「が」➔「授業が終わったら」(sau khi giờ học kết thúc).\n• 3): Điểm đích ghi chữ lên bảng kế hoạch「予定表に」dùng「に」; tân ngữ của tha động từ「書きます」dùng「を」.\n• 4):「池の周り」(xung quanh cái ao) dùng「の」; vị trí trồng cây「周りに」dùng「に」; chủ ngữ của mẫu trạng thái kết quả「〜てあります」dùng「が」.\n• 5):「廊下の壁」(tường ở hành lang) dùng「の」; vị trí dán「壁に」dùng「に」; tân ngữ của tha động từ「はっておきました」dùng「を」.\n• 6): Liệt kê ví dụ tiêu biểu dùng「〜や〜など」(bánh ngọt, sô-cô-la, v.v.)."
      },
      {
        "id": "b30_q2",
        "type": "fill",
        "tag": "Nhìn tranh hoàn thành câu với 〜てあります",
        "question": "2.\n<div style=\"margin: 10px 0 14px 0;\"><img src=\"images/grammar/b30_q2_room.png\" alt=\"Tranh minh họa căn phòng Bài 30\" style=\"max-width: 100%; border-radius: 8px; border: 1px solid rgba(148, 163, 184, 0.3); background: #fff;\" /></div>\n例：本棚に<u>本が並べて</u>あります。\n\n1) 部屋の真ん中に＿＿＿＿＿あります。\n\n2) 本棚の上に＿＿＿＿＿あります。\n\n3) 壁にわたしが好きな歌手の＿＿＿＿＿あります。\n\n4) ポスターの横に＿＿＿＿＿あります。\n\n5) エアコンが＿＿＿＿＿あります。\n\n6) 窓が＿＿＿＿＿あります。",
        "answers": [
          "テーブルが置いて / テーブルがおいて / te-burugaoite",
          "人形が置いて / にんぎょうがおいて / 人形が飾って / にんぎょうがかざって / ningyougaoite / ningyougakazatte",
          "ポスターがはって / ポスターが貼って / posuta-gahatte",
          "カレンダーが掛けて / カレンダーがかかって / カレンダーがはって / カレンダーが貼って / karenda-gakakete / karenda-gahatte",
          "つけて / 付けて / tsukete",
          "閉めて / しめて / shimete"
        ],
        "explanation": "• Cấu trúc Bài 30:「[N] が [Tha động từ て-form] + あります」diễn tả trạng thái kết quả do ai đó có chủ đích làm sẵn từ trước:\n• 例 (Ví dụ): Trên giá sách có xếp sẵn sách ➔「本が並べてあります」.\n• 1): Ở giữa phòng có đặt cái bàn ➔「テーブルが置いてあります」.\n• 2): Trên nóc giá sách có đặt (trang trí) con búp bê ➔「人形が置いてあります」(hoặc「人形が飾ってあります」).\n• 3): Trên tường có dán áp phích ca sĩ mà tôi thích ➔「ポスターがはってあります」.\n• 4): Bên cạnh áp phích có treo cuốn lịch ➔「カレンダーが掛けてあります」(hoặc「カレンダーがはってあります」).\n• 5): Điều hòa đang có gió thổi (được bật sẵn) ➔「エアコンがつけてあります」.\n• 6): Cửa sổ đang đóng (được đóng sẵn vì đang bật điều hòa) ➔「窓が閉めてあります」."
      },
      {
        "id": "b30_q3",
        "type": "fill",
        "tag": "Trả lời câu hỏi vị trí với 〜てあります",
        "question": "3. 例：スキー旅行のお知らせはどこですか。（あそこ・はります）\n…<u>あそこにはってあります。</u>\n\n1) 会議の資料はどこですか。（あの箱・入れます）\n…＿＿＿＿＿＿＿＿＿＿\n\n2) 非常袋はどこですか。（玄関・置きます）\n…＿＿＿＿＿＿＿＿＿＿\n\n3) 松本さんの車はどこですか。（地下の駐車場・止めます）\n…＿＿＿＿＿＿＿＿＿＿\n\n4) カレンダーはどこですか。（ドアの左・掛けます）\n…＿＿＿＿＿＿＿＿＿＿",
        "answers": [
          "あの箱に入れてあります。 / あのはこにいれてあります。 / anohakoniiretearimasu",
          "玄関に置いてあります。 / げんかんにおいてあります。 / genkannioitearimasu",
          "地下の駐車場に止めてあります。 / ちかのちゅうしゃじょうにとめてあります。 / chikanochuushajounitometearimasu",
          "ドアの左に掛けてあります。 / ドアのひだりにかけてあります。 / doanohidarinikaketearimasu"
        ],
        "explanation": "• Trả lời vị trí đồ vật đang được đặt/cất/treo sẵn:「[Địa điểm] に [Tha động từ て-form] + あります」.\n• 1):「あの箱に入れてあります。」(Đã bỏ sẵn vào trong cái hộp kia rồi ạ).\n• 2):「玄関に置いてあります。」(Đã đặt sẵn ở lối vào cửa chính rồi ạ).\n• 3):「地下の駐車場に止めてあります。」(Đã đỗ sẵn ở bãi xe tầng hầm rồi ạ).\n• 4):「ドアの左に掛けてあります。」(Đã treo sẵn ở bên trái cánh cửa rồi ạ)."
      },
      {
        "id": "b30_q4",
        "type": "fill",
        "tag": "Hoàn thành câu chuẩn bị trước với 〜ておきます",
        "question": "4. 例：友達が来るまえに、部屋を<u>掃除して</u>おきます。\n\n1) あした登る山は初めてですから、地図をよく＿＿＿＿＿おきます。\n\n2) あさっての夜IMCの部長と食事しますから、レストランを＿＿＿＿＿おきます。\n\n3) 飲み物はパーティーの時間まで冷蔵庫に＿＿＿＿＿おきます。\n\n4) コップが汚れていますから、＿＿＿＿＿おきます。",
        "answers": [
          "見て / みて / 調べて / しらべて / mite / shirabete",
          "予約して / よやくして / yoyakushite",
          "入れて / いれて / 冷やして / ひやして / irete / hiyashite",
          "洗って / あらって / aratte"
        ],
        "explanation": "• Cấu trúc Bài 30:「V-ておきます」diễn tả việc làm chuẩn bị sẵn trước cho một sự việc sắp tới.\n• 1): Xem kỹ / tìm hiểu kỹ bản đồ trước ➔「見ておきます」(hoặc「調べておきます」).\n• 2): Đặt bàn trước ở nhà hàng ➔「予約しておきます」.\n• 3): Cho sẵn (hoặc làm lạnh sẵn) đồ uống vào tủ lạnh ➔「入れておきます」(hoặc「冷やしておきます」).\n• 4): Rửa sẵn cốc bị bẩn ➔「洗っておきます」."
      },
      {
        "id": "b30_q5",
        "type": "fill",
        "tag": "Hoàn thành câu với 〜ておいてください / 〜ておきましょう",
        "question": "5. 例：部屋はあとでわたしが片づけますから、そのままに<u>して</u>おいてください。\n\n1) はさみやセロテープを使ったら、元の所に＿＿＿＿＿おいてください。\n\n2) 使わない部屋の電気は＿＿＿＿＿おいてください。\n\n3) エアコンがついていますから、窓は＿＿＿＿＿おきましょう。\n\n4) アメリカへ出張するまえに、どんな準備を＿＿＿＿＿おいたらいいですか。",
        "answers": [
          "戻して / もどして / 置いて / おいて / 片づけて / かたづけて / modoshite / oite",
          "消して / けして / keshite",
          "閉めて / しめて / shimete",
          "して / shite"
        ],
        "explanation": "• 1): Dùng kéo và băng dính xong thì hãy để/trả lại chỗ cũ ➔「戻しておいてください」(hoặc「置いておいてください」).\n• 2): Đèn phòng không dùng thì hãy tắt đi ➔「消しておいてください」.\n• 3): Điều hòa đang bật nên hãy đóng cửa sổ lại ➔「閉めておきましょう」.\n• 4): Trước khi đi công tác Mỹ thì nên chuẩn bị những gì trước ➔「どんな準備をしておいたらいいですか」."
      },
      {
        "id": "b30_q6",
        "type": "fill",
        "tag": "Chọn います / あります / おきます và chia thể phù hợp",
        "question": "6.\n<div style=\"background: rgba(15, 23, 42, 0.45); border: 1.5px solid rgba(148, 163, 184, 0.25); border-radius: 10px; padding: 12px 16px; margin-bottom: 16px;\">\n  <div style=\"font-weight: 700; color: #38bdf8; margin-bottom: 8px;\">📋 Từ gợi ý (chọn và chia thể phù hợp):</div>\n  <div style=\"display: flex; flex-wrap: wrap; gap: 8px; font-size: 0.95rem;\">\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">います</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">あります</span>\n    <span style=\"background: rgba(30, 41, 59, 0.7); padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, 0.2);\">おきます</span>\n  </div>\n</div>\n例：テーブルの上にケーキの箱が置いて<u>あります</u>から、冷蔵庫に入れて<u>おいて</u>ください。\n\n1) ごみの日はあしたなんですが、今晩出して＿＿＿＿＿もいいですか。\n\n2) この手紙、切手がはって＿＿＿＿＿から、はってから、出してください。\n\n3) あそこに来週の予定が書いて＿＿＿＿＿から、見て＿＿＿＿＿ください。\n\n4) 試験までにこの本を読んで＿＿＿＿＿なければなりません。\n\n5) 新幹線の時間を調べて＿＿＿＿＿ましょうか。…ええ、お願いします。\n\n6) あそこに止まって＿＿＿＿＿車、だれか乗って＿＿＿＿＿か。\n…いいえ、だれも乗って＿＿＿＿＿",
        "answers": [
          "おいて / oite",
          "ありません / arimasen",
          "あります / arimasu",
          "おいて / oite",
          "おか / oka",
          "おき / oki",
          "いる / iru",
          "います / imasu",
          "いません / いません。 / imasen"
        ],
        "explanation": "• Phân biệt cách dùng「〜ています」(trạng thái hiện tại),「〜てあります」(kết quả hành động có chủ đích),「〜ておきます」(chuẩn bị sẵn):\n• 1): Mang rác ra để sẵn từ tối nay được không?「〜ておいてもいいですか」➔「おいて」.\n• 2): Vế sau nói「はってから、出してください」(hãy dán tem rồi mới gửi) ➔ tức là hiện tại CHƯA dán tem ➔「はってありません」.\n• 3): Lịch tuần tới đã được viết sẵn ở đằng kia「書いてあります」; hãy xem trước đi「見ておいてください」➔「あります」,「おいて」.\n• 4): Phải đọc sẵn trước kỳ thi「読んでおかなければなりません」➔「おか」.\n• 5): Để tôi tra sẵn giờ Shinkansen cho nhé?「調べておきましょうか」➔「おき」.\n• 6): Chiếc xe đang đỗ đằng kia (bổ nghĩa cho danh từ「車」dùng thể thông thường) ➔「止まっている」; có ai đang ngồi trong xe không? ➔「乗っていますか」; không có ai ngồi cả ➔「乗っていません」."
      }
    ]
  },
  "bai_31": {
    "title": "Bài 31",
    "completed": false,
    "questions": [
      {
        "id": "b31_q1",
        "type": "fill",
        "tag": "Chia động từ thể ý chí (意向形) / thể ます",
        "question": "1. Hoàn thành bảng chuyển đổi giữa thể ます và thể ý chí (意向形):\n<table style=\"width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 0.95rem;\">\n  <thead>\n    <tr style=\"background: rgba(30, 41, 59, 0.8);\">\n      <th style=\"border: 1px solid rgba(148,163,184,0.3); padding: 8px; text-align: left;\">Thể ます</th>\n      <th style=\"border: 1px solid rgba(148,163,184,0.3); padding: 8px; text-align: left;\">Thể ý chí (意向形)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">例：休みます</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\"><u>休もう</u></td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">1) 続けます</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">2) （____）</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">戻そう</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">3) 休憩します</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">4) 起きます</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">5) （____）</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">置こう</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">6) 持って来ます</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">7) 残ります</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">8) （____）</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">降りよう</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">9) 使います</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">10) 見つけます</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">11) （____）</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">並べよう</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">12) 選びます</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n    <tr><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">13) 持ちます</td><td style=\"border: 1px solid rgba(148,163,184,0.25); padding: 8px;\">（____）</td></tr>\n  </tbody>\n</table>",
        "answers": [
          "続けよう / つづけよう / tsuzukeyou",
          "戻します / もどします / modoshimasu",
          "休憩しよう / きゅうけいしよう / kyuukeishiyou",
          "起きよう / おきよう / okiyou",
          "置きます / おきます / okimasu",
          "持って来よう / もってこよう / 持ってこよう / mottekoyou",
          "残ろう / のころう / nokorou",
          "降ります / おります / orimasu",
          "使おう / つかおう / tsukaou",
          "見つけよう / みつけよう / mitsukeyou",
          "並べます / ならべます / narabemasu",
          "選ぼう / えらぼう / erabou",
          "持とう / もとう / motou"
        ],
        "explanation": "• Quy tắc chia Thể ý chí (意向形) Bài 31:\n  - Nhóm I: Âm cuối trước「ます」(hàng い) đổi sang hàng お +「う」(VD: 休みます ➔ 休もう; 残ります ➔ 残ろう; 使います ➔ 使おう; 選びます ➔ 選ぼう; 持ちます ➔ 持とう).\n  - Nhóm II: Bỏ「ます」thêm「よう」(VD: 続けます ➔ 続けよう; 起きます ➔ 起きよう; 見つけます ➔ 見つけよう; 並べよう ➔ 並べます; 降りよう ➔ 降ります).\n  - Nhóm III:「します」➔「しよう」(休憩します ➔ 休憩しよう);「来ます」➔「来よう (こよう)」(持って来ます ➔ 持って来よう)."
      },
      {
        "id": "b31_q2",
        "type": "fill",
        "tag": "Chuyển câu lịch sự sang thể thông thường (thể ý chí)",
        "question": "2. 例：疲れましたから、ちょっと休みましょう。→ <u>疲れたから、ちょっと休もう。</u>\n\n1) 時間がありませんから、急ぎましょう。→ ＿＿＿＿＿＿＿＿＿＿\n\n2) おいしいワインをもらいましたから、いっしょに飲みましょう。\n→ ＿＿＿＿＿＿＿＿＿＿\n\n3) カリナさんがまだ来ていませんから、もう少し待ちましょう。\n→ ＿＿＿＿＿＿＿＿＿＿\n\n4) 暑いですから、エアコンをつけておきましょう。\n→ ＿＿＿＿＿＿＿＿＿＿\n\n5) あしたは休みですから、東京スカイツリーに行きませんか。\n→ ＿＿＿＿＿＿＿＿＿＿\n…ええ、行きましょう。→ うん、＿＿＿＿＿＿＿＿＿＿\n\n6) あの喫茶店に入りませんか。→ ＿＿＿＿＿＿＿＿＿＿\n…ええ、そうしましょう。→ うん、＿＿＿＿＿＿＿＿＿＿",
        "answers": [
          "時間がないから、急ごう。 / じかんがないから、いそごう。 / jikanganaikaraisogou",
          "おいしいワインをもらったから、いっしょに飲もう。 / おいしいワインをもらったから、いっしょにのもう。 / oishiiwainwomorattakaraisshoninomou",
          "カリナさんがまだ来ていないから、もう少し待とう。 / カリナさんがまだきていないから、もうすこしまとう。 / karinasangamadakiteinaikaramousukoshimatou",
          "暑いから、エアコンをつけておこう。 / あついから、エアコンをつけておこう。 / atsuikaraeakonwotsuketeokou",
          "あしたは休みだから、東京スカイツリーに行かない？ / あしたは休みだから、東京スカイツリーに行こうか。 / あしたはやすみだから、とうきょうスカイツリーにいかない？ / ashitahayasumidakaratoukyousukaitsuri-niikanai",
          "行こう。 / いこう。 / ikou",
          "あの喫茶店に入らない？ / あの喫茶店に入ろうか。 / あのきっさてんにはいらない？ / anokissatennihairanai",
          "そうしよう。 / soushiyou"
        ],
        "explanation": "• Chuyển câu rủ rê/đề nghị lịch sự sang thể thân mật (thông thường):\n  -「〜ますから」➔「〜から」(Danh từ/Tính từ -な thêm「だ」trước「から」).\n  -「〜ましょう」➔ Thể ý chí「〜よう / 〜おう」.\n  -「〜ませんか」➔「〜ない？」(hoặc「〜ようか」).\n• 1):「時間がありませんから」➔「時間がないから」;「急ぎましょう」➔「急ごう。」\n• 2):「もらいましたから」➔「もらったから」;「飲みましょう」➔「飲もう。」\n• 3):「来ていませんから」➔「来ていないから」;「待ちましょう」➔「待とう。」\n• 4):「暑いですから」➔「暑いから」;「つけておきましょう」➔「つけておこう。」\n• 5):「休みですから」➔「休みだから」;「行きませんか」➔「行かない？」(hoặc「行こうか」);「行きましょう」➔「行こう。」\n• 6):「入りませんか」➔「入らない？」(hoặc「入ろうか」);「そうしましょう」➔「そうしよう。」"
      },
      {
        "id": "b31_q3",
        "type": "fill",
        "tag": "Hoàn thành câu dự định với 〜ようと思っています",
        "question": "3. 例：連休は近くの温泉に<u>行こう</u>と思っています。\n\n1) 会社をやめて、もう一度大学で＿＿＿＿＿と思っています。\n\n2) 今度の休みは子どもを動物園へ＿＿＿＿＿と思っています。\n\n3) 庭があるうちに引っ越ししましたから、犬を＿＿＿＿＿と思っています。\n\n4) ミラーさんにおいしいケーキの作り方を教えてもらいましたから、自分で＿＿＿＿＿と思っています。\n\n5) 先週見に行ったマンションを＿＿＿＿＿と思っています。駅から近いし、家賃も安いですから。",
        "answers": [
          "勉強しよう / べんきょうしよう / benkyoushiyou",
          "連れて行こう / つれていこう / 連れていこう / tsureteikou",
          "飼おう / かおう / kaou",
          "作ろう / つくろう / tsukurou",
          "借りよう / かりよう / 買おう / かおう / kariyou"
        ],
        "explanation": "• Cấu trúc Bài 31:「[Thể ý chí] + と思っています」diễn tả dự định, ý hướng đã có từ trước của bản thân.\n• 1): Học lại ở trường đại học ➔「勉強しよう」.\n• 2): Dẫn con đi sở thú「子どもを動物園へ〜」➔「連れて行こう」.\n• 3): Nuôi chó ở nhà có sân vườn ➔「飼おう」.\n• 4): Tự mình làm bánh ngọt ➔「作ろう」.\n• 5): Thuê căn hộ chung cư (vế sau có「家賃も安いですから」= tiền thuê nhà cũng rẻ) ➔「借りよう」."
      },
      {
        "id": "b31_q4",
        "type": "fill",
        "tag": "Hoàn thành câu dự định với 〜つもりです",
        "question": "4. 例：結婚したら、両親といっしょに住みますか。…いいえ、別々に<u>住む</u>つもりです。\n\n1) これからも今の研究を続けますか。\n…ええ、将来もずっと＿＿＿＿＿つもりです。\n\n2) 来年大学院の試験を受けますか。…いいえ、＿＿＿＿＿つもりです。\n\n3) 大阪まで新幹線で行きますか。…いいえ、車で＿＿＿＿＿つもりです。\n\n4) 夏休みにアルバイトをしますか。\n…いいえ、アルバイトは＿＿＿＿＿つもりです。試験勉強をしなければならないんです。",
        "answers": [
          "続ける / つづける / tsuzukeru",
          "受けない / うけない / ukenai",
          "行く / いく / iku",
          "しない / shinai"
        ],
        "explanation": "• Cấu trúc Bài 31:「[V-る / V-ない] + つもりです」diễn tả dự định, quyết tâm chắc chắn của bản thân.\n• 1): Khẳng định tiếp tục nghiên cứu ➔「続ける」.\n• 2): Phủ định không thi cao học ➔「受けない」.\n• 3): Đi bằng ô tô ➔「行く」.\n• 4): Không làm thêm ➔「しない」."
      },
      {
        "id": "b31_q5",
        "type": "fill",
        "tag": "Hoàn thành câu kế hoạch với 〜予定です",
        "question": "5. 例1：転勤はいつですか。（来年の3月です）…（来年の<u>3月の</u>）予定です。\n例2：飛行機は何時に着きますか。（4時25分に着きます）…（4時25分に<u>着く</u>）予定です。\n\n1) 会議は何時に終わりますか。（4時に終わります）\n…（____）予定です。\n\n2) 結婚式は何時までですか。（2時までです）…（____）予定です。\n\n3) 課長の午後の予定がわかりますか。（支店へ行きます）\n…（____）予定です。\n\n4) 夏休みは何をしますか。（1週間北海道を旅行します）\n…（____）予定です。\n\n5) スキー旅行に行く人は何人ぐらいですか。（50人ぐらいです）\n…（____）予定です。",
        "answers": [
          "4時に終わる / 4じにおわる / 四時に終わる / yojiniowaru",
          "2時までの / 2じまでの / 二時までの / nijimadeno",
          "支店へ行く / してんへいく / shitenheiku",
          "1週間北海道を旅行する / 1しゅうかんほっかいどうをりょこうする / 一週間北海道を旅行する / isshuukanhokkaidouoryokousuru",
          "50人ぐらいの / 50にんぐらいの / gojuuninguraino"
        ],
        "explanation": "• Cấu trúc Bài 31:「[V-る] + 予定です」hoặc「[Danh từ] + の + 予定です」(Dự kiến / theo kế hoạch là...).\n• 1): Động từ「終わります」➔「4時に終わる」.\n• 2): Danh từ + trợ từ「2時までです」➔ thêm「の」➔「2時までの」.\n• 3): Động từ「行きます」➔「支店へ行く」.\n• 4): Động từ「旅行します」➔「1週間北海道を旅行する」.\n• 5): Số lượng/Danh từ「50人ぐらいです」➔ thêm「の」➔「50人ぐらいの」."
      },
      {
        "id": "b31_q6",
        "type": "fill",
        "tag": "Luyện tập tổng hợp まだ〜ていません & 〜つもりです / 予定です / ようと思っています",
        "question": "6. 例：レポートの資料はもう集めましたか。\n…いいえ、まだ<u>集めていません</u>。これから<u>集める</u>つもりです。\n\n1) ＩＭＣの松本さんはもう来ましたか。\n…いいえ、まだ＿＿＿＿＿。3時ごろ＿＿＿＿＿予定です。\n\n2) 結婚についてもう両親に話しましたか。\n…いいえ、まだ＿＿＿＿＿。今度国へ帰ったとき、＿＿＿＿＿つもりです。\n\n3) 林さんにあげるプレゼントはもう決めましたか。\n…いいえ、まだ＿＿＿＿＿。直接林さんに欲しい物を聞いてから、＿＿＿＿＿と思っています。",
        "answers": [
          "来ていません / きていません / kiteimasen",
          "来る / くる / kuru",
          "話していません / はなしていません / hanashiteimasen",
          "話す / はなす / hanasu",
          "決めていません / きめていません / kimeteimasen",
          "決めよう / きめよう / kimeyou"
        ],
        "explanation": "• Trả lời phủ định「まだ〜ていません」(vẫn chưa làm) kết hợp nêu dự định sắp tới:\n• 1): Vẫn chưa đến「来ていません」; dự kiến khoảng 3 giờ sẽ đến「来る予定です」.\n• 2): Vẫn chưa nói「話していません」; dự định khi về nước sẽ nói「話すつもりです」.\n• 3): Vẫn chưa quyết định「決めていません」; định sau khi hỏi trực tiếp Hayashi rồi mới quyết định「決めようと思っています」."
      }
    ]
  }
};

window.JA_GRAMMAR_N4_DATA = JA_GRAMMAR_N4_DATA;
