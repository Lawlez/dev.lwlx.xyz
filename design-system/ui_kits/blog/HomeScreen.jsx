function HomeScreen({ onOpen }) {
  const { TopBar, Hero, FeaturedPost, PostRow, GutterRow, Footer, Redacted, Kbd } = window.DevLwlxXyzDesignSystem_6e750b;
  const posts = window.LWLX_POSTS;
  const [expanded, setExpanded] = React.useState(false);
  React.useEffect(() => {
    const k = (e) => { if (e.code === 'Space' && !expanded) { e.preventDefault(); setExpanded(true); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [expanded]);
  const [latest, ...rest] = posts;
  const shown = expanded ? rest : rest.slice(0, 6);
  const hidden = rest.slice(6);
  return (
    <div>
      <TopBar items={[{ label: 'CH / ZRH' }, { label: 'v2.0.0' }, { label: 'github ↗', href: 'https://github.com/Lawlez' }, { label: 'twitter ↗', href: 'https://twitter.com/0x0000005' }]} />
      <Hero intro={<>Writeups, cheatsheets and research from someone paid to <Redacted>break your login form</Redacted>. And the occasional code project.</>}
        hex="6465 762f 7365 632f 6f70 7320 626c 6f67" hexLabel="dev/sec/ops blog" />
      <FeaturedPost offset={window.lwlxOffset(8)} index={latest.index} date={window.lwlxDate(latest.ts, true)} title={latest.title} subtitle={latest.subtitle}
        hex={latest.hex.split('\n').map((l, i) => <React.Fragment key={i}>{i > 0 && <br />}{l}</React.Fragment>)} payload={latest.payload} onClick={() => onOpen(latest.slug)} />
      {shown.map((p, i) => (
        <PostRow key={p.slug} offset={window.lwlxOffset(9 + i)} index={p.index} title={p.title} tags={p.tags} date={window.lwlxDate(p.ts)} badge={p.badge} redacted={p.redacted}
          onClick={p.redacted ? undefined : () => onOpen(p.slug)} />
      ))}
      {!expanded && (
        <GutterRow offset={window.lwlxOffset(15)} onClick={() => setExpanded(true)}>
          <span style={{ font: '400 13px var(--font-mono)', color: 'var(--text-meta)' }}>-- more -- <span style={{ color: 'var(--text-heading)' }}>({hidden[0].index} – {hidden[hidden.length - 1].index})</span> · press <Kbd>space</Kbd> for next page</span>
        </GutterRow>
      )}
      <Footer left="© lwlx. 2026 — open source security & dev blog" right="@0x0000005 · github.com/Lawlez" />
    </div>
  );
}
window.HomeScreen = HomeScreen;
