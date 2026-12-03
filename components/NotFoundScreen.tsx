'use client'

import React from 'react'
import { TopBar } from './layout/TopBar'
import { GutterRow } from './layout/GutterRow'
import { SiteFooter } from './layout/Footer'
import { Button, Redacted } from './inline'

/** 404 page: `0x194` (404 in hex) with a hex dump of the requested path. */
export function NotFoundScreen() {
  // The static 404.html is shared by every unknown URL, so read the path on the client
  const [path, setPath] = React.useState('/')
  React.useEffect(() => setPath(window.location.pathname), [])
  const hex = Array.from(path)
    .map(c => c.charCodeAt(0).toString(16).padStart(2, '0'))
    .join(' ')

  return (
    <>
      <TopBar
        offset='0x0194'
        path={path}
        items={[
          { label: '← index', href: '/' },
          { label: 'github ↗', href: 'https://github.com/Lawlez' },
          { label: 'twitter ↗', href: 'https://twitter.com/0x0000005' },
        ]}
      />
      <main>
        <GutterRow
          offset={['00000000', '00000010', '00000020', '00000030']}
          gutterLineHeight={2.2}
          gutterPad='32px 16px 32px 0'
          pad='32px 40px 40px 20px'
        >
          <div className='ds-404'>
            <div className='ds-meta'>
              HTTP/1.1 <span className='ds-signal'>404</span> Not Found
            </div>
            <h1 className='ds-404__code'>
              0x194<span className='ds-signal'>.</span>
            </h1>
            <p className='ds-404__lede'>
              Nothing at this offset. Either the post moved, or it was <Redacted>never declassified</Redacted>.
            </p>
            <div className='ds-404__hex'>
              {hex}
              <br />
              <span style={{ color: 'var(--text-meta)' }}>{path}</span>
            </div>
            <div>
              <Button href='/'>← cd /</Button>
            </div>
          </div>
        </GutterRow>
      </main>
      <SiteFooter />
    </>
  )
}
