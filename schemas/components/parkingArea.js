export default {
  title: 'Parking Area',
  name: 'parkingArea',
  type: 'object',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title'
    },
    {
      name: 'intro',
      type: 'text',
      title: 'Intro'
    },
    {
      name: 'map',
      type: 'geojson',
      title: 'Map'
    },
    {
      title: 'Park Spot',
      name: 'parkSpot',
      type: 'array',
      of: [
        {type: 'simpleParagraphWithButton'},
      ]
    }
  ]
}
