const configuredBase = import.meta.env.BASE_URL || '/';
const base = configuredBase === '/' ? '' : `/${configuredBase.replace(/^\/+|\/+$/g, '')}`;

const isExternalOrSpecial = (value: string) =>
  /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(value);

/** Prefixes site-local URLs with Astro's configured base path. */
export const withBase = (value: string): string => {
  if (!value || isExternalOrSpecial(value)) return value;

  const localPath = `/${value.replace(/^\/+/, '')}`;
  return localPath === '/' ? `${base}/` : `${base}${localPath}`;
};

/** Removes Astro's base path before matching the pathname against the route registry. */
export const withoutBase = (value: string): string => {
  if (!base) return value;
  if (value === base) return '/';
  return value.startsWith(`${base}/`) ? value.slice(base.length) : value;
};
