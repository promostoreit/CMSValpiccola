import { RobotIcon } from '@sanity/icons'

export default {
  name: 'test',
  type: 'document',
	title: 'Test',
  icon: RobotIcon,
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
  fields: [
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug'
    },
    {
      name: 'title',
      type: 'string',
      title: 'Title'
    },
    {
      name: 'intro',
      type: 'string',
      title: 'Intro'
    },
    {
      title: 'Test Array', 
      name: 'testArray',
      type: 'array', 
      of: [
        {type: 'string'}
      ]
    },
    {
      title: 'Portable Test', 
      name: 'portableTest',
      type: 'array',
      of: [
        {type: 'block'},
      ]
    },
    {
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true
    }
  ]
}
