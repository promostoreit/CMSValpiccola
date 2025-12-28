export default {
  name: 'hub',
  title: 'Hub',
  type: 'object',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title'
    },
    {
      title: 'Pages',
      name: 'pages',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [
            { type: 'page' },
            { type: 'event' },
          ],
        },
      ],
    },
  ]
}
