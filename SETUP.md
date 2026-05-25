# MERN Study Site Setup Guide

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB local installation or MongoDB Atlas cluster
- Git (recommended)

## 1) Clone and Enter Project

```bash
git clone <your-repo-url>
cd mern-study-site
```

## 2) Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` and set:

- `MONGODB_URI`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `CLIENT_ORIGIN` (default `http://localhost:5173`)

Generate secure JWT secrets:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Run backend:

```bash
npm run dev
```

## 3) Frontend Setup

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## 4) Verification Checklist

- [ ] Backend starts and logs MongoDB connected
- [ ] `GET /api/v1/health` returns success
- [ ] Signup/login works and refresh cookie is set
- [ ] Guest mode works without login
- [ ] Progress toggles update XP/level/streak
- [ ] Notes create/edit/delete works (guest and auth modes)
- [ ] Commands page copy buttons work
- [ ] Checklist prints cleanly

## Troubleshooting

| Problem | Likely Cause | Fix |
|---|---|---|
| CORS blocked requests | `CLIENT_ORIGIN` mismatch | Set backend origin to frontend URL |
| 401 after refresh | Missing/invalid JWT secrets | Regenerate and restart backend |
| Mongo connection error | Invalid URI/network | Verify Atlas IP allowlist or local Mongo service |
| Cookies not persisting | Wrong `sameSite`/`secure` behavior | Use non-production defaults locally |
| Frontend cannot call API | Proxy/server mismatch | Ensure backend runs on port 5000 |

## Deployment Notes

### Frontend (Vercel)

- Set build command: `npm run build`
- Output directory: `dist`
- Point API requests to deployed backend domain if proxy is not used

### Backend (Render/Railway)

- Set all env vars from `.env.example`
- Ensure `NODE_ENV=production`
- Ensure `CLIENT_ORIGIN` is deployed frontend domain

### Database (MongoDB Atlas)

- Create production DB user with least privilege
- Allow deploy platform IPs or trusted ranges
- Use strong generated password

## Production Hardening Tips

- Rotate JWT secrets periodically
- Add request ID and structured logging
- Add monitoring/alerts for error spikes
- Enable backup and restore testing for database
- Add automated tests in CI before deploy
