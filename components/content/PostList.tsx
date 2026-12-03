'use client'

import React from 'react'
import { PostRow } from './PostRow'
import { GutterRow } from '../layout/GutterRow'
import { Kbd } from '../inline'
import type { PostView } from '../../lib/post-format'

const PAGE = 6

export type PostListRow = PostView & { offset: string }

/**
 * Post index rows with the "-- more --" pager (click, or press space).
 * Hidden rows stay in the HTML so crawlers still see every link.
 */
export function PostList({ rows, moreOffset }: { rows: PostListRow[]; moreOffset: string }) {
  const [expanded, setExpanded] = React.useState(false)
  const rest = rows.slice(PAGE)

  React.useEffect(() => {
    if (expanded) return
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(t.tagName))) return
      e.preventDefault()
      setExpanded(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [expanded])

  return (
    <>
      {rows.map((r, i) => (
        <PostRow
          key={r.slug}
          offset={r.offset}
          index={r.index}
          title={r.title}
          tags={r.tags}
          date={r.dateShort}
          badge={r.badge}
          redacted={r.redacted}
          href={r.href}
          hidden={!expanded && i >= PAGE}
        />
      ))}
      {!expanded && rest.length > 0 && (
        <GutterRow offset={moreOffset} onClick={() => setExpanded(true)}>
          <span className='ds-meta' style={{ fontSize: 13 }}>
            -- more --{' '}
            <span style={{ color: 'var(--text-heading)' }}>
              ({rest[0].index} – {rest[rest.length - 1].index})
            </span>{' '}
            · press <Kbd>space</Kbd> for next page
          </span>
        </GutterRow>
      )}
    </>
  )
}
