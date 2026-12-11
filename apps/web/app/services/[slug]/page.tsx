
import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SERVICES_DATA } from '@/lib/services-data';
import {
  Bot,
  Code,
  Globe,
  Smartphone,
  ShieldAlert,
  Cloud,
  BarChart3,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Layers3,
  Target,
  ShieldCheck,
  Workflow,
  Sparkles,
  ChevronRight,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  Bot,
  Code,
  Globe,
  Smartphone,
  ShieldAlert,
  Cloud,
  BarChart3,
  RefreshCw,
};

const SERVICE_IMAGES: Record<string, string> = {
  'ai-development': 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485',
  'ai-automation': 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e',
  'cloud-devops': 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8',
  cloud: 'https://images.unsplash.com/photo-1510915228340-29c85a43dbfe',
  'mobile-app-development': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c',
  cybersecurity: 'https://images.unsplash.com/photo-1563986768609-322da13575f3',
  'web-development': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
  'custom-software': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
  'data-analytics': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
  'legacy-modernization': 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
};

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) {
    return { title: 'Service Not Found | Mavora Technologies' };
  }

  return {
    title: `${service.title} | Mavora Technologies`,
    description: service.shortDesc,
    openGraph: {
      title: `${service.title} | Mavora Technologies`,
      description: service.shortDesc,
      type: 'website',
    },
  };
}

