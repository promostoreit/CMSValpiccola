export default {
  title: 'GeoJson',
  name: 'geojson',
  type: 'object',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title'
    },
    {
      name: 'latitude',
      type: 'number',
      title: 'Latitude'
    },
    {
      name: 'longitude',
      type: 'number',
      title: 'Longitude'
    },
    {
      name: 'zoom',
      type: 'number',
      title: 'Zoom'
    },
    {
      name: 'data',
      type: 'code',
      title: 'GeoJson data'
    }
  ]
}
