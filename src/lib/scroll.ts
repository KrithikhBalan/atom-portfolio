/**
 * Smoothly scrolls to a section ID on the single-page portfolio.
 * Uses scroll-margin-top (scroll-mt-20) on sections so the fixed header never overlaps headings.
 */
export function scrollToSection(id: string) {
  const cleanId = id.replace(/^#/, '');
  if (!cleanId || cleanId === 'hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(cleanId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
