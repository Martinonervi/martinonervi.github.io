export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const AREAS = {
  dist: { color: '#f0b25a', tint: '#33281a', es: 'Sistemas distribuidos', en: 'Distributed systems' },
  sw: { color: '#b49cff', tint: '#2a2440', es: 'Software y producto', en: 'Software & product' },
  net: { color: '#5cc8ff', tint: '#16303f', es: 'Redes', en: 'Networks' },
  data: { color: '#6fd08c', tint: '#1a3324', es: 'Datos', en: 'Data' },
} as const;
export type Area = keyof typeof AREAS;

export const UI = {
  es: {
    navProjects: 'Proyectos', navAbout: 'Sobre mí', navContact: 'Contacto',
    heroLead: 'Estudiante de Ingeniería en Informática en FIUBA. Me interesan el backend, los sistemas distribuidos y las redes: cosas que siguen andando cuando algo se cae.',
    cv: 'Descargar CV',
    playerTag: '#00 · JUGADOR', playerRole: 'Ing. Informática · FIUBA', skills: 'HABILIDADES',
    playerSkills: ['sist. distribuidos', 'redes', 'backend'],
    ta: 'Ayudante de Algoritmos y Estructuras de Datos',
    collection: 'Mi colección',
    hintPack: 'Abrí el sobre para ver la colección.',
    hintCards: 'Pasá las cartas con las flechas o deslizando. La del medio suena abajo.',
    hintList: 'Todo junto, del más nuevo al más viejo.',
    modeCards: 'Cartas', modeList: 'Lista',
    all: 'Todas',
    packEdition: 'EDICIÓN', packCount: '7 cartas · 1 holográfica', packOpen: 'tocá para abrir',
    packAria: 'Abrir el sobre de cartas',
    wins: 'LOGROS',
    prev: 'Carta anterior', next: 'Carta siguiente',
    sideA: 'LADO A · EL PROBLEMA', sideB: 'LADO B · LA SOLUCIÓN', bonus: 'BONUS TRACK · MI PARTE',
    readMore: 'Ver el proyecto', code: 'Código', onRequest: 'Código a pedido',
    colWhen: 'Cuándo', colProject: 'Proyecto', colArea: 'Área', colStack: 'Stack',
    about: 'Sobre mí',
    about1: 'Estudio Ingeniería en Informática en la Facultad de Ingeniería de la UBA y soy ayudante en Algoritmos y Estructuras de Datos. Lo que más disfruto es pensar sistemas: cómo se comunican, cómo escalan y qué pasa cuando un nodo se cae.',
    about2: 'En 2027 hago un intercambio en la UPC, en Barcelona. También me interesa la seguridad informática.',
    talk: '¿Hablamos?', talkSub: 'Pasantías, proyectos o simplemente charlar de sistemas.',
    back: '← Volver a la colección', team: 'Equipo', course: 'Materia',
    langSwitch: 'Cambiar idioma',
  },
  en: {
    navProjects: 'Projects', navAbout: 'About', navContact: 'Contact',
    heroLead: 'Computer Engineering student at FIUBA (University of Buenos Aires). I like backend, distributed systems and networks: things that keep working when something crashes.',
    cv: 'Download CV',
    playerTag: '#00 · PLAYER', playerRole: 'Computer Eng. · FIUBA', skills: 'SKILLS',
    playerSkills: ['distributed systems', 'networks', 'backend'],
    ta: 'Teaching assistant, Algorithms and Data Structures',
    collection: 'My collection',
    hintPack: 'Open the pack to see the collection.',
    hintCards: 'Flip through with the arrows or by swiping. The middle card plays below.',
    hintList: 'Everything, newest first.',
    modeCards: 'Cards', modeList: 'List',
    all: 'All',
    packEdition: 'EDITION', packCount: '7 cards · 1 holo', packOpen: 'tap to open',
    packAria: 'Open the card pack',
    wins: 'ACHIEVEMENTS',
    prev: 'Previous card', next: 'Next card',
    sideA: 'SIDE A · THE PROBLEM', sideB: 'SIDE B · THE SOLUTION', bonus: 'BONUS TRACK · MY PART',
    readMore: 'See the project', code: 'Code', onRequest: 'Code on request',
    colWhen: 'When', colProject: 'Project', colArea: 'Area', colStack: 'Stack',
    about: 'About me',
    about1: "I study Computer Engineering at the University of Buenos Aires and I'm a teaching assistant in Algorithms and Data Structures. What I enjoy most is thinking about systems: how they communicate, how they scale and what happens when a node goes down.",
    about2: "In 2027 I'm doing an exchange semester at UPC in Barcelona. I'm also into security.",
    talk: "Let's talk", talkSub: 'Internships, projects or just talking about systems.',
    back: '← Back to the collection', team: 'Team', course: 'Course',
    langSwitch: 'Switch language',
  },
} as const;

export const other = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
