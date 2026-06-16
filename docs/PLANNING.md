# 📋 Expense Tracker — Project Planning Document

**Author:** Lakshay Tyagi  
**Date:** June 2026  
**Stack:** MERN (MongoDB · Express · React · Node.js)

---

## 1. Problem Statement

Managing personal finances is a common challenge. People often lose track of where their money goes, making it difficult to save or budget effectively. A dedicated expense tracker solves this by providing a centralised place to log, categorise, and visualise spending patterns.

---

## 2. Application Overview

A full-stack web application that allows users to:
- Register / log in securely
- Add, edit, and delete income and expense entries
- Categorise transactions (Food, Transport, Shopping, etc.)
- View real-time dashboard summaries and charts
- Filter and search transaction history
- Export data to CSV

---

## 3. Core Features

| Feature | Priority | Status |
|---|---|---|
| User Authentication (JWT) | High | Planned |
| Add / Edit / Delete Transactions | High | Planned |
| Dashboard with Summary Cards | High | Planned |
| Category Management | High | Planned |
| Pie Chart (Spending by Category) | Medium | Planned |
| Line Chart (Monthly Trend) | Medium | Planned |
| Filter by Date / Category / Type | Medium | Planned |
| Search Transactions | Medium | Planned |
| CSV Export | Low | Planned |
| Responsive Mobile UI | Medium | Planned |

---

## 4. Architecture

```
expense-tracker/
├── backend/               # Node.js + Express REST API
│   ├── config/            # DB connection, env
│   ├── controllers/       # Business logic
│   ├── middleware/        # Auth, error handling
│   ├── models/            # Mongoose schemas
│   └── routes/            # API route definitions
├── frontend/              # React (Vite) SPA
│   └── src/
│       ├── components/    # Reusable UI components
│       ├── context/       # React Context (Auth, Transactions)
│       ├── hooks/         # Custom hooks
│       ├── pages/         # Route-level page components
│       └── utils/         # Helpers, API client, formatters
└── docs/                  # Planning, logs, reflection
```

**Communication:** Frontend → REST API (JSON over HTTP)  
**Auth:** JWT stored in httpOnly cookie + localStorage fallback  
**State:** React Context API (no Redux — lightweight enough)

---

## 5. Database Design

### Collection: `users`
```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string (unique)",
  "password": "string (bcrypt hashed)",
  "createdAt": "Date"
}
```

### Collection: `transactions`
```json
{
  "_id": "ObjectId",
  "user": "ObjectId (ref: User)",
  "type": "income | expense",
  "amount": "Number",
  "category": "string",
  "description": "string",
  "date": "Date",
  "createdAt": "Date"
}
```

---

## 6. API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login, receive JWT | No |
| GET | /api/auth/me | Get current user | Yes |
| POST | /api/auth/logout | Logout | Yes |
| GET | /api/transactions | Get all user transactions | Yes |
| POST | /api/transactions | Create transaction | Yes |
| PUT | /api/transactions/:id | Update transaction | Yes |
| DELETE | /api/transactions/:id | Delete transaction | Yes |
| GET | /api/transactions/summary | Dashboard summary stats | Yes |

---

## 7. Development Milestones

| Milestone | Description |
|---|---|
| M1 — Project Setup | Repo init, folder structure, env config |
| M2 — Backend Auth | User model, register/login, JWT middleware |
| M3 — Transaction API | CRUD endpoints, validation |
| M4 — Frontend Scaffold | Vite + React, routing, context setup |
| M5 — Auth UI | Login / Register pages |
| M6 — Dashboard | Summary cards, charts |
| M7 — Transaction UI | List, add/edit modal, delete |
| M8 — Filters & Search | Date range, category, keyword |
| M9 — Polish | Responsive design, loading states, error handling |
| M10 — Documentation | README, reflection, AI usage log |
