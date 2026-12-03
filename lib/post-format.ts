import type { PostData } from '../loader'

/** Display-ready view of a post, as used by the xxd design system. */
export type PostView = {
  slug: string
  href: string
  index: string
  title: string
  subtitle?: string
  badge?: string
  tags: string[]
  kind: string
  dateShort: string
  dateLong: string
  redacted: boolean
}

/** 21 -> "0x15" */
export const toHexIndex = (n: number) => '0x' + Math.max(n, 0).toString(16).padStart(2, '0')

/** Row number -> 8-digit xxd offset, e.g. 8 -> "00000080" */
export const toOffset = (n: number) => (n * 16).toString(16).padStart(8, '0')

/** Swiss date: DD.MM.YY (lists) or DD.MM.YYYY (headers). */
export const formatDate = (ts: number, long = false) => {
  const d = new Date(ts)
  const dd = String(d.getUTCDate()).padStart(2, '0')
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0')
  const yyyy = String(d.getUTCFullYear())
  return `${dd}.${mm}.${long ? yyyy : yyyy.slice(2)}`
}

/** Hex dump of a string, grouped by `group` bytes. */
export const toHexBytes = (text: string, group = 1) => {
  const bytes = Array.from(new TextEncoder().encode(text)).map(b => b.toString(16).padStart(2, '0'))
  const out: string[] = []
  for (let i = 0; i < bytes.length; i += group) out.push(bytes.slice(i, i + group).join(''))
  return out
}

/**
 * Split a raw title into a clean title and an optional difficulty badge.
 * "HTB write up for the Black Hole[EASY] challenge" -> { title: "HTB write up for the Black Hole challenge", badge: "EASY" }
 */
export const parseTitle = (raw: string, badge?: string) => {
  const m = raw.match(/\s*\[([^\]]+)\]/)
  const title = raw
    .replace(/\s*\[[^\]]+\]/, '')
    .replace(/\s+/g, ' ')
    .replace(/[:.;]\s*$/, '')
    .trim()
  return { title, badge: (badge || m?.[1])?.toUpperCase() }
}

const kindFromTags = (tags: string[]) => {
  if (tags.includes('writeup')) return 'writeup'
  if (tags.includes('research')) return 'research'
  if (tags.includes('cheatsheet')) return 'cheatsheet'
  if (tags.includes('guides')) return 'guide'
  return 'post'
}

export const slugOf = (post: PostData) => post.path.replace(/^blog\//, '')

/** Build the view for a post at position `i` (newest first) in a list of `total` posts. */
export const toPostView = (post: PostData, i: number, total: number): PostView => {
  const tags = (post.tags || []).map(t => t.toLowerCase())
  const { title, badge } = parseTitle(post.title, post.badge)
  const slug = slugOf(post)
  return {
    slug,
    href: `/blog/${slug}/`,
    index: toHexIndex(total - i),
    title,
    subtitle: post.subtitle || undefined,
    badge,
    tags: tags.slice(0, 3),
    kind: post.kind || kindFromTags(tags),
    dateShort: formatDate(post.datePublished),
    dateLong: formatDate(post.datePublished, true),
    redacted: !!post.redacted,
  }
}

/**
 * Split a title into the big display word and the remaining title.
 * "privat1: Evaluating ..." -> { display: "privat1", accent: ":", rest: "Evaluating ..." }
 */
export const splitDisplay = (title: string, index: string, display?: string) => {
  if (display) return { display, accent: '.', rest: title }
  const m = title.match(/^([^:]{1,12}):\s*(.+)$/)
  if (m) return { display: m[1], accent: ':', rest: m[2] }
  return { display: index, accent: ':', rest: title }
}
