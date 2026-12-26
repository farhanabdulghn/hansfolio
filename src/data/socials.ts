export type SocialIconName =
  | 'email'
  | 'github'
  | 'google-developers'
  | 'whatsapp'
  | 'linkedin'
  | 'instagram'
  | 'facebook'
  | 'x';

export interface SocialChannel {
  id: SocialIconName;
  label: string;
  handle: string;
  url: string;
  showInHero?: boolean;
  showInFooter?: boolean;
  showInContact?: boolean;
}

export const CONTACT_EMAIL = 'abgfarhan18@gmail.com';
export const GMAIL_COMPOSE_BASE = 'https://mail.google.com/mail/?view=cm&fs=1';

export const buildGmailUrl = ({
  to = CONTACT_EMAIL,
  subject = '',
  body = '',
}: {
  to?: string;
  subject?: string;
  body?: string;
}): string => {
  const params = new URLSearchParams({ to, su: subject, body });
  return `${GMAIL_COMPOSE_BASE}&${params.toString()}`;
};

export const socialChannels: SocialChannel[] = [
  {
    id: 'email',
    label: 'Email',
    handle: CONTACT_EMAIL,
    url: buildGmailUrl({ to: CONTACT_EMAIL }),
    showInHero: true,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'farhanabdulghn',
    url: 'https://github.com/farhanabdulghn',
    showInHero: true,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'google-developers',
    label: 'Google Dev',
    handle: 'farhanabdulghn',
    url: 'https://g.dev/farhanabdulghn',
    showInHero: true,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+6285117115655',
    url: 'https://wa.me/+6285117115655',
    showInHero: true,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'farhanabdulghn',
    url: 'https://www.linkedin.com/in/farhanabdulghn/',
    showInHero: true,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@farhanabdulghn',
    url: 'https://www.instagram.com/farhanabdulghn',
    showInContact: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'farhan.a.ghani.90',
    url: 'https://www.facebook.com/farhan.a.ghani.90',
    showInContact: true,
  },
  {
    id: 'x',
    label: 'X',
    handle: 'Farhan180202',
    url: 'https://x.com/Farhan180202',
    showInContact: true,
  },
];

export const heroSocials = socialChannels.filter((s) => s.showInHero);
export const footerSocials = socialChannels.filter((s) => s.showInFooter);
export const contactSocials = socialChannels.filter((s) => s.showInContact);
