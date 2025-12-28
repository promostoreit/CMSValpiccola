import metadata from './components/metadata'
import { BookIcon } from '@sanity/icons'

export default {
  name: 'guide',
  type: 'document',
  title: 'Guide',
  icon: BookIcon,
  preview: {
    select: {
      slug: 'slug'
    },
    prepare(selection) {
      const {slug} = selection
      return {
        title: slug?.current || 'Guida senza slug'
      }
    }
  },
  fields: [
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      validation: Rule => Rule.required()
    },
    {
      name: 'destination',
      type: 'string',
      title: 'Destinazione',
      description: 'La destinazione collegata a questa guida'
    },
    {
      name: 'title',
      type: 'string',
      title: 'Titolo',
      validation: Rule => Rule.required()
    },
    {
      title: 'Categorie', 
      name: 'categories',
      type: 'array', 
      of: [
        {type: 'string'}
      ],
      description: 'Lista di categorie per questa guida'
    },
    {
      title: 'Image Profile',
      name: 'imageProfile',
      type: 'imageCustom'
    }
  ]
}
