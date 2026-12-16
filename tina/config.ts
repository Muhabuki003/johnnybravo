import { defineConfig } from 'tinacms';
import { configCollection } from './collections/config';
import { pageCollections } from './collections/pages';

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.WORKERS_CI_BRANCH ||
  process.env.CF_PAGES_BRANCH ||
  process.env.HEAD ||
  'main';

export default defineConfig({
  branch,
  clientId: process.env.PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      mediaRoot: '',
      publicFolder: 'public',
    },
  },
  schema: {
    collections: [configCollection, ...pageCollections],
  },
});
