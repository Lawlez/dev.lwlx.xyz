function useNarrowKit() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => window.matchMedia(q).matches);
  React.useEffect(() => { const m = window.matchMedia(q); const f = () => setN(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return n;
}
function ArticleScreen({ slug, onHome, onOpen }) {
  const narrow = useNarrowKit();
  const { TopBar, Footer, SectionHeading, TableOfContents, Redacted } = window.DevLwlxXyzDesignSystem_6e750b;
  const posts = window.LWLX_POSTS;
  const i = posts.findIndex((p) => p.slug === slug);
  const post = posts[i];
  const bodies = React.useMemo(() => window.articleBodies(), []);
  const a = bodies[slug] || {
    kind: 'post', date: window.lwlxDate(post.ts, true), tags: post.tags.join(' / '), display: post.index, accent: ':', title: post.title,
    lede: () => <>Body not mirrored in this UI kit — see md/blog/ in the source repo.</>, banner: '../../assets/images/default.jpg',
    sections: [['placeholder', 'Not mirrored', <p style={{ margin: 0 }}>Only privat1 and Types of SQL Injection are recreated in full. Navigate back with <span style={{ color: 'var(--signal)' }}>← index</span>.</p>]],
  };
  const [active, setActive] = React.useState(0);
  const refs = React.useRef([]);
  const jump = (n) => { setActive(n); const el = refs.current[n]; if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (narrow ? 64 : 24), behavior: 'smooth' }); };
  const prose = a.sections.map(([, h, body], n) => (
    <div key={n} ref={(el) => (refs.current[n] = el)} style={{ marginBottom: n === a.sections.length - 1 ? 0 : 48 }}>
      <SectionHeading number={String(n + 1).padStart(2, '0')}>{h}</SectionHeading>
      {body}
    </div>
  ));
  React.useEffect(() => {
    const f = () => { let cur = 0; refs.current.forEach((el, n) => { if (el && el.getBoundingClientRect().top < 140) cur = n; }); setActive(cur); };
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, [slug]);
  const prev = posts[i - 1], next = posts[i + 1];
  const navLabel = (p, dir) => p ? (p.redacted ? <>{p.index} <Redacted dim>{p.title}</Redacted> {dir}</> : dir === '→' ? `${p.index} ${p.title} →` : `← ${p.index} ${p.title}`) : '';
  return (
    <div>
      <TopBar offset={'0x00' + post.index.slice(2)} path={'/blog/' + slug} items={[{ label: '← index', onClick: onHome }, { label: 'github ↗', href: 'https://github.com/Lawlez' }, { label: 'twitter ↗', href: 'https://twitter.com/0x0000005' }]} />
      <div style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ padding: narrow ? '24px 8px 0 0' : '36px 16px 0 0', font: (narrow ? '400 10px/2.2 ' : '400 12px/2.2 ') + 'var(--font-mono)', color: 'var(--text-dim)', textAlign: 'right', borderRight: '1px solid var(--border)' }}>{(narrow ? ['0000', '0010', '0020'] : ['00000000', '00000010', '00000020', '00000030', '00000040']).map((o, k) => <React.Fragment key={k}>{k > 0 && <br />}{o}</React.Fragment>)}</div>
        <div style={{ padding: narrow ? '24px 16px 28px 12px' : '36px 40px 40px 20px', minWidth: 0 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: narrow ? '4px 16px' : 28, font: '400 12px var(--font-mono)', color: 'var(--text-meta)' }}><span style={{ color: 'var(--signal)' }}>{post.index}</span><span>{a.kind}</span><span>{a.date}</span><span>lwlx · @0x0000005</span><span>{a.tags}</span></div>
          <div style={{ font: (narrow ? '900 80px/.82 ' : '900 132px/.82 ') + 'var(--font-display)', fontStretch: '62%', textTransform: 'uppercase', letterSpacing: '-.02em', marginTop: narrow ? 18 : 24, color: 'var(--text-heading)' }}>{a.display}<span style={{ color: 'var(--signal)' }}>{a.accent}</span></div>
          <div style={{ font: (narrow ? '800 36px/.95 ' : '800 64px/.92 ') + 'var(--font-display)', fontStretch: '68%', textTransform: 'uppercase', marginTop: 10, maxWidth: 960, color: 'var(--text-heading)' }}>{a.title}</div>
          <div style={{ font: (narrow ? '400 17px/1.45 ' : '400 20px/1.45 ') + 'var(--font-body)', color: 'var(--text-lede)', marginTop: narrow ? 16 : 22, maxWidth: 640 }}>{a.lede(Redacted)}</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ borderRight: '1px solid var(--border)', padding: narrow ? '12px 8px 0 0' : '16px 16px 0 0', font: (narrow ? '400 10px ' : '400 12px ') + 'var(--font-mono)', color: 'var(--text-dim)', textAlign: 'right' }}>fig.0</div>
        <img src={a.banner} alt="" style={{ display: 'block', width: '100%', height: narrow ? 220 : 420, objectFit: 'cover', background: 'var(--surface-raised)' }} />
      </div>
      {narrow ? (
        <div>
          <div style={{ position: 'sticky', top: 0, zIndex: 2, background: 'var(--surface-page)', display: 'grid', gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)', borderBottom: '1px solid var(--border)' }}>
            <div style={{ borderRight: '1px solid var(--border)' }}></div>
            <div style={{ padding: '8px 16px 8px 12px' }}><TableOfContents items={a.sections.map((s) => s[0])} active={active} onSelect={jump} /></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)' }}>
            <div style={{ borderRight: '1px solid var(--border)' }}></div>
            <div style={{ padding: '28px 16px 48px 12px', minWidth: 0, font: '400 17px/1.6 var(--font-body)', color: 'var(--text-body)' }}>{prose}</div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'var(--gutter-w) var(--toc-w) minmax(0,1fr) 40px', alignItems: 'stretch' }}>
          <div style={{ borderRight: '1px solid var(--border)' }}></div>
          <div style={{ borderRight: '1px solid var(--border)' }}>
            <div style={{ position: 'sticky', top: 0, padding: '48px 20px' }}><TableOfContents items={a.sections.map((s) => s[0])} active={active} onSelect={jump} /></div>
          </div>
          <div style={{ padding: '48px 0 64px 48px', maxWidth: 768, minWidth: 0, font: '400 18px/1.65 var(--font-body)', color: 'var(--text-body)' }}>{prose}</div>
          <div></div>
        </div>
      )}
      <Footer borderTop
        left={prev ? <a onClick={() => onOpen(prev.slug)} style={{ cursor: 'pointer', color: 'inherit' }}>{navLabel(prev, '←')}</a> : ''}
        right={next ? <a onClick={() => !next.redacted && onOpen(next.slug)} style={{ cursor: 'pointer', color: 'inherit' }}>{navLabel(next, '→')}</a> : ''} />
    </div>
  );
}
window.ArticleScreen = ArticleScreen;
