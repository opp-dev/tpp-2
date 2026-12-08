import {cacheLife} from 'next/cache'
import Link from 'next/link'
import type {SiteSettings} from '@/sanity/lib/queries'

async function CurrentYear() {
  'use cache'
  cacheLife('days')
  return <>{new Date().getFullYear()}</>
}

export function SiteFooter({settings}: {settings: SiteSettings}) {
  const links = settings.socialLinks?.filter((l) => l.label && l.url) ?? []
  return (
    <footer className="site-footer">
      <p>
        © <CurrentYear /> {settings.title ?? 'The Product Papers'}
      </p>
      <nav aria-label="Footer">
        <ul>
          {links.map((link) => (
            <li key={link._key}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/impressum">Impressum</Link>
          </li>
          <li>
            <Link href="/datenschutz">Datenschutz</Link>
          </li>
        </ul>
      </nav>
    </footer>
  )
}
