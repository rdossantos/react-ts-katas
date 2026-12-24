# react-ts-katas

Small, focused katas for rebuilding raw hand-coding muscle memory in **React, TypeScript, CSS, and algorithms** — typed from a blank editor, no AI autocomplete.

Each kata is a self-contained Vite + React + TypeScript project that opens directly in the browser with [pr.new](https://pr.new) (StackBlitz's browser editor with built-in branch, commit, and PR buttons). Starter files are intentionally minimal: you write the components, state, handlers, and styles yourself.

## How to use

1. Open [pr.new/rdossantos/react-ts-katas](https://pr.new/rdossantos/react-ts-katas) (or a kata's **Open in pr.new** link below).
2. Start the kata's dev server in the terminal (see the guide below).
3. Write a quick working **v0** first, then iterate through v1 and v2.
4. Turn off any editor AI completions so every line comes from you.
5. Submit your solution as a PR from the browser — no local IDE or git required.

## Katas

| Phase | Kata | Focus | Code here | Preview |
| ----- | ---- | ----- | --------- | ------- |
| 1 | [`phase-1/01-wordle-row`](phase-1/01-wordle-row) | `useState`, controlled input, event handlers, mapping a string to tiles, Flexbox row/column | **[Open in pr.new](https://pr.new/rdossantos/react-ts-katas)** | [StackBlitz preview](https://stackblitz.com/github/rdossantos/react-ts-katas/tree/main/phase-1/01-wordle-row?file=src%2FApp.tsx) |

## Coding & Submitting with `pr.new`

**Step 1 — Open the repo in pr.new.**
Go to [pr.new/rdossantos/react-ts-katas](https://pr.new/rdossantos/react-ts-katas) in your browser.

**Step 2 — Open the kata and start its dev server.**
In the Explorer on the left, expand the kata folder and open its entry file, e.g. `phase-1/01-wordle-row/src/App.tsx`. Then, in the **Terminal** panel at the bottom, run:

```bash
cd phase-1/01-wordle-row && npm install && npm run dev
```

The live preview appears on the right.

![pr.new editor with Drill 1 open](docs/images/pr-new-editor.png)

**Step 3 — Open Source Control.**
Click the **Source Control** icon (the git branch icon) in the left activity bar. On your first visit, sign in with GitHub so you can commit and open pull requests.

![pr.new Source Control panel](docs/images/pr-new-source-control.png)

**Step 4 — Branch, commit, and open a PR.**
1. Click the **`main`** branch button in the top-left bar and create a new branch (e.g. `solution/01-wordle-row`).
2. Back in **Source Control**, enter a commit message and click **Commit & Push**.
3. Click **Open New PR** to open the pull request against `main`.

**Step 5 — Checks and archiving.**
- On every PR that touches `phase-1/` or `phase-2/`, GitHub Actions automatically installs dependencies, typechecks (`tsc --noEmit`), and builds each changed kata (plus runs tests if the kata defines a `test` script).
- When you merge the PR into `main`, the **Archive solution** workflow copies your full, runnable solution to `solutions/<phase>/<drill>/<YYYY-MM-DD>-pr-<num>/` and restores the starter folder in `<phase>/<drill>/` to clean, so the kata is ready for the next attempt. Each archived solution can be opened directly, e.g. `https://stackblitz.com/github/rdossantos/react-ts-katas/tree/main/solutions/phase-1/01-wordle-row/<YYYY-MM-DD>-pr-<num>`.

> Tip: add the `starter` label when opening a PR that intentionally updates a starter template (or adds a new one) — the archive step is skipped for labeled PRs, and PRs that add a brand-new drill folder are left untouched automatically.

> Prefer not to open a PR? You can also paste your StackBlitz fork link or your `App.tsx` / `App.css` into chat for review.

## Phases

- **Phase 1 — Frontend muscle memory:** React hooks, state and callbacks between components, mapping strings/arrays to elements, event handlers, Flexbox layout.
- **Phase 2 — DSA + visualization:** arrays, maps, trees, graphs, BFS/DFS, sliding window, sorting, DP — each paired with an interactive React/CSS visualizer.

## License

MIT
