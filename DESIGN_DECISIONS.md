# Decisões de design e técnica

## Direção visual

**Sensação:** padaria artesanal de bairro com acabamento premium — papel creme, crosta de pão,
luz de manhã. Nada de “restaurante caro”: o objetivo é parecer cuidado e acessível ao mesmo tempo.

| Token | Valor | Uso |
|---|---|---|
| `--creme` | `#FAF3E8` | fundo principal |
| `--creme-fundo` | `#FFFBF4` | cartões e seções alternadas |
| `--crosta` | `#8A5A2B` | textos de apoio e rótulos |
| `--caramelo` | `#C98A3B` | acentos decorativos (nunca texto pequeno) |
| `--chocolate` | `#3A2418` | títulos, header escuro, rodapé |
| `--framboesa` | `#B23A48` | **só** CTA e destaque |

Contraste (medido sobre o creme): chocolate 13,5:1 · framboesa 5,4:1 · crosta 5,3:1.
O caramelo fica em 2,6:1, por isso é usado apenas em traços, bordas e ícones — nunca em
texto corrido. Branco sobre framboesa: 5,9:1.

**Tipografia:** Fraunces Variable (títulos, serifada com personalidade) + Inter Variable (corpo).
Duas famílias, auto-hospedadas via `@fontsource-variable` — nenhuma requisição para o Google Fonts.

**Ícones:** conjunto próprio de SVG em traço (`src/components/Icone.astro`, 1,6 px de espessura,
`currentColor`). Nenhum emoji e nenhuma biblioteca de ícones na página.

## Layout

- Uma página, seções na ordem do briefing, âncoras no header fixo.
- Largura máxima 1160 px, respiro generoso (`clamp` de 3,5 a 6,5 rem por seção).
- Grade de destaques responsiva sem breakpoints fixos (`auto-fit` + `minmax`).
- Celular primeiro: navegação em painel, CTA flutuante, alvos ≥ 44 px.

## Movimento

Toda animação é reativa (hover, foco, clique, scroll) ou parte da entrada única da página.
Nenhum vídeo, GIF ou emoji: o movimento é o que dá o acabamento.

**Entrada da página**

- Hero em sequência orquestrada por CSS (rótulo → título → texto → CTAs → selos → imagem),
  com atrasos de 90 a 450 ms; imagem revelada por `clip-path`.
- Sublinhado do título desenhado por `background-size` (900 ms, atraso de 780 ms).
- Reveals por `IntersectionObserver`, one-shot, `rootMargin: -10%`, com escalonamento por
  `--reveal-delay` (destaques 70 ms entre cartões, “como pedir” 90 ms).

**Hover / toque**

| Elemento | Efeito |
|---|---|
| Botões | magnético (segue o cursor até 10 px, `--ease-spring`), brilho que atravessa o CTA principal, ícone desliza 3 px |
| Clique em botão | ripple no ponto do ponteiro (640 ms) + compressão `scale(0.985)` |
| Cartões de destaque | tilt 3D de até 5° seguindo o mouse, elevação de 6 px, borda caramelizada, imagem com zoom 1.05 |
| Selos do hero | sobem 2 px e ganham fundo sólido |
| Cartões “como pedir” | sobem 4 px, ícone em círculo escala 1.05 |
| Itens do cardápio | título muda para framboesa |
| Abas | sobem 1 px |
| FAQ | borda acende no hover; resposta entra em 320 ms |
| Links de seta | seta desliza 3–4 px |
| Mapa (fachada) | pino sobe 4 px |
| Header | sombra aparece após 8 px de scroll + barra de progresso de leitura (2 px, caramelo→framboesa) |
| Hero | parallax de 5% da rolagem (só desktop, via `requestAnimationFrame`) |
| Nota do Google | contador de 0 a 4,4 em 1,1 s, formatado em pt-BR |

