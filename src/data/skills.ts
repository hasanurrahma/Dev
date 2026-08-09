import { SkillGroup } from '@/types';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    label: 'Frontend',
    skills: [
      { name: 'Angular', level: 92, icon: 'angular' },
      { name: 'React.js', level: 88, icon: 'react' },
      { name: 'TypeScript', level: 90, icon: 'typescript' },
      { name: 'JavaScript', level: 90, icon: 'javascript' },
      { name: 'HTML5', level: 95, icon: 'html' },
      { name: 'CSS3', level: 92, icon: 'css' },
      { name: 'Bootstrap', level: 88, icon: 'bootstrap' },
    ],
  },
  {
    category: 'Backend',
    label: 'Backend',
    skills: [
      { name: 'Node.js', level: 88, icon: 'node' },
      { name: 'Express.js', level: 86, icon: 'express' },
      { name: 'REST APIs', level: 90, icon: 'api' },
    ],
  },
  {
    category: 'Database',
    label: 'Database',
    skills: [
      { name: 'MongoDB', level: 87, icon: 'mongodb' },
      { name: 'Firebase', level: 82, icon: 'firebase' },
    ],
  },
  {
    category: 'AI',
    label: 'AI',
    skills: [
      { name: 'OpenAI API', level: 82, icon: 'spark' },
      { name: 'Prompt Engineering', level: 80, icon: 'bot' },
      { name: 'LangChain', level: 72, icon: 'stack' },
      { name: 'AI Integrations', level: 78, icon: 'api' },
    ],
  },
  {
    category: 'Tools & Technologies',
    label: 'Tools & Technologies',
    skills: [
      { name: 'Git', level: 88, icon: 'git' },
      { name: 'Full-Stack Web Dev', level: 90, icon: 'stack' },
    ],
  },
];
