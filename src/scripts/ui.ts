import { waLink } from '../lib/site';

document.documentElement.classList.add('js');

/* ---------- header: sombra + recolher ao descer (mobile) ---------- */
const topo = document.querySelector<HTMLElement>('[data-topo]');
if (topo) {
  let ultimoY = window.scrollY;
  let quadro = 0;

  const aoRolar = () => {
    quadro = 0;
    const y = window.scrollY;
    const menuAberto =
      document.querySelector('[data-menu]')?.getAttribute('aria-expanded') === 'true';

    // o header começa transparente sobre o hero e vira sólido ao sair dele
    topo.toggleAttribute('data-rolado', y > 24);

    if (y < 160 || y < ultimoY || menuAberto) {
      topo.removeAttribute('data-escondido');
    } else if (y > ultimoY + 8) {
      topo.setAttribute('data-escondido', '');
    }

    ultimoY = y;
  };

  aoRolar();
  window.addEventListener(
    'scroll',
    () => {
      if (!quadro) quadro = requestAnimationFrame(aoRolar);
    },
    { passive: true },
  );

  topo.addEventListener('focusin', () => topo.removeAttribute('data-escondido'));
}

/* ---------- menu mobile ---------- */
const botaoMenu = document.querySelector<HTMLButtonElement>('[data-menu]');
const nav = document.querySelector<HTMLElement>('[data-nav]');

if (botaoMenu && nav) {
  const fechar = () => {
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu de navegação');
    nav.removeAttribute('data-aberto');
  };

  botaoMenu.addEventListener('click', () => {
    const aberto = botaoMenu.getAttribute('aria-expanded') === 'true';
    if (aberto) {
      fechar();
      return;
    }
    botaoMenu.setAttribute('aria-expanded', 'true');
    botaoMenu.setAttribute('aria-label', 'Fechar menu de navegação');
    nav.setAttribute('data-aberto', '');
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', fechar));
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') fechar();
  });
}

