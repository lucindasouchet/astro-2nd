import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static', // enable SSG
  site: 'https://vesta.com', // replace with your site URL  - optional
  middleware: ['./src/middleware/middleware.ts'],
});
