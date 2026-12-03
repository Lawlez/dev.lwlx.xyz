import { Metadata } from 'next'
import { BlogPost } from '../../../components/BlogPost'
import { loadPost, getBlogSlugs, loadBlogPosts } from '../../../loader'
import { renderPost } from '../../../lib/markdown'
import { parseTitle, slugOf, toPostView } from '../../../lib/post-format'
import { globals } from '../../../globals'

/** Check if an image path is actually valid (not empty, not just '/') */
const validImagePath = (p?: string | null): p is string =>
  !!p && p.trim() !== '/'

type Props = {
  params: Promise<{ slug: string }>
}

// Only the generated slugs exist; anything else renders not-found instead of a 500
export const dynamicParams = false

/**
 * Generate static params for all blog posts at build time.
 * Replaces the old getStaticPaths from the Pages Router.
 */
export function generateStaticParams() {
  const slugs = getBlogSlugs()
  return slugs.map(slug => ({ slug }))
}

/**
 * Generate dynamic SEO metadata for each blog post.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = loadPost(`blog/${slug}.md`)
  const { title } = parseTitle(post.title)

  return {
    title: post.subtitle ? `${title} — ${post.subtitle}` : title,
    description: post.description || undefined,
    openGraph: {
      title,
      description: post.description || undefined,
      url: `${globals.url}/blog/${slug}`,
      siteName: globals.siteName,
      images: validImagePath(post.bannerPhoto)
        ? [`${globals.url}${post.bannerPhoto}.webp`]
        : undefined,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: post.description || undefined,
      site: globals.twitterHandle,
      creator: globals.twitterHandle,
      images: validImagePath(post.bannerPhoto)
        ? [`${globals.url}${post.bannerPhoto}.webp`]
        : undefined,
    },
    alternates: {
      canonical: post.canonicalUrl || `${globals.url}/blog/${slug}`,
    },
  }
}

/**
 * Blog post page — Server Component.
 * Loads the markdown file, renders it through the unified pipeline
 * and places it in the article layout with hex index and prev/next links.
 */
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = loadPost(`blog/${slug}.md`)
  const { html, toc } = await renderPost(post.content)

  // Position in the published index (newest first); unpublished posts get 0x00
  const posts = loadBlogPosts()
  const total = posts.length
  const i = posts.findIndex(p => slugOf(p) === slug)
  const view = toPostView(post, i >= 0 ? i : total, total)
  const prev = i > 0 ? toPostView(posts[i - 1], i - 1, total) : undefined
  const next = i >= 0 && i < total - 1 ? toPostView(posts[i + 1], i + 1, total) : undefined

  return <BlogPost post={post} view={view} contentHtml={html} toc={toc} prev={prev} next={next} />
}
