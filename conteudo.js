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
    statement: "I’m Moisés Nascimento, a Brazilian creative working in Art Direction and Graphic Design. I combine this visual work with fine art, which I’ve also explored over the years as a traditional artist.",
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
      { text: "Behance",   url: "https://www.behance.net/nascimento-moises" }
    ]
  },

  /* ---------- PÁGINA ABOUT ---------- */
  aboutPage: {
    heroText: "Art Direction and Graphic Design, combined with fine art to create a style of my own.",
    photoAlt: "Retrato de Moisés Nascimento",
    paragraphs: [
      /* parágrafo 1 e 2: antes das 3 imagens */
      "I’m Moisés Nascimento, a Brazilian creative working in Art Direction and Graphic Design. I combine this visual work with Traditional Painting, which I’ve also explored over the years as a traditional artist.",
      "The fashion industry was my school. I spent nearly 10 years at a famous Brazilian fashion brand that blended minimalism with a contemporary style. That experience shaped my vision and still influences the way I craft my work.",
      /* parágrafo 3: depois das 3 imagens */
      "Today, I work independently with brands, artists, labels, publishers and cultural projects, creating distinctive artwork and sharing a vision and style I developed by embracing both of my worlds: graphic design and traditional art."
    ],
    contactLink: "Hire Me"
  },

  /* ---------- PÁGINA PLAYGROUND ---------- */
  playgroundTitle: "Playground",

  /* ---------- PÁGINA CONTACT ---------- */
  contact: {
    title: "Contact",
    copy: "Hire me for your next project. Send an inquiry and let’s talk about how we can make it happen.",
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
      title: "Redesign of Adrianne Lenker’s Album and Vinyl Package",
      category: "Album Cover, Painting, Packaging",
      year: "2026",
      line: "Concept album cover, painting, vinyl package and merch design",
      description: [
        "Redesign of Adrianne Lenker’s album Songs and Instrumentals and its vinyl package, including the cover created as a mixed-media portrait made with acrylics on paper and digital work, and a merch design concept."
      ]
    },
    {
      title: "Official Merch Design for Caroline Alves",
      category: "Merch Design",
      year: "2026",
      line: "Merch Design for Caroline Alves’ new EP ‘The Queen of Nothing’",
      description: [
        "I had the opportunity to work on a merch design piece for Caroline Alves, the Brazilian pop star, for the release of her new EP called The Queen of Nothing."
      ]
    },
    {
      title: "Creative and Art Direction for SAINT STUDIO",
      category: "Art Direction, E-commerce, Campaign, Brand & Visual Identity, Editorial Design",
      year: "2017-2025",
      line: "All visual work for brand identity and e-commerce campaigns",
      description: [
        "Had the opportunity to work as a creative inside the brand, developing a full range of visual and creative work focused on brand development and identity, campaigns and e-commerce.<br><br>Throughout the years, I made significant contributions to business growth, helping establish one of Brazil's most recognized brands, making it highly influential across the independent fashion industry and diverse market segments through brand identity, art direction, graphic design and creative strategies."
      ]
    },
    {
      title: "BladeRunner 2099 TV Show Alternative Poster",
      category: "Poster Design, Mixed-Media, Type Design",
      year: "2026",
      line: "Concept Poster for the new BladeRunner series on Prime Video",
      description: [
        "Inspired by the BladeRunner 2099 TV show, I created a poster exploring the worldbuilding and reworked the official type into an alternative mixed-media version in my style."
      ]
    },
      {
      title: "Official Visuals for Subtitles. Band",
      category: "Visual Identity for Music",
      year: "2026",
      line: "Visuals for the pop-punk/emo band across digital platforms",
      description: [
        "Had the opportunity to create some visuals for the pop-punk/emo duo Subtitles. across digital platforms to help develop their visual identity."
      ]
    },
   {
      title: "Concept Merch Design for State Champs Band",
      category: "Merch Design, Painting",
      year: "2026",
      line: "Concept merch design and painting for the pop-punk champions",
      description: [
        "Concept merch design piece for the pop-punk band State Champs, exploring the idea of team sports through traditional painting."
      ]
    },
  {
      title: "Everything's Beautiful Even When You're Distracted",
      category: "Type Design, Painting, Analog Process",
      year: "2026",
      line: "Analog and experimental design for type and style through painting",
      description: [
        "Analog and experimental design, exploring type and style through painting, paper and texture."
      ]
    },
    {
      title: "Concept Flyer for Hayley Williams’ Tour",
      category: "Graphic Design, Mixed-Media, Flyer Design",
      year: "2026",
      line: "Redesign of the flyer for Hayley Williams 2027 Tour across Europe",
      description: [
        "Redesign of the flyer for Hayley Williams 2027 Tour across Europe/UK in a mixed-media design, combining real painting with digital work."
      ]
    },
     {
      title: "Concept Merch Design for Emarosa Band",
      category: "Merch Design, Painting",
      year: "2026",
      line: "Concept long-sleeve t-shirt for the emo/pop band Emarosa",
      description: [
        "Concept merch design piece for the emo/pop band Emarosa, on a long-sleeve t-shirt, exploring roses through traditional painting."
      ]
    },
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
