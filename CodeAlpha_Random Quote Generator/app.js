/**
 * Daily Sparks - Minimal Quote Generator
 * Core Application Logic
 */

(function () {
  'use strict';

  // DOM Elements
  const quoteTextEl = document.getElementById('quoteText');
  const quoteAuthorEl = document.getElementById('quoteAuthor');
  const quoteCategoryEl = document.getElementById('quoteCategory');
  const quoteBodyEl = document.querySelector('.quote-body');
  const newQuoteBtn = document.getElementById('newQuoteBtn');
  const copyBtn = document.getElementById('copyBtn');
  const speakBtn = document.getElementById('speakBtn');
  const shareBtn = document.getElementById('shareBtn');
  const likeBtn = document.getElementById('likeBtn');
  const categorySelect = document.getElementById('categorySelect');
  const themeToggle = document.getElementById('themeToggle');
  const toastEl = document.getElementById('toast');
  const toastMessageEl = document.getElementById('toastMessage');

  // Favorites Modal Elements
  const favoritesBtn = document.getElementById('favoritesBtn');
  const favoritesModal = document.getElementById('favoritesModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const favoritesListEl = document.getElementById('favoritesList');
  const favBadge = document.getElementById('favBadge');

  // Application State
  let currentQuoteIndex = -1;
  let currentQuote = null;
  let currentCategory = 'All';
  let isAnimating = false;
  let favorites = [];

  /* ==========================================================================
     Theme Management
     ========================================================================== */
  function initTheme() {
    const savedTheme = localStorage.getItem('daily_sparks_theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('daily_sparks_theme', next);
    showToast(`${next.charAt(0).toUpperCase() + next.slice(1)} mode enabled`);
  }

  /* ==========================================================================
     Favorites Persistence
     ========================================================================== */
  function loadFavorites() {
    try {
      const stored = localStorage.getItem('daily_sparks_favs');
      favorites = stored ? JSON.parse(stored) : [];
    } catch (e) {
      favorites = [];
    }
    updateFavoritesBadge();
  }

  function saveFavorites() {
    try {
      localStorage.setItem('daily_sparks_favs', JSON.stringify(favorites));
    } catch (e) {
      console.warn('Could not save favorites to localStorage:', e);
    }
    updateFavoritesBadge();
  }

  function updateFavoritesBadge() {
    if (favorites.length > 0) {
      favBadge.textContent = favorites.length;
      favBadge.classList.add('visible');
    } else {
      favBadge.classList.remove('visible');
    }
  }

  function isCurrentFavorite() {
    if (!currentQuote) return false;
    return favorites.some(
      (f) => f.text === currentQuote.text && f.author === currentQuote.author
    );
  }

  function updateHeartButton() {
    if (isCurrentFavorite()) {
      likeBtn.classList.add('active');
      likeBtn.setAttribute('title', 'Remove from saved quotes');
    } else {
      likeBtn.classList.remove('active');
      likeBtn.setAttribute('title', 'Save quote');
    }
  }

  function toggleFavorite() {
    if (!currentQuote) return;
    const exists = isCurrentFavorite();

    if (exists) {
      favorites = favorites.filter(
        (f) => !(f.text === currentQuote.text && f.author === currentQuote.author)
      );
      showToast('Removed from saved quotes');
    } else {
      favorites.unshift({ ...currentQuote, savedAt: Date.now() });
      showToast('Quote saved to your collection!');
    }

    saveFavorites();
    updateHeartButton();
    renderFavoritesModal();
  }

  function renderFavoritesModal() {
    if (!favoritesListEl) return;
    if (favorites.length === 0) {
      favoritesListEl.innerHTML = `
        <div class="empty-state">
          <p>No saved quotes yet.</p>
          <p class="empty-hint">Click the heart icon on any quote to save it here.</p>
        </div>
      `;
      return;
    }

    favoritesListEl.innerHTML = favorites
      .map(
        (fav, index) => `
        <div class="favorite-item">
          <p class="fav-text">“${escapeHtml(fav.text)}”</p>
          <div class="fav-footer">
            <span class="fav-author">— ${escapeHtml(fav.author)}</span>
            <button class="fav-delete-btn" data-index="${index}" title="Remove quote">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        </div>
      `
      )
      .join('');

    // Attach remove handlers
    favoritesListEl.querySelectorAll('.fav-delete-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        favorites.splice(idx, 1);
        saveFavorites();
        updateHeartButton();
        renderFavoritesModal();
      });
    });
  }

  /* ==========================================================================
     Quote Selection Logic (Guaranteed Different Quote on Every Click)
     ========================================================================== */
  function getFilteredQuotes() {
    if (currentCategory === 'All') {
      return QUOTES;
    }
    const filtered = QUOTES.filter((q) => q.category === currentCategory);
    return filtered.length > 0 ? filtered : QUOTES;
  }

  function getRandomQuote() {
    const list = getFilteredQuotes();

    if (list.length === 1) {
      return { quote: list[0], index: 0 };
    }

    let newIndex;
    let attempts = 0;
    do {
      newIndex = Math.floor(Math.random() * list.length);
      attempts++;
    } while (
      list[newIndex].text === (currentQuote ? currentQuote.text : null) &&
      attempts < 20
    );

    return { quote: list[newIndex], index: newIndex };
  }

  function displayQuote(quote, animate = true) {
    if (!quote) return;
    currentQuote = quote;

    if (animate && quoteBodyEl) {
      isAnimating = true;
      quoteBodyEl.classList.remove('fade-in');
      quoteBodyEl.classList.add('fade-out');

      setTimeout(() => {
        applyQuoteData(quote);
        quoteBodyEl.classList.remove('fade-out');
        quoteBodyEl.classList.add('fade-in');
        isAnimating = false;
      }, 200);
    } else {
      applyQuoteData(quote);
    }
  }

  function applyQuoteData(quote) {
    quoteTextEl.textContent = quote.text;
    quoteAuthorEl.textContent = quote.author;
    quoteCategoryEl.textContent = quote.category || 'Wisdom';
    updateHeartButton();
  }

  function handleNewQuoteClick() {
    if (isAnimating) return;
    const { quote, index } = getRandomQuote();
    currentQuoteIndex = index;
    displayQuote(quote, true);
  }

  /* ==========================================================================
     Toast System
     ========================================================================== */
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl || !toastMessageEl) return;
    toastMessageEl.textContent = message;
    toastEl.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  /* ==========================================================================
     Clipboard & Sharing
     ========================================================================== */
  async function copyQuote() {
    if (!currentQuote) return;
    const formattedText = `"${currentQuote.text}" — ${currentQuote.author}`;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(formattedText);
      } else {
        // Fallback for non-https/legacy contexts
        const textArea = document.createElement('textarea');
        textArea.value = formattedText;
        textArea.className = 'visually-hidden';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      showToast('Copied to clipboard!');
    } catch (err) {
      showToast('Failed to copy');
      console.error(err);
    }
  }

  function shareQuote() {
    if (!currentQuote) return;
    const shareText = `"${currentQuote.text}" — ${currentQuote.author}`;

    if (navigator.share) {
      navigator
        .share({
          title: 'Inspiring Quote',
          text: shareText,
        })
        .catch(() => {});
    } else {
      // Fallback: Open Twitter/X intent
      const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText
      )}`;
      window.open(tweetUrl, '_blank', 'noopener,noreferrer');
    }
  }

  /* ==========================================================================
     Text to Speech (Web Speech API)
     ========================================================================== */
  function speakQuote() {
    if (!currentQuote || !('speechSynthesis' in window)) {
      showToast('Speech not supported on this browser');
      return;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      return;
    }

    const textToRead = `${currentQuote.text}. By ${currentQuote.author}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    // Optional voice preference for natural speech
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) =>
        v.lang.startsWith('en') &&
        (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel'))
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    showToast('Playing audio...');
    window.speechSynthesis.speak(utterance);
  }

  /* ==========================================================================
     Helper Utilities
     ========================================================================== */
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /* ==========================================================================
     Event Listeners
     ========================================================================== */
  function attachEventListeners() {
    // Primary trigger: "New Quote" button
    newQuoteBtn.addEventListener('click', handleNewQuoteClick);

    // Secondary actions
    copyBtn.addEventListener('click', copyQuote);
    speakBtn.addEventListener('click', speakQuote);
    shareBtn.addEventListener('click', shareQuote);
    likeBtn.addEventListener('click', toggleFavorite);

    // Filter
    categorySelect.addEventListener('change', (e) => {
      currentCategory = e.target.value;
      handleNewQuoteClick();
    });

    // Theme Switch
    themeToggle.addEventListener('click', toggleTheme);

    // Modal drawer toggle
    favoritesBtn.addEventListener('click', () => {
      renderFavoritesModal();
      favoritesModal.classList.add('open');
      favoritesModal.setAttribute('aria-hidden', 'false');
    });

    closeModalBtn.addEventListener('click', () => {
      favoritesModal.classList.remove('open');
      favoritesModal.setAttribute('aria-hidden', 'true');
    });

    favoritesModal.addEventListener('click', (e) => {
      if (e.target === favoritesModal) {
        favoritesModal.classList.remove('open');
        favoritesModal.setAttribute('aria-hidden', 'true');
      }
    });

    // Keyboard Shortcuts: Space or 'N' for New Quote, 'C' to Copy, 'Escape' to close modal
    window.addEventListener('keydown', (e) => {
      // Don't trigger if user is interacting with a select or modal
      if (['input', 'textarea', 'select'].includes(document.activeElement.tagName.toLowerCase())) {
        return;
      }

      if (e.code === 'Space' || e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        handleNewQuoteClick();
      } else if (e.key === 'c' || e.key === 'C') {
        if (!favoritesModal.classList.contains('open')) {
          e.preventDefault();
          copyQuote();
        }
      } else if (e.key === 'Escape') {
        favoritesModal.classList.remove('open');
        favoritesModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  /* ==========================================================================
     Initialization
     ========================================================================== */
  function init() {
    initTheme();
    loadFavorites();
    attachEventListeners();

    // The app displays a random quote every time the user opens the app
    const { quote, index } = getRandomQuote();
    currentQuoteIndex = index;
    displayQuote(quote, false);
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
