import React from 'react';
function Stage({ label, title, detail, suffix, muted }) {
  const [h, setH] = React.useState(false);
  const on = h && !muted;
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: 'grid', gridTemplateColumns: '72px minmax(0,1fr)', gap: 16, padding: '14px 0', borderBottom: '1px solid var(--border)', background: on ? 'var(--highlight-bg)' : 'transparent', color: on ? 'var(--highlight-fg)' : muted ? 'var(--text-meta)' : 'var(--text-heading)' }}>
      <span style={{ font: '500 12px var(--font-mono)', color: on ? 'inherit' : 'var(--text-meta)', paddingTop: 4 }}>{label}</span>
      <div>
        <div style={{ font: '700 18px/1.3 var(--font-body)' }}>{title}{suffix && <span style={{ font: '400 12px var(--font-mono)' }}> {suffix}</span>}</div>
        {detail && <div style={{ font: '400 12px/1.7 var(--font-mono)', color: on ? 'inherit' : 'var(--text-meta)', marginTop: 4 }}>{detail}</div>}
      </div>
    </div>
  );
}
export function StageList({ items = [] }) {
  return <div style={{ borderTop: '1px solid var(--border)' }}>{items.map((it, i) => <Stage key={i} {...it} />)}</div>;
}