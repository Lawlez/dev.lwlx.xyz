import React from 'react';
export function TagPath({ tags = [], separator = ' / ', color = 'var(--text-meta)' }) {
  return <span style={{ font: '400 12px var(--font-mono)', color }}>{(Array.isArray(tags) ? tags : [tags]).join(separator)}</span>;
}