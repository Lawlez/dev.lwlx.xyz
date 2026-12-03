import React from 'react';
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q); const f = () => setN(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
export function Footer({ label = 'EOF', left, right, borderTop = false }) {
  const narrow = useNarrow();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)', font: '400 12px var(--font-mono)', color: 'var(--text-meta)', borderTop: borderTop ? '1px solid var(--border)' : 'none' }}>
      <div style={{ padding: narrow ? '16px 8px 16px 0' : '18px 16px 18px 0', fontSize: narrow ? 10 : 12, textAlign: 'right', color: 'var(--text-dim)', borderRight: '1px solid var(--border)' }}>{label}</div>
      <div style={{ padding: narrow ? '16px 16px 16px 12px' : '18px 40px 18px 20px', display: 'flex', flexDirection: narrow ? 'column' : 'row', justifyContent: 'space-between', gap: narrow ? 8 : 20 }}><span>{left}</span><span>{right}</span></div>
    </div>
  );
}