# Checklist de qualidade — Toque Divino

Marcação: **x** = verificado nesta entrega · **–** = não verificado / não aplicável · **P** = pendente do cliente

## Conteúdo e anti-invenção

- [x] Nenhum preço inventado (todos `null`; cardápio avisa que valores estão em confirmação)
- [x] Nenhum horário de fechamento inventado (só “abre às 6h”)
- [x] Nenhum depoimento, review copiado ou crítica mencionada
- [x] Nenhuma história da empresa, fundação ou nome de proprietário
- [x] Nenhuma promoção, certificação ou prêmio
- [x] Fotos de banco/IA não apresentadas como produto da loja — legenda “imagem ilustrativa”
- [x] Sabores/tamanhos de pizza não inventados (a venda é citada, os detalhes não)
- [x] Nota do Google com fonte explícita (Google) e sem data inventada
- [P] Textos revisados e aprovados pelo dono
- [P] Cardápio oficial, preços e horário completo

## Estrutura da página

- [x] Header fixo com wordmark, âncoras e CTA
- [x] Hero com promessa, 2 CTAs, selo “abre às 6h” e nota Google
- [x] Destaques com 5 cartões (pizzas, bolos, brownies, pão de queijo, doces)
- [x] Cardápio por categorias com abas acessíveis
- [x] Seção de bolos com formulário → mensagem pronta no WhatsApp
- [x] Como pedir (local, retirada, entrega)
- [x] Avaliações (nota agregada; depoimentos ocultos sem autorização)
- [x] Sobre com fatos confirmados
- [x] Localização com mapa sob demanda + “Como chegar” + telefone clicável
- [x] FAQ curto com respostas só confirmadas
- [x] Rodapé com contatos, navegação, © e aviso de imagens ilustrativas
- [x] CTA flutuante no mobile sem cobrir o rodapé (padding reservado)

## Movimento e interação

- [x] Nenhum emoji na interface — só ícones SVG próprios (traço, `currentColor`, `aria-hidden`)
- [x] Entrada da página orquestrada (hero + sublinhado do título)
- [x] Reveals com `IntersectionObserver`, one-shot e escalonamento por `--reveal-delay`
- [x] Hover magnético nos botões, brilho no CTA principal e ripple no clique
- [x] Tilt 3D + elevação nos cartões de destaque, com zoom da imagem
- [x] Parallax discreto no hero (desktop, com rAF)
- [x] Barra de progresso de leitura no header
- [x] Contador animado da nota do Google (pt-BR)
- [x] Microinterações em selos, abas, itens do cardápio, FAQ, links e mapa
- [x] `prefers-reduced-motion` desliga todo o movimento; magnetismo/tilt só em ponteiro fino
- [x] Nenhuma animação automática em loop fora da entrada da página
- [x] Mobile: menu em cascata, header que se recolhe ao rolar e CTA flutuante que entra após o hero
- [x] Mobile: feedback de toque (`:active`) em cartões, abas, itens, FAQ, selos, mapa e botões
- [x] Mobile: reveals de seção com deslocamento reduzido (14 px)
- [x] Nenhum hover preso no iOS — todo `:hover` com movimento está sob `@media (hover: hover)`

## Mobile (layout)

- [x] Sem rolagem horizontal nem conteúdo cortado em 320, 360, 390, 430 e 768 px (teste automatizado)
- [x] Hero full-bleed: imagem sangra até a borda e a legenda se reposiciona
- [x] CTAs do hero empilhados e largos abaixo de 480 px
- [x] Destaques viram carrossel deslizável com `scroll-snap` e o próximo cartão aparecendo
- [x] Abas do cardápio em fita rolável de uma linha, com clique e teclado funcionando em 320 px
- [x] Header se recolhe ao rolar; menu abre em cascata
- [x] CTA flutuante só aparece depois do hero e recua quando o formulário de bolo está na tela
- [x] Rodapé com links de 44 px e colunas empilhadas
- [x] Área segura (safe-area) respeitada no CTA flutuante

## Acessibilidade

- [x] `lang="pt-BR"`, um `<h1>`, hierarquia de títulos coerente
- [x] Skip link funcional
- [x] Landmarks (`header`, `nav`, `main`, `footer`) e `aria-label` nos menus
- [x] Cardápio: `role="tablist"`, `aria-selected`, `tabindex` móvel, setas/Home/End
- [x] Formulário com `<label>`, `required`, mensagem em `aria-live`, foco no campo faltante
- [x] Foco visível em todos os interativos
- [x] Alvos de toque ≥ 44 px (botões, abas, links de rodapé)
- [x] `prefers-reduced-motion` desliga animações e scroll suave
- [x] Contraste AA conferido nos pares de cor usados (cálculo manual em DESIGN_DECISIONS.md)
- [x] Axe sem violações em desktop e em viewport mobile 390 px (após os reveals concluírem)
- [x] Menu mobile abre/fecha por toque e por Esc, com `aria-expanded` correto
- [–] Teste manual com NVDA/VoiceOver
- [–] Teste com leitor de tela em dispositivo real

## Performance

- [x] Zero framework de UI no cliente
- [x] Imagens em AVIF/WebP com `srcset` e dimensões explícitas (Astro `<Picture>`)
- [x] Hero com `fetchpriority="high"`; demais imagens `lazy`
- [x] Fontes auto-hospedadas (sem Google Fonts)
- [x] Mapa só carrega por clique (sem iframe no carregamento inicial)
- [x] CSS crítico inline (`inlineStylesheets: 'auto'`)
- [–] Lighthouse mobile ≥ 95 (não executado nesta entrega — precisa de Chrome/Lighthouse CLI)
- [–] LCP < 2,5 s medido em rede real

## SEO

- [x] `<title>` e `description` únicos
- [x] Canonical, Open Graph e Twitter Card
- [x] `sitemap-index.xml` gerado no build
- [x] `robots.txt` com referência ao sitemap
- [x] JSON-LD `Bakery` com endereço, telefone, área de atendimento e faixa de preço
- [x] JSON-LD **sem** horários e **sem** `aggregateRating` (dados não validados)
- [x] URLs limpas, `lang="pt-BR"`
- [P] Domínio definitivo em `astro.config.mjs` e `robots.txt`

## Privacidade / LGPD

- [x] Nenhum cookie, analytics ou pixel por padrão
- [x] Nenhuma requisição externa antes da ação do usuário (mapa é o único embed)
- [x] Formulário não envia dados a servidor: monta link `wa.me` no navegador
- [x] Aviso de imagem ilustrativa e de mapa sob demanda no rodapé/localização

## Código

- [x] TypeScript estrito (`astro/tsconfigs/strict`)
- [x] Conteúdo separado do código (`content/*.json`)
- [x] Um componente por seção, sem dependências desnecessárias
- [x] `npm run check:publish` falha enquanto houver pendência bloqueante
- [–] Deploy / commit / publicação (fora do escopo por instrução)
