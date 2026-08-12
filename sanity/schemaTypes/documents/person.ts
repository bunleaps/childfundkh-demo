import {UsersIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const person = defineType({
  name: 'person',
  title: 'People',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'role', type: 'string'}),
    defineField({name: 'photo', type: 'imageWithAlt'}),
    defineField({name: 'bio', type: 'text', rows: 3}),
    defineField({name: 'sortOrder', type: 'number'}),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'photo',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'New person',
        subtitle: subtitle || 'Team member',
        media,
      }
    },
  },
})