/* ---------- cardápio: abas acessíveis ---------- */
document.querySelectorAll<HTMLElement>('[data-abas]').forEach((lista) => {
  const abas = Array.from(lista.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const paineis = abas.map((aba) => document.getElementById(aba.getAttribute('aria-controls') ?? ''));

  const selecionar = (indice: number, focar = false) => {
    abas.forEach((aba, i) => {
      const ativa = i === indice;
      aba.setAttribute('aria-selected', String(ativa));
      aba.tabIndex = ativa ? 0 : -1;
      const painel = paineis[i];
      if (painel) painel.hidden = !ativa;
    });
    if (focar) abas[indice]?.focus();
  };

  abas.forEach((aba, indice) => {
    aba.addEventListener('click', () => selecionar(indice));
    aba.addEventListener('keydown', (evento) => {
      const passo = evento.key === 'ArrowRight' ? 1 : evento.key === 'ArrowLeft' ? -1 : 0;
      if (passo !== 0) {
        evento.preventDefault();
        selecionar((indice + passo + abas.length) % abas.length, true);
      } else if (evento.key === 'Home') {
        evento.preventDefault();
        selecionar(0, true);
      } else if (evento.key === 'End') {
        evento.preventDefault();
        selecionar(abas.length - 1, true);
      }
    });
  });
});

/* ---------- reveals (máx. 5 por página) ---------- */
const alvos = document.querySelectorAll<HTMLElement>('[data-reveal]');
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (alvos.length > 0 && !reduzirMovimento && 'IntersectionObserver' in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('is-visivel');
        observador.unobserve(entrada.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
  );
  alvos.forEach((alvo) => observador.observe(alvo));
} else {
  alvos.forEach((alvo) => alvo.classList.add('is-visivel'));
}

/* ---------- formulário de bolo → wa.me ---------- */
const form = document.querySelector<HTMLFormElement>('[data-form-bolo]');

if (form) {
  const enviar = document.querySelector<HTMLAnchorElement>('[data-enviar-bolo]');
  const aviso = document.querySelector<HTMLElement>('[data-aviso-bolo]');
  const campoData = form.querySelector<HTMLInputElement>('input[name="data"]');

  if (campoData) {
    const hoje = new Date();
    const local = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000);
    campoData.min = local.toISOString().slice(0, 10);
  }

  const montarMensagem = (): string => {
    const dados = new FormData(form);
    const data = String(dados.get('data') ?? '');
    const dataBr = data ? data.split('-').reverse().join('/') : '';
    const observacoes = String(dados.get('obs') ?? '').trim();

    return [
      'Olá! Gostaria de encomendar um bolo de aniversário.',
      `Pessoas: ${String(dados.get('pessoas') ?? '')}`,
      `Sabor: ${String(dados.get('sabor') ?? '').trim()}`,
      `Data da festa: ${dataBr}`,
      `Entrega: ${String(dados.get('entrega') ?? 'Retirada na loja')}`,
      observacoes ? `Observações: ${observacoes}` : '',
    ]
      .filter((linha) => linha !== '')
      .join('\n');
  };

  const atualizarLink = () => {
    const href = waLink(montarMensagem());
    if (enviar && href) enviar.href = href;
  };

  form.addEventListener('input', atualizarLink);
  form.addEventListener('change', atualizarLink);
  atualizarLink();

  enviar?.addEventListener('click', (evento) => {
    const obrigatorios = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[required]'),
    );
    const faltando = obrigatorios.find((campo) => campo.value.trim() === '');

    if (!faltando) return;

    evento.preventDefault();
    faltando.setAttribute('aria-invalid', 'true');
    faltando.focus();
    if (aviso) {
      const rotulo = faltando.closest('.campo')?.querySelector('label')?.textContent ?? 'campo';
      aviso.textContent = `Falta preencher: ${rotulo.trim()}.`;
    }
  });

  form.addEventListener('input', (evento) => {
    const alvo = evento.target as HTMLInputElement | null;
    if (alvo?.hasAttribute('aria-invalid')) alvo.removeAttribute('aria-invalid');
  });
}

/* ---------- barra de progresso de leitura ---------- */
const barra = document.querySelector<HTMLElement>('[data-progresso]');
if (barra) {
  const atualizarBarra = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const valor = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
    barra.style.setProperty('--progresso', String(valor));
  };
  atualizarBarra();
  window.addEventListener('scroll', atualizarBarra, { passive: true });
  window.addEventListener('resize', atualizarBarra);
}

/* ---------- CTA flutuante: só aparece depois do hero ---------- */
const flutuante = document.querySelector<HTMLElement>('.cta-flutuante');
if (flutuante) {
  const atualizarFlutuante = () => {
    flutuante.toggleAttribute('data-visivel', window.scrollY > 320);
  };
  atualizarFlutuante();
  window.addEventListener('scroll', atualizarFlutuante, { passive: true });

  // não cobre o formulário de bolo quando ele está na tela
  const painelBolo = document.querySelector<HTMLElement>('.bolos__painel');
  if (painelBolo && 'IntersectionObserver' in window) {
    const observadorBolo = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          flutuante.toggleAttribute('data-oculto', entrada.isIntersecting);
        });
      },
      { threshold: 0.2 },
    );
    observadorBolo.observe(painelBolo);
  }
}

/* ---------- movimento (só ponteiro fino, sem reduced motion) ---------- */
const ponteiroFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const podeAnimar = ponteiroFino && !reduzirMovimento;

