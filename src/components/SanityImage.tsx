import {Image} from 'next-sanity/image'
import {dataset, projectId} from '@/sanity/env'
import type {SanityImage as SanityImageValue} from '@/sanity/lib/queries'

type Props = {
  image?: SanityImageValue
  /** Rendered width in px; height follows the image's aspect ratio. */
  width: number
  sizes?: string
  alt?: string
  preload?: boolean
  className?: string
}

/** Renders an image from Sanity's CDN at the right size and format. Renders nothing if no image is set. */
export function SanityImage({image, width, sizes, alt, preload, className}: Props) {
  if (!image?.asset?.url) return null
  return (
    <Image
      // Type cast: our query shape matches what next-sanity/image accepts at runtime.
      src={image as never}
      projectId={projectId}
      dataset={dataset}
      width={width}
      sizes={sizes ?? `(max-width: ${width}px) 100vw, ${width}px`}
      alt={alt ?? image.alt ?? ''}
      placeholder={image.asset.metadata?.lqip ? 'blur' : 'empty'}
      preload={preload}
      className={className}
    />
  )
}
