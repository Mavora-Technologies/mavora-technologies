'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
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
  MapPin,
  Phone,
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
  description: string;
  links: NavItem[];
  viewAllHref?: string;
  viewAllLabel?: string;
};

const COMPANY_LINKS: NavItem[] = [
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
    name: 'Careers',
    href: '/careers',
    icon: Briefcase,
    description: 'Explore career opportunities at Mavora',
  },
  {
    name: 'Contact Us',
    href: '/contact',
    icon: Mail,
    description: 'Talk to our team',
  },
];

const PRODUCT_LINKS: NavItem[] = [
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

const SOLUTION_LINKS: NavItem[] = [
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

const INDUSTRY_LINKS: NavItem[] = [
  {
    name: 'All Industries',
    href: '/industries',
    icon: Building2,
    description: 'Technology solutions across industries',
  },
];

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'COMPANY',
    name: 'company',
    icon: Info,
    description: 'Discover Mavora Technologies',
    links: COMPANY_LINKS,
  },
  {
    label: 'OUR PRODUCTS',
    name: 'products',
    icon: Package,
    description: 'Purpose-built software for modern businesses',
    links: PRODUCT_LINKS,
    viewAllHref: '/products',
    viewAllLabel: 'Explore All Products',
  },
  {
    label: 'OUR SOLUTIONS',
    name: 'solutions',
    icon: Briefcase,
    description: 'Technology services built for modern business',
    links: SOLUTION_LINKS,
    viewAllHref: '/services',
    viewAllLabel: 'View All Services',
  },
  {
    label: 'INDUSTRIES',
    name: 'industries',
    icon: Building2,
    description: 'Digital solutions tailored to your sector',
    links: INDUSTRY_LINKS,
  },
];

const COMPANY_ROUTES = ['/about', '/projects', '/insights', '/careers', '/contact'];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isGroupActive(pathname: string, group: NavGroup): boolean {
  if (group.name === 'products') return pathname.startsWith('/products');
  if (group.name === 'solutions') return pathname.startsWith('/services');
  if (group.name === 'industries') return pathname.startsWith('/industries');
  return COMPANY_ROUTES.some((route) => isRouteActive(pathname, route));
}

type NavigationLinkProps = {
  item: NavItem;
  active: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
};

function NavigationLink({
  item,
  active,
  mobile = false,
  onNavigate,
}: NavigationLinkProps) {
  const Icon = item.icon;

  const className = mobile
    ? `flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 transition-colors ${
        active
          ? 'bg-slate-50 text-slate-900'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`
    : `group flex items-center gap-3 rounded-xl p-3 transition-colors ${
        active ? 'bg-slate-50' : 'hover:bg-slate-50'
      }`;

  const content = mobile ? (
    <>
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
          active ? 'bg-slate-100 text-mavora-navy' : 'text-slate-400'
        }`}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-semibold leading-tight">
          {item.name}
        </span>
        <span className="mt-0.5 block text-[10px] leading-tight text-slate-400">
          {item.description}
        </span>
      </span>
      {item.external && (
        <ExternalLink
          className="h-3 w-3 shrink-0 text-slate-400"
          aria-hidden="true"
        />
      )}
      {active && (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-mavora-teal"
          aria-hidden="true"
        />
      )}
    </>
  ) : (
    <>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
          active
            ? 'border-mavora-navy bg-mavora-navy text-white shadow-md'
            : 'border-slate-100 bg-white text-slate-500 shadow-sm group-hover:border-mavora-navy group-hover:bg-mavora-navy group-hover:text-white'
        }`}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-slate-900 transition-colors group-hover:text-mavora-navy">
          {item.name}
        </span>
        <span className="mt-0.5 block text-[11px] leading-snug text-slate-500">
          {item.description}
        </span>
      </span>
      {item.external && (
        <ExternalLink
          className="h-3.5 w-3.5 shrink-0 text-slate-400"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onNavigate}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className} onClick={onNavigate}>
      {content}
    </Link>
  );
}

type DesktopDropdownProps = {
  group: NavGroup;
  pathname: string;
  open: boolean;
  active: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: () => void;
};

