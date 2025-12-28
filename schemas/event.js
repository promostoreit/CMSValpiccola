import metadata from './components/metadata'
import { 
  BasketIcon, 
  DashboardIcon, 
  ComposeIcon, 
  CogIcon,
  CalendarIcon,
  ActivityIcon,
  DocumentSheetIcon
} from '@sanity/icons'

export default {
  name: 'event',
  type: 'document',
	title: 'Event',
  icon: BasketIcon,
  preview: {
    select: {
      slug: 'slug'
    },
    prepare(selection) {
      const {slug} = selection
      return {
        title: slug["current"]
      }
    }
  },
  groups: [
    {
      name: 'main',
      title: 'Main',
      icon: DashboardIcon,
      default: true
    },
    {
      name: 'content',
      title: 'Content',
      icon: ComposeIcon,
    },
    {
      name: 'details',
      title: 'Details',
      icon: DocumentSheetIcon,
    },
    {
      name: 'date',
      title: 'Date',
      icon: CalendarIcon,
    },
    {
      name: 'seo',
      title: 'SEO',
      icon: CogIcon,
    }
  ],
  fields: [
    {
      name: 'isActive',
      type: 'boolean',
      title: 'Is Active',
      initialValue: true,
      group: 'main'
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      group: 'main'
    },
    {
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
      group: 'main'
    },
    {
      name: 'title',
      type: 'string',
      title: 'Title',
      group: 'main'
    },
    {
      name: 'startDate',
      type: 'document',
      title: 'Start Date',
      group: 'date',
      fields: [
        {
          name: 'value',
          type: 'string',
          title: 'Value'
        }
      ]
    },
    {
      name: 'endDate',
      type: 'document',
      title: 'End Date',
      group: 'date',
      fields: [
        {
          name: 'value',
          type: 'string',
          title: 'Value'
        }
      ]
    },
    {
      name: 'intro',
      type: 'text',
      title: 'Intro',
      group: 'main'
    },
    {
      name: 'location',
      type: 'document',
      title: 'Location',
      group: 'details',
      fields: [
        {
          name: 'value',
          type: 'string',
          title: 'Value'
        }
      ]
    },
    {
      title: 'Text', 
      name: 'text',
      type: 'array',
      group: 'content',
      of: [
        {type: 'imageCustom'},
        {type: 'file'},
        {type: 'carousel'},
        {type: 'faqs'},
        {type: 'geojson'},
        {type: 'openingHours'},
        {type: 'button'},
        {type: 'hub'},
        {type: 'simpleParagraph'},
        {type: 'parkingArea'},
        {type: 'warning'},
        {type: 'table'},
        {
          type: 'block',
          marks: {
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'External link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL'
                  },
                  {
                    title: 'Open in new tab',
                    name: 'blank',
                    description: 'When clicked open a new tab',
                    type: 'boolean'
                  }
                ]
              },
              {
                name: 'internalLink',
                type: 'object',
                title: 'Internal link',
                fields: [
                  {
                    name: 'reference',
                    type: 'reference',
                    title: 'Reference',
                    to: [
                      { type: 'page' },
                    ]
                  }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      title: 'Image Profile',
      name: 'imageProfile',
      type: 'imageCustom',
      group: 'main'
    },
    {
      name: 'hasHeroCarousel',
      type: 'boolean',
      title: 'Has Hero Carousel',
      initialValue: false,
      group: 'main'
    },
    {
      name: 'heroCarousel',
      type: 'carousel',
      title: 'Hero Carousel',
      group: 'main',
      hidden: ({ parent }) => parent?.hasHeroCarousel !== true
    },
    {
      name: 'organizer',
      type: 'document',
      title: 'Organizer',
      group: 'details',
      fields: [
        {
          name: 'value',
          type: 'string',
          title: 'Value'
        }
      ]
    },
    {
      name: 'price',
      type: 'document',
      title: 'Price',
      group: 'details',
      fields: [
        {
          name: 'value',
          type: 'string',
          title: 'Value'
        }
      ]
    },
    {
      name: 'program',
      type: 'document',
      title: 'Program',
      group: 'details',
      fields: [
        {
          name: 'value',
          type: 'text',
          title: 'Value'
        }
      ]
    },
    {
      name: 'website',
      type: 'document',
      title: 'Website',
      group: 'details',
      fields: [
        {
          name: 'value',
          type: 'string',
          title: 'Value'
        }
      ]
    },
    {
      name: 'metadata',
      type: 'object',
      title: 'SEO Metadata',
      fields: metadata,
      group: 'seo'
    }
  ]
}
