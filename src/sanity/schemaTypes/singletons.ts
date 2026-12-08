import {defineArrayMember, defineField, defineType} from 'sanity'

/** Site-wide content: homepage intro, "work with me" invitation, footer. */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Site title', type: 'string', initialValue: 'The Product Papers'}),
    defineField({
      name: 'description',
      title: 'Site description',
      type: 'text',
      rows: 2,
      description: 'Used for search engines and link previews.',
    }),
    defineField({
      name: 'introHeading',
      title: 'Homepage intro: heading',
      type: 'string',
    }),
    defineField({
      name: 'introText',
      title: 'Homepage intro: what to expect',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'workWithMe',
      title: 'Invitation to work with me',
      type: 'object',
      fields: [
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
        defineField({name: 'linkLabel', title: 'Button label', type: 'string'}),
        defineField({
          name: 'linkUrl',
          title: 'Button link',
          type: 'url',
          description: 'For example mailto:hello@example.com or a booking link.',
          validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto']}),
        }),
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Footer links',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Label', type: 'string'}),
            defineField({name: 'url', title: 'URL', type: 'url'}),
          ],
          preview: {select: {title: 'label', subtitle: 'url'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string', initialValue: 'About'}),
    defineField({
      name: 'portrait',
      title: 'Portrait',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string'})],
    }),
    defineField({
      name: 'description',
      title: 'Description: a snapshot of me as a person',
      type: 'blockContent',
    }),
    defineField({
      name: 'cv',
      title: 'CV',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'cvEntry',
          type: 'object',
          fields: [
            defineField({name: 'role', title: 'Role', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'organization', title: 'Organization', type: 'string'}),
            defineField({name: 'period', title: 'Period', type: 'string', description: 'For example "2021 – today"'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'role', subtitle: 'organization'}},
        }),
      ],
    }),
    defineField({
      name: 'talks',
      title: 'Talks',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'talk',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'event', title: 'Event', type: 'string'}),
            defineField({name: 'date', title: 'Date', type: 'date'}),
            defineField({name: 'url', title: 'Link (slides or recording)', type: 'url'}),
          ],
          preview: {select: {title: 'title', subtitle: 'event'}},
        }),
      ],
    }),
    defineField({
      name: 'publications',
      title: 'Publications',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'publication',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'publisher', title: 'Publisher', type: 'string'}),
            defineField({name: 'date', title: 'Date', type: 'date'}),
            defineField({name: 'url', title: 'Link', type: 'url'}),
          ],
          preview: {select: {title: 'title', subtitle: 'publisher'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'About page'})},
})

/** Used for the Impressum and Datenschutz pages. */
export const legalPage = defineType({
  name: 'legalPage',
  title: 'Legal page',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Body', type: 'blockContent'}),
  ],
})
