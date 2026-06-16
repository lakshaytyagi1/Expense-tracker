# 🪞 Final Reflection

**Author:** Lakshay Tyagi  
**Project:** Expense Tracker (MERN Stack)

---

## What I Built

A full-stack personal finance tracker with:
- Secure JWT-based authentication
- Full transaction CRUD (income + expenses)
- Real-time dashboard with Recharts visualisations
- Category-based filtering and date range search
- CSV export
- Fully responsive UI with Tailwind CSS

---

## Key Learnings

### Technical
1. **MongoDB Aggregation Pipelines** — Writing the `$group` and `$match` stages for the summary endpoint was new and powerful. It's much more efficient than fetching all records and computing in JavaScript.
2. **React Context vs Redux** — For a medium-complexity app, Context + custom hooks is perfectly adequate. The mental overhead of Redux wasn't justified here.
3. **Vite Proxy** — Using Vite's dev-server proxy to forward API calls removed the need for environment-based URL switching during development.
4. **Recharts Responsive Containers** — Charts need explicit height in their parent containers; percentage-based height in flex/grid layouts can be zero.
5. **Date Handling** — Timezones are always a source of bugs. Normalising to UTC at the point of storage prevents most issues.

### Process
1. **Planning pays off** — The upfront planning document saved significant time by avoiding scope creep and architectural dead-ends.
2. **Commit early and often** — Small, focused commits make it easy to trace when and why a decision was made.
3. **AI as a pair programmer** — AI tools are most useful for boilerplate and explaining concepts, but require human judgment for business logic and UX decisions.

---

## Challenges

| Challenge | Solution |
|---|---|
| Auth state flash on page refresh | Added `isLoading` state, delay render until auth resolved |
| CORS in development | Vite proxy config |
| Recharts in modal | Explicit pixel height on container |
| Date range timezone bugs | Store/compare in UTC |
| CSV export with special characters | Used encodeURIComponent on values |

---

## AI Usage Experience

AI tools significantly accelerated development, especially for:
- Setting up boilerplate (server, middleware, routing)
- Explaining unfamiliar APIs (Recharts, date-fns)
- Debugging error messages quickly

However, AI was not a replacement for:
- Making UX decisions
- Writing business logic (aggregations, filtering)
- Understanding *why* something works, not just that it does
- Integration — making all pieces work together seamlessly

The best workflow was: **AI generates a starting point → I read and understand it → I modify and integrate it → I own the final code.**

---

## Areas for Future Improvement

1. **Recurring Transactions** — Auto-add monthly bills
2. **Budget Goals** — Set monthly limits per category, alert on overspend
3. **Multi-currency** — Currency conversion via API
4. **Email Notifications** — Weekly spending summary via email
5. **OAuth Login** — Google / GitHub sign-in
6. **PWA** — Offline support and mobile install
7. **Data Visualisation** — More chart types, year-over-year comparison
8. **httpOnly Cookies** — More secure JWT storage for production

---

## Final Thoughts

This project reinforced that good software comes from a combination of planning, iterative development, and willingness to refactor. The MERN stack remains a productive choice for full-stack JavaScript applications. AI tools are genuinely useful when used as a collaborator rather than a crutch — the developer must remain in the driver's seat.
