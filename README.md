# Vela Residences — interactive 3D property explorer

An interactive marketing site for a fictional two-tower waterfront development.

- **3D building scene** you can orbit, with day / sunset / night lighting (Next.js 16 + React Three Fiber + drei)
- **Floor picker** that lights up the chosen level directly on the 3D model (hover or click floors in the scene too)
- **Floor view** with an interactive floor plate; hover or tap a residence to see its card
- **Apartment floor plan** with room areas, bedrooms, bathrooms, aspect and price
- **360° tour** of three rooms (equirectangular panoramas on an inverted sphere)
- **Book a viewing** form that sends real emails through a **Bun + Elysia** API using SMTP (app password)

```
.
├── app/                 Next.js App Router (page, layout, theme)
├── components/
│   ├── experience/      3D scene, floor picker, floor view, plan, 360° tour
│   ├── booking/         Booking form + dialog
│   └── sections/        About, contact, footer
├── lib/project-data.ts  Towers, floor plans, apartments, tour rooms
├── public/panoramas/    360° images
└── server/              Bun + Elysia booking API (nodemailer SMTP)
```

## Local setup

Requirements: Node 20+, pnpm, Bun 1.1+.

```bash
# frontend
pnpm install
cp .env.example .env.local            # BACKEND_URL=http://localhost:3001

# backend
cd server
bun install
cp .env.example .env                  # fill SMTP_USER / SMTP_PASS
bun run dev                           # http://localhost:3001

# in another terminal, from the repo root
pnpm dev                              # http://localhost:3000
```

The frontend calls `/api/bookings` on its own origin; `next.config.mjs` rewrites `/api/*` to `BACKEND_URL`, so no CORS or public API URL is needed in the browser.

## Environment variables

| Where | Name | Required | Description |
| --- | --- | --- | --- |
| Frontend | `BACKEND_URL` | yes (prod) | Base URL of the Elysia API. Defaults to `http://localhost:3001`. |
| Server | `SMTP_USER` | yes | SMTP login (e.g. your Gmail address). |
| Server | `SMTP_PASS` | yes | SMTP **app password** (Google Account → Security → 2‑Step Verification → App passwords). |
| Server | `SMTP_HOST` | no | Default `smtp.gmail.com`. |
| Server | `SMTP_PORT` | no | Default `465` (TLS). Use `587` for STARTTLS. |
| Server | `SALES_INBOX` | no | Where booking requests go. Defaults to `SMTP_USER`. |
| Server | `MAIL_FROM` | no | Sender address. Defaults to `SMTP_USER`. |
| Server | `ALLOWED_ORIGINS` | no | Comma-separated origins allowed to call the API directly. |
| Server | `PORT` | no | Default `3001`. |

No secrets are committed: `.env*` files are git-ignored, only `.env.example` templates are tracked.

## API

- `GET /api/health` → `{ ok, mail }`
- `POST /api/bookings` → `{ name, email, phone, date (YYYY-MM-DD), message?, residence? }`
  Validated with Elysia `t` schemas, rate limited (5 requests / 10 min / IP), honeypot-protected, HTML-escaped. Sends one email to the sales inbox and a confirmation to the visitor.

## Deployment

1. **API (Render / Railway / Fly.io)** — deploy the `server/` folder.
   - Build: `bun install` · Start: `bun run start`
   - Set `SMTP_USER`, `SMTP_PASS`, `SALES_INBOX`, `ALLOWED_ORIGINS=https://your-site.vercel.app`.
   - Check `https://your-api/api/health` returns `"mail": "configured"`.
2. **Frontend (Vercel)** — import the repo, framework Next.js, root directory `.`.
   - Set `BACKEND_URL=https://your-api` and redeploy.
3. Submit the form on the live site and confirm both emails arrive.

## Assets

- 360° panoramas: [Poly Haven](https://polyhaven.com/hdris) (CC0) — *Hotel Room*, *Lebombo*, *Kiara Interior*, resized to 4096×2048 JPEG.
- 3D building, landscape and floor plans are generated procedurally in code (no external models).
- Fonts: Instrument Serif and Inter via `next/font/google`.
