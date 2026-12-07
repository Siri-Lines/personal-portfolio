import type { Project } from "@/lib/types";

/**
 * Project content is centralized here so every card, detail page and sitemap
 * uses the same verified source. Add entries only when all facts are confirmed.
 *
 * Required fields: title, summary, period, role, background, problem,
 * solution, stack and outcomes. Each content field supports zh and en.
 */
export const projects: Project[] = [];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
