export const locales = ['zh-CN', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'zh-CN';

export function homePath(locale: Locale): string {
  return locale === 'en' ? '/en/' : '/';
}

export function homeAnchor(locale: Locale, section: string): string {
  return `${homePath(locale)}#${section}`;
}

export function localizePath(pathname: string, targetLocale: Locale): string {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const basePath =
    normalizedPath === '/en' || normalizedPath === '/en/'
      ? '/'
      : normalizedPath.startsWith('/en/')
        ? normalizedPath.slice(3)
        : normalizedPath;

  if (targetLocale === 'en') {
    return basePath === '/' ? '/en/' : `/en${basePath}`;
  }

  return basePath;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === 'zh-CN' ? 'en' : 'zh-CN';
}
