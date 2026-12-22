/**
 * Smoothly scrolls the window to the top of the page in browser environments.
 */
export function scrollToTop(behavior: ScrollBehavior = 'smooth'): void {
  if (typeof window === 'undefined') return
  window.scrollTo({ top: 0, behavior })
}
