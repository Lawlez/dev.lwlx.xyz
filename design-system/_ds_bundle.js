/* @ds-bundle: {"format":4,"namespace":"DevLwlxXyzDesignSystem_6e750b","components":[{"name":"CodeBlock","sourcePath":"components/content/CodeBlock.jsx"},{"name":"DefinitionGrid","sourcePath":"components/content/DefinitionGrid.jsx"},{"name":"FeaturedPost","sourcePath":"components/content/FeaturedPost.jsx"},{"name":"Figure","sourcePath":"components/content/Figure.jsx"},{"name":"PostRow","sourcePath":"components/content/PostRow.jsx"},{"name":"PullQuote","sourcePath":"components/content/PullQuote.jsx"},{"name":"SectionHeading","sourcePath":"components/content/SectionHeading.jsx"},{"name":"StageList","sourcePath":"components/content/StageList.jsx"},{"name":"StatusTable","sourcePath":"components/content/StatusTable.jsx"},{"name":"TableOfContents","sourcePath":"components/content/TableOfContents.jsx"},{"name":"Badge","sourcePath":"components/inline/Badge.jsx"},{"name":"Button","sourcePath":"components/inline/Button.jsx"},{"name":"InlineCode","sourcePath":"components/inline/InlineCode.jsx"},{"name":"Kbd","sourcePath":"components/inline/Kbd.jsx"},{"name":"Redacted","sourcePath":"components/inline/Redacted.jsx"},{"name":"TagPath","sourcePath":"components/inline/TagPath.jsx"},{"name":"Footer","sourcePath":"components/layout/Footer.jsx"},{"name":"GutterRow","sourcePath":"components/layout/GutterRow.jsx"},{"name":"Hero","sourcePath":"components/layout/Hero.jsx"},{"name":"TopBar","sourcePath":"components/layout/TopBar.jsx"}],"sourceHashes":{"components/content/CodeBlock.jsx":"72d7e0a058d5","components/content/DefinitionGrid.jsx":"9b88e19ee898","components/content/FeaturedPost.jsx":"3a9bce51a128","components/content/Figure.jsx":"3e79c44b1cc6","components/content/PostRow.jsx":"a248e739f352","components/content/PullQuote.jsx":"b789c99b13a6","components/content/SectionHeading.jsx":"d48cf7b85ea5","components/content/StageList.jsx":"eb35c59fc65d","components/content/StatusTable.jsx":"e3493fd15a68","components/content/TableOfContents.jsx":"075c2e975247","components/inline/Badge.jsx":"c599a025cfba","components/inline/Button.jsx":"ca5a0032f2e7","components/inline/InlineCode.jsx":"cc02c1af3e9f","components/inline/Kbd.jsx":"5e64ad2cd5cc","components/inline/Redacted.jsx":"11a00ffa9427","components/inline/TagPath.jsx":"5424bbec7b78","components/layout/Footer.jsx":"6aa2e5a1996c","components/layout/GutterRow.jsx":"7ff1e7192714","components/layout/Hero.jsx":"a21717cc97bd","components/layout/TopBar.jsx":"b4addcaae829","ui_kits/blog/ArticleBodies.jsx":"2577847a6ce5","ui_kits/blog/ArticleScreen.jsx":"2aa23936d1e9","ui_kits/blog/HomeScreen.jsx":"3f85dc705983","ui_kits/blog/NotFoundScreen.jsx":"c91fbc42a6a8","ui_kits/blog/data.js":"6827dcea042f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DevLwlxXyzDesignSystem_6e750b = window.DevLwlxXyzDesignSystem_6e750b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/CodeBlock.jsx
try { (() => {
const KW = /\b(if|not|for|in|def|return|import|from|as|else|elif|while|class|with|SELECT|FROM|WHERE|UNION|AND|OR|BEGIN|END|function|const|let|var|await|async)\b/;
function hl(line) {
  const out = [];
  let rest = line;
  let k = 0;
  const re = /(#.*$|--.*$|\/\/.*$)|("[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|(\b(?:if|not|for|in|def|return|import|from|as|else|elif|while|class|with|SELECT|FROM|WHERE|UNION|AND|OR|BEGIN|END|function|const|let|var|await|async)\b)/;
  while (rest.length) {
    const m = rest.match(re);
    if (!m) {
      out.push(rest);
      break;
    }
    if (m.index) out.push(rest.slice(0, m.index));
    const color = m[1] ? 'var(--text-dim)' : m[4] ? 'var(--signal)' : 'var(--code-ink)';
    out.push(/*#__PURE__*/React.createElement("span", {
      key: k++,
      style: {
        color
      }
    }, m[0]));
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}
function CodeBlock({
  filename,
  language,
  code = '',
  highlight = true,
  lineNumbers = true
}) {
  const lines = code.replace(/\n$/, '').split('\n');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-code)',
      border: '1px solid var(--border)'
    }
  }, (filename || language) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '10px 16px',
      borderBottom: '1px solid var(--border)',
      font: '400 12px var(--font-mono)',
      color: 'var(--text-meta)'
    }
  }, /*#__PURE__*/React.createElement("span", null, filename), /*#__PURE__*/React.createElement("span", null, language)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: lineNumbers ? '44px minmax(0,1fr)' : 'minmax(0,1fr)',
      font: '400 13.5px/1.75 var(--font-mono)'
    }
  }, lineNumbers && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 12px 14px 0',
      textAlign: 'right',
      color: 'var(--text-dim)',
      borderRight: '1px solid var(--border)'
    }
  }, lines.map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, i + 1))), /*#__PURE__*/React.createElement("pre", {
    style: {
      margin: 0,
      padding: '14px 16px',
      font: 'inherit',
      color: 'var(--text-body)',
      overflowX: 'auto'
    }
  }, lines.map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, highlight ? hl(l) : l, l === '' ? ' ' : null)))));
}
Object.assign(__ds_scope, { CodeBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CodeBlock.jsx", error: String((e && e.message) || e) }); }

// components/content/DefinitionGrid.jsx
try { (() => {
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setN(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return n;
}
function DefinitionGrid({
  items = [],
  columns = 2
}) {
  const narrow = useNarrow();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${narrow ? 1 : columns},minmax(0,1fr))`,
      gap: 1,
      background: 'var(--border)',
      border: '1px solid var(--border)'
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: 'var(--surface-page)',
      padding: narrow ? '14px 16px' : '16px 18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 14px var(--font-mono)',
      color: 'var(--code-ink)'
    }
  }, it.term), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 15px/1.5 var(--font-body)',
      color: 'var(--text-body)',
      marginTop: 6
    }
  }, it.desc))));
}
Object.assign(__ds_scope, { DefinitionGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/DefinitionGrid.jsx", error: String((e && e.message) || e) }); }

// components/content/Figure.jsx
try { (() => {
function Figure({
  src,
  alt = '',
  caption,
  height,
  aspect = '4/3',
  bordered = true
}) {
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      display: 'block',
      width: '100%',
      height: height || 'auto',
      aspectRatio: height ? 'auto' : aspect,
      objectFit: 'cover',
      background: 'var(--surface-raised)',
      border: bordered ? '1px solid var(--border)' : 'none'
    }
  }), caption && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      font: '400 12px var(--font-mono)',
      color: 'var(--text-meta)'
    }
  }, caption));
}
Object.assign(__ds_scope, { Figure });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Figure.jsx", error: String((e && e.message) || e) }); }

// components/content/PullQuote.jsx
try { (() => {
function PullQuote({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderLeft: '3px solid var(--code-ink)',
      padding: '4px 0 4px 20px',
      font: '400 20px/1.5 var(--font-body)',
      color: 'var(--text-heading)',
      textWrap: 'pretty'
    }
  }, children);
}
Object.assign(__ds_scope, { PullQuote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PullQuote.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHeading.jsx
try { (() => {
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setN(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return n;
}
function SectionHeading({
  number,
  children,
  id
}) {
  const narrow = useNarrow();
  return /*#__PURE__*/React.createElement("div", {
    id: id,
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: narrow ? 12 : 16,
      marginBottom: 18
    }
  }, number && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 13px var(--font-mono)',
      color: 'var(--signal)'
    }
  }, number), /*#__PURE__*/React.createElement("span", {
    style: {
      font: (narrow ? '800 30px/1 ' : '800 40px/1 ') + 'var(--font-display)',
      fontStretch: '68%',
      textTransform: 'uppercase',
      color: 'var(--text-heading)'
    }
  }, children));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/content/StageList.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Stage({
  label,
  title,
  detail,
  suffix,
  muted
}) {
  const [h, setH] = React.useState(false);
  const on = h && !muted;
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'grid',
      gridTemplateColumns: '72px minmax(0,1fr)',
      gap: 16,
      padding: '14px 0',
      borderBottom: '1px solid var(--border)',
      background: on ? 'var(--highlight-bg)' : 'transparent',
      color: on ? 'var(--highlight-fg)' : muted ? 'var(--text-meta)' : 'var(--text-heading)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 12px var(--font-mono)',
      color: on ? 'inherit' : 'var(--text-meta)',
      paddingTop: 4
    }
  }, label), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 18px/1.3 var(--font-body)'
    }
  }, title, suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 12px var(--font-mono)'
    }
  }, " ", suffix)), detail && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 12px/1.7 var(--font-mono)',
      color: on ? 'inherit' : 'var(--text-meta)',
      marginTop: 4
    }
  }, detail)));
}
function StageList({
  items = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border)'
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(Stage, _extends({
    key: i
  }, it))));
}
Object.assign(__ds_scope, { StageList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StageList.jsx", error: String((e && e.message) || e) }); }

// components/content/StatusTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Row({
  cols,
  cells,
  fail,
  note,
  last
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'grid',
      gridTemplateColumns: cols,
      gap: 12,
      padding: '9px 16px',
      borderBottom: last ? 'none' : '1px solid var(--border-soft)',
      background: h ? 'var(--highlight-bg)' : 'transparent',
      color: h ? 'var(--highlight-fg)' : fail ? 'var(--status-fail)' : 'var(--status-pass)'
    }
  }, cells.map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      textAlign: i === cells.length - 1 ? 'right' : 'left'
    }
  }, c, i === 1 && note && /*#__PURE__*/React.createElement("span", {
    style: {
      color: h ? 'inherit' : 'var(--text-meta)'
    }
  }, " \xB7 ", note))));
}
function StatusTable({
  columns = [],
  widths,
  rows = [],
  minWidth = 520
}) {
  const cols = widths || columns.map((_, i) => i === 1 ? 'minmax(0,1fr)' : 'auto').join(' ');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--border)',
      font: '400 13px var(--font-mono)',
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: cols,
      gap: 12,
      padding: '10px 16px',
      borderBottom: '1px solid var(--border)',
      color: 'var(--text-dim)',
      fontSize: 11
    }
  }, columns.map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      textAlign: i === columns.length - 1 ? 'right' : 'left'
    }
  }, c))), rows.map((r, i) => /*#__PURE__*/React.createElement(Row, _extends({
    key: i,
    cols: cols
  }, r, {
    last: i === rows.length - 1
  })))));
}
Object.assign(__ds_scope, { StatusTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatusTable.jsx", error: String((e && e.message) || e) }); }

// components/content/TableOfContents.jsx
try { (() => {
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setN(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return n;
}
function TableOfContents({
  items = [],
  active = 0,
  onSelect,
  title = '// contents',
  collapsible
}) {
  const narrow = useNarrow();
  const fold = collapsible ?? narrow;
  const [open, setOpen] = React.useState(false);
  const num = i => String(i + 1).padStart(2, '0');
  const list = items.map((it, i) => {
    const on = i === active;
    return /*#__PURE__*/React.createElement("a", {
      key: i,
      onClick: () => {
        onSelect && onSelect(i);
        setOpen(false);
      },
      style: {
        color: on ? 'var(--text-heading)' : 'var(--text-meta)',
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: on ? 'var(--signal)' : 'var(--text-dim)'
      }
    }, num(i)), " ", it);
  });
  if (fold) return /*#__PURE__*/React.createElement("nav", {
    style: {
      font: '400 12px/2.3 var(--font-mono)',
      color: 'var(--text-meta)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 12,
      cursor: 'pointer',
      color: 'var(--text-meta)'
    }
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, title), " \xB7 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--signal)'
    }
  }, num(active)), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-heading)'
    }
  }, items[active])), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-heading)'
    }
  }, open ? '[-]' : '[+]')), open && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      borderTop: '1px solid var(--border)',
      marginTop: 8,
      paddingTop: 6
    }
  }, list));
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      font: '400 12px/2.3 var(--font-mono)',
      color: 'var(--text-meta)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      marginBottom: 8
    }
  }, title), list);
}
Object.assign(__ds_scope, { TableOfContents });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TableOfContents.jsx", error: String((e && e.message) || e) }); }

// components/inline/Badge.jsx
try { (() => {
function Badge({
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 12px var(--font-mono)',
      border: '1px solid currentColor',
      padding: '2px 8px',
      verticalAlign: 'middle',
      letterSpacing: 0,
      textTransform: 'uppercase',
      whiteSpace: 'nowrap'
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inline/Badge.jsx", error: String((e && e.message) || e) }); }

// components/inline/Button.jsx
try { (() => {
function Button({
  children,
  variant = 'outline',
  onClick,
  href,
  disabled = false
}) {
  const [h, setH] = React.useState(false);
  const on = h && !disabled;
  const base = {
    font: '400 13px var(--font-mono)',
    padding: '8px 14px',
    border: '1px solid',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    textDecoration: 'none',
    borderRadius: 0
  };
  const v = {
    outline: {
      borderColor: on ? 'var(--highlight-bg)' : 'var(--text-dim)',
      background: on ? 'var(--highlight-bg)' : 'transparent',
      color: on ? 'var(--highlight-fg)' : 'var(--text-heading)'
    },
    signal: {
      borderColor: 'var(--signal)',
      background: on ? 'var(--signal)' : 'transparent',
      color: on ? 'var(--ink-0)' : 'var(--signal)'
    },
    ghost: {
      borderColor: 'transparent',
      background: 'transparent',
      color: on ? 'var(--signal)' : 'var(--text-meta)'
    }
  }[variant];
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, {
    href: href,
    onClick: disabled ? undefined : onClick,
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      ...base,
      ...v
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inline/Button.jsx", error: String((e && e.message) || e) }); }

// components/inline/InlineCode.jsx
try { (() => {
function InlineCode({
  children
}) {
  return /*#__PURE__*/React.createElement("code", {
    style: {
      font: '500 .9em var(--font-mono)',
      color: 'var(--code-ink)'
    }
  }, children);
}
Object.assign(__ds_scope, { InlineCode });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inline/InlineCode.jsx", error: String((e && e.message) || e) }); }

// components/inline/Kbd.jsx
try { (() => {
function Kbd({
  children
}) {
  return /*#__PURE__*/React.createElement("kbd", {
    style: {
      font: '400 13px var(--font-mono)',
      border: '1px solid var(--text-dim)',
      padding: '1px 6px',
      color: 'var(--text-heading)'
    }
  }, children);
}
Object.assign(__ds_scope, { Kbd });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inline/Kbd.jsx", error: String((e && e.message) || e) }); }

// components/inline/Redacted.jsx
try { (() => {
function Redacted({
  children,
  dim = false,
  revealColor = 'var(--signal)'
}) {
  const [h, setH] = React.useState(false);
  const bar = dim ? 'var(--redact-dim)' : 'var(--redact)';
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: h ? 'transparent' : bar,
      color: h ? revealColor : bar,
      padding: dim ? 0 : '0 3px',
      cursor: 'help'
    }
  }, children);
}
Object.assign(__ds_scope, { Redacted });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inline/Redacted.jsx", error: String((e && e.message) || e) }); }

// components/inline/TagPath.jsx
try { (() => {
function TagPath({
  tags = [],
  separator = ' / ',
  color = 'var(--text-meta)'
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 12px var(--font-mono)',
      color
    }
  }, (Array.isArray(tags) ? tags : [tags]).join(separator));
}
Object.assign(__ds_scope, { TagPath });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inline/TagPath.jsx", error: String((e && e.message) || e) }); }

// components/layout/Footer.jsx
try { (() => {
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setN(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return n;
}
function Footer({
  label = 'EOF',
  left,
  right,
  borderTop = false
}) {
  const narrow = useNarrow();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)',
      font: '400 12px var(--font-mono)',
      color: 'var(--text-meta)',
      borderTop: borderTop ? '1px solid var(--border)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '16px 8px 16px 0' : '18px 16px 18px 0',
      fontSize: narrow ? 10 : 12,
      textAlign: 'right',
      color: 'var(--text-dim)',
      borderRight: '1px solid var(--border)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '16px 16px 16px 12px' : '18px 40px 18px 20px',
      display: 'flex',
      flexDirection: narrow ? 'column' : 'row',
      justifyContent: 'space-between',
      gap: narrow ? 8 : 20
    }
  }, /*#__PURE__*/React.createElement("span", null, left), /*#__PURE__*/React.createElement("span", null, right)));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Footer.jsx", error: String((e && e.message) || e) }); }

// components/layout/GutterRow.jsx
try { (() => {
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setN(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return n;
}
const short = o => typeof o === 'string' && /^[0-9a-f]{8}$/i.test(o) ? o.slice(-4) : o;
function GutterRow({
  offset,
  children,
  hover = false,
  dim = false,
  gutterPad = '20px 16px 20px 0',
  pad = '18px 40px 18px 20px',
  borderBottom = true,
  gutterLineHeight,
  style,
  onClick
}) {
  const narrow = useNarrow();
  const [h, setH] = React.useState(false);
  const on = hover && h;
  const lines = (Array.isArray(offset) ? offset : [offset]).map(o => narrow ? short(o) : o);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onClick: onClick,
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)',
      borderBottom: borderBottom ? '1px solid var(--border)' : 'none',
      background: on ? 'var(--highlight-bg)' : 'transparent',
      color: on ? 'var(--highlight-fg)' : dim ? 'var(--text-dim)' : 'inherit',
      cursor: onClick ? 'pointer' : 'default',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '16px 8px 16px 0' : gutterPad,
      font: (narrow ? '400 10px ' : '400 12px ') + 'var(--font-mono)',
      lineHeight: gutterLineHeight || 'normal',
      color: on ? 'var(--highlight-fg)' : 'var(--text-dim)',
      textAlign: 'right',
      borderRight: '1px solid var(--border)'
    }
  }, lines.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("br", null), l))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '16px 16px 16px 12px' : pad,
      minWidth: 0
    }
  }, typeof children === 'function' ? children(on, narrow) : children));
}
Object.assign(__ds_scope, { GutterRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/GutterRow.jsx", error: String((e && e.message) || e) }); }

// components/content/FeaturedPost.jsx
try { (() => {
function FeaturedPost({
  offset,
  index,
  label = 'latest',
  date,
  title,
  subtitle,
  hex,
  payload,
  onClick
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.GutterRow, {
    offset: offset,
    hover: true,
    gutterPad: "28px 16px 28px 0",
    pad: "28px 40px 32px 20px",
    onClick: onClick
  }, (on, narrow) => {
    const c = v => on ? 'inherit' : v;
    const idx = /*#__PURE__*/React.createElement("span", {
      style: {
        font: '500 14px var(--font-mono)',
        color: c('var(--signal)'),
        paddingTop: narrow ? 0 : 10
      }
    }, index);
    const main = /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: '400 12px var(--font-mono)',
        color: c('var(--text-meta)'),
        marginBottom: 10
      }
    }, label, " \u2500 ", date), /*#__PURE__*/React.createElement("div", {
      style: {
        font: (narrow ? '800 44px/.9 ' : '800 72px/.88 ') + 'var(--font-display)',
        fontStretch: '68%',
        textTransform: 'uppercase',
        letterSpacing: '-.01em',
        color: c('var(--text-heading)')
      }
    }, title), subtitle && /*#__PURE__*/React.createElement("div", {
      style: {
        font: (narrow ? '400 16px/1.5 ' : '400 17px/1.5 ') + 'var(--font-body)',
        color: c('var(--text-meta)'),
        marginTop: 14,
        maxWidth: 560
      }
    }, subtitle));
    const hx = /*#__PURE__*/React.createElement("div", {
      style: {
        font: '400 12px/1.9 var(--font-mono)',
        color: c('var(--text-meta)'),
        paddingTop: narrow ? 0 : 10,
        textAlign: narrow ? 'left' : 'right'
      }
    }, hex, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        color: c('var(--text-heading)')
      }
    }, payload));
    if (narrow) return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, idx, main, hx);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '80px minmax(0,1fr) 220px',
        gap: 20,
        alignItems: 'start'
      }
    }, idx, main, hx);
  });
}
Object.assign(__ds_scope, { FeaturedPost });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FeaturedPost.jsx", error: String((e && e.message) || e) }); }

// components/content/PostRow.jsx
try { (() => {
function PostRow({
  offset,
  index,
  title,
  tags,
  date,
  badge,
  redacted = false,
  onClick
}) {
  const tagStr = Array.isArray(tags) ? tags.join(' / ') : tags;
  return /*#__PURE__*/React.createElement(__ds_scope.GutterRow, {
    offset: offset,
    hover: !redacted,
    dim: redacted,
    onClick: onClick
  }, (on, narrow) => {
    const meta = {
      font: '400 12px var(--font-mono)',
      color: on || redacted ? 'inherit' : 'var(--text-meta)'
    };
    const idx = /*#__PURE__*/React.createElement("span", {
      style: {
        font: '500 13px var(--font-mono)',
        color: on || redacted ? 'inherit' : 'var(--signal)'
      }
    }, index);
    const ttl = /*#__PURE__*/React.createElement("div", {
      style: {
        font: (narrow ? '700 22px/1.05 ' : '700 30px/1 ') + 'var(--font-display)',
        fontStretch: '75%',
        textTransform: 'uppercase',
        color: on || redacted ? 'inherit' : 'var(--text-heading)'
      }
    }, redacted ? /*#__PURE__*/React.createElement(RedactedTitle, null, title) : title, badge && /*#__PURE__*/React.createElement(React.Fragment, null, " ", /*#__PURE__*/React.createElement("span", {
      style: {
        font: (narrow ? '500 11px ' : '500 12px ') + 'var(--font-mono)',
        border: '1px solid currentColor',
        padding: '2px 8px',
        verticalAlign: 'middle',
        letterSpacing: 0
      }
    }, badge)));
    if (narrow) return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline'
      }
    }, idx, /*#__PURE__*/React.createElement("span", {
      style: meta
    }, date)), ttl, /*#__PURE__*/React.createElement("span", {
      style: meta
    }, tagStr));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '80px minmax(0,1fr) 260px 100px',
        gap: 20,
        alignItems: 'baseline'
      }
    }, idx, ttl, /*#__PURE__*/React.createElement("span", {
      style: meta
    }, tagStr), /*#__PURE__*/React.createElement("span", {
      style: {
        ...meta,
        textAlign: 'right'
      }
    }, date));
  });
}
function RedactedTitle({
  children
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onClick: () => setH(v => !v),
    style: {
      background: h ? 'transparent' : 'var(--redact-dim)',
      color: h ? 'var(--text-heading)' : 'var(--redact-dim)',
      cursor: 'help'
    }
  }, children);
}
Object.assign(__ds_scope, { PostRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PostRow.jsx", error: String((e && e.message) || e) }); }

// components/layout/Hero.jsx
try { (() => {
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setN(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return n;
}
function Hero({
  lines = ['Dev/Sec', 'Ops'],
  accent = '.',
  intro,
  hex,
  hexLabel,
  offsets = ['00000010', '00000020', '00000030', '00000040', '00000050', '00000060', '00000070']
}) {
  const narrow = useNarrow();
  const offs = narrow ? offsets.slice(0, 4).map(o => o.slice(-4)) : offsets;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '24px 8px 24px 0' : '28px 16px 28px 0',
      font: (narrow ? '400 10px/2.2 ' : '400 12px/2.2 ') + 'var(--font-mono)',
      color: 'var(--text-dim)',
      textAlign: 'right',
      borderRight: '1px solid var(--border)'
    }
  }, offs.map((o, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("br", null), o))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '24px 16px 28px 12px' : '32px 40px 32px 20px',
      display: 'grid',
      gridTemplateColumns: narrow ? 'minmax(0,1fr)' : 'minmax(0,1fr) 340px',
      gap: narrow ? 24 : 40,
      alignItems: 'end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: (narrow ? '900 96px/.8 ' : '900 190px/.8 ') + 'var(--font-display)',
      fontStretch: '62%',
      letterSpacing: '-.02em',
      textTransform: 'uppercase',
      color: 'var(--text-heading)',
      minWidth: 0
    }
  }, lines.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("br", null), l, i === 0 && accent && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--signal)'
    }
  }, accent)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      paddingBottom: narrow ? 0 : 6
    }
  }, intro && /*#__PURE__*/React.createElement("div", {
    style: {
      font: (narrow ? '400 16px/1.5 ' : '400 17px/1.5 ') + 'var(--font-body)',
      color: 'var(--text-lede)',
      textWrap: 'pretty'
    }
  }, intro), hex && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 12px/1.8 var(--font-mono)',
      color: 'var(--text-dim)',
      wordBreak: 'break-all'
    }
  }, hex, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-meta)'
    }
  }, hexLabel)))));
}
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Hero.jsx", error: String((e && e.message) || e) }); }

// components/layout/TopBar.jsx
try { (() => {
function useNarrow() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setN(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return n;
}
function TopBar({
  offset = '0x0000',
  host = 'dev.lwlx.xyz',
  path,
  items = []
}) {
  const narrow = useNarrow();
  const prompt = /*#__PURE__*/React.createElement(React.Fragment, null, "$ xxd ", path ? /*#__PURE__*/React.createElement(React.Fragment, null, host, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--signal)'
    }
  }, path)) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--signal)'
    }
  }, host));
  const link = (it, i, last) => {
    const s = {
      textAlign: last ? 'right' : 'left',
      color: 'var(--text-meta)',
      cursor: it.onClick || it.href ? 'pointer' : 'default'
    };
    return it.href || it.onClick ? /*#__PURE__*/React.createElement("a", {
      key: i,
      href: it.href,
      onClick: it.onClick,
      style: s
    }, it.label) : /*#__PURE__*/React.createElement("span", {
      key: i,
      style: s
    }, it.label);
  };
  if (narrow) return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)',
      borderBottom: '1px solid var(--border)',
      font: '400 12px var(--font-mono)',
      color: 'var(--text-meta)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right',
      color: 'var(--text-dim)',
      padding: '14px 8px 14px 0',
      fontSize: 10,
      borderRight: '1px solid var(--border)'
    }
  }, offset.replace(/^0x00/, '0x')), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px 12px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-heading)',
      overflowWrap: 'anywhere'
    }
  }, prompt), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '4px 16px'
    }
  }, items.map((it, i) => link(it, i, false)))));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) repeat(6,minmax(0,1fr))',
      gap: '0 20px',
      padding: '16px 40px 16px 0',
      borderBottom: '1px solid var(--border)',
      font: '400 12px var(--font-mono)',
      color: 'var(--text-meta)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right',
      color: 'var(--text-dim)'
    }
  }, offset), /*#__PURE__*/React.createElement("span", {
    style: {
      gridColumn: path ? 'span 3' : 'span 2',
      color: 'var(--text-heading)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, prompt), items.map((it, i) => link(it, i, i === items.length - 1)));
}
Object.assign(__ds_scope, { TopBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/TopBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/ArticleBodies.jsx
try { (() => {
// Article bodies. privat1 mirrors the approved 4b comp; SQLi is condensed from md/blog/types-of-sql-injection.md.
function articleBodies() {
  const {
    StageList,
    DefinitionGrid,
    CodeBlock,
    StatusTable,
    PullQuote,
    Figure,
    InlineCode
  } = window.DevLwlxXyzDesignSystem_6e750b;
  const P = ({
    children,
    lead,
    last
  }) => /*#__PURE__*/React.createElement("p", {
    style: {
      margin: last ? 0 : lead ? '0 0 18px' : '0 0 24px',
      textWrap: 'pretty',
      fontSize: lead ? '1.11em' : undefined,
      color: lead ? 'var(--text-heading)' : undefined
    }
  }, children);
  const S = ({
    children
  }) => /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--text-heading)'
    }
  }, children);
  return {
    privat1: {
      kind: 'research',
      date: '27.03.2026',
      tags: 'ml / privacy / python',
      display: 'privat1',
      accent: ':',
      title: 'Evaluating Adversarial Perturbations for Image Privacy',
      lede: R => /*#__PURE__*/React.createElement(React.Fragment, null, "A research perspective on pixel-level obfuscation against ", /*#__PURE__*/React.createElement(R, null, "automated surveillance"), "."),
      banner: '../../assets/images/privat1-enhance2.png',
      sections: [['abstract', 'Abstract', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(P, {
        lead: true
      }, "The ", /*#__PURE__*/React.createElement(InlineCode, null, "privat1"), " project explores pixel-level adversarial perturbations designed to defeat automated mass-surveillance and AI vision systems. Calculated adversarial noise forces classification models to confidently misidentify subjects while preserving the image for human observers."), /*#__PURE__*/React.createElement(P, null, "The framework currently targets ", /*#__PURE__*/React.createElement(S, null, "MobileNetV2"), " (trained on ", /*#__PURE__*/React.createElement(S, null, "ImageNet"), ") \u2014 the foundational recognition engine for countless commercial security cameras and object-tracking pipelines."))], ['pipeline', 'The pipeline', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(P, null, "Rather than relying on simple noise addition, ", /*#__PURE__*/React.createElement(InlineCode, null, "privat1.py"), " runs a multi-stage orchestration designed to disrupt the feature extraction used by modern CNNs."), /*#__PURE__*/React.createElement(StageList, {
        items: [{
          label: 'stage 1',
          title: 'Structural distortions',
          detail: 'pixelation → pixel shift → pattern mask → perspective transform → gaussian blur'
        }, {
          label: 'stage 2',
          title: 'Adversarial attacks',
          detail: 'parse attack list (PGD, FGM) → adjust ε → iterative adversarial step'
        }, {
          label: 'stage 3',
          title: 'Assets & distractors',
          detail: 'embed distractor patches to dilute attention maps'
        }, {
          label: 'stage 4',
          title: 'Output & metadata',
          detail: 'random filename → LSB steganography / strip original metadata'
        }, {
          label: 'stage 5',
          title: 'Verification',
          suffix: '(optional)',
          detail: 'verify.py ensures misclassification',
          muted: true
        }]
      }))], ['attack arsenal', 'The multi-attack arsenal', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        style: {
          marginBottom: 28
        }
      }, /*#__PURE__*/React.createElement(DefinitionGrid, {
        items: [{
          term: 'PGD',
          desc: 'Projected Gradient Descent. Many small steps along the loss gradient.'
        }, {
          term: 'FGM',
          desc: 'Fast Gradient Method. Single step, ideal for batch processing.'
        }, {
          term: 'CW',
          desc: 'Carlini-Wagner. L2-optimised, high confidence, minimal distortion.'
        }, {
          term: 'APA',
          desc: 'Adversarial Patch Attack. Localised patches, rest untouched.'
        }, {
          term: 'OPA',
          desc: 'One-Pixel Attack. Disruption via a minimal set of pixels.'
        }, {
          term: 'STAA',
          desc: 'Spatial Transformation. Imperceptible rotations and translations.'
        }]
      })), /*#__PURE__*/React.createElement(CodeBlock, {
        filename: "privat1.py",
        language: "python",
        code: `if not args.no_adv:
    attack_list = [a.strip().lower() for a in args.attacks.split(',')]
    for attack_name in attack_list:
        eps_to_use = args.eps
        if attack_name == "fgm":
            eps_to_use = args.eps * 0.8
        image = apply_adversarial_step(
            image, attack_type=attack_name,
            eps=eps_to_use, iters=40,
            target_label=args.target, alpha=args.alpha
        )  # => != <= ligatures on`
      }))], ['forensics', 'Forensic analysis', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(P, null, "Because the adversarial noise disrupts local contrast gradients, the edge detector fails to find the subject's true outlines, returning a chaotic mesh of broken structures. The LSB pattern is randomised well enough to evade standard steganographic detection."), /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
          gap: 12
        }
      }, /*#__PURE__*/React.createElement(Figure, {
        src: "../../assets/images/privat1-enhance2.png",
        alt: "Edge detection",
        caption: "fig.2 \u2500 enhance2: edge detection"
      }), /*#__PURE__*/React.createElement(Figure, {
        src: "../../assets/images/privat1-enhance3.png",
        alt: "Frequency spectrum and LSB",
        caption: "fig.3 \u2500 enhance3: LSB + frequency spectrum"
      })))], ['results', 'Empirical results', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(P, null, "Batch verification of the ", /*#__PURE__*/React.createElement(InlineCode, null, "protected67"), " dataset against MobileNetV2, sorted by confidence."), /*#__PURE__*/React.createElement("div", {
        style: {
          marginBottom: 28
        }
      }, /*#__PURE__*/React.createElement(StatusTable, {
        columns: ['status', 'file', 'top-1 class', 'conf.'],
        widths: "64px minmax(0,1fr) 140px 90px",
        rows: [{
          cells: ['PASS', 'dfafedcb9d84c6a0.jpg', 'lawn mower', '20.1012']
        }, {
          cells: ['PASS', '2abed15d7a754f0b.jpg', 'tow truck', '19.8522']
        }, {
          cells: ['PASS', '05d0aaf37244bc44.jpg', 'schipperke', '8.1432']
        }, {
          cells: ['FAIL', '320c9ee5ddc550bc.jpg', 'schipperke', '8.2832'],
          fail: true,
          note: 'keeshond #9'
        }, {
          cells: ['FAIL', 'a76aeeec5c7c0125.jpg', 'schipperke', '7.3930'],
          fail: true,
          note: 'keeshond #4'
        }]
      })), /*#__PURE__*/React.createElement(PullQuote, null, "Flagged as a failure \u2014 yet the forbidden class is buried at rank #9 and the perturbation is barely visible to the human eye."))], ['conclusion', 'Conclusion', /*#__PURE__*/React.createElement(P, {
        last: true
      }, "By refining the pipeline around intelligent upscaling, structural manipulation and advanced gradient attacks (PGD / FGM / CW), privat1 shows that privacy against automated vision systems does not require destroying visual fidelity.")]]
    },
    'types-of-sql-injection': {
      kind: 'guide',
      date: '25.04.2026',
      tags: 'sqli / web / pentesting',
      display: 'SQLi',
      accent: '.',
      title: 'Types of SQL Injection',
      lede: R => /*#__PURE__*/React.createElement(React.Fragment, null, "Dissection of in-band, inferential, and out-of-band attacks \u2014 so you can ", /*#__PURE__*/React.createElement(R, null, "bypass the login form"), "."),
      banner: '../../assets/images/default.jpg',
      sections: [['categories', 'Three categories', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(P, {
        lead: true
      }, "SQL Injection is probably one of the most classic ways to get into a system. It's used to bypass authentication, or even better: access, modify, and delete everything inside a database."), /*#__PURE__*/React.createElement(DefinitionGrid, {
        columns: 3,
        items: [{
          term: 'in-band',
          desc: 'Results come back in the same channel we use for the attack. Easy mode.'
        }, {
          term: 'inferential',
          desc: 'No direct data leakage. We infer structure by watching behavior.'
        }, {
          term: 'out-of-band',
          desc: 'The DB makes DNS or HTTP requests to our server. Rare but sick.'
        }]
      }))], ['union-based', 'Union-based SQLi', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(P, null, "Union-based SQLi makes use of the ", /*#__PURE__*/React.createElement(InlineCode, null, "UNION"), " operator to join results from multiple ", /*#__PURE__*/React.createElement(InlineCode, null, "SELECT"), " statements into one HTTP response."), /*#__PURE__*/React.createElement("div", {
        style: {
          marginBottom: 28
        }
      }, /*#__PURE__*/React.createElement(PullQuote, null, "If you see query results on the page, always look for Union-based SQLi first.")), /*#__PURE__*/React.createElement(CodeBlock, {
        filename: "query.sql",
        language: "sql",
        code: `SELECT a, b FROM table1 UNION SELECT c, d FROM table2`
      }))], ['time-based', 'Time-based blind', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(P, null, "We force the database to wait for a specific time. If the response is delayed, we know our query was true."), /*#__PURE__*/React.createElement(StatusTable, {
        columns: ['dbms', 'function', 'notes'],
        widths: "120px 220px minmax(0,1fr)",
        rows: [{
          cells: ['MySQL', 'SLEEP(n)', 'Available since v5. Simple enough.']
        }, {
          cells: ['SQL Server', "WAITFOR DELAY 'h:m:s'", 'Suspends execution.']
        }, {
          cells: ['Oracle', 'DBMS_LOCK.SLEEP(n)', 'Needs PL/SQL block. More of a pain.'],
          fail: true
        }]
      }))], ['conclusion', 'Conclusion', /*#__PURE__*/React.createElement(P, {
        last: true
      }, "SQL Injection is a monster, and it's not going away anytime soon. As always: ", /*#__PURE__*/React.createElement(S, null, "use parameterized queries"), " and don't trust user input. Ever.")]]
    }
  };
}
window.articleBodies = articleBodies;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/ArticleBodies.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/ArticleScreen.jsx
try { (() => {
function useNarrowKit() {
  const q = '(max-width: 720px)';
  const [n, setN] = React.useState(() => window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setN(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return n;
}
function ArticleScreen({
  slug,
  onHome,
  onOpen
}) {
  const narrow = useNarrowKit();
  const {
    TopBar,
    Footer,
    SectionHeading,
    TableOfContents,
    Redacted
  } = window.DevLwlxXyzDesignSystem_6e750b;
  const posts = window.LWLX_POSTS;
  const i = posts.findIndex(p => p.slug === slug);
  const post = posts[i];
  const bodies = React.useMemo(() => window.articleBodies(), []);
  const a = bodies[slug] || {
    kind: 'post',
    date: window.lwlxDate(post.ts, true),
    tags: post.tags.join(' / '),
    display: post.index,
    accent: ':',
    title: post.title,
    lede: () => /*#__PURE__*/React.createElement(React.Fragment, null, "Body not mirrored in this UI kit \u2014 see md/blog/ in the source repo."),
    banner: '../../assets/images/default.jpg',
    sections: [['placeholder', 'Not mirrored', /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0
      }
    }, "Only privat1 and Types of SQL Injection are recreated in full. Navigate back with ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--signal)'
      }
    }, "\u2190 index"), ".")]]
  };
  const [active, setActive] = React.useState(0);
  const refs = React.useRef([]);
  const jump = n => {
    setActive(n);
    const el = refs.current[n];
    if (el) window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - (narrow ? 64 : 24),
      behavior: 'smooth'
    });
  };
  const prose = a.sections.map(([, h, body], n) => /*#__PURE__*/React.createElement("div", {
    key: n,
    ref: el => refs.current[n] = el,
    style: {
      marginBottom: n === a.sections.length - 1 ? 0 : 48
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    number: String(n + 1).padStart(2, '0')
  }, h), body));
  React.useEffect(() => {
    const f = () => {
      let cur = 0;
      refs.current.forEach((el, n) => {
        if (el && el.getBoundingClientRect().top < 140) cur = n;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', f, {
      passive: true
    });
    return () => window.removeEventListener('scroll', f);
  }, [slug]);
  const prev = posts[i - 1],
    next = posts[i + 1];
  const navLabel = (p, dir) => p ? p.redacted ? /*#__PURE__*/React.createElement(React.Fragment, null, p.index, " ", /*#__PURE__*/React.createElement(Redacted, {
    dim: true
  }, p.title), " ", dir) : dir === '→' ? `${p.index} ${p.title} →` : `← ${p.index} ${p.title}` : '';
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(TopBar, {
    offset: '0x00' + post.index.slice(2),
    path: '/blog/' + slug,
    items: [{
      label: '← index',
      onClick: onHome
    }, {
      label: 'github ↗',
      href: 'https://github.com/Lawlez'
    }, {
      label: 'twitter ↗',
      href: 'https://twitter.com/0x0000005'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '24px 8px 0 0' : '36px 16px 0 0',
      font: (narrow ? '400 10px/2.2 ' : '400 12px/2.2 ') + 'var(--font-mono)',
      color: 'var(--text-dim)',
      textAlign: 'right',
      borderRight: '1px solid var(--border)'
    }
  }, (narrow ? ['0000', '0010', '0020'] : ['00000000', '00000010', '00000020', '00000030', '00000040']).map((o, k) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: k
  }, k > 0 && /*#__PURE__*/React.createElement("br", null), o))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '24px 16px 28px 12px' : '36px 40px 40px 20px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: narrow ? '4px 16px' : 28,
      font: '400 12px var(--font-mono)',
      color: 'var(--text-meta)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--signal)'
    }
  }, post.index), /*#__PURE__*/React.createElement("span", null, a.kind), /*#__PURE__*/React.createElement("span", null, a.date), /*#__PURE__*/React.createElement("span", null, "lwlx \xB7 @0x0000005"), /*#__PURE__*/React.createElement("span", null, a.tags)), /*#__PURE__*/React.createElement("div", {
    style: {
      font: (narrow ? '900 80px/.82 ' : '900 132px/.82 ') + 'var(--font-display)',
      fontStretch: '62%',
      textTransform: 'uppercase',
      letterSpacing: '-.02em',
      marginTop: narrow ? 18 : 24,
      color: 'var(--text-heading)'
    }
  }, a.display, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--signal)'
    }
  }, a.accent)), /*#__PURE__*/React.createElement("div", {
    style: {
      font: (narrow ? '800 36px/.95 ' : '800 64px/.92 ') + 'var(--font-display)',
      fontStretch: '68%',
      textTransform: 'uppercase',
      marginTop: 10,
      maxWidth: 960,
      color: 'var(--text-heading)'
    }
  }, a.title), /*#__PURE__*/React.createElement("div", {
    style: {
      font: (narrow ? '400 17px/1.45 ' : '400 20px/1.45 ') + 'var(--font-body)',
      color: 'var(--text-lede)',
      marginTop: narrow ? 16 : 22,
      maxWidth: 640
    }
  }, a.lede(Redacted)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRight: '1px solid var(--border)',
      padding: narrow ? '12px 8px 0 0' : '16px 16px 0 0',
      font: (narrow ? '400 10px ' : '400 12px ') + 'var(--font-mono)',
      color: 'var(--text-dim)',
      textAlign: 'right'
    }
  }, "fig.0"), /*#__PURE__*/React.createElement("img", {
    src: a.banner,
    alt: "",
    style: {
      display: 'block',
      width: '100%',
      height: narrow ? 220 : 420,
      objectFit: 'cover',
      background: 'var(--surface-raised)'
    }
  })), narrow ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 2,
      background: 'var(--surface-page)',
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRight: '1px solid var(--border)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 16px 8px 12px'
    }
  }, /*#__PURE__*/React.createElement(TableOfContents, {
    items: a.sections.map(s => s[0]),
    active: active,
    onSelect: jump
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) minmax(0,1fr)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRight: '1px solid var(--border)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 16px 48px 12px',
      minWidth: 0,
      font: '400 17px/1.6 var(--font-body)',
      color: 'var(--text-body)'
    }
  }, prose))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--gutter-w) var(--toc-w) minmax(0,1fr) 40px',
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRight: '1px solid var(--border)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRight: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      padding: '48px 20px'
    }
  }, /*#__PURE__*/React.createElement(TableOfContents, {
    items: a.sections.map(s => s[0]),
    active: active,
    onSelect: jump
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '48px 0 64px 48px',
      maxWidth: 768,
      minWidth: 0,
      font: '400 18px/1.65 var(--font-body)',
      color: 'var(--text-body)'
    }
  }, prose), /*#__PURE__*/React.createElement("div", null)), /*#__PURE__*/React.createElement(Footer, {
    borderTop: true,
    left: prev ? /*#__PURE__*/React.createElement("a", {
      onClick: () => onOpen(prev.slug),
      style: {
        cursor: 'pointer',
        color: 'inherit'
      }
    }, navLabel(prev, '←')) : '',
    right: next ? /*#__PURE__*/React.createElement("a", {
      onClick: () => !next.redacted && onOpen(next.slug),
      style: {
        cursor: 'pointer',
        color: 'inherit'
      }
    }, navLabel(next, '→')) : ''
  }));
}
window.ArticleScreen = ArticleScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/ArticleScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/HomeScreen.jsx
try { (() => {
function HomeScreen({
  onOpen
}) {
  const {
    TopBar,
    Hero,
    FeaturedPost,
    PostRow,
    GutterRow,
    Footer,
    Redacted,
    Kbd
  } = window.DevLwlxXyzDesignSystem_6e750b;
  const posts = window.LWLX_POSTS;
  const [expanded, setExpanded] = React.useState(false);
  React.useEffect(() => {
    const k = e => {
      if (e.code === 'Space' && !expanded) {
        e.preventDefault();
        setExpanded(true);
      }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [expanded]);
  const [latest, ...rest] = posts;
  const shown = expanded ? rest : rest.slice(0, 6);
  const hidden = rest.slice(6);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(TopBar, {
    items: [{
      label: 'CH / ZRH'
    }, {
      label: 'v2.0.0'
    }, {
      label: 'github ↗',
      href: 'https://github.com/Lawlez'
    }, {
      label: 'twitter ↗',
      href: 'https://twitter.com/0x0000005'
    }]
  }), /*#__PURE__*/React.createElement(Hero, {
    intro: /*#__PURE__*/React.createElement(React.Fragment, null, "Writeups, cheatsheets and research from someone paid to ", /*#__PURE__*/React.createElement(Redacted, null, "break your login form"), ". And the occasional code project."),
    hex: "6465 762f 7365 632f 6f70 7320 626c 6f67",
    hexLabel: "dev/sec/ops blog"
  }), /*#__PURE__*/React.createElement(FeaturedPost, {
    offset: window.lwlxOffset(8),
    index: latest.index,
    date: window.lwlxDate(latest.ts, true),
    title: latest.title,
    subtitle: latest.subtitle,
    hex: latest.hex.split('\n').map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, i > 0 && /*#__PURE__*/React.createElement("br", null), l)),
    payload: latest.payload,
    onClick: () => onOpen(latest.slug)
  }), shown.map((p, i) => /*#__PURE__*/React.createElement(PostRow, {
    key: p.slug,
    offset: window.lwlxOffset(9 + i),
    index: p.index,
    title: p.title,
    tags: p.tags,
    date: window.lwlxDate(p.ts),
    badge: p.badge,
    redacted: p.redacted,
    onClick: p.redacted ? undefined : () => onOpen(p.slug)
  })), !expanded && /*#__PURE__*/React.createElement(GutterRow, {
    offset: window.lwlxOffset(15),
    onClick: () => setExpanded(true)
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 13px var(--font-mono)',
      color: 'var(--text-meta)'
    }
  }, "-- more -- ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-heading)'
    }
  }, "(", hidden[0].index, " \u2013 ", hidden[hidden.length - 1].index, ")"), " \xB7 press ", /*#__PURE__*/React.createElement(Kbd, null, "space"), " for next page")), /*#__PURE__*/React.createElement(Footer, {
    left: "\xA9 lwlx. 2026 \u2014 open source security & dev blog",
    right: "@0x0000005 \xB7 github.com/Lawlez"
  }));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/NotFoundScreen.jsx
