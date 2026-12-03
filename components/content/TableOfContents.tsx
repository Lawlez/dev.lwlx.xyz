'use client'

import React from 'react'
import type { TocItem } from '../../lib/markdown'

/**
 * Article TOC with scroll-spy. Renders two grid cells for the article layout:
 * the sticky 220px column (desktop) and the sticky one-line `[+]` disclosure (mobile).
 */
export function TableOfContents({ items, title = '// contents' }: { items: TocItem[]; title?: string }) {
  const [active, setActive] = React.useState(0)
  const foldRef = React.useRef<HTMLDetailsElement>(null)

  React.useEffect(() => {
    const els = items.map(it => document.getElementById(it.id))
    const onScroll = () => {
      let cur = 0
      els.forEach((el, n) => {
        if (el && el.getBoundingClientRect().top < 140) cur = n
      })
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [items])

  if (items.length === 0) return <aside className='ds-article__toc' />

  const jump = (e: React.MouseEvent, i: number) => {
    const el = document.getElementById(items[i].id)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${items[i].id}`)
    setActive(i)
    if (foldRef.current) foldRef.current.open = false
  }

  const list = () =>
    items.map((it, i) => (
      <a
        key={it.id}
        href={`#${it.id}`}
        onClick={e => jump(e, i)}
        className={`ds-toc__item${i === active ? ' ds-toc__item--active' : ''}`}
        aria-current={i === active ? 'location' : undefined}
      >
        <span className='ds-toc__num'>{it.number}</span> {it.label}
      </a>
    ))

  const current = items[active] ?? items[0]

  return (
    <>
      <aside className='ds-article__toc'>
        <div className='ds-article__toc-inner'>
          <nav className='ds-toc' aria-label='Contents'>
            <span className='ds-toc__title'>{title}</span>
            {list()}
          </nav>
        </div>
      </aside>
      <div className='ds-article__tocbar'>
        <div />
        <div>
          <details ref={foldRef} className='ds-toc ds-toc-fold'>
            <summary>
              <span className='ds-toc-fold__current'>
                <span className='ds-toc__num'>{title}</span> · <span className='ds-signal'>{current.number}</span>{' '}
                <span style={{ color: 'var(--text-heading)' }}>{current.label}</span>
              </span>
              <span className='ds-toc-fold__toggle' aria-hidden='true' />
            </summary>
            <nav className='ds-toc-fold__list' aria-label='Contents'>
              {list()}
            </nav>
          </details>
        </div>
      </div>
    </>
  )
}
