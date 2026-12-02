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
  }
};

window.JA_GRAMMAR_N4_DATA = JA_GRAMMAR_N4_DATA;
