'use client';

import { useState } from 'react';
import Preview from './Preview';

// The appConfig overrides editor with a live theme preview. The textarea keeps its
// name="appConfig" so it still submits as part of the surrounding form; its value is
// mirrored into state to drive the phone preview as you type.
export default function AppConfigEditor({ initial }) {
  const safeParse = (v) => { try { return JSON.parse(v || '{}'); } catch { return null; } };
  const [text, setText] = useState(initial || '{}');
  const [parsed, setParsed] = useState(safeParse(initial) || {});
  const [error, setError] = useState(null);

  const onChange = (e) => {
    const v = e.target.value;
    setText(v);
    const p = safeParse(v);
    if (p === null) setError('Invalid JSON — preview shows last valid config');
    else { setError(null); setParsed(p); }
  };

  // A color picker in the preview writes theme.<key> into the overrides and syncs the JSON.
  const onColorChange = (key, value) => {
    const next = { ...parsed, theme: { ...(parsed.theme || {}), [key]: value } };
    setParsed(next);
    setText(JSON.stringify(next, null, 2));
    setError(null);
  };

  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 320px', minWidth: 300 }}>
        <label htmlFor="appConfig">appConfig / branding (JSON)</label>
        <div className="muted">Overrides merged over the base config — specify only what differs.</div>
        <textarea id="appConfig" name="appConfig" value={text} onChange={onChange} style={{ minHeight: 340 }} />
        {error ? <div className="err">{error}</div> : null}
      </div>
      <div>
        <div className="muted" style={{ marginBottom: 8 }}>Live theme preview — Palette colors are editable</div>
        <Preview overrides={parsed} onColorChange={onColorChange} />
      </div>
    </div>
  );
}
