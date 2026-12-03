import React from 'react'

/** EOF footer row: the last band on every page. */
export function Footer({
  label = 'EOF',
  left,
  right,
  borderTop = false,
}: {
  label?: string
  left?: React.ReactNode
  right?: React.ReactNode
  borderTop?: boolean
}) {
  return (
    <footer className={`ds-footer${borderTop ? ' ds-footer--top' : ''}`}>
      <div className='ds-footer__label'>{label}</div>
      <div className='ds-footer__body'>
        <span>{left}</span>
        <span>{right}</span>
      </div>
    </footer>
  )
}

/** Default site footer used on index and 404. */
export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <Footer
      left={`© lwlx. ${year} — open source security & dev blog`}
      right={
        <>
          <a href='https://twitter.com/0x0000005' target='_blank' rel='noopener noreferrer'>
            @0x0000005
          </a>
          {' · '}
          <a href='https://github.com/Lawlez' target='_blank' rel='noopener noreferrer'>
            github.com/Lawlez
          </a>
          {' · '}
          <a href='/rss.xml'>rss</a>
        </>
      }
    />
  )
}
