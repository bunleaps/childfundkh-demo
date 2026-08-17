import {SearchIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  icon: SearchIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'SEO title',
      type: 'string',
      validation: (rule) => rule.max(70).warning('Keep this concise for search results.'),
    }),
    defineField({
      name: 'description',
      title: 'SEO description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160).warning('Search results usually truncate after this.'),
    }),
    defineField({
      name: 'keywords',
      title: 'SEO keywords',
      type: 'array',
      description:
        'Optional keyword tags for older SEO tools. Search engines mainly use the page title, description, headings, and visible content.',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      validation: (rule) =>
        rule.unique().max(12).warning('Keep this focused. Too many keywords can look spammy.'),
    }),
    defineField({
      name: 'image',
      title: 'Social share image',
      type: 'imageWithAlt',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'SEO settings',
        subtitle: subtitle || 'Search and social metadata',
        media,
      }
    },
  },
})
