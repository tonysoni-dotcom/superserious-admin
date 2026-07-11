# Superserious — Tenant Admin

The tenant-factory control plane. A Next.js (App Router) dashboard to create and manage
tenant build/branding profiles. It's a thin UI over the backend `/admin/*` API — all data
lives in the `v1xTenantConfigs` DynamoDB table; the dashboard holds no AWS credentials.

## How it works
- Browser → Next.js server (route handlers / server actions) → backend `/admin/*` (server-to-server, so no CORS).
- Auth: enter the backend admin token (`PULSE_ADMIN_TOKEN`); it's verified against the backend and stored in an **httpOnly cookie** — never exposed to the browser.

## Local dev
```bash
cp .env.example .env.local     # set BACKEND_URL
npm install
npm run dev                    # http://localhost:3000
```
Sign in with the backend's `PULSE_ADMIN_TOKEN`.

## Env
| Var | What |
|-----|------|
| `BACKEND_URL` | Shared backend base URL (e.g. the dev API gateway) |

(The admin token is entered at login, not stored in env.)

## Deploy (Vercel)
1. Push this folder to a git repo, import it in Vercel.
2. Set `BACKEND_URL` in the Vercel project env.
3. Deploy. Sign in with the admin token.

## Prereqs
- `cdk deploy` (creates `v1xTenantConfigs`)
- backend deployed with the `/admin` routes + `PULSE_ADMIN_TOKEN` set

## Routes
- `/login` — admin token sign-in
- `/tenants` — list
- `/tenants/new` — create
- `/tenants/[tenantId]` — view / edit
