import {formatDate} from '@/lib/format'
import {getLegalPage} from '@/sanity/lib/data'
import {RichText} from './RichText'

export async function LegalPage({id, fallbackTitle}: {id: 'impressum' | 'datenschutz'; fallbackTitle: string}) {
  const page = await getLegalPage(id)
  return (
    <article>
      <h1>{page.title ?? fallbackTitle}</h1>
      {page.body?.length ? (
        <>
          <RichText value={page.body} />
          {page._updatedAt && <p className="meta">Last updated {formatDate(page._updatedAt)}</p>}
        </>
      ) : (
        <p className="muted">This page has no content yet. Add it in the Studio under “{fallbackTitle}”.</p>
      )}
    </article>
  )
}
