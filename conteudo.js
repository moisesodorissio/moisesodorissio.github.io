/* =====================================================================
   CONTEUDO.JS  —  TODOS OS TEXTOS DO SITE

   Edite apenas o que está entre aspas. Não apague aspas, vírgulas,
   colchetes [ ] nem chaves { }.

   REGRAS RÁPIDAS
   - Texto com apóstrofo: use a aspa tipográfica ’  (ex.: Adrianne Lenker’s)
     ou deixe como está, porque os textos já usam aspas duplas "...".
   - Não coloque aspas duplas (") dentro de um texto. Use “ ” no lugar.
   - Quebra de parágrafo no projeto: separe os parágrafos com vírgula,
     cada um entre aspas, dentro dos colchetes [ ].
   - Para esconder um texto opcional, deixe as aspas vazias: "".

   Os nomes dos arquivos de imagem NÃO ficam aqui, só os textos.
   ===================================================================== */

const PLACEHOLDER_LINE = "“A short line about the project goes here.”";
const PLACEHOLDER_TEXT = [
  "Use this space to talk about the project: the brief, the concept, the references and the process behind the final result.",
  "A second paragraph can cover materials, tools and the outcome."
];

const SITE_CONTENT = {

  /* ---------- GERAL ---------- */
  pageTitle: "Moisés Nascimento — Graphic Designer & Art Director",
  logoAlt: "Moisés Nascimento",
  email: "hello@moisesnascimento.com",

  /* ---------- MENU (topo no desktop e menu lateral no celular) ---------- */
  menu: {
    home: "Home",
    work: "Work",
    about: "About",
    playground: "Playground",
    contact: "Contact"
  },

  /* ---------- HOME: TEXTO PRINCIPAL DA HERO ---------- */
  heroText: "Graphic Designer and Art Director creating artistic, editorial-inspired and emotional visual pieces for music, fashion and publishing industries, as well as cultural projects and brands.",

  /* ---------- HOME: TEXTO AO PASSAR O MOUSE NAS TINTAS ----------
     text    = texto que aparece no centro da hero
     project = número do projeto para onde a tinta leva ao clicar
               (use null para a tinta não levar a lugar nenhum)          */
  paint: {
    red:    { text: "Merch design for Caroline Alves’ new EP ‘The Queen of Nothing’.", project: 2 },
    blue:   { text: "Cool editorial atmospheres, quiet frames and sonic visual worlds.", project: null },
    green:  { text: "Organic layers, process notes and experimental print direction.", project: null },
    yellow: { text: "Warm light, analog grain and visual narratives for music and print.", project: null },
    white:  { text: "Open space, typographic silence and stripped-back composition.", project: null },
    black:  { text: "Dense contrast, nocturnal mood and high-impact visual direction.", project: null }
  },

  /* ---------- HOME: SELECTED WORKS ---------- */
  selectedWorksTitle: "Selected Works",

  /* ---------- HOME: BLOCOS FINAIS ---------- */
  homeAbout: {
    label: "About",
    statement: "I’m Moisés, a graphic designer and art director from Brazil, crafting emotional, editorial visual worlds for music, fashion and publishing.",
    button: "Know more about me"
  },
  homeWorkWithMe: {
    label: "Work With Me"
    /* o e-mail mostrado aqui é o "email" lá de cima */
  },
  homeWhatIDo: {
    label: "What I Do",
    text: "Art Direction, Visual Identity for Music, Cover Artwork, Album and Era Campaigns, Vinyl and CD Packaging, Merchandise Design, Custom Paintings, Mixed-Media Artwork, Editorial Design, Publication Layouts, Tour Posters, Gig Flyers and Creative Direction for independent artists, labels and cultural brands."
  },
  homeFollowMe: {
    label: "Follow Me",
    links: [
      { text: "Instagram", url: "https://www.instagram.com/nascimento__moises/" },
      { text: "Behance",   url: "https://www.behance.net/" }
    ]
  },

  /* ---------- PÁGINA ABOUT ---------- */
  aboutPage: {
    heroText: "Ten years turning raw textures, paint and type into visual worlds for music, fashion and publishing.",
    photoAlt: "Retrato de Moisés Nascimento",
    paragraphs: [
      /* parágrafo 1 e 2: antes das 3 imagens */
      "I’m Moisés Nascimento, a graphic designer and art director from Brazil. My work lives between editorial structure, physical paint and emotional storytelling, built on mood and pacing before explanation.",
      "Before going freelance, I spent many years at the same company, learning the craft from the inside: briefs, deadlines, print production and how to hold a visual language together across very different projects.",
      /* parágrafo 3: depois das 3 imagens */
      "Today I work independently with artists, labels, publishers and cultural brands on album eras, packaging, merch, posters and publications, always starting away from the computer, with paint, paper and texture."
    ],
    contactLink: "Work With Me"
  },

  /* ---------- PÁGINA PLAYGROUND ---------- */
  playgroundTitle: "Playground",

  /* ---------- PÁGINA CONTACT ---------- */
  contact: {
    title: "Contact",
    copy: "Available for art direction, album campaigns, editorial projects, visual identities and collaborations.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    messageLabel: "Message (Optional)",
    messagePlaceholder: "Tell me briefly about the project, timeline or idea...",
    button: "Send Inquiry",
    errorMissing: "Please fill in your name and email.",
    opening: "Opening your mail client...",
    mailSubject: "New inquiry from"
  },

  /* ---------- PÁGINAS DE PROJETO ---------- */
  projectPage: {
    cta: "Let’s Work Together"
  },

  /* ---------- PROJETOS ----------
     A ORDEM DA LISTA DEFINE O NÚMERO DO PROJETO:
     o 1º da lista usa as imagens projeto1-..., o 2º usa projeto2-... e assim por diante.
     Para adicionar um projeto novo, copie um bloco { ... }, cole no fim da lista
     (com vírgula entre eles) e preencha.

     title       = título da vitrine e da página interna
     category    = categoria
     year        = ano
     line        = texto curto que aparece embaixo da vitrine
     description = texto da página interna (um ou mais parágrafos)           */
  projects: [
    {
      title: "Concept Redesign for Adrianne Lenker’s album and vinyl package.",
      category: "Album Cover, Packaging",
      year: "2026",
      line: "Concept Redesign for album cover, vinyl package and merch design.",
      description: [
        "Concept Redesign for Adrianne Lenker’s album Songs and Instrumentals, and vinyl package, including the cover done as a mixed media art/design of her portrait made with acrylics on paper and digital work, and a merch design concept."
      ]
    },
    {
      title: "Merch design for Caroline Alves",
      category: "Merch Design",
      year: "2026",
      line: "Merch design for Caroline Alves’ new EP ‘The Queen of Nothing’.",
      description: [
        "Had the opportunity to work on a merch design piece for Carolina Alves, the Brazilian pop star, for the release of her new EP called The Queen of Nothing."
      ]
    },
    {
      title: "Creative and Art Direction for SAINT STUDIO",
      category: "Art Direction, Brand Identity, Editorial Design",
      year: "2017-2025",
      line: "Creative & Art Direction, and all visual work for brand id. and e-commerce campaigns.",
      description: [
        "I had the opportunity to work as a creative inside the brand for nearly 10 years, developing the full range of visual and creative work focused on brand development and identity, campaigns and e-commerce. I took part in the brand’s entire evolution, in all its processes and in the business as a whole.",
  "Over the years, I created and validated the brand’s visual atmosphere, nurturing it with design work and fine art knowledge. This made it highly recognizable in the Brazilian fashion market and deepened consumers’ love for the brand through campaigns and visual impact.",
  "Over the past 10 years, SAINT STUDIO has become one of the most respected brands in the independent fashion scene. It has been highly influential to many other fashion brands and has also had an impact on products and brands in other industries that drew inspiration from it."
      ]
    },
    { title: "Project Title 04", category: "Brand Identity",     year: "2025", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT },
    { title: "Project Title 05", category: "Art Direction",      year: "2025", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT },
    { title: "Project Title 06", category: "Posters and Flyers", year: "2025", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT },
    { title: "Project Title 07", category: "Album Covers",       year: "2024", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT },
    { title: "Project Title 08", category: "Editorial Design",   year: "2024", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT },
    { title: "Project Title 09", category: "Typography",         year: "2024", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT },
    { title: "Project Title 10", category: "Brand Identity",     year: "2023", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT },
    { title: "Project Title 11", category: "Art Direction",      year: "2023", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT },
    { title: "Project Title 12", category: "Posters and Flyers", year: "2023", line: PLACEHOLDER_LINE, description: PLACEHOLDER_TEXT }
  ]
};


