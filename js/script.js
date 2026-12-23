/* ===== Fotos da marca (recortadas da prancha enviada) ===== */
const IMG = {
  logo: "assets/logo.webp",
  bn2: "assets/bn2.jpg",
};

/* ===== Dados padrão (exemplo). Depois do primeiro salvamento na ADM, tudo passa a vir do banco de dados. ===== */
const SENHA_PADRAO_HASH =
  "273c05374d383bb1712c4d43c0b597b3131341ac7e8a4973f73589692eccf117";
const ENDERECO_EXEMPLO = "Rua Exemplo, 123 – Centro\nCidade – UF";
const DEFAULT_SOBRE = {
  horarios:
    "Segunda a sexta-feira: 07h às 18h\nSábados: 07h às 14h\nDomingos e feriados: sob consulta",
  horariosNota:
    "Pedidos feitos fora do horário comercial são respondidos no próximo período de atendimento.",
};
const SOBRE_CAMPOS = [
  {
    k: "horarios",
    r: "Horários de atendimento",
    d: 'Um horário por linha, no formato "Dia: horário". Aparece na página inicial.',
    l: 5,
  },
  { k: "horariosNota", r: "Aviso sobre os horários", d: "", l: 3 },
];
const DEFAULT_CATS = [
  { id: "saborizado", nome: "Gelo saborizado" },
  { id: "cubo", nome: "Gelo em cubo" },
];
const DEFAULT_CFG = {
  marca: "Vitória Gelo",
  arroba: "@vitoriagelo",
  segmento: "Gelo saborizado",
  frase: "Refresque o seu jeito de aproveitar",
  whatsapp: "5511999999999",
  whatsappExibir: "(11) 99999-9999",
  links: [
    {
      id: "l1",
      titulo: "Siga a Vitória Gelo no Instagram",
      sub: "@vitoriagelo",
      url: "https://www.instagram.com/",
    },
  ],
  endereco: "Rua das Acácias, 245 – Jardim Paulista\nSão Paulo – SP",
  mapaUrl:
    "https://www.google.com/maps/search/Rua+das+Ac%C3%A1cias,+245+%E2%80%93+Jardim+Paulista%0AS%C3%A3o+Paulo+%E2%80%93+SP/@-23.2878964,-46.8329438,128200m/data=!3m2!1e3!4b1?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
  heroFoto: "",
  sobre: DEFAULT_SOBRE,
  categorias: DEFAULT_CATS,
  textos: {},
  msgs: {},
  quiz: {},
  senhaHash: "",
  iniciado: false,
};
const DEFAULT_PRODS = [
  {
    id: "p1",
    ordem: 1,
    nome: "Gelo de Maçã Verde",
    tipo: "saborizado",
    preco: null,
    cor: "#7CC242",
    corCat: "drink",
    estilo: "acido",
    ocasiao: "festa",
    caimento: "forte",
    corNome: "Verde",
    desc: "Gelo saborizado sabor maçã verde. Cítrico e refrescante.",
    foto: "",
  },
  {
    id: "p2",
    ordem: 2,
    nome: "Gelo de Coco",
    tipo: "saborizado",
    preco: null,
    cor: "#E4D6B8",
    corCat: "agua",
    estilo: "tropical",
    ocasiao: "dia",
    caimento: "suave",
    corNome: "Creme",
    desc: "Gelo saborizado sabor coco. Suave e tropical.",
    foto: "",
  },
  {
    id: "p3",
    ordem: 3,
    nome: "Gelo de Melancia",
    tipo: "saborizado",
    preco: null,
    cor: "#FF5C77",
    corCat: "puro",
    estilo: "suculento",
    ocasiao: "calor",
    caimento: "medio",
    corNome: "Rosa",
    desc: "Gelo saborizado sabor melancia. Leve e suculento.",
    foto: "",
  },
  {
    id: "p4",
    ordem: 4,
    nome: "Gelo de Morango",
    tipo: "saborizado",
    preco: null,
    cor: "#E0224F",
    corCat: "suco",
    estilo: "doce",
    ocasiao: "churrasco",
    caimento: "medio",
    corNome: "Vermelho",
    desc: "Gelo saborizado sabor morango. Doce e frutado.",
    foto: "",
  },
];

/* ===== Listas ===== */
const cats = () =>
  Array.isArray(cfg.categorias) && cfg.categorias.length
    ? cfg.categorias
    : DEFAULT_CATS;
const tipos = () => Object.fromEntries(cats().map((c) => [c.id, c.nome]));
const ESTILOS = {
  acido: "Cítrico e refrescante",
  tropical: "Tropical e cremoso",
  suculento: "Suculento e leve",
  doce: "Doce e frutado",
};
const CORES = {
  drink: "Drinks e caipirinhas",
  suco: "Sucos e refrescos",
  agua: "Água, chás e energéticos",
  puro: "Chupar direto no calor",
};
const OCASIOES = {
  dia: "Dia a dia",
  festa: "Festas e eventos",
  calor: "Dias de muito calor",
  churrasco: "Churrasco e fim de semana",
};
const CAIMENTOS = { suave: "Suave", medio: "Médio", forte: "Marcante" };

/* ===== Quiz ===== */
const PERGUNTAS_BASE = [
  {
    chave: "quem",
    titulo: "O gelo é para quem?",
    opcoes: [
      {
        v: "casa",
        t: "Para mim ou para a minha casa",
        s: "Uso pessoal, no dia a dia",
      },
      {
        v: "empresa",
        t: "Para a minha empresa",
        s: "Bar, restaurante, loja, distribuidora…",
      },
      {
        v: "evento",
        t: "Para um evento ou festa",
        s: "Aniversário, churrasco, casamento…",
      },
    ],
  },
  {
    chave: "estilo",
    titulo: "Qual sabor mais combina com você?",
    opcoes: [
      {
        v: "acido",
        t: "Cítrico e refrescante",
        s: "Aquele azedinho que desperta",
        dots: ["#7CC242", "#C5E58C", "#EAF6D2"],
      },
      {
        v: "tropical",
        t: "Tropical e cremoso",
        s: "Suave, com cara de praia",
        dots: ["#E4D6B8", "#F7F1E3", "#B9A57F"],
      },
      {
        v: "suculento",
        t: "Suculento e leve",
        s: "Refresca de verdade no calor",
        dots: ["#FF5C77", "#FF9DB0", "#6BBF59"],
      },
      {
        v: "doce",
        t: "Doce e frutado",
        s: "O clássico que todo mundo gosta",
        dots: ["#E0224F", "#F5708F", "#FFC2D0"],
      },
    ],
  },
  {
    chave: "cor",
    titulo: "Como você vai usar o gelo?",
    opcoes: [
      { v: "drink", t: "Em drinks e caipirinhas", s: "Para servir com bebida" },
      { v: "suco", t: "Em sucos e refrescos", s: "Para gelar e dar sabor" },
      {
        v: "agua",
        t: "Em água, chás e energéticos",
        s: "Para refrescar a bebida do dia",
      },
      { v: "puro", t: "Para chupar direto", s: "Refrescar no calor" },
    ],
  },
  {
    chave: "ocasiao",
    titulo: "Em qual momento você mais usa?",
    opcoes: [
      { v: "dia", t: "No dia a dia", s: "Em casa, no trabalho, na rotina" },
      {
        v: "festa",
        t: "Festas e eventos",
        s: "Aniversários, confraternizações",
      },
      { v: "calor", t: "Dias de muito calor", s: "Quando o sol aperta" },
      {
        v: "churrasco",
        t: "Churrasco e fim de semana",
        s: "Com a família e os amigos",
      },
    ],
  },
  {
    chave: "caimento",
    titulo: "Que intensidade de sabor você prefere?",
    opcoes: [
      {
        v: "suave",
        t: "Suave",
        s: "Discreto, deixa a bebida em primeiro lugar",
      },
      { v: "medio", t: "Médio", s: "Equilibrado" },
      { v: "forte", t: "Marcante", s: "Sabor forte e bem presente" },
    ],
  },
  {
    chave: "volume",
    titulo: "Quanto gelo você costuma usar?",
    opcoes: [
      { v: "pouco", t: "Pouco", s: "Alguns sacos de vez em quando" },
      { v: "bastante", t: "Bastante", s: "Toda semana" },
      { v: "muito", t: "Muito", s: "Para vender ou servir os meus clientes" },
    ],
  },
];

/* ===== Textos e mensagens editáveis no ADM ===== */
const TEXTOS = [
  { g: "site", k: "home_prod_t", r: "Card Produtos: título", d: "Produtos" },
  {
    g: "site",
    k: "home_prod_s",
    r: "Card Produtos: frase",
    d: "Maçã verde, coco, melancia e morango",
  },
  { g: "site", k: "home_prod_b", r: "Card Produtos: botão", d: "Ver produtos" },
  {
    g: "site",
    k: "home_par_t",
    r: "Card Parceiro: título",
    d: "Seja nosso parceiro",
  },
  {
    g: "site",
    k: "home_par_s",
    r: "Card Parceiro: frase",
    d: "Tem empresa? Faça o cadastro rápido",
  },
  {
    g: "site",
    k: "home_par_b",
    r: "Card Parceiro: botão",
    d: "Quero ser parceiro",
  },
  {
    g: "site",
    k: "home_wa_t",
    r: "Card WhatsApp: título",
    d: "Fale com a nossa equipe",
  },
  {
    g: "site",
    k: "home_wa_b",
    r: "Card WhatsApp: botão",
    d: "Falar no WhatsApp",
  },
  {
    g: "site",
    k: "par_titulo",
    r: "Página do parceiro: título",
    d: "Seja nosso parceiro",
  },
  {
    g: "site",
    k: "par_texto",
    r: "Página do parceiro: explicação",
    d: "Preencha os dados da sua empresa. Ao finalizar, abrimos o nosso WhatsApp com tudo pronto para a equipe responder se a parceria é possível.",
    l: 3,
  },
  { g: "site", k: "prod_titulo", r: "Página Produtos: título", d: "Produtos" },
  {
    g: "site",
    k: "prod_botao",
    r: "Página Produtos: botão de cada produto",
    d: "Pedir este gelo",
  },
  {
    g: "site",
    k: "prod_whats",
    r: "Página Produtos: botão do WhatsApp",
    d: "Prefiro conversar no WhatsApp",
  },
  {
    g: "site",
    k: "footer",
    r: "Rodapé",
    d: "Todos os direitos reservados.",
    l: 2,
  },
  {
    g: "quiz",
    k: "quiz_sub",
    r: "Card do quiz: frase ({n} = número de perguntas)",
    d: "Responda {n} perguntas rápidas e descubra o sabor ideal para você.",
    l: 2,
  },
  {
    g: "quiz",
    k: "quiz_btn",
    r: "Card do quiz: botão",
    d: "Descobrir meu gelo",
  },
  {
    g: "quiz",
    k: "res_titulo",
    r: "Resultado: título (o nome do gelo vem depois)",
    d: "O gelo que combina com você é o de",
  },
  {
    g: "quiz",
    k: "res_texto",
    r: "Resultado: explicação",
    d: "Ordenamos os nossos produtos de acordo com as suas respostas, do que mais combina com você para o que menos combina.",
    l: 3,
  },
  {
    g: "quiz",
    k: "res_top",
    r: "Resultado: título da lista",
    d: "Os mais a sua cara",
  },
  {
    g: "quiz",
    k: "res_ver",
    r: "Resultado: botão Ver os produtos",
    d: "Ver os produtos",
  },
  {
    g: "quiz",
    k: "res_zap",
    r: "Resultado: botão do WhatsApp",
    d: "Pedir pelo WhatsApp",
  },
  {
    g: "quiz",
    k: "res_par_t",
    r: "Resultado para empresas: título",
    d: "Você tem uma empresa? Seja nosso parceiro",
  },
  {
    g: "quiz",
    k: "res_par_s",
    r: "Resultado para empresas: frase",
    d: "Cadastro rápido, resposta pelo WhatsApp",
  },
  {
    g: "quiz",
    k: "res_par_b",
    r: "Resultado para empresas: botão",
    d: "Quero ser parceiro",
  },
];
const T = (k) => {
  const x = (cfg.textos || {})[k];
  if (typeof x === "string" && x.trim()) return x;
  return (TEXTOS.find((y) => y.k === k) || {}).d || "";
};
const MSGS = [
  {
    k: "wa_geral",
    r: 'Botão "Fale com a nossa equipe" (página inicial)',
    v: "{marca}",
    d: "Olá! Gostaria de falar com a equipe da {marca}.",
    l: 3,
  },
  {
    k: "wa_produto",
    r: "Botão de cada produto",
    v: "{marca}, {produto}, {preco}",
    d: "Olá! Quero pedir o *{produto}*{preco}. Podem me passar valores e disponibilidade?",
    l: 3,
  },
  {
    k: "wa_ajuda",
    r: 'Botão "Prefiro conversar no WhatsApp" (página Produtos)',
    v: "{marca}",
    d: "Olá! Estou vendo os produtos da {marca} e queria ajuda para escolher.",
    l: 3,
  },
  {
    k: "wa_quiz",
    r: "Resultado do quiz: Pedir pelo WhatsApp",
    v: "{marca}, {gelo}",
    d: "Olá! Fiz o quiz da {marca} e o meu gelo ideal é o de {gelo}. Quero fazer um pedido!",
    l: 3,
  },
  {
    k: "wa_par_ini",
    r: "Cadastro de parceiro: começo da mensagem",
    v: "{marca}",
    d: "Olá! Quero ser parceiro da {marca}.",
    l: 2,
  },
  {
    k: "wa_par_fim",
    r: "Cadastro de parceiro: final da mensagem",
    v: "{marca}",
    d: "Podem me dizer se a parceria é possível?",
    l: 2,
  },
];
function mensagem(k, v) {
  const x = (cfg.msgs || {})[k];
  let s =
    typeof x === "string" && x.trim()
      ? x
      : (MSGS.find((y) => y.k === k) || {}).d || "";
  const vars = {
    marca: cfg.marca,
    produto: "",
    preco: "",
    gelo: "",
    ...(v || {}),
  };
  return s.replace(/\{(\w+)\}/g, (m, n) => (n in vars ? vars[n] : m));
}
const perguntas = () =>
  PERGUNTAS_BASE.map((q) => {
    const o = (cfg.quiz || {})[q.chave] || {};
    return {
      ...q,
      titulo: esc(
        typeof o.titulo === "string" && o.titulo.trim() ? o.titulo : q.titulo,
      ),
      opcoes: q.opcoes.map((x) => {
        const y = (o.opcoes || {})[x.v] || {};
        return {
          ...x,
          t: esc(typeof y.t === "string" && y.t.trim() ? y.t : x.t),
          s: esc(typeof y.s === "string" ? y.s : x.s),
        };
      }),
    };
  });
const ROTULOS = {
  estilo: {
    acido: "Sabor cítrico",
    tropical: "Sabor tropical",
    suculento: "Sabor suculento",
    doce: "Sabor doce",
  },
  ocasiao: {
    dia: "Para o dia a dia",
    festa: "Para festas",
    calor: "Para o calor",
    churrasco: "Para o churrasco",
  },
  caimento: {
    suave: "Sabor suave",
    medio: "Sabor médio",
    forte: "Sabor marcante",
  },
};

/* ===== Estado ===== */
let cfg = JSON.parse(JSON.stringify(DEFAULT_CFG));
let produtos = DEFAULT_PRODS.slice();
let prodsDb = [];
let carregando = true;
let semeado = false;
let fotosMap = {};
let erroCarregamento = "";
let erroConexao = "";
let quizTimer = null;
const store = { db: null };
const state = { q: 0, resp: {}, result: null, filtro: null, fixar: false };
const admin = {
  temaPrev: null,
  logado: false,
  aba: "produtos",
  edit: null,
  confirmar: null,
  foto: "",
  linkFoto: undefined,
};
const app = document.getElementById("app");
try {
  admin.logado = sessionStorage.getItem("bella-adm") === "1";
} catch (e) {}

/* ===== Utilidades ===== */
const { esc, urlOk, fotoOk, opcoes, parsePreco } = window.GeloUtils;
const {
  soDigitos,
  fmtTel,
  mascTel,
  mascCnpj,
  cnpjValido,
  slugCat,
  horariosLista,
} = window.GeloForms;

function mostrarErroFormulario(erro, mensagem, id) {
  erro.textContent = mensagem;
  erro.hidden = false;
  const campo = id ? document.getElementById(id) : null;
  if (campo) {
    campo.setAttribute("aria-invalid", "true");
    if (erro.id) {
      const descritos = (campo.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter(Boolean);
      if (!descritos.includes(erro.id)) {
        descritos.push(erro.id);
        campo.setAttribute("aria-describedby", descritos.join(" "));
      }
    }
    campo.focus();
  }
  return false;
}
const brl = (n) =>
  n
    .toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 2,
    })
    .replace(/,00$/, "");
const temPreco = (p) =>
  typeof p.preco === "number" && isFinite(p.preco) && p.preco >= 0;
const precoTxt = (p) => (temPreco(p) ? brl(p.preco) : "Consulte");
const wa = (t) =>
  `https://wa.me/${encodeURIComponent(soDigitos(cfg.whatsapp))}?text=${encodeURIComponent(t)}`;
