import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://charla-expotech-ueb-2026.vercel.app';

export default defineConfig({
  site: vercelUrl,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
