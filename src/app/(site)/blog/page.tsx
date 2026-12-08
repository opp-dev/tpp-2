import type {Metadata} from 'next'
import {Suspense} from 'react'
import {BlogArchive} from '@/components/BlogArchive'
import {PostGrid} from '@/components/PostCard'
import {getAllPosts, getCategories} from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'All articles from The Product Papers.',
}

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getAllPosts(), getCategories()])

  return (
    <>
      <h1>Blog</h1>
      {/* The fallback is the full, unfiltered list, so the page works before JavaScript loads. */}
      <Suspense fallback={<PostGrid posts={posts} />}>
        <BlogArchive posts={posts} categories={categories} />
      </Suspense>
    </>
  )
}
