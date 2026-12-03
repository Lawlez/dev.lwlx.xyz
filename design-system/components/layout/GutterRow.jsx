import React from 'react';
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q); const f = () => setN(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
const short = (o) => (typeof o === 'string' && /^[0-9a-f]{8}$/i.test(o) ? o.slice(-4) : o);
export function GutterRow({ offset, children, hover = false, dim = false, gutterPad = '20px 16px 20px 0', pad = '18px 40px 18px 20px', borderBottom = true, gutterLineHeight, style, onClick }) {
  const narrow = useNarrow();
  const [h, setH] = React.useState(false);
  const on = hover && h;
  const lines = (Array.isArray(offset) ? offset : [offset]).map((o) => (narrow ? short(o) : o));
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} onClick={onClick}
      style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)', borderBottom: borderBottom ? '1px solid var(--border)' : 'none',
        background: on ? 'var(--highlight-bg)' : 'transparent', color: on ? 'var(--highlight-fg)' : dim ? 'var(--text-dim)' : 'inherit', cursor: onClick ? 'pointer' : 'default', ...style }}>
      <div style={{ padding: narrow ? '16px 8px 16px 0' : gutterPad, font: (narrow ? '400 10px ' : '400 12px ') + 'var(--font-mono)', lineHeight: gutterLineHeight || 'normal', color: on ? 'var(--highlight-fg)' : 'var(--text-dim)', textAlign: 'right', borderRight: '1px solid var(--border)' }}>
        {lines.map((l, i) => <React.Fragment key={i}>{i > 0 && <br />}{l}</React.Fragment>)}
      </div>
      <div style={{ padding: narrow ? '16px 16px 16px 12px' : pad, minWidth: 0 }}>{typeof children === 'function' ? children(on, narrow) : children}</div>
    </div>
  );
}