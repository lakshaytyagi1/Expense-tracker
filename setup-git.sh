#!/bin/bash
# ============================================================
#  Git Setup Script — Expense Tracker
#  Run this ONCE after cloning your empty GitHub repo into
#  the expense-tracker folder, or after copying these files
#  into your repo directory.
#
#  Usage:
#    chmod +x setup-git.sh
#    ./setup-git.sh
#
#  This creates a clean commit history as Lakshay Tyagi.
# ============================================================

set -e  # Exit on any error

# ---- Configure git author (only for this repo) ----
git config user.name "Lakshay Tyagi"
git config user.email "lakshaytyagi@example.com"   # <-- change to your real email

echo "✅ Git author set to: Lakshay Tyagi"

# ---- Init if not already a repo ----
if [ ! -d ".git" ]; then
  git init
  echo "✅ Initialised new git repository"
fi

# ===========================================================
# COMMIT 1 — Project planning & architecture
# ===========================================================
git add docs/PLANNING.md README.md LICENSE .gitignore
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "docs: add project planning document and README

- Define problem statement and application overview
- Document architecture, DB schema, and API endpoints
- List features with priority levels
- Set development milestones (M1–M10)
- Add MIT license"

# ===========================================================
# COMMIT 2 — Backend project scaffold
# ===========================================================
git add backend/package.json backend/.env.example backend/.gitignore
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "chore(backend): initialise Node.js project with dependencies

- Add express, mongoose, bcryptjs, jsonwebtoken
- Add express-validator for input validation
- Configure nodemon for development
- Add .env.example with required variables"

# ===========================================================
# COMMIT 3 — Database connection and models
# ===========================================================
git add backend/config/ backend/models/
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(backend): add MongoDB connection and Mongoose models

- connectDB helper with error handling and process exit on failure
- User model: name, email, bcrypt-hashed password, timestamps
- Pre-save hook to hash password on create/update
- Transaction model: type, amount, category, description, date
- Define 12 categories as enum
- Add compound indexes for user+date and user+category queries"

# ===========================================================
# COMMIT 4 — Auth middleware and error handler
# ===========================================================
git add backend/middleware/
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(backend): add JWT auth middleware and global error handler

- protect middleware: extract Bearer token, verify JWT, attach user
- Handle TokenExpiredError with friendly message
- errorHandler: normalise Mongoose CastError, duplicate key, validation
- Strip stack trace in production"

# ===========================================================
# COMMIT 5 — Auth controller and routes
# ===========================================================
git add backend/controllers/authController.js backend/routes/authRoutes.js
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(backend): implement user authentication endpoints

- POST /api/auth/register with express-validator checks
- POST /api/auth/login with password comparison
- GET /api/auth/me (protected) returns current user profile
- generateToken helper uses JWT_SECRET and JWT_EXPIRE from env"

# ===========================================================
# COMMIT 6 — Transaction controller and routes
# ===========================================================
git add backend/controllers/transactionController.js backend/routes/transactionRoutes.js
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(backend): implement transaction CRUD and dashboard summary

- GET /api/transactions with query filters (type, category, date, search)
- POST /api/transactions with full validation
- PUT /api/transactions/:id — ownership check before update
- DELETE /api/transactions/:id — ownership check before delete
- GET /api/transactions/summary: MongoDB aggregation pipeline
  - Total income and expense
  - Expense breakdown by category (pie chart data)
  - Monthly trend for last 6 months (line chart data)
  - 5 most recent transactions"

# ===========================================================
# COMMIT 7 — Express server entry point
# ===========================================================
git add backend/server.js
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(backend): configure Express server with CORS and routes

- Connect MongoDB on startup
- CORS configured with CLIENT_ORIGIN env variable
- Mount auth and transaction routers
- Health check endpoint GET /api/health
- 404 handler for unknown routes
- Global error handler as last middleware"

# ===========================================================
# COMMIT 8 — Frontend scaffold
# ===========================================================
git add frontend/package.json frontend/vite.config.js \
        frontend/tailwind.config.js frontend/postcss.config.js \
        frontend/index.html
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "chore(frontend): scaffold Vite + React project with Tailwind CSS

- Vite 5 with React plugin
- Tailwind CSS 3 with custom color tokens (income, expense, primary)
- PostCSS with autoprefixer
- Vite proxy: /api → http://localhost:5000 (no CORS in dev)
- Dependencies: axios, recharts, react-router-dom, lucide-react, date-fns"

# ===========================================================
# COMMIT 9 — Global styles and utilities
# ===========================================================
git add frontend/src/index.css frontend/src/utils/
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): add global styles, API client, and utility helpers

