// schemas/categories.js
export default {
  name: 'guideCards',
  type: 'document',
  title: 'Guide Cards',
  fields: [
    {
      name: 'categories',
      type: 'array',
      title: 'Categories',
      of: [
        {
          type: 'object',
          title: 'Category',
          fields: [
            {
              name: 'name',
              type: 'string',
              title: 'Category Name',
              validation: Rule => Rule.required()
            },
            {
              name: 'locations',
              type: 'array',
              title: 'Locations',
              of: [
                {
                  type: 'object',
                  title: 'Location',
                  fields: [
                    { name: 'title', type: 'string', title: 'Title', validation: Rule => Rule.required() },
                    { name: 'description', type: 'string', title: 'Description' },
                    { name: 'rating', type: 'number', title: 'Rating' },
                    { name: 'reviewCount', type: 'number', title: 'Review Count' },
                    { name: 'address', type: 'string', title: 'Address' },
                    { name: 'phone', type: 'string', title: 'Phone' },
                    { name: 'website', type: 'url', title: 'Website' },
                    { name: 'cid', type: 'string', title: 'Google Maps CID' }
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

