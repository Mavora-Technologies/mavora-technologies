
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Utensils,
  ShoppingCart,
  GraduationCap,
  HeartPulse,
} from 'lucide-react';

const products = [
  {
    name: 'Servora',
    category: 'HOSPITALITY MANAGEMENT',
    description:
      'An integrated restaurant and hotel management platform simplifying POS, orders, inventory, kitchen operations and hospitality management.',
    href: 'https://servorapos.co.ke/',
    icon: Utensils,
    color: 'from-orange-500/10 to-amber-500/5',
    accent: 'text-orange-600',
    label: 'Explore Servora',
  },
  {
    name: 'SokoPoint',
    category: 'RETAIL & WHOLESALE',
    description:
      'Smarter retail operations through integrated point of sale, inventory control, stock management and multi-branch business operations.',
    href: 'https://sokopoint.mavoratechnologies.com/',
    external: true,
    icon: ShoppingCart, 
    color: 'from-teal-500/10 to-cyan-500/5',
    accent: 'text-teal-600',
    label: 'Explore SokoPoint',
  },
  {
    name: 'Elimix',
    category: 'EDUCATION MANAGEMENT',
    description:
      'A complete school management platform connecting student records, admissions, fees, academics, examinations and parent engagement.',
    href: 'https://elimix.mavoratechnologies.com/',
    icon: GraduationCap,
    color: 'from-blue-500/10 to-indigo-500/5',
    accent: 'text-blue-600',
    label: 'Explore Elimix',
  },
  {
    name: 'SmartCare',
    category: 'PHARMACY MANAGEMENT',
    description:
      'A pharmacy management and POS solution designed to streamline medicine sales, inventory, expiry monitoring and daily operations.',
    href: 'https://smartcare.mavoratechnologies.com/',
    external: true,
    icon: HeartPulse,
    color: 'from-rose-500/10 to-pink-500/5',
    accent: 'text-rose-600',
    label: 'Explore SmartCare',
  },
];

export function ProductsShowcase() {
  return (
    <section
      id="products"
      className="relative py-20 sm:py-24 lg:py-28 bg-slate-50 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* SECTION HEADER */}

        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-100 bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-wider">
            Our Software Products
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Purpose-Built Software.
            <span className="block text-teal-600 mt-2">
              Powerful Business Outcomes.
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600">
            Discover Mavora's growing portfolio of intelligent
            software platforms, designed to simplify operations,
            improve efficiency and accelerate business growth
            across industries.
          </p>

        </div>

        {/* PRODUCTS GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">

          {products.map((product) => {
            const Icon = product.icon;
            const isExternal = product.href.startsWith('http');

            return (
              <article
                key={product.name}
                className="group relative flex flex-col min-w-0 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 hover:border-teal-200"
              >

                {/* PRODUCT ICON */}

                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-7`}
                >
                  <Icon
                    className={`w-7 h-7 ${product.accent}`}
                    strokeWidth={1.8}
                  />
                </div>

                {/* PRODUCT DETAILS */}

                <div className="flex-1">

                  <span className="text-[10px] font-bold tracking-[0.14em] text-slate-400">
                    {product.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {product.name}
                  </h3>

                  <p className="mt-4 text-sm text-slate-600 leading-7">
                    {product.description}
                  </p>

                </div>

                {/* PRODUCT LINK */}

                {isExternal ? (
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-slate-900 hover:text-teal-700 transition-colors"
                  >
                    {product.label}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href={product.href}
                    className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-slate-900 hover:text-teal-700 transition-colors"
                  >
                    {product.label}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}

              </article>
            );
          })}

        </div>

        {/* VIEW ALL PRODUCTS */}

        <div className="mt-12 text-center">

          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Explore All Products

            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>

      </div>
    </section>
  );
}
