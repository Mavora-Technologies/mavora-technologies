
import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MessageSquare, Sparkles } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-20 2xl:px-32">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B2345] via-blue-800 to-[#087E8B] px-7 py-14 text-center text-white sm:px-12 lg:px-20 lg:py-20">
        <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-20 -bottom-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-teal-300/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-200">
            <Sparkles size={14} /> Let's build something meaningful
          </span>

          <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-6xl">
            Ready to turn your
            <span className="block text-teal-200">next idea into reality?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
            Let's discuss your business goals and explore how the right technology can help you work smarter, operate better and grow with confidence.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-blue-900 shadow-xl transition-all hover:-translate-y-1 hover:bg-teal-200 sm:w-auto"
            >
              Start a Project <ArrowUpRight size={18} />
            </Link>
            <a
              href="https://wa.me/254795707823"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-white/20 sm:w-auto"
            >
              <MessageSquare size={17} /> Talk to our team
            </a>
          </div>

          <p className="mt-8 text-xs text-blue-100/70">
            Mavora Technologies · Kilimani, Nairobi, Kenya
          </p>
        </div>
      </div>
    </section>
  );
};
