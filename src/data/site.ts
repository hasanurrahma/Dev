import {
  ExperienceItem,
  EducationItem,
  ServiceItem,
  SocialLink,
} from '@/types';

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Full Stack Developer',
    company: 'Cabto (INVEIT INFOTECH PVT LTD)',
    duration: 'Nov 2024 — Present',
    location: 'Bengaluru, India',
    responsibilities: [
      'Lead front-end development for production ride-booking and fleet-operations platforms (Cabto & Veho console).',
      'Build responsive, data-dense admin dashboards and customer-facing booking flows.',
      'Design reusable components and integrate them with REST APIs.',
      'Develop backend services and messaging-automation features with Node.js, Express and MongoDB.',
    ],
    technologies: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    role: 'Software Developer Intern',
    company: 'Cabto (INVEIT INFOTECH PVT LTD)',
    duration: 'Nov 2023 — Nov 2024',
    location: 'Bengaluru, India',
    responsibilities: [
      'Implemented UI features and bug fixes across web applications.',
      'Built REST-driven components and collaborated on API contracts with the backend team.',
      'Contributed to responsive layouts and cross-browser compatibility.',
    ],
    technologies: ['Angular', 'TypeScript', 'JavaScript', 'Bootstrap', 'REST APIs'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'MCA',
    field: 'Master of Computer Applications',
    institution: 'University of Science & Technology, Meghalaya',
    year: '2022',
    detail: 'Advanced software engineering, data structures and web technologies.',
  },
  {
    degree: 'Full Stack Web Development',
    field: 'Professional Training',
    institution: 'Naresh i Technologies, Hyderabad',
    year: '2023',
    detail: 'Hands-on MEAN/MERN stack development, REST APIs and deployment.',
  },
  {
    degree: 'BCA',
    field: 'Bachelor of Computer Applications',
    institution: 'Gauhati University, Assam',
    year: '2018',
    detail: 'Foundations of programming, databases and web development.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Web Development',
    description:
      'Responsive, accessible websites built to be fast, maintainable and SEO-friendly.',
    icon: 'web',
  },
  {
    title: 'Full Stack Development',
    description:
      'End-to-end applications — from UI and API design to database and deployment.',
    icon: 'stack',
  },
  {
    title: 'API Development',
    description:
      'Robust, well-documented REST APIs with validation, auth and clean architecture.',
    icon: 'api',
  },
  {
    title: 'Software Development',
    description:
      'Reliable, tested software with clean code and a focus on long-term maintainability.',
    icon: 'code',
  },
  {
    title: 'Angular Development',
    description:
      'Scalable Angular apps using standalone components, reactive patterns and clean structure.',
    icon: 'angular',
  },
  {
    title: 'React Development',
    description:
      'Component-driven React interfaces with reusable, performant and modern UI.',
    icon: 'react',
  },
  {
    title: 'AI Integration',
    description:
      'Chatbots, OpenAI-powered features, and practical AI workflows wired into real products.',
    icon: 'spark',
  },
];

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/', icon: 'github' },
  { label: 'LinkedIn', url: 'https://linkedin.com/', icon: 'linkedin' },
  { label: 'Email', url: 'mailto:rihanhasanur@gmail.com', icon: 'mail' },
];

export const CONTACT_INFO = {
  email: 'rihanhasanur@gmail.com',
  location: 'Bengaluru, Karnataka, India',
};
