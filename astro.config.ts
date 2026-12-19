import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://circleback.saradgajurel.com.np',
  // Links, canonicals and the sitemap use the trailing slash that GitHub Pages serves without a
  // redirect. Addresses without it still resolve, and unknown ones reach the site's own 404 page.
  trailingSlash: 'ignore',
  // The JSX-style default drops the space between text and a link on the next line.
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
