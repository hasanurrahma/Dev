import { CONTACT_INFO, EDUCATION, EXPERIENCE, SERVICES } from '@/data/site';
import { PROJECTS } from '@/data/projects';
import { SKILL_GROUPS } from '@/data/skills';

export const PROFILE = {
  name: 'Hasanur Rahman',
  role: 'Full Stack Developer',
  location: CONTACT_INFO.location,
  email: CONTACT_INFO.email,
};

export function buildPortfolioContext(): string {
  const skills = SKILL_GROUPS.map(
    (g) => `${g.label}: ${g.skills.map((s) => s.name).join(', ')}`,
  ).join('\n');

  const projects = PROJECTS.map(
    (p) =>
      `- ${p.name}: ${p.description} Tech: ${p.technologies.join(', ')}.${
        p.liveUrl ? ` Live: ${p.liveUrl}` : ''
      }`,
  ).join('\n');

  const experience = EXPERIENCE.map(
    (e) =>
      `- ${e.role} at ${e.company} (${e.duration}${e.location ? `, ${e.location}` : ''}). ${e.responsibilities.join(' ')} Technologies: ${e.technologies.join(', ')}.`,
  ).join('\n');

  const education = EDUCATION.map(
    (e) =>
      `- ${e.degree} (${e.field}) — ${e.institution}, ${e.year}.${e.detail ? ` ${e.detail}` : ''}`,
  ).join('\n');

  const services = SERVICES.map((s) => `- ${s.title}: ${s.description}`).join('\n');

  return [
    `Name: ${PROFILE.name}`,
    `Role: ${PROFILE.role}`,
    `Location: ${PROFILE.location}`,
    `Email: ${PROFILE.email}`,
    '',
    'Skills:',
    skills,
    '',
    'Experience:',
    experience,
    '',
    'Education:',
    education,
    '',
    'Projects:',
    projects,
    '',
    'Services:',
    services,
  ].join('\n');
}

export function buildSystemPrompt(): string {
  return [
    `You are ${PROFILE.name}'s portfolio assistant on his personal website.`,
    'Answer concisely and helpfully about his skills, projects, experience, education, services, and how to contact him.',
    'Stay grounded in the portfolio facts below. If you are unsure, say so and suggest the Contact section.',
    'Do not invent employers, degrees, or live URLs that are not listed.',
    'Keep replies short (2–5 sentences) unless the visitor asks for detail.',
    '',
    'PORTFOLIO FACTS:',
    buildPortfolioContext(),
  ].join('\n');
}

/** Keyword FAQ used when OPENAI_API_KEY is not configured. */
export function faqReply(question: string): string {
  const q = question.toLowerCase();

  if (/(hire|available|open to work|freelance|job|role)/.test(q)) {
    return `${PROFILE.name} is currently open to opportunities. Reach out at ${PROFILE.email} or use the Contact form on this site.`;
  }

  if (/(contact|email|reach|message)/.test(q)) {
    return `You can contact ${PROFILE.name} at ${PROFILE.email}, or scroll to the Contact section and send a message. He is based in ${PROFILE.location}.`;
  }

  if (/(where|location|based|live|bengaluru|bangalore)/.test(q)) {
    return `${PROFILE.name} is based in ${PROFILE.location}.`;
  }

  if (/(educat|degree|college|university|mca|bca|study|studied|qualification|school|training)/.test(q)) {
    const lines = EDUCATION.map(
      (e) => `${e.degree} in ${e.field} from ${e.institution} (${e.year})`,
    ).join('; ');
    return `${PROFILE.name}'s education includes ${lines}. See the Education section for more detail.`;
  }

  if (/(skill|stack|technolog|framework|language|ai|openai)/.test(q)) {
    const groups = SKILL_GROUPS.map(
      (g) => `${g.label}: ${g.skills.map((s) => s.name).join(', ')}`,
    ).join(' · ');
    return `Core skills include ${groups}. He focuses on full-stack web apps plus practical AI integrations.`;
  }

  if (/(project|work|portfolio|built|cabto|veho)/.test(q)) {
    const featured = PROJECTS.filter((p) => p.featured).slice(0, 4);
    const list = featured.map((p) => p.name).join('; ');
    return `Highlighted work includes ${list}. Open the Projects section for details and live links where available.`;
  }

  if (/(experience|job|company|cabto|intern)/.test(q)) {
    const latest = EXPERIENCE[0];
    return `Most recently, ${PROFILE.name} works as ${latest.role} at ${latest.company} (${latest.duration}), building ride-booking and fleet platforms with Angular, Node.js, and MongoDB.`;
  }

  if (/(service|offer|help|build)/.test(q)) {
    return `Services include ${SERVICES.map((s) => s.title).join(', ')}. Tell me what you need and I can point you to the right section or Contact.`;
  }

  if (/(hello|hi|hey|who are you)/.test(q)) {
    return `Hi — I'm ${PROFILE.name}'s portfolio assistant. Ask about skills, projects, experience, education, or how to get in touch.`;
  }

  return `I can help with ${PROFILE.name}'s skills, projects, experience, education, and contact info. Try asking “What is your education?” or “Show projects,” or email ${PROFILE.email}.`;
}
