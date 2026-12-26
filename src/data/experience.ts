import type { Lang } from "../i18n/translations";

type L = { en: string; es: string };

export interface Experience {
  role: L;
  org: string;
  period: L;
  place: L;
  current?: boolean;
  points: { en: string[]; es: string[] };
  tags: string[];
}

export const experience: Experience[] = [
  {
    role: { en: "Freelance Web Developer", es: "Desarrollador Web Freelance" },
    org: "Independiente",
    period: { en: "May 2026 – Present", es: "May. 2026 – Actualidad" },
    place: { en: "Remote", es: "Remoto" },
    current: true,
    points: {
      en: [
        "Landing pages and online storefronts with React and TypeScript for real clients.",
        "Payment gateway integration through APIs.",
        "Custom admin panels that cut catalog and promotion publishing time by 30%.",
      ],
      es: [
        "Landings y vitrinas virtuales con React y TypeScript para clientes reales.",
        "Integración de pasarelas de pago mediante APIs.",
        "Paneles administrativos a medida que redujeron en 30% el tiempo de publicación de catálogos y promociones.",
      ],
    },
    tags: ["React", "TypeScript", "APIs"],
  },
  {
    role: {
      en: "Digital Transformation & ICT Volunteer",
      es: "Voluntario de Transformación Digital y TIC",
    },
    org: "Gobierno Regional de Arequipa",
    period: { en: "Sep 2026 – Dec 2026", es: "Sep. 2026 – Dic. 2026" },
    place: { en: "Arequipa, Peru · On-site", es: "Arequipa, Perú · Presencial" },
    points: {
      en: [
        "Technical support for staff at the Digital Transformation and ICT Office.",
        "Automated the office's equipment inventory (PCs, printers and devices) in Excel.",
      ],
      es: [
        "Soporte técnico a usuarios de la Oficina de Transformación Digital y TIC.",
        "Automaticé en Excel el inventario de equipos de la sede (PCs, impresoras y dispositivos).",
      ],
    },
    tags: ["IT Support", "Excel", "Public Sector"],
  },
  {
    role: { en: "Frontend Developer Intern", es: "Practicante de Desarrollo Frontend" },
    org: "NHL Decoración Comercial",
    period: { en: "May 2026 – Aug 2026", es: "May. 2026 – Ago. 2026" },
    place: { en: "Arequipa, Peru · On-site", es: "Arequipa, Perú · Presencial" },
    points: {
      en: [
        "Built web modules with React and TypeScript consuming REST APIs.",
        "Reduced load times by 15% by optimizing component rendering.",
        "Technical SEO, functional testing and documentation under Scrum.",
      ],
      es: [
        "Módulos web con React y TypeScript consumiendo APIs REST.",
        "Reduje en 15% los tiempos de carga optimizando el renderizado de componentes.",
        "SEO técnico, pruebas funcionales y documentación bajo Scrum.",
      ],
    },
    tags: ["React", "TypeScript", "REST", "SEO"],
  },
  {
    role: { en: "Project Lead & Backend Developer", es: "Líder de Proyecto y Backend Developer" },
    org: "RouteMaps · UNSA",
    period: { en: "Aug 2023 – Dec 2023", es: "Ago. 2023 – Dic. 2023" },
    place: { en: "Arequipa, Peru", es: "Arequipa, Perú" },
    points: {
      en: [
        "Led a team of 5 developers with Scrum.",
        "Python API and SQL database for route optimization.",
        "1st place at the UNSA Systems Engineering Project Fair 2023.",
      ],
      es: [
        "Lideré un equipo de 5 desarrolladores con Scrum.",
        "API en Python y base de datos SQL para optimización de rutas.",
        "1er puesto en la Feria de Proyectos de Ingeniería de Sistemas UNSA 2023.",
      ],
    },
    tags: ["Python", "SQL", "Scrum"],
  },
];

export const highlights: { value: L; label: L }[] = [
  {
    value: { en: "1st", es: "1er" },
    label: { en: "place · Innova Tech Week UNSA 2026", es: "puesto · Innova Tech Week UNSA 2026" },
  },
  {
    value: { en: "1st", es: "1er" },
    label: { en: "place · UNSA Project Fair 2023", es: "puesto · Feria de Proyectos UNSA 2023" },
  },
  {
    value: { en: "Finalist", es: "Finalista" },
    label: { en: "Hack4Edu 2025 · LEXIA", es: "Hack4Edu 2025 · LEXIA" },
  },
  {
    value: { en: "Top ⅓", es: "Tercio" },
    label: { en: "of class · Systems Engineering, UNSA", es: "Superior · Ing. de Sistemas, UNSA" },
  },
];

export function loc<T extends L>(v: T, lang: Lang) {
  return v[lang];
}
