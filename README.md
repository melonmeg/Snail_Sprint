# 🐌 Snail Sprint Trivia Engine

A whimsical, educational, and high-performance **full-stack trivia-sprinting game** powered by React, Tailwind CSS, Express, and **Google Gemini AI**. 

Players guide cute little garden snails down a scrolling perspective racecourse! Every correct trivia answer triggers a speedy boost forward, accompanied by delightful floating reward emojis. Incorrect answers, however, trigger a slimy penalty that slows them down. Best of all, **trivia questions are generated live by Gemini** matching the chosen card pack’s theme and difficulty!

---

## ✨ Features

- **🧠 Real-Time Gemini AI Generation**: Integrates the state-of-the-art **@google/genai** SDK. On every race start, the custom Node/Express backend securely invokes Gemini with structured JSON schemas to generate themed, whimsical, and highly pedagogical trivia card decks.
- **📚 Whimsical Theme Packs**: Select from dedicated trivia card decks:
  - **Cozy Garden** (Botany & nature facts)
  - **Mini Beasts** (Entomology & cool bug facts)
  - **Mystical Fungi** (Mushroom science)
  - **Math Sprint** (Speedy arithmetic garden calculations)
- **🐌 Unique Competitor Snails**: Choose from different whimsical snails, each with distinct, customized attributes such as Speed, Acceleration, and Shell Mass!

---

## 🛠️ Technology Stack

- **Frontend**: [React 18](https://react.dev/), [Vite (SPA Mode)](https://vite.dev/), [Tailwind CSS v4](https://tailwindcss.com/)
- **Backend / API proxy**: [Express](https://expressjs.com/), [TypeScript (TSX runner)](https://github.com/privatenumber/tsx)
- **AI Core**: `@google/genai` TypeScript SDK (utilizing `gemini-3.1-flash-lite` for high-speed structured JSON generation)
- **Build System**: `esbuild` bundling server entrypoints into highly optimized, production-ready CommonJS formats (`dist/server.cjs`) to guarantee smooth container execution.

---

## 🚀 Setting Up Locally

To run the full-stack game locally, follow these simple setup steps:

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- An active [Google AI Studio Gemini API Key](https://aistudio.google.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/snail-sprint-trivia.git
cd snail-sprint-trivia
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory (based on `.env.example`):
```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Direct Development Mode
Start both the Vite SPA asset compiler and the Express API server concurrently:
```bash
npm run dev
```
Open your browser and navigate to **`http://localhost:3000`** to start racing!

---

## 📦 Production Build & Deployment

To optimize static assets and bundle the backend compiler for cloud serving (e.g., Cloud Run, Heroku, VPS):

```bash
# 1. Build and compile production bundle
npm run build

# 2. Start the optimization server
npm run start
```

- The frontend build gets compiled static HTML/CSS/JS into `/dist`.
- The Express API server is compiled by `esbuild` into a single self-contained `/dist/server.cjs` file, perfectly bypassing Node's strict runtime ES Modules path-resolution.


## 🐌 Gameplay Guide

1. **Pick your champion**: Select your favorite snail from the roster, featuring stats optimized for different styles!
2. **Choose your topic**: Tap on "Trivia Packs" to load a deck.
3. **Start the race**: Live AI generation begins! Watch the cute loading animation while Gemini fetches your questions.
4. **Sprint**: Tap the correct bubble answers quickly! Each correct option pushes your speed index higher, generating custom level messages and visual rewards, while mistakes trigger a recovery penalty. First to the checkered blossom banner wins!

---

Enjoy the sprint, and may the slimiest snail win! 🏁🐌🌻
