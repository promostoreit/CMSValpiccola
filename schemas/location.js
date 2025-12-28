import { 
  EarthAmericasIcon
} from '@sanity/icons'

export default {
  name: 'location',
  type: 'document',
  title: 'Location',
  icon: EarthAmericasIcon,
  preview: {
    select: {
      slug: 'slug.current',
    },
    prepare(selection) {
      const { slug } = selection
      return {
        title: slug
      }
    }
  },
  fields: [
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug'
    },
    {
      name: 'destination',
      type: 'string',
      title: 'Destination'
    },
    {
      name: 'category',
      type: 'string',
      title: 'Category'
    },
    {
      title: 'LLM Data',
      name: 'llm_data',
      type: 'code',
      description: 'AI-generated data about this beach'
    },
    {
      title: 'Location Data',
      name: 'location_data',
      type: 'code',
      description: 'Google Maps and location data'
    }
  ]
}
