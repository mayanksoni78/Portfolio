import { StaticImageData } from 'next/image';

export interface PersonalInfo {
  name: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  resumeUrl: string;
  location: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface ProjectFeatureGroup {
  title: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  secondaryDescription?: string;
  featured?: boolean;
  badgeLabel?: string;
  featureGroups?: ProjectFeatureGroup[];
  techStack: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string | StaticImageData;
}

export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'ai-ml'
  | 'tools'
  | 'core-cs';

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategoryGroup {
  id: SkillCategoryId;
  title: string;
  skills: SkillItem[];
}

export interface Skill {
  name: string;
  category: 'language' | 'frontend' | 'backend' | 'database' | 'ai-ml' | 'tool' | 'core-cs';
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  grade: string;
  description?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  stat?: string;
  badge?: string;
  year?: string;
  highlight?: boolean;
  iconType: 'trophy' | 'code';
  certificateUrl?: string;
}

export interface CodeforcesStats {
  username: string;
  profileUrl: string;
  currentRating: number | null;
  peakRating: number | null;
  currentRank: string;
  uniqueProblemsSolved: number;
  fetchedAt: string;
  source: 'live' | 'cache' | 'stale';
}

export interface CodeChefStats {
  username: string;
  profileUrl: string;
  currentRating: number | null;
  peakRating: number | null;
  starRating: string | null;
  uniqueProblemsSolved: number;
  fetchedAt: string;
  source: 'live' | 'cache' | 'stale';
}

export interface GeeksforGeeksStats {
  username: string;
  profileUrl: string;
  uniqueProblemsSolved: number;
  fetchedAt: string;
  source: 'live' | 'cache' | 'stale';
}

export interface LeetCodeDifficultyBreakdown {
  total: number;
  easy: number;
  medium: number;
  hard: number;
}

export interface LeetCodeStats {
  username: string;
  profileUrl: string;
  acceptedProblems: LeetCodeDifficultyBreakdown;
  acceptedSubmissions: number;
  uniqueAttemptedProblems: number;
  totalSubmissions: number;
  contestRating: number | null;
  peakContestRating: number | null;
  contestGlobalRanking: number | null;
  totalContestParticipants: number | null;
  topPercentage: number | null;
  contestsAttended: number | null;
  profileRanking: number | null;
  fetchedAt: string;
  source: 'live' | 'cache' | 'fallback';
}

export interface ResearchPublication {
  id: string;
  title: string;
  authors: string[];
  highlightAuthor?: string;
  description: string[];
  arxivId: string;
  subjectLine: string;
  submissionDate: string;
  repository: string;
  category: string;
  version: string;
  status: 'arXiv Preprint';
  paperUrl: string;
  pdfUrl: string;
  liveDemoUrl?: string;
  htmlUrl?: string;
  clarificationNote: string;
}

export interface NavItem {
  label: string;
  href: string;
}
