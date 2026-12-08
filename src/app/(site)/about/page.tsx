import type {Metadata} from 'next'
import {RichText} from '@/components/RichText'
import {SanityImage} from '@/components/SanityImage'
import {formatDate} from '@/lib/format'
import {getAboutPage} from '@/sanity/lib/data'

export const metadata: Metadata = {title: 'About'}

function ExternalTitle({title, url}: {title: string; url?: string}) {
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {title}
    </a>
  ) : (
    <>{title}</>
  )
}

export default async function AboutPage() {
  const about = await getAboutPage()

  return (
    <article>
      <h1>{about.heading ?? 'About'}</h1>
      <SanityImage image={about.portrait} width={320} preload className="portrait" />
      <RichText value={about.description} />

      {!!about.cv?.length && (
        <section aria-labelledby="cv">
          <h2 id="cv">CV</h2>
          <ul className="list">
            {about.cv.map((entry) => (
              <li key={entry._key}>
                <strong>{entry.role}</strong>
                {entry.organization && <>, {entry.organization}</>}
                {entry.period && <span className="meta"> · {entry.period}</span>}
                {entry.description && <p>{entry.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {!!about.talks?.length && (
        <section aria-labelledby="talks">
          <h2 id="talks">Talks</h2>
          <ul className="list">
            {about.talks.map((talk) => (
              <li key={talk._key}>
                <ExternalTitle title={talk.title} url={talk.url} />
                <span className="meta">
                  {talk.event && <> · {talk.event}</>}
                  {talk.date && <> · {formatDate(talk.date)}</>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!!about.publications?.length && (
        <section aria-labelledby="publications">
          <h2 id="publications">Publications</h2>
          <ul className="list">
            {about.publications.map((pub) => (
              <li key={pub._key}>
                <ExternalTitle title={pub.title} url={pub.url} />
                <span className="meta">
                  {pub.publisher && <> · {pub.publisher}</>}
                  {pub.date && <> · {formatDate(pub.date)}</>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
