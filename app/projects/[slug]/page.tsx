import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { ProjectDetailView } from "@/components/project-detail-view";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "项目未找到 | Project not found" };
  return { title: project.title.zh, description: project.summary.zh, alternates: { canonical: `/projects/${project.slug}` }, openGraph: { title: project.title.zh, description: project.summary.zh, type: "article" } };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === project.slug);
  return <ProjectDetailView project={project} nextProject={projects.length > 1 ? projects[(index + 1) % projects.length] : undefined} />;
}
