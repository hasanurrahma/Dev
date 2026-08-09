const NAV_OFFSET = 72;

export function scrollToId(id: string, e?: { preventDefault: () => void }) {
  e?.preventDefault();
  if (typeof document === 'undefined') return;

  // Home / hero: always go to the absolute top
  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  // Land on the section content (past top padding), just under the fixed navbar
  const paddingTop = parseFloat(getComputedStyle(el).paddingTop) || 0;
  const top =
    el.getBoundingClientRect().top + window.scrollY + paddingTop - NAV_OFFSET;

  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