try { (() => {
function NotFoundScreen({
  path = 'nope',
  onHome
}) {
  const {
    TopBar,
    GutterRow,
    Footer,
    Redacted,
    Button
  } = window.DevLwlxXyzDesignSystem_6e750b;
  const p = '/' + String(path).replace(/^\//, '');
  const hex = Array.from(p).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(TopBar, {
    offset: "0x0194",
    path: p,
    items: [{
      label: '← index',
      onClick: onHome
    }, {
      label: 'github ↗',
      href: 'https://github.com/Lawlez'
    }, {
      label: 'twitter ↗',
      href: 'https://twitter.com/0x0000005'
    }]
  }), /*#__PURE__*/React.createElement(GutterRow, {
    offset: ['00000000', '00000010', '00000020', '00000030'],
    gutterLineHeight: 2.2,
    gutterPad: "32px 16px 32px 0",
    pad: "32px 40px 40px 20px"
  }, (on, narrow) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: narrow ? 20 : 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 12px var(--font-mono)',
      color: 'var(--text-meta)'
    }
  }, "HTTP/1.1 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--signal)'
    }
  }, "404"), " Not Found"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: (narrow ? '900 120px/.8 ' : '900 260px/.8 ') + 'var(--font-display)',
      fontStretch: '62%',
      letterSpacing: '-.02em',
      textTransform: 'uppercase',
      color: 'var(--text-heading)'
    }
  }, "0x194", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--signal)'
    }
  }, ".")), /*#__PURE__*/React.createElement("div", {
    style: {
      font: (narrow ? '400 16px/1.5 ' : '400 20px/1.45 ') + 'var(--font-body)',
      color: 'var(--text-lede)',
      maxWidth: 560
    }
  }, "Nothing at this offset. Either the post moved, or it was ", /*#__PURE__*/React.createElement(Redacted, null, "never declassified"), "."), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 12px/1.8 var(--font-mono)',
      color: 'var(--text-dim)',
      wordBreak: 'break-all'
    }
  }, hex, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-meta)'
    }
  }, p)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
    onClick: onHome
  }, "\u2190 cd /")))), /*#__PURE__*/React.createElement(Footer, {
    left: "\xA9 lwlx. 2026 \u2014 open source security & dev blog",
    right: "@0x0000005 \xB7 github.com/Lawlez"
  }));
}
window.NotFoundScreen = NotFoundScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/NotFoundScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/data.js
try { (() => {
// Post index mirrored from Lawlez/dev.lwlx.xyz md/blog/*.md frontmatter (published: true), newest first.
window.LWLX_POSTS = [{
  slug: 'types-of-sql-injection',
  title: 'Types of SQL Injection',
  subtitle: 'Dissection of in-band, inferential, and out-of-band attacks — with a payload cheat sheet.',
  ts: 1777075200000,
  tags: ['sqli', 'web', 'pentesting'],
  kind: 'guide',
  hex: '27 4f 52 20 31 3d 31\n3b 2d 2d',
  payload: "' OR 1=1;--"
}, {
  slug: 'privat1',
  title: 'privat1: Adversarial Perturbations for Image Privacy',
  ts: 1774569600000,
  tags: ['ml', 'privacy', 'research'],
  kind: 'research'
}, {
  slug: 'sustainable-daily',
  title: 'Sustainable Daily: Shampoo & Soap',
  ts: 1717940684000,
  tags: ['off-topic', 'hover to declassify'],
  redacted: true
}, {
  slug: 'data-protection-in-ch',
  title: 'New Data Protection Law in Switzerland',
  ts: 1682699889869,
  tags: ['dsg', 'gdpr', 'privacy']
}, {
  slug: 'securing-graphql',
  title: 'A Guide on Securing a GraphQL Endpoint',
  ts: 1670852515304,
  tags: ['api', 'graphql', 'guides']
}, {
  slug: 'using-netcat',
  title: 'Using netcat to connect to a Reverse Shell',
  ts: 1670051028917,
  tags: ['nc', 'networking', 'writeup']
}, {
  slug: 'htb-obfsc4t10n',
  title: 'HTB: oBfsC4t10n',
  badge: 'HARD',
  ts: 1651952772222,
  tags: ['ctf', 'htb', 'writeup']
}, {
  slug: 'htb-babybonechewer',
  title: 'HTB: baby BoneChewerCon',
  badge: 'EASY',
  ts: 1651855631809,
  tags: ['ctf', 'htb', 'machine']
}, {
  slug: 'linux-filesystem',
  title: 'The Linux Filesystem',
  ts: 1651542089380,
  tags: ['linux', 'basics']
}, {
  slug: 'htb-not-art',
  title: 'HTB: Not Art',
  badge: 'HARD',
  ts: 1643383870315,
  tags: ['ctf', 'htb', 'stego']
}, {
  slug: 'filesharing-for-pentesters',
  title: 'Quick filesharing techniques for Pentesters',
  ts: 1641383870315,
  tags: ['pentesting', 'cheatsheet']
}, {
  slug: 'cyber-santa',
  title: 'HTB: Cyber Santa CTF',
  ts: 1638891629934,
  tags: ['ctf', 'htb', 'writeup']
}, {
  slug: 'emdeefiveforlife',
  title: 'HTB: emdee five for life',
  badge: 'EASY',
  ts: 1632890871205,
  tags: ['ctf', 'htb', 'web']
}, {
  slug: 'subdomain-enumeration',
  title: 'Subdomain enumeration cheatsheet',
  ts: 1631383870315,
  tags: ['recon', 'cheatsheet']
}, {
  slug: 'htb-black-hole',
  title: 'HTB: Black Hole',
  badge: 'EASY',
  ts: 1611757758022,
  tags: ['ctf', 'htb', 'forensics']
}, {
  slug: 'hacker101-tempimage',
  title: 'Hacker101 CTF: TempImage',
  badge: 'MODERATE',
  ts: 1611357758022,
  tags: ['ctf', 'hacker101', 'web']
}, {
  slug: 'hacker101-photo-gallery',
  title: 'Hacker101 CTF: Photo Gallery',
  badge: 'MODERATE',
  ts: 1609676431536,
  tags: ['ctf', 'hacker101', 'sqli']
}, {
  slug: 'curl-cheatsheet',
  title: 'The cURL cheat sheet',
  ts: 1609416432536,
  tags: ['curl', 'cheatsheet']
}, {
  slug: 'wpad-mitm',
  title: 'MitM using WPAD Proxy Protocol',
  ts: 1605802028864,
  tags: ['mitm', 'windows', 'networking']
}, {
  slug: 'x-device-encryption',
  title: 'Consistent Encryption in Node / PHP / Browser / openSSL',
  ts: 1603967203286,
  tags: ['crypto', 'javascript']
}, {
  slug: 'sick-tools',
  title: 'A Collection of useful Security and DevOps tools',
  ts: 1600786088187,
  tags: ['tools', 'devops']
}].map((p, i, a) => ({
  ...p,
  index: '0x' + (0x15 - i).toString(16).padStart(2, '0')
}));
window.lwlxDate = (ts, long) => {
  const d = new Date(ts),
    dd = String(d.getUTCDate()).padStart(2, '0'),
    mm = String(d.getUTCMonth() + 1).padStart(2, '0'),
    y = String(d.getUTCFullYear());
  return `${dd}.${mm}.${long ? y : y.slice(2)}`;
};
window.lwlxOffset = n => (n * 16).toString(16).padStart(8, '0');
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/data.js", error: String((e && e.message) || e) }); }

__ds_ns.CodeBlock = __ds_scope.CodeBlock;

__ds_ns.DefinitionGrid = __ds_scope.DefinitionGrid;

__ds_ns.FeaturedPost = __ds_scope.FeaturedPost;

__ds_ns.Figure = __ds_scope.Figure;

__ds_ns.PostRow = __ds_scope.PostRow;

__ds_ns.PullQuote = __ds_scope.PullQuote;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.StageList = __ds_scope.StageList;

__ds_ns.StatusTable = __ds_scope.StatusTable;

__ds_ns.TableOfContents = __ds_scope.TableOfContents;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.InlineCode = __ds_scope.InlineCode;

__ds_ns.Kbd = __ds_scope.Kbd;

__ds_ns.Redacted = __ds_scope.Redacted;

__ds_ns.TagPath = __ds_scope.TagPath;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.GutterRow = __ds_scope.GutterRow;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.TopBar = __ds_scope.TopBar;

})();
