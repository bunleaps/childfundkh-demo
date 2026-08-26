import {CogIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

function pageLinkFields() {
  return [
    defineField({
      name: 'isHidden',
      title: 'Hide this item',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'page',
      title: 'Page',
      type: 'reference',
      to: [{type: 'page'}],
      description: 'Pick an existing page. The label and URL are resolved automatically.',
    }),
    defineField({
      name: 'label',
      title: 'Label override',
      type: 'string',
      description: 'Optional. Defaults to the selected page title.',
    }),
    defineField({
      name: 'href',
      title: 'Custom URL override',
      type: 'string',
      description: 'Optional. Use for anchors, external links, or redirects; overrides the selected page URL.',
    }),
  ]
}

type PageLinkValue = {
  href?: string
  isHidden?: boolean
  label?: string
  page?: {_ref?: string}
}

type HeaderNavigationValue = PageLinkValue & {
  children?: PageLinkValue[]
}

function hasPageOrCustomUrl(item?: PageLinkValue) {
  return Boolean(item?.page?._ref || item?.href?.trim())
}

function hasVisibleDropdownLink(item?: HeaderNavigationValue) {
  return Boolean(item?.children?.some((child) => child.isHidden !== true && hasPageOrCustomUrl(child)))
}

function preparePageLinkPreview({
  href,
  isHidden,
  label,
  pageId,
  pageSlug,
  pageTemplate,
  pageTitle,
}: {
  href?: string
  isHidden?: boolean
  label?: string
  pageId?: string
  pageSlug?: string
  pageTemplate?: string
  pageTitle?: string
}) {
  const title = label || pageTitle || 'Navigation item'
  const pageHref = resolvePageHref({pageId, pageSlug, pageTemplate})
  const subtitle = href || pageHref || 'Choose a page or URL'

  return {
    title: isHidden ? `${title} (hidden)` : title,
    subtitle,
  }
}

function resolvePageHref({
  pageId,
  pageSlug,
  pageTemplate,
}: {
  pageId?: string
  pageSlug?: string
  pageTemplate?: string
}) {
  if (pageId === 'homePage' || pageTemplate === 'home') return '/'
  if (pageId === 'whereWeWorkPage' || pageTemplate === 'whereWeWork') return '/about-us/where-we-work'
  if (pageId === 'theoryAndTeamPage' || pageTemplate === 'theoryAndTeam') return '/about-us/theory-and-team'
  if (pageId === 'partnersCollaboratorsPage' || pageTemplate === 'partnersCollaborators') {
    return '/about-us/our-partners-collaborators'
  }
  if (pageId === 'storiesPage' || pageTemplate === 'stories') return '/stories'
  if (pageId === 'mediaPressReleasePage' || pageTemplate === 'mediaPressRelease') {
    return '/media-press-release'
  }
  if (pageId === 'opportunityPage' || pageTemplate === 'opportunity') return '/opportunity'
  if (pageId === 'contactPage' || pageTemplate === 'contact') return '/contact-us'

  return pageSlug ? `/${pageSlug}` : undefined
}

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
      title: 'Header navigation',
      description: 'Pick existing pages, drag to reorder them, and hide anything you do not want in the top navigation.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          validation: (rule) =>
            rule.custom((item: HeaderNavigationValue | undefined) => {
              if (!item || hasPageOrCustomUrl(item)) {
                return true
              }

              if (item.label?.trim() && hasVisibleDropdownLink(item)) {
                return true
              }

              return 'Choose a page, enter a custom URL, or add a label with at least one dropdown link.'
            }),
          fields: [
            ...pageLinkFields(),
            defineField({
              name: 'children',
              title: 'Dropdown links',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'navigationChild',
                  type: 'object',
                  validation: (rule) =>
                    rule.custom((item: {page?: {_ref?: string}; href?: string} | undefined) => {
                      if (!item || item.page?._ref || item.href?.trim()) {
                        return true
                      }

                      return 'Choose a page or enter a custom URL.'
                    }),
                  fields: pageLinkFields(),
                  preview: {
                    select: {
                      href: 'href',
                      isHidden: 'isHidden',
                      label: 'label',
                      pageId: 'page._id',
                      pageSlug: 'page.slug.current',
                      pageTemplate: 'page.template',
                      pageTitle: 'page.title',
                    },
                    prepare: preparePageLinkPreview,
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              href: 'href',
              isHidden: 'isHidden',
              label: 'label',
              pageId: 'page._id',
              pageSlug: 'page.slug.current',
              pageTemplate: 'page.template',
              pageTitle: 'page.title',
            },
            prepare: preparePageLinkPreview,
          },
        }),
      ],
    }),
    defineField({
      name: 'footerNavigation',
      title: 'Footer navigation',
      description: 'Create the footer columns separately from the header navigation.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'isHidden',
              title: 'Hide this column',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'links',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'footerNavigationLink',
                  type: 'object',
                  validation: (rule) =>
                    rule.custom((item: {page?: {_ref?: string}; href?: string} | undefined) => {
                      if (!item || item.page?._ref || item.href?.trim()) {
                        return true
                      }

                      return 'Choose a page or enter a custom URL.'
                    }),
                  fields: pageLinkFields(),
                  preview: {
                    select: {
                      href: 'href',
                      isHidden: 'isHidden',
                      label: 'label',
                      pageId: 'page._id',
                      pageSlug: 'page.slug.current',
                      pageTemplate: 'page.template',
                      pageTitle: 'page.title',
                    },
                    prepare: preparePageLinkPreview,
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              isHidden: 'isHidden',
              title: 'title',
            },
            prepare({isHidden, title}: {isHidden?: boolean; title?: string}) {
              const previewTitle = title || 'Footer column'

              return {
                title: isHidden ? `${previewTitle} (hidden)` : previewTitle,
                subtitle: 'Footer navigation column',
              }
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
