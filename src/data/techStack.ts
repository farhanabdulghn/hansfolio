export interface TechItem {
  slug: string;
  name: string;
  color: string;
}

export const techStackData: TechItem[] = [
  { slug: 'typescript', name: 'TypeScript', color: '#3178C6' },
  { slug: 'golang', name: 'Golang', color: '#00ADD8' },
  { slug: 'docker', name: 'Docker', color: '#2496ED' },
  { slug: 'graphql', name: 'GraphQL', color: '#E10098' },
  { slug: 'githubActions', name: 'CI/CD (GitHub Actions)', color: '#6E7681' },
  { slug: 'claudeCode', name: 'Claude Code / AI-Assisted Dev', color: '#F97316' },
];
