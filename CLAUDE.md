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
- The entire app lives in one component, `src/App.jsx`: seed transaction data, form state, filter state, derived totals (income/expenses/balance), the add-transaction form, and the filtered transactions table. State is in-memory `useState` only; there is no persistence or backend.
- Styling: global styles in `src/index.css`, component styles in `src/App.css` (plain CSS, class names referenced directly in JSX).

## Known issues in the starter code

- Transaction `amount` values are stored as **strings** (both in seed data and from the form input), so the `reduce` totals concatenate strings instead of summing numbers.
- Seed data has "Freelance Work" typed as `expense` despite its `salary` category.
