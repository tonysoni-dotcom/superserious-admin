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

// Resolve a config font string to a valid CSS font-family (mirrors the app's fontMap:
// "System" → platform default, "Georgia" → serif, etc.).
const FONT_CSS = {
  System: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  Georgia: 'Georgia, serif',
  'Georgia, serif': 'Georgia, serif',
  "'Courier New', monospace": '"Courier New", monospace',
  'Verdana, sans-serif': 'Verdana, sans-serif',
};
export function fontCss(name) {
  if (!name) return 'inherit';
  return FONT_CSS[name] || `"${name}", system-ui, sans-serif`;
}

// Normalize a color to #rrggbb for <input type="color"> (which rejects 3-digit / non-hex).
export function hex6(color) {
  if (typeof color !== 'string' || !color.startsWith('#')) return '#000000';
  let h = color.slice(1);
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return h.length >= 6 ? '#' + h.slice(0, 6) : '#000000';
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
