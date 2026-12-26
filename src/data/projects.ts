export type ProjectCategory = 'Mobile App' | 'Web Development' | (string & {});

export type ProjectLinkType =
  | 'googlePlay'
  | 'appStore'
  | 'web'
  | 'github'
  | 'caseStudy';

export interface ProjectLink {
  type: ProjectLinkType;
  label: string;
  url: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  order: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  image: string;
  imageSrcSet?: string;
  imageSizes?: string;
  year: string;
  featured?: boolean;
  technologies: string[];
  platforms: string[];
  role: string;
  duration: string;
  team: string;
  status: string;
  webURL: string;
  storeUrl: string;
  repoUrl: string;
  demoUrl: string;
  metrics: ProjectMetric[];
  screenshots: string[];
  links: ProjectLink[];
}

const rawProjects: Omit<Project, 'order'>[] = [
  {
    slug: 'quranAlBarkah',
    title: 'Quran Al Barkah',
    category: 'Mobile App',
    image: '/hansfolio/assets/images/projects/quran_al_barkah.webp',
    year: '2024',
    featured: true,
    technologies: ['Flutter', 'Android'],
    platforms: ['Android'],
    role: 'TBD',
    duration: 'TBD',
    team: 'TBD',
    status: 'TBD',
    webURL:
      'https://play.google.com/store/apps/details?id=com.gridiyansapps.quran_al_barkah&pcampaignid=web_share',
    storeUrl:
      'https://play.google.com/store/apps/details?id=com.gridiyansapps.quran_al_barkah&pcampaignid=web_share',
    repoUrl: 'TBD',
    demoUrl: 'TBD',
    metrics: [{ label: 'TBD', value: 'TBD' }],
    screenshots: [],
    links: [
      {
        type: 'googlePlay',
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.gridiyansapps.quran_al_barkah&pcampaignid=web_share',
      },
    ],
  },
  {
    slug: 'aeslineDisplay',
    title: 'AESLINE DISPLAY',
    category: 'Mobile App',
    image: '/hansfolio/assets/images/projects/aesline.webp',
    year: '2025',
    technologies: ['Flutter', 'Android TV', 'Google TV'],
    platforms: ['Android TV', 'Google TV'],
    role: 'TBD',
    duration: 'TBD',
    team: 'TBD',
    status: 'TBD',
    webURL:
      'https://play.google.com/store/apps/details?id=io.aestech.aesline&pcampaignid=web_share',
    storeUrl:
      'https://play.google.com/store/apps/details?id=io.aestech.aesline&pcampaignid=web_share',
    repoUrl: 'TBD',
    demoUrl: 'TBD',
    metrics: [{ label: 'TBD', value: 'TBD' }],
    screenshots: [],
    links: [
      {
        type: 'googlePlay',
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=io.aestech.aesline&pcampaignid=web_share',
      },
    ],
  },
  {
    slug: 'qrGuestBook',
    title: 'QR Guest Book',
    category: 'Mobile App',
    image: '/hansfolio/assets/images/projects/qr_guest_book.webp',
    year: '2024',
    technologies: ['Flutter', 'Android'],
    platforms: ['Android'],
    role: 'TBD',
    duration: 'TBD',
    team: 'TBD',
    status: 'TBD',
    webURL: '',
    storeUrl: 'TBD',
    repoUrl: 'TBD',
    demoUrl: 'TBD',
    metrics: [{ label: 'TBD', value: 'TBD' }],
    screenshots: [],
    links: [],
  },
  {
    slug: 'beningsApp',
    title: 'Benings App',
    category: 'Mobile App',
    image: '/hansfolio/assets/images/projects/benings_app.webp',
    year: '2024',
    technologies: ['Flutter', 'Android', 'iOS'],
    platforms: ['Android', 'iOS'],
    role: 'TBD',
    duration: 'TBD',
    team: 'TBD',
    status: 'TBD',
    webURL: '',
    storeUrl: 'TBD',
    repoUrl: 'TBD',
    demoUrl: 'TBD',
    metrics: [{ label: 'TBD', value: 'TBD' }],
    screenshots: [],
    links: [],
  },
  {
    slug: 'aestechCustomer',
    title: 'Aestech Customer App',
    category: 'Mobile App',
    image: '/hansfolio/assets/images/projects/aestech.webp',
    year: '2025',
    technologies: ['Flutter', 'Android', 'iOS'],
    platforms: ['Android', 'iOS'],
    role: 'TBD',
    duration: 'TBD',
    team: 'TBD',
    status: 'TBD',
    webURL: '',
    storeUrl: 'TBD',
    repoUrl: 'TBD',
    demoUrl: 'TBD',
    metrics: [{ label: 'TBD', value: 'TBD' }],
    screenshots: [],
    links: [],
  },
];

export const projectsData: Project[] = rawProjects.map((item, index) => ({
  ...item,
  order: index,
}));

export const getProjectImageSrcset = (
  imagePath: string,
  explicitSrcSet?: string,
): string => {
  if (explicitSrcSet) return explicitSrcSet;
  if (!imagePath.includes('/assets/images/projects/') || !imagePath.endsWith('.webp')) {
    return '';
  }
  const base = imagePath.slice(0, -'.webp'.length);
  return `${base}_800.webp 800w, ${base}_1200.webp 1200w`;
};

export const getProjectLinks = (project: Project): ProjectLink[] => {
  const validLinks = (project.links ?? []).filter(
    (link) => link.url && link.url !== 'TBD',
  );
  if (validLinks.length > 0) return validLinks;
  if (project.webURL && project.webURL !== 'TBD') {
    return [
      {
        type: 'googlePlay',
        label: 'Google Play',
        url: project.webURL,
      },
    ];
  }
  return [];
};

export const getProjectCategories = (list: Project[]): string[] => {
  return Array.from(new Set(list.map((p) => p.category).filter(Boolean)));
};
