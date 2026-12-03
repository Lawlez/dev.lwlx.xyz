import React from 'react'
import { Offsets } from './GutterRow'

const DEFAULT_OFFSETS = ['00000010', '00000020', '00000030', '00000040', '00000050', '00000060', '00000070']

/** Homepage masthead: giant condensed title, intro (often with a <Redacted> phrase) and the tagline as hex. */
export function Hero({
  lines = ['Dev/Sec', 'Ops'],
  accent = '.',
  intro,
  hex,
  hexLabel,
  offsets = DEFAULT_OFFSETS,
}: {
  lines?: string[]
  accent?: string
  intro?: React.ReactNode
  hex?: string
  hexLabel?: string
  offsets?: string[]
}) {
  return (
    <section className='ds-hero'>
      <div className='ds-hero__gutter'>
        <Offsets values={offsets} />
      </div>
      <div className='ds-hero__body'>
        <h1 className='ds-hero__title'>
          {lines.map((l, i) => (
            <React.Fragment key={i}>
              {i > 0 && <br />}
              {l}
              {i === 0 && accent && <span className='ds-signal'>{accent}</span>}
            </React.Fragment>
          ))}
        </h1>
        <div className='ds-hero__side'>
          {intro && <p className='ds-hero__intro'>{intro}</p>}
          {hex && (
            <div className='ds-hero__hex'>
              {hex}
              <br />
              <span className='ds-hero__hexlabel'>{hexLabel}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
