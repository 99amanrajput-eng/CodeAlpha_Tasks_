/**
 * LingoFlow Audio & Speech Engine
 * Web Speech API for authentic pronunciations + Web Audio API for offline sound effects.
 */

class AudioEngine {
  constructor() {
    this.synth = window.speechSynthesis || null;
    this.audioCtx = null;
    this.soundEnabled = true;
    this.voices = [];
    this.initVoices();
  }

  initVoices() {
    if (!this.synth) return;
    const loadVoices = () => {
      this.voices = this.synth.getVoices();
    };
    loadVoices();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = loadVoices;
    }
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  /**
   * Speak foreign word/phrase using SpeechSynthesis
   */
  speak(text, langCode, isSlow = false, callbacks = {}) {
    if (!this.synth) {
      if (callbacks.onError) callbacks.onError('Speech synthesis not supported');
      return;
    }

    // Cancel ongoing speech
    this.synth.cancel();

    // Clean text: strip parenthetical romaji/translations like "こんにちは (Konnichiwa)" -> "こんにちは"
    const cleanedText = text.replace(/\s*\([^)]*\)/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanedText);

    // Map language code to standard BCP-47 locale
    const localeMap = {
      es: 'es-ES',
      fr: 'fr-FR',
      de: 'de-DE',
      ja: 'ja-JP',
      it: 'it-IT'
    };
    const targetLocale = localeMap[langCode] || 'en-US';
    utterance.lang = targetLocale;

    // Pick best matching voice
    if (this.voices.length > 0) {
      const match = this.voices.find(v => v.lang === targetLocale || v.lang.startsWith(langCode));
      if (match) utterance.voice = match;
    }

    utterance.rate = isSlow ? 0.7 : 0.95;
    utterance.pitch = 1.0;

    if (callbacks.onStart) utterance.onstart = callbacks.onStart;
    if (callbacks.onEnd) utterance.onend = callbacks.onEnd;
    utterance.onerror = (e) => {
      if (callbacks.onError) callbacks.onError(e);
    };

    this.synth.speak(utterance);
  }

  /**
   * Web Audio API synthesized sound effects
   */
  playCorrect() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Two-note ascending chime (E5 -> G5)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(659.25, now); // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12); // G5

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      // Audio autoplay policy catch
    }
  }

  playIncorrect() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Gentle low double-tone buzz
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(180, now + 0.12);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.28);
    } catch (e) {}
  }

  playFlip() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.08);

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {}
  }

  playLevelUp() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Fanfare arpeggio (C5, E5, G5, C6)
      const freqs = [523.25, 659.25, 783.99, 1046.50];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);

        gain.gain.setValueAtTime(0.18, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.25);
      });
    } catch (e) {}
  }
}

// Global audio engine
window.audioEngine = new AudioEngine();

