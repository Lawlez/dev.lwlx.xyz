import React from 'react'
import Link from 'next/link'

/** Inline redaction that declassifies on hover / focus. Use once per hero or lede. */
export function Redacted({
  children,
  dim = false,
  title = false,
}: {
  children: React.ReactNode
  /** darker bar for dimmed (off-topic) rows */
  dim?: boolean
  /** reveal in heading colour instead of signal pink (post titles) */
  title?: boolean
}) {
  const cls = ['ds-redacted', dim && 'ds-redacted--dim', title && 'ds-redacted--title'].filter(Boolean).join(' ')
  return (
    // title redactions sit inside row links, so only standalone ones take focus
    <span className={cls} tabIndex={title ? undefined : 0}>
      {children}
    </span>
  )
}

/** Turns `||secret||` markers in frontmatter text into <Redacted> spans. */
export function withRedactions(text: string): React.ReactNode {
  const parts = text.split(/\|\|(.+?)\|\|/)
  if (parts.length === 1) return text
  return parts.map((p, i) => (i % 2 ? <Redacted key={i}>{p}</Redacted> : <React.Fragment key={i}>{p}</React.Fragment>))
}

/** Outlined uppercase mono chip; inherits colour. */
export function Badge({ children }: { children: React.ReactNode }) {
  return <span className='ds-badge'>{children}</span>
}

/** Key hint. */
export function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className='ds-kbd'>{children}</kbd>
}

/** Identifiers, filenames and commands inside prose. */
export function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className='ds-code-inline'>{children}</code>
}

/** Post tags as a path, never pills. */
export function TagPath({ tags, separator = ' / ', className = '' }: { tags: string[] | string; separator?: string; className?: string }) {
  return <span className={`ds-meta ${className}`.trim()}>{(Array.isArray(tags) ? tags : [tags]).join(separator)}</span>
}

/** Square mono button for the rare explicit action. Prefer plain text links. */
export function Button({
  children,
  variant = 'outline',
  href,
  onClick,
  disabled = false,
}: {
  children: React.ReactNode
  variant?: 'outline' | 'signal' | 'ghost'
  href?: string
  onClick?: () => void
  disabled?: boolean
}) {
  const cls = `ds-button${variant === 'outline' ? '' : ` ds-button--${variant}`}`
  if (href && !disabled) {
    return /^https?:/.test(href) ? (
      <a className={cls} href={href} target='_blank' rel='noopener noreferrer'>
        {children}
      </a>
    ) : (
      <Link className={cls} href={href}>
        {children}
      </Link>
    )
  }
  return (
    <button type='button' className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
