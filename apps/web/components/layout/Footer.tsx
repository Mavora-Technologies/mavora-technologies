
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

const companyLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Mavora', href: '/about' },
  { label: 'Our Services', href: '/services' },
  { label: 'Projects & Case Studies', href: '/projects' },
  { label: 'Products', href: '/products' },
  { label: 'Insights & Blog', href: '/insights' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
];

const capabilityLinks = [
  { label: 'AI & Automation', href: '/services/ai-automation' },
  {
    label: 'Enterprise Software',
    href: '/services/software-development',
  },
  {
    label: 'Cybersecurity & Compliance',
    href: '/services/cybersecurity',
  },
  { label: 'Cloud Platforms & IT', href: '/services/cloud-it' },
];

const productLinks = [
  { label: 'Servora', href: 'https://servorapos.co.ke/' },
  {
    label: 'SokoPoint',
    href: 'https://sokopoint.mavoratechnologies.com/',
  },
  {
    label: 'Elimix',
    href: 'https://elimix.mavoratechnologies.com/',
  },
  {
    label: 'SmartCare',
    href: 'https://smartcare.mavoratechnologies.com/',
  },
];

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mavora-technologies-a4938a437/',
    path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61594348532790',
    path: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/mav0ratechnologiesltd/',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@mavoratechnologies',
    path: 'M12.525.001h3.08c.092 1.571.7 2.88 1.8 3.93 1.101 1.05 2.44 1.63 4.02 1.72V8.78c-1.48-.05-2.83-.49-4.04-1.32v7.19c0 1.88-.51 3.52-1.53 4.92-1.02 1.4-2.38 2.29-4.08 2.67-1.7.38-3.37.16-5.01-.66-1.64-.82-2.82-2.07-3.54-3.75-.72-1.68-.81-3.44-.27-5.28.54-1.84 1.63-3.23 3.27-4.17 1.64-.94 3.39-1.22 5.25-.84v3.31c-1.12-.22-2.18.02-3.18.72-1 .7-1.57 1.65-1.71 2.85-.14 1.2.2 2.28 1.02 3.24.82.96 1.88 1.47 3.18 1.53 1.3.06 2.38-.37 3.24-1.29.86-.92 1.29-2.04 1.29-3.36V.001z',
  },
];

// Reusable footer link
function FooterLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <li className="min-w-0">
      <Link
        href={href}
        className="group inline-flex max-w-full min-w-0 items-start gap-1.5 text-sm leading-6 text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        <ArrowRight
          aria-hidden="true"
          className="mt-1 h-3 w-3 shrink-0 text-blue-500 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
        />
        <span className="min-w-0 break-words">{children}</span>
      </Link>
    </li>
  );
}

