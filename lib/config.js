// Same deep-merge the app uses (app.config.js): objects merge recursively; arrays and
// primitives replace. Lets the portal resolve a tenant's full config (base + overrides)
// to render an accurate theme preview.
const isPlainObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

export function deepMerge(base, override) {
  if (!isPlainObject(override)) return override === undefined ? base : override;
  const out = { ...base };
  for (const key of Object.keys(override)) {
    out[key] = isPlainObject(base?.[key]) && isPlainObject(override[key])
      ? deepMerge(base[key], override[key])
      : override[key];
  }
  return out;
}

// hex → rgba string at a given alpha (for the text opacity tiers pt80/pt55/… )
export function rgba(hex, a) {
  if (!hex || typeof hex !== 'string') return `rgba(255,255,255,${a})`;
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  if (Number.isNaN(n)) return `rgba(255,255,255,${a})`;
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
