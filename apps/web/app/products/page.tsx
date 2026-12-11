
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  Hotel,
  Pill,
  ShoppingCart,
  Layers3,
  ShieldCheck,
  Zap,
  Building2,
  Headphones,
  Sparkles,
  Code2,
  Globe2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Products | Mavora Technologies',
  description:
    'Explore Mavora Technologies software products: Servora, SokoPoint, Elimix and SmartCare. Innovative business management platforms for modern organizations.',
};

const products = [
  {
    name: 'Servora',
    category: 'Hospitality Management',
    tagline: 'Simplify Service. Grow Smarter.',
    description:
      'An integrated restaurant and hotel management platform designed to simplify daily operations, improve service delivery and give hospitality businesses greater control.',
    href: 'https://servorapos.co.ke/',
    icon: Hotel,
    number: '01',
    features: [
      'Restaurant and hotel management',
      'Point of Sale (POS)',
      'Inventory and procurement',
      'Orders, tables and kitchen management',
      'Sales and business reporting',
    ],
    audience: 'Hotels, restaurants, cafés and hospitality groups',
    accent: 'from-blue-600 to-cyan-500',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
  },
  {
    name: 'SokoPoint',
    category: 'Retail & Wholesale Management',
    tagline: 'Smarter Sales. Better Stock Control.',
    description:
      'A business management and POS solution that helps retailers, wholesalers and supermarkets manage sales, inventory, customers and multiple business locations.',
    href: 'https://sokopoint.mavoratechnologies.com/',
    icon: ShoppingCart,
    number: '02',
    features: [
      'Retail and wholesale POS',
      'Inventory and stock control',
      'Barcode and product management',
      'Multi-branch operations',
      'Sales and financial reporting',
    ],
    audience: 'Retail shops, supermarkets, wholesalers and distributors',
    accent: 'from-teal-600 to-emerald-500',
    iconColor: 'text-teal-700',
    iconBg: 'bg-teal-50',
  },
  {
    name: 'Elimix',
    category: 'Education Management',
    tagline: 'Smarter School Management.',
    description:
      'A comprehensive school management platform connecting administration, academics, finance, teachers, parents and students through one digital environment.',
    href: 'https://elimix.mavoratechnologies.com/',
    icon: GraduationCap,
    number: '03',
    features: [
      'Student information management',
      'Fees and financial management',
      'Attendance and examinations',
      'Academic and curriculum management',
      'Parent and student portals',
    ],
    audience: 'Schools, academies and educational institutions',
    accent: 'from-indigo-600 to-blue-500',
    iconColor: 'text-indigo-600',
    iconBg: 'bg-indigo-50',
  },
  {
    name: 'SmartCare',
    category: 'Pharmacy Management',
    tagline: 'Smarter Sales. Better Care.',
    description:
      'A pharmacy-focused management and POS solution built to support medicine inventory, dispensing workflows, sales, stock monitoring and business operations.',
    href: 'https://smartcare.mavoratechnologies.com/',
    icon: Pill,
    number: '04',
    features: [
      'Pharmacy POS and sales',
      'Medicine and inventory management',
      'Batch and expiry tracking',
      'Supplier and purchasing management',
      'Business performance reports',
    ],
    audience: 'Pharmacies, chemists and medicine retailers',
    accent: 'from-cyan-600 to-teal-500',
    iconColor: 'text-cyan-700',
    iconBg: 'bg-cyan-50',
  },
];

const advantages = [
  {
    icon: Layers3,
    title: 'Integrated Operations',
    description:
      'Bring essential business activities together in connected management platforms.',
  },
  {
    icon: ShieldCheck,
    title: 'Security Conscious',
    description:
      'Support business control, structured access and dependable information management.',
  },
  {
    icon: Zap,
    title: 'Operational Efficiency',
    description:
      'Simplify workflows, reduce repetitive work and improve business visibility.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description:
      'Get implementation guidance, onboarding and continued technical support.',
  },
];

