# Imagens — Toque Divino

> **Todas as imagens são ILUSTRATIVAS (geradas por IA).** Não são fotografias da loja nem dos
> produtos da Toque Divino. Enquanto estiverem no site, aparecem legendadas como
> “imagem ilustrativa”. A troca por fotos reais autorizadas é pendência bloqueante
> (`content/pendencias.json` → `fotos-reais`).

Arquivos em `src/assets/imagens/` (importados por `src/lib/imagens.ts`, otimizados no build para
AVIF/WebP + `srcset` pelo componente `<Picture>` do Astro).

## Em uso

| Arquivo | Onde | Proporção | Texto alternativo |
|---|---|---|---|
| `hero-padaria-pizza.jpg` | Hero | 16:9 (1392×752) | Balcão de padaria com pães artesanais, pão de queijo e uma pizza assada, em luz de manhã |
| `pizza-fatia-queijo.jpg` | Destaque “Pizzas” | 4:3 | Fatia de pizza com queijo derretido |
| `bolo-aniversario.jpg` | Destaque “Bolos de aniversário” | 4:3 | Bolo de aniversário com cobertura cremosa e framboesas |
| `brownies.jpg` | Destaque “Brownies” | 4:3 | Brownies de chocolate empilhados |
| `pao-de-queijo.jpg` | Destaque “Pão de queijo” | 4:3 | Pão de queijo dourado em cesta de vime |
| `doces-variados.jpg` | Destaque “Doces variados” | 4:3 | Bandeja com doces variados |
| `paes-artesanais.jpg` | Seção “Sobre” | 4:3 | Pães artesanais esfriando em grade de madeira |
| `public/og-toque-divino.jpg` | Open Graph (cópia do hero) | 1392×752 | — |

## Não usadas nesta versão

| Arquivo | Motivo |
|---|---|
| `pizza-margherita.jpg` | A foto nomeia um sabor (margherita). Sabores de pizza não foram confirmados — usar só depois da confirmação. |
| `pizza-calabresa.jpg` | Mesmo motivo (calabresa). |

## Regras

- Não usar como prova de produto real nem afirmar que a loja produz exatamente o que está na foto.
- Não usar para ilustrar sabor/preço específico do cardápio.
- Fotos reais devem manter a proporção 4:3 dos slots para não gerar CLS.
