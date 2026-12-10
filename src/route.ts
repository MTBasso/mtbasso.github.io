export type Route =
  | { page: 'home'; scrollTo?: 'work' | 'else' | 'contact' }
  | { page: 'case'; id: string }
  | { page: 'missing' };

/** Hash routes keep this working on GitHub Pages without a 404 fallback. */
export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, '').replace(/\/+$/, '') || '/';
  if (path === '/') return { page: 'home' };
  if (path === '/work' || path === '/else' || path === '/contact') {
    return { page: 'home', scrollTo: path.slice(1) as 'work' | 'else' | 'contact' };
  }
  const m = /^\/case\/([a-z0-9-]+)$/.exec(path);
  if (m) return { page: 'case', id: m[1] };
  return { page: 'missing' };
}
