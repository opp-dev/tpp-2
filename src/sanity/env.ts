export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? ''
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2026-12-01'

/** False until a Sanity project ID is set. The site then renders empty states instead of failing. */
export const isSanityConfigured = projectId.length > 0
