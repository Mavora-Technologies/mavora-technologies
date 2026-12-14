
// apps/web/app/layout.tsx

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { SiteLayout } from '@/components/layout/SiteLayout';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = 'https://mavoratechnologies.com';
const SITE_NAME = 'Mavora Technologies';
const COMPANY_NAME = 'Mavora Technologies Ltd';

const DEFAULT_TITLE =
  'Mavora Technologies | Software, AI, Cybersecurity & IT Solutions in Kenya';

const DEFAULT_DESCRIPTION =
  'Mavora Technologies Ltd delivers custom software development, ERP and CRM systems, AI automation, web and mobile applications, cybersecurity, cloud IT, and digital transformation solutions for businesses in Kenya and beyond.';

const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: SITE_NAME,

  title: {
    default: DEFAULT_TITLE,
    template: '%s | Mavora Technologies',
  },

  description: DEFAULT_DESCRIPTION,

  authors: [{ name: COMPANY_NAME }],
  creator: COMPANY_NAME,
  publisher: COMPANY_NAME,

  category: 'Technology',

  keywords: [
    'Mavora Technologies',
    'software development company in Kenya',
    'custom software development Kenya',
    'ERP software Kenya',
    'CRM software Kenya',
    'POS systems Kenya',
    'AI automation Kenya',
    'business automation Kenya',
    'web development company Nairobi',
    'mobile app development Kenya',
    'cybersecurity services Kenya',
    'cloud computing Kenya',
    'IT solutions Nairobi',
    'digital transformation Kenya',
    'enterprise software solutions',
    'business management systems',
  ],

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Mavora Technologies - Software and IT Solutions',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        alt: 'Mavora Technologies - Software and IT Solutions',
      },
    ],
  },

  alternates: {
    canonical: '/',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: COMPANY_NAME,
      alternateName: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
        caption: `${SITE_NAME} Logo`,
      },
      image: OG_IMAGE,
      description:
        'Mavora Technologies Ltd provides custom software development, enterprise business systems, AI automation, cybersecurity, cloud computing, and digital transformation solutions.',
      email: 'info@mavoratechnologies.com',
      telephone: '+254795707823',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Wood Garden Road, off Wood Avenue, Kilimani',
        addressLocality: 'Nairobi',
        addressRegion: 'Nairobi County',
        addressCountry: 'KE',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+254795707823',
        email: 'info@mavoratechnologies.com',
        contactType: 'customer service',
        areaServed: [
          'Kenya',
          'Uganda',
          'Tanzania',
          'Rwanda',
          'Somalia',
          'United Kingdom',
        ],
        availableLanguage: ['English', 'Swahili'],
      },
      areaServed: {
        '@type': 'Country',
        name: 'Kenya',
      },
      sameAs: [
        'https://www.facebook.com/profile.php?id=61594348532790',
        'https://www.linkedin.com/in/mavora-technologies-a4938a437/',
        'https://www.instagram.com/mav0ratechnologiesltd/',
        'https://www.tiktok.com/@mavoratechnologies',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'en-KE',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} font-sans flex min-h-screen flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />

        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
