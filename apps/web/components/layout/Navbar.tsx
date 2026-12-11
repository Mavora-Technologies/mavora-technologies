
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Home,
  Info,
  Briefcase,
  Building2,
  FolderGit2,
  Lightbulb,
  Mail,
  MessageCircle,
  MapPin,
  Phone,
  UserCheck,
  ChevronDown,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Cloud,
  Code2,
  Bot,
  Utensils,
  ShoppingCart,
  GraduationCap,
  HeartPulse,
  Package,
  ExternalLink,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

type NavItem = {
  name: string;
  href: string;
  icon: LucideIcon;
  description: string;
  external?: boolean;
};

type NavGroup = {
  label: string;
  name: string;
  icon: LucideIcon;
  links: NavItem[];
};

const companyLinks: NavItem[] = [
  {
    name: 'About Us',
    href: '/about',
    icon: Info,
    description: 'Learn about Mavora Technologies',
  },
  {
    name: 'Featured Projects',
    href: '/projects',
    icon: FolderGit2,
    description: 'Explore our technology work',
  },
  {
    name: 'Insights & Blog',
    href: '/insights',
    icon: Lightbulb,
    description: 'Technology insights and perspectives',
  },
  {
    name: 'Contact Us',
    href: '/contact',
    icon: Mail,
    description: 'Talk to our team',
  },
];

const productLinks: NavItem[] = [
  {
    name: 'Servora',
    href: 'https://servorapos.co.ke/',
    icon: Utensils,
    description: 'Restaurant & Hotel Management System',
    external: true,
  },
  {
    name: 'SokoPoint',
    href: 'https://sokopoint.mavoratechnologies.com/',
    icon: ShoppingCart,
    description: 'Retail & Wholesale POS System',
    external: true,
  },
  {
    name: 'Elimix',
    href: 'https://elimix.mavoratechnologies.com/',
    icon: GraduationCap,
    description: 'Complete School Management Platform',
    external: true,
  },
  {
    name: 'SmartCare',
    href: 'https://smartcare.mavoratechnologies.com/',
    icon: HeartPulse,
    description: 'Pharmacy Management & POS System',
    external: true,
  },
];

const solutionLinks: NavItem[] = [
  {
    name: 'AI & Automation',
    href: '/services/ai-automation',
    icon: Bot,
    description: 'Intelligent workflows and business automation',
  },
  {
    name: 'Enterprise Software',
    href: '/services/software-development',
    icon: Code2,
    description: 'Custom software and digital platforms',
  },
  {
    name: 'Cybersecurity',
    href: '/services/cybersecurity',
    icon: ShieldCheck,
    description: 'Security, protection and compliance',
  },
  {
    name: 'Cloud & IT',
    href: '/services/cloud-it',
    icon: Cloud,
    description: 'Secure and scalable infrastructure',
  },
];

const industryLinks: NavItem[] = [
  {
    name: 'All Industries',
    href: '/industries',
    icon: Building2,
    description: 'Technology solutions across industries',
  },
];

