import pdfMake from 'pdfmake/build/pdfmake';
import vfs from 'pdfmake/build/vfs_fonts';
import type {
  Content,
  TDocumentDefinitions,
  UnorderedListElement,
} from 'pdfmake/interfaces';

import { certificatesData } from '@/data/certificates';
import { educationData } from '@/data/education';
import {
  experiencesData,
  getLocalizedList,
  getLocalizedText,
} from '@/data/experiences';
import { projectsData } from '@/data/projects';
import { projectContent } from '@/data/projectContent';
import {
  resumeAbout,
  resumeEducationExtras,
  resumeExperienceContent,
  resumeMeta,
  resumeSectionLabels,
  resumeSoftSkills,
  type ResumeLocale,
} from '@/data/resume';
import { skillGroupsData } from '@/data/skills';
import { socialChannels } from '@/data/socials';
import { techStackData } from '@/data/techStack';
import enLocale from '@/locales/en.json';
import idLocale from '@/locales/id.json';

const locales: Record<ResumeLocale, any> = { en: enLocale, id: idLocale };

const pick = (field: { en: string; id: string }, locale: ResumeLocale): string =>
  locale === 'id' ? field.id || field.en : field.en;

const isFilled = (value?: string): boolean =>
  Boolean(value && value.trim() && value !== 'TBD');

const social = (id: string) => socialChannels.find((s) => s.id === id);

const toEnDashRange = (value: string): string => value.replace(/\s+-\s+/g, ' – ');

const formatPeriod = (value: string): string => ` ( ${toEnDashRange(value)} )`;

const pdfFontsRegistered = { current: false };
const ensureFonts = (): void => {
  if (pdfFontsRegistered.current) return;
  pdfMake.addVirtualFileSystem(vfs);
  pdfFontsRegistered.current = true;
};

const CONTENT_WIDTH = 499; // A4 (595.28pt) - pageMargins left/right (48+48)

const sectionTitle = (label: string): Content[] => [
  {
    text: label.toUpperCase(),
    style: 'section',
  },
  {
    canvas: [
      {
        type: 'line',
        x1: 0,
        y1: 0,
        x2: CONTENT_WIDTH,
        y2: 0,
        lineWidth: 0.8,
        lineColor: '#e2e8f0',
      },
    ],
    margin: [0, -2, 0, 8],
  },
];

const bullets = (
  items: Content[],
  margin?: [number, number, number, number],
): Content => ({
  ul: items as UnorderedListElement[],
  style: 'bullet',
  ...(margin ? { margin } : {}),
});

const buildHeader = (locale: ResumeLocale): Content[] => {
  const contactParts = [
    pick(resumeMeta.location, locale),
    `Email: ${social('email')?.handle ?? ''}`,
    `WhatsApp: ${social('whatsapp')?.handle ?? ''}`,
    `GitHub: @${social('github')?.handle ?? ''}`,
    `LinkedIn: ${social('linkedin')?.url ?? ''}`,
    `Portfolio: ${resumeMeta.siteUrl.replace('https://', '')}`,
  ].filter(Boolean);

  return [
    {
      canvas: [
        { type: 'rect', x: 0, y: 0, w: CONTENT_WIDTH, h: 4, color: '#f97316' },
      ],
      margin: [0, 0, 0, 12],
    },
    { text: 'FARHAN ABDUL GHANI', style: 'name' },
    { text: pick(resumeMeta.jobTitle, locale), style: 'tagline' },
    { text: contactParts.join(' | '), style: 'contact' },
  ];
};

const buildAbout = (locale: ResumeLocale): Content[] => [
  ...sectionTitle(pick(resumeSectionLabels.about, locale)),
  { text: pick(resumeAbout, locale), style: 'body' },
];

