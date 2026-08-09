import { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    id: 'cabto',
    name: 'Cabto — Ride & Mobility Platform',
    description:
      'Front-end for a production ride-booking and mobility platform. Built responsive booking flows, live trip tracking screens, and customer-facing dashboards that integrate with backend REST services.',
    technologies: ['Angular', 'TypeScript', 'REST APIs', 'Bootstrap'],
    categories: ['Angular', 'Full Stack'],
    image: 'aurora',
    liveUrl: 'https://cabto.in/',
    githubUrl: '',
    featured: true,
  },
  {
    id: 'veho',
    name: 'Veho Console — Fleet Operations',
    description:
      'Operations console for fleet and employee-transport routing. Developed data-dense admin screens, route and trip management views, and reusable UI components consuming REST APIs.',
    technologies: ['Angular', 'TypeScript', 'REST APIs', 'CSS3'],
    categories: ['Angular', 'Full Stack'],
    image: 'grid',
    liveUrl: 'https://console.veho.in/',
    githubUrl: '',
    featured: true,
  },
  {
    id: 'chat-platform',
    name: 'WhatsApp Guest Automation',
    description:
      'Messaging-automation platform that handles guest conversations end to end. Node/Express backend with a MongoDB store and a real-time admin dashboard for managing flows and templates.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    categories: ['Backend', 'Full Stack'],
    image: 'wave',
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
  {
    id: 'react-dashboard',
    name: 'Analytics Dashboard',
    description:
      'Single-page analytics dashboard with reusable chart widgets, filterable tables, and a component-driven architecture. Firebase authentication and Firestore-backed data.',
    technologies: ['React.js', 'JavaScript', 'Firebase'],
    categories: ['React', 'Frontend'],
    image: 'orbit',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'ecommerce-api',
    name: 'Commerce REST API',
    description:
      'RESTful backend for an e-commerce store: authentication, product catalog, cart, and order endpoints with validation, pagination, and role-based access.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    categories: ['Backend'],
    image: 'nodes',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'portfolio',
    name: 'Developer Portfolio',
    description:
      'This portfolio — built with the Next.js App Router, reusable React components, a theme engine, and clean, data-driven section architecture.',
    technologies: ['Next.js', 'React', 'TypeScript'],
    categories: ['React', 'Frontend'],
    image: 'mesh',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'ai-assistant',
    name: 'Portfolio AI Assistant',
    description:
      'On-site AI chatbot that answers questions about skills, projects, and experience. Backed by an OpenAI API route with a grounded portfolio FAQ fallback when no key is configured.',
    technologies: ['Next.js', 'OpenAI API', 'TypeScript', 'React'],
    categories: ['AI', 'Full Stack'],
    image: 'orbit',
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
  {
    id: 'ai-doc-helper',
    name: 'AI Document Q&A Helper',
    description:
      'Prototype assistant that answers natural-language questions over uploaded docs using embeddings-style retrieval patterns, prompt templates, and a Node API layer.',
    technologies: ['Node.js', 'OpenAI API', 'LangChain', 'Express.js'],
    categories: ['AI', 'Backend'],
    image: 'nodes',
    liveUrl: '',
    githubUrl: '',
  },
];

/** Unique category list for project filtering. */
export const PROJECT_CATEGORIES: string[] = (() => {
  const set = new Set<string>();
  PROJECTS.forEach((p) => p.categories.forEach((c) => set.add(c)));
  return ['All', ...Array.from(set).sort()];
})();
