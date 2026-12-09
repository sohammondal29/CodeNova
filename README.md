# [CodeNova](https://codenova-soham.vercel.app/)

CodeNova is a full-stack coding interview and live pair-programming platform built with React, Node.js/Express, MongoDB, Socket.IO, Clerk, Stream Video & Chat, and Upstash Redis. Candidates can practice 100 curated coding problems solo or run 1-on-1 technical interview sessions with shared live code editing, multi-language code execution, video calling, and real-time chat.

---

## Key Features

- **Authentication & User Sync:** Clerk-powered sign-in/sign-up with JWT-protected API routes (`@clerk/express`), automatic MongoDB user provisioning fallback, and Inngest background handlers (`clerk/user.created`, `clerk/user.deleted`) synced to Stream.
- **100 Curated Coding Problems:** Searchable problem library filtered by difficulty (`Easy`, `Medium`, `Hard`) with starter templates, constraints, examples, and browser-side / server-side output feedback.
- **1-on-1 Live Interview Sessions:**
  - Hosts create timed 60-minute sessions and receive a unique `Call ID` (`CN-XXXXXXXX`).
  - Participants join either from the **Active Sessions** list or by entering the **Call ID** (case-insensitive matching with clipboard copy support).
  - Server enforces a 2-participant cap (`host` + `participant`), 60-minute expiration cleanup, and automatic Stream call/channel teardown on session completion.
- **Real-Time Code & Output Sync:** Socket.IO synchronizes editor changes (`code-change` / `receive-code`), execution results (`output-change` / `receive-output`), and instant termination notices (`session-ended`).
- **Redis Room Snapshots & Rate Limiting:**
  - Uses **Upstash Redis** (`@upstash/redis` REST API) with TCP Redis (`redis`) fallback to cache active room code, language, and output snapshots for 2 hours (debounced at `800ms`) so refreshing or reconnecting restores the latest workspace state.
  - Sliding-window rate limiting (`@upstash/ratelimit`, with TCP Redis Lua + in-memory fallback) protects code execution (`20 req / 60s`) and session join (`15 req / 60s`).
- **HD Video Calls & Session Chat:** Stream Video (`SpeakerLayout` with audio/video toggles and screen sharing) alongside Stream Chat with an unread message indicator badge.
- **Multi-Language Execution:** Monaco Editor supporting JavaScript, Python, Java, and C++, executed via OneCompiler (RapidAPI).
- **Responsive UI & Themes:** Resizable split panels on desktop, tabbed (`Problem` / `Code` / `Video`) layout on mobile, and persistent Dark / Bright theme switching.

---

## Architecture Overview

```mermaid
flowchart LR
  Client["React + Vite Frontend (Vercel / Nginx)"]
  Clerk["Clerk Auth"]
  Stream["Stream Video & Chat"]
  Backend["Express + Socket.IO API (Render / Node)"]
  Mongo["MongoDB Atlas (Users & Sessions)"]
  Redis["Upstash Redis / TCP Redis (Snapshots & Rate Limits)"]
  Compiler["OneCompiler API (RapidAPI)"]
  Inngest["Inngest Webhooks"]

  Client -->|"HTTPS + Clerk JWT"| Backend
  Client <-->|"WebSockets (code, output, room-state)"| Backend
  Client <-->|"Auth"| Clerk
  Client <-->|"Video & Chat"| Stream
  Backend --> Mongo
  Backend --> Redis
  Backend --> Compiler
  Backend <-->|"Webhook Sync"| Inngest
```

---

## Tech Stack

### Frontend
- **Core:** React 18, Vite 7, React Router 7
- **State & Networking:** TanStack Query, Axios, Socket.IO Client
- **UI & Styling:** Tailwind CSS 4, DaisyUI 5, Lucide React, React Hot Toast, React Resizable Panels, Canvas Confetti
- **Editor & Media:** Monaco Editor (`@monaco-editor/react`), `@stream-io/video-react-sdk`, `stream-chat`, `stream-chat-react`, `@clerk/clerk-react`

