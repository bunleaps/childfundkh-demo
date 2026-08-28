import {BlockquoteIcon, DocumentTextIcon, ImageIcon, TextIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const story = defineType({
  name: 'story',
  title: 'Stories / Blog',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'details', title: 'Details', default: true},
    {name: 'media', title: 'Media'},
    {name: 'content', title: 'Content'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'details',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      type: 'string',
      group: 'details',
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
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      type: 'reference',
      group: 'details',
      to: [{type: 'author'}],
    }),
    defineField({
      name: 'categories',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      group: 'media',
      rows: 3,
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: 'featuredImage',
      type: 'imageWithAlt',
      group: 'media',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featurePlacement',
      type: 'string',
      group: 'media',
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
    defineField({
      name: 'content',
      title: 'Story content',
      type: 'array',
      group: 'content',
      options: {
        insertMenu: {
          filter: true,
          showIcons: true,
          views: [{name: 'list'}],
        },
      },
      of: [
        defineArrayMember({
          name: 'storyTextBlock',
          title: 'Text',
          type: 'object',
          icon: TextIcon,
          fields: [
            defineField({
              name: 'text',
              title: 'Text',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'block',
                  styles: [
                    {title: 'Normal', value: 'normal'},
                    {title: 'Heading', value: 'h2'},
                    {title: 'Subheading', value: 'h3'},
                    {title: 'Quote', value: 'blockquote'},
                  ],
                  lists: [
                    {title: 'Bulleted', value: 'bullet'},
                    {title: 'Numbered', value: 'number'},
                  ],
                  marks: {
                    decorators: [
                      {title: 'Strong', value: 'strong'},
                      {title: 'Emphasis', value: 'em'},
                    ],
                    annotations: [
                      defineArrayMember({
                        name: 'link',
                        title: 'Link',
                        type: 'object',
                        fields: [
                          defineField({
                            name: 'href',
                            title: 'URL',
                            type: 'url',
                            validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto', 'tel']}),
                          }),
                        ],
                      }),
                    ],
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: 'text',
            },
            prepare({title}) {
              const firstBlock = Array.isArray(title) ? title.find((block) => block?._type === 'block') : null
              const firstText = firstBlock?.children
                ?.map((child: {text?: string}) => child.text)
                .filter(Boolean)
                .join('')

              return {
                title: firstText || 'Text',
                subtitle: 'Story text block',
              }
            },
          },
        }),
        defineArrayMember({
          name: 'storyImageBlock',
          title: 'Image',
          type: 'object',
          icon: ImageIcon,
          fields: [
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'text',
              rows: 2,
            }),
          ],
          preview: {
            select: {
              subtitle: 'caption',
              media: 'image',
            },
            prepare({subtitle, media}) {
              return {
                title: 'Image',
                subtitle: subtitle || 'Story image block',
                media,
              }
            },
          },
        }),
        defineArrayMember({
          name: 'storyQuoteBlock',
          title: 'Quote',
          type: 'object',
          icon: BlockquoteIcon,
          fields: [
            defineField({
              name: 'text',
              title: 'Quote text',
              type: 'text',
              rows: 4,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'textPosition',
              title: 'Text position',
              type: 'string',
              initialValue: 'right',
              options: {
                list: [
                  {title: 'Text on right', value: 'right'},
                  {title: 'Text on left', value: 'left'},
                ],
                layout: 'radio',
              },
            }),
          ],
          preview: {
            select: {
              title: 'text',
              textPosition: 'textPosition',
            },
            prepare({title, textPosition}) {
              return {
                title: title || 'Quote',
                subtitle: textPosition === 'left' ? 'Text on left' : 'Text on right',
              }
            },
          },
        }),
      ],
    }),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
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
