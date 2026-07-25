import Link from 'next/link';
import { createTenant } from '../../../lib/actions';

export default function NewTenantPage({ searchParams }) {
  return (
    <>
      <header className="top">
        <h1>New tenant</h1>
        <Link className="btn secondary" href="/tenants">Cancel</Link>
      </header>

      <div className="wrap">
        {searchParams?.error ? <div className="err">{searchParams.error}</div> : null}
        <form action={createTenant}>
          <div className="card">
            <label htmlFor="tenantId">Tenant ID *</label>
            <input id="tenantId" name="tenantId" placeholder="acme" required />
            <div className="muted">Lowercase letters, numbers, hyphens. Immutable.</div>

            <label htmlFor="name">App name</label>
            <input id="name" name="name" placeholder="Acme" />

            <div className="grid2">
              <div>
                <label htmlFor="scheme">Scheme</label>
                <input id="scheme" name="scheme" placeholder="acme" />
              </div>
              <div>
                <label htmlFor="slug">EAS slug</label>
                <input id="slug" name="slug" placeholder="app" />
              </div>
            </div>

            <div className="grid2">
              <div>
                <label htmlFor="iosBundleId">iOS bundle id</label>
                <input id="iosBundleId" name="iosBundleId" placeholder="com.acme.app" />
              </div>
              <div>
                <label htmlFor="androidPackage">Android package</label>
                <input id="androidPackage" name="androidPackage" placeholder="com.acme.app" />
              </div>
            </div>

            <label htmlFor="appGroup">iOS App Group</label>
            <input id="appGroup" name="appGroup" placeholder="group.com.acme.app.shareextension" />

            <div className="grid2">
              <div>
                <label htmlFor="owner">EAS owner</label>
                <input id="owner" name="owner" placeholder="tonysoni" />
              </div>
              <div>
                <label htmlFor="easProjectId">EAS project id</label>
                <input id="easProjectId" name="easProjectId" placeholder="uuid (optional)" />
              </div>
            </div>

            <label htmlFor="features">features (JSON)</label>
            <textarea id="features" name="features" defaultValue={'{}'} />
          </div>

          <div className="card">
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Tenant admin (optional)</div>
            <div className="muted">Provisions a real user who can log into the app (role: tenant_admin) and is the sender of welcome messages. Requires all three.</div>
            <label htmlFor="adminName">Admin name</label>
            <input id="adminName" name="adminName" placeholder="Jane Doe" />
            <div className="grid2">
              <div>
                <label htmlFor="adminEmail">Admin email</label>
                <input id="adminEmail" name="adminEmail" type="email" placeholder="jane@acme.com" />
              </div>
              <div>
                <label htmlFor="adminPhone">Admin phone (E.164)</label>
                <input id="adminPhone" name="adminPhone" placeholder="+15551234567" />
              </div>
            </div>
          </div>

          <div className="card">
            <label htmlFor="appConfig">appConfig / branding (JSON)</label>
            <textarea id="appConfig" name="appConfig" defaultValue={'{}'} />
          </div>

          <div className="muted" style={{ marginBottom: 12 }}>
            Anything left blank is defaulted server-side (bundle ids, app group, shared backend URLs).
          </div>
          <button type="submit">Create tenant</button>
        </form>
      </div>
    </>
  );
}
