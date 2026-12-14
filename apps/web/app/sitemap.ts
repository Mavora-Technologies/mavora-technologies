
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const SITE_URL = 'https://mavoratechnologies.com';

const routes = [
  '',
  '/about',
  '/contact',
  '/request-project',
  '/products',
  '/services',
  '/services/ai-automation',
  '/services/software-development',
  '/services/web-development',
  '/services/mobile-development',
  '/services/cybersecurity',
  '/services/cloud-it',
  '/services/data-analytics',
  '/services/digital-transformation',
  '/industries',
  '/projects',
  '/careers',
  '/insights',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority:
      route === ''
        ? 1.0
        : route.startsWith('/services/')
          ? 0.85
          : route === '/products'
            ? 0.9
            : 0.7,
  }));
}
