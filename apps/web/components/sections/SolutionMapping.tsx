
import React from 'react';
import {
  ArrowRight, Workflow, MessageSquare, ChartNoAxesCombined,
  ShieldCheck, Users, Boxes, Globe, Settings2,
} from 'lucide-react';

const mappings = [
  {
    problem: 'Manual processes',
    solution: 'AI & workflow automation',
    description: 'Reduce repetitive work, streamline approvals and improve operational efficiency.',
    icon: Workflow,
    number: '01',
  },
  {
    problem: 'Disconnected customer data',
    solution: 'Integrated CRM systems',
    description: 'Bring customer communication, sales pipelines and service interactions together.',
    icon: Users,
    number: '02',
  },
  {
    problem: 'Limited business visibility',
    solution: 'Analytics & BI dashboards',
    description: 'Turn operational data into meaningful reports, KPIs and actionable insights.',
    icon: ChartNoAxesCombined,
    number: '03',
  },
  {
    problem: 'Digital security risks',
    solution: 'Cybersecurity solutions',
    description: 'Strengthen your systems with security assessments, controls and protection.',
    icon: ShieldCheck,
    number: '04',
  },
  {
    problem: 'Inventory inconsistencies',
    solution: 'POS & ERP platforms',
    description: 'Connect stock, procurement, sales and reporting through integrated systems.',
    icon: Boxes,
    number: '05',
  },
  {
    problem: 'Poor customer engagement',
    solution: 'Digital communication tools',
    description: 'Improve customer experiences through integrated digital channels and tools.',
    icon: MessageSquare,
    number: '06',
  },
  {
    problem: 'Outdated digital presence',
    solution: 'Modern web platforms',
    description: 'Create fast, accessible and conversion-focused digital experiences.',
    icon: Globe,
    number: '07',
  },
  {
    problem: 'Complex business operations',
    solution: 'Tailored enterprise systems',
    description: 'Digitize key workflows with systems designed around your organization.',
    icon: Settings2,
    number: '08',
  },
];

export const SolutionMapping: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#EBF3FF] py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-teal-300/20 blur-[120px]" />

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
        <div className="mx-auto mb-14 max-w-3xl text-center lg:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
            Challenges into opportunities
          </span>
          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Real challenges.
            <span className="block bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
              Practical technology solutions.
            </span>
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            We connect business needs with the right technology, helping organizations simplify operations and unlock new opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {mappings.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.number}
                className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/90 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-all group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>
                  <span className="text-sm font-black text-slate-200">{item.number}</span>
                </div>

                <div className="mt-8">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Business challenge
                  </span>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900">
                    {item.problem}
                  </h3>
                </div>

                <div className="my-5 flex items-center gap-2 text-blue-600">
                  <span className="h-px flex-1 bg-slate-100" />
                  <ArrowRight size={17} />
                  <span className="h-px flex-1 bg-slate-100" />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700">
                    Mavora solution
                  </span>
                  <h4 className="mt-2 text-base font-bold leading-snug text-blue-800">
                    {item.solution}
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-600 to-teal-400 transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
