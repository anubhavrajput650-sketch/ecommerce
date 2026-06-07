# E-commerce (Deployable)

This is a full-stack deployable e-commerce website with:
- Next.js storefront (Amazon-like UI)
- Express REST API (products, cart, orders)
- SQLite + Prisma (easy local + production)
- Google Places API integration (store locator)

## Prerequisites
- Node.js 18+

## Setup
1. From repo root:
   ```bash
   cd "c:/vs code/Phython/ecommerce"
   ```

2. Copy env examples:
   - `apps/api/.env.example` -> `apps/api/.env`
   - `apps/web/.env.example` -> `apps/web/.env`

3. Install dependencies:
   ```bash
   npm install
   ```

4. Configure Google Places:
   - Set `GOOGLE_PLACES_API_KEY` in `apps/api/.env`

## Run locally
Start both apps (uses concurrently from root scripts):
```bash
npm run dev
```

- Storefront: http://localhost:3000
- API: http://localhost:4000

## Build & Production run
```bash
npm run build
npm run start
```

## Deployment (recommended)
- Deploy frontend (Vercel)
- Deploy backend (Render/Fly.io/Render)
- Use `DATABASE_URL` pointing to a production SQLite (or switch to Postgres)

Because SQLite file-based hosting can be tricky on some platforms, you may prefer Postgres. The Prisma schema supports both.

## Google Places usage
- Frontend: **Store Locator** page
- Backend proxy endpoint: `GET /api/places/nearby?lat=...&lng=...`
- Google Places is called server-side so the API key stays private.



