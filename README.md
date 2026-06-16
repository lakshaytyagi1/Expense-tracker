# 💸 Expense Tracker

A full-stack personal finance web application built with the **MERN stack** (MongoDB, Express, React, Node.js). Track income and expenses, visualise spending patterns, and manage your financial data — all in one clean, responsive interface.

---

## ✨ Features

- 🔐 **Secure Authentication** — JWT-based register/login with bcrypt password hashing
- ➕ **Transaction CRUD** — Add, edit, and delete income & expense entries
- 📊 **Dashboard** — Real-time summary cards, pie chart (by category), and monthly trend line chart
- 🔍 **Filters & Search** — Filter by type, category, date range, and keyword
- 📤 **CSV Export** — Download your transaction history as a spreadsheet
- 📱 **Fully Responsive** — Works seamlessly on mobile, tablet, and desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Recharts, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JSON Web Tokens (JWT), bcryptjs |
| HTTP Client | Axios |
| Date Utils | date-fns |

---

## 📁 Project Structure

```
expense-tracker/
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route logic (auth, transactions)
│   ├── middleware/     # JWT auth guard, error handler
│   ├── models/         # Mongoose schemas (User, Transaction)
│   ├── routes/         # Express route definitions
│   ├── server.js       # App entry point
│   └── .env.example    # Environment variable template
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── common/      # Layout, Sidebar
│       │   ├── dashboard/   # Summary cards, charts, recent list
│       │   └── expenses/    # Transaction list, modal, filters
│       ├── context/         # Auth & Transaction React contexts
│       ├── pages/           # LoginPage, RegisterPage, DashboardPage, TransactionsPage
│       └── utils/           # API client (axios), formatters, CSV export
└── docs/
    ├── PLANNING.md          # Architecture & DB design
    ├── DEVELOPMENT_LOG.md   # Decisions & challenges
    ├── AI_USAGE.md          # AI tools & prompt log
    └── REFLECTION.md        # Learnings & future improvements
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) running locally **or** a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

---

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/expense-tracker.git
cd expense-tracker
```

---

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=replace_this_with_a_long_random_string
JWT_EXPIRE=30d
NODE_ENV=development
```

Start the backend:

```bash
npm run dev      # Development (nodemon auto-restart)
# or
npm start        # Production
```

The API will be running at **http://localhost:5000**

---

### 3. Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will open at **http://localhost:5173**

> The Vite dev server automatically proxies `/api` requests to `http://localhost:5000` — no CORS setup needed.

---

## 🔌 API Reference

### Auth Endpoints

| Method | Route | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login & receive JWT | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Transaction Endpoints

| Method | Route | Description | Auth Required |
|---|---|---|---|
| GET | `/api/transactions` | List transactions (with filters) | Yes |
| POST | `/api/transactions` | Create transaction | Yes |
| PUT | `/api/transactions/:id` | Update transaction | Yes |
| DELETE | `/api/transactions/:id` | Delete transaction | Yes |
| GET | `/api/transactions/summary` | Dashboard summary & charts data | Yes |

#### Transaction Query Parameters (GET /api/transactions)

| Param | Type | Example |
|---|---|---|
| `type` | string | `income` or `expense` |
| `category` | string | `Food & Dining` |
| `startDate` | ISO date | `2026-01-01` |
| `endDate` | ISO date | `2026-06-30` |
| `search` | string | `groceries` |

---

## 🗂 Transaction Categories

`Food & Dining`, `Transport`, `Shopping`, `Entertainment`, `Health & Fitness`, `Bills & Utilities`, `Education`, `Travel`, `Salary`, `Freelance`, `Investment`, `Other`

---

## 🔧 Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Server port (default: 5000) |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret key for signing JWTs |
| `JWT_EXPIRE` | No | Token expiry (default: 30d) |
| `NODE_ENV` | No | `development` or `production` |
| `CLIENT_ORIGIN` | No | Frontend URL for CORS in production |

---

## 📦 Available Scripts

### Backend

```bash
npm run dev    # Start with nodemon (auto-restart on changes)
npm start      # Start production server
```

### Frontend

```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production (outputs to dist/)
npm run preview  # Preview production build locally
```

---

## 🚢 Deployment Notes

### Backend (Render / Railway / Fly.io)
1. Set all environment variables in the platform dashboard
2. Set `NODE_ENV=production`
3. Set `CLIENT_ORIGIN` to your frontend's production URL
4. Start command: `npm start`

### Frontend (Vercel / Netlify)
1. Build command: `npm run build`
2. Output directory: `dist`
3. Set environment variable `VITE_API_URL` if not using a proxy in production

For production, update `frontend/src/utils/api.js` `baseURL` to your deployed backend URL, or configure a rewrite/proxy rule in your hosting platform.

---

## 📄 Documentation

| Document | Description |
|---|---|
| [PLANNING.md](docs/PLANNING.md) | Problem statement, architecture, DB schema, milestones |
| [DEVELOPMENT_LOG.md](docs/DEVELOPMENT_LOG.md) | Day-by-day log, decisions, and challenges |
| [AI_USAGE.md](docs/AI_USAGE.md) | AI tools, prompts used, and manual interventions |
| [REFLECTION.md](docs/REFLECTION.md) | Learnings, challenges, and future improvement areas |

---

## 👤 Author

**Lakshay Tyagi**

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
