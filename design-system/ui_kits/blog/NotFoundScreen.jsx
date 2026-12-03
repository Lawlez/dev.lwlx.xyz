function NotFoundScreen({ path = 'nope', onHome }) {
  const { TopBar, GutterRow, Footer, Redacted, Button } = window.DevLwlxXyzDesignSystem_6e750b;
  const p = '/' + String(path).replace(/^\//, '');
  const hex = Array.from(p).map((c) => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');
  return (
    <div>
      <TopBar offset="0x0194" path={p} items={[{ label: '← index', onClick: onHome }, { label: 'github ↗', href: 'https://github.com/Lawlez' }, { label: 'twitter ↗', href: 'https://twitter.com/0x0000005' }]} />
      <GutterRow offset={['00000000', '00000010', '00000020', '00000030']} gutterLineHeight={2.2} gutterPad="32px 16px 32px 0" pad="32px 40px 40px 20px">
        {(on, narrow) => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: narrow ? 20 : 28 }}>
            <div style={{ font: '400 12px var(--font-mono)', color: 'var(--text-meta)' }}>HTTP/1.1 <span style={{ color: 'var(--signal)' }}>404</span> Not Found</div>
            <div style={{ font: (narrow ? '900 120px/.8 ' : '900 260px/.8 ') + 'var(--font-display)', fontStretch: '62%', letterSpacing: '-.02em', textTransform: 'uppercase', color: 'var(--text-heading)' }}>0x194<span style={{ color: 'var(--signal)' }}>.</span></div>
            <div style={{ font: (narrow ? '400 16px/1.5 ' : '400 20px/1.45 ') + 'var(--font-body)', color: 'var(--text-lede)', maxWidth: 560 }}>Nothing at this offset. Either the post moved, or it was <Redacted>never declassified</Redacted>.</div>
            <div style={{ font: '400 12px/1.8 var(--font-mono)', color: 'var(--text-dim)', wordBreak: 'break-all' }}>{hex}<br /><span style={{ color: 'var(--text-meta)' }}>{p}</span></div>
            <div><Button onClick={onHome}>← cd /</Button></div>
          </div>
        )}
      </GutterRow>
      <Footer left="© lwlx. 2026 — open source security & dev blog" right="@0x0000005 · github.com/Lawlez" />
    </div>
  );
}
window.NotFoundScreen = NotFoundScreen;
