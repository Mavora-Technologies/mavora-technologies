
import React from 'react';
import {
  Search, Lightbulb, PenTool, Code2,
  ShieldCheck, Rocket, Headset, TrendingUp,
  ArrowUpRight,
} from 'lucide-react';

const steps = [
  { step: '01', title: 'Discover', desc: 'We understand your business, objectives, users and operational challenges.', icon: Search },
  { step: '02', title: 'Strategize', desc: 'We define the right technology approach, scope, priorities and roadmap.', icon: Lightbulb },
  { step: '03', title: 'Design', desc: 'We develop intuitive experiences and robust technical architecture.', icon: PenTool },
  { step: '04', title: 'Develop', desc: 'Our team builds secure, scalable and reliable digital solutions.', icon: Code2 },
  { step: '05', title: 'Quality Assure', desc: 'We validate functionality, performance, usability and security.', icon: ShieldCheck },
  { step: '06', title: 'Deploy', desc: 'We implement, configure and launch your solution into production.', icon: Rocket },
  { step: '07', title: 'Support', desc: 'We provide technical assistance, maintenance and continuous improvements.', icon: Headset },
  { step: '08', title: 'Scale', desc: 'We use insights and evolving requirements to help your solution grow.', icon: TrendingUp },
];

export const HowWeWork: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#071B36] py-20 sm:py-24 lg:py-28 text-white">
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#60A5FA_1px,transparent_1px)] [background-size:30px_30px]" />
      <div className="absolute -top-40 right-0 h-[450px] w-[450px] rounded-full bg-blue-500/20 blur-[130px]" />
      <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-teal-400/10 blur-[130px]" />

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
        <div className="mb-14 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              Our delivery framework
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              From business challenge
              <span className="block bg-gradient-to-r from-blue-300 via-teal-300 to-cyan-200 bg-clip-text text-transparent">
                to measurable impact.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              A structured, collaborative approach that turns ideas into dependable technology and long-term business value.
            </p>
          </div>
          <div className="max-w-xs border-l-2 border-teal-400 pl-5">
            <p className="text-sm font-semibold text-white">One connected process.</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Clear milestones, accountable delivery and continuous improvement at every stage.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.step}
                className="group relative min-h-[230px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/40 hover:bg-white/[0.08] sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-400/10 text-teal-300 transition-colors group-hover:bg-teal-400 group-hover:text-slate-950">
                    <Icon size={22} />
                  </div>
                  <span className="text-4xl font-black tracking-tight text-white/10">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.desc}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-400 to-teal-300 transition-all duration-500 group-hover:w-full" />
                {index < steps.length - 1 && (
                  <span className="sr-only">Next stage follows.</span>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">
            Every project is tailored to its objectives, complexity and delivery requirements.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 font-semibold text-teal-300 transition-colors hover:text-white"
          >
            Start a conversation <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};
