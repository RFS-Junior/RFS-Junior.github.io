// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Endereço público do site. Ao usar um domínio próprio, troque aqui
// (por exemplo, 'https://ronivaldoferreira.com.br').
export default defineConfig({
  site: 'https://rfs-junior.github.io',
  integrations: [sitemap()],
});
