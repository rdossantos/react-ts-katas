# react-ts-katas

Small, focused katas for rebuilding raw hand-coding muscle memory in **React, TypeScript, CSS, and algorithms** — typed from a blank editor, no AI autocomplete.

Each kata is a self-contained Vite + React + TypeScript project that opens directly in [StackBlitz](https://stackblitz.com) in the browser. Starter files are intentionally minimal: you write the components, state, handlers, and styles yourself.

## How to use

1. Open a kata's **Open in StackBlitz** link.
2. (Optional) Fork the project in StackBlitz to keep your own edits.
3. Write a quick working **v0** first, then iterate through v1 and v2.
4. Turn off any editor AI completions so every line comes from you.

## Katas

| Phase | Kata | Focus | StackBlitz |
| ----- | ---- | ----- | ---------- |
| 1 | [`phase-1/01-wordle-row`](phase-1/01-wordle-row) | `useState`, controlled input, event handlers, mapping a string to tiles, Flexbox row/column | [Open in StackBlitz](https://stackblitz.com/github/rdossantos/react-ts-katas/tree/main/phase-1/01-wordle-row?file=src%2FApp.tsx) |

## Submitting a Solution (PR Workflow)

1. Open any kata in StackBlitz, edit the files, and click **Propose changes / Create PR** (or push a branch and open a PR against `main`).
2. On every PR that touches `phase-1/` or `phase-2/`, GitHub Actions automatically installs dependencies, typechecks (`tsc --noEmit`), and builds each changed kata (plus runs tests if the kata defines a `test` script).
3. Merging the PR archives the full, runnable solution under `solutions/<phase>/<drill>/<YYYY-MM-DD>-pr-<num>/` and restores the clean starter template in `<phase>/<drill>/` on `main`, so the kata is ready for the next attempt. Each archived solution can be opened in StackBlitz directly, e.g. `https://stackblitz.com/github/rdossantos/react-ts-katas/tree/main/solutions/phase-1/01-wordle-row/<YYYY-MM-DD>-pr-<num>`.

> Tip: add the `starter` label when opening a PR that intentionally updates a starter template (or adds a new one) — the archive step is skipped for labeled PRs, and PRs that add a brand-new drill folder are left untouched automatically.

## Phases

- **Phase 1 — Frontend muscle memory:** React hooks, state and callbacks between components, mapping strings/arrays to elements, event handlers, Flexbox layout.
- **Phase 2 — DSA + visualization:** arrays, maps, trees, graphs, BFS/DFS, sliding window, sorting, DP — each paired with an interactive React/CSS visualizer.

## License

MIT
