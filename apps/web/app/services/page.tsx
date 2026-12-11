
import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Code2,
  Bot,
  Globe,
  Smartphone,
  ShieldCheck,
  Cloud,
  BarChart3,
  RefreshCw,
  Database,
  Workflow,
  Network,
  Layers3,
  Rocket,
  Headset,
  Lightbulb,
  LockKeyhole,
  Gauge,
  ChevronRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Technology Services & Digital Solutions | Mavora Technologies',
  description:
    'Explore Mavora Technologies services including custom software development, AI automation, web and mobile development, cybersecurity, cloud solutions, data analytics, and digital transformation.',
};

const services = [
  {
    number: '01',
    slug: 'software-development',
    title: 'Custom Software Development',
    category: 'Enterprise Software',
    description:
      'Purpose-built software applications designed around your business processes, operational requirements, and long-term objectives.',
    icon: Code2,
    accent: 'blue',
    capabilities: [
      'Enterprise applications',
      'ERP, CRM and business systems',
      'Custom platforms and portals',
      'API and system integrations',
    ],
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
    imageAlt: 'Custom software development and programming',
  },
  {
    number: '02',
    slug: 'ai-automation',
    title: 'AI & Business Automation',
    category: 'Intelligent Technology',
    description:
      'Use artificial intelligence and intelligent automation to streamline workflows, improve productivity, and make better use of business data.',
    icon: Bot,
    accent: 'indigo',
    capabilities: [
      'AI-powered applications',
      'Business process automation',
      'Intelligent chatbots and assistants',
      'Workflow optimization',
    ],
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995',
    imageAlt: 'Artificial intelligence and automation technology',
  },
  {
    number: '03',
    slug: 'web-development',
    title: 'Web Development',
    category: 'Digital Experiences',
    description:
      'Modern, responsive websites and web applications that strengthen your digital presence and create better experiences for customers.',
    icon: Globe,
    accent: 'cyan',
    capabilities: [
      'Corporate websites',
      'E-commerce platforms',
      'Web applications',
      'CMS and customer portals',
    ],
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    imageAlt: 'Modern web development workspace',
  },
  {
    number: '04',
    slug: 'mobile-development',
    title: 'Mobile Application Development',
    category: 'Mobile Solutions',
    description:
      'Powerful mobile applications that connect your business with customers, employees, and services wherever they are.',
    icon: Smartphone,
    accent: 'violet',
    capabilities: [
      'Android applications',
      'iOS applications',
      'Cross-platform development',
      'Mobile business solutions',
    ],
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c',
    imageAlt: 'Mobile application development',
  },
  {
    number: '05',
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    category: 'Security & Risk Management',
    description:
      'Strengthen your digital environment through security-focused solutions that help protect systems, information, infrastructure, and users.',
    icon: ShieldCheck,
    accent: 'emerald',
    capabilities: [
      'Security assessments',
      'Vulnerability management',
      'Access control and protection',
      'Security awareness and consulting',
    ],
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b',
    imageAlt: 'Cybersecurity and digital protection',
  },
  {
    number: '06',
    slug: 'cloud-it',
    title: 'Cloud & IT Solutions',
    category: 'Infrastructure & Technology',
    description:
      'Build reliable technology environments through cloud infrastructure, IT support, deployment, and modern infrastructure solutions.',
    icon: Cloud,
    accent: 'sky',
    capabilities: [
      'Cloud infrastructure',
      'Cloud migration and deployment',
      'IT infrastructure management',
      'Technical support and consulting',
    ],
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
    imageAlt: 'Cloud computing and connected infrastructure',
  },
  {
    number: '07',
    slug: 'data-analytics',
    title: 'Data Analytics & Business Intelligence',
    category: 'Data & Insights',
    description:
      'Transform organizational data into meaningful insights through analytics, reporting systems, and interactive business intelligence dashboards.',
    icon: BarChart3,
    accent: 'amber',
    capabilities: [
      'Business intelligence dashboards',
      'Data visualization',
      'Reporting and analytics',
      'Data integration and management',
    ],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    imageAlt: 'Business intelligence and data analytics',
  },
  {
    number: '08',
    slug: 'digital-transformation',
    title: 'Digital Transformation & Consulting',
    category: 'Business Transformation',
    description:
      'Modernize business operations through technology strategy, process digitization, system modernization, and practical technical consulting.',
    icon: RefreshCw,
    accent: 'teal',
    capabilities: [
      'Digital transformation strategy',
      'Business process digitization',
      'Technology consulting',
      'Legacy system modernization',
    ],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
    imageAlt: 'Digital transformation and business technology',
  },
];

