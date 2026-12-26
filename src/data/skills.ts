export type SkillIconSlug = 'dart' | 'flutter' | 'vue' | 'html' | 'js' | 'php' | 'code';

export interface SkillItem {
  name: string;
  icon: SkillIconSlug;
  color: string;
}

export interface SkillGroup {
  categoryKey: 'languages' | 'frameworks' | 'tools';
  items: SkillItem[];
}

export const skillGroupsData: SkillGroup[] = [
  {
    categoryKey: 'languages',
    items: [
      { name: 'Dart', icon: 'dart', color: '#0175C2' },
      { name: 'JavaScript', icon: 'js', color: '#EAB308' },
      { name: 'HTML & CSS', icon: 'html', color: '#E34F26' },
      { name: 'PHP', icon: 'php', color: '#777BB4' },
    ],
  },
  {
    categoryKey: 'frameworks',
    items: [
      { name: 'Flutter', icon: 'flutter', color: '#02569B' },
      { name: 'Vue.js', icon: 'vue', color: '#41B883' },
      { name: 'Riverpod & BLoC', icon: 'code', color: '#8B5CF6' },
      { name: 'Clean Architecture', icon: 'code', color: '#F97316' },
    ],
  },
  {
    categoryKey: 'tools',
    items: [
      { name: 'REST API', icon: 'code', color: '#06B6D4' },
      { name: 'Firebase', icon: 'code', color: '#F59E0B' },
      { name: 'Git & GitHub', icon: 'code', color: '#EC4899' },
      { name: 'Android / Google TV', icon: 'code', color: '#10B981' },
    ],
  },
];
