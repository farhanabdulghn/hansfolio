export interface Certificate {
  id: string;
  issuer: string;
  logo: string;
  credentialUrl: string;
  slug: string;
  sortDate: string;
  issuedDate: string;
  expiryDate: string;
  skills: string[];
  thumbnail: string;
}

const logoBase = '/hansfolio/assets/icons';

export const certificatesData: Certificate[] = [
  {
    id: 'f886ce0f-69f8-48ad-ae2f-de3e2498aaea',
    issuer: 'Aestech',
    logo: `${logoBase}/companies/aestech.webp`,
    credentialUrl:
      'https://cert.aestech.co.id/f886ce0f-69f8-48ad-ae2f-de3e2498aaea?sig=CsuIZTFUpbR2-QtYorISscv5fL0XpgPRB1MS51sO55c',
    slug: 'engineeringAward',
    sortDate: '2026-07-04',
    issuedDate: '2026-07',
    expiryDate: '',
    skills: ['Mobile Development', 'Flutter', 'Software Engineering'],
    thumbnail: '',
  },
  {
    id: '7cebc2f7-1a70c0-dcf4-56-08ae66c0bb3f',
    issuer: 'tixu.ai',
    logo: '',
    credentialUrl:
      'https://tixu.ai/certificate/7cebc2f7-1a70c0-dcf4-56-08ae66c0bb3f',
    slug: 'claudeVibeCoding',
    sortDate: '2026-07-03',
    issuedDate: '2026-07',
    expiryDate: '',
    skills: ['AI-Assisted Development', 'Claude AI', 'Prompt Engineering'],
    thumbnail: '',
  },
  {
    id: '53cd0974-1a70c0-de5e-55-b398aa46cdbf',
    issuer: 'tixu.ai',
    logo: '',
    credentialUrl:
      'https://tixu.ai/certificate/53cd0974-1a70c0-de5e-55-b398aa46cdbf',
    slug: 'claudeAdvancedWorkflows',
    sortDate: '2026-07-02',
    issuedDate: '2026-07',
    expiryDate: '',
    skills: ['AI Workflows', 'Claude AI', 'Automation', 'Prompt Engineering'],
    thumbnail: '',
  },
  {
    id: '5ce75fbc-1a70c0-fad3-50-c4a69d0a2645',
    issuer: 'tixu.ai',
    logo: '',
    credentialUrl:
      'https://tixu.ai/certificate/5ce75fbc-1a70c0-fad3-50-c4a69d0a2645',
    slug: 'claudeCertification',
    sortDate: '2026-07-01',
    issuedDate: '2026-07',
    expiryDate: '',
    skills: ['Claude AI', 'AI Tools', 'Prompt Engineering'],
    thumbnail: '',
  },
];
