import Link from 'next/link';
import { backendFetch } from '../../lib/backend';
import { logout } from '../../lib/actions';

export const dynamic = 'force-dynamic';

export default async function TenantsPage() {
  const res = await backendFetch('/admin/tenants');
  const data = res.ok ? await res.json() : { tenants: [] };
  const tenants = data.tenants || [];

  return (
    <>
      <header className="top">
        <h1>Tenants</h1>
        <div className="row" style={{ gap: 12 }}>
          <Link className="btn" href="/tenants/new">+ New tenant</Link>
          <form action={logout}><button className="secondary" type="submit">Sign out</button></form>
        </div>
      </header>

      <div className="wrap">
        {!res.ok && <div className="err">Failed to load tenants ({res.status}). Check BACKEND_URL / token.</div>}
        {tenants.length === 0 && res.ok && <p className="muted">No tenants yet. Create the first one.</p>}

        {tenants.map((t) => (
          <Link key={t.tenantId} href={`/tenants/${t.tenantId}`} style={{ display: 'block' }}>
            <div className="card">
              <div className="row">
                <div>
                  <div style={{ fontWeight: 600 }}>{t.name || t.tenantId}</div>
                  <div className="muted">{t.tenantId} · {t.iosBundleId}</div>
                </div>
                <span className="pill">{t.status || 'draft'}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
