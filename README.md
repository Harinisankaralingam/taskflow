# TaskFlow Pro

A premium, full-stack SaaS-style task management platform — think Trello + Notion Tasks + Asana, built with the MERN stack, JWT authentication, real-time updates via Socket.io, and a beautifully animated Tailwind + Framer Motion interface.

![TaskFlow Pro](https://img.shields.io/badge/status-portfolio--ready-7C3AED)

---

## ✨ Features

- **Authentication** — Register, login, logout, JWT auth, protected routes, remember me, forgot password UI
- **Dashboard** — Live stats (total / completed / pending / overdue), progress %, productivity charts, recent activity, profile card
- **Task Management** — Create, edit, delete, duplicate, archive/restore, complete, favorite, comments, progress tracking, activity history
- **Kanban Board** — Drag-and-drop across Todo / In Progress / Review / Completed with smooth animations and live status sync
- **Search, Filter & Sort** — By keyword, priority, category, status, due date, creation date, priority weight
- **Calendar View** — Month grid with tasks plotted on their due dates
- **Real-Time** — Socket.io powers instant task updates and a live notification feed across devices
- **Dark / Light Mode** — Persisted theme preference with smooth transitions
- **Responsive Design** — Mobile hamburger nav, adaptive grid layouts, touch-friendly Kanban
- **Modern UI** — Glassmorphism cards, gradient accents, micro-interactions and page transitions via Framer Motion

---

## 🧱 Tech Stack

| Layer        | Technology                                   |
|--------------|-----------------------------------------------|
| Frontend     | React 18, Vite, Tailwind CSS, Framer Motion   |
| State        | React Context API                             |
| Backend      | Node.js, Express.js                           |
| Database     | MongoDB Atlas (Mongoose)                      |
| Auth         | JWT + bcrypt                                  |
| Real-time    | Socket.io                                     |
| Charts       | Recharts                                      |
| Notifications| React Toastify                                |
| Icons        | Lucide React                                  |

---

## 📁 Project Structure

```
taskflow-pro/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/      # Auth & task business logic
│   ├── middleware/       # JWT auth, validation, error handling
│   ├── models/           # User & Task Mongoose schemas
│   ├── routes/           # Express route definitions
│   ├── sockets/           # Socket.io initialization
│   ├── utils/             # JWT helper
│   ├── server.js          # App entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/     # Buttons, modals, spinners, badges...
    │   │   ├── layout/      # Sidebar, Topbar, MobileNav
    │   │   ├── auth/         # Protected/Public route guards
    │   │   ├── tasks/        # TaskCard, TaskFormModal, filters
    │   │   ├── kanban/        # Board, Column, Card (drag & drop)
    │   │   ├── dashboard/     # Stats, charts, activity feed
    │   │   └── profile/        # Profile & password forms
    │   ├── pages/             # Route-level views
    │   ├── layouts/            # AuthLayout, DashboardLayout
    │   ├── context/             # Auth, Task, Theme providers
    │   ├── services/             # Axios API + socket client
    │   ├── utils/                 # Constants & helpers
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    ├── package.json
    └── .env.example
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster (or local MongoDB)

### 1. Clone & install

```bash
# Backend
cd backend
npm install

# Frontend (in a new terminal)
cd frontend
npm install
```

### 2. Configure environment variables

**backend/.env** (copy from `.env.example`):

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/taskflow?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret_string
JWT_EXPIRES_IN=7d
JWT_REMEMBER_EXPIRES_IN=30d
CLIENT_URL=http://localhost:5173
```

**frontend/.env** (copy from `.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

### 3. Run in development

```bash
# Terminal 1 — backend
cd backend
npm run dev

# Terminal 2 — frontend
cd frontend
npm run dev
```

Visit `http://localhost:5173`. Register a new account to get started — your data is private to your account from the moment you sign up.

---

## 🔌 API Documentation

Base URL: `/api`

### Auth Routes (`/api/auth`)

| Method | Endpoint              | Access  | Description                  |
|--------|-----------------------|---------|-------------------------------|
| POST   | `/register`           | Public  | Create a new account          |
| POST   | `/login`               | Public  | Authenticate & receive JWT     |
| POST   | `/logout`              | Private | Logout (client discards token) |
| GET    | `/profile`             | Private | Get current user profile       |
| PUT    | `/profile`             | Private | Update name, email, bio, avatar, theme |
| PUT    | `/change-password`    | Private | Change account password        |

### Task Routes (`/api/tasks`) — all require `Authorization: Bearer <token>`

| Method | Endpoint                 | Description                                  |
|--------|--------------------------|-----------------------------------------------|
| GET    | `/`                       | List tasks (supports `search`, `priority`, `category`, `status`, `archived`, `favorite`, `sortBy`, `order`) |
| GET    | `/stats`                  | Dashboard statistics + recent activity        |
| POST   | `/`                       | Create a task                                  |
| GET    | `/:id`                    | Get a single task                              |
| PUT    | `/:id`                    | Update task fields                             |
| DELETE | `/:id`                    | Permanently delete a task                      |
| PATCH  | `/:id/status`             | Update only the status (used by Kanban drag)   |
| PATCH  | `/:id/complete`           | Mark task as completed                         |
| PATCH  | `/:id/archive`            | Archive a task                                 |
| PATCH  | `/:id/restore`            | Restore an archived task                       |
| PATCH  | `/:id/favorite`           | Toggle favorite flag                           |
| POST   | `/:id/duplicate`          | Duplicate a task                               |
| POST   | `/:id/comments`           | Add a comment to a task                        |

### Real-time Events (Socket.io)

Clients authenticate via `socket.handshake.auth.token` (JWT). Each user joins a private room `user:<id>` and receives:

- `task:created` — a new task was created
- `task:updated` — a task was edited, had its status changed, completed, archived, restored, favorited, or commented on
- `task:deleted` — a task was permanently deleted

---

## 🗄️ Database Schema

### User
```js
{
  name: String,
  email: String (unique),
  password: String (hashed, select: false),
  avatar: String,
  bio: String,
  theme: 'light' | 'dark',
  createdAt: Date,
  updatedAt: Date,
}
```

### Task
```js
{
  user: ObjectId (ref: User),
  title: String,
  description: String,
  priority: 'Low' | 'Medium' | 'High' | 'Urgent',
  status: 'Todo' | 'In Progress' | 'Review' | 'Completed',
  category: String,
  tags: [String],
  dueDate: Date,
  completed: Boolean,
  archived: Boolean,
  favorite: Boolean,
  progress: Number (0-100),
  comments: [{ user, name, text, createdAt }],
  history: [{ action, detail, createdAt }],
  createdAt: Date,
  updatedAt: Date,
}
```

---

## 🔐 Security

- Passwords hashed with **bcrypt** (10 salt rounds)
- **JWT** tokens with configurable expiry (7d default, 30d with "remember me")
- **express-validator** input validation on all auth & task endpoints
- **express-rate-limit** — 300 req/15min globally, 20 req/15min on auth endpoints
- **CORS** restricted to `CLIENT_URL`
- Centralized error handler hides stack traces in production

---

## ☁️ Deployment

### Backend → Render

1. Push the `backend/` folder to a Git repository.
2. On [Render](https://render.com), create a new **Web Service** pointing at that repo/folder.
3. Build command: `npm install` · Start command: `npm start`
4. Add environment variables from `backend/.env.example` (set `NODE_ENV=production`, and `CLIENT_URL` to your deployed frontend URL).
5. Deploy. Note the resulting URL, e.g. `https://taskflow-api.onrender.com`.

### Frontend → Vercel

1. Push the `frontend/` folder to a Git repository.
2. On [Vercel](https://vercel.com), import the repo and set the **root directory** to `frontend`.
3. Framework preset: **Vite**. Build command: `npm run build` · Output directory: `dist`.
4. Add environment variables:
   - `VITE_API_URL=https://taskflow-api.onrender.com/api`
   - `VITE_SOCKET_URL=https://taskflow-api.onrender.com`
5. Deploy, then update the backend's `CLIENT_URL` env var to match your Vercel domain and redeploy the backend.

### MongoDB Atlas

1. Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user and allow network access from `0.0.0.0/0` (or Render's IPs).
3. Copy the connection string into `MONGO_URI`.

---

## 🧭 Roadmap Ideas

- Email-based password reset (the current Forgot Password screen is a UI flow ready to be wired to a mail service)
- Team workspaces & task assignment
- File attachments on tasks
- Push notifications

---

## 📄 License

MIT — free to use for portfolios, learning, and personal projects.
