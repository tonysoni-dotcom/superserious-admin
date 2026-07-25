'use client';

import { useState } from 'react';
import { MAIN_TABS, STANDALONE_FEATURES } from '../lib/features';

// Two-part features editor:
//  - Main tab (single-select radio) → features.mainTab (the 3rd nav slot)
//  - Standalone features (multi-select checkboxes) → on/off flags
// Serializes only non-default values into the hidden "features" input; preserves any
// unknown flags already present.
export default function FeaturesEditor({ initial }) {
  const init = (() => { try { return JSON.parse(initial || '{}'); } catch { return {}; } })();

  const [mainTab, setMainTab] = useState(init.mainTab || 'taco');
  const [values, setValues] = useState(() => {
    const v = {};
    for (const f of STANDALONE_FEATURES) v[f.key] = f.key in init ? !!init[f.key] : f.default;
    return v;
  });

  const knownKeys = new Set(['mainTab', ...STANDALONE_FEATURES.map((f) => f.key)]);
  const serialize = (mt, vals) => {
    const out = {};
    for (const k of Object.keys(init)) if (!knownKeys.has(k)) out[k] = init[k]; // keep unknowns
    if (mt && mt !== 'taco') out.mainTab = mt;                                    // default TACO omitted
    for (const f of STANDALONE_FEATURES) if (vals[f.key] !== f.default) out[f.key] = vals[f.key];
    return JSON.stringify(out);
  };

  const toggle = (key) => setValues((v) => ({ ...v, [key]: !v[key] }));

  return (
    <div style={{ marginBottom: 4 }}>
      <input type="hidden" name="features" value={serialize(mainTab, values)} />

      <label>Main tab <span className="muted">(the 3rd tab — pick one)</span></label>
      <div style={{ display: 'grid', gap: 6, marginBottom: 14 }}>
        {MAIN_TABS.map((t) => (
          <label key={t.key} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', cursor: 'pointer', margin: 0 }}>
            <input type="radio" name="_mainTab" checked={mainTab === t.key} onChange={() => setMainTab(t.key)}
              style={{ width: 'auto', marginTop: 3 }} />
            <span>
              <b>{t.label}</b> {t.default ? <span className="muted">(default)</span> : null}
              <div className="muted" style={{ fontSize: 12 }}>{t.description}</div>
            </span>
          </label>
        ))}
      </div>

      <label>Standalone features <span className="muted">(toggle any)</span></label>
      <div style={{ display: 'grid', gap: 6 }}>
        {STANDALONE_FEATURES.map((f) => (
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
