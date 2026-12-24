# Phase 1 · Drill 1 — Wordle Row

**[▶ Open in pr.new](https://pr.new/rdossantos/react-ts-katas)** · [Quick preview in StackBlitz](https://stackblitz.com/github/rdossantos/react-ts-katas/tree/main/phase-1/01-wordle-row?file=src%2FApp.tsx)

Open `src/App.tsx`, then start the dev server in the bottom terminal:

```bash
cd phase-1/01-wordle-row && npm install && npm run dev
```

When you're done, submit from the browser: create a branch, **Commit & Push**, then **Open New PR** (see [Coding & Submitting with pr.new](../../README.md#coding--submitting-with-prnew)).

Rebuild `useState`, controlled inputs, event handlers, mapping a string to elements, and Flexbox from a blank editor. `src/App.tsx` starts as an empty skeleton — you write the rest.

Target word: `REACT` (kept in `TARGET_WORD`).

## Milestones

### v0 — Live input row
- A controlled text input that accepts at most 5 letters and shows them uppercase.
- A Flexbox **row** of 5 tiles that shows the currently typed letters live (empty tiles stay blank).

### v1 — Submit and score
- Submit the guess with **Enter** or a button (only when 5 letters are typed).
- Score each tile against `TARGET_WORD`:
  - 🟩 **green** — right letter, right spot
  - 🟨 **yellow** — letter is in the word, wrong spot
  - ⬜ **gray** — letter not in the word
- Bonus: handle duplicate letters correctly (a letter shouldn't be marked yellow more times than it appears in the target).

### v2 — Board
- Stack up to **6** submitted rows in a Flexbox **column**.
- Clear the input after each submit; stop accepting guesses after 6 rows or a correct guess.
- Add a **Reset** button that clears the board and input.

## Habits
- Type a quick working v0 before polishing.
- Keep AI autocomplete off.

## Local run (optional)
```bash
npm install
npm run dev
```