/* =====================================================================
   ⚠️ NÃO PRECISA MEXER DAQUI PARA BAIXO
   Esta parte pega os textos de cima e coloca nos lugares certos da página.
   ===================================================================== */
(function applySiteContent() {
  const C = SITE_CONTENT;
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const text = (sel, value, root) => {
    const el = $(sel, root);
    if (el && value != null) el.textContent = value;
  };
  const attr = (sel, name, value, root) => {
    const el = $(sel, root);
    if (el && value != null) el.setAttribute(name, value);
  };

  /* geral */
  if (C.pageTitle) document.title = C.pageTitle;
  attr('#header-logo-img', 'alt', C.logoAlt);

  /* menu: desktop (ordem dos botões) e celular (data-nav) */
  const menuOrder = ['home', 'work', 'about', 'playground', 'contact'];
  $$('.glass-menu-btn').forEach((btn, i) => {
    if (C.menu && C.menu[menuOrder[i]] != null) btn.textContent = C.menu[menuOrder[i]];
  });
  $$('.mobile-drawer-link').forEach(btn => {
    const key = btn.dataset.nav;
    if (C.menu && C.menu[key] != null) btn.textContent = C.menu[key];
  });

  /* hero e tintas */
  text('#hero-text', C.heroText);
  $$('.paint-btn').forEach(btn => {
    const cfg = C.paint && C.paint[btn.dataset.paint];
    if (!cfg) return;
    if (cfg.text != null) btn.dataset.hoverText = cfg.text;
    if (cfg.project) btn.dataset.project = 'projeto-' + String(cfg.project).padStart(2, '0');
    else btn.removeAttribute('data-project');
  });

  /* títulos de Selected Works (home e página Work) */
  text('#work .work-title', C.selectedWorksTitle);
  text('#view-work .work-title', C.selectedWorksTitle);

  /* blocos finais da home */
  const row = n => `#closing-section .closing-row:nth-child(${n})`;

  text(row(1) + ' .label', C.homeAbout && C.homeAbout.label);
  text(row(1) + ' .about-statement', C.homeAbout && C.homeAbout.statement);
  text(row(1) + ' .about-cta', C.homeAbout && C.homeAbout.button);

  text(row(2) + ' .label', C.homeWorkWithMe && C.homeWorkWithMe.label);
  text(row(2) + ' .email-link', C.email);
  attr(row(2) + ' .email-link', 'href', C.email ? 'mailto:' + C.email : null);

  text(row(3) + ' .label', C.homeWhatIDo && C.homeWhatIDo.label);
  text(row(3) + ' p', C.homeWhatIDo && C.homeWhatIDo.text);

  text(row(4) + ' .label', C.homeFollowMe && C.homeFollowMe.label);
  $$(row(4) + ' li a').forEach((a, i) => {
    const l = C.homeFollowMe && C.homeFollowMe.links && C.homeFollowMe.links[i];
    if (!l) return;
    if (l.text != null) a.textContent = l.text;
    if (l.url) a.setAttribute('href', l.url);
  });

  /* página About */
  const A = C.aboutPage || {};
  text('.about-hero-text', A.heroText);
  attr('.photobooth img', 'alt', A.photoAlt);
  const flow = $$('.about-flow > p');
  if (A.paragraphs) {
    if (flow[0] && A.paragraphs[0] != null) flow[0].textContent = A.paragraphs[0];
    if (flow[1] && A.paragraphs[1] != null) flow[1].textContent = A.paragraphs[1];
    if (flow[2] && A.paragraphs[2] != null) flow[2].textContent = A.paragraphs[2];
  }
  if (flow[3] && A.contactLink != null) {
    const link = $('a', flow[3]);
    if (link) link.textContent = A.contactLink;
  }

  /* Playground */
  text('.playground-title', C.playgroundTitle);

  /* Contact */
  const K = C.contact || {};
  text('.contact-title', K.title);
  text('.contact-copy', K.copy);
  text('label[for="contact-name"]', K.nameLabel);
  text('label[for="contact-email"]', K.emailLabel);
  text('label[for="contact-message"]', K.messageLabel);
  attr('#contact-name', 'placeholder', K.namePlaceholder);
  attr('#contact-email', 'placeholder', K.emailPlaceholder);
  attr('#contact-message', 'placeholder', K.messagePlaceholder);
  text('.contact-submit-btn', K.button);
})();
