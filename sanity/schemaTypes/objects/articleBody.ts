import {BlockContentIcon, BlockquoteIcon, ImageIcon, PlayIcon} from '@sanity/icons'
import {createElement, Fragment, type ReactNode} from 'react'
import {defineArrayMember, defineField, defineType} from 'sanity'

function InlineQuoteStyle({children}: {children?: ReactNode}) {
  return createElement(Fragment, null, children)
}

export const articleBody = defineType({
  name: 'articleBody',
  title: 'Article body',
  type: 'array',
  icon: BlockContentIcon,
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Heading', value: 'h2'},
        {title: 'Subheading', value: 'h3'},
        {title: 'Quote', value: 'blockquote', component: InlineQuoteStyle},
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
    defineArrayMember({
      name: 'storyImage',
      title: 'Story image',
      type: 'object',
      icon: ImageIcon,
      fields: [
        defineField({
          name: 'image',
          title: 'Image',
          type: 'image',
          options: {
            hotspot: true,
          },
          validation: (rule) =>
            rule.custom((value, context) => {
              const parent = context.parent as {asset?: unknown} | undefined

              if (!value && !parent?.asset) {
                return 'Upload or select an image.'
              }

              return true
            }),
        }),
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description: 'Describe the image for visitors using assistive technology.',
          validation: (rule) =>
            rule.custom((value, context) => {
              const parent = context.parent as {asset?: unknown; image?: unknown} | undefined

              if ((parent?.image || parent?.asset) && !value) {
                return 'Add alt text before publishing for accessibility.'
              }

              return true
            }).warning(),
        }),
        defineField({
          name: 'caption',
          type: 'text',
          rows: 2,
        }),
      ],
      preview: {
        select: {
          media: 'image',
        },
        prepare({media}) {
          return {
            title: 'Story image',
            subtitle: 'Image with caption',
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'pullQuote',
      title: 'Pull quote',
      type: 'object',
      icon: BlockquoteIcon,
      fields: [
        defineField({
          name: 'text',
          type: 'text',
          rows: 3,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'attribution',
          type: 'string',
        }),
        defineField({
          name: 'align',
          type: 'string',
          initialValue: 'left',
          options: {
            list: [
              {title: 'Left', value: 'left'},
              {title: 'Right', value: 'right'},
            ],
            layout: 'radio',
          },
        }),
      ],
      preview: {
        select: {
          title: 'text',
          subtitle: 'attribution',
        },
        prepare({title, subtitle}) {
          return {
            title: title || 'Pull quote',
            subtitle: subtitle || 'Quote block',
          }
        },
      },
    }),
    defineArrayMember({
      name: 'videoEmbed',
      title: 'Video embed',
      type: 'object',
      icon: PlayIcon,
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'url',
          title: 'Video URL',
          type: 'url',
          validation: (rule) => rule.required().uri({scheme: ['http', 'https']}),
        }),
      ],
      preview: {
        select: {
          title: 'title',
          subtitle: 'url',
        },
        prepare({title, subtitle}) {
          return {
            title: title || 'Video embed',
            subtitle: subtitle || 'Video block',
          }
        },
      },
    }),
  ],
})
