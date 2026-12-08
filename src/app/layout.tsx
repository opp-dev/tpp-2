import type {Metadata} from 'next'
import {siteUrl} from '@/lib/siteUrl'
import './globals.css'

export const metadata: Metadata = {
  // The title and its template are set in (site)/layout.tsx from Sanity's site settings.
  metadataBase: new URL(siteUrl),
}

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
