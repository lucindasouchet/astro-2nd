import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  // middleware: ['./src/middleware/i18n.ts'],
  output: 'static', // enable SSG
  site: 'https://vesta.com', // replace with your site URL
});
