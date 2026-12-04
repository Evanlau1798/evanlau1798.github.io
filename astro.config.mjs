import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://evanlau1798.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
});
