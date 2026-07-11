import Link from 'next/link';
import { backendFetch } from '../../../lib/backend';
import { updateTenant } from '../../../lib/actions';

export const dynamic = 'force-dynamic';

export default async function TenantDetailPage({ params, searchParams }) {
  const { tenantId } = params;
  const res = await backendFetch('/admin/tenants/' + tenantId);
  if (!res.ok) {
    return (
      <div className="wrap" style={{ marginTop: 60 }}>
        <p className="err">Tenant “{tenantId}” not found ({res.status}).</p>
        <Link href="/tenants">← Back</Link>
      </div>
    );
  }
  const { tenant } = await res.json();
  const save = updateTenant.bind(null, tenantId);
  const runtime = tenant.runtime || {};

  return (
    <>
      <header className="top">
        <h1>{tenant.name || tenant.tenantId}</h1>
        <div className="row" style={{ gap: 12 }}>
          <span className="pill">{tenant.status || 'draft'}</span>
          <Link className="btn secondary" href="/tenants">Back</Link>
        </div>
      </header>

      <div className="wrap">
        {searchParams?.saved ? <div className="muted" style={{ color: '#4ade80', marginBottom: 8 }}>Saved.</div> : null}
        {searchParams?.error ? <div className="err">{searchParams.error}</div> : null}

        <form action={save}>
          <div className="card">
            <div className="muted">tenantId: <b>{tenant.tenantId}</b> (immutable)</div>

            <label htmlFor="name">App name</label>
            <input id="name" name="name" defaultValue={tenant.name || ''} />

            <div className="grid2">
              <div>
                <label htmlFor="scheme">Scheme</label>
                <input id="scheme" name="scheme" defaultValue={tenant.scheme || ''} />
              </div>
              <div>
                <label htmlFor="slug">EAS slug</label>
                <input id="slug" name="slug" defaultValue={tenant.slug || ''} />
              </div>
            </div>

            <div className="grid2">
              <div>
                <label htmlFor="iosBundleId">iOS bundle id</label>
                <input id="iosBundleId" name="iosBundleId" defaultValue={tenant.iosBundleId || ''} />
              </div>
              <div>
                <label htmlFor="androidPackage">Android package</label>
                <input id="androidPackage" name="androidPackage" defaultValue={tenant.androidPackage || ''} />
              </div>
            </div>

            <label htmlFor="appGroup">iOS App Group</label>
            <input id="appGroup" name="appGroup" defaultValue={tenant.appGroup || ''} />

            <div className="grid2">
              <div>
                <label htmlFor="owner">EAS owner</label>
                <input id="owner" name="owner" defaultValue={tenant.owner || ''} />
              </div>
              <div>
                <label htmlFor="easProjectId">EAS project id</label>
                <input id="easProjectId" name="easProjectId" defaultValue={tenant.easProjectId || ''} />
              </div>
            </div>

            <div className="grid2">
              <div>
                <label htmlFor="baseUrl">Backend baseUrl</label>
                <input id="baseUrl" name="baseUrl" defaultValue={runtime.baseUrl || ''} />
              </div>
              <div>
                <label htmlFor="socketUrl">socketUrl</label>
                <input id="socketUrl" name="socketUrl" defaultValue={runtime.socketUrl || ''} />
              </div>
            </div>

            <label htmlFor="features">features (JSON)</label>
            <textarea id="features" name="features" defaultValue={JSON.stringify(tenant.features || {}, null, 2)} />

            <label htmlFor="appConfig">appConfig / branding (JSON)</label>
            <textarea id="appConfig" name="appConfig" defaultValue={JSON.stringify(tenant.appConfig || {}, null, 2)} />
          </div>

          <button type="submit">Save changes</button>
        </form>
      </div>
    </>
  );
}
