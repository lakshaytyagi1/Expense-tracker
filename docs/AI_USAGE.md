# 🤖 AI Usage Documentation

**Author:** Lakshay Tyagi

This document tracks all AI assistance used during development, including prompts, outputs, and areas requiring manual intervention.

---

## Tools Used

- **Claude (Anthropic)** — Code generation, architecture review, debugging
- **GitHub Copilot** — Inline code completion during development

---

## AI Interactions Log

### 1. Project Architecture
**Prompt:** "Design a MERN stack expense tracker with JWT auth, transaction CRUD, and a dashboard with charts. Suggest folder structure and API design."  
**AI Output:** Proposed the `backend/frontend/docs` split, RESTful API endpoints, and MongoDB schema.  
**Manual Intervention:** Adjusted the schema to add a `type` field (income vs expense) and decided to store JWT in localStorage (simpler for a personal project).

---

### 2. Backend — Express Server Setup
**Prompt:** "Create an Express.js server with MongoDB connection, CORS, and error handling middleware."  
**AI Output:** `server.js`, `db.js`, and `errorHandler.js` boilerplate.  
**Manual Intervention:** Added environment-specific CORS origins and custom error messages matching the frontend's expected format.

---

### 3. Authentication Middleware
**Prompt:** "Write JWT authentication middleware for Express that extracts token from Authorization header and attaches user to req."  
**AI Output:** `authMiddleware.js` with token verification.  
**Manual Intervention:** Added token expiry handling and a clearer error message for expired tokens.

---

### 4. Transaction Controller
**Prompt:** "Write Express controllers for transaction CRUD with user scoping — ensure users can only access their own data."  
**AI Output:** Full controller with `getTransactions`, `createTransaction`, `updateTransaction`, `deleteTransaction`.  
**Manual Intervention:** Added `getSummary` function manually (AI didn't include it), with MongoDB aggregation pipeline for totals by category.

---

### 5. React Context Setup
**Prompt:** "Create a React Context for authentication state with login, logout, and user persistence via localStorage."  
**AI Output:** `AuthContext.jsx` with hooks.  
**Manual Intervention:** Added loading state to prevent flash of unauthenticated content on refresh.

---

### 6. Dashboard Charts
**Prompt:** "Using Recharts, create a responsive pie chart for expense categories and a line chart for monthly spending trend."  
**AI Output:** Chart components with static sample data.  
**Manual Intervention:** Wired up to real API data, added empty-state handling, custom tooltip styling.

---

### 7. Form Validation
**Prompt:** "Add client-side form validation for the transaction form with meaningful error messages."  
**AI Output:** Basic required-field checks.  
**Manual Intervention:** Added amount > 0 validation, date not-in-future option, and category must be selected check. Also styled error messages inline.

---

### 8. Debugging — CORS Issue
**Problem:** Frontend couldn't reach the API in development.  
**Prompt:** "Why would a React Vite app on port 5173 get CORS errors calling Express on port 5000?"  
**AI Output:** Explained CORS and suggested using Vite's proxy config.  
**Manual Intervention:** Added `vite.config.js` proxy rule; AI's suggestion was correct and required no changes.

---

## Summary

| Area | AI Contribution | Manual Work |
|---|---|---|
| Architecture & planning | High | Medium (refinement) |
| Backend boilerplate | High | Low |
| Business logic / aggregations | Medium | High |
| Frontend components | High | Medium |
| Styling / UX polish | Low | High |
| Debugging | Medium | Medium |
| Documentation | Medium | High |

**Overall:** AI was most valuable for boilerplate, patterns, and debugging explanations. Manual work was most needed for business logic, UX decisions, and integrating all pieces together.
