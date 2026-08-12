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
        icon{${imageFields}}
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
