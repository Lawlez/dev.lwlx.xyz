import React from 'react';
export function Figure({ src, alt = '', caption, height, aspect = '4/3', bordered = true }) {
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <img src={src} alt={alt} style={{ display: 'block', width: '100%', height: height || 'auto', aspectRatio: height ? 'auto' : aspect, objectFit: 'cover', background: 'var(--surface-raised)', border: bordered ? '1px solid var(--border)' : 'none' }} />
      {caption && <figcaption style={{ font: '400 12px var(--font-mono)', color: 'var(--text-meta)' }}>{caption}</figcaption>}
    </figure>
  );
}