import './App.css';

const TARGET_WORD = 'REACT';

// Phase 1 · Drill 1 — Wordle Row. Write everything from memory; ship a quick v0 first.
//
// v0: Controlled text input (max 5 letters, uppercase) + a Flexbox row of 5 tiles
//     showing the typed letters live.
// v1: Submit the guess (Enter or a button) and score each tile vs TARGET_WORD:
//     green = right letter, right spot · yellow = in word, wrong spot · gray = absent.
// v2: Stack up to 6 submitted rows in a Flexbox column + a Reset button.

export default function App() {
  return (
    <main className="app">
      <h1>Wordle Row</h1>
    </main>
  );
}
