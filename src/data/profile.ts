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
  ctaTarget: '#contact',
  avatarImage: '/assets/images/top_picture.webp',
};

export const isProfileFieldFilled = (value?: string): boolean =>
  Boolean(value && value !== 'TBD');
