import {DocumentTextIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const mediaRelease = defineType({
  name: 'mediaRelease',
  title: 'Media releases',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'publishedAt', type: 'date'}),
    defineField({name: 'summary', type: 'text', rows: 3}),
    defineField({name: 'coverImage', type: 'imageWithAlt'}),
    defineField({name: 'file', type: 'file'}),
    defineField({name: 'externalUrl', type: 'url'}),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'coverImage',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'New media release',
        subtitle: subtitle || 'Media release',
        media,
      }
    },
  },
})
