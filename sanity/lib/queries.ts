import {defineQuery} from 'next-sanity'

const imageFields = `
  alt,
  caption,
  "src": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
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
      items[]{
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
      items[]{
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
      items[]{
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
      items[]{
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
