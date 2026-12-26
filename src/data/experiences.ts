export type EmploymentType = 'Full-time' | 'Contract' | 'Intern' | 'TBD';

export interface Experience {
  roleKey: string;
  company: string;
  logoSlug: string;
  logo: string;
  url: string;
  type: EmploymentType;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

interface BuildExperienceParams {
  roleKey: string;
  company: string;
  logoSlug: string;
  linkedinSlug: string;
  type?: EmploymentType;
  location?: string;
  summary?: string;
  highlights?: string[];
  technologies?: string[];
}

const logoBase = '/hansfolio/assets/icons/companies';
const linkedinBase = 'https://www.linkedin.com/company';

const buildExperience = ({
  roleKey,
  company,
  logoSlug,
  linkedinSlug,
  type = 'TBD',
  location = 'TBD',
  summary = 'TBD',
  highlights = ['TBD'],
  technologies = ['TBD'],
}: BuildExperienceParams): Experience => ({
  roleKey,
  company,
  logoSlug,
  logo: `${logoBase}/${logoSlug}.webp`,
  url: `${linkedinBase}/${linkedinSlug}/`,
  type,
  location,
  summary,
  highlights,
  technologies,
});

export const experiencesData: Experience[] = [
  buildExperience({
    roleKey: 'mobileDeveloper',
    company: 'PT Mitra Cerdas Nusantara',
    logoSlug: 'mcn',
    linkedinSlug: 'pt-m-c-n',
  }),
  buildExperience({
    roleKey: 'mobileDeveloper',
    company: 'Kabayan Consulting',
    logoSlug: 'kabayan',
    linkedinSlug: 'kabayan-consulting',
  }),
  buildExperience({
    roleKey: 'mobileDeveloper',
    company: 'PT. Aesthetic Teknologi Indonesia',
    logoSlug: 'aestech',
    linkedinSlug: 'aestech-official',
  }),
  buildExperience({
    roleKey: 'mobileDeveloper',
    company: 'PT. Ruang Konsul Indonesia',
    logoSlug: 'konsulin',
    linkedinSlug: 'pt-ruang-konsul-indonesia',
  }),
  buildExperience({
    roleKey: 'fullstackDeveloperIntern',
    company: 'PT. Bejana Investidata Globalindo',
    logoSlug: 'bigio',
    linkedinSlug: 'bejanainovasi',
    type: 'Intern',
  }),
];
