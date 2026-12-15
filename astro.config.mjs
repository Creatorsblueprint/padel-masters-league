// Static build: `npm run build` outputs plain files to /dist,
// published by GitHub Pages (.github/workflows/deploy.yml).
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://padelmastersleague.ae',
});
