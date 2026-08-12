import {ImageIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {
    hotspot: true,
  },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the image for visitors using assistive technology.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'caption',
      type: 'text',
      rows: 2,
    }),
  ],
})
