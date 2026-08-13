import {DocumentIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const page = defineType({
  name: 'page',
  title: 'Pages',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'template',
      type: 'string',
      initialValue: 'generic',
      options: {
        list: [
          {title: 'Homepage', value: 'home'},
          {title: 'What We Do', value: 'whatWeDo'},
          {title: 'Where We Work', value: 'whereWeWork'},
          {title: 'About page', value: 'about'},
          {title: 'Contact page', value: 'contact'},
          {title: 'Generic page', value: 'generic'},
        ],
      },
    }),
    defineField({name: 'sections', type: 'pageSections'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'template',
    },
    prepare({title, subtitle}) {
      const templateLabels: Record<string, string> = {
        home: 'Homepage',
        whatWeDo: 'What We Do',
        whereWeWork: 'Where We Work',
        about: 'About page',
        contact: 'Contact page',
        generic: 'Generic page',
      }

      return {
        title: title || 'New page',
        subtitle: templateLabels[subtitle as string] || 'Page',
      }
    },
  },
})