const corOk = (c) => (/^#[0-9a-fA-F]{6}$/.test(c) ? c : "#D9B8A3");
const DEF_SLOT = {
  hero: "hero",
  quiz: "quiz",
  bn2: "bn2",
  bn3: "bn3",
  bn4: "bn4",
};
const fotoSlot = (k) =>
  fotoOk(fotosMap[k]) ||
  (k === "hero" && fotoOk(cfg.heroFoto)) ||
  IMG[DEF_SLOT[k]] ||
  "";
const fotoLink = (id) => fotoOk(fotosMap["link-" + id]);
const PROP_PROD = { ar: "4 / 5", prop: "4:5 (vertical)", px: "800 × 1000 px" };
const PROP_LINK = {
  ar: "3 / 1",
  prop: "3:1 (faixa horizontal)",
  px: "1200 × 400 px",
};
const CARD_TXT =
  "Card da página inicial. O texto fica no lado direito, então deixe o assunto da foto no lado esquerdo.";
const SLOTS = [
  /* g = grupo na aba Fotos */
  {
    g: "Página inicial",
    k: "hero",
    t: "Capa da página inicial",
    onde: "Foto de fundo no topo da página inicial, atrás da logo. A parte de baixo some suavemente.",
    ar: "5 / 4",
    prop: "5:4 (horizontal, quase quadrada)",
    px: "1000 × 800 px",
    w: "260px",
    max: 1000,
    lim: 170000,
  },
  {
    g: "Página inicial",
    k: "quiz",
    t: "Card do quiz",
    onde: 'Card grande "Qual gelo é a sua cara?" na página inicial. O texto fica na parte de baixo, então o assunto da foto deve ficar em cima.',
    ar: "4 / 3",
    prop: "4:3 (horizontal)",
    px: "1200 × 900 px",
    w: "260px",
    max: 1000,
    lim: 150000,
  },
  {
    g: "Página inicial",
    k: "bn2",
    t: 'Card "Produtos"',
    onde: CARD_TXT,
    ar: "3 / 1",
    prop: "3:1 (faixa horizontal)",
    px: "1200 × 400 px",
    w: "100%",
    max: 900,
    lim: 80000,
  },
  {
    g: "Página inicial",
    k: "bn4",
    t: 'Card "Seja nosso parceiro"',
    onde: CARD_TXT,
    ar: "3 / 1",
    prop: "3:1 (faixa horizontal)",
    px: "1200 × 400 px",
    w: "100%",
    max: 900,
    lim: 80000,
  },
  {
    g: "Página inicial",
    k: "bn3",
    t: 'Card "WhatsApp"',
    onde: CARD_TXT,
    ar: "3 / 1",
    prop: "3:1 (faixa horizontal)",
    px: "1200 × 400 px",
    w: "100%",
    max: 900,
    lim: 80000,
  },
];
const S = () => ({ ...DEFAULT_SOBRE, ...(cfg.sobre || {}) });
const svg = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  setaCta: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  zap: svg(
    '<path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4A8 8 0 1 1 20 11.5z"/>',
  ),
  cadeado: svg(
    '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  ),
};
const LOGO = `<img class="logo-img" src="${IMG.logo}" alt="" width="300" height="247">`;

function arte(p) {
  const f = fotoOk(p.foto);
  if (f)
    return `<img src="${esc(f)}" alt="${esc(p.alt || p.nome)}" loading="lazy" decoding="async">`;
  const c = corOk(p.cor);
  const nome = esc(
    String(p.nome || "")
      .replace(/^gelo\s+(saborizado\s+)?(de\s+|sabor\s+)?/i, "")
      .slice(0, 14),
  );
  return `<svg viewBox="0 0 100 120" role="img" aria-label="${esc(p.nome)}">
    <g fill="#fff" fill-opacity=".75" stroke="#0B2545" stroke-opacity=".25" stroke-width="1"><rect x="26" y="6" width="16" height="16" rx="3" transform="rotate(-12 34 14)"/><rect x="46" y="2" width="14" height="14" rx="3" transform="rotate(10 53 9)"/><rect x="62" y="8" width="14" height="14" rx="3" transform="rotate(-6 69 15)"/></g>
    <path d="M22 28 L78 28 L82 108 Q82 114 76 114 L24 114 Q18 114 18 108 Z" fill="${c}" stroke="#0B2545" stroke-opacity=".3" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M20 22 L80 22 L78 31 L22 31 Z" fill="${c}" stroke="#0B2545" stroke-opacity=".3" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M24 22 L76 22 L75 26 L25 26 Z" fill="#fff" fill-opacity=".4"/>
    <rect x="27" y="50" width="46" height="40" rx="7" fill="#fff"/>
    <text x="50" y="65" text-anchor="middle" font-family="Poppins, system-ui, sans-serif" font-size="8" font-weight="700" fill="#1B6CD1">GELO</text>
    <text x="50" y="79" text-anchor="middle" font-family="Poppins, system-ui, sans-serif" font-size="9" font-weight="700" fill="#0B2545">${nome}</text>
    <rect x="35" y="83" width="30" height="3" rx="1.5" fill="${c}"/>
  </svg>`;
}

function aviso(texto, erro) {
  const t = document.createElement("div");
  t.className = "toast" + (erro ? " erro" : "");
  t.setAttribute("role", "status");
  t.textContent = texto;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3800);
}
async function sha(txt) {
  const b = new TextEncoder().encode("luma-adm:" + txt);
  const h = await crypto.subtle.digest("SHA-256", b);
  return Array.from(new Uint8Array(h))
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
}
function erroFoto(codigo) {
  const err = new Error(codigo);
  err.foto = true;
  err.codigoFoto = codigo;
  return err;
}

function msgErroFoto(err) {
  if (err && err.codigoFoto === "tamanho")
    return "A imagem tem mais de 15 MB. Escolha uma foto menor ou salve em JPG.";
  if (err && err.codigoFoto === "heic")
    return "Foto do celular em HEIC: este navegador não consegue ler. Envie em JPG ou PNG.";
  if (err && err.codigoFoto === "formato")
    return "Formato não aceito. Envie a foto em JPG, PNG ou WebP.";
  if (err && err.codigoFoto === "imagem-limite")
    return "A imagem não pôde ser reduzida para o tamanho permitido. Tente outra foto.";
  if (err && err.message === "imagem-limite")
    return "A imagem não pôde ser reduzida para o tamanho permitido. Tente outra foto.";
  return "Não foi possível ler essa imagem. Envie a foto em JPG ou PNG.";
}

async function abrirImagem(file) {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: "from-image",
      });
      if (bitmap && bitmap.width && bitmap.height) return bitmap;
      if (bitmap && typeof bitmap.close === "function") bitmap.close();
    } catch (_) {}
  }

  const url = URL.createObjectURL(file);
  const img = new Image();
  try {
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = () => reject(erroFoto("leitura"));
      try {
        img.src = url;
      } catch (err) {
        reject(err);
      }
    });
    if (!img.naturalWidth || !img.naturalHeight) throw erroFoto("leitura");
    return img;
  } finally {
    try {
      URL.revokeObjectURL(url);
    } catch (_) {}
  }
}

function reduzirFoto(file, max, limite, ar) {
  return new Promise((ok, falha) => {
    const tipo = String((file && file.type) || "").toLowerCase();
    const nome = String((file && file.name) || "");
    if (!file || tipo === "image/svg+xml") {
      falha(erroFoto("formato"));
      return;
    }
    if (!/^image\//i.test(tipo)) {
      falha(erroFoto(/\.hei[cf]$/i.test(nome) ? "heic" : "formato"));
      return;
    }
    if (file.size != null && file.size > 15 * 1024 * 1024) {
      falha(erroFoto("tamanho"));
      return;
    }

    let fonte = null;
    function limpar() {
      if (fonte && typeof fonte.close === "function") fonte.close();
      fonte = null;
    }
    function recusar(err) {
      limpar();
      falha(err && err.foto ? err : erroFoto("leitura"));
    }

    abrirImagem(file)
      .then((imagem) => {
        fonte = imagem;
        const larguraOriginal = fonte.naturalWidth || fonte.width;
        const alturaOriginal = fonte.naturalHeight || fonte.height;
        if (!larguraOriginal || !alturaOriginal) throw erroFoto("leitura");

        let sx = 0,
          sy = 0,
          sw = larguraOriginal,
          sh = alturaOriginal;
        if (ar) {
          /* corta no centro para a proporção do espaço (largura / altura) */
          if (sw / sh > ar) {
            sw = Math.round(sh * ar);
            sx = Math.round((larguraOriginal - sw) / 2);
          } else {
            sh = Math.round(sw / ar);
            sy = Math.round((alturaOriginal - sh) / 2);
          }
        }

        const k = Math.min(1, max / Math.max(sw, sh));
        const baseW = Math.max(1, Math.round(sw * k));
        const baseH = Math.max(1, Math.round(sh * k));
        const renderizar = (escala, qualidade) => {
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(baseW * escala));
          canvas.height = Math.max(1, Math.round(baseH * escala));
          const contexto = canvas.getContext("2d");
          if (!contexto) throw erroFoto("leitura");
          contexto.drawImage(
            fonte,
            sx,
            sy,
            sw,
            sh,
            0,
            0,
            canvas.width,
            canvas.height,
          );
          return canvas.toDataURL("image/jpeg", qualidade);
        };

        let escala = 1,
          qualidade = 0.8,
          resultado = renderizar(escala, qualidade);
        let tentativas = 0;
        while (resultado.length > limite && tentativas < 14) {
          tentativas++;
          if (qualidade > 0.4) qualidade = Math.max(0.4, qualidade - 0.1);
          else {
            escala *= 0.82;
            qualidade = 0.5;
          }
          resultado = renderizar(escala, qualidade);
        }
        if (resultado.length > limite) throw erroFoto("imagem-limite");
        limpar();
        ok(resultado);
      })
      .catch((err) => {
        const heic = /heic|heif/i.test(tipo) || /\.hei[cf]$/i.test(nome);
        recusar(heic ? erroFoto("heic") : err);
      });
  });
}
const razao = (s) => {
  const [a, b] = String(s).split("/").map(Number);
  return a / b;
};

/* ===== Armazenamento: banco compartilhado quando existe; senão, só neste navegador ===== */
const LS = "bella-bio-demo-v1";
function migrarEnderecoExemplo(c) {
  if (!c || typeof c !== "object") return c;
  const atual = String(c.endereco || "")
    .replace(/\r\n?/g, "\n")
    .trim();
  if (atual !== ENDERECO_EXEMPLO) return c;
  return {
    ...c,
    endereco: DEFAULT_CFG.endereco,
    mapaUrl: c.mapaUrl || DEFAULT_CFG.mapaUrl,
  };
}
function carregarLocal() {
  try {
    const raw = localStorage.getItem(LS);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (d && d.cfg) {
      cfg = migrarEnderecoExemplo({ ...DEFAULT_CFG, ...d.cfg });
      semeado = !!cfg.iniciado;
    }
    if (d && Array.isArray(d.produtos)) produtos = d.produtos;
    if (d && d.fotos && typeof d.fotos === "object") fotosMap = d.fotos;
  } catch (e) {}
}
function salvarLocal() {
  try {
    localStorage.setItem(
      LS,
      JSON.stringify({ cfg, produtos, fotos: fotosMap }),
    );
    return true;
  } catch (e) {
    return false;
  }
}
function recalcular() {
  produtos = (cfg.iniciado ? prodsDb : DEFAULT_PRODS)
    .slice()
    .sort((a, b) => (a.ordem || 0) - (b.ordem || 0));
  if (state.result) state.result = calcular(state.resp);
  refrescar();
}
async function iniciarArmazenamento() {
  let db = null;

  /* Supabase opcional. Sem URL + chave pública, mantém window.claude ou localStorage. */
  const supabaseUrl = window.SUPABASE_URL || "";
  const supabaseKey =
    window.SUPABASE_ANON_KEY || window.SUPABASE_PUBLISHABLE_KEY || "";
  const supabaseConfigurado = !!(supabaseUrl && supabaseKey);
  if (supabaseConfigurado) {
    try {
      if (!window.criarSupabaseDb || !window.supabase)
        throw new Error("Supabase JS não carregou.");
      db = window.criarSupabaseDb(supabaseUrl, supabaseKey);
    } catch (e) {
      db = null;
      erroConexao =
        "Não foi possível conectar ao Supabase. As alterações feitas na administração não serão publicadas. Recarregue a página ou verifique sua conexão.";
      if (window.reportarErro) window.reportarErro(e, "supabase-init");
    }
  }

  if (!db && !supabaseConfigurado) {
    try {
      db =
        window.claude && window.claude.use
          ? await window.claude.use("db")
          : null;
    } catch (e) {
      db = null;
    }
  }
  if (!db) {
    carregarLocal();
    carregando = false;
    rotear();
    return;
  }
  store.db = db;

  if (db.__supabase) {
    try {
      const { data } = await db.__supabase.auth.getSession();
      sincronizarAdminSupabase(data && data.session);
    } catch (e) {
      sincronizarAdminSupabase(null);
    }

    db.__supabase.auth.onAuthStateChange((_event, session) => {
      sincronizarAdminSupabase(session);
    });
  }
  const limite = setTimeout(() => {
    if (carregando) {
      carregando = false;
      refrescar();
    }
  }, 8000);
  const erro = (err) => {
    clearTimeout(limite);
    if (carregando) {
      carregando = false;
    }
    erroCarregamento =
      "Não foi possível atualizar os dados. Verifique sua conexão, sua sessão e as permissões.";
    refrescar();
    if (window.reportarErro) window.reportarErro(err, "carregamento-supabase");
  };
  db.doc("config/site").onSnapshot((s) => {
    clearTimeout(limite);
    cfg = migrarEnderecoExemplo(
      s.exists
        ? { ...DEFAULT_CFG, ...s.data() }
        : JSON.parse(JSON.stringify(DEFAULT_CFG)),
    );
    semeado = !!cfg.iniciado;
    carregando = false;
    recalcular();
  }, erro);
  db.collection("fotos").onSnapshot((s) => {
    const m = {};
    s.docs.forEach((d) => {
      const v = d.data() || {};
      if (v.data) m[d.id] = v.data;
    });
    fotosMap = m;
    refrescar();
  }, erro);
  db.collection("produtos").onSnapshot((s) => {
    prodsDb = s.docs.map((d) => ({ ...d.data(), id: d.id }));
    recalcular();
  }, erro);
}
async function semear() {
  if (!store.db || semeado) return;
  for (const p of DEFAULT_PRODS) await store.db.doc("produtos/" + p.id).set(p);
  const cfgInicial = { ...cfg, iniciado: true };
  if (store.db.__supabase) delete cfgInicial.senhaHash;
  const configRef = store.db.doc("config/site");
  if (store.db.__supabase && typeof configRef.patch === "function")
    await configRef.patch(cfgInicial);
  else await configRef.set(cfgInicial);
  semeado = true;
}
function storageKey(value) {
  return (
    String(value || "foto")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 100) || "foto"
  );
}

function dataUrlParaBlob(dataUrl) {
  const match = String(dataUrl || "").match(
    /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/i,
  );
  if (!match) throw new Error("imagem");
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const type =
    match[1].toLowerCase() === "image/jpg"
      ? "image/jpeg"
      : match[1].toLowerCase();
  return new Blob([bytes], { type });
}

function extensaoImagem(type) {
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  return "jpg";
}

async function subirFotoRemota(key, dataUrl) {
  const client = store.db.__supabase;
  const bucket = client.storage.from("fotos");
  const id = storageKey(key);
  const blob = /^data:image\//i.test(dataUrl) ? dataUrlParaBlob(dataUrl) : null;
  const valor = dataUrl;

  if (!blob) {
    if (!fotoOk(valor)) throw new Error("imagem");
    return valor;
  }

  const ext = extensaoImagem(blob.type);
  const path = id + "." + ext;
  const { error } = await bucket.upload(path, blob, {
    upsert: true,
    contentType: blob.type,
    // Fotos podem ser trocadas: cache curto + versão na URL abaixo.
    cacheControl: "3600",
  });
  if (error) {
    // Se o bucket não existir, lancar erro em vez de retornar dados inválidos.
    if (bucketFotoAusente(error)) throw new Error("bucket-nao-existe");
    // Sem o bucket novo, preserva o upload base64 anterior.
    if (bucketFotoAusente(error)) return valor;
    throw error;
  }
  // Remove sobras de outras extensões (ex.: trocou PNG por JPEG).
  const outras = ["jpg", "jpeg", "png", "webp"].filter((e) => e !== ext);
  const limpeza = bucket.remove(outras.map((e) => id + "." + e));
  if (limpeza && typeof limpeza.catch === "function") limpeza.catch(() => {});
  const { data } = bucket.getPublicUrl(path);
  if (!data || !data.publicUrl) throw new Error("imagem");
  // `?v=` troca a URL a cada upload, então navegador/CDN não reaproveitam a foto antiga.
  return data.publicUrl + "?v=" + Date.now().toString(36);
}

function bucketFotoAusente(error) {
  const message = String(
    (error && (error.message || error.error || error.details)) || "",
  );
  return (
    error &&
    (error.statusCode === "404" ||
      error.status === 404 ||
      error.code === "NoSuchBucket" ||
      /bucket[\s\S]*(not find|not exist|does not exist|not found)|(?:not find|not exist|does not exist|not found)[\s\S]*bucket|NoSuchBucket/i.test(
        message,
      ))
  );
}

