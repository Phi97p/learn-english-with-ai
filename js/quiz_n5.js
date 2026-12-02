// ========================================================
// JS/QUIZ_N5.JS - Tab Quiz N5 (Tập trung 1 câu hỏi mỗi lần)
// Trả lời -> Bấm Nộp bài -> Hiện ngay đáp án, giải thích ngữ pháp & nguồn Minna N5
// Lưu trạng thái hoàn toàn in-memory (không lưu localStorage)
// ========================================================

const QuizN5Module = (() => {
  let currentLessonId = '';
  let currentIdx = 0;
  const lessonIndexMap = {};
  // { [qid]: { blankValues: string[], blankResults: boolean[], selectedOption: string, submitted: boolean, isCorrect: boolean } }
  let questionStates = {};
  let validationWarning = '';

  let dom = {};

  function getLessons() {
    if (Array.isArray(window.JA_QUIZ_N5_LESSONS) && window.JA_QUIZ_N5_LESSONS.length > 0) {
      return window.JA_QUIZ_N5_LESSONS;
    }
    if (Array.isArray(window.JA_QUIZ_N5_DATA) && window.JA_QUIZ_N5_DATA.length > 0) {
      return [{ id: 'bai_1', title: 'Bài 1', subtitle: 'Quiz N5', questions: window.JA_QUIZ_N5_DATA }];
    }
    return [];
  }

  function getActiveLesson() {
    const lessons = getLessons();
    if (lessons.length === 0) return null;
    const found = lessons.find(l => l.id === currentLessonId);
    if (found) return found;
    currentLessonId = lessons[0].id;
    return lessons[0];
  }

  function getQuestions() {
    const lesson = getActiveLesson();
    return lesson && Array.isArray(lesson.questions) ? lesson.questions : [];
  }

  function initDOM() {
    dom = {
      tabPane: document.getElementById('tab-quiz-n5'),
      counterBadge: document.getElementById('ja-quiz-n5-counter'),
      scoreBadge: document.getElementById('ja-quiz-n5-score'),
      prevBtn: document.getElementById('ja-quiz-n5-prev-btn'),
      nextBtn: document.getElementById('ja-quiz-n5-next-btn'),
      resetAllBtn: document.getElementById('ja-quiz-n5-reset-all-btn'),
      pillsContainer: document.getElementById('ja-quiz-n5-pills'),
      cardContainer: document.getElementById('ja-quiz-n5-card-container'),
      lessonsList: document.getElementById('ja-quiz-n5-lessons-list')
    };
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function toHalfWidth(str) {
    return String(str || '').replace(/[\uff01-\uff5e]/g, ch =>
      String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
    );
  }

  function katakanaToHiragana(str) {
    return String(str || '').replace(/[\u30a1-\u30f6]/g, ch =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
  }

  // Chuyển đổi Romaji phổ thông (Hepburn & Kunrei) sang Hiragana để đối chiếu linh hoạt
  function romajiToHiragana(input) {
    let s = toHalfWidth(input).toLowerCase().trim().replace(/[\s\-'’]/g, '');
    if (!s) return '';

    const table = [
      ['ltsu', 'っ'], ['xtu', 'っ'], ['xtsu', 'っ'],
      ['kya', 'きゃ'], ['kyu', 'きゅ'], ['kyo', 'きょ'],
      ['sha', 'しゃ'], ['shi', 'し'], ['shu', 'しゅ'], ['sho', 'しょ'],
      ['sya', 'しゃ'], ['syu', 'しゅ'], ['syo', 'しょ'],
      ['cha', 'ちゃ'], ['chi', 'ち'], ['chu', 'ちゅ'], ['cho', 'ちょ'],
      ['tya', 'ちゃ'], ['tyu', 'ちゅ'], ['tyo', 'ちょ'],
      ['nya', 'にゃ'], ['nyu', 'にゅ'], ['nyo', 'にょ'],
      ['hya', 'ひゃ'], ['hyu', 'ひゅ'], ['hyo', 'ひょ'],
      ['mya', 'みゃ'], ['myu', 'みゅ'], ['myo', 'みょ'],
      ['rya', 'りゃ'], ['ryu', 'りゅ'], ['ryo', 'りょ'],
      ['gya', 'ぎゃ'], ['gyu', 'ぎゅ'], ['gyo', 'ぎょ'],
      ['jya', 'じゃ'], ['jyu', 'じゅ'], ['jyo', 'じょ'],
      ['zya', 'じゃ'], ['zyu', 'じゅ'], ['zyo', 'じょ'],
      ['bya', 'びゃ'], ['byu', 'びゅ'], ['byo', 'びょ'],
      ['pya', 'ぴゃ'], ['pyu', 'ぴゅ'], ['pyo', 'ぴょ'],
      ['tsu', 'つ'], ['dzu', 'づ'], ['dji', 'ぢ'],
      ['ja', 'じゃ'], ['ju', 'じゅ'], ['jo', 'じょ'],
      ['ka', 'か'], ['ki', 'き'], ['ku', 'く'], ['ke', 'け'], ['ko', 'こ'],
      ['sa', 'さ'], ['si', 'し'], ['su', 'す'], ['se', 'せ'], ['so', 'そ'],
      ['ta', 'た'], ['ti', 'ち'], ['tu', 'つ'], ['te', 'て'], ['to', 'と'],
      ['na', 'な'], ['ni', 'に'], ['nu', 'ぬ'], ['ne', 'ね'], ['no', 'の'],
      ['ha', 'は'], ['hi', 'ひ'], ['hu', 'ふ'], ['fu', 'ふ'], ['he', 'へ'], ['ho', 'ほ'],
      ['ma', 'ま'], ['mi', 'み'], ['mu', 'む'], ['me', 'め'], ['mo', 'も'],
      ['ya', 'や'], ['yu', 'ゆ'], ['yo', 'よ'],
      ['ra', 'ら'], ['ri', 'り'], ['ru', 'る'], ['re', 'れ'], ['ro', 'ろ'],
      ['wa', 'わ'], ['wi', 'うぃ'], ['we', 'うぇ'], ['wo', 'を'],
      ['ga', 'が'], ['gi', 'ぎ'], ['gu', 'ぐ'], ['ge', 'げ'], ['go', 'ご'],
      ['za', 'ざ'], ['zi', 'じ'], ['ji', 'じ'], ['zu', 'ず'], ['ze', 'ぜ'], ['zo', 'ぞ'],
      ['da', 'だ'], ['di', 'ぢ'], ['du', 'づ'], ['de', 'で'], ['do', 'ど'],
      ['ba', 'ば'], ['bi', 'び'], ['bu', 'ぶ'], ['be', 'べ'], ['bo', 'ぼ'],
      ['pa', 'ぱ'], ['pi', 'ぴ'], ['pu', 'ぷ'], ['pe', 'ぺ'], ['po', 'ぽ'],
      ['nn', 'ん'],
      ['a', 'あ'], ['i', 'い'], ['u', 'う'], ['e', 'え'], ['o', 'お']
    ];

    let out = '';
    let i = 0;
    while (i < s.length) {
      // Âm ngắt (sokuon): hai phụ âm giống nhau liên tiếp (trừ n)
      if (
        i + 1 < s.length &&
        s[i] === s[i + 1] &&
        /[bcdfghjklmpqrstvwxyz]/.test(s[i]) &&
        s[i] !== 'n'
      ) {
        out += 'っ';
        i += 1;
        continue;
      }

      // Trường hợp 'n' đứng trước phụ âm (không phải y/n/nguyên âm) hoặc cuối từ
      if (s[i] === 'n') {
        const next = s[i + 1];
        if (!next || (!'aiueoyn'.includes(next))) {
          out += 'ん';
          i += 1;
          continue;
        }
      }

      let matched = false;
      for (const [rom, kana] of table) {
        if (s.startsWith(rom, i)) {
          out += kana;
          i += rom.length;
          matched = true;
          break;
        }
      }
      if (!matched) {
        out += s[i];
        i += 1;
      }
    }
    return out;
  }

  function normalizeForCompare(str) {
    let s = toHalfWidth(str).trim().toLowerCase();
    s = s.replace(/[\s\.\,\?\!、。・\(\)（）\[\]「」『』]/g, '');
    s = katakanaToHiragana(s);
    return s;
  }

  function getQuestionState(q) {
    if (!q) return null;
    if (!questionStates[q.id]) {
      questionStates[q.id] = {
        blankValues: [],
        selectedOption: '',
        submitted: false,
        isCorrect: false
      };
    }
    return questionStates[q.id];
  }

  // Tách câu hỏi theo các vị trí chỗ trống: (   ), ( ), （　）, （____）, ____
  function splitQuestionBlanks(questionText) {
    const regex = /(?:\(\s*_*\s*\)|（[\s\u3000_]*）|_{2,})/g;
    const parts = [];
    let lastIndex = 0;
    let match;
    let blankCount = 0;
    while ((match = regex.exec(questionText)) !== null) {
      parts.push(questionText.slice(lastIndex, match.index));
      parts.push({ blankIndex: blankCount++ });
      lastIndex = regex.lastIndex;
    }
    parts.push(questionText.slice(lastIndex));
    return { parts, blankCount };
  }

  function checkSingleBlankAnswer(userInput, acceptedAnswers = [], acceptedRomaji = []) {
    const rawUser = String(userInput || '').trim();
    if (!rawUser) return false;

    const normUser = normalizeForCompare(rawUser);
    const kanaFromRomaji = /^[a-zA-Z\s\-'’]+$/.test(toHalfWidth(rawUser))
      ? normalizeForCompare(romajiToHiragana(rawUser))
      : '';

    const candidateUserForms = [normUser];
    if (kanaFromRomaji) candidateUserForms.push(kanaFromRomaji);

    // Cho phép AppCore chuẩn hóa Kanji -> Hiragana nếu có
    if (window.AppCore && typeof window.AppCore.normalizeJapanese === 'function') {
      const coreNorm = window.AppCore.normalizeJapanese(rawUser);
      if (coreNorm) candidateUserForms.push(coreNorm);
    }

    // Kiểm tra với danh sách đáp án Romaji được khai báo (hỗ trợ trường hợp wa/ha, e/he, o/wo...)
    for (const rAns of acceptedRomaji) {
      if (normalizeForCompare(rAns) === normUser) return true;
    }

    // Kiểm tra với danh sách đáp án tiếng Nhật
    for (const ans of acceptedAnswers) {
      const normAns = normalizeForCompare(ans);
      if (candidateUserForms.includes(normAns)) return true;

      if (window.AppCore && typeof window.AppCore.normalizeJapanese === 'function') {
        const coreAns = window.AppCore.normalizeJapanese(ans);
        if (coreAns && candidateUserForms.includes(coreAns)) return true;
      }
    }

    return false;
  }

  function evaluateQuestion(q, st) {
    if (!q || !st) return false;

    if (q.type === 'choice' && Array.isArray(q.options)) {
      const normSel = normalizeForCompare(st.selectedOption);
      const accepted = Array.isArray(q.answers) ? q.answers : [q.answer];
      return accepted.some(a => normalizeForCompare(a) === normSel);
    }

    const { blankCount } = splitQuestionBlanks(q.question || '');
    const count = Math.max(1, blankCount);

    // Hỗ trợ 1 chỗ trống (mảng nhiều đáp án chấp nhận) hoặc nhiều chỗ trống (mảng lồng hoặc theo index)
    if (count === 1) {
      const userVal = st.blankValues[0] || '';
      const accepted = Array.isArray(q.answers) ? q.answers : (q.answer ? [q.answer] : []);
      const acceptedRo = Array.isArray(q.romajiAnswers) ? q.romajiAnswers : (q.romajiAnswer ? [q.romajiAnswer] : []);
      return checkSingleBlankAnswer(userVal, accepted, acceptedRo);
    }

    for (let i = 0; i < count; i++) {
      const userVal = st.blankValues[i] || '';
      const rawAns = Array.isArray(q.answers) ? q.answers[i] : '';
      const accepted = Array.isArray(rawAns) ? rawAns : String(rawAns || '').split('/').map(s => s.trim()).filter(Boolean);
      const rawRo = Array.isArray(q.romajiAnswers) ? q.romajiAnswers[i] : '';
      const acceptedRo = Array.isArray(rawRo) ? rawRo : String(rawRo || '').split('/').map(s => s.trim()).filter(Boolean);
      const blankOk = checkSingleBlankAnswer(userVal, accepted, acceptedRo);
      if (!Array.isArray(st.blankResults)) st.blankResults = [];
      st.blankResults[i] = blankOk;
      if (!blankOk) {
        return false;
      }
    }
    return true;
  }

  function evaluateAllBlanks(q, st) {
    if (!q || !st) return false;
    if (q.type === 'choice' && Array.isArray(q.options)) {
      return evaluateQuestion(q, st);
    }
    const { blankCount } = splitQuestionBlanks(q.question || '');
    const count = Math.max(1, blankCount);
    st.blankResults = [];
    if (count === 1) {
      const ok = evaluateQuestion(q, st);
      st.blankResults[0] = ok;
      return ok;
    }
    let allOk = true;
    for (let i = 0; i < count; i++) {
      const userVal = st.blankValues[i] || '';
      const rawAns = Array.isArray(q.answers) ? q.answers[i] : '';
      const accepted = Array.isArray(rawAns) ? rawAns : String(rawAns || '').split('/').map(s => s.trim()).filter(Boolean);
      const rawRo = Array.isArray(q.romajiAnswers) ? q.romajiAnswers[i] : '';
      const acceptedRo = Array.isArray(rawRo) ? rawRo : String(rawRo || '').split('/').map(s => s.trim()).filter(Boolean);
      const blankOk = checkSingleBlankAnswer(userVal, accepted, acceptedRo);
      st.blankResults[i] = blankOk;
      if (!blankOk) allOk = false;
    }
    return allOk;
  }

  function formatAnswerDisplay(q, effectiveBlanks) {
    if (q.type === 'choice' || effectiveBlanks <= 1) {
      const mainList = Array.isArray(q.answers)
        ? q.answers.map(a => Array.isArray(a) ? a.join(' / ') : a)
        : [q.answer || ''];
      const roList = Array.isArray(q.romajiAnswers)
        ? q.romajiAnswers.map(r => Array.isArray(r) ? r.join(' / ') : r)
        : [];
      return {
        main: mainList.join(' / '),
        romaji: roList.join(' / ')
      };
    }

    const parts = [];
    for (let i = 0; i < effectiveBlanks; i++) {
      const rawAns = Array.isArray(q.answers) ? q.answers[i] : '';
      const ansText = Array.isArray(rawAns) ? rawAns.join(' / ') : (rawAns || '');
      const rawRo = Array.isArray(q.romajiAnswers) ? q.romajiAnswers[i] : '';
      const roText = Array.isArray(rawRo) ? rawRo.join(' / ') : (rawRo || '');
      parts.push(`(${i + 1}) ${ansText}${roText ? ` (${roText})` : ''}`);
    }
    return {
      main: parts.join('  •  '),
      romaji: ''
    };
  }

  function formatExplanationHtml(text) {
    if (!text) return '';
    return escapeHtml(text)
      .replace(/「([^」]+)」/g, '<span class="quiz-n5-jp-highlight">「$1」</span>')
      .replace(/\n/g, '<br>');
  }

  function updateHeaderStats() {
    const questions = getQuestions();
    const total = questions.length;
    if (dom.counterBadge) {
      dom.counterBadge.textContent = total > 0 ? `Câu ${currentIdx + 1} / ${total}` : 'Chưa có câu hỏi';
    }

    const submittedList = questions.filter(q => questionStates[q.id]?.submitted);
    const correctCount = submittedList.filter(q => questionStates[q.id]?.isCorrect).length;
    if (dom.scoreBadge) {
      dom.scoreBadge.textContent = `✅ Đúng: ${correctCount} / ${submittedList.length} đã nộp`;
    }

    if (dom.prevBtn) {
      dom.prevBtn.disabled = total <= 1 || currentIdx <= 0;
    }
    if (dom.nextBtn) {
      dom.nextBtn.disabled = total <= 1 || currentIdx >= total - 1;
    }

    if (dom.pillsContainer) {
      if (total <= 1) {
        dom.pillsContainer.style.display = 'none';
        dom.pillsContainer.innerHTML = '';
      } else {
        dom.pillsContainer.style.display = 'flex';
        dom.pillsContainer.innerHTML = questions.map((q, idx) => {
          const st = questionStates[q.id];
          let cls = 'quiz-n5-pill';
          if (idx === currentIdx) cls += ' active';
          if (st?.submitted) {
            cls += st.isCorrect ? ' pill-correct' : ' pill-wrong';
          }
          return `<button type="button" class="${cls}" data-idx="${idx}" title="Chuyển tới câu ${idx + 1}">${idx + 1}</button>`;
        }).join('');

        dom.pillsContainer.querySelectorAll('.quiz-n5-pill').forEach(btn => {
          btn.addEventListener('click', () => {
            validationWarning = '';
            currentIdx = parseInt(btn.dataset.idx, 10);
            lessonIndexMap[currentLessonId] = currentIdx;
            render();
          });
        });
      }
    }
  }

  function renderCurrentCard() {
    if (!dom.cardContainer) return;
    const questions = getQuestions();

    if (questions.length === 0) {
      dom.cardContainer.innerHTML = `
        <div class="quiz-n5-empty">
          <div class="quiz-n5-empty-icon">📭</div>
          <h3>Chưa có câu hỏi Quiz N5</h3>
          <p>Hãy gửi câu hỏi để nạp vào <code>japanese_data/quiz_n5_data.js</code> nhé!</p>
        </div>
      `;
      return;
    }

    if (currentIdx < 0) currentIdx = 0;
    if (currentIdx >= questions.length) currentIdx = questions.length - 1;

    const q = questions[currentIdx];
    const st = getQuestionState(q);
    const isChoice = q.type === 'choice' && Array.isArray(q.options);
    const { parts, blankCount } = splitQuestionBlanks(q.question || '');
    const effectiveBlanks = isChoice ? 0 : Math.max(1, blankCount);

    // Render phần thân câu hỏi
    let promptHtml = '';
    if (!isChoice && blankCount > 0) {
      promptHtml = parts.map(part => {
        if (typeof part === 'string') {
          return `<span>${escapeHtml(part)}</span>`;
        }
        const bIdx = part.blankIndex;
        const val = st.blankValues[bIdx] || '';
        let stateClass = '';
        if (st.submitted) {
          const blankOk = Array.isArray(st.blankResults) && typeof st.blankResults[bIdx] === 'boolean'
            ? st.blankResults[bIdx]
            : st.isCorrect;
          stateClass = blankOk ? 'is-correct' : 'is-wrong';
        }
        return `<span class="quiz-n5-blank-wrap">
          <span class="quiz-n5-paren">(</span>
          <input
            type="text"
            class="quiz-n5-inline-input ${stateClass}"
            data-blank-idx="${bIdx}"
            value="${escapeHtml(val)}"
            placeholder="..."
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            ${st.submitted ? 'disabled' : ''}
            aria-label="Nhập câu trả lời vào chỗ trống ${bIdx + 1}"
          />
          <span class="quiz-n5-paren">)</span>
        </span>`;
      }).join('');
    } else {
      promptHtml = `<span>${escapeHtml(q.question || '')}</span>`;
    }

    // Nếu là dạng điền nhưng câu hỏi không có ngoặc chỗ trống
    let extraInputHtml = '';
    if (!isChoice && blankCount === 0) {
      const val = st.blankValues[0] || '';
      let stateClass = '';
      if (st.submitted) {
        stateClass = st.isCorrect ? 'is-correct' : 'is-wrong';
      }
      extraInputHtml = `
        <div class="quiz-n5-standalone-input-wrap">
          <input
            type="text"
            class="quiz-n5-standalone-input ${stateClass}"
            data-blank-idx="0"
            value="${escapeHtml(val)}"
            placeholder="Nhập đáp án của bạn (Hiragana / Kanji / Romaji)..."
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            ${st.submitted ? 'disabled' : ''}
          />
        </div>
      `;
    }

    // Nếu là dạng trắc nghiệm (A, B, C, D)
    let optionsHtml = '';
    if (isChoice) {
      const accepted = Array.isArray(q.answers) ? q.answers : [q.answer];
      optionsHtml = `
        <div class="quiz-n5-options-grid">
          ${q.options.map((opt, idx) => {
            const optKey = typeof opt === 'object' ? opt.key : String.fromCharCode(65 + idx);
            const optText = typeof opt === 'object' ? opt.text : opt;
            const isSelected = st.selectedOption === optKey;
            const isRightOpt = accepted.some(a => normalizeForCompare(a) === normalizeForCompare(optKey));
            let cls = 'quiz-n5-option-btn';
            if (isSelected) cls += ' selected';
            if (st.submitted) {
              if (isRightOpt) cls += ' opt-correct';
              else if (isSelected && !isRightOpt) cls += ' opt-wrong';
            }
            return `
              <button type="button" class="${cls}" data-opt-key="${escapeHtml(optKey)}" ${st.submitted ? 'disabled' : ''}>
                <span class="quiz-n5-opt-key">${escapeHtml(optKey)}</span>
                <span class="quiz-n5-opt-text">${escapeHtml(optText)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    // Đáp án hiển thị khi đã nộp
    const formattedAns = formatAnswerDisplay(q, effectiveBlanks);
    const mainAnswerText = formattedAns.main;
    const romajiAnswerText = formattedAns.romaji;
    const userDisplayText = isChoice
      ? (st.selectedOption || '(Trống)')
      : ((st.blankValues.slice(0, effectiveBlanks).join(' / ')) || '(Trống)');

    const resultHtml = st.submitted ? `
      <div class="quiz-n5-result-panel ${st.isCorrect ? 'result-correct' : 'result-wrong'}">
        <div class="quiz-n5-result-banner">
          <div class="quiz-n5-result-status">
            ${st.isCorrect
              ? '✅ Chính xác! Làm tốt lắm!'
              : '❌ Chưa chính xác — Hãy xem đáp án & giải thích bên dưới nhé!'}
          </div>
          <div class="quiz-n5-answer-compare">
            ${!st.isCorrect ? `<span class="quiz-n5-user-ans">Bạn trả lời: <strong>${escapeHtml(userDisplayText)}</strong></span>` : ''}
            <span class="quiz-n5-correct-ans">
              Đáp án đúng: <strong>${escapeHtml(mainAnswerText)}</strong>${romajiAnswerText ? ` <span class="quiz-n5-romaji-pill">(${escapeHtml(romajiAnswerText)})</span>` : ''}
            </span>
          </div>
        </div>

        ${q.fullSentence ? `
          <div class="quiz-n5-full-sentence-box">
            <div class="quiz-n5-sentence-top">
              <div class="quiz-n5-sentence-ja">${escapeHtml(q.fullSentence)}</div>
              <button type="button" class="quiz-n5-speak-btn" id="ja-quiz-n5-speak-btn" title="Nghe phát âm câu hoàn chỉnh">
                🔊 Nghe câu
              </button>
            </div>
            ${q.romaji ? `<div class="quiz-n5-sentence-romaji phonetic-text">Romaji: ${escapeHtml(q.romaji)}</div>` : ''}
            ${q.meaning ? `<div class="quiz-n5-sentence-meaning">👉 Nghĩa: ${escapeHtml(q.meaning)}</div>` : ''}
          </div>
        ` : ''}

        ${q.explanation ? `
          <div class="quiz-n5-explanation-box">
            <div class="quiz-n5-explanation-title">📖 Giải thích ngữ pháp</div>
            <div class="quiz-n5-explanation-body">${formatExplanationHtml(q.explanation)}</div>
          </div>
        ` : ''}

        ${q.source ? `
          <div class="quiz-n5-source-badge">
            <span>📚 Nguồn:</span>
            <strong>${escapeHtml(q.source)}</strong>
          </div>
        ` : ''}
      </div>
    ` : '';

    const activeLesson = getActiveLesson();

    dom.cardContainer.innerHTML = `
      <div class="quiz-n5-card">
        <div class="quiz-n5-card-header">
          <span class="quiz-n5-q-badge">${activeLesson ? `${escapeHtml(activeLesson.title.toUpperCase())} • ` : ''}CÂU HỎI ${currentIdx + 1}</span>
          ${q.category ? `<span class="quiz-n5-cat-badge">${escapeHtml(q.category)}</span>` : ''}
        </div>

        <div class="quiz-n5-question-prompt">
          ${promptHtml}
        </div>

        ${extraInputHtml}
        ${optionsHtml}

        ${!st.submitted ? `
          <div class="quiz-n5-hint">
            💡 Gợi ý: Có thể nhập <strong>Hiragana</strong> (vd: <code>に</code>) hoặc <strong>Romaji</strong> (vd: <code>ni</code>) rồi bấm <strong>Nộp bài</strong> (hoặc nhấn <code>Enter</code>).
          </div>
        ` : ''}

        ${validationWarning ? `
          <div class="quiz-n5-warning">${escapeHtml(validationWarning)}</div>
        ` : ''}

        <div class="quiz-n5-actions">
          ${!st.submitted ? `
            <button type="button" class="quiz-n5-submit-btn" id="ja-quiz-n5-submit-btn">
              🎯 Nộp bài
            </button>
          ` : `
            <button type="button" class="quiz-n5-retry-btn" id="ja-quiz-n5-retry-btn">
              🔄 Làm lại câu này
            </button>
            ${currentIdx < questions.length - 1 ? `
              <button type="button" class="quiz-n5-next-inline-btn" id="ja-quiz-n5-next-inline-btn">
                Câu tiếp theo ▶
              </button>
            ` : ''}
          `}
        </div>

        ${resultHtml}
      </div>
    `;

    bindCardEvents(q, st, effectiveBlanks);
  }

  function handleSubmit(q) {
    const st = getQuestionState(q);
    if (!q || !st || st.submitted) return;

    const isChoice = q.type === 'choice' && Array.isArray(q.options);
    if (isChoice) {
      if (!st.selectedOption) {
        validationWarning = '⚠️ Vui lòng chọn một đáp án trước khi nộp bài!';
        renderCurrentCard();
        return;
      }
    } else {
      const { blankCount } = splitQuestionBlanks(q.question || '');
      const count = Math.max(1, blankCount);
      const hasEmpty = Array.from({ length: count }).some((_, i) => !String(st.blankValues[i] || '').trim());
      if (hasEmpty) {
        validationWarning = '⚠️ Vui lòng nhập câu trả lời vào ô trống trước khi nộp bài!';
        renderCurrentCard();
        const firstEmpty = dom.cardContainer.querySelector('.quiz-n5-inline-input, .quiz-n5-standalone-input');
        if (firstEmpty) firstEmpty.focus();
        return;
      }
    }

    validationWarning = '';
    st.submitted = true;
    st.isCorrect = evaluateAllBlanks(q, st);
    render();
  }

  function bindCardEvents(q, st, effectiveBlanks) {
    // Input events
    const inputs = Array.from(
      dom.cardContainer.querySelectorAll('.quiz-n5-inline-input, .quiz-n5-standalone-input')
    );

    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (st.submitted) return;
        const bIdx = parseInt(input.dataset.blankIdx, 10) || 0;
        st.blankValues[bIdx] = input.value;
        if (validationWarning) {
          validationWarning = '';
          const warnEl = dom.cardContainer.querySelector('.quiz-n5-warning');
          if (warnEl) warnEl.remove();
        }
      });

      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!st.submitted) {
            const nextInput = inputs[inputs.indexOf(input) + 1];
            if (nextInput && !String(nextInput.value || '').trim()) {
              nextInput.focus();
            } else {
              handleSubmit(q);
            }
          }
        }
      });
    });

    // Tự động focus vào ô trống đầu tiên nếu câu chưa nộp
    if (!st.submitted && inputs.length > 0 && effectiveBlanks >= 1) {
      setTimeout(() => {
        const activeTab = document.getElementById('tab-quiz-n5');
        if (activeTab && activeTab.classList.contains('active')) {
          inputs[0].focus();
        }
      }, 40);
    }

    // Multiple-choice option buttons
    const optBtns = dom.cardContainer.querySelectorAll('.quiz-n5-option-btn');
    optBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (st.submitted) return;
        st.selectedOption = btn.dataset.optKey || '';
        validationWarning = '';
        renderCurrentCard();
      });
    });

    // Submit button
    const submitBtn = document.getElementById('ja-quiz-n5-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => handleSubmit(q));
    }

    // Retry current question button
    const retryBtn = document.getElementById('ja-quiz-n5-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        validationWarning = '';
        questionStates[q.id] = {
          blankValues: [],
          selectedOption: '',
          submitted: false,
          isCorrect: false
        };
        render();
      });
    }

    // Next question button inside result actions
    const nextInlineBtn = document.getElementById('ja-quiz-n5-next-inline-btn');
    if (nextInlineBtn) {
      nextInlineBtn.addEventListener('click', () => {
        const questions = getQuestions();
        if (currentIdx < questions.length - 1) {
          validationWarning = '';
          currentIdx++;
          lessonIndexMap[currentLessonId] = currentIdx;
          render();
        }
      });
    }

    // Speak full sentence button
    const speakBtn = document.getElementById('ja-quiz-n5-speak-btn');
    if (speakBtn && q.fullSentence) {
      speakBtn.addEventListener('click', () => {
        if (window.AppCore && typeof window.AppCore.speakJa === 'function') {
          window.AppCore.speakJa(q.fullSentence);
        }
      });
    }
  }

  function renderLessonButtons() {
    if (!dom.lessonsList) return;
    const lessons = getLessons();
    const activeLesson = getActiveLesson();

    if (lessons.length === 0) {
      dom.lessonsList.innerHTML = '<div class="quiz-n5-lessons-empty">Chưa có bài học nào</div>';
      return;
    }

    dom.lessonsList.innerHTML = lessons.map(lesson => {
      const qList = Array.isArray(lesson.questions) ? lesson.questions : [];
      const total = qList.length;
      const submittedCount = qList.filter(q => questionStates[q.id]?.submitted).length;
      const correctCount = qList.filter(q => questionStates[q.id]?.isCorrect).length;
      const isActive = activeLesson && activeLesson.id === lesson.id;

      return `
        <button
          type="button"
          class="quiz-n5-lesson-btn${isActive ? ' active' : ''}"
          data-lesson-id="${escapeHtml(lesson.id)}"
        >
          <div class="quiz-n5-lesson-btn-top">
            <span class="quiz-n5-lesson-name">${escapeHtml(lesson.title)}</span>
            <span class="quiz-n5-lesson-count">${total} câu</span>
          </div>
          ${lesson.subtitle ? `<div class="quiz-n5-lesson-sub">${escapeHtml(lesson.subtitle)}</div>` : ''}
          <div class="quiz-n5-lesson-progress">
            ${submittedCount > 0 ? `✅ Đúng ${correctCount}/${submittedCount}` : 'Chưa làm'}
          </div>
        </button>
      `;
    }).join('');

    dom.lessonsList.querySelectorAll('.quiz-n5-lesson-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextLessonId = btn.dataset.lessonId || '';
        if (!nextLessonId || nextLessonId === currentLessonId) return;
        lessonIndexMap[currentLessonId] = currentIdx;
        currentLessonId = nextLessonId;
        currentIdx = lessonIndexMap[currentLessonId] || 0;
        validationWarning = '';
        render();
      });
    });
  }

  function render() {
    renderLessonButtons();
    updateHeaderStats();
    renderCurrentCard();
  }

  function init() {
    initDOM();

    if (dom.prevBtn) {
      dom.prevBtn.addEventListener('click', () => {
        if (currentIdx > 0) {
          validationWarning = '';
          currentIdx--;
          lessonIndexMap[currentLessonId] = currentIdx;
          render();
        }
      });
    }

    if (dom.nextBtn) {
      dom.nextBtn.addEventListener('click', () => {
        const questions = getQuestions();
        if (currentIdx < questions.length - 1) {
          validationWarning = '';
          currentIdx++;
          lessonIndexMap[currentLessonId] = currentIdx;
          render();
        }
      });
    }

    if (dom.resetAllBtn) {
      dom.resetAllBtn.addEventListener('click', () => {
        getQuestions().forEach(q => {
          delete questionStates[q.id];
        });
        validationWarning = '';
        currentIdx = 0;
        lessonIndexMap[currentLessonId] = 0;
        render();
      });
    }

    render();
  }

  return {
    init,
    render
  };
})();

window.QuizN5Module = QuizN5Module;
