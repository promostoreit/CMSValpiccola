import hiddenSlugs from './hiddenSlugs.js';

function filteredDocumentList(S, documentType) {
  return S.documentList()
    .title(documentType.charAt(0).toUpperCase() + documentType.slice(1))
    .filter('_type == $type && !(slug.current in $hiddenSlugs)')
    .params({
      type: documentType, 
      hiddenSlugs: hiddenSlugs 
    });
}

export default async (S) => {
  return S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Page')
        .icon(() => '📖')
        .child(
          S.documentTypeList('page').title('Pages')
        ),
      S.listItem()
        .title('Partner')
        .icon(() => '🤝')
        .child(
          S.documentTypeList('partner').title('Partners')
        ),
      S.listItem()
        .title('Experience')
        .icon(() => '🛶')
        .child(
          S.documentTypeList('experience').title('Experiences')
        ),
      S.listItem()
        .title('Product')
        .icon(() => '🍋')
        .child(
          S.documentTypeList('product').title('Products')
        ),
      S.listItem()
        .title('Place')
        .icon(() => '📍')
        .child(
          S.documentTypeList('place').title('Places')
        ),
      S.listItem()
        .title('Event')
        .icon(() => '🎉')
        .child(
          S.documentTypeList('event').title('Events')
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        listItem => ![
          'page',
          'partner',
          'place',
          'product',
          'experience',
          'product',
          'event'
        ].includes(listItem.getId())
      ),
    ]);
};
