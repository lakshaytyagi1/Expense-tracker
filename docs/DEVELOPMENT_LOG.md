# 📓 Development Log

**Author:** Lakshay Tyagi

A chronological log of decisions, challenges, iterations, and progress during development.

---

## Day 1 — Project Setup & Planning

**Goal:** Define scope, set up repo, scaffold structure.

**Decisions:**
- Chose MERN over alternatives (PERN/MEAN) due to familiarity and JSON-native MongoDB being ideal for financial records.
- Decided against Redux — React Context is sufficient for the app's state complexity.
- Chose Recharts over Chart.js for better React integration and smaller bundle.
- Vite over CRA — significantly faster dev server and build times.
- Tailwind CSS for utility-first styling — rapid UI development.

**Actions:**
- Created folder structure
- Wrote PLANNING.md with full architecture and DB design
- Initialised `package.json` files for both backend and frontend

---

## Day 2 — Backend Foundation

**Goal:** Working API with auth and transaction CRUD.

**Decisions:**
- Stored JWT in `localStorage` (simpler for personal-project scope; production should use httpOnly cookies).
- Used `express-validator` for input validation server-side.
- Chose `bcryptjs` (pure JS) over native `bcrypt` to avoid native module compilation issues.

**Challenges:**
- CORS issue when testing with Postman — solved by setting `credentials: true` and specifying origin.
- MongoDB connection string needed `useNewUrlParser` and `useUnifiedTopology` flags for older Mongoose compatibility.

**Iterations:**
- Initially had validation in routes, moved to controllers for cleaner route files.
- Added `getSummary` endpoint after realising dashboard needed aggregated data, not raw transactions.

---

## Day 3 — Frontend Scaffold & Auth UI

**Goal:** React app with routing, auth context, login/register pages.

**Decisions:**
- Used React Router v6 with `<Outlet>` for protected route layout.
- Auth state persisted to localStorage on login, cleared on logout.
- Added a loading spinner during auth check on mount to prevent UI flash.

**Challenges:**
- Protected route redirect caused a flicker — fixed with an `isLoading` state in AuthContext that delays rendering until auth is determined.
- Form submission on Enter key not working — added `type="submit"` to buttons inside forms.

---

## Day 4 — Dashboard & Transaction UI

**Goal:** Main dashboard with charts, transaction list with add/edit/delete.

**Decisions:**
- Modal for add/edit (same component, different mode) to keep the UI clean.
- Pie chart shows top 6 categories, rest grouped as "Other".
- Line chart aggregates by month for the last 6 months.
- Used `date-fns` for all date formatting/manipulation.

**Challenges:**
- Recharts responsive container didn't work inside a modal — fixed by giving the container explicit height.
- Transaction list re-fetch after add/edit/delete — solved with a `refresh` counter in context that triggers `useEffect`.

**Iterations:**
- First version of the transaction list was a plain `<table>` — replaced with card-style list for better mobile UX.
- Added colour coding: green for income, red for expense.

---

## Day 5 — Filters, Search & Polish

**Goal:** Filtering, search, CSV export, responsive tweaks.

**Decisions:**
- Client-side filtering (not API) for instant UX — data volume for personal tracker is small.
- CSV export using vanilla JS (no library needed for this simplicity).
- Added skeleton loading states instead of spinners for better perceived performance.

**Challenges:**
- Date range filter with timezone offsets caused off-by-one issues — normalised all dates to UTC midnight.
- Mobile nav hamburger menu — implemented with a simple toggle state, no external library.

---

## Feature Iterations Summary

| Feature | v1 | v2 | Reason for Change |
|---|---|---|---|
| Transaction display | Plain table | Card list | Mobile UX |
| Chart data | Hardcoded | Real API data | Accuracy |
| Validation | Client only | Client + Server | Security |
| Loading state | Spinner | Skeleton cards | Better UX |
| Date filter | None | Date range picker | User request |

---

## Known Limitations

- No multi-currency support
- No recurring transaction scheduler
- No data backup/export beyond CSV
- JWT doesn't auto-refresh (user must re-login after expiry)
- No email verification on registration
