# CricPulse – Setup Guide (Windows)

## 1. Backend (Spring Boot)
1. Open the `cricpulse` root folder in Eclipse or IntelliJ.
2. Confirm Java 17 is installed.
3. In Railway → CricPulse backend → Variables, configure `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, and `JWT_SECRET`.
4. `JWT_SECRET` must be a long random value (at least 48 UTF-8 bytes for HS384). Never share it or commit it.
5. `DB_URL` must be a JDBC MySQL/TiDB URL, for example `jdbc:mysql://HOST:4000/DATABASE?sslMode=VERIFY_IDENTITY`. Use the exact host, port, database, and TLS options from your DB provider.
6. Deploy the backend to Railway. Wait until the deployment is healthy before testing the frontend.

## 2. Frontend local run
1. Open `cricpulse-frontend` in VS Code.
2. Open Terminal and run `npm install`.
3. `.env.development` is set to the Railway API URL currently associated with this project. If your Railway service URL changes, update `VITE_API_BASE_URL` in this file.
4. Run `npm run dev`.
5. Open `http://localhost:5173`.

## 3. Vercel deployment
In Vercel → Project → Settings → Environment Variables, set:
`VITE_API_BASE_URL=https://cricpulse-production-a2db195c.up.railway.app/api`
Apply it to Production (and Preview if required), then redeploy. If the Railway URL changes, update this value.

## 4. Registration and roles
Public self-registration now always creates a `VIEWER` account. The role sent by a browser is ignored by the backend. ADMIN / SCORER / TEAM_MANAGER must be assigned through a trusted administrator process; never expose role selection in public registration.

## 5. If requests stay Pending
- Open DevTools → Network → select the `register` or `login` request.
- Confirm Request URL begins with `https://cricpulse-production-a2db195c.up.railway.app/api/auth/`.
- If the request fails with a timeout, open the Railway service logs and check database connectivity and service health.
- If it reports CORS, confirm the frontend is served from localhost:5173 or a `*.vercel.app` domain and redeploy the latest backend.
- Do not paste passwords, DB credentials, JWT secrets, or full Authorization headers into chat.

## Notes
- `SHOW_SQL` defaults to `false` in production. Set it to `true` only temporarily for debugging.
- The browser's API client has a 20-second timeout so a failed backend does not leave the form loading forever.
- A successful local frontend build and live Railway/Vercel behavior still need to be confirmed on your own machine after setup.
