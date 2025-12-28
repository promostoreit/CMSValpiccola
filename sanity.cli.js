import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  studioHost: 'valpiccola',
  api: {
    projectId: '4i32rs2e',
    dataset: 'production'
  },
  autoUpdates: true
})
