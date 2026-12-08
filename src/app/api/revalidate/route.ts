/**
 * Called by a Sanity webhook whenever content is published, so the site updates without a redeploy.
 * Setup is described in README.md ("Publishing updates").
 */
import {revalidateTag} from 'next/cache'
import type {NextRequest} from 'next/server'
import {parseBody} from 'next-sanity/webhook'
import {SANITY_CACHE_TAG} from '@/sanity/lib/fetch'

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return new Response('SANITY_REVALIDATE_SECRET is not set', {status: 500})
  }

  try {
    const {isValidSignature, body} = await parseBody<{_type?: string}>(req, secret, true)
    if (!isValidSignature) {
      return new Response('Invalid signature', {status: 401})
    }

    // The site is small, so any change refreshes all Sanity content.
    // expire: 0 means the next visitor gets fresh content rather than one last stale copy.
    revalidateTag(SANITY_CACHE_TAG, {expire: 0})
    return Response.json({revalidated: true, type: body?._type ?? null})
  } catch (error) {
    console.error(error)
    return new Response('Could not parse webhook body', {status: 400})
  }
}
