
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Mail,
  MapPin,
  Target,
  Trophy,
  BriefcaseBusiness,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sales & Business Development Intern | Careers | Mavora Technologies',
  description:
    'Explore the Sales & Business Development Intern opportunity at Mavora Technologies in Kilimani, Nairobi. Applications close 23 December 2026.',
};

const responsibilities = [
  'Generate qualified leads and identify new business opportunities.',
  'Acquire clients by promoting Mavora’s products and services.',
  'Convert prospects into paying customers through effective sales engagement.',
  'Develop and maintain strategic client relationships.',
  'Contribute to revenue generation and achievement of sales targets.',
];

const qualifications = [
  'Diploma or Bachelor’s degree in Sales, Marketing, Business Administration, Entrepreneurship or a related field.',
  'Excellent communication, persuasion, negotiation and presentation skills.',
  'Demonstrated interest in technology sales and business development.',
  'Self-driven, proactive and results-oriented.',
  'Basic computer skills and familiarity with digital tools.',
];

const benefits = [
  'Practical experience in sales and business development.',
  'Mentorship from industry professionals.',
  'Exposure to real-world business operations.',
];

function ContentSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0">
      <div className="mb-5 border-b border-slate-200 pb-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-xl font-bold tracking-tight text-[#09265C] sm:text-2xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-[19px] w-[19px] shrink-0 text-teal-600"
            aria-hidden="true"
          />
          <span className="text-sm leading-6 text-slate-700 sm:text-[15px]">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

const applicationHref =
  'mailto:info@mavoratechnologies.com?subject=Application%20-%20Sales%20%26%20Business%20Development%20Intern';

export default function CareersPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-white text-slate-900">
      {/* Full-bleed page heading */}
      <header className="relative w-full overflow-hidden border-b border-blue-100 bg-[#EBF3FF]">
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
          className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-blue-300/25 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/3 h-[360px] w-[360px] rounded-full bg-teal-300/20 blur-[100px]"
        />

        <div className="relative w-full px-5 py-14 sm:px-8 sm:py-20 lg:px-14 xl:px-20">
          <div className="mx-auto w-full max-w-[1600px]">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-teal-800 shadow-sm">
                <BriefcaseBusiness className="h-3.5 w-3.5" aria-hidden="true" />
                Careers at Mavora Technologies
              </div>

              <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#09265C] sm:text-5xl lg:text-6xl">
                Sales &amp; Business Development Intern
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
                Help businesses discover the value of technology. Build client
                relationships, identify opportunities and contribute to
                Mavora’s business growth.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-blue-200/80 pt-6 text-sm text-slate-700">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Kilimani, Nairobi
                </span>
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Internship
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Deadline: 23 December 2026
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={applicationHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  Apply for this position
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#position-details"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-[#09265C] transition hover:border-blue-400 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  Read position details
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* One vacancy only */}
      <section
        id="position-details"
        className="w-full scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16 lg:px-14 xl:px-20"
      >
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                The opportunity
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#09265C] sm:text-3xl">
                About the role
              </h2>
              <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base">
                Mavora Technologies is seeking a motivated Sales &amp; Business
                Development Intern to support lead generation, client
                acquisition and business development. The role is suited to
                someone with strong communication skills, initiative and an
                interest in technology and business growth.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 border-t border-slate-200 pt-9 md:grid-cols-2 md:gap-x-12">
              <ContentSection
                eyebrow="What you will do"
                title="Key responsibilities"
              >
                <BulletList items={responsibilities} />
              </ContentSection>

              <ContentSection
                eyebrow="What you bring"
                title="Qualifications & requirements"
              >
                <BulletList items={qualifications} />
              </ContentSection>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-9">
              <ContentSection
                eyebrow="Your development"
                title="What you will gain"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <Trophy
                        className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-6 text-slate-700">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </ContentSection>
            </div>
          </div>

          {/* Application information sidebar */}
          <aside className="h-fit min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-8">
            <div className="border-b border-slate-200 px-6 py-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                Application details
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#09265C]">
                Interested in this role?
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Submit your CV and a brief cover letter by email.
              </p>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Send your application to
                </p>
                <a
                  href={applicationHref}
                  className="mt-2 inline-flex max-w-full items-start gap-2 break-all text-sm font-semibold text-blue-700 underline decoration-blue-200 underline-offset-4 hover:text-blue-900"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  info@mavoratechnologies.com
                </a>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Application deadline
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#09265C]">
                  <CalendarDays className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  23 December 2026
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Location
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#09265C]">
                  <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Kilimani, Nairobi
                </p>
              </div>

              <a
                href={applicationHref}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                Submit your application
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="text-center text-xs leading-5 text-slate-500">
                Only shortlisted candidates will be contacted.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
