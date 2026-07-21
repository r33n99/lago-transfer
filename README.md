# LAGO — private transfer booking flow

A production-style booking flow for a chauffeured transfer service between Milan airports and the Italian lakes. Built to demonstrate how I structure a real product frontend in the React ecosystem: multi-step checkout, shared client/server validation, priced quotes, and state that survives a page refresh.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript (strict) · Zustand · Zod · Tailwind CSS v4 · Vitest

## Running it

```bash
npm install
npm run dev    # http://localhost:3000
npm test       # unit tests (pricing + store)
npm run build  # type-check + production build
```

## What's inside

- **Catalog → checkout funnel.** Home page lists routes and vehicle classes (server components, SSG for `/fleet/[slug]` via `generateStaticParams`). A route card deep-links into the wizard with `?route=` — the URL is part of the state.
- **Four-step wizard** (`/book`): trip → vehicle → passenger → review. Steps are guarded: you can't jump ahead of incomplete data, and changing the route invalidates the chosen vehicle (its price no longer applies).
- **Zustand store with `persist`** to `sessionStorage`, so a refresh mid-checkout doesn't lose the booking. The wizard renders after mount to avoid hydrating server markup against persisted client state.
- **One source of truth for validation.** Zod schemas in `src/lib/validation.ts` power both per-field client validation (on blur) and the API route's server-side check. The server also **recomputes the price** — the client quote is display only.
- **Pure, tested pricing logic** (`src/lib/pricing.ts`): base fare + per-km, minimum fare, 15% night surcharge (22:00–06:00), return multiplier, rounding up to €5. Covered by Vitest along with the store's guard logic.
- **Mock payment API** (`POST /api/bookings`): validates, simulates provider latency, returns a booking reference. In production this is where a Stripe PaymentIntent would be created.

## Architecture decisions

**Why Zustand and not Context?** The checkout state is written from many components and read selectively. With Context, every keystroke in the passenger form would re-render the whole wizard subtree; Zustand's selector subscriptions keep re-renders local, and the store is trivially unit-testable outside React.

**Why validation in `lib`, not in components?** The same schema must reject bad data on the client (UX) and on the server (safety). Duplicating rules drifts; importing one Zod schema from both sides can't.

**Why does the server recompute the total?** Any price computed in the browser is user input. The API treats the client's quote as untrusted and derives the charge from route + vehicle + time itself.

**Why session, not local, storage?** A booking in progress is a session-scoped draft. Persisting it across days would surface stale dates and prices.

## Project structure

```
src/
  app/            # routes: home, /book, /fleet/[slug], /api/bookings
  components/     # route-line motif, booking wizard + steps
  lib/            # data, pricing (tested), zod schemas
  store/          # zustand checkout store (tested)
```

---

Demo project — no real rides, no real charges.
