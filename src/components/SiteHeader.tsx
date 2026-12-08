import Link from 'next/link'

const nav = [
  {href: '/blog', label: 'Blog'},
  {href: '/about', label: 'About'},
]

export function SiteHeader({title}: {title: string}) {
  return (
    <header className="site-header">
      <Link href="/" className="site-title">
        {title}
      </Link>
      <nav aria-label="Main">
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
