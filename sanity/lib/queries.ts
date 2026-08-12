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
    seo,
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

export const WHAT_WE_DO_PAGE_QUERY = defineQuery(`
  *[_type == "page" && (_id == "whatWeDoPage" || template == "whatWeDo" || slug.current == "what-we-do")][0]{
    _id,
    title,
    template,
    seo,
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
