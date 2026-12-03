import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeStringify from 'rehype-stringify'
import type { BundledTheme } from 'shiki'

/**
 * Shiki theme following the design system's CodeBlock: three syntax colours only.
 * comments -> --text-dim, keywords -> --signal (pink), literals -> --code-ink (blue-ink),
 * everything else -> --text-body.
 */
const lwlxTheme = {
  name: 'lwlx-xxd',
  type: 'dark' as const,
  colors: {
    'editor.background': '#16171a',
    'editor.foreground': '#cfcfcb',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: '#55565a' },
    },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control'],
      settings: { foreground: '#F07693' },
    },
    {
      scope: ['keyword.operator', 'punctuation'],
      settings: { foreground: '#cfcfcb' },
    },
    {
      scope: [
        'string',
        'string.template',
        'punctuation.definition.string',
        'constant.numeric',
        'constant.language',
        'constant.character',
        'string.regexp',
      ],
      settings: { foreground: '#6FB6E0' },
    },
    {
      scope: ['markup.bold'],
      settings: { fontStyle: 'bold' },
    },
    {
      scope: ['markup.italic'],
      settings: { fontStyle: 'italic' },
    },
    {
      scope: ['markup.inserted'],
      settings: { foreground: '#6FB6E0' },
    },
    {
      scope: ['markup.deleted'],
      settings: { foreground: '#F07693' },
    },
  ],
}

export type TocItem = { id: string; number: string; label: string }

// Minimal hast node shape (avoids depending on @types/hast directly)
type HNode = {
  type: string
  tagName?: string
  properties?: Record<string, unknown>
  children?: HNode[]
  value?: string
}

const textOf = (n: HNode): string =>
  n.type === 'text' ? n.value ?? '' : (n.children ?? []).map(textOf).join('')

const camel = (k: string) => k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())
const prop = (n: HNode | undefined, key: string) => n?.properties?.[key] ?? n?.properties?.[camel(key)]
const hasProp = (n: HNode | undefined, key: string) => prop(n, key) !== undefined

const el = (tagName: string, className: string, children: HNode[], extra: Record<string, unknown> = {}): HNode => ({
  type: 'element',
  tagName,
  properties: { className: [className], ...extra },
  children,
})
const txt = (value: string): HNode => ({ type: 'text', value })

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section'

/**
 * Maps markdown output onto the design system:
 * - h1/h2 become numbered section headings (SectionHeading) and feed the TOC
 * - tables get a scroll wrapper (StatusTable look)
 * - code figures get a filename / language header (CodeBlock look)
 */
const rehypeXxd = (toc: TocItem[]) => () => (tree: HNode) => {
  const used = new Map<string, number>()

  const walk = (node: HNode) => {
    const kids = node.children
    if (!kids) return
    for (let i = 0; i < kids.length; i++) {
      const c = kids[i]
      if (c.type !== 'element') continue

      if (c.tagName === 'h1' || c.tagName === 'h2') {
        const label = textOf(c).trim().replace(/[:.]\s*$/, '').replace(/^\d+\.\s*/, '')
        const base = slugify(label)
        const seen = used.get(base) ?? 0
        used.set(base, seen + 1)
        const id = seen ? `${base}-${seen + 1}` : base
        const number = String(toc.length + 1).padStart(2, '0')
        toc.push({ id, number, label: label.toLowerCase() })
        kids[i] = el('h2', 'ds-section', [
          el('span', 'ds-section__num', [txt(number)]),
          el('span', 'ds-section__text', c.children ?? []),
        ], { id })
        continue
      }

      if (c.tagName === 'table') {
        kids[i] = el('div', 'ds-table', [c])
        continue
      }

      if (c.tagName === 'figure' && hasProp(c, 'data-rehype-pretty-code-figure')) {
        const children = c.children ?? []
        const caption = children.find(k => k.tagName === 'figcaption')
        const pre = children.find(k => k.tagName === 'pre')
        const lang = String(prop(pre, 'data-language') ?? '')
        const showLang = lang && !['plaintext', 'text', 'txt', 'plain'].includes(lang)
        const rest = children.filter(k => k !== caption)
        if (caption || showLang) {
          const head = el('div', 'ds-code__head', [
            el('span', 'ds-code__file', caption ? caption.children ?? [] : []),
            el('span', 'ds-code__lang', showLang ? [txt(lang)] : []),
          ])
          c.children = [head, ...rest]
        }
        continue
      }

      walk(c)
    }
  }

  walk(tree)
}

const processor = (toc: TocItem[]) =>
  unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypePrettyCode, {
      theme: lwlxTheme as unknown as BundledTheme,
      defaultLang: 'plaintext',
      keepBackground: false,
    })
    .use(rehypeXxd(toc))
    .use(rehypeStringify)

/**
 * Render a post body to HTML and collect its table of contents.
 */
export async function renderPost(markdown: string): Promise<{ html: string; toc: TocItem[] }> {
  const toc: TocItem[] = []
  const result = await processor(toc).process(markdown)
  return { html: String(result), toc }
}

/**
 * Process markdown content into HTML (used by the RSS feed).
 */
export async function markdownToHtml(markdown: string): Promise<string> {
  return (await renderPost(markdown)).html
}
