import {sanityFetch} from './fetch'
import {
  ABOUT_QUERY,
  CATEGORIES_QUERY,
  LATEST_POSTS_QUERY,
  LEGAL_PAGE_QUERY,
  POST_QUERY,
  POST_SLUGS_QUERY,
  POSTS_QUERY,
  RELATED_BY_CATEGORY_QUERY,
  SITE_SETTINGS_QUERY,
  type AboutPage,
  type Category,
  type LegalPage,
  type Post,
  type PostCard,
  type SiteSettings,
} from './queries'

export const getSiteSettings = () => sanityFetch<SiteSettings>(SITE_SETTINGS_QUERY, {}, {})

export const getAllPosts = () => sanityFetch<PostCard[]>(POSTS_QUERY, {}, [])

export const getLatestPosts = (limit: number) =>
  sanityFetch<PostCard[]>(LATEST_POSTS_QUERY, {limit}, [])

export const getCategories = () => sanityFetch<Category[]>(CATEGORIES_QUERY, {}, [])

/** Slugs to prerender at build time; others render on first visit. */
export const getPostSlugs = () => sanityFetch<string[]>(POST_SLUGS_QUERY, {}, [])

export async function getPost(slug: string): Promise<Post | null> {
  const post = await sanityFetch<Post | null>(POST_QUERY, {slug}, null)
  if (!post) return null

  if (post.relatedPosts.length === 0 && post.categories.length > 0) {
    post.relatedPosts = await sanityFetch<PostCard[]>(
      RELATED_BY_CATEGORY_QUERY,
      {id: post._id, categoryIds: post.categories.map((c) => c._id)},
      [],
    )
  }
  return post
}

export const getAboutPage = () => sanityFetch<AboutPage>(ABOUT_QUERY, {}, {})

export const getLegalPage = (id: 'impressum' | 'datenschutz') =>
  sanityFetch<LegalPage>(LEGAL_PAGE_QUERY, {id}, {})
