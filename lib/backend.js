import { cookies } from 'next/headers';

// BACKEND_URL is the (non-secret) shared backend base URL. Defaults to the dev
// gateway so the dashboard works without any env var; override in Vercel/.env.local
// to point at a different backend.
const BACKEND = process.env.BACKEND_URL || 'https://71lvzho52a.execute-api.us-east-1.amazonaws.com/dev';

// Server-only fetch to the backend /admin API. Reads the admin token from the
// httpOnly cookie and sends it as x-pulse-token — the token never reaches the browser.
export async function backendFetch(path, opts = {}) {
  const token = cookies().get('admin_token')?.value || '';
  const res = await fetch(`${BACKEND}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      'x-pulse-token': token,
      ...(opts.headers || {}),
    },
    cache: 'no-store',
  });
  return res;
}

// Verify a token against the backend (used at login).
export async function verifyToken(token) {
  try {
    const res = await fetch(`${BACKEND}/admin/tenants`, {
      headers: { 'x-pulse-token': token },
      cache: 'no-store',
    });
    return res.ok;
  } catch {
    return false;
  }
}
