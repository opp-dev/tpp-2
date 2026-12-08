import {PortableText, type PortableTextComponents, type PortableTextBlock} from '@portabletext/react'
import Link from 'next/link'
import type {SanityImage as SanityImageValue} from '@/sanity/lib/queries'
import {SanityImage} from './SanityImage'

function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v')
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null
    }
    if (u.hostname === 'youtu.be') return `https://www.youtube-nocookie.com/embed${u.pathname}`
    if (u.hostname.includes('vimeo.com')) return `https://player.vimeo.com/video${u.pathname}`
  } catch {
    // fall through
  }
  return null
}

const components: PortableTextComponents = {
  types: {
    figure: ({value}: {value: SanityImageValue}) => (
      <figure className="figure">
        <SanityImage image={value} width={1200} sizes="(max-width: 720px) 100vw, 720px" />
        {value.caption && <figcaption>{value.caption}</figcaption>}
      </figure>
    ),
    videoEmbed: ({value}: {value: {url?: string; caption?: string}}) => {
      if (!value.url) return null
      const embed = toEmbedUrl(value.url)
      return (
        <figure className="figure">
          {embed ? (
            <div className="video">
              <iframe
                src={embed}
                title={value.caption ?? 'Video'}
                allow="encrypted-media; picture-in-picture; fullscreen"
                loading="lazy"
              />
            </div>
          ) : (
            <video src={value.url} controls preload="metadata" />
          )}
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      )
    },
  },
  marks: {
    link: ({value, children}) => {
      const href: string = value?.href ?? '#'
      if (href.startsWith('/')) return <Link href={href}>{children}</Link>
      const external = href.startsWith('http')
      return (
        <a href={href} {...(external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
          {children}
        </a>
      )
    },
  },
}

export function RichText({value}: {value?: PortableTextBlock[]}) {
  if (!value?.length) return null
  return (
    <div className="prose">
      <PortableText value={value} components={components} />
    </div>
  )
}
