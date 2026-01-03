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

---

## Desktop & Mobile (Tauri)

This application can also be run as a native Desktop or Android app using [Tauri](https://tauri.app/).

### Commands

| Platform | Development | Build |
| :--- | :--- | :--- |
| **Web** | `npm run dev` | `npm run build` |
| **Desktop** | `npm run tauri:dev` | `npm run tauri:build` |
| **Android** | `npm run tauri:android:dev` | `npm run tauri:android:build` |

### Setup & Prerequisites

Building for Desktop or Android requires specific system dependencies (Rust, JDK, Android SDK). 

## Features
- **Configurable**: Choose operations, difficulty, and timer (Stopwatch/Countdown).
- **Practice Mode**: Distraction-free interface with instant feedback.
- **Results**: Detailed breakdown of accuracy and speed.
- **History**: Local history of past sessions to track progress.