Tudo isso roda em ~4 KB de JS próprio, com `requestAnimationFrame` e um único listener de scroll
passivo por recurso. Nada de biblioteca de animação.

`prefers-reduced-motion: reduce` desliga animações, transições, parallax, contador e scroll suave;
`(hover: hover) and (pointer: fine)` garante que magnetismo/tilt não rodam em toque.
Sem scroll-jacking, sem carrossel automático, sem pop-up.

### No celular

Toque não tem hover, então cada interação tem resposta própria — nada de estado “grudado”:

| Momento | Efeito |
|---|---|
| Menu abre | painel desliza com fade e os 5 links entram em cascata (80–280 ms), CTA por último |
| Rolagem para baixo | header se recolhe (transform 340 ms, só até 900 px); volta ao subir ou ao focar algo nele |
| Sai do hero | CTA flutuante entra subindo 18 px + fade (aparece a partir de 320 px de rolagem) |
| Toque em cartão de destaque | comprime para 0,985 e a foto cresce 1,03 (sensação de “apertar”) |
| Toque nos cartões “como pedir” | comprime 0,985 e o ícone escala 1,08 |
| Toque em aba do cardápio | encolhe 0,96 |
| Toque em item do cardápio | fundo caramelo 10% e título em framboesa |
| Toque em pergunta do FAQ | faixa de caramelo no resumo |
| Toque no selo / hero / mapa | compressão curta (0,97–0,992) |
| Toque em botão | escala 0,96 e ripple no ponto do dedo (magnetismo e brilho ficam só no desktop) |

Revelações de seção usam deslocamento menor no mobile (14 px em vez de 18 px) para não “pular”.
Todos os `:hover` que movem elementos estão dentro de `@media (hover: hover) and (pointer: fine)`, e
todo efeito tem par `:active` — assim o iOS não deixa cartão levantado depois do toque.

## Acessibilidade (WCAG 2.2 AA)

- Skip link, `main` com id, header/nav/footer como landmarks, um `<h1>`.
- Cardápio em padrão ARIA tabs com `aria-selected`, `tabindex` móvel, setas/Home/End.
- FAQ em `<details>/<summary>` nativo (funciona sem JS).
- Formulário com `<label>` real, `required`, `aria-live` para erros e foco no campo faltante.
- Foco visível com anel de 3 px em todos os elementos interativos.
- Mapa carregado apenas por ação do usuário (botão com rótulo explícito).

## Performance

- Astro sem framework de UI no cliente: o JS da página é o `ui.ts` (~5 KB) + um polyfill de nada.
- Imagens locais passam pelo `<Picture>` (AVIF/WebP + `srcset`, `width`/`height` automáticos, `lazy`
  exceto o hero, que usa `fetchpriority="high"`).
- Fontes com `font-display: swap` (padrão do Fontsource) e apenas dois arquivos variáveis.
- CSS crítico inline (`inlineStylesheets: 'auto'`), sem bibliotecas de animação.

## Conteúdo

- **Nada inventado.** Preços, fechamento, sabores de pizza, bairros de entrega e depoimentos
  ficaram como `null`/vazio e estão listados em `content/pendencias.json`.
- A venda de pizzas foi informada pelo dono, então o site cita “pizzas”, mas **não** nomeia
  sabores, tamanhos ou valores.
- Nota do Google (4,4 · 310) aparece como número agregado com fonte; nenhum comentário copiado.
- Imagens ilustrativas sempre legendadas; nenhuma delas finge ser foto da loja.

## Por que não usar…

- **GSAP/Framer Motion/Lenis:** peso e complexidade sem ganho para uma página.
- **Tailwind:** o design é pequeno e baseado em tokens CSS; classes utilitárias não pagariam a
  dependência de build.
- **Next.js:** Astro entrega HTML estático com menos JS e já resolve otimização de imagem.
- **Google Fonts via CDN:** latência de terceiros e questão de LGPD; Fontsource resolve local.
