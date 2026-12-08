import Link from 'next/link'
import {formatDate} from '@/lib/format'
import type {PostCard as PostCardData} from '@/sanity/lib/queries'
import {SanityImage} from './SanityImage'

export function PostCard({post}: {post: PostCardData}) {
  return (
    <article className="card">
      <Link href={`/blog/${post.slug}`} className="card-link">
        {post.coverImage && (
          <SanityImage image={post.coverImage} width={600} sizes="(max-width: 700px) 100vw, 400px" />
        )}
        <h3>{post.title}</h3>
      </Link>
      <p className="meta">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        {post.categories.length > 0 && <> · {post.categories.map((c) => c.title).join(', ')}</>}
      </p>
      {post.excerpt && <p>{post.excerpt}</p>}
    </article>
  )
}

export function PostGrid({posts, emptyText = 'No articles yet.'}: {posts: PostCardData[]; emptyText?: string}) {
  if (posts.length === 0) return <p className="muted">{emptyText}</p>
  return (
    <div className="grid">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  )
}
