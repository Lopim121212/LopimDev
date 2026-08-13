/**
 * Skleja sciezke z `base` z vite.config, zeby media dzialaly tak samo
 * lokalnie (`/`) jak i na GitHub Pages (`/nazwa-repo/`).
 */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
