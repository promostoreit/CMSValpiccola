import {ControlsIcon} from '@sanity/icons'
export default {
  name: 'navbar',
  type: 'document',
  icon: ControlsIcon,
  title: 'Navbar',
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
      name: 'firstLevelCategory',
      title: 'First Level Category',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              type: 'string',
              title: 'Title'
            },
            {
              name: 'page',
              type: 'reference',
              title: 'Page',
              to: [
                { type: 'page' }
              ]
            },
            {
              name: 'secondLevelCategory',
              title: 'Second Level Category',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    {
                      name: 'title',
                      type: 'string',
                      title: 'Title'
                    },
                    {
                      name: 'page',
                      type: 'reference',
                      title: 'Page',
                      to: [
                        { type: 'page' }
                      ]
                    },
                    {
                      name: 'thirdLevelCategory',
                      title: 'Third Level Category',
                      type: 'array',
                      of: [
                        {
                          type: 'object',
                          fields: [
                            {
                              name: 'title',
                              type: 'string',
                              title: 'Title'
                            },
                            {
                              name: 'page',
                              type: 'reference',
                              title: 'Page',
                              to: [
                                { type: 'page' }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
