// Loaded by index.html (opsz-variable Literata); a second copy would override it.
export const SITE_FONTS = new Set(['Literata', 'Golos Text', 'JetBrains Mono'])

export function loadFont(family) {
  if (typeof document === 'undefined' || SITE_FONTS.has(family)) return
  const id = `font-${family.replace(/\s+/g, '-').toLowerCase()}`
  if (document.getElementById(id)) return
  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${family.replace(/\s+/g, '+')}:wght@400;500&display=swap`
  document.head.appendChild(link)
}
