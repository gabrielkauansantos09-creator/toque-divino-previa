# Toque Divino — site institucional e cardápio

Site de uma página para a **Toque Divino** (padaria e confeitaria, Centro de Descalvado–SP),
construído para transformar busca no Google em **ligação/WhatsApp**, encomenda de bolo e visita à loja.

- **Stack:** Astro 5 + TypeScript, HTML/CSS/JS puro nos componentes, zero framework de UI.
- **Saída:** estática (`dist/`), pronta para qualquer host estático.
- **Conteúdo:** 100% em `content/*.json` — o cliente edita sem tocar no código.
- **Dados reais usados:** apenas os confirmados no briefing. Nada de preço, horário de
  fechamento, foto, depoimento ou história inventados.

## Comandos

```bash
npm install
npm run dev            # http://127.0.0.1:4321
npm run build          # gera dist/
npm run preview        # serve o build
npm run typecheck      # astro check
npm run lint           # eslint
npm run test           # playwright (fluxos + axe)
npm run check:publish  # FALHA enquanto houver pendência bloqueante
```

## Estrutura

```
content/
  site.json          dados da loja (endereço, telefone, horário, nota Google)
  cardapio.json      categorias e itens do cardápio
  destaques.json     cartões de destaque da home
  faq.json           perguntas frequentes
  depoimentos.json   vazio/desabilitado até haver autorização escrita
  pendencias.json    lista de pendências reais (fonte do check:publish)
src/
  pages/index.astro  composição das seções
  components/        uma seção por arquivo
  layouts/Base.astro head, SEO, Open Graph, JSON-LD
  lib/               leitura do conteúdo, WhatsApp, mapa
  scripts/ui.ts      menu, abas, reveals, formulário, mapa sob demanda
  styles/global.css  tokens, reset, tipografia, botões
  assets/imagens/    imagens ilustrativas (otimizadas no build para AVIF/WebP)
scripts/check-publish.mjs
tests/site.spec.ts
```

## Conteúdo que o cliente pode editar

| Quero mudar… | Arquivo |
|---|---|
| Endereço, telefone, WhatsApp, horário, nota do Google | `content/site.json` |
| Produtos do cardápio | `content/cardapio.json` |
| Cartões de destaque da home | `content/destaques.json` |
| Perguntas frequentes | `content/faq.json` |
| Pendências / o que falta para publicar | `content/pendencias.json` |

Regras embutidas no código:

- **WhatsApp:** enquanto `site.whatsapp.numero` for `null`, todo CTA aponta para `tel:` e o
  formulário de bolo é substituído por “encomende pelo telefone”. O número fictício
  `5500000000000` só existe em desenvolvimento (`import.meta.env.DEV`).
- **Horário:** só o horário de abertura (6h) aparece. O fechamento entra no texto e no
  JSON-LD quando `site.horario.fechamento` for preenchido.
- **Preços:** só aparecem se `preco` estiver preenchido no item. Em desenvolvimento, itens sem
  preço mostram “R$ —” como lembrete visual.
- **Depoimentos:** a lista só renderiza com `habilitado: true` e `autorizadoEm` em cada item.
- **Imagens:** todas são ilustrativas (IA) e legendadas como tal. Trocar por fotos reais é uma
  pendência bloqueante.

## Pendências

```bash
npm run check:publish   # hoje: FALHA (16 pendências, 13 bloqueantes)
```

A lista completa, com o motivo de cada item, está em `content/pendencias.json`.
Nenhum dado pendente foi preenchido com suposição.

## Publicação (não realizada)

Nada foi publicado, nenhum repositório foi criado e nenhuma conta foi aberta. Antes de publicar:

1. Resolver as pendências bloqueantes (`check:publish` precisa passar).
2. Trocar `site` em `astro.config.mjs` e o `Sitemap:` em `public/robots.txt` pelo domínio real.
3. Substituir as imagens ilustrativas por fotos reais autorizadas, mantendo a proporção 4:3.
4. Rodar Lighthouse mobile e revisar os textos com o proprietário.
