import {
  CaseIcon,
  CogIcon,
  DocumentIcon,
  DocumentPdfIcon,
  DocumentTextIcon,
  HelpCircleIcon,
  HomeIcon,
  PlayIcon,
  TagsIcon,
  UsersIcon,
} from '@sanity/icons'
import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Website content')
    .items([
      S.listItem()
        .title('Site settings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Site settings'),
        ),

      S.divider(),

      S.listItem()
        .title('Pages')
        .icon(DocumentIcon)
        .child(
          S.list()
            .title('Pages')
            .items([
              S.documentTypeListItem('page').title('All pages'),
              S.divider(),
              S.listItem()
                .title('Homepage')
                .icon(HomeIcon)
                .child(S.document().schemaType('page').documentId('homePage').title('Homepage')),
              S.listItem()
                .title('What We Do')
                .child(S.document().schemaType('page').documentId('whatWeDoPage').title('What We Do')),
              S.listItem()
                .title('Where We Work')
                .child(S.document().schemaType('page').documentId('whereWeWorkPage').title('Where We Work')),
              S.listItem()
                .title('Theory and Team')
                .child(S.document().schemaType('page').documentId('theoryAndTeamPage').title('Theory and Team')),
              S.listItem()
                .title('Partners and Collaborators')
                .child(
                  S.document()
                    .schemaType('page')
                    .documentId('partnersCollaboratorsPage')
                    .title('Partners and Collaborators'),
                ),
              S.listItem()
                .title('Stories')
                .child(S.document().schemaType('page').documentId('storiesPage').title('Stories')),
              S.listItem()
                .title('Media and Publications')
                .child(
                  S.document()
                    .schemaType('page')
                    .documentId('mediaPressReleasePage')
                    .title('Media and Publications'),
                ),
              S.listItem()
                .title('Opportunity')
                .child(S.document().schemaType('page').documentId('opportunityPage').title('Opportunity')),
              S.listItem()
                .title('Contact')
                .child(S.document().schemaType('page').documentId('contactPage').title('Contact')),
            ]),
        ),

      S.listItem()
        .title('Stories / Blog')
        .icon(DocumentTextIcon)
        .child(
          S.list()
            .title('Stories / Blog')
            .items([
              S.documentTypeListItem('story').title('Stories'),
              S.documentTypeListItem('author').title('Authors'),
              S.documentTypeListItem('category').title('Categories').icon(TagsIcon),
            ]),
        ),

      S.listItem()
        .title('Media & Publications')
        .icon(DocumentPdfIcon)
        .child(
          S.list()
            .title('Media & Publications')
            .items([
              S.documentTypeListItem('publicationTopic').title('Publication topics'),
              S.documentTypeListItem('publication').title('Publications'),
              S.documentTypeListItem('mediaRelease').title('Media releases'),
              S.documentTypeListItem('video').title('Featured videos').icon(PlayIcon),
            ]),
        ),

      S.listItem()
        .title('Opportunities')
        .icon(CaseIcon)
        .child(S.documentTypeList('jobOpportunity').title('Job opportunities')),

      S.listItem()
        .title('Reusable content')
        .icon(UsersIcon)
        .child(
          S.list()
            .title('Reusable content')
            .items([
              S.documentTypeListItem('office').title('Offices'),
              S.documentTypeListItem('person').title('People'),
              S.documentTypeListItem('partner').title('Partners and collaborators'),
              S.documentTypeListItem('faq').title('FAQs').icon(HelpCircleIcon),
            ]),
        ),
    ])
