import React from 'react';
function Row({ cols, cells, fail, note, last }) {
  const [h, setH] = React.useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '9px 16px', borderBottom: last ? 'none' : '1px solid var(--border-soft)', background: h ? 'var(--highlight-bg)' : 'transparent', color: h ? 'var(--highlight-fg)' : fail ? 'var(--status-fail)' : 'var(--status-pass)' }}>
      {cells.map((c, i) => <span key={i} style={{ textAlign: i === cells.length - 1 ? 'right' : 'left' }}>{c}{i === 1 && note && <span style={{ color: h ? 'inherit' : 'var(--text-meta)' }}> · {note}</span>}</span>)}
    </div>
  );
}
export function StatusTable({ columns = [], widths, rows = [], minWidth = 520 }) {
  const cols = widths || columns.map((_, i) => (i === 1 ? 'minmax(0,1fr)' : 'auto')).join(' ');
  return (
    <div style={{ border: '1px solid var(--border)', font: '400 13px var(--font-mono)', overflowX: 'auto' }}>
      <div style={{ minWidth }}>
        <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '10px 16px', borderBottom: '1px solid var(--border)', color: 'var(--text-dim)', fontSize: 11 }}>
          {columns.map((c, i) => <span key={i} style={{ textAlign: i === columns.length - 1 ? 'right' : 'left' }}>{c}</span>)}
        </div>
        {rows.map((r, i) => <Row key={i} cols={cols} {...r} last={i === rows.length - 1} />)}
      </div>
    </div>
  );
}