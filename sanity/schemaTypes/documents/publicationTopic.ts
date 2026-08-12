import {FolderIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const publicationTopic = defineType({
  name: 'publicationTopic',
  title: 'Publication topics',
  type: 'document',
  icon: FolderIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'coverImage', type: 'imageWithAlt'}),
    defineField({name: 'description', type: 'text', rows: 3}),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
      media: 'coverImage',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'New publication topic',
        subtitle: subtitle || 'Publication topic',
        media,
      }
    },
  },
})