const buildExperience = (locale: ResumeLocale): Content[] => {
  const content: Content[] = [
    ...sectionTitle(pick(resumeSectionLabels.experience, locale)),
  ];

  for (const exp of experiencesData) {
    const role = getLocalizedText(exp.role, locale);
    const period = getLocalizedText(exp.period, locale);
    const summary = getLocalizedText(exp.summary, locale);
    if (!isFilled(exp.company) || !isFilled(role)) continue;

    const roleText =
      exp.type !== 'TBD' && !role.toLowerCase().includes(exp.type.toLowerCase())
        ? `${exp.type} ${role}`
        : role;
    const roleLine = isFilled(period) ? `${roleText}${formatPeriod(period)}` : roleText;

    const siteBullets = getLocalizedList(exp.highlights, locale);
    const fallbackBullets = (resumeExperienceContent[exp.slug]?.bullets ?? [])
      .map((b) => pick(b, locale))
      .filter((b) => isFilled(b));
    const items = siteBullets.length ? siteBullets : fallbackBullets;

    content.push({
      text: [
        { text: exp.company, bold: true },
        ...(isFilled(exp.location) ? [{ text: ` — ${exp.location}` }] : []),
      ],
      style: 'body',
      margin: [0, 8, 0, 0],
    });
    content.push({ text: roleLine, style: 'jobMeta' });
    if (isFilled(summary)) {
      content.push({ text: summary, style: 'body', margin: [0, 2, 0, 0] });
    }
    if (items.length) {
      content.push(bullets(items, [0, 2, 0, 8]));
    }
  }

  return content;
};

