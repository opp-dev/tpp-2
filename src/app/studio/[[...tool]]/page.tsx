/**
 * Sanity Studio, served at /studio.
 * All routes under /studio are handled by the Studio's own client-side router.
 */
import {NextStudio} from 'next-sanity/studio'
import config from '../../../../sanity.config'
import {isSanityConfigured} from '@/sanity/env'

export {metadata, viewport} from 'next-sanity/studio'

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{padding: '2rem', fontFamily: 'system-ui, sans-serif'}}>
        <h1>Sanity is not configured yet</h1>
        <p>
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code>{' '}
          in <code>.env.local</code> (and in Vercel), then restart the dev server.
        </p>
      </main>
    )
  }
  return <NextStudio config={config} />
}
