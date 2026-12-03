import React from 'react'
import { GutterRow } from '../layout/GutterRow'
import { Badge, Redacted, TagPath } from '../inline'

/** Index-list row: hex index · condensed uppercase title · slash-joined tags · short date. */
export function PostRow({
  offset,
  index,
  title,
  tags,
  date,
  badge,
  redacted = false,
  href,
  hidden,
}: {
  offset: string
  index: string
  title: string
  tags: string[] | string
  date: string
  badge?: string
  redacted?: boolean
  href?: string
  hidden?: boolean
}) {
  return (
    <GutterRow offset={offset} hover={!redacted} dim={redacted} href={href} hidden={hidden}>
      <div className='ds-postrow'>
        <span className='ds-postrow__idx'>{index}</span>
        <h3 className='ds-postrow__title'>
          {redacted ? (
            <Redacted dim title>
              {title}
            </Redacted>
          ) : (
            title
          )}
          {badge && (
            <>
              {' '}
              <Badge>{badge}</Badge>
            </>
          )}
        </h3>
        <TagPath className='ds-postrow__tags' tags={redacted ? ['off-topic', 'hover to declassify'] : tags} />
        <span className='ds-meta ds-postrow__date'>{date}</span>
      </div>
    </GutterRow>
  )
}