const benefits = [
  {
    icon: Lightbulb,
    title: 'Business-Led Innovation',
    description:
      'We start with your business objectives and develop technology that addresses real operational challenges.',
  },
  {
    icon: LockKeyhole,
    title: 'Security-Conscious Delivery',
    description:
      'Security, reliability, and responsible technology practices are considered throughout solution development.',
  },
  {
    icon: Layers3,
    title: 'Integrated Solutions',
    description:
      'We help connect applications, processes, and data to create a more coordinated technology environment.',
  },
  {
    icon: Gauge,
    title: 'Scalable Architecture',
    description:
      'Our solutions are designed to support evolving requirements, growing operations, and future opportunities.',
  },
];

const deliverySteps = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand your business, challenges, users, and technology requirements.',
    icon: Lightbulb,
  },
  {
    number: '02',
    title: 'Strategize',
    description:
      'Define the solution, technical architecture, scope, and implementation roadmap.',
    icon: Layers3,
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Design, build, integrate, and validate solutions through structured delivery.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Deploy & Support',
    description:
      'Implement your solution and provide ongoing technical assistance as required.',
    icon: Rocket,
  },
];

const accentStyles: Record<
  string,
  { icon: string; label: string; line: string; glow: string }
> = {
  blue: {
    icon: 'bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white',
    label: 'text-blue-700',
    line: 'from-blue-600 to-blue-400',
    glow: 'bg-blue-100',
  },
  indigo: {
    icon: 'bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white',
    label: 'text-indigo-700',
    line: 'from-indigo-600 to-blue-400',
    glow: 'bg-indigo-100',
  },
  cyan: {
    icon: 'bg-cyan-50 text-cyan-700 group-hover:bg-cyan-600 group-hover:text-white',
    label: 'text-cyan-700',
    line: 'from-cyan-600 to-blue-400',
    glow: 'bg-cyan-100',
  },
  violet: {
    icon: 'bg-violet-50 text-violet-700 group-hover:bg-violet-600 group-hover:text-white',
    label: 'text-violet-700',
    line: 'from-violet-600 to-indigo-400',
    glow: 'bg-violet-100',
  },
  emerald: {
    icon: 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white',
    label: 'text-emerald-700',
    line: 'from-emerald-600 to-teal-400',
    glow: 'bg-emerald-100',
  },
  sky: {
    icon: 'bg-sky-50 text-sky-700 group-hover:bg-sky-600 group-hover:text-white',
    label: 'text-sky-700',
    line: 'from-sky-600 to-blue-400',
    glow: 'bg-sky-100',
  },
  amber: {
    icon: 'bg-amber-50 text-amber-700 group-hover:bg-amber-500 group-hover:text-white',
    label: 'text-amber-700',
    line: 'from-amber-500 to-orange-400',
    glow: 'bg-amber-100',
  },
  teal: {
    icon: 'bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white',
    label: 'text-teal-700',
    line: 'from-teal-600 to-cyan-400',
    glow: 'bg-teal-100',
  },
};

