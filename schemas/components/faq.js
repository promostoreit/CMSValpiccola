export default {
  name: 'faqs',
  title: 'FAQs',
  type: 'object',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title'
    },
    {
      title: 'Data',
      name: 'data',
      type: 'array',
      of: [
        {
          name: 'faq',
          type: 'document',
          title: 'Faq',
          fields: [
            {
              name: 'question',
              type: 'string',
              title: 'Question'
            },
            {
              name: 'answer',
              type: 'string',
              title: 'Answer'
            }
          ]
        }
      ]
    }
  ]
}
