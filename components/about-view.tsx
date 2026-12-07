"use client";

import { useLanguage } from "@/components/language-provider";
import { PageHero } from "@/components/page-hero";

export function AboutView() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero tab={t.about.tab} title={t.about.title} intro={t.about.intro} />

      <section className="shell pb-[clamp(4rem,10vw,8rem)]">
        <div className="site-inner grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
          <div>
            <p className="q-label">{t.about.profileTitle}</p>
          </div>

          <div>
            <p className="max-w-[52ch] text-[clamp(1rem,1.6vw,1.1rem)] leading-[1.75] text-rose">
              {t.about.profileText}
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="sheet">
                <h2 className="text-lg text-rose">{t.about.directionTitle}</h2>
                <p className="mt-3 text-sm leading-relaxed text-faded">
                  {t.about.directionText}
                </p>
              </div>

              <div className="sheet">
                <h2 className="text-lg text-rose">{t.about.factsTitle}</h2>
                <ul className="mt-4 grid gap-2">
                  {t.about.facts.map((fact) => (
                    <li key={fact} className="flex gap-2.5 text-sm leading-relaxed text-faded">
                      <span className="diamond mt-2 shrink-0" aria-hidden="true" />
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-rose px-6 py-7 text-field sm:px-8">
              <h2 className="font-display text-xl text-field">{t.about.noteTitle}</h2>
              <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-field/75">
                {t.about.noteText}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
