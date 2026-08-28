import {defineQuery} from 'next-sanity'

const imageFields = `
  alt,
  caption,
  "src": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
`

const seoFields = `
  title,
  description,
  keywords,
  image{${imageFields}}
`

const pageHrefField = `
  select(
    page->_id == "homePage" || page->template == "home" => "/",
    page->_id == "whereWeWorkPage" || page->template == "whereWeWork" => "/about-us/where-we-work",
    page->_id == "theoryAndTeamPage" || page->template == "theoryAndTeam" => "/about-us/theory-and-team",
    page->_id == "partnersCollaboratorsPage" || page->template == "partnersCollaborators" => "/about-us/our-partners-collaborators",
    page->_id == "storiesPage" || page->template == "stories" => "/stories",
    page->_id == "mediaPressReleasePage" || page->template == "mediaPressRelease" => "/media-press-release",
    page->_id == "opportunityPage" || page->template == "opportunity" => "/opportunity",
    page->_id == "contactPage" || page->template == "contact" => "/contact-us",
    defined(page->slug.current) => "/" + page->slug.current
  )
`

const navigationLinkFields = `
  _key,
  "label": coalesce(label, page->title),
  "href": coalesce(href, ${pageHrefField})
`

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    title,
    logo{${imageFields}},
    footerLogo{${imageFields}},
    navigation[isHidden != true]{
      ${navigationLinkFields},
      children[isHidden != true]{
        ${navigationLinkFields}
      }
    },
    footerNavigation[isHidden != true]{
      _key,
      title,
      links[isHidden != true]{
        ${navigationLinkFields}
      }
    },
    footerDescription,
    address,
    socialLinks[]{
      label,
      href
    },
    contactChannels[]{
      label,
      href
    }
  }
`)

const articleBodyFields = `
  ...,
  _type == "storyImage" => {
    image{${imageFields}},
    "src": coalesce(image.asset->url, asset->url),
    "width": coalesce(image.asset->metadata.dimensions.width, asset->metadata.dimensions.width),
    "height": coalesce(image.asset->metadata.dimensions.height, asset->metadata.dimensions.height)
  }
`

const storyContentFields = `
  ...,
  _type == "storyText" => {
    text[]{
      ...
    }
  },
  _type == "storyTextBlock" => {
    text[]{
      ...
    }
  },
  photo{${imageFields}},
  image{${imageFields}},
  _type == "storyImageBlock" => {
    caption,
    image{${imageFields}}
  },
  _type == "storyQuoteBlock" => {
    text,
    textPosition
  },
  _type == "image" => {
    ${imageFields}
  },
  _type == "storyInlineImage" => {
    alt,
    caption,
    photo{${imageFields}},
    "src": coalesce(asset->url, photo.asset->url),
    "width": coalesce(asset->metadata.dimensions.width, photo.asset->metadata.dimensions.width),
    "height": coalesce(asset->metadata.dimensions.height, photo.asset->metadata.dimensions.height)
  },
  _type == "storyBodyImage" => {
    ${imageFields}
  }
`

const pageFields = `
  _id,
  title,
  template,
  seo{${seoFields}},
  sections[]{
    ...,
    image{${imageFields}},
    background{${imageFields}},
    graphic{${imageFields}},
    "rawItems": items,
    items[]{
      "value": @,
      ...,
      icon{${imageFields}},
      image{${imageFields}},
      background{${imageFields}}
    },
    cards[]{
      ...,
      icon{${imageFields}},
      image{${imageFields}}
    },
    logos[]{${imageFields}},
    stories[]->{
      _id,
      title,
      "slug": slug.current,
      excerpt,
      publishedAt,
      featuredImage{${imageFields}}
    },
    offices[]->{
      _id,
      name,
      image{${imageFields}},
      address,
      mailbox,
      phone,
      mapUrl,
      sortOrder
    },
    members[]->{
      _id,
      name,
      role,
      photo{${imageFields}},
      bio,
      sortOrder
    },
    partners[]->{
      _id,
      name,
      kind,
      logo{${imageFields}},
      description,
      website,
      sortOrder
    },
    collaborators[]->{
      _id,
      name,
      kind,
      logo{${imageFields}},
      description,
      website,
      sortOrder
    },
    faqs[]->{
      _id,
      question,
      answer,
      sortOrder
    }
  }
