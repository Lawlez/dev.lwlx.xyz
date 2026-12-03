import React from 'react';
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q); const f = () => setN(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
export function TableOfContents({ items = [], active = 0, onSelect, title = '// contents', collapsible }) {
  const narrow = useNarrow();
  const fold = collapsible ?? narrow;
  const [open, setOpen] = React.useState(false);
  const num = (i) => String(i + 1).padStart(2, '0');
  const list = items.map((it, i) => {
    const on = i === active;
    return (
      <a key={i} onClick={() => { onSelect && onSelect(i); setOpen(false); }} style={{ color: on ? 'var(--text-heading)' : 'var(--text-meta)', cursor: 'pointer' }}>
        <span style={{ color: on ? 'var(--signal)' : 'var(--text-dim)' }}>{num(i)}</span> {it}
      </a>
    );
  });
  if (fold) return (
    <nav style={{ font: '400 12px/2.3 var(--font-mono)', color: 'var(--text-meta)', display: 'flex', flexDirection: 'column' }}>
      <a onClick={() => setOpen((o) => !o)} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, cursor: 'pointer', color: 'var(--text-meta)' }}>
        <span><span style={{ color: 'var(--text-dim)' }}>{title}</span> · <span style={{ color: 'var(--signal)' }}>{num(active)}</span> <span style={{ color: 'var(--text-heading)' }}>{items[active]}</span></span>
        <span style={{ color: 'var(--text-heading)' }}>{open ? '[-]' : '[+]'}</span>
      </a>
      {open && <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--border)', marginTop: 8, paddingTop: 6 }}>{list}</div>}
    </nav>
  );
  return (
    <nav style={{ font: '400 12px/2.3 var(--font-mono)', color: 'var(--text-meta)', display: 'flex', flexDirection: 'column' }}>
      <span style={{ color: 'var(--text-dim)', marginBottom: 8 }}>{title}</span>
      {list}
    </nav>
  );
}