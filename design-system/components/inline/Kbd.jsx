import React from 'react';
export function Kbd({ children }) {
  return <kbd style={{ font: '400 13px var(--font-mono)', border: '1px solid var(--text-dim)', padding: '1px 6px', color: 'var(--text-heading)' }}>{children}</kbd>;
}