export default function ProductsPage() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      <section className="relative isolate w-full overflow-hidden bg-[#EBF3FF] py-16 sm:py-20 lg:py-24">

        {/* Background effects */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-teal-500/5 to-transparent" />

          <div className="absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] opacity-30 [background-size:32px_32px]" />

          <div className="absolute -left-32 top-10 h-[450px] w-[450px] rounded-full bg-blue-400/20 blur-[120px]" />

          <div className="absolute -right-20 bottom-0 h-[450px] w-[450px] rounded-full bg-teal-400/20 blur-[120px]" />

          <div className="absolute right-1/3 top-0 h-72 w-72 rounded-full bg-indigo-400/10 blur-[100px]" />
        </div>

        {/* Fluid full-width content */}
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

            {/* Hero content */}
            <div className="space-y-7 text-center lg:col-span-7 lg:text-left">

              <div className="flex justify-center lg:justify-start">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-4 py-2 text-xs font-semibold text-teal-800 shadow-sm backdrop-blur">
                  <Sparkles size={15} className="text-teal-600" />
                  Mavora Software Products
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl xl:text-7xl">
                Powerful Software.
                <span className="block bg-gradient-to-r from-blue-700 via-teal-700 to-indigo-700 bg-clip-text text-transparent">
                  Smarter Businesses.
                </span>
              </h1>

              <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
                Discover purpose-built digital platforms engineered to
                simplify operations, improve productivity and accelerate
                business growth. From hospitality and retail to education
                and healthcare, Mavora delivers technology for real-world
                business challenges.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-slate-600 sm:text-sm lg:justify-start">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-600" />
                  Industry-focused platforms
                </span>

                <span className="hidden text-slate-300 sm:inline">|</span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-600" />
                  Practical business solutions
                </span>

                <span className="hidden text-slate-300 sm:inline">|</span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-600" />
                  Scalable technology
                </span>
              </div>

              <div className="flex flex-col justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
                <Link
                  href="#our-products"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:scale-[1.02] hover:bg-blue-700"
                >
                  Explore Our Products
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white/80 px-7 py-4 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:border-teal-500 hover:bg-teal-50"
                >
                  Talk to Our Team
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            {/* Product ecosystem visual */}
            <div className="relative mx-auto w-full max-w-xl lg:col-span-5">

              <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/85 p-5 shadow-[0_25px_70px_rgba(37,99,235,0.14)] backdrop-blur-xl sm:p-7">

                {/* Visual header */}
                <div className="mb-7 flex items-center justify-between border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-700">
                      Mavora ecosystem
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                      One Technology Partner.
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Multiple industry solutions.
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-lg shadow-blue-600/20">
                    <Layers3 size={25} />
                  </div>
                </div>

                {/* Product tiles */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {products.map((product) => {
                    const Icon = product.icon;

                    return (
                      <Link
                        key={product.name}
                        href={product.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg sm:p-5"
                      >
                        <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${product.iconBg} ${product.iconColor}`}>
                          <Icon size={23} />
                        </div>

                        <h3 className="font-bold text-slate-900">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-[11px] leading-5 text-slate-500">
                          {product.category}
                        </p>

                        <div className="mt-4 flex items-center justify-between">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-700">
                            Explore
                          </span>

                          <ArrowUpRight
                            size={16}
                            className="text-blue-600 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Visual footer */}
                <div className="mt-5 flex items-center gap-3 rounded-xl border border-teal-100 bg-gradient-to-r from-blue-50 to-teal-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal-700 shadow-sm">
                    <Globe2 size={21} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Technology Without Boundaries
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      Solutions designed for modern businesses.
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative border */}
              <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-3xl border border-blue-300/40" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          INTRODUCTION
      ===================================================== */}
      <section className="w-full bg-white px-5 py-16 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 lg:py-20">

        <div className="grid items-end gap-6 lg:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
              Our Product Portfolio
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Technology Designed Around
              <span className="block bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
                Your Industry.
              </span>
            </h2>
          </div>

          <p className="max-w-2xl text-sm leading-8 text-slate-600 sm:text-base lg:justify-self-end">
            Every industry has unique operational demands. Our software
            products are designed to address specific business challenges
            through practical, integrated and scalable digital platforms.
          </p>
        </div>
      </section>

      {/* =====================================================
          PRODUCTS GRID
      ===================================================== */}
      <section
        id="our-products"
        className="w-full scroll-mt-24 bg-[#EBF3FF] px-5 py-16 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 lg:py-24"
      >

        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
              Discover Our Platforms
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Software Products
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-600">
            Explore purpose-built platforms that help organizations
            manage operations, improve visibility and make better
            business decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2">

          {products.map((product) => {
            const Icon = product.icon;

            return (
              <article
                key={product.name}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl"
              >

                {/* Product card header */}
                <div className="relative overflow-hidden border-b border-slate-100 bg-white p-6 sm:p-8">

                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${product.accent}`} />

                  <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl transition group-hover:bg-teal-100/70" />

                  <div className="relative flex items-center justify-between gap-5">

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-700">
                        {product.category}
                      </span>

                      <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm font-semibold text-blue-700">
                        {product.tagline}
                      </p>
                    </div>

                    <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${product.iconBg} ${product.iconColor} shadow-sm sm:h-20 sm:w-20`}>
                      <Icon size={34} strokeWidth={1.7} />
                    </div>
                  </div>

                  <span className="pointer-events-none absolute bottom-0 right-7 text-7xl font-black text-blue-600/[0.04]">
                    {product.number}
                  </span>
                </div>

                {/* Product details */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">

                  <p className="text-sm leading-7 text-slate-600 sm:text-base">
                    {product.description}
                  </p>

                  <div className="mt-7">
                    <h4 className="text-sm font-bold text-slate-900">
                      Key Capabilities
                    </h4>

                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {product.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-teal-600"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-slate-100 pt-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Designed For
                    </span>

                    <p className="mt-2 text-sm font-medium text-slate-700">
                      {product.audience}
                    </p>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/button inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-all duration-300 hover:bg-blue-700 sm:w-auto"
                    >
                      Explore {product.name}

                      <ArrowUpRight
                        size={17}
                        className="transition-transform group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE MAVORA
      ===================================================== */}
      <section className="w-full bg-white px-5 py-16 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 lg:py-24">

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
              The Mavora Advantage
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              More Than Software.
              <span className="block bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
                A Better Way to Work.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base">
              We combine technology expertise with an understanding
              of business operations to develop solutions that deliver
              practical value. Our focus is helping organizations work
              smarter, operate efficiently and grow with confidence.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition-all hover:gap-3 hover:text-teal-700"
            >
              Work With Mavora
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">

            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-teal-50 text-blue-700">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          CUSTOM SOFTWARE SOLUTIONS
      ===================================================== */}
      <section className="relative w-full overflow-hidden bg-[#EBF3FF] px-5 py-16 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 lg:py-24">

        <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-blue-400/20 blur-[110px]" />

        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-teal-400/20 blur-[110px]" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-xs font-bold text-teal-800">
              <Code2 size={15} />
              Beyond Our Products
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Need Something Built Around Your Business?
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
              We also design and develop custom software, enterprise
              applications, AI-powered automation and integrated
              technology solutions tailored to your organization's
              requirements.
            </p>
          </div>

          <Link
            href="/services/software-development"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:scale-[1.02] hover:bg-blue-700"
          >
            Explore Our Solutions
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-teal-700 px-5 py-20 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 lg:py-24">

        <div className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.4)_1px,transparent_1px)] [background-size:40px_40px]" />

        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-white/10 blur-[100px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white">
            <Sparkles size={15} />
            Let's Move Business Forward
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Find the Right Technology for Your Business.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-blue-50 sm:text-base">
            Whether you need one of our software products or a custom-built
            digital solution, Mavora Technologies is ready to help you
            identify the right approach for your organization.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-4 text-sm font-bold text-blue-700 shadow-lg transition-all hover:scale-[1.02] hover:bg-blue-50"
            >
              Get in Touch
              <ArrowRight size={18} />
            </Link>

            <a
              href="mailto:info@mavoratechnologies.com"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-white/20"
            >
              Email Mavora
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
