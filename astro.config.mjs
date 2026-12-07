import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PENDENTE (content/pendencias.json → "dominio"): trocar pelo domínio real antes de publicar.
// Usado apenas para canonical, sitemap e JSON-LD.
// Na prévia do GitHub Pages o workflow passa PAGES_SITE e PAGES_BASE.
const site = process.env.PAGES_SITE ?? 'https://www.toquedivino.com.br';
const base = process.env.PAGES_BASE ?? '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
