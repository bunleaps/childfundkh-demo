import {DocumentTextIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const mediaRelease = defineType({
  name: 'mediaRelease',
  title: 'Media releases',
  type: 'document',
  icon: DocumentTextIcon,
  fieldsets: [
    {name: 'content', title: 'Content'},
    {name: 'pdf', title: 'PDF'},
    {
      name: 'fallback',
      title: 'Optional fallback',
      options: {collapsible: true, collapsed: true},
    },
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      fieldset: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Release date',
      type: 'date',
      fieldset: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'file',
      title: 'PDF file',
      type: 'file',
      description:
        'Upload the media release PDF. The website will use this PDF for the download/read-more link and can generate the visual preview from the first pages.',
      fieldset: 'pdf',
      options: {
        accept: 'application/pdf',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 3,
      fieldset: 'content',
      description: 'Optional short description for future listing or detail views.',
    }),
    defineField({
      name: 'coverSource',
      title: 'Cover preview source',
      type: 'string',
      initialValue: 'pdf',
      fieldset: 'fallback',
      options: {
        list: [
          {title: 'Use PDF preview automatically', value: 'pdf'},
          {title: 'Use manual image fallback', value: 'manual'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'coverImage',
      title: 'Manual cover image',
      type: 'imageWithAlt',
      fieldset: 'fallback',
      description:
        'Only use this when the PDF preview needs to be overridden. Existing cover images are preserved.',
      hidden: ({parent, value}) => parent?.coverSource !== 'manual' && value === undefined,
    }),
    defineField({
      name: 'externalUrl',
      title: 'External URL',
      type: 'url',
      fieldset: 'fallback',
      description: 'Only use this if the release should link somewhere instead of opening the uploaded PDF.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      publishedAt: 'publishedAt',
      fileName: 'file.asset.originalFilename',
      media: 'coverImage',
    },
    prepare({title, publishedAt, fileName, media}) {
      const details = [publishedAt, fileName ? 'PDF uploaded' : 'Needs PDF'].filter(Boolean).join(' - ')

      return {
        title: title || 'New media release',
        subtitle: details || 'Media release',
        media,
      }
    },
  },
})
