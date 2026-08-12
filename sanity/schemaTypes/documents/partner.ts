import {UsersIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const partner = defineType({
  name: 'partner',
  title: 'Partners and collaborators',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'kind',
      type: 'string',
      initialValue: 'partner',
      options: {
        list: [
          {title: 'Partner', value: 'partner'},
          {title: 'Collaborator', value: 'collaborator'},
          {title: 'Supporter', value: 'supporter'},
        ],
        layout: 'radio',
      },
    }),
    defineField({name: 'logo', type: 'imageWithAlt'}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'website', type: 'url'}),
    defineField({name: 'sortOrder', type: 'number'}),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'kind',
      media: 'logo',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'New partner',
        subtitle: subtitle || 'Partner or collaborator',
        media,
      }
    },
  },
})
