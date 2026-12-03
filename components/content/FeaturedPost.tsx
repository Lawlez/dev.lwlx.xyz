import React from 'react'
import { GutterRow } from '../layout/GutterRow'

/** The "latest" band at the top of the index list. */
export function FeaturedPost({
  offset,
  index,
  label = 'latest',
  date,
  title,
  subtitle,
  hex = [],
  payload,
  href,
}: {
  offset: string
  index: string
  label?: string
  date: string
  title: string
  subtitle?: string
  /** hex dump lines shown above the payload */
  hex?: string[]
  payload?: string
  href?: string
}) {
  return (
    <GutterRow offset={offset} hover href={href} gutterPad='28px 16px 28px 0' pad='28px 40px 32px 20px'>
      <div className='ds-featured'>
        <span className='ds-featured__idx'>{index}</span>
        <div>
          <div className='ds-featured__label'>
            {label} ─ {date}
          </div>
          <h2 className='ds-featured__title'>{title}</h2>
          {subtitle && <div className='ds-featured__sub'>{subtitle}</div>}
        </div>
        <div className='ds-featured__hex'>
          {hex.map((l, i) => (
            <React.Fragment key={i}>
              {l}
              <br />
            </React.Fragment>
          ))}
          <span className='ds-featured__payload'>{payload}</span>
        </div>
      </div>
    </GutterRow>
  )
}
