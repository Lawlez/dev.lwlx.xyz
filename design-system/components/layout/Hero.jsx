import React from 'react';
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q); const f = () => setN(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
export function Hero({ lines = ['Dev/Sec', 'Ops'], accent = '.', intro, hex, hexLabel, offsets = ['00000010','00000020','00000030','00000040','00000050','00000060','00000070'] }) {
  const narrow = useNarrow();
  const offs = narrow ? offsets.slice(0, 4).map((o) => o.slice(-4)) : offsets;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ padding: narrow ? '24px 8px 24px 0' : '28px 16px 28px 0', font: (narrow ? '400 10px/2.2 ' : '400 12px/2.2 ') + 'var(--font-mono)', color: 'var(--text-dim)', textAlign: 'right', borderRight: '1px solid var(--border)' }}>
        {offs.map((o, i) => <React.Fragment key={i}>{i > 0 && <br />}{o}</React.Fragment>)}
      </div>
      <div style={{ padding: narrow ? '24px 16px 28px 12px' : '32px 40px 32px 20px', display: 'grid', gridTemplateColumns: narrow ? 'minmax(0,1fr)' : 'minmax(0,1fr) 340px', gap: narrow ? 24 : 40, alignItems: 'end' }}>
        <div style={{ font: (narrow ? '900 96px/.8 ' : '900 190px/.8 ') + 'var(--font-display)', fontStretch: '62%', letterSpacing: '-.02em', textTransform: 'uppercase', color: 'var(--text-heading)', minWidth: 0 }}>
          {lines.map((l, i) => <React.Fragment key={i}>{i > 0 && <br />}{l}{i === 0 && accent && <span style={{ color: 'var(--signal)' }}>{accent}</span>}</React.Fragment>)}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, paddingBottom: narrow ? 0 : 6 }}>
          {intro && <div style={{ font: (narrow ? '400 16px/1.5 ' : '400 17px/1.5 ') + 'var(--font-body)', color: 'var(--text-lede)', textWrap: 'pretty' }}>{intro}</div>}
          {hex && <div style={{ font: '400 12px/1.8 var(--font-mono)', color: 'var(--text-dim)', wordBreak: 'break-all' }}>{hex}<br /><span style={{ color: 'var(--text-meta)' }}>{hexLabel}</span></div>}
        </div>
      </div>
    </div>
  );
}