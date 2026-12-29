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
  location: 'Bandung, Indonesia',
  timezone: 'WIB (UTC+7)',
  availability: 'Open to work',
  responseTime: 'Within 24 hours',
  spokenLanguages: ['Indonesian', 'English'],
  careerStartYear: 2022,
  careerStartMonthIndex: 8,
  ctaTarget: '#contact',
  avatarImage: '/assets/images/top_picture.webp',
};

export const isProfileFieldFilled = (value?: string): boolean =>
  Boolean(value && value !== 'TBD');
