import {type SchemaTypeDefinition} from 'sanity'
import {articleBody} from './objects/articleBody'
import {imageWithAlt} from './objects/imageWithAlt'
import {link} from './objects/link'
import {pageSections} from './objects/pageSections'
import {seo} from './objects/seo'
import {author} from './documents/author'
import {category} from './documents/category'
import {faq} from './documents/faq'
import {jobOpportunity} from './documents/jobOpportunity'
import {mediaRelease} from './documents/mediaRelease'
import {office} from './documents/office'
import {page} from './documents/page'
import {partner} from './documents/partner'
import {person} from './documents/person'
import {publication} from './documents/publication'
import {publicationTopic} from './documents/publicationTopic'
import {siteSettings} from './documents/siteSettings'
import {story} from './documents/story'
import {video} from './documents/video'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [
    siteSettings,
    page,
    story,
    author,
    category,
    publicationTopic,
    publication,
    mediaRelease,
    video,
    jobOpportunity,
    office,
    person,
    partner,
    faq,
    imageWithAlt,
    link,
    seo,
    articleBody,
    pageSections,
  ],
}
