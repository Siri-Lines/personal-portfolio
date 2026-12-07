"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { NameParticles } from "@/components/name-particles";
import { ScrollEffects } from "@/components/scroll-effects";
import { experiences, profile } from "@/content/profile";

export function HomeView() {
  const { t, locale } = useLanguage();
  const giant = locale === "zh" ? "46cqw" : "26cqw";

  return (
    <>
      <ScrollEffects />

      {/* ── The invitation ───────────────────────────────────── */}
      <section className="hero">
        <div className="hero-stage">
          <article className="card">
            <p className="card-kicker">{t.home.cardKicker}</p>

            <NameParticles text={t.home.name} />

            <p className="card-subtitle">{t.home.cardSubtitle}</p>

            <div className="card-rule" aria-hidden="true">
              <span className="diamond" />
            </div>

            <div className="card-meta">
              {t.home.cardMeta.map((item, index) => (
                <span key={item}>
                  {index > 0 && <span className="diamond" aria-hidden="true" />}
                  {item}
                </span>
              ))}
            </div>
          </article>
        </div>

        <div className="shell site-inner hero-foot">
          <span>
            {t.home.cardMeta[0]} · {t.home.cardMeta[2]}
          </span>
          <a href="#letter" className="inline-flex items-center gap-2">
            {t.home.scroll}
            <ArrowDown size={13} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ── The letter ───────────────────────────────────────── */}
      <section id="letter" className="section shell">
        <div className="site-inner">
          <span className="section-label">{t.home.letter.label}</span>

          <div className="letter-sheet mt-9">
            <div className="letter-inner">
              <div className="letter-mark" aria-hidden="true">
                S
              </div>

              <div className="letter-body prose-ink">
                {t.home.letter.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 12)}>{paragraph}</p>
                ))}
              </div>

              <p className="signoff-name">{t.home.letter.signoffName}</p>
              <p className="signoff-role">{t.home.letter.signoffRole}</p>
            </div>

            <div className="letter-tear">
              <span>{t.home.letter.tearoffLabel}</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── The record ───────────────────────────────────────── */}
      <section className="section shell">
        <div className="site-inner log">
          <span className="section-label">{t.home.log.label}</span>

          <h2 className="giant-word" style={{ fontSize: giant }}>
            {t.home.log.word}
          </h2>

          <p className="mb-7 max-w-[46ch] text-[0.95rem] leading-relaxed text-faded">
            {t.home.log.note}
          </p>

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
                </div>
              </details>
            ))}
          </div>

          <Link href="/experience" className="link-underline mt-8 inline-flex items-center gap-2 text-sm">
            {t.common.viewAll}
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── The coupon ───────────────────────────────────────── */}
      <section className="section shell">
        <div className="site-inner coupon-wrap">
          <span className="section-label">{t.home.contact.label}</span>

          <div className="coupon mt-9">
            <span className="notch notch-a" aria-hidden="true" />
            <span className="notch notch-b" aria-hidden="true" />
            <span className="coupon-perf" aria-hidden="true" />

            <div className="coupon-left">
              <h2 className="coupon-head">
                {t.home.contact.heading[0]}
                <br />
                {t.home.contact.heading[1]}
              </h2>
              <p className="coupon-note">{t.home.contact.note}</p>
            </div>

            <div className="coupon-right">
              <a className="coupon-cell" href={`mailto:${profile.email}`}>
                <span className="k">{t.home.contact.cells.email}</span>
                <span className="v">{profile.email}</span>
              </a>
              <a className="coupon-cell" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                <span className="k">{t.home.contact.cells.phone}</span>
                <span className="v">{profile.phone}</span>
              </a>
              <div className="coupon-cell">
                <span className="k">{t.home.contact.cells.city}</span>
                <span className="v">{profile.location[locale]}</span>
              </div>
              <div className="coupon-cell">
                <span className="k">{t.home.contact.cells.status}</span>
                <span className="v">{t.home.contact.statusValue}</span>
              </div>

              <a className="coupon-button" href={`mailto:${profile.email}`}>
                {t.home.contact.button}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
