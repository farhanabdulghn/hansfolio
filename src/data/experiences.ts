export type EmploymentType = 'Full-time' | 'Contract' | 'Intern' | 'TBD';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface Experience {
  slug: string;
  company: string;
  logo?: string;
  url?: string;
  type: EmploymentType;
  location: string;
  role: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  technologies: string[];
}

const logoBase = '/hansfolio/assets/icons/companies';
const linkedinBase = 'https://www.linkedin.com/company';

export const experiencesData: Experience[] = [
  {
    slug: 'mcn',
    company: 'PT Mitra Cerdas Nusantara',
    logo: `${logoBase}/mcn.webp`,
    url: `${linkedinBase}/pt-m-c-n/`,
    type: 'TBD',
    location: 'TBD',
    role: { en: 'Mobile Developer', id: 'Mobile Developer' },
    period: { en: 'Nov 2026 - Present', id: 'Nov 2026 - Sekarang' },
    summary: { en: 'TBD', id: 'TBD' },
    highlights: { en: ['TBD'], id: ['TBD'] },
    technologies: ['TBD'],
  },
  {
    slug: 'kabayan',
    company: 'Kabayan Consulting',
    logo: `${logoBase}/kabayan.webp`,
    url: `${linkedinBase}/kabayan-consulting/`,
    type: 'TBD',
    location: 'TBD',
    role: { en: 'Mobile Developer', id: 'Mobile Developer' },
    period: { en: 'Aug 2026 - Nov 2026', id: 'Agu 2026 - Nov 2026' },
    summary: { en: 'TBD', id: 'TBD' },
    highlights: { en: ['TBD'], id: ['TBD'] },
    technologies: ['TBD'],
  },
  {
    slug: 'aestech',
    company: 'PT. Aesthetic Teknologi Indonesia',
    logo: `${logoBase}/aestech.webp`,
    url: `${linkedinBase}/aestech-official/`,
    type: 'TBD',
    location: 'TBD',
    role: { en: 'Mobile Developer', id: 'Mobile Developer' },
    period: { en: 'Aug 2023 - Jul 2026', id: 'Agu 2023 - Jul 2026' },
    summary: { en: 'TBD', id: 'TBD' },
    highlights: { en: ['TBD'], id: ['TBD'] },
    technologies: ['TBD'],
  },
  {
    slug: 'konsulin',
    company: 'PT. Ruang Konsul Indonesia',
    logo: `${logoBase}/konsulin.webp`,
    url: `${linkedinBase}/pt-ruang-konsul-indonesia/`,
    type: 'TBD',
    location: 'TBD',
    role: { en: 'Mobile Developer', id: 'Mobile Developer' },
    period: { en: 'Jan 2023 - Aug 2023', id: 'Jan 2023 - Agu 2023' },
    summary: { en: 'TBD', id: 'TBD' },
    highlights: { en: ['TBD'], id: ['TBD'] },
    technologies: ['TBD'],
  },
  {
    slug: 'bigio',
    company: 'PT. Bejana Investidata Globalindo',
    logo: `${logoBase}/bigio.webp`,
    url: `${linkedinBase}/bejanainovasi/`,
    type: 'Intern',
    location: 'TBD',
    role: { en: 'Full-stack Developer Intern', id: 'Full-stack Developer Intern' },
    period: { en: 'Aug 2022 - Dec 2022', id: 'Agu 2022 - Des 2022' },
    summary: { en: 'TBD', id: 'TBD' },
    highlights: { en: ['TBD'], id: ['TBD'] },
    technologies: ['TBD'],
  },
];

export const getLocalizedText = (field: LocalizedText, locale: string): string => {
  return locale === 'id' ? field.id || field.en : field.en;
};

export const getLocalizedList = (field: LocalizedList, locale: string): string[] => {
  const list = locale === 'id' ? field.id : field.en;
  return (list.length ? list : field.en).filter((item) => item && item !== 'TBD');
};

export const getCompanyInitials = (company: string): string =>
  company
    .replace(/^PT\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
