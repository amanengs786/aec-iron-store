import { defineConfig } from 'astro/config';

// Static site: Netlify serves the built `dist/` folder.
export default defineConfig({
  output: 'static',
});
