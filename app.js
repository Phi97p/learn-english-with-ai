// ========================================================
// APP.JS - Điểm khởi động ứng dụng chính (Application Orchestrator)
// Kết nối các module tiếng Nhật: Core, Reading, Vocab, Notes, Grammar
// ========================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Khởi tạo tất cả các Module tiếng Nhật
  AppCore.init();
  ReadingJaModule.init();
  if (window.VocabJaModule) VocabJaModule.init();
  if (window.NotesJaModule) NotesJaModule.init();
  if (typeof GrammarJaModule !== 'undefined' && GrammarJaModule.init) {
    GrammarJaModule.init();
  } else if (window.GrammarJaModule && window.GrammarJaModule.init) {
    window.GrammarJaModule.init();
  }
  if (typeof GrammarN4JaModule !== 'undefined' && GrammarN4JaModule.init) {
    GrammarN4JaModule.init();
  } else if (window.GrammarN4JaModule && window.GrammarN4JaModule.init) {
    window.GrammarN4JaModule.init();
  }
  if (window.QuizN5Module && typeof window.QuizN5Module.init === 'function') {
    window.QuizN5Module.init();
  }
  if (window.VisualVocabJaModule && typeof window.VisualVocabJaModule.init === 'function') {
    window.VisualVocabJaModule.init();
  }

  // 2. Hiển thị dữ liệu & Render giao diện ban đầu
  AppCore.updateStatsDisplay();
  ReadingJaModule.renderReadingSelect();
  if (window.GrammarJaModule && typeof window.GrammarJaModule.renderLessonSelect === 'function') {
    window.GrammarJaModule.renderLessonSelect();
  }
  if (window.GrammarN4JaModule && typeof window.GrammarN4JaModule.renderLessonSelect === 'function') {
    window.GrammarN4JaModule.renderLessonSelect();
  }

  // 3. Tải nội dung bài học mặc định (nếu có dữ liệu)
  const firstReadingKey = Object.keys(JA_READING_PASSAGES_DATA || {})[0] || '';
  ReadingJaModule.loadReadingPassage(firstReadingKey);
});
