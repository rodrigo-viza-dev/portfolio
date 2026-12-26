export const translations = {
  en: {
    // Meta
    meta_title: "Rodrigo Viza | Full Stack & Mobile Developer",
    meta_description:
      "Portfolio of Rodrigo Viza, Systems Engineering graduate (UNSA, Peru) building full stack web and mobile apps with React, Next.js, TypeScript, Java Spring Boot and Kotlin.",

    // Hero
    availability: "Open to work · Arequipa, remote or anywhere in Peru",
    role1: "Full Stack & Mobile Developer",
    role2: "Systems Engineering graduate · UNSA",
    role3: "Heading to Cloud & AI",
    view_projects: "See projects",

    // About
    about_title: "PROFILE",
    bio: "Systems Engineering graduate (UNSA, top third of class). I build web and mobile products end to end, from the database to the interface, with React, Next.js, Java Spring Boot and Kotlin. Today I'm focused on taking them to the cloud with applied AI.",
    download_cv: "Download CV",

    // Highlights
    highlights_title: "HIGHLIGHTS",

    // Experience
    experience_title: "EXPERIENCE",
    experience_heading: "Where I've worked",
    current: "Current",

    // Projects
    projects_title: "SELECTED WORK",
    projects_heading: "Engineering & Design",
    view_case: "View Case →",

    // Skills
    skills_title: "MY TECH KIT",
    skills_subtitle: "That transforms ideas into reality",
    system_design: "System Design",

    // Contact
    contact_subtitle: "GET IN TOUCH",
  },
  es: {
    // Meta
    meta_title: "Rodrigo Viza | Full Stack & Mobile Developer",
    meta_description:
      "Portafolio de Rodrigo Viza, egresado de Ingeniería de Sistemas (UNSA, Perú). Desarrollo apps web y móviles full stack con React, Next.js, TypeScript, Java Spring Boot y Kotlin.",

    // Hero
    availability: "Disponible para trabajar · Arequipa, remoto o cualquier ciudad del Perú",
    role1: "Full Stack & Mobile Developer",
    role2: "Egresado de Ing. de Sistemas · UNSA",
    role3: "Rumbo a Cloud & IA",
    view_projects: "Ver proyectos",

    // About
    about_title: "PERFIL",
    bio: "Egresado de Ingeniería de Sistemas (UNSA, Tercio Superior). Construyo productos web y móviles de punta a punta, de la base de datos a la interfaz, con React, Next.js, Java Spring Boot y Kotlin. Hoy me enfoco en llevarlos a la nube con IA aplicada.",
    download_cv: "Descargar CV",

    // Highlights
    highlights_title: "LOGROS",

    // Experience
    experience_title: "EXPERIENCIA",
    experience_heading: "Dónde he trabajado",
    current: "Actual",

    // Projects
    projects_title: "TRABAJOS SELECCIONADOS",
    projects_heading: "Ingeniería y Diseño",
    view_case: "Ver Caso →",

    // Skills
    skills_title: "MI KIT TECNOLÓGICO",
    skills_subtitle: "Que transforma ideas en realidad",
    system_design: "Diseño de Sistemas",

    // Contact
    contact_subtitle: "HABLEMOS",
  },
} as const;

export type Lang = keyof typeof translations;

export function t(lang: Lang, key: keyof typeof translations.en): string {
  return translations[lang][key];
}
