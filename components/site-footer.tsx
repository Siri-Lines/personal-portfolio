"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { profile } from "@/content/profile";

export function SiteFooter() {
  const { t, locale } = useLanguage();

  const pages = [
    { href: "/about", label: t.nav.about },
    { href: "/projects", label: t.nav.projects },
    { href: "/experience", label: t.nav.experience },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="curtain">
      <div className="shell site-inner curtain-inner">
        <div className="footer-grid">
          <div>
            <p className="monogram">Siri.</p>
            <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-faded">{t.footer.text}</p>
          </div>

          <nav aria-label={t.footer.pages}>
            <p className="q-label">{t.footer.pages}</p>
            <div className="mt-3">
              {pages.map((page) => (
                <Link key={page.href} href={page.href} className="footer-link">
                  {page.label}
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <p className="q-label">{t.footer.reach}</p>
            <div className="mt-3">
              <a href={`mailto:${profile.email}`} className="footer-link break-all">
                {profile.email}
              </a>
              <p className="footer-link">{profile.location[locale]}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 text-[0.7rem] tracking-[0.14em] uppercase text-faded">
          <span>© {new Date().getFullYear()} Siri · {t.footer.rights}</span>
          <a href="#main-content" className="inline-flex items-center gap-1.5 text-rose">
            {t.footer.top}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <p className="footer-word" aria-hidden="true">Siri</p>
      </div>
    </footer>
  );
}