export function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) notFound();

  const Icon = ICON_MAP[service.iconName] || Code;
  const imageSrc =
    SERVICE_IMAGES[slug] ||
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa';

  const processSteps = [
    {
      number: '01',
      title: 'Discover',
      desc: 'Understand your objectives, users, workflows and technical requirements.',
      icon: Target,
    },
    {
      number: '02',
      title: 'Plan & Design',
      desc: 'Define the solution architecture, delivery roadmap and implementation approach.',
      icon: Layers3,
    },
    {
      number: '03',
      title: 'Build & Validate',
      desc: 'Develop, integrate and test the solution against agreed requirements.',
      icon: Workflow,
    },
    {
      number: '04',
      title: 'Launch & Improve',
      desc: 'Deploy the solution and provide ongoing support and improvements.',
      icon: ShieldCheck,
    },
  ];

  return (
    <main className="w-full overflow-x-clip bg-white text-slate-900">

      {/* HERO */}
      <section className="relative isolate w-full overflow-hidden border-b border-blue-100 bg-[#EBF3FF]">
        <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="pointer-events-none absolute -left-32 top-10 h-[500px] w-[500px] rounded-full bg-blue-400/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full bg-teal-400/20 blur-[130px]" />

        <div className="relative z-10 w-full px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28 xl:px-20 2xl:px-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200 bg-white text-blue-700 shadow-sm">
                  <Icon size={24} />
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-800">
                  <span className="h-2 w-2 rounded-full bg-teal-500" />
                  Mavora technology services
                </span>
              </div>

              <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
                Technology designed around your business
              </p>

              <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl 2xl:text-7xl">
                {service.title}
              </h1>

              <p className="mt-6 max-w-3xl bg-gradient-to-r from-blue-700 via-teal-700 to-indigo-700 bg-clip-text text-xl font-bold leading-relaxed text-transparent sm:text-2xl">
                {service.tagline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                {service.whatWeProvide}
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/request-project"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-1 hover:bg-blue-700"
                >
                  Discuss Your Project <ArrowRight size={18} />
                </Link>
                <Link
                  href="/request-consultation"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white/80 px-7 py-4 text-sm font-bold text-slate-800 transition-all hover:border-teal-400 hover:bg-white"
                >
                  Book a Consultation <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-blue-200/70 pt-6 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-600" />
                  Business-focused delivery
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-600" />
                  Scalable solutions
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-600" />
                  Ongoing support
                </span>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-400/20 to-teal-300/20 blur-2xl" />
              <div className="relative rounded-[1.75rem] border border-white/80 bg-white/70 p-2 shadow-2xl shadow-blue-950/10 backdrop-blur-xl">
                <div className="relative h-[300px] overflow-hidden rounded-[1.25rem] bg-slate-100 sm:h-[400px] lg:h-[480px]">
                  <Image
                    src={imageSrc}
                    alt={`${service.title} at Mavora Technologies`}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B36]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal-300">
                      Engineered by Mavora
                    </span>
                    <p className="mt-2 max-w-sm text-2xl font-bold leading-tight text-white sm:text-3xl">
                      Technology that moves your business forward.
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-3 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:block lg:-left-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Sparkles size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Purpose-built</p>
                    <p className="text-xs text-slate-500">Technology solutions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE OVERVIEW / CHALLENGE */}
      <section className="w-full border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.17em] text-blue-700">
                Why this service matters
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Solve the challenge.
                <span className="block text-blue-700">Improve the way you work.</span>
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Organizations need technology that addresses real operational needs, not simply another tool to manage.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              <article className="rounded-2xl border border-rose-200 bg-rose-50/70 p-7 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-rose-600 shadow-sm">
                  <AlertTriangle size={23} />
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-rose-700">
                  The challenge
                </p>
                <p className="mt-3 text-sm leading-8 text-slate-700">
                  {service.problemStatement}
                </p>
              </article>

              <article className="rounded-2xl border border-teal-200 bg-teal-50/70 p-7 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
                  <CheckCircle2 size={23} />
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
                  The Mavora approach
                </p>
                <p className="mt-3 text-sm leading-8 text-slate-700">
                  {service.whatWeProvide}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="w-full bg-[#F7FAFF] py-20 sm:py-24">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
          <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.17em] text-teal-700">
                What we deliver
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Capabilities built for
                <span className="block text-blue-700">real-world requirements.</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                A practical set of capabilities designed to address your requirements and support your wider technology environment.
              </p>
            </div>
            <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 lg:flex">
              <Layers3 size={30} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {service.keyCapabilities.map((capability, index) => (
              <article
                key={`${capability}-${index}`}
                className="group flex min-h-[115px] items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                    Capability {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-2 text-sm font-bold leading-6 text-slate-800">
                    {capability}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS / TECH APPROACH */}
      <section className="w-full bg-white py-20 sm:py-24">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-3xl bg-[#0B2345] p-8 text-white sm:p-10 lg:col-span-7 lg:p-12">
              <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-[0.17em] text-teal-300">
                  Business outcomes
                </span>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                  Designed to deliver
                  <span className="block text-teal-300">meaningful value.</span>
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-8 text-blue-100/75">
                  Our approach focuses on practical improvements that help organizations operate more effectively and build for the future.
                </p>

                <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {service.benefits.map((benefit, index) => (
                    <div key={`${benefit}-${index}`} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-400/15 text-teal-300">
                        <CheckCircle2 size={15} />
                      </span>
                      <p className="text-sm leading-7 text-slate-200">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F7FAFF] p-8 sm:p-10 lg:col-span-5 lg:p-12">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                  <ShieldCheck size={24} />
                </div>
                <span className="mt-7 block text-xs font-bold uppercase tracking-[0.17em] text-blue-700">
                  Our technical approach
                </span>
                <h3 className="mt-4 text-2xl font-extrabold leading-tight text-slate-950 sm:text-3xl">
                  Built with purpose. Delivered with discipline.
                </h3>
                <p className="mt-5 text-sm leading-8 text-slate-600">
                  {service.techApproach}
                </p>
              </div>
              <Link
                href="/request-consultation"
                className="mt-9 inline-flex items-center gap-2 font-bold text-blue-700 transition-colors hover:text-teal-700"
              >
                Discuss your requirements <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="w-full border-y border-blue-100 bg-[#EBF3FF] py-20 sm:py-24">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
              Applications in practice
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Where this service
              <span className="block text-blue-700">creates value.</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Explore practical ways organizations can apply {service.title.toLowerCase()} to their operations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {service.useCases.map((useCase, index) => (
              <article
                key={`${useCase}-${index}`}
                className="group rounded-2xl border border-white bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5 sm:p-7"
              >
                <span className="text-xs font-black tracking-[0.15em] text-blue-600">
                  APPLICATION {String(index + 1).padStart(2, '0')}
                </span>
                <div className="my-6 h-1 w-10 rounded-full bg-gradient-to-r from-blue-600 to-teal-400 transition-all group-hover:w-16" />
                <h3 className="text-base font-bold leading-7 text-slate-900">
                  {useCase}
                </h3>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-teal-700">
                  Practical application <ChevronRight size={15} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS */}
      <section className="w-full bg-white py-20 sm:py-24">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
          <div className="mb-14 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.17em] text-teal-700">
              How we deliver
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              A clear path from
              <span className="block text-blue-700">requirements to results.</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Our delivery approach keeps your project structured, collaborative and focused on agreed objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <article
                  key={step.number}
                  className="relative rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <StepIcon size={22} />
                    </div>
                    <span className="text-3xl font-black text-slate-100">{step.number}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-bold text-slate-950">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{step.desc}</p>
                  {index < processSteps.length - 1 && (
                    <div className="absolute -right-3 top-12 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-blue-600 xl:flex">
                      <ArrowRight size={13} />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="w-full border-t border-slate-200 bg-[#F7FAFF] py-20 sm:py-24">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-8 lg:px-12">
            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.17em] text-blue-700">
                Helpful information
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Important details about our {service.title.toLowerCase()} services.
              </p>
            </div>

            <div className="space-y-3">
              {service.faqs.map((faq, index) => (
                <details
                  key={`${faq.question}-${index}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-blue-200 open:shadow-md sm:p-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                    <span className="flex items-start gap-3 text-sm font-bold leading-6 text-slate-900 sm:text-base">
                      <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 transition-transform group-open:rotate-90">
                      <ChevronRight size={17} />
                    </span>
                  </summary>
                  <p className="mt-4 border-l-2 border-teal-400 pl-8 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="w-full bg-white px-4 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-20 2xl:px-32">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B2345] via-blue-800 to-[#087E8B] px-7 py-14 text-center text-white sm:px-12 lg:px-20 lg:py-20">
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:28px_28px]" />

          <div className="relative z-10 mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-200">
              <Sparkles size={14} /> Let's work together
            </span>
            <h2 className="mt-7 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Let's make {service.title.toLowerCase()} work for your business.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100">
              Tell us what you want to achieve. Our team will help you assess your requirements and define a practical way forward.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/request-project"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-blue-900 transition-all hover:-translate-y-1 hover:bg-teal-200"
              >
                Request a Project <ArrowUpRight size={18} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                Explore All Services <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