if (podeAnimar) {
  /* botões magnéticos */
  document.querySelectorAll<HTMLElement>('.botao').forEach((botao) => {
    let frame = 0;

    botao.addEventListener('pointermove', (evento) => {
      const caixa = botao.getBoundingClientRect();
      const dx = evento.clientX - (caixa.left + caixa.width / 2);
      const dy = evento.clientY - (caixa.top + caixa.height / 2);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        botao.style.setProperty('--mx', `${(dx / caixa.width) * 10}px`);
        botao.style.setProperty('--my', `${(dy / caixa.height) * 6}px`);
      });
    });

    const soltar = () => {
      cancelAnimationFrame(frame);
      botao.style.setProperty('--mx', '0px');
      botao.style.setProperty('--my', '0px');
    };

    botao.addEventListener('pointerleave', soltar);
    botao.addEventListener('blur', soltar);
  });

  /* inclinação sutil dos cartões */
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((cartao) => {
    let frame = 0;

    cartao.addEventListener('pointermove', (evento) => {
      const caixa = cartao.getBoundingClientRect();
      const x = (evento.clientX - caixa.left) / caixa.width - 0.5;
      const y = (evento.clientY - caixa.top) / caixa.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        cartao.style.setProperty('--ry', `${x * 5}deg`);
        cartao.style.setProperty('--rx', `${-y * 5}deg`);
      });
    });

    cartao.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      cartao.style.setProperty('--rx', '0deg');
      cartao.style.setProperty('--ry', '0deg');
    });
  });
}

/* ripple em qualquer botão */
if (!reduzirMovimento) {
  document.querySelectorAll<HTMLElement>('.botao').forEach((botao) => {
    botao.addEventListener('click', (evento) => {
      const caixa = botao.getBoundingClientRect();
      const tamanho = Math.max(caixa.width, caixa.height) * 1.25;
      const onda = document.createElement('span');
      onda.className = 'ripple';
      onda.style.width = `${tamanho}px`;
      onda.style.height = `${tamanho}px`;
      onda.style.left = `${evento.clientX - caixa.left - tamanho / 2}px`;
      onda.style.top = `${evento.clientY - caixa.top - tamanho / 2}px`;
      botao.appendChild(onda);
      onda.addEventListener('animationend', () => onda.remove());
    });
  });
}

/* parallax discreto no hero */
const paralaxe = document.querySelector<HTMLElement>('[data-parallax]');
if (paralaxe && podeAnimar && window.matchMedia('(min-width: 900px)').matches) {
  let frame = 0;
  const mover = () => {
    frame = 0;
    const deslocamento = Math.min(window.scrollY, 800) * 0.05;
    paralaxe.style.transform = `translate3d(0, ${deslocamento}px, 0)`;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!frame) frame = requestAnimationFrame(mover);
    },
    { passive: true },
  );
}

/* contador da nota do Google */
const contador = document.querySelector<HTMLElement>('[data-contador]');
if (contador) {
  const alvo = Number(contador.dataset.contador ?? '0');
  const formatar = (valor: number) =>
    valor.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  if (!reduzirMovimento && 'IntersectionObserver' in window) {
    const iniciar = () => {
      const duracao = 1100;
      const inicio = performance.now();
      const passo = (agora: number) => {
        const t = Math.min(1, (agora - inicio) / duracao);
        const suave = 1 - Math.pow(1 - t, 3);
        contador.textContent = formatar(alvo * suave);
        if (t < 1) requestAnimationFrame(passo);
        else contador.textContent = formatar(alvo);
      };
      contador.textContent = formatar(0);
      requestAnimationFrame(passo);
    };

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          iniciar();
          observador.disconnect();
        });
      },
      { threshold: 0.4 },
    );
    observador.observe(contador);
  }
}

/* ---------- mapa sob demanda ---------- */
const mapa = document.querySelector<HTMLElement>('[data-mapa]');
const botaoMapa = mapa?.querySelector<HTMLButtonElement>('[data-mapa-btn]');

if (mapa && botaoMapa) {
  botaoMapa.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = botaoMapa.dataset.src ?? '';
    iframe.title = 'Mapa do Google com a localização da Toque Divino';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.setAttribute('allowfullscreen', '');
    mapa.replaceChildren(iframe);
  });
}
