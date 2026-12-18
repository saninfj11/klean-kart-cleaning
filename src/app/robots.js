import { COMPANY } from '../data/kleanKartData';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${COMPANY.domain}/sitemap.xml`,
  };
}
