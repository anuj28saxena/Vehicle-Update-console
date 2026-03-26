# Vehicle Update Console

A real-time dashboard for monitoring and scheduling software updates for a connected vehicle. Built with React 18, TypeScript, Vite, Tailwind CSS, and MSW.

---

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | React 18 |
| Language | TypeScript |
| Bundler | Vite |
| Styling | Tailwind CSS |
| Mocking | MSW (Mock Service Worker) |
| Testing | Vitest + Testing Library |

---

## Getting Started

```bash
npm install
npx msw init public/ --save   # one-time MSW setup
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). MSW starts automatically — confirm with `[MSW] Mocking enabled.` in the console.

---

## Running Tests

```bash
npm run test           # run once
npm run test:watch     # watch mode
npm run test:coverage  # coverage report
```

---

## Project Structure

```
src/
├── components/         # AlertBanner, Header, Scheduler, StatusCard, UpdateList, SidebarNav, InsightsCard
├── features/updates/   # useMonitoring hook + TypeScript types
├── lib/                # API fetch wrappers + unit tests
├── mocks/              # MSW handlers, fixtures, browser/node setup
└── tests/              # Integration tests + Vitest setup
```

---

## Mock API

| Endpoint | Purpose |
|---|---|
| `GET /monitoring` | Returns pending updates + service capacity |
| `POST /acknowledge` | Acknowledges an update; returns 503 when service is busy |
| `POST /schedule` | Proposes a time slot; returns 409 when at capacity |

## Architecture Decisions

**State machine in `useMonitoring`** — monitoring follows `IDLE → CONNECTING → CONNECTED → RETRYING → ERROR`. Modelled with `useReducer` (pure function, easy to test). No external store needed at single-vehicle scope.

**Exponential backoff** — on 503/timeout: `delay = min(1000 * 2^attempt, 30000ms)`. The `StatusCard` renders a live countdown.

**Shared MSW handlers** — same handlers used in dev (browser SW) and tests (MSW Node adapter). No separate test doubles.

**Lazy Scheduler** — wrapped in `React.Suspense`; doesn't block the initial monitoring render.

---

## Accessibility

- `AlertBanner` uses `role="alert"` + `aria-live="assertive"` for critical updates
- Severity levels use color **and** icon — no color-only cues
- All interactive elements keyboard-navigable (Tab / Enter / Space)
- Focus returns to trigger button after scheduler confirms
- Semantic landmarks: `<nav>`, `<main>`, `<section>`, headings in logical order

---

## Trade-offs

- **Polling over WebSocket** — 4s polling makes backoff behavior visible and keeps the implementation focused
- **No persistence** — acknowledged updates reset on refresh (front-end only constraint)
- **Hour-granularity scheduler** — a production version would use a full calendar library with conflict detection
