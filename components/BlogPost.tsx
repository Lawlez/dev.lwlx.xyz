import React from 'react'
import Link from 'next/link'
import { Markdown } from './Markdown'
import { PostData } from '../loader'
import Image from './atoms/Image'
import { TopBar } from './layout/TopBar'
import { Footer } from './layout/Footer'
import { Offsets } from './layout/GutterRow'
import { TableOfContents } from './content/TableOfContents'
import { Redacted, withRedactions } from './inline'
import { PostView, splitDisplay } from '../lib/post-format'
import type { TocItem } from '../lib/markdown'

const validImagePath = (p?: string | null): p is string => !!p && p.trim() !== '/'

const NavLink = ({ post, dir }: { post?: PostView; dir: '←' | '→' }) => {
  if (!post) return null
  const title = post.redacted ? <Redacted dim>{post.title}</Redacted> : post.title
  return (
    <Link href={post.href}>
      {dir === '←' ? (
        <>
          ← {post.index} {title}
        </>
      ) : (
        <>
          {post.index} {title} →
        </>
      )}
    </Link>
  )
}

/** Article screen: xxd header, display title, fig.0 banner, sticky TOC, numbered sections, prev/next EOF footer. */
export const BlogPost: React.FC<{
  post: PostData
  view: PostView
  contentHtml: string
  toc: TocItem[]
  prev?: PostView
  next?: PostView
}> = ({ post, view, contentHtml, toc, prev, next }) => {
  const { display, accent, rest } = splitDisplay(view.title, view.index, post.display)
  const banner = validImagePath(post.bannerPhoto) ? post.bannerPhoto : '/default'
  const author = `lwlx · @${post.authorTwitter || '0x0000005'}`

  return (
    <>
      <TopBar
        offset={'0x00' + view.index.slice(2)}
        path={`/blog/${view.slug}`}
        items={[
          { label: '← index', href: '/' },
          { label: 'github ↗', href: 'https://github.com/Lawlez' },
          { label: 'twitter ↗', href: 'https://twitter.com/0x0000005' },
        ]}
      />
      <main>
        <article>
          <header className='ds-row'>
            <div className='ds-row__gutter ds-article-gutter'>
              <Offsets values={['00000000', '00000010', '00000020', '00000030', '00000040']} />
            </div>
            <div className='ds-article-head'>
              <div className='ds-article-head__meta'>
                <span className='ds-signal'>{view.index}</span>
                <span>{view.kind}</span>
                <time dateTime={new Date(post.datePublished).toISOString()}>{view.dateLong}</time>
                <span>{author}</span>
                <span>{view.tags.join(' / ')}</span>
              </div>
              <div
                className='ds-article-head__display'
                aria-hidden='true'
                // hex index fallback keeps its lowercase "0x"
                style={display === view.index ? { textTransform: 'none' } : undefined}
              >
                {display}
                <span className='ds-signal'>{accent}</span>
              </div>
              <h1 className='ds-article-head__title'>
                {rest}
                {view.badge && <span className='ds-badge' style={{ marginLeft: 12, fontSize: 14 }}>{view.badge}</span>}
              </h1>
              {view.subtitle && <p className='ds-article-head__lede'>{withRedactions(view.subtitle)}</p>}
            </div>
          </header>

          <div className='ds-row'>
            <div className='ds-row__gutter' style={{ '--ds-gutter-pad': '16px 16px 0 0' } as React.CSSProperties}>
              fig.0
            </div>
            <Image
              src={banner}
              alt=''
              priority
              width={1200}
              height={420}
              className='ds-banner'
              style={{ height: 'var(--banner-h)', objectFit: 'cover' }}
            />
          </div>

          <div className='ds-article'>
            <div className='ds-article__gutter' />
            <TableOfContents items={toc} />
            <div className='ds-article__prose'>
              <Markdown html={contentHtml} />
            </div>
            <div />
          </div>
        </article>
      </main>
      <Footer borderTop left={<NavLink post={prev} dir='←' />} right={<NavLink post={next} dir='→' />} />
    </>
  )
}