`

const storyFields = `
  _id,
  title,
  "slug": slug.current,
  status,
  publishedAt,
  excerpt,
  featuredImage{${imageFields}},
  author->{_id, name, role, image{${imageFields}}},
  categories[]->{_id, title, "slug": slug.current},
  content[]{${storyContentFields}},
  seo{${seoFields}}
`

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "page" && (_id == "homePage" || template == "home" || slug.current == "home")][0]{
    _id,
    title,
    template,
    seo{
      title,
      description,
      keywords,
      image{${imageFields}}
    },
    sections[]{
      ...,
      image{${imageFields}},
      background{${imageFields}},
      graphic{${imageFields}},
      "rawItems": items,
      items[]{
        "value": @,
        ...,
        icon{${imageFields}},
        image{${imageFields}},
        background{${imageFields}}
      },
      cards[]{
        ...,
        icon{${imageFields}},
        image{${imageFields}}
      },
      logos[]{${imageFields}},
      stories[]->{
        _id,
        title,
        "slug": slug.current,
        excerpt,
        publishedAt,
        featuredImage{${imageFields}}
      }
    }
  }
`)

export const PAGE_BY_ID_QUERY = defineQuery(`
  *[_type == "page" && _id == $id][0]{
    ${pageFields}
  }
`)

export const PAGE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "page" && slug.current == $slug][0]{
    ${pageFields}
  }
`)

export const CONTACT_PAGE_QUERY = defineQuery(`
  *[_type == "page" && (_id == "contactPage" || template == "contact" || slug.current == "contact-us")][0]{
    _id,
    title,
    template,
    seo{
      title,
      description,
      keywords,
      image{${imageFields}}
    },
    sections[]{
      ...,
      image{${imageFields}},
      background{${imageFields}},
      graphic{${imageFields}},
      "rawItems": items,
      items[]{
        "value": @,
        ...,
        icon{${imageFields}},
        image{${imageFields}},
        background{${imageFields}}
      },
      cards[]{
        ...,
        icon{${imageFields}},
        image{${imageFields}}
      },
      logos[]{${imageFields}},
      faqs[]->{
        _id,
        question,
        answer,
        sortOrder
      },
      stories[]->{
        _id,
        title,
        "slug": slug.current,
        excerpt,
        publishedAt,
        featuredImage{${imageFields}}
      }
    }
  }
`)

export const WHAT_WE_DO_PAGE_QUERY = defineQuery(`
  *[_type == "page" && (_id == "whatWeDoPage" || template == "whatWeDo" || slug.current == "what-we-do")][0]{
    _id,
    title,
    template,
    seo{
      title,
      description,
      keywords,
      image{${imageFields}}
    },
    sections[]{
      ...,
      image{${imageFields}},
      background{${imageFields}},
      graphic{${imageFields}},
      "rawItems": items,
      items[]{
        "value": @,
        ...,
        icon{${imageFields}},
        image{${imageFields}},
        background{${imageFields}}
      },
      cards[]{
        ...,
        icon{${imageFields}},
        image{${imageFields}}
      },
      logos[]{${imageFields}},
      stories[]->{
        _id,
        title,
        "slug": slug.current,
        excerpt,
        publishedAt,
        featuredImage{${imageFields}}
      }
    }
  }
