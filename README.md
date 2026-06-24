# TaskFlow — Team Task Manager

A full-stack task management application where users can register, log in, and manage personal tasks with filtering, search, and dashboard statistics.

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, React Router, Axios, Context API |
| Backend  | Node.js, Express.js, JWT            |
| Database | MongoDB with Mongoose               |

## Project Structure

```
TaskFlow/
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route handlers
│   ├── middleware/     # Auth, validation, error handling
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   └── server.js       # Entry point
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/ # Reusable UI components
│       ├── context/    # Auth state (Context API)
│       ├── pages/      # Screen components
│       └── services/   # API client (Axios)
└── README.md
```

## Prerequisites

- Node.js 18+ and npm
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd TaskFlow
```

### 2. Backend setup

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRES_IN=7d
```

Install dependencies and start the server:

```bash
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Frontend setup

```bash
cd ../frontend
cp .env.example .env
```

Edit `frontend/.env` if needed:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Install dependencies and start the app:

```bash
npm install
npm start
```

The app opens at `http://localhost:3000`.

## API Documentation

Base URL: `http://localhost:5000/api`

All task endpoints require JWT authentication. Include the token in the header:

```
Authorization: Bearer <your_jwt_token>
```

### Auth Endpoints

| Method | Route                | Description        | Auth |
|--------|----------------------|--------------------|------|
| POST   | `/auth/register`     | Register new user  | No   |
| POST   | `/auth/login`        | Login, get JWT     | No   |

**Register body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success response (register/login):**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { "id": "...", "name": "John Doe", "email": "john@example.com" },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Task Endpoints

| Method | Route           | Description                          | Auth |
|--------|-----------------|--------------------------------------|------|
| GET    | `/tasks`        | Get all tasks (filter & search)      | JWT  |
| POST   | `/tasks`        | Create a new task                    | JWT  |
| GET    | `/tasks/stats`  | Get task statistics                  | JWT  |
| GET    | `/tasks/:id`    | Get single task by ID                | JWT  |
| PUT    | `/tasks/:id`    | Update task                          | JWT  |
| DELETE | `/tasks/:id`    | Delete task                          | JWT  |

**Query parameters for GET `/tasks`:**

| Param    | Description                          |
|----------|--------------------------------------|
| `status` | Filter: `Todo`, `In Progress`, `Done` |
| `priority` | Filter: `Low`, `Medium`, `High`    |
| `search` | Search by title (case-insensitive) |

**Create/Update task body:**

```json
{
  "title": "Complete project",
  "description": "Finish the TaskFlow app",
  "status": "In Progress",
  "priority": "High",
  "dueDate": "2026-07-01T00:00:00.000Z"
}
```

**Stats response:**

```json
{
  "success": true,
  "data": {
    "total": 10,
    "done": 3,
    "pending": 7,
    "overdue": 2
  }
}
```

### Status Codes

| Code | Meaning                    |
|------|----------------------------|
| 200  | Success                    |
| 201  | Created                    |
| 400  | Validation / bad request   |
| 401  | Unauthorized (no/invalid token) |
| 404  | Resource not found         |
| 500  | Server error               |

## Frontend Screens

1. **Login / Register** — Form validation, error messages, redirect on success
2. **Dashboard** — Stats cards: Total, Done, Pending, Overdue
3. **Task List** — Filter by status & priority, search by title, create task modal
4. **Task Detail** — Full task view with edit & delete actions
5. **Create/Edit Modal** — Shared modal for creating and editing tasks

## Deployment (Bonus)

### Backend — Render / Railway

1. Push code to GitHub
2. Create a new Web Service on [Render](https://render.com) or [Railway](https://railway.app)
3. Set root directory to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `.env.example`
7. Use MongoDB Atlas connection string for `MONGODB_URI`

### Frontend — Vercel

1. Import the repo on [Vercel](https://vercel.com)
2. Set root directory to `frontend`
3. Add environment variable: `REACT_APP_API_URL=https://your-api-url.com/api`
4. Deploy

## Features Checklist

- [x] JWT authentication (register + login)
- [x] Token stored in localStorage
- [x] Protected routes (backend + frontend)
- [x] Task CRUD (owner-only access)
- [x] Filter by status and priority
- [x] Search by title
- [x] Dashboard statistics
- [x] Responsive UI with loading states and error messages
- [x] Input validation on backend and frontend

## License

MIT
