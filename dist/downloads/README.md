# Lumo Behavioral Finance Demo

Lumo is a React + TypeScript prototype for a behavioral finance assistant aimed at young adults. The demo organizes money into three core buckets:

- Day-to-day living and short-term fun
- Long-term savings and future planning
- Debt payoff and credit health

The app is designed as a presentation-ready mockup with interactive charts, simplified copy, and a Japan-meets-Scandinavian visual direction.

## Demo tabs

- `Short Term`: actual vs planned spending, monthly change, what changed, streak tree, and future-self tradeoff
- `Long Term`: interactive retirement calculator with scenario lines and live inputs
- `Debt`: debt melt calculator with amortization comparisons and payoff summaries
- `Credit Garden`: animated credit factor view with a timeline and score history
- `Overview`: onboarding, product framing, and downloads
- `Notifications`: phone-style behavioral nudge previews with text-thread and lock-screen states

## Tech

- React 19
- TypeScript
- Vite
- Recharts
- Framer Motion

## Project structure

- [`src/App.tsx`](./src/App.tsx): app shell, hero, and tab navigation
- [`src/components`](./src/components): major tab panels and shared UI
- [`src/lib`](./src/lib): deterministic financial simulation and chart logic
- [`src/data/mockData.ts`](./src/data/mockData.ts): presentation data used by the mockup
- [`src/styles.css`](./src/styles.css): theme, layout, and responsive polish

## Run locally

If you already have Node and a package manager installed:

```bash
pnpm install
pnpm dev
```

Then open:

```text
http://127.0.0.1:4173/
```

## Run inside Codex on this machine

This repo includes a helper script that uses the bundled Codex Node runtime when available:

```powershell
.\start-demo.ps1
```

## Notes

- `script.js`, `styles.css`, `serve.js`, and `serve.ps1` are legacy files from the earlier static mockup stage.
- The current working app is the Vite React app rooted in `src/`.