// Reusable section heading
function FooterHeading({
  children,
  color = 'bg-blue-600',
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <h3 className="mb-5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-slate-900">
      <span className={`h-2 w-2 shrink-0 rounded-full ${color}`} />
      {children}
    </h3>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate w-full overflow-hidden border-t border-blue-100 bg-[#EBF3FF] text-slate-700">

      {/* Background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(#2563EB 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Background blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 -z-10 h-96 w-96 rounded-full bg-blue-400/15 blur-[120px]"
      />

      {/* Background teal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-0 -z-10 h-96 w-96 rounded-full bg-teal-400/15 blur-[120px]"
      />

      {/* Main footer content */}
      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16 2xl:px-24">

        <div
          className="
            grid w-full grid-cols-1
            gap-x-8 gap-y-10

            sm:grid-cols-2
            sm:gap-x-8 sm:gap-y-12

            xl:grid-cols-[1.3fr_1fr_1.15fr_1.25fr]
            xl:gap-x-10

            2xl:gap-x-16
          "
        >

          {/* BRAND SECTION */}
          <div
            className="
              flex min-w-0 flex-col gap-5
              sm:col-span-2
              xl:col-span-1
            "
          >

            {/* Logo and tagline */}
            <div className="flex flex-wrap items-center gap-4">

              <Link
                href="/"
                aria-label="Mavora Technologies home"
                className="inline-flex shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Image
                  src="/logo.png"
                  alt="Mavora Technologies"
                  width={240}
                  height={90}
                  className="h-11 w-auto object-contain"
                />
              </Link>

              <span
                aria-hidden="true"
                className="hidden h-10 w-px bg-slate-300 sm:block"
              />

              <p className="max-w-[230px] text-xs font-medium italic leading-5 text-slate-700 sm:text-sm">
                Turning innovative ideas into powerful digital solutions.
              </p>

            </div>

            {/* Company description */}
            <p className="max-w-md text-sm leading-7 text-slate-600">
              Mavora Technologies helps organizations modernize operations
              through custom software, AI automation, cybersecurity and cloud
              infrastructure.
            </p>

            {/* Social media links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">

              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Mavora Technologies on ${social.label}`}
                  className="
                    inline-flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-xl border border-slate-200
                    bg-white/90 text-slate-600 shadow-sm
                    transition-all duration-200
                    hover:-translate-y-0.5
                    hover:border-blue-300
                    hover:bg-blue-50
                    hover:text-blue-700
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-blue-600
                    focus-visible:ring-offset-2
                  "
                >
                  <svg
                    aria-hidden="true"
                    className="h-[17px] w-[17px] fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}

            </div>
          </div>

          {/* COMPANY SECTION */}
          <nav
            aria-label="Company links"
            className="min-w-0"
          >

            <FooterHeading color="bg-blue-600">
              Company
            </FooterHeading>

            {/* Two-column horizontal link layout */}
            <ul className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-4">

              {companyLinks.map((link) => (
                <FooterLink
                  key={link.href}
                  href={link.href}
                >
                  {link.label}
                </FooterLink>
              ))}

            </ul>
          </nav>

          {/* CAPABILITIES SECTION */}
          <nav
            aria-label="Capabilities links"
            className="min-w-0"
          >

            <FooterHeading color="bg-teal-600">
              Capabilities
            </FooterHeading>

            {/* Two-column horizontal link layout */}
            <ul className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-4">

              {capabilityLinks.map((link) => (
                <FooterLink
                  key={link.href}
                  href={link.href}
                >
                  {link.label}
                </FooterLink>
              ))}

              {/* Project request */}
              <li className="col-span-2 pt-2">
                <Link
                  href="/request-project"
                  className="
                    inline-flex items-center gap-2
                    text-sm font-bold text-blue-700
                    transition-colors
                    hover:text-teal-700
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-blue-600
                  "
                >
                  Request a project

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </li>

            </ul>
          </nav>

          {/* PRODUCTS AND HEADQUARTERS SECTION */}
          <div
            className="
              min-w-0
              sm:col-span-2
              xl:col-span-1
            "
          >

            {/* PRODUCTS */}
            <nav aria-label="Product links">

              <FooterHeading color="bg-indigo-600">
                Our products
              </FooterHeading>

              {/* Two-column product layout */}
              <ul className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-2.5">

                {productLinks.map((product) => (
                  <li
                    key={product.href}
                    className="min-w-0"
                  >
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex max-w-full min-w-0
                        items-center gap-1.5
                        text-sm text-slate-600
                        transition-colors
                        hover:text-blue-700
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-blue-600
                      "
                    >
                      <span className="truncate">
                        {product.label}
                      </span>

                      <ArrowUpRight
                        className="h-3 w-3 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}

              </ul>
            </nav>

            {/* HEADQUARTERS */}
            <div className="mt-8 border-t border-slate-200 pt-6">

              <FooterHeading color="bg-blue-600">
                Headquarters
              </FooterHeading>

              <address className="not-italic">

                {/* Physical address */}
                <p className="break-words text-sm font-semibold leading-6 text-slate-800">
                  Wood Garden Road, off Wood Avenue
                </p>

                <p className="text-sm leading-6 text-slate-600">
                  Kilimani, Nairobi, Kenya
                </p>

                {/* Contact information */}
                <div className="mt-4 flex flex-col gap-3">

                  {/* Email */}
                  <a
                    href="mailto:info@mavoratechnologies.com"
                    className="
                      inline-flex min-w-0 items-start gap-2
                      break-all text-sm text-slate-600
                      transition-colors hover:text-blue-700
                    "
                  >
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />

                    <span className="min-w-0">
                      info@mavoratechnologies.com
                    </span>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+254795707823"
                    className="
                      inline-flex min-w-0 items-center gap-2
                      text-sm text-slate-600
                      transition-colors hover:text-blue-700
                    "
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />

                    <span>
                      +254 (0) 795 707 823
                    </span>
                  </a>

                  {/* Location */}
                  <span
                    className="
                      inline-flex min-w-0 items-center gap-2
                      text-sm text-slate-600
                    "
                  >
                    <MapPin
                      className="h-4 w-4 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />

                    <span>
                      Kilimani, Nairobi
                    </span>
                  </span>

                </div>
              </address>
            </div>
          </div>
        </div>
      </div>

      {/* LEGAL FOOTER BAR */}
      <div
        className="
          relative z-10 w-full
          border-t border-slate-200
          bg-white/70
          px-5 py-6
          backdrop-blur
          sm:px-8
          lg:px-12
          xl:px-16
          2xl:px-24
        "
      >

        <div
          className="
            mx-auto flex w-full max-w-[1920px]
            flex-col items-center justify-between
            gap-4 text-center
            text-xs text-slate-500

            md:flex-row md:text-left
          "
        >

          {/* Copyright */}
          <p>
            © {currentYear} Mavora Technologies Ltd. All rights reserved.
          </p>

          {/* Legal links */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">

            <Link
              href="/privacy"
              className="
                transition-colors hover:text-blue-700
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-600
              "
            >
              Privacy Policy
            </Link>

            <span
              aria-hidden="true"
              className="text-slate-300"
            >
              •
            </span>

            <Link
              href="/terms"
              className="
                transition-colors hover:text-blue-700
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-600
              "
            >
              Terms of Service
            </Link>

          </div>
        </div>
      </div>

    </footer>
  );
}
