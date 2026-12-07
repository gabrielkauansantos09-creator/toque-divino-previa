import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PENDENTE (content/pendencias.json → "dominio"): trocar pelo domínio real antes de publicar.
// Usado apenas para canonical, sitemap e JSON-LD.
// Na prévia do GitHub Pages o workflow passa PAGES_SITE e PAGES_BASE.
const site = process.env.PAGES_SITE ?? 'https://www.toquedivino.com.br';
const baseBruto = process.env.PAGES_BASE ?? '/';
// BASE_URL é usado direto em favicon/og, então precisa terminar com barra.
const base = baseBruto.endsWith('/') ? baseBruto : `${baseBruto}/`;

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
