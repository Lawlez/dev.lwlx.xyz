import React from 'react'
import Link from 'next/link'

const isOffset = (o: string) => /^[0-9a-f]{8}$/i.test(o)

/** Gutter lines; 8-digit offsets shorten to 4 digits on mobile. */
export function Offsets({ values }: { values?: string | string[] }) {
  if (values === undefined) return null
  const list = Array.isArray(values) ? values : [values]
  return (
    <>
      {list.map((v, i) => (
        <span key={i} className='ds-line'>
          {isOffset(v) ? (
            <>
              <span className='ds-off-l'>{v}</span>
              <span className='ds-off-s'>{v.slice(-4)}</span>
            </>
          ) : (
            v
          )}
        </span>
      ))}
    </>
  )
}

type GutterRowProps = {
  offset?: string | string[]
  children: React.ReactNode
  /** blue highlighter fill + white text on hover */
  hover?: boolean
  /** whole row in --text-dim */
  dim?: boolean
  href?: string
  onClick?: () => void
  gutterPad?: string
  pad?: string
  gutterLineHeight?: number
  borderBottom?: boolean
  hidden?: boolean
  className?: string
}

/** Row primitive with the 96px hex-offset gutter. Wrap every full-width band of a page in one. */
export function GutterRow({
  offset,
  children,
  hover = false,
  dim = false,
  href,
  onClick,
  gutterPad,
  pad,
  gutterLineHeight,
  borderBottom = true,
  hidden,
  className,
}: GutterRowProps) {
  const cls = [
    'ds-row',
    hover && 'ds-row--hover',
    dim && 'ds-row--dim',
    !borderBottom && 'ds-row--noborder',
    (href || onClick) && 'ds-row--link',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const vars = {
    ...(gutterPad ? { '--ds-gutter-pad': gutterPad } : {}),
    ...(pad ? { '--ds-row-pad': pad } : {}),
    ...(gutterLineHeight ? { '--ds-gutter-lh': String(gutterLineHeight) } : {}),
  } as React.CSSProperties

  const inner = (
    <>
      <div className='ds-row__gutter'>
        <Offsets values={offset} />
      </div>
      <div className='ds-row__body'>{children}</div>
    </>
  )

  if (href) {
    return (
      <Link href={href} className={cls} style={vars} hidden={hidden}>
        {inner}
      </Link>
    )
  }
  if (onClick) {
    return (
      <div
        role='button'
        tabIndex={0}
        className={cls}
        style={vars}
        hidden={hidden}
        onClick={onClick}
        onKeyDown={e => {
          if (e.key === 'Enter') onClick()
        }}
      >
        {inner}
      </div>
    )
  }
  return (
    <div className={cls} style={vars} hidden={hidden}>
      {inner}
    </div>
  )
}
