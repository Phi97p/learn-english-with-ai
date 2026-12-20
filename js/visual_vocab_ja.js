// ========================================================
// JS/VISUAL_VOCAB_JA.JS - Học Từ Vựng Tiếng Nhật Bằng Hình Ảnh
// Trạng thái học ("Đã thuộc" & điểm quiz) chỉ lưu in-memory trong phiên
// Không ghi dữ liệu vào localStorage
// ========================================================

const VisualVocabJaModule = (() => {
  let currentDeckKey = 'demo_1';
  let currentIdx = 0;
  let mode = 'flashcard'; // 'flashcard' | 'quiz'
  let revealState = true; // hiện chữ Nhật & nghĩa hay ẩn để tự nhớ
  let showRomaji = true;

  // In-memory state (reset khi tải lại trang)
  const masteredSet = new Set(); // key: `${deckKey}#${item.id}`

  // Quiz state (in-memory)
  let quizOrder = [];
  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizFinished = false;
  let quizChoices = [];

  // DOM refs
  let dom = {};

  function getDeckKeys() {
    if (typeof JA_VISUAL_VOCAB_DATA === 'undefined' || !JA_VISUAL_VOCAB_DATA) return [];
    return Object.keys(JA_VISUAL_VOCAB_DATA);
  }

  function getCurrentDeck() {
    if (typeof JA_VISUAL_VOCAB_DATA === 'undefined' || !JA_VISUAL_VOCAB_DATA) return null;
    return JA_VISUAL_VOCAB_DATA[currentDeckKey] || null;
  }

  function getWords() {
    const deck = getCurrentDeck();
    return deck && Array.isArray(deck.words) ? deck.words : [];
  }

  function isMastered(item) {
    if (!item) return false;
    return masteredSet.has(`${currentDeckKey}#${item.id}`);
  }

  function getMasteredCount() {
    return getWords().filter(w => isMastered(w)).length;
  }

  function speakText(text) {
    if (!text) return;
    if (typeof AppCore !== 'undefined' && typeof AppCore.speakJa === 'function') {
      AppCore.speakJa(text);
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP';
      window.speechSynthesis.speak(u);
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function initDOM() {
    dom = {
      deckSelect: document.getElementById('vv-deck-select'),
      modeFlashcardBtn: document.getElementById('vv-mode-flashcard-btn'),
      modeQuizBtn: document.getElementById('vv-mode-quiz-btn'),
      progressBadge: document.getElementById('vv-progress-badge'),
      flashcardView: document.getElementById('vv-flashcard-view'),
      quizView: document.getElementById('vv-quiz-view'),

      // Flashcard elements
      cardCategory: document.getElementById('vv-card-category'),
      cardCounter: document.getElementById('vv-card-counter'),
      cardImage: document.getElementById('vv-card-image'),
      cardImageCaption: document.getElementById('vv-card-image-caption'),
      wordJa: document.getElementById('vv-word-ja'),
      wordHiragana: document.getElementById('vv-word-hiragana'),
      wordRomaji: document.getElementById('vv-word-romaji'),
      wordVi: document.getElementById('vv-word-vi'),
      tipBox: document.getElementById('vv-tip-box'),
      exampleBox: document.getElementById('vv-example-box'),
      exampleJa: document.getElementById('vv-example-ja'),
      exampleSub: document.getElementById('vv-example-sub'),
      exampleVi: document.getElementById('vv-example-vi'),
      infoPanel: document.getElementById('vv-info-panel'),
      hiddenHint: document.getElementById('vv-hidden-hint'),

      prevBtn: document.getElementById('vv-prev-btn'),
      nextBtn: document.getElementById('vv-next-btn'),
      shuffleBtn: document.getElementById('vv-shuffle-btn'),
      listenBtn: document.getElementById('vv-listen-btn'),
      listenExampleBtn: document.getElementById('vv-listen-example-btn'),
      revealBtn: document.getElementById('vv-reveal-btn'),
      masteredBtn: document.getElementById('vv-mastered-btn'),
      romajiToggleBtn: document.getElementById('vv-romaji-toggle-btn'),
      thumbStrip: document.getElementById('vv-thumb-strip'),

      // Quiz elements
      quizCounter: document.getElementById('vv-quiz-counter'),
      quizScore: document.getElementById('vv-quiz-score'),
      quizImage: document.getElementById('vv-quiz-image'),
      quizOptions: document.getElementById('vv-quiz-options'),
      quizFeedback: document.getElementById('vv-quiz-feedback'),
      quizNextBtn: document.getElementById('vv-quiz-next-btn'),
      quizRestartBtn: document.getElementById('vv-quiz-restart-btn'),
      quizListenBtn: document.getElementById('vv-quiz-listen-btn'),
      quizCard: document.getElementById('vv-quiz-card'),
      quizResult: document.getElementById('vv-quiz-result'),
      quizResultScore: document.getElementById('vv-quiz-result-score'),
      quizResultRetryBtn: document.getElementById('vv-quiz-result-retry-btn')
    };
  }

  function renderDeckSelect() {
    if (!dom.deckSelect) return;
    const keys = getDeckKeys();
    dom.deckSelect.innerHTML = '';
    keys.forEach(key => {
      const deck = JA_VISUAL_VOCAB_DATA[key];
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = `${deck.title} (${(deck.words || []).length} từ)`;
      dom.deckSelect.appendChild(opt);
    });
    if (keys.length > 0 && !keys.includes(currentDeckKey)) {
      currentDeckKey = keys[0];
    }
    dom.deckSelect.value = currentDeckKey;
  }

  function updateProgressBadge() {
    const words = getWords();
    const mastered = getMasteredCount();
    if (dom.progressBadge) {
      dom.progressBadge.textContent = `✅ Đã thuộc: ${mastered} / ${words.length}`;
    }
  }

  function renderThumbStrip() {
    if (!dom.thumbStrip) return;
    const words = getWords();
    dom.thumbStrip.innerHTML = '';
    words.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vv-thumb-btn';
      if (idx === currentIdx) btn.classList.add('active');
      if (isMastered(item)) btn.classList.add('mastered');
      btn.title = revealState ? `${item.word} — ${item.vi}` : `Từ #${idx + 1}`;
      btn.innerHTML = `
        <img src="${item.image}" alt="${item.id}" loading="lazy">
        <span class="vv-thumb-label">${idx + 1}${isMastered(item) ? ' ✓' : ''}</span>
      `;
      btn.addEventListener('click', () => {
        currentIdx = idx;
        renderFlashcard();
      });
      dom.thumbStrip.appendChild(btn);
    });
  }

  function renderFlashcard() {
    const words = getWords();
    updateProgressBadge();
    if (words.length === 0) return;

    if (currentIdx >= words.length) currentIdx = 0;
    if (currentIdx < 0) currentIdx = words.length - 1;

    const item = words[currentIdx];

    if (dom.cardCategory) dom.cardCategory.textContent = item.category || 'Từ vựng';
    if (dom.cardCounter) dom.cardCounter.textContent = `${currentIdx + 1} / ${words.length}`;
    if (dom.cardImage) {
      dom.cardImage.src = item.image;
      dom.cardImage.alt = revealState ? `${item.word} - ${item.vi}` : 'Hình minh họa từ vựng';
    }
    if (dom.cardImageCaption) {
      dom.cardImageCaption.textContent = revealState ? item.vi : 'Nhìn ảnh và đoán từ tiếng Nhật...';
    }

    if (dom.wordJa) dom.wordJa.textContent = item.word || '';
    if (dom.wordHiragana) dom.wordHiragana.textContent = item.hiragana || '';
    if (dom.wordRomaji) {
      dom.wordRomaji.textContent = item.romaji || '';
      dom.wordRomaji.style.display = showRomaji ? 'inline-block' : 'none';
    }
    if (dom.wordVi) dom.wordVi.textContent = item.vi || '';

    if (dom.tipBox) {
      dom.tipBox.textContent = item.tip ? `💡 ${item.tip}` : '';
      dom.tipBox.style.display = item.tip ? 'block' : 'none';
    }

    if (item.example && dom.exampleBox) {
      dom.exampleBox.style.display = 'block';
      if (dom.exampleJa) dom.exampleJa.textContent = item.example.ja || '';
      if (dom.exampleSub) {
        dom.exampleSub.textContent = showRomaji
          ? `${item.example.hiragana || ''} • ${item.example.romaji || ''}`
          : (item.example.hiragana || '');
      }
      if (dom.exampleVi) dom.exampleVi.textContent = item.example.vi || '';
    } else if (dom.exampleBox) {
      dom.exampleBox.style.display = 'none';
    }

    // Reveal / hide state
    if (dom.infoPanel) dom.infoPanel.classList.toggle('is-hidden', !revealState);
    if (dom.hiddenHint) dom.hiddenHint.style.display = revealState ? 'none' : 'flex';
    if (dom.revealBtn) {
      dom.revealBtn.textContent = revealState ? '🙈 Ẩn đáp án' : '👁️ Hiện đáp án';
    }
    if (dom.romajiToggleBtn) {
      dom.romajiToggleBtn.textContent = showRomaji ? 'Romaji: Hiện' : 'Romaji: Ẩn';
    }

    // Mastered button state
    const mastered = isMastered(item);
    if (dom.masteredBtn) {
      dom.masteredBtn.classList.toggle('is-mastered', mastered);
      dom.masteredBtn.textContent = mastered ? '✅ Đã thuộc' : '☑️ Đánh dấu thuộc';
    }

    renderThumbStrip();
  }

  function startQuiz() {
    const words = getWords();
    quizOrder = shuffleArray(words.map((_, i) => i));
    quizIdx = 0;
    quizScore = 0;
    quizAnswered = false;
    quizFinished = false;
    renderQuiz();
  }

  function buildChoices(correctWord, allWords) {
    const distractors = shuffleArray(allWords.filter(w => w.id !== correctWord.id)).slice(0, 3);
    return shuffleArray([correctWord, ...distractors]);
  }

  function renderQuiz() {
    const words = getWords();
    if (words.length === 0) return;

    if (quizFinished || quizIdx >= quizOrder.length) {
      if (dom.quizCard) dom.quizCard.style.display = 'none';
      if (dom.quizResult) dom.quizResult.style.display = 'flex';
      if (dom.quizResultScore) {
        const pct = Math.round((quizScore / Math.max(1, quizOrder.length)) * 100);
        dom.quizResultScore.textContent = `${quizScore} / ${quizOrder.length} câu đúng (${pct}%)`;
      }
      return;
    }

    if (dom.quizCard) dom.quizCard.style.display = 'grid';
    if (dom.quizResult) dom.quizResult.style.display = 'none';

    const currentItem = words[quizOrder[quizIdx]];
    if (!quizAnswered) {
      quizChoices = buildChoices(currentItem, words);
    }

    if (dom.quizCounter) dom.quizCounter.textContent = `Câu ${quizIdx + 1} / ${quizOrder.length}`;
    if (dom.quizScore) dom.quizScore.textContent = `🎯 Điểm: ${quizScore} / ${quizIdx + (quizAnswered ? 1 : 0)}`;
    if (dom.quizImage) {
      dom.quizImage.src = currentItem.image;
      dom.quizImage.alt = 'Chọn từ đúng với hình';
    }

    if (dom.quizOptions) {
      dom.quizOptions.innerHTML = '';
      quizChoices.forEach(choice => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vv-quiz-option';
        btn.disabled = quizAnswered;
        btn.innerHTML = `
          <span class="vv-opt-ja">${choice.word}</span>
          <span class="vv-opt-sub">${choice.hiragana}${quizAnswered ? ` — ${choice.vi}` : ''}</span>
        `;
        btn.addEventListener('click', () => handleQuizAnswer(choice, currentItem, btn));
        dom.quizOptions.appendChild(btn);
      });
    }

    if (dom.quizFeedback) {
      dom.quizFeedback.textContent = '';
      dom.quizFeedback.className = 'vv-quiz-feedback';
    }
    if (dom.quizNextBtn) {
      dom.quizNextBtn.disabled = true;
      dom.quizNextBtn.textContent = quizIdx === quizOrder.length - 1 ? '🏁 Xem kết quả' : 'Câu tiếp ▶';
    }
  }

  function handleQuizAnswer(choice, correctItem) {
    if (quizAnswered) return;
    quizAnswered = true;
    const isCorrect = choice.id === correctItem.id;
    if (isCorrect) quizScore++;

    // Highlight options & reveal meaning
    if (dom.quizOptions) {
      const buttons = dom.quizOptions.querySelectorAll('.vv-quiz-option');
      buttons.forEach((btn, idx) => {
        const opt = quizChoices[idx];
        btn.disabled = true;
        const sub = btn.querySelector('.vv-opt-sub');
        if (sub) sub.textContent = `${opt.hiragana} — ${opt.vi}`;
        if (opt.id === correctItem.id) {
          btn.classList.add('is-correct');
        } else if (opt.id === choice.id && !isCorrect) {
          btn.classList.add('is-wrong');
        }
      });
    }

    if (dom.quizFeedback) {
      dom.quizFeedback.className = `vv-quiz-feedback ${isCorrect ? 'correct' : 'wrong'}`;
      dom.quizFeedback.textContent = isCorrect
        ? `✅ Chính xác! ${correctItem.word} (${correctItem.hiragana}) = ${correctItem.vi}`
        : `❌ Chưa đúng! Đáp án là: ${correctItem.word} (${correctItem.hiragana}) = ${correctItem.vi}`;
    }

    if (dom.quizScore) dom.quizScore.textContent = `🎯 Điểm: ${quizScore} / ${quizIdx + 1}`;
    if (dom.quizNextBtn) dom.quizNextBtn.disabled = false;

    speakText(correctItem.word);
  }

  function setMode(nextMode) {
    mode = nextMode;
    if (dom.modeFlashcardBtn) dom.modeFlashcardBtn.classList.toggle('active', mode === 'flashcard');
    if (dom.modeQuizBtn) dom.modeQuizBtn.classList.toggle('active', mode === 'quiz');
    if (dom.flashcardView) dom.flashcardView.style.display = mode === 'flashcard' ? 'flex' : 'none';
    if (dom.quizView) dom.quizView.style.display = mode === 'quiz' ? 'flex' : 'none';

    if (mode === 'quiz') {
      startQuiz();
    } else {
      renderFlashcard();
    }
  }

  function bindEvents() {
    if (dom.deckSelect) {
      dom.deckSelect.addEventListener('change', (e) => {
        currentDeckKey = e.target.value;
        currentIdx = 0;
        if (mode === 'quiz') startQuiz();
        else renderFlashcard();
      });
    }

    if (dom.modeFlashcardBtn) dom.modeFlashcardBtn.addEventListener('click', () => setMode('flashcard'));
    if (dom.modeQuizBtn) dom.modeQuizBtn.addEventListener('click', () => setMode('quiz'));

    if (dom.prevBtn) {
      dom.prevBtn.addEventListener('click', () => {
        currentIdx--;
        renderFlashcard();
      });
    }

    if (dom.nextBtn) {
      dom.nextBtn.addEventListener('click', () => {
        currentIdx++;
        renderFlashcard();
      });
    }

    if (dom.shuffleBtn) {
      dom.shuffleBtn.addEventListener('click', () => {
        const words = getWords();
        if (words.length <= 1) return;
        let next = currentIdx;
        while (next === currentIdx) {
          next = Math.floor(Math.random() * words.length);
        }
        currentIdx = next;
        renderFlashcard();
      });
    }

    if (dom.listenBtn) {
      dom.listenBtn.addEventListener('click', () => {
        const item = getWords()[currentIdx];
        if (item) speakText(item.hiragana || item.word);
      });
    }

    if (dom.listenExampleBtn) {
      dom.listenExampleBtn.addEventListener('click', () => {
        const item = getWords()[currentIdx];
        if (item && item.example) speakText(item.example.ja);
      });
    }

    if (dom.revealBtn) {
      dom.revealBtn.addEventListener('click', () => {
        revealState = !revealState;
        renderFlashcard();
      });
    }

    if (dom.hiddenHint) {
      dom.hiddenHint.addEventListener('click', () => {
        revealState = true;
        renderFlashcard();
      });
    }

    if (dom.romajiToggleBtn) {
      dom.romajiToggleBtn.addEventListener('click', () => {
        showRomaji = !showRomaji;
        renderFlashcard();
      });
    }

    if (dom.masteredBtn) {
      dom.masteredBtn.addEventListener('click', () => {
        const item = getWords()[currentIdx];
        if (!item) return;
        const key = `${currentDeckKey}#${item.id}`;
        if (masteredSet.has(key)) masteredSet.delete(key);
        else masteredSet.add(key);
        renderFlashcard();
      });
    }

    if (dom.quizListenBtn) {
      dom.quizListenBtn.addEventListener('click', () => {
        const words = getWords();
        const item = words[quizOrder[quizIdx]];
        if (item) speakText(item.hiragana || item.word);
      });
    }

    if (dom.quizNextBtn) {
      dom.quizNextBtn.addEventListener('click', () => {
        if (!quizAnswered) return;
        quizIdx++;
        quizAnswered = false;
        if (quizIdx >= quizOrder.length) quizFinished = true;
        renderQuiz();
      });
    }

    if (dom.quizRestartBtn) dom.quizRestartBtn.addEventListener('click', startQuiz);
    if (dom.quizResultRetryBtn) dom.quizResultRetryBtn.addEventListener('click', startQuiz);
  }

  function init() {
    initDOM();
    if (!dom.flashcardView) return;
    renderDeckSelect();
    bindEvents();
    setMode('flashcard');
  }

  return {
    init,
    render: () => {
      if (mode === 'quiz') renderQuiz();
      else renderFlashcard();
    }
  };
})();

window.VisualVocabJaModule = VisualVocabJaModule;
