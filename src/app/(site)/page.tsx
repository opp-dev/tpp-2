import Link from 'next/link'
import {PostGrid} from '@/components/PostCard'
import {WorkWithMe} from '@/components/WorkWithMe'
import {getLatestPosts, getSiteSettings} from '@/sanity/lib/data'

export default async function HomePage() {
  const [settings, posts] = await Promise.all([getSiteSettings(), getLatestPosts(6)])

  return (
    <>
      <section className="intro">
        <h1>{settings.introHeading ?? settings.title ?? 'The Product Papers'}</h1>
        {settings.introText && <p className="lead">{settings.introText}</p>}
      </section>

      <section aria-labelledby="latest">
        <h2 id="latest">Latest articles</h2>
        <PostGrid posts={posts} />
        {posts.length > 0 && (
          <p>
            <Link href="/blog">All articles →</Link>
          </p>
        )}
      </section>

      <WorkWithMe content={settings.workWithMe} />
    </>
  )
}
