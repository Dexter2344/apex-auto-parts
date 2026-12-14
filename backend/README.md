# Apex Auto Parts — Backend API
Python stdlib only (no pip deps), SQLite (`apex.db`, override with `APEX_DB`).
Run locally: `python3 backend/server.py 4000` → http://localhost:4000/api/health
Frontend: set `VITE_API_URL=http://localhost:4000/api` (local) or the Render URL + `/api`.
Endpoints (also work without `/api` prefix): GET `/`, GET `/api/health`, GET `/api/products`,
POST `/api/orders`, GET `/api/orders/track?orderId=&postcode=`, POST `/api/fitment/check`,
POST `/api/newsletter/subscribe`, POST `/api/contact`, POST `/api/services/book`,
POST `/api/auth/register`, POST `/api/auth/login` (PBKDF2-hashed passwords).
Deploy: Render blueprint `render.yaml` (rootDir backend, `python3 server.py $PORT`).
Note: Render free tier disk is ephemeral — SQLite resets on redeploy; move to Postgres for production.
