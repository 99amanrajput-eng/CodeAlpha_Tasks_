# LingoFlow &bull; Interactive Language Learning Application

An interactive, responsive, and feature-rich language learning web application crafted with vanilla JavaScript, modern CSS3 (with 3D transforms & glassmorphism), and HTML5.

---

## 🌟 Key Features

### 1. Multi-Language Support
Switch seamlessly between 5 major world languages:
- 🇪🇸 **Spanish (Español)**
- 🇫🇷 **French (Français)**
- 🇩🇪 **German (Deutsch)**
- 🇯🇵 **Japanese (日本語)**
- 🇮🇹 **Italian (Italiano)**

### 2. Daily Bite-Sized Lessons
- Step-by-step guided lessons with progress tracker.
- Pronunciation guides and phonetics for every term.
- **Audio Pronunciation** using the Web Speech API with native accents and a 🐢 **Slow Mode (0.7x)** for learners.
- Contextual example sentences with translations.
- Grammatical tips, cultural context notes, and mnemonics.
- "Mark as Mastered (+10 XP)" and "Need Practice" buttons.

### 3. Interactive 3D Flashcards
- Realistic 3D card flip animation with `<kbd>Space</kbd>` or click.
- Spaced-repetition action buttons: **Got It! (+5 XP)** vs. **Need Practice**.
- Category filter pills: *All*, *Vocabulary*, *Phrases*, *Grammar*.
- Deck shuffle option and card counter.

### 4. Practice Tests & Quizzes
- Dynamic test generator with multiple challenge types:
  - **Translation Challenges**: Select the right translation from 4 options.
  - **Reverse Vocabulary**: Translate English into the target language.
  - **Listening Challenges**: Native speech audio playback with matching questions.
- Instant feedback with explanation, custom Web Audio synthesized chimes (C5 &rarr; G5 chime / low buzz), and visual cues.
- Results breakdown with final accuracy %, XP rewards, and review of incorrect answers.

### 5. Vocabulary Bank & Explorer
- Instant real-time search across terms, translations, and phonetics.
- Category filters.
- Audio buttons on every card.
- Visual mastery indicators (Mastered vs. In Progress).

### 6. Progress, Streaks & Gamification
- **Daily Streak Counter (🔥)**: Tracks consecutive days active.
- **Experience Points (⚡ XP)** & 5-tier Fluency Levels (Novice &rarr; Apprentice &rarr; Explorer &rarr; Conversationalist &rarr; Polyglot Master) with celebratory fanfare sounds upon level up.
- Accuracy tracking and quiz stats.

### 7. Cloud Sync & Data Portability
- **100% Offline Capability**: Uses `localStorage` so all progress is saved automatically.
- **JSON Export / Import**: Download or upload learning progress backups.
- **Firebase Sync**: Connect Firebase Realtime Database or Firestore for multi-device sync.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>Space</kbd> | Flip active 3D Flashcard |
| <kbd>&larr;</kbd> | Previous lesson item / Previous flashcard |
| <kbd>&rarr;</kbd> | Next lesson item / Next flashcard |

---

## 🚀 How to Run

### Method 1: Direct in Any Web Browser
Simply double-click [`index.html`](file:///c:/Users/PANKAJ/Desktop/project/index.html) or open it with Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari.

### Method 2: Local HTTP Server (Node.js)
```bash
npx serve .
# or
npm start
```
Then visit `http://localhost:3000` in your browser.

---

## 📁 File Structure

```
c:\Users\PANKAJ\Desktop\project\
  ├── index.html            # Main semantic interface
  ├── style.css             # Design system, 3D flip card, responsive themes
  ├── package.json          # Node config & serve scripts
  ├── README.md             # Documentation
  ├── data\
  │   └── curriculum.js     # Multilingual curriculum database
  └── js\
      ├── storage.js        # XP, streaks, level system, and export/import
      ├── audio.js          # Web Speech API + Web Audio synthesizer
      └── app.js            # App controller, quizzes, flashcards, tabs
```

