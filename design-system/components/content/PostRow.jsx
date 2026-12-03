import React from 'react';
import { GutterRow } from '../layout/GutterRow.jsx';
export function PostRow({ offset, index, title, tags, date, badge, redacted = false, onClick }) {
  const tagStr = Array.isArray(tags) ? tags.join(' / ') : tags;
  return (
    <GutterRow offset={offset} hover={!redacted} dim={redacted} onClick={onClick}>
      {(on, narrow) => {
        const meta = { font: '400 12px var(--font-mono)', color: on || redacted ? 'inherit' : 'var(--text-meta)' };
        const idx = <span style={{ font: '500 13px var(--font-mono)', color: on || redacted ? 'inherit' : 'var(--signal)' }}>{index}</span>;
        const ttl = (
          <div style={{ font: (narrow ? '700 22px/1.05 ' : '700 30px/1 ') + 'var(--font-display)', fontStretch: '75%', textTransform: 'uppercase', color: on || redacted ? 'inherit' : 'var(--text-heading)' }}>
            {redacted ? <RedactedTitle>{title}</RedactedTitle> : title}
            {badge && <> <span style={{ font: (narrow ? '500 11px ' : '500 12px ') + 'var(--font-mono)', border: '1px solid currentColor', padding: '2px 8px', verticalAlign: 'middle', letterSpacing: 0 }}>{badge}</span></>}
          </div>
        );
        if (narrow) return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>{idx}<span style={meta}>{date}</span></div>
            {ttl}
            <span style={meta}>{tagStr}</span>
          </div>
        );
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '80px minmax(0,1fr) 260px 100px', gap: 20, alignItems: 'baseline' }}>
            {idx}{ttl}<span style={meta}>{tagStr}</span><span style={{ ...meta, textAlign: 'right' }}>{date}</span>
          </div>
        );
      }}
    </GutterRow>
  );
}
function RedactedTitle({ children }) {
  const [h, setH] = React.useState(false);
  return <span onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} onClick={() => setH((v) => !v)} style={{ background: h ? 'transparent' : 'var(--redact-dim)', color: h ? 'var(--text-heading)' : 'var(--redact-dim)', cursor: 'help' }}>{children}</span>;
}