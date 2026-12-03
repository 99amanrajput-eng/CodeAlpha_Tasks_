# Daily Sparks &bull; Minimal Quote Generator

A clean, modern, minimal quote generator web application built with vanilla JavaScript, modern CSS3, and HTML5.

## 🚀 Features

- **Instant Inspiration on Open**: Displays a randomized quote immediately every time the user launches or refreshes the app.
- **"New Quote" Button**: Intelligently cycles to a different quote on every single click, guaranteeing no immediate duplicates.
- **Clear & Elegant Attribution**: Features distinct, high-contrast typography separating the quote text and the author name with category tags.
- **Clean & Minimal UI**: 
  - Glassmorphic card design with subtle ambient gradients.
  - Serif quote styling (Playfair Display) paired with clean sans-serif UI typography (Plus Jakarta Sans).
  - Smooth fade-in/fade-out transitions between quotes.
  - Dark Mode and Light Mode support with automatic preference detection and persistence.
- **Convenience Actions**:
  - 📋 **Copy to Clipboard**: One-click copying formatted as `"Quote" — Author` with toast feedback.
  - 🔊 **Text-to-Speech (Audio)**: Listen to quotes read aloud using the browser's native Speech Synthesis API.
  - 🐦 **Share**: Quick sharing to Twitter / X or via Web Share API.
  - ❤️ **Favorites Drawer**: Save quotes to a local bookmark list that persists across sessions.
  - 🏷️ **Category Filter**: Filter quotes by Wisdom, Inspiration, Philosophy, Courage, Action, Growth, and more.
- **Keyboard Shortcuts**:
  - <kbd>Space</kbd> or <kbd>N</kbd> &rarr; Generate New Quote
  - <kbd>C</kbd> &rarr; Copy Quote to Clipboard
  - <kbd>Esc</kbd> &rarr; Close Favorites Modal

## 📦 How to Run

### Method 1: Direct in Browser
Simply double-click `index.html` or open it with any web browser (Chrome, Edge, Firefox, Safari).

### Method 2: Local HTTP Server
Using Node.js:
```bash
npx serve .
# or
npm start
```
Then open `http://localhost:3000` in your browser.

## 📁 File Structure

- `index.html` — Clean semantic HTML5 markup.
- `style.css` — Custom design system, CSS variables, dark/light theme, and animations.
- `quotes.js` — Curated collection of 50+ timeless quotes with categories and verified authors.
- `app.js` — Core logic, state management, audio synthesis, clipboard copy, and keyboard events.

