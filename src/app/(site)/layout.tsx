import type {Metadata} from 'next'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import {getSiteSettings} from '@/sanity/lib/data'

export async function generateMetadata(): Promise<Metadata> {
  'use cache'
  const settings = await getSiteSettings()
  const title = settings.title ?? 'The Product Papers'
  return {
    title: {default: title, template: `%s · ${title}`},
    description: settings.description,
    openGraph: {siteName: title, type: 'website'},
  }
}

export default async function SiteLayout({children}: LayoutProps<'/'>) {
  const settings = await getSiteSettings()
  return (
    <div className="page">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader title={settings.title ?? 'The Product Papers'} />
      <main id="main">{children}</main>
      <SiteFooter settings={settings} />
    </div>
  )
}
