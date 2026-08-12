import {CaseIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const jobOpportunity = defineType({
  name: 'jobOpportunity',
  title: 'Job opportunities',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      type: 'string',
      initialValue: 'open',
      options: {
        list: [
          {title: 'Open', value: 'open'},
          {title: 'Closed', value: 'closed'},
          {title: 'Hidden', value: 'hidden'},
        ],
        layout: 'radio',
      },
    }),
    defineField({name: 'location', type: 'string'}),
    defineField({name: 'position', type: 'string'}),
    defineField({name: 'employmentType', type: 'string', initialValue: 'Consultant'}),
    defineField({name: 'deadline', type: 'date'}),
    defineField({name: 'description', type: 'articleBody'}),
    defineField({
      name: 'scope',
      title: 'Consultant outputs',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'criteria',
      title: 'Selection criteria',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({name: 'jobDescriptionFile', type: 'file'}),
    defineField({name: 'applyLabel', type: 'string', initialValue: 'Apply for this job'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  preview: {
    select: {
      title: 'title',
      status: 'status',
      location: 'location',
      deadline: 'deadline',
    },
    prepare({title, status, location, deadline}) {
      const details = [status || 'draft', location, deadline].filter(Boolean).join(' - ')

      return {
        title: title || 'New job opportunity',
        subtitle: details || 'Job opportunity',
      }
    },
  },
})
