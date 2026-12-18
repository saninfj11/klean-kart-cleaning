import { ALL_PAGES, COMPANY } from '../data/kleanKartData';

export default function sitemap() {
  const now = new Date();
  return ALL_PAGES.map((page) => ({
    url: `${COMPANY.domain}${page.path}`,
    lastModified: now,
    changeFrequency: page.path === '/' ? 'weekly' : 'monthly',
    priority: page.path === '/' ? 1.0 : page.group === 'locations' ? 0.9 : 0.85,
  }));
}
