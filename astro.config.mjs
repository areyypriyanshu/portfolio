// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Change `site` to the real domain before deploying (see README).
export default defineConfig({
  site: 'https://priyanshu-mandal.pages.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
