
import React from 'react';
import {
  Lightbulb, ShieldCheck, Target, Layers3,
  Headphones, TrendingUp, ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';

const values = [
  {
    icon: Lightbulb,
    title: 'Intelligent Innovation',
    description: 'We apply modern technologies and practical innovation to solve real operational challenges.',
  },
  {
    icon: ShieldCheck,
    title: 'Security by Design',
    description: 'We consider data protection, access control and system security throughout delivery.',
  },
  {
    icon: Target,
    title: 'Business-Driven',
    description: 'Every solution is aligned with business objectives, operational needs and measurable outcomes.',
  },
  {
    icon: Layers3,
    title: 'Built to Scale',
    description: 'We develop flexible architectures that can evolve as your organization grows.',
  },
  {
    icon: Headphones,
    title: 'Long-Term Partnership',
    description: 'Our engagement extends beyond deployment through support, maintenance and improvement.',
  },
  {
    icon: TrendingUp,
    title: 'Measurable Value',
    description: 'We focus on efficiency, visibility and technology investments that make a practical difference.',
  },
];

export const ValueProposition: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-100/50 blur-[120px]" />

      <div className="relative w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              The Mavora difference
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Technology should move your business
              <span className="block text-blue-700">forward.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600">
              We combine engineering expertise, business understanding and dependable delivery to create digital solutions that make organizations more effective.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Whether you need a custom platform, modern infrastructure or intelligent automation, we focus on technology that serves a clear purpose.
            </p>

            <Link
              href="/company"
              className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700 transition-colors hover:text-teal-700"
            >
              Discover Mavora <ArrowUpRight size={18} />
            </Link>

            <div className="mt-12 rounded-2xl bg-gradient-to-br from-[#0B2345] to-blue-800 p-7 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-300">
                Our commitment
              </p>
              <p className="mt-4 text-xl font-semibold leading-relaxed sm:text-2xl">
                Practical technology. Thoughtful engineering. Lasting business value.
              </p>
              <div className="mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-300 to-teal-300" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`group rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5 sm:p-7 ${
                    index === 0 || index === 5
                      ? 'border-blue-100 bg-[#F3F7FF]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100/80 text-blue-700 transition-all group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={23} />
                    </div>
                    <span className="text-xs font-bold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
