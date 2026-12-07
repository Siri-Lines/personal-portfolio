import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects-view";

export const metadata: Metadata = {
  title: "项目 · Projects",
  description: "真实项目的背景、问题、解决方案、技术栈与成果。Verified project case studies.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
