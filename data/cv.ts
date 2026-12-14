// Fuente única del CV: la web y el PDF salen de aquí.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cv-julian-web--cvjulian.europe-west4.hosted.app";

export const person = {
  name: "Julián Briseño",
  role: "Desarrollador Fullstack Senior",
  headline: "Angular, Ionic y Next.js para productos web y móviles que ya usan millones de personas",
  location: "España",
  workPermit: "Permiso de trabajo en regla",
  availability: "Disponible ya, remoto o híbrido",
  email: "julianbsilva1599@gmail.com",
  phone: "+34 641 611 628",
  phoneHref: "+34641611628",
  github: "https://github.com/julianabs1500",
  githubUser: "julianabs1500",
  photo: "/julian-briseno.jpg",
  summary:
    "Desarrollador Fullstack con más de 6 años construyendo aplicaciones web y móviles híbridas de alto rendimiento para Baxter, Banco Davivienda, Ford y Abbott. Especializado en Angular (v7–v19, Signals), Ionic y Capacitor, con arquitecturas de microfrontends y backend en Java (Spring Boot) y Node.js. También desarrollo con React y Next.js en proyectos web y e-commerce. Cuido la calidad con tests (75–80 % de cobertura) y CI/CD, y uso IA (Claude, GitHub Copilot) a diario para entregar más rápido sin bajar el listón.",
};

export const highlights = [
  { value: "6+", label: "años en producción" },
  { value: "1M+", label: "usuarios activos en la app de Davivienda" },
  { value: "80 %", label: "cobertura de tests en Baxter y Agrodatai" },
  { value: "v7→v19", label: "versiones de Angular migradas" },
];

export type Job = {
  role: string;
  company: string;
  client?: string;
  orbitLabel?: string;
  start: string;
  end: string;
  year: number;
  context: string;
  bullets: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Desarrollador Fullstack freelance",
    company: "Aborigenstyles.com y Clasicol.co",
    orbitLabel: "Freelance",
    start: "Ene. 2026",
    end: "Jul. 2026",
    year: 2026,
    context: "Plataformas e-commerce y apps web construidas de principio a fin para clientes y proyectos propios, en remoto.",
    bullets: [
      "Diseñé y desarrollé las tiendas con Angular 19 (Signals), Ionic y Capacitor, incluida una app con diseñador de camisetas.",
      "Desarrollé tiendas y apps en Next.js y React con TypeScript (Maison Miroir con pagos Bold, Urban Dogs Valencia con Firebase y Stripe, y la nueva tienda de Aborigen Styles), desplegadas en Firebase App Hosting.",
      "Construí APIs REST en Java (Spring Boot) con PostgreSQL para catálogo, carrito, pedidos y autenticación.",
      "Monté pipelines de CI/CD y pruebas unitarias y E2E con Jasmine y Jest antes de cada despliegue.",
    ],
    stack: ["Next.js", "React", "Angular 19", "Ionic", "Capacitor", "Firebase", "Spring Boot", "PostgreSQL"],
  },
  {
    role: "Desarrollador Fullstack",
    company: "Complemento 360",
    client: "Baxter",
    start: "Nov. 2023",
    end: "Dic. 2025",
    year: 2023,
    context: "Plataforma de diagnóstico y tratamiento de insuficiencia renal usada en hospitales de toda Latinoamérica.",
    bullets: [
      "Migré una plataforma médica crítica a Angular 18 con Signals y TailwindCSS, reduciendo el tiempo de re-render en pantallas complejas.",
      "Desarrollé y optimicé microservicios en Java (Spring Boot) consumidos desde el frontend con RxJS.",
      "Desarrollé también módulos en React (hooks, Context API) con pruebas en Jest y React Testing Library.",
      "Alcancé un 80 % de cobertura con Jasmine y pruebas E2E, con CI/CD en Jenkins y SonarQube.",
      "Trabajé en Scrum con sprints quincenales y revisiones de código en un equipo internacional.",
    ],
    stack: ["Angular 18", "Signals", "React", "RxJS", "TailwindCSS", "Spring Boot", "Jenkins"],
  },
  {
    role: "Desarrollador Frontend",
    company: "Valemas",
    client: "Banco Davivienda",
    start: "Ene. 2022",
    end: "Ago. 2023",
    year: 2022,
    context: "App móvil híbrida del Banco Davivienda sobre microfrontends y microservicios.",
    bullets: [
      "Desarrollé funcionalidades en Ionic sobre arquitectura de microfrontends para una app con más de 1 millón de usuarios activos.",
      "Garanticé el 75 % de cobertura exigido por contrato con Jest, principios SOLID y pruebas E2E en cada release.",
      "Integré CI/CD con Jenkins, SonarQube y Azure DevOps, coordinando con equipos distribuidos en Jira.",
      "Participé también en proyectos con React y Next.js del equipo.",
    ],
    stack: ["Ionic", "Angular", "React", "Next.js", "Microfrontends", "RxJS", "Jest", "Azure DevOps"],
  },
  {
    role: "Desarrollador Frontend",
    company: "Agrodatai",
    start: "Feb. 2020",
    end: "Nov. 2021",
    year: 2020,
    context: "Producto agrotecnológico web y móvil, equipo 100 % remoto.",
    bullets: [
      "Lideré la migración progresiva de Angular 12 a 15 sin interrupciones del servicio.",
      "Desarrollé apps móviles con Ionic 4/5, Capacitor y Cordova integradas con Google Cloud (Cloud Functions, Firestore, Analytics).",
      "Maqueté en SCSS a partir de diseños en Zeplin y mantuve un 80 % de cobertura con Jest.",
      "Participé también en proyectos con React y Next.js.",
    ],
    stack: ["Angular", "Ionic", "Capacitor", "React", "Next.js", "Google Cloud", "Jest"],
  },
  {
    role: "Desarrollador Frontend",
    company: "Wunderman Thompson",
    client: "Ford y Abbott",
    orbitLabel: "Ford y Abbott",
    start: "Ene. 2019",
    end: "Dic. 2019",
    year: 2019,
    context: "Agencia internacional, proyectos para grandes marcas.",
    bullets: [
      "Desarrollé una PWA para Ford Argentina con Angular 7 y RxJS.",
      "Construí desde cero una plataforma de aprendizaje médico para Abbott con Ionic y Cordova (lazy loading, autenticación por token).",
      "Participé también en proyectos con React y Next.js para clientes de la agencia.",
    ],
    stack: ["Angular 7", "RxJS", "PWA", "Ionic", "Cordova", "React", "Next.js"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["Angular (v7–v19, Signals)", "TypeScript", "JavaScript", "RxJS", "React", "Next.js", "HTML5", "CSS3 / SCSS", "TailwindCSS", "Angular Material", "Three.js"] },
  { group: "Móvil", items: ["Ionic", "Capacitor", "Cordova", "PWA", "Android / iOS", "Xamarin"] },
  { group: "Backend", items: ["Java (Spring Boot)", "Node.js / Express", ".NET / ASP.NET", "APIs REST", "Python (integración)"] },
  { group: "Arquitectura", items: ["Microfrontends", "Microservicios", "Monorepos", "SOLID", "Clean Architecture"] },
  { group: "Calidad y DevOps", items: ["Jest", "Jasmine", "E2E", "TDD", "Jenkins", "SonarQube", "Azure DevOps", "Docker", "Kubernetes", "CI/CD"] },
  { group: "Cloud y datos", items: ["Google Cloud", "Firebase", "AWS", "Azure", "PostgreSQL", "MySQL", "MongoDB", "Oracle", "Firestore"] },
  { group: "Pagos", items: ["Stripe", "Bold"] },
  { group: "IA y herramientas", items: ["Claude", "GitHub Copilot", "ChatGPT", "Git / Bitbucket", "Jira", "Figma", "Zeplin", "Scrum"] },
];

