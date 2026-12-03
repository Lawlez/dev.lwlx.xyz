import React from 'react';
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q); const f = () => setN(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
export function TopBar({ offset = '0x0000', host = 'dev.lwlx.xyz', path, items = [] }) {
  const narrow = useNarrow();
  const prompt = <>$ xxd {path ? <>{host}<span style={{ color: 'var(--signal)' }}>{path}</span></> : <span style={{ color: 'var(--signal)' }}>{host}</span>}</>;
  const link = (it, i, last) => {
    const s = { textAlign: last ? 'right' : 'left', color: 'var(--text-meta)', cursor: it.onClick || it.href ? 'pointer' : 'default' };
    return it.href || it.onClick ? <a key={i} href={it.href} onClick={it.onClick} style={s}>{it.label}</a> : <span key={i} style={s}>{it.label}</span>;
  };
  if (narrow) return (
    <div style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)', borderBottom: '1px solid var(--border)', font: '400 12px var(--font-mono)', color: 'var(--text-meta)' }}>
      <span style={{ textAlign: 'right', color: 'var(--text-dim)', padding: '14px 8px 14px 0', fontSize: 10, borderRight: '1px solid var(--border)' }}>{offset.replace(/^0x00/, '0x')}</span>
      <div style={{ padding: '12px 16px 12px 12px', display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
        <span style={{ color: 'var(--text-heading)', overflowWrap: 'anywhere' }}>{prompt}</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px' }}>{items.map((it, i) => link(it, i, false))}</div>
      </div>
    </div>
  );
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) repeat(6,minmax(0,1fr))', gap: '0 20px', padding: '16px 40px 16px 0', borderBottom: '1px solid var(--border)', font: '400 12px var(--font-mono)', color: 'var(--text-meta)' }}>
      <span style={{ textAlign: 'right', color: 'var(--text-dim)' }}>{offset}</span>
      <span style={{ gridColumn: path ? 'span 3' : 'span 2', color: 'var(--text-heading)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{prompt}</span>
      {items.map((it, i) => link(it, i, i === items.length - 1))}
    </div>
  );
}