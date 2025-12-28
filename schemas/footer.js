import {ControlsIcon} from '@sanity/icons'
export default {
  name: 'footer',
  type: 'document',
  icon: ControlsIcon,
  title: 'Footer',
  preview: {
    select: {
      title: 'title'
    },
    prepare(selection) {
      const {title} = selection
      return {
        title: title
      }
    }
  },
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title'
    },
    {
      name: 'legal',
      title: 'Legal',
      type: 'object',
      fields: [
        {
          name: 'categoryTitle',
          type: 'string',
          title: 'Category Title'
        },
        { 
          name: 'listPages',
          title: 'List Pages',
          type: 'object',
          fields: [
            {
              title: 'Pages',
              name: 'pages',
              type: 'array',
              of: [
                {
                  title: 'Page',
                  name: 'page',
                  type: 'reference',
                  to: [
                    { type: 'page' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      name: 'pagesLink',
      title: 'Pages Link',
      type: 'object',
      fields: [
        {
          name: 'categoryTitle',
          type: 'string',
          title: 'Category Title'
        },
        { 
          name: 'listPages',
          title: 'List Pages',
          type: 'object',
          fields: [
            {
              title: 'Pages',
              name: 'pages',
              type: 'array',
              of: [
                {
                  title: 'Page',
                  name: 'page',
                  type: 'reference',
                  to: [
                    { type: 'page' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      name: 'email',
      type: 'string',
      title: 'Email',
    },
    {
      name: 'rights',
      type: 'string',
      title: 'Rights',
    },
    {
      name: 'companyId',
      type: 'string',
      title: 'Company ID',
    },
    {
      name: 'reference',
      type: 'string',
      title: 'Reference',
    },
  ]
}
