import {CogIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      initialValue: 'ChildFund Cambodia',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'logo', type: 'imageWithAlt'}),
    defineField({name: 'footerLogo', type: 'imageWithAlt'}),
    defineField({
      name: 'navigation',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'href', title: 'URL or path', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'children',
              type: 'array',
              of: [defineArrayMember({type: 'link'})],
            }),
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'href',
            },
          },
        }),
      ],
    }),
    defineField({name: 'footerDescription', type: 'text', rows: 4}),
    defineField({name: 'address', type: 'text', rows: 2}),
    defineField({
      name: 'socialLinks',
      type: 'array',
      of: [defineArrayMember({type: 'link'})],
    }),
    defineField({
      name: 'contactChannels',
      type: 'array',
      of: [defineArrayMember({type: 'link'})],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'logo',
    },
    prepare({title, media}) {
      return {
        title: title || 'Site settings',
        subtitle: 'Global navigation, footer, and contact details',
        media,
      }
    },
  },
})
