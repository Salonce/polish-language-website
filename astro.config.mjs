import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://salonce.github.io/polish-language-website/',

  vite: {
    plugins: [tailwindcss()],
  },
});