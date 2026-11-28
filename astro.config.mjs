import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://salonce.github.io',
  base: '/polish-language-website',
  vite: {
    plugins: [tailwindcss()],
  },
});