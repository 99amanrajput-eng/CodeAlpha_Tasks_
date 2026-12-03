/**
 * LingoFlow Storage & Progress Management
 * Handles local persistence, streaks, XP, level calculations, and cloud sync export/import.
 */

const STORAGE_KEY = 'lingoflow_state_v1';

class StorageManager {
  constructor() {
    this.state = this.loadState();
    this.checkAndUpdateStreak();
  }

  getDefaultState() {
    return {
      currentLanguage: 'es',
      xp: 0,
      streak: 1,
      lastActiveDate: this.getTodayDateString(),
      mastered: {}, // { [langCode]: ['item_id_1', ...] }
      reviewList: {}, // { [langCode]: ['item_id_2', ...] }
      quizHistory: [], // [ { date, lang, score, total, xpEarned } ]
      completedLessons: {}, // { [langCode]: ['item_id_1', ...] }
      audioSpeed: 1.0,
      theme: 'light',
      cloudSyncConfig: null
    };
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this.getDefaultState();
      const parsed = JSON.parse(raw);
      // Merge with default to guarantee all keys exist
      return Object.assign(this.getDefaultState(), parsed);
    } catch (err) {
      console.warn('Failed to parse localStorage state:', err);
      return this.getDefaultState();
    }
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (err) {
      console.error('Failed to save state to localStorage:', err);
    }
  }

  getTodayDateString() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  checkAndUpdateStreak() {
    const today = this.getTodayDateString();
    const lastActive = this.state.lastActiveDate;

    if (!lastActive) {
      this.state.streak = 1;
      this.state.lastActiveDate = today;
      this.saveState();
      return;
    }

    if (lastActive === today) {
      // Already active today, maintain streak
      return;
    }

    // Check difference in days
    const lastDate = new Date(lastActive);
    const currDate = new Date(today);
    const diffTime = currDate.getTime() - lastDate.getTime();
    const diffDays = Math.round(diffTime / (1000 * 3600 * 24));

    if (diffDays === 1) {
      // Active yesterday, increment streak
      this.state.streak = (this.state.streak || 0) + 1;
    } else if (diffDays > 1) {
      // Streak broken, reset to 1
      this.state.streak = 1;
    }
    this.state.lastActiveDate = today;
    this.saveState();
  }

  addXP(amount) {
    const oldLevel = this.getLevelInfo().level;
    this.state.xp = Math.max(0, (this.state.xp || 0) + amount);
    this.checkAndUpdateStreak();
    this.saveState();
    const newLevel = this.getLevelInfo().level;
    return {
      totalXP: this.state.xp,
      leveledUp: newLevel > oldLevel,
      newLevel: newLevel
    };
  }

  getLevelInfo() {
    const xp = this.state.xp || 0;
    // Level tiers
    const tiers = [
      { level: 1, title: 'Novice', min: 0, max: 100 },
      { level: 2, title: 'Apprentice', min: 100, max: 250 },
      { level: 3, title: 'Explorer', min: 250, max: 500 },
      { level: 4, title: 'Conversationalist', min: 500, max: 1000 },
      { level: 5, title: 'Polyglot Master', min: 1000, max: 2000 }
    ];

    let currentTier = tiers[0];
    for (let i = 0; i < tiers.length; i++) {
      if (xp >= tiers[i].min) {
        currentTier = tiers[i];
      }
    }

    const range = currentTier.max - currentTier.min;
    const progressInTier = Math.min(xp - currentTier.min, range);
    const progressPercent = Math.min(100, Math.round((progressInTier / range) * 100));

    return {
      level: currentTier.level,
      title: currentTier.title,
      xp: xp,
      nextLevelXP: currentTier.max,
      progressPercent: progressPercent
    };
  }

  // Language & Item Mastery Helpers
  getCurrentLanguage() {
    return this.state.currentLanguage || 'es';
  }

  setCurrentLanguage(langCode) {
    this.state.currentLanguage = langCode;
    this.saveState();
  }

  isMastered(langCode, itemId) {
    const langMastered = this.state.mastered[langCode] || [];
    return langMastered.includes(itemId);
  }

  markMastered(langCode, itemId) {
    if (!this.state.mastered[langCode]) {
      this.state.mastered[langCode] = [];
    }
    if (!this.state.mastered[langCode].includes(itemId)) {
      this.state.mastered[langCode].push(itemId);
    }
    // Remove from review list if present
    if (this.state.reviewList[langCode]) {
      this.state.reviewList[langCode] = this.state.reviewList[langCode].filter(id => id !== itemId);
    }
    this.addXP(10);
    this.saveState();
  }

  markNeedsReview(langCode, itemId) {
    if (!this.state.reviewList[langCode]) {
      this.state.reviewList[langCode] = [];
    }
    if (!this.state.reviewList[langCode].includes(itemId)) {
      this.state.reviewList[langCode].push(itemId);
    }
    // Remove from mastered if previously mastered
    if (this.state.mastered[langCode]) {
      this.state.mastered[langCode] = this.state.mastered[langCode].filter(id => id !== itemId);
    }
    this.saveState();
  }

  recordQuiz(result) {
    // result: { date, lang, score, total, xpEarned }
    if (!this.state.quizHistory) {
      this.state.quizHistory = [];
    }
    this.state.quizHistory.unshift({
      ...result,
      date: new Date().toISOString()
    });
    // Keep last 30 quiz attempts
    if (this.state.quizHistory.length > 30) {
      this.state.quizHistory.pop();
    }
    this.addXP(result.xpEarned || 0);
    this.saveState();
  }

  getLanguageStats(langCode, totalItemsInLang) {
    const masteredCount = (this.state.mastered[langCode] || []).length;
    const reviewCount = (this.state.reviewList[langCode] || []).length;
    const completionPercent = totalItemsInLang > 0 ? Math.round((masteredCount / totalItemsInLang) * 100) : 0;

    // Filter quiz history for this language
    const langQuizzes = (this.state.quizHistory || []).filter(q => q.lang === langCode);
    let totalScore = 0;
    let totalPossible = 0;
    langQuizzes.forEach(q => {
      totalScore += q.score;
      totalPossible += q.total;
    });
    const accuracy = totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;

    return {
      masteredCount,
      reviewCount,
      completionPercent,
      quizzesTaken: langQuizzes.length,
      accuracy
    };
  }

  // Backup & Import/Export
  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importJSON(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (typeof data !== 'object' || data === null) {
        throw new Error('Invalid format');
      }
      this.state = Object.assign(this.getDefaultState(), data);
      this.saveState();
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  resetCurrentLanguage(langCode) {
    if (this.state.mastered[langCode]) {
      delete this.state.mastered[langCode];
    }
    if (this.state.reviewList[langCode]) {
      delete this.state.reviewList[langCode];
    }
    this.saveState();
  }

  resetAll() {
    this.state = this.getDefaultState();
    this.saveState();
  }
}

// Global instance
window.storageManager = new StorageManager();

