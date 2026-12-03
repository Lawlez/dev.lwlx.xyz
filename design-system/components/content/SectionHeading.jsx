import React from 'react';
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q); const f = () => setN(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
export function SectionHeading({ number, children, id }) {
  const narrow = useNarrow();
  return (
    <div id={id} style={{ display: 'flex', alignItems: 'baseline', gap: narrow ? 12 : 16, marginBottom: 18 }}>
      {number && <span style={{ font: '500 13px var(--font-mono)', color: 'var(--signal)' }}>{number}</span>}
      <span style={{ font: (narrow ? '800 30px/1 ' : '800 40px/1 ') + 'var(--font-display)', fontStretch: '68%', textTransform: 'uppercase', color: 'var(--text-heading)' }}>{children}</span>
    </div>
  );
}