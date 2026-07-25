'use client';

import { useState } from 'react';
import { createTenant } from '../../../lib/actions';

// Sanitize a tenant id: lowercase, spaces→hyphens, strip anything but [a-z0-9-].
const slug = (v) => (v || '').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

const deriveFrom = (tid) => ({
  scheme: tid,
  iosBundleId: tid ? `com.${tid}.app` : '',
  androidPackage: tid ? `com.${tid}.app` : '',
  appGroup: tid ? `group.com.${tid}.app.shareextension` : '',
});

export default function NewTenantForm({ error }) {
  const [tenantId, setTenantId] = useState('');
  const [fields, setFields] = useState({ scheme: '', iosBundleId: '', androidPackage: '', appGroup: '' });
  // Track which derived fields the user has manually edited — once touched, stop auto-filling them.
  const [touched, setTouched] = useState({});

  const onTenantIdChange = (raw) => {
    const tid = slug(raw);
    setTenantId(tid);
    const derived = deriveFrom(tid);
    setFields((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(derived)) {
        if (!touched[k]) next[k] = derived[k]; // only overwrite untouched fields
      }
      return next;
    });
  };

  const onFieldEdit = (key, value) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setFields((f) => ({ ...f, [key]: value }));
  };

  return (
    <form action={createTenant}>
      <div className="card">
        <label htmlFor="tenantId">Tenant ID *</label>
        <input id="tenantId" name="tenantId" placeholder="acme" required value={tenantId}
          onChange={(e) => onTenantIdChange(e.target.value)} autoComplete="off" />
        <div className="muted">Lowercase letters, numbers, hyphens. Immutable. Fills the fields below.</div>

        <label htmlFor="name">App name</label>
        <input id="name" name="name" placeholder="Acme" />

        <div className="grid2">
          <div>
            <label htmlFor="scheme">Scheme <span className="muted">(auto)</span></label>
            <input id="scheme" name="scheme" placeholder="acme" value={fields.scheme}
              onChange={(e) => onFieldEdit('scheme', e.target.value)} />
          </div>
          <div>
            <label htmlFor="slug">EAS slug</label>
            <input id="slug" name="slug" placeholder="app" defaultValue="app" />
          </div>
        </div>

        <div className="grid2">
          <div>
            <label htmlFor="iosBundleId">iOS bundle id <span className="muted">(auto)</span></label>
            <input id="iosBundleId" name="iosBundleId" placeholder="com.acme.app" value={fields.iosBundleId}
              onChange={(e) => onFieldEdit('iosBundleId', e.target.value)} />
          </div>
          <div>
            <label htmlFor="androidPackage">Android package <span className="muted">(auto)</span></label>
            <input id="androidPackage" name="androidPackage" placeholder="com.acme.app" value={fields.androidPackage}
              onChange={(e) => onFieldEdit('androidPackage', e.target.value)} />
          </div>
        </div>

        <label htmlFor="appGroup">iOS App Group <span className="muted">(auto)</span></label>
        <input id="appGroup" name="appGroup" placeholder="group.com.acme.app.shareextension" value={fields.appGroup}
          onChange={(e) => onFieldEdit('appGroup', e.target.value)} />

        <div className="grid2">
          <div>
            <label htmlFor="owner">EAS owner</label>
            <input id="owner" name="owner" placeholder="tonysoni" defaultValue="tonysoni" />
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
        <div className="muted">Overrides merged over the base config — specify only what differs. Leave {'{}'} to use the base as-is. Set theme.timeAdaptiveAccent:false to show your brand accent (otherwise the dino sky drives it).</div>
        <textarea id="appConfig" name="appConfig"
          defaultValue={'{\n  "theme": { "accent": "#16a34a", "timeAdaptiveAccent": false }\n}'} />
      </div>

      {error ? <div className="err">{error}</div> : null}
      <div className="muted" style={{ marginBottom: 12 }}>
        Anything left blank is defaulted server-side (bundle ids, app group, shared backend URLs).
      </div>
      <button type="submit">Create tenant</button>
    </form>
  );
}
