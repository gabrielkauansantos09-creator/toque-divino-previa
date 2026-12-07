#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const caminho = fileURLToPath(new URL('../content/pendencias.json', import.meta.url));
const bruto = await readFile(caminho, 'utf8');

let dados;
try {
  dados = JSON.parse(bruto);
} catch (erro) {
  console.error(`✖ Não foi possível ler content/pendencias.json: ${erro.message}`);
  process.exit(1);
}

const itens = Array.isArray(dados.itens) ? dados.itens : [];
const abertas = itens.filter((item) => item.estado !== 'resolvido');
const bloqueantes = abertas.filter((item) => item.bloqueiaPublicacao === true);

if (bloqueantes.length > 0) {
  console.error(
    `\n✖ check:publish FALHOU — ${bloqueantes.length} pendência(s) bloqueante(s) de ${abertas.length} aberta(s).\n`,
  );
  bloqueantes.forEach((item, indice) => {
    console.error(`  ${indice + 1}. [${item.id}] ${item.titulo}`);
    console.error(`     ${item.detalhe}\n`);
  });
  console.error(
    'Marque "estado": "resolvido" em content/pendencias.json somente quando o dado estiver confirmado.\n',
  );
  process.exit(1);
}

console.log(
  `✔ check:publish ok — nenhuma pendência bloqueante. ${abertas.length} pendência(s) não bloqueante(s) em aberto.`,
);
