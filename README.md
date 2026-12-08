# 🚀 Production-Ready Developer Portfolio & Analytics Platform

A full-stack developer portfolio and analytics platform built with **Next.js (App Router)**, **TypeScript**, **Bootstrap 5**, **FastAPI (Python)**, **SQLAlchemy**, **Alembic**, and **PostgreSQL**.

---

## 🏗️ Architecture & Folder Structure

### Backend (`/backend`)
Domain-driven, modular layering where logic is separated into `req/` (validation schemas), `repo/` (database queries), and `router/` (endpoint controllers), wired in `app/main.py`:

```
backend/
├── Dockerfile
├── .dockerignore
├── requirements.txt
├── alembic.ini
├── alembic/
│   ├── env.py
│   └── versions/001_initial_schema.py
└── app/
    ├── main.py                     # Lifespan context, CORS, security headers, router mounting
    ├── core/                       # Config, Database engine, Security (JWT/bcrypt)
    ├── models/                     # SQLAlchemy ORM schemas (User, Project, Message, Analytics)
    ├── req/                        # Pydantic v2 validation models
    ├── repo/                       # Database CRUD repositories
    ├── router/                     # API controllers & route handlers
    ├── services/                   # Notification dispatch service
    └── scripts/
        └── seed_data.py            # Automatic admin user & showcase project seeder
```

### Frontend (`/frontend`)
Next.js App Router structure with TypeScript:

```
frontend/
├── Dockerfile
├── .dockerignore
├── next.config.js
└── src/
    ├── app/
    │   ├── layout.tsx              # Root layout with fonts & Bootstrap client bundle
    │   ├── page.tsx                # Landing page (Route: /)
    │   ├── login/page.tsx          # Admin authentication portal (Route: /login)
    │   └── admin/page.tsx          # Command center & analytics dashboard (Route: /admin)
    ├── components/                 # Navbar, Hero, Timeline, Skills, Projects, ContactForm, Footer
    ├── styles/                     # Dark minimalist theme styles
    ├── types/                      # TypeScript interface definitions
    └── utils/api.ts                # Typed HTTP API client & token storage
```

---

## 🛠️ Local Development Setup

### 1. Environment Variables
Copy the example env files before running locally:

- Backend: copy `backend/.env.example` to `backend/.env` and set your PostgreSQL password, `SECRET_KEY`, and `ADMIN_PASSWORD`.
- Frontend: copy `frontend/.env.example` to `frontend/.env.local`.

### 2. Run the FastAPI Backend

```bash
cd backend
.\venv\Scripts\activate   # Windows (Linux/macOS: source venv/bin/activate)
alembic upgrade head
uvicorn main:app --reload --port 8000
```
- API: **http://localhost:8000**
- Swagger Docs: **http://localhost:8000/docs**
- *Note: If `USE_SQLITE_FALLBACK=true` and local PostgreSQL is unavailable, the backend falls back to local SQLite (`portfolio.db`).*

### 3. Run the Next.js Frontend

```bash
cd frontend
npm install
npm run dev
```
- Portfolio: **http://localhost:3000**
- Admin Login: **http://localhost:3000/login**
- Admin Dashboard: **http://localhost:3000/admin**

---

## 🐳 Docker Compose Setup

```bash
# 1. Create root .env from template and replace placeholder passwords/secrets
cp .env.example .env

# 2. Build and start PostgreSQL, FastAPI, and Next.js
docker compose up --build -d
```

---

## ☸️ Kubernetes Deployment (`/k8s`)

1. Create a real `k8s/secrets.yaml` (gitignored) from the template and replace all `REPLACE_WITH_...` values:
   ```bash
   cp k8s/secrets.example.yaml k8s/secrets.yaml
   ```
2. Build or load container images (`portfolio-backend:latest` and `portfolio-frontend:latest`).
   > Note: Because Next.js embeds `NEXT_PUBLIC_API_URL` at build time, build `frontend` with `--build-arg NEXT_PUBLIC_API_URL=<YOUR_PUBLIC_BACKEND_URL>` before deploying to a cluster.
3. Apply manifests:
   ```bash
   kubectl apply -f k8s/configmap.yaml
   kubectl apply -f k8s/secrets.yaml
   kubectl apply -f k8s/postgres-deployment.yaml
   kubectl apply -f k8s/backend-deployment.yaml
   kubectl apply -f k8s/frontend-deployment.yaml
   ```

---

## ☁️ Deploying on Render (`render.yaml`)

This repository includes a Render Blueprint ([render.yaml](render.yaml)) that provisions:
1. Managed PostgreSQL (`portfolio-db`)
2. FastAPI Web Service (`portfolio-backend`)
3. Next.js Web Service (`portfolio-frontend`)

### Steps:
1. In Render Dashboard, go to **New + -> Blueprint** and connect this GitHub repository.
2. When prompted for `sync: false` variables:
   - **Backend (`portfolio-backend`)**:
     - `ADMIN_PASSWORD`: strong password for `/login`
     - `ADMIN_EMAIL`: your admin email
     - `BACKEND_CORS_ORIGINS`: set to your frontend URL (e.g. `https://portfolio-frontend.onrender.com`)
   - **Frontend (`portfolio-frontend`)**:
     - `NEXT_PUBLIC_API_URL`: set to your deployed backend URL (e.g. `https://portfolio-backend.onrender.com`)
3. Once `portfolio-backend` is live and you have its exact `.onrender.com` URL, ensure `NEXT_PUBLIC_API_URL` on `portfolio-frontend` matches it and trigger a **Manual Deploy -> Clear build cache & deploy** on `portfolio-frontend` so Next.js bakes the live backend URL into the client bundle, and ensure `BACKEND_CORS_ORIGINS` on `portfolio-backend` matches your frontend URL.

---

## 📡 API Endpoints Overview

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Authenticates admin and returns JWT Bearer token |
| `GET` | `/api/auth/me` | Auth (JWT) | Retrieves current logged-in admin profile |
| `GET` | `/api/projects` | Public | List all projects (`?category=` and `?is_featured=`) |
| `GET` | `/api/projects/{id}` | Public | Get single project details |
| `POST` | `/api/projects` | Auth (JWT) | Create new portfolio project |
| `PUT` | `/api/projects/{id}` | Auth (JWT) | Update existing portfolio project |
| `DELETE` | `/api/projects/{id}` | Auth (JWT) | Delete portfolio project |
| `POST` | `/api/messages` | Public | Submit contact message |
| `GET` | `/api/messages` | Auth (JWT) | List visitor contact messages |
| `PATCH` | `/api/messages/{id}/read` | Auth (JWT) | Mark message as read/unread |
| `DELETE` | `/api/messages/{id}` | Auth (JWT) | Delete message inquiry |
| `POST` | `/api/analytics` | Public | Track and increment page views |
| `GET` | `/api/analytics` | Public | Get page view records |
| `GET` | `/api/analytics/summary` | Auth (JWT) | Dashboard metrics (total views, projects, inquiries) |
