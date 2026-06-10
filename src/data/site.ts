export const siteConfig = {
  name: "PixLab",
  tagline: "Soluciones IT",
  description:
    "Transformamos ideas en soluciones digitales. Desarrollo web, landing pages, sistemas de gestión y automatización para emprendedores y pequeñas empresas.",
  url: "https://pixlab.com.ar",
  instagram: "@pixlab404",
  instagramUrl: "https://instagram.com/pixlab404",
  whatsapp: "+54 11 5964-0755",
  whatsappUrl: "https://wa.me/5491159640755",
  schedule: "Lunes a Viernes · 09:00 - 19:00",
};

export const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Quiénes Somos", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Contacto", href: "#contacto" },
];

export interface Service {
  id: string;
  number: string;
  name: string;
  description: string;
  image: string;
}

export const services: Service[] = [
  {
    id: "desarrollo-web",
    number: "01",
    name: "Desarrollo Web",
    description:
      "Creamos sitios web modernos, rápidos y optimizados para todo tipo de dispositivos. Diseñamos soluciones a medida que fortalecen la presencia digital de tu negocio, mejoran la experiencia de tus usuarios y te ayudan a alcanzar tus objetivos comerciales.",
    image: "/images/services/desarrollo-web.svg",
  },
  {
    id: "landing-pages",
    number: "02",
    name: "Landing Pages",
    description:
      "Creamos páginas de aterrizaje modernas y optimizadas para convertir visitantes en clientes. Diseñadas para campañas de marketing, promociones y captación de leads, nuestras landing pages combinan diseño atractivo, velocidad y una estrategia enfocada en resultados.",
    image: "/images/services/landing-pages.svg",
  },
  {
    id: "gestion-turnos",
    number: "03",
    name: "Sistemas de Gestión de Turnos",
    description:
      "Automatizamos la gestión de reservas y citas mediante sistemas personalizados que permiten organizar agendas, optimizar tiempos y mejorar la experiencia de tus clientes con procesos simples, rápidos y eficientes.",
    image: "/images/services/gestion-turnos.svg",
  },
  {
    id: "auditoria-seo",
    number: "04",
    name: "Auditoría SEO",
    description:
      "Evaluamos el rendimiento y la optimización de tu sitio web para identificar oportunidades de mejora en buscadores. Analizamos aspectos técnicos, contenido y experiencia de usuario para ayudarte a aumentar tu visibilidad y atraer más clientes de forma orgánica.",
    image: "/images/services/auditoria-seo.svg",
  },
  {
    id: "marketing-digital",
    number: "05",
    name: "Marketing Digital",
    description:
      "Desarrollamos estrategias digitales para aumentar la visibilidad de tu marca, captar nuevos clientes y potenciar tus ventas. Combinamos análisis, creatividad y optimización continua para generar resultados reales y medibles.",
    image: "/images/services/marketing-digital.svg",
  },
];

export interface Technology {
  name: string;
  icon: string;
}

export const technologies: Technology[] = [
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css3" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Vercel", icon: "vercel" },
];
