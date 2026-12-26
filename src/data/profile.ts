import { CONTACT_EMAIL } from './socials';

export interface ProfileData {
  name: string;
  firstName: string;
  email: string;
  location: string;
  timezone: string;
  availability: string;
  responseTime: string;
  spokenLanguages: string[];
  careerStartYear: number;
  careerStartMonthIndex: number; // 0-indexed (8 = September)
  resumeFile: string;
  resumeFliplinkUrl: string;
  ctaTarget: string;
  avatarImage: string;
}

export const profileData: ProfileData = {
  name: 'Farhan Abdul Ghani',
  firstName: 'Farhan',
  email: CONTACT_EMAIL,
  location: 'TBD',
  timezone: 'TBD',
  availability: 'TBD',
  responseTime: 'TBD',
  spokenLanguages: ['TBD'],
  careerStartYear: 2022,
  careerStartMonthIndex: 8,
  resumeFile: 'Resume_Farhan_Abdul_Ghani.pdf',
  resumeFliplinkUrl: 'https://go.fliplink.me/view/048C2B19-37F4-4579-B60A-EF8D695EA2E5',
  ctaTarget: '#contact',
  avatarImage: '/assets/images/top_picture.webp',
};

export const isProfileFieldFilled = (value?: string): boolean =>
  Boolean(value && value !== 'TBD');
