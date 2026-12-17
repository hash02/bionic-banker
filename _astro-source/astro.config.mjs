import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bionicbanker.tech',
  integrations: [sitemap()],
  output: 'static',
  outDir: '../dist',
  devServer: {
    proxy: {
      '/aml-api': 'http://127.0.0.1:8001',
    },
  },
});
