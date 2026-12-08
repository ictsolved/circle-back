import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://circleback.saradgajurel.com.np',
  // GitHub Pages serves folder indexes, so links with a trailing slash avoid a redirect.
  trailingSlash: 'always',
  // The JSX-style default drops the space between text and a link on the next line.
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
