import { CSSProperties } from 'react';

const ICONS: Record<string, string> = {
  angular:
    '<path d="M12 2 3 5.4l1.4 12L12 22l7.6-4.6L21 5.4 12 2Zm0 2.2 5.9 13.2h-2.2l-1.2-3H9.5l-1.2 3H6.1L12 4.2Zm0 4-1.6 4h3.2L12 8.2Z"/>',
  react:
    '<circle cx="12" cy="12" r="1.8"/><g fill="none" stroke="currentColor" stroke-width="1.4"><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/></g>',
  typescript:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8.5 11h5M11 11v6M15 16.2c.5.6 1.2.9 2 .9 1 0 1.7-.5 1.7-1.3 0-1.9-3.4-1-3.4-3 0-.9.8-1.5 1.9-1.5.8 0 1.4.3 1.8.8" fill="none" stroke="var(--bg)" stroke-width="1.3"/>',
  javascript:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 10v5c0 .8-.4 1.2-1.1 1.2-.6 0-1-.3-1.3-.9M13 15.4c.4.6 1 .9 1.8.9.9 0 1.5-.4 1.5-1.1 0-1.7-3.1-.9-3.1-2.8 0-.8.7-1.4 1.7-1.4.7 0 1.3.2 1.6.7" fill="none" stroke="var(--bg)" stroke-width="1.3"/>',
  html:
    '<path d="M5 3h14l-1.3 15L12 20l-5.7-2L5 3Zm3 3-.2 2h6.9l-.2 2H8.9l.3 3.2 2.8.8 2.8-.8.2-2H12" fill="none" stroke="currentColor" stroke-width="1.3"/>',
  css:
    '<path d="M5 3h14l-1.3 15L12 20l-5.7-2L5 3Zm11 3H8l.2 2h7.4l-.5 6-3.1.9-3.1-.9-.2-1.9" fill="none" stroke="currentColor" stroke-width="1.3"/>',
  bootstrap:
    '<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M9 8h3.2c1.2 0 2 .6 2 1.7 0 .9-.6 1.4-1.3 1.5.9.1 1.6.7 1.6 1.8 0 1.2-.9 1.9-2.3 1.9H9V8Zm1.6 1.3v2h1.3c.7 0 1.1-.4 1.1-1s-.4-1-1.1-1h-1.3Zm0 3.2v2.2h1.5c.7 0 1.2-.4 1.2-1.1 0-.7-.5-1.1-1.3-1.1h-1.4Z" fill="var(--bg)"/>',
  node:
    '<path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M12 8.3c-1.8 0-2.9.8-2.9 2 0 2.5 4.4 1.4 4.4 2.9 0 .5-.5.8-1.4.8-1 0-1.5-.4-1.6-1.1H9c.1 1.4 1.1 2.3 3.1 2.3 1.9 0 3-.9 3-2.2 0-2.6-4.4-1.6-4.4-2.9 0-.5.4-.7 1.2-.7.8 0 1.3.3 1.4 1h1.5c-.1-1.3-1.1-2.1-2.8-2.1Z"/>',
  express:
    '<path d="M3 6h18M3 6l6.5 6L3 18M21 6l-6.5 6L21 18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  api:
    '<rect x="3" y="7" width="18" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M7 10v4M7 10h1.4c.6 0 1 .4 1 1s-.4 1-1 1H7M12.5 14l1.5-4 1.5 4M12.9 12.6h2.2M18 10v4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
  mongodb:
    '<path d="M12 2c1.5 3 4 5 4 9 0 4-2.2 6-4 8-1.8-2-4-4-4-8 0-4 2.5-6 4-9Z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 5v14" stroke="currentColor" stroke-width="1.2"/>',
  firebase:
    '<path d="m5 18 3-13 2.4 4.3M5 18 12 22l7-4-1.6-9.5L12 3M5 18l7-8.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>',
  git:
    '<path d="m20 11-7-7-2 2 1.6 1.6a1.8 1.8 0 0 1 .9 2.3v3.7a1.8 1.8 0 1 1-1.6 0v-3.4L9.6 8.8v5.4a1.8 1.8 0 1 1-1.6 0V9.8a1.8 1.8 0 0 1-.6-2.9L4 4 3 5l1 1a2 2 0 0 0 0 .1L4 20l16-7a1.4 1.4 0 0 0 0-2Z" fill="none" stroke="currentColor" stroke-width="1.3"/>',
  stack:
    '<path d="M12 3 3 8l9 5 9-5-9-5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M3 13l9 5 9-5M3 17.5 12 22l9-4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  web:
    '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" fill="none" stroke="currentColor" stroke-width="1.2"/>',
  code:
    '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  sun:
    '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5 3.5 3.5M20.5 20.5 19 19M19 5l1.5-1.5M3.5 20.5 5 19" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  moon:
    '<path d="M20 14a8 8 0 1 1-9.9-9.9 7 7 0 1 0 9.9 9.9Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  close: '<path d="M6 6 18 18M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  arrow:
    '<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  external:
    '<path d="M14 4h6v6M20 4l-8 8M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  github:
    '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.4 4.7-4.6 4.9.3.3.6.9.6 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/>',
  linkedin:
    '<rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  mail:
    '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  phone:
    '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L19 13l2 5v3a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  location:
    '<path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  check:
    '<path d="m5 12 4 4 10-10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  cap:
    '<path d="M12 4 2 9l10 5 10-5-10-5Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M6 11v4c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-4M20 9v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  spark:
    '<path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  bot:
    '<rect x="5" y="8" width="14" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 8V5M9 13h.01M15 13h.01M9 16h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="9" cy="13" r="0.8"/><circle cx="15" cy="13" r="0.8"/>',
  chatbot:
    '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9" cy="11" r="1.15"/><circle cx="15" cy="11" r="1.15"/><path d="M10.5 14h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  send:
    '<path d="M4 12 20 4l-6 16-2-7-8-1Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
};

interface IconProps {
  name: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}

export default function Icon({ name, size = 22, className, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={{ display: 'inline-flex', lineHeight: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: ICONS[name] ?? '' }}
    />
  );
}
