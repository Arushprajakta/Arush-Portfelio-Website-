export type ProjectCategory = 'all' | 'industrial' | 'embedded' | 'academic';

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bgClass: string;
  summary: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  tag: string;
  category: Exclude<ProjectCategory, 'all'>;
  bgClass: string;
  short: string;
  points: string[];
}

export interface SkillGroup {
  title: string;
  bgClass: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  score: string;
  period: string;
}

export interface HighlightItem {
  title: string;
  bgClass: string;
  text: string;
}

export interface FilterOption {
  id: ProjectCategory;
  label: string;
}
