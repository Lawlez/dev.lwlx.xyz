import React from 'react';
export function InlineCode({ children }) {
  return <code style={{ font: '500 .9em var(--font-mono)', color: 'var(--code-ink)' }}>{children}</code>;
}