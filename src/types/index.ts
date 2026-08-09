export interface Skill {
  name: string;
  level: number; // 0-100
  icon: string;
}

export interface SkillGroup {
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & Technologies' | 'AI';
  label: string;
  skills: Skill[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  categories: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  year: string;
  detail?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}
