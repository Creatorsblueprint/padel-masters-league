// Static build: `npm run build` outputs plain files to /dist,
// which can be uploaded straight to Hostinger's public_html.
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://padelmastersleague.ae',
});
