import {ComponentIcon, ImagesIcon, TextIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

const titleField = defineField({
  name: 'title',
  type: 'string',
})

const introField = defineField({
  name: 'intro',
  type: 'text',
  rows: 3,
})

const backgroundColorField = defineField({
  name: 'backgroundColor',
  title: 'Background color',
  type: 'string',
  initialValue: 'white',
  options: {
    list: [
      {title: 'White', value: 'white'},
      {title: 'Soft cream', value: '#FDF0E3'},
      {title: 'Dark green', value: '#0B3D25'},
      {title: 'Light green', value: '#009541'},
      {title: 'Neon green', value: '#CFFE18'},
    ],
    layout: 'radio',
  },
})

const pillVariantField = defineField({
  name: 'variant',
  title: 'Color',
  type: 'string',
  initialValue: 'green',
  options: {
    list: [
      {title: 'Green', value: 'green'},
      {title: 'Cream', value: 'cream'},
    ],
    layout: 'radio',
  },
})

const educationVariantField = defineField({
  name: 'variant',
  title: 'Color',
  type: 'string',
  initialValue: 'lightGreen',
  options: {
    list: [
      {title: 'Light green', value: 'lightGreen'},
      {title: 'Red', value: 'red'},
      {title: 'Neon green', value: 'neon'},
    ],
    layout: 'radio',
  },
})

export const pageSections = defineType({
  name: 'pageSections',
  title: 'Sections / components',
  type: 'array',
  icon: ComponentIcon,
  options: {
    insertMenu: {
      filter: true,
      showIcons: true,
      views: [{name: 'list'}],
      groups: [
        {
          name: 'reusable',
          title: 'Reusable sections',
          of: ['heroSection', 'textSection', 'featureCards', 'logoGrid', 'contactBand'],
        },
        {
          name: 'homepage',
          title: 'Homepage',
          of: [
            'homepageQuote',
            'homepageVision',
            'homepageMission',
            'homepageValues',
            'homepageStories',
            'homepageSupporters',
            'homepageContact',
          ],
        },
        {
          name: 'whatWeDo',
          title: 'What We Do',
          of: [
            'whatWeDoHero',
            'whatWeDoEducationQuote',
            'whatWeDoEducationCarousel',
            'whatWeDoSplitStatement',
            'whatWeDoImagePills',
            'whatWeDoHealth',
            'whatWeDoPillList',
            'whatWeDoSocialLearning',
          ],
        },
        {
          name: 'whereWeWork',
          title: 'Where We Work',
          of: ['whereWeWorkHero', 'whereWeWorkOffices', 'whereWeWorkHistory'],
        },
        {
          name: 'theoryTeam',
          title: 'Theory and Team',
          of: [
            'theoryTeamHero',
            'theoryTeamPovertyReasons',
            'theoryTeamProgramThemes',
            'theoryTeamLeadership',
          ],
        },
        {
          name: 'partnersCollaborators',
          title: 'Partners and Collaborators',
          of: [
            'partnersCollaboratorsHero',
            'partnersIntro',
            'partnersList',
            'collaboratorsIntro',
            'collaboratorsLogoGrid',
          ],
        },
        {
          name: 'storiesBlog',
          title: 'Stories / Blog',
          of: ['storiesHero', 'storiesListing'],
        },
        {
          name: 'mediaPublications',
          title: 'Media and Publications',
          of: ['mediaPressReleaseHero', 'featuredVideosSection', 'publicationTopicsSection', 'mediaReleasesSection'],
        },
        {
          name: 'opportunity',
          title: 'Opportunity',
          of: ['opportunityHero', 'opportunityOpenings'],
        },
        {
          name: 'contact',
          title: 'Contact',
          of: ['contactHero', 'contactDetailsForm', 'contactMap', 'contactFaqs'],
        },
      ],
    },
  },
  of: [
    defineArrayMember({
      name: 'heroSection',
      title: 'Hero',
      type: 'object',
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in the brand highlight color.',
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          media: 'image',
        },
        prepare({title, media}) {
          return {title: title || 'Hero', subtitle: 'Hero section', media}
        },
      },
    }),
    defineArrayMember({
      name: 'homepageQuote',
      title: 'Homepage quote / introduction',
      type: 'object',
      icon: TextIcon,
      fields: [
        defineField({
          name: 'body',
          title: 'Content',
          type: 'articleBody',
          description: 'Use rich text for paragraphs, spacing, links, and emphasis.',
        }),
        defineField({
          name: 'paragraphs',
          title: 'Paragraphs (old)',
          type: 'array',
          of: [defineArrayMember({type: 'text', rows: 4})],
          deprecated: {
            reason: 'Use the rich text Content field instead.',
          },
          readOnly: true,
          hidden: ({value}) => value === undefined,
          initialValue: undefined,
        }),
      ],
      preview: {
        select: {
          body: 'body',
          paragraph: 'paragraphs.0',
          paragraphCount: 'paragraphs.length',
        },
        prepare({body, paragraph, paragraphCount}) {
          const firstBlock = Array.isArray(body) ? body.find((block) => block?._type === 'block') : null
          const firstText = firstBlock?.children
            ?.map((child: {text?: string}) => child.text)
            .filter(Boolean)
            .join('')

          return {
            title: 'Homepage quote / introduction',
            subtitle: firstText || paragraph || `${paragraphCount || 0} paragraphs`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'homepageVision',
      title: 'Homepage vision',
      type: 'object',
      icon: TextIcon,
      fields: [
        titleField,
        defineField({
          name: 'tagline',
          type: 'text',
          rows: 2,
        }),
        defineField({
          name: 'lines',
          title: 'Vision statements',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
      ],
      preview: {
        select: {
          title: 'title',
          statement: 'lines.0',
        },
        prepare({title, statement}) {
          return {
            title: title || 'Homepage vision',
            subtitle: statement || 'Vision statements',
          }
        },
      },
    }),
    defineArrayMember({
      name: 'homepageMission',
      title: 'Homepage mission',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        titleField,
        defineField({
          name: 'text',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'title',
          text: 'text',
          media: 'image',
        },
        prepare({title, text, media}) {
          return {
            title: title || 'Homepage mission',
            subtitle: text || 'Mission statement',
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'homepageValues',
      title: 'Homepage values',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        titleField,
        defineField({
          name: 'items',
          title: 'Values',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'icon',
                  type: 'imageWithAlt',
                }),
              ],
              preview: {
                select: {
                  title: 'title',
                  media: 'icon',
                },
                prepare({title, media}) {
                  return {title: title || 'Value', media}
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'image',
          title: 'Feature image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'title',
          itemCount: 'items.length',
          media: 'image',
        },
        prepare({title, itemCount, media}) {
          return {
            title: title || 'Homepage values',
            subtitle: `${itemCount || 0} values`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'homepageStories',
      title: 'Homepage stories',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        titleField,
        defineField({
          name: 'stories',
          title: 'Stories to feature',
          description: 'Pick stories/blog posts to show on the homepage.',
          type: 'array',
          of: [defineArrayMember({type: 'reference', to: [{type: 'story'}]})],
          validation: (rule) => rule.max(6),
        }),
      ],
      preview: {
        select: {
          title: 'title',
          storyCount: 'stories.length',
        },
        prepare({title, storyCount}) {
          return {
            title: title || 'Homepage stories',
            subtitle: `${storyCount || 0} selected stories`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'homepageSupporters',
      title: 'Homepage supporters',
      type: 'object',
      icon: ImagesIcon,
      fields: [
        titleField,
        introField,
        defineField({
          name: 'background',
          type: 'imageWithAlt',
        }),
        defineField({
          name: 'stats',
          title: 'Statistics',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'value',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'label',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'tabLabel',
                  title: 'Tab label',
                  type: 'string',
                }),
              ],
              preview: {
                select: {
                  value: 'value',
                  label: 'label',
                },
                prepare({value, label}) {
                  return {
                    title: [value, label].filter(Boolean).join(' ') || 'Statistic',
                  }
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1),
        }),
        defineField({
          name: 'logos',
          title: 'Supporter logos',
          type: 'array',
          of: [defineArrayMember({type: 'imageWithAlt'})],
        }),
      ],
      preview: {
        select: {
          title: 'title',
          logoCount: 'logos.length',
          media: 'background',
        },
        prepare({title, logoCount, media}) {
          return {
            title: title || 'Homepage supporters',
            subtitle: `${logoCount || 0} logos`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'homepageContact',
      title: 'Homepage contact CTA',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'message',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'channels',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'type',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Email', value: 'email'},
                      {title: 'Phone', value: 'phone'},
                    ],
                    layout: 'radio',
                  },
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'label',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'href',
                  type: 'string',
                  description: 'Use mailto: for email or tel: for phone.',
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: {
                select: {
                  title: 'label',
                  subtitle: 'type',
                },
                prepare({title, subtitle}) {
                  return {title: title || 'Contact channel', subtitle}
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1),
        }),
        defineField({
          name: 'graphic',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          message: 'message',
          channelCount: 'channels.length',
          media: 'graphic',
        },
        prepare({message, channelCount, media}) {
          return {
            title: 'Homepage contact CTA',
            subtitle: message || `${channelCount || 0} channels`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoHero',
      title: 'What We Do hero',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in neon green.',
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          lineCount: 'titleLines.length',
          media: 'image',
        },
        prepare({title, lineCount, media}) {
          return {
            title: 'What We Do hero',
            subtitle: title || `${lineCount || 0} title lines`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoEducationQuote',
      title: 'What We Do education quote',
      type: 'object',
      icon: TextIcon,
      fields: [
        defineField({
          name: 'label',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'text',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
      ],
      preview: {
        select: {
          label: 'label',
          text: 'text',
        },
        prepare({label, text}) {
          return {
            title: label || 'What We Do education quote',
            subtitle: text,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoEducationCarousel',
      title: 'What We Do education carousel',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'background',
          title: 'Background image (old)',
          type: 'imageWithAlt',
          deprecated: {
            reason: 'Set a background image on each carousel item instead.',
          },
          readOnly: true,
          hidden: ({value}) => value === undefined,
          initialValue: undefined,
        }),
        defineField({
          name: 'items',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'number',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'title',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'description',
                  type: 'text',
                  rows: 3,
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'background',
                  title: 'Background image',
                  type: 'imageWithAlt',
                  description: 'Shown behind this item when it is active.',
                }),
                educationVariantField,
              ],
              preview: {
                select: {
                  number: 'number',
                  title: 'title',
                  variant: 'variant',
                  media: 'background',
                },
                prepare({number, title, variant, media}) {
                  return {
                    title: [number, title].filter(Boolean).join('. ') || 'Education item',
                    subtitle: variant,
                    media,
                  }
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1).required(),
        }),
      ],
      preview: {
        select: {
          itemCount: 'items.length',
          media: 'background',
        },
        prepare({itemCount, media}) {
          return {
            title: 'What We Do education carousel',
            subtitle: `${itemCount || 0} items`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoSplitStatement',
      title: 'What We Do split statement',
      type: 'object',
      icon: TextIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'text',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          text: 'text',
        },
        prepare({title, text}) {
          return {
            title: title || 'What We Do split statement',
            subtitle: text,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoImagePills',
      title: 'What We Do image with program pills',
      type: 'object',
      icon: ImagesIcon,
      fields: [
        defineField({
          name: 'image',
          type: 'imageWithAlt',
        }),
        defineField({
          name: 'items',
          title: 'Program pills',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'label',
                  type: 'text',
                  rows: 2,
                  validation: (rule) => rule.required(),
                }),
                pillVariantField,
              ],
              preview: {
                select: {
                  title: 'label',
                  subtitle: 'variant',
                },
                prepare({title, subtitle}) {
                  return {title: title || 'Program pill', subtitle}
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1).required(),
        }),
      ],
      preview: {
        select: {
          itemCount: 'items.length',
          media: 'image',
        },
        prepare({itemCount, media}) {
          return {
            title: 'What We Do image with program pills',
            subtitle: `${itemCount || 0} pills`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoHealth',
      title: 'What We Do health',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        titleField,
        defineField({
          name: 'text',
          type: 'text',
          rows: 3,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'cards',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'icon',
                  type: 'imageWithAlt',
                }),
              ],
              preview: {
                select: {
                  title: 'title',
                  media: 'icon',
                },
                prepare({title, media}) {
                  return {title: title || 'Health card', media}
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1),
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'title',
          cardCount: 'cards.length',
          media: 'image',
        },
        prepare({title, cardCount, media}) {
          return {
            title: title || 'What We Do health',
            subtitle: `${cardCount || 0} cards`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoImageQuote',
      title: 'What We Do image quote',
      type: 'object',
      icon: ImagesIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'text',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'background',
          title: 'Background image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          text: 'text',
          media: 'background',
        },
        prepare({title, text, media}) {
          return {
            title: title || 'What We Do image quote',
            subtitle: text,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoPillList',
      title: 'What We Do pill list',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'items',
          title: 'Program pills',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'label',
                  type: 'text',
                  rows: 2,
                  validation: (rule) => rule.required(),
                }),
                pillVariantField,
                defineField({
                  name: 'wide',
                  title: 'Full width',
                  type: 'boolean',
                  initialValue: false,
                }),
              ],
              preview: {
                select: {
                  title: 'label',
                  variant: 'variant',
                  wide: 'wide',
                },
                prepare({title, variant, wide}) {
                  return {
                    title: title || 'Program pill',
                    subtitle: wide ? `${variant || 'green'} - full width` : variant,
                  }
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1).required(),
        }),
      ],
      preview: {
        select: {
          itemCount: 'items.length',
        },
        prepare({itemCount}) {
          return {
            title: 'What We Do pill list',
            subtitle: `${itemCount || 0} pills`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whatWeDoSocialLearning',
      title: 'What We Do social learning',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'text',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
        }),
        defineField({
          name: 'programs',
          title: 'Program pills',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1),
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          programCount: 'programs.length',
          media: 'image',
        },
        prepare({title, programCount, media}) {
          return {
            title: title || 'What We Do social learning',
            subtitle: `${programCount || 0} programs`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'contactHero',
      title: 'Contact hero',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in neon green.',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          lineCount: 'titleLines.length',
        },
        prepare({title, lineCount}) {
          return {
            title: 'Contact hero',
            subtitle: title || `${lineCount || 0} title lines`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'contactDetailsForm',
      title: 'Contact details and form',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        titleField,
        introField,
        defineField({
          name: 'details',
          title: 'Contact details',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'type',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Phone', value: 'phone'},
                      {title: 'Email', value: 'email'},
                      {title: 'Location', value: 'location'},
                      {title: 'Working hours', value: 'hours'},
                    ],
                    layout: 'radio',
                  },
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'label',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'value',
                  type: 'text',
                  rows: 2,
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'href',
                  title: 'URL, mailto:, tel:, or anchor',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: {
                select: {
                  title: 'label',
                  subtitle: 'value',
                },
                prepare({title, subtitle}) {
                  return {title: title || 'Contact detail', subtitle}
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1),
        }),
        defineField({
          name: 'socials',
          title: 'Social links',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'type',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'YouTube', value: 'youtube'},
                      {title: 'Facebook', value: 'facebook'},
                      {title: 'LinkedIn', value: 'linkedin'},
                    ],
                    layout: 'radio',
                  },
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'label',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'href',
                  title: 'URL',
                  type: 'url',
                  validation: (rule) => rule.required(),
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
        defineField({
          name: 'form',
          type: 'object',
          fields: [
            defineField({
              name: 'id',
              title: 'Form ID',
              type: 'string',
              initialValue: 'contact-form',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'action',
              title: 'Submit action',
              type: 'string',
              description: 'Use a mailto: address or a future API endpoint.',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'fields',
              title: 'Short fields',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'label',
                      type: 'string',
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: 'id',
                      type: 'string',
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: 'type',
                      type: 'string',
                      initialValue: 'text',
                      options: {
                        list: [
                          {title: 'Text', value: 'text'},
                          {title: 'Email', value: 'email'},
                          {title: 'Telephone', value: 'tel'},
                        ],
                        layout: 'radio',
                      },
                      validation: (rule) => rule.required(),
                    }),
                  ],
                  preview: {
                    select: {
                      title: 'label',
                      subtitle: 'type',
                    },
                  },
                }),
              ],
              validation: (rule) => rule.min(1),
            }),
            defineField({
              name: 'addressField',
              title: 'Address field',
              type: 'object',
              fields: [
                defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
                defineField({name: 'id', type: 'string', validation: (rule) => rule.required()}),
                defineField({
                  name: 'type',
                  type: 'string',
                  initialValue: 'text',
                  options: {
                    list: [
                      {title: 'Text', value: 'text'},
                      {title: 'Email', value: 'email'},
                      {title: 'Telephone', value: 'tel'},
                    ],
                    layout: 'radio',
                  },
                  validation: (rule) => rule.required(),
                }),
              ],
            }),
            defineField({
              name: 'messageField',
              title: 'Message field',
              type: 'object',
              fields: [
                defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
                defineField({name: 'id', type: 'string', validation: (rule) => rule.required()}),
              ],
            }),
            defineField({
              name: 'submitLabel',
              type: 'string',
              initialValue: 'Submit',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      preview: {
        select: {
          title: 'title',
          detailCount: 'details.length',
        },
        prepare({title, detailCount}) {
          return {
            title: title || 'Contact details and form',
            subtitle: `${detailCount || 0} contact details`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'contactMap',
      title: 'Contact map',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'src',
          title: 'Map embed URL',
          type: 'url',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'title',
          title: 'Accessible title',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
      preview: {
        select: {
          title: 'title',
          subtitle: 'src',
        },
        prepare({title, subtitle}) {
          return {
            title: title || 'Contact map',
            subtitle,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'contactFaqs',
      title: 'Contact FAQs',
      type: 'object',
      icon: TextIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        introField,
        defineField({
          name: 'faqs',
          title: 'FAQs',
          type: 'array',
          of: [defineArrayMember({type: 'reference', to: [{type: 'faq'}]})],
          validation: (rule) => rule.min(1),
        }),
        defineField({
          name: 'items',
          title: 'Inline FAQs',
          description: 'Use only when this FAQ should not be reused elsewhere.',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'question',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'answer',
                  type: 'text',
                  rows: 4,
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: {
                select: {
                  title: 'question',
                  subtitle: 'answer',
                },
              },
            }),
          ],
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          faqCount: 'faqs.length',
          inlineCount: 'items.length',
        },
        prepare({title, faqCount, inlineCount}) {
          return {
            title: title || 'Contact FAQs',
            subtitle: `${faqCount || inlineCount || 0} FAQs`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whereWeWorkHero',
      title: 'Where We Work hero',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in neon green.',
        }),
        defineField({
          name: 'image',
          title: 'Map image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          lineCount: 'titleLines.length',
          media: 'image',
        },
        prepare({title, lineCount, media}) {
          return {
            title: 'Where We Work hero',
            subtitle: title || `${lineCount || 0} title lines`,
            media,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whereWeWorkOffices',
      title: 'Where We Work offices',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        titleField,
        introField,
        defineField({
          name: 'offices',
          title: 'Offices to show',
          type: 'array',
          of: [defineArrayMember({type: 'reference', to: [{type: 'office'}]})],
          validation: (rule) => rule.min(1),
        }),
        defineField({
          name: 'contactBar',
          title: 'Office contact bar',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'email',
              type: 'string',
              validation: (rule) => rule.email().required(),
            }),
            defineField({
              name: 'website',
              type: 'string',
              description: 'Example: www.childfund.org.kh',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      preview: {
        select: {
          title: 'title',
          officeCount: 'offices.length',
        },
        prepare({title, officeCount}) {
          return {
            title: title || 'Where We Work offices',
            subtitle: `${officeCount || 0} offices`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'whereWeWorkHistory',
      title: 'Where We Work history',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        titleField,
        defineField({
          name: 'items',
          title: 'History items',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'year',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'text',
                  type: 'text',
                  rows: 3,
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'image',
                  type: 'imageWithAlt',
                }),
              ],
              preview: {
                select: {
                  title: 'year',
                  subtitle: 'text',
                  media: 'image',
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1).required(),
        }),
      ],
      preview: {
        select: {
          title: 'title',
          itemCount: 'items.length',
        },
        prepare({title, itemCount}) {
          return {
            title: title || 'Where We Work history',
            subtitle: `${itemCount || 0} history items`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'theoryTeamHero',
      title: 'Theory and Team hero',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in neon green.',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          lineCount: 'titleLines.length',
        },
        prepare({title, lineCount}) {
          return {
            title: 'Theory and Team hero',
            subtitle: title || `${lineCount || 0} title lines`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'theoryTeamPovertyReasons',
      title: 'Theory and Team poverty reasons',
      type: 'object',
      icon: TextIcon,
      fields: [
        defineField({
          name: 'lead',
          title: 'Lead statement',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'items',
          title: 'Reason statements',
          type: 'array',
          of: [defineArrayMember({type: 'text', rows: 3})],
          validation: (rule) => rule.min(1).required(),
        }),
      ],
      preview: {
        select: {
          title: 'lead',
          itemCount: 'items.length',
        },
        prepare({title, itemCount}) {
          return {
            title: 'Theory and Team poverty reasons',
            subtitle: title || `${itemCount || 0} reasons`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'theoryTeamProgramThemes',
      title: 'Theory and Team program themes',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        introField,
        defineField({
          name: 'cards',
          title: 'Program theme cards',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'icon',
                  type: 'imageWithAlt',
                }),
                defineField({
                  name: 'variant',
                  title: 'Card color',
                  type: 'string',
                  initialValue: 'white',
                  options: {
                    list: [
                      {title: 'White', value: 'white'},
                      {title: 'Light green', value: 'green'},
                    ],
                    layout: 'radio',
                  },
                }),
              ],
              preview: {
                select: {
                  title: 'title',
                  subtitle: 'variant',
                  media: 'icon',
                },
              },
            }),
          ],
          validation: (rule) => rule.min(1).required(),
        }),
      ],
      preview: {
        select: {
          title: 'intro',
          cardCount: 'cards.length',
        },
        prepare({title, cardCount}) {
          return {
            title: 'Theory and Team program themes',
            subtitle: title || `${cardCount || 0} cards`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'theoryTeamLeadership',
      title: 'Theory and Team leadership',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'members',
          title: 'Team members',
          type: 'array',
          of: [defineArrayMember({type: 'reference', to: [{type: 'person'}]})],
          validation: (rule) => rule.min(1),
        }),
        defineField({
          name: 'cta',
          title: 'CTA',
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string'}),
            defineField({name: 'href', type: 'string'}),
          ],
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          memberCount: 'members.length',
        },
        prepare({title, memberCount}) {
          return {
            title: title || 'Theory and Team leadership',
            subtitle: `${memberCount || 0} team members`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'partnersCollaboratorsHero',
      title: 'Partners and Collaborators hero',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in neon green.',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          lineCount: 'titleLines.length',
        },
        prepare({title, lineCount}) {
          return {
            title: 'Partners and Collaborators hero',
            subtitle: title || `${lineCount || 0} title lines`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'partnersIntro',
      title: 'Partners intro',
      type: 'object',
      icon: TextIcon,
      fields: [
        defineField({
          name: 'text',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'label',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'background',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'label',
          subtitle: 'text',
          media: 'background',
        },
      },
    }),
    defineArrayMember({
      name: 'partnersList',
      title: 'Partners list',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'partners',
          title: 'Partners to show',
          type: 'array',
          of: [defineArrayMember({type: 'reference', to: [{type: 'partner'}]})],
          validation: (rule) => rule.min(1),
        }),
      ],
      preview: {
        select: {
          partnerCount: 'partners.length',
        },
        prepare({partnerCount}) {
          return {
            title: 'Partners list',
            subtitle: `${partnerCount || 0} partners`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'collaboratorsIntro',
      title: 'Collaborators intro',
      type: 'object',
      icon: TextIcon,
      fields: [
        defineField({
          name: 'label',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'text',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
      ],
      preview: {
        select: {
          title: 'label',
          subtitle: 'text',
        },
      },
    }),
    defineArrayMember({
      name: 'collaboratorsLogoGrid',
      title: 'Collaborators logo grid',
      type: 'object',
      icon: ImagesIcon,
      fields: [
        defineField({
          name: 'collaborators',
          title: 'Collaborators to show',
          type: 'array',
          of: [defineArrayMember({type: 'reference', to: [{type: 'partner'}]})],
          validation: (rule) => rule.min(1),
        }),
        defineField({
          name: 'logos',
          title: 'Inline logos',
          description: 'Use this only when a logo should not be reused as a partner/collaborator document.',
          type: 'array',
          of: [defineArrayMember({type: 'imageWithAlt'})],
        }),
      ],
      preview: {
        select: {
          collaboratorCount: 'collaborators.length',
          logoCount: 'logos.length',
        },
        prepare({collaboratorCount, logoCount}) {
          return {
            title: 'Collaborators logo grid',
            subtitle: `${collaboratorCount || logoCount || 0} logos`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'storiesHero',
      title: 'Stories hero',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in neon green.',
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          media: 'image',
        },
        prepare({title, media}) {
          return {title: title || 'Stories hero', media}
        },
      },
    }),
    defineArrayMember({
      name: 'storiesListing',
      title: 'Stories listing',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          description: 'Internal label only. Stories are pulled from published Story documents.',
        }),
      ],
      preview: {
        prepare() {
          return {
            title: 'Stories listing',
            subtitle: 'Shows published stories/blog posts',
          }
        },
      },
    }),
    defineArrayMember({
      name: 'mediaPressReleaseHero',
      title: 'Media and Publications hero',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in neon green.',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          lineCount: 'titleLines.length',
        },
        prepare({title, lineCount}) {
          return {
            title: 'Media and Publications hero',
            subtitle: title || `${lineCount || 0} title lines`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'featuredVideosSection',
      title: 'Featured videos',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          description: 'Internal label only. Videos are pulled from Featured video documents.',
        }),
      ],
      preview: {
        prepare() {
          return {
            title: 'Featured videos',
            subtitle: 'Shows featured video documents',
          }
        },
      },
    }),
    defineArrayMember({
      name: 'publicationTopicsSection',
      title: 'Publication topics',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          description: 'Internal label only. Topics are pulled from Publication topic documents.',
        }),
      ],
      preview: {
        prepare() {
          return {
            title: 'Publication topics',
            subtitle: 'Shows publication topic documents',
          }
        },
      },
    }),
    defineArrayMember({
      name: 'mediaReleasesSection',
      title: 'Media releases',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          description: 'Internal label only. Releases are pulled from Media release documents.',
        }),
      ],
      preview: {
        prepare() {
          return {
            title: 'Media releases',
            subtitle: 'Shows media release documents',
          }
        },
      },
    }),
    defineArrayMember({
      name: 'opportunityHero',
      title: 'Opportunity hero',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'titleLines',
          title: 'Title lines',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (rule) => rule.min(1).required(),
        }),
        defineField({
          name: 'highlight',
          type: 'string',
          description: 'Optional word or line to emphasize in neon green.',
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
        }),
      ],
      preview: {
        select: {
          title: 'titleLines.0',
          media: 'image',
        },
        prepare({title, media}) {
          return {title: title || 'Opportunity hero', media}
        },
      },
    }),
    defineArrayMember({
      name: 'opportunityOpenings',
      title: 'Opportunity openings',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          description: 'Internal label only. Openings are pulled from Job opportunity documents.',
        }),
      ],
      preview: {
        prepare() {
          return {
            title: 'Opportunity openings',
            subtitle: 'Shows open job opportunity documents',
          }
        },
      },
    }),
    defineArrayMember({
      name: 'textSection',
      title: 'Text section',
      type: 'object',
      icon: TextIcon,
      fields: [
        defineField({name: 'title', type: 'string'}),
        defineField({name: 'body', type: 'articleBody'}),
      ],
      preview: {
        select: {
          title: 'title',
        },
        prepare({title}) {
          return {
            title: title || 'Text section',
            subtitle: 'Rich text content',
          }
        },
      },
    }),
    defineArrayMember({
      name: 'featureCards',
      title: 'Feature cards',
      type: 'object',
      icon: ComponentIcon,
      fields: [
        defineField({name: 'title', type: 'string'}),
        defineField({
          name: 'items',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
                defineField({name: 'description', type: 'text', rows: 3}),
                defineField({name: 'image', type: 'imageWithAlt'}),
              ],
            }),
          ],
        }),
      ],
      preview: {
        select: {
          title: 'title',
          itemCount: 'items.length',
        },
        prepare({title, itemCount}) {
          return {
            title: title || 'Feature cards',
            subtitle: `${itemCount || 0} cards`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'logoGrid',
      title: 'Logo grid',
      type: 'object',
      icon: ImagesIcon,
      fields: [
        defineField({name: 'title', type: 'string'}),
        defineField({
          name: 'logos',
          type: 'array',
          of: [defineArrayMember({type: 'imageWithAlt'})],
        }),
      ],
      preview: {
        select: {
          title: 'title',
          logoCount: 'logos.length',
        },
        prepare({title, logoCount}) {
          return {
            title: title || 'Logo grid',
            subtitle: `${logoCount || 0} logos`,
          }
        },
      },
    }),
    defineArrayMember({
      name: 'contactBand',
      title: 'Contact band',
      type: 'object',
      fields: [
        backgroundColorField,
      ],
      preview: {
        select: {
          backgroundColor: 'backgroundColor',
        },
        prepare({backgroundColor}) {
          return {
            title: 'Contact band',
            subtitle: `Background: ${backgroundColor || 'white'}`,
          }
        },
      },
    }),
  ],
})
