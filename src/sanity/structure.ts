import type {StructureResolver} from 'sanity/structure'
import {singletons} from './schemaTypes'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.documentTypeListItem('post').title('Articles'),
      S.documentTypeListItem('category').title('Categories'),
      S.divider(),
      ...singletons.map((s) =>
        S.listItem()
          .title(s.title)
          .id(s.id)
          .child(S.document().schemaType(s.type).documentId(s.id).title(s.title)),
      ),
    ])
