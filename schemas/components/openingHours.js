export default {
  title: 'Opening Hours',
  name: 'openingHours',
  type: 'object',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'title'
    },
    {
      name: 'intro',
      type: 'text',
      title: 'Intro'
    },
    {
      title: 'Data',
      name: 'data',
      type: 'array',
      of: [
        {
          name: 'faq',
          type: 'document',
          title: 'Times',
          fields: [
            {
              name: 'detail',
              type: 'string',
              title: 'Detail'
            },
            {
              name: 'time',
              type: 'string',
              title: 'Time'
            }
          ]
        }
      ]
    },
    {
      name: 'schemaOrg',
      type: 'document',
      title: 'schema.org Opening Hours',
      fields: [
        {
          name: 'type',
          type: 'array',
          title: 'Types',
          of: [
            {
              name: 'type',
              type: 'string',
              title: 'Type'
            }
          ]
        },
        {
          name: 'name',
          type: 'string',
          title: 'Name'
        },
        {
          name: 'description',
          type: 'string',
          title: 'Description'
        },
        {
          name: 'openingHours',
          type: 'array',
          title: 'Opening Hours',
          of: [
            {
              name: 'openingHour',
              type: 'string',
              title: 'Opening Hour'
            }
          ]
        },
        {
          name: 'isAccessibleForFree',
          type: 'boolean',
          title: 'Is Accessible for Free'
        },
        {
          name: 'currencyAccepted',
          type: 'string',
          title: 'Currency Accepted',
        },
        {
          name: 'paymentAccepted',
          type: 'string',
          title: 'Payment Accepted',
        },
        {
          name: 'url',
          type: 'string',
          title: 'URL',
        }
      ]
    }
  ]
}
