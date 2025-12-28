import metadata from './components/metadata'
import { 
  DashboardIcon, 
  LemonIcon,
  NumberIcon
} from '@sanity/icons'

export default {
  name: 'product',
  type: 'document',
  title: 'Product',
  icon: LemonIcon,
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
      name: 'highlights',
      title: 'Highlights',
      icon: LemonIcon
    },
    {
      name: 'stats',
      title: 'Stats',
      icon: NumberIcon
    },
    {
      name: 'cards',
      title: 'Cards',
      icon: NumberIcon
    }
  ],
  fields: [
    {
      name: 'isActive',
      type: 'boolean',
      title: 'Is Active',
      group: 'main',
      initialValue: true
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      group: 'main'
    },
    {
      name: 'parent',
      type: 'reference',
      title: 'Parent',
      to: [{type: 'page'}],
      group: 'main'
    },

    {
      name: 'price',
      title: 'Price',
      type: 'number',
      group: 'main'
    },
    {
      name: 'name',
      type: 'string',
      title: 'Name',
      group: 'main'
    },
    {
      name: 'title',
      type: 'string',
      title: 'Title',
      group: 'main'
    },
    {
      name: 'description',
      type: 'string',
      title: 'Description',
      group: 'main'
    },
    {
      title: 'Highlights', 
      name: 'highlights',
      type: 'array', 
      of: [
        {type: 'string'}
      ],
      group: 'highlights'
    },
    {
      name: 'heroCarousel',
      type: 'carousel',
      title: 'Hero Carousel',
      group: 'main'
    },
    {
      name: 'language',
      type: 'string',
      readOnly: true,
      group: 'main',
      hidden: true
    },
    {
      name: 'cards',
      type: 'guideCards',
      title: 'Cards',
      group: 'cards'
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [
        {
          type: 'string'
        }
      ],
      options: {
        list: [
          { title: 'Lakes', value: 'lakes' },
          { title: 'Cities', value: 'cities' },
          { title: 'Navigation', value: 'navigation' },
          { title: 'Camping', value: 'camping' },
          { title: 'Beaches', value: 'beaches' },
          { title: 'Garda', value: 'garda' },
          { title: 'Como', value: 'como' },
          { title: 'Maggiore', value: 'maggiore' }
        ],
        layout: 'grid' // This creates checkboxes in grid layout
      },
      group: 'main'
    },
    {
      name: 'categoryScores',
      title: 'Category Scores',
      type: 'object',
      group: 'stats',
      fields: [
        {
          name: 'beaches',
          title: 'Beaches',
          type: 'number'
        },
        {
          name: 'iceCream',
          title: 'Ice Creams',
          type: 'number'
        },
        {
          name: 'trekking',
          title: 'Trekking',
          type: 'number'
        },
        {
          name: 'playgrounds',
          title: 'Playgrounds',
          type: 'number'
        },
        {
          name: 'farms',
          title: 'Farms',
          type: 'number'
        },
        {
          name: 'museums',
          title: 'Museums',
          type: 'number'
        },
        {
          name: 'parks',
          title: 'Parks',
          type: 'number'
        },
        {
          name: 'streetFood',
          title: 'Street Food',
          type: 'number'
        },
        {
          name: 'viewPoints',
          title: 'View Points',
          type: 'number'
        },
        {
          name: 'traditionalRestaurants',
          title: 'Traditional Restaurants',
          type: 'number'
        },
        {
          name: 'campings',
          title: 'Campings',
          type: 'number'
        },
        {
          name: 'adventures',
          title: 'Adventures',
          type: 'number'
        },
        {
          name: 'bikeRentals',
          title: 'Bike Rentals',
          type: 'number'
        },
        {
          name: 'boatRentals',
          title: 'Boat Rentals',
          type: 'number'
        },
        {
          name: 'waterSport',
          title: 'Water Sport',
          type: 'number'
        },
        {
          name: 'classes',
          title: 'Classes',
          type: 'number'
        },
        {
          name: 'historicalSites',
          title: 'Historical Sites',
          type: 'number'
        },
        {
          name: 'kidsActivities',
          title: 'Kids Activities',
          type: 'number'
        },
        {
          name: 'markets',
          title: 'Markets',
          type: 'number'
        },
        {
          name: 'nightclubs',
          title: 'Nightclubs',
          type: 'number'
        },
        {
          name: 'shopping',
          title: 'Shopping',
          type: 'number'
        },
        {
          name: 'thermalSpas',
          title: 'Thermal Spas',
          type: 'number'
        },
        {
          name: 'wineries',
          title: 'Wineries',
          type: 'number'
        },
        {
          name: 'pharmacies',
          title: 'Pharmacies',
          type: 'number'
        },
        {
          name: 'parkings',
          title: 'Parkings',
          type: 'number'
        }
      ]
    }
  ]
}
