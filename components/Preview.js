'use client';

import { useState } from 'react';
import baseConfig from '../base-config.json';
import { deepMerge, rgba, fontCss, hex6 } from '../lib/config';
import ColorField from './ColorField';

// Approximate icon glyphs for the tab bar (the app uses Ionicons; this is a color/layout
// preview, so emoji stand-ins are fine).
const ICONS = {
  home: '🏠', chatbubble: '💬', chatbubbles: '👥', 'chatbubble-ellipses': '💬',
  person: '👤', people: '👥', 'storefront-outline': '🛍️', storefront: '🛍️',
  settings: '⚙️', search: '🔍', heart: '♥', bookmark: '🔖', calendar: '📅',
  book: '📖', school: '🎓', _taco: '🌮',
};
const glyph = (name) => ICONS[name] || '●';

const SCREENS = ['Feed', 'Detail', 'Palette'];

export default function Preview({ overrides, onColorChange }) {
  const [screen, setScreen] = useState('Feed');

  // Resolve full config = base + tenant overrides (same as the app).
  let cfg;
  try {
    cfg = deepMerge(baseConfig, overrides || {});
  } catch {
    cfg = baseConfig;
  }
  const t = cfg.theme || {};
  const nav = (cfg.navSections || []).slice(0, 5);
  const filters = cfg.filters || [];

  // Card background approximating cardStyle.
  const cardBg =
    t.cardStyle === 'gradient' ? `linear-gradient(135deg, ${t.card}, ${rgba(t.accent, 0.19)})`
    : t.cardStyle === 'glass' ? rgba(t.card, 0.7)
    : t.card;
  const radius = (t.radius || 14);
  const baseFont = fontCss(t.globalFont);                     // default for all text
  const titleFont = fontCss(t.cardTitleFont || t.globalFont); // titles
  const bodyFont = fontCss(t.cardBodyFont || t.globalFont);   // body copy

  const TabBar = () => (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex',
      background: rgba(t.nav, t.navOpacity ?? 0.9), borderTop: `1px solid ${rgba('#ffffff', 0.08)}`,
      padding: '8px 4px', backdropFilter: 'blur(8px)' }}>
      {nav.map((s, i) => (
        <div key={s.id || i} style={{ flex: 1, textAlign: 'center', color: i === 0 ? t.accent : rgba(t.text, 0.55) }}>
          <div style={{ fontSize: 16 }}>{glyph(s.icon)}</div>
          <div style={{ fontSize: 9, marginTop: 2 }}>{s.label}</div>
        </div>
      ))}
    </div>
  );

  const Btn = ({ children, variant = 'primary' }) => (
    <div style={{
      padding: '9px 14px', borderRadius: radius, fontSize: 13, fontWeight: 600, textAlign: 'center',
      ...(variant === 'primary' ? { background: t.accent, color: '#fff' }
        : variant === 'secondary' ? { background: rgba(t.accent, 0.13), color: t.accent, border: `1px solid ${t.accent}` }
        : { background: rgba(t.text, 0.06), color: rgba(t.text, 0.35) }),
    }}>{children}</div>
  );

  const Feed = () => (
    <div style={{ padding: 14, paddingBottom: 64 }}>
      <div style={{ color: t.text, fontFamily: titleFont, fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
        {nav[0]?.label || 'Feed'}
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {filters.map((f, i) => (
          <div key={f.id || i} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 12,
            background: rgba(f.tracksAccent ? t.accent : f.color, 0.16),
            color: f.tracksAccent ? t.accent : f.color }}>{f.label}</div>
        ))}
      </div>
      {[0, 1].map((k) => (
        <div key={k} style={{ background: cardBg, borderRadius: radius, overflow: 'hidden', marginBottom: 12,
          border: `1px solid ${rgba('#ffffff', 0.08)}` }}>
          <div style={{ height: 70, background: rgba(t.accent, 0.25) }} />
          <div style={{ padding: 10 }}>
            <div style={{ color: rgba(t.text, 0.85), fontFamily: titleFont, fontSize: 14, fontWeight: 600 }}>Card title</div>
            <div style={{ color: rgba(t.text, 0.55), fontFamily: bodyFont, fontSize: 12, marginTop: 3 }}>A line of body copy about this item.</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
              <span style={{ color: t.accent, fontSize: 12 }}>♥ 12</span>
              <span style={{ color: t.accent, fontSize: 12 }}>💬 3</span>
              <div style={{ marginLeft: 'auto', width: 26, height: 26, borderRadius: 13, background: t.accent,
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>+</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const Detail = () => (
    <div style={{ paddingBottom: 64 }}>
      <div style={{ height: 120, background: `linear-gradient(135deg, ${rgba(t.accent, 0.4)}, ${rgba(t.accent, 0.1)})` }} />
      <div style={{ padding: 14 }}>
        <div style={{ color: t.text, fontFamily: titleFont, fontSize: 24, fontWeight: 700 }}>Big Title</div>
        <div style={{ color: rgba(t.text, 0.8), fontFamily: bodyFont, fontSize: 14, marginTop: 8, lineHeight: 1.5 }}>
          A paragraph of body text so you can see the type scale, colors, and contrast on a real surface.
        </div>
        <div style={{ color: rgba(t.text, 0.55), fontFamily: bodyFont, fontSize: 12, marginTop: 6 }}>Secondary / muted copy.</div>
        <div style={{ marginTop: 14, background: 'rgba(0,0,0,0.4)', border: `1px solid ${rgba('#ffffff', 0.2)}`,
          borderRadius: radius, padding: '10px 12px', color: rgba(t.text, 0.35), fontSize: 13 }}>Type something…</div>
        <div style={{ marginTop: 14, display: 'grid', gap: 8 }}>
          <Btn>Primary button</Btn>
          <Btn variant="secondary">Secondary</Btn>
        </div>
      </div>
    </div>
  );

  // Each swatch is an actual color picker when onColorChange is provided — picking a color
  // writes theme.<key> back into the config (and updates the whole preview live).
  const Swatch = ({ label, colorKey }) => {
    const color = t[colorKey];
    return (
      <div style={{ textAlign: 'center' }}>
        {onColorChange ? (
          <ColorField value={hex6(color)} onChange={(v) => onColorChange(colorKey, v)} title={`${label} — click to pick`} />
        ) : (
          <div style={{ width: 40, height: 40, borderRadius: 8, background: color, border: `1px solid ${rgba('#ffffff', 0.15)}` }} />
        )}
        <div style={{ color: rgba(t.text, 0.55), fontSize: 9, marginTop: 4 }}>{label}</div>
        <div style={{ color: rgba(t.text, 0.35), fontSize: 8 }}>{typeof color === 'string' ? color : ''}</div>
      </div>
    );
  };

  const Palette = () => (
    <div style={{ padding: 14, paddingBottom: 64 }}>
      <div style={{ color: rgba(t.text, 0.55), fontSize: 11, fontWeight: 700, letterSpacing: 0.5, marginBottom: 8 }}>COLORS {onColorChange ? '(tap to edit)' : ''}</div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <Swatch label="accent" colorKey="accent" />
        <Swatch label="bg" colorKey="bg" />
        <Swatch label="nav" colorKey="nav" />
        <Swatch label="card" colorKey="card" />
        <Swatch label="text" colorKey="text" />
      </div>
      <div style={{ color: rgba(t.text, 0.55), fontSize: 11, fontWeight: 700, letterSpacing: 0.5, marginBottom: 8 }}>BUTTONS</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <div style={{ flex: 1 }}><Btn>Primary</Btn></div>
        <div style={{ flex: 1 }}><Btn variant="secondary">Secondary</Btn></div>
        <div style={{ flex: 1 }}><Btn variant="disabled">Disabled</Btn></div>
      </div>
      <div style={{ color: rgba(t.text, 0.55), fontSize: 11, fontWeight: 700, letterSpacing: 0.5, marginBottom: 8 }}>CARD STYLES</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['solid', 'glass', 'gradient'].map((cs) => (
          <div key={cs} style={{ flex: 1, height: 46, borderRadius: radius, border: `1px solid ${rgba('#ffffff', 0.08)}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: rgba(t.text, 0.55), fontSize: 10,
            background: cs === 'gradient' ? `linear-gradient(135deg, ${t.card}, ${rgba(t.accent, 0.19)})`
              : cs === 'glass' ? rgba(t.card, 0.7) : t.card }}>{cs}</div>
        ))}
      </div>
      <div style={{ color: rgba(t.text, 0.55), fontSize: 11, fontWeight: 700, letterSpacing: 0.5, marginBottom: 8 }}>TEXT TIERS</div>
      {[['pt100', 1], ['pt80', 0.8], ['pt55', 0.55], ['pt35', 0.35]].map(([n, a]) => (
        <div key={n} style={{ color: rgba(t.text, a), fontSize: 14 }}>{n} — the quick brown fox</div>
      ))}
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
        {SCREENS.map((s) => (
          <button key={s} type="button" onClick={() => setScreen(s)}
            style={{ padding: '4px 10px', fontSize: 12, borderRadius: 8,
              background: screen === s ? '#4a90ff' : '#22232b', color: '#fff', border: 0, cursor: 'pointer' }}>{s}</button>
        ))}
      </div>
      {/* Phone frame — screen background is theme.bg (the app's real background; the dino
          layer is a transparent overlay on top of it). */}
      <div style={{ width: 300, height: 600, borderRadius: 28, padding: 8, background: '#000',
        border: '1px solid #2a2b34', boxShadow: '0 8px 30px rgba(0,0,0,0.5)' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 22, overflow: 'hidden',
          background: t.bg, color: t.text, fontFamily: baseFont }}>
          {screen === 'Feed' && <Feed />}
          {screen === 'Detail' && <Detail />}
          {screen === 'Palette' && <Palette />}
          <TabBar />
        </div>
      </div>
      <div className="muted" style={{ fontSize: 11, marginTop: 6, maxWidth: 300 }}>
        The bg color shows only when the “Dino background” feature is off; otherwise the app renders the animated dino sky over it.
      </div>
    </div>
  );
}
