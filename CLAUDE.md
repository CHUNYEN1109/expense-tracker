# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

Starter project for a Claude Code course: a React expense tracker that **intentionally** ships with a bug, poor UI, and messy code, all meant to be fixed incrementally. Expect to refactor; don't assume existing patterns are conventions to preserve.

## Commands

```bash
npm install
npm run dev      # Vite dev server at http://localhost:5173
npm run build    # production build to dist/
npm run lint     # ESLint (flat config, eslint.config.js)
npm run preview  # serve the production build
```

There is no test framework configured.

## Architecture

- Vite + React 19, plain JavaScript (JSX, no TypeScript). Entry: `index.html` → `src/main.jsx` → `src/App.jsx`.
- `src/App.jsx` owns the `transactions` list (seeded in `useState`) and the category filter (shared by the envelopes and the list), and composes four children:
  - `Summary.jsx`: computes income/expense totals and states them as one headline sentence.
  - `Envelopes.jsx`: one "envelope" per spending category, filled by that category's share of total spending; clicking one sets the category filter (click again to clear).
  - `TransactionForm.jsx`: owns its own input state; builds a transaction and hands it to App via `onAdd`.
  - `TransactionList.jsx`: owns the type filter, reads the category filter from App, and renders the filtered, date-sorted rows; each row's Delete button calls `onDelete(id)`. State is in-memory `useState` only; there is no persistence or backend.
- Shared data: `src/categories.js` (category list, per-category colors, `capitalize`) and `src/format.js` (`formatMoney`, `formatDate`).
- Styling: design tokens and global styles in `src/index.css`, component styles in `src/App.css` (plain CSS, class names referenced directly in JSX). Font: Bricolage Grotesque, loaded in `index.html`.
- Transaction `amount` is always a **number** (the form input string is converted with `Number()` on submit); the income/expense totals rely on this when summing.
