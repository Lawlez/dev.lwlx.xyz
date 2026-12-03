import React from 'react';
export function Button({ children, variant = 'outline', onClick, href, disabled = false }) {
  const [h, setH] = React.useState(false);
  const on = h && !disabled;
  const base = { font: '400 13px var(--font-mono)', padding: '8px 14px', border: '1px solid', display: 'inline-flex', alignItems: 'center', gap: 8, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1, textDecoration: 'none', borderRadius: 0 };
  const v = {
    outline: { borderColor: on ? 'var(--highlight-bg)' : 'var(--text-dim)', background: on ? 'var(--highlight-bg)' : 'transparent', color: on ? 'var(--highlight-fg)' : 'var(--text-heading)' },
    signal: { borderColor: 'var(--signal)', background: on ? 'var(--signal)' : 'transparent', color: on ? 'var(--ink-0)' : 'var(--signal)' },
    ghost: { borderColor: 'transparent', background: 'transparent', color: on ? 'var(--signal)' : 'var(--text-meta)' },
  }[variant];
  const Tag = href ? 'a' : 'button';
  return <Tag href={href} onClick={disabled ? undefined : onClick} disabled={disabled} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ ...base, ...v }}>{children}</Tag>;
}