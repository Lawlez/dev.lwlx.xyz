import React from 'react'
import Link from 'next/link'

export type TopBarItem = { label: string; href?: string }

/**
 * Header bar: a shell prompt (`$ xxd dev.lwlx.xyz`) with meta and links on the 6-column grid.
 * Outbound links carry a trailing `↗`, back links a leading `←`.
 */
export function TopBar({
  offset = '0x0000',
  host = 'dev.lwlx.xyz',
  path,
  items = [],
}: {
  offset?: string
  host?: string
  path?: string
  items?: TopBarItem[]
}) {
  const short = offset.replace(/^0x00/, '0x')
  return (
    <header className='ds-topbar'>
      <span className='ds-topbar__off'>
        <span className='ds-off-l'>{offset}</span>
        <span className='ds-off-s'>{short}</span>
      </span>
      <div className='ds-topbar__body'>
        <span className={`ds-topbar__prompt${path ? ' ds-topbar__prompt--path' : ''}`}>
          ${' '}xxd{' '}
          {path ? (
            <>
              <Link href='/' style={{ color: 'inherit' }}>
                {host}
              </Link>
              <span className='ds-signal'>{path}</span>
            </>
          ) : (
            <span className='ds-signal'>{host}</span>
          )}
        </span>
        {items.map((it, i) =>
          !it.href ? (
            <span key={i} className='ds-topbar__item'>
              {it.label}
            </span>
          ) : /^https?:/.test(it.href) ? (
            <a key={i} className='ds-topbar__item' href={it.href} target='_blank' rel='noopener noreferrer'>
              {it.label}
            </a>
          ) : (
            <Link key={i} className='ds-topbar__item' href={it.href}>
              {it.label}
            </Link>
          ),
        )}
      </div>
    </header>
  )
}
