import React from 'react';
export function Badge({ children }) {
  return <span style={{ font: '500 12px var(--font-mono)', border: '1px solid currentColor', padding: '2px 8px', verticalAlign: 'middle', letterSpacing: 0, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{children}</span>;
}