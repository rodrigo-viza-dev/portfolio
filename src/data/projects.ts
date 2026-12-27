import type { Lang } from "../i18n/translations";

export interface ProjectLink {
  type: "demo" | "repo" | "apk";
  url: string;
  label: { en: string; es: string };
}

export interface Project {
  id: string;
  year: string;
  featured?: boolean;
  category: { en: string; es: string };
  title: string;
  description: { en: string; es: string };
  images: string[];
  isMobileScreenshots?: boolean;
  logo?: string;
  tags: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    id: "tumueble",
    featured: true,
    year: "2026",
    category: { en: "Local Business / 3D", es: "Negocio Local / 3D" },
    title: "TUMUEBLE",
    description: {
      en: "Website for a furniture workshop in Arequipa that sells without middlemen. Real catalog with photos and video, and a Three.js 3D simulator where customers enter their room size, drag the sofa, change the fabric and see whether it fits. Sales go through prefilled WhatsApp messages. Static site on Cloudflare Workers at zero hosting cost.",
      es: "Web de un taller de muebles de Arequipa que vende sin intermediarios. Catálogo real con fotos y video, y un simulador 3D en Three.js donde el cliente pone las medidas de su sala, mueve el mueble, cambia la tela y ve si entra. Las ventas llegan por WhatsApp con el mensaje ya escrito. Sitio estático en Cloudflare Workers con costo de hosting cero.",
    },
    images: ["/projects/tumuebleSimulador.webp", "/projects/tumuebleHome.webp"],
    tags: ["Astro", "Three.js", "Cloudflare"],
    links: [
      {
        type: "demo",
        url: "https://tumueble-web.lkira9657.workers.dev/",
        label: { en: "Live Site →", es: "Sitio en Vivo →" },
      },
    ],
  },
  {
    id: "sneakershooes",
    year: "2024",
    featured: true,
    category: { en: "E-Commerce", es: "E-Commerce" },
    title: "SneakerShooes",
    description: {
      en: "Full stack sneaker store: authentication (login, sign-up and OAuth), catalog with filters and pagination, cart with global state, Stripe checkout and an admin dashboard. Next.js 15 App Router, React 19 and Prisma.",
      es: "Tienda de zapatillas full stack: autenticación (login, registro y OAuth), catálogo con filtros y paginación, carrito con estado global, checkout con Stripe y panel administrativo. Next.js 15 App Router, React 19 y Prisma.",
    },
    images: [
      "/projects/sneakershooesHome.webp",
      "/projects/sneakershooesDashboard.webp",
      "/projects/sneakershooesCarrito.webp",
      "/projects/sneakershooesFavorites.webp",
    ],
    tags: ["Next.js", "TypeScript", "React", "Prisma", "Stripe", "Tailwind CSS"],
    links: [
      {
        type: "demo",
        url: "https://sneaker-shooes.vercel.app/",
        label: { en: "Live Demo →", es: "Demo en Vivo →" },
      },
      {
        type: "repo",
        url: "https://github.com/rodrigo-viza-dev/SneakerShooes",
        label: { en: "GitHub", es: "GitHub" },
      },
    ],
  },
  {
    id: "ssp-unsa",
    year: "2026",
    category: { en: "GovTech / University", es: "GovTech / Universidad" },
    title: "SSP · Internship Tracking UNSA",
    description: {
      en: "Web platform that digitizes pre-professional internship tracking (attendance, reports and follow-up) for UNSA's School of Communication Sciences. Team of 7 using Scrum and PMBOK 7; I built the PrácticasCC mobile app increments.",
      es: "Plataforma web que digitaliza el seguimiento de prácticas preprofesionales (asistencia, informes y seguimiento) de la Escuela de Ciencias de la Comunicación de la UNSA. Equipo de 7 con Scrum y PMBOK 7; desarrollé los incrementos de la app móvil PrácticasCC.",
    },
    images: ["/projects/sspLogin.webp"],
    tags: ["Web", "Mobile", "Scrum", "PMBOK 7"],
    links: [
      {
        type: "demo",
        url: "https://cs-comunicacion.vercel.app/",
        label: { en: "Live Demo →", es: "Demo en Vivo →" },
      },
    ],
  },
  {
    id: "coppertrace",
    year: "2026",
    category: { en: "Mining / Traceability", es: "Minería / Trazabilidad" },
    title: "CopperTrace",
    description: {
      en: "Blockchain-inspired chain-of-custody prototype for copper ore lots: every record is chained with SHA-256 hashes, so any retroactive tampering is detected. Streamlit dashboard with simulated data.",
      es: "Prototipo de cadena de custodia inspirado en blockchain para lotes de mineral de cobre: cada registro se encadena con hashes SHA-256, así que cualquier alteración retroactiva se detecta. Dashboard en Streamlit con datos simulados.",
    },
    images: ["/projects/copperTraceDashboard.webp"],
    tags: ["Python", "Streamlit", "SHA-256"],
    links: [
      {
        type: "demo",
        url: "https://cuppertrace-w6skmszvkv9va6urqglf3x.streamlit.app/",
        label: { en: "Live Demo →", es: "Demo en Vivo →" },
      },
      {
        type: "repo",
        url: "https://github.com/rodrigo-viza-dev/cupperTrace",
        label: { en: "GitHub", es: "GitHub" },
      },
    ],
  },
  {
    id: "aqp-explorer",
    year: "2024",
    category: { en: "Mobile App", es: "App Móvil" },
    title: "AQP Explorer",
    description: {
      en: "Native Android tourism app for Arequipa with offline-first architecture. Features Firebase sync, Room database, favorites, bookings and push notifications.",
      es: "App de turismo Android nativa para Arequipa con arquitectura offline-first. Firebase sync, base de datos Room, favoritos, reservas y notificaciones push.",
    },
    images: [
      "/projects/aqpExplorerHome.webp",
      "/projects/aqpExplorerDetailPlace.webp",
      "/projects/aqpExplorerSearch.webp",
      "/projects/aqpExplorerBookings.webp",
      "/projects/aqpExplorerSettings.webp",
    ],
    isMobileScreenshots: true,
    tags: ["Kotlin", "Jetpack Compose", "Firebase", "Room", "MVVM"],
    links: [
      {
        type: "apk",
        url: "https://raw.githubusercontent.com/BastleyNait/AQP-EXPLORER/refs/heads/main/apk/app-debug.apk",
        label: { en: "Download APK", es: "Descargar APK" },
      },
      {
        type: "repo",
        url: "https://github.com/BastleyNait/AQP-EXPLORER",
        label: { en: "GitHub", es: "GitHub" },
      },
    ],
  },
  {
    id: "purrfect-glow",
    year: "2026",
    category: { en: "E-Commerce", es: "E-Commerce" },
    title: "The Purrfect Glow",
    description: {
      en: "K-Beauty skincare catalog with skin-type navigation, category filters, favorites and cart, plus WhatsApp ordering.",
      es: "Catálogo de skincare coreano con navegación por tipo de piel, filtros por categoría, favoritos, carrito y pedidos por WhatsApp.",
    },
    images: ["/projects/purrfectGlowHome.webp", "/projects/purrfectGlowCatalog.webp"],
    tags: ["Next.js", "React", "Vercel"],
    links: [
      {
        type: "demo",
        url: "https://the-purrfect-glow.vercel.app/",
        label: { en: "Live Demo →", es: "Demo en Vivo →" },
      },
    ],
  },
  {
    id: "lexia",
    year: "2025",
    category: { en: "EdTech / Hackathon", es: "EdTech / Hackathon" },
    title: "LEXIA",
    description: {
      en: "AI-powered platform generating inclusive pictographic stories for children with learning difficulties. Built for Hack4Edu 2025.",
      es: "Plataforma con IA que genera cuentos pictográficos inclusivos para niños con dificultades de aprendizaje. Creado para Hack4Edu 2025.",
    },
    images: ["/projects/lexia1.webp", "/projects/lexia2.webp"],
    logo: "/projects/lexiaLOGO.webp",
    tags: ["Next.js", "Python", "FastAPI", "AI"],
    links: [],
  },
  {
    id: "glassfish-appshop",
    year: "2023",
    category: { en: "Enterprise Java", es: "Java Empresarial" },
    title: "GlassFish AppShop",
    description: {
      en: "Secure online product purchase system demonstrating enterprise-level Java EE development with session management and custom error handling.",
      es: "Sistema seguro de compra de productos online demostrando desarrollo Java EE empresarial con gestión de sesiones y manejo de errores personalizado.",
    },
    images: [
      "/projects/glassfishAppTableProducts.webp",
      "/projects/glassfishAppPurchase.webp",
      "/projects/glassfishAppError.webp",
    ],
    tags: ["Java", "Jakarta EE", "JSP", "Servlets", "GlassFish"],
    links: [
      {
        type: "repo",
        url: "https://github.com/rodrigo-viza-dev/GlassFish-AppShop",
        label: { en: "GitHub", es: "GitHub" },
      },
    ],
  },
];

// Helper function to get localized project data
export function getLocalizedProject(project: Project, lang: Lang) {
  return {
    ...project,
    category: project.category[lang],
    description: project.description[lang],
    links: project.links.map((link) => ({
      ...link,
      label: link.label[lang],
    })),
  };
}
