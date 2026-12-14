
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const SITE_URL = 'https://mavoratechnologies.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/contact',
    '/request-project',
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
    '/insights',
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/services/') ? 0.8 : 0.6,
  }));
}
