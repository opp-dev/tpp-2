import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {Suspense} from 'react'
import {PostGrid} from '@/components/PostCard'
import {RichText} from '@/components/RichText'
import {SanityImage} from '@/components/SanityImage'
import {formatDate} from '@/lib/format'
import {getPost, getPostSlugs} from '@/sanity/lib/data'

// Cache Components needs at least one param at build time; used only while Sanity has no articles.
const PLACEHOLDER = '__placeholder__'

/** Prerenders the newest articles at build time. Older or new ones render on first visit and are then cached. */
export async function generateStaticParams() {
  const slugs = await getPostSlugs()
  return slugs.length ? slugs.map((slug) => ({slug})) : [{slug: PLACEHOLDER}]
}

export async function generateMetadata({params}: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  'use cache'
  const {slug} = await params
  const post = slug === PLACEHOLDER ? null : await getPost(slug)
  if (!post) return {title: 'Article not found'}

  const image = post.coverImage?.asset?.url
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {canonical: `/blog/${post.slug}`},
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      images: image ? [{url: `${image}?w=1200&h=630&fit=crop`, width: 1200, height: 630}] : undefined,
    },
  }
}

async function Article({params}: Pick<PageProps<'/blog/[slug]'>, 'params'>) {
  const {slug} = await params
  const post = slug === PLACEHOLDER ? null : await getPost(slug)
  if (!post) notFound()

  return (
    <>
      <article className="article">
        <header>
          <p className="meta">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </p>
          <h1>{post.title}</h1>
          {post.excerpt && <p className="lead">{post.excerpt}</p>}
          {post.categories.length > 0 && (
            <ul className="tags" aria-label="Categories">
              {post.categories.map((c) => (
                <li key={c._id}>
                  <Link href={`/blog?category=${c.slug}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
          )}
        </header>

        <SanityImage
          image={post.coverImage}
          width={1200}
          sizes="(max-width: 720px) 100vw, 720px"
          preload
          className="cover"
        />

        <RichText value={post.body} />
      </article>

      {post.relatedPosts.length > 0 && (
        <aside aria-labelledby="related" className="related">
          <h2 id="related">Related articles</h2>
          <PostGrid posts={post.relatedPosts} />
        </aside>
      )}
    </>
  )
}

export default function ArticlePage({params}: PageProps<'/blog/[slug]'>) {
  return (
    <Suspense fallback={<p className="muted">Loading article…</p>}>
      <Article params={params} />
    </Suspense>
  )
}
