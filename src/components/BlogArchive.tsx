'use client'

import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {useMemo} from 'react'
import type {Category, PostCard} from '@/sanity/lib/queries'
import {PostGrid} from './PostCard'

/**
 * Searchable, filterable list of all articles. Filtering happens in the browser,
 * and the search term and category are kept in the URL (/blog?q=…&category=…) so results can be shared.
 */
export function BlogArchive({posts, categories}: {posts: PostCard[]; categories: Category[]}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? ''

  function update(key: 'q' | 'category', value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, {scroll: false})
  }

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
    return posts.filter((post) => {
      if (category && !post.categories.some((c) => c.slug === category)) return false
      if (terms.length === 0) return true
      const haystack = [post.title, post.excerpt, ...post.categories.map((c) => c.title)]
        .join(' ')
        .toLowerCase()
      return terms.every((t) => haystack.includes(t))
    })
  }, [posts, query, category])

  return (
    <>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Search
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search articles"
            onChange={(e) => update('q', e.target.value)}
          />
        </label>
        {categories.length > 0 && (
          <label>
            Category
            <select name="category" value={category} onChange={(e) => update('category', e.target.value)}>
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
        )}
      </form>
      <p className="meta" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
      </p>
      <PostGrid posts={filtered} emptyText={posts.length ? 'No articles match your search.' : 'No articles yet.'} />
    </>
  )
}
