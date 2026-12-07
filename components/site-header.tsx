"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export function SiteHeader() {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);

  const items = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/projects", label: t.nav.projects },
    { href: "/experience", label: t.nav.experience },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setPinned(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header" data-pinned={pinned || open}>
      <div className="shell site-inner site-header-inner">
        <Link href="/" className="monogram" aria-label={t.nav.home}>
          Siri.
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
            className="ink-button"
            aria-label={t.languageLabel}
            lang={locale === "zh" ? "en" : "zh-CN"}
          >
            {t.languageSwitch}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="icon-button md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? t.close : t.menu}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-panel md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="shell site-inner flex h-full flex-col">
            <div className="flex-1 pt-4">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mobile-link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <p className="pb-8 text-[0.7rem] uppercase tracking-[0.18em] text-faded">
              {t.footer.reach} · 2740584734@qq.com
            </p>
          </div>
        </nav>
      )}
    </header>
  );
}
