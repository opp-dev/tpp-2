import {defineQuery} from 'next-sanity'
import type {PortableTextBlock} from '@portabletext/react'

// ---------- Types ----------

export type SanityImage = {
  _type: 'image'
  alt?: string
  caption?: string
  hotspot?: {x: number; y: number; width: number; height: number}
  crop?: {top: number; bottom: number; left: number; right: number}
  asset?: {
    _id: string
    url: string
    metadata?: {lqip?: string; dimensions?: {width: number; height: number; aspectRatio: number}}
  }
}

export type Category = {_id: string; title: string; slug: string; description?: string}

export type PostCard = {
  _id: string
  title: string
  slug: string
  publishedAt: string
  excerpt?: string
  coverImage?: SanityImage
  categories: Category[]
}

export type Post = PostCard & {
  _updatedAt: string
  body?: PortableTextBlock[]
  relatedPosts: PostCard[]
}

export type SiteSettings = {
  title?: string
  description?: string
  introHeading?: string
  introText?: string
  workWithMe?: {heading?: string; text?: string; linkLabel?: string; linkUrl?: string}
  socialLinks?: {_key: string; label?: string; url?: string}[]
}

export type AboutPage = {
  heading?: string
  portrait?: SanityImage
  description?: PortableTextBlock[]
  cv?: {_key: string; role: string; organization?: string; period?: string; description?: string}[]
  talks?: {_key: string; title: string; event?: string; date?: string; url?: string}[]
  publications?: {_key: string; title: string; publisher?: string; date?: string; url?: string}[]
}

export type LegalPage = {title?: string; body?: PortableTextBlock[]; _updatedAt?: string}

// ---------- Fragments ----------

const imageFields = /* groq */ `
  ...,
  asset->{_id, url, metadata{lqip, dimensions}}
`

const postCardFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  coverImage{${imageFields}},
  "categories": coalesce(categories[]->{_id, title, "slug": slug.current}, [])
`

// Only published, non-future articles with a slug are visible on the site.
const visiblePost = /* groq */ `_type == "post" && defined(slug.current) && publishedAt <= now()`

// ---------- Queries ----------

export const POSTS_QUERY = defineQuery(`
  *[${visiblePost}] | order(publishedAt desc) {${postCardFields}}
`)

export const LATEST_POSTS_QUERY = defineQuery(`
  *[${visiblePost}] | order(publishedAt desc) [0...$limit] {${postCardFields}}
`)

export const POST_SLUGS_QUERY = defineQuery(`
  *[${visiblePost}] | order(publishedAt desc) [0...50].slug.current
`)

export const CATEGORIES_QUERY = defineQuery(`
  *[_type == "category" && count(*[${visiblePost} && references(^._id)]) > 0]
    | order(title asc) {_id, title, "slug": slug.current, description}
`)

export const POST_QUERY = defineQuery(`
  *[${visiblePost} && slug.current == $slug][0] {
    ${postCardFields},
    _updatedAt,
    body[]{
      ...,
      _type == "figure" => {${imageFields}},
      markDefs[]{...}
    },
    "relatedPosts": coalesce(
      relatedPosts[defined(@->slug.current) && @->publishedAt <= now()]->{${postCardFields}},
      []
    )
  }
`)

/** Fallback when an article has no hand-picked related articles. */
export const RELATED_BY_CATEGORY_QUERY = defineQuery(`
  *[${visiblePost} && _id != $id && references($categoryIds)]
    | order(publishedAt desc) [0...3] {${postCardFields}}
`)

export const SITE_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]`)

export const ABOUT_QUERY = defineQuery(`
  *[_id == "aboutPage"][0]{
    ...,
    portrait{${imageFields}},
    description[]{..., _type == "figure" => {${imageFields}}}
  }
`)

export const LEGAL_PAGE_QUERY = defineQuery(`
  *[_id == $id][0]{title, _updatedAt, body[]{..., _type == "figure" => {${imageFields}}}}
`)
