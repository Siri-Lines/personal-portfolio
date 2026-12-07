"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { PageHero } from "@/components/page-hero";
import { EmptyState } from "@/components/empty-state";
import { projects } from "@/content/projects";

export function ProjectsView() {
  const { t, locale } = useLanguage();

  return (
    <>
      <PageHero tab={t.projects.tab} title={t.projects.title} intro={t.projects.intro} />

      <section className="shell pb-[clamp(4rem,10vw,8rem)]">
        <div className="site-inner">
          <div className="mb-6 flex items-baseline justify-between border-b border-rose/20 pb-3">
            <span className="q-label">{t.projects.count}</span>
            <span className="font-display text-lg text-rose">
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          {projects.length === 0 ? (
            <EmptyState title={t.projects.emptyTitle} text={t.projects.emptyText} />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="sheet group flex min-h-[280px] flex-col transition-colors hover:bg-[#26305a]"
                >
                  <span className="q-label">{project.period[locale]}</span>
                  <h2 className="mt-6 font-display text-2xl leading-tight text-rose">
                    {project.title[locale]}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-faded">
                    {project.summary[locale]}
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-4 pt-8">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span className="tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-faded transition-colors group-hover:text-rose"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-16 grid gap-6 border-t border-rose/20 pt-10 md:grid-cols-[0.42fr_1fr]">
            <p className="q-label">{t.projects.expectedTitle}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {t.projects.expected.map((item) => (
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
