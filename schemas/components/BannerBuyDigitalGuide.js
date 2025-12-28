export default {
  name: 'bannerBuyDigitalGuide',
  title: 'Banner Buy Digital Guide',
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