function DesktopDropdown({
  group,
  pathname,
  open,
  active,
  onToggle,
  onOpen,
  onClose,
}: DesktopDropdownProps) {
  const panelId = `desktop-${group.name}-dropdown`;

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onFocus={onOpen}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        className={`flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors xl:px-4 xl:text-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-mavora-teal ${
          active
            ? 'bg-slate-50 text-mavora-navy'
            : 'text-slate-600 hover:bg-slate-50 hover:text-mavora-navy'
        }`}
      >
        {group.name === 'solutions' ? 'Services' : group.name === 'company' ? 'Company' : group.name === 'products' ? 'Products' : 'Industries'}
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
            open ? 'rotate-180 text-mavora-navy' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        aria-hidden={!open}
        className={`absolute left-1/2 top-full z-50 w-[340px] -translate-x-1/2 pt-3 transition-all duration-150 ${
          open
            ? 'visible translate-y-0 opacity-100'
            : 'invisible pointer-events-none -translate-y-1 opacity-0'
        }`}
      >
        <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)]">
          <div className="mb-1 rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
              {group.label}
            </p>
            <p className="mt-1 text-[13px] font-medium text-slate-600">
              {group.description}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            {group.links.map((item) => (
              <NavigationLink
                key={item.name}
                item={item}
                active={!item.external && isRouteActive(pathname, item.href)}
                onNavigate={onClose}
              />
            ))}
          </div>

          {group.viewAllHref && (
            <div className="mt-2 border-t border-slate-100 pt-2">
              <Link
                href={group.viewAllHref}
                onClick={onClose}
                className="group flex items-center justify-between rounded-xl px-4 py-3 text-[13px] font-semibold text-mavora-navy transition-colors hover:bg-slate-50"
              >
                <span>{group.viewAllLabel ?? 'View All'}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const Navbar: React.FC = () => {
  const pathname = usePathname();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  const dropdownCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLElement>(null);

  const clearDropdownTimer = useCallback(() => {
    if (dropdownCloseTimer.current) {
      clearTimeout(dropdownCloseTimer.current);
      dropdownCloseTimer.current = null;
    }
  }, []);

  const closeDropdownSoon = useCallback(() => {
    clearDropdownTimer();
    dropdownCloseTimer.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  }, [clearDropdownTimer]);

  const closeNavigation = useCallback(() => {
    setIsMobileOpen(false);
    setOpenDropdown(null);
    setOpenMobileGroup(null);
  }, []);

  const toggleDropdown = useCallback((name: string) => {
    clearDropdownTimer();
    setOpenDropdown((current) => (current === name ? null : name));
  }, [clearDropdownTimer]);

  const toggleMobileGroup = useCallback((name: string) => {
    setOpenMobileGroup((current) => (current === name ? null : name));
  }, []);

  // Keep the compact header state in sync with page scrolling.
  useEffect(() => {
    let frame = 0;

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 10);
        frame = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Close navigation when the current route changes.
  useEffect(() => {
    closeNavigation();
  }, [pathname, closeNavigation]);

  // Restore the previous body overflow value when the mobile drawer closes/unmounts.
  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileOpen]);

  // Focus the first usable control when the mobile drawer opens.
  useEffect(() => {
    if (!isMobileOpen) return;

    const drawer = mobileDrawerRef.current;
    const firstFocusable = drawer?.querySelector<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    firstFocusable?.focus();
  }, [isMobileOpen]);

  // Escape closes menus; Tab is kept inside the mobile drawer while it is open.
  useEffect(() => {
    if (!isMobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeNavigation();
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;

      const drawer = mobileDrawerRef.current;
      if (!drawer) return;

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen, closeNavigation]);

  // Close desktop dropdowns when clicking elsewhere.
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[data-navbar-dropdown]')) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  useEffect(() => {
    return () => clearDropdownTimer();
  }, [clearDropdownTimer]);


  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 w-full transition-shadow duration-300 ${
          isScrolled ? 'shadow-sm' : 'shadow-none'
        }`}
      >
        {/* Desktop utility bar */}
        <div
          className={`hidden w-full overflow-hidden border-b border-slate-800 bg-slate-900 text-slate-300 transition-all duration-300 lg:block ${
            isScrolled ? 'h-0 py-0 opacity-0' : 'h-9 py-1.5 opacity-100'
          }`}
          aria-hidden={isScrolled}
        >
          <div className="mx-auto w-full max-w-[1920px] px-6 lg:px-10 xl:px-16 2xl:px-24">
            <div className="flex items-center justify-between text-[12px]">
              <div className="flex items-center gap-6 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-mavora-teal" aria-hidden="true" />
                  <span>Nairobi, Kenya</span>
                </div>
                <span className="h-3 w-px bg-slate-700" aria-hidden="true" />
                <a
                  href="mailto:info@mavoratechnologies.com"
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-mavora-teal" aria-hidden="true" />
                  info@mavoratechnologies.com
                </a>
              </div>

              <div className="flex items-center gap-6 font-medium">
                <a
                  href="tel:+254795707823"
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-mavora-teal" aria-hidden="true" />
                  +254 (0) 795 707 823
                </a>
                <span className="h-3 w-px bg-slate-700" aria-hidden="true" />
                <Link
                  href="/contact"
                  className="flex items-center gap-1.5 text-mavora-teal transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Contact the Team
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div
          className={`flex w-full items-center border-b border-slate-200/80 bg-white/95 backdrop-blur-xl transition-all duration-300 ${
            isScrolled ? 'h-16' : 'h-16 sm:h-20'
          }`}
        >
          <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-20">
            <div className="flex w-full items-center justify-between">
              <Link
                href="/"
                onClick={closeNavigation}
                className="group z-50 flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-mavora-teal"
                aria-label="Mavora Technologies home"
              >
                <span
                  className={`relative flex items-center transition-all duration-300 ${
                    isScrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
                  }`}
                >
                  <Image
                    src="/logo.png"
                    alt="Mavora Technologies"
                    width={160}
                    height={48}
                    priority
                    className="h-full w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
                  />
                </span>
              </Link>

              {/* Desktop navigation */}
              <nav
                className="ml-5 hidden flex-1 items-center justify-end lg:flex xl:ml-8"
                aria-label="Main navigation"
              >
                <div className="flex items-center gap-0.5 xl:gap-1">
                  <Link
                    href="/"
                    aria-current={pathname === '/' ? 'page' : undefined}
                    className={`relative rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors xl:px-4 xl:text-[14px] ${
                      pathname === '/'
                        ? 'bg-slate-50 text-mavora-navy'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-mavora-navy'
                    }`}
                  >
                    Home
                    {pathname === '/' && (
                      <span
                        className="absolute bottom-1.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-mavora-teal"
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {NAV_GROUPS.map((group) => {
                    const active = isGroupActive(pathname, group);
                    const isOpen = openDropdown === group.name;

                    return (
                      <div key={group.name} data-navbar-dropdown>
                        <DesktopDropdown
                          group={group}
                          pathname={pathname}
                          open={isOpen}
                          active={active}
                          onToggle={() => toggleDropdown(group.name)}
                          onOpen={() => {
                            clearDropdownTimer();
                            setOpenDropdown(group.name);
                          }}
                          onClose={closeDropdownSoon}
                        />
                      </div>
                    );
                  })}

                  <Link
                    href="/insights"
                    aria-current={isRouteActive(pathname, '/insights') ? 'page' : undefined}
                    className={`rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors xl:px-4 xl:text-[14px] ${
                      isRouteActive(pathname, '/insights')
                        ? 'bg-slate-50 text-mavora-navy'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-mavora-navy'
                    }`}
                  >
                    Insights
                  </Link>

                  <Link
                    href="/contact"
                    aria-current={isRouteActive(pathname, '/contact') ? 'page' : undefined}
                    className={`rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors xl:px-4 xl:text-[14px] ${
                      isRouteActive(pathname, '/contact')
                        ? 'bg-slate-50 text-mavora-navy'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-mavora-navy'
                    }`}
                  >
                    Contact
                  </Link>
                </div>

                <span className="mx-3 h-8 w-px bg-slate-200 xl:mx-5" aria-hidden="true" />

                <Link
                  href="/request-project"
                  className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-slate-900 px-4 py-2.5 text-[12px] font-semibold text-white shadow-md transition-all duration-300 hover:bg-mavora-navy hover:shadow-lg xl:px-5 xl:text-[13px]"
                >
                  Start a Project
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </nav>

              {/* Mobile menu toggle */}
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsMobileOpen((current) => !current)}
                aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileOpen}
                aria-controls="mobile-navigation"
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-mavora-teal lg:hidden ${
                  isMobileOpen
                    ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                    : 'border-slate-200 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {isMobileOpen ? (
                  <X size={18} strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <Menu size={18} strokeWidth={2.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile backdrop */}
      <button
        type="button"
        tabIndex={isMobileOpen ? 0 : -1}
        aria-label="Close navigation menu"
        aria-hidden={!isMobileOpen}
        onClick={closeNavigation}
        className={`fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          isMobileOpen
            ? 'visible opacity-100'
            : 'invisible pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile drawer */}
      <aside
        ref={mobileDrawerRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal={isMobileOpen}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileOpen}
        inert={!isMobileOpen}
        className={`fixed right-0 top-0 z-50 flex h-[100dvh] w-[min(88vw,380px)] flex-col overflow-hidden bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          isMobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-4 py-4 sm:px-5">
          <Link
            href="/"
            onClick={closeNavigation}
            className="relative flex h-7 items-center"
            aria-label="Mavora Technologies home"
          >
            <Image
              src="/logo.png"
              alt="Mavora Technologies"
              width={110}
              height={32}
              className="h-full w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => {
              closeNavigation();
              menuButtonRef.current?.focus();
            }}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-mavora-teal"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Drawer content */}
        <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-slate-50/30 px-4 py-4 sm:px-5">
          <div className="mb-3">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-mavora-teal">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-700">
                Mavora Technologies
              </span>
            </div>
            <h2 className="text-[15px] font-bold leading-snug text-slate-900 sm:text-lg">
              Technology Built for Business
            </h2>
            <p className="mt-1 text-[11px] text-slate-500">
              Intelligent products. Enterprise solutions.
            </p>
          </div>

          <Link
            href="/"
            onClick={closeNavigation}
            aria-current={pathname === '/' ? 'page' : undefined}
            className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
              pathname === '/'
                ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                : 'border-slate-100 bg-white text-slate-700 shadow-sm hover:border-slate-200'
            }`}
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                pathname === '/' ? 'bg-white/10' : 'bg-slate-50 text-slate-500'
              }`}
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-[13px] font-semibold">Home</span>
          </Link>

          {/* Mobile accordion groups */}
          <div className="space-y-2">
            {NAV_GROUPS.map((group) => {
              const GroupIcon = group.icon;
              const groupOpen = openMobileGroup === group.name;
              const groupActive = isGroupActive(pathname, group);
              const panelId = `mobile-${group.name}-panel`;

              return (
                <section
                  key={group.name}
                  className={`overflow-hidden rounded-xl border bg-white shadow-sm transition-colors ${
                    groupOpen || groupActive ? 'border-slate-200' : 'border-slate-100'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleMobileGroup(group.name)}
                      aria-expanded={groupOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between px-3 py-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mavora-teal"
                    >
                      <span className="flex items-center gap-2.5">
                        <GroupIcon
                          className={`h-4 w-4 ${
                            groupActive ? 'text-mavora-navy' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-[10px] font-bold tracking-wider ${
                            groupActive ? 'text-mavora-navy' : 'text-slate-600'
                          }`}
                        >
                          {group.label}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          groupOpen ? 'rotate-180 text-slate-900' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    hidden={!groupOpen}
                    className="px-2 pb-2 pt-0.5"
                  >
                    <div className="space-y-0.5">
                      {group.links.map((item) => (
                        <NavigationLink
                          key={item.name}
                          item={item}
                          active={!item.external && isRouteActive(pathname, item.href)}
                          mobile
                          onNavigate={closeNavigation}
                        />
                      ))}

                      {group.viewAllHref && (
                        <Link
                          href={group.viewAllHref}
                          onClick={closeNavigation}
                          className="mt-1 flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-mavora-navy"
                        >
                          {group.viewAllLabel}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          <Link
            href="/contact"
            onClick={closeNavigation}
            className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3 py-2.5 text-slate-700 shadow-sm transition-colors hover:border-slate-200"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-[13px] font-semibold">Contact Us</span>
          </Link>
        </div>

        {/* Drawer footer */}
        <div className="shrink-0 border-t border-slate-100 bg-white px-4 py-3.5 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] sm:px-5">
          <div className="flex flex-col gap-2">
            <Link
              href="/request-project"
              onClick={closeNavigation}
              className="group flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2.5 text-[12px] font-semibold text-white shadow-md transition-colors hover:bg-mavora-navy"
            >
              Start a Project
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/contact"
              onClick={closeNavigation}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Contact the Team
            </Link>
          </div>

          <div className="mt-3 flex flex-col items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <a
              href="tel:+254795707823"
              className="flex items-center gap-1 font-bold text-slate-800 transition-colors hover:text-mavora-navy"
            >
              <Phone className="h-3 w-3 shrink-0 text-mavora-teal" aria-hidden="true" />
              +254 (0) 795 707 823
            </a>
            <a
              href="mailto:info@mavoratechnologies.com"
              className="flex max-w-full items-center gap-1 truncate text-[10px] font-medium text-slate-700 transition-colors hover:text-mavora-navy"
            >
              <Mail className="h-3 w-3 shrink-0 text-mavora-teal" aria-hidden="true" />
              <span className="truncate">info@mavoratechnologies.com</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
