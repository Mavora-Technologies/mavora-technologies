
import React from 'react';
import Link from 'next/link';
import {
  Bot, Code2, Globe, Smartphone, ShieldCheck,
  Cloud, BarChart3, RefreshCw, ArrowUpRight,
} from 'lucide-react';

const services = [
  { title: 'AI & Business Automation', slug: 'ai-automation', icon: Bot, desc: 'Intelligent workflows, AI-powered tools, chatbots and process automation.' },
  { title: 'Web Development', slug: 'web-development', icon: Globe, desc: 'Modern websites, web applications and digital platforms.' },
  { title: 'Mobile Applications', slug: 'mobile-development', icon: Smartphone, desc: 'User-focused mobile applications for Android and iOS.' },
  { title: 'Cybersecurity', slug: 'cybersecurity', icon: ShieldCheck, desc: 'Security assessments, infrastructure protection and risk reduction.' },
  { title: 'Cloud & IT Solutions', slug: 'cloud-it', icon: Cloud, desc: 'Cloud infrastructure, migration, backup and managed IT services.' },
  { title: 'Data Analytics', slug: 'data-analytics', icon: BarChart3, desc: 'Business intelligence, analytics dashboards and performance insights.' },
  { title: 'Digital Transformation', slug: 'digital-transformation', icon: RefreshCw, desc: 'Modernize systems, processes and organizational capabilities.' },
];

export const ServicesGrid: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#F7FAFF] py-20 sm:py-24 lg:py-28">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-100/70 blur-[120px]" />

      <div className="relative w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
        <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
              What we do
            </span>
            <h2 className="mt-6 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Technology capabilities for
              <span className="block text-blue-700">a changing business world.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              From software engineering to intelligent automation, we bring the technical expertise and strategic thinking needed to solve complex challenges.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-bold text-blue-700 transition-colors hover:text-teal-700"
            >
              View all services <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <article className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl bg-[#0B2345] p-7 text-white sm:p-9 lg:col-span-5 lg:min-h-[490px]">
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-blue-300/10" />
            <div className="absolute -right-5 -top-5 h-52 w-52 rounded-full border border-teal-300/15" />
            <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px]" />

            <div className="relative z-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-300">
                <Code2 size={30} />
              </div>
              <span className="mt-10 block text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
                Featured capability
              </span>
              <h3 className="mt-4 max-w-md text-3xl font-bold leading-tight sm:text-4xl">
                Custom Software Development
              </h3>
              <p className="mt-5 max-w-md text-sm leading-8 text-blue-100/75">
                Build business systems that fit your operations. From enterprise platforms and ERP solutions to CRM, POS and workflow management applications.
              </p>
            </div>

            <Link
              href="/services/software-development"
              className="relative z-10 mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-blue-950 transition-all hover:bg-teal-300"
            >
              Explore software development <ArrowUpRight size={17} />
            </Link>
          </article>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex min-h-[220px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-all group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={23} />
                    </div>
                    <span className="text-xs font-bold text-slate-300">0{index + 1}</span>
                  </div>
                  <div className="mt-8">
                    <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">{service.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-blue-700">
                      Learn more <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