export default function ServicesPage() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">

      {/* HERO */}
      <section className="relative isolate w-full overflow-hidden border-b border-blue-100 bg-[#EBF3FF]">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#2563EB_1px,transparent_1px)] [background-size:30px_30px] lg:[background-size:38px_38px]" />
        <div className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-400/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-teal-400/20 blur-[130px]" />

        <div className="relative z-10 mx-auto w-full px-4 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 md:px-12 lg:px-16 lg:pb-28 lg:pt-28 xl:px-24 2xl:px-32">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

            <div className="lg:col-span-7">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-800 shadow-sm backdrop-blur-md sm:text-sm">
                <Sparkles className="h-4 w-4 text-teal-600" />
                Our Technology Services
              </div>

              <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl md:text-6xl xl:text-7xl">
                Technology that moves your{' '}
                <span className="bg-gradient-to-r from-blue-700 via-teal-600 to-indigo-700 bg-clip-text text-transparent">
                  business forward.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-slate-700 sm:text-xl lg:text-2xl">
                From custom software and intelligent automation to
                cybersecurity and digital transformation, we deliver
                technology solutions built around business needs.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Mavora Technologies helps organizations modernize
                operations, strengthen digital capabilities, and build
                technology foundations for sustainable growth.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="#our-services"
                  className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition-all hover:-translate-y-1 hover:bg-blue-700"
                >
                  Explore Our Services
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/request-consultation"
                  className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-300 bg-white/80 px-7 py-4 font-bold text-slate-800 shadow-sm backdrop-blur transition-all hover:-translate-y-1 hover:border-blue-300 hover:bg-white"
                >
                  Book a Consultation
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
                {[
                  'Business-focused solutions',
                  'Secure technology',
                  'Scalable delivery',
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-400/20 via-teal-300/20 to-indigo-400/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/70 p-2 shadow-2xl shadow-blue-900/10 backdrop-blur-xl sm:p-3">
                <div className="relative overflow-hidden rounded-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                    alt="Technology professionals collaborating on digital solutions"
                    width={1200}
                    height={1000}
                    priority
                    unoptimized
                    className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px] xl:h-[550px]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
                      Technology with purpose
                    </p>
                    <h2 className="mt-3 max-w-sm text-2xl font-bold leading-tight text-white sm:text-3xl">
                      Turning business challenges into digital opportunities.
                    </h2>
                  </div>
                </div>
              </div>

              <div className="relative mx-4 -mt-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:absolute sm:-bottom-7 sm:-left-9 sm:mx-0 sm:mt-0 sm:max-w-[275px] sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Network className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Connected Technology
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Solutions designed to work together
                    </p>
                  </div>
                  <CheckCircle2 className="ml-auto h-5 w-5 shrink-0 text-teal-600" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="w-full border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full gap-8 px-4 sm:px-8 md:px-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-16 xl:px-24 2xl:px-32">
          <div className="lg:col-span-7">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
              What we do
            </span>
            <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              One technology partner. Multiple ways to transform your business.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-8 text-slate-600 sm:text-lg">
              Every organization has different technology requirements.
              We bring together software engineering, intelligent
              automation, infrastructure, security, and digital expertise
              to help you address them.
            </p>
          </div>
        </div>
      </section>

      {/* ALL SERVICES */}
      <section
        id="our-services"
        className="w-full bg-[#F7FAFF] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32">

          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
                Our expertise
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Comprehensive technology services.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Explore our core service areas and discover how we can help
                your organization solve challenges, improve efficiency, and
                achieve more through technology.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-xl border border-blue-100 bg-white px-5 py-3 text-sm font-bold text-blue-800 shadow-sm lg:self-auto">
              <Layers3 className="h-5 w-5" />
              8 Core Service Areas
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              const style = accentStyles[service.accent];

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/5"
                >
                  <div className="relative h-48 overflow-hidden sm:h-56">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      width={900}
                      height={600}
                      unoptimized
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/90 text-blue-700 shadow-lg backdrop-blur-md">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="absolute bottom-5 left-5">
                      <span className="rounded-full border border-white/25 bg-slate-950/30 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                        {service.category}
                      </span>
                    </div>

                    <span className="absolute right-5 top-5 text-2xl font-black text-white/70">
                      {service.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-xl font-bold leading-snug text-slate-950 transition-colors group-hover:text-blue-700 sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                      {service.description}
                    </p>

                    <div className="mt-6 space-y-3">
                      {service.capabilities.map((capability) => (
                        <div
                          key={capability}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                          <span>{capability}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto pt-7">
                      <div className="mb-5 h-px w-full bg-slate-100" />

                      <div className={`flex items-center justify-between text-sm font-bold ${style.label}`}>
                        <span>Explore Service</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>

                      <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full w-0 bg-gradient-to-r ${style.line} transition-all duration-500 group-hover:w-full`} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY MAVORA */}
      <section className="relative w-full overflow-hidden bg-slate-950 py-20 text-white sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-teal-500/10 blur-[120px]" />

        <div className="relative z-10 mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

            <div className="lg:col-span-5">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-teal-300">
                Why Mavora Technologies
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Technology should create value, not complexity.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                We combine technical expertise with a business-focused
                approach to deliver practical, reliable, and scalable
                technology solutions.
              </p>

              <Link
                href="/about"
                className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 font-bold text-slate-950 transition-all hover:bg-teal-50"
              >
                Discover Mavora
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:border-teal-400/40 hover:bg-white/[0.08] sm:p-7"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-teal-400/20 text-teal-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-sm font-bold text-slate-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS */}
      <section className="w-full bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32">

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
              Our approach
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              From business challenges to technology solutions.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              We follow a structured approach to understand your needs,
              develop the right solution, and support successful delivery.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {deliverySteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative">
                  <div className="h-full rounded-2xl border border-slate-200 bg-[#F7FAFF] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl sm:p-8">
                    <div className="mb-8 flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="text-3xl font-black text-slate-200">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-950">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                      {step.description}
                    </p>
                  </div>

                  {index !== deliverySteps.length - 1 && (
                    <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-blue-300 xl:block">
                      <ChevronRight className="h-6 w-6" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-slate-950 py-20 text-white sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-teal-400/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-indigo-400/20 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:28px_28px]" />

        <div className="relative z-10 mx-auto flex w-full flex-col items-center px-4 text-center sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32">
          <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-teal-300 backdrop-blur">
            <Headset className="h-8 w-8" />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
            Let&apos;s work together
          </span>

          <h2 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-6xl">
            Let&apos;s find the right technology solution for your business.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
            Whether you need a new software platform, intelligent automation,
            stronger cybersecurity, or a complete digital transformation,
            Mavora is ready to help you move forward.
          </p>

          <div className="mt-9 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
            <Link
              href="/request-project"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-800 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50"
            >
              Start a Project
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/request-consultation"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur transition-all hover:bg-white/20"
            >
              Book a Consultation
            </Link>
          </div>

          <p className="mt-8 text-sm text-blue-200">
            Mavora Technologies Ltd. · Technology built around your business.
          </p>
        </div>
      </section>
    </main>
  );
}