const menuGroups: NavGroup[] = [
  {
    label: 'COMPANY',
    name: 'company',
    icon: Info,
    links: companyLinks,
  },
  {
    label: 'OUR PRODUCTS',
    name: 'products',
    icon: Package,
    links: productLinks,
  },
  {
    label: 'OUR SOLUTIONS',
    name: 'solutions',
    icon: Briefcase,
    links: solutionLinks,
  },
  {
    label: 'INDUSTRIES',
    name: 'industries',
    icon: Building2,
    links: industryLinks,
  },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(
    null
  );

  const dropdownRef = useRef<HTMLDivElement>(null);

  // -----------------------------------------
  // Active route detection
  // -----------------------------------------

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isProductActive = pathname.startsWith('/products');

  // -----------------------------------------
  // Scroll behavior
  // -----------------------------------------

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // -----------------------------------------
  // Close dropdown outside navigation
  // -----------------------------------------

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () =>
      document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // -----------------------------------------
  // Keyboard controls
  // -----------------------------------------

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setIsOpen(false);
        setOpenMobileGroup(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () =>
      document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // -----------------------------------------
  // Prevent background scrolling
  // -----------------------------------------

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // -----------------------------------------
  // Route change behavior
  // -----------------------------------------

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
    setOpenMobileGroup(null);
  }, [pathname]);

  // -----------------------------------------
  // Navigation controls
  // -----------------------------------------

  const toggleDropdown = (name: string) => {
    setOpenDropdown((current) =>
      current === name ? null : name
    );
  };

  const toggleMobileGroup = (name: string) => {
    setOpenMobileGroup((current) =>
      current === name ? null : name
    );
  };

  const closeNavigation = () => {
    setIsOpen(false);
    setOpenDropdown(null);
    setOpenMobileGroup(null);
  };

  // -----------------------------------------
  // Reusable desktop dropdown
  // -----------------------------------------

  const renderDropdown = (
    name: string,
    label: string,
    description: string,
    links: NavItem[],
    active: boolean,
    width: string,
    viewAllHref?: string,
    viewAllLabel?: string
  ) => {
    const isDropdownOpen = openDropdown === name;

    return (
      <div
        className="relative"
        onMouseEnter={() => setOpenDropdown(name)}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <button
          type="button"
          onClick={() => toggleDropdown(name)}
          aria-expanded={isDropdownOpen}
          aria-controls={`${name}-dropdown`}
          className={`group flex items-center gap-1.5 px-3 xl:px-4 py-2.5 text-[14px] font-medium rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mavora-teal ${
            active
              ? 'text-mavora-navy bg-slate-50'
              : 'text-slate-600 hover:text-mavora-navy hover:bg-slate-50'
          }`}
        >
          {label}

          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-300 ${
              isDropdownOpen
                ? '-rotate-180 text-mavora-navy'
                : ''
            }`}
          />
        </button>

        <div
          id={`${name}-dropdown`}
          className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 ${width} transition-all duration-200 origin-top ${
            isDropdownOpen
              ? 'opacity-100 visible translate-y-0 scale-100'
              : 'opacity-0 invisible -translate-y-2 scale-95 pointer-events-none'
          }`}
        >
          <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)] p-2">
            <div className="px-4 py-3 mb-1 bg-slate-50 rounded-xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                {label}
              </p>

              <p className="text-[13px] text-slate-600 mt-1 font-medium">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-1">
              {links.map((link) => {
                const Icon = link.icon;
                const selected = link.external
                  ? false
                  : isActive(link.href);

                const content = (
                  <>
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-xl transition-colors shrink-0 ${
                        selected
                          ? 'bg-mavora-navy text-white shadow-md'
                          : 'bg-white border border-slate-100 text-slate-500 shadow-sm group-hover:bg-mavora-navy group-hover:text-white group-hover:border-mavora-navy'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-slate-900 group-hover:text-mavora-navy transition-colors">
                        {link.name}
                      </p>

                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {link.description}
                      </p>
                    </div>

                    {link.external && (
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                  </>
                );

                const className = `group flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                  selected
                    ? 'bg-slate-50'
                    : 'hover:bg-slate-50'
                }`;

                return link.external ? (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                    onClick={() => setOpenDropdown(null)}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={className}
                    onClick={() => setOpenDropdown(null)}
                  >
                    {content}
                  </Link>
                );
              })}
            </div>

            {viewAllHref && (
              <div className="mt-2 pt-2 border-t border-slate-100">
                <Link
                  href={viewAllHref}
                  onClick={() => setOpenDropdown(null)}
                  className="group flex items-center justify-between px-4 py-3 rounded-xl text-[13px] font-semibold text-mavora-navy hover:bg-slate-50 transition-colors"
                >
                  <span>{viewAllLabel || 'View All'}</span>

                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // -----------------------------------------
  // Main navigation
  // -----------------------------------------

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? 'shadow-sm' : 'shadow-none'
        }`}
      >
        {/* TOP UTILITY BAR */}

        <div
          className={`hidden lg:block w-full bg-slate-900 text-slate-300 border-b border-slate-800 transition-all duration-300 overflow-hidden ${
            isScrolled
              ? 'h-0 opacity-0 py-0'
              : 'h-9 opacity-100 py-1.5'
          }`}
        >
          <div className="w-full max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-16 2xl:px-24">
            <div className="flex items-center justify-between text-[12px]">

              <div className="flex items-center gap-6 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-mavora-teal" />
                  <span>Nairobi, Kenya</span>
                </div>

                <div className="h-3 w-px bg-slate-700" />

                <a
                  href="mailto:info@mavoratechnologies.com"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-mavora-teal" />
                  info@mavoratechnologies.com
                </a>
              </div>

              <div className="flex items-center gap-6 font-medium">
                <a
                  href="tel:+254795707823"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-mavora-teal" />
                  +254 (0) 795 707 823
                </a>

                <div className="h-3 w-px bg-slate-700" />

                <Link
                  href="/contact"
                  className="flex items-center gap-1.5 text-mavora-teal hover:text-white transition-colors"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  Client Portal Login
                </Link>
              </div>

            </div>
          </div>
        </div>

        {/* MAIN NAVIGATION */}

        <div
          className={`w-full bg-white/95 backdrop-blur-xl border-b border-slate-200/80 transition-all duration-300 ${
            isScrolled ? 'h-16' : 'h-16 sm:h-20'
          } flex items-center`}
        >
          <div
            className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-20"
            ref={dropdownRef}
          >
            <div className="flex items-center justify-between w-full">

              {/* LOGO */}

              <Link
                href="/"
                onClick={closeNavigation}
                className="flex items-center group shrink-0 z-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-mavora-teal rounded-md"
                aria-label="Mavora Technologies Home"
              >
                <div
                  className={`relative flex items-center transition-all duration-300 ${
                    isScrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
                  }`}
                >
                  <Image
                    src="/logo.png"
                    alt="Mavora Technologies Logo"
                    width={160}
                    height={48}
                    priority
                    className="h-full w-auto object-contain transition-transform duration-300 group-hover:opacity-90"
                  />
                </div>
              </Link>

              {/* DESKTOP NAVIGATION */}

              <nav
                className="hidden lg:flex items-center flex-1 justify-end ml-5 xl:ml-8"
                aria-label="Main navigation"
              >
                <div className="flex items-center gap-0.5 xl:gap-1">

                  {/* HOME */}

                  <Link
                    href="/"
                    className={`relative px-3 xl:px-4 py-2.5 text-[13px] xl:text-[14px] font-medium rounded-lg transition-all duration-200 ${
                      isActive('/')
                        ? 'text-mavora-navy bg-slate-50'
                        : 'text-slate-600 hover:text-mavora-navy hover:bg-slate-50'
                    }`}
                  >
                    Home

                    {isActive('/') && (
                      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-mavora-teal" />
                    )}
                  </Link>

                  {/* COMPANY */}

                  {renderDropdown(
                    'company',
                    'Company',
                    'Discover Mavora Technologies',
                    companyLinks,
                    ['/about', '/projects', '/insights', '/contact'].some(isActive),
                    'w-[340px]'
                  )}

                  {/* PRODUCTS */}

                  {renderDropdown(
                    'products',
                    'Products',
                    'Purpose-built software for modern businesses',
                    productLinks,
                    isProductActive,
                    'w-[380px]',
                    '/products',
                    'Explore All Products'
                  )}

                  {/* SOLUTIONS */}

                  {renderDropdown(
                    'solutions',
                    'Solutions',
                    'Technology solutions built for modern business',
                    solutionLinks,
                    pathname.startsWith('/services'),
                    'w-[380px]',
                    '/services',
                    'View All Solutions'
                  )}

                  {/* INDUSTRIES */}

                  {renderDropdown(
                    'industries',
                    'Industries',
                    'Digital solutions tailored to your sector',
                    industryLinks,
                    pathname.startsWith('/industries'),
                    'w-[320px]'
                  )}

                  {/* INSIGHTS */}

                  <Link
                    href="/insights"
                    className={`px-3 xl:px-4 py-2.5 text-[13px] xl:text-[14px] font-medium rounded-lg transition-all duration-200 ${
                      isActive('/insights')
                        ? 'text-mavora-navy bg-slate-50'
                        : 'text-slate-600 hover:text-mavora-navy hover:bg-slate-50'
                    }`}
                  >
                    Insights
                  </Link>

                  {/* CONTACT */}

                  <Link
                    href="/contact"
                    className={`px-3 xl:px-4 py-2.5 text-[13px] xl:text-[14px] font-medium rounded-lg transition-all duration-200 ${
                      isActive('/contact')
                        ? 'text-mavora-navy bg-slate-50'
                        : 'text-slate-600 hover:text-mavora-navy hover:bg-slate-50'
                    }`}
                  >
                    Contact
                  </Link>

                </div>

                {/* CTA */}

                <div className="h-8 w-px bg-slate-200 mx-3 xl:mx-5" />

                <Link
                  href="/request-project"
                  className="group inline-flex items-center justify-center gap-2 px-4 xl:px-5 py-2.5 rounded-full bg-slate-900 text-white text-[12px] xl:text-[13px] font-semibold hover:bg-mavora-navy transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap"
                >
                  Start a Project

                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </nav>

              {/* MOBILE MENU BUTTON */}

              <button
                type="button"
                onClick={() => setIsOpen((current) => !current)}
                aria-label={
                  isOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
                }
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-mavora-teal ${
                  isOpen
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 shadow-sm hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {isOpen ? (
                  <X size={18} strokeWidth={2.5} />
                ) : (
                  <Menu size={18} strokeWidth={2.5} />
                )}
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* MOBILE OVERLAY */}

      <div
        className={`fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 transition-all duration-300 lg:hidden ${
          isOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={closeNavigation}
        aria-hidden="true"
      />

      {/* MOBILE DRAWER */}

      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 h-[100dvh] w-1/2 min-w-[280px] max-w-[420px] bg-white z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] lg:hidden flex flex-col shadow-2xl overflow-hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >

        {/* MOBILE HEADER */}

        <div className="flex items-center justify-between px-3.5 sm:px-5 py-4 border-b border-slate-100 shrink-0 bg-white">

          <Link
            href="/"
            onClick={closeNavigation}
            className="relative h-7 w-auto flex items-center"
          >
            <Image
              src="/logo.png"
              alt="Mavora Technologies Logo"
              width={110}
              height={32}
              className="h-full w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={closeNavigation}
            aria-label="Close navigation menu"
            className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 border border-slate-100 text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* MOBILE CONTENT */}

        <div className="flex-1 overflow-y-auto overscroll-contain px-3.5 sm:px-5 py-4 bg-slate-50/30 space-y-3">

          {/* BRAND INTRO */}

          <div className="mb-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-mavora-teal mb-2">
              <Sparkles className="w-3 h-3" />

              <span className="text-[9px] font-bold tracking-[0.12em] uppercase text-slate-700">
                MAVORA TECHNOLOGIES
              </span>
            </div>

            <h2 className="text-[15px] sm:text-lg font-bold text-slate-900 leading-snug">
              Technology Built for Business
            </h2>

            <p className="text-[11px] text-slate-500 mt-1">
              Intelligent products. Enterprise solutions.
            </p>
          </div>

          {/* HOME */}

          <Link
            href="/"
            onClick={closeNavigation}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all duration-200 border ${
              isActive('/')
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-white text-slate-700 border-slate-100 hover:border-slate-200 shadow-sm'
            }`}
          >
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-lg ${
                isActive('/')
                  ? 'bg-white/10'
                  : 'bg-slate-50 text-slate-500'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
            </div>

            <span className="text-[13px] font-semibold">
              Home
            </span>
          </Link>

          {/* MOBILE ACCORDION GROUPS */}

          <div className="space-y-2">
            {menuGroups.map((group) => {
              const GroupIcon = group.icon;
              const isGroupOpen = openMobileGroup === group.name;

              const groupIsActive =
                group.name === 'products'
                  ? isProductActive
                  : group.name === 'solutions'
                    ? pathname.startsWith('/services')
                    : group.name === 'industries'
                      ? pathname.startsWith('/industries')
                      : ['/about', '/projects', '/insights', '/contact'].some(
                          isActive
                        );

              return (
                <div
                  key={group.name}
                  className={`border rounded-xl overflow-hidden transition-all duration-300 ${
                    isGroupOpen || groupIsActive
                      ? 'border-slate-200 bg-white shadow-sm'
                      : 'border-slate-100 bg-white shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleMobileGroup(group.name)}
                    aria-expanded={isGroupOpen}
                    className="w-full flex items-center justify-between px-3 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mavora-teal"
                  >
                    <span className="flex items-center gap-2.5">
                      <GroupIcon
                        className={`w-4 h-4 ${
                          groupIsActive
                            ? 'text-mavora-navy'
                            : 'text-slate-400'
                        }`}
                      />

                      <span
                        className={`text-[10px] font-bold tracking-wider ${
                          groupIsActive
                            ? 'text-mavora-navy'
                            : 'text-slate-600'
                        }`}
                      >
                        {group.label}
                      </span>
                    </span>

                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isGroupOpen
                          ? 'rotate-180 text-slate-900'
                          : 'text-slate-400'
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isGroupOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-2 pb-2 pt-0.5 space-y-0.5">

                        {group.links.map((link) => {
                          const Icon = link.icon;
                          const selected = link.external
                            ? false
                            : isActive(link.href);

                          const itemContent = (
                            <>
                              <div
                                className={`flex items-center justify-center w-7 h-7 rounded-lg shrink-0 ${
                                  selected
                                    ? 'bg-slate-100 text-mavora-navy'
                                    : 'text-slate-400'
                                }`}
                              >
                                <Icon className="w-3.5 h-3.5" />
                              </div>

                              <div className="flex-1 min-w-0">
                                <span className="block text-[12px] font-semibold leading-tight">
                                  {link.name}
                                </span>

                                <span className="block text-[10px] text-slate-400 mt-0.5 leading-tight">
                                  {link.description}
                                </span>
                              </div>

                              {link.external && (
                                <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                              )}

                              {selected && (
                                <span className="w-1.5 h-1.5 rounded-full bg-mavora-teal shrink-0" />
                              )}
                            </>
                          );

                          const itemClass = `flex items-center gap-2 px-2.5 py-2.5 rounded-lg transition-all duration-200 ${
                            selected
                              ? 'bg-slate-50 text-slate-900'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                          }`;

                          return link.external ? (
                            <a
                              key={link.name}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={closeNavigation}
                              className={itemClass}
                            >
                              {itemContent}
                            </a>
                          ) : (
                            <Link
                              key={link.name}
                              href={link.href}
                              onClick={closeNavigation}
                              className={itemClass}
                            >
                              {itemContent}
                            </Link>
                          );
                        })}

                        {/* PRODUCTS PORTFOLIO LINK */}

                        {group.name === 'products' && (
                          <Link
                            href="/products"
                            onClick={closeNavigation}
                            className="flex items-center justify-between px-3 py-2.5 mt-1 rounded-lg bg-slate-900 text-white text-[11px] font-semibold hover:bg-mavora-navy transition-colors"
                          >
                            Explore All Products

                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}

                        {/* SOLUTIONS PORTFOLIO LINK */}

                        {group.name === 'solutions' && (
                          <Link
                            href="/services"
                            onClick={closeNavigation}
                            className="flex items-center justify-between px-3 py-2.5 mt-1 rounded-lg bg-slate-900 text-white text-[11px] font-semibold hover:bg-mavora-navy transition-colors"
                          >
                            View All Solutions

                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}

                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* DIRECT CONTACT */}

          <Link
            href="/contact"
            onClick={closeNavigation}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-slate-100 bg-white text-slate-700 hover:border-slate-200 shadow-sm transition-all"
          >
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-slate-50 text-slate-500">
              <Mail className="w-3.5 h-3.5" />
            </div>

            <span className="text-[13px] font-semibold">
              Contact Us
            </span>
          </Link>

        </div>

        {/* MOBILE FOOTER */}

        <div className="px-3.5 sm:px-5 py-3.5 bg-white border-t border-slate-100 shrink-0 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">

          <div className="flex flex-col gap-2">

            <Link
              href="/request-project"
              onClick={closeNavigation}
              className="group flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-slate-900 text-white text-[12px] font-semibold hover:bg-mavora-navy transition-colors shadow-md"
            >
              Start a Project

              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/contact"
              onClick={closeNavigation}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-slate-700 text-[12px] font-medium bg-white hover:bg-slate-50 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5" />
              Client Login
            </Link>

          </div>

          {/* CONTACT DETAILS */}

          <div className="flex flex-col items-center justify-center gap-1.5 mt-3 text-[11px] text-slate-500">

            <a
              href="tel:+254795707823"
              className="flex items-center gap-1 text-slate-800 hover:text-mavora-navy transition-colors font-bold text-[11px]"
            >
              <Phone className="w-3 h-3 text-mavora-teal shrink-0" />
              +254 (0) 795 707 823
            </a>

            <a
              href="mailto:info@mavoratechnologies.com"
              className="flex items-center gap-1 text-slate-700 hover:text-mavora-navy transition-colors font-medium text-[10px] truncate max-w-full"
            >
              <MessageCircle className="w-3 h-3 text-mavora-teal shrink-0" />
              <span className="truncate">
                info@mavoratechnologies.com
              </span>
            </a>

          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
