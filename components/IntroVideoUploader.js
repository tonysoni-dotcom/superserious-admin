'use client';

import { useState } from 'react';

// Optional per-tenant intro video. Too large for the base64 asset path, so it uploads
// directly to S3: fetch a presigned PUT URL (server proxy), then PUT the file to S3.
export default function IntroVideoUploader({ tenantId, currentUrl, removeAction }) {
  const [status, setStatus] = useState('idle'); // idle | uploading | done | error
  const [error, setError] = useState(null);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus('uploading');
    setError(null);
    try {
      const r = await fetch(`/api/tenants/${tenantId}/asset-upload-url`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'introVideo', contentType: file.type || 'video/mp4' }),
      });
      const d = await r.json();
      if (!r.ok || !d.uploadUrl) throw new Error(d.error || 'Could not get upload URL');

      const put = await fetch(d.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type || 'video/mp4' },
        body: file,
      });
      if (!put.ok) throw new Error(`S3 upload failed (${put.status})`);

      setStatus('done');
      setTimeout(() => window.location.reload(), 600);
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <div>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>Intro video (optional)</div>
      <div className="muted" style={{ marginBottom: 8 }}>
        Streamed on first launch. If none, the tenant skips straight to login. MP4 recommended.
      </div>
      {currentUrl ? (
        <video src={currentUrl} controls preload="metadata"
          style={{ width: 220, borderRadius: 10, border: '1px solid #22232b', margin: '6px 0', display: 'block' }} />
      ) : (
        <div className="muted" style={{ margin: '6px 0' }}>none uploaded</div>
      )}
      <input type="file" accept="video/mp4,video/quicktime" onChange={onFile} disabled={status === 'uploading'} />
      {status === 'uploading' && (
        <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
          <span style={{ width: 13, height: 13, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff',
            borderRadius: '50%', display: 'inline-block', animation: 'spin 0.6s linear infinite' }} />
          Uploading… large files take a moment.
        </div>
      )}
      {status === 'done' && <div style={{ color: '#4ade80', marginTop: 6 }}>Uploaded ✓</div>}
      {error && <div className="err">{error}</div>}
      {currentUrl && removeAction && (
        <form action={removeAction} style={{ marginTop: 8 }}>
          <input type="hidden" name="kind" value="introVideo" />
          <button type="submit" className="secondary">Remove video</button>
        </form>
      )}
    </div>
  );
}
