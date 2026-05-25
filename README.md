# MERN Study Site

MERN Study Site is a production-grade, interactive study companion for learning the MERN stack by using a MERN stack application itself.

## Highlights

- Complete MERN architecture with ESM across frontend and backend
- JWT auth with in-memory access token + rotating refresh cookie
- Guest mode fallback for progress and notes via localStorage
- XP, levels, streaks, and 13-week activity heatmap
- Roadmap with Mermaid flowchart and per-phase checklist tracking
- Project planner, study plans, resources hub, command copy board
- Notes app with phase filters/search and local/server persistence
- Print-friendly mastery checklist
- Dark/light theme with responsive mobile sidebar and topbar timer

## Tech Stack

### Frontend

- Vite + React 18
- React Router v6
- Tailwind CSS
- Framer Motion
- TanStack Query
- Mermaid
- Lucide icons
- react-hot-toast
- axios

### Backend

- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- Zod validation
- Helmet + CORS + rate limiting
- morgan + cookie-parser + express-async-errors

## Getting Started

### 1) Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```text
mern-study-site/
├── README.md
├── SETUP.md
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── data/
│       ├── lib/
│       ├── pages/
│       └── styles/
└── server/
    └── src/
        ├── config/
        ├── controllers/
        ├── middleware/
        ├── models/
        ├── routes/
        └── services/
```

## API Overview

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `GET /api/v1/progress`
- `POST /api/v1/progress/toggle`
- `POST /api/v1/progress/session`
- `POST /api/v1/progress/reset`
- `GET /api/v1/notes`
- `POST /api/v1/notes`
- `PATCH /api/v1/notes/:id`
- `DELETE /api/v1/notes/:id`

## Deployment Notes

- Frontend: Vercel (set `VITE` environment values if needed)
- Backend: Render or Railway
- Database: MongoDB Atlas
- Ensure backend `CLIENT_ORIGIN` matches deployed frontend URL
- Use secure cookies with `NODE_ENV=production`

## License

MIT
