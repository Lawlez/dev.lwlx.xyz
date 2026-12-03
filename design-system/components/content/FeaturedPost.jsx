import React from 'react';
import { GutterRow } from '../layout/GutterRow.jsx';
export function FeaturedPost({ offset, index, label = 'latest', date, title, subtitle, hex, payload, onClick }) {
  return (
    <GutterRow offset={offset} hover gutterPad="28px 16px 28px 0" pad="28px 40px 32px 20px" onClick={onClick}>
      {(on, narrow) => {
        const c = (v) => (on ? 'inherit' : v);
        const idx = <span style={{ font: '500 14px var(--font-mono)', color: c('var(--signal)'), paddingTop: narrow ? 0 : 10 }}>{index}</span>;
        const main = (
          <div>
            <div style={{ font: '400 12px var(--font-mono)', color: c('var(--text-meta)'), marginBottom: 10 }}>{label} ─ {date}</div>
            <div style={{ font: (narrow ? '800 44px/.9 ' : '800 72px/.88 ') + 'var(--font-display)', fontStretch: '68%', textTransform: 'uppercase', letterSpacing: '-.01em', color: c('var(--text-heading)') }}>{title}</div>
            {subtitle && <div style={{ font: (narrow ? '400 16px/1.5 ' : '400 17px/1.5 ') + 'var(--font-body)', color: c('var(--text-meta)'), marginTop: 14, maxWidth: 560 }}>{subtitle}</div>}
          </div>
        );
        const hx = <div style={{ font: '400 12px/1.9 var(--font-mono)', color: c('var(--text-meta)'), paddingTop: narrow ? 0 : 10, textAlign: narrow ? 'left' : 'right' }}>{hex}<br /><span style={{ color: c('var(--text-heading)') }}>{payload}</span></div>;
        if (narrow) return <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>{idx}{main}{hx}</div>;
        return <div style={{ display: 'grid', gridTemplateColumns: '80px minmax(0,1fr) 220px', gap: 20, alignItems: 'start' }}>{idx}{main}{hx}</div>;
      }}
    </GutterRow>
  );
}