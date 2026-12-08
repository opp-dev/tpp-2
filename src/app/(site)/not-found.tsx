import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>
        The page you’re looking for doesn’t exist. Try the <Link href="/blog">blog archive</Link>.
      </p>
    </>
  )
}
