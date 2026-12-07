"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import type { Project } from "@/lib/types";

export function ProjectDetailView({
  project,
  nextProject,
}: {
  project: Project;
  nextProject?: Project;
}) {
  const { t, locale } = useLanguage();

  const sections = [
    { id: "background", title: t.projects.background, text: project.background[locale] },
    { id: "problem", title: t.projects.problem, text: project.problem[locale] },
    { id: "solution", title: t.projects.solution, text: project.solution[locale] },
  ];

  return (
    <article>
      <header className="page-hero shell">
        <div className="site-inner">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-faded transition-colors hover:text-rose"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {t.common.back}
          </Link>

          <h1 className="page-title">{project.title[locale]}</h1>
          <p className="page-intro">{project.summary[locale]}</p>

          <dl className="mt-10 grid gap-6 border-t border-rose/20 pt-6 sm:grid-cols-3">
            <div>
              <dt className="q-label">{t.projects.period}</dt>
              <dd className="mt-2 text-sm text-rose">{project.period[locale]}</dd>
            </div>
            <div>
              <dt className="q-label">{t.projects.role}</dt>
              <dd className="mt-2 text-sm text-rose">{project.role[locale]}</dd>
            </div>
            <div>
              <dt className="q-label">{t.projects.stack}</dt>
              <dd className="mt-2 text-sm text-rose">{project.stack.join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="shell pb-[clamp(4rem,10vw,8rem)]">
        <div className="site-inner grid gap-10 lg:grid-cols-[180px_1fr] lg:gap-16">
          <aside>
            <nav
              className="flex flex-wrap gap-x-5 gap-y-2 lg:sticky lg:top-28 lg:flex-col"
              aria-label={t.projects.tab}
            >
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm text-faded transition-colors hover:text-rose"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="max-w-[62ch]">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="border-b border-rose/20 pb-10 pt-2 first:pt-0 [&+section]:mt-10"
              >
                <h2 className="font-display text-2xl text-rose">{section.title}</h2>
                <p className="mt-3 whitespace-pre-line text-[0.98rem] leading-[1.8] text-faded">
                  {section.text}
                </p>
              </section>
            ))}

            <section className="border-b border-rose/20 py-10">
              <h2 className="font-display text-2xl text-rose">{t.projects.stack}</h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <li className="tag" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="py-10">
              <h2 className="font-display text-2xl text-rose">{t.projects.outcomes}</h2>
              <ul className="mt-4 grid gap-3">
                {project.outcomes[locale].map((outcome) => (
                  <li key={outcome} className="flex gap-3 text-sm leading-relaxed text-faded">
                    <span className="diamond mt-2 shrink-0" aria-hidden="true" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </section>

            {project.links && project.links.length > 0 && (
              <section className="border-t border-rose/20 pt-6">
                <p className="q-label">{t.projects.links}</p>
                <div className="mt-3 flex flex-wrap gap-4">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline inline-flex items-center gap-1.5 text-sm"
                    >
                      {link.label[locale]}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="site-inner group mt-14 flex items-center justify-between border-t border-rose/20 pt-7"
          >
            <div>
              <span className="q-label">{t.projects.next}</span>
              <p className="mt-2 font-display text-xl text-rose">{nextProject.title[locale]}</p>
            </div>
            <ArrowRight
              size={20}
              className="text-faded transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </article>
  );
}
