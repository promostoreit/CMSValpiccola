export default {
  name: 'carousel',
  title: 'Carousel Embed',
  type: 'object', 
  fields: [
    {
      name: 'images',
      type: 'array',
      title: 'Images',
      of: [
        {type: 'imageCustom'},
      ]
    }
  ]
}
