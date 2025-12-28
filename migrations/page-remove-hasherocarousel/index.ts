import {at, defineMigration, setIfMissing, unset} from 'sanity/migrate'

export default defineMigration({
  title: 'Delete by type',
  documentTypes: ['page', 'partner', 'experience', 'product', 'place', 'event'],
  migrate: {
    document(doc, context) {
      return [
        at('metadata.metaLanguage', unset())
      ]
    }
  }
})
