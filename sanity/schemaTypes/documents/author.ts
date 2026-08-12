import {UserIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const author = defineType({
  name: 'author',
  title: 'Authors',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'role', type: 'string'}),
    defineField({name: 'photo', type: 'imageWithAlt'}),
    defineField({name: 'bio', type: 'text', rows: 3}),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'photo',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'New author',
        subtitle: subtitle || 'Author',
        media,
      }
    },
  },
})
