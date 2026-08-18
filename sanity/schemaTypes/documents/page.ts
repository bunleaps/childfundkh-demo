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
          {title: 'Theory and Team', value: 'theoryAndTeam'},
          {title: 'Partners and Collaborators', value: 'partnersCollaborators'},
          {title: 'Stories listing', value: 'stories'},
          {title: 'Media and Publications', value: 'mediaPressRelease'},
          {title: 'Opportunity', value: 'opportunity'},
          {title: 'About page', value: 'about'},
          {title: 'Contact page', value: 'contact'},
          {title: 'Generic page', value: 'generic'},
        ],
      },
    }),
    defineField({
      name: 'sections',
      title: 'Sections / components',
      description:
        'Build this page by adding, reordering, duplicating, and editing sections. Use reusable sections for leftover pages, or page-specific sections for matching designed pages.',
      type: 'pageSections',
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),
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
        theoryAndTeam: 'Theory and Team',
        partnersCollaborators: 'Partners and Collaborators',
        stories: 'Stories listing',
        mediaPressRelease: 'Media and Publications',
        opportunity: 'Opportunity',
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
