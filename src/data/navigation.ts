export type NavIconKey =
  | 'services'
  | 'about'
  | 'skills'
  | 'exploring'
  | 'projects'
  | 'certificates'
  | 'contact';

export interface NavItem {
  id: string;
  href: string;
  labelKey: string;
  kickerKey: string;
  keywords: string;
  iconKey: NavIconKey;
  showInNav: boolean;
  showInFooter: boolean;
}

export const navigationItems: NavItem[] = [
  {
    id: 'services',
    href: '#services',
    labelKey: 'navBar.service',
    kickerKey: 'serviceSection.kicker',
    keywords: 'services layanan mobile web',
    iconKey: 'services',
    showInNav: true,
    showInFooter: true,
  },
  {
    id: 'about',
    href: '#about',
    labelKey: 'navBar.aboutMe',
    kickerKey: 'aboutSection.kicker',
    keywords: 'about tentang education pendidikan bio',
    iconKey: 'about',
    showInNav: true,
    showInFooter: true,
  },
  {
    id: 'skills',
    href: '#skills',
    labelKey: 'navBar.skills',
    kickerKey: 'experienceAndSkillSection.kicker',
    keywords: 'skills keahlian experience pengalaman kerja timeline',
    iconKey: 'skills',
    showInNav: true,
    showInFooter: true,
  },
  {
    id: 'currently-learning',
    href: '#currently-learning',
    labelKey: 'techStackSection.title',
    kickerKey: 'techStackSection.kicker',
    keywords: 'exploring tech stack typescript golang docker graphql',
    iconKey: 'exploring',
    showInNav: false,
    showInFooter: false,
  },
  {
    id: 'projects',
    href: '#projects',
    labelKey: 'navBar.projects',
    kickerKey: 'latestProjectSection.kicker',
    keywords: 'projects proyek portfolio case study karya',
    iconKey: 'projects',
    showInNav: true,
    showInFooter: true,
  },
  {
    id: 'certificates',
    href: '#certificates',
    labelKey: 'navBar.certificates',
    kickerKey: 'certificateSection.kicker',
    keywords: 'certificates sertifikat credentials claude aestech',
    iconKey: 'certificates',
    showInNav: true,
    showInFooter: true,
  },
  {
    id: 'contact',
    href: '#contact',
    labelKey: 'navBar.contact',
    kickerKey: 'contactSection.kicker',
    keywords: 'contact kontak email whatsapp hire',
    iconKey: 'contact',
    showInNav: true,
    showInFooter: true,
  },
];

export const headerNavItems = navigationItems.filter((item) => item.showInNav);
export const footerNavItems = navigationItems.filter((item) => item.showInFooter);
