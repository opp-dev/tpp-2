import {cacheLife, cacheTag} from 'next/cache'
import type {QueryParams} from 'next-sanity'
import {client} from './client'

/** Every Sanity query is cached under this tag. /api/revalidate clears it when content is published. */
export const SANITY_CACHE_TAG = 'sanity'

/**
 * Runs a GROQ query and caches the result. Returns `fallback` while Sanity isn't configured
 * or when the query returns null, so pages render empty states instead of crashing.
 */
export async function sanityFetch<T>(query: string, params: QueryParams, fallback: T): Promise<T> {
  'use cache'
  cacheTag(SANITY_CACHE_TAG)
  // Safety net in case a webhook is missed; publishes normally show up within seconds.
  cacheLife('hours')

  if (!client) return fallback
  const result = await client.fetch<T | null>(query, params)
  return result ?? fallback
}
