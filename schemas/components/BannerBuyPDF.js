export default {
  name: 'bannerBuyPDF',
  title: 'Banner Buy PDF',
  type: 'object',
  preview: {
    select: {
      title: 'reference.title',
      subtitle: 'reference.slug.current'
    }
  },
  fields: [
    {
      name: 'reference',
      type: 'reference',
      title: 'Reference',
      to: [
        { type: 'product' }
      ]
    },
    {
      name: 'eventId',
      title: 'Event ID',
      type: 'string'
    }
  ]
}
