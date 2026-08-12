import {DocumentPdfIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const publication = defineType({
  name: 'publication',
  title: 'Publications',
  type: 'document',
  icon: DocumentPdfIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'topic',
      type: 'reference',
      to: [{type: 'publicationTopic'}],
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'publishedAt', type: 'date'}),
    defineField({name: 'coverImage', type: 'imageWithAlt'}),
    defineField({name: 'file', type: 'file'}),
    defineField({name: 'externalUrl', type: 'url'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  preview: {
    select: {
      title: 'title',
      topic: 'topic.title',
      publishedAt: 'publishedAt',
      media: 'coverImage',
    },
    prepare({title, topic, publishedAt, media}) {
      const details = [topic, publishedAt].filter(Boolean).join(' - ')

      return {
        title: title || 'New publication',
        subtitle: details || 'Publication',
        media,
      }
    },
  },
})