const buildProjects = (locale: ResumeLocale): Content[] => {
  const items = [...projectsData]
    .sort((a, b) => a.order - b.order)
    .map((project) => {
      const content = projectContent[project.slug]?.[locale] ??
        projectContent[project.slug]?.en;
      if (!isFilled(project.title) || !isFilled(content?.description)) return null;

      const mentionsPlayStore = /google play/i.test(content.description);
      const playNote =
        !mentionsPlayStore &&
        isFilled(project.storeUrl) &&
        project.storeUrl.includes('play.google.com')
          ? ` ${pick(resumeSectionLabels.publishedOnGooglePlay, locale)}`
          : '';

      return [
        { text: `${project.title} — `, bold: true },
        { text: `${content.description}${playNote}` },
      ];
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return [
    ...sectionTitle(pick(resumeSectionLabels.projects, locale)),
    bullets(items, [0, 0, 0, 8]),
  ];
};

const buildEducation = (locale: ResumeLocale): Content[] => {
  const content: Content[] = [
    ...sectionTitle(pick(resumeSectionLabels.education, locale)),
  ];

  for (const edu of educationData) {
    const title = pick(edu.title, locale);
    const years = pick(edu.years, locale);
    if (!isFilled(edu.school) || !isFilled(title)) continue;

    content.push({
      text: [
        { text: edu.school, bold: true },
        ...(isFilled(years) ? [{ text: formatPeriod(years) }] : []),
      ],
      style: 'body',
      margin: [0, 6, 0, 0],
    });
    content.push({ text: title, style: 'body', margin: [0, 0, 0, 4] });
  }

  for (const extra of resumeEducationExtras) {
    const items = extra.bullets
      .map((b) => pick(b, locale))
      .filter((b) => isFilled(b));
    const period = pick(extra.period, locale);

    content.push(
      {
        text: [
          { text: pick(extra.title, locale), bold: true },
          ...(isFilled(period) ? [{ text: formatPeriod(period) }] : []),
        ],
        style: 'body',
        margin: [14, 4, 0, 0],
      },
      { text: pick(extra.role, locale), style: 'body', margin: [14, 0, 0, 0] },
    );
    if (items.length) {
      content.push(bullets(items, [14, 2, 0, 8]));
    }
  }

  return content;
};

const buildSkills = (locale: ResumeLocale): Content[] => {
  const catLabels =
    locales[locale].experienceAndSkillSection?.skillCategories ?? {};

  const technicalItems = skillGroupsData.map((group) => {
    const label =
      catLabels[group.categoryKey] ??
      group.categoryKey.charAt(0).toUpperCase() + group.categoryKey.slice(1);
    const names = group.items.map((item) => item.name);
    if (group.categoryKey === 'tools') {
      names.push(...techStackData.map((t) => t.name));
    }
    return `${label}: ${names.join(', ')}`;
  });

  const softItems = resumeSoftSkills.map((s) => pick(s, locale));

  return [
    ...sectionTitle(pick(resumeSectionLabels.skills, locale)),
    { text: `${pick(resumeSectionLabels.technicalSkills, locale)}:`, style: 'subhead' },
    bullets(technicalItems, [0, 0, 0, 6]),
    { text: '', margin: [0, 4, 0, 0] },
    { text: `${pick(resumeSectionLabels.softSkills, locale)}:`, style: 'subhead' },
    bullets([softItems.join(', ')], [0, 0, 0, 8]),
  ];
};

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const formatMonthYear = (ym: string): string => {
  const [y, m] = ym.split('-');
  const mi = Number(m) - 1;
  return mi >= 0 && mi < 12 ? `${MONTHS[mi]} ${y}` : ym;
};

const buildCertifications = (locale: ResumeLocale): Content[] => {
  const certTitles = locales[locale].certificateSection?.certificates ?? {};

  const items = [...certificatesData]
    .sort((a, b) => b.sortDate.localeCompare(a.sortDate))
    .map((cert) => {
      const localized = certTitles[cert.slug];
      const title = localized?.title ?? cert.issuer;
      const date =
        localized?.issueDate && localized.issueDate !== 'TBD'
          ? localized.issueDate
          : formatMonthYear(cert.issuedDate);
      if (!isFilled(title)) return null;
      return `${title} — ${cert.issuer} ( ${date} )`;
    })
    .filter((item): item is string => item !== null);

  return [
    ...sectionTitle(pick(resumeSectionLabels.certifications, locale)),
    bullets(items, [0, 0, 0, 0]),
  ];
};

const buildDocument = (locale: ResumeLocale): TDocumentDefinitions => ({
  pageSize: 'A4',
  pageMargins: [48, 56, 48, 64],
  footer: (current: number, total: number): Content => ({
    columns: [
      { text: 'Farhan Abdul Ghani', fontSize: 8, color: '#94a3b8' },
      {
        text: `${current} / ${total}`,
        alignment: 'right',
        fontSize: 8,
        color: '#94a3b8',
      },
    ],
    margin: [48, 0, 48, 24],
  }),
  defaultStyle: {
    font: 'Roboto',
    fontSize: 10,
    lineHeight: 1.15,
    color: '#1e293b',
  },
  styles: {
    name: {
      fontSize: 20,
      bold: true,
      color: '#0f172a',
      characterSpacing: 1,
      margin: [0, 0, 0, 2],
    },
    tagline: {
      fontSize: 11,
      bold: true,
      color: '#ea580c',
      margin: [0, 0, 0, 2],
    },
    contact: { fontSize: 9, color: '#475569', margin: [0, 4, 0, 14] },
    section: {
      fontSize: 11,
      bold: true,
      color: '#0f172a',
      characterSpacing: 1,
      margin: [0, 2, 0, 0],
    },
    body: { fontSize: 10, color: '#1e293b' },
    jobMeta: { fontSize: 10, color: '#475569', margin: [0, 0, 0, 3] },
    subhead: {
      fontSize: 10,
      bold: true,
      color: '#0f172a',
      margin: [0, 6, 0, 2],
    },
    bullet: { fontSize: 10, color: '#1e293b' },
  },
  content: [
    ...buildHeader(locale),
    ...buildAbout(locale),
    ...buildExperience(locale),
    ...buildProjects(locale),
    ...buildEducation(locale),
    ...buildSkills(locale),
    ...buildCertifications(locale),
  ],
});

export const resumeFileName = (locale: ResumeLocale): string =>
  locale === 'id'
    ? 'Resume_Farhan_Abdul_Ghani_ID.pdf'
    : 'Resume_Farhan_Abdul_Ghani.pdf';

export const getResumePdfBlob = (locale: ResumeLocale): Promise<Blob> => {
  ensureFonts();
  return pdfMake.createPdf(buildDocument(locale)).getBlob();
};

export const getResumePdfObjectUrl = async (
  locale: ResumeLocale,
): Promise<string> => URL.createObjectURL(await getResumePdfBlob(locale));

export const downloadResumePdf = async (locale: ResumeLocale): Promise<void> => {
  ensureFonts();
  await pdfMake
    .createPdf(buildDocument(locale))
    .download(resumeFileName(locale));
};