`)

export const WHERE_WE_WORK_PAGE_QUERY = defineQuery(`
  *[_type == "page" && (_id == "whereWeWorkPage" || template == "whereWeWork" || slug.current == "where-we-work")][0]{
    _id,
    title,
    template,
    seo{
      title,
      description,
      keywords,
      image{${imageFields}}
    },
    sections[]{
      ...,
      image{${imageFields}},
      background{${imageFields}},
      graphic{${imageFields}},
      "rawItems": items,
      items[]{
        "value": @,
        ...,
        icon{${imageFields}},
        image{${imageFields}},
        background{${imageFields}}
      },
      cards[]{
        ...,
        icon{${imageFields}},
        image{${imageFields}}
      },
      offices[]->{
        _id,
        name,
        image{${imageFields}},
        address,
        mailbox,
        phone,
        mapUrl,
        sortOrder
      },
      logos[]{${imageFields}},
      stories[]->{
        _id,
        title,
        "slug": slug.current,
        excerpt,
        publishedAt,
        featuredImage{${imageFields}}
      }
    }
  }
`)

export const PUBLICATION_TOPIC_SLUGS_QUERY = defineQuery(`
  *[_type == "publicationTopic" && defined(slug.current)]{
    "slug": slug.current
  }
`)

export const PUBLICATION_TOPICS_QUERY = defineQuery(`
  *[_type == "publicationTopic" && defined(slug.current)] | order(title asc){
    _id,
    title,
    "slug": slug.current,
    description,
    coverImage{${imageFields}},
    "publications": *[_type == "publication" && topic._ref == ^._id]
      | order(publishedAt desc, title asc)[0...1]{
        coverImage{${imageFields}}
      }
  }
`)

export const PUBLICATION_TOPIC_QUERY = defineQuery(`
  *[_type == "publicationTopic" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    description,
    coverImage{${imageFields}},
    "publications": *[_type == "publication" && topic._ref == ^._id]
      | order(publishedAt desc, title asc){
        _id,
        title,
        publishedAt,
        coverImage{${imageFields}},
        "fileUrl": file.asset->url,
        "externalUrl": externalUrl,
        seo{
          title,
          description,
          keywords,
          image{${imageFields}}
        }
    }
  }
`)

export const FEATURED_VIDEOS_QUERY = defineQuery(`
  *[_type == "video" && defined(title) && defined(url)] | order(_createdAt asc){
    _id,
    title,
    url,
    description,
    thumbnail{${imageFields}}
  }
`)

export const STORIES_QUERY = defineQuery(`
  *[_type == "story" && status == "published" && defined(slug.current)]
    | order(publishedAt desc, _createdAt desc){
      ${storyFields}
    }
`)

export const STORY_SLUGS_QUERY = defineQuery(`
  *[_type == "story" && status == "published" && defined(slug.current)]{
    "slug": slug.current
  }
`)

export const STORY_BY_SLUG_QUERY = defineQuery(`
  *[_type == "story" && status == "published" && slug.current == $slug][0]{
    ${storyFields}
  }
`)

export const JOBS_QUERY = defineQuery(`
  *[_type == "jobOpportunity" && status == "open" && defined(slug.current)]
    | order(deadline asc, _createdAt desc){
      _id,
      title,
      "slug": slug.current,
      location,
      position,
      employmentType,
      deadline,
      applyLabel
    }
`)

export const JOB_SLUGS_QUERY = defineQuery(`
  *[_type == "jobOpportunity" && status != "hidden" && defined(slug.current)]{
    "slug": slug.current
  }
`)

export const JOB_BY_SLUG_QUERY = defineQuery(`
  *[_type == "jobOpportunity" && status != "hidden" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    status,
    location,
    position,
    employmentType,
    deadline,
    description[]{${articleBodyFields}},
    scope,
    criteria,
    "jobDescriptionFileUrl": jobDescriptionFile.asset->url,
    applyLabel,
    seo{${seoFields}}
  }
`)

export const MEDIA_RELEASES_QUERY = defineQuery(`
  *[_type == "mediaRelease" && defined(title)] | order(publishedAt desc, _createdAt desc){
    _id,
    title,
    publishedAt,
    summary,
    coverSource,
    coverImage{${imageFields}},
    "fileUrl": file.asset->url,
    "fileName": file.asset->originalFilename,
    "fileMimeType": file.asset->mimeType,
    externalUrl
  }
`)
