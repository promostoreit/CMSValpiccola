import {defineConfig} from 'sanity'
import {schemaTypes} from './schemas'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {media} from 'sanity-plugin-media'
import { useFormValue } from 'sanity'
import {codeInput} from '@sanity/code-input'
import {documentInternationalization} from '@sanity/document-internationalization'

import { TranslateAction } from './schemas/actions/translate_document.jsx'

import TranslateField from './schemas/actions/translate_field.jsx';

const translatableTypes = ['string', 'text'];

export default defineConfig({
  name: 'default',
  title: 'Valpiccola',

  projectId: '4i32rs2e',
  dataset: 'production',

  document: {
    actions: [TranslateAction]
  },

  plugins: [
    structureTool(),
    media(),
    visionTool(), 
    codeInput(),
    documentInternationalization({
      supportedLanguages: [
        {id: 'it', title: 'Italian'},
        {id: 'en', title: 'English'},
        {id: 'de', title: 'German'},
        {id: 'fr', title: 'French'},
        {id: 'jp', title: 'Japanese'},
        {id: 'zh', title: 'Chinese'}
      ],
      schemaTypes: [
        'event',
        'page',
        'product',
        'test'
      ],
    }),
  ],

  schema: {
    types: schemaTypes,
  },

  form: {
    components: {
      input: (props) => {
        if (translatableTypes.includes(props.schemaType?.name)) {
          const formValue = useFormValue([])
          return TranslateField({ ...props, formValue })
        }
        return props.renderDefault(props)
      },
    },
  },

})
