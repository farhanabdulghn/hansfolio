export interface EducationItem {
  school: string;
  title: { en: string; id: string };
  years: { en: string; id: string };
}

export const educationData: EducationItem[] = [
  {
    school: 'Politeknik LP3I',
    title: {
      en: 'D3 - Information Management',
      id: 'D3 - Manajemen Informatika',
    },
    years: {
      en: 'Aug 2020 - Dec 2023',
      id: 'Agu 2020 - Des 2023',
    },
  },
];
