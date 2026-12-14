
import { SITE_URL } from '@/lib/seo';

export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Mavora Technologies Ltd',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: 'info@mavoratechnologies.com',
    telephone: '+254795707823',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Wood Garden Road, off Wood Avenue, Kilimani',
      addressLocality: 'Nairobi',
      addressCountry: 'KE',
    },
    areaServed: [
      {
        '@type': 'Country',
        name: 'Kenya',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'International Markets',
      },
    ],
    sameAs: [
      // Add verified Mavora social media profile URLs.
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  );
}
