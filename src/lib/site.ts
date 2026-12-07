import siteJson from '../../content/site.json';
import cardapioJson from '../../content/cardapio.json';
import destaquesJson from '../../content/destaques.json';
import faqJson from '../../content/faq.json';
import depoimentosJson from '../../content/depoimentos.json';
import pendenciasJson from '../../content/pendencias.json';

export interface Depoimento {
  texto: string;
  autor: string;
  contexto?: string;
  /** Data (AAAA-MM-DD) da autorização escrita do cliente. Sem isso, não é exibido. */
  autorizadoEm: string;
}

export const site = siteJson;
export const cardapio = cardapioJson;
export const destaques = destaquesJson;
export const faq = faqJson;
export const pendencias = pendenciasJson;
export const depoimentos = depoimentosJson as {
  habilitado: boolean;
  nota: string;
  itens: Depoimento[];
};

export const isDev = import.meta.env.DEV;

/** Número fictício usado SÓ em desenvolvimento, para o formulário poder ser testado. */
const WHATSAPP_DEV = '5500000000000';

export interface WhatsAppAtivo {
  numero: string;
  placeholder: boolean;
}

/** Retorna o WhatsApp somente se houver número real confirmado (ou o fictício, em dev). */
export function getWhatsApp(): WhatsAppAtivo | null {
  const confirmado = (site.whatsapp.numero ?? '').replace(/\D/g, '');
  if (confirmado.length >= 12) return { numero: confirmado, placeholder: false };
  if (isDev) return { numero: WHATSAPP_DEV, placeholder: true };
  return null;
}

export function waLink(texto: string): string | null {
  const wa = getWhatsApp();
  if (!wa) return null;
  return `https://wa.me/${wa.numero}?text=${encodeURIComponent(texto)}`;
}

export const telHref = `tel:${site.telefone.e164}`;
export const telefone = site.telefone.exibicao;

export function enderecoLinha(): string {
  return `${site.endereco.rua} – ${site.endereco.bairro}, ${site.endereco.cidade} – ${site.endereco.uf}`;
}

export function enderecoCompleto(): string {
  return `${enderecoLinha()}, Brasil`;
}

const consultaMapa = encodeURIComponent(site.mapa.consulta);
export const mapaBusca = `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`;
export const mapaRota = `https://www.google.com/maps/dir/?api=1&destination=${consultaMapa}`;
export const mapaEmbed = `https://www.google.com/maps?q=${consultaMapa}&output=embed&hl=pt-BR`;

/** Horário só entra no site quando o fechamento estiver confirmado. */
export const horarioConfirmado = site.horario.fechamento !== null;

export const notaExibicao = site.google.nota.toLocaleString('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export const pendenciasAbertas = pendenciasJson.itens.filter((item) => item.estado !== 'resolvido');
export const pendenciasBloqueantes = pendenciasAbertas.filter((item) => item.bloqueiaPublicacao);
