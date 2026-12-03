import React from 'react';
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q); const f = () => setN(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
export function DefinitionGrid({ items = [], columns = 2 }) {
  const narrow = useNarrow();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${narrow ? 1 : columns},minmax(0,1fr))`, gap: 1, background: 'var(--border)', border: '1px solid var(--border)' }}>
      {items.map((it, i) => (
        <div key={i} style={{ background: 'var(--surface-page)', padding: narrow ? '14px 16px' : '16px 18px' }}>
          <div style={{ font: '600 14px var(--font-mono)', color: 'var(--code-ink)' }}>{it.term}</div>
          <div style={{ font: '400 15px/1.5 var(--font-body)', color: 'var(--text-body)', marginTop: 6 }}>{it.desc}</div>
        </div>
      ))}
    </div>
  );
}