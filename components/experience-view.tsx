"use client";

import { useLanguage } from "@/components/language-provider";
import { PageHero } from "@/components/page-hero";
import { EmptyState } from "@/components/empty-state";
import { experiences } from "@/content/profile";

export function ExperienceView() {
  const { t, locale } = useLanguage();

  return (
    <>
      <PageHero tab={t.experience.tab} title={t.experience.title} intro={t.experience.intro} />

      <section className="shell pb-[clamp(4rem,10vw,8rem)]">
        <div className="site-inner">
          {experiences.length === 0 ? (
            <EmptyState title={t.experience.emptyTitle} text={t.experience.emptyText} />
          ) : (
            <div className="bars">
              {experiences.map((experience) => (
                <details className="bar" key={experience.id}>
                  <summary>
                    <span className="min-w-0">
                      <span className="bar-title">{experience.organization[locale]}</span>
                      <span className="bar-role">{experience.role[locale]}</span>
                    </span>
                    <span className="bar-period">{experience.period[locale]}</span>
                    <span className="bar-plus" aria-hidden="true" />
                  </summary>

                  <div className="bar-panel">
                    <p>{experience.description[locale]}</p>
                    <ul>
                      {experience.highlights[locale].map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    {experience.technologies && experience.technologies.length > 0 && (
                      <div className="tag-row">
                        {experience.technologies.map((tech) => (
                          <span className="tag" key={tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    {experience.location && (
                      <p className="mt-4 text-xs tracking-wider text-faded">
                        {experience.location[locale]}
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          )}

          <div className="mt-16 grid gap-6 border-t border-rose/20 pt-10 md:grid-cols-[0.42fr_1fr]">
            <p className="q-label">{t.experience.guideTitle}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {t.experience.guide.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-faded">
                  <span className="diamond mt-2 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
