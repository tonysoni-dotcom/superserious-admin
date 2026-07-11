import { cookies } from 'next/headers';

const BACKEND = process.env.BACKEND_URL;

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