async function removerFotoRemota(key) {
  if (!store.db || !store.db.__supabase) return;
  const bucket = store.db.__supabase.storage.from("fotos");
  const id = storageKey(key);
  const { error } = await bucket.remove([
    id + ".jpg",
    id + ".jpeg",
    id + ".png",
    id + ".webp",
  ]);
  if (error && !bucketFotoAusente(error)) throw error;
}

async function gravarFotoDoc(k, data) {
  if (erroConexao) throw new Error("sem-supabase");
  if (store.db) {
    const docRef = store.db.doc("fotos/" + k);
    if (store.db.__supabase) {
      let valor = data;
      if (data) valor = await subirFotoRemota(k, data);
      else await removerFotoRemota(k);
      if (data) await docRef.set({ data: valor });
      else await docRef.delete();
      const m = { ...fotosMap };
      if (data) m[k] = valor;
      else delete m[k];
      fotosMap = m;
      refrescar();
      return;
    }

    if (data) await docRef.set({ data });
    else await docRef.delete();
    const m = { ...fotosMap };
    if (data) m[k] = data;
    else delete m[k];
    fotosMap = m;
    refrescar();
    return;
  }
  const antes = fotosMap,
    m = { ...fotosMap };
  if (data) m[k] = data;
  else delete m[k];
  fotosMap = m;
  if (!salvarLocal()) {
    fotosMap = antes;
    throw new Error("local");
  }
  refrescar();
}
async function gravarProduto(p) {
  if (erroConexao) throw new Error("sem-supabase");
  if (store.db) {
    await semear();
    let produto = p;
    if (store.db.__supabase) {
      const key = "produto-" + p.id;
      if (p.foto && /^data:image\//i.test(p.foto))
        produto = { ...p, foto: await subirFotoRemota(key, p.foto) };
      else if (!p.foto) await removerFotoRemota(key);
    }
    await store.db.doc("produtos/" + p.id).set(produto);
    const i = prodsDb.findIndex((x) => x.id === produto.id);
    const novo = prodsDb.slice();
    if (i >= 0) novo[i] = produto;
    else novo.push(produto);
    prodsDb = novo;
    recalcular();
    return;
  }
  const i = produtos.findIndex((x) => x.id === p.id);
  const novo = produtos.slice();
  if (i >= 0) novo[i] = p;
  else novo.push(p);
  const antes = produtos;
  produtos = novo;
  if (!salvarLocal()) {
    produtos = antes;
    throw new Error("local");
  }
}
async function excluirProduto(id) {
  if (erroConexao) throw new Error("sem-supabase");
  if (store.db) {
    await semear();
    if (store.db.__supabase) await removerFotoRemota("produto-" + id);
    await store.db.doc("produtos/" + id).delete();
    prodsDb = prodsDb.filter((x) => x.id !== id);
    recalcular();
    return;
  }
  const antes = produtos;
  produtos = produtos.filter((x) => x.id !== id);
  if (!salvarLocal()) {
    produtos = antes;
    throw new Error("local");
  }
}
function igualJson(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function imagemDataUrl(value) {
  return typeof value === "string" && /^data:image\//i.test(value);
}

async function migrarFotosParaStorage() {
  if (!store.db || !store.db.__supabase || !admin.logado)
    throw new Error("Sem permissão de admin no Supabase.");
  let migradas = 0;

  const fotosAtuais = { ...fotosMap };
  for (const [key, value] of Object.entries(fotosAtuais)) {
    if (!imagemDataUrl(value)) continue;
    const publicUrl = await subirFotoRemota(key, value);
    await store.db.doc("fotos/" + key).set({ data: publicUrl });
    fotosMap = { ...fotosMap, [key]: publicUrl };
    migradas++;
  }

  for (const original of produtos.slice()) {
    if (!imagemDataUrl(original.foto)) continue;
    const key = "produto-" + original.id;
    const foto = await subirFotoRemota(key, original.foto);
    await store.db.doc("produtos/" + original.id).set({ ...original, foto });
    migradas++;
  }

  if (imagemDataUrl(cfg.heroFoto)) {
    await gravarFotoDoc("hero", cfg.heroFoto);
    await gravarCfg({ ...cfg, heroFoto: "" });
    migradas++;
  }

  return migradas;
}

async function gravarCfg(novo) {
  if (erroConexao) throw new Error("sem-supabase");
  if (store.db) {
    const atual = cfg || {};
    const entrada = novo || {};
    await semear();
    const configRef = store.db.doc("config/site");

    if (store.db.__supabase && typeof configRef.patch === "function") {
      const patch = { iniciado: true };
      const remove = [];
      for (const key of Object.keys(entrada)) {
        if (!igualJson(atual[key], entrada[key])) patch[key] = entrada[key];
      }
      for (const key of Object.keys(atual)) {
        if (key !== "iniciado" && !(key in entrada)) remove.push(key);
      }
      patch.iniciado = true;
      delete patch.senhaHash;
      remove.push("senhaHash");
      await configRef.patch(patch, [...new Set(remove)]);
      const resultado = { ...atual, ...patch };
      for (const key of new Set(remove)) delete resultado[key];
      cfg = resultado;
      refrescar();
      return;
    }

    const salvar = { ...atual, ...entrada, iniciado: true };
    if (store.db.__supabase) delete salvar.senhaHash;
    await configRef.set(salvar);
    cfg = salvar;
    refrescar();
    return;
  }
  const antes = cfg;
  cfg = { ...novo, iniciado: true };
  if (!salvarLocal()) {
    cfg = antes;
    throw new Error("local");
  }
}
function sincronizarAdminSupabase(session) {
  const user = session && session.user;
  const appMetadata = user && user.app_metadata ? user.app_metadata : {};
  admin.logado = !!session && appMetadata.role === "admin";
  try {
    if (admin.logado) sessionStorage.setItem("bella-adm", "1");
    else sessionStorage.removeItem("bella-adm");
  } catch (e) {}
  if (!admin.logado) {
    admin.edit = null;
    admin.temaPrev = null;
    admin.confirmar = null;
  }
  if (carregando) return;
  if (rotaAtual() === "adm") rotear();
  else refrescar();
}

function msgErroGravar(err) {
  if (err && err.message === "sem-supabase")
    return "Sem conexão com o Supabase. As alterações não foram publicadas. Recarregue a página.";
  const codigo = err && (err.code || err.status);
  const texto = String((err && (err.message || err.details || err.hint)) || "");
  if (
    codigo === "42501" ||
    codigo === 401 ||
    codigo === 403 ||
    codigo === "PGRST301" ||
    /permission denied|row-level security|jwt|not authorized/i.test(texto)
  )
    return "Sua conta não tem permissão para publicar. Entre com a conta de administrador e tente de novo.";
  if (store.db && store.db.__supabase)
    return "Não foi possível salvar. Verifique sua sessão admin e as permissões do Supabase.";
  if (store.db)
    return "Não foi possível salvar. Neste ambiente de teste só quem tem permissão de edição consegue salvar.";
  return "Não foi possível salvar neste navegador. Tente uma foto menor.";
}

/* ===== Quiz ===== */
function calcular(a) {
  return window.GeloQuiz.calcular(produtos, a);
}

/* ===== Admin: categorias, quiz, textos e mensagens ===== */
const campoTx = (c, attr) => {
  const v = ((attr === "data-mk" ? cfg.msgs : cfg.textos) || {})[c.k];
  const cur = typeof v === "string" && v.trim() ? v : c.d;
  return `<div class="field"><label for="x-${c.k}">${esc(c.r)}</label>${c.l ? `<textarea id="x-${c.k}" ${attr}="${c.k}" rows="${c.l}" maxlength="500">${esc(cur)}</textarea>` : `<input type="text" id="x-${c.k}" ${attr}="${c.k}" maxlength="200" value="${esc(cur)}">`}${c.v ? `<small>Pode usar: ${esc(c.v)}</small>` : ""}</div>`;
};
function listaCategorias() {
  const n = (id) => produtos.filter((p) => p.tipo === id).length;
  return `
    <p class="note">As categorias aparecem no cadastro dos produtos e como filtros na página Produtos (o filtro só aparece quando há mais de uma categoria com produtos).</p>
    <form class="box" id="form-cats" autocomplete="off">
      ${cats()
        .map(
          (c, i) => `<div class="field"><label for="cat-${i}">Categoria</label>
        <div class="linha"><input type="text" id="cat-${i}" data-cat="${esc(c.id)}" maxlength="40" value="${esc(c.nome)}" aria-describedby="cat-erro" aria-invalid="false"><button class="btn small plain" type="button" data-cat-del="${esc(c.id)}">Remover</button></div>
        <small>${n(c.id)} produto(s) nesta categoria</small></div>`,
        )
        .join("")}
      <div class="field"><label for="cat-nova">Nova categoria</label><input type="text" id="cat-nova" maxlength="40" placeholder="Ex.: Gelo em escama" aria-describedby="cat-erro" aria-invalid="false"></div>
      <p class="msg erro" id="cat-erro" role="alert" hidden></p>
      <button class="btn" type="submit">Salvar categorias</button>
    </form>`;
}
function listaQuiz() {
  return `
    <p class="note">Edite os textos do quiz e do resultado. As respostas continuam valendo para o ranking dos produtos; só o texto muda. Campo vazio volta ao texto original.</p>
    <form class="box" id="form-quiz" autocomplete="off">
      <h3 class="sec-t">Textos do quiz e do resultado</h3>
      ${TEXTOS.filter((c) => c.g === "quiz")
        .map((c) => campoTx(c, "data-tk"))
        .join("")}
      <h3 class="sec-t">Perguntas e respostas</h3>
      ${PERGUNTAS_BASE.map((q, i) => {
        const o = (cfg.quiz || {})[q.chave] || {};
        return `<div class="group"><div class="group-t">Pergunta ${i + 1}</div>
        <div class="field"><label for="q-${q.chave}">Pergunta</label><input type="text" id="q-${q.chave}" data-qt="${q.chave}" maxlength="120" value="${esc(o.titulo || q.titulo)}"></div>
        ${q.opcoes
          .map((x) => {
            const y = (o.opcoes || {})[x.v] || {};
            const idT = `qo-${q.chave}-${x.v}-t`,
              idS = `qo-${q.chave}-${x.v}-s`;
            return `<div class="two"><div class="field"><label for="${idT}">Resposta</label><input type="text" id="${idT}" data-qo="${q.chave}|${x.v}|t" maxlength="80" value="${esc(y.t || x.t)}"></div><div class="field"><label for="${idS}">Legenda</label><input type="text" id="${idS}" data-qo="${q.chave}|${x.v}|s" maxlength="100" value="${esc(typeof y.s === "string" ? y.s : x.s)}"></div></div>`;
          })
          .join("")}</div>`;
      }).join("")}
      <button class="btn" type="submit">Salvar quiz</button>
      <button class="btn plain" type="button" data-reset="quiz">Voltar aos textos originais</button>
    </form>`;
}
function listaTextos() {
  return `
    <p class="note">Textos dos cards da página inicial, do cadastro de parceiro e da página Produtos. Campo vazio volta ao texto original.</p>
    <form class="box" id="form-textos" autocomplete="off">
      ${TEXTOS.filter((c) => c.g === "site")
        .map((c) => campoTx(c, "data-tk"))
        .join("")}
      <button class="btn" type="submit">Salvar textos</button>
      <button class="btn plain" type="button" data-reset="textos">Voltar aos textos originais</button>
    </form>`;
}
function listaMsgs() {
  return `
    <p class="note">Mensagens que abrem no WhatsApp quando o cliente toca nos botões. Elas não citam nenhuma rede social, então servem para o Instagram e para qualquer outro lugar. Os códigos entre chaves, como {marca}, são trocados automaticamente.</p>
    <form class="box" id="form-msgs" autocomplete="off">
      ${MSGS.map((c) => campoTx(c, "data-mk")).join("")}
      <button class="btn" type="submit">Salvar mensagens</button>
      <button class="btn plain" type="button" data-reset="msgs">Voltar às mensagens originais</button>
    </form>`;
}
async function salvarCfgAdm(novo, ok) {
  try {
    await gravarCfg({ ...cfg, ...novo });
    aviso(ok);
    telaAdm();
  } catch (err) {
    aviso(msgErroGravar(err), true);
  }
}
const coletar = (attr, lista, atual) => {
  const o = {};
  lista.forEach((c) => {
    const el = document.querySelector("[" + attr + '="' + c.k + '"]');
    if (!el) {
      if (atual[c.k]) o[c.k] = atual[c.k];
      return;
    }
    const v = el.value.trim();
    if (v && v !== c.d) o[c.k] = v;
  });
  return o;
};
app.addEventListener("submit", (e) => {
  const id = e.target.id;
  if (!["form-cats", "form-quiz", "form-textos", "form-msgs"].includes(id))
    return;
  e.preventDefault();
  if (id === "form-cats") {
    const erro = document.getElementById("cat-erro");
    erro.hidden = true;
    const elementos = [...document.querySelectorAll("[data-cat]")];
    const lista = elementos.map((el) => ({
      id: el.dataset.cat,
      nome: el.value.trim(),
    }));
    e.target
      .querySelectorAll('[aria-invalid="true"]')
      .forEach((el) => el.removeAttribute("aria-invalid"));
    const semNome = elementos.find((el) => !el.value.trim());
    if (semNome)
      return mostrarErroFormulario(
        erro,
        "Nenhuma categoria pode ficar sem nome.",
        semNome.id,
      );
    const nova = (document.getElementById("cat-nova").value || "").trim();
    if (nova) {
      if (lista.length >= 12)
        return mostrarErroFormulario(
          erro,
          "O limite é de 12 categorias.",
          "cat-nova",
        );
      lista.push({
        id: slugCat(
          nova,
          lista.map((c) => c.id),
        ),
        nome: nova,
      });
    }
    salvarCfgAdm({ categorias: lista }, "Categorias salvas.");
  } else if (id === "form-quiz") {
    const q = {};
    document.querySelectorAll("[data-qt]").forEach((el) => {
      const base = PERGUNTAS_BASE.find((x) => x.chave === el.dataset.qt);
      const v = el.value.trim();
      if (v && v !== base.titulo)
        (q[base.chave] = q[base.chave] || {}).titulo = v;
    });
    document.querySelectorAll("[data-qo]").forEach((el) => {
      const [ch, vv, f] = el.dataset.qo.split("|");
      const base = PERGUNTAS_BASE.find((x) => x.chave === ch).opcoes.find(
        (x) => x.v === vv,
      );
      const v = el.value.trim();
      if (v !== (base[f] || "") && (v || f === "s")) {
        const o = (q[ch] = q[ch] || {});
        o.opcoes = o.opcoes || {};
        (o.opcoes[vv] = o.opcoes[vv] || {})[f] = v;
      }
    });
    const grupo = TEXTOS.filter((c) => c.g === "quiz");
    const outros = Object.fromEntries(
      Object.entries(cfg.textos || {}).filter(
        ([k]) => !grupo.some((c) => c.k === k),
      ),
    );
    salvarCfgAdm(
      {
        quiz: q,
        textos: { ...outros, ...coletar("data-tk", grupo, cfg.textos || {}) },
      },
      "Quiz salvo.",
    );
  } else if (id === "form-textos") {
    const grupo = TEXTOS.filter((c) => c.g === "site");
    const outros = Object.fromEntries(
      Object.entries(cfg.textos || {}).filter(
        ([k]) => !grupo.some((c) => c.k === k),
      ),
    );
    salvarCfgAdm(
      { textos: { ...outros, ...coletar("data-tk", grupo, cfg.textos || {}) } },
      "Textos salvos.",
    );
  } else {
    salvarCfgAdm(
      { msgs: coletar("data-mk", MSGS, cfg.msgs || {}) },
      "Mensagens salvas.",
    );
  }
});
app.addEventListener("click", (e) => {
  const cd = e.target.closest("[data-cat-del]");
  if (cd) {
    const id = cd.dataset.catDel,
      n = produtos.filter((p) => p.tipo === id).length;
    if (cats().length <= 1) {
      aviso("É preciso ter pelo menos uma categoria.", true);
      return;
    }
    if (n) {
      aviso(
        "Há " +
          n +
          " produto(s) nesta categoria. Mude a categoria deles antes de remover.",
        true,
      );
      return;
    }
    salvarCfgAdm(
      { categorias: cats().filter((c) => c.id !== id) },
      "Categoria removida.",
    );
    return;
  }
  const rs = e.target.closest("[data-reset]");
  if (rs) {
    const w = rs.dataset.reset;
    if (w === "quiz") {
      const grupo = TEXTOS.filter((c) => c.g === "quiz");
      salvarCfgAdm(
        {
          quiz: {},
          textos: Object.fromEntries(
            Object.entries(cfg.textos || {}).filter(
              ([k]) => !grupo.some((c) => c.k === k),
            ),
          ),
        },
        "Quiz restaurado.",
      );
    } else if (w === "textos") {
      const grupo = TEXTOS.filter((c) => c.g === "site");
      salvarCfgAdm(
        {
          textos: Object.fromEntries(
            Object.entries(cfg.textos || {}).filter(
              ([k]) => !grupo.some((c) => c.k === k),
            ),
          ),
        },
        "Textos restaurados.",
      );
    } else salvarCfgAdm({ msgs: {} }, "Mensagens restauradas.");
  }
});

/* ===== Identidade visual: cores, fontes e números ===== */
const FONTES = {
  playfair: {
    n: "Playfair Display",
    fam: "'Playfair Display', Georgia, serif",
    gf: "Playfair+Display:ital,wght@0,500;0,600;1,500",
    fw: 600,
    d: "Clássica e elegante",
  },
  cormorant: {
    n: "Cormorant Garamond",
    fam: "'Cormorant Garamond', Georgia, serif",
    gf: "Cormorant+Garamond:ital,wght@0,500;0,600;1,500",
    fw: 600,
    d: "Fina e sofisticada",
  },
  lora: {
    n: "Lora",
    fam: "'Lora', Georgia, serif",
    gf: "Lora:wght@500;600",
    fw: 600,
    d: "Serifada suave",
  },
  dmserif: {
    n: "DM Serif Display",
    fam: "'DM Serif Display', Georgia, serif",
    gf: "DM+Serif+Display",
    fw: 400,
    d: "Forte e charmosa",
  },
  bebas: {
    n: "Bebas Neue",
    fam: "'Bebas Neue', 'Arial Narrow', sans-serif",
    gf: "Bebas+Neue",
    fw: 400,
    d: "Alta e impactante",
  },
  oswald: {
    n: "Oswald",
    fam: "'Oswald', 'Arial Narrow', sans-serif",
    gf: "Oswald:wght@500;600",
    fw: 600,
    d: "Condensada moderna",
  },
  montserrat: {
    n: "Montserrat",
    fam: "'Montserrat', system-ui, sans-serif",
    gf: "Montserrat:wght@400;500;600;700",
    fw: 600,
    d: "Geométrica e limpa",
  },
  poppins: {
    n: "Poppins",
    fam: "'Poppins', system-ui, sans-serif",
    gf: "Poppins:wght@400;500;600;700",
    fw: 600,
    d: "Redonda e amigável",
  },
  raleway: {
    n: "Raleway",
    fam: "'Raleway', system-ui, sans-serif",
    gf: "Raleway:wght@400;500;600;700",
    fw: 600,
    d: "Leve e elegante",
  },
  figtree: {
    n: "Figtree",
    fam: "'Figtree', system-ui, sans-serif",
    gf: "Figtree:wght@400;500;600;700",
    fw: 600,
    d: "Moderna e legível",
  },
  inter: {
    n: "Inter",
    fam: "'Inter', system-ui, sans-serif",
    gf: "Inter:wght@400;500;600;700",
    fw: 600,
    d: "Neutra e nítida",
  },
  josefin: {
    n: "Josefin Sans",
    fam: "'Josefin Sans', system-ui, sans-serif",
    gf: "Josefin+Sans:wght@400;600;700",
    fw: 600,
    d: "Vintage e delicada",
  },
};
const FONTES_SCRIPT = {
  allura: {
    n: "Allura",
    fam: "'Allura', 'Brush Script MT', cursive",
    gf: "Allura",
  },
  greatvibes: {
    n: "Great Vibes",
    fam: "'Great Vibes', 'Brush Script MT', cursive",
    gf: "Great+Vibes",
  },
  dancing: {
    n: "Dancing Script",
    fam: "'Dancing Script', 'Brush Script MT', cursive",
    gf: "Dancing+Script:wght@500;600",
  },
  sacramento: {
    n: "Sacramento",
    fam: "'Sacramento', 'Brush Script MT', cursive",
    gf: "Sacramento",
  },
  satisfy: {
    n: "Satisfy",
    fam: "'Satisfy', 'Brush Script MT', cursive",
    gf: "Satisfy",
  },
  pacifico: {
    n: "Pacifico",
    fam: "'Pacifico', 'Brush Script MT', cursive",
    gf: "Pacifico",
  },
};
const FUNDOS = {
  branco: {
    n: "Branco",
    c: "#FFFFFF",
    t: {
      bg: "#FFFFFF",
      bg2: "#F2F2F2",
      surface: "#FFFFFF",
      ink: "#1A1A1A",
      titulo: "#1A1A1A",
      muted: "#5E5E5E",
    },
  },
  preto: {
    n: "Preto",
    c: "#0B0B0C",
    t: {
      deep: "#000000",
      bg: "#0B0B0C",
      bg2: "#1C1C20",
      surface: "#17171A",
      ink: "#F5F5F5",
      titulo: "#FFFFFF",
      muted: "#A8A8AE",
    },
  },
  marinho: {
    n: "Azul-marinho",
    c: "#0B1F3A",
    t: {
      deep: "#06142A",
      bg: "#0B1F3A",
      bg2: "#123660",
      surface: "#102B4C",
      ink: "#F2F7FF",
      titulo: "#FFFFFF",
      muted: "#A9BBD6",
    },
  },
  azulclaro: {
    n: "Azul claro",
    c: "#CBE5F6",
    t: {
      bg: "#EAF4FB",
      bg2: "#CBE5F6",
      surface: "#FFFFFF",
      ink: "#0A0F16",
      titulo: "#0A0F16",
      muted: "#526170",
    },
  },
  creme: {
    n: "Creme",
    c: "#F6D7C3",
    t: {
      bg: "#FFFBF5",
      bg2: "#F6D7C3",
      surface: "#FFFFFF",
      ink: "#2E1510",
      titulo: "#2E1510",
      muted: "#7B5646",
    },
  },
  rosa: {
    n: "Rosa claro",
    c: "#F9D5DE",
    t: {
      bg: "#FFF8F9",
      bg2: "#F9D5DE",
      surface: "#FFFFFF",
      ink: "#3B1022",
      titulo: "#3B1022",
      muted: "#8A5A6B",
    },
  },
};
const TEMAS = [
  {
    id: "original",
    n: "Original (branco e azul)",
    t: {
      bg: "#FFFFFF",
      bg2: "#EAF4FF",
      surface: "#FFFFFF",
      ink: "#0B2545",
      titulo: "#0B2545",
      muted: "#4A6483",
      accent: "#1B6CD1",
      deep: "#0B2A5B",
      fDisplay: "poppins",
      fBody: "figtree",
      fScript: "pacifico",
      fNum: "texto",
      numEstilo: "normal",
    },
  },
  {
    id: "gelo",
    n: "Azul gelo",
    t: {
      bg: "#EAF4FB",
      bg2: "#CBE5F6",
      surface: "#FFFFFF",
      ink: "#0A1F3A",
      titulo: "#0A1F3A",
      muted: "#4B6580",
      accent: "#0F7BC4",
      deep: "#0A2E55",
      fDisplay: "poppins",
      fBody: "figtree",
      fScript: "pacifico",
      fNum: "texto",
      numEstilo: "normal",
    },
  },
  {
    id: "noite",
    n: "Azul noite",
    t: {
      bg: "#0B1F3A",
      bg2: "#123660",
      surface: "#102B4C",
      ink: "#F2F7FF",
      titulo: "#FFFFFF",
      muted: "#A9BBD6",
      accent: "#4DA3FF",
      deep: "#06142A",
      fDisplay: "poppins",
      fBody: "figtree",
      fScript: "pacifico",
      fNum: "texto",
      numEstilo: "normal",
    },
  },
  {
    id: "verde",
    n: "Maçã verde",
    t: {
      bg: "#FFFFFF",
      bg2: "#EAF6D9",
      surface: "#FFFFFF",
      ink: "#13301A",
      titulo: "#13301A",
      muted: "#53705A",
      accent: "#3E8E2F",
      deep: "#16401D",
      fDisplay: "poppins",
      fBody: "figtree",
      fScript: "pacifico",
      fNum: "texto",
      numEstilo: "normal",
    },
  },
  {
    id: "morango",
    n: "Morango",
    t: {
      bg: "#FFFFFF",
      bg2: "#FFE3EA",
      surface: "#FFFFFF",
      ink: "#3B1022",
      titulo: "#3B1022",
      muted: "#8A5A6B",
      accent: "#D6204A",
      deep: "#4A1030",
      fDisplay: "poppins",
      fBody: "figtree",
      fScript: "pacifico",
      fNum: "texto",
      numEstilo: "normal",
    },
  },
  {
    id: "pb",
    n: "Preto e branco",
    t: {
      bg: "#FFFFFF",
      bg2: "#EDEDED",
      surface: "#FFFFFF",
      ink: "#111111",
      titulo: "#111111",
      muted: "#5B5B5B",
      accent: "#111111",
      deep: "#111111",
      fDisplay: "oswald",
      fBody: "inter",
      fScript: "dancing",
      fNum: "texto",
      numEstilo: "normal",
    },
  },
];
const COR_CAMPOS = [
  {
    g: "Layout",
    k: "bg",
    r: "Fundo da página",
    d: "A cor principal de fundo do site inteiro.",
  },
  {
    g: "Layout",
    k: "bg2",
    r: "Fundo do topo (degradê)",
    d: "Cor que aparece no alto da página e vai sumindo até o fundo. Igual ao fundo = sem degradê.",
  },
  {
    g: "Layout",
    k: "surface",
    r: "Cartões e caixas",
    d: "Fundo das caixas de horário, perguntas, produtos e menus.",
  },
  {
    g: "Layout",
    k: "accent",
    r: "Cor de destaque",
    d: "Botões, links, números dos passos e detalhes.",
  },
  {
    g: "Layout",
    k: "deep",
    r: "Faixas escuras",
    d: "Fundo dos blocos escuros sobre as fotos (o texto deles é sempre claro).",
  },
  {
    g: "Letras",
    k: "titulo",
    r: "Cor dos títulos",
    d: "Títulos de seções, nomes de produtos e perguntas.",
  },
  {
    g: "Letras",
    k: "ink",
    r: "Cor do texto",
    d: "Textos corridos e informações.",
  },
  {
    g: "Letras",
    k: "muted",
    r: "Cor do texto secundário",
    d: "Legendas, descrições e avisos menores.",
  },
];
const HEX = /^#[0-9a-fA-F]{6}$/;
const h2r = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
const r2h = (a) =>
  "#" +
  a
    .map((v) =>
      Math.max(0, Math.min(255, Math.round(v)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
const mixC = (a, b, p) => {
  const x = h2r(a),
    y = h2r(b);
  return r2h(x.map((v, i) => v * (1 - p) + y[i] * p));
};
const lumC = (h) => {
  const c = h2r(h).map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrasteC = (a, b) => {
  const x = lumC(a),
    y = lumC(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const rgbTxt = (h) => h2r(h).join(", ");

function accentInkColor(accent) {
  const black = contrasteC(accent, "#1A1A1A");
  const white = contrasteC(accent, "#FFFFFF");
  return black >= white ? "#1A1A1A" : "#FFFFFF";
}

function temaNormal(x) {
  const b = TEMAS[0].t,
    o = { ...b };
  if (x && typeof x === "object") {
    Object.keys(b).forEach((k) => {
      if (x[k] !== undefined) o[k] = x[k];
    });
    [
      "bg",
      "bg2",
      "surface",
      "ink",
      "titulo",
      "muted",
      "accent",
      "deep",
    ].forEach((k) => {
      if (!HEX.test(o[k])) o[k] = b[k];
    });
    if (!FONTES[o.fDisplay]) o.fDisplay = b.fDisplay;
    if (!FONTES[o.fBody]) o.fBody = b.fBody;
    if (!FONTES_SCRIPT[o.fScript]) o.fScript = b.fScript;
    if (o.fNum !== "texto" && !FONTES[o.fNum]) o.fNum = "texto";
    if (!["normal", "lining", "oldstyle"].includes(o.numEstilo))
      o.numEstilo = "normal";
  }
  return o;
}
const temaEdit = () => temaNormal(admin.temaPrev || cfg.tema);
const LS_TEMA = LS + "-tema";
let temaCache = null;
try {
  temaCache = JSON.parse(localStorage.getItem(LS_TEMA) || "null");
} catch (e) {}
let temaChave = "";

function carregarFontes(id, ids, todas) {
  const lista = [];
  ids.forEach((i) => {
    const f = FONTES[i] || FONTES_SCRIPT[i];
    if (f && !lista.includes(f.gf)) lista.push(f.gf);
  });
  let l = document.getElementById(id);
  const href = lista.length
    ? "https://fonts.googleapis.com/css2?" +
      lista.map((f) => "family=" + f).join("&") +
      "&display=swap"
    : "";
  if (!href) {
    if (l) l.remove();
    return;
  }
  if (!l) {
    l = document.createElement("link");
    l.id = id;
    l.rel = "stylesheet";
    document.head.appendChild(l);
  }
  if (l.getAttribute("href") !== href) l.setAttribute("href", href);
}
function aplicarTema() {
  const rota = (location.hash || "").slice(1);
  const bruto = admin.temaPrev || (carregando ? temaCache : cfg.tema) || null;
  const todas =
    rota === "adm" && admin.logado && admin.aba === "identidade" && !admin.edit;
  const chave = JSON.stringify(bruto) + "|" + todas;
  if (chave !== temaChave) {
    temaChave = chave;
    const root = document.documentElement,
      st = root.style;
    const vars = [
      "--bg",
      "--bg2",
      "--surface",
      "--ink",
      "--titulo",
      "--muted",
      "--accent",
      "--accent-ink",
      "--accent2",
      "--accent-claro",
      "--accent-escuro",
      "--deep",
      "--deep2",
      "--on-deep",
      "--line",
      "--soft",
      "--ov",
      "--sh",
      "--chip",
      "--acc-rgb",
      "--acc2-rgb",
      "--font-display",
      "--font-body",
      "--font-script",
      "--font-num",
      "--num-var",
    ];
    if (!bruto) {
      root.removeAttribute("data-theme");
      vars.forEach((v) => st.removeProperty(v));
      st.removeProperty("color-scheme");
      root.classList.remove("fw-1", "num-x");
      carregarFontes("fontes-tema", []);
    } else {
      const t = temaNormal(bruto);
      const claroAcc = lumC(t.accent) > 0.5;
      const accentInk = accentInkColor(t.accent);
      const deep = lumC(t.deep) > 0.4 ? mixC(t.deep, "#000000", 0.55) : t.deep;
      const acc2 = claroAcc
        ? mixC(t.accent, "#000000", 0.18)
        : mixC(t.accent, "#FFFFFF", 0.28);
      const set = {
        "--bg": t.bg,
        "--bg2": t.bg2,
        "--surface": t.surface,
        "--ink": t.ink,
        "--titulo": t.titulo,
        "--muted": t.muted,
        "--accent": t.accent,
        "--accent-ink": accentInk,
        "--accent2": acc2,
        "--accent-claro": claroAcc ? t.accent : mixC(t.accent, "#FFFFFF", 0.45),
        "--accent-escuro": mixC(t.accent, "#000000", 0.35),
        "--deep": deep,
        "--deep2": mixC(deep, t.accent, 0.25),
        "--on-deep": "#FFFFFF",
        "--line": mixC(t.ink, t.bg, 0.86),
        "--soft": mixC(t.accent, t.surface, 0.88),
        "--ov": rgbTxt(mixC(deep, "#000000", 0.45)),
        "--sh": rgbTxt(deep),
        "--chip": rgbTxt(t.surface),
        "--acc-rgb": rgbTxt(t.accent),
        "--acc2-rgb": rgbTxt(acc2),
        "--font-display": FONTES[t.fDisplay].fam,
        "--font-body": FONTES[t.fBody].fam,
        "--font-script": FONTES_SCRIPT[t.fScript].fam,
      };
      Object.entries(set).forEach(([k, v]) => st.setProperty(k, v));
      root.setAttribute("data-theme", "light");
      st.setProperty("color-scheme", lumC(t.bg) < 0.3 ? "dark" : "light");
      root.classList.toggle("fw-1", FONTES[t.fDisplay].fw === 400);
      const numX = t.fNum !== "texto" || t.numEstilo !== "normal";
      root.classList.toggle("num-x", numX);
      st.setProperty(
        "--font-num",
        t.fNum === "texto" ? "var(--font-body)" : FONTES[t.fNum].fam,
      );
      st.setProperty(
        "--num-var",
        t.numEstilo === "lining"
          ? "lining-nums tabular-nums"
          : t.numEstilo === "oldstyle"
            ? "oldstyle-nums"
            : "normal",
      );
      carregarFontes("fontes-tema", [
        t.fDisplay,
        t.fBody,
        t.fScript,
        ...(t.fNum !== "texto" ? [t.fNum] : []),
      ]);
    }
    if (!carregando && !admin.temaPrev) {
      try {
        if (cfg.tema) localStorage.setItem(LS_TEMA, JSON.stringify(cfg.tema));
        else localStorage.removeItem(LS_TEMA);
      } catch (e) {}
    }
    carregarFontes(
      "fontes-todas",
      todas ? [...Object.keys(FONTES), ...Object.keys(FONTES_SCRIPT)] : [],
    );
  }
  let b = document.getElementById("previa-tema");
  if (admin.temaPrev && rota !== "adm") {
    if (!b) {
      b = document.createElement("div");
      b.id = "previa-tema";
      b.className = "previa-barra";
      b.innerHTML =
        'Prévia da identidade visual (ainda não salva)<a href="#adm">Voltar ao ADM</a>';
      document.body.appendChild(b);
    }
  } else if (b) b.remove();
}
function avisoContraste() {
  const t = temaEdit(),
    m = [];
  if (contrasteC(t.ink, t.bg) < 4.5 || contrasteC(t.ink, t.surface) < 4.5)
    m.push("o texto está com pouco contraste em relação ao fundo");
  if (contrasteC(t.titulo, t.bg) < 3 || contrasteC(t.titulo, t.surface) < 3)
    m.push("os títulos estão com pouco contraste");
  if (contrasteC(t.muted, t.bg) < 3 || contrasteC(t.muted, t.surface) < 3)
    m.push("o texto secundário está com pouco contraste");
  if (contrasteC(t.accent, accentInkColor(t.accent)) < 4.5)
    m.push("os botões de destaque estão com pouco contraste");
  if (contrasteC(t.accent, t.bg) < 3 || contrasteC(t.accent, t.surface) < 3)
    m.push("o destaque está com pouco contraste em relação ao fundo");
  return m.length
    ? "Atenção: " + m.join(", ") + ". Pode ficar difícil de ler."
    : "";
}
function listaIdentidade() {
  const t = temaEdit();
  const grupos = ["Layout", "Letras"];
  const chipsF = (papel, lista, atual, extra) =>
    `<div class="fchips">${extra || ""}${Object.entries(lista)
      .map(
        ([id, f]) => `
      <button class="fchip${atual === id ? " on" : ""}" type="button" data-fonte="${papel}" data-fid="${id}" aria-pressed="${atual === id}">
        <span class="aa" style="font-family:${f.fam}">${papel === "fNum" ? "0123 R$ 12,90" : "Aa Gelo"}</span><small>${f.n}${f.d ? " · " + f.d : ""}</small>
      </button>`,
      )
      .join("")}</div>`;
  return `
    <p class="note">Aqui você muda as cores e as letras do site inteiro. As mudanças aparecem na hora, nesta tela e nas outras páginas, mas só ficam valendo para os clientes depois que você tocar em <b>Salvar identidade visual</b>.</p>
    <div class="box">
      <h3 class="sec-t">Prévia</h3>
      <div class="tema-prev">
        <span class="lp-k">Gelo saborizado</span>
        <h3 class="lp-t">Gelo que refresca de verdade</h3>
        <span class="script">Maçã verde, coco, melancia e morango</span>
        <p>Sabores para drinks, sucos e para chupar no calor.</p>
        <span class="card-p">R$ 12,90 · 95% a sua cara</span>
        <span class="pill">Pedir este gelo</span>
      </div>
      <p class="msg erro" id="tema-aviso" role="alert"${avisoContraste() ? "" : " hidden"}>${esc(avisoContraste())}</p>
    </div>
    <h3 class="sec-t">Temas prontos</h3>
    <div class="tema-chips">${TEMAS.map((x) => `<button class="tema-chip" type="button" data-tema-id="${x.id}"><i style="background:${x.t.accent}"></i><i style="background:${x.t.bg}"></i>${x.n}</button>`).join("")}</div>
    <h3 class="sec-t">Cor do fundo</h3>
    <p class="note">Escolha um fundo e o site ajusta sozinho as cores das letras e das caixas para continuar legível. Depois, se quiser, afine nas cores abaixo.</p>
    <div class="tema-chips">${Object.entries(FUNDOS)
      .map(
        ([id, f]) =>
          `<button class="tema-chip" type="button" data-fundo="${id}"><i style="background:${f.c}"></i>${f.n}</button>`,
      )
      .join("")}</div>
    ${grupos
      .map(
        (g) => `
      <h3 class="sec-t">${g === "Layout" ? "Cores do layout" : "Cores das letras"}</h3>
      <div class="box">${COR_CAMPOS.filter((c) => c.g === g)
        .map(
          (c) => `
        <div class="cor-row"><label for="cor-${c.k}">${c.r}</label><input type="color" id="cor-${c.k}" data-cor="${c.k}" value="${t[c.k]}"><small>${c.d}</small></div>`,
        )
        .join("")}</div>`,
      )
      .join("")}
    <h3 class="sec-t">Letra dos títulos</h3>${chipsF("fDisplay", FONTES, t.fDisplay)}
    <h3 class="sec-t">Letra dos textos</h3>${chipsF("fBody", FONTES, t.fBody)}
    <h3 class="sec-t">Letra cursiva (frases de destaque)</h3>${chipsF("fScript", FONTES_SCRIPT, t.fScript)}
    <h3 class="sec-t">Estilo dos números</h3>
    <p class="note">Vale para preços, porcentagens, horários e a numeração dos passos.</p>
    ${chipsF("fNum", FONTES, t.fNum, `<button class="fchip${t.fNum === "texto" ? " on" : ""}" type="button" data-fonte="fNum" data-fid="texto" aria-pressed="${t.fNum === "texto"}"><span class="aa">0123 R$ 129</span><small>Igual à letra dos textos</small></button>`)}
    <div class="tema-chips">
      ${[
        ["normal", "Padrão da letra"],
        ["lining", "Alinhados (todos da mesma altura)"],
        ["oldstyle", "Elegantes (estilo antigo)"],
      ]
        .map(
          ([v, n]) =>
            `<button class="tema-chip${t.numEstilo === v ? " on" : ""}" type="button" data-num-estilo="${v}" aria-pressed="${t.numEstilo === v}">${n}</button>`,
        )
        .join("")}
    </div>
    <p class="note">O estilo "Elegantes" aparece melhor nas letras Playfair Display e Cormorant Garamond. Em outras letras pode não mudar nada.</p>
    <div class="box">
      <button class="btn" type="button" data-tema-salvar>Salvar identidade visual</button>
      <button class="btn ghost" type="button" data-tema-descartar${admin.temaPrev ? "" : " disabled"}>Descartar alterações</button>
      <button class="btn plain" type="button" data-tema-padrao>Voltar ao visual original</button>
    </div>`;
}
function temaMudou(novo) {
  admin.temaPrev = novo;
  aplicarTema();
}
app.addEventListener("input", (e) => {
  const k = e.target.dataset && e.target.dataset.cor;
  if (!k) return;
  temaMudou({ ...temaEdit(), [k]: e.target.value });
  const av = document.getElementById("tema-aviso");
  if (av) {
    const m = avisoContraste();
    av.textContent = m;
    av.hidden = !m;
  }
});
app.addEventListener("click", (e) => {
  const t = e.target;
  const tm = t.closest("[data-tema-id]");
  if (tm) {
    temaMudou({ ...TEMAS.find((x) => x.id === tm.dataset.temaId).t });
    telaAdm(true);
    return;
  }
  const fu = t.closest("[data-fundo]");
  if (fu) {
    temaMudou({ ...temaEdit(), ...FUNDOS[fu.dataset.fundo].t });
    telaAdm(true);
    return;
  }
  const fo = t.closest("[data-fonte]");
  if (fo) {
    temaMudou({ ...temaEdit(), [fo.dataset.fonte]: fo.dataset.fid });
    telaAdm(true);
    return;
  }
  const ne = t.closest("[data-num-estilo]");
  if (ne) {
    temaMudou({ ...temaEdit(), numEstilo: ne.dataset.numEstilo });
    telaAdm(true);
    return;
  }
  if (t.closest("[data-tema-descartar]")) {
    admin.temaPrev = null;
    aplicarTema();
    telaAdm(true);
    aviso("Alterações descartadas.");
    return;
  }
  if (t.closest("[data-tema-salvar]")) {
    const novo = temaEdit();
    gravarCfg({ ...cfg, tema: novo })
      .then(() => {
        admin.temaPrev = null;
        aplicarTema();
        aviso("Identidade visual salva.");
        telaAdm(true);
      })
      .catch((err) => aviso(msgErroGravar(err), true));
    return;
  }
  if (t.closest("[data-tema-padrao]")) {
    const n = { ...cfg };
    delete n.tema;
    gravarCfg(n)
      .then(() => {
        admin.temaPrev = null;
        aplicarTema();
        aviso("Visual original restaurado.");
        telaAdm(true);
      })
      .catch((err) => aviso(msgErroGravar(err), true));
  }
});

function cancelarQuizTimer() {
  if (quizTimer) {
    clearTimeout(quizTimer);
    quizTimer = null;
  }
}

function formTemAlteracoes(form) {
  for (const el of form.elements) {
    if (["button", "submit", "reset", "fieldset"].includes(el.type)) continue;
    if (el.type === "file") {
      if (el.files && el.files.length) return true;
      continue;
    }
    if (el.type === "checkbox" || el.type === "radio") {
      if (el.checked !== el.defaultChecked) return true;
      continue;
    }
    if (el.tagName === "SELECT") {
      if ([...el.options].some((o) => o.selected !== o.defaultSelected))
        return true;
      continue;
    }
    if (el.value !== el.defaultValue) return true;
  }
  return false;
}

function edicaoEmAndamento() {
  const ativo = document.activeElement;
  if (ativo && app.contains(ativo) && ativo.closest("form, .compositor"))
    return true;
  return [...app.querySelectorAll("form")].some(formTemAlteracoes);
}

function setView(html, keep) {
  aplicarTema();
  if (erroCarregamento) {
    app.innerHTML = `<div class="view">
      <section class="box load-error" role="alert">
        <h2 data-foco>Não foi possível carregar os dados</h2>
        <p class="msg erro">${esc(erroCarregamento)}</p>
        <p class="note">O conteúdo de exemplo não será apresentado como se fosse dado oficial. Verifique sua conexão e tente novamente.</p>
        <button class="btn" type="button" data-recarregar>Tentar novamente</button>
      </section>
    </div>`;
  } else {
    app.innerHTML = `<div class="view"${keep ? ' style="animation:none"' : ""}>${html}</div>`;
  }
  if (keep && !erroCarregamento) return;
  window.scrollTo(0, 0);
  const h = app.querySelector("[data-foco]");
  if (h) {
    h.setAttribute("tabindex", "-1");
    h.focus({ preventScroll: true });
  }
}
const botaoAdm = (extra) =>
  `<a class="adm${extra ? " " + extra : ""}" href="#adm" aria-label="Administração">${ICO.cadeado} ADM</a>`;
const topo = (esq) => `<div class="topbar">${esq || ""}${botaoAdm()}</div>`;

/* ===== Telas do cliente ===== */
function telaCarregando() {
  setView('<p class="empty">Carregando…</p>', true);
}

function banner({ href, ext, t, s, b, img, pos, wa: ehWa, extra }) {
  const alvo = ext ? ' target="_blank" rel="noopener"' : "";
  const estilo = img
    ? ` style="--img:url('${esc(img)}');--pos:${pos || "center 15%"}"`
    : "";
  return `<a class="bn mini${img ? "" : " plain"}" href="${esc(href)}"${alvo}${extra || ""}${estilo}>
    <span class="bn-in"><span class="bn-t">${esc(t)}</span>${s ? `<span class="bn-s">${esc(s)}</span>` : ""}<span class="pill${ehWa ? " wa" : ""}">${esc(b)}</span></span>
  </a>`;
}

const ICO_RELOGIO = svg(
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
);
const ICO_PIN = svg(
  '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
);
const mapaLink = () =>
  urlOk(cfg.mapaUrl)
    ? cfg.mapaUrl
    : "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(cfg.endereco || cfg.marca);
function blocoInfo() {
  const hs = horariosLista(S().horarios);
  return `<section class="info" aria-label="Horário e endereço">
    <div class="info-b">
      <div class="info-h">${ICO_RELOGIO}<h3>Horário de funcionamento</h3></div>
      <ul class="info-hr">${hs.map(([d, h]) => `<li><span>${esc(d)}</span>${h ? `<span>${esc(h)}</span>` : ""}</li>`).join("")}</ul>
      ${S().horariosNota ? `<p class="nota">${esc(S().horariosNota)}</p>` : ""}
    </div>
    <div class="info-sep"></div>
    <div class="info-b">
      <div class="info-h">${ICO_PIN}<h3>Onde estamos</h3></div>
      <p class="info-end">${esc(cfg.endereco).replace(/\n/g, "<br>")}</p>
      <a class="map-btn" href="${esc(mapaLink())}" target="_blank" rel="noopener">${ICO_PIN} Como chegar</a>
    </div>
  </section>`;
}
const ICO_BRILHO = svg(
  '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
);
function cardQuiz() {
  return `<a class="quiz-card" href="#quiz" style="--img:url('${esc(fotoSlot("quiz"))}')" aria-label="Fazer o quiz do gelo">
    <span class="quiz-in">
      <span class="quiz-tag">${ICO_BRILHO} Quiz do gelo</span>
      <span class="quiz-t">Qual gelo é a <em>sua cara</em>?</span>
      <span class="quiz-s">${esc(T("quiz_sub").replace("{n}", perguntas().length))}</span>
      <span class="quiz-meta"><span>${perguntas().length} perguntas</span><span>1 minuto</span><span>Resultado só seu</span></span>
      <span class="quiz-go">${esc(T("quiz_btn"))} ${ICO.setaCta}</span>
    </span>
  </a>`;
}

function instagramUrl() {
  const value = String(cfg.arroba || "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return urlOk(value) ? value : "";
  const username = value.replace(/^@/, "").split(/[/?#]/)[0];
  return /^[a-zA-Z0-9._]+$/.test(username)
    ? `https://www.instagram.com/${encodeURIComponent(username)}/`
    : "";
}

function telaInicio(keep) {
  const capa = fotoSlot("hero");
  const linksExtra = (cfg.links || [])
    .filter((l) => urlOk(l.url))
    .map((l) =>
      banner({
        href: l.url,
        ext: true,
        t: l.titulo,
        s: l.sub,
        b: "Acessar",
        img: fotoLink(l.id) || "",
        pos: "center",
      }),
    )
    .join("");
  const instaUrl = instagramUrl();
  const instagramCard =
    instaUrl &&
    !(cfg.links || []).some((l) => /instagram\.com/i.test(l.url || ""))
      ? banner({
          href: instaUrl,
          ext: true,
          t: "Instagram",
          s: cfg.arroba,
          b: "Acessar",
          img: "",
          pos: "center",
        })
      : "";
  setView(
    `
    <header class="hero">
      ${botaoAdm("over")}
      <div class="hero-img" style="background-image:url('${esc(capa)}')" role="img" aria-label="Gelos saborizados da ${esc(cfg.marca)}"></div>
      <div class="brand">
        ${LOGO}
        <h1 class="sr" data-foco>${esc(cfg.marca)}</h1>
        <p class="seg">${esc(cfg.segmento)}</p>
        <p class="script">${esc(cfg.frase)}</p>
      </div>
    </header>
    <nav class="cards" aria-label="Links">
      ${cardQuiz()}
      ${banner({ href: "#catalogo", t: T("home_prod_t"), s: T("home_prod_s"), b: T("home_prod_b"), img: fotoSlot("bn2"), pos: "center" })}
      ${banner({ href: "#parceiro", t: T("home_par_t"), s: T("home_par_s"), b: T("home_par_b"), img: fotoSlot("bn4"), pos: "center" })}
      ${banner({ href: wa(mensagem("wa_geral")), ext: true, t: T("home_wa_t"), s: cfg.whatsappExibir, b: T("home_wa_b"), img: fotoSlot("bn3"), pos: "center", wa: true })}
      ${linksExtra}${instagramCard}
    </nav>
    ${blocoInfo()}
    <p class="foot">${esc(T("footer"))}</p>
  `,
    keep,
  );
}

/* ===== Seja parceiro: formulário que envia os dados prontos para o WhatsApp ===== */
const TEMPOS = [
  "Menos de 1 ano",
  "1 a 3 anos",
  "3 a 5 anos",
  "5 a 10 anos",
  "Mais de 10 anos",
];
const SEGMENTOS = [
  "Bar",
  "Restaurante",
  "Lanchonete",
  "Distribuidora de bebidas",
  "Mercado",
  "Casa de eventos",
  "Buffet",
  "Quiosque",
  "Revenda de gelo",
];
function telaParceiro() {
  setView(`
    ${topo('<a class="back" href="#inicio">← Início</a>')}
    <div>
      <p class="res-kicker">Parceria</p>
      <h2 class="cat-h" data-foco>${esc(T("par_titulo"))}</h2>
      <p class="res-text" style="margin-top:8px">${esc(T("par_texto"))}</p>
    </div>
    <form class="box" id="form-parceiro" autocomplete="on" novalidate>
      <div class="field"><label for="p-nome">Nome completo</label><input type="text" id="p-nome" aria-describedby="p-erro" maxlength="80" autocomplete="name" required></div>
      <div class="field"><label for="p-tel">Telefone para contato (com DDD)</label><input type="tel" id="p-tel" aria-describedby="p-erro" inputmode="tel" maxlength="15" autocomplete="tel-national" placeholder="(00) 00000-0000" required></div>
      <div class="field"><label for="p-empresa">Nome da empresa</label><input type="text" id="p-empresa" aria-describedby="p-erro" maxlength="80" autocomplete="organization" required></div>
      <div class="field"><label for="p-seg">Segmento em que a empresa atua</label><input type="text" id="p-seg" aria-describedby="p-erro" maxlength="60" list="p-segs" placeholder="Ex.: Bar, restaurante, distribuidora" required>
        <datalist id="p-segs">${SEGMENTOS.map((s) => `<option value="${s}">`).join("")}</datalist></div>
      <div class="field"><label for="p-tempo">Tempo de mercado</label><select id="p-tempo" aria-describedby="p-erro" required><option value="">Selecione</option>${TEMPOS.map((s) => `<option>${s}</option>`).join("")}</select></div>
      <div class="field"><label for="p-cnpj">CNPJ</label><input type="text" id="p-cnpj" aria-describedby="p-erro" inputmode="numeric" maxlength="18" placeholder="00.000.000/0000-00" required></div>
      <p class="msg erro" id="p-erro" role="alert" hidden></p>
      <button class="btn" type="submit">Finalizar cadastro ${ICO.setaCta}</button>
    </form>
    <p class="note">Seus dados são usados só para o atendimento pelo WhatsApp.</p>
  `);
}
function parceiroZap(d) {
  return `${mensagem("wa_par_ini")}\n\n*Cadastro de parceiro*\nNome: ${d.nome}\nTelefone: ${d.tel}\nEmpresa: ${d.empresa}\nSegmento: ${d.seg}\nTempo de mercado: ${d.tempo}\nCNPJ: ${d.cnpj}\n\n${mensagem("wa_par_fim")}`;
}
app.addEventListener("input", (e) => {
  if (e.target.id === "p-tel") e.target.value = mascTel(e.target.value);
  if (e.target.id === "p-cnpj") e.target.value = mascCnpj(e.target.value);
  if (e.target.getAttribute && e.target.getAttribute("aria-invalid") === "true")
    e.target.removeAttribute("aria-invalid");
});
app.addEventListener("submit", (e) => {
  if (e.target.id !== "form-parceiro") return;
  e.preventDefault();
  const v = (k) => (document.getElementById(k).value || "").trim();
  const d = {
    nome: v("p-nome"),
    tel: v("p-tel"),
    empresa: v("p-empresa"),
    seg: v("p-seg"),
    tempo: v("p-tempo"),
    cnpj: v("p-cnpj"),
  };
  const erro = document.getElementById("p-erro");
  erro.hidden = true;
  e.target
    .querySelectorAll('[aria-invalid="true"]')
    .forEach((el) => el.removeAttribute("aria-invalid"));
  const falha = (m, id) => mostrarErroFormulario(erro, m, id);
  if (d.nome.split(/\s+/).filter(Boolean).length < 2)
    return falha("Digite o nome completo.", "p-nome");
  const dt = soDigitos(d.tel);
  if (dt.length < 10)
    return falha(
      "Digite o telefone com DDD, por exemplo (99) 99999-9999.",
      "p-tel",
    );
  if (!d.empresa) return falha("Digite o nome da empresa.", "p-empresa");
  if (!d.seg)
    return falha("Informe o segmento em que a empresa atua.", "p-seg");
  if (!d.tempo) return falha("Escolha o tempo de mercado.", "p-tempo");
  if (!cnpjValido(d.cnpj))
    return falha(
      "Esse CNPJ não parece válido. Confira os 14 números.",
      "p-cnpj",
    );
  const url = wa(parceiroZap(d));
  setView(`
    ${topo('<a class="back" href="#inicio">← Início</a>')}
    <div>
      <p class="res-kicker">Quase lá</p>
      <h2 class="cat-h" data-foco>Cadastro pronto, ${esc(d.nome.split(/\s+/)[0])}!</h2>
      <p class="res-text" style="margin-top:8px">Abrimos o WhatsApp com a sua mensagem. É só tocar em <b>Enviar</b> lá. Se ele não abriu, use o botão abaixo.</p>
    </div>
    <div class="btns">
      <a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${ICO.zap} Abrir o WhatsApp</a>
      <a class="btn plain" href="#inicio">Voltar ao início</a>
    </div>
  `);
  window.open(url, "_blank", "noopener");
});

function telaQuiz() {
  const q = perguntas()[state.q];
  const atual = state.resp[q.chave];
  const pct = Math.round((state.q / perguntas().length) * 100);
  setView(`
    ${topo(`<button class="back" type="button" data-back>← ${state.q === 0 ? "Início" : "Voltar"}</button>`)}
    <div class="progress">
      <span class="progress-label">Pergunta ${state.q + 1} de ${perguntas().length}</span>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
    </div>
    <h2 class="q-title" data-foco>${q.titulo}</h2>
    <div class="opts">
      ${q.opcoes
        .map(
          (o, i) => `
        <button class="opt${atual === o.v ? " on" : ""}" type="button" id="opt-${state.q}-${i}" data-pick="${i}">
          <span><span class="opt-t">${o.t}</span><span class="opt-s">${o.s}</span></span>
          ${o.dots ? `<span class="dots" aria-hidden="true">${o.dots.map((c) => `<i style="background:${c}"></i>`).join("")}</span>` : ""}
        </button>`,
        )
        .join("")}
    </div>
  `);
}

function telaResultado(keep) {
  const r = state.result;
  const top = r.ranking.slice(0, 3);
  const melhor = top[0] ? top[0].p.nome : "";
  const msg = mensagem("wa_quiz", {
    gelo: melhor.replace(/^Gelo (de )?/i, ""),
  });
  setView(
    `
    ${topo('<a class="back" href="#inicio">← Início</a>')}
    <p class="res-kicker">Seu resultado</p>
    <h2 class="res-title" data-foco>${melhor ? `${esc(T("res_titulo"))} <em>${esc(melhor.replace(/^Gelo (de )?/i, ""))}</em>.` : "Veja os nossos gelos."}</h2>
    <p class="res-text">${esc(T("res_texto"))}</p>
    <div class="chips">
      <span class="chip">${ROTULOS.estilo[r.a.estilo]}</span>
      <span class="chip">${ROTULOS.ocasiao[r.a.ocasiao]}</span>
      <span class="chip">${ROTULOS.caimento[r.a.caimento]}</span>
    </div>
    ${
      top.length
        ? `<h3 class="sec-t">${esc(T("res_top"))}</h3>
    <div class="picks">
      ${top
        .map(
          ({ p, pct }) => `
        <div class="pick">
          <div class="thumb" style="--c:${corOk(p.cor)}">${arte(p)}</div>
          <div><span class="pick-n">${esc(p.nome)}</span><span class="pick-p">${temPreco(p) ? brl(p.preco) + " · " : ""}${esc(p.corNome)}</span></div>
          <span class="match">${pct}%</span>
        </div>`,
        )
        .join("")}
    </div>`
        : ""
    }
    ${r.empresa ? banner({ href: "#parceiro", t: T("res_par_t"), s: T("res_par_s"), b: T("res_par_b"), img: fotoSlot("bn4"), pos: "center" }) : ""}
    <div class="btns">
      <a class="btn" href="#catalogo" data-meu>${esc(T("res_ver"))} ${ICO.setaCta}</a>
      <a class="btn ghost" href="${wa(msg)}" target="_blank" rel="noopener">${ICO.zap} ${esc(T("res_zap"))}</a>
      <a class="btn plain" href="#quiz">Refazer o quiz</a>
    </div>
  `,
    keep,
  );
}

function telaCatalogo(keep) {
  const r = state.result;
  if (!state.filtro) state.filtro = r ? "voce" : "todos";
  const cats = Object.keys(tipos()).filter((k) =>
    produtos.some((p) => p.tipo === k),
  );
  const abas = (r ? [["voce", "Para você"]] : []).concat(
    r || cats.length > 1 ? [["todos", "Todos"]] : [],
    cats.length > 1 ? cats.map((k) => [k, tipos()[k]]) : [],
  );
  let lista;
  if (state.filtro === "voce" && r) lista = r.ranking;
  else {
    const base = r ? r.ranking : produtos.map((p) => ({ p, pct: null }));
    lista = base.filter(
      (x) =>
        state.filtro === "todos" ||
        state.filtro === "voce" ||
        x.p.tipo === state.filtro,
    );
  }
  setView(
    `
    ${topo('<a class="back" href="#inicio">← Início</a>')}
    <h2 class="cat-h" data-foco>${esc(T("prod_titulo"))}</h2>
    ${r ? "" : `<div class="banner"><span>Quer ver os gelos ordenados para você?</span><a href="#quiz">Fazer o quiz</a></div>`}
    ${
      abas.length > 1
        ? `<div class="filters" role="tablist" aria-label="Filtrar produtos">
      ${abas.map(([k, t]) => `<button class="f${state.filtro === k ? " on" : ""}" type="button" role="tab" aria-selected="${state.filtro === k}" data-filtro="${esc(k)}">${esc(t)}</button>`).join("")}
    </div>`
        : ""
    }
    ${
      lista.length
        ? `<div class="grid">
      ${lista
        .map(
          ({ p, pct }) => `
        <article class="card">
          <div class="art" style="--c:${corOk(p.cor)}">
            ${arte(p)}
            ${pct !== null && pct >= 70 ? `<span class="badge">${pct}% a sua cara</span>` : ""}
          </div>
          <div>
            <h3 class="card-n">${esc(p.nome)}</h3>
            <p class="card-m">${esc(p.desc || p.corNome)}</p>
          </div>
          <p class="card-p${temPreco(p) ? "" : " consulte"}">${precoTxt(p)}</p>
          <a class="buy" href="${wa(mensagem("wa_produto", { produto: p.nome, preco: temPreco(p) ? " (" + brl(p.preco) + ")" : "" }))}" target="_blank" rel="noopener">${esc(T("prod_botao"))}</a>
        </article>`,
        )
        .join("")}
    </div>`
        : '<p class="empty">Ainda não há produtos nesta categoria.</p>'
    }
    <a class="btn ghost" href="${wa(mensagem("wa_ajuda"))}" target="_blank" rel="noopener">${ICO.zap} ${esc(T("prod_whats"))}</a>
    <p class="foot">${esc(T("footer"))}</p>
  `,
    keep,
  );
}

/* ===== Administração ===== */
const avisoConexao = () =>
  erroConexao ? `<p class="msg erro" role="alert">${esc(erroConexao)}</p>` : "";
function telaAdm(keep) {
  if (!admin.logado) return telaLogin();
  const cab = `
    ${topo('<a class="back" href="#inicio">← Ver o site</a>')}
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
      <h2 class="adm-h" data-foco>Administração</h2>
      <button class="btn plain small" type="button" data-sair>Sair</button>
    </div>`;
  if (admin.edit && admin.edit.tipo === "produto")
    return setView(cab + avisoConexao() + formProduto(), keep);
  if (admin.edit && admin.edit.tipo === "link")
    return setView(cab + avisoConexao() + formLink(), keep);
  const abas = [
    ["produtos", "Produtos"],
    ["categorias", "Categorias"],
    ["fotos", "Fotos"],
    ["identidade", "Identidade visual"],
    ["quiz", "Quiz"],
    ["textos", "Textos"],
    ["msgs", "Mensagens"],
    ["links", "Links"],
    ["sobre", "Horários"],
    ["ajustes", "Ajustes"],
  ];
  const tabs = `<div class="filters" role="tablist" aria-label="Seções">${abas.map(([k, t]) => `<button class="f${admin.aba === k ? " on" : ""}" type="button" role="tab" id="tab-${k}" aria-controls="painel-${k}" aria-selected="${admin.aba === k}" tabindex="${admin.aba === k ? "0" : "-1"}" data-aba="${k}">${t}</button>`).join("")}</div>`;
  const corpo =
    admin.aba === "produtos"
      ? listaProdutos()
      : admin.aba === "fotos"
        ? listaFotos()
        : admin.aba === "identidade"
          ? listaIdentidade()
          : admin.aba === "categorias"
            ? listaCategorias()
            : admin.aba === "quiz"
              ? listaQuiz()
              : admin.aba === "textos"
                ? listaTextos()
                : admin.aba === "msgs"
                  ? listaMsgs()
                  : admin.aba === "links"
                    ? listaLinks()
                    : admin.aba === "sobre"
                      ? formSobre()
                      : formAjustes();
  setView(
    cab +
      avisoConexao() +
      tabs +
      `<section id="painel-${admin.aba}" role="tabpanel" aria-labelledby="tab-${admin.aba}">${corpo}</section>`,
    keep,
  );
  const on = document.querySelector("[data-aba].on");
  if (on && on.scrollIntoView)
    on.scrollIntoView({ inline: "center", block: "nearest" });
}

function telaLogin() {
  if (erroConexao) {
    setView(`
      ${topo('<a class="back" href="#inicio">← Voltar</a>')}
      <h2 class="adm-h" data-foco>Área da <em>administração</em></h2>
      ${avisoConexao()}
      <p class="res-text">A administração precisa do Supabase para publicar as alterações. Recarregue a página e tente de novo.</p>
    `);
    return;
  }
  const supabaseLogin = store.db && store.db.__supabase;
  setView(`
    ${topo('<a class="back" href="#inicio">← Voltar</a>')}
    <h2 class="adm-h" data-foco>Área da <em>administração</em></h2>
    <p class="res-text">Acesso restrito à equipe. ${supabaseLogin ? "Entre com sua conta admin do Supabase." : "Digite a senha para cadastrar produtos, editar links e horários."}</p>
    <form class="box" id="form-login" autocomplete="off">
      ${
        supabaseLogin
          ? `<div class="field">
        <label for="adm-email">E-mail</label>
        <input type="email" id="adm-email" value="${esc(window.SUPABASE_ADMIN_EMAIL || "")}" autocomplete="username" required aria-describedby="login-erro" aria-invalid="false">
      </div>`
          : ""
      }
      <div class="field">
        <label for="adm-senha">Senha</label>
        <input type="password" id="adm-senha" autocomplete="current-password" required aria-describedby="login-erro" aria-invalid="false">
      </div>
      <p class="msg erro" id="login-erro" role="alert" hidden>${supabaseLogin ? "E-mail ou senha incorretos." : "Senha incorreta. Tente de novo."}</p>
      <button class="btn" type="submit">Entrar</button>
    </form>
  `);
}

function listaProdutos() {
  return `
    <button class="btn" type="button" data-novo-prod>+ Novo produto</button>
    ${
      produtos.length
        ? `<div class="alist">
      ${produtos
        .map(
          (p) => `
        <div class="arow">
          <div class="athumb" style="--c:${corOk(p.cor)}">${arte(p)}</div>
          <div class="arow-b">
            <div><div class="arow-n">${esc(p.nome)}</div><div class="arow-m">${esc(tipos()[p.tipo] || "")} · ${temPreco(p) ? brl(p.preco) : 'Sem preço (mostra "Consulte")'}</div></div>
            <div class="arow-a">
              ${
                admin.confirmar === p.id
                  ? `<span class="msg">Excluir este produto?</span>
                   <button class="btn small danger" type="button" data-del-sim="${esc(p.id)}">Sim, excluir</button>
                   <button class="btn small ghost" type="button" data-del-nao>Cancelar</button>`
                  : `<button class="btn small ghost" type="button" data-edit-prod="${esc(p.id)}">Editar</button>
                   <button class="btn small plain" type="button" data-del-prod="${esc(p.id)}">Excluir</button>`
              }
            </div>
          </div>
        </div>`,
        )
        .join("")}
    </div>`
        : '<p class="empty">Nenhum produto cadastrado. Toque em "Novo produto" para começar.</p>'
    }
  `;
}

function formProduto() {
  const p = admin.edit.id ? produtos.find((x) => x.id === admin.edit.id) : null;
  const v = p ||
    (admin.edit && admin.edit.rascunho
      ? { ...admin.edit.rascunho, cor: corOk(admin.edit.rascunho.cor) }
      : null) || {
      nome: "",
      desc: "",
      preco: null,
      tipo: "saborizado",
      cor: "#1B6CD1",
      corNome: "",
      corCat: "drink",
      estilo: "acido",
      ocasiao: "dia",
      caimento: "medio",
      foto: "",
    };
  const foto = fotoOk(admin.foto);
  return `
    <h3 class="sec-t">${p ? "Editar produto" : "Novo produto"}</h3>
    <form class="box" id="form-prod" autocomplete="off">
      <div class="field">
        <label for="f-foto" class="lbl">Foto</label>
        <div class="foto-row">
          <div class="foto-prev" id="foto-prev">${foto ? `<img src="${esc(foto)}" alt="Foto do produto">` : "Sem foto"}</div>
          <div class="field">
            <input type="file" id="f-foto" accept="image/jpeg,image/png,image/webp">
            <small>Proporção 4:5 (vertical), tamanho sugerido 800 × 1000 px. Se for outra proporção, o site corta no centro. Sem foto, aparece o desenho do saco de gelo.</small>
            <button class="btn small plain" type="button" data-tirar-foto style="align-self:flex-start;padding-left:0">Remover foto</button>
          </div>
        </div>
      </div>
      <div class="field"><label for="f-nome">Nome do produto</label><input type="text" id="f-nome" maxlength="80" value="${esc(v.nome)}" required aria-describedby="f-nome-erro" aria-invalid="false"><p class="msg erro" id="f-nome-erro" role="alert" hidden></p></div>
      <div class="field"><label for="f-desc">Descrição (opcional)</label><textarea id="f-desc" maxlength="200">${esc(v.desc)}</textarea></div>
      <div class="field"><label for="f-alt">Texto alternativo da foto (opcional)</label><input type="text" id="f-alt" maxlength="120" value="${esc(v.alt || "")}" placeholder="Se vazio, usa o nome do produto"><small>Descreva a imagem para pessoas que usam leitores de tela; não repita a descrição comercial.</small></div>
      <div class="field">
        <label for="f-preco">Preço em reais (opcional)</label>
        <input type="text" id="f-preco" inputmode="decimal" value="${esc(temPreco(v) ? v.preco : "")}" placeholder="Deixe vazio para mostrar &quot;Consulte&quot;" aria-describedby="f-preco-ajuda f-preco-erro" aria-invalid="false">
        <small id="f-preco-ajuda">Aceita vírgula ou ponto; por exemplo, 12,90 ou 1.234,56. Vazio mostra “Consulte”.</small>
        <p class="msg erro" id="f-preco-erro" role="alert" hidden></p>
      </div>
      <div class="two">
        <div class="field"><label for="f-tipo">Categoria</label><select id="f-tipo">${opcoes(tipos(), v.tipo)}</select></div>
        <div class="field"><label for="f-cornome">Cor da embalagem (nome)</label><input type="text" id="f-cornome" maxlength="30" value="${esc(v.corNome)}" placeholder="Ex.: Verde"></div>
      </div>
      <div class="field"><label for="f-cor">Cor do saco no desenho (quando não há foto)</label><input type="color" id="f-cor" value="${corOk(v.cor)}"></div>
      <div class="group">
        <div class="group-t">Para o quiz recomendar</div>
        <p class="group-s">Estas escolhas fazem o produto aparecer para quem combina com ele.</p>
        <div class="two">
          <div class="field"><label for="f-estilo">Perfil de sabor</label><select id="f-estilo">${opcoes(ESTILOS, v.estilo)}</select></div>
          <div class="field"><label for="f-corcat">Melhor para</label><select id="f-corcat">${opcoes(CORES, v.corCat)}</select></div>
          <div class="field"><label for="f-ocasiao">Momento</label><select id="f-ocasiao">${opcoes(OCASIOES, v.ocasiao)}</select></div>
          <div class="field"><label for="f-caimento">Intensidade</label><select id="f-caimento">${opcoes(CAIMENTOS, v.caimento)}</select></div>
        </div>
      </div>
      <button class="btn" type="submit" id="salvar-prod">Salvar produto</button>
      <button class="btn plain" type="button" data-cancelar>Cancelar</button>
    </form>`;
}

function botaoFoto(tipo, id, tem, rotulo) {
  return `<div class="slot-a">
    <label class="btn small filebtn">${rotulo || "Trocar foto"}<input class="sr" type="file" accept="image/jpeg,image/png,image/webp" data-foto-tipo="${tipo}" data-foto-id="${esc(id)}"></label>
    ${tem ? `<button class="btn small plain" type="button" data-foto-reset="${tipo}" data-foto-id="${esc(id)}">Voltar à original</button>` : ""}
  </div>`;
}
function listaFotos() {
  const ls = cfg.links || [];
  return `
    <p class="note">Aqui você troca todas as fotos do site. Cada bloco mostra <b>onde a foto aparece</b> e a <b>proporção ideal</b>. A troca vale na hora, sem precisar salvar. Se a foto tiver outra proporção, o site corta as bordas e mantém o centro.</p>
    ${store.db && store.db.__supabase ? '<button class="btn small ghost" type="button" data-migrar-storage>Migrar fotos antigas para Storage</button>' : ""}
    ${[...new Set(SLOTS.map((s) => s.g))]
      .map(
        (g) =>
          `<h3 class="sec-t">${g}</h3>` +
          SLOTS.filter((s) => s.g === g)
            .map(
              (s) => `
      <div class="box slot">
        <div class="slot-h">${s.t}</div>
        <div class="slot-meta"><span><b>Onde aparece:</b> ${s.onde}</span><span><b>Tamanho sugerido:</b> ${s.px}</span></div>
        <span class="badge-prop">Proporção ${s.prop}</span>
        <div class="slot-prev" style="--ar:${s.ar};--w:${s.w}"><img src="${esc(fotoSlot(s.k))}" alt="${esc(s.t)}"></div>
        ${botaoFoto("slot", s.k, !!fotosMap[s.k] || (s.k === "hero" && !!fotoOk(cfg.heroFoto)))}
      </div>`,
            )
            .join(""),
      )
      .join("")}
    <h3 class="sec-t">Fotos dos produtos</h3>
    <p class="note">Cada foto de produto aparece no catálogo e no resultado do quiz. Proporção ${PROP_PROD.prop}, tamanho sugerido ${PROP_PROD.px}. Sem foto, o site mostra o desenho do saco de gelo.</p>
    <div class="alist">
      ${
        produtos
          .map(
            (p) => `
        <div class="arow">
          <div class="athumb">${arte(p)}</div>
          <div class="arow-b">
            <div><div class="arow-n">${esc(p.nome)}</div><div class="arow-m">${esc(tipos()[p.tipo] || "")} · proporção ${PROP_PROD.prop}</div></div>
            ${botaoFoto("prod", p.id, !!fotoOk(p.foto))}
          </div>
        </div>`,
          )
          .join("") || '<p class="empty">Nenhum produto cadastrado.</p>'
      }
    </div>
    <h3 class="sec-t">Fotos dos links extras</h3>
    ${
      ls.length
        ? `<p class="note">Aparecem como card na página inicial. Proporção ${PROP_LINK.prop}, tamanho sugerido ${PROP_LINK.px}. O texto do card fica à direita, então deixe o assunto da foto à esquerda.</p>
    ${ls
      .map(
        (l) => `
      <div class="box slot">
        <div class="slot-h">${esc(l.titulo)}</div>
        <span class="badge-prop">Proporção ${PROP_LINK.prop}</span>
        <div class="slot-prev" style="--ar:${PROP_LINK.ar}">${fotoLink(l.id) ? `<img src="${esc(fotoLink(l.id))}" alt="${esc(l.titulo)}">` : "Sem foto: o card aparece simples"}</div>
        ${botaoFoto("link", l.id, !!fotoLink(l.id), fotoLink(l.id) ? "Trocar foto" : "Adicionar foto")}
      </div>`,
      )
      .join("")}`
        : '<p class="empty">Nenhum link extra cadastrado. Cadastre na aba Links e escolha a foto do card.</p>'
    }
  `;
}

function listaLinks() {
  const ls = cfg.links || [];
  return `
    <p class="note">O quiz, os produtos, o cadastro de parceiro e o WhatsApp já aparecem na página inicial. Aqui você cadastra os outros links, como Instagram, TikTok, YouTube ou um mapa.</p>
    <button class="btn" type="button" data-novo-link>+ Novo link</button>
    ${
      ls.length
        ? `<div class="alist">
      ${ls
        .map(
          (l) => `
        <div class="arow link">
          <div class="arow-b">
            <div><div class="arow-n">${esc(l.titulo)}</div><div class="arow-m">${esc(l.url)}</div></div>
            <div class="arow-a">
              ${
                admin.confirmar === l.id
                  ? `<span class="msg">Excluir este link?</span>
                   <button class="btn small danger" type="button" data-del-link-sim="${esc(l.id)}">Sim, excluir</button>
                   <button class="btn small ghost" type="button" data-del-nao>Cancelar</button>`
                  : `<button class="btn small ghost" type="button" data-edit-link="${esc(l.id)}">Editar</button>
                   <button class="btn small plain" type="button" data-del-link="${esc(l.id)}">Excluir</button>`
              }
            </div>
          </div>
        </div>`,
        )
        .join("")}
    </div>`
        : '<p class="empty">Nenhum link extra cadastrado.</p>'
    }
  `;
}

const linkFotoAtual = () =>
  admin.linkFoto === undefined
    ? admin.edit && admin.edit.id
      ? fotoLink(admin.edit.id)
      : ""
    : fotoOk(admin.linkFoto);
function formLink() {
  const l = admin.edit.id
    ? (cfg.links || []).find((x) => x.id === admin.edit.id)
    : null;
  const v = l || { titulo: "", sub: "", url: "" };
  return `
    <h3 class="sec-t">${l ? "Editar link" : "Novo link"}</h3>
    <form class="box" id="form-link" autocomplete="off">
      <div class="field"><label for="l-titulo">Título</label><input type="text" id="l-titulo" maxlength="60" value="${esc(v.titulo)}" placeholder="Ex.: Nosso TikTok" required></div>
      <div class="field"><label for="l-sub">Frase curta (opcional)</label><input type="text" id="l-sub" maxlength="70" value="${esc(v.sub)}" placeholder="Ex.: Veja os lançamentos"></div>
      <div class="field"><label for="l-url">Endereço do link</label><input type="url" id="l-url" value="${esc(v.url)}" placeholder="https://" required aria-describedby="link-erro" aria-invalid="false"></div>
      <div class="field">
        <span class="lbl">Foto do card (opcional)</span>
        <span class="badge-prop">Proporção ${PROP_LINK.prop}</span>
        <div class="slot-prev" id="link-prev" style="--ar:${PROP_LINK.ar}">${linkFotoAtual() ? `<img src="${esc(linkFotoAtual())}" alt="Foto do card">` : "Sem foto"}</div>
        <small>Tamanho sugerido: ${PROP_LINK.px}. O título e o botão ficam no lado direito do card, então deixe o assunto da foto no lado esquerdo. Sem foto, o card aparece em marrom escuro.</small>
        <div class="slot-a">
          <label class="btn small filebtn">Escolher foto<input class="sr" type="file" id="l-foto" accept="image/jpeg,image/png,image/webp"></label>
          <button class="btn small plain" type="button" data-tirar-linkfoto>Remover foto</button>
        </div>
      </div>
      <p class="msg erro" id="link-erro" role="alert" hidden>Digite um endereço válido, começando com https:// ou http://.</p>
      <button class="btn" type="submit">Salvar link</button>
      <button class="btn plain" type="button" data-cancelar>Cancelar</button>
    </form>`;
}

function formSobre() {
  const s = S();
  return `
    <p class="note">Aqui você edita os horários de atendimento que aparecem na página inicial.</p>
    <form class="box" id="form-sobre" autocomplete="off">
      ${SOBRE_CAMPOS.map(
        (c) => `
        <div class="field">
          <label for="s-${c.k}">${c.r}</label>
          <textarea id="s-${c.k}" rows="${c.l}">${esc(s[c.k])}</textarea>
          ${c.d ? `<small>${c.d}</small>` : ""}
        </div>`,
      ).join("")}
      <button class="btn" type="submit">Salvar horários</button>
      <button class="btn plain" type="button" data-restaurar-sobre>Voltar aos textos originais</button>
    </form>`;
}

function formAjustes() {
  return `
    <p class="note">As fotos do site (capa, cards e produtos) são trocadas na aba <b>Fotos</b>.</p>
    <form class="box" id="form-ajustes" autocomplete="off">
      <div class="field"><label for="a-marca">Nome da empresa</label><input type="text" id="a-marca" maxlength="40" value="${esc(cfg.marca)}" required aria-describedby="aj-erro" aria-invalid="false"></div>
      <div class="field"><label for="a-seg">Segmento</label><input type="text" id="a-seg" maxlength="40" value="${esc(cfg.segmento)}"></div>
      <div class="field"><label for="a-frase">Frase em destaque (letra cursiva)</label><input type="text" id="a-frase" maxlength="60" value="${esc(cfg.frase)}"></div>
      <div class="field"><label for="a-arroba">Instagram</label><input type="text" id="a-arroba" maxlength="40" value="${esc(cfg.arroba)}"></div>
      <div class="field">
        <label for="a-whats">WhatsApp com DDD</label>
        <input type="text" id="a-whats" inputmode="tel" value="${esc(cfg.whatsappExibir)}" required aria-describedby="aj-erro" aria-invalid="false">
        <small>É para este número que vão todos os botões de WhatsApp.</small>
      </div>
      <div class="field">
        <label for="a-end">Endereço</label>
        <textarea id="a-end" rows="2" maxlength="160">${esc(cfg.endereco)}</textarea>
        <small>O botão "Como chegar" abre este endereço no mapa do celular.</small>
      </div>
      <div class="field">
        <label for="a-mapa">Link do Google Maps (opcional)</label>
        <input type="url" id="a-mapa" value="${esc(cfg.mapaUrl)}" placeholder="https://maps.app.goo.gl/..." aria-describedby="aj-erro" aria-invalid="false">
        <small>Se preferir o ponto exato, cole aqui o link de "Compartilhar" do Google Maps. Se deixar vazio, o site usa o endereço acima.</small>
      </div>
      <p class="msg erro" id="aj-erro" role="alert" hidden></p>
      <button class="btn" type="submit">Salvar ajustes</button>
    </form>
    <form class="box" id="form-senha" autocomplete="off">
      <h3 class="sec-t">Trocar a senha</h3>
      <div class="field"><label for="s-nova">Nova senha</label><input type="password" id="s-nova" autocomplete="new-password" minlength="6" aria-describedby="senha-erro" aria-invalid="false"><small>Pelo menos 6 caracteres.</small></div>
      <div class="field"><label for="s-rep">Repita a nova senha</label><input type="password" id="s-rep" autocomplete="new-password" aria-describedby="senha-erro" aria-invalid="false"></div>
      <p class="msg erro" id="senha-erro" role="alert" hidden></p>
      <button class="btn ghost" type="submit">Trocar senha</button>
    </form>
    <p class="note">${store.db && store.db.__supabase ? "Os dados ficam salvos no Supabase e aparecem para todos os visitantes." : store.db ? "Os dados ficam salvos no banco do artefato e aparecem para todos os visitantes." : "Neste ambiente de teste os dados ficam salvos só neste navegador."}</p>
  `;
}

/* ===== Navegação ===== */
const ROTAS = ["inicio", "parceiro", "quiz", "resultado", "catalogo", "adm"];
let rotaAnterior = null;
const rotaAtual = () => {
  const r = (location.hash || "#inicio").slice(1);
  return ROTAS.includes(r) ? r : "inicio";
};

function rotearImpl() {
  cancelarQuizTimer();
  const rota = rotaAtual();
  if (erroCarregamento) {
    setView("");
    return;
  }
  if (rota === "resultado" && !state.result) {
    location.hash = "#quiz";
    return;
  }
  if (rota === "quiz" && rotaAnterior !== "quiz") {
    state.q = 0;
    state.resp = {};
  }
  if (rota === "catalogo" && rotaAnterior !== "catalogo") {
    if (!state.fixar) state.filtro = null;
    state.fixar = false;
  }
  if (rota === "adm" && rotaAnterior !== "adm") {
    admin.edit = null;
    admin.aba = "produtos";
    admin.confirmar = null;
    admin.linkFoto = undefined;
  }
  rotaAnterior = rota;
  document.getElementById("barra").hidden = true;
  document.body.classList.remove("has-barra");
  if (carregando) return telaCarregando();
  ({
    inicio: telaInicio,
    parceiro: telaParceiro,
    quiz: telaQuiz,
    resultado: telaResultado,
    catalogo: telaCatalogo,
    adm: telaAdm,
  })[rota]();
}

function rotear() {
  try {
    rotearImpl();
  } catch (err) {
    erroCarregamento =
      "Ocorreu um erro ao carregar esta tela. Tente novamente.";
    try {
      setView("");
    } catch (renderErr) {
      app.textContent = erroCarregamento;
    }
    if (window.reportarErro) window.reportarErro(err, "render-route");
  }
}
window.addEventListener("hashchange", rotear);
window.addEventListener("unhandledrejection", (event) => {
  event.preventDefault();
  aviso("Não foi possível concluir a ação. Tente novamente.", true);
});
window.addEventListener("error", () => {
  aviso("Ocorreu um erro inesperado. Você pode tentar novamente.", true);
});

/* Atualiza a tela quando os dados mudam, sem apagar o que a pessoa está digitando. */
function refrescar() {
  const rota = rotaAtual();
  if (carregando) return;
  if (erroCarregamento) {
    setView("");
    return;
  }
  if (rota === "quiz" || rota === "parceiro") return;
  if (rota === "adm") {
    if (edicaoEmAndamento()) return;
    // Sem sessão admin (ou com sessão expirada) precisa mostrar o login.
    if (!admin.logado) {
      telaAdm();
      return;
    }
    if (!admin.edit && admin.aba !== "sobre" && admin.aba !== "ajustes")
      telaAdm(true);
    return;
  }
  if (rota === "resultado" && !state.result) return;
  ({ inicio: telaInicio, resultado: telaResultado, catalogo: telaCatalogo })[
    rota
  ](true);
}

/* ===== Eventos ===== */
app.addEventListener("keydown", (e) => {
  const tab = e.target.closest && e.target.closest('[data-aba][role="tab"]');
  if (!tab) return;
  const teclas = ["ArrowLeft", "ArrowRight", "Home", "End"];
  if (!teclas.includes(e.key)) return;
  const abas = [...app.querySelectorAll('[data-aba][role="tab"]')];
  const atual = abas.indexOf(tab);
  if (atual < 0 || !abas.length) return;
  e.preventDefault();
  let destino = atual;
  if (e.key === "ArrowLeft") destino = (atual - 1 + abas.length) % abas.length;
  if (e.key === "ArrowRight") destino = (atual + 1) % abas.length;
  if (e.key === "Home") destino = 0;
  if (e.key === "End") destino = abas.length - 1;
  const k = abas[destino].dataset.aba;
  admin.aba = k;
  admin.confirmar = null;
  telaAdm(true);
  const foco = document.getElementById("tab-" + k);
  if (foco) foco.focus();
});

app.addEventListener("click", async (e) => {
  const t = e.target;
  if (t.closest("[data-recarregar]")) {
    location.reload();
    return;
  }
  const pick = t.closest("[data-pick]");
  if (pick) {
    if (pick.disabled) return;
    const questaoAtual = state.q;
    const q = perguntas()[questaoAtual];
    if (!q) return;
    const opcao = q.opcoes[Number(pick.dataset.pick)];
    if (!opcao) return;
    cancelarQuizTimer();
    state.resp[q.chave] = opcao.v;
    app.querySelectorAll(".opt").forEach((b) => {
      b.classList.toggle("on", b === pick);
      b.disabled = true;
    });
    quizTimer = setTimeout(() => {
      quizTimer = null;
      if (rotaAtual() !== "quiz" || state.q !== questaoAtual) return;
      if (questaoAtual < perguntas().length - 1) {
        state.q += 1;
        telaQuiz();
      } else {
        state.result = calcular(state.resp);
        state.filtro = null;
        location.hash = "#resultado";
      }
    }, 220);
    return;
  }
  if (t.closest("[data-back]")) {
    cancelarQuizTimer();
    if (state.q === 0) location.hash = "#inicio";
    else {
      state.q -= 1;
      telaQuiz();
    }
    return;
  }
  const cl = t.closest("[data-catlink]");
  if (cl) {
    state.filtro = cl.dataset.catlink;
    state.fixar = true;
    return;
  }
  const f = t.closest("[data-filtro]");
  if (f) {
    state.filtro = f.dataset.filtro;
    telaCatalogo(true);
    return;
  }
  if (t.closest("[data-meu]")) {
    state.filtro = "voce";
    state.fixar = true;
    return;
  }

  /* ADM */
  if (t.closest("[data-migrar-storage]")) {
    try {
      const total = await migrarFotosParaStorage();
      aviso(
        total
          ? `${total} foto(s) migrada(s) para o Supabase Storage.`
          : "Nenhuma foto em base64 para migrar.",
      );
      telaAdm(true);
    } catch (err) {
      aviso(msgErroGravar(err), true);
    }
    return;
  }
  const aba = t.closest("[data-aba]");
  if (aba) {
    admin.aba = aba.dataset.aba;
    admin.confirmar = null;
    telaAdm(true);
    return;
  }
  if (t.closest("[data-sair]")) {
    admin.temaPrev = null;
    aplicarTema();
    admin.logado = false;
    admin.edit = null;
    if (store.db && store.db.__supabase) {
      try {
        await store.db.__supabase.auth.signOut();
      } catch (x) {}
    }
    try {
      sessionStorage.removeItem("bella-adm");
    } catch (x) {}
    location.hash = "#inicio";
    return;
  }
  if (t.closest("[data-cancelar]")) {
    admin.edit = null;
    admin.foto = "";
    admin.linkFoto = undefined;
    telaAdm(true);
    window.scrollTo(0, 0);
    return;
  }
  if (t.closest("[data-novo-prod]")) {
    admin.edit = { tipo: "produto", id: null };
    admin.foto = "";
    telaAdm();
    return;
  }
  const ep = t.closest("[data-edit-prod]");
  if (ep) {
    const p = produtos.find((x) => x.id === ep.dataset.editProd);
    admin.edit = { tipo: "produto", id: ep.dataset.editProd };
    admin.foto = p ? fotoOk(p.foto) : "";
    telaAdm();
    return;
  }
  const dp = t.closest("[data-del-prod]");
  if (dp) {
    admin.confirmar = dp.dataset.delProd;
    telaAdm(true);
    return;
  }
  if (t.closest("[data-del-nao]")) {
    admin.confirmar = null;
    telaAdm(true);
    return;
  }
  const ds = t.closest("[data-del-sim]");
  if (ds) {
    excluirProduto(ds.dataset.delSim)
      .then(() => {
        admin.confirmar = null;
        aviso("Produto excluído.");
        telaAdm(true);
      })
      .catch((err) => aviso(msgErroGravar(err), true));
    return;
  }
  if (t.closest("[data-tirar-foto]")) {
    admin.foto = "";
    const prev = document.getElementById("foto-prev");
    if (prev) prev.textContent = "Sem foto";
    const inp = document.getElementById("f-foto");
    if (inp) inp.value = "";
    return;
  }
  if (t.closest("[data-tirar-linkfoto]")) {
    admin.linkFoto = "";
    const prev = document.getElementById("link-prev");
    if (prev) prev.textContent = "Sem foto";
    const inp = document.getElementById("l-foto");
    if (inp) inp.value = "";
    return;
  }
  const rf = t.closest("[data-foto-reset]");
  if (rf) {
    const tipo = rf.dataset.fotoReset,
      fid = rf.dataset.fotoId;
    const feito = () => {
      aviso("Foto original restaurada.");
      telaAdm(true);
    };
    if (tipo === "slot") {
      gravarFotoDoc(fid, null)
        .then(() =>
          fid === "hero" && cfg.heroFoto
            ? gravarCfg({ ...cfg, heroFoto: "" })
            : null,
        )
        .then(feito)
        .catch((err) => aviso(msgErroGravar(err), true));
    } else if (tipo === "link")
      gravarFotoDoc("link-" + fid, null)
        .then(feito)
        .catch((err) => aviso(msgErroGravar(err), true));
    else {
      const p = produtos.find((x) => x.id === fid);
      if (p)
        gravarProduto({ ...p, foto: "" })
          .then(feito)
          .catch((err) => aviso(msgErroGravar(err), true));
    }
    return;
  }
  if (t.closest("[data-restaurar-sobre]")) {
    SOBRE_CAMPOS.forEach((c) => {
      const el = document.getElementById("s-" + c.k);
      if (el) el.value = DEFAULT_SOBRE[c.k];
    });
    aviso("Textos originais carregados. Toque em salvar para aplicar.");
    return;
  }
  if (t.closest("[data-novo-link]")) {
    admin.edit = { tipo: "link", id: null };
    admin.linkFoto = undefined;
    telaAdm();
    return;
  }
  const el = t.closest("[data-edit-link]");
  if (el) {
    admin.edit = { tipo: "link", id: el.dataset.editLink };
    admin.linkFoto = undefined;
    telaAdm();
    return;
  }
  const dl = t.closest("[data-del-link]");
  if (dl) {
    admin.confirmar = dl.dataset.delLink;
    telaAdm(true);
    return;
  }
  const dls = t.closest("[data-del-link-sim]");
  if (dls) {
    gravarFotoDoc("link-" + dls.dataset.delLinkSim, null).catch(() => {});
    const novo = {
      ...cfg,
      links: (cfg.links || []).filter((l) => l.id !== dls.dataset.delLinkSim),
    };
    gravarCfg(novo)
      .then(() => {
        admin.confirmar = null;
        aviso("Link excluído.");
        telaAdm(true);
      })
      .catch((err) => aviso(msgErroGravar(err), true));
  }
});

app.addEventListener("change", async (e) => {
  const id = e.target.id;
  const ft = e.target.dataset && e.target.dataset.fotoTipo;
  if (!ft && id !== "f-foto" && id !== "l-foto") return;
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (ft) {
    const fid = e.target.dataset.fotoId;
    try {
      aviso("Enviando foto…");
      if (ft === "slot") {
        const s = SLOTS.find((x) => x.k === fid);
        await gravarFotoDoc(
          fid,
          await reduzirFoto(file, s.max, s.lim, razao(s.ar)),
        );
      } else if (ft === "link")
        await gravarFotoDoc(
          "link-" + fid,
          await reduzirFoto(file, 900, 80000, 3),
        );
      else {
        const p = produtos.find((x) => x.id === fid);
        if (p)
          await gravarProduto({
            ...p,
            foto: await reduzirFoto(file, 800, 120000, 0.8),
          });
      }
      aviso("Foto trocada.");
      telaAdm(true);
    } catch (x) {
      aviso(x && x.foto ? msgErroFoto(x) : msgErroGravar(x), true);
    }
    return;
  }
  try {
    if (id === "l-foto") {
      admin.linkFoto = await reduzirFoto(file, 900, 80000, 3);
      const prev = document.getElementById("link-prev");
      if (prev)
        prev.innerHTML = `<img src="${esc(admin.linkFoto)}" alt="Foto do card">`;
    } else {
      admin.foto = await reduzirFoto(file, 800, 150000, 0.8);
      const prev = document.getElementById("foto-prev");
      if (prev)
        prev.innerHTML = `<img src="${esc(admin.foto)}" alt="Foto do produto">`;
    }
  } catch (x) {
    aviso(msgErroFoto(x), true);
  }
});

app.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = e.target.id;
  const val = (k) => (document.getElementById(k) || {}).value || "";

  if (id === "form-login") {
    const erro = document.getElementById("login-erro");
    erro.hidden = true;
    e.target
      .querySelectorAll('[aria-invalid="true"]')
      .forEach((el) => el.removeAttribute("aria-invalid"));
    const supabaseLogin = store.db && store.db.__supabase;

    if (supabaseLogin) {
      try {
        const { data, error } =
          await store.db.__supabase.auth.signInWithPassword({
            email: val("adm-email").trim(),
            password: val("adm-senha"),
          });
        const user = data && data.user;
        const appMetadata = user && user.app_metadata ? user.app_metadata : {};
        if (error || !user || appMetadata.role !== "admin") {
          try {
            await store.db.__supabase.auth.signOut();
          } catch (x) {}
          mostrarErroFormulario(
            document.getElementById("login-erro") || erro,
            "E-mail ou senha incorretos, ou esta conta não tem permissão de administrador.",
            "adm-senha",
          );
          return;
        }
        admin.logado = true;
        try {
          sessionStorage.setItem("bella-adm", "1");
        } catch (x) {}
        telaAdm();
      } catch (x) {
        mostrarErroFormulario(
          erro,
          "Não foi possível verificar sua conta.",
          "adm-senha",
        );
      }
      return;
    }

    try {
      const h = await sha(val("adm-senha"));
      if (h === (cfg.senhaHash || SENHA_PADRAO_HASH)) {
        admin.logado = true;
        try {
          sessionStorage.setItem("bella-adm", "1");
        } catch (x) {}
        telaAdm();
      } else {
        mostrarErroFormulario(
          erro,
          "Senha incorreta. Tente de novo.",
          "adm-senha",
        );
      }
    } catch (x) {
      mostrarErroFormulario(
        erro,
        "Não foi possível verificar a senha neste navegador.",
        "adm-senha",
      );
    }
    return;
  }

  if (id === "form-prod") {
    const nome = val("f-nome").trim();
    const erroPreco = document.getElementById("f-preco-erro");
    if (erroPreco) erroPreco.hidden = true;
    const erroNome = document.getElementById("f-nome-erro");
    if (erroNome) erroNome.hidden = true;
    const campoPreco = document.getElementById("f-preco");
    if (campoPreco) campoPreco.removeAttribute("aria-invalid");
    const campoNome = document.getElementById("f-nome");
    if (campoNome) campoNome.removeAttribute("aria-invalid");
    if (!nome)
      return mostrarErroFormulario(
        document.getElementById("f-nome-erro"),
        "Digite o nome do produto.",
        "f-nome",
      );
    const bruto = val("f-preco").trim();
    const precoInfo = parsePreco(bruto);
    if (!precoInfo.ok)
      return mostrarErroFormulario(
        erroPreco,
        "Digite um preço válido maior ou igual a zero ou deixe vazio.",
        "f-preco",
      );
    const preco = precoInfo.value;
    const existente = admin.edit.id
      ? produtos.find((x) => x.id === admin.edit.id)
      : null;
    const maxOrdem = produtos.reduce((m, x) => Math.max(m, x.ordem || 0), 0);
    const p = {
      id: existente ? existente.id : "p" + Date.now().toString(36),
      ordem: existente ? existente.ordem : maxOrdem + 1,
      nome,
      desc: val("f-desc").trim(),
      alt: val("f-alt").trim(),
      preco,
      tipo: val("f-tipo"),
      cor: corOk(val("f-cor")),
      corNome: val("f-cornome").trim() || "Cor única",
      corCat: val("f-corcat"),
      estilo: val("f-estilo"),
      ocasiao: val("f-ocasiao"),
      caimento: val("f-caimento"),
      foto: fotoOk(admin.foto),
    };
    const btn = document.getElementById("salvar-prod");
    btn.disabled = true;
    btn.textContent = "Salvando…";
    try {
      await gravarProduto(p);
      admin.edit = null;
      admin.foto = "";
      aviso("Produto salvo.");
      telaAdm();
    } catch (err) {
      btn.disabled = false;
      btn.textContent = "Salvar produto";
      aviso(msgErroGravar(err), true);
    }
    return;
  }

  if (id === "form-link") {
    let url = val("l-url").trim();
    if (url && !/^[a-z]+:\/\//i.test(url)) url = "https://" + url;
    if (!urlOk(url))
      return mostrarErroFormulario(
        document.getElementById("link-erro"),
        "Digite um endereço válido, começando com https:// ou http://.",
        "l-url",
      );
    const ls = (cfg.links || []).slice();
    const novo = {
      id: admin.edit.id || "l" + Date.now().toString(36),
      titulo: val("l-titulo").trim(),
      sub: val("l-sub").trim(),
      url,
    };
    const i = ls.findIndex((x) => x.id === novo.id);
    if (i >= 0) ls[i] = novo;
    else ls.push(novo);
    try {
      if (admin.linkFoto !== undefined)
        await gravarFotoDoc("link-" + novo.id, admin.linkFoto || null);
      await gravarCfg({ ...cfg, links: ls });
      admin.edit = null;
      admin.linkFoto = undefined;
      aviso("Link salvo.");
      telaAdm();
    } catch (err) {
      aviso(msgErroGravar(err), true);
    }
    return;
  }

  if (id === "form-sobre") {
    const novo = {};
    SOBRE_CAMPOS.forEach((c) => {
      novo[c.k] = val("s-" + c.k).trim();
    });
    try {
      await gravarCfg({ ...cfg, sobre: novo });
      aviso("Horários salvos.");
    } catch (err) {
      aviso(msgErroGravar(err), true);
    }
    return;
  }

  if (id === "form-ajustes") {
    const erro = document.getElementById("aj-erro");
    erro.hidden = true;
    e.target
      .querySelectorAll('[aria-invalid="true"]')
      .forEach((el) => el.removeAttribute("aria-invalid"));
    let d = soDigitos(val("a-whats"));
    const comCodigoPais =
      d.startsWith("55") && (d.length === 12 || d.length === 13);
    const telefoneValido = d.length === 10 || d.length === 11 || comCodigoPais;
    if (!telefoneValido)
      return mostrarErroFormulario(
        erro,
        "Digite o WhatsApp com DDD, por exemplo (11) 99999-9999.",
        "a-whats",
      );
    if (!comCodigoPais) d = "55" + d;
    let arroba = val("a-arroba").trim();
    if (arroba && !arroba.startsWith("@")) arroba = "@" + arroba;
    let mapaUrl = val("a-mapa").trim();
    if (mapaUrl && !urlOk(mapaUrl))
      return mostrarErroFormulario(
        erro,
        "O link do mapa precisa ser uma URL válida começando com https:// ou http://.",
        "a-mapa",
      );
    if (val("a-marca").trim() === "")
      return mostrarErroFormulario(
        erro,
        "Digite o nome da empresa.",
        "a-marca",
      );
    try {
      await gravarCfg({
        ...cfg,
        marca: val("a-marca").trim() || cfg.marca,
        segmento: val("a-seg").trim(),
        frase: val("a-frase").trim(),
        arroba,
        whatsapp: d,
        whatsappExibir: fmtTel(d),
        endereco: val("a-end").trim(),
        mapaUrl,
      });
      aviso("Ajustes salvos.");
      telaAdm();
    } catch (err) {
      aviso(msgErroGravar(err), true);
    }
    return;
  }

  if (id === "form-senha") {
    const erro = document.getElementById("senha-erro");
    erro.hidden = true;
    e.target
      .querySelectorAll('[aria-invalid="true"]')
      .forEach((el) => el.removeAttribute("aria-invalid"));
    const a = val("s-nova"),
      b = val("s-rep");
    if (a.length < 6)
      return mostrarErroFormulario(
        erro,
        "A senha precisa ter pelo menos 6 caracteres.",
        "s-nova",
      );
    if (a !== b)
      return mostrarErroFormulario(
        erro,
        "As duas senhas não são iguais.",
        "s-rep",
      );
    try {
      if (store.db && store.db.__supabase) {
        const { error } = await store.db.__supabase.auth.updateUser({
          password: a,
        });
        if (error) throw error;
      } else {
        await gravarCfg({ ...cfg, senhaHash: await sha(a) });
      }
      aviso("Senha trocada.");
      telaAdm();
    } catch (err) {
      mostrarErroFormulario(erro, "Não foi possível trocar a senha.", "s-nova");
      aviso(msgErroGravar(err), true);
    }
  }
});

rotear();
iniciarArmazenamento().catch((err) => {
  carregando = false;
  erroCarregamento =
    "Não foi possível carregar os dados. Verifique sua conexão e tente novamente.";
  refrescar();
  if (window.reportarErro) window.reportarErro(err, "iniciar-armazenamento");
});
