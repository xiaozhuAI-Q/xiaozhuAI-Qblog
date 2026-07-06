// Resolve site-relative URLs against the Astro `base` configured in astro.config.mjs.
// import.meta.env.BASE_URL is '/' in dev or '/xiaozhuAI-Qblog/' in the GitHub Pages build.
const B = import.meta.env.BASE_URL; // always ends with '/'

export function u(path: string = ''): string {
  if (!path) return B;
  return B + path.replace(/^\/+/, '');
}
