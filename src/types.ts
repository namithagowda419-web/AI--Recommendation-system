export interface Item {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  rating: number;
  difficulty: string;
  duration: string;
  provider: string;
  url: string;
}

export interface RecommendedItem extends Item {
  matchScore: number;
  matchedTags: string[];
  reason: string;
}

export type Category =
  | 'All'
  | 'Courses'
  | 'YouTube'
  | 'Books'
  | 'Documentation'
  | 'Repositories'
  | 'Practice'
  | 'Articles'
  | 'Tools'
  | 'Internships'
  | 'Hackathons'
  | 'Career';

export const CATEGORIES: Category[] = [
  'All',
  'Courses',
  'YouTube',
  'Books',
  'Documentation',
  'Repositories',
  'Practice',
  'Articles',
  'Tools',
  'Internships',
  'Hackathons',
  'Career',
];

export const INTEREST_CHIPS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Python',
  'JavaScript',
  'Java',
  'Web Development',
  'Data Science',
  'Cloud Computing',
  'Cyber Security',
  'Deep Learning',
  'React',
  'DevOps',
  'Blockchain',
  'Computer Vision',
  'NLP',
  'Full Stack',
  'Mobile Dev',
  'System Design',
];
