"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { PageHero } from "@/components/page-hero";
import { profile } from "@/content/profile";

export function ContactView() {
  const { t, locale } = useLanguage();

  return (
    <>
      <PageHero tab={t.contact.tab} title={t.contact.title} intro={t.contact.intro} />

      <section className="shell pb-[clamp(4rem,10vw,8rem)]">
        <div className="site-inner grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="bg-rose p-[clamp(1.6rem,4vw,2.75rem)] text-field">
            <p className="q-label text-field/60">{t.contact.titleSmall}</p>

            <div className="mt-6">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 border-t border-field/20 py-4"
              >
                <Mail size={18} className="shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[0.64rem] uppercase tracking-[0.16em] opacity-60">
                    {t.contact.email}
                  </span>
                  <span className="block break-all text-base font-medium">{profile.email}</span>
                </span>
                <ArrowUpRight size={16} className="ml-auto shrink-0 opacity-60" aria-hidden="true" />
              </a>

              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 border-t border-field/20 py-4"
              >
                <Phone size={18} className="shrink-0" aria-hidden="true" />
                <span>
                  <span className="block text-[0.64rem] uppercase tracking-[0.16em] opacity-60">
                    {t.contact.phone}
                  </span>
                  <span className="block text-base font-medium">{profile.phone}</span>
                </span>
                <ArrowUpRight size={16} className="ml-auto shrink-0 opacity-60" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-4 border-y border-field/20 py-4">
                <MapPin size={18} className="shrink-0" aria-hidden="true" />
                <span>
                  <span className="block text-[0.64rem] uppercase tracking-[0.16em] opacity-60">
                    {t.contact.location}
                  </span>
                  <span className="block text-base font-medium">{profile.location[locale]}</span>
                </span>
              </div>
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="mt-6 flex min-h-[3.2rem] items-center justify-center gap-2 bg-field text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-rose"
            >
              {t.home.contact.button}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="grid content-start gap-6">
            <div className="sheet">
              <h2 className="font-display text-lg text-rose">{t.contact.responseTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-faded">{t.contact.responseText}</p>
            </div>

            <div className="sheet-quiet">
              <p className="q-label">{t.contact.social}</p>
              <p className="mt-3 text-sm leading-relaxed text-faded">
                {profile.socialLinks.length > 0
                  ? profile.socialLinks.map((link) => link.label).join(" · ")
                  : t.contact.socialEmpty}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
