# 🔐 Full-Stack RBAC CRUD Application

A production-ready Role-Based Access Control (RBAC) Full-Stack Application built with **Node.js**, **Express**, **Prisma**, **React**, and **Vite**.

This project demonstrates secure user authentication, role-based resource protection (User vs Admin), a CRUD entity (Tasks), interactive Swagger API documentation, and a premium glassmorphism-inspired React frontend — all from scratch.

---

## 📑 Table of Contents

- [Features \& Architecture](#-features--architecture)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Project Structure](#-project-structure-explained)
- [Getting Started (Step-by-Step)](#-getting-started-step-by-step)
- [Environment Variables](#-environment-variables)
- [API Endpoints Reference](#-api-endpoints-reference)
- [Database Schema](#-database-schema)
- [How Each File Works](#-how-each-file-works)
- [How to Add a New Entity / Module](#-how-to-add-a-new-entity--module-developer-guide)
- [Switching to PostgreSQL](#-switching-to-postgresql)
- [Scalability Notes](#-scalability-notes)
- [Troubleshooting / FAQ](#-troubleshooting--faq)

---

## 🎨 Features & Architecture

### Backend (Node.js + Express + Prisma)
- **Framework & Types:** Built with Express.js and fully typed with TypeScript for developer confidence.
- **ORM:** Prisma ORM paired with an SQLite database (which requires zero setup for immediate testing but can easily be swapped out for PostgreSQL).
- **Authentication & Security:** 
  - `bcryptjs` is used to securely hash and salt passwords before they even touch the database.
  - `jsonwebtoken (JWT)` is used to securely track user sessions.
  - `express-validator` rigorously sanitizes user payload inputs to prevent invalid SQL/NoSQL injections.
  - Basic security scaffolding is provided by `helmet` and `cors`.
- **Role-Based Access Control:** Highly secure endpoints intercept bad requests depending on the injected user role.
- **API Documentation:** Interactive Swagger UI served at `/api-docs`.

### Frontend (React + Vite)
- **Build Tool:** Scaffolded with Vite for lightning-quick HMR (Hot Module Replacement) and optimized builds.
- **Routing:** Powered by `react-router-dom` to provide seamless page navigation. Protected routes redirect unauthenticated users back to `/login`.
- **API Networking:** A global `axios` interceptor automatically attaches the user's JWT to all outgoing requests and automatically handles `401/403` expiration cases globally.
- **UI & UX:** Premium visual aesthetics using plain Vanilla CSS. We employed deep slate variants, subtle neon accents, flexbox/grid containers, and standard modern UI principles like "Glassmorphism" to capture a high-end feel without relying heavily on massive bloat frameworks like Tailwind.

---

## 🧰 Tech Stack

| Layer      | Technology                                                     |
| ---------- | -------------------------------------------------------------- |
| Runtime    | Node.js (v18+)                                                 |
| Backend    | Express.js 5, TypeScript                                       |
| ORM        | Prisma 5 (SQLite by default, swappable to PostgreSQL)          |
| Auth       | JSON Web Tokens (`jsonwebtoken`), `bcryptjs`                   |
| Validation | `express-validator`                                            |
| Security   | `helmet`, `cors`                                               |
| Docs       | Swagger / OpenAPI 3.0 via `swagger-ui-express` + `yamljs`      |
| Frontend   | React 19, Vite                                                 |
| HTTP       | Axios (with interceptors)                                      |
| Routing    | `react-router-dom` v7                                          |
| Styling    | Vanilla CSS (glassmorphism, CSS variables, grid/flexbox)       |

---

## ✅ Prerequisites

Before you begin make sure you have the following installed on your machine:

| Tool    | Minimum Version | Check Command    |
| ------- | --------------- | ---------------- |
| Node.js | 18.x            | `node -v`        |
| npm     | 9.x             | `npm -v`         |
| Git     | Any             | `git --version`  |

> **Note:** You do **NOT** need Docker, PostgreSQL, MongoDB, or Redis installed. The project uses SQLite which runs as a simple file on disk — zero config required.

---

## 📂 Project Structure Explained

```text
rbac-crud-app/
│
├── README.md                    <-- You are here! Full project docs
├── SCALABILITY.md               <-- Theoretical note: Microservices, Load Balancing, Caching
│
├── backend/
│   ├── .env                     <-- Environment variables (DATABASE_URL, JWT_SECRET)
│   ├── package.json             <-- Backend dependencies and npm scripts
│   ├── tsconfig.json            <-- TypeScript compiler configuration
│   ├── swagger.yaml             <-- OpenAPI 3.0 specification for all endpoints
│   ├── prisma/
│   │   ├── schema.prisma        <-- Database schema definition (User & Task models)
│   │   └── dev.db               <-- SQLite database file (auto-created on first run)
│   └── src/
│       ├── index.ts             <-- EXPRESS ENTRY POINT: boots the server, mounts all routes & middleware
│       ├── lib/
│       │   └── prisma.ts        <-- Exports a singleton PrismaClient instance used everywhere
│       ├── middleware/
│       │   └── authMiddleware.ts <-- JWT verification middleware + Admin role gate
│       └── routes/
│           ├── auth.ts          <-- POST /register and POST /login endpoints
│           └── tasks.ts         <-- Full CRUD for Tasks (GET, POST, PUT, DELETE)
│
└── frontend/
    ├── package.json             <-- Frontend dependencies and npm scripts
    ├── vite.config.js           <-- Vite dev server configuration
    ├── index.html               <-- HTML entry point (Vite injects React here)
    └── src/
        ├── main.jsx             <-- React DOM render root
        ├── App.jsx              <-- Top-level Router: defines all routes & PrivateRoute wrapper
        ├── api.js               <-- Axios instance with JWT interceptors & error handling
        ├── index.css            <-- All global CSS: variables, glassmorphism, buttons, badges, layout
        └── pages/
            ├── Login.jsx        <-- Login form → calls POST /auth/login → stores JWT in localStorage
            ├── Register.jsx     <-- Registration form → calls POST /auth/register → redirects to login
            └── Dashboard.jsx    <-- Protected page → fetches tasks, create/update/delete, role-based UI
```

---

## 🚀 Getting Started (Step-by-Step)

This project has been intentionally designed to run immediately without requiring complicated Docker setup, PostgreSQL servers, or Redis caches.

You need **two independent Terminal windows** for this project to start properly.

### Step 1 — Clone the Repository

```bash
git clone <your-repo-url>
cd rbac-crud-app
```

### Step 2 — Start the Backend API

```bash
cd backend
npm install          # Install all backend dependencies
npx prisma generate  # Generate the Prisma client from the schema
npx prisma db push   # Create/sync the SQLite database tables
npm run dev          # Start the Express server with Nodemon (hot-reload)
```

If successful, your terminal will print:
```
Server is running on port 3010
```

**Verify the API is live:**
- Root check: [http://localhost:3010](http://localhost:3010)
- Swagger Docs: [http://localhost:3010/api-docs](http://localhost:3010/api-docs)

### Step 3 — Start the Frontend Application (new terminal)

```bash
cd frontend
npm install          # Install all frontend dependencies
npm run dev          # Start the Vite dev server
```

Your terminal will print something like:
```
VITE ready in 500ms
➜  Local: http://localhost:5173/
```

### Step 4 — Open the App & Test!

1. Open **[http://localhost:5173](http://localhost:5173)** in your browser.
2. Click **Register** → create a user with role **User** (e.g. `user@test.com` / `password123`).
3. You'll be redirected to **Login** → log in with the same credentials.
4. You land on the **Dashboard** → create some tasks, toggle their statuses, delete them.
5. **Log out** → Register a second account with role **Admin** (e.g. `admin@test.com` / `password123`).
6. Log in as Admin → you will now see **ALL tasks from ALL users**, with the owner's email displayed.

---

## 🔑 Environment Variables

The backend reads from `backend/.env`. Here are all available variables:

| Variable       | Default                          | Description                                      |
| -------------- | -------------------------------- | ------------------------------------------------ |
| `DATABASE_URL` | `file:./dev.db`                  | Prisma connection string  (SQLite file path)     |
| `JWT_SECRET`   | `secret_key_for_development`     | Secret key used to sign & verify JWT tokens      |
| `PORT`         | `3010`                           | Port the Express server listens on               |

> **Tip:** For production, always set a strong random `JWT_SECRET` and never commit it to Git.

To customize, edit `backend/.env`:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="my-super-secret-key-change-in-production"
PORT=3010
```

---

## 📡 API Endpoints Reference

All endpoints are prefixed with `/api/v1`. Full interactive docs are at `/api-docs`.

### Authentication (Public — no token needed)

| Method | Endpoint             | Body                                         | Response              |
| ------ | -------------------- | -------------------------------------------- | --------------------- |
| POST   | `/api/v1/auth/register` | `{ email, password, role? }` role is `USER` or `ADMIN` | `201` User created |
| POST   | `/api/v1/auth/login`    | `{ email, password }`                        | `200` `{ token, role }` |

### Tasks (Protected — requires `Authorization: Bearer <token>` header)

| Method | Endpoint              | Body / Params                                | Behaviour                                     |
| ------ | --------------------- | -------------------------------------------- | --------------------------------------------- |
| GET    | `/api/v1/tasks`       | —                                            | **User** → own tasks. **Admin** → all tasks.  |
| POST   | `/api/v1/tasks`       | `{ title, description? }`                    | Creates a task owned by the logged-in user.    |
| PUT    | `/api/v1/tasks/:id`   | `{ title?, description?, status? }`          | Updates. User can only edit own; Admin can edit any. |
| DELETE | `/api/v1/tasks/:id`   | —                                            | Deletes. User can only delete own; Admin can delete any. |

**Status values:** `PENDING`, `IN_PROGRESS`, `COMPLETED`

### HTTP Status Codes Used

| Code | Meaning                                    |
| ---- | ------------------------------------------ |
| 200  | Success                                    |
| 201  | Resource created                           |
| 400  | Bad request / validation error             |
| 401  | Not authenticated (missing/invalid token)  |
| 403  | Forbidden (wrong role or expired token)    |
| 404  | Resource not found                         |
| 500  | Internal server error                      |

---

## 🗄️ Database Schema

Defined in `backend/prisma/schema.prisma`. Two models with a one-to-many relationship:

```
┌──────────────────────────┐       ┌──────────────────────────────┐
│          User            │       │            Task              │
├──────────────────────────┤       ├──────────────────────────────┤
│ id       String (UUID)   │──┐    │ id          String (UUID)    │
│ email    String (unique) │  │    │ title       String           │
│ password String (hashed) │  │    │ description String?          │
│ role     "USER" | "ADMIN"│  │    │ status      PENDING/IP/DONE │
│ createdAt DateTime       │  └───>│ userId      FK → User.id    │
│ updatedAt DateTime       │       │ createdAt   DateTime         │
│ tasks    Task[]          │       │ updatedAt   DateTime         │
└──────────────────────────┘       └──────────────────────────────┘
```

- Deleting a User **cascades** and removes all their Tasks automatically.
- `password` is never stored in plain text — it's hashed with `bcryptjs` (10 salt rounds).

---

## 📖 How Each File Works

### Backend Files

| File | What It Does |
| ---- | ------------ |
| `src/index.ts` | The **entry point**. Initializes Express, applies `helmet`, `cors`, `express.json()` middleware, mounts the `/api/v1/auth` and `/api/v1/tasks` route groups, loads the Swagger YAML, and starts listening on the configured port. |
| `src/lib/prisma.ts` | Creates and exports a **single shared instance** of `PrismaClient`. Every route file imports this instead of creating its own connection — this prevents connection pool exhaustion. |
| `src/middleware/authMiddleware.ts` | Exports two middleware functions: **`authenticateJWT`** (reads the `Authorization` header, verifies the token, and injects `req.user` with `{ id, role }`) and **`requireAdmin`** (blocks the request with 403 if `req.user.role !== 'ADMIN'`). |
| `src/routes/auth.ts` | Handles **registration** (validates email format + password length → checks for duplicate email → hashes password → creates user in DB → returns 201) and **login** (validates input → finds user → compares password hash → signs a JWT with user id + role → returns token). |
| `src/routes/tasks.ts` | All routes here run through `authenticateJWT` first. **GET /** returns the user's own tasks (or all tasks if Admin). **POST /** creates a new task linked to the current user. **PUT /:id** updates a task only if the user owns it or is Admin. **DELETE /:id** follows the same ownership check. |
| `swagger.yaml` | The OpenAPI 3.0 spec describing every endpoint, its request body schema, path parameters, and response codes. This file is loaded at startup and served as an interactive UI at `/api-docs`. |
| `prisma/schema.prisma` | Declares the database provider (SQLite), the `User` model (with email, hashed password, role), and the `Task` model (with title, description, status, and a foreign key to User). Running `prisma generate` creates the typed client from this file. |
| `.env` | Stores `DATABASE_URL` (path to the SQLite file). You can also add `JWT_SECRET` and `PORT` here. |

### Frontend Files

| File | What It Does |
| ---- | ------------ |
| `main.jsx` | The React DOM root. Imports `index.css` and renders `<App />` inside `<StrictMode>`. |
| `App.jsx` | Sets up `react-router-dom` with three routes: `/login` (public), `/register` (public), `/dashboard` (wrapped in a `PrivateRoute` that checks `localStorage` for a token — if missing, redirects to `/login`). The root path `/` redirects to `/dashboard`. |
| `api.js` | Creates an Axios instance pointed at `http://localhost:3010/api/v1`. A **request interceptor** reads the JWT from `localStorage` and attaches it as a `Bearer` token. A **response interceptor** catches `401` (expired token) and `403` (forbidden) errors — on auth failure it clears storage and redirects to login; on admin-only rejection it shows an alert. |
| `index.css` | The entire design system in one file. Defines CSS custom properties (`--bg-dark`, `--accent`, `--glass-border`, etc.), base resets, the glassmorphism `.glass-container` class, form inputs, button variants (`.btn-primary`, `.btn-danger`, `.btn-outline`), status badges (`.badge-pending`, `.badge-in_progress`, `.badge-completed`), and page layouts (`.auth-page`, `.dashboard-page`, `.task-grid`). |
| `pages/Login.jsx` | A controlled form with email + password fields. On submit it calls `POST /auth/login`, stores the returned `token` and `role` in `localStorage`, and navigates to `/dashboard`. Displays any API error message inline. |
| `pages/Register.jsx` | Similar to Login but also has a role dropdown (`USER` / `ADMIN`). On success it navigates to `/login` so the user can log in with their new account. |
| `pages/Dashboard.jsx` | The main protected page. On mount it calls `GET /tasks` and renders them in a CSS grid. Includes an inline form to create new tasks. Each task card shows title, description, a clickable status badge (cycles through PENDING → IN_PROGRESS → COMPLETED), creation date, and a delete button. If the user's role is `ADMIN`, the owner's email is also shown on each card. Logout clears `localStorage` and redirects to `/login`. |

---

## 🛠️ How to Add a New Entity / Module (Developer Guide)

Want to add a new resource (e.g., **Notes**, **Products**, **Comments**)? Follow these steps:

### 1. Define the Model in Prisma

Open `backend/prisma/schema.prisma` and add your model:

```prisma
model Note {
  id        String   @id @default(uuid())
  title     String
  content   String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId    String
}
```

Then regenerate and push:

```bash
npx prisma generate
npx prisma db push
```

### 2. Create a New Route File

Create `backend/src/routes/notes.ts`:

```typescript
import express, { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticateJWT } from '../middleware/authMiddleware';

const router = express.Router();
router.use(authenticateJWT);

// GET all notes for the current user
router.get('/', async (req: any, res: Response) => {
  const notes = await prisma.note.findMany({ where: { userId: req.user.id } });
  res.json(notes);
});

// POST create a note
router.post('/', async (req: any, res: Response) => {
  const { title, content } = req.body;
  const note = await prisma.note.create({
    data: { title, content, userId: req.user.id }
  });
  res.status(201).json(note);
});

export default router;
```

### 3. Mount It in the Entry Point

Open `backend/src/index.ts` and add:

```typescript
import noteRoutes from './routes/notes';
app.use('/api/v1/notes', noteRoutes);
```

### 4. Update Swagger

Add the new paths to `backend/swagger.yaml` following the existing pattern.

### 5. Create the Frontend Page

Create `frontend/src/pages/Notes.jsx`, add a route in `App.jsx`, and call `api.get('/notes')` / `api.post('/notes', data)` from there.

**That's it!** The modular structure means adding a new module is always the same 5 steps.

---

## 🐘 Switching to PostgreSQL

The project uses SQLite by default for zero-config convenience. To switch to PostgreSQL:

1. Install PostgreSQL on your machine and create a database.
2. Update `backend/prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Update `backend/.env`:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/mydb"
   ```
4. Regenerate and push:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

Everything else remains identical — Prisma abstracts the database layer completely.

---

## 📈 Scalability Notes

See [SCALABILITY.md](./SCALABILITY.md) for detailed coverage. In summary:

| Strategy             | Description                                                                     |
| -------------------- | ------------------------------------------------------------------------------- |
| **Microservices**    | Split Auth & Task services into independent deployments for isolated scaling.   |
| **Caching (Redis)**  | Cache frequent reads (e.g. task lists) and use Redis for JWT token blacklisting.|
| **Load Balancing**   | Deploy multiple Node.js instances behind Nginx or an API gateway.              |
| **DB Scaling**       | Switch to PostgreSQL with connection pooling (PgBouncer) and read replicas.    |

---

## ❓ Troubleshooting / FAQ

| Problem | Solution |
| ------- | -------- |
| `npx prisma generate` fails with "url no longer supported" | You may be on Prisma v7+. This project pins Prisma v5. Run `npm install prisma@5.14.0 @prisma/client@5.14.0` in the backend folder. |
| Backend crashes with "PrismaClient needs valid options" | Run `npx prisma generate` before starting the server. The Prisma client needs to be generated from the schema first. |
| Frontend shows a blank page or network errors | Make sure the backend is running on port `5000` first. The frontend expects the API at `http://localhost:5000/api/v1`. |
| `401 Unauthorized` on every request | Your JWT has expired (24-hour lifespan). Log in again to get a fresh token. |
| Port 3010 already in use | Either kill the existing process (`lsof -i :3010` then `kill <PID>`) or change the `PORT` in `backend/.env` and update `baseURL` in `frontend/src/api.js`. |
| Port 5000 doesn't work on macOS | macOS Monterey+ uses port 5000 for **AirPlay Receiver**. That's why this project defaults to port 3010. You can also disable AirPlay Receiver in System Settings → General → AirDrop & Handoff. |
| How do I reset the database? | Delete `backend/prisma/dev.db` and run `npx prisma db push` again. A fresh empty DB will be created. |
| TypeScript errors in `req.params` | Make sure route param types are cast explicitly: `const id = req.params.id as string;` |

---

## 📄 License

MIT — feel free to use this project as a starting point for your own applications.
