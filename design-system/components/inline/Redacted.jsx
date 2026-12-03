import React from 'react';
export function Redacted({ children, dim = false, revealColor = 'var(--signal)' }) {
  const [h, setH] = React.useState(false);
  const bar = dim ? 'var(--redact-dim)' : 'var(--redact)';
  return (
    <span onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ background: h ? 'transparent' : bar, color: h ? revealColor : bar, padding: dim ? 0 : '0 3px', cursor: 'help' }}>{children}</span>
  );
}