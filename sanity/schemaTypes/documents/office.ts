import {HomeIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const office = defineType({
  name: 'office',
  title: 'Offices',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({name: 'address', type: 'text', rows: 3}),
    defineField({name: 'mailbox', type: 'string'}),
    defineField({name: 'phone', type: 'string'}),
    defineField({name: 'mapUrl', type: 'url'}),
    defineField({name: 'sortOrder', type: 'number'}),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'address',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'New office',
        subtitle: subtitle || 'Office location',
        media,
      }
    },
  },
})
