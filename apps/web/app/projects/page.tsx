'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  FolderKanban,
  Layers3,
  Building2,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '@/lib/projects-data';

const CATEGORIES = [
  { key: 'all', label: 'All projects' },
  { key: 'ai-automation', label: 'AI & Automation' },
  { key: 'software-development', label: 'Software Development' },
  { key: 'cybersecurity', label: 'Cybersecurity' },
  { key: 'cloud-it', label: 'Cloud & IT' },
  { key: 'mobile-development', label: 'Mobile Apps' },
] as const;

type CategoryKey = (typeof CATEGORIES)[number]['key'];

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group relative grid min-w-0 grid-cols-1 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.07] lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-700 via-teal-500 to-indigo-500" />

      <div className="flex min-w-0 flex-col p-6 pt-8 sm:p-8 sm:pt-9 lg:p-9">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-blue-800">
            {project.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
            <Building2 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            {project.clientIndustry}
          </span>
        </div>

        <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 transition-colors group-hover:text-blue-800 sm:text-3xl">
          {project.title}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-[15px]">
          {project.summary}
        </p>

        <div className="mt-7 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="min-w-0 rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-amber-900">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              The challenge
            </p>
            <p className="break-words text-sm leading-6 text-slate-700">
              {project.challenge}
            </p>
          </div>
          <div className="min-w-0 rounded-2xl border border-teal-100 bg-teal-50/70 p-4">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-teal-900">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              Our solution
            </p>
            <p className="break-words text-sm leading-6 text-slate-700">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-7 border-t border-slate-100 pt-5">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Technology stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, index) => (
              <span
                key={`${project.id}-${tech}-${index}`}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-600"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <aside className="relative flex min-w-0 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071F55] via-[#082F78] to-[#075B91] p-6 text-white sm:p-8 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl"
        />
        <div className="relative">
          <div className="flex items-center gap-2 border-b border-white/15 pb-5 text-xs font-bold uppercase tracking-[0.13em] text-cyan-200">
            <Layers3 className="h-4 w-4" aria-hidden="true" />
            Business impact
          </div>
          <ul className="mt-6 space-y-4">
            {project.impactMetrics.map((metric, index) => (
              <li key={`${project.id}-impact-${index}`} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-teal-300"
                  aria-hidden="true"
                />
                <span className="text-sm leading-6 text-blue-50">{metric}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start xl:flex-row xl:items-center">
          <span className="text-xs font-semibold text-blue-200">
            Mavora engineering
          </span>
          <Link
            href="/request-project"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#09265C] transition hover:bg-cyan-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#082F78]"
          >
            Build something similar
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </article>
  );
}

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS_DATA;
    return PROJECTS_DATA.filter(
      (project) => project.category === activeCategory,
    );
  }, [activeCategory]);

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-white text-slate-900">
      {/* Page introduction */}
      <section className="relative w-full overflow-hidden border-b border-blue-100 bg-[#EBF3FF]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(#2563EB 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-blue-300/25 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-1/4 h-[360px] w-[360px] rounded-full bg-teal-300/20 blur-[100px]"
        />

        <div className="relative w-full px-4 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-20 2xl:px-32">
          <div className="mx-auto grid w-full max-w-[1800px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] lg:gap-16">
            <div className="max-w-4xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                Our work
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Engineered solutions.
                <span className="block bg-gradient-to-r from-blue-700 via-teal-600 to-indigo-600 bg-clip-text text-transparent">
                  Measurable impact.
                </span>
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
                Explore how Mavora Technologies approaches complex operational
                challenges through software engineering, AI and automation,
                cybersecurity, cloud infrastructure and digital products.
              </p>
            </div>

            <div className="rounded-3xl border border-blue-100 bg-white/85 p-6 shadow-lg shadow-blue-950/[0.04] backdrop-blur sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <FolderKanban className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-6 text-sm font-semibold text-slate-500">
                Project portfolio
              </p>
              <p className="mt-1 text-4xl font-extrabold tracking-tight text-slate-950">
                {PROJECTS_DATA.length.toString().padStart(2, '0')}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Project {PROJECTS_DATA.length === 1 ? 'profile' : 'profiles'} in
                this portfolio. Browse by capability to explore the work.
              </p>
              <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 text-xs font-semibold text-teal-700">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Built around real business needs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio and category filters */}
      <section className="w-full bg-white px-4 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-20 2xl:px-32">
        <div className="mx-auto w-full max-w-[1800px]">
          <div className="mb-9 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-800">
                Case studies
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Selected engineering projects
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Review the challenge, solution, technology stack and business
                impact associated with each project.
              </p>
            </div>
            <p className="text-sm font-semibold text-slate-500" aria-live="polite">
              Showing{' '}
              <span className="text-slate-950">{filteredProjects.length}</span>{' '}
              of <span className="text-slate-950">{PROJECTS_DATA.length}</span>{' '}
              projects
            </p>
          </div>

          <div
            className="mb-10 flex gap-2 overflow-x-auto pb-3 sm:flex-wrap sm:overflow-visible"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category.key;
              const count =
                category.key === 'all'
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter(
                      (project) => project.category === category.key,
                    ).length;

              return (
                <button
                  key={category.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category.key)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                    selected
                      ? 'border-blue-700 bg-blue-700 text-white shadow-md shadow-blue-700/15'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800'
                  }`}
                >
                  {category.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      selected
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-7">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project: ProjectItem) => (
                <ProjectCard key={project.id} project={project} />
              ))
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm">
                  <FolderKanban className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  No projects in this category yet
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Select another category to explore the portfolio.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
                >
                  View all projects
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact call to action */}
      <section className="w-full border-t border-blue-100 bg-[#EBF3FF] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-20 2xl:px-32">
        <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-8 rounded-3xl border border-blue-100 bg-gradient-to-r from-white via-white to-teal-50 p-7 shadow-sm sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              Have a challenge to solve?
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Let’s build the right solution for your business.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Tell us what your organization needs. Our team can help scope a
              custom software project or explore ways to improve an existing
              platform.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/request-project"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/request-consultation"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-blue-300 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Request consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
