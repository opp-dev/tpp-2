import type {MetadataRoute} from 'next'
import {siteUrl as url} from '@/lib/siteUrl'
import {getAllPosts} from '@/sanity/lib/data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()
  return [
    {url, changeFrequency: 'weekly', priority: 1},
    {url: `${url}/blog`, changeFrequency: 'weekly'},
    {url: `${url}/about`, changeFrequency: 'monthly'},
    ...posts.map((post) => ({url: `${url}/blog/${post.slug}`, lastModified: post.publishedAt})),
  ]
}
