import {PlayIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const video = defineType({
  name: 'video',
  title: 'Featured videos',
  type: 'document',
  icon: PlayIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'url',
      title: 'YouTube or video URL',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['http', 'https']}),
    }),
    defineField({name: 'description', type: 'text', rows: 4}),
    defineField({name: 'thumbnail', type: 'imageWithAlt'}),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'url',
      media: 'thumbnail',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'New video',
        subtitle: subtitle || 'Featured video',
        media,
      }
    },
  },
})
