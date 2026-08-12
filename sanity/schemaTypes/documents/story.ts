import {DocumentTextIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const story = defineType({
  name: 'story',
  title: 'Stories / Blog',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      type: 'string',
      initialValue: 'published',
      options: {
        list: [
          {title: 'Draft', value: 'draft'},
          {title: 'Published', value: 'published'},
          {title: 'Archived', value: 'archived'},
        ],
        layout: 'radio',
      },
    }),
    defineField({name: 'publishedAt', type: 'datetime', validation: (rule) => rule.required()}),
    defineField({name: 'author', type: 'reference', to: [{type: 'author'}]}),
    defineField({
      name: 'categories',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: 'featuredImage',
      type: 'imageWithAlt',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featurePlacement',
      type: 'string',
      initialValue: 'none',
      options: {
        list: [
          {title: 'Not featured', value: 'none'},
          {title: 'Homepage', value: 'homepage'},
          {title: 'Stories listing', value: 'stories'},
          {title: 'Both', value: 'both'},
        ],
        layout: 'radio',
      },
    }),
    defineField({name: 'body', type: 'articleBody'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  preview: {
    select: {
      title: 'title',
      status: 'status',
      publishedAt: 'publishedAt',
      media: 'featuredImage',
    },
    prepare({title, status, publishedAt, media}) {
      const date = publishedAt ? new Date(publishedAt as string).toLocaleDateString() : 'No date'

      return {
        title: title || 'New story',
        subtitle: `${status || 'draft'} - ${date}`,
        media,
      }
    },
  },
})
