import type {SchemaTypeDefinition} from 'sanity'
import {blockContent} from './blockContent'
import {category} from './category'
import {post} from './post'
import {aboutPage, legalPage, siteSettings} from './singletons'

export const schemaTypes: SchemaTypeDefinition[] = [
  post,
  category,
  siteSettings,
  aboutPage,
  legalPage,
  blockContent,
]

/** Documents that exist exactly once, with fixed IDs. */
export const singletons = [
  {id: 'siteSettings', type: 'siteSettings', title: 'Site settings'},
  {id: 'aboutPage', type: 'aboutPage', title: 'About page'},
  {id: 'impressum', type: 'legalPage', title: 'Impressum'},
  {id: 'datenschutz', type: 'legalPage', title: 'Datenschutz'},
] as const

export const singletonTypes = new Set(['siteSettings', 'aboutPage', 'legalPage'])