### Backend
- **Core:** Node.js (ESM), Express 5, HTTP + Socket.IO 4
- **Database & Cache:** MongoDB (`mongoose`), Upstash Redis (`@upstash/redis`, `@upstash/ratelimit`), `redis` client fallback
- **Integrations:** `@clerk/express`, `@stream-io/node-sdk`, `stream-chat`, `inngest`, `axios`, `nanoid`, `cors`

### Infrastructure
- **Containers:** Docker, Docker Compose, Nginx (`alpine`)
- **Cloud Hosting:** Vercel (Frontend), Render (Backend), MongoDB Atlas, Upstash Redis

---

## Project Structure

```text
CodeNova/
├── backend/
│   ├── src/
│   │   ├── controllers/       # Chat token and session HTTP handlers
│   │   ├── lib/               # DB, env, Inngest, Redis snapshots, Stream, session lifecycle
│   │   ├── middleware/        # Clerk auth guard and Upstash/Redis rate limiters
│   │   ├── models/            # Mongoose schemas (Session, User)
│   │   ├── routes/            # /api/chat, /api/sessions, /api/code
│   │   └── server.js          # Express app, Socket.IO handlers, startup tasks
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── vercel.json
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/               # Axios API modules
│   │   ├── components/        # Navbar, VideoCallUI, CodeEditorPanel, Modals, ThemeToggle
│   │   ├── context/           # Dark/Bright ThemeProvider
│   │   ├── data/              # 100 coding problems across 4 modules
│   │   ├── hooks/             # React Query session hooks & Stream lifecycle hook
│   │   ├── lib/               # Axios, Socket.IO, Stream client, Piston/API helpers
│   │   ├── pages/             # Home, Dashboard, Problems, Problem, Session pages
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf             # SPA fallback & static asset caching
│   ├── .dockerignore
│   ├── eslint.config.js
│   ├── vercel.json
│   └── package.json
├── .dockerignore
├── docker-compose.yml
├── package.json
└── README.md
```

---

## Environment Variables

Create `.env` files inside `backend/` and `frontend/` (never commit these files to version control).

### `backend/.env`

| Variable | Required | Description |
| :--- | :--- | :--- |
| `PORT` | No | Server port (Render/Node default: configured port or `3000` in Docker) |
| `NODE_ENV` | No | Environment mode (`development` or `production`) |
| `DB_URL` | **Yes** | MongoDB connection string |
| `CLIENT_URL` | Recommended | Allowed frontend origin for CORS (in addition to `localhost:5173` and Vercel domain) |
| `CLERK_PUBLISHABLE_KEY` | **Yes** | Clerk publishable key used by `@clerk/express` |
| `CLERK_SECRET_KEY` | **Yes** | Clerk secret key used to verify tokens and fetch user details |
| `STREAM_API_KEY` | **Yes** | Stream API key for video calls and chat channels |
| `STREAM_API_SECRET` | **Yes** | Stream API secret |
| `ONECOMPILER_API_KEY` | **Yes** | RapidAPI key for `onecompiler-apis.p.rapidapi.com` code execution |
| `UPSTASH_REDIS_REST_URL` | Recommended | Upstash Redis REST URL (for room snapshots & rate limiting) |
| `UPSTASH_REDIS_REST_TOKEN` | Recommended | Upstash Redis REST token |
| `REDIS_URL` | Optional | TCP Redis connection string fallback if Upstash REST vars are not set |
| `INNGEST_EVENT_KEY` | Optional | Inngest event key for `/api/inngest` |
| `INNGEST_SIGNING_KEY` | Optional | Inngest webhook signing key |

### `frontend/.env`

