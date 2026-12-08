import {createClient} from 'next-sanity'
import {apiVersion, dataset, isSanityConfigured, projectId} from '../env'

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      // Next.js caches responses itself (see fetch.ts); the Sanity webhook clears that cache on publish.
      useCdn: false,
      perspective: 'published',
    })
  : null
