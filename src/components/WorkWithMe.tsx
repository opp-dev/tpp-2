import type {SiteSettings} from '@/sanity/lib/queries'

export function WorkWithMe({content}: {content: SiteSettings['workWithMe']}) {
  if (!content?.heading && !content?.text) return null
  return (
    <section className="work-with-me" aria-labelledby="work-with-me">
      <h2 id="work-with-me">{content.heading}</h2>
      {content.text && <p>{content.text}</p>}
      {content.linkUrl && (
        <p>
          <a className="button" href={content.linkUrl}>
            {content.linkLabel ?? 'Get in touch'}
          </a>
        </p>
      )}
    </section>
  )
}
