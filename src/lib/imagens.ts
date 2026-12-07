import type { ImageMetadata } from 'astro';
import hero from '../assets/imagens/hero-padaria-pizza.jpg';
import pizza from '../assets/imagens/pizza-fatia-queijo.jpg';
import bolo from '../assets/imagens/bolo-aniversario.jpg';
import brownie from '../assets/imagens/brownies.jpg';
import paoDeQueijo from '../assets/imagens/pao-de-queijo.jpg';
import doces from '../assets/imagens/doces-variados.jpg';
import paes from '../assets/imagens/paes-artesanais.jpg';

/**
 * Imagens ILUSTRATIVAS (geradas por IA), não fotos da loja.
 * Devem ser legendadas como "imagem ilustrativa" e trocadas por fotos reais
 * autorizadas antes da publicação — ver content/pendencias.json → "fotos-reais".
 */
export const imagens: Record<string, ImageMetadata> = {
  hero,
  pizza,
  bolo,
  brownie,
  paoDeQueijo,
  doces,
  paes,
};