| Variable | Required | Description |
| :--- | :--- | :--- |
| `VITE_CLERK_PUBLISHABLE_KEY` | **Yes** | Clerk publishable key for `@clerk/clerk-react` |
| `VITE_STREAM_API_KEY` | **Yes** | Stream public API key for Video & Chat SDKs |
| `VITE_API_URL` | **Yes** | Backend API URL (e.g., `http://localhost:3000/api` locally) |
| `VITE_SOCKET_URL` | Optional | Explicit Socket.IO server URL; derived automatically from `VITE_API_URL` if unset |

---

## Getting Started

### Option 1: Local Development (Node.js)

#### Prerequisites
- **Node.js** `20+` (Docker images use `node:22-alpine`)
- Accounts / API keys for **MongoDB**, **Clerk**, **Stream**, **RapidAPI (OneCompiler)**, and optionally **Upstash Redis**

#### 1. Install dependencies

```bash
npm install --prefix backend
npm install --prefix frontend
```

#### 2. Configure environment files
Populate `backend/.env` and `frontend/.env` using the tables above. For local runs, set `VITE_API_URL=http://localhost:3000/api` in `frontend/.env`.

#### 3. Start backend and frontend

```bash
# Terminal 1 — Backend (nodemon, default port 3000)
npm run dev --prefix backend

# Terminal 2 — Frontend (Vite dev server, port 5173)
npm run dev --prefix frontend
```

Open `http://localhost:5173` in your browser. Backend health check is available at `http://localhost:3000/health`.

---

### Option 2: Run with Docker Compose

`docker-compose.yml` starts three services:
- **`redis`** (`redis:7-alpine` on port `6379`)
- **`backend`** (port `3000`, reading `backend/.env`)
- **`frontend`** (Nginx on port `5173`, reading `frontend/.env` securely at build time via BuildKit secrets)

Make sure `backend/.env` and `frontend/.env` exist, then run:

```bash
docker compose up --build
```

Verify the services:
- **Frontend:** `http://localhost:5173`
- **Backend Health Check:** `http://localhost:3000/health`

Stop the containers with:

```bash
docker compose down
```

---

## API & Real-Time Reference

### REST Endpoints

| Method & Path | Auth | Rate Limit | Description |
| :--- | :--- | :--- | :--- |
| `GET /` | Public | — | Basic service status string |
| `GET /health` | Public | — | Health check JSON response |
| `USE /api/inngest` | Inngest | — | Clerk user lifecycle sync (`sync-user`, `delete-user-from-db`) |
| `GET /api/chat/token` | Clerk JWT | — | Generates Stream Video/Chat token & syncs user to Stream |
| `POST /api/sessions` | Clerk JWT | — | Creates an active coding session, `Call ID`, and Stream call/channel |
| `GET /api/sessions/active` | Clerk JWT | — | Lists up to 20 active sessions (`callId` omitted) |
| `GET /api/sessions/my-recent` | Clerk JWT | — | Lists up to 20 completed sessions for the signed-in user |
| `POST /api/sessions/join` | Clerk JWT | `15 req / 60s` | Joins an active session directly by `callId` |
| `GET /api/sessions/:id` | Clerk JWT | — | Fetches a session (`callId` only returned to `host` or `participant`) |
| `POST /api/sessions/:id/join` | Clerk JWT | `15 req / 60s` | Joins a specific session after verifying `callId` |
| `POST /api/sessions/:id/end` | Clerk JWT | — | Host ends session and deletes Stream call, chat channel, and snapshot |
| `POST /api/code/execute` | Clerk JWT | `20 req / 60s` | Runs `javascript`, `python`, `java`, or `cpp` via OneCompiler |

### Socket.IO Events

- **Client → Server:**
  - `join-room` (`roomId`): Joins an active session room and emits cached `room-state` if present in Redis.
  - `code-change` (`{ roomId, code, language }`): Broadcasts `receive-code` to peers and schedules a debounced Redis snapshot write.
  - `output-change` (`{ roomId, output }`): Broadcasts `receive-output` to peers and updates the Redis snapshot.
- **Server → Client:**
  - `room-state`, `receive-code`, `receive-output`, `session-ended`.