export type Project = { name: string; repo: string; description: string; stack: string[]; admin?: string };

export const projects: Project[] = [
  {
    name: "Aborigen Styles",
    repo: "aborigen-styles-next",
    description: "Tienda de ropa propia: web en Next.js, app Ionic con diseñador de camisetas y panel de administración.",
    stack: ["Next.js", "Angular", "Ionic", "Capacitor"],
    admin: "aborigen-styles-admin",
  },
  {
    name: "Urban Dogs Valencia",
    repo: "urban-dogs-valencia",
    description: "Reservas de paseos de perros en Valencia con pago por Stripe o en efectivo y panel de gestión aparte.",
    stack: ["Next.js", "Firebase", "Stripe"],
    admin: "urban-dogs-valencia-admin",
  },
  {
    name: "Maison Miroir",
    repo: "maison-miroir",
    description: "Tienda online de espejos con carrito, checkout y pagos con Bold.",
    stack: ["Next.js", "TypeScript", "Bold"],
    admin: "maison-miroir-admin",
  },
  {
    name: "Eleven Club",
    repo: "eleven-club",
    description: "Web para clientes y panel de administración del club.",
    stack: ["Angular", "TypeScript"],
    admin: "eleven-club-admin",
  },
  {
    name: "Panel de envíos",
    repo: "servientrega-panel",
    description: "App y panel de gestión de envíos.",
    stack: ["Angular", "TypeScript"],
  },
  {
    name: "Cultivo automático",
    repo: "cultivo-automatico",
    description: "App móvil para controlar un cultivo automatizado.",
    stack: ["Angular", "Ionic", "Capacitor"],
  },
  {
    name: "Camiseta 3D",
    repo: "camiseta-3d-app",
    description: "Visor 3D de camisetas para personalizar prendas.",
    stack: ["Angular", "Ionic", "Three.js"],
  },
  {
    name: "Bot de WhatsApp",
    repo: "tabot-qr",
    description: "Bot de WhatsApp con vinculación por código QR.",
    stack: ["TypeScript", "Express"],
  },
];

export const education = {
  degree: "Ingeniería de Sistemas",
  school: "Universitaria de Colombia",
  years: "2018 – 2023",
};

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Lectura y documentación técnica" },
];

export const keywords = [
  "Desarrollador Angular", "Desarrollador Ionic", "Desarrollador Fullstack", "Frontend Senior", "Angular Signals",
  "Capacitor", "Microfrontends", "Next.js", "React", "TypeScript", "Spring Boot", "Desarrollador remoto España",
  "Julián Briseño",
];
