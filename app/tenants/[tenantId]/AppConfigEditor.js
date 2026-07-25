'use client';

import { useState } from 'react';
import Preview from './Preview';

// The appConfig overrides editor with a live theme preview. The textarea keeps its
// name="appConfig" so it still submits as part of the tenant profile form; its value is
// mirrored into state to drive the phone preview on the right as you type.
export default function AppConfigEditor({ initial }) {
  const [text, setText] = useState(initial || '{}');
  const [parsed, setParsed] = useState(safeParse(initial));
  const [error, setError] = useState(null);

  function safeParse(v) {
    try { return JSON.parse(v || '{}'); } catch { return null; }
  }

  const onChange = (e) => {
    const v = e.target.value;
    setText(v);
    const p = safeParse(v);
    if (p === null) { setError('Invalid JSON — preview shows last valid config'); }
    else { setError(null); setParsed(p); }
  };

  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 320px', minWidth: 300 }}>
        <label htmlFor="appConfig">appConfig / branding (JSON)</label>
        <div className="muted">Overrides merged over the base config — specify only what differs.</div>
        <textarea id="appConfig" name="appConfig" value={text} onChange={onChange} style={{ minHeight: 320 }} />
        {error ? <div className="err">{error}</div> : null}
      </div>
      <div>
        <div className="muted" style={{ marginBottom: 8 }}>Live theme preview (approximate)</div>
        <Preview overrides={parsed || {}} />
      </div>
    </div>
  );
}
