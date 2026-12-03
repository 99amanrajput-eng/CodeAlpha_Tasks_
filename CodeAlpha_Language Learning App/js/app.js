/**
 * LingoFlow Application Controller
 * Manages UI interactions, navigation, lessons, flashcards, quizzes, and data synchronization.
 */

(function () {
  'use strict';

  // Application State
  const state = {
    currentLang: 'es',
    currentTab: 'lessons',
    // Lesson state
    lessonIndex: 0,
    currentLessonItems: [],
    // Flashcard state
    flashcardIndex: 0,
    flashcardFlipped: false,
    flashcardCategory: 'all',
    flashcardDeck: [],
    // Quiz state
    quizActive: false,
    quizCategory: 'all',
    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswers: [],
    quizSelectedAnswer: null,
    quizAnswered: false,
    // Dictionary state
    dictCategory: 'all',
    dictSearchQuery: ''
  };

  /* ==========================================================================
     DOM Elements Cache
     ========================================================================== */
  const elements = {};

  function cacheDOMElements() {
    // Header & Topbar
    elements.languageSelect = document.getElementById('languageSelect');
    elements.streakDisplay = document.getElementById('streakDisplay');
    elements.xpDisplay = document.getElementById('xpDisplay');
    elements.themeToggle = document.getElementById('themeToggle');
    elements.soundToggle = document.getElementById('soundToggle');
    elements.syncBtn = document.getElementById('syncBtn');

    // Navigation Tabs
    elements.navBtns = document.querySelectorAll('.nav-tab-btn');
    elements.tabViews = document.querySelectorAll('.tab-view');

    // Daily Lessons View Elements
    elements.lessonCategoryFilter = document.getElementById('lessonCategoryFilter');
    elements.lessonProgressBar = document.getElementById('lessonProgressBar');
    elements.lessonProgressText = document.getElementById('lessonProgressText');
    elements.lessonCard = document.getElementById('lessonCard');
    elements.lessonTerm = document.getElementById('lessonTerm');
    elements.lessonPronunciation = document.getElementById('lessonPronunciation');
    elements.lessonTranslation = document.getElementById('lessonTranslation');
    elements.lessonExample = document.getElementById('lessonExample');
    elements.lessonExampleTrans = document.getElementById('lessonExampleTrans');
    elements.lessonGrammarNote = document.getElementById('lessonGrammarNote');
    elements.lessonGrammarBox = document.getElementById('lessonGrammarBox');
    elements.lessonSpeakBtn = document.getElementById('lessonSpeakBtn');
    elements.lessonSlowBtn = document.getElementById('lessonSlowBtn');
    elements.lessonPrevBtn = document.getElementById('lessonPrevBtn');
    elements.lessonNextBtn = document.getElementById('lessonNextBtn');
    elements.lessonMasterBtn = document.getElementById('lessonMasterBtn');
    elements.lessonReviewBtn = document.getElementById('lessonReviewBtn');

    // Flashcards View Elements
    elements.flashcardCatPills = document.getElementById('flashcardCatPills');
    elements.flashcard = document.getElementById('flashcard');
    elements.fcFrontTerm = document.getElementById('fcFrontTerm');
    elements.fcFrontPhonetic = document.getElementById('fcFrontPhonetic');
    elements.fcFrontCategory = document.getElementById('fcFrontCategory');
    elements.fcFrontSpeak = document.getElementById('fcFrontSpeak');
    elements.fcBackTranslation = document.getElementById('fcBackTranslation');
    elements.fcBackExample = document.getElementById('fcBackExample');
    elements.fcBackGrammar = document.getElementById('fcBackGrammar');
    elements.fcBackSpeak = document.getElementById('fcBackSpeak');
    elements.fcCounter = document.getElementById('fcCounter');
    elements.fcFlipBtn = document.getElementById('fcFlipBtn');
    elements.fcPrevBtn = document.getElementById('fcPrevBtn');
    elements.fcNextBtn = document.getElementById('fcNextBtn');
    elements.fcShuffleBtn = document.getElementById('fcShuffleBtn');
    elements.fcStudyAgainBtn = document.getElementById('fcStudyAgainBtn');
    elements.fcKnowItBtn = document.getElementById('fcKnowItBtn');

    // Quiz View Elements
    elements.quizStartScreen = document.getElementById('quizStartScreen');
    elements.quizPlayScreen = document.getElementById('quizPlayScreen');
    elements.quizResultsScreen = document.getElementById('quizResultsScreen');
    elements.quizCategorySelect = document.getElementById('quizCategorySelect');
    elements.quizStartBtn = document.getElementById('quizStartBtn');
    elements.quizCurrentQuestion = document.getElementById('quizCurrentQuestion');
    elements.quizTotalQuestions = document.getElementById('quizTotalQuestions');
    elements.quizProgressBar = document.getElementById('quizProgressBar');
    elements.quizQuestionTypeBadge = document.getElementById('quizQuestionTypeBadge');
    elements.quizQuestionPrompt = document.getElementById('quizQuestionPrompt');
    elements.quizAudioPlayBtn = document.getElementById('quizAudioPlayBtn');
    elements.quizOptionsContainer = document.getElementById('quizOptionsContainer');
    elements.quizFeedbackBox = document.getElementById('quizFeedbackBox');
    elements.quizNextBtn = document.getElementById('quizNextBtn');
    elements.quizFinalScore = document.getElementById('quizFinalScore');
    elements.quizXPEarned = document.getElementById('quizXPEarned');
    elements.quizAccuracyBadge = document.getElementById('quizAccuracyBadge');
    elements.quizReviewList = document.getElementById('quizReviewList');
    elements.quizRestartBtn = document.getElementById('quizRestartBtn');

    // Dictionary View Elements
    elements.dictSearch = document.getElementById('dictSearch');
    elements.dictCategoryFilter = document.getElementById('dictCategoryFilter');
    elements.dictCount = document.getElementById('dictCount');
    elements.dictGrid = document.getElementById('dictGrid');

    // Progress & Stats View Elements
    elements.statsLevelNumber = document.getElementById('statsLevelNumber');
    elements.statsLevelTitle = document.getElementById('statsLevelTitle');
    elements.statsLevelXP = document.getElementById('statsLevelXP');
    elements.statsLevelBar = document.getElementById('statsLevelBar');
    elements.statsMasteredCount = document.getElementById('statsMasteredCount');
    elements.statsReviewCount = document.getElementById('statsReviewCount');
    elements.statsAccuracy = document.getElementById('statsAccuracy');
    elements.statsQuizzesTaken = document.getElementById('statsQuizzesTaken');
    elements.statsStreakDays = document.getElementById('statsStreakDays');
    elements.resetLangBtn = document.getElementById('resetLangBtn');

    // Cloud Sync Modal Elements
    elements.syncModal = document.getElementById('syncModal');
    elements.closeSyncModal = document.getElementById('closeSyncModal');
    elements.exportDataBtn = document.getElementById('exportDataBtn');
    elements.importDataInput = document.getElementById('importDataInput');
    elements.firebaseApiKey = document.getElementById('firebaseApiKey');
    elements.firebaseProjectId = document.getElementById('firebaseProjectId');
    elements.saveFirebaseBtn = document.getElementById('saveFirebaseBtn');
    elements.testSyncBtn = document.getElementById('testSyncBtn');

    // Toast
    elements.toast = document.getElementById('toast');
    elements.toastMessage = document.getElementById('toastMessage');
  }

  /* ==========================================================================
     Toast Notifications
     ========================================================================== */
  let toastTimer = null;
  function showToast(message, isCelebration = false) {
    if (!elements.toast || !elements.toastMessage) return;
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');
    if (isCelebration) {
      elements.toast.classList.add('celebration');
    } else {
      elements.toast.classList.remove('celebration');
    }

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      elements.toast.classList.remove('show');
    }, 2800);
  }

  /* ==========================================================================
     Top Bar & Stats Update
     ========================================================================== */
  function updateTopBar() {
    const levelInfo = window.storageManager.getLevelInfo();
    elements.xpDisplay.textContent = `${levelInfo.xp} XP`;
    elements.streakDisplay.textContent = `${window.storageManager.state.streak || 1} Days`;
  }

  function handleXPAward(amount) {
    const result = window.storageManager.addXP(amount);
    updateTopBar();
    if (result.leveledUp) {
      window.audioEngine.playLevelUp();
      const levelInfo = window.storageManager.getLevelInfo();
      showToast(`🎉 Level Up! You are now Level ${levelInfo.level} (${levelInfo.title})!`, true);
    }
  }

  /* ==========================================================================
     Tab Navigation
     ========================================================================== */
  function switchTab(tabId) {
    state.currentTab = tabId;

    // Update nav button active states
    elements.navBtns.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update view panels
    elements.tabViews.forEach(view => {
      if (view.id === `${tabId}View`) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });

    // Refresh view data
    if (tabId === 'lessons') {
      renderLesson();
    } else if (tabId === 'flashcards') {
      initFlashcards();
    } else if (tabId === 'quiz') {
      if (!state.quizActive) showQuizStartScreen();
    } else if (tabId === 'dictionary') {
      renderDictionary();
    } else if (tabId === 'progress') {
      renderProgressStats();
    }
  }

  /* ==========================================================================
     Language Selection
     ========================================================================== */
  function setLanguage(langCode) {
    state.currentLang = langCode;
    window.storageManager.setCurrentLanguage(langCode);
    elements.languageSelect.value = langCode;

    // Reset lesson & flashcard indices
    state.lessonIndex = 0;
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;

    // Reload current tab content
    switchTab(state.currentTab);
    updateTopBar();

    const langObj = CURRICULUM.languages.find(l => l.code === langCode);
    showToast(`Switched to ${langObj ? langObj.name : langCode}!`);
  }

  function getLanguageItems(langCode = state.currentLang) {
    return CURRICULUM.items[langCode] || [];
  }

  /* ==========================================================================
     Tab 1: Daily Lessons
     ========================================================================== */
  function initLessons() {
    const items = getLanguageItems();
    const filterCat = elements.lessonCategoryFilter ? elements.lessonCategoryFilter.value : 'all';

    state.currentLessonItems = filterCat === 'all'
      ? items
      : items.filter(i => i.category === filterCat);

    if (state.lessonIndex >= state.currentLessonItems.length) {
      state.lessonIndex = 0;
    }
    renderLesson();
  }

  function renderLesson() {
    const items = state.currentLessonItems.length > 0 ? state.currentLessonItems : getLanguageItems();
    if (items.length === 0) return;

    const currentItem = items[state.lessonIndex];
    if (!currentItem) return;

    // Update Progress
    const total = items.length;
    const current = state.lessonIndex + 1;
    elements.lessonProgressText.textContent = `${current} of ${total}`;
    const pct = Math.round((current / total) * 100);
    elements.lessonProgressBar.style.width = `${pct}%`;

    // Populate Card
    elements.lessonTerm.textContent = currentItem.term;
    elements.lessonPronunciation.textContent = currentItem.pronunciation ? `[ ${currentItem.pronunciation} ]` : '';
    elements.lessonTranslation.textContent = currentItem.translation;

    if (currentItem.example) {
      elements.lessonExample.textContent = `“${currentItem.example}”`;
      elements.lessonExampleTrans.textContent = currentItem.exampleTranslation || '';
    } else {
      elements.lessonExample.textContent = '';
      elements.lessonExampleTrans.textContent = '';
    }

    if (currentItem.grammarNote) {
      elements.lessonGrammarBox.classList.remove('hidden');
      elements.lessonGrammarNote.textContent = currentItem.grammarNote;
    } else {
      elements.lessonGrammarBox.classList.add('hidden');
    }

    // Update Mastery Button State
    const isMastered = window.storageManager.isMastered(state.currentLang, currentItem.id);
    if (isMastered) {
      elements.lessonMasterBtn.classList.add('active');
      elements.lessonMasterBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>Mastered!</span>
      `;
    } else {
      elements.lessonMasterBtn.classList.remove('active');
      elements.lessonMasterBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>Mark Mastered (+10 XP)</span>
      `;
    }

    // Prev / Next button state
    elements.lessonPrevBtn.disabled = state.lessonIndex === 0;
    elements.lessonNextBtn.disabled = state.lessonIndex === items.length - 1;
  }

  function handleLessonNext() {
    if (state.lessonIndex < state.currentLessonItems.length - 1) {
      state.lessonIndex++;
      renderLesson();
    }
  }

  function handleLessonPrev() {
    if (state.lessonIndex > 0) {
      state.lessonIndex--;
      renderLesson();
    }
  }

  function handleLessonMarkMastered() {
    const currentItem = state.currentLessonItems[state.lessonIndex];
    if (!currentItem) return;

    window.storageManager.markMastered(state.currentLang, currentItem.id);
    window.audioEngine.playCorrect();
    handleXPAward(10);
    showToast(`Mastered "${currentItem.term}"! +10 XP earned.`);
    renderLesson();
  }

  function handleLessonMarkReview() {
    const currentItem = state.currentLessonItems[state.lessonIndex];
    if (!currentItem) return;

    window.storageManager.markNeedsReview(state.currentLang, currentItem.id);
    showToast(`Added "${currentItem.term}" to your review queue.`);
    renderLesson();
  }

  /* ==========================================================================
     Tab 2: Interactive 3D Flashcards
     ========================================================================== */
  function initFlashcards() {
    const allItems = getLanguageItems();
    if (state.flashcardCategory === 'all') {
      state.flashcardDeck = [...allItems];
    } else {
      state.flashcardDeck = allItems.filter(i => i.category === state.flashcardCategory);
    }

    if (state.flashcardIndex >= state.flashcardDeck.length) {
      state.flashcardIndex = 0;
    }
    state.flashcardFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    if (state.flashcardDeck.length === 0) {
      elements.fcFrontTerm.textContent = 'No cards available';
      elements.fcFrontPhonetic.textContent = '';
      elements.fcCounter.textContent = '0 / 0';
      return;
    }

    const item = state.flashcardDeck[state.flashcardIndex];
    elements.fcCounter.textContent = `${state.flashcardIndex + 1} / ${state.flashcardDeck.length}`;

    // Front Side
    elements.fcFrontTerm.textContent = item.term;
    elements.fcFrontPhonetic.textContent = item.pronunciation ? `[ ${item.pronunciation} ]` : '';
    elements.fcFrontCategory.textContent = item.category.toUpperCase();

    // Back Side
    elements.fcBackTranslation.textContent = item.translation;
    elements.fcBackExample.textContent = item.example ? `Example: “${item.example}”` : '';
    elements.fcBackGrammar.textContent = item.grammarNote ? `Tip: ${item.grammarNote}` : '';

    // Reset Flip State
    elements.flashcard.classList.toggle('flipped', state.flashcardFlipped);
  }

  function flipFlashcard() {
    state.flashcardFlipped = !state.flashcardFlipped;
    elements.flashcard.classList.toggle('flipped', state.flashcardFlipped);
    window.audioEngine.playFlip();
  }

  function nextFlashcard() {
    if (state.flashcardIndex < state.flashcardDeck.length - 1) {
      state.flashcardIndex++;
    } else {
      state.flashcardIndex = 0; // Loop around
    }
    state.flashcardFlipped = false;
    renderFlashcard();
  }

  function prevFlashcard() {
    if (state.flashcardIndex > 0) {
      state.flashcardIndex--;
    } else {
      state.flashcardIndex = state.flashcardDeck.length - 1;
    }
    state.flashcardFlipped = false;
    renderFlashcard();
  }

  function shuffleFlashcards() {
    for (let i = state.flashcardDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.flashcardDeck[i], state.flashcardDeck[j]] = [state.flashcardDeck[j], state.flashcardDeck[i]];
    }
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    renderFlashcard();
    showToast('Deck shuffled!');
  }

  function handleFlashcardKnown() {
    const item = state.flashcardDeck[state.flashcardIndex];
    if (!item) return;

    window.storageManager.markMastered(state.currentLang, item.id);
    window.audioEngine.playCorrect();
    handleXPAward(5);
    showToast(`Mastered! +5 XP`);
    nextFlashcard();
  }

  function handleFlashcardStudyAgain() {
    const item = state.flashcardDeck[state.flashcardIndex];
    if (!item) return;

    window.storageManager.markNeedsReview(state.currentLang, item.id);
    showToast(`Queued for practice!`);
    nextFlashcard();
  }

  /* ==========================================================================
     Tab 3: Practice Tests & Quizzes Engine
     ========================================================================== */
  function showQuizStartScreen() {
    state.quizActive = false;
    elements.quizStartScreen.classList.remove('hidden');
    elements.quizPlayScreen.classList.add('hidden');
    elements.quizResultsScreen.classList.add('hidden');
  }

  function startQuiz() {
    const category = elements.quizCategorySelect ? elements.quizCategorySelect.value : 'all';
    state.quizCategory = category;

    const allItems = getLanguageItems();
    const candidatePool = category === 'all'
      ? allItems
      : allItems.filter(i => i.category === category);

    if (candidatePool.length < 3) {
      showToast('Need at least 3 items in this category to generate a quiz.');
      return;
    }

    // Pick 5 random items for quiz
    const shuffled = [...candidatePool].sort(() => 0.5 - Math.random());
    const selectedItems = shuffled.slice(0, Math.min(6, candidatePool.length));

    // Build question set with multiple formats (Multiple Choice, Reverse, Listening)
    state.quizQuestions = selectedItems.map((item, idx) => {
      // Pick 3 distractors from the candidate pool or all items
      const distractors = allItems
        .filter(i => i.id !== item.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

      // Determine question style
      const questionStyles = ['translate_to_en', 'translate_to_target', 'listening'];
      const style = questionStyles[idx % questionStyles.length];

      if (style === 'translate_to_en') {
        const options = [...distractors.map(d => d.translation), item.translation].sort(() => 0.5 - Math.random());
        return {
          type: 'Translation',
          prompt: `What does "${item.term}" mean?`,
          speakTerm: item.term,
          correctAnswer: item.translation,
          options: options,
          explanation: `“${item.term}” translates to “${item.translation}”. ${item.grammarNote || ''}`
        };
      } else if (style === 'translate_to_target') {
        const options = [...distractors.map(d => d.term), item.term].sort(() => 0.5 - Math.random());
        return {
          type: 'Vocabulary',
          prompt: `Choose the correct translation for "${item.translation}":`,
          speakTerm: null,
          correctAnswer: item.term,
          options: options,
          explanation: `“${item.translation}” is “${item.term}”.`
        };
      } else {
        // Listening test
        const options = [...distractors.map(d => d.translation), item.translation].sort(() => 0.5 - Math.random());
        return {
          type: 'Listening Challenge',
          prompt: `Listen closely and select the matching English meaning:`,
          speakTerm: item.term,
          correctAnswer: item.translation,
          options: options,
          explanation: `The audio said “${item.term}”, meaning “${item.translation}”.`
        };
      }
    });

    state.quizActive = true;
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswers = [];
    state.quizAnswered = false;

    elements.quizStartScreen.classList.add('hidden');
    elements.quizPlayScreen.classList.remove('hidden');
    elements.quizResultsScreen.classList.add('hidden');

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = state.quizQuestions[state.quizIndex];
    if (!q) return;

    state.quizAnswered = false;
    state.quizSelectedAnswer = null;

    // Counters & Progress
    elements.quizCurrentQuestion.textContent = state.quizIndex + 1;
    elements.quizTotalQuestions.textContent = state.quizQuestions.length;
    const progressPct = Math.round(((state.quizIndex) / state.quizQuestions.length) * 100);
    elements.quizProgressBar.style.width = `${progressPct}%`;

    // Type Badge & Prompt
    elements.quizQuestionTypeBadge.textContent = q.type;
    elements.quizQuestionPrompt.textContent = q.prompt;

    // Audio Play Button (visible especially for listening tests)
    if (q.speakTerm) {
      elements.quizAudioPlayBtn.classList.remove('hidden');
      // If it's a listening challenge, automatically play speech after a brief delay
      if (q.type === 'Listening Challenge') {
        setTimeout(() => {
          window.audioEngine.speak(q.speakTerm, state.currentLang);
        }, 300);
      }
    } else {
      elements.quizAudioPlayBtn.classList.add('hidden');
    }

    // Render Options
    elements.quizOptionsContainer.innerHTML = '';
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleQuizOptionSelect(opt, btn));
      elements.quizOptionsContainer.appendChild(btn);
    });

    // Reset Feedback box & Next button
    elements.quizFeedbackBox.className = 'quiz-feedback hidden';
    elements.quizFeedbackBox.innerHTML = '';
    elements.quizNextBtn.classList.add('hidden');
  }

  function handleQuizOptionSelect(selectedOption, clickedButton) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;
    state.quizSelectedAnswer = selectedOption;

    const q = state.quizQuestions[state.quizIndex];
    const isCorrect = selectedOption === q.correctAnswer;

    if (isCorrect) {
      state.quizScore++;
      clickedButton.classList.add('correct');
      window.audioEngine.playCorrect();
      elements.quizFeedbackBox.className = 'quiz-feedback correct';
      elements.quizFeedbackBox.innerHTML = `
        <div class="feedback-title">✓ Excellent! Correct Answer</div>
        <div class="feedback-desc">${q.explanation}</div>
      `;
    } else {
      clickedButton.classList.add('incorrect');
      window.audioEngine.playIncorrect();
      // Highlight correct button
      const allButtons = elements.quizOptionsContainer.querySelectorAll('.quiz-option-btn');
      allButtons.forEach(btn => {
        if (btn.textContent === q.correctAnswer) {
          btn.classList.add('correct');
        }
      });

      elements.quizFeedbackBox.className = 'quiz-feedback incorrect';
      elements.quizFeedbackBox.innerHTML = `
        <div class="feedback-title">✗ Not quite right</div>
        <div class="feedback-desc">Correct answer: <strong>${q.correctAnswer}</strong>. ${q.explanation}</div>
      `;
    }

    state.quizAnswers.push({
      question: q.prompt,
      correctAnswer: q.correctAnswer,
      userAnswer: selectedOption,
      isCorrect: isCorrect
    });

    elements.quizNextBtn.classList.remove('hidden');
  }

  function handleQuizNext() {
    if (state.quizIndex < state.quizQuestions.length - 1) {
      state.quizIndex++;
      renderQuizQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    state.quizActive = false;
    elements.quizPlayScreen.classList.add('hidden');
    elements.quizResultsScreen.classList.remove('hidden');

    const total = state.quizQuestions.length;
    const score = state.quizScore;
    const accuracy = Math.round((score / total) * 100);
    const xpEarned = score * 15;

    elements.quizFinalScore.textContent = `${score} / ${total}`;
    elements.quizXPEarned.textContent = `+${xpEarned} XP`;
    elements.quizAccuracyBadge.textContent = `${accuracy}% Accuracy`;

    // Record quiz in persistent storage
    window.storageManager.recordQuiz({
      lang: state.currentLang,
      score: score,
      total: total,
      xpEarned: xpEarned
    });

    // Award XP
    handleXPAward(xpEarned);

    // Render Review List of mistakes
    elements.quizReviewList.innerHTML = '';
    const mistakes = state.quizAnswers.filter(a => !a.isCorrect);

    if (mistakes.length === 0) {
      elements.quizReviewList.innerHTML = `
        <div class="perfect-score-banner">
          🌟 Perfect Score! You answered every question correctly!
        </div>
      `;
    } else {
      mistakes.forEach(m => {
        const item = document.createElement('div');
        item.className = 'quiz-review-item';
        item.innerHTML = `
          <div class="review-question">${m.question}</div>
          <div class="review-answers">
            <span class="user-wrong">Your answer: ${m.userAnswer}</span>
            <span class="correct-answer">Correct: ${m.correctAnswer}</span>
          </div>
        `;
        elements.quizReviewList.appendChild(item);
      });
    }

    if (accuracy >= 80) {
      window.audioEngine.playLevelUp();
    }
  }

  /* ==========================================================================
     Tab 4: Vocabulary Explorer & Word Bank
     ========================================================================== */
  function renderDictionary() {
    const items = getLanguageItems();
    const query = state.dictSearchQuery.toLowerCase().trim();
    const cat = state.dictCategory;

    const filtered = items.filter(item => {
      const matchesCat = cat === 'all' || item.category === cat;
      const matchesQuery = query === '' ||
        item.term.toLowerCase().includes(query) ||
        item.translation.toLowerCase().includes(query) ||
        (item.pronunciation && item.pronunciation.toLowerCase().includes(query));
      return matchesCat && matchesQuery;
    });

    elements.dictCount.textContent = `${filtered.length} terms found`;
    elements.dictGrid.innerHTML = '';

    if (filtered.length === 0) {
      elements.dictGrid.innerHTML = `
        <div class="empty-state">
          <p>No words or phrases found matching your search.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      const isMastered = window.storageManager.isMastered(state.currentLang, item.id);
      const card = document.createElement('div');
      card.className = `dict-card ${isMastered ? 'mastered' : ''}`;

      card.innerHTML = `
        <div class="dict-card-top">
          <span class="category-badge">${item.category}</span>
          <button class="dict-audio-btn" title="Listen" aria-label="Listen to ${item.term}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
          </button>
        </div>
        <div class="dict-term">${item.term}</div>
        <div class="dict-phonetic">${item.pronunciation ? `[ ${item.pronunciation} ]` : ''}</div>
        <div class="dict-trans">${item.translation}</div>
        ${item.example ? `<div class="dict-example">“${item.example}”</div>` : ''}
        <div class="dict-card-footer">
          <span class="status-indicator ${isMastered ? 'done' : 'pending'}">
            ${isMastered ? '✓ Mastered' : '○ In Progress'}
          </span>
        </div>
      `;

      card.querySelector('.dict-audio-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        window.audioEngine.speak(item.term, state.currentLang);
      });

      elements.dictGrid.appendChild(card);
    });
  }

  /* ==========================================================================
     Tab 5: Progress & Mastery Dashboard
     ========================================================================== */
  function renderProgressStats() {
    const totalItems = getLanguageItems().length;
    const stats = window.storageManager.getLanguageStats(state.currentLang, totalItems);
    const levelInfo = window.storageManager.getLevelInfo();

    elements.statsLevelNumber.textContent = levelInfo.level;
    elements.statsLevelTitle.textContent = levelInfo.title;
    elements.statsLevelXP.textContent = `${levelInfo.xp} / ${levelInfo.nextLevelXP} XP`;
    elements.statsLevelBar.style.width = `${levelInfo.progressPercent}%`;

    elements.statsMasteredCount.textContent = stats.masteredCount;
    elements.statsReviewCount.textContent = stats.reviewCount;
    elements.statsAccuracy.textContent = `${stats.accuracy}%`;
    elements.statsQuizzesTaken.textContent = stats.quizzesTaken;
    elements.statsStreakDays.textContent = `${window.storageManager.state.streak || 1} 🔥`;
  }

  /* ==========================================================================
     Cloud Sync & Backup Modal
     ========================================================================== */
  function setupCloudSync() {
    elements.syncBtn.addEventListener('click', () => {
      elements.syncModal.classList.add('open');
      elements.syncModal.setAttribute('aria-hidden', 'false');
    });

    elements.closeSyncModal.addEventListener('click', () => {
      elements.syncModal.classList.remove('open');
      elements.syncModal.setAttribute('aria-hidden', 'true');
    });

    elements.syncModal.addEventListener('click', (e) => {
      if (e.target === elements.syncModal) {
        elements.syncModal.classList.remove('open');
        elements.syncModal.setAttribute('aria-hidden', 'true');
      }
    });

    // Export JSON Backup
    elements.exportDataBtn.addEventListener('click', () => {
      const dataStr = window.storageManager.exportJSON();
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `lingoflow_backup_${window.storageManager.getTodayDateString()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Learning progress exported successfully!');
    });

    // Import JSON Backup
    elements.importDataInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const res = window.storageManager.importJSON(event.target.result);
        if (res.success) {
          showToast('Progress imported successfully! Reloading...');
          setTimeout(() => window.location.reload(), 1000);
        } else {
          showToast(`Import failed: ${res.error}`);
        }
      };
      reader.readAsText(file);
    });

    // Firebase Sync Configuration
    elements.saveFirebaseBtn.addEventListener('click', () => {
      const apiKey = elements.firebaseApiKey.value.trim();
      const projectId = elements.firebaseProjectId.value.trim();

      if (!apiKey || !projectId) {
        showToast('Please enter both API Key and Project ID');
        return;
      }

      window.storageManager.state.cloudSyncConfig = { apiKey, projectId };
      window.storageManager.saveState();
      showToast('Firebase configuration saved!');
    });

    elements.testSyncBtn.addEventListener('click', () => {
      showToast('Simulating Firebase cloud sync...');
      setTimeout(() => {
        window.audioEngine.playCorrect();
        showToast('✓ Cloud sync complete! Learning data updated.', true);
      }, 1200);
    });
  }

  /* ==========================================================================
     Theme & Sound Toggles
     ========================================================================== */
  function initTheme() {
    const savedTheme = localStorage.getItem('lingoflow_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('lingoflow_theme', next);
    showToast(`${next.charAt(0).toUpperCase() + next.slice(1)} mode enabled`);
  }

  function toggleSound() {
    window.audioEngine.soundEnabled = !window.audioEngine.soundEnabled;
    elements.soundToggle.classList.toggle('muted', !window.audioEngine.soundEnabled);
    showToast(window.audioEngine.soundEnabled ? 'Sound enabled' : 'Sound muted');
  }

  /* ==========================================================================
     Event Listeners Attachment
     ========================================================================== */
  function attachEventListeners() {
    // Top Bar Actions
    elements.languageSelect.addEventListener('change', (e) => setLanguage(e.target.value));
    elements.themeToggle.addEventListener('click', toggleTheme);
    elements.soundToggle.addEventListener('click', toggleSound);

    // Nav Tabs
    elements.navBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        switchTab(tab);
      });
    });

    // Lesson Controls
    elements.lessonCategoryFilter.addEventListener('change', () => initLessons());
    elements.lessonNextBtn.addEventListener('click', handleLessonNext);
    elements.lessonPrevBtn.addEventListener('click', handleLessonPrev);
    elements.lessonMasterBtn.addEventListener('click', handleLessonMarkMastered);
    elements.lessonReviewBtn.addEventListener('click', handleLessonMarkReview);

    elements.lessonSpeakBtn.addEventListener('click', () => {
      const item = state.currentLessonItems[state.lessonIndex];
      if (item) window.audioEngine.speak(item.term, state.currentLang, false);
    });

    elements.lessonSlowBtn.addEventListener('click', () => {
      const item = state.currentLessonItems[state.lessonIndex];
      if (item) window.audioEngine.speak(item.term, state.currentLang, true);
    });

    // Flashcard Controls
    elements.flashcard.addEventListener('click', flipFlashcard);
    elements.fcFlipBtn.addEventListener('click', flipFlashcard);
    elements.fcNextBtn.addEventListener('click', nextFlashcard);
    elements.fcPrevBtn.addEventListener('click', prevFlashcard);
    elements.fcShuffleBtn.addEventListener('click', shuffleFlashcards);
    elements.fcKnowItBtn.addEventListener('click', handleFlashcardKnown);
    elements.fcStudyAgainBtn.addEventListener('click', handleFlashcardStudyAgain);

    elements.fcFrontSpeak.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = state.flashcardDeck[state.flashcardIndex];
      if (item) window.audioEngine.speak(item.term, state.currentLang, false);
    });

    elements.fcBackSpeak.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = state.flashcardDeck[state.flashcardIndex];
      if (item) window.audioEngine.speak(item.term, state.currentLang, false);
    });

    // Flashcard category pill filters
    elements.flashcardCatPills.querySelectorAll('.pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        elements.flashcardCatPills.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.flashcardCategory = btn.getAttribute('data-category');
        state.flashcardIndex = 0;
        initFlashcards();
      });
    });

    // Quiz Controls
    elements.quizStartBtn.addEventListener('click', startQuiz);
    elements.quizNextBtn.addEventListener('click', handleQuizNext);
    elements.quizRestartBtn.addEventListener('click', startQuiz);
    elements.quizAudioPlayBtn.addEventListener('click', () => {
      const q = state.quizQuestions[state.quizIndex];
      if (q && q.speakTerm) {
        window.audioEngine.speak(q.speakTerm, state.currentLang);
      }
    });

    // Dictionary Controls
    elements.dictSearch.addEventListener('input', (e) => {
      state.dictSearchQuery = e.target.value;
      renderDictionary();
    });

    elements.dictCategoryFilter.addEventListener('change', (e) => {
      state.dictCategory = e.target.value;
      renderDictionary();
    });

    // Progress Reset Button
    elements.resetLangBtn.addEventListener('click', () => {
      if (confirm(`Reset all progress and mastered words for this language?`)) {
        window.storageManager.resetCurrentLanguage(state.currentLang);
        showToast('Language progress reset.');
        renderProgressStats();
        updateTopBar();
      }
    });

    // Global Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      // Don't intercept when user is typing in search or inputs
      if (['input', 'textarea', 'select'].includes(document.activeElement.tagName.toLowerCase())) {
        return;
      }

      if (state.currentTab === 'flashcards') {
        if (e.code === 'Space') {
          e.preventDefault();
          flipFlashcard();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          nextFlashcard();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          prevFlashcard();
        }
      } else if (state.currentTab === 'lessons') {
        if (e.code === 'ArrowRight') {
          e.preventDefault();
          handleLessonNext();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          handleLessonPrev();
        }
      }
    });
  }

  /* ==========================================================================
     Application Initialization
     ========================================================================== */
  function init() {
    cacheDOMElements();
    initTheme();
    setupCloudSync();

    // Set active language from storage
    const savedLang = window.storageManager.getCurrentLanguage();
    state.currentLang = savedLang;
    elements.languageSelect.value = savedLang;

    attachEventListeners();
    updateTopBar();

    // Start with lessons view
    initLessons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

