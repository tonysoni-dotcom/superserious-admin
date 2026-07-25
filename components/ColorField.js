'use client';

import { useState, useRef, useEffect } from 'react';
import { HexColorPicker, HexColorInput } from 'react-colorful';

// A swatch button that opens a color-picker popover. The popover stays open while you
// drag, and closes only on a click outside it (not on every interaction like the native
// <input type="color">).
export default function ColorField({ value, onChange, size = 40, title }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button type="button" onClick={() => setOpen((o) => !o)} title={title}
        style={{ width: size, height: size, borderRadius: 8, background: value,
          border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', padding: 0 }} />
      {open && (
        <div style={{ position: 'absolute', zIndex: 50, top: size + 6, left: 0, background: '#161620',
          border: '1px solid #2a2b34', borderRadius: 12, padding: 10, boxShadow: '0 8px 30px rgba(0,0,0,0.5)' }}>
          <HexColorPicker color={value} onChange={onChange} />
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ color: '#8a8b96', fontSize: 12 }}>#</span>
            <HexColorInput color={value} onChange={onChange}
              style={{ width: 96, background: '#0f0f14', border: '1px solid #2a2b34', color: '#e8e8ea',
                borderRadius: 6, padding: '4px 8px', fontSize: 12 }} />
          </div>
        </div>
      )}
    </div>
  );
}
