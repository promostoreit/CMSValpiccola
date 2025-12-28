import metadata from './components/metadata'
import { 
  BellIcon,
  BinaryDocumentIcon,
  DashboardIcon, 
  ComposeIcon, 
  CogIcon
} from '@sanity/icons'

export default {
  name: 'page',
  type: 'document',
	title: 'Page',
  icon: BinaryDocumentIcon,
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
      name: 'flags',
      title: 'Flags',
      icon: BellIcon
    },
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
      group: 'flags'
    },
    {
      name: 'hasProduct',
      type: 'boolean',
      title: 'Has Product',
      initialValue: true,
      group: 'flags'
    },
    {
      name: 'hasDigitalGuide',
      type: 'boolean',
      title: 'Has Digital Guide',
      initialValue: false,
      group: 'flags'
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
      name: 'translationStatus',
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
      name: 'intro',
      type: 'text',
      title: 'Intro',
      group: 'main'
    },
    {
      title: 'Image Profile',
      name: 'imageProfile',
      type: 'imageCustom',
      group: 'main'
    },
    {
      title: 'Text', 
      name: 'text',
      type: 'array',
      group: 'content',
      of: [
        {type: 'imageCustom'},
        {type: 'file'},
        {type: 'faqs'},
        {type: 'geojson'},
        {type: 'openingHours'},
        {type: 'button'},
        {type: 'hub'},
        {type: 'hubQueryBased'},
        {type: 'simpleParagraph'},
        {type: 'parkingArea'},
        {type: 'warning'},
        {type: 'table'},
        {type: 'bannerBuyPDF'},
        {type: 'bannerBuyDigitalGuide'},
        {type: 'simpleBannerBuyDigitalGuide'},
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
      title: 'SEO Metadata',
      name: 'metadata',
      type: 'object',
      fields: metadata,
      group: 'seo'
    }
  ]
}