- Tailwind directives + custom component classes (btn-primary, card, input-field)
- Skeleton loading animation and custom scrollbar
- axios instance with JWT interceptor and 401 redirect handler
- formatCurrency (INR), formatDate, formatMonthYear helpers
- CATEGORIES constant and CATEGORY_COLORS map for charts
- exportToCSV utility using Blob API"

# ===========================================================
# COMMIT 10 — Auth context
# ===========================================================
git add frontend/src/context/AuthContext.jsx
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): implement authentication context with persistence

- AuthContext provides user, isLoading, login, register, logout
- Rehydrates auth state from localStorage on mount
- isLoading prevents flash of unauthenticated content on refresh
- login/register store token and user object in localStorage"

# ===========================================================
# COMMIT 11 — Transaction context
# ===========================================================
git add frontend/src/context/TransactionContext.jsx
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): implement transaction context for state management

- fetchTransactions with query params support
- fetchSummary for dashboard aggregated data
- createTransaction, updateTransaction, deleteTransaction
- refresh counter pattern triggers useEffect re-fetch after mutations"

# ===========================================================
# COMMIT 12 — App root and routing
# ===========================================================
git add frontend/src/App.jsx frontend/src/main.jsx
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): configure React Router with protected and public routes

- ProtectedRoute redirects to /login if no user
- PublicRoute redirects to /dashboard if already logged in
- isLoading guard shows full-page spinner during auth check
- Nested routes under Layout for dashboard and transactions"

# ===========================================================
# COMMIT 13 — Layout and navigation
# ===========================================================
git add frontend/src/components/common/
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): build responsive layout with sidebar navigation

- Desktop: fixed 64px sidebar with logo, nav links, user info, logout
- Mobile: hamburger menu triggers slide-in sidebar with backdrop
- NavLink active state: blue highlight for current route
- Outlet for nested page content"

# ===========================================================
# COMMIT 14 — Auth pages
# ===========================================================
git add frontend/src/pages/LoginPage.jsx frontend/src/pages/RegisterPage.jsx
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): add login and registration pages

- Gradient background with centered card layout
- Show/hide password toggle
- Client-side validation before API call
- Error messages displayed inline
- Redirect to dashboard on successful auth
- Cross-links between login and register"

# ===========================================================
# COMMIT 15 — Dashboard components
# ===========================================================
git add frontend/src/components/dashboard/
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): build dashboard with summary cards and charts

- SummaryCards: total income, total expense, balance with skeleton loading
- CategoryPieChart: donut chart grouping small categories into 'Other'
- MonthlyTrendChart: dual line chart (income vs expense) for last 6 months
- RecentTransactions: last 5 entries with type icon and link to full list
- Custom Recharts tooltips with formatted currency"

# ===========================================================
# COMMIT 16 — Dashboard page
# ===========================================================
git add frontend/src/pages/DashboardPage.jsx
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): implement dashboard page with time-based greeting

- Fetch summary on mount and on transaction refresh
- Dynamic greeting (morning/afternoon/evening) using first name
- Grid layout: summary cards → charts row → recent transactions"

# ===========================================================
# COMMIT 17 — Transaction components
# ===========================================================
git add frontend/src/components/expenses/
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): build transaction list, modal, filters, and delete dialog

- TransactionList: card list with edit/delete actions on hover, skeleton loading, empty state
- TransactionModal: add/edit form with type toggle, amount, category select, date picker
- TransactionFilters: search bar + expandable filter panel (type, category, date range)
- DeleteModal: confirmation dialog with loading state
- Form validation with inline error messages"

# ===========================================================
# COMMIT 18 — Transactions page
# ===========================================================
git add frontend/src/pages/TransactionsPage.jsx
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "feat(frontend): implement transactions page with full CRUD flow

- Fetch transactions with active filters on mount and refresh
- Add Transaction button opens modal in create mode
- Edit triggers modal pre-filled with transaction data
- Delete triggers confirmation modal
- CSV export button (visible when transactions exist)
- Transaction count in header subtitle
- Refresh summary after any mutation"

# ===========================================================
# COMMIT 19 — Developer docs
# ===========================================================
git add docs/DEVELOPMENT_LOG.md docs/AI_USAGE.md docs/REFLECTION.md
git commit --author="Lakshay Tyagi <lakshaytyagi@example.com>" \
  -m "docs: add development log, AI usage documentation, and reflection

- DEVELOPMENT_LOG: day-by-day decisions, challenges, and iterations
- AI_USAGE: tools used, prompts, outputs, and manual interventions
- REFLECTION: learnings, challenges table, and future improvement roadmap"

echo ""
echo "=============================================="
echo "✅ All commits created successfully!"
echo ""
echo "Next steps:"
echo "  1. Update the email in this script to your real email"
echo "  2. Add your GitHub remote:"
echo "     git remote add origin https://github.com/<your-username>/expense-tracker.git"
echo "  3. Push:"
echo "     git push -u origin main"
echo "=============================================="
