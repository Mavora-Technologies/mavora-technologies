
import React from 'react';
import Link from 'next/link';
import {
  ArrowRight, ExternalLink, Utensils, ShoppingCart,
  GraduationCap, HeartPulse, ArrowUpRight,
} from 'lucide-react';

const products = [
  {
    name: 'Servora',
    category: 'HOSPITALITY TECHNOLOGY',
    tagline: 'Simplify service. Grow smarter.',
    description: 'An integrated restaurant and hotel management platform connecting point of sale, orders, kitchen operations, inventory and business reporting.',
    href: 'https://servorapos.co.ke/',
    icon: Utensils,
    accent: 'from-orange-500 to-amber-400',
    light: 'bg-orange-50',
    iconColor: 'text-orange-600',
    number: '01',
    features: ['Restaurant & hotel operations', 'POS and order management', 'Kitchen and inventory control'],
  },
  {
    name: 'SokoPoint',
    category: 'RETAIL & WHOLESALE',
    tagline: 'Smarter sales. Better stock control.',
    description: 'A business management and POS platform designed to simplify retail, wholesale, inventory and multi-branch operations.',
    href: 'https://sokopoint.mavoratechnologies.com/',
    icon: ShoppingCart,
    accent: 'from-teal-500 to-cyan-400',
    light: 'bg-teal-50',
    iconColor: 'text-teal-700',
    number: '02',
    features: ['Retail and wholesale POS', 'Inventory and stock management', 'Multi-branch operations'],
  },
  {
    name: 'Elimix',
    category: 'EDUCATION TECHNOLOGY',
    tagline: 'Simplifying school management.',
    description: 'A school management platform bringing student records, admissions, fees, academics, examinations and parent engagement together.',
    href: 'https://elimix.mavoratechnologies.com/',
    icon: GraduationCap,
    accent: 'from-blue-600 to-indigo-400',
    light: 'bg-blue-50',
    iconColor: 'text-blue-700',
    number: '03',
    features: ['Student information management', 'Fees and academic administration', 'Examinations and reporting'],
  },
  {
    name: 'SmartCare',
    category: 'PHARMACY TECHNOLOGY',
    tagline: 'Smarter sales. Better care.',
    description: 'A pharmacy management and POS solution designed to streamline medicine sales, inventory, expiry monitoring and daily operations.',
    href: 'https://smartcare.mavoratechnologies.com/',
    icon: HeartPulse,
    accent: 'from-rose-500 to-pink-400',
    light: 'bg-rose-50',
    iconColor: 'text-rose-600',
    number: '04',
    features: ['Pharmacy point of sale', 'Medicine inventory management', 'Expiry and sales monitoring'],
  },
];

export function ProductsShowcase() {
  return (
    <section id="products" className="relative w-full overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-100/50 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-teal-100/40 blur-[120px]" />

      <div className="relative w-full px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32">
        <div className="mb-14 flex flex-col gap-7 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              Products by Mavora
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Software built around
              <span className="block bg-gradient-to-r from-blue-700 via-teal-600 to-indigo-600 bg-clip-text text-transparent">
                the way businesses work.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Purpose-built platforms that help organizations manage operations, connect teams and make better business decisions.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-3 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-900 shadow-sm transition-all hover:border-blue-300 hover:text-blue-700"
          >
            Explore our portfolio <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <article
                key={product.name}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-950/10"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${product.accent}`} />
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${product.light} ${product.iconColor}`}>
                      <Icon size={27} strokeWidth={1.8} />
                    </div>
                    <span className="text-3xl font-black text-slate-100">{product.number}</span>
                  </div>

                  <span className="mt-8 text-[10px] font-extrabold tracking-[0.16em] text-slate-400">
                    {product.category}
                  </span>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-slate-700">{product.tagline}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-500">{product.description}</p>

                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs leading-5 text-slate-600">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-bold text-slate-900 transition-colors hover:text-blue-700"
                  >
                    Explore {product.name}
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 transition-all group-hover:bg-blue-600 group-hover:text-white">
                      <ExternalLink size={15} />
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-blue-100 bg-gradient-to-r from-[#EBF3FF] via-white to-teal-50 p-7 sm:p-9 lg:flex lg:items-center lg:justify-between lg:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Need something different?</p>
            <h3 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">
              Your business. Your workflows. Your software.
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              We also design and develop custom software tailored to your organization's unique requirements.
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-6 inline-flex shrink-0 items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-teal-600 lg:mt-0"
          >
            Discuss a custom solution <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
