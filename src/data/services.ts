export interface ServiceItem {
  slug: string;
  icon: 'mobile' | 'web';
  name: { en: string; id: string };
  description: { en: string; id: string };
  deliverables: { en: string[]; id: string[] };
  outcomes: { en: string[]; id: string[] };
}

export const servicesData: ServiceItem[] = [
  {
    slug: 'mobileDeveloper',
    icon: 'mobile',
    name: {
      en: 'Mobile App Development',
      id: 'Pengembangan Aplikasi Mobile',
    },
    description: {
      en: 'Crafting cross-platform mobile experiences with Flutter—fast, polished, and built to scale across Android and iOS.',
      id: 'Membangun pengalaman mobile lintas platform dengan Flutter—cepat, rapi, dan siap berkembang di Android maupun iOS.',
    },
    deliverables: { en: ['TBD'], id: ['TBD'] },
    outcomes: { en: ['TBD'], id: ['TBD'] },
  },
  {
    slug: 'webDevelopment',
    icon: 'web',
    name: {
      en: 'Web Development',
      id: 'Pengembangan Web',
    },
    description: {
      en: 'Creating modern, responsive web applications with Vue.js, focused on smooth interactions and maintainable architecture.',
      id: 'Menciptakan aplikasi web modern dan responsif dengan Vue.js, dengan fokus pada interaksi yang halus dan arsitektur yang mudah dipelihara.',
    },
    deliverables: { en: ['TBD'], id: ['TBD'] },
    outcomes: { en: ['TBD'], id: ['TBD'] },
  },
];
