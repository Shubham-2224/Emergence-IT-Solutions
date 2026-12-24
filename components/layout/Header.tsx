"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { automationNavigation } from "@/data/automation";
import type { IconName } from "@/lib/icons";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface NavLinkItem {
  title: string;
  href: string;
  icon: IconName;
}

interface Props {
  services: NavLinkItem[];
  solutions: NavLinkItem[];
}

type MenuKey = "services" | "solutions" | "automation";

const primaryLinks: { label: string; href: string; menu?: MenuKey }[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Services", href: "/services/", menu: "services" },
  { label: "Solutions", href: "/solutions/", menu: "solutions" },
  { label: "AI & Automation", href: "/automation/", menu: "automation" },
  { label: "Industries", href: "/industries/" },
  { label: "Technologies", href: "/technologies/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Contact Us", href: "/contact/" },
];

export function Header({ services, solutions }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    setHydrated(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape closes menus; clicking outside closes the desktop dropdown.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, "")));

  const enter = (key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 200);
  };

  const solid = scrolled || mobileOpen;
  const menus: Record<MenuKey, { items: NavLinkItem[]; title: string; blurb: string; all: string }> = {
    services: {
      items: services,
      title: "Services",
      blurb: "End-to-end development, from websites and SaaS platforms to AI and automation.",
      all: "/services/",
    },
    solutions: {
      items: solutions,
      title: "Business Solutions",
      blurb: "Customizable management software developed around your workflows.",
      all: "/solutions/",
    },
    automation: {
      items: automationNavigation,
      title: "AI & Automation",
      blurb: "Practical automation and AI workflows designed around your existing systems.",
      all: "/automation/",
    },
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        // backdrop-filter creates a containing block for fixed children, so it is
        // disabled while the full-screen mobile menu is open.
        mobileOpen
          ? "border-b border-slate-200/70 bg-white"
          : solid
            ? "border-b border-slate-200/70 bg-white shadow-[0_8px_30px_-12px_rgb(15_23_42/0.18)]"
            : hydrated
              ? "bg-transparent"
              : "bg-navy"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-electric focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav ref={navRef} className="container-x relative flex h-[4.5rem] items-center justify-between gap-6" aria-label="Main navigation">
        <Logo dark={!solid} />

        <ul className="hidden items-center gap-0 xl:flex">
          {primaryLinks.map((link) => {
            const active = isActive(link.href);
            const base = `relative inline-flex items-center gap-1 rounded-lg px-2 py-2 text-[0.82rem] font-medium transition-colors ${
              solid ? (active ? "text-electric" : "text-slate-700 hover:text-electric") : active ? "text-white" : "text-slate-300 hover:text-white"
            }`;
            if (!link.menu) {
              return (
                <li key={link.href}>
                  <Link href={link.href} className={base} aria-current={active ? "page" : undefined}>
                    {link.label}
                  </Link>
                </li>
              );
            }
            const key = link.menu;
            const menu = menus[key];
            const open = openMenu === key;
            return (
              <li key={link.href} onMouseEnter={() => enter(key)} onMouseLeave={leave}>
                <button
                  type="button"
                  className={base}
                  aria-expanded={open}
                  aria-controls={`menu-${key}`}
                  onClick={() => setOpenMenu(open ? null : key)}
                >
                  {link.label}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <div
                  id={`menu-${key}`}
                  className={`absolute left-1/2 top-[calc(100%-0.75rem)] w-[min(60rem,calc(100vw-3rem))] -translate-x-1/2 pt-3 transition-all duration-200 ${
                    open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                  }`}
                >
                  <div className="grid grid-cols-[15rem_1fr] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_60px_-20px_rgb(8_20_38/0.35)]">
                    <div className="relative overflow-hidden bg-navy p-6 text-white">
                      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-electric/40 blur-3xl" aria-hidden="true" />
                      <p className="relative font-display text-lg font-bold">{menu.title}</p>
                      <p className="relative mt-2 text-sm leading-relaxed text-slate-300">{menu.blurb}</p>
                      <Link
                        href={menu.all}
                        className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky hover:text-white"
                      >
                        View all {key}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                    <ul className="grid grid-cols-2 gap-1 p-4 lg:grid-cols-3">
                      {menu.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-surface hover:text-electric"
                          >
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric/8 text-electric transition-colors group-hover:bg-electric group-hover:text-white">
                              <Icon name={item.icon} className="h-4 w-4" />
                            </span>
                            <span className="leading-snug">{item.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/contact/#enquiry"
            className="hidden items-center gap-2 rounded-xl bg-electric px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgb(37_99_235/0.8)] transition-all hover:bg-electric-600 sm:inline-flex"
          >
            Get a Free Quote
          </Link>
          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors xl:hidden ${
              solid ? "border-slate-200 text-ink" : "border-white/20 text-white"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-white transition-all duration-300 xl:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="container-x divide-y divide-slate-100 py-4">
          {primaryLinks.map((link) => {
            if (!link.menu) {
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block py-4 text-lg font-semibold ${isActive(link.href) ? "text-electric" : "text-ink"}`}
                    aria-current={isActive(link.href) ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            }
            const key = link.menu;
            const expanded = mobileSection === key;
            return (
              <li key={link.href}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-lg font-semibold text-ink"
                  aria-expanded={expanded}
                  onClick={() => setMobileSection(expanded ? null : key)}
                >
                  {link.label}
                  <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {expanded && (
                  <ul className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
                    <li>
                      <Link href={menus[key].all} className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-electric">
                        View all {key} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                    {menus[key].items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-surface">
                          <Icon name={item.icon} className="h-4 w-4 text-electric" />
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
        <div className="container-x pb-10">
          <Link
            href="/contact/#enquiry"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-6 py-4 font-semibold text-white"
          >
            Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
