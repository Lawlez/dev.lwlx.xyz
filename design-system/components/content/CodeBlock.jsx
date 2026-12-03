import React from 'react';
const KW = /\b(if|not|for|in|def|return|import|from|as|else|elif|while|class|with|SELECT|FROM|WHERE|UNION|AND|OR|BEGIN|END|function|const|let|var|await|async)\b/;
function hl(line) {
  const out = []; let rest = line; let k = 0;
  const re = /(#.*$|--.*$|\/\/.*$)|("[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|(\b(?:if|not|for|in|def|return|import|from|as|else|elif|while|class|with|SELECT|FROM|WHERE|UNION|AND|OR|BEGIN|END|function|const|let|var|await|async)\b)/;
  while (rest.length) {
    const m = rest.match(re);
    if (!m) { out.push(rest); break; }
    if (m.index) out.push(rest.slice(0, m.index));
    const color = m[1] ? 'var(--text-dim)' : m[4] ? 'var(--signal)' : 'var(--code-ink)';
    out.push(<span key={k++} style={{ color }}>{m[0]}</span>);
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}
export function CodeBlock({ filename, language, code = '', highlight = true, lineNumbers = true }) {
  const lines = code.replace(/\n$/, '').split('\n');
  return (
    <div style={{ background: 'var(--surface-code)', border: '1px solid var(--border)' }}>
      {(filename || language) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 16px', borderBottom: '1px solid var(--border)', font: '400 12px var(--font-mono)', color: 'var(--text-meta)' }}>
          <span>{filename}</span><span>{language}</span>
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: lineNumbers ? '44px minmax(0,1fr)' : 'minmax(0,1fr)', font: '400 13.5px/1.75 var(--font-mono)' }}>
        {lineNumbers && <div style={{ padding: '14px 12px 14px 0', textAlign: 'right', color: 'var(--text-dim)', borderRight: '1px solid var(--border)' }}>{lines.map((_, i) => <div key={i}>{i + 1}</div>)}</div>}
        <pre style={{ margin: 0, padding: '14px 16px', font: 'inherit', color: 'var(--text-body)', overflowX: 'auto' }}>
          {lines.map((l, i) => <div key={i}>{highlight ? hl(l) : l}{l === '' ? ' ' : null}</div>)}
        </pre>
      </div>
    </div>
  );
}