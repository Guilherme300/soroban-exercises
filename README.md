# Soroban Mental Calculation App

A focused, premium web application for practicing Soroban mental math logic.

## Logic & Architecture

### Core Modules
- **Math Engine (`src/core/math-engine.ts`)**: Generates valid integer arithmetic problems.
  - Supports Addition, Subtraction, Multiplication, Division.
  - Generates multi-step mental math chains (e.g., `A + B - C`).
  - Ensures integer results for Division.
- **Difficulty config (`src/core/difficulty-rules.ts`)**: Defines parameters for Easy, Medium, Hard.

### State Management
- **AppContext (`src/context/AppContext.tsx`)**: Global Store.
  - Manages User Configuration (Timer, Operations).
  - Tracks Active Session state (Timing, current exercise).
  - Persists History to `localStorage`.

### Internationalization
- **I18n (`src/i18n`)**: Built-in Dictionary (Portuguese/English).

### Design
- **Styling**: Vanilla CSS with modern CSS Variables (HSL) in `src/index.css`.
- **Theme**: Dark "Premium" Blue aesthetic.
- **Components**: Functional, reusable UI components in `src/components`.

---

## How to Run Locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Dev Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Access `http://localhost:5173`.

## Features
- **Configurable**: Choose operations, difficulty, and timer (Stopwatch/Countdown).
- **Practice Mode**: Distraction-free interface with instant feedback.
- **Results**: Detailed breakdown of accuracy and speed.
- **History**: Local history of past sessions to track progress.
