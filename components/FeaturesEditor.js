'use client';

import { useState } from 'react';
import { FEATURES } from '../lib/features';

// Checkbox list of known features (with defaults + descriptions) so admins don't have to
// remember flag names. Serializes only the flags that DIFFER from their default into the
// hidden "features" input (keeps overrides minimal); any unknown flags in the initial
// value are preserved.
export default function FeaturesEditor({ initial }) {
  const init = (() => { try { return JSON.parse(initial || '{}'); } catch { return {}; } })();

  const [values, setValues] = useState(() => {
    const v = {};
    for (const f of FEATURES) v[f.key] = f.key in init ? !!init[f.key] : f.default;
    return v;
  });

  const serialize = (vals) => {
    const out = {};
    // preserve flags not in the known registry
    for (const k of Object.keys(init)) if (!FEATURES.some((f) => f.key === k)) out[k] = init[k];
    // store only known flags that differ from their default
    for (const f of FEATURES) if (vals[f.key] !== f.default) out[f.key] = vals[f.key];
    return JSON.stringify(out);
  };

  const toggle = (key) => setValues((v) => ({ ...v, [key]: !v[key] }));

  return (
    <div style={{ marginBottom: 4 }}>
      <label>Features</label>
      <input type="hidden" name="features" value={serialize(values)} />
      <div style={{ display: 'grid', gap: 6 }}>
        {FEATURES.map((f) => (
          <label key={f.key} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', cursor: 'pointer', margin: 0 }}>
            <input type="checkbox" checked={values[f.key]} onChange={() => toggle(f.key)}
              style={{ width: 'auto', marginTop: 3 }} />
            <span>
              <b>{f.label}</b>{' '}
              <span className="muted">{f.default ? '(on by default)' : '(off by default)'}{f.wired ? '' : ' · not wired yet'}</span>
              <div className="muted" style={{ fontSize: 12 }}>{f.description}</div>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
