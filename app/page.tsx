import { loadBlogPosts } from '../loader'
import { globals } from '../globals'
import { TopBar } from '../components/layout/TopBar'
import { Hero } from '../components/layout/Hero'
import { SiteFooter } from '../components/layout/Footer'
import { FeaturedPost } from '../components/content/FeaturedPost'
import { PostList } from '../components/content/PostList'
import { Redacted } from '../components/inline'
import { toHexBytes, toOffset, toPostView } from '../lib/post-format'

const chunk = <T,>(arr: T[], n: number) =>
  Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n))

export default function Home() {
  const posts = loadBlogPosts()
  const total = posts.length
  const views = posts.map((p, i) => toPostView(p, i, total))
  const [latest, ...rest] = views
  const payload = posts[0]?.payload || latest?.slug.slice(0, 14) || ''
  const tagline = 'dev/sec/ops blog'

  return (
    <>
      <TopBar
        items={[
          { label: 'CH / ZRH' },
          { label: `v${globals.version}` },
          { label: 'github ↗', href: 'https://github.com/Lawlez' },
          { label: 'twitter ↗', href: 'https://twitter.com/0x0000005' },
        ]}
      />
      <main>
        <Hero
          intro={
            <>
              Writeups, cheatsheets and research from someone paid to <Redacted>break your login form</Redacted>. And the
              occasional code project.
            </>
          }
          hex={toHexBytes(tagline, 2).join(' ')}
          hexLabel={tagline}
        />
        {latest && (
          <FeaturedPost
            offset={toOffset(8)}
            index={latest.index}
            date={latest.dateLong}
            title={latest.title}
            subtitle={latest.subtitle}
            hex={chunk(toHexBytes(payload), 7).map(l => l.join(' '))}
            payload={payload}
            href={latest.href}
          />
        )}
        <PostList
          rows={rest.map((v, i) => ({ ...v, offset: toOffset(9 + i) }))}
          moreOffset={toOffset(9 + Math.min(6, rest.length))}
        />
      </main>
      <SiteFooter />
    </>
  )
}
