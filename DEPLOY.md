# Deployment guide

This project contains three independently deployed apps: the Express API (`backend`), the landing site (`frontend`), and the dashboard (`dashboard`). Deploy them over HTTPS and configure the public URLs before building the two React apps. This is an educational demo only; do not connect real brokerage services, financial accounts, or credentials.

## Suggested hosting layout

- **MongoDB:** MongoDB Atlas or another managed MongoDB service.
- **API:** Node.js web service with `backend` as its root directory.
- **Landing site:** Static site with `frontend` as its root directory.
- **Dashboard:** Static site with `dashboard` as its root directory.

Each React app is a Create React App build. Use `npm install` and `npm run build`; publish the generated `build` directory. Add the included Vercel rewrite configuration or equivalent SPA fallback on other static hosts so nested routes work after refresh.

## Environment configuration

Set these values in the relevant hosting service; do not commit real credentials.

| Service | Variable | Value |
| --- | --- | --- |
| API | `MONGO_URL` | Managed MongoDB connection string; keep credentials private |
| API | `PORT` | Supplied by the host, or `3002` for local use |
| API | `CORS_ORIGIN` | Comma-separated, exact public origins for landing and dashboard apps |
| Landing | `REACT_APP_API_URL` | Public API base URL |
| Landing | `REACT_APP_DASHBOARD_URL` | Public dashboard base URL |
| Dashboard | `REACT_APP_API_URL` | Public API base URL |
| Dashboard | `REACT_APP_LANDING_URL` | Public landing-site base URL |

CRA environment values are embedded at build time: set them before triggering each React build, and rebuild after changing them. Do not include trailing path fragments in the API base URL. Configure the API CORS allowlist with the exact HTTPS origins (scheme and hostname, without a path); multiple origins are comma-separated.

## API service setup

Use the `backend` directory as the service root. Install with `npm install` and start with `npm start`. Configure `MONGO_URL` and `CORS_ORIGIN` before startup. A host health check can call `GET /health`; it verifies that the HTTP process responds, not that MongoDB is ready. API database calls return explicit server errors if the database is unavailable.

For managed MongoDB, allow network access only from the API host where possible. Seed sample holdings and positions once with `npm run seed` from the backend directory after configuring the same `MONGO_URL`. The seed script replaces the existing holdings and positions collections; do not run it against data you need to preserve.

## Static frontend setup

For each React app, set its root directory to `frontend` or `dashboard`, configure the appropriate environment variables above, build with `npm run build`, and publish `build`. Preserve the SPA fallback. The landing site also needs the public API origin in the backend CORS allowlist. Dashboard deep links such as `/holdings` and `/funds` must resolve to `index.html`.

## Post-deploy checks

1. Open the API `/health` endpoint and confirm it returns `{"ok":true}`.
2. Load the landing and dashboard home pages over HTTPS.
3. Refresh `/about`, `/product`, `/pricing`, `/support`, `/holdings`, and `/funds` directly to verify SPA rewrites.
4. Confirm the landing signup reaches the API and shows a useful error if the API is unavailable.
5. Confirm dashboard data loads from the API or clearly displays sample fallback data when the API is unavailable.
6. Check browser console/network logs for CORS failures and confirm that no credentials are present in client-side environment variables.

## Limitations

The API is a demonstration backend: signup has no login/session flow, authorization, email verification, password reset, rate limiting, or real account functionality. Dashboard order controls are simulations and must not be presented as real trading. Add appropriate authentication, security controls, operational monitoring, and legal review before any production use.
