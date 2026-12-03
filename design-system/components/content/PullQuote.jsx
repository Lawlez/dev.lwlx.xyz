import React from 'react';
export function PullQuote({ children }) {
  return <div style={{ borderLeft: '3px solid var(--code-ink)', padding: '4px 0 4px 20px', font: '400 20px/1.5 var(--font-body)', color: 'var(--text-heading)', textWrap: 'pretty' }}>{children}</div>;
}