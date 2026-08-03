import SubmitButton from './SubmitButton';

// "Provision App" — the guided onboarding step where an admin pastes the tenant owner's
// store API credentials. Only the account holder can generate these (Apple/Google reserve
// it), so the manual part is unavoidable — everything else (register ids, certs/profiles,
// create the store record, build, submit) is automated downstream. The files are sent to
// the backend, KMS-encrypted, and never stored in the portal or the browser.
//
// Props: tenantId, creds (tenant.appCredentials || {}), action (bound uploadAppCredentials).

function Step({ n, children }) {
  return (
    <li style={{ marginBottom: 6 }}>
      <span className="pill" style={{ marginRight: 8 }}>{n}</span>
      {children}
    </li>
  );
}

function StatusPill({ ok, label }) {
  return (
    <span className="pill" style={{ background: ok ? '#14532d' : '#3a3a3a', color: ok ? '#4ade80' : '#aaa' }}>
      {ok ? '✓ ' : '○ '}{label}
    </span>
  );
}

export default function ProvisionApp({ tenantId, creds = {}, action, buildAction }) {
  const apple = creds.apple;
  const google = creds.google;
  const canBuild = !!apple || !!google;

  return (
    <div className="card">
      <div style={{ fontWeight: 600, marginBottom: 4 }}>Provision App</div>
      <div className="muted" style={{ marginBottom: 12 }}>
        The client owns their store accounts, so they do a one-time setup and hand you two API keys.
        Paste them below — after that, builds &amp; submissions are fully automated.
      </div>

      {/* ---------- Apple / App Store Connect ---------- */}
      <div style={{ borderTop: '1px solid #22232b', paddingTop: 12, marginTop: 4 }}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontWeight: 600 }}> Apple — App Store Connect</div>
          <StatusPill ok={!!apple} label={apple ? 'Provisioned' : 'Not provisioned'} />
        </div>

        <ol style={{ listStyle: 'none', padding: 0, margin: '0 0 12px 0' }}>
          <Step n="1">
            <a href="https://developer.apple.com/programs/enroll/" target="_blank" rel="noreferrer">Enroll in the Apple Developer Program</a> ($99/yr — the client, once).
          </Step>
          <Step n="2">
            <a href="https://appstoreconnect.apple.com/agreements" target="_blank" rel="noreferrer">Accept the App Store Connect agreements</a> (Free-apps agreement; + tax/banking only if charging).
          </Step>
          <Step n="3">
            <a href="https://appstoreconnect.apple.com/access/integrations/api" target="_blank" rel="noreferrer">Generate an App Store Connect API key</a> (Users and Access → Integrations → Team Keys, role App Manager). Download the <b>.p8</b> (one-time download) and copy the <b>Key ID</b> + <b>Issuer ID</b>.
          </Step>
        </ol>

        {apple ? (
          <div className="muted" style={{ marginBottom: 8 }}>
            Stored — Key ID <b>{apple.keyId}</b> · Issuer <b>{apple.issuerId}</b>
            {apple.teamId ? <> · Team <b>{apple.teamId}</b></> : ''}
            {apple.ascAppId ? <> · App ID <b>{apple.ascAppId}</b></> : ''}
            {apple.updatedAt ? ` · updated ${new Date(apple.updatedAt).toLocaleDateString()}` : ''}. Upload again to replace.
          </div>
        ) : null}

        <form action={action}>
          <div className="grid2">
            <div>
              <label htmlFor="keyId">Key ID</label>
              <input id="keyId" name="keyId" placeholder="ABC123DEFG" defaultValue={apple?.keyId || ''} />
            </div>
            <div>
              <label htmlFor="issuerId">Issuer ID</label>
              <input id="issuerId" name="issuerId" placeholder="6a0b1c2d-…" defaultValue={apple?.issuerId || ''} />
            </div>
          </div>
          <label htmlFor="teamId" style={{ marginTop: 8 }}>Apple Team ID <span className="muted">(client's Developer Membership page — 10 chars)</span></label>
          <input id="teamId" name="teamId" placeholder="6WUS3V9R27" defaultValue={apple?.teamId || ''} />
          <label htmlFor="ascAppId" style={{ marginTop: 8 }}>App Store Connect App ID <span className="muted">(numeric — set after the app record exists; needed to auto-submit)</span></label>
          <input id="ascAppId" name="ascAppId" placeholder="6743210987" defaultValue={apple?.ascAppId || ''} />
          <label htmlFor="p8" style={{ marginTop: 8 }}>.p8 API key file <span className="muted">(only when first uploading / replacing the key)</span></label>
          <input id="p8" name="p8" type="file" accept=".p8,application/x-pem-file,text/plain" />
          <div style={{ marginTop: 10 }}><SubmitButton pendingText="Encrypting…">Save Apple credentials</SubmitButton></div>
        </form>
      </div>

      {/* ---------- Google / Play Console ---------- */}
      <div style={{ borderTop: '1px solid #22232b', paddingTop: 12, marginTop: 16 }}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontWeight: 600 }}> Google — Play Console</div>
          <StatusPill ok={!!google} label={google ? 'Provisioned' : 'Not provisioned'} />
        </div>

        <ol style={{ listStyle: 'none', padding: 0, margin: '0 0 12px 0' }}>
          <Step n="1">
            <a href="https://play.google.com/console/signup" target="_blank" rel="noreferrer">Enroll in Google Play Console</a> ($25 one-time — the client).
          </Step>
          <Step n="2">
            <a href="https://play.google.com/console/developers/api-access" target="_blank" rel="noreferrer">Create a service account &amp; grant it access</a> (Play Console → Setup → API access → link a Google Cloud project → create service account → grant "Release manager").
          </Step>
          <Step n="3">
            In Google Cloud, create a <b>JSON key</b> for that service account and download it.
          </Step>
        </ol>

        {google ? (
          <div className="muted" style={{ marginBottom: 8 }}>
            Stored — {google.clientEmail || 'service account'}
            {google.projectId ? ` · project ${google.projectId}` : ''}
            {google.updatedAt ? ` · updated ${new Date(google.updatedAt).toLocaleDateString()}` : ''}. Upload again to replace.
          </div>
        ) : null}

        <form action={action}>
          <label htmlFor="googleJson">Service-account JSON file</label>
          <input id="googleJson" name="googleJson" type="file" accept="application/json,.json" />
          <div style={{ marginTop: 10 }}><SubmitButton pendingText="Encrypting…">Save Google credentials</SubmitButton></div>
        </form>
      </div>

      {/* ---------- Build & Submit ---------- */}
      <div style={{ borderTop: '1px solid #22232b', paddingTop: 12, marginTop: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>Build &amp; Submit</div>
        {canBuild ? (
          <>
            <div className="muted" style={{ marginBottom: 8 }}>
              Runs a real EAS build with the client's credentials and uploads to their store — no local steps.
            </div>
            <form action={buildAction}>
              <label htmlFor="platform">Platform</label>
              <select id="platform" name="platform" defaultValue="ios">
                <option value="ios" disabled={!apple}>iOS{apple ? '' : ' (needs Apple creds)'}</option>
                <option value="android" disabled={!google}>Android{google ? '' : ' (needs Google creds)'}</option>
                <option value="all" disabled={!apple || !google}>Both</option>
              </select>
              <div style={{ marginTop: 10 }}><SubmitButton pendingText="Dispatching…">Build &amp; Submit</SubmitButton></div>
            </form>
          </>
        ) : (
          <div className="muted">Provision at least one platform above to enable builds.</div>
        )}
      </div>
    </div>
  );
}
