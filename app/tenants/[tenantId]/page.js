import Link from 'next/link';
import { backendFetch } from '../../../lib/backend';
import { updateTenant, setTenantAdmin, uploadTenantAsset, removeTenantAsset, uploadAppCredentials, dispatchBuild } from '../../../lib/actions';
import IntroVideoUploader from '../../../components/IntroVideoUploader';
import AppConfigEditor from '../../../components/AppConfigEditor';
import FeaturesEditor from '../../../components/FeaturesEditor';
import ProvisionApp from '../../../components/ProvisionApp';
import SubmitButton from '../../../components/SubmitButton';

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
  const { tenant, adminUser } = await res.json();
  const save = updateTenant.bind(null, tenantId);
  const saveAdmin = setTenantAdmin.bind(null, tenantId);
  const uploadAsset = uploadTenantAsset.bind(null, tenantId);
  const saveCredentials = uploadAppCredentials.bind(null, tenantId);
  const buildTenant = dispatchBuild.bind(null, tenantId);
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
        {searchParams?.saved ? <div className="muted" style={{ color: '#4ade80', marginBottom: 8 }}>{searchParams.saved === 'admin' ? 'Admin updated.' : searchParams.saved === 'asset' ? 'Asset uploaded.' : searchParams.saved === 'credentials' ? 'Credentials encrypted & stored.' : searchParams.saved === 'build' ? 'Build dispatched — track it in GitHub Actions.' : 'Saved.'}</div> : null}
        {searchParams?.error ? <div className="err">{searchParams.error}</div> : null}

        {/* Tenant admin */}
        <form action={saveAdmin}>
          <div className="card">
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Tenant admin</div>
            {adminUser ? (
              <div className="muted" style={{ marginBottom: 8 }}>
                Current: <b>{adminUser.name}</b> · {adminUser.email} · <span className="pill">{adminUser.role}</span>
              </div>
            ) : (
              <div className="muted" style={{ marginBottom: 8 }}>No admin assigned yet.</div>
            )}

            <label htmlFor="mode">Assign by</label>
            <select id="mode" name="mode" defaultValue="existing">
              <option value="existing">Promote existing member (by email)</option>
              <option value="provision">Provision new admin user</option>
            </select>

            <label htmlFor="adminEmailA">Email</label>
            <input id="adminEmailA" name="email" type="email" placeholder="admin@tenant.com" />

            <div className="muted" style={{ marginTop: 4 }}>Name + phone are only needed when provisioning a new user:</div>
            <div className="grid2">
              <div>
                <label htmlFor="adminNameA">Name</label>
                <input id="adminNameA" name="name" placeholder="Jane Doe" />
              </div>
              <div>
                <label htmlFor="adminPhoneA">Phone (E.164)</label>
                <input id="adminPhoneA" name="phone" placeholder="+15551234567" />
              </div>
            </div>

            <div style={{ marginTop: 12 }}><SubmitButton pendingText="Saving…">Save admin</SubmitButton></div>
          </div>
        </form>

        {/* Provision App — store credentials (Apple .p8 / Google Play JSON), KMS-encrypted */}
        <ProvisionApp tenantId={tenantId} creds={tenant.appCredentials || {}} action={saveCredentials} buildAction={buildTenant} />

        {/* App assets (icon / splash) — baked into the native build via hydrate */}
        <div className="card">
          <div style={{ fontWeight: 600, marginBottom: 4 }}>App assets</div>
          <div className="muted" style={{ marginBottom: 12 }}>
            Icon (1024×1024 PNG, no transparency) &amp; splash. Applied at build time — not visible in dev.
          </div>
          <div className="grid2">
            {[
              { kind: 'icon', label: 'App icon', url: tenant.iconUrl },
              { kind: 'splash', label: 'Splash image', url: tenant.splashUrl },
            ].map((a) => (
              <div key={a.kind} style={{ marginBottom: 8 }}>
                <div className="muted">{a.label}</div>
                {a.url ? (
                  <img src={a.url} alt={a.label} style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 12, border: '1px solid #22232b', margin: '6px 0' }} />
                ) : (
                  <div className="muted" style={{ margin: '6px 0' }}>none uploaded</div>
                )}
                <form action={uploadAsset}>
                  <input type="hidden" name="kind" value={a.kind} />
                  <input type="file" name="file" accept="image/png,image/jpeg" />
                  <div style={{ marginTop: 8 }}><SubmitButton pendingText="Uploading…">Upload {a.label.toLowerCase()}</SubmitButton></div>
                </form>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, borderTop: '1px solid #22232b', paddingTop: 16 }}>
            <IntroVideoUploader tenantId={tenant.tenantId} currentUrl={tenant.introVideoUrl}
              removeAction={removeTenantAsset.bind(null, tenant.tenantId)} />
          </div>
        </div>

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

            <FeaturesEditor initial={JSON.stringify(tenant.features || {})} />

            <AppConfigEditor initial={JSON.stringify(tenant.appConfig || {}, null, 2)} />
          </div>

          <SubmitButton pendingText="Saving…">Save changes</SubmitButton>
        </form>
      </div>
    </>
  );
}
