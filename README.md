# FinTrack

A personal finance dashboard for tracking income, expenses, budgets, and spending analytics. Built with React 19 and TypeScript, with all data stored locally in the browser.

**Live:** [fintrack.krishnadiamesso.dev](https://fintrack.krishnadiamesso.dev)

## Features

- **Dashboard** — Balance, income, expenses, savings rate, and an income vs. expenses chart
- **Transactions** — Add, edit, delete with search, type/category filtering, and sorting
- **Budgets** — Monthly spending limits per category with progress tracking and over-budget alerts
- **Analytics** — Summary metrics, charts, and date range filtering
- **Settings** — Light/dark theme, multi-currency (CAD, USD, EUR), data management

## Tech Stack

- React 19, TypeScript, Vite
- Tailwind CSS 4
- Recharts
- Vitest + Testing Library
- Playwright
- Docker + Nginx + Kamal

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm test` | Run unit/component tests (Vitest) |
| `npm run test:e2e` | Run end-to-end tests (Playwright) |
| `npm run test:e2e:ui` | Run e2e tests with Playwright UI |
| `npm run lint` | Lint with ESLint |
| `npm run format` | Format with Prettier |
| `npm run typecheck` | Run TypeScript type checking |

## Project Structure

```
src/
  components/     # Reusable UI components
  hooks/          # Custom React hooks
  pages/          # Page-level components
  types/          # TypeScript type definitions
  utils/          # Utility functions and calculations
  data/           # Mock/seed data
tests/
  components/     # Component tests
  hooks/          # Hook tests
  pages/          # Page tests
  utils/          # Utility tests
  e2e/            # Playwright end-to-end tests
```

## Deployment

Deployed to a Hetzner VPS via Kamal with a multi-stage Docker build (Node → Nginx). SSL is handled automatically by kamal-proxy via Let's Encrypt.

```bash
kamal setup    # First deploy
kamal deploy   # Subsequent deploys
```